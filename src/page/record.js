// Watches an element for a few seconds and works out the motion from what it actually did.
// This is how we read animations hidden inside bundled JavaScript.
import { nameMotion, readSamples, readTransform } from '../shared/motion.js';
import { ownText, pathTo, refOf, textOf } from './dom.js';

const MAX_MS = 12000, MAX_ELS = 70;

function targets(root) {
  const all = [root, ...root.querySelectorAll('*')].filter((e) => !['SCRIPT', 'STYLE', 'BR'].includes(e.tagName));
  const score = (e) => (e === root ? 9 : 0) + (e.getAttribute('style') ? 4 : 0) + (getComputedStyle(e).willChange !== 'auto' ? 3 : 0) + (getComputedStyle(e).transform !== 'none' ? 2 : 0) + (getComputedStyle(e).transitionDuration !== '0s' ? 1 : 0);
  return all.length <= MAX_ELS ? all : all.map((e) => [score(e), e]).sort((a, b) => b[0] - a[0]).slice(0, MAX_ELS).map((x) => x[1]);
}
function read(el, leaf) {
  const cs = getComputedStyle(el), t = readTransform({ transform: cs.transform, translate: cs.translate, scale: cs.scale, rotate: cs.rotate });
  const clip = cs.clipPath !== 'none' ? cs.clipPath : '';
  return { opacity: +cs.opacity, x: t.x, y: t.y, scaleX: t.scaleX, scaleY: t.scaleY, rotate: t.rotate, rotateX: t.rotateX, rotateY: t.rotateY, blur: parseFloat(cs.filter.match(/blur\(([\d.]+)/)?.[1] || 0), bpx: parseFloat(cs.backgroundPositionX) || 0, dash: parseFloat(cs.strokeDashoffset) || 0, width: el.offsetWidth ?? 0, height: el.offsetHeight ?? 0, clip, ...(leaf && { text: el.textContent.slice(0, 80) }) };
}

export function record(root, { onTick, signal, max = MAX_MS } = {}) {
  return new Promise((done) => {
    const list = targets(root).map((el) => ({ el, leaf: !el.children.length && !!ownText(el) && el.textContent.length < 80, samples: [] }));
    const t0 = performance.now(), pointer = [];
    const enter = () => pointer.push({ t: performance.now() - t0, on: true }), leave = () => pointer.push({ t: performance.now() - t0, on: false });
    root.addEventListener('pointerenter', enter); root.addEventListener('pointerleave', leave);
    let over = false;
    const stop = () => { if (over) return; over = true; root.removeEventListener('pointerenter', enter); root.removeEventListener('pointerleave', leave); done(conclude(root, list, pointer)); };
    signal?.addEventListener('abort', stop);
    const tick = (now) => {
      if (over) return; const t = now - t0; // the frame's own clock, the one animations run on
      for (const x of list) if (x.el.isConnected) x.samples.push({ t, sy: scrollY, v: read(x.el, x.leaf) });
      onTick?.(t, max);
      if (t >= max) return stop();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function conclude(root, list, pointer) {
  const facts = [];
  for (const { el, samples } of list) {
    // Hover? Look only at the time between pointing and leaving.
    let use = samples, hover = false;
    const on = pointer.find((p) => p.on);
    if (on) {
      const off = pointer.find((p) => !p.on && p.t > on.t)?.t ?? Infinity, inside = samples.filter((s) => s.t >= on.t - 30 && s.t <= off), before = samples.filter((s) => s.t < on.t - 30);
      const quiet = before.length < 3 || !readSamples(before); const r = inside.length > 4 && quiet ? readSamples(inside) : null;
      if (r && r.trigger !== 'scroll' && r.trigger !== 'loop' && (r.startedAt ?? 0) < on.t + 220) { use = inside; hover = true; }
    }
    const f = readSamples(use); if (!f) continue;
    if (hover) f.trigger = 'hover';
    // A twitch at the edge of the recording is not an animation worth keeping.
    if (f.trigger === 'view' && f.frames.length && !f.overshoot) { const a = readTransform(f.frames[0]), z = readTransform(f.frames[f.frames.length - 1]), slight = f.tracks.every((k) => k === 'x' || k === 'y') && Math.hypot(a.x - z.x, a.y - z.y) < 5; if (f.duration < 100 || slight) continue; }
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    facts.push({ ...f, source: 'Recorded', el, onChild: hover && el !== root, isImage: /^(img|video|picture)$/.test(el.localName), small: r.width < 64, thin: r.height <= 3, text: !!ownText(el), wideGradient: parseFloat(cs.backgroundSize) > 150, clipped: /hidden|clip/.test(getComputedStyle(el.parentElement || el).overflow) });
  }
  // Same motion on several elements, started one after another = stagger.
  const groups = new Map();
  for (const f of facts) { const k = `${f.trigger}|${f.tracks.slice().sort()}|${f.el.localName}|${Math.round(readTransform(f.frames[0] || {}).y / 6)}`; (groups.get(k) || groups.set(k, []).get(k)).push(f); }
  return [...groups.values()].map((g) => {
    const f = g[0], starts = g.map((x) => x.startedAt).filter((x) => x != null).sort((a, b) => a - b), gaps = starts.slice(1).map((s, i) => s - starts[i]).filter((x) => x > 4);
    f.count = g.length; f.stagger = g.length > 2 && gaps.length >= g.length - 2 ? gaps.sort((a, b) => a - b)[gaps.length >> 1] : 0;
    if (g.length > 2 && f.text && g.every((x) => (x.el.textContent || '').trim().split(/\s+/).length <= 2)) f.pieces = g.length;
    const el = f.el, name = nameMotion(f), rr = el.getBoundingClientRect(), refs = g.map((x) => refOf(x.el || el)); delete f.el;
    return { ...f, ...name, iterations: f.iterations === Infinity ? -1 : f.iterations, ref: refOf(el), refs, sel: pathTo(el), on: textOf(el, 48) || el.localName, uses: g.length, w: Math.round(rr.width), h: Math.round(rr.height), top: rr.top + scrollY };
  }).sort((a, b) => (b.trigger !== 'state') - (a.trigger !== 'state') || b.uses - a.uses).slice(0, 12);
}
