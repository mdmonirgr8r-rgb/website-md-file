// Pictures that move without keyframes: WebGL and canvas scenes, and looping videos. Some are a fixed layer behind the whole page, so they are found by place, not by nesting.
import { NAMES } from '../shared/names.js';
import { parseColour } from '../shared/colour.js';
import { everything, ownText, pathTo, px, refOf } from './dom.js';

const DRAWN = /three|spline|unicorn|pixi|ogl|babylon|curtains/i;
const held = (el) => { for (let p = el; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).position === 'fixed') return true; return false; };
const hidden = (el) => { for (let p = el; p && p !== document.documentElement; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return true; } return false; };
const shared = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
const screenBox = () => ({ left: 0, top: 0, right: innerWidth, bottom: innerHeight });
const cutTo = (r) => ({ left: Math.max(0, r.left), top: Math.max(0, r.top), right: Math.min(innerWidth, r.right), bottom: Math.min(innerHeight, r.bottom) });
const area = (r) => Math.max(0, r.right - r.left) * Math.max(0, r.bottom - r.top);
const solid = (n) => { if (/^(img|video|canvas|picture|iframe)$/.test(n.localName)) return true; const cs = getComputedStyle(n), c = parseColour(cs.backgroundColor); return +cs.opacity > 0.9 && ((c && c.a > 0.9) || /url\(/.test(cs.backgroundImage)); };
// Is the scene in front of this part or behind it, and can it be seen there at all? Asked at nine spots both cover.
function place(el, scene, box) {
  const cover = [], spots = cutTo(box);
  if (area(spots) < 400) { for (let p = el; p && p !== document.body && !p.contains(scene); p = p.parentElement) cover.push(p); const r = el.getBoundingClientRect(); for (const k of el.children) if (area(k.getBoundingClientRect()) > area(r) * 0.85) cover.push(k); return { over: false, seen: !cover.some(solid) }; }
  const old = [scene.style.getPropertyValue('pointer-events'), scene.style.getPropertyPriority('pointer-events')]; scene.style.setProperty('pointer-events', 'auto', 'important'); let over = 0, seen = 0, asked = 0;
  try { for (const x of [0.08, 0.5, 0.92]) for (const y of [0.1, 0.5, 0.9]) { const all = document.elementsFromPoint(spots.left + (spots.right - spots.left) * x, spots.top + (spots.bottom - spots.top) * y), a = all.indexOf(scene), b = all.findIndex((e) => e === el || el.contains(e)); if (a < 0) continue; asked++; if (b >= 0) over += a < b ? 1 : -1; if (!all.slice(0, a).some(solid)) seen++; } }
  finally { if (old[0]) scene.style.setProperty('pointer-events', ...old); else scene.style.removeProperty('pointer-events'); }
  return { over: over > 0, seen: !asked || seen > 1 };
}
// Where words stand, so their colour does not count as a colour of the scene.
export const wordBoxes = (el) => [el, ...el.querySelectorAll('*')].slice(0, 900).filter((n) => ownText(n)).map((n) => n.getBoundingClientRect()).filter((r) => r.width && r.bottom > 0 && r.top < innerHeight).slice(0, 200).map((r) => [r.left, r.top, r.right, r.bottom].map(Math.round));

export function scenesIn(root, libs = []) {
  const out = [], tool = libs.find((l) => DRAWN.test(l.name)), full = root ? root.getBoundingClientRect() : screenBox();
  for (const el of everything().filter((e) => e.localName === 'canvas' || e.localName === 'video')) {
    const r = el.getBoundingClientRect(); if (r.width < 160 || r.height < 120 || hidden(el)) continue;
    const inside = !root || root === el || root.contains(el), fixed = held(el);
    if (!inside) {
      // A scene behind the content belongs to a section, not to every button on it.
      if (full.right - full.left < innerWidth * 0.4 || full.bottom - full.top < 160) continue;
      // A fixed scene stays in the window, so it will stand behind a section that has not been scrolled to yet.
      const away = fixed && !area(cutTo(full)), mine = away ? { left: full.left, right: full.right, top: 0, bottom: Math.min(innerHeight, full.bottom - full.top) } : fixed ? cutTo(full) : full; if (!area(mine) || shared(mine, r) / area(mine) < 0.3) continue;
    } else if (root && root !== el && area(r) < area(full) * 0.04) continue;
    const video = el.localName === 'video', alone = video && !(el.loop || el.autoplay || (el.muted && !el.controls)); if (alone && !(root && inside)) continue; // a video with a play button counts when it was selected
    const engine = video ? '' : (el.dataset.engine || '').replace(/\s*-\s*modified.*$/i, '').slice(0, 40) || (tool ? [tool.name, tool.version && `r${tool.version}`.replace(/^rr/, 'r')].filter(Boolean).join(' ') : ''), id = video ? 'video-loop' : engine ? 'webgl-scene' : 'canvas-scene';
    const spot = root && !inside ? place(root, el, full) : { over: false, seen: true }, on = spot.over, n = NAMES[alone ? 'video' : id]; if (!spot.seen) continue;
    out.push({ id, name: n.name, aka: n.aka, says: n.says, find: n.find, sure: 'sure', source: video ? 'Video' : 'Scene', trigger: 'loop', frames: [], iterations: -1, uses: 1, ref: refOf(el), sel: pathTo(el), what: n.name, on: '', w: Math.round(r.width), h: Math.round(r.height), top: r.top + scrollY,
      why: [video ? alone ? 'It is a video element that waits for a click.' : 'It is a video element that plays by itself.' : 'It is a canvas element, so JavaScript draws every frame.', engine && `It is drawn by ${engine}.`, !inside && `It lies ${on ? 'over' : 'behind'} this part of the page.`].filter(Boolean),
      scene: { engine, w: Math.round(r.width), h: Math.round(r.height), fixed, radius: getComputedStyle(el).borderTopLeftRadius, over: on, behind: !on && (!inside || px(getComputedStyle(el).zIndex) < 0 || getComputedStyle(el).position === 'absolute' || fixed), length: video && Number.isFinite(el.duration) ? el.duration : 0 } });
  }
  // Two layers of the same size are one scene to a reader. Biggest first.
  return out.sort((a, b) => b.w * b.h - a.w * a.h).filter((m, i, a) => a.findIndex((x) => x.id === m.id && Math.abs(x.w - m.w) < 8 && Math.abs(x.h - m.h) < 8 && Math.abs(x.top - m.top) < 8) === i).slice(0, 4);
}

// The motions of one section, small enough to travel with the section list.
const slim = (m) => ({ id: m.id, name: m.name, on: m.on, what: m.what, trigger: m.trigger, frames: (m.frames || []).length > 1 ? [m.frames[0], m.frames.at(-1)] : [], duration: m.duration, delay: m.delay, easing: m.easing, stagger: m.stagger, iterations: m.iterations, guessTiming: m.guessTiming, numbers: m.numbers, ...(m.scene && { scene: m.scene }) });
export function movesOf(el, motion, find) { return motion.filter((m) => !m.wide && [m.ref, ...(m.refs || [])].some((r) => { const e = find(r); return e && el.contains(e); })).slice(0, 8).map(slim); }

// Scroll one part of the page past the window at an even pace, so it can be filmed.
export async function glide(el, ms, on) {
  const r = el.getBoundingClientRect(), d = document.documentElement, was = scrollY, old = d.style.scrollBehavior, top = r.top + scrollY, a = Math.max(0, top - innerHeight * 0.75), z = Math.min(d.scrollHeight - innerHeight, top + Math.min(r.height, innerHeight * 3) - innerHeight * 0.35), t0 = performance.now(); d.style.scrollBehavior = 'auto';
  scrollTo(0, a); await new Promise((f) => setTimeout(f, 250)); on?.();
  try { await new Promise((done) => { const from = performance.now(), step = (n) => { const p = Math.min(1, (n - from) / ms); scrollTo(0, a + (z - a) * p); if (p < 1) requestAnimationFrame(step); else done(); }; requestAnimationFrame(step); }); } finally { scrollTo(0, was); d.style.scrollBehavior = old; }
  return { from: Math.round(a), to: Math.round(z), took: performance.now() - t0 };
}
