// Reads the whole page once and returns the raw style facts: colours, type, spacing, shape, parts, icons, pictures.
import { clear, everything, family, ownText, pathTo, px, refOf, seen, textOf } from './dom.js';
import { buttonLike, nameBackground, nameEffects, namePart, nameSection } from './identify.js';
import { iconKey } from '../shared/iconkey.js';

const bump = (map, k, n = 1, extra) => { const e = map.get(k) || { n: 0, ...extra }; e.n += n; map.set(k, e); return e; };
const top = (map, n = 40) => [...map].sort((a, b) => b[1].n - a[1].n).slice(0, n).map(([k, v]) => ({ v: k, ...v }));

export function readStyle(css) {
  const els = everything(), W = innerWidth, pageH = document.documentElement.scrollHeight;
  const colours = new Map(), type = new Map(), fams = new Map(), space = new Map(), radii = new Map(), shadows = new Map();
  const icons = new Map(), images = new Map(), buttons = new Map(), inputs = new Map(), cards = new Map(), looks = [], widths = new Map(), gaps = new Map(), pads = new Map(), borders = new Map();
  const colour = (c, role, n) => { if (clear(c)) return; const e = colours.get(c) || { bg: 0, text: 0, head: 0, border: 0, action: 0, icon: 0, uses: 0 }; e[role] += n; e.uses++; colours.set(c, e); };

  // The canvas: what you see where nothing else is painted.
  const rootBg = [document.body, document.documentElement].map((e) => getComputedStyle(e).backgroundColor).find((c) => !clear(c)) || 'rgb(255, 255, 255)';
  colour(rootBg, 'bg', 0);
  // Which colour is really on top, cell by cell. A body colour that a full-size layer covers should not count as the page.
  const CW = W / 32, CH = Math.max(12, pageH / 1200), COLS = 32, ROWS = Math.ceil(pageH / CH), cells = new Array(COLS * ROWS).fill(rootBg);
  const paint = (r, c) => { const x0 = Math.max(0, Math.round(r.left / CW)), x1 = Math.min(COLS, Math.round(r.right / CW)), y0 = Math.max(0, Math.round((r.top + scrollY) / CH)), y1 = Math.min(ROWS, Math.round((r.bottom + scrollY) / CH)); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) cells[y * COLS + x] = c; };

  for (const el of els) {
    if (/^(script|style|noscript|template|br|source|path|g|defs|circle|rect|line|use|stop|polygon|polyline)$/.test(el.localName)) continue;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect(); if (!seen(cs, r) && +cs.opacity !== 0) continue; if (!r.width || !r.height) continue;
    const area = Math.min(r.width, W) * r.height, t = ownText(el), isButton = buttonLike(el, cs, r);

    if (el.localName === 'svg') {
      if (r.width <= 80 && r.height <= 80 && r.width >= 8) {
        const markup = el.outerHTML.length < 9000 ? el.outerHTML : ''; const use = el.querySelector('use'), ref = use?.getAttribute('href') || use?.getAttribute('xlink:href') || '';
        const sym = ref.startsWith('#') && document.getElementById(ref.slice(1)), full = sym ? `<svg viewBox="${sym.getAttribute('viewBox') || el.getAttribute('viewBox') || ''}">${sym.innerHTML}</svg>` : markup;
        const key = iconKey(full); if (key || ref) { const e = bump(icons, key || ref); if (!e.markup) Object.assign(e, { markup: inkOf(full, cs), key, size: Math.round(r.width), hint: iconHint(el, ref), ref: refOf(el), sel: pathTo(el), colour: cs.color, logo: r.width / r.height > 1.8 || !!el.closest('a[class*=logo],[class*=logo]') }); }
        for (const c of [cs.fill, cs.stroke]) if (/^(rgb|ok|color|lab)/.test(c)) colour(c, 'icon', 200);
      }
      continue;
    }
    const fontIcon = !el.children.length && (/(^|\s)(fa-|bi-|ri-|ti-|material-icons|material-symbols)/.test(el.className || '') || /material (icons|symbols)|font ?awesome|icomoon|remixicon|phosphor/i.test(cs.fontFamily));
    if (fontIcon && r.width < 80) { const h = iconHint(el, ''); if (h) { const e = bump(icons, 'font:' + h); Object.assign(e, { markup: '', key: '', size: Math.round(px(cs.fontSize)), hint: h, font: family(cs.fontFamily), ref: refOf(el), sel: pathTo(el) }); } continue; }

    const see = alphaOf(cs.backgroundColor), picture = /^(img|video|canvas)$/.test(el.localName) || /url\(|gradient/.test(cs.backgroundImage);
    colour(cs.backgroundColor, isButton ? 'action' : 'bg', isButton ? 1 : see > 0.9 ? 0 : area * see * 0.1);
    if ((see > 0.9 || picture) && cs.position !== 'fixed' && el !== document.body && el !== document.documentElement && el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) paint(r, picture ? null : cs.backgroundColor);
    if (px(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none' && !clear(cs.borderTopColor)) bump(borders, `${px(cs.borderTopWidth)}|${cs.borderTopStyle}|${cs.borderTopColor}`);
    if (px(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none') colour(cs.borderTopColor, 'border', 1);
    else if (px(cs.borderBottomWidth) > 0 && cs.borderBottomStyle !== 'none') colour(cs.borderBottomColor, 'border', 1);

    if (t && !/icon/i.test(family(cs.fontFamily))) {
      colour(cs.color, 'text', t.length); if (px(cs.fontSize) >= 26 || /^h[12]$/.test(el.localName)) colour(cs.color, 'head', t.length);
      const lh = cs.lineHeight === 'normal' ? 'normal' : Math.round((px(cs.lineHeight) / px(cs.fontSize)) * 100) / 100;
      const ls = cs.letterSpacing === 'normal' ? 0 : Math.round((px(cs.letterSpacing) / px(cs.fontSize)) * 1000) / 1000, f = family(cs.fontFamily);
      const e = bump(type, [Math.round(px(cs.fontSize) * 10) / 10, cs.fontWeight, lh, ls, f].join('|'), t.length, { tag: el.localName, sample: t.slice(0, 60), button: isButton, up: cs.textTransform === 'uppercase' });
      if (/^h\d$/.test(el.localName)) e.tag = el.localName;
      const fe = bump(fams, f, t.length, { stack: cs.fontFamily, weights: {}, features: cs.fontFeatureSettings !== 'normal' ? cs.fontFeatureSettings : '' }); fe.weights[cs.fontWeight] = (fe.weights[cs.fontWeight] || 0) + t.length;
    }
    for (const p of ['paddingTop', 'paddingLeft', 'marginTop', 'marginBottom', 'rowGap', 'columnGap']) { const v = px(cs[p]); if (v >= 2 && v <= 240) bump(space, Math.round(v)); }
    if (/flex|grid/.test(cs.display) && el.children.length > 1) { const v = px(cs.columnGap) || px(cs.rowGap); if (v) bump(gaps, Math.round(v)); }
    const rad = cs.borderTopLeftRadius; if (rad !== '0px' && (!clear(cs.backgroundColor) || cs.borderTopWidth !== '0px' || cs.overflow === 'hidden' || el.localName === 'img')) { const v = /%/.test(rad) ? (parseFloat(rad) >= 45 ? 9999 : 0) : px(rad) >= Math.min(r.width, r.height) / 2 - 0.5 && px(rad) > 8 ? 9999 : Math.round(px(rad)); if (v) { const e = bump(radii, v, 1, { on: {} }); const on = isButton ? 'buttons' : /^(input|textarea|select)$/.test(el.localName) ? 'inputs' : /^(img|video)$/.test(el.localName) ? 'pictures' : r.height < 40 ? 'small labels' : 'cards'; e.on[on] = (e.on[on] || 0) + 1; } }
    if (cs.boxShadow !== 'none' && !/^rgba\(0, 0, 0, 0\)( 0px)+$/.test(cs.boxShadow)) { const v = cs.boxShadow.replace(/rgba\(\d+, \d+, \d+, 0\) 0px 0px 0px 0px(, )?/g, '').replace(/, $/, ''); if (v) { const e = bump(shadows, v, 1, { on: isButton ? 'buttons' : /^(input|textarea)$/.test(el.localName) ? 'inputs' : 'cards' }); } }

    if (isButton && r.width > 24 && r.width < 460 && textOf(el, 40)) { const k = [cs.backgroundColor, cs.color, cs.borderTopWidth, cs.borderTopColor, cs.borderTopLeftRadius].join('|'); const e = bump(buttons, k); if (!e.facts) e.facts = { text: textOf(el, 32), bg: cs.backgroundColor, image: cs.backgroundImage, fg: cs.color, border: px(cs.borderTopWidth) ? `${cs.borderTopWidth} solid ${cs.borderTopColor}` : '', radius: cs.borderTopLeftRadius, h: Math.round(r.height), padX: Math.round(px(cs.paddingLeft)), padY: Math.round(px(cs.paddingTop)), size: px(cs.fontSize), weight: cs.fontWeight, shadow: cs.boxShadow, name: namePart(el).name, sel: pathTo(el), ref: refOf(el) }; }
    else if (/^(input|textarea|select)$/.test(el.localName) && !/checkbox|radio|hidden|submit|button/.test(el.type) && r.width > 80) { const k = [cs.backgroundColor, cs.borderTopColor, cs.borderTopLeftRadius].join('|'); const e = bump(inputs, k); if (!e.facts) e.facts = { bg: cs.backgroundColor, fg: cs.color, border: px(cs.borderTopWidth) ? `${cs.borderTopWidth} solid ${cs.borderTopColor}` : '', radius: cs.borderTopLeftRadius, h: Math.round(r.height), padX: Math.round(px(cs.paddingLeft)), size: px(cs.fontSize), name: 'Text field' }; }
    else if (r.width > 160 && r.height > 90 && r.width < W * 0.8 && r.height < 900 && px(rad) > 0 && (!clear(cs.backgroundColor) || px(cs.borderTopWidth) > 0 || cs.boxShadow !== 'none') && !/^(img|video|picture|canvas)$/.test(el.localName)) { const k = [cs.backgroundColor, cs.borderTopWidth, cs.borderTopLeftRadius].join('|'); const e = bump(cards, k); bump(pads, Math.round(px(cs.paddingLeft) || px(cs.paddingTop))); if (!e.facts) e.facts = { bg: cs.backgroundColor, border: px(cs.borderTopWidth) ? `${cs.borderTopWidth} solid ${cs.borderTopColor}` : '', radius: cs.borderTopLeftRadius, pad: Math.round(px(cs.paddingLeft)), shadow: cs.boxShadow, name: 'Card' }; }

    if (looks.length < 60) {
      const b = nameBackground(el, cs), list = [...(b ? [b] : []), ...nameEffects(el, cs)];
      for (const pe of ['::before', '::after']) { const p = getComputedStyle(el, pe); if (p.content !== 'none' && p.backgroundImage !== 'none') { const x = nameBackground(el, p, pe); if (x) list.push(x); } }
      for (const f of list) { const same = looks.find((l) => l.css === f.css); if (same) same.uses++; else looks.push({ ...f, uses: 1, ref: refOf(el), sel: pathTo(el), w: Math.round(r.width), h: Math.round(r.height), sample: f.id === 'text-gradient' ? textOf(el, 24) : '' }); }
    }
    if ((el.localName === 'img' && r.width > 24) || el.localName === 'video') { const src = el.currentSrc || el.src || el.poster; if (src && !images.has(src)) images.set(src, { n: 1, src: src.slice(0, 4000), w: el.naturalWidth || el.videoWidth || Math.round(r.width), h: el.naturalHeight || el.videoHeight || Math.round(r.height), alt: el.alt || '', kind: el.localName, ...pick(namePart(el)), ref: refOf(el), sel: pathTo(el) }); }
    if (r.width > 560 && r.width < W * 0.97 && Math.abs(r.left - (W - r.right)) < 12 && el.children.length) bump(widths, Math.round(r.width));
  }

  const shown = new Map(); for (const c of cells) if (c) shown.set(c, (shown.get(c) || 0) + 1);
  for (const [c, n] of shown) { const e = colours.get(c); if (e) e.bg += n * CW * CH; }
  const canvas = [...shown].sort((a, b) => b[1] - a[1])[0]?.[0] || rootBg;

  const vars = []; const seenVars = new Set(), rootCs = getComputedStyle(document.documentElement);
  for (const r of css.rules) if (/(^|,)\s*(:root|html|body|:host)\s*(,|$)/.test(r.sel)) for (const m of r.css.matchAll(/(--[\w-]+)\s*:/g)) if (!seenVars.has(m[1]) && !/^--(tw|wp--preset|swiper|framer-will)/.test(m[1])) { seenVars.add(m[1]); const v = rootCs.getPropertyValue(m[1]).trim(); if (v && v.length < 120) vars.push([m[1], v]); }

  const sections = findSections();
  const secGaps = sections.map((s) => s.pad).filter(Boolean).sort((a, b) => a - b);
  return {
    url: location.href, host: location.host.replace(/^www\./, ''), title: document.title.trim(), favicon: iconUrl(), lang: document.documentElement.lang || '',
    description: document.querySelector('meta[name=description]')?.content || document.querySelector('meta[property="og:description"]')?.content || '', brand: document.querySelector('meta[property="og:site_name"]')?.content || '',
    canvas, colours: [...colours].map(([v, e]) => ({ v, ...e })), type: top(type, 60), families: top(fams, 10), fontFiles: fontFiles(css.fonts, top(fams, 10)), loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '')), space: top(space, 40), radii: top(radii, 12), shadows: top(shadows, 10), borders: top(borders, 12),
    looks: looks.sort((a, b) => b.uses - a.uses || b.w * b.h - a.w * a.h).slice(0, 30), icons: top(icons, 120), images: [...images.values()].slice(0, 120), buttons: top(buttons, 6), inputs: top(inputs, 2), cards: top(cards, 4),
    layout: { width: top(widths, 1)[0]?.v || Math.min(W, 1200), section: secGaps[secGaps.length >> 1] || 0, gap: top(gaps, 1)[0]?.v || 0, pad: top(pads, 1)[0]?.v || 0 },
    breakpoints: [...css.breakpoints].filter(([w]) => w > 300 && w < 2400).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([w]) => w).sort((a, b) => a - b), vars: vars.slice(0, 200), sections, missed: css.missed.length, scanned: els.length,
  };
}
// Only used to show type samples in the panel. The files are never offered for download.
const alphaOf = (c) => { if (clear(c)) return 0; const m = c.startsWith('rgba(') ? c.match(/,\s*([\d.]+)\)$/) : c.match(/\/\s*([\d.]+)\)$/); return m ? +m[1] : 1; };
const fontFiles = (faces, fams) => fams.flatMap(({ v }) => { const mine = faces.filter((f) => f.family === v && f.file && f.latin && f.style === 'normal'); return [...new Map(mine.map((f) => [f.weight, { family: v, weight: f.weight, file: f.file }])).values()].slice(0, 4); });
const pick = ({ id, name }) => ({ id, name });
const iconUrl = () => { const l = document.querySelector('link[rel~="icon"][type="image/svg+xml"], link[rel~="icon"], link[rel="apple-touch-icon"]'); return l?.href || `${location.origin}/favicon.ico`; };
const inkOf = (markup, cs) => markup.replace(/<svg\b/, `<svg data-fill="${cs.fill === 'rgb(0, 0, 0)' ? '' : cs.fill}" data-stroke="${cs.stroke}"`).slice(0, 9000);

export function iconHint(el, ref) {
  const cls = `${el.getAttribute('class') || ''} ${el.parentElement?.localName === 'i' || el.parentElement?.localName === 'span' ? el.parentElement.getAttribute('class') || '' : ''}`;
  let m;
  if ((m = cls.match(/\blucide-([a-z][\w-]+)/)) && m[1] !== 'icon') return `Lucide: ${m[1]}`;
  if ((m = cls.match(/\btabler-icon-([\w-]+)/))) return `Tabler: ${m[1]}`;
  if ((m = cls.match(/\b(?:fa|svg-inline--fa).*?\bfa-(?!solid|regular|brands|light|thin|duotone|sharp|fw|lg|\dx|xs|sm|xl|spin)([\w-]+)/))) return `Font Awesome: ${m[1]}`;
  if ((m = cls.match(/\bbi-([\w-]+)/))) return `Bootstrap Icons: ${m[1]}`;
  if ((m = cls.match(/\bri-([\w-]+)/))) return `Remix Icon: ${m[1]}`;
  if ((m = cls.match(/\bti-([\w-]+)/))) return `Tabler: ${m[1]}`;
  if (el.dataset?.testid && (m = el.dataset.testid.match(/^(\w+)Icon$/))) return `Material Icons: ${m[1]}`;
  if (/material-(icons|symbols)/.test(cls) || /material (icons|symbols)/i.test(getComputedStyle(el).fontFamily)) return `Material Symbols: ${el.textContent.trim()}`;
  if (el.dataset?.icon) return el.dataset.icon;
  if (ref) return ref.replace(/^.*#/, '');
  const lab = el.getAttribute('aria-label') || el.querySelector?.(':scope > title')?.textContent || (el.closest('button,a')?.innerText.trim() ? '' : el.closest('button,a')?.getAttribute('aria-label')) || '';
  return lab ? `“${lab.trim().slice(0, 40)}”` : '';
}

// Letters stacked for an effect come out twice ("HHeelllloo"). A box without a heading goes by the site's own label.
const once = (t) => { const w = t.split(' ').filter((x) => x.length > 3), twice = (x) => x.length % 2 === 0 && [...x].every((c, i, a) => i % 2 || a[i + 1] === c); return w.length && w.every(twice) ? t.split(' ').map((x) => (twice(x) ? [...x].filter((_, i) => i % 2 === 0).join('') : x)).join(' ') : t; };
const titleOf = (el, h) => { const t = h && once(textOf(h, 90)).slice(0, 70); if (t) return t; const id = el.id.replace(/[-_]+/g, ' ').trim(); return /^[a-z][a-z ]{2,28}$/i.test(id) && !/^(section|block|container|wrapper|main|content|row|root|app)\b/i.test(id) ? id[0].toUpperCase() + id.slice(1) : textOf(el, 70); };
// Heavy sites hide every section that is far from the window. Those still count, because they keep their place on the page.
const parked = (r, cs) => cs.visibility === 'hidden' && /^(static|relative)$/.test(cs.position) && r.height > 240 && (r.top >= innerHeight || r.bottom <= 0);
export function findSections() {
  const pageH = document.documentElement.scrollHeight, W = innerWidth;
  const real = (n) => [...n.children].flatMap((c) => (getComputedStyle(c).display === 'contents' ? real(c) : [c]));
  const good = (n) => real(n).filter((c) => { const r = c.getBoundingClientRect(), cs = getComputedStyle(c); return r.height > 50 && r.width > W * 0.55 && cs.display !== 'none' && (cs.visibility !== 'hidden' || parked(r, cs)) && !/^(script|style|svg)$/.test(c.localName) && !c.closest('[data-whatsit]') && !(cs.position === 'fixed' && (r.height > innerHeight * 0.9 || r.top > 120)) && (textOf(c, 5) || c.querySelector('img,video,canvas,svg,iframe,picture')); });
  const open = (n, depth) => { const kids = good(n); if (!kids.length) return depth ? [n] : []; const h = n.getBoundingClientRect().height; if (kids.length === 1) { const k = kids[0], kh = k.getBoundingClientRect().height; return kh > h * 0.7 && kh > innerHeight * 1.3 && depth < 14 ? open(k, depth + 1) : depth ? [n] : open(k, depth + 1); } return kids.flatMap((k) => { const kh = k.getBoundingClientRect().height; return (kh > pageH * 0.45 || (kh > innerHeight * 2.2 && good(k).filter((c) => c.getBoundingClientRect().height > 180).length >= 2)) && good(k).length && depth < 14 ? open(k, depth + 1) : [k]; }); };
  const list = open(document.body, 0).filter((e, i, a) => a.indexOf(e) === i).slice(0, 40);
  return list.map((el) => {
    const r = el.getBoundingClientRect(), n = namePart(el), h = el.querySelector('h1,h2,h3'), cs = getComputedStyle(el);
    return { id: n.id === 'container' || n.id === 'stack' || n.id === 'row' ? 'section' : n.id, name: n.id === 'container' || n.id === 'stack' || n.id === 'row' ? 'Section' : n.name, sure: n.sure, title: titleOf(el, h), h: Math.round(r.height), top: Math.round(r.top + scrollY), pad: Math.round((px(cs.paddingTop) + px(cs.paddingBottom)) / 2), bg: clear(cs.backgroundColor) ? '' : cs.backgroundColor, ref: refOf(el), sel: pathTo(el) };
  }).sort((a, b) => a.top - b.top);
}
