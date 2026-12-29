// Reads every stylesheet on the page into one flat, ordered list of rules.

export const DYNAMIC = /^:(hover|focus|focus-visible|focus-within|active|checked|disabled|enabled|visited|target|open|popover-open|placeholder-shown|user-invalid|user-valid|invalid|valid|autofill|-webkit-autofill|indeterminate)$/;
const LEGACY_PSEUDO = /^:(before|after|first-line|first-letter)$/;

export function splitTop(text, sep) {
  const out = []; let depth = 0, quote = '', from = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '\\') { i++; continue; }
    if (quote) { if (c === quote) quote = ''; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth--;
    else if (c === sep && !depth) { out.push(text.slice(from, i)); from = i + 1; }
  }
  out.push(text.slice(from));
  return out.map((s) => s.trim()).filter(Boolean);
}

// "a:hover > .b::after" -> [{ base:'a', dyn:[':hover'], pe:'', comb:'' }, { base:'.b', dyn:[], pe:'::after', comb:'>' }]
const parsed = new Map();
export function parseSelector(sel) {
  if (parsed.has(sel)) return parsed.get(sel);
  const parts = []; let comb = '', buf = '', depth = 0, quote = '';
  const push = () => { if (buf) { parts.push({ comb, ...readCompound(buf) }); buf = ''; comb = ' '; } };
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i];
    if (c === '\\') { buf += c + (sel[++i] ?? ''); continue; }
    if (quote) { buf += c; if (c === quote) quote = ''; continue; }
    if (c === '"' || c === "'") { quote = c; buf += c; continue; }
    if (c === '(' || c === '[') depth++;
    if (c === ')' || c === ']') depth--;
    if (!depth && /[\s>+~]/.test(c)) { push(); if (c.trim()) comb = c; continue; }
    buf += c;
  }
  push();
  if (parts[0]) parts[0].comb = '';
  parsed.set(sel, parts);
  return parts;
}

function readCompound(text) {
  const tokens = []; let buf = '', depth = 0, quote = '';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '\\') { buf += c + (text[++i] ?? ''); continue; }
    if (quote) { buf += c; if (c === quote) quote = ''; continue; }
    if (c === '"' || c === "'") { quote = c; buf += c; continue; }
    if (!depth && /[.#:[]/.test(c) && buf && !(c === ':' && buf === ':')) { tokens.push(buf); buf = ''; }
    if (c === '(' || c === '[') depth++;
    if (c === ')' || c === ']') depth--;
    buf += c;
  }
  if (buf) tokens.push(buf);
  let base = '', pe = ''; const dyn = [], spec = [0, 0, 0];
  for (const t of tokens) {
    if (t.startsWith('::') || LEGACY_PSEUDO.test(t)) { pe += t.startsWith('::') ? t : ':' + t; spec[2]++; continue; }
    if (t[0] === ':') {
      const fn = t.match(/^:([\w-]+)\(([\s\S]*)\)$/);
      if (DYNAMIC.test(t)) { dyn.push(t); spec[1]++; continue; }
      if (fn && /^(is|where|not|has|-webkit-any|matches)$/.test(fn[1])) {
        const inner = splitTop(fn[2], ',');
        if (fn[1] !== 'where') { const best = inner.map(specificity).sort(cmpSpec).pop(); if (best) best.forEach((n, i) => { spec[i] += n; }); }
        if (/:(hover|focus|active|checked|disabled|open)\b/.test(fn[2])) {
          // :is(.group:hover *) is how Tailwind writes group states. Unfold it when it stands alone.
          dyn.push(t); continue;
        }
        base += t; continue;
      }
      spec[1]++; base += t; continue;
    }
    if (t[0] === '#') spec[0]++; else if (t[0] === '.' || t[0] === '[') spec[1]++; else if (t !== '*') spec[2]++;
    base += t;
  }
  return { base: base || '*', dyn, pe, spec };
}

export function specificity(sel) {
  return parseSelector(sel).reduce((a, p) => [a[0] + p.spec[0], a[1] + p.spec[1], a[2] + p.spec[2]], [0, 0, 0]);
}
export const cmpSpec = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];

export const stripped = (parts, upto = parts.length) => parts.slice(0, upto).map((p) => (p.comb.trim() ? ` ${p.comb} ` : p.comb) + p.base).join('');

const absolutise = (css, base) => css.replace(/url\(\s*(['"]?)(?!data:|blob:|https?:|#|\/\/)([^'")]+)\1\s*\)/g, (m, q, u) => { try { return `url("${new URL(u, base).href}")`; } catch { return m; } });

function nest(parent, sel) {
  if (!parent) return sel;
  const wrapped = splitTop(parent, ',').length > 1 ? `:is(${parent})` : parent;
  return splitTop(sel, ',').flatMap((s) => {
    if (!s.includes('&')) return /^[>+~]/.test(s) ? `${wrapped} ${s}` : `${wrapped} ${s}`;
    // "&:hover" on a list parent stays readable by expanding the list.
    if (/^&[^&]*$/.test(s)) return splitTop(parent, ',').map((p) => p + s.slice(1));
    return s.replaceAll('&', wrapped);
  }).join(', ');
}

export async function readCss(fetchText) {
  const rules = [], keyframes = new Map(), fonts = [], props = new Map(), layers = [], breakpoints = new Map();
  const missed = [];
  let order = 0;
  const layerId = (name) => { let i = layers.indexOf(name); if (i < 0) { layers.push(name); i = layers.length - 1; } return i; };

  const walk = async (list, ctx) => {
    for (const r of list) {
      const kind = r.constructor.name;
      if (kind === 'CSSStyleRule') {
        const sel = nest(ctx.parent, r.selectorText);
        if (r.style.length) rules.push({ sel, css: absolutise(r.style.cssText, ctx.base), conds: ctx.conds, layer: ctx.layer, order: order++ });
        if (r.cssRules?.length) await walk(r.cssRules, { ...ctx, parent: sel });
      } else if (kind === 'CSSNestedDeclarations') {
        if (ctx.parent && r.style.length) rules.push({ sel: ctx.parent, css: absolutise(r.style.cssText, ctx.base), conds: ctx.conds, layer: ctx.layer, order: order++ });
      } else if (kind === 'CSSMediaRule') {
        const q = r.media.mediaText;
        if (/^print$/.test(q)) continue;
        for (const m of q.matchAll(/(min|max)-width:\s*([\d.]+)(px|em|rem)|width\s*(>=|<=|<|>)\s*([\d.]+)(px|em|rem)/g)) {
          const px = Math.round(parseFloat(m[2] ?? m[5]) * ((m[3] ?? m[6]) === 'px' ? 1 : 16));
          breakpoints.set(px, (breakpoints.get(px) || 0) + 1);
        }
        await walk(r.cssRules, { ...ctx, conds: [...ctx.conds, `@media ${q}`] });
      } else if (kind === 'CSSSupportsRule') {
        let ok = true; try { ok = CSS.supports(r.conditionText); } catch { /* keep */ }
        if (ok) await walk(r.cssRules, ctx);
      } else if (kind === 'CSSContainerRule') {
        await walk(r.cssRules, { ...ctx, conds: [...ctx.conds, `@container ${r.conditionText}`] });
      } else if (kind === 'CSSLayerStatementRule') {
        for (const n of r.nameList) layerId(ctx.layerName ? `${ctx.layerName}.${n}` : n);
      } else if (kind === 'CSSLayerBlockRule') {
        const name = (ctx.layerName ? ctx.layerName + '.' : '') + (r.name || `anon${order}`);
        await walk(r.cssRules, { ...ctx, layerName: name, layer: layerId(name) });
      } else if (kind === 'CSSKeyframesRule') {
        keyframes.set(r.name, absolutise(r.cssText, ctx.base));
      } else if (kind === 'CSSFontFaceRule') {
        const file = absolutise(r.style.getPropertyValue('src'), ctx.base).match(/url\(["']?([^"')]+\.(?:woff2?|ttf|otf)[^"')]*)/)?.[1], range = r.style.getPropertyValue('unicode-range');
        fonts.push({ file, latin: !range || /U\+0{0,4}(0-|\?\?|20)/i.test(range), family: r.style.getPropertyValue('font-family').replace(/["']/g, ''), weight: r.style.getPropertyValue('font-weight') || '400', style: r.style.getPropertyValue('font-style') || 'normal' });
      } else if (kind === 'CSSPropertyRule') {
        props.set(r.name, r.cssText);
      } else if (kind === 'CSSImportRule') {
        if (r.styleSheet) await sheet(r.styleSheet, ctx, r.href);
      } else if (kind === 'CSSStartingStyleRule' && r.cssRules) {
        await walk(r.cssRules, { ...ctx, conds: [...ctx.conds, '@starting-style'] });
      }
    }
  };

  const fromText = async (text, base, ctx, depth = 0) => {
    if (depth < 3) for (const m of text.matchAll(/@import\s+(?:url\()?\s*['"]?([^'")\s;]+)['"]?\s*\)?[^;]*;/g)) {
      try { const url = new URL(m[1], base).href; const t = await fetchText(url); if (t) await fromText(t, url, ctx, depth + 1); } catch { /* unreadable import */ }
    }
    const s = new CSSStyleSheet();
    s.replaceSync(text);
    await walk(s.cssRules, { ...ctx, base });
  };

  const sheet = async (s, ctx, hrefHint) => {
    if (s.disabled) return;
    const base = s.href || hrefHint || document.baseURI;
    const media = s.media?.mediaText;
    if (media === 'print') return;
    const c = { ...ctx, base, conds: media && media !== 'all' ? [...ctx.conds, `@media ${media}`] : ctx.conds };
    let list = null;
    try { list = s.cssRules; } catch { /* other origin */ }
    if (list) return walk(list, c);
    const text = s.href ? await fetchText(s.href) : '';
    if (text) { try { await fromText(text, s.href, c); } catch { missed.push(s.href); } } else if (s.href) missed.push(s.href);
  };

  // Stylesheets from other hosts are fetched together instead of one after the other.
  const early = new Map(), read = fetchText; fetchText = (u) => early.get(u) || read(u);
  for (const s of document.styleSheets) { if (!s.href || s.disabled || s.media?.mediaText === 'print') continue; try { s.cssRules; } catch { early.set(s.href, read(s.href).catch(() => '')); } }

  const start = { conds: [], layer: Infinity, layerName: '', parent: '', base: document.baseURI };
  for (const s of [...document.styleSheets, ...(document.adoptedStyleSheets || [])]) await sheet(s, start);
  return { rules, keyframes, fonts, props, layers, breakpoints, missed };
}

// Every rule, one entry per selector in its list, parsed once.
export function explode(css) {
  if (css.exploded) return css.exploded;
  css.exploded = css.rules.flatMap((r) => splitTop(r.sel, ',').map((s) => {
    const parts = parseSelector(s);
    return { rule: r, parts, spec: specificity(s) };
  })).filter((x) => x.parts.length);
  return css.exploded;
}
