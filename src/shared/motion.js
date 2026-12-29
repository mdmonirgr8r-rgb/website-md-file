// Reads motion: turns raw keyframes or recorded samples into a name, reasons and code.
import { nameOf } from './names.js';

const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
const round = (n, p = 2) => { const k = 10 ** p; return Math.round(n * k) / k || 0; };

// Understands both "translateY(24px) scale(.9)" and "matrix(...)", plus the separate translate/scale/rotate properties.
// "calc(-100% - 40px)" counts as -100%, "calc(7 * 0.9px)" as 6.3px.
const calc = (s) => (/calc\(/.test(s) ? s.replace(/calc\(([^()]*)\)/g, (all, x) => { const pct = x.match(/-?[\d.]+%/); if (pct && !/[*/]/.test(x)) return pct[0]; const m = x.match(/^\s*(-?[\d.]+)\s*\*\s*(-?[\d.]+)(px|%|r?em|v[wh])?\s*$/) || x.match(/^\s*(-?[\d.]+)(?:px|%)?\s*\*\s*(-?[\d.]+)(px|%)?\s*$/); return m ? `${m[1] * m[2]}${m[3] || 'px'}` : all; }) : s);
export function readTransform(frame) {
  const t = { x: 0, y: 0, z: 0, scaleX: 1, scaleY: 1, rotate: 0, rotateX: 0, rotateY: 0, skew: 0, unit: 'px', unitX: 'px' };
  const put = (axis, v) => { t[axis] += num(v); if (/%$/.test(v)) t[axis === 'x' ? 'unitX' : 'unit'] = '%'; };
  const angle = (v) => num(v) * (/turn/.test(v) ? 360 : /rad/.test(v) ? 180 / Math.PI : 1);
  for (const [, fn, raw] of (frame.transform && frame.transform !== 'none' ? calc(String(frame.transform)) : '').matchAll(/([a-zA-Z0-9]+)\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g)) {
    const a = raw.split(/\s*,\s*/).map((s) => s.trim());
    if (fn === 'translate') { put('x', a[0]); put('y', a[1] || '0'); }
    else if (fn === 'translateX') put('x', a[0]);
    else if (fn === 'translateY') put('y', a[0]);
    else if (fn === 'translate3d') { put('x', a[0]); put('y', a[1]); t.z += num(a[2]); }
    else if (fn === 'translateZ') t.z += num(a[0]);
    else if (fn === 'scale' || fn === 'scale3d') { t.scaleX *= num(a[0]); t.scaleY *= num(a[1] ?? a[0]); }
    else if (fn === 'scaleX') t.scaleX *= num(a[0]);
    else if (fn === 'scaleY') t.scaleY *= num(a[0]);
    else if (fn === 'rotate' || fn === 'rotateZ') t.rotate += angle(a[0]);
    else if (fn === 'rotateX') t.rotateX += angle(a[0]);
    else if (fn === 'rotateY') t.rotateY += angle(a[0]);
    else if (fn.startsWith('skew')) t.skew += angle(a[0]);
    else if (fn === 'matrix') { const [p, q, r, s, e, f] = a.map(num); t.x += e; t.y += f; t.scaleX *= Math.hypot(p, q); t.scaleY *= Math.hypot(r, s) * Math.sign(p * s - q * r || 1); t.rotate += Math.atan2(q, p) * 180 / Math.PI; }
    else if (fn === 'matrix3d') { const m = a.map(num); t.x += m[12]; t.y += m[13]; t.z += m[14]; const sx = Math.hypot(m[0], m[1], m[2]), sy = Math.hypot(m[4], m[5], m[6]); t.scaleX *= sx; t.scaleY *= sy; t.rotateY += Math.asin(Math.max(-1, Math.min(1, -m[2] / (sx || 1)))) * 180 / Math.PI; t.rotateX += Math.atan2(m[6], m[10]) * 180 / Math.PI; t.rotate += Math.atan2(m[1], m[0]) * 180 / Math.PI; }
  }
  if (frame.translate && frame.translate !== 'none') { const a = calc(String(frame.translate)).split(/\s+/); put('x', a[0]); put('y', a[1] || '0'); }
  if (frame.scale && frame.scale !== 'none') { const a = String(frame.scale).split(/\s+/); t.scaleX *= /%/.test(a[0]) ? num(a[0]) / 100 : num(a[0]); t.scaleY *= a[1] ? (/%/.test(a[1]) ? num(a[1]) / 100 : num(a[1])) : /%/.test(a[0]) ? num(a[0]) / 100 : num(a[0]); }
  if (frame.rotate && frame.rotate !== 'none') t.rotate += angle(String(frame.rotate).split(/\s+/).pop());
  return t;
}
const blurOf = (f) => num((f.filter || '').match(/blur\(([\d.]+)/)?.[1]);
const show = (n, unit) => `${round(n, 1)}${unit}`;

// Does anything change at all? Sites set values with animation tools too, and that is not motion.
const REST = { opacity: '1', filter: 'none', clipPath: 'none' }, plain = (k, v) => (v == null ? REST[k] ?? '' : /^blur\(0(px)?\)$/.test(v) ? 'none' : String(v).replace(/\s+/g, ' '));
export function changes(frames) {
  if (!frames || frames.length < 2) return false; const t = frames.map(readTransform);
  if (Object.keys(t[0]).some((k) => typeof t[0][k] === 'number' && Math.max(...t.map((x) => x[k])) - Math.min(...t.map((x) => x[k])) > (/scale/.test(k) ? 0.002 : 0.4))) return true;
  const keys = [...new Set(frames.flatMap(Object.keys))].filter((k) => !/^(offset|easing|composite|transform|translate|scale|rotate)$/.test(k));
  return keys.some((k) => new Set(frames.map((f) => plain(k, f[k]))).size > 1);
}

// ---- Naming ------------------------------------------------------------------------------------
// fact: { frames, trigger, iterations, direction, easing, duration, delay, count, stagger, text, clipped, svgStroke, ... }
export function nameMotion(f) {
  const why = [], frames = f.frames || [];
  const a = frames[0] || {}, z = frames[frames.length - 1] || {};
  const A = readTransform(a), Z = readTransform(z);
  const has = (k) => frames.some((fr) => fr[k] != null);
  const o0 = a.opacity != null ? num(a.opacity) : 1, o1 = z.opacity != null ? num(z.opacity) : 1;
  const all = frames.map(readTransform);
  const span = (k) => Math.max(...all.map((t) => t[k])) - Math.min(...all.map((t) => t[k]));
  const forever = f.iterations === Infinity || f.iterations === -1 || f.iterations > 20;
  const answer = (id, sure = 'sure') => {
    const n = nameOf(id);
    let label = n.name, says = n.says;
    if (f.count > 2 && f.stagger > 8 && f.trigger !== 'hover' && !forever && !['text-split', 'text-mask', 'stagger'].includes(id)) {
      label = `Staggered ${n.name.toLowerCase()}`; says += ` Here ${f.count} items do it one after another.`;
    }
    return { id, name: label, aka: n.aka, says, find: n.find, why, sure, kind: 'motion' };
  };
  const dx = A.x - Z.x, dy = A.y - Z.y, ds = A.scaleX - Z.scaleX;

  if (f.preset) { why.push(f.presetWhy || 'The site labels this motion itself.'); return answer(f.preset); }

  if (f.count > 2 && f.stagger > 8) why.push(`${f.count} items start about ${Math.round(f.stagger)} ms apart.`);

  if (f.trigger === 'hover') return nameHover(f, why, answer);

  if (f.trigger === 'scroll') {
    why.push('The value follows the scroll position instead of a clock.');
    if (f.pinned) { why.push('The section stays fixed while you scroll.'); if (Math.abs(dx) > 100 || (A.unitX === '%' && Math.abs(dx) > 30)) return answer('horizontal-scroll'); return answer('pin'); }
    if (span('scaleX') > 0.4 && span('scaleY') < 0.02) { why.push('Only the width grows, from one end.'); return answer('progress-bar', 'likely'); }
    if (span('x') > 200 || (Z.unitX === '%' && span('x') > 40)) { why.push(`It travels ${show(span('x'), Z.unitX)} sideways.`); return answer('horizontal-scroll', 'likely'); }
    if (span('scaleX') > 0.03) { why.push(`Scale goes from ${round(A.scaleX)} to ${round(Z.scaleX)}.`); return answer('scroll-scale'); }
    if (span('y') > 4 && Math.abs(o0 - o1) < 0.2) { why.push(`It shifts ${show(span('y'), Z.unit)} up or down while the page moves.`); return answer('parallax'); }
    if (f.text && Math.abs(o0 - o1) > 0.2) return answer('text-fill', 'likely');
    return answer('scroll-scrub');
  }

  if (forever) {
    why.push('It repeats forever.');
    if (/steps?/.test(f.easing || '') && Math.abs(o0 - o1) > 0.5) return answer('blink');
    if (has('backgroundPosition') || has('backgroundPositionX')) {
      why.push('Only the background position moves.');
      return answer(f.wideGradient && !f.greyGradient ? 'gradient-shift' : 'shimmer', 'likely');
    }
    if (has('strokeDashoffset')) { why.push('The dash offset of the line changes.'); return answer('line-draw'); }
    const minY = Math.min(...all.map((t) => t.y)), maxY = Math.max(...all.map((t) => t.y));
    if (Math.abs(dx) > 0 && (Math.abs(dx) >= 100 || (Z.unitX === '%' || A.unitX === '%') && Math.abs(dx) >= 20) && Math.abs(dy) < 5 && !/alternate/.test(f.direction || '')) {
      why.push(`It slides ${show(Math.abs(dx), Z.unitX === '%' || A.unitX === '%' ? '%' : 'px')} ${dx > 0 ? 'to the left' : 'to the right'}, then starts again.`);
      if (/^linear$/.test(f.easing || 'linear')) why.push('The speed never changes.');
      if (f.clipped && f.short) return answer('shimmer', 'likely');
      return answer('marquee');
    }
    if (Math.abs(dy) >= 100 || (Z.unit === '%' && Math.abs(dy) >= 20 && !/alternate/.test(f.direction || ''))) { why.push('It slides along the vertical axis, then starts again.'); return { ...answer('marquee'), name: 'Vertical marquee' }; }
    if (span('rotateX') >= 170 || span('rotateY') >= 170) { why.push('It turns in 3D.'); return { ...answer('spin'), name: '3D spin' }; }
    if (Math.abs(Z.rotate - A.rotate) >= 300 || span('rotate') >= 300) {
      if (span('x') > 1 || Math.abs(A.x) + Math.abs(A.y) > 8) { why.push('It turns while held away from the centre.'); return answer('orbit'); }
      why.push('It makes a full turn.'); return answer('spin');
    }
    if (Math.max(...all.map((t) => t.scaleX)) >= 1.4 && Math.min(...frames.map((x) => (x.opacity != null ? num(x.opacity) : 1))) < 0.1) { why.push('It grows and fades to nothing at the same time.'); return answer('ping'); }
    if (maxY - minY > 0 && (maxY - minY <= 60 || Z.unit === '%')) {
      why.push(`It moves ${show(maxY - minY, all.find((t) => t.unit === '%') ? '%' : 'px')} up and down and comes back.`);
      if (Z.unit === '%' && maxY - minY >= 20) return answer('bounce');
      return answer('float');
    }
    if (span('scaleX') > 0.005 || Math.abs(Math.max(...frames.map((x) => num(x.opacity ?? 1))) - Math.min(...frames.map((x) => num(x.opacity ?? 1)))) > 0.1) { why.push('Size or opacity swells and returns.'); return answer('pulse'); }
    return answer('loop', 'likely');
  }

  if (f.numbers) { why.push(`The text counts from ${f.numbers[0]} to ${f.numbers[1]}.`); return answer('count-up'); }
  if (f.typed) { why.push('Characters are added one at a time.'); return answer('typewriter'); }
  if (has('strokeDashoffset')) { why.push('The dash offset of the line runs to zero.'); return answer('line-draw'); }
  if (all.length > 3 && span('x') > 2 && span('x') < 40 && Math.abs(dx) < 2 && all.filter((t, i) => i && Math.sign(t.x - all[i - 1].x) !== Math.sign((all[i + 1] || t).x - t.x)).length > 2) { why.push('It changes direction several times within a few pixels.'); return answer('shake'); }

  const leaves = o0 > 0.8 && o1 < 0.3;
  if (leaves) { why.push(`Opacity goes from ${round(o0)} to ${round(o1)}.`); if (Math.abs(dy) > 1 || Math.abs(dx) > 1) { why.push(`It moves ${show(Math.max(Math.abs(dx), Math.abs(dy)), Z.unit)} while it leaves.`); return answer('slide-out'); } return answer('fade-out'); }
  const tops = frames.map((x) => (x.opacity != null ? num(x.opacity) : 1));
  if (o0 < 0.3 && o1 < 0.3 && Math.max(...tops) > 0.8) { why.push('Opacity rises, holds and falls again.'); return answer('fade-through'); }
  const appears = o0 < 0.6 && o1 > 0.8;
  if (appears) why.push(`Opacity goes from ${round(o0)} to ${round(o1)}.`);
  const over = Math.max(...all.map((t) => t.scaleX)) > Z.scaleX + 0.015 && A.scaleX < Z.scaleX;
  const springy = f.overshoot || over || /linear\([^)]*1\.0[1-9]/.test(f.easing || '') || overshoots(f.easing);

  if (f.pieces > 2) {
    why.push(`The text is cut into ${f.pieces} separate pieces.`);
    if (!appears && f.clipped && Math.abs(dy) > 0) {
      if (Math.abs(Z.y) > 1) { const rest = Math.abs(A.y) < 1; why.push(rest ? 'Each piece leaves behind a hidden edge.' : 'Each piece passes by and does not stop in view.'); return answer(rest ? 'slide-out' : 'shift', rest ? 'sure' : 'likely'); }
      why.push('Each piece slides out from behind a hidden edge.'); return answer('text-mask');
    }
    return answer('text-split');
  }
  if (has('clipPath') || has('webkitClipPath')) { why.push('The clip-path opens from an edge.'); return answer('clip-reveal'); }
  if (Math.abs(A.rotateX - Z.rotateX) > 8 || Math.abs(A.rotateY - Z.rotateY) > 8) { why.push('It turns around the X or Y axis.'); return answer('flip-in'); }
  if (blurOf(a) - blurOf(z) > 1.5) { why.push(`Blur goes from ${blurOf(a)}px to ${blurOf(z)}px.`); return answer('blur-in'); }
  // It ends somewhere other than its normal place, so this is not an entrance.
  const off = Math.max(Math.abs(Z.x), Math.abs(Z.y)), far = Math.max(Math.abs(dx), Math.abs(dy));
  if (!appears && far > 1 && off > 1) {
    const side = Math.abs(dy) >= Math.abs(dx), unit = side ? (Z.unit === '%' ? Z.unit : A.unit) : Z.unitX === '%' ? Z.unitX : A.unitX, away = Math.max(Math.abs(A.x), Math.abs(A.y)) < 1 && f.clipped && far >= (unit === '%' ? 60 : 80);
    why.push(`It moves ${show(far, unit)} ${side ? (dy > 0 ? 'up' : 'down') : dx > 0 ? 'to the left' : 'to the right'} and stays there.`); if (away) why.push('The edge of its container hides it at the end.');
    return answer(away ? 'slide-out' : 'shift', away ? 'sure' : 'likely');
  }
  if (Math.abs(dy) > 1 && Math.abs(dy) >= Math.abs(dx)) {
    why.push(`It moves ${show(Math.abs(dy), A.unit)} ${dy > 0 ? 'up' : 'down'} into place.`);
    if (ds < -0.02) why.push(`It also grows from ${round(A.scaleX)} to ${round(Z.scaleX)}.`);
    if (!appears && f.clipped && f.text) { why.push('The edge of its container hides it at the start.'); return answer('text-mask'); }
    return answer(appears ? (dy > 0 ? 'fade-up' : 'fade-down') : dy > 0 ? 'slide-up' : 'slide-down');
  }
  if (Math.abs(dx) > 1) { why.push(`It moves ${show(Math.abs(dx), A.unitX)} ${dx > 0 ? 'to the left' : 'to the right'} into place.`); return answer(dx > 0 ? 'slide-in-right' : 'slide-in-left'); }
  if (Math.abs(ds) > 0.005) {
    why.push(`Scale goes from ${round(A.scaleX)} to ${round(Z.scaleX)}.`);
    if (ds < 0 && springy) { why.push('It passes its final size before it settles.'); return answer('pop-in'); }
    return answer(ds < 0 ? 'scale-in' : 'scale-down-in');
  }
  if (Math.abs(A.rotate - Z.rotate) > 3) { why.push(`It turns ${show(Math.abs(A.rotate - Z.rotate), '°')}.`); return answer('rotate-in'); }
  if (appears) return answer('fade-in');
  if (has('height') || has('width') || has('maxHeight') || has('gridTemplateRows')) { why.push('Its width or height changes.'); return answer('resize'); }
  if (has('color') || has('backgroundColor') || has('borderColor')) { why.push('Only colour changes.'); return answer('colour-shift'); }
  return answer(f.trigger === 'state' ? 'transition' : 'custom-motion', 'guess');
}

function nameHover(f, why, answer) {
  const a = f.frames[0], z = f.frames[f.frames.length - 1], A = readTransform(a), Z = readTransform(z);
  const child = f.onChild;
  if (child) why.push('You point at the parent and a part inside it reacts.');
  if (f.swap) { why.push('Two copies of the label sit on top of each other and slide together.'); return answer('hover-swap', 'likely'); }
  if (Math.abs(Z.rotateX - A.rotateX) > 1 || Math.abs(Z.rotateY - A.rotateY) > 1) { why.push('It turns in 3D.'); return answer('hover-tilt'); }
  const ds = Z.scaleX - A.scaleX, dy = Z.y - A.y, dx = Z.x - A.x;
  const line = f.pseudo || f.thin;
  if (line && (Math.abs(ds) > 0.5 || (a.width !== z.width && z.width != null) || (a.backgroundSize !== z.backgroundSize && z.backgroundSize != null))) { why.push('A thin line changes width.'); return answer('hover-underline'); }
  if (Math.abs(ds) > 0.004) {
    why.push(`Scale goes from ${round(A.scaleX)} to ${round(Z.scaleX)}.`);
    if (f.isImage && ds > 0) { why.push('The picture grows, its frame does not.'); return answer('hover-image-zoom'); }
    return answer(ds > 0 ? 'hover-grow' : 'hover-shrink');
  }
  if (Math.abs(dy) > 0.4 && Math.abs(dy) >= Math.abs(dx)) { why.push(`It moves ${show(Math.abs(dy), Z.unit)} ${dy < 0 ? 'up' : 'down'}.`); return answer(child && f.small ? 'hover-nudge' : dy < 0 ? 'hover-lift' : 'hover-nudge'); }
  if (Math.abs(dx) > 0.4) { why.push(`It moves ${show(Math.abs(dx), Z.unitX)} sideways.`); return answer('hover-nudge'); }
  const o0 = a.opacity != null ? num(a.opacity) : null, o1 = z.opacity != null ? num(z.opacity) : null;
  if (o0 != null && o1 != null && o0 !== o1) { why.push(`Opacity goes from ${round(o0)} to ${round(o1)}.`); return answer(o0 < 0.1 && o1 > 0.5 ? 'hover-reveal' : 'hover-fade'); }
  if (z.textDecorationLine != null || z.textDecorationColor != null) { why.push('The underline changes.'); return answer('hover-underline'); }
  if (z.boxShadow != null) { why.push('The shadow changes.'); return answer('hover-shadow'); }
  if (['color', 'backgroundColor', 'borderColor', 'borderTopColor', 'fill', 'stroke', 'backgroundImage'].some((k) => z[k] != null)) { why.push('Only colour changes.'); return answer('hover-colour'); }
  return answer('hover-generic', 'likely');
}

// Does it pass its final place before it settles?
export const isSpring = (m) => !!m.overshoot || overshoots(m.easing) || /linear\([^)]*1\.0[1-9]/.test(m.easing || '');
const bez = (e) => (e || '').match(/cubic-bezier\(([^)]+)\)/)?.[1].split(',').map(Number);
const overshoots = (e) => { const b = bez(e); return !!b && (b[1] > 1.05 || b[3] > 1.05); };

// ---- Easing ------------------------------------------------------------------------------------
export const CURVES = {
  linear: [0, 0, 1, 1], ease: [0.25, 0.1, 0.25, 1], 'ease-in': [0.42, 0, 1, 1], 'ease-out': [0, 0, 0.58, 1], 'ease-in-out': [0.42, 0, 0.58, 1],
  'cubic-bezier(0.33, 1, 0.68, 1)': [0.33, 1, 0.68, 1], 'cubic-bezier(0.25, 1, 0.5, 1)': [0.25, 1, 0.5, 1], 'cubic-bezier(0.22, 1, 0.36, 1)': [0.22, 1, 0.36, 1], 'cubic-bezier(0.16, 1, 0.3, 1)': [0.16, 1, 0.3, 1],
  'cubic-bezier(0.65, 0, 0.35, 1)': [0.65, 0, 0.35, 1], 'cubic-bezier(0.76, 0, 0.24, 1)': [0.76, 0, 0.24, 1], 'cubic-bezier(0.87, 0, 0.13, 1)': [0.87, 0, 0.13, 1], 'cubic-bezier(0.4, 0, 0.2, 1)': [0.4, 0, 0.2, 1],
  'cubic-bezier(0.32, 0, 0.67, 0)': [0.32, 0, 0.67, 0], 'cubic-bezier(0.5, 0, 0.75, 0)': [0.5, 0, 0.75, 0], 'cubic-bezier(0.34, 1.56, 0.64, 1)': [0.34, 1.56, 0.64, 1],
};
export function curveAt([x1, y1, x2, y2], x) {
  let lo = 0, hi = 1, t = x;
  const at = (p, q, s) => 3 * p * s * (1 - s) ** 2 + 3 * q * s * s * (1 - s) + s ** 3;
  for (let i = 0; i < 22; i++) { t = (lo + hi) / 2; if (at(x1, x2, t) < x) lo = t; else hi = t; }
  return at(y1, y2, t);
}
export function easingWords(e) {
  if (!e) return 'the default curve';
  const known = { linear: 'steady speed', ease: 'a soft start and a softer stop', 'ease-in': 'slow start, fast finish', 'ease-out': 'fast start, soft stop', 'ease-in-out': 'soft start and soft stop' };
  if (known[e]) return known[e];
  if (/^steps?/.test(e)) return 'hard steps, no blending';
  if (/^linear\(/.test(e)) return 'a spring that settles';
  const b = bez(e); if (!b) return e;
  if (b[1] > 1.05 || b[3] > 1.05) return 'a small overshoot before it settles';
  const early = curveAt(b, 0.25), late = curveAt(b, 0.75);
  if (early > 0.6) return 'very fast start, long soft stop';
  if (early > 0.33 && late > 0.8) return 'fast start, soft stop';
  if (early < 0.17 && late > 0.83) return 'soft start and soft stop';
  if (early < 0.17) return 'slow start, fast finish';
  return 'close to steady speed';
}
const GSAP_EASE = { linear: 'none', ease: 'power1.out', 'ease-in': 'power1.in', 'ease-out': 'power1.out', 'ease-in-out': 'power1.inOut', 'cubic-bezier(0.33, 1, 0.68, 1)': 'power2.out', 'cubic-bezier(0.25, 1, 0.5, 1)': 'power3.out', 'cubic-bezier(0.22, 1, 0.36, 1)': 'power4.out', 'cubic-bezier(0.16, 1, 0.3, 1)': 'expo.out', 'cubic-bezier(0.65, 0, 0.35, 1)': 'power2.inOut', 'cubic-bezier(0.76, 0, 0.24, 1)': 'power3.inOut', 'cubic-bezier(0.87, 0, 0.13, 1)': 'expo.inOut', 'cubic-bezier(0.34, 1.56, 0.64, 1)': 'back.out(1.7)' };
export function gsapEase(e) {
  if (GSAP_EASE[e]) return GSAP_EASE[e];
  const b = bez(e); if (!b) return /^linear\(/.test(e || '') ? 'back.out(1.7)' : /^steps/.test(e || '') ? e.replace(/steps\((\d+).*/, 'steps($1)') : 'power2.out';
  let best = 'power2.out', d = 9;
  for (const [k, g] of Object.entries(GSAP_EASE)) { const c = CURVES[k]; let s = 0; for (let i = 1; i < 10; i++) s += (curveAt(b, i / 10) - curveAt(c, i / 10)) ** 2; if (s < d) { d = s; best = g; } }
  return best;
}
export function cssEase(g) {
  const map = Object.fromEntries(Object.entries(GSAP_EASE).map(([c, x]) => [x, c]));
  map['power1.out'] = 'ease-out'; map.none = 'linear'; map['circ.out'] = 'cubic-bezier(0, 0.55, 0.45, 1)'; map['sine.inOut'] = 'cubic-bezier(0.37, 0, 0.63, 1)'; map['sine.out'] = 'cubic-bezier(0.61, 1, 0.88, 1)';
  if (/^(back|elastic|bounce)/.test(g || '')) return 'cubic-bezier(0.34, 1.56, 0.64, 1)';
  return map[g] || map[`${g}.out`] || 'ease-out';
}

// ---- Recorded samples -> fact ------------------------------------------------------------------
// samples: [{ t, sy, v: { opacity, x, y, scaleX, scaleY, rotate, blur, bpx, dash, width, height, clip, text } }]
const TRACKS = { opacity: 0.02, x: 0.6, y: 0.6, scaleX: 0.004, scaleY: 0.004, rotate: 0.4, rotateX: 0.5, rotateY: 0.5, blur: 0.3, bpx: 1, dash: 1, width: 1, height: 1 };
export function readSamples(samples) {
  if (samples.length < 4) return null;
  // The browser reports angles between -180 and 180. Undo the jump so a full turn reads as one.
  if (samples.some((x) => x.v.rotate)) { let turn = 0; samples = samples.map((x, i) => { if (i) { const d = (x.v.rotate || 0) - (samples[i - 1].v.rotate || 0); if (d > 180) turn -= 360; else if (d < -180) turn += 360; } return turn ? { ...x, v: { ...x.v, rotate: x.v.rotate + turn } } : x; }); }
  const moved = Object.keys(TRACKS).filter((k) => { const v = samples.map((s) => s.v[k]).filter((n) => n != null); return v.length && Math.max(...v) - Math.min(...v) > TRACKS[k] * 2; });
  const texts = samples.map((s) => s.v.text).filter((t) => t != null);
  const numbers = texts.map((t) => parseFloat(t.replace(/[^\d.-]/g, '')));
  if (new Set(texts).size > 5) {
    if (numbers.every(Number.isFinite) && new Set(numbers).size > 5) return { trigger: 'view', frames: [], numbers: [texts[0], texts[texts.length - 1]], duration: span(samples, (s) => s.v.text), iterations: 1, easing: 'ease-out', tracks: ['text'] };
    if (texts.every((t, i) => !i || t.startsWith(texts[i - 1].slice(0, Math.max(0, t.length - 2))) || t.length !== texts[i - 1].length)) return { trigger: 'load', frames: [], typed: true, duration: span(samples, (s) => s.v.text), iterations: 1, easing: 'steps(1)', tracks: ['text'] };
  }
  const clips = new Set(samples.map((s) => s.v.clip).filter(Boolean));
  if (!moved.length && clips.size < 3) return null;
  const size = (k) => { const v = samples.map((s) => s.v[k]); return (Math.max(...v) - Math.min(...v)) / TRACKS[k]; };
  const main = moved.sort((p, q) => size(q) - size(p))[0];
  const val = (s) => (main ? s.v[main] : 0);

  // Scroll-linked? The value only changes in frames where the page scrolled, and it lines up with scrollY.
  let withScroll = 0, alone = 0;
  for (let i = 1; i < samples.length; i++) { const d = Math.abs(val(samples[i]) - val(samples[i - 1])); if (Math.abs(samples[i].sy - samples[i - 1].sy) > 0.3 || (i > 1 && Math.abs(samples[i - 1].sy - samples[i - 2].sy) > 0.3)) withScroll += d; else alone += d; }
  const sy = samples.map((s) => s.sy), syRange = Math.max(...sy) - Math.min(...sy);
  if (main && syRange > 60 && withScroll > alone * 8 && tightness(samples, val) > 0.9) {
    const sorted = [...samples].sort((p, q) => p.sy - q.sy);
    const lo = sorted.find((s) => Math.abs(val(s) - val(sorted[0])) > TRACKS[main]) || sorted[0];
    const hi = [...sorted].reverse().find((s) => Math.abs(val(s) - val(sorted[sorted.length - 1])) > TRACKS[main]) || sorted[sorted.length - 1];
    return { trigger: 'scroll', frames: [frameOf(sorted[0], moved), frameOf(sorted[sorted.length - 1], moved)], scroll: { from: Math.round(lo.sy), to: Math.round(hi.sy) }, duration: 0, iterations: 1, easing: 'linear', tracks: moved };
  }

  // Time-based: trim the still parts.
  const changing = (i) => moved.some((k) => Math.abs(samples[i].v[k] - samples[i - 1].v[k]) > TRACKS[k] / 6) || samples[i].v.clip !== samples[i - 1].v.clip;
  let s = 1, snap = false; while (s < samples.length && !changing(s)) s++;
  let e = samples.length - 1; while (e > s && !changing(e)) e--;
  // Soft starts and stops creep along below that limit, so follow them to where they truly rest.
  const apart = (i, j) => moved.some((k) => Math.abs(samples[i].v[k] - samples[j].v[k]) > TRACKS[k] * 0.06);
  while (e < samples.length - 1 && apart(e, samples.length - 1)) e++;
  while (s > 1 && apart(s - 1, 0)) s--;
  // An entrance often snaps to its start state first. The motion is what follows that snap.
  if (main) { const all = samples.slice(s - 1, e + 1).map(val), range = Math.max(...all) - Math.min(...all); for (let i = s; i < Math.min(e - 3, s + 4); i++) if (Math.abs(val(samples[i]) - val(samples[i - 1])) > range * 0.7) { s = i + 1; snap = true; break; } }
  const seg = samples.slice(s - 1, e + 1);
  if (seg.length < 3) return null;
  const T = seg[seg.length - 1].t - seg[0].t;

  // Turning at one steady speed from the first moment to the last is a spin.
  if (main === 'rotate' && T > 600 && s <= 2 && e >= samples.length - 3) {
    const a = seg[0], z = seg[seg.length - 1], by = z.v.rotate - a.v.rotate, off = Math.max(...seg.map((x) => Math.abs((x.v.rotate - a.v.rotate) / by - (x.t - a.t) / T)));
    if (Math.abs(by) > 20 && off < 0.06) return { trigger: 'loop', frames: [{ transform: 'rotate(0deg)' }, { transform: `rotate(${by > 0 ? 360 : -360}deg)` }], duration: Math.round((T * 360) / Math.abs(by) / 50) * 50, iterations: Infinity, easing: 'linear', tracks: ['rotate'] };
  }

  // Loop? The main value passes the same place, moving the same way, at regular times.
  const loop = main && period(seg, val);
  if (loop) {
    const start = seg[0].t + loop.offset, cycle = seg.filter((x) => x.t >= start && x.t <= start + loop.period);
    const jump = cycle.length > 4 && Math.abs(val(cycle[cycle.length - 1]) - val(cycle[0])) > size(main) * TRACKS[main] * 0.8;
    const pick = jump ? [cycle[0], cycle[cycle.length - 1]] : thin(cycle, 5);
    return { trigger: 'loop', frames: pick.map((x) => ({ ...frameOf(x, moved), offset: round((x.t - start) / loop.period, 3) })), duration: Math.round(loop.period), iterations: Infinity, easing: jump ? 'linear' : 'ease-in-out', tracks: moved };
  }

  const v0 = val(seg[0]), v1 = val(seg[seg.length - 1]);
  if (!main || Math.abs(v1 - v0) < TRACKS[main]) return { trigger: 'state', frames: thin(seg, 7).map((x) => ({ ...frameOf(x, moved), offset: round((x.t - seg[0].t) / T, 3) })), duration: Math.round(T), iterations: 1, easing: 'linear', tracks: moved };
  // Keep some of the stillness on both sides: it pins down where the motion really starts and ends.
  const wide = samples.slice(Math.max(0, snap ? s - 1 : s - 9), e + 14).map((x) => [x.t - seg[0].t, (val(x) - v0) / (v1 - v0)]), fit = fitMotion(wide, T, snap);
  // After a snap the first painted frame is already a little way in, so step back to where it began.
  if (fit.skipped) { const back = {}; for (const k of moved) back[k] = whole(seg[seg.length - 1].v[k] - (seg[seg.length - 1].v[k] - seg[0].v[k]) / (1 - fit.skipped), k); seg[0] = { ...seg[0], v: { ...seg[0].v, ...back } }; }
  return { trigger: 'view', frames: [frameOf(tidy(seg[0]), moved), frameOf(tidy(seg[seg.length - 1]), moved)], duration: fit.duration, startedAt: seg[0].t + fit.start, iterations: 1, easing: fit.easing, overshoot: fit.overshoot, tracks: moved };
}
// The first and last frame we catch sit a hair away from the real start and rest.
const whole = (v, k) => (/^[xy]$/.test(k) && Math.abs(v - Math.round(v)) < 0.35 ? Math.round(v) : /opacity|scale/.test(k) ? near(v, [0, 1], 0.04) : v);
const near = (v, to, by) => { for (const t of to) if (v != null && Math.abs(v - t) <= by) return t; return v; };
const tidy = (x) => ({ ...x, v: { ...x.v, x: near(x.v.x, [0], 1.6), y: near(x.v.y, [0], 1.6), scaleX: near(x.v.scaleX, [0, 1], 0.02), scaleY: near(x.v.scaleY, [0, 1], 0.02), rotate: near(x.v.rotate, [0, 90, 180, 360, -90, -180, -360], 1), rotateX: near(x.v.rotateX, [0, 90, 180, -90, -180], 1.2), rotateY: near(x.v.rotateY, [0, 90, 180, -90, -180], 1.2), blur: near(x.v.blur, [0], 0.4), opacity: near(x.v.opacity, [0, 1], 0.04) } });
const span = (samples, get) => { let a = -1, b = 0; for (let i = 1; i < samples.length; i++) if (get(samples[i]) !== get(samples[i - 1])) { if (a < 0) a = samples[i - 1].t; b = samples[i].t; } return Math.round(b - a); };
const thin = (list, n) => (list.length <= n ? list : Array.from({ length: n }, (_, i) => list[Math.round((i * (list.length - 1)) / (n - 1))]));

function tightness(samples, val) {
  // How well does scrollY alone predict the value? 1 = perfectly.
  const bins = new Map(); const vs = samples.map(val), range = Math.max(...vs) - Math.min(...vs) || 1;
  samples.forEach((s, i) => { const k = Math.round(s.sy / 12); (bins.get(k) || bins.set(k, []).get(k)).push(vs[i]); });
  let err = 0, n = 0;
  for (const b of bins.values()) { const m = b.reduce((p, q) => p + q, 0) / b.length; for (const v of b) { err += Math.abs(v - m); n++; } }
  return 1 - (err / n / range) * 2;
}
function period(seg, val) {
  const T = seg[seg.length - 1].t - seg[0].t; if (T < 900) return null;
  const vs = seg.map(val), lo = Math.min(...vs), hi = Math.max(...vs), range = hi - lo, mid = (lo + hi) / 2;
  // sawtooth: a sudden jump back
  const jumps = []; for (let i = 1; i < vs.length; i++) if (Math.abs(vs[i] - vs[i - 1]) > range * 0.7) jumps.push(seg[i].t);
  if (jumps.length >= 2) return { period: (jumps[jumps.length - 1] - jumps[0]) / (jumps.length - 1), offset: jumps[0] - seg[0].t };
  const ups = []; for (let i = 1; i < vs.length; i++) if (vs[i - 1] < mid && vs[i] >= mid) ups.push(seg[i].t);
  if (ups.length >= 3) { const gaps = ups.slice(1).map((u, i) => u - ups[i]), m = gaps.reduce((a, b) => a + b, 0) / gaps.length; if (gaps.every((g) => Math.abs(g - m) < m * 0.2)) return { period: m, offset: ups[0] - seg[0].t }; }
  return null;
}
const TABLES = Object.entries(CURVES).map(([name, c]) => [name, Float64Array.from({ length: 129 }, (_, i) => curveAt(c, i / 128))]);
const along = (table, x) => { if (x <= 0) return 0; if (x >= 1) return 1; const i = Math.floor(x * 128), f = x * 128 - i; return table[i] + (table[Math.min(128, i + 1)] - table[i]) * f; };
// Finds the curve, length and start that best explain what was seen. A soft stop looks finished long before it is,
// so the true length can be well past the last visible change. `points` are [ms, 0..1], `seen` is the visible length.
export function fitMotion(points, seen, cut = false) {
  const peak = Math.max(...points.map((p) => p[1])), step = Math.max(1, Math.ceil(points.length / 60)), pts = points.filter((_, i) => i % step === 0);
  const miss = (table, d, at) => { let s = 0; const c0 = cut ? along(table, -at / d) : 0; if (c0 > 0.4) return 9; for (const [t, y] of pts) s += ((along(table, (t - at) / d) - c0) / (1 - c0) - y) ** 2; return Math.sqrt(s / pts.length); };
  let best = { err: 9 };
  for (const [name, table] of TABLES) {
    let own = { err: 9, table };
    const look = (d, at) => { if (cut && (at > 0 || at < -17)) return; const err = miss(table, d, at) + Math.max(0, d / seen - 1) * 0.0003; if (err < own.err) own = { err, name, table, d, at }; };
    for (let i = 0; i < 24; i++) { const d = seen * (0.94 + i * 0.075); for (let k = 0; k < 7; k++) look(d, cut ? -2.8 * k : 16 - ((Math.max(0, d - seen) + 32) * k) / 6); }
    for (const w of [0.03, 0.01, 0.003]) { const { d, at } = own; for (let i = -3; i <= 3; i++) for (let k = -3; k <= 3; k++) look(d * (1 + i * w), at + k * (cut ? 30 * w : d * w * 0.5)); }
    if (own.err < best.err) best = own;
  }
  if (best.err < 0.03 && !(peak > 1.02 && !/1\.56/.test(best.name))) return { easing: best.name, duration: neat(best.d), start: best.at, skipped: cut ? along(best.table, -best.at / best.d) : 0, overshoot: peak > 1.02 };
  const inside = points.filter((p) => p[0] >= 0 && p[0] <= seen).map((p) => [p[0] / seen, p[1]]);
  return { easing: tracedEase(inside), duration: neat(seen), start: 0, overshoot: peak > 1.02 };
}
// People write 600ms, not 588ms.
const neat = (d) => { for (const [to, by] of [[100, 0.035], [50, 0.025]]) { const r = Math.round(d / to) * to; if (r && Math.abs(d - r) <= Math.max(6, d * by)) return r; } return Math.round(d / 10) * 10 || Math.round(d); };
function tracedEase(curve) {
  const pts = Array.from({ length: 17 }, (_, i) => { const x = i / 16; let j = 1; while (j < curve.length - 1 && curve[j][0] < x) j++; const [x0, y0] = curve[j - 1], [x1, y1] = curve[j]; return round(y0 + (y1 - y0) * Math.min(1, Math.max(0, (x - x0) / (x1 - x0 || 1))), 3); });
  pts[0] = 0; pts[16] = 1;
  return `linear(${pts.join(', ')})`;
}
function frameOf(s, tracks) {
  const v = s.v, f = {}, t = [];
  if (tracks.includes('opacity')) f.opacity = String(round(v.opacity));
  if (tracks.includes('x') || tracks.includes('y')) t.push(`translate(${round(v.x, 1)}px, ${round(v.y, 1)}px)`);
  if (tracks.includes('scaleX') || tracks.includes('scaleY')) t.push(Math.abs(v.scaleX - v.scaleY) < 0.01 ? `scale(${round(v.scaleX, 3)})` : `scale(${round(v.scaleX, 3)}, ${round(v.scaleY, 3)})`);
  if (tracks.includes('rotate')) t.push(`rotate(${round(v.rotate, 1)}deg)`);
  if (tracks.includes('rotateX')) t.push(`rotateX(${round(v.rotateX, 1)}deg)`);
  if (tracks.includes('rotateY')) t.push(`rotateY(${round(v.rotateY, 1)}deg)`);
  if (t.length) f.transform = t.join(' ');
  if (tracks.includes('blur')) f.filter = `blur(${round(v.blur, 1)}px)`;
  if (tracks.includes('bpx')) f.backgroundPosition = `${round(v.bpx, 1)}px 0`;
  if (tracks.includes('dash')) f.strokeDashoffset = String(round(v.dash, 1));
  if (!t.length) { if (tracks.includes('width')) f.width = `${round(v.width)}px`; if (tracks.includes('height')) f.height = `${round(v.height)}px`; }
  if (v.clip) f.clipPath = v.clip;
  return f;
}
