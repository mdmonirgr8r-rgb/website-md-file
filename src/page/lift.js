// Lifts one element (and everything inside it) off the page as clean, standalone markup + CSS.
// The original cascade is replayed onto fresh class names, so nothing depends on the rest of the page.
import { explode, stripped, cmpSpec } from './css.js';
import { byRef } from './dom.js';
import { splitDecls } from '../shared/markup.js';

const INHERITED = ['color', 'font-family', 'font-size', 'font-weight', 'font-style', 'line-height', 'letter-spacing', 'word-spacing', 'text-align', 'text-transform', 'text-indent', 'white-space', 'direction', 'font-feature-settings', 'font-variation-settings', 'list-style-type', '-webkit-font-smoothing', 'text-rendering'];
const PLAIN = { 'font-weight': '400', 'font-style': 'normal', 'letter-spacing': 'normal', 'word-spacing': '0px', 'text-align': 'start', 'text-transform': 'none', 'text-indent': '0px', 'white-space': 'normal', 'white-space-collapse': 'collapse', direction: 'ltr', 'font-feature-settings': 'normal', 'font-variation-settings': 'normal', 'list-style-type': 'disc', '-webkit-font-smoothing': 'auto', 'text-rendering': 'auto' };
const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'LINK', 'META']);
const KEEP_ATTR = /^(alt|title|type|placeholder|name|value|for|role|aria-.*|colspan|rowspan|controls|autoplay|muted|loop|playsinline|poster|open|checked|disabled|datetime|lang|dir|tabindex|target|rel)$/;
const LIMIT = 2500;

const scratch = document.implementation.createHTMLDocument('').createElement('div');
const merge = (...blocks) => { scratch.style.cssText = blocks.filter(Boolean).join(';'); return scratch.style.cssText; };
const without = (css, other) => {
  scratch.style.cssText = other; const names = [...scratch.style];
  scratch.style.cssText = css;
  for (const n of names) if (scratch.style.getPropertyPriority(n) !== 'important') scratch.style.removeProperty(n);
  return scratch.style.cssText;
};

const NEEDS = [[/^::(-webkit-(date|calendar|inner-spin|outer-spin|search|clear|textfield|contacts|credentials|meter|progress|slider|color|file))/, 'input,meter,progress'], [/^::?(placeholder|-webkit-input-placeholder|-ms-input)/, 'input,textarea'], [/^::file-selector-button/, 'input[type=file]'], [/^::backdrop/, 'dialog,[popover]'], [/^::(marker|-webkit-details-marker|details-content)/, 'li,summary,details']];
const ROLE = { H1: 'title', H2: 'title', H3: 'heading', H4: 'heading', H5: 'heading', H6: 'heading', P: 'text', A: 'link', BUTTON: 'button', IMG: 'image', PICTURE: 'image', VIDEO: 'video', UL: 'list', OL: 'list', LI: 'item', INPUT: 'input', TEXTAREA: 'input', SELECT: 'input', LABEL: 'label', FORM: 'form', NAV: 'nav', HEADER: 'header', FOOTER: 'footer', FIGURE: 'figure', FIGCAPTION: 'caption', TABLE: 'table', TR: 'row', TD: 'cell', TH: 'cell', SPAN: 'span', STRONG: 'strong', EM: 'em', BLOCKQUOTE: 'quote' };
function roleOf(el, cs) {
  if (el instanceof SVGElement) return el.tagName === 'svg' ? 'icon' : 'shape';
  if (ROLE[el.tagName]) return ROLE[el.tagName];
  const n = el.children.length;
  if (cs.display.includes('grid')) return 'grid';
  if (cs.display.includes('flex')) return cs.flexDirection.startsWith('column') ? 'stack' : 'row';
  if (cs.borderRadius !== '0px' && (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.borderTopWidth !== '0px')) return 'card';
  return n ? 'box' : 'text';
}

// A lazy picture may still show its one-pixel stand-in. Its real address waits in a source or data attribute.
const pictureOf = (el) => {
  const now = el.currentSrc || el.src; if (now && !now.startsWith('data:image/gif')) return now;
  const set = [...(el.closest('picture')?.querySelectorAll('source') || [])].filter((s) => !s.media || matchMedia(s.media).matches).map((s) => s.srcset || s.dataset.srcset).find(Boolean) || el.dataset.srcset || el.srcset;
  return set?.split(/,\s+/).pop().trim().split(/\s+/)[0] || el.dataset.src || el.dataset.lazySrc || now;
};
const abs = (u) => { if (/^\s*javascript:/i.test(u)) return '#'; try { return new URL(u, document.baseURI).href; } catch { return u; } };

// A label that fits on one line stays on one line, also when another font stands in.
const oneLine = (el) => { const r = document.createRange(); r.selectNodeContents(el); const b = [...r.getClientRects()].filter((x) => x.width > 1 && x.height > 6); return !!el.textContent.trim() && b.length > 0 && Math.max(...b.map((x) => x.top)) < Math.min(...b.map((x) => x.bottom)); };
export function lift(root, css, name = 'section', motions = [], marks = null) {
  const warnings = [];
  // Motion that JavaScript runs on the page. CSS animations and hover rules travel with the CSS below.
  const hooks = [], hookOf = new Map();
  for (const m of motions) {
    if (!m.frames?.length || /^(CSS animation|Hover rule|Lottie|Lenis|CSS sticky)$/.test(m.source) || m.pinned || m.trigger === 'state') continue;
    const mine = (m.refs || [m.ref]).map((r) => byRef(r)).filter((e) => e && (e === root || root.contains(e)) && !hookOf.has(e)); if (!mine.length) continue;
    let key = m.id, n = 2; while (hooks.some((h) => h.key === key)) key = `${m.id}-${n++}`;
    mine.forEach((e) => hookOf.set(e, key));
    hooks.push({ key, name: m.name, trigger: m.trigger, frames: m.frames, duration: m.duration || 600, delay: Math.round(m.delay || 0), stagger: Math.round(m.stagger || 0) || (mine.length > 2 && m.guessTiming ? 80 : 0), easing: m.easing || 'ease-out', loop: m.iterations === -1, direction: m.direction, guess: !!m.guessTiming });
  }
  const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const fixRem = (t) => (Math.abs(rootFont - 16) < 0.1 ? t : t.replace(/(-?\d*\.?\d+)rem\b/g, (_, n) => `${+(n * rootFont).toFixed(2)}px`));

  let els = [root, ...root.querySelectorAll('*')].filter((e) => !SKIP.has(e.tagName) && !e.closest('[data-whatsit]'));
  if (els.length > LIMIT) { warnings.push(`This part has ${els.length} elements. Only the first ${LIMIT} were copied. Pick a smaller piece for a full copy.`); els = els.slice(0, LIMIT); }
  const inside = new Set(els);

  // 1. Which rules touch which elements.
  const hits = new Map(els.map((e) => [e, []]));
  const hasLayers = css.layers.length > 0;
  const shared = [];
  const all = explode(css);
  for (let i = 0; i < all.length; i++) {
    const { rule, parts, spec } = all[i];
    const last = parts[parts.length - 1];
    if (/^::(-webkit-scrollbar|selection|-moz)/.test(last.pe)) continue;
    if (NEEDS.some(([re, sel]) => re.test(last.pe) && !root.matches(sel) && !root.querySelector(sel))) continue; // resets for fields that are not here
    const dynAt = parts.findIndex((p) => p.dyn.length);
    // Bare element rules (h1, a, *) stay as shared rules, which keeps the output short.
    if (parts.length === 1 && dynAt < 0 && /^(\*|[a-z][a-z0-9]*)$/i.test(last.base) && (!hasLayers || rule.layer !== Infinity)) {
      if (last.base === '*' || last.base.toLowerCase() === root.localName || root.querySelector(last.base)) shared.push({ i, rule, spec, tag: last.base.toLowerCase(), pe: last.pe });
      continue;
    }
    let found;
    const sel = stripped(parts);
    try { found = [...root.querySelectorAll(sel)]; if (root.matches(sel)) found.push(root); } catch { continue; }
    for (const el of found) if (inside.has(el)) hits.get(el).push(i);
  }

  // 2. Elements with the same rules share a class.
  const classOf = new Map(), groups = new Map(), used = new Map();
  for (const el of els) {
    const inline = el.getAttribute('style') || '';
    const list = hits.get(el);
    if (el !== root && !list.length && !inline) continue;
    const key = el === root ? 'root' : list.join(',') + '§' + inline + '§' + (el instanceof SVGElement ? 's' : '');
    let g = groups.get(key);
    if (!g) {
      const cs = getComputedStyle(el), role = el === root ? '' : roleOf(el, cs);
      const base = role ? `${name}__${role}` : name, n = (used.get(base) || 0) + 1;
      used.set(base, n);
      groups.set(key, g = { cls: n > 1 ? `${base}-${n}` : base, el, list, inline });
    }
    classOf.set(el, g.cls);
  }

  // Hover on a parent, checked on a sibling: find the element that carries the state.
  const carrier = (el, parts, i) => {
    let node = el;
    for (let k = parts.length - 1; k > i; k--) {
      const comb = parts[k].comb, want = stripped(parts, k);
      if (comb === '>') node = node.parentElement;
      else if (comb === ' ') node = node.parentElement?.closest(want);
      else { let p = node.previousElementSibling; if (comb === '~') while (p && !p.matches(want)) p = p.previousElementSibling; node = p; }
      if (!node) return null;
    }
    return node;
  };

  const blocks = [];
  const emit = (selector, entries, order, el) => {
    // entries: cascade-sorted [{conds, css}]
    const out = [];
    for (const e of entries) {
      const key = e.conds.join(' && ');
      if (!key) {
        for (const o of out) if (o.key) o.css = without(o.css, e.css);
        const base = out.find((o) => !o.key);
        if (base) base.css = merge(base.css, e.css); else out.unshift({ key: '', conds: [], css: merge(e.css) });
      } else {
        const last = out[out.length - 1], same = last && last.key === key ? last : null;
        if (same) same.css = merge(same.css, e.css); else out.push({ key, conds: e.conds, css: merge(e.css) });
      }
    }
    for (const o of out) if (o.css) blocks.push({ selector, conds: o.conds, css: o.css, order, el });
  };

  const rank = (a, b) => (a.rule.layer - b.rule.layer || 0) || cmpSpec(a.spec, b.spec) || a.rule.order - b.rule.order;

  // Shared element rules first.
  const byTag = new Map();
  for (const s of shared) { const k = s.tag + s.pe; (byTag.get(k) || byTag.set(k, []).get(k)).push(s); }
  for (const [k, list] of [...byTag].sort((a, b) => (b[0][0] === '*') - (a[0][0] === '*'))) {
    const tag = list[0].tag, pe = list[0].pe;
    emit(tag === '*' ? `:where(.${name}, .${name} *)${pe}` : `${tag}:where(.${name}, .${name} *)${pe}`, list.sort(rank).map((s) => ({ conds: s.rule.conds, css: fixRem(s.rule.css) })), -1);
  }

  // Root: what it used to inherit from the page around it.
  const rootCs = getComputedStyle(root), parentCs = getComputedStyle(root.parentElement || root);
  // "1.6" and "28.8px" read the same here, but only the number grows with a bigger heading. Pixels stay when a child of another size has the very same pixels.
  const lh = [parseFloat(parentCs.lineHeight), parseFloat(parentCs.fontSize)], fixed = els.some((e) => { const c = getComputedStyle(e); return Math.abs(parseFloat(c.fontSize) - lh[1]) > 0.5 && Math.abs(parseFloat(c.lineHeight) - lh[0]) < 0.05; }), line = lh[0] > 0 && !fixed ? String(+(lh[0] / lh[1]).toFixed(3)) : parentCs.lineHeight;
  let given = INHERITED.map((p) => [p, p === 'line-height' ? line : parentCs.getPropertyValue(p)]).filter(([p, v]) => v && v !== PLAIN[p] && !/^-webkit-auto$/.test(v)).map(([p, v]) => `${p}: ${v}`);
  let bgFrom = null;
  if (rootCs.backgroundColor === 'rgba(0, 0, 0, 0)' && rootCs.backgroundImage === 'none') {
    for (let p = root.parentElement; p; p = p.parentElement) { const b = getComputedStyle(p).backgroundColor; if (b !== 'rgba(0, 0, 0, 0)') { bgFrom = b; break; } }
    if (bgFrom) given.push(`background-color: ${bgFrom}`);
  }
  const rect = root.getBoundingClientRect();
  const after = [];
  if (/absolute|fixed|sticky/.test(rootCs.position)) after.push('position: relative; inset: auto');
  if (rect.width < innerWidth - 24) after.push(`width: 100%; max-width: ${Math.ceil(rect.width)}px; margin-inline: auto`);
  if (/^(a|button|label|span)$/.test(root.localName) && rect.width < 420 && oneLine(root)) after.push('white-space: nowrap');

  // An entrance animation that has not played yet leaves opacity:0 behind. Copy the finished look.
  // Something laid on top of its neighbours and hidden is a hover or open state, so it stays hidden.
  const tucked = (el) => { if (hookOf.has(el) || el === root) return false; for (let e = el, i = 0; e && e !== root && i < 3; e = e.parentElement, i++) { const c = getComputedStyle(e); if (/absolute|fixed/.test(c.position)) return +getComputedStyle(el).opacity < 0.05; } return false; };
  const settle = (inline, el) => {
    if (!inline || tucked(el)) return inline || '';
    scratch.style.cssText = inline;
    const s = scratch.style;
    if (s.opacity !== '' && +s.opacity < 0.99 && (s.transform || s.filter || +s.opacity < 0.05)) for (const p of ['opacity', 'transform', 'filter', 'visibility', 'translate', 'scale', 'rotate', 'will-change']) s.removeProperty(p);
    return s.cssText;
  };

  for (const g of groups.values()) {
    const items = g.list.map((i) => all[i]).sort(rank);
    const split = new Map();
    for (const it of items) {
      const { parts, rule } = it, last = parts[parts.length - 1];
      let selector = `.${g.cls}`, state = '';
      const di = parts.findIndex((p) => p.dyn.length);
      if (di >= 0) {
        let ok = true, prefix = '';
        for (let k = di; k < parts.length && ok; k++) {
          if (!parts[k].dyn.length) continue;
          const fnGroup = parts[k].dyn.find((d) => /^:(is|where)\(/.test(d));
          if (fnGroup) {
            // :is(:where(.group):hover *) -> the closest .group carries the hover
            const inner = fnGroup.slice(fnGroup.indexOf('(') + 1, -1).trim(), m = inner.match(/^(.*?)(:hover|:focus-within|:focus-visible|:focus|:active|:checked|:disabled)\s*(\s|>|~|\+)\s*\*$/);
            const own = inner.match(/^:(hover|focus|focus-visible|active|disabled|checked)$/);
            if (own) { state += inner; continue; }
            let host = null; if (m) { try { host = /[~+]/.test(m[3]) ? [...(g.el.parentElement?.children || [])].find((c) => c.matches(m[1] || '*')) : g.el.parentElement?.closest(m[1] || '*'); } catch { host = null; } }
            if (!host || !inside.has(host) || !classOf.has(host)) { ok = false; break; }
            prefix = `.${classOf.get(host)}${m[2]} ${/[~+]/.test(m[3]) ? '~ ' : ''}`; continue;
          }
          if (k === parts.length - 1) { state += parts[k].dyn.join(''); continue; }
          const host = carrier(g.el, parts, k);
          if (!host || !inside.has(host)) { ok = false; break; }
          if (!classOf.has(host)) { ok = false; break; }
          const sib = parts.slice(k + 1).every((p) => /[~+]/.test(p.comb));
          prefix += `.${classOf.get(host)}${parts[k].dyn.join('')} ${sib ? '~ ' : ''}`;
        }
        if (!ok) continue;
        selector = `${prefix}.${g.cls}${state}`;
      }
      selector += last.pe;
      (split.get(selector) || split.set(selector, []).get(selector)).push({ conds: rule.conds, css: fixRem(rule.css), hover: di >= 0 });
    }
    const own = `.${g.cls}`;
    const mine = split.get(own) || [];
    if (g.el === root) mine.unshift({ conds: [], css: given.join('; ') });
    const inline = settle(g.inline, g.el);
    if (inline) mine.push({ conds: [], css: fixRem(inline) });
    if (g.el === root && after.length) mine.push({ conds: [], css: after.join('; ') });
    // A class can hold the start state of an entrance too. The copy must show the finished look without JavaScript.
    scratch.style.cssText = merge(...mine.filter((m) => !m.conds.length).map((m) => m.css));
    if (scratch.style.opacity !== '' && +scratch.style.opacity < 0.05 && (hookOf.has(g.el) || +getComputedStyle(g.el).opacity > 0.5)) mine.push({ conds: [], css: ['opacity: 1', scratch.style.transform && 'transform: none', scratch.style.translate && 'translate: none', scratch.style.scale && 'scale: none', scratch.style.filter && 'filter: none', scratch.style.visibility && 'visibility: visible', scratch.style.clipPath && 'clip-path: none'].filter(Boolean).join('; ') });
    if (mine.length) split.set(own, mine);
    const order = [...groups.values()].indexOf(g);
    const keys = [...split.keys()].sort((a, b) => /:(hover|focus|active|checked)/.test(a) - /:(hover|focus|active|checked)/.test(b));
    for (const k of keys) emit(k, split.get(k), order, g.el);
  }

  // 3a. Site builders wrap every value in chains of var(). Fill in the ones that can only have one answer.
  const moving = new Set(), anywhere = new Set();
  for (const b of blocks) for (const m of b.css.matchAll(/(--[\w-]+)\s*:/g)) { anywhere.add(m[1]); if (b.conds.length || /:(hover|focus|active|checked)/.test(b.selector)) moving.add(m[1]); }
  for (const f of css.keyframes.values()) for (const m of f.matchAll(/(--[\w-]+)\s*:/g)) moving.add(m[1]);
  for (const b of blocks) {
    if (!b.css.includes('var(')) continue;
    const decls = splitDecls(b.css), own = new Map(decls.filter((d) => d.startsWith('--')).map((d) => [d.slice(0, d.indexOf(':')).trim(), d.slice(d.indexOf(':') + 1).trim()]));
    const fill = (v, depth = 0) => {
      let at; let from = 0;
      while (depth < 12 && (at = v.indexOf('var(', from)) >= 0) {
        let end = at + 4, open = 1; while (end < v.length && open) { if (v[end] === '(') open++; if (v[end] === ')') open--; end++; }
        const inner = v.slice(at + 4, end - 1), comma = inner.indexOf(','), name = (comma < 0 ? inner : inner.slice(0, comma)).trim(), spare = comma < 0 ? null : inner.slice(comma + 1).trim();
        let to = null;
        if (!moving.has(name)) { if (own.has(name)) to = fill(own.get(name), depth + 1); else if (!anywhere.has(name) && !rootCs.getPropertyValue(name).trim() && spare !== null) to = fill(spare, depth + 1); }
        if (to === null) { from = at + 4; continue; }
        v = v.slice(0, at) + to + v.slice(end);
      }
      return v;
    };
    b.css = decls.map((d) => { if (d.startsWith('--') || !d.includes('var(')) return d; const i = d.indexOf(':'), k = d.slice(0, i).trim(), v = fill(d.slice(i + 1).trim()).replace(/calc\((-?[\d.]+[a-z%]*) \* 1\)/g, '$1'); return v.includes('var(') || CSS.supports(k, v.replace(/\s*!important$/, '')) ? (/^initial$/.test(v) && /^(text-decoration|text-underline|-webkit-text-stroke|corner-shape|text-wrap|font-feature|background-color|border-radius|padding)/.test(k) ? '' : `${k}: ${v}`) : ''; }).filter(Boolean).join('; ');
  }

  // 3. Drop custom properties nobody reads, and carry over the ones defined outside.
  const readVars = (t) => [...t.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1]);
  const declared = new Map();
  for (const b of blocks) for (const m of b.css.matchAll(/(--[\w-]+)\s*:\s*([^;]+)/g)) (declared.get(m[1]) || declared.set(m[1], []).get(m[1])).push(m[2]);
  const need = new Set(), queue = blocks.flatMap((b) => readVars(b.css.replace(/--[\w-]+\s*:[^;]+/g, '')));
  while (queue.length) { const v = queue.pop(); if (need.has(v)) continue; need.add(v); for (const val of declared.get(v) || []) queue.push(...readVars(val)); }
  for (const b of blocks) { scratch.style.cssText = b.css; for (const p of [...scratch.style]) if (p.startsWith('--') && !need.has(p)) scratch.style.removeProperty(p); b.css = scratch.style.cssText; }
  // A name can be set again on some inner element, so only what the part itself sets counts as known.
  const own = new Set(blocks.filter((b) => b.selector === `.${name}` && !b.conds.length).flatMap((b) => [...b.css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1])));
  const outside = [...need].filter((v) => !own.has(v)).map((v) => [v, rootCs.getPropertyValue(v).trim()]).filter(([, v]) => v);
  if (outside.length) {
    const first = blocks.find((b) => b.selector === `.${name}` && !b.conds.length);
    const text = outside.map(([k, v]) => `${k}: ${fixRem(v)}`).join('; ');
    if (first) { first.css = `${text}; ${first.css}`; first.vars = outside.length; } else blocks.unshift({ selector: `.${name}`, conds: [], css: text, order: 0 });
  }
  // Values set somewhere the rules above cannot see. Ask the element itself.
  const known = new Set([...declared.keys(), ...outside.map(([v]) => v)]);
  for (const v of need) {
    if (known.has(v)) continue;
    const users = blocks.filter((b) => b.el && new RegExp(`var\\(\\s*${v}(?![\\w-])`).test(b.css)).map((b) => [b, getComputedStyle(b.el).getPropertyValue(v).trim()]).filter(([, x]) => x);
    if (!users.length) continue;
    if (new Set(users.map(([, x]) => x)).size === 1) { const first = blocks.find((b) => b.selector === `.${name}` && !b.conds.length); if (first) { first.css = `${v}: ${fixRem(users[0][1])}; ${first.css}`; continue; } }
    for (const [b, x] of users) b.css = `${v}: ${fixRem(x)}; ${b.css}`;
  }
  const live = blocks.filter((b) => b.css.trim());

  // 4. Keyframes and registered properties actually in use.
  const text = live.map((b) => b.css).join(';');
  const frames = [...css.keyframes].filter(([n]) => new RegExp(`(^|[\\s,:;"'])${n.replace(/[^\w-]/g, '\\$&')}($|[\\s,;"'])`).test(text)).map(([, t]) => fixRem(t));
  const registered = [...css.props].filter(([n]) => need.has(n)).map(([, t]) => t);

  // 5. Markup.
  const ids = new Set([...root.querySelectorAll('[href^="#"],[for],[aria-labelledby],[aria-controls]')].flatMap((e) => [e.getAttribute('href')?.slice(1), e.getAttribute('for'), e.getAttribute('aria-labelledby'), e.getAttribute('aria-controls')]).filter(Boolean));
  for (const m of root.outerHTML.matchAll(/url\((?:&quot;|["'])?#([^)"'&]+)/g)) ids.add(m[1]);
  let canvases = 0, shadows = 0;
  const toggled = new Set();
  for (const el of els) if (hits.get(el).some((i) => all[i].rule.conds.length && /display/.test(all[i].rule.css))) toggled.add(el);

  const node = (el) => {
    if (el.nodeType === 3) { const t = el.data.replace(/\s+/g, ' '); return t.trim() || (t && el.previousSibling && el.nextSibling) ? t : null; }
    if (el.nodeType !== 1 || !inside.has(el)) return null;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (cs.display === 'none' && el !== root && !toggled.has(el) && !el.closest('svg')) return null;
    if (el.tagName === 'PICTURE') { const img = el.querySelector('img'); return img ? node(img) : null; }
    if (el.tagName === 'SOURCE' && el.parentElement?.tagName === 'PICTURE') return null;
    if (el.shadowRoot) shadows++;
    const attrs = {}; let tag = el.localName;
    if (classOf.has(el)) attrs.class = classOf.get(el);
    if (hookOf.has(el)) attrs['data-motion'] = hookOf.get(el);
    if (marks?.has(el)) attrs['data-el'] = String(marks.get(el));
    if (el instanceof SVGElement) {
      for (const a of el.attributes) if (!/^(class|style|data-|on|id$|xmlns)/.test(a.name)) attrs[a.name] = a.value;
      if (el.id && ids.has(el.id)) attrs.id = el.id;
      if (tag === 'svg') attrs.xmlns = 'http://www.w3.org/2000/svg';
      if (tag === 'use') { const ref = attrs.href || attrs['xlink:href']; const sym = ref?.startsWith('#') && document.getElementById(ref.slice(1)); if (sym) return { tag: 'g', attrs: {}, svg: true, raw: sym.innerHTML, viewBox: sym.getAttribute('viewBox'), kids: [] }; }
    } else {
      for (const a of el.attributes) if (KEEP_ATTR.test(a.name)) attrs[a.name] = a.value;
      if (el.id && ids.has(el.id)) attrs.id = el.id;
      if (tag === 'a') attrs.href = abs(el.getAttribute('href') || '#');
      if (tag === 'img') { attrs.src = abs(pictureOf(el)); attrs.alt = el.alt || ''; attrs.width = String(Math.round(r.width) || el.naturalWidth); attrs.height = String(Math.round(r.height) || el.naturalHeight); }
      if (tag === 'video' || tag === 'source' || tag === 'iframe') { if (el.currentSrc || el.src) attrs.src = abs(el.currentSrc || el.src); if (el.poster) attrs.poster = abs(el.poster); if (tag === 'video' && el.autoplay) attrs.muted = ''; } // browsers only start a film by themselves when it has no sound
      if (tag === 'canvas') { canvases++; tag = 'div'; attrs['data-note'] = 'canvas'; }
      if (tag.includes('-')) tag = 'div';
    }
    const kids = [...(el.shadowRoot && !el.childNodes.length ? el.shadowRoot : el).childNodes].map(node).filter(Boolean);
    const out = { tag, attrs, kids };
    if (/^(pre|break-spaces)/.test(cs.whiteSpace) && kids.length) out.pre = true;
    if (el instanceof SVGElement) out.svg = true;
    else if (/^(img|video|canvas)$/.test(el.localName)) out.box = [Math.round(r.width), Math.round(r.height)];
    return out;
  };
  const tree = node(root);
  if (canvases) warnings.push(`${canvases === 1 ? 'A canvas drawing' : `${canvases} canvas drawings`} (often WebGL) cannot be copied as markup. An empty box stands in its place.`);
  if (shadows) warnings.push('Some of this part lives inside a sealed web component, so its inner styles may be missing.');
  if (css.missed.length) warnings.push(`${css.missed.length} stylesheet${css.missed.length > 1 ? 's' : ''} could not be read, so a few styles may be missing.`);
  if (root.querySelector('[aria-expanded],[role=tab],details,[data-state]')) warnings.push('Menus, tabs and accordions are copied as they look right now. Their click behaviour runs on JavaScript and is not included.');

  const faces = new Map(); for (const e of els) if ([...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) { const c = getComputedStyle(e), k = c.fontFamily; faces.set(k, (faces.get(k) || new Set()).add(+c.fontWeight || 400)); }
  const families = [...faces].map(([stack, w]) => ({ stack, weights: [...w].sort((a, b) => a - b) }));
  return {
    name, tree, warnings, families, motions: hooks,
    css: live.map(({ selector, conds, css: c }) => ({ selector, conds, css: c })),
    frames, registered,
    size: [Math.ceil(rect.width), Math.ceil(rect.height)], view: [innerWidth, innerHeight],
    count: els.length,
  };
}
