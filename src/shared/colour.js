// Small colour kit: parse, compare, name.
// Chrome reports lch(), hsl() and display-p3 colours as they were written, so each has to be understood.
const NAMED = { transparent: [0, 0, 0, 0], black: [0, 0, 0, 1], white: [255, 255, 255, 1], red: [255, 0, 0, 1], currentcolor: [0, 0, 0, 1] };
const alpha = (v) => (v == null || v === 'none' ? 1 : v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v)), turn = (v) => (parseFloat(v) || 0) * (/turn/.test(v) ? 360 : /grad/.test(v) ? 0.9 : /rad/.test(v) ? 180 / Math.PI : 1);
export function parseColour(text) {
  if (!text) return null; text = String(text).trim();
  if (NAMED[text.toLowerCase()]) { const [r, g, b, a] = NAMED[text.toLowerCase()]; return { r, g, b, a }; }
  const more = text.match(/^(lch|hsla?|hwb|color)\((?:display-p3\s+)?([^)]+)\)$/i);
  if (more && !/^color\(srgb/i.test(text)) {
    const [fn, v] = [more[1].toLowerCase(), more[2].split(/[\s,/]+/).filter(Boolean)], n = v.map((x) => parseFloat(x) || 0), a = alpha(v[3]);
    if (fn === 'lch') { const h = (turn(v[2]) * Math.PI) / 180, c = parseColour(`lab(${n[0]} ${n[1] * Math.cos(h)} ${n[1] * Math.sin(h)})`); return { ...c, a }; }
    if (fn[0] === 'h') { const h = turn(v[0]), k = (i) => (i + h / 30) % 12, f = (S, L) => [0, 8, 4].map((i) => L - S * Math.min(L, 1 - L) * Math.max(-1, Math.min(k(i) - 3, 9 - k(i), 1))), [r, g, b] = fn === 'hwb' ? f(1, 0.5).map((x) => x * Math.max(0, 1 - (n[1] + n[2]) / 100) + n[1] / 100) : f(n[1] / 100, n[2] / 100); return { r: r * 255, g: g * 255, b: b * 255, a }; }
    if (/^color\(display-p3/i.test(text)) { const lin = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4), out = (x) => 255 * Math.min(1, Math.max(0, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055)), [r, g, b] = n.slice(0, 3).map((x, i) => lin(v[i].endsWith('%') ? x / 100 : x)); return { r: out(1.2249402 * r - 0.2249402 * g), g: out(-0.0420570 * r + 1.0420570 * g), b: out(-0.0196376 * r - 0.0786361 * g + 1.0982735 * b), a }; }
    return null;
  }
  let m = text.match(/^#([0-9a-f]{3,8})$/i);
  if (m) {
    let h = m[1]; if (h.length < 6) h = [...h].map((c) => c + c).join('');
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length > 6 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
  }
  m = text.match(/^rgba?\(([^)]+)\)$/i);
  if (m) { const v = m[1].split(/[\s,/]+/).filter(Boolean).map((x) => (x.endsWith('%') ? parseFloat(x) / 100 : parseFloat(x))); return { r: v[0], g: v[1], b: v[2], a: v[3] ?? 1 }; }
  m = text.match(/^color\(srgb ([^)]+)\)$/i);
  if (m) { const v = m[1].split(/[\s/]+/).map(parseFloat); return { r: v[0] * 255, g: v[1] * 255, b: v[2] * 255, a: v[3] ?? 1 }; }
  m = text.match(/^okl(ab|ch)\(([^)]+)\)$/i);
  if (m) {
    const v = m[2].split(/[\s/]+/).map((x) => (x.endsWith('%') ? parseFloat(x) / 100 : parseFloat(x) || 0));
    const [L, A, B] = m[1].toLowerCase() === 'ab' ? v : [v[0], v[1] * Math.cos((v[2] * Math.PI) / 180), v[1] * Math.sin((v[2] * Math.PI) / 180)];
    return { ...fromLab(L, A, B), a: v[3] ?? 1 };
  }
  m = text.match(/^lab\(([^)]+)\)$/i);
  if (m) {
    const v = m[1].split(/[\s/]+/).map((x) => parseFloat(x) || 0), fy = (v[0] + 16) / 116, f = (t) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27));
    const X = 0.9642956 * f(v[1] / 500 + fy), Y = v[0] > 8 ? fy ** 3 : v[0] / (24389 / 27), Z = 0.8251046 * f(fy - v[2] / 200);
    const g = (x) => 255 * Math.min(1, Math.max(0, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
    return { r: g(3.1341359 * X - 1.6172206 * Y - 0.4906602 * Z), g: g(-0.978762 * X + 1.9161415 * Y + 0.0334540 * Z), b: g(0.0719453 * X - 0.2289914 * Y + 1.4052427 * Z), a: v[3] ?? 1 };
  }
  return null;
}
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = (x) => 255 * Math.min(1, Math.max(0, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
export function lab({ r, g, b }) {
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B), m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B), s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function fromLab(L, A, B) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return { r: gam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), g: gam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), b: gam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s) };
}
export const lch = (c) => { const [L, A, B] = lab(c); return { l: L, c: Math.hypot(A, B), h: (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 }; };
export const gap = (a, b) => { const p = lab(a), q = lab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };
export const hex = ({ r, g, b, a = 1 }) => '#' + [r, g, b, ...(a < 0.995 ? [a * 255] : [])].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
export const over = (top, under) => ({ r: top.r * top.a + under.r * (1 - top.a), g: top.g * top.a + under.g * (1 - top.a), b: top.b * top.a + under.b * (1 - top.a), a: 1 });
const lum = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

export function hueWord(c) {
  const { l, c: ch, h } = lch(c);
  if (l > 0.985 && ch < 0.012) return 'white';
  if (l < 0.18 && ch < 0.03) return 'black';
  if (ch < 0.025) return l > 0.85 ? 'light grey' : l > 0.5 ? 'grey' : 'dark grey';
  const w = h < 18 ? 'pink' : h < 42 ? 'red' : h < 75 ? 'orange' : h < 112 ? 'yellow' : h < 135 ? 'lime' : h < 165 ? 'green' : h < 200 ? 'teal' : h < 235 ? 'cyan' : h < 272 ? 'blue' : h < 295 ? 'indigo' : h < 320 ? 'purple' : h < 350 ? 'magenta' : 'pink';
  if (w === 'orange' && l < 0.5) return 'brown';
  if (ch < 0.055 && l > 0.3 && l < 0.88) return `greyish ${w}`;
  return l > 0.88 ? `pale ${w}` : l < 0.4 ? `dark ${w}` : w;
}

let table = null;
export const loadColourNames = (text) => { table = text.split('|').map((e) => { const p = parseColour('#' + e.slice(0, 6)); return { n: e.slice(6), v: lab(p) }; }); };
export function colourName(c, taken = new Set()) {
  if (!table) return hueWord(c).replace(/^./, (x) => x.toUpperCase());
  const L = lch(c);
  if (L.c < 0.004) { if (L.l > 0.995) return 'White'; if (L.l < 0.02) return 'Black'; }
  const v = lab(c); let best = null, bd = 9;
  for (const e of table) {
    if (taken.has(e.n)) continue;
    const d = Math.hypot(v[0] - e.v[0], (v[1] - e.v[1]) * 1.4, (v[2] - e.v[2]) * 1.4);
    if (d < bd) { bd = d; best = e; }
  }
  return best ? best.n : hueWord(c);
}
export const slug = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// The two other ways people write a colour.
const fine = (n) => Math.round(n * 1000) / 1000;
export const rgbText = (c) => `rgb(${Math.round(c.r)} ${Math.round(c.g)} ${Math.round(c.b)}${c.a < 1 ? ` / ${fine(c.a)}` : ''})`;
export function hslText({ r, g, b, a = 1 }) {
  const [R, G, B] = [r, g, b].map((v) => v / 255), max = Math.max(R, G, B), min = Math.min(R, G, B), d = max - min, l = (max + min) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  const h = !d ? 0 : max === R ? ((G - B) / d + 6) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return `hsl(${Math.round(h * 60) % 360} ${Math.round(s * 100)}% ${Math.round(l * 100)}%${a < 1 ? ` / ${fine(a)}` : ''})`;
}
