// Shared helpers for reading the live page.
const refs = new Map(); let nextRef = 1; const ids = new WeakMap();
export const refOf = (el) => { let i = ids.get(el); if (!i) { i = nextRef++; ids.set(el, i); refs.set(i, new WeakRef(el)); } return i; };
export const byRef = (ref, sel) => { const el = refs.get(ref)?.deref(); if (el?.isConnected) return el; try { return sel ? document.querySelector(sel) : null; } catch { return null; } };

// An empty layer that paints nothing, such as a link stretched over a card. People point at what is under it.
export function bare(el) {
  if (el.childElementCount || el.textContent.trim() || el instanceof SVGElement || /^(img|video|canvas|iframe|input|textarea|select|button|hr|object|embed|picture)$/.test(el.localName)) return false;
  const cs = getComputedStyle(el); if (!clear(cs.backgroundColor) || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none' || px(cs.borderTopWidth) + px(cs.borderBottomWidth) > 0 || (cs.backdropFilter || 'none') !== 'none') return false;
  return ['::before', '::after'].every((p) => ['none', 'normal'].includes(getComputedStyle(el, p).content));
}
export function under(x, y, skip = () => false) { const all = document.elementsFromPoint(x, y).filter((e) => !skip(e)); return all.find((e) => !bare(e)) || all[0]; }

export function pathTo(el) {
  const parts = [];
  for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
    if (n === document.body) { parts.unshift('body'); break; }
    if (n.id && !/\d{3,}|^[:\d]|radix|react/.test(n.id) && document.querySelectorAll(`#${CSS.escape(n.id)}`).length === 1) { parts.unshift(`#${CSS.escape(n.id)}`); break; }
    const same = [...(n.parentElement?.children || [])].filter((c) => c.localName === n.localName);
    parts.unshift(CSS.escape(n.localName) + (same.length > 1 ? `:nth-of-type(${same.indexOf(n) + 1})` : ''));
  }
  return parts.join(' > ');
}
export const ours = (el) => !!el.closest?.('[data-whatsit]');
export const rectOf = (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, top: r.top + scrollY }; };
export const seen = (cs, r) => cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0;
export const clear = (c) => !c || c === 'transparent' || /rgba\(\d+, \d+, \d+, 0\)|\/ 0\)$/.test(c);
// Icon fonts put private characters in the text. They show up as empty boxes anywhere else, so they are dropped.
const readableText = (t) => t.replace(/[\p{Co}\p{Cn}\u200B-\u200F\u2028-\u202E\u2060-\u2064\uFEFF\uFFFC\uFFFD]/gu, '').replace(/\s+/g, ' ').trim();
export const textOf = (el, n = 80) => readableText(el.innerText || el.textContent || '').slice(0, n);
export const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('').replace(/\s+/g, ' ').trim();
export const px = (v) => parseFloat(v) || 0;
export const family = (stack) => (stack || '').split(',')[0].replace(/["']/g, '').trim();
export const everything = (root = document.body) => { const out = []; const visit = (r) => { for (const el of r.querySelectorAll('*')) { if (ours(el)) continue; out.push(el); if (el.shadowRoot && out.length < 9000) visit(el.shadowRoot); if (out.length > 9000) return; } }; visit(root); return out; };
