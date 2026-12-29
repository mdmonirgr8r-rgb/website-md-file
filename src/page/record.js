// Watches one element while you use it. Every frame it reads what really changed, then works out the motion from that.
// This is how animations hidden inside bundled JavaScript become readable.
import { nameMotion, readSamples, readTransform } from '../shared/motion.js';
import { bare, ownText, pathTo, refOf, textOf } from './dom.js';
import { namePart } from './identify.js';

export const MAX_MS = 30000; const MAX_ELS = 70, MAX_TRACKS = 30, MAX_KEYS = 420;

function targets(root) {
  const all = [root, ...root.querySelectorAll('*')].filter((e) => !['SCRIPT', 'STYLE', 'BR'].includes(e.tagName));
  const score = (e) => (e === root ? 9 : 0) + (e.getAttribute('style') ? 4 : 0) + (getComputedStyle(e).willChange !== 'auto' ? 3 : 0) + (getComputedStyle(e).transform !== 'none' ? 2 : 0) + (getComputedStyle(e).transitionDuration !== '0s' ? 1 : 0);
  return all.length <= MAX_ELS ? all : all.map((e) => [score(e), e]).sort((a, b) => b[0] - a[0]).slice(0, MAX_ELS).map((x) => x[1]);
}
// v: numbers used to recognise the motion. s: the plain CSS values, used to replay it and to list what changed.
function read(el, leaf) {
  const cs = getComputedStyle(el), t = readTransform({ transform: cs.transform, translate: cs.translate, scale: cs.scale, rotate: cs.rotate }), clip = cs.clipPath !== 'none' ? cs.clipPath : '';
  return {
    v: { opacity: +cs.opacity, x: t.x, y: t.y, scaleX: t.scaleX, scaleY: t.scaleY, rotate: t.rotate, rotateX: t.rotateX, rotateY: t.rotateY, blur: parseFloat(cs.filter.match(/blur\(([\d.]+)/)?.[1] || 0), bpx: parseFloat(cs.backgroundPositionX) || 0, dash: parseFloat(cs.strokeDashoffset) || 0, width: el.offsetWidth ?? 0, height: el.offsetHeight ?? 0, clip, ...(leaf && { text: el.textContent.slice(0, 80) }) },
    s: { opacity: cs.opacity, transform: cs.transform, translate: cs.translate, scale: cs.scale, rotate: cs.rotate, filter: cs.filter, clipPath: cs.clipPath, color: cs.color, backgroundColor: cs.backgroundColor, borderColor: cs.borderTopWidth === '0px' ? '' : cs.borderTopColor, boxShadow: cs.boxShadow, borderRadius: cs.borderTopLeftRadius, backgroundPosition: cs.backgroundPosition, strokeDashoffset: cs.strokeDashoffset, width: `${el.offsetWidth ?? 0}px`, height: `${el.offsetHeight ?? 0}px` },
  };
}
const equal = (a, b) => { for (const k in a) if (a[k] !== b[k]) return false; return true; };
const who = (el) => { const t = textOf(el, 34), n = namePart(el).name; return t && !/^(section|container|stack|row)$/i.test(n) ? `${n} “${t}”` : t ? `“${t}”` : n; };

// Starts at once and keeps going until stop() or the limit. pause() leaves a gap that is cut out of the result.
export function startRecording(root, { onTick, max = MAX_MS, load = false } = {}) {
  const list = targets(root).map((el) => ({ el, leaf: !el.children.length && !el.isContentEditable && !!ownText(el) && el.textContent.length < 80, takes: [[]] }));
  const events = [], pointer = [[]], path = [[]], home = root.getBoundingClientRect(), homeY = scrollY;
  let t = 0, last = 0, state = 'on', raf = 0, done, frames = 0; const finished = new Promise((r) => { done = r; });
  const note = (type, label, more) => { if (state === 'on' && events.length < 300) events.push({ t: Math.round(t), type, label, ...more }); };
  const inRoot = (e) => root.contains(e.target), name = (e) => who(e.target.closest?.('button,a,input,[role=button]') || (bare(e.target) ? root : e.target));
  let sy = scrollY, scrollAt = null, over = false;
  const on = [
    [root, 'pointerenter', (e) => { if (e.target !== root) return; over = true; pointer.at(-1).push({ t, on: true }); note('enter', 'Pointer moved onto it'); }],
    [root, 'pointerleave', (e) => { if (e.target !== root) return; over = false; pointer.at(-1).push({ t, on: false }); note('leave', 'Pointer left it'); }],
    [window, 'pointermove', (e) => { if (state === 'on') path.at(-1).push({ t, x: e.clientX - home.left - home.width / 2, y: e.clientY + (scrollY - homeY) - home.top - home.height / 2 }); }],
    [window, 'pointerdown', (e) => inRoot(e) && note('press', `Pressed ${name(e)}`)],
    [window, 'click', (e) => inRoot(e) && note('click', `Clicked ${name(e)}`)],
    [window, 'focusin', (e) => inRoot(e) && note('focus', `Focused ${name(e)}`)],
    [window, 'keydown', (e) => inRoot(e) && note('key', 'A key was pressed')], // never which key
    [window, 'scroll', () => { if (state !== 'on') return; if (scrollAt && t - scrollAt.last < 220) { scrollAt.last = t; scrollAt.e.to = Math.round(scrollY); scrollAt.e.end = Math.round(t); scrollAt.e.label = `Scrolled ${Math.abs(scrollAt.e.to - scrollAt.e.from)}px ${scrollAt.e.to >= scrollAt.e.from ? 'down' : 'up'}`; } else { const e = { t: Math.round(t), type: 'scroll', label: 'Scrolled', from: Math.round(sy), to: Math.round(scrollY), end: Math.round(t) }; if (events.length < 300) events.push(e); scrollAt = { last: t, e }; } sy = scrollY; }],
  ];
  for (const [who2, n, f] of on) who2.addEventListener(n, f, { capture: true, passive: true });
  const watch = new MutationObserver((all) => { let added = 0, gone = 0; const seen = new Set(); for (const m of all) { if (m.type === 'childList') { added += [...m.addedNodes].filter((n) => n.nodeType === 1).length; gone += [...m.removedNodes].filter((n) => n.nodeType === 1).length; continue; } const now = m.target.getAttribute(m.attributeName), key = `${m.attributeName}${refOf(m.target)}`; if (now === m.oldValue || seen.has(key)) continue; seen.add(key); if (m.attributeName === 'class') { const a = new Set((m.oldValue || '').split(/\s+/)), b = new Set((now || '').split(/\s+/)), plus = [...b].filter((c) => c && !a.has(c)), minus = [...a].filter((c) => c && !b.has(c)); if (plus.length + minus.length) note('class', [plus.length && `Class added: ${plus.slice(0, 3).join(', ')}`, minus.length && `${plus.length ? 'class' : 'Class'} removed: ${minus.slice(0, 3).join(', ')}`].filter(Boolean).join(', ')); } else note('state', `${m.attributeName} is now ${now === null ? 'gone' : `“${String(now).slice(0, 30)}”`}`); } if (added) note('dom', `${added} ${added === 1 ? 'element' : 'elements'} added`); if (gone) note('dom', `${gone} ${gone === 1 ? 'element' : 'elements'} removed`); });
  watch.observe(root, { subtree: true, childList: true, attributes: true, attributeOldValue: true, attributeFilter: ['class', 'open', 'hidden', 'aria-expanded', 'aria-selected', 'aria-hidden', 'data-state'] });

  const tick = (now) => {
    if (state === 'off') return; raf = requestAnimationFrame(tick);
    if (state === 'paused') { last = 0; return; } // the frame's own clock, the one animations run on
    if (last) t += now - last; last = now; frames++;
    for (const x of list) if (x.el.isConnected) { const r = read(x.el, x.leaf), take = x.takes.at(-1), old = take.at(-1); take.push({ t, sy: scrollY, v: old && equal(r.v, old.v) ? old.v : r.v, s: old && equal(r.s, old.s) ? old.s : r.s }); }
    onTick?.(t, max); if (t >= max) stop('limit');
  };
  raf = requestAnimationFrame(tick);
  function stop(why = 'user') {
    if (state === 'off') return finished; state = 'off'; cancelAnimationFrame(raf); watch.disconnect(); for (const [who2, n, f] of on) who2.removeEventListener(n, f, { capture: true });
    const motion = []; for (let i = 0; i < pointer.length; i++) for (const m of conclude(root, list, i, pointer[i], path[i], load)) if (!motion.some((x) => x.id === m.id && x.trigger === m.trigger && x.ref === m.ref)) motion.push(m);
    done({ motion: motion.slice(0, 12), ...story(root, list, events, t), full: Math.round(t), fps: t ? Math.round((frames / t) * 1000) : 0, ended: why }); return finished;
  }
  return {
    stop, finished, get time() { return t; }, get state() { return state; }, get count() { return events.length; },
    pause() { if (state !== 'on') return; note('pause', 'Paused'); state = 'paused'; },
    resume() { if (state !== 'paused') return; state = 'on'; last = 0; list.forEach((x) => x.takes.push([])); pointer.push(over ? [{ t, on: true }] : []); path.push([]); scrollAt = null; note('resume', 'Went on'); },
  };
}

// ---- What moved, as a timeline that can be played again -------------------------------------------
const ZERO = { opacity: '1', transform: 'none', translate: 'none', scale: 'none', rotate: 'none', filter: 'none', clipPath: 'none', boxShadow: 'none' };
const far = (k, a, b) => a !== b && (!/^(width|height)$/.test(k) || Math.abs(parseFloat(a) - parseFloat(b)) > 1);
function story(root, list, events, total) {
  const moving = [];
  for (const { el, leaf, takes } of list) {
    const all = takes.flat(); if (all.length < 2) continue; const first = all[0].s, props = Object.keys(first).filter((k) => all.some((x) => far(k, x.s[k], first[k])));
    const texts = []; if (leaf) for (const x of all) if (x.v.text !== texts.at(-1)?.[1]) texts.push([Math.round(x.t), x.v.text]);
    if (!props.length && texts.length < 3) continue;
    let keys = []; const put = (x) => keys.push({ t: Math.round(x.t), ...Object.fromEntries(props.map((k) => [k, x.s[k]])) });
    all.forEach((x, i) => { const prev = keys.length ? all[i - 1] : null; if (!i || i === all.length - 1) return put(x); if (x.s === prev?.s) return; const before = keys.at(-1).t; if (x.t - before > 60 && prev.t - before > 1) put(prev); put(x); });
    while (keys.length > MAX_KEYS) keys = keys.filter((_, i) => i % 2 === 0 || i === keys.length - 1);
    const starts = keys.find((k, i) => i && props.some((p) => k[p] !== keys[0][p]))?.t ?? texts[1]?.[0] ?? 0;
    moving.push({ el, label: who(el), props, keys, texts: texts.length > 2 ? texts : [], starts, ends: keys.length > 1 ? keys.findLast((k, i) => i && props.some((p) => k[p] !== keys[i - 1][p]))?.t ?? 0 : texts.at(-1)?.[0] ?? 0, weight: keys.length + props.length * 4 + (el === root ? 20 : 0) });
  }
  moving.sort((a, b) => b.weight - a.weight); moving.splice(MAX_TRACKS);
  // Cut the waiting before and after, so the replay starts where something happens.
  const from = moving.length ? Math.max(0, Math.min(...moving.map((m) => m.starts)) - 250) : 0, to = moving.length ? Math.min(total, Math.max(...moving.map((m) => m.ends)) + 350) : total;
  const changes = []; for (const m of moving) for (const p of m.props) { const vals = m.keys.map((k) => k[p]).filter((v) => v !== ''), a = vals[0], peak = [...vals].sort((x, y) => apart(p, a, y) - apart(p, a, x))[0]; if (a !== undefined && a !== peak && changes.length < 60) changes.push({ on: m.label, prop: p, from: a || ZERO[p] || '', to: peak, back: vals.at(-1) === a }); }
  return { tracks: moving.map(({ weight, starts, ends, ...m }) => m), events, changes, from: Math.round(from), to: Math.round(Math.max(to, from + 300)) };
}
const apart = (p, a, b) => { const n = (v) => (String(v).match(/-?[\d.]+/g) || []).map(Number), x = n(a), y = n(b); return a === b ? 0 : x.length !== y.length ? 1e3 + y.reduce((s, v) => s + Math.abs(v), 0) : x.reduce((s, v, i) => s + Math.abs(v - y[i]), 0.001); };

// ---- Does it follow the pointer? ------------------------------------------------------------------
function follows(samples, path) {
  if (path.length < 12) return null; const pairs = { x: [], y: [], rx: [], ry: [] }; let i = 0;
  for (const s of samples) { while (i < path.length - 1 && path[i + 1].t <= s.t) i++; const p = path[i]; if (p.t > s.t || s.t - p.t > 160) continue; pairs.x.push([p.x, s.v.x]); pairs.y.push([p.y, s.v.y]); pairs.rx.push([p.y, s.v.rotateX]); pairs.ry.push([p.x, s.v.rotateY]); }
  const fit = (list) => { const n = list.length; if (n < 14) return { r: 0, k: 0, range: 0 }; const mx = list.reduce((a, p) => a + p[0], 0) / n, my = list.reduce((a, p) => a + p[1], 0) / n; let xy = 0, xx = 0, yy = 0, lo = Infinity, hi = -Infinity; for (const [a, b] of list) { xy += (a - mx) * (b - my); xx += (a - mx) ** 2; yy += (b - my) ** 2; lo = Math.min(lo, b); hi = Math.max(hi, b); } return { r: xx && yy ? xy / Math.sqrt(xx * yy) : 0, k: xx ? xy / xx : 0, range: hi - lo, lo, hi }; };
  const f = Object.fromEntries(Object.entries(pairs).map(([k, l]) => [k, fit(l)])), good = (o, least) => o.range > least && Math.abs(o.r) > 0.72;
  if (good(f.rx, 1.5) || good(f.ry, 1.5)) return { preset: 'hover-tilt', presetWhy: 'Its angle follows the position of the pointer.', trigger: 'hover', frames: [{ transform: 'perspective(800px) rotateX(0deg) rotateY(0deg)' }, { transform: `perspective(800px) rotateX(${Math.round(Math.max(Math.abs(f.rx.lo || 0), Math.abs(f.rx.hi || 0)) * 10) / 10}deg) rotateY(${Math.round(Math.max(Math.abs(f.ry.lo || 0), Math.abs(f.ry.hi || 0)) * 10) / 10}deg)` }], duration: 300, easing: 'ease-out', iterations: 1 };
  if ((good(f.x, 3) || good(f.y, 3)) && (f.x.k > 0.02 || f.y.k > 0.02)) return { preset: 'magnetic', presetWhy: 'It moves toward the pointer and goes back when the pointer leaves.', trigger: 'pointer', frames: [], duration: 0, iterations: 1, strength: Math.min(1, Math.round(Math.max(f.x.k, f.y.k) * 100) / 100) };
  return null;
}
// Only a colour, border or shadow changed. There is no movement to fit, but there is still something to name.
function paintOnly(samples, hover) {
  const first = samples[0].s, props = ['color', 'backgroundColor', 'borderColor', 'boxShadow', 'borderRadius'].filter((k) => first[k] !== '' && samples.some((x) => x.s[k] !== first[k])); if (!props.length) return null;
  const a = samples.findIndex((x) => props.some((k) => x.s[k] !== first[k])); let b = a; while (b < samples.length - 1 && samples[b + 1].s !== samples[b].s) b++;
  const pick = (s) => Object.fromEntries(props.map((k) => [k, s[k]])); return { trigger: hover ? 'hover' : 'state', frames: [pick(first), pick(samples[b].s)], duration: Math.max(16, Math.round((samples[b].t - samples[Math.max(0, a - 1)].t) / 10) * 10), easing: 'ease', iterations: 1, tracks: props, startedAt: samples[a].t };
}

function conclude(root, list, n, pointer, path, load) {
  const facts = [];
  for (const { el, takes } of list) {
    const samples = takes[n] || []; if (samples.length < 4) continue;
    // Hover? Look only at the time between pointing and leaving.
    let use = samples, hover = false, back = null; const on = pointer.find((p) => p.on), off = on ? pointer.find((p) => !p.on && p.t > on.t)?.t ?? Infinity : 0, inside = on ? samples.filter((s) => s.t >= on.t - 30 && s.t <= off) : [];
    if (on) {
      const before = samples.filter((s) => s.t < on.t - 30 && s.t > on.t - 230), quiet = before.every((s) => s.v === before[0].v), r = inside.length > 4 && quiet ? readSamples(inside) : null;
      if (r && r.trigger !== 'scroll' && r.trigger !== 'loop' && (r.startedAt ?? 0) < on.t + 220) { use = inside; hover = true; }
      // Already under the pointer when this part began: what plays after leaving is the hover, backwards.
      else if (!r && quiet && off < Infinity) { const after = readSamples(samples.filter((s) => s.t >= off - 30)); if (after && !/scroll|loop/.test(after.trigger) && after.frames.length) { hover = true; back = { ...after, frames: [...after.frames].reverse() }; } }
    }
    const f = follows(samples, path) || back || readSamples(use) || paintOnly(inside.length > 4 ? inside : samples, inside.length > 4); if (!f) continue;
    if (hover && !f.preset) f.trigger = 'hover'; if (load && f.trigger === 'view') f.trigger = 'load';
    // A twitch at the edge of the recording is not an animation worth keeping.
    if (f.trigger === 'view' && f.frames.length && !f.overshoot) { const a = readTransform(f.frames[0]), z = readTransform(f.frames[f.frames.length - 1]), slight = f.tracks.every((k) => k === 'x' || k === 'y') && Math.hypot(a.x - z.x, a.y - z.y) < 5; if (f.duration < 100 || slight) continue; }
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    facts.push({ ...f, source: 'Recorded', el, onChild: hover && el !== root, isImage: /^(img|video|picture)$/.test(el.localName), small: r.width < 64, thin: r.height <= 3, text: !!ownText(el), wideGradient: parseFloat(cs.backgroundSize) > 150, clipped: /hidden|clip/.test(getComputedStyle(el.parentElement || el).overflow) });
  }
  // Same motion on several elements, started one after another = stagger.
  const groups = new Map();
  for (const f of facts) { const k = `${f.preset || f.trigger}|${(f.tracks || []).slice().sort()}|${f.el.localName}|${Math.round(readTransform(f.frames[0] || {}).y / 6)}`; (groups.get(k) || groups.set(k, []).get(k)).push(f); }
  return [...groups.values()].map((g) => {
    const f = g[0], starts = g.map((x) => x.startedAt).filter((x) => x != null).sort((a, b) => a - b), gaps = starts.slice(1).map((s, i) => s - starts[i]).filter((x) => x > 4);
    f.count = g.length; f.stagger = g.length > 2 && gaps.length >= g.length - 2 ? gaps.sort((a, b) => a - b)[gaps.length >> 1] : 0;
    if (g.length > 2 && f.text && g.every((x) => (x.el.textContent || '').trim().split(/\s+/).length <= 2)) f.pieces = g.length;
    const el = f.el, name = nameMotion(f), rr = el.getBoundingClientRect(), refs = g.map((x) => refOf(x.el || el)); delete f.el;
    return { ...f, ...name, iterations: f.iterations === Infinity ? -1 : f.iterations, ref: refOf(el), refs, ...(f.onChild && { childRef: refOf(el) }), sel: pathTo(el), on: textOf(el, 48) || el.localName, onSvg: el instanceof SVGElement || undefined, uses: g.length, w: Math.round(rr.width), h: Math.round(rr.height), top: rr.top + scrollY };
  }).sort((a, b) => (b.trigger !== 'state') - (a.trigger !== 'state') || b.uses - a.uses).slice(0, 12);
}
