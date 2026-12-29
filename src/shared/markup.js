// Prints a lifted part as HTML, React, Shopify Liquid, a Framer component and so on.

const VOID = new Set(['img', 'input', 'br', 'hr', 'source', 'area', 'col', 'embed', 'track', 'wbr']);
const INLINE = new Set(['a', 'span', 'strong', 'em', 'b', 'i', 'small', 'sup', 'sub', 'br', 'code', 'mark', 'u', 's', 'time', 'abbr']);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const two = (n) => Math.round(+n).toString(16).padStart(2, '0');
// Colours inside a url() stay as they are: a # there would cut the address short.
const hexed = (d) => d.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|rgb\((\d+), (\d+), (\d+)\)/g, (all, r, g, b) => (r == null ? all : `#${two(r)}${two(g)}${two(b)}`));
export function printCss(part, { indent = '' } = {}) {
  const lines = [];
  const body = (css, pad) => splitDecls(css).map((d) => `${pad}${hexed(d)};`).join('\n');
  for (const b of part.css) {
    let pad = indent;
    for (const c of b.conds) { lines.push(`${pad}${c} {`); pad += '  '; }
    lines.push(`${pad}${b.selector} {`, body(b.css, pad + '  '), `${pad}}`);
    for (let i = b.conds.length; i--;) { pad = pad.slice(2); lines.push(`${pad}}`); }
  }
  for (const f of [...part.registered, ...part.frames]) lines.push(indent + f.replace(/\s*\n\s*/g, `\n${indent}  `).replace(/\n\s*\}$/, `\n${indent}}`));
  return lines.join('\n');
}

export function splitDecls(css) {
  const out = []; let depth = 0, quote = '', buf = '';
  for (const c of css) {
    if (quote) { buf += c; if (c === quote) quote = ''; continue; }
    if (c === '"' || c === "'") quote = c;
    if (c === '(') depth++; if (c === ')') depth--;
    if (c === ';' && !depth) { if (buf.trim()) out.push(buf.trim()); buf = ''; } else buf += c;
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}

export function printHtml(n, pad = '') {
  if (typeof n === 'string') return pad + esc(n.trim());
  if (n.code != null) return pad + n.code;
  const attrs = Object.entries(n.attrs).map(([k, v]) => (v === '' && /^(autoplay|muted|loop|playsinline|controls|open|checked|disabled)$/.test(k) ? ` ${k}` : ` ${k}="${escAttr(v)}"`)).join('');
  if (n.raw != null) return `${pad}<${n.tag}${attrs}>${n.raw}</${n.tag}>`;
  if (VOID.has(n.tag)) return `${pad}<${n.tag}${attrs}>`;
  if (!n.kids.length) return `${pad}<${n.tag}${attrs}></${n.tag}>`;
  const flat = n.pre || n.kids.some((k) => typeof k === 'string' || (k.code != null && k.inline)) || n.kids.every((k) => k.tag && INLINE.has(k.tag));
  if (flat) return `${pad}<${n.tag}${attrs}>${n.kids.map((k) => (typeof k === 'string' ? esc(k) : printHtml(n.pre && k.kids ? { ...k, pre: true } : k))).join('').trim()}</${n.tag}>`;
  return `${pad}<${n.tag}${attrs}>\n${n.kids.map((k) => printHtml(k, pad + '  ')).join('\n')}\n${pad}</${n.tag}>`;
}

const JSX_NAMES = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', autoplay: 'autoPlay', playsinline: 'playsInline', colspan: 'colSpan', rowspan: 'rowSpan', datetime: 'dateTime', 'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', value: 'defaultValue', checked: 'defaultChecked' };
const jsxName = (k) => JSX_NAMES[k] || (/^(aria-|data-)/.test(k) ? k : k.replace(/[-:](\w)/g, (_, c) => c.toUpperCase()));
const jsxText = (s) => esc(s).replace(/[{}]/g, (c) => `{'${c}'}`);
const jsxValue = (v) => (typeof v === 'object' ? `{${v.expr}}` : /["\\\n]/.test(v) ? `{${JSON.stringify(v)}}` : `"${v}"`);

export function printJsx(n, pad = '') {
  if (typeof n === 'string') return pad + jsxText(n.trim());
  if (n.expr) return `${pad}{${n.expr}}`;
  const attrs = Object.entries(n.attrs).map(([k, v]) => (v === '' && k !== 'alt' ? ` ${jsxName(k)}` : ` ${jsxName(k)}=${jsxValue(v)}`)).join('');
  if (n.raw != null) return `${pad}<${n.tag}${attrs} dangerouslySetInnerHTML={{ __html: ${JSON.stringify(n.raw)} }} />`;
  if (!n.kids.length) return `${pad}<${n.tag}${attrs} />`;
  const flat = n.kids.some((k) => typeof k === 'string' || k.expr) || n.kids.every((k) => k.tag && INLINE.has(k.tag));
  if (flat) return `${pad}<${n.tag}${attrs}>${n.kids.map((k) => (typeof k === 'string' ? jsxText(k) : printJsx(k))).join('').trim()}</${n.tag}>`;
  return `${pad}<${n.tag}${attrs}>\n${n.kids.map((k) => printJsx(k, pad + '  ')).join('\n')}\n${pad}</${n.tag}>`;
}

// ---- Your own words and pictures -------------------------------------------------------------

const SHORT = [, 'Label', 'Button label', 'Say it short', 'Say what you do', 'Say what you do best', 'Write one clear line about this', 'Write one clear line about this part', 'Write one clear line about what this does', 'Write one clear line about what this part does', 'Write one clear line about what this does for people'];
const HEAD = [, 'Heading', 'Your heading', 'Your heading here', 'A clear heading goes here', 'Your main promise goes here'];
const LONG = ['Write one clear line about what this does for people.', 'Then add the detail that helps them decide to stay.', 'Close with the next step you want them to take.'];
function stand(text, heading) {
  const t = text.trim();
  if (!/[a-z\u00c0-\uffff]/i.test(t)) return text; // prices, numbers and symbols stay
  let n = t.split(/\s+/).length, s = '';
  if (n <= 10) s = (heading && HEAD[n]) || SHORT[n]; else { const out = []; for (let i = 0; n > 4; i++, n -= 10) out.push(n >= 9 ? LONG[i % 3] : `${SHORT[n]}.`); s = out.join(' '); }
  if (n <= 10 && /[.!?]$/.test(t) && !/[.!?]$/.test(s)) s += '.';
  if (t === t.toUpperCase()) s = s.toUpperCase();
  return text.replace(t, () => s);
}
const boxImage = (w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w || 400}" height="${h || 300}"><rect width="100%" height="100%" fill="#d9dbdf"/><path d="M0 ${h} ${w} 0" stroke="#c3c6cc"/></svg>`)}`;

// A video tag without a file shows nothing. The biggest video gets the file that comes with the code, the others a name to fill in.
export function withFilm(tree, film, neutral) {
  const all = [], area = (n) => (n.box?.[0] || 0) * (n.box?.[1] || 0), find = (n) => { if (typeof n !== 'object' || !n) return; if (n.tag === 'video') all.push(n); n.kids?.forEach(find); }; find(tree); if (!all.length) return tree;
  const lead = all.reduce((a, b) => (area(b) > area(a) ? b : a)); let k = 1;
  const walk = (n) => {
    if (typeof n !== 'object' || !n) return n; if (n.tag !== 'video') return n.kids?.length ? { ...n, kids: n.kids.map(walk) } : n;
    const attrs = { ...n.attrs }, usable = /^https?:/.test(attrs.src || ''); if (n === lead && film) { attrs.src = film; delete attrs.poster; } else if (neutral || !usable) { if (!neutral && !attrs.src && n.kids.length) return n; attrs.src = n === lead ? 'your-film.mp4' : `your-film-${++k}.mp4`; if (neutral || /^blob:/.test(attrs.poster || '')) attrs.poster = boxImage(...(n.box || [])); }
    return { ...n, attrs, kids: [] };
  };
  return walk(tree);
}
// Same layout and styling, neutral text and pictures. This is what most people should publish.
export function withPlaceholders(part, film) {
  const swap = (n, heading = false) => {
    if (typeof n === 'string') return stand(n, heading);
    if (n.svg) return n;
    const attrs = { ...n.attrs };
    if (n.tag === 'img') { attrs.src = boxImage(...(n.box || [])); attrs.alt = 'Describe this picture'; }
    if (n.tag === 'a') attrs.href = '#';
    if (attrs['aria-label']) attrs['aria-label'] = 'Describe this action';
    return { ...n, attrs, kids: n.kids.map((k) => swap(k, heading || /^h[1-6]$/.test(n.tag))) };
  };
  return { ...part, tree: withFilm(swap(part.tree), film, true), css: part.css.map((b) => ({ ...b, css: b.css.replace(/url\("?https?:[^)]*\)/g, `url("${boxImage(800, 500)}")`) })) };
}

// The texts and pictures a site owner will want to edit, in reading order.
export function slots(part, max = 14) {
  const list = [], seen = {};
  const visit = (n) => {
    if (typeof n === 'string' || n.svg) return n;
    const only = n.kids.length === 1 && typeof n.kids[0] === 'string' && n.kids[0].trim();
    const type = /^h[1-6]$/.test(n.tag) ? 'heading' : /^(a|button)$/.test(n.tag) ? 'button' : 'text';
    if (only && only.length > 1 && list.length < max) {
      seen[type] = (seen[type] || 0) + 1;
      const id = `${type}_${seen[type]}`;
      list.push({ id, type: only.length > 60 ? 'textarea' : 'text', label: `${type[0].toUpperCase()}${type.slice(1)} ${seen[type]}`, value: only });
      const out = { ...n, kids: [{ slot: id }] };
      if (n.tag === 'a' && n.attrs.href) { const link = `${id}_link`; list.push({ id: link, type: 'url', label: `${type[0].toUpperCase()}${type.slice(1)} ${seen[type]} link`, value: n.attrs.href }); out.attrs = { ...n.attrs, href: { slot: link } }; }
      return out;
    }
    if (n.tag === 'img' && list.length < max) {
      seen.image = (seen.image || 0) + 1;
      const id = `image_${seen.image}`;
      list.push({ id, type: 'image', label: `Image ${seen.image}`, value: n.attrs.src });
      return { ...n, slot: id };
    }
    return { ...n, kids: n.kids.map(visit) };
  };
  return { tree: visit(part.tree), slots: list };
}

// Swaps slot markers for whatever the target platform uses to read a setting.
export function fillSlots(tree, { text, image, link }) {
  const go = (n) => {
    if (typeof n === 'string') return n;
    if (!n.tag) return n.slot ? text(n.slot) : n;
    if (n.slot && n.tag === 'img') return image(n);
    const attrs = Object.fromEntries(Object.entries(n.attrs).map(([k, v]) => [k, v && typeof v === 'object' && v.slot ? link(v.slot) : v]));
    return { ...n, attrs, kids: n.kids.map(go) };
  };
  return go(tree);
}
export const pascal = (s) => s.replace(/(^|[^a-zA-Z0-9]+)([a-zA-Z0-9])/g, (_, __, c) => c.toUpperCase()).replace(/^\d+/, '');
export { esc, escAttr };
