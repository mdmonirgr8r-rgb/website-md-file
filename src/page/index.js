// The part that lives in the page. It waits for the panel to ask for something and never acts on its own.
import { readCss } from './css.js';
import { lift } from './lift.js';
import { readStyle, iconHint } from './style.js';
import { cssMotion, gsapMotion, scanMotion, waitingMotion } from './motionscan.js';
import { startRecording } from './record.js';
import { toSvg } from './figma.js';
import { frame, outline, picking, removeOverlay, setBar, startPicking, stopPicking } from './picker.js';
import { canReach, reach, sectionOf } from './select.js';
import { nameBackground, nameEffects, namePart } from './identify.js';
import { bare, byRef, clear, family, ownText, pathTo, px, rectOf, refOf, textOf } from './dom.js';
import { glide, movesOf, scenesIn, wordBoxes } from './scenes.js';
import { clipOf } from './clip.js';
import { iconKey } from '../shared/iconkey.js';
import { slug } from '../shared/colour.js';

const ask = (type, data) => chrome.runtime.sendMessage({ to: 'background', type, ...data });
const fetchText = async (url) => { try { return (await ask('fetch-text', { url }))?.text || ''; } catch { return ''; } };
const fetchData = async (url) => { try { return (await ask('fetch-data', { url }))?.data || ''; } catch { return ''; } };

let cssCache = null, cssStamp = '';
async function css() {
  const stamp = document.styleSheets.length + '|' + location.href + '|' + document.querySelectorAll('style').length;
  if (!cssCache || stamp !== cssStamp) { cssCache = await readCss(fetchText); cssStamp = stamp; }
  return cssCache;
}
// Entrances that already played leave no trace, so the ones seen during the first scan are kept.
let known = [];
const remember = (list) => { for (const m of list) if (m.trigger !== 'hover' && !known.some((k) => k.ref === m.ref && k.id === m.id)) known.push(m); };
const knownIn = (el) => known.filter((m) => { const e = byRef(m.ref); return e && (e === el || el.contains(e)); });
const world = async () => { try { return (await ask('probe', {}))?.result || {}; } catch { return {}; } };

// Everything we can say about one element.
async function describe(el) {
  const sheet = await css(), cs = getComputedStyle(el), part = namePart(el), found = [], add = (f, extra = {}) => { if (f && !found.some((x) => x.id === f.id && x.css === f.css && x.kind === f.kind)) found.push({ ...f, ...extra }); };
  const near = [el, ...[...el.querySelectorAll('*')].slice(0, 400)];
  add(nameBackground(el, cs));
  for (const pe of ['::before', '::after']) { const p = getComputedStyle(el, pe); if (p.content !== 'none') add(nameBackground(el, p, pe)); }
  nameEffects(el, cs).forEach((f) => add(f));
  if (!nameBackground(el, cs)) for (let p = el.parentElement, i = 0; p && i < 3; p = p.parentElement, i++) { const r = p.getBoundingClientRect(), q = el.getBoundingClientRect(); if (r.width > q.width * 1.6) break; add(nameBackground(p), { behind: true }); }
  for (const n of near.slice(1, 160)) { const c = getComputedStyle(n), b = nameBackground(n, c); if (b && n.getBoundingClientRect().width > 30) add(b, { within: true }); for (const e of nameEffects(n, c)) if (!['ring', 'soft-shadow', 'inner-shine'].includes(e.id)) add(e, { within: true }); if (found.length > 10) break; }
  const w = await world(), motion = scanMotion(sheet, w, el), scenes = scenesIn(el, w.libs); for (const m of knownIn(el)) if (!motion.some((x) => x.id === m.id && x.trigger === m.trigger)) motion.push(m); motion.splice(10); motion.unshift(...scenes);
  // Point at one logo in a moving strip and the strip is what you want to know about.
  const up = []; for (let p = el.parentElement; p && p !== document.body && up.length < 6; p = p.parentElement) up.push(p);
  const above = [...cssMotion(sheet, up), ...known.filter((m) => m.trigger !== 'hover' && up.some((p) => refOf(p) === m.ref))].filter((m, i, a) => a.findIndex((x) => x.id === m.id) === i);
  for (const m of above.slice(0, 2)) motion.unshift({ ...m, onParent: true });
  const icons = [];
  for (const s of el.localName === 'svg' ? [el] : el.querySelectorAll('svg, i[class], span[class*="material-"]')) { const r = s.getBoundingClientRect(); if (icons.length > 11 || !r.width || r.width > 90) continue; const m = s.localName === 'svg' ? s.outerHTML.slice(0, 9000) : '', use = s.querySelector?.('use')?.getAttribute('href') || '', sym = use.startsWith('#') && document.getElementById(use.slice(1)); const markup = sym ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sym.getAttribute('viewBox') || ''}">${sym.innerHTML}</svg>` : m, key = markup ? iconKey(markup) : ''; if (!markup && !iconHint(s, use)) continue; if (key && icons.some((i) => i.key === key)) continue; icons.push({ key, markup, hint: iconHint(s, use), size: Math.round(r.width), colour: getComputedStyle(s).color, ref: refOf(s), sel: pathTo(s) }); }
  const fonts = new Map();
  for (const n of near) { if (!ownText(n)) continue; const c = getComputedStyle(n), k = [family(c.fontFamily), Math.round(px(c.fontSize)), c.fontWeight].join('|'); if (!fonts.has(k) && fonts.size < 6) fonts.set(k, { family: family(c.fontFamily), size: Math.round(px(c.fontSize) * 10) / 10, weight: c.fontWeight, line: c.lineHeight, spacing: c.letterSpacing, colour: c.color, sample: ownText(n).slice(0, 40) }); }
  const colours = new Map(); for (const n of near) { const c = getComputedStyle(n); for (const v of [c.backgroundColor, ownText(n) ? c.color : '', px(c.borderTopWidth) ? c.borderTopColor : '']) if (!clear(v)) colours.set(v, (colours.get(v) || 0) + 1); }
  const picture = el.localName === 'img' ? { src: el.currentSrc || el.src, w: el.naturalWidth, h: el.naturalHeight, alt: el.alt } : null;
  const trail = []; for (let p = el; p && p !== document.body && trail.length < 7; p = p.parentElement) { const mover = p !== el && above.find((m) => m.ref === refOf(p)), n = p === el ? part : mover && (mover.id === 'marquee' || /^(container|row|stack|section|list)$/.test(namePart(p).id)) ? mover : namePart(p); if (n.id === 'page' && p !== el) break; if (!trail.length || trail[trail.length - 1].name !== n.name) trail.push({ name: n.name, ref: refOf(p), sel: pathTo(p) }); }
  return { ...part, ref: refOf(el), sel: pathTo(el), rect: rectOf(el), text: textOf(el, 90), found, motion: dress(motion), icons, fonts: [...fonts.values()], colours: [...colours].sort((a, b) => b[1] - a[1]).slice(0, 8).map((c) => c[0]), picture, trail, can: canReach(el), section: sectionOf(el) === el, url: location.href, title: document.title, host: location.host.replace(/^www\./, '') };
}

// How an element looks, in the words a prompt needs.
function lookOf(el, under = el.parentElement) {
  const cs = getComputedStyle(el), r = el.getBoundingClientRect(), t = [el, ...el.querySelectorAll('*')].slice(0, 200).find((e) => ownText(e)), f = t ? getComputedStyle(t) : null; let behind = ''; for (let p = under; p && !behind; p = p.parentElement) { const b = getComputedStyle(p).backgroundColor; if (!clear(b)) behind = b; }
  return { name: namePart(el).name, w: Math.round(r.width), h: Math.round(r.height), bg: cs.backgroundImage !== 'none' && !/^url/.test(cs.backgroundImage) ? cs.backgroundImage.slice(0, 160) : clear(cs.backgroundColor) ? '' : cs.backgroundColor, fg: f?.color || '', font: f ? family(f.fontFamily) : '', size: f ? Math.round(px(f.fontSize)) : 0, weight: f?.fontWeight || '', radius: px(cs.borderTopLeftRadius) ? cs.borderTopLeftRadius : '', border: px(cs.borderTopWidth) ? `${cs.borderTopWidth} ${cs.borderTopStyle} ${cs.borderTopColor}` : '', shadow: cs.boxShadow === 'none' ? '' : cs.boxShadow, behind: behind || 'rgb(255, 255, 255)' };
}
// The real element that moves, copied so it can be played on its own. Several items that play in turn come with the box around them.
const clips = (el) => { let p = el.parentElement; for (let i = 0; i < 3 && p && p !== document.body; i++, p = p.parentElement) if (/hidden|clip/.test(getComputedStyle(p).overflow + getComputedStyle(p).overflowX + getComputedStyle(p).overflowY)) return p; return null; };
async function stage(m) {
  const shown = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }; let el = need(m); const marks = new Map(), size = (e) => e.querySelectorAll('*').length; let kid = m.childRef && byRef(m.childRef);
  const mates = (m.refs || []).map((r) => byRef(r)).filter((e) => e && e !== el && e.isConnected);
  if (!kid && !shown(el)) el = mates.find(shown) || el; // the same motion on another element, when this one is hidden
  let root = el;
  if (kid && kid !== el && el.contains(kid)) { marks.set(kid, 0); } else {
    if (m.stagger > 0 && mates.length) { let p = el.parentElement; while (p && p !== document.body && !mates.slice(0, 11).every((e) => p.contains(e))) p = p.parentElement; if (p && p !== document.body && size(p) < 500 && p.getBoundingClientRect().height < innerHeight * 1.5) root = p; }
    const inside = [el, ...mates].filter((e) => root === e || root.contains(e)).sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1)).slice(0, 24); inside.forEach((e, i) => marks.set(e, i));
    if (root === el && m.clipped) { const c = clips(el); if (c && size(c) < 500 && c.getBoundingClientRect().height < innerHeight * 1.5) root = c; }
  }
  if (size(root) > 900 || /^(body|html)$/.test(root.localName)) return { big: true, look: lookOf(el) };
  if (!shown(root)) return { hidden: true, look: lookOf(el) };
  await loadPictures(root); return { lifted: lift(root, await css(), 'stage', [], marks), look: lookOf(el, root.parentElement) };
}

const need = (m) => { const el = byRef(m.ref, m.sel); if (!el) throw new Error('That element is no longer on the page. Scan the page again.'); return el; };
const tell = (type, data) => chrome.runtime.sendMessage({ to: 'panel', type, ...data }).catch(() => {});
// What kind of thing moves, for motions on elements without words.
const dress = (list) => { for (const m of list) if (!m.what && !m.wide) { const el = byRef(m.ref, m.sel); if (el) m.what = namePart(el).name; } return list; };
const settle = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

// Wake pictures and entrances that only load near the viewport, then return to where the reader was.
async function warm() {
  const from = scrollY, end = Math.min(document.documentElement.scrollHeight, innerHeight * 14), old = document.documentElement.style.scrollBehavior;
  if (end <= innerHeight * 1.2) return;
  document.documentElement.style.scrollBehavior = 'auto';
  for (let y = 0; y < end; y += innerHeight * 0.9) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
  scrollTo(0, from); document.documentElement.style.scrollBehavior = old; await settle();
}

// Pictures outside the screen are often not loaded yet, and a copy of an empty picture is useless.
async function loadPictures(el) {
  const late = () => [...el.querySelectorAll('img')].filter((i) => { const r = i.getBoundingClientRect(); return r.width > 24 && (!i.complete || i.naturalWidth <= 1 || i.currentSrc.startsWith('data:image/gif')); });
  if (!late().length) return; const from = scrollY, r = el.getBoundingClientRect(), old = document.documentElement.style.scrollBehavior; document.documentElement.style.scrollBehavior = 'auto';
  for (let y = r.top + from; y < r.bottom + from && y < r.top + from + innerHeight * 5; y += innerHeight * 0.8) { scrollTo(0, y - 60); await new Promise((d) => setTimeout(d, 120)); }
  const end = performance.now() + 1500; while (late().length && performance.now() < end) await new Promise((d) => setTimeout(d, 80));
  scrollTo(0, from); document.documentElement.style.scrollBehavior = old;
}

const run = {
  ping: () => ({ born: performance.timeOrigin }),
  async scan() {
    const sheet = await css(), w = await world();
    const motion = scanMotion(sheet, w); remember(motion); // read waiting entrances before scrolling wakes them
    await warm();
    const later = scanMotion(sheet, {}, null, true).filter((m) => !motion.some((x) => x.id === m.id && x.source === m.source && x.duration === m.duration));
    const style = readStyle(sheet), all = dress([...scenesIn(null, w.libs), ...motion, ...later].slice(0, 60)); for (const s of style.sections) { const el = byRef(s.ref); if (el) s.moves = [...scenesIn(el, w.libs).map((m) => movesOf(byRef(m.ref), [m], byRef)[0]), ...movesOf(el, all.filter((m) => !m.scene), byRef)]; }
    return { ...style, motion: all, tech: w.libs || [] };
  },
  pick(m) {
    const mode = m.mode || 'select';
    startPicking(async (el, why, at) => {
      if (!el) return tell('pick-stopped', { why });
      if (mode === 'spot') { const layers = layersAt(at); await settle(); return tell('spot', { at, vw: innerWidth, vh: innerHeight, layers }); }
      tell('pick-started', { rect: rectOf(el), name: namePart(el).name });
      if (mode === 'record') return tell('record-target', { ref: refOf(el), sel: pathTo(el), name: namePart(el).name, text: textOf(el, 60), w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height) });
      try { tell('picked', { item: await describe(el) }); } catch (e) { tell('failed', { message: e.message }); }
    }, { hold: mode === 'select', mode, level: m.level });
    window.focus(); return { ok: true };
  },
  // Move the selection without going back to the page.
  async relate(m) { const el = need(m), to = reach[m.way](el); if (!to) throw new Error({ parent: 'This is already the outermost box.', child: 'There is nothing smaller inside.', container: 'No larger container holds this.', section: 'This is not inside a section.' }[m.way]); const r = to.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) to.scrollIntoView({ block: 'center', behavior: 'instant' }); outline(to, namePart(to).name); clearTimeout(run.timer); run.timer = setTimeout(() => !picking() && removeOverlay(), 1600); return describe(to); },
  'stop-pick': () => { stopPicking('panel'); return { ok: true }; },
  describe: async (m) => describe(need(m)),
  async show(m) { const el = need(m); el.scrollIntoView({ block: el.offsetHeight > innerHeight ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); await new Promise((r) => setTimeout(r, 500)); outline(el, m.name || namePart(el).name); clearTimeout(run.timer); run.timer = setTimeout(() => !picking() && removeOverlay(), 2200); return { ok: true }; },
  async rect(m) { const el = need(m); if (m.scroll) { const r = el.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) { el.scrollIntoView({ block: r.height > innerHeight ? 'start' : 'center', behavior: 'instant' }); await new Promise((r2) => setTimeout(r2, 350)); } } removeOverlay(); await settle(); return { ...rectOf(el), dpr: devicePixelRatio, vw: innerWidth, vh: innerHeight, ...(m.words && { words: wordBoxes(el) }) }; },
  async lift(m) { const el = need(m); await loadPictures(el); const n = slug(/^(Container|Row|Stack)$/.test(namePart(el).name) && el.querySelectorAll('video').length === 1 ? 'film' : namePart(el).name).split('-').slice(0, 2).join('-') || 'section'; const c = await css(), now = [...waitingMotion([el, ...el.querySelectorAll('*')]), ...gsapMotion((await world()).gsap)]; return lift(el, c, n, [...knownIn(el), ...now, ...(m.motions || [])]); },
  clip: async (m) => clipOf(need(m), m.how),
  glide: async (m) => { removeOverlay(); return glide(need(m), m.ms || 4000); },
  figma: async (m) => toSvg(need(m), fetchData),
  look: (m) => lookOf(need(m)),
  stage,
  // Full page capture: the panel scrolls, takes a picture and scrolls on.
  'page-size': (m) => { const el = m.ref || m.sel ? need(m) : null; const d = document.documentElement, old = d.style.scrollBehavior; d.style.scrollBehavior = 'auto'; run.shoot = { y: scrollY, old, hidden: [] }; const h = Math.max(d.scrollHeight, document.body?.scrollHeight || 0), r = el?.getBoundingClientRect(); return { vh: innerHeight, vw: innerWidth, area: r ? { x: Math.max(0, r.x), y: Math.max(0, r.y + scrollY), w: Math.min(innerWidth, r.right) - Math.max(0, r.x), h: r.height } : { x: 0, y: 0, w: innerWidth, h } }; },
  async 'page-scroll'(m) {
    const own = m.keep && byRef(m.keep.ref, m.keep.sel); if (m.hide && run.shoot && !run.shoot.hidden.length) for (const el of document.querySelectorAll('body *')) { if (el.closest('[data-whatsit]') || (own && (own.contains(el) || el.contains(own)))) continue; const cs = getComputedStyle(el); if ((cs.position === 'fixed' || (cs.position === 'sticky' && el.getBoundingClientRect().top <= 1)) && cs.visibility !== 'hidden' && el.getBoundingClientRect().height < innerHeight * 0.9) run.shoot.hidden.push([el, el.style.getPropertyValue('visibility'), el.style.getPropertyPriority('visibility')]); }
    run.shoot?.hidden.forEach(([el]) => el.style.setProperty('visibility', 'hidden', 'important')); scrollTo(0, m.y); await settle(); await new Promise((r) => setTimeout(r, 180)); return { y: scrollY };
  },
  'page-restore': () => { const s = run.shoot; if (!s) return {}; for (const [el, v, p] of s.hidden) { el.style.removeProperty('visibility'); if (v) el.style.setProperty('visibility', v, p); } scrollTo(0, s.y); document.documentElement.style.scrollBehavior = s.old; run.shoot = null; return {}; },
  // Recording. It starts only when the panel says so, and answers once it is over.
  async record(m) {
    const el = m.load ? await until(m.sel, 9000) : need(m); if (!el) { removeOverlay(); throw new Error('That element did not appear after the reload.'); } if (run.rec) throw new Error('A recording is already running.');
    if (!m.load) { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) { el.scrollIntoView({ block: 'center', behavior: 'instant' }); await settle(); } window.focus(); }
    const first = el.getBoundingClientRect(), wide = first.bottom > innerHeight - 90 && first.top > 90, began = new Date().toISOString(); let shown = '', told = 0;
    const clock = (t) => `${Math.floor(t / 60000)}:${String(Math.floor(t / 1000) % 60).padStart(2, '0')}`;
    let label; const bar = () => { const p = rec.state === 'paused'; label = setBar({ say: shown = `${p ? 'Paused' : 'Recording'} ${clock(rec.time)}`, dot: true, paused: p, up: wide, buttons: [[p ? 'Go on' : 'Pause', () => (p ? run['rec-resume']() : run['rec-pause']())], ['Stop', () => rec.stop(), 'end']] }); };
    const report = () => { const r = el.getBoundingClientRect(); tell('rec-tick', { t: rec.time, state: rec.state, events: rec.count, rect: { x: r.x, y: r.y, w: r.width, h: r.height }, vw: innerWidth, vh: innerHeight }); };
    const rec = startRecording(el, { max: m.max || (m.load ? 6000 : undefined), load: !!m.load, onTick: (t) => { frame(el, true); const s = `Recording ${clock(t)}`; if (s !== shown && label) label.textContent = shown = s; if (t - told > 230 || t < told) { told = t; report(); } } });
    run.rec = rec; run['rec-pause'] = () => { rec.pause(); bar(); report(); return { ok: true }; }; run['rec-resume'] = () => { rec.resume(); bar(); report(); return { ok: true }; };
    const key = (e) => { if (e.key === 'Escape') rec.stop(); }; addEventListener('keydown', key, true); bar();
    try {
      const { tracks, motion, ...rest } = await rec.finished; removeOverlay(); remember(motion); const marks = new Map(tracks.map((t, i) => [t.el, i])); let lifted = null;
      try { if (el.isConnected && el.querySelectorAll('*').length < 700) lifted = lift(el, await css(), 'recorded', [], marks); } catch (e) { console.warn('[Whatsit]', e); }
      return { motion: dress(motion), recording: { ...rest, began, load: !!m.load, tracks: tracks.map(({ el: _, ...t }) => t), lifted, look: lookOf(el), target: { ref: refOf(el), sel: pathTo(el), name: namePart(el).name, text: textOf(el, 60) }, screen: [innerWidth, innerHeight], url: location.href, title: document.title } };
    } finally { run.rec = null; removeEventListener('keydown', key, true); removeOverlay(); }
  },
  'rec-stop': () => { run.rec?.stop(); return { ok: true }; },
  'rec-pause': () => ({ ok: false }), 'rec-resume': () => ({ ok: false }),
};
// Everything stacked under one spot, from the top down.
function layersAt({ x, y }) {
  return document.elementsFromPoint(x, y).filter((e) => !e.closest('[data-whatsit]') && !/^(html|body)$/.test(e.localName)).slice(0, 14).map((el) => { const cs = getComputedStyle(el), r = el.getBoundingClientRect(), n = namePart(el), bg = nameBackground(el, cs); return { name: n.name, text: textOf(el, 40), ref: refOf(el), sel: pathTo(el), w: Math.round(r.width), h: Math.round(r.height), bg: clear(cs.backgroundColor) ? '' : cs.backgroundColor, paint: bg?.name || '', fg: ownText(el) ? cs.color : '', empty: bare(el), z: cs.zIndex === 'auto' ? '' : cs.zIndex }; });
}
async function until(sel, ms) { const end = performance.now() + ms; while (performance.now() < end) { const el = document.querySelector(sel); if (el) return el; await new Promise((r) => requestAnimationFrame(r)); } return null; }

if (!globalThis.__whatsit) {
  globalThis.__whatsit = true;
  chrome.runtime.onMessage.addListener((m, _s, reply) => {
    if (m.to !== 'page' || !run[m.type]) return;
    (async () => { try { reply({ ok: true, value: await run[m.type](m) }); } catch (e) { console.warn('[Whatsit]', e); reply({ ok: false, error: e.message || String(e) }); } })();
    return true;
  });
}
