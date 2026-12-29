// Puts a name on an element: what part of a page it is, what its background is, which effects it wears.
import { nameOf } from '../shared/names.js';
import { clear, ownText, px, seen, textOf } from './dom.js';

const say = (id, why, sure = 'sure', extra = {}) => ({ ...nameOf(id), why: why.filter(Boolean), sure, ...extra });
const kidsOf = (el) => [...el.children].filter((c) => { const r = c.getBoundingClientRect(); return r.width > 1 && r.height > 1; });
const round50 = (cs, r) => { const v = cs.borderTopLeftRadius; return /%/.test(v) ? parseFloat(v) >= 45 : px(v) >= Math.min(r.width, r.height) / 2 - 1; };
const PRICE = /[$€£¥₹৳]\s?\d|\d\s?(?:USD|EUR|BDT|GBP)/g;

export function buttonLike(el, cs, r) {
  if (el.localName === 'button' || el.getAttribute('role') === 'button' || (el.localName === 'input' && /button|submit/.test(el.type))) return true;
  return el.localName === 'a' && r.height >= 24 && r.height <= 90 && r.width < 460 && (!clear(cs.backgroundColor) || cs.backgroundImage !== 'none' || px(cs.borderTopWidth) > 0 || /inset|0px 0px 0px 1px/.test(cs.boxShadow)) && px(cs.paddingLeft) >= 6;
}

export function namePart(el) {
  const cs = getComputedStyle(el), r = el.getBoundingClientRect(), tag = el.localName, role = el.getAttribute('role') || '';
  const kids = kidsOf(el), text = textOf(el, 600), wide = r.width >= innerWidth * 0.6;
  // A bar that stays on screen is still the top bar when the page is scrolled.
  let pinned = false; for (let n = el, i = 0; n && n !== document.body && i < 14 && !pinned; n = n.parentElement, i++) pinned = /fixed|sticky/.test(getComputedStyle(n).position);
  const top = pinned && r.height < 160 ? r.top : r.top + scrollY;

  if (el instanceof SVGElement || tag === 'i' && !text) return nameSymbol(el, r);
  if (tag === 'canvas') return say('canvas', ['It is a canvas element, so its pixels are drawn by code.']);
  if (tag === 'video') return say((el.autoplay || el.loop || el.muted) && r.width > 320 ? 'video-bg' : 'video', [el.loop && 'It plays on a loop.', el.muted && 'It has no sound.']);
  if (tag === 'iframe') return say('embed', ['It loads another page inside this one.']);
  if (tag === 'img' || tag === 'picture') return namePicture(tag === 'img' ? el : el.querySelector('img') || el, r, cs);
  if (tag === 'hr' || (r.height <= 2 && r.width > 40 && !text) || (r.width <= 2 && r.height > 20 && !text)) return say('divider', ['It is one or two pixels thick.']);
  if (tag === 'table') return say('table', ['It is a table element.']);
  if (tag === 'pre' || (tag === 'code' && r.height > 50)) return say('code-block', ['Its text is marked up as code.']);
  if (tag === 'dialog' || role === 'dialog') return say('dialog', ['It is marked as a dialog.']);
  if (tag === 'input' || tag === 'textarea' || tag === 'select') {
    if (el.type === 'checkbox') return role === 'switch' ? say('switch', ['It is marked as a switch.']) : say('checkbox', ['It is a checkbox input.']);
    if (el.type === 'search' || /search/i.test(el.placeholder || el.name || '')) return say('search', ['Its label or type says search.']);
    return say('input', ['It is a form field.']);
  }
  if (role === 'switch') return say('switch', ['It is marked as a switch.']);
  if (role === 'tablist') return say(px(cs.borderTopLeftRadius) >= 6 && !clear(cs.backgroundColor) ? 'segmented' : 'tabs', ['It is marked as a tab list.']);
  if (/breadcrumb/i.test(el.getAttribute('aria-label') || '')) return say('breadcrumb', ['Its label says breadcrumb.']);

  if (top < 130 && r.height > 20 && r.height < 80 && r.width > innerWidth * 0.9 && text.length > 14 && !el.matches('nav,header,ul,ol,h1,h2,h3,h4') && !el.querySelector('nav,img[alt*=logo i]') && el.querySelectorAll('a').length <= 2) return say('announcement', ['It is a thin strip at the very top with one message.'], 'likely');
  // A link or button that is nothing but a mark is named after the mark.
  const marks = /^(a|button)$/.test(tag) && !text ? el.querySelectorAll('svg,img') : []; if (marks.length === 1 && marks[0].getBoundingClientRect().width >= 48) { const inside = namePart(marks[0]); if (inside.id === 'logo') return inside; }
  if (el.hasAttribute('aria-expanded') && r.width > 240 && r.height < 130 && text.length > 3 && !el.closest('nav,header,footer')) return say('accordion-row', ['It opens and closes the text under it.']);
  if (buttonLike(el, cs, r)) {
    if (r.height > 130 && r.width > 140) return say('card', ['The whole box can be clicked.', 'It groups its content in one box.']);
    const filled = !clear(cs.backgroundColor) || cs.backgroundImage !== 'none', bordered = (px(cs.borderTopWidth) > 0 && !clear(cs.borderTopColor)) || /0px 0px 0px 1px/.test(cs.boxShadow), pill = round50(cs, r);
    if (!textOf(el, 20) && el.querySelector('svg,img,i')) return say('button-icon', ['It holds an icon and no text.', pill && 'It is fully round.']);
    if (filled && pill) return say('button-pill', ['Its corners are as round as they can be.', 'It has a solid fill.']);
    if (filled) return say('button-primary', ['It has a solid fill.']);
    if (bordered) return say('button-outline', ['It has a border and no fill.', pill && 'Its ends are fully round.']);
    return say('button-text', ['It acts as a button but has no fill or border.']);
  }

  const overlap = kids.length >= 3 && kids.every((k) => { const q = k.getBoundingClientRect(); return q.width <= 80 && Math.abs(q.width - q.height) < 6 && round50(getComputedStyle(k.querySelector('img') || k), q); });
  if (overlap && kids[1].getBoundingClientRect().left < kids[0].getBoundingClientRect().right - 2) return say('avatar-stack', [`${kids.length} round pictures overlap.`]);
  if (tag === 'form') return el.querySelectorAll('input:not([type=hidden])').length === 1 ? say('newsletter', ['One field and one button.']) : say('form', ['It is a form with several fields.']);

  if (r.height < 60 && text && text.length <= 48 && !kids.some((k) => k.getBoundingClientRect().height > 44) && r.width < 480) {
    const boxed = !clear(cs.backgroundColor) || (px(cs.borderTopWidth) > 0 && !clear(cs.borderTopColor)) || /0px 0px 0px 1px/.test(cs.boxShadow);
    if (boxed && r.height <= 40 && px(cs.borderTopLeftRadius) >= 3 && !/^h[1-6]$/.test(tag)) return say('badge', ['It is small, boxed and holds a few words.', round50(cs, r) && 'It has a pill shape.']);
  }

  if (/^h[1-6]$/.test(tag) || (ownText(el) && px(cs.fontSize) >= 28)) {
    return px(cs.fontSize) >= 48 ? say('heading-display', [`The text is ${Math.round(px(cs.fontSize))}px tall.`]) : say('heading', [/^h/.test(tag) ? `It is marked up as ${tag}.` : `The text is ${Math.round(px(cs.fontSize))}px tall.`]);
  }
  const isNav = tag === 'nav' || role === 'navigation' || (tag === 'header' && el.querySelectorAll('a,button').length >= 3 && r.height < 160);
  if (isNav || (top < 60 && r.height < 130 && r.height > 36 && el.querySelectorAll('a,button').length >= 3 && r.width > innerWidth * 0.4)) {
    const stuck = [el, el.parentElement, el.parentElement?.parentElement].filter(Boolean).some((n) => /fixed|sticky/.test(getComputedStyle(n).position));
    const shell = [el, ...el.querySelectorAll(':scope > div, :scope > div > div')].find((n) => { const c = getComputedStyle(n), q = n.getBoundingClientRect(); return q.height > 36 && q.height < 110 && q.width > 200 && q.width < innerWidth - 60 && px(c.borderTopLeftRadius) >= 12 && (!clear(c.backgroundColor) || c.backdropFilter !== 'none'); });
    if (shell) return say('nav-floating', ['It holds links at the top of the page.', 'It has round corners and does not touch the edges.', stuck && 'It stays on screen while you scroll.']);
    if (r.top + scrollY < 200 || stuck) return say(stuck ? 'nav-sticky' : 'nav-bar', ['It holds the main links.', stuck && 'It stays on screen while you scroll.']);
  }
  if (tag === 'footer' || role === 'contentinfo') return say('footer', ['It is marked up as the footer.']);

  if (wide && r.height > 90) { const s = nameSection(el, cs, r, kids, text, top); if (s) return s; }

  const grid = cs.display.includes('grid') ? nameGrid(kids) : null;
  if (grid) return grid;
  if ((cs.display.includes('flex') || cs.display.includes('grid')) && kids.length >= 2 && kids.length <= 6 && r.height < 70 && px(cs.borderTopLeftRadius) >= 6 && !clear(cs.backgroundColor) && kids.every((k) => /^(button|a|label|div)$/.test(k.localName) && textOf(k, 30)) && kids.filter((k) => !clear(getComputedStyle(k).backgroundColor)).length === 1) return say('segmented', [`${kids.length} options share one rounded box.`, 'Only one of them is filled.']);

  const boxed = !clear(cs.backgroundColor) || cs.backgroundImage !== 'none' || px(cs.borderTopWidth) > 0 || cs.boxShadow !== 'none';
  const onlyFilm = !textOf(el, 20) && el.querySelectorAll('video,canvas').length === 1 && !el.querySelector('img,svg'); // a coloured frame around one film groups nothing
  if (boxed && !onlyFilm && r.width > 120 && r.height > 70 && r.width < innerWidth * 0.92) return say('card', [px(cs.borderTopLeftRadius) > 0 && `Its corners are ${cs.borderTopLeftRadius} round.`, cs.boxShadow !== 'none' && 'It has a shadow.', px(cs.borderTopWidth) > 0 && 'It has a border.', 'It groups its content in one box.']);

  if (tag === 'a' && r.height > 130 && r.width > 140 && (kids.length || text)) return say('card', ['The whole box can be clicked.', 'It groups its content in one box.']);
  if (tag === 'a') return say('link', ['It is a link inside text.']);
  const heads = el.querySelectorAll('h1,h2,h3'); if (heads.length === 1 && r.height < 380 && text.length < 360 && !el.querySelector('img,video,canvas,input,button,li')) return say('section-header', ['It holds one heading and only text around it.']);
  if (tag === 'ul' || tag === 'ol') {
    const bar = el.closest('nav,header'); if (bar && kids.length >= 2 && el.querySelectorAll('a,button').length >= 3) { const b = bar.getBoundingClientRect(); if (b.height < 160 && r.width > b.width * 0.8) return namePart(bar); return say('nav-links', [`It holds ${kids.length} links inside the navigation.`]); }
    // A tick list runs downwards, and every line is a small icon followed by words. A strip of logos or a menu with arrows is neither.
    const ticked = (k) => { const t = textOf(k, 60); if (/^\s*[✓✔☑]/.test(t)) return true; const m = k.querySelector('svg,img'), i = m?.getBoundingClientRect(), b = k.getBoundingClientRect(); return t.length > 2 && !!i && i.width > 0 && i.width <= 40 && i.left - b.left < 24 && b.height < 120; };
    if (kids.length > 1 && new Set(kids.map((k) => Math.round(k.getBoundingClientRect().top / 8))).size > 1 && kids.every(ticked)) return say('check-list', ['Each line starts with an icon.']);
    const marks = kids.filter((k) => k.querySelector('svg,img') && textOf(k, 9).length < 3 && k.getBoundingClientRect().height < 120);
    if (kids.length >= 4 && marks.length === kids.length) return say('logo-strip', [`${kids.length} small marks stand in a row.`]);
    return say('list', [`It is a list of ${kids.length} items.`]);
  }
  if (ownText(el) || (!kids.length && text)) {
    if (px(cs.fontSize) <= 15 && text.length < 50 && nextHeading(el)) return say('eyebrow', ['It is a short line right above a heading.', cs.textTransform === 'uppercase' && 'It is set in capitals.']);
    return say('body-text', [`${Math.round(px(cs.fontSize))}px text.`]);
  }
  if (r.width < 90 && r.height < 90 && round50(cs, r) && el.querySelector('img')) return say('avatar', ['A small round picture.']);
  if (kids.length === 1) { const k = kids[0].getBoundingClientRect(); if (Math.abs(k.width - r.width) < 4 && Math.abs(k.height - r.height) < 4) { const inner = namePart(kids[0]); if (inner.id !== 'container') return inner; } }
  const acts = kids.filter((k) => buttonLike(k, getComputedStyle(k), k.getBoundingClientRect())); if (kids.length >= 2 && kids.length <= 4 && acts.length === kids.length && r.height < 200) return say('button-group', [`${acts.length} buttons stand together.`]);
  if (cs.display.includes('flex') && kids.length > 1) return cs.flexDirection.startsWith('column') ? say('stack', [`${kids.length} things sit one under the other.`]) : say('row', [`${kids.length} things sit side by side.`]);
  return say('container', [`It holds ${kids.length || 'no'} part${kids.length === 1 ? '' : 's'} and has no look of its own.`], 'likely');
}

function nextHeading(el) {
  let n = el; for (let i = 0; i < 3 && n; i++) { const s = n.nextElementSibling; if (s && (/^h[1-4]$/.test(s.localName) || s.querySelector?.(':scope > h1, :scope > h2, :scope > h3'))) return true; if (s) return false; n = n.parentElement; } return false;
}
function nameGrid(kids) {
  if (kids.length < 3) return null;
  const boxes = kids.map((k) => k.getBoundingClientRect()), sizes = new Set(boxes.map((b) => `${Math.round(b.width / 24)}x${Math.round(b.height / 24)}`)), widths = new Set(boxes.map((b) => Math.round(b.width / 24)));
  const boxed = kids.filter((k) => { const c = getComputedStyle(k), d = k.firstElementChild ? getComputedStyle(k.firstElementChild) : c; return [c, d].some((x) => !clear(x.backgroundColor) || px(x.borderTopWidth) > 0 || x.boxShadow !== 'none' || x.backgroundImage !== 'none'); }).length;
  const rows = new Set(boxes.map((b) => Math.round(b.top / 12))).size;
  if (kids.length >= 4 && widths.size > 1 && sizes.size > 1 && boxed >= kids.length * 0.7 && boxes.filter((b) => b.width > 130 && b.height > 90).length >= kids.length * 0.7) return say('bento', [`${kids.length} boxes in ${sizes.size} different sizes share one grid.`]);
  if (kids.every((k) => k.localName === 'img' || (k.querySelector('img') && !textOf(k, 5)))) return say('gallery', [`${kids.length} pictures in one grid.`]);
  if (boxed >= kids.length * 0.7 && boxes[0].height > 70) return say('card-grid', [`${kids.length} boxes of the same width${rows > 1 ? ` in ${rows} rows` : ''}.`]);
  return null;
}

export function nameSection(el, cs, r, kids, text, top) {
  const q = (s) => el.querySelectorAll(s), money = (text.match(PRICE) || []).length;
  // A box around most of the page is not one section, whatever it happens to contain.
  if (r.height > innerHeight * 2.5 && r.height > document.documentElement.scrollHeight * 0.55 && q('h1,h2').length >= 4) return say('page', ['It covers most of the page and holds several sections.']);
  if (q('footer').length && r.height < innerHeight * 1.6 && kids.length < 3 && el.lastElementChild?.localName === 'footer') return say('footer', ['It holds the footer.']);
  const lead = top < innerHeight * 0.6 && r.height > 260 && r.height < innerHeight * 2.4 && (q('h1')[0] || [...q('h2,p,div,span')].find((n) => !n.childElementCount && textOf(n, 9).length > 6 && px(getComputedStyle(n).fontSize) >= 40));
  if (lead) {
    const h = lead.getBoundingClientRect(), media = [...q('img,video,canvas,svg,iframe')].map((m) => m.getBoundingClientRect()).find((m) => m.width > 260 && m.height > 180);
    if (media && (media.left > h.right - 40 || media.right < h.left + 40) && Math.abs(media.top + media.height / 2 - (h.top + h.height / 2)) < media.height) return say('hero-split', ['It holds the main headline of the page.', 'Text and picture stand side by side.']);
    return say('hero', ['It holds the main headline of the page.', 'It is the first thing on screen.']);
  }
  const own = `${el.id} ${el.getAttribute('class') || ''}`;
  if (top < innerHeight * 0.4 && r.height > 260 && r.height < innerHeight * 2.4 && /(^|[\s_-])(hero|masthead)([\s_-]|$)/i.test(own)) return say('hero', ['The site itself calls it “hero”.', 'It is the first thing on screen.']);
  if (/^(site[-_]?)?footer$/i.test(el.id)) return say('footer', ['The site itself calls it “footer”.']);
  const full = textOf(el, 4000);
  if ((full.match(PRICE) || []).length >= 2 && /month|\/\s?mo|per year|billed|\bplans?\b/i.test(full) && q('button,a').length >= 2) {
    // Prices in a product picture are small. Prices on a pricing table are among the biggest words in it.
    const big = [...q('*')].filter((n) => n.childElementCount < 4 && n.textContent.length < 24 && n.textContent.search(PRICE) >= 0 && px(getComputedStyle(n).fontSize) >= 22).filter((n, i, a) => !a.some((o) => o !== n && o.contains(n)));
    if (big.length >= 2) return say('pricing', [`It shows ${big.length} large prices.`, 'It talks about plans or billing.']);
  }
  // Footers fold their link lists on phones, so folding alone does not make a FAQ.
  if (el.closest('footer')) return say('footer', ['It is part of the footer.']);
  const asks = (full.match(/\?/g) || []).length;
  if ((q('details').length >= 2 && asks >= 2) || (q('[aria-expanded]').length >= 3 && asks >= 3) || /frequently asked|\bFAQs?\b(?!\s*\/)/i.test(full.slice(0, 160))) return say('faq', ['It is a list of questions that open and close.']);
  const small = [...q('img,svg')].filter((m) => { const b = m.getBoundingClientRect(); return b.height >= 14 && b.height <= 90 && b.width >= 40 && b.width <= 260; });
  if (small.length >= 8 && r.height >= 420 && full.length < 260) return say('logo-strip', [`${small.length} small marks fill a grid.`], 'sure', { name: 'Logo wall', aka: ['Logo grid', 'Customer logos', 'Sponsor wall'], find: 'logo wall' });
  if (small.length >= 4 && r.height < 420 && full.length < 260) return say('logo-strip', [`${small.length} small marks stand in a row.`, full && /trust|used by|loved|customers|teams|companies/i.test(full) && 'Its text talks about customers.']);
  if (small.length >= 4 && r.height < 720 && full.length < 700 && /trust|used by|loved by|powering|join .*(teams|companies)|companies/i.test(full.slice(0, 200)) && q('h3').length < 3) return say('logo-strip', [`${small.length} small marks are grouped together.`, 'Its text talks about customers.']);
  const quotes = q('blockquote').length || [...q('p,h2,h3,h4,span,div,q')].filter((n) => n.childElementCount < 4 && /^\s*[“"«][^“”"]{40,600}[”"»]/.test(n.textContent) && !n.closest('pre,code')).length;
  if (quotes) return say('testimonials', ['It holds quotes.'], q('blockquote').length ? 'sure' : 'likely');
  const inner = [el, ...q('div,ul,section')].filter((n) => getComputedStyle(n).display.includes('grid')).map((n) => nameGrid(kidsOf(n))).find(Boolean);
  if (inner && inner.id === 'bento') return inner;
  const figures = [...q('div,p,span,h2,h3,dd,dt,strong')].filter((n) => !n.children.length && px(getComputedStyle(n).fontSize) >= 28 && /^[<>~$€£+]?\d[\d.,]*\s?[%+kKmMbBx×]*\+?$/.test(n.textContent.trim()));
  if (figures.length >= 3 && r.height < 700) return say('stats', [`${figures.length} large numbers with short labels.`]);
  const headings = q('h2,h3').length, items = [...q('h3,h4,li,[class]')].filter((n) => { const p = n.parentElement; if (!p || n.childElementCount < 1) return false; const b = n.getBoundingClientRect(); return b.width > 150 && b.width < r.width * 0.72 && b.height > 60 && textOf(n, 30).length > 12 && kidsOf(p).length > 1 && kidsOf(p).length < 9 && kidsOf(p).every((k) => { const x = k.getBoundingClientRect(); return Math.abs(x.top - b.top) < 8 && textOf(k, 30).length > 12; }); }).filter((n, i, a) => n.parentElement === a[0].parentElement);
  const acts = [...q('a,button')].filter((b) => buttonLike(b, getComputedStyle(b), b.getBoundingClientRect())).length;
  if (headings >= 1 && headings <= 2 && acts >= 1 && acts <= 2 && full.length < 360 && r.height < 900) return say('cta-band', ['One heading, a few words and a button.']);
  if (/how it works|step 1|steps?\b/i.test(full.slice(0, 200)) && headings >= 3) return say('timeline', ['Its heading talks about steps.'], 'likely');
  if (inner) return inner;
  if (/swiper|splide|embla|slick|carousel/i.test(el.className + ' ' + [...q('[class]')].slice(0, 40).map((n) => n.getAttribute('class')).join(' '))) return say('carousel', ['It uses carousel code.']);
  if (q('form').length) return q('form')[0].querySelectorAll('input:not([type=hidden])').length === 1 ? say('newsletter', ['One field and one button.'], 'likely') : say('form', ['It holds a form.'], 'likely');
  const pic = [...q('img,video')].map((m) => m.getBoundingClientRect()).find((m) => m.width > 240 && m.height > 160), hd = q('h2,h3')[0]?.getBoundingClientRect();
  if (pic && hd && (pic.left > hd.right - 30 || pic.right < hd.left + 30)) return say('feature-split', ['Text and picture stand side by side.']);
  if (q('img').length >= 5 && full.length < 300) return say('gallery', [`It holds ${q('img').length} pictures.`], 'likely');
  if (items.length >= 3 || (items.length === 2 && r.height > 300)) return say('features', [`${items.length} short points${headings ? ' stand under one heading' : ''}.`], 'likely');
  const label = [['testimonials', /testimon/i], ['faq', /(^|[\s_-])faqs?([\s_-]|$)/i], ['pricing', /(^|[\s_-])pricing([\s_-]|$)/i], ['features', /(^|[\s_-])features?([\s_-]|$)/i], ['gallery', /(^|[\s_-])gallery([\s_-]|$)/i]].find(([, t]) => t.test(own));
  if (label && r.height > 240) return say(label[0], [`The site itself calls it “${own.match(label[1])[0].trim()}”.`], 'likely');
  if (/^(section|main|article)$/.test(el.localName) || r.height > 240) return say('section', [q('h1,h2,h3')[0] && `Its heading is “${textOf(q('h1,h2,h3')[0], 60)}”.`], 'likely');
  return null;
}

// Is this one of several small wide marks standing together? That is how customer logos look.
function amongMarks(el) {
  for (let p = el.parentElement, i = 0; p && p !== document.body && i < 5; p = p.parentElement, i++) { if (p.getBoundingClientRect().height > 420) return false; const n = [...p.querySelectorAll('svg,img')].filter((m) => { const b = m.getBoundingClientRect(); return b.height >= 12 && b.height <= 90 && b.width >= 40 && b.width <= 260; }).length; if (n >= 4) return true; }
  return false;
}
function nameSymbol(el, r) {
  const svg = el.closest?.('svg') || el, b = svg.getBoundingClientRect?.() || r;
  if (b.width <= 72 && b.height <= 72) return say('icon', [`It is a ${Math.round(b.width)} × ${Math.round(b.height)} drawing.`]);
  if (b.height <= 90 && b.width / b.height > 1.6 && (svg.closest('header,nav,footer') || svg.closest('a'))) return say('logo', ['It is a wide mark in the header, footer or a link.'], 'likely');
  if (b.height <= 90 && b.width <= 260 && amongMarks(svg)) return say('logo', ['It stands in a row of similar small marks.'], 'likely');
  return say('illustration', ['It is a large vector drawing.'], 'likely');
}
function namePicture(img, r, cs) {
  const src = (img.currentSrc || img.src || '') + ' ' + (img.alt || '');
  if (/logo/i.test(src) && r.height < 120) return say('logo', ['Its file name or description says logo.']);
  if (r.height <= 90 && r.width >= 40 && r.width <= 260 && r.width / r.height > 1.4 && amongMarks(img)) return say('logo', ['It stands in a row of similar small marks.'], 'likely');
  if (r.width <= 90 && r.height <= 90 && round50(cs, r)) return say('avatar', ['A small round picture.']);
  if (r.width <= 64 && r.height <= 64) return say('icon', ['It is a small picture used as an icon.']);
  if (/screenshot|dashboard|\bapp\b|\bui\b|mockup|product/i.test(src) && r.width > 260) return say('screenshot', ['Its file name or description points to the product.'], 'likely');
  if (/\.svg(\?|$)/i.test(img.currentSrc || img.src)) return say('illustration', ['It is a vector file.'], 'likely');
  if (cs.objectFit === 'cover') return say('image-cover', ['It fills its frame and the rest is cut off (object-fit: cover).', cs.aspectRatio !== 'auto' && `The frame keeps a ${cs.aspectRatio.replace('auto ', '')} shape.`]);
  return say('photo', [img.naturalWidth && `The file is ${img.naturalWidth} × ${img.naturalHeight}.`]);
}

// ---- Backgrounds and effects -------------------------------------------------------------------
export function splitLayers(v) { const out = []; let d = 0, b = ''; for (const c of v) { if (c === '(') d++; if (c === ')') d--; if (c === ',' && !d) { out.push(b.trim()); b = ''; } else b += c; } if (b.trim()) out.push(b.trim()); return out; }
const DIRS = { '0deg': 'to the top', '90deg': 'to the right', '180deg': 'to the bottom', '270deg': 'to the left', 'to right': 'to the right', 'to left': 'to the left', 'to top': 'to the top', 'to bottom': 'to the bottom' };

export function readGradient(value) {
  const m = value.match(/^(repeating-)?(linear|radial|conic)-gradient\(([\s\S]*)\)$/); if (!m) return null;
  const parts = splitLayers(m[3]), first = parts[0], hasHead = !/^(#|rgb|hsl|okl|lab|lch|color|transparent)/i.test(first);
  const stops = (hasHead ? parts.slice(1) : parts).map((p) => { const c = p.match(/^((?:rgba?|hsla?|oklab|oklch|lab|lch|color|color-mix)\([^)]*\)+|#[0-9a-f]+|[a-z]+)\s*(.*)$/i); return c ? { colour: c[1], at: c[2] } : null; }).filter(Boolean);
  return { repeat: !!m[1], type: m[2], head: hasHead ? first : '', stops, dir: DIRS[first] || (m[2] === 'linear' && !hasHead ? 'to the bottom' : /deg/.test(first) ? `at ${first}` : '') };
}
const seeThrough = (c) => c === 'transparent' || /,\s*0(\.0\d*)?\)$|\/\s*0(\.0\d*)?\)$/.test(c);

export function nameBackground(el, cs = getComputedStyle(el), pseudo = '') {
  const bg = cs.backgroundImage; if (!bg || bg === 'none') return null;
  const layers = splitLayers(bg), g = layers.map(readGradient).filter(Boolean);
  if (!g.length) return /noise|grain|feTurbulence/i.test(bg) ? say('grain', ['Its background is a noise picture.'], 'sure', { css: `background-image: ${bg.slice(0, 400)};` }) : null;
  const set = (v, plain) => v.split(/,\s*/).some((x) => x !== plain), moving = cs.animationName !== 'none';
  const css = `background-image: ${layers.filter((l) => l !== 'none').join(',\n  ')};${set(cs.backgroundSize, 'auto') ? `\nbackground-size: ${cs.backgroundSize};` : ''}${!moving && set(cs.backgroundPosition, '0% 0%') ? `\nbackground-position: ${cs.backgroundPosition};` : ''}`;
  const colours = [...new Set(g.flatMap((x) => x.stops.map((s) => s.colour)))].filter((c) => !seeThrough(c));
  const extra = { css, colours, pseudo };
  const clip = cs.webkitBackgroundClip || cs.backgroundClip, tile = px(cs.backgroundSize);
  const summary = `${g.length > 1 ? `${g.length} layers. ` : ''}${g[0].stops.length} colour stops${g[0].dir ? `, running ${g[0].dir}` : ''}.`;
  if (/text/.test(clip)) return say('text-gradient', ['The background is clipped to the letters.', summary], 'sure', { ...extra, css: `${css}\n-webkit-background-clip: text;\nbackground-clip: text;\ncolor: transparent;` });
  const small = tile > 0 && tile <= 160 && !/%/.test(cs.backgroundSize);
  if (small && g.some((x) => x.type === 'radial')) return say('dot-grid', [`A tiny dot repeats every ${tile}px.`], 'sure', extra);
  if (small && g.filter((x) => x.type === 'linear').length >= 2) return say('line-grid', [`Thin lines repeat every ${tile}px in both directions.`], 'sure', extra);
  const hard = g[0].stops.some((s, i, a) => i && s.at && parseFloat(s.at) === parseFloat(a[i - 1].at.split(/\s+/).pop()) && s.colour !== a[i - 1].colour);
  if (g[0].repeat || (small && hard)) return say('stripes', ['The colours switch at a hard line and repeat.'], 'sure', extra);
  if (g.filter((x) => x.type === 'radial').length >= 3) return say('mesh-gradient', [`${g.filter((x) => x.type === 'radial').length} soft spots overlap in one background.`], 'sure', extra);
  if (g[0].type === 'conic') return say('conic-gradient', ['The colours turn around a centre point.', summary], 'sure', extra);
  if (g[0].type === 'radial') return g[0].stops.some((s) => seeThrough(s.colour)) ? say('glow', ['One colour fades out to nothing from a centre.'], 'sure', extra) : say('radial-gradient', ['The colours spread from a point.', summary], 'sure', extra);
  if (colours.length >= 5) return say('holographic', [`${colours.length} different colours run into one another.`], 'likely', extra);
  if (g[0].stops.some((s) => seeThrough(s.colour))) return say('scrim', ['It fades from a colour to transparent.', summary], 'sure', extra);
  return say('linear-gradient', [summary], 'sure', extra);
}

export function nameEffects(el, cs = getComputedStyle(el)) {
  const out = [], r = el.getBoundingClientRect();
  const blur = px((cs.backdropFilter || cs.webkitBackdropFilter || '').match(/blur\(([\d.]+)/)?.[1]);
  if (blur > 0) out.push(say('glass', [`It blurs what is behind it by ${blur}px.`, /rgba|\/ 0?\./.test(cs.backgroundColor) && 'Its fill is partly see-through.'], 'sure', { css: `background-color: ${cs.backgroundColor};\nbackdrop-filter: ${cs.backdropFilter};${px(cs.borderTopWidth) ? `\nborder: ${cs.borderTopWidth} ${cs.borderTopStyle} ${cs.borderTopColor};` : ''}` }));
  const fb = px((cs.filter || '').match(/blur\(([\d.]+)/)?.[1]);
  if (fb >= 24 && r.width > 80) out.push(say('aurora', [`A shape ${Math.round(r.width)}px wide is blurred by ${fb}px.`], 'sure', { css: `width: ${Math.round(r.width)}px;\nheight: ${Math.round(r.height)}px;\nborder-radius: ${cs.borderRadius};\nbackground: ${cs.backgroundImage !== 'none' ? cs.backgroundImage : cs.backgroundColor};\nfilter: blur(${fb}px);\nopacity: ${cs.opacity};` }));
  const mask = cs.maskImage || cs.webkitMaskImage;
  if (mask && mask !== 'none' && /gradient/.test(mask)) out.push(say('edge-fade', ['A gradient mask hides its edges.'], 'sure', { css: `mask-image: ${mask};\n-webkit-mask-image: ${mask};` }));
  if (cs.clipPath && cs.clipPath !== 'none' && /polygon|path|circle|ellipse|url/.test(cs.clipPath)) out.push(say('shape-mask', ['It is cut with clip-path.'], 'sure', { css: `clip-path: ${cs.clipPath};` }));
  if (cs.mixBlendMode !== 'normal') out.push(say('blend', [`Its blend mode is ${cs.mixBlendMode}.`], 'sure', { css: `mix-blend-mode: ${cs.mixBlendMode};` }));
  if (cs.boxShadow !== 'none') {
    const s = splitLayers(cs.boxShadow).filter((x) => !/rgba\(\d+, \d+, \d+, 0\)/.test(x)), n = s.map((x) => (x.replace(/^[a-z]+\([^)]*\)/, '').match(/-?[\d.]+px/g) || []).map(parseFloat));
    const css = `box-shadow: ${s.join(',\n  ')};`, light = s.some((x) => /rgba?\(2[3-5]\d, 2[3-5]\d, 2[3-5]\d/.test(x));
    const tint = s.find((x) => { const c = x.match(/\d+(\.\d+)?/g)?.slice(0, 3).map(Number); return c && Math.max(...c) - Math.min(...c) > 60; });
    if (s.length && s.every((x, i) => /inset/.test(x) || (n[i][2] === 0 && !n[i][0] && !n[i][1])) && s.some((x) => !/inset/.test(x))) out.push(say('ring', ['The shadow has no blur, so it reads as an outline.'], 'sure', { css }));
    else if (s.length >= 2 && light && n.some((x) => x[0] < 0) && n.some((x) => x[0] > 0)) out.push(say('neumorphism', ['A light and a dark shadow fall on opposite sides.'], 'sure', { css }));
    else if (tint && n[s.indexOf(tint)]?.[2] >= 12) out.push(say('coloured-glow', ['The shadow has its own colour.'], 'sure', { css }));
    else if (s.filter((x) => !/inset/.test(x)).length >= 2) out.push(say('soft-shadow', [`${s.length} shadows are stacked.`], 'sure', { css }));
    if (light && s.some((x, i) => /inset/.test(x) && Math.abs(n[i][1] || 0) <= 2)) out.push(say('inner-shine', ['A thin light line sits on the inside edge.'], 'sure', { css }));
  }
  return out;
}

export { say, kidsOf };
