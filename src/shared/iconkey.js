// Turns SVG markup into a short key that is the same for the same drawing,
// whichever framework printed it. Runs in Node (building the index) and in the page.

const SHAPE = /<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*)>/gi;
const FIELDS = {
  path: ['d'], circle: ['cx', 'cy', 'r'], ellipse: ['cx', 'cy', 'rx', 'ry'],
  rect: ['x', 'y', 'width', 'height', 'rx'], line: ['x1', 'y1', 'x2', 'y2'],
  polyline: ['points'], polygon: ['points'],
};
const NUMBER = /[a-z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;

const attr = (text, name) => {
  const m = text.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
  return m ? (m[1] ?? m[2]) : '';
};

const tidy = (value) => (value.match(NUMBER) || [])
  .map((t) => (/^[a-z]$/i.test(t) ? t : String(Math.round(parseFloat(t) * 10) / 10 || 0)))
  .join(' ');

// Icon sets often ship an invisible bounding box as the first path.
const isBox = (d) => /^M 0 0 [hH] (\d+) [vV] \1 [hH] (0|-\1)( [vV] 0)?( z)?$/i.test(d) || /^M 0 0 [hH] 24 [vV] 24 [hH] 0 [zZ]?/.test(d);

export function shapeText(markup) {
  const out = [];
  for (const [, tagRaw, attrs] of markup.matchAll(SHAPE)) {
    const tag = tagRaw.toLowerCase();
    const values = FIELDS[tag].map((f) => tidy(attr(attrs, f)));
    if (tag === 'path' && (!values[0] || isBox(values[0]))) continue;
    if (tag === 'rect' && /fill="none"/.test(attrs) && !/stroke=/.test(attrs)) continue;
    out.push(tag[0] + (tag === 'polyline' || tag === 'polygon' ? tag[4] : '') + values.join(','));
  }
  return out.join('|');
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

// 48-bit hash printed as 8 characters. Enough room for ~50k icons without a clash.
export function hash8(text) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  a >>>= 0; b >>>= 0;
  let s = '';
  for (const word of [a & 0xffffff, b & 0xffffff]) for (let i = 0; i < 4; i++) s += ALPHABET[(word >>> (i * 6)) & 63];
  return s;
}

export function iconKey(markup) {
  const text = shapeText(markup);
  return text ? hash8(text) : '';
}
