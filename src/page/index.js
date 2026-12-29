// The part that lives in the page. It waits for the panel to ask for something and never acts on its own.
import { readCss } from './css.js';
import { lift } from './lift.js';
import { readStyle, iconHint } from './style.js';
import { cssMotion, gsapMotion, scanMotion, waitingMotion } from './motionscan.js';
import { record } from './record.js';
import { toSvg } from './figma.js';
import { outline, overlay, picking, removeOverlay, startPicking, stopPicking } from './picker.js';
import { nameBackground, nameEffects, namePart } from './identify.js';
import { byRef, clear, family, ownText, pathTo, px, rectOf, refOf, textOf } from './dom.js';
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
  const motion = scanMotion(sheet, await world(), el); for (const m of knownIn(el)) if (!motion.some((x) => x.id === m.id && x.trigger === m.trigger)) motion.push(m); motion.splice(10);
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
  return { ...part, ref: refOf(el), sel: pathTo(el), rect: rectOf(el), text: textOf(el, 90), found, motion, icons, fonts: [...fonts.values()], colours: [...colours].sort((a, b) => b[1] - a[1]).slice(0, 8).map((c) => c[0]), picture, trail, url: location.href, title: document.title, host: location.host.replace(/^www\./, '') };
}

const need = (m) => { const el = byRef(m.ref, m.sel); if (!el) throw new Error('That element is no longer on the page. Scan the page again.'); return el; };
const tell = (type, data) => chrome.runtime.sendMessage({ to: 'panel', type, ...data }).catch(() => {});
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
    return { ...readStyle(sheet), motion: [...motion, ...later].slice(0, 60), tech: w.libs || [] };
  },
  pick(m) {
    startPicking(async (el, why) => { if (!el) return tell('pick-stopped', { why }); tell('pick-started', { rect: rectOf(el), name: namePart(el).name }); if (m.mode === 'record') return tell('record-target', { ref: refOf(el), sel: pathTo(el) }); try { tell('picked', { item: await describe(el) }); } catch (e) { tell('failed', { message: e.message }); } }, { hold: m.mode !== 'record' });
    window.focus(); return { ok: true };
  },
  'stop-pick': () => { stopPicking('panel'); return { ok: true }; },
  describe: async (m) => describe(need(m)),
  async show(m) { const el = need(m); el.scrollIntoView({ block: el.offsetHeight > innerHeight ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); await new Promise((r) => setTimeout(r, 500)); outline(el, m.name || namePart(el).name); clearTimeout(run.timer); run.timer = setTimeout(() => !picking() && removeOverlay(), 2200); return { ok: true }; },
  async rect(m) { const el = need(m); if (m.scroll) { const r = el.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) { el.scrollIntoView({ block: r.height > innerHeight ? 'start' : 'center', behavior: 'instant' }); await new Promise((r2) => setTimeout(r2, 350)); } } removeOverlay(); await settle(); return { ...rectOf(el), dpr: devicePixelRatio, vw: innerWidth, vh: innerHeight }; },
  async lift(m) { const el = need(m); await loadPictures(el); const n = slug(namePart(el).name).split('-').slice(0, 2).join('-') || 'section'; const c = await css(), now = [...waitingMotion([el, ...el.querySelectorAll('*')]), ...gsapMotion((await world()).gsap)]; return lift(el, c, n, [...knownIn(el), ...now, ...(m.motions || [])]); },
  figma: async (m) => toSvg(need(m), fetchData),
  async record(m) {
    const u = overlay(), stop = new AbortController(), el = m.wait ? await until(m.sel, 9000) : need(m); if (!el) { removeOverlay(); throw new Error('That element did not appear after the reload.'); }
    if (!m.wait) { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) el.scrollIntoView({ block: 'center', behavior: 'instant' }); }
    u.barText.textContent = m.wait ? 'Recording the page load' : 'Recording. Scroll, hover or click like you normally would.'; u.bar.style.display = 'flex';
    u.stop.onclick = () => stop.abort(); const esc = (e) => { if (e.key === 'Escape') stop.abort(); }; addEventListener('keydown', esc, true); run.stopRecord = () => stop.abort();
    try { const found = await record(el, { signal: stop.signal, max: m.max || (m.wait ? 6000 : 12000), onTick: (t, max) => { u.meter.value = t / max; } }); remember(found); return { motion: found }; } finally { removeEventListener('keydown', esc, true); removeOverlay(); }
  },
  'stop-record': () => { run.stopRecord?.(); return { ok: true }; },
};
async function until(sel, ms) { const end = performance.now() + ms; while (performance.now() < end) { const el = document.querySelector(sel); if (el) return el; await new Promise((r) => requestAnimationFrame(r)); } return null; }

if (!globalThis.__whatsit) {
  globalThis.__whatsit = true;
  chrome.runtime.onMessage.addListener((m, _s, reply) => {
    if (m.to !== 'page' || !run[m.type]) return;
    (async () => { try { reply({ ok: true, value: await run[m.type](m) }); } catch (e) { console.warn('[Whatsit]', e); reply({ ok: false, error: e.message || String(e) }); } })();
    return true;
  });
}
