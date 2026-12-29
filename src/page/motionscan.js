// Finds the motion on a page: CSS animations, hover rules, GSAP, Framer, scroll timelines and entrances that wait to play.
import { explode, stripped } from './css.js';
import { changes, nameMotion, cssEase, readTransform } from '../shared/motion.js';
import { parseColour } from '../shared/colour.js';
import { everything, ownText, pathTo, px, refOf, textOf, ours } from './dom.js';

const camel = (k) => (k.startsWith('--') ? k : k.replace(/^-/, '').replace(/-([a-z])/g, (_, c) => c.toUpperCase()));
const ms = (v) => { const n = parseFloat(v) || 0; return /ms$/.test(v.trim()) ? n : n * 1000; };
const DROP = /^(transition|animation|willChange|cursor|--)/;

const frameCache = new Map();
export function framesOf(name, css, el) {
  const text = css.keyframes.get(name); if (!text) return [];
  if (!frameCache.has(name)) {
    const s = new CSSStyleSheet(); try { s.replaceSync(text); } catch { return []; }
    const list = [];
    for (const k of s.cssRules[0]?.cssRules || []) for (const at of k.keyText.split(',')) {
      const f = { offset: parseFloat(at) / 100 };
      for (const p of k.style) { const v = k.style.getPropertyValue(p); if (v && !DROP.test(camel(p))) f[camel(p)] = v; }
      list.push(f);
    }
    frameCache.set(name, list.sort((a, b) => a.offset - b.offset));
  }
  const cs = getComputedStyle(el), fill = (v) => { for (let i = 0; i < 4 && v.includes('var('); i++) v = v.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/g, (_, n, d) => cs.getPropertyValue(n).trim() || (d ?? '').trim()); return v; };
  let list = frameCache.get(name).map((f) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, typeof v === 'string' ? fill(v) : v])));
  // "to" or "from" may be missing. The missing end is the element's normal look.
  const rest = (f) => { const o = {}; for (const k of Object.keys(f)) if (k !== 'offset') o[k] = k === 'opacity' ? '1' : /transform|translate|rotate|filter|clipPath/.test(k) ? 'none' : k === 'scale' ? '1' : cs[k] ?? ''; return o; };
  if (list.length && list[0].offset > 0) list = [{ offset: 0, ...rest(list[0]) }, ...list];
  if (list.length && list[list.length - 1].offset < 1) list = [...list, { offset: 1, ...rest(list[list.length - 1]) }];
  return list;
}

const clippedBy = (el) => { let p = el.parentElement; for (let i = 0; i < 3 && p; i++, p = p.parentElement) if (/hidden|clip/.test(getComputedStyle(p).overflow + getComputedStyle(p).overflowX + getComputedStyle(p).overflowY)) return true; return false; };
const piecesOf = (el) => { const p = el.parentElement; if (!p || el.children.length > 1) return 0; const same = [...p.children].filter((c) => c.localName === el.localName); return same.length > 2 && same.every((c) => (c.textContent || '').trim().split(/\s+/).length <= 2 && /span|div|i|b/.test(c.localName)) && same.some((c) => c.textContent.trim()) ? same.length : 0; };
const label = (el) => { const t = textOf(el, 48); return t || el.getAttribute('aria-label') || el.localName; };

const waits = (el) => { for (let p = el, i = 0; p && i < 3; p = p.parentElement, i++) if (/(^|[-_\s])(loader|loading|spinner|preloader|progress)([-_\s]|$)/i.test(`${p.getAttribute('class') || ''} ${p.id}`) || p.getAttribute('role') === 'progressbar' || p.getAttribute('aria-busy') === 'true') return true; return false; };
function finish(fact, el) {
  const r = el.getBoundingClientRect();
  fact.clipped ??= clippedBy(el); fact.text ??= !!ownText(el);
  let n = nameMotion(fact);
  if (fact.trigger === 'loop' && /^(spin|pulse|ping|loop|bounce|blink|float)$/.test(n.id) && waits(el)) n = nameMotion({ ...fact, preset: 'loading', presetWhy: `It repeats forever and the page labels it as a loader.` });
  if (el instanceof SVGElement) fact.onSvg = true;
  return { ...fact, ...n, iterations: fact.iterations === Infinity ? -1 : fact.iterations, ref: refOf(el), sel: pathTo(el), on: label(el), w: Math.round(r.width), h: Math.round(r.height), top: r.top + scrollY };
}

// One entry per effect, however many elements wear it.
function group(list, key) {
  const m = new Map();
  for (const f of list) { const k = key(f); const g = m.get(k); if (g) { g.uses++; if (g.refs.length < 60) g.refs.push(f.ref); } else { f.uses = 1; f.refs = [f.ref]; m.set(k, f); } }
  return [...m.values()];
}

// Asking every element for both pseudo-elements is slow, so only ask where a rule animates one.
function pseudoMovers(css) {
  const found = new Set();
  for (const { rule, parts } of explode(css)) {
    if (!/::(before|after)/.test(parts[parts.length - 1].pe) || !/animation/.test(rule.css)) continue;
    try { document.querySelectorAll(stripped(parts)).forEach((el) => found.add(el)); } catch { /* a selector this browser cannot run */ }
  }
  return found;
}
export function cssMotion(css, els) {
  const seen = new Map(), dressed = pseudoMovers(css), PLAIN = [''];
  for (const el of els) for (const pe of dressed.has(el) ? ['', '::before', '::after'] : PLAIN) {
    const cs = getComputedStyle(el, pe || undefined); if (cs.animationName === 'none' || (pe && cs.content === 'none')) continue;
    const names = cs.animationName.split(', '), pick = (p, i) => { const a = cs[p].split(/,\s*(?![^(]*\))/); return a[i % a.length]; };
    names.forEach((name, i) => {
      if (name === 'none') return;
      const key = [name, pick('animationDuration', i), pick('animationTimingFunction', i), pe].join('|'), delay = ms(pick('animationDelay', i));
      const e = seen.get(key); if (e) { e.delays.push(delay); e.els.push(el); return; }
      seen.set(key, { name, pe, cs, i, pick, el, els: [el], delays: [delay] });
    });
  }
  const out = [];
  for (const g of seen.values()) {
    const { name, pick, i, el, cs } = g, frames = framesOf(name, css, el); if (!frames.length) continue;
    const it = pick('animationIterationCount', i), timeline = cs.animationTimeline && cs.animationTimeline.split(', ')[i] , d = ms(pick('animationDuration', i));
    const delays = [...new Set(g.delays)].sort((a, b) => a - b), gaps = delays.slice(1).map((x, j) => x - delays[j]);
    const forever = it === 'infinite', scroll = timeline && !/^(auto|none)$/.test(timeline);
    if (!d && !scroll) continue;
    out.push(finish({
      source: 'CSS animation', frames, raw: css.keyframes.get(name), keyframe: name, duration: d, delay: Math.max(0, delays[0]), easing: pick('animationTimingFunction', i), direction: pick('animationDirection', i),
      iterations: forever ? Infinity : parseFloat(it) || 1, trigger: scroll ? 'scroll' : forever ? 'loop' : 'load', range: scroll && cs.animationRange && cs.animationRange !== 'normal' ? cs.animationRange : undefined, pseudo: g.pe, count: g.els.length,
      stagger: !forever && gaps.length > 1 ? gaps.reduce((a, b) => a + b, 0) / gaps.length : 0, pieces: piecesOf(el), wideGradient: px(cs.backgroundSize) > 150, greyGradient: greyOnly(cs.backgroundImage), short: el.getBoundingClientRect().height < 80 && !el.textContent.trim() && !el.querySelector('img,svg,video,picture'),
    }, el));
    out[out.length - 1].uses = g.els.length;
  }
  return out;
}

// Loading placeholders sweep greys. Decorative backgrounds sweep colours.
const greyOnly = (bg) => { const c = bg.match(/(?:rgba?|hsla?|oklch|color)\([^)]*\)/g) || []; return c.length > 1 && c.every((v) => { const p = parseColour(v); return p && Math.max(p.r, p.g, p.b) - Math.min(p.r, p.g, p.b) < 26; }); };
export function hoverMotion(css, root = document, limit = 400, press = false) {
  const byEl = new Map(), state = press ? /:active/ : /:hover/, deep = press ? /:active\s*[^)]*\*/ : /:hover\s*[^)]*\*/;
  for (const { rule, parts } of explode(css)) {
    const di = parts.findIndex((p) => p.dyn.some((d) => state.test(d))); if (di < 0) continue;
    if (press && !/transform|scale|translate|filter|opacity/.test(rule.css)) continue;
    if (rule.conds.some((c) => /max-width|prefers-|hover:\s*none/.test(c))) continue;
    if (/^\s*(--[\w-]+:[^;]*;?\s*)+$/.test(rule.css)) continue;
    let el; const sel = stripped(parts);
    try { el = root === document ? document.querySelector(sel) : root.matches(sel) ? root : root.querySelector(sel); } catch { continue; }
    if (!el || ours(el)) continue;
    const last = parts[parts.length - 1], pe = last.pe, onChild = di < parts.length - 1 || last.dyn.some((d) => deep.test(d));
    let map = byEl.get(el); if (!map) byEl.set(el, map = new Map());
    const k = pe + (onChild ? '>' : ''); const e = map.get(k) || { pe, onChild, css: '', host: di < parts.length - 1 ? stripped(parts, di + 1) : '' };
    e.css += ';' + rule.css; map.set(k, e);
    if (byEl.size > limit) break;
  }
  const out = [], probe = document.implementation.createHTMLDocument('').createElement('div');
  for (const [el, map] of byEl) for (const { pe, onChild, css: text, host } of map.values()) {
    const cs = getComputedStyle(el, pe || undefined); if (pe && cs.content === 'none') continue;
    probe.style.cssText = text; const from = {}, to = {};
    const resolve = (v) => { for (let i = 0; i < 6 && v.includes('var('); i++) v = v.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/g, (_, n, d) => probe.style.getPropertyValue(n).trim() || cs.getPropertyValue(n).trim() || (d ?? '').trim()); return v; };
    for (const p of probe.style) {
      const k = camel(p); if (DROP.test(k) || /^(outline|pointerEvents|zIndex|textDecoration(Skip|Thickness|Style)|border(Top|Right|Bottom|Left)(Width|Style)|borderImage|background(Attachment|Clip|Origin|Repeat))/.test(k)) continue;
      const v = resolve(probe.style.getPropertyValue(p)); if (!v || v === 'inherit' || v === 'initial' || v.includes('var(')) continue;
      if (/^border(Right|Bottom|Left)Color$/.test(k)) continue;
      let now = cs[k]; if (now === undefined) continue;
      if (/^(translate|scale|rotate)$/.test(k) && now === 'none') now = k === 'scale' ? '1' : k === 'rotate' ? '0deg' : '0px 0px';
      if (k === 'transform' && now === 'none') now = 'none';
      if (norm(k, v) === norm(k, now)) continue;
      from[k] = now; to[k] = k === 'backgroundImage' && v === 'initial' ? 'none' : v;
    }
    if (!Object.keys(to).length || (Object.keys(to).length === 1 && to.backgroundImage === 'none')) continue;
    const d = Math.max(...cs.transitionDuration.split(',').map(ms)), r = el.getBoundingClientRect();
    if (!r.width && !pe && getComputedStyle(el).display === 'none') continue;
    const hostEl = host ? el.closest(host) || el.parentElement : onChild ? el.parentElement : el;
    if (press && !Object.keys(to).some((k) => /^(transform|scale|translate|filter|opacity)$/.test(k))) continue;
    out.push(finish({ source: 'Hover rule', trigger: press ? 'press' : 'hover', ...(press && { preset: 'press', presetWhy: 'It has its own look for the moment you press it.' }), childRef: onChild ? refOf(el) : undefined, frames: [from, to], duration: d, easing: cs.transitionTimingFunction.split(/,\s*(?![^(]*\))/)[0], iterations: 1, onChild, pseudo: pe, isImage: /^(img|picture|video)$/.test(el.localName) || (!!el.querySelector?.(':scope > img') && !el.textContent.trim()), small: r.width < 64, thin: r.height <= 3 }, onChild && hostEl ? hostEl : el));
    if (!d) out[out.length - 1].says += ' It switches at once, without a transition.';
  }
  return group(out, (f) => f.id + JSON.stringify(f.frames[1]) + f.duration + f.onChild);
}
const canon = document.createElement('i'), colourOf = new Map();
const plainColour = (v) => { // each look-up touches the page, so remember the answer
  if (!colourOf.has(v)) { canon.style.color = ''; canon.style.color = v; document.documentElement.append(canon); colourOf.set(v, getComputedStyle(canon).color); canon.remove(); }
  return colourOf.get(v);
};
const norm = (k, v) => (/color|fill|stroke/i.test(k) ? plainColour(v) : String(v).replace(/\s+/g, ' ').replace(/\b0(px|%|deg)/g, '0'));

// Entrances that wait for JavaScript: the start state sits in the style attribute.
const PRESET = { 'fade-up': 'fade-up', 'fade-down': 'fade-down', 'fade-left': 'slide-in-right', 'fade-right': 'slide-in-left', 'fade-in': 'fade-in', fade: 'fade-in', 'zoom-in': 'scale-in', 'zoom-out': 'scale-down-in', 'slide-up': 'slide-up', 'flip-left': 'flip-in', 'flip-right': 'flip-in', 'flip-up': 'flip-in', fadeInUp: 'fade-up', fadeInDown: 'fade-down', fadeInLeft: 'slide-in-left', fadeInRight: 'slide-in-right', fadeIn: 'fade-in', zoomIn: 'scale-in', bounceIn: 'pop-in' };
const PRESET_FRAME = { 'fade-up': 'translateY(40px)', 'fade-down': 'translateY(-40px)', 'slide-in-left': 'translateX(-40px)', 'slide-in-right': 'translateX(40px)', 'scale-in': 'scale(0.6)', 'scale-down-in': 'scale(1.2)', 'slide-up': 'translateY(100%)', 'pop-in': 'scale(0.3)', 'flip-in': 'perspective(2500px) rotateY(-100deg)' };
export function waitingMotion(els) {
  const out = [];
  let appear = null; try { appear = JSON.parse(document.getElementById('__framer__appearAnimationsContent')?.textContent || 'null'); } catch { /* not Framer */ }
  for (const el of els) {
    const id = el.getAttribute('data-framer-appear-id');
    if (id && appear?.[id]) { const v = appear[id].default || Object.values(appear[id])[0]; const f = framerFact(v); if (f) out.push(finish({ ...f, source: 'Framer', pieces: piecesOf(el) }, el)); continue; }
    const aos = el.getAttribute('data-aos') || el.getAttribute('data-animate'), elem = el.dataset.settings?.match(/"_?animation":"(\w+)"/)?.[1], key = PRESET[aos] || PRESET[elem];
    if (key) { const t = PRESET_FRAME[key]; out.push(finish({ source: aos ? 'AOS library' : 'Elementor', preset: key, presetWhy: `The element carries the label “${aos || elem}”.`, trigger: 'view', duration: +el.dataset.aosDuration || (aos ? 400 : 1250), delay: +el.dataset.aosDelay || 0, easing: 'ease', iterations: 1, frames: [{ opacity: '0', ...(t && { transform: t }) }, { opacity: '1', ...(t && { transform: 'none' }) }] }, el)); continue; }
    const speed = el.getAttribute('data-scroll-speed') || el.getAttribute('data-speed') || el.getAttribute('data-parallax'); if (speed) { out.push(finish({ source: 'Scroll library', preset: 'parallax', presetWhy: `The element carries a scroll speed of ${speed}.`, trigger: 'scroll', iterations: 1, easing: 'linear', duration: 0, frames: [{ transform: 'translateY(60px)' }, { transform: 'translateY(-60px)' }] }, el)); continue; }
    const inline = el.style && el.style.opacity !== '' && +el.style.opacity <= 0.05, cs = inline ? null : getComputedStyle(el); let s = el.style;
    if (inline) {
      if (!s.transform && !s.filter && !s.clipPath && !/opacity/.test(s.willChange) && !el.closest('[data-w-id]')) continue;
      if (getComputedStyle(el).animationName !== 'none' || el.closest('svg')) continue;
    } else {
      // The start state can also sit in a class. Menus and tooltips hide the same way, so those are left out.
      if (+cs.opacity > 0.05 || cs.visibility === 'hidden' || cs.animationName !== 'none' || cs.pointerEvents === 'none' || !/static|relative/.test(cs.position) || el.closest('svg')) continue;
      if (cs.transform === 'none' && cs.filter === 'none' && cs.clipPath === 'none' && !/opacity|all/.test(cs.transitionProperty)) continue;
      const r = el.getBoundingClientRect(); if (r.width < 40 || r.height < 12 || !(el.textContent.trim() || el.querySelector('img,video'))) continue;
      let floating = false; for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const c = getComputedStyle(p); if (/fixed|absolute/.test(c.position) || +c.opacity < 0.05 || c.visibility === 'hidden') { floating = true; break; } } if (floating) continue;
      s = { transform: cs.transform, filter: cs.filter, clipPath: cs.clipPath === 'none' ? '' : cs.clipPath };
      const d = ms(cs.transitionDuration.split(',')[0]);
      if (d) { const from = { opacity: '0' }, to = { opacity: '1' }; if (s.transform !== 'none') { from.transform = s.transform; to.transform = 'none'; } if (s.filter !== 'none') { from.filter = s.filter; to.filter = 'blur(0px)'; } out.push(finish({ source: 'CSS transition', waiting: true, trigger: 'view', frames: [from, to], duration: d, delay: ms(cs.transitionDelay.split(',')[0]), easing: cs.transitionTimingFunction.split(/,\s*(?![^(]*\))/)[0], iterations: 1, pieces: piecesOf(el) }, el)); continue; }
    }
    const from = { opacity: '0' }, to = { opacity: '1' };
    if (s.transform && s.transform !== 'none') { from.transform = s.transform; to.transform = 'none'; }
    if (s.filter && s.filter !== 'none') { from.filter = s.filter; to.filter = 'blur(0px)'; }
    if (s.clipPath) { from.clipPath = s.clipPath; to.clipPath = 'inset(0)'; }
    out.push(finish({ source: 'JavaScript', waiting: true, trigger: 'view', frames: [from, to], duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', iterations: 1, guessTiming: true, pieces: piecesOf(el) }, el));
  }
  return group(out, (f) => f.id + JSON.stringify(f.frames) + f.duration);
}
function framerFact(v) {
  const a = v?.initial, z = v?.animate; if (!a || !z) return null; const t = z.transition || {};
  const f = (o) => { const tr = []; if (o.x || o.y) tr.push(`translate(${o.x || 0}${typeof o.x === 'string' ? '' : 'px'}, ${o.y || 0}${typeof o.y === 'string' ? '' : 'px'})`); if ((o.scale ?? 1) !== 1) tr.push(`scale(${o.scale})`); if (o.rotate) tr.push(`rotate(${o.rotate}deg)`); if (o.rotateX) tr.push(`rotateX(${o.rotateX}deg)`); if (o.rotateY) tr.push(`rotateY(${o.rotateY}deg)`); return { ...(o.opacity != null && { opacity: String(Math.round(o.opacity * 100) / 100) }), transform: tr.join(' ') || 'none', ...(o.filter && { filter: o.filter }) }; };
  const spring = t.type === 'spring';
  return { trigger: 'load', frames: [f(a), f(z)], duration: (t.duration || 0.6) * 1000, delay: (t.delay || 0) * 1000, easing: Array.isArray(t.ease) ? `cubic-bezier(${t.ease.join(', ')})` : spring ? 'cubic-bezier(0.34, 1.56, 0.64, 1)' : 'ease-out', overshoot: spring && (t.bounce ?? 0.2) > 0.05, iterations: 1 };
}

// GSAP facts arrive from the page's own world as plain data.
export function gsapMotion(list) {
  const out = [];
  for (const g of list || []) {
    let el; try { el = document.querySelector(g.path); } catch { continue; } if (!el || ours(el)) continue; const mates = (g.paths || []).map((p) => { try { return document.querySelector(p); } catch { return null; } }).filter(Boolean).map(refOf);
    const frame = (v) => { const f = {}, t = [], u = (x) => (typeof x === 'number' ? `${x}px` : /^[-\d.]+$/.test(x) ? `${x}px` : x); if (v.x != null || v.xPercent != null || v.y != null || v.yPercent != null) t.push(`translate(${v.xPercent != null ? `${v.xPercent}%` : u(v.x ?? 0)}, ${v.yPercent != null ? `${v.yPercent}%` : u(v.y ?? 0)})`); if (v.scale != null) t.push(`scale(${v.scale})`); if (v.scaleX != null || v.scaleY != null) t.push(`scale(${v.scaleX ?? 1}, ${v.scaleY ?? 1})`); if (v.rotation != null || v.rotate != null) t.push(`rotate(${parseFloat(v.rotation ?? v.rotate)}deg)`); if (v.rotationX ?? v.rotateX) t.push(`rotateX(${v.rotationX ?? v.rotateX}deg)`); if (v.rotationY ?? v.rotateY) t.push(`rotateY(${v.rotationY ?? v.rotateY}deg)`); if (t.length) f.transform = t.join(' '); const o = v.autoAlpha ?? v.opacity ?? v.alpha; if (o != null) f.opacity = String(o); for (const k of ['filter', 'clipPath', 'backgroundColor', 'color', 'width', 'height', 'strokeDashoffset', 'backgroundPosition', 'borderRadius']) if (v[k] != null) f[k] = typeof v[k] === 'number' ? `${v[k]}px` : String(v[k]); return f; };
    const natural = (v) => Object.fromEntries(Object.keys(frame(v)).map((k) => [k, k === 'opacity' ? '1' : k === 'transform' ? 'none' : k === 'filter' ? 'blur(0px)' : k === 'clipPath' ? 'inset(0)' : getComputedStyle(el)[k]]));
    const frames = g.from ? [frame(g.from), frame(g.to)] : g.backwards ? [frame(g.to), natural(g.to)] : [natural(g.to), frame(g.to)];
    if (!Object.keys(frames[1]).length && !Object.keys(frames[0]).length) continue;
    const st = g.st, scrub = st && st.scrub !== false && st.scrub != null, loop = g.repeat === -1;
    out.push(finish({ source: 'GSAP', trigger: scrub ? 'scroll' : loop ? 'loop' : st ? 'view' : 'load', frames, duration: scrub ? 0 : g.duration * 1000, delay: (g.delay || 0) * 1000, easing: scrub ? 'linear' : cssEase(g.ease), gsapEase: g.ease, iterations: loop ? Infinity : 1, direction: g.yoyo ? 'alternate' : 'normal', count: g.count, stagger: (g.stagger || 0) * 1000, st, mates, pinned: !!st?.pin, pieces: piecesOf(el) }, el));
  }
  const found = group(out, (f) => f.id + JSON.stringify(f.frames) + f.duration + f.trigger);
  for (const m of found) m.refs = [...new Set([...m.refs, ...(m.mates || [])])];
  return found;
}

// Animations a script started through the browser's own animation engine. Motion and Framer Motion work this way.
export function webMotion(els) {
  if (!document.getAnimations) return []; const inside = els && new Set(els), seen = new Map();
  for (const a of document.getAnimations()) {
    if (a instanceof CSSAnimation || a instanceof CSSTransition || !a.effect?.getKeyframes) continue; const el = a.effect.target; if (!el || ours(el) || (inside && !inside.has(el))) continue;
    const time = a.effect.getTiming(), frames = a.effect.getKeyframes().map((k) => { const f = { offset: k.computedOffset }; for (const [p, v] of Object.entries(k)) if (!/^(offset|computedOffset|easing|composite)$/.test(p) && v !== '' && !DROP.test(p)) f[p] = String(v); return f; });
    if (!frames.length || !Object.keys(frames[frames.length - 1]).some((p) => p !== 'offset') || !(time.duration > 0 || a.timeline !== document.timeline)) continue;
    const steps = a.effect.getKeyframes(), easing = time.easing !== 'linear' ? time.easing : steps[0]?.easing || 'linear', key = JSON.stringify([frames, time.duration, easing, time.iterations]), e = seen.get(key);
    if (e) { e.els.push(el); e.delays.push(time.delay); } else seen.set(key, { a, el, els: [el], delays: [time.delay], time, frames, easing });
  }
  return [...seen.values()].slice(0, 40).map((g) => {
    const loop = g.time.iterations === Infinity, scroll = g.a.timeline && g.a.timeline !== document.timeline, d = [...new Set(g.delays)].sort((x, y) => x - y), step = d.length > 1 ? (d[d.length - 1] - d[0]) / (d.length - 1) : 0;
    const f = finish({ source: 'Web Animations', trigger: scroll ? 'scroll' : loop ? 'loop' : 'load', frames: g.frames, duration: scroll ? 0 : +g.time.duration || 0, delay: Math.max(0, d[0]), easing: g.easing, direction: g.time.direction, iterations: g.time.iterations, stagger: loop ? 0 : step, count: g.els.length, pieces: piecesOf(g.el), pseudo: g.a.effect.pseudoElement || '' }, g.el);
    return { ...f, uses: g.els.length, refs: g.els.slice(0, 60).map(refOf) };
  });
}
const crossPage = () => { for (const s of document.styleSheets) { try { for (const r of s.cssRules) if (r.constructor.name === 'CSSViewTransitionRule' && !/none/.test(r.navigation || '')) return 'The stylesheet turns on view transitions between pages.'; } catch { /* a stylesheet from another site */ } } return document.querySelector('meta[name="view-transition"]') ? 'The page asks for view transitions.' : document.querySelector('[data-astro-transition-scope]') ? 'The page uses Astro page transitions.' : document.querySelector('[data-barba]') ? 'The page is set up for Barba.js page transitions.' : document.querySelector('#swup, .transition-main') ? 'The page is set up for Swup page transitions.' : ''; };

export function pageMotion(els, world) {
  const out = [], add = (id, el, why, source) => out.push({ source, trigger: { 'custom-cursor': 'pointer', magnetic: 'pointer', 'page-transition': 'load', lottie: 'load' }[id] || 'scroll', frames: [], iterations: 1, ...nameMotion({ preset: id, presetWhy: why }), ref: refOf(el), sel: pathTo(el), on: id === 'smooth-scroll' || id === 'page-transition' ? 'the whole page' : label(el), wide: /smooth|page-/.test(id), w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height), top: el.getBoundingClientRect().top + scrollY, uses: 1 });
  const cross = crossPage(); if (cross) add('page-transition', document.body, cross, 'Page setup');
  if (world?.lenis || document.documentElement.matches('.lenis, .has-scroll-smooth')) add('smooth-scroll', document.body, world?.lenis ? 'The page runs Lenis.' : 'The page carries a smooth-scroll label.', 'Lenis');
  let sticky = 0, pointer = false; const magnets = [], hidden = getComputedStyle(document.body).cursor === 'none';
  for (const el of els) {
    const named = `${el.getAttribute('class') || ''} ${el.id} ${el.getAttribute('data-cursor') != null ? 'cursor' : ''}`;
    if (/magnetic/i.test(named) || el.hasAttribute('data-magnetic')) magnets.push(el);
    if (!pointer && /cursor|follower/i.test(named) && !/pointer|cursor-(default|pointer|text|grab|move|not|auto|none|help|wait|zoom)/i.test(named)) { const cs = getComputedStyle(el), r = el.getBoundingClientRect(); if (cs.position === 'fixed' && cs.pointerEvents === 'none' && r.width < 260 && r.height < 260) { pointer = true; add('custom-cursor', el, hidden ? 'The page hides the normal cursor and moves this shape instead.' : 'A small fixed shape that ignores clicks is labelled as a cursor.', 'Page setup'); } }
    if (/^(lottie-player|dotlottie-player|dotlottie-wc)$/.test(el.localName) || (el.localName === 'g' && el.parentElement?.localName === 'svg' && /__lottie_element/.test(el.getAttribute('clip-path') || ''))) { const host = el.localName === 'g' ? el.closest('svg').parentElement : el; if (!out.some((o) => o.ref === refOf(host))) add('lottie', host, el.localName === 'g' ? 'The drawing has Lottie markings.' : 'It uses a Lottie player.', 'Lottie'); }
    if (sticky < 4 && el.offsetHeight > innerHeight * 0.6 && el.parentElement && el.parentElement.offsetHeight > el.offsetHeight * 1.5 && getComputedStyle(el).position === 'sticky') { sticky++; add('pin', el, 'It is taller than half the screen and sticks while its parent scrolls past.', 'CSS sticky'); }
  }
  if (magnets.length) { add('magnetic', magnets[0], 'The page labels it as magnetic.', 'Page setup'); Object.assign(out[out.length - 1], { uses: magnets.length, refs: magnets.slice(0, 60).map(refOf) }); }
  return out;
}

// The same effect with nearly the same numbers is one thing to a reader, so it gets one row.
const travel = (m) => { const a = readTransform(m.frames?.[0] || {}), z = readTransform(m.frames?.[m.frames.length - 1] || {}); return [a.x - z.x, a.y - z.y, (a.scaleX - z.scaleX) * 100, a.rotate - z.rotate]; };
const close = (a, b, part, least) => Math.abs(a - b) <= Math.max(least, Math.abs(a) * part);
export function tidy(list) {
  const out = [];
  for (const m of list) {
    const twin = m.frames?.length && out.find((o) => o.id === m.id && o.trigger === m.trigger && o.source === m.source && !!o.pseudo === !!m.pseudo && !!o.onChild === !!m.onChild && close(o.duration || 0, m.duration || 0, 0.15, 40) && travel(o).every((v, i) => close(v, travel(m)[i], 0.2, 3)) && Object.keys(o.frames[0]).sort().join() === Object.keys(m.frames[0]).sort().join());
    if (!twin) { out.push(m); continue; }
    twin.uses = (twin.uses || 1) + (m.uses || 1); twin.refs = [...new Set([...(twin.refs || [twin.ref]), ...(m.refs || [m.ref])])].slice(0, 60);
    if (!/\s/.test(twin.on || '') && /\s/.test(m.on || '')) Object.assign(twin, { on: m.on, ref: m.ref, sel: m.sel, w: m.w, h: m.h, top: m.top, childRef: m.childRef });
  }
  return out;
}

export function scanMotion(css, world, root, again = false) {
  const els = root ? [root, ...root.querySelectorAll('*')] : everything();
  const within = (list) => (root ? list.filter((m) => els.some((e) => refOf(e) === m.ref)) : list);
  const all = [...cssMotion(css, els), ...within(gsapMotion(world?.gsap)), ...waitingMotion(els), ...webMotion(root ? els : null), ...(again ? [] : [...hoverMotion(css, root || document), ...hoverMotion(css, root || document, 80, true)]), ...(root || again ? [] : pageMotion(els, world))];
  const strength = { 'hover-colour': 3, 'hover-generic': 3, 'hover-fade': 2, 'hover-shadow': 2, press: 2 };
  const real = (m) => !m.frames?.length || m.numbers || m.typed || (changes(m.frames) && (m.duration > 0 || /scroll|hover|press/.test(m.trigger)));
  return tidy(all.filter(real)).sort((a, b) => (strength[a.id] || (a.trigger === 'hover' ? 1 : 0)) - (strength[b.id] || (b.trigger === 'hover' ? 1 : 0)) || a.top - b.top).slice(0, 60);
}
