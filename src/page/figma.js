// Draws a live element as SVG. Paste the SVG into Figma and it becomes editable layers.
import { clear, ours, px } from './dom.js';
import { readGradient, splitLayers } from './identify.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const r1 = (n) => Math.round(n * 10) / 10;

export async function toSvg(root, fetchData) {
  const o = root.getBoundingClientRect(), defs = [], out = []; let id = 0, skipped = 0;
  const colourOf = (c) => { const m = c.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/); if (!m) { const k = new OffscreenCanvas(1, 1).getContext('2d'); k.fillStyle = c; k.fillRect(0, 0, 1, 1); const [r, g, b, a] = k.getImageData(0, 0, 1, 1).data; return { c: `rgb(${r}, ${g}, ${b})`, a: r1(a / 25.5) / 10 }; } return { c: `rgb(${m[1]}, ${m[2]}, ${m[3]})`, a: m[4] ?? 1 }; };
  const paint = (k, c) => { const q = colourOf(c); return `${k}="${q.c}"${+q.a < 1 ? ` ${k}-opacity="${q.a}"` : ''}`; };
  const shape = (x, y, w, h, rad, attrs) => { const m = Math.min(w, h) / 2, [a, b, c, d] = rad.map((v) => Math.min(v, m)); return a === b && b === c && c === d ? `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${a ? ` rx="${r1(a)}"` : ''} ${attrs}/>` : `<path d="M${r1(x + a)} ${r1(y)}H${r1(x + w - b)}Q${r1(x + w)} ${r1(y)} ${r1(x + w)} ${r1(y + b)}V${r1(y + h - c)}Q${r1(x + w)} ${r1(y + h)} ${r1(x + w - c)} ${r1(y + h)}H${r1(x + d)}Q${r1(x)} ${r1(y + h)} ${r1(x)} ${r1(y + h - d)}V${r1(y + a)}Q${r1(x)} ${r1(y)} ${r1(x + a)} ${r1(y)}Z" ${attrs}/>`; };
  const gradient = (g, w, h) => {
    const key = `g${++id}`, stops = g.stops.map((s, i) => { const q = colourOf(s.colour === 'transparent' ? 'rgba(0, 0, 0, 0)' : s.colour), at = parseFloat(s.at), off = Number.isFinite(at) ? (/px/.test(s.at) ? (at / (g.type === 'linear' ? h : w / 2)) * 100 : at) : (i / Math.max(1, g.stops.length - 1)) * 100; return `<stop offset="${r1(off)}%" stop-color="${q.c}"${+q.a < 1 ? ` stop-opacity="${q.a}"` : ''}/>`; }).join('');
    if (g.type === 'radial') { const at = g.head.match(/at ([\d.]+)% ([\d.]+)%/); defs.push(`<radialGradient id="${key}" cx="${at ? at[1] : 50}%" cy="${at ? at[2] : 50}%" r="70%">${stops}</radialGradient>`); return key; }
    if (g.type !== 'linear') return null;
    const deg = { 'to right': 90, 'to left': 270, 'to top': 0, 'to bottom': 180, 'to top right': 45, 'to bottom right': 135, 'to bottom left': 225, 'to top left': 315 }[g.head] ?? (/deg/.test(g.head) ? parseFloat(g.head) : 180), a = ((deg - 90) * Math.PI) / 180, len = Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a)), cx = w / 2, cy = h / 2, dx = (Math.cos(a) * len) / 2, dy = (Math.sin(a) * len) / 2;
    return { key, make: (x, y) => defs.push(`<linearGradient id="${key}" gradientUnits="userSpaceOnUse" x1="${r1(x + cx - dx)}" y1="${r1(y + cy - dy)}" x2="${r1(x + cx + dx)}" y2="${r1(y + cy + dy)}">${stops}</linearGradient>`) };
  };
  const visit = async (el, buf) => {
    if (ours(el) || /^(script|style|noscript|template|br)$/.test(el.localName)) return;
    const cs = getComputedStyle(el), b = el.getBoundingClientRect(); if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const x = b.left - o.left, y = b.top - o.top, w = b.width, h = b.height, inner = [], rad = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map((k) => { const v = cs[`border${k}Radius`]; return /%/.test(v) ? (parseFloat(v) / 100) * Math.min(w, h) : px(v); });
    if (el.localName === 'svg') { const c = el.cloneNode(true); c.querySelectorAll('*').forEach((n, i) => { const src = el.querySelectorAll('*')[i]; if (!src) return; const s = getComputedStyle(src); for (const p of ['fill', 'stroke']) if (/^(rgb|ok|color)/.test(s[p])) { n.setAttribute(p, colourOf(s[p]).c); } else if (s[p] === 'none') n.setAttribute(p, 'none'); if (s.stroke !== 'none') { n.setAttribute('stroke-width', px(s.strokeWidth)); n.setAttribute('stroke-linecap', s.strokeLinecap); n.setAttribute('stroke-linejoin', s.strokeLinejoin); } n.removeAttribute('class'); n.removeAttribute('style'); }); for (const a of ['class', 'style']) c.removeAttribute(a); c.setAttribute('x', r1(x)); c.setAttribute('y', r1(y)); c.setAttribute('width', r1(w)); c.setAttribute('height', r1(h)); buf.push(new XMLSerializer().serializeToString(c)); return; }
    if (w && h) {
      let filter = '';
      if (cs.boxShadow !== 'none') { const s = splitLayers(cs.boxShadow).filter((v) => !/inset/.test(v)).slice(0, 3).map((v) => { const n = v.replace(/^[a-z]+\([^)]*\)/, '').match(/-?[\d.]+(?=px)/g)?.map(Number) || [0, 0, 0], q = colourOf(v.match(/^[a-z]+\([^)]*\)/)?.[0] || 'rgb(0,0,0)'); return +q.a > 0 && (n[2] || n[1]) ? `<feDropShadow dx="${n[0]}" dy="${n[1]}" stdDeviation="${n[2] / 2}" flood-color="${q.c}" flood-opacity="${q.a}"/>` : ''; }).join(''); if (s) { const key = `s${++id}`; defs.push(`<filter id="${key}" x="-50%" y="-50%" width="200%" height="200%">${s}</filter>`); filter = ` filter="url(#${key})"`; } }
      const textClip = /text/.test(cs.webkitBackgroundClip || cs.backgroundClip);
      if (!clear(cs.backgroundColor) && !textClip) inner.push(shape(x, y, w, h, rad, paint('fill', cs.backgroundColor) + filter));
      if (cs.backgroundImage !== 'none' && !textClip) for (const l of splitLayers(cs.backgroundImage).reverse()) {
        const g = readGradient(l), url = l.match(/^url\("?([^")]+)"?\)/)?.[1];
        if (g && !g.repeat && !/px/.test(cs.backgroundSize)) { const k = gradient(g, w, h); if (k) { if (k.make) k.make(x, y); inner.push(shape(x, y, w, h, rad, `fill="url(#${k.key || k})"`)); } } else if (url) await picture(url, inner, x, y, w, h, rad, /contain/.test(cs.backgroundSize) ? 'meet' : 'slice'); else skipped++;
      }
      const bw = px(cs.borderTopWidth), same = ['Right', 'Bottom', 'Left'].every((s) => cs[`border${s}Width`] === cs.borderTopWidth);
      if (bw && same && !clear(cs.borderTopColor) && cs.borderTopStyle !== 'none') inner.push(shape(x + bw / 2, y + bw / 2, w - bw, h - bw, rad.map((v) => Math.max(0, v - bw / 2)), `fill="none" ${paint('stroke', cs.borderTopColor)} stroke-width="${bw}"`));
      else for (const [s, X1, Y1, X2, Y2] of [['Top', x, y, x + w, y], ['Bottom', x, y + h, x + w, y + h], ['Left', x, y, x, y + h], ['Right', x + w, y, x + w, y + h]]) { const v = px(cs[`border${s}Width`]); if (v && !clear(cs[`border${s}Color`]) && cs[`border${s}Style`] !== 'none') inner.push(`<path d="M${r1(X1)} ${r1(Y1)}L${r1(X2)} ${r1(Y2)}" ${paint('stroke', cs[`border${s}Color`])} stroke-width="${v}"/>`); }
      if (el.localName === 'img') await picture(el.currentSrc || el.src, inner, x, y, w, h, rad, cs.objectFit === 'cover' ? 'slice' : 'meet');
      else if (/^(video|canvas|iframe)$/.test(el.localName)) { if (el.poster) await picture(el.poster, inner, x, y, w, h, rad, 'slice'); else inner.push(shape(x, y, w, h, rad, 'fill="#d9dbdf"')); }
      if (/^(input|textarea)$/.test(el.localName) && (el.value || el.placeholder)) inner.push(`<text x="${r1(x + px(cs.paddingLeft) + px(cs.borderLeftWidth))}" y="${r1(y + h / 2 + px(cs.fontSize) * 0.35)}" ${font(cs)}>${esc(el.value || el.placeholder)}</text>`);
    }
    for (const n of (el.shadowRoot || el).childNodes) {
      if (n.nodeType === 1) await visit(n, inner);
      else if (n.nodeType === 3 && n.data.trim()) for (const line of lines(n)) inner.push(`<text x="${r1(line.x - o.left)}" y="${r1(line.base - o.top)}" ${font(cs)}>${esc(change(line.text, cs.textTransform))}</text>`);
    }
    if (!inner.length) return;
    const op = +cs.opacity || 1, clip = /hidden|clip/.test(cs.overflow) && w && h && el !== root && rad.some((v) => v > 0);
    if (clip) { const key = `c${++id}`; defs.push(`<clipPath id="${key}">${shape(x, y, w, h, rad, '')}</clipPath>`); buf.push(`<g id="${esc(layerName(el))}" clip-path="url(#${key})"${op < 1 ? ` opacity="${op}"` : ''}>${inner.join('')}</g>`); } else if (inner.length > 1 || op < 1) buf.push(`<g id="${esc(layerName(el))}"${op < 1 ? ` opacity="${op}"` : ''}>${inner.join('')}</g>`); else buf.push(inner[0]);
  };
  const picture = async (url, buf, x, y, w, h, rad, fit) => { const data = url.startsWith('data:') ? url : await fetchData(url); if (!data) { skipped++; buf.push(shape(x, y, w, h, rad, 'fill="#d9dbdf"')); return; } const round = rad.some((v) => v > 0); let ref = ''; if (round) { const key = `c${++id}`; defs.push(`<clipPath id="${key}">${shape(x, y, w, h, rad, '')}</clipPath>`); ref = ` clip-path="url(#${key})"`; } buf.push(`<image x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="xMidYMid ${fit}" href="${data}"${ref}/>`); };
  const font = (cs) => `font-family="${esc(cs.fontFamily.split(',')[0].replace(/["']/g, ''))}" font-size="${px(cs.fontSize)}" font-weight="${cs.fontWeight}"${cs.fontStyle !== 'normal' ? ' font-style="italic"' : ''}${px(cs.letterSpacing) ? ` letter-spacing="${r1(px(cs.letterSpacing) * 10) / 10}"` : ''} ${paint('fill', clear(cs.webkitTextFillColor) || clear(cs.color) ? 'rgb(20, 20, 20)' : cs.color)} xml:space="preserve"`;
  // Paint order: positioned children with a z-index go last. Good enough for flat layouts.
  await visit(root, out);
  let bg = ''; for (let p = root; p; p = p.parentElement) { const c = getComputedStyle(p).backgroundColor; if (!clear(c)) { if (p !== root) bg = `<rect width="100%" height="100%" ${paint('fill', c)}/>`; break; } }
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${Math.round(o.width)}" height="${Math.round(o.height)}" viewBox="0 0 ${Math.round(o.width)} ${Math.round(o.height)}"><defs>${defs.join('')}</defs>${bg}${out.join('')}</svg>`, skipped };
}
const change = (t, how) => (how === 'uppercase' ? t.toUpperCase() : how === 'lowercase' ? t.toLowerCase() : how === 'capitalize' ? t.replace(/\b\w/g, (c) => c.toUpperCase()) : t);
const layerName = (el) => (el.getAttribute('data-framer-name') || el.getAttribute('aria-label') || el.localName).slice(0, 40);

// One entry per visual line of a text node, with its baseline.
function lines(node) {
  const range = document.createRange(), out = [], cs = getComputedStyle(node.parentElement), text = node.data; let cur = null;
  const m = new OffscreenCanvas(1, 1).getContext('2d'); m.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; const t = m.measureText('Hg'), asc = t.fontBoundingBoxAscent, desc = t.fontBoundingBoxDescent;
  for (const w of text.matchAll(/\s+|\S+/g)) {
    range.setStart(node, w.index); range.setEnd(node, w.index + w[0].length); const r = [...range.getClientRects()].find((q) => q.width > 0.1); if (!r) continue; const blank = !w[0].trim();
    if (cur && Math.abs(r.top - cur.top) < 3) { cur.text += blank ? ' ' : w[0]; } else { if (blank) continue; cur = { x: r.left, top: r.top, text: w[0], base: r.top + (r.height - (asc + desc)) / 2 + asc }; out.push(cur); }
  }
  return out.map((l) => ({ ...l, text: l.text.trimEnd() }));
}
