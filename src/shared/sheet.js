// Turns raw page facts into a small, named style guide, and prints it in the formats people use.
import { colourName, contrast, gap, hex, hueWord, lch, over, parseColour } from './colour.js';
import { motionFacts, spoken } from './motioncode.js';

export const GENERIC = /^(system-ui|-apple-system|blinkmacsystemfont|ui-sans-serif|ui-serif|ui-monospace|sans-serif|serif|monospace|segoe ui|arial|helvetica|helvetica neue|times|times new roman|georgia|courier|courier new|verdana|tahoma|trebuchet ms|menlo|monaco|consolas|sfmono-regular|sf mono|sf pro.*|roboto mono)$/i;
// Paid or private fonts and the closest free one.
const STAND_IN = [
  [/s[öo]hne mono|berkeley|gt america mono|suisse.*mono|abc.*mono|ibm plex mono|sf mono|operator/i, 'JetBrains Mono'], [/s[öo]hne|untitled sans|suisse|haas|neue montreal|helvetica now|aeonik|unica|akkurat|graphik|favorit|haffer|matter|saans|inter display|sf pro|abc diatype/i, 'Inter'], [/circular|cera|gilroy|product sans|google sans|geomanist|sofia pro|euclid|airbnb cereal|brown/i, 'Figtree'], [/avenir|nunito|proxima|gotham|montserrat|metropolis|campton|centra/i, 'Montserrat'], [/gt walsheim|roobert|basier|ttnorms|tt norms|satoshi|general sans|cabinet|clash|switzer|uncut/i, 'Plus Jakarta Sans'], [/tiempos|canela|domaine|publico|lyon|chronicle|freight text|ogg|signifier|reckless|copernicus|gt super|gt sectra|recoleta|cooper|editorial new|ivy|financier|styrene b serif/i, 'Newsreader'], [/styrene|gt america|national|founders|maison|calibre|agrandir|monument|druk|knockout|obviously/i, 'Archivo'], [/geist/i, 'Geist'], [/mono|code/i, 'JetBrains Mono'], [/serif/i, 'Source Serif 4'],
];
let google = new Set();
export const loadGoogleFonts = (text) => { google = new Set(text.split('|').map((s) => s.toLowerCase())); };
const plainName = (f) => f.replace(/^__|_[0-9a-f]{6}$|_Fallback.*$/gi, '').replace(/[\s_-]?(variable|vf|var|web|webfont|website|fallback)$/i, '').replace(/_/g, ' ').replace(/([a-z])([A-Z][a-z])/g, '$1 $2').trim();
export function fontInfo(f) {
  const name = plainName(f);
  if (GENERIC.test(name)) return { name, licence: 'system', use: name, note: 'Already on most devices.' };
  if (google.has(name.toLowerCase())) return { name, licence: 'free', use: name, note: 'Free on Google Fonts.' };
  const near = name.replace(/\s(sans|text|display|regular|medium|roman)$/i, ''); if (google.has(near.toLowerCase())) return { name, licence: 'free', use: near, note: `Free on Google Fonts as ${near}.` };
  const s = STAND_IN.find(([re]) => re.test(name));
  return { name, licence: 'licensed', use: s ? s[1] : 'Inter', note: `Not on Google Fonts, so it probably needs a licence. ${s ? s[1] : 'Inter'} is a free font with a similar feel.` };
}

const round = (n, p = 0) => { const k = 10 ** p; return Math.round(n * k) / k || 0; };

export function makeSheet(raw) {
  const canvas = parseColour(raw.canvas) || { r: 255, g: 255, b: 255, a: 1 };
  // --- colours: flatten, then merge near-duplicates
  const list = [];
  for (const c of raw.colours) {
    const p = parseColour(c.v); if (!p || p.a < 0.06) continue; const solid = p.a < 1 ? over(p, canvas) : p;
    const same = list.find((x) => gap(x.c, solid) < 0.022);
    if (same) { for (const k of ['bg', 'text', 'head', 'border', 'action', 'icon', 'uses']) same[k] += c[k]; if (c.uses > same.top) { same.c = solid; same.top = c.uses; } } else list.push({ c: solid, top: c.uses, bg: c.bg, text: c.text, head: c.head || 0, border: c.border, action: c.action, icon: c.icon, uses: c.uses });
  }
  const sum = (k) => list.reduce((a, x) => a + x[k], 0) || 1, S = { bg: sum('bg'), text: sum('text'), border: sum('border') };
  const taken = new Set(), used = new Set(), out = [], chroma = (x) => lch(x.c).c;
  const add = (x, token, role) => { if (!x || used.has(x)) return null; used.add(x); let t = token, i = 2; while (out.some((o) => o.token === t)) t = `${token}-${i++}`; const name = colourName(x.c, taken); taken.add(name); const o = { hex: hex(x.c), name, token: t, role, word: hueWord(x.c), share: round((x.bg / S.bg) * 100, 1), uses: x.uses }; out.push(o); return o; };
  const by = (k, f = () => true) => list.filter((x) => !used.has(x) && x[k] > 0 && f(x)).sort((a, b) => b[k] - a[k]);
  const bgItem = list.filter((x) => gap(x.c, canvas) < 0.022)[0] || by('bg')[0];
  const bg = add(bgItem, 'background', 'Page background');
  // Two-tone text is common. The strongest of the often-used colours is the main one, the paler one is secondary.
  const strongest = (k, share, f = () => true) => { const all = by(k, f), max = all[0]?.[k] || 0; return all.filter((x) => x[k] >= max * share).sort((a, b) => contrast(b.c, canvas) - contrast(a.c, canvas))[0]; };
  const inkItem = strongest('text', 0.3, (x) => contrast(x.c, canvas) > 4) || by('text')[0];
  const acts = by('action').sort((a, b) => Math.sqrt(b.action) * contrast(b.c, canvas) - Math.sqrt(a.action) * contrast(a.c, canvas));
  const vivid = acts.filter((x) => chroma(x) > 0.05), actItem = vivid[0] && vivid[0].action >= (acts[0]?.action || 0) * 0.25 ? vivid[0] : acts.filter((x) => gap(x.c, canvas) > 0.1)[0];
  const primary = actItem && actItem !== inkItem ? add(actItem, 'primary', 'Main buttons and actions') : null;
  add(inkItem, primary ? 'text' : 'primary', primary ? 'Headings and main text' : actItem === inkItem ? 'Main text and main buttons' : 'Headings and main text');
  const heads = list.filter((x) => x.head > 0), most = Math.max(0, ...heads.map((x) => x.head)), headItem = heads.filter((x) => x.head >= most * 0.3).sort((a, b) => contrast(b.c, canvas) - contrast(a.c, canvas))[0]; if (headItem?.head > 0 && !used.has(headItem) && contrast(headItem.c, canvas) > 3) { add(headItem, 'heading', 'Headlines'); out.find((c) => c.role === 'Headings and main text') && (out.find((c) => c.role === 'Headings and main text').role = 'Main text'); }
  for (const x of by('text', (x) => chroma(x) < 0.05 && x.text / S.text > 0.02 && contrast(x.c, canvas) > 1.8).slice(0, 2)) add(x, 'text-muted', 'Secondary text');
  const L = lch(canvas).l, light = L > 0.6, near = (x) => (light ? lch(x.c).l > 0.86 : lch(x.c).l < 0.42);
  for (const x of by('bg', (x) => x.bg / S.bg > 0.004 && chroma(x) < 0.05 && near(x)).slice(0, 2)) add(x, 'surface', 'Cards and quiet sections');
  for (const x of by('bg', (x) => x.bg / S.bg > 0.01 && chroma(x) < 0.06 && (light ? lch(x.c).l < 0.42 : lch(x.c).l > 0.86)).slice(0, 1)) add(x, light ? 'surface-dark' : 'surface-light', light ? 'Dark sections' : 'Light sections');
  for (const x of by('border', (x) => x.border / S.border > 0.12 && chroma(x) < 0.05).slice(0, 1)) add(x, 'border', 'Borders and dividers');
  for (const x of list.filter((y) => !used.has(y) && chroma(y) > 0.05 && (y.uses > 1 || y.bg / S.bg > 0.004)).sort((a, b) => b.bg / S.bg + b.uses / 300 - a.bg / S.bg - a.uses / 300).slice(0, 5)) add(x, 'accent', x.bg / S.bg > 0.01 ? 'Coloured sections and highlights' : 'Small accents');
  if (primary) { const btn = raw.buttons.find((b) => { const p = parseColour(b.facts.bg); return p && gap(over(p, canvas), actItem.c) < 0.03; }); const fg = btn && parseColour(btn.facts.fg); if (fg) { const same = list.find((x) => gap(x.c, over(fg, actItem.c)) < 0.022); if (same && !used.has(same)) add(same, 'on-primary', 'Text on main buttons'); else out.onPrimary = hex(over(fg, actItem.c)); } }
  const dark = lch(canvas).l < 0.45;

  // --- type
  const total = raw.families.reduce((a, f) => a + f.n, 0) || 1, fonts = [];
  // A headline font covers few letters but sets the tone, so size counts as well as amount.
  const loud = [...raw.type].map((t) => { const [size, , , , fam] = t.v.split('|'); return { size: +size, n: t.n, font: fontInfo(fam).name }; }).filter((t) => t.n > 3 && t.size < 400).sort((a, b) => b.size - a.size)[0]?.font;
  const kept = raw.families.map((f) => ({ ...f, loud: fontInfo(f.v).name === loud })).sort((a, b) => b.loud - a.loud || b.n - a.n);
  for (const f of kept) { const i = fontInfo(f.v); if (f.n / total < 0.004 && !f.loud && fonts.length) continue; const same = fonts.find((x) => x.name === i.name); if (same) { same.share += f.n / total; continue; } if (fonts.length < 4) fonts.push({ ...i, share: f.n / total, stack: f.stack, weights: Object.entries(f.weights).sort((a, b) => b[1] - a[1]).map((w) => +w[0]).filter((w, j) => j < 6).sort((a, b) => a - b), features: f.features }); }
  fonts.sort((a, b) => b.share - a.share);
  const sizes = new Map();
  for (const t of raw.type) { const [size, weight, line, spacing, fam] = t.v.split('|'); const s = +size; if (s < 9 || s > 400) continue; const e = { size: s, weight: +weight, line: line === 'normal' ? 1.2 : +line, spacing: +spacing, font: fontInfo(fam).name, tag: t.tag, sample: t.sample, n: t.n, up: t.up }; const k = Math.round(s); if (!sizes.has(k) || sizes.get(k).n < e.n * (/^h\d/.test(t.tag) ? 3 : 1)) sizes.set(k, { ...e, n: Math.max(e.n, sizes.get(k)?.n || 0) }); }
  let scale = [...sizes.values()].sort((a, b) => b.size - a.size);
  const body = [...scale].filter((s) => s.size >= 13 && s.size <= 21).sort((a, b) => b.n - a.n)[0] || scale[scale.length - 1];
  const big = scale.filter((s) => s.size > (body?.size || 16) + 1), small = scale.filter((s) => body && s.size < body.size - 0.4);
  const keepBig = [...big].sort((a, b) => (/^h\d/.test(b.tag) - /^h\d/.test(a.tag)) || b.n - a.n).slice(0, 6).sort((a, b) => b.size - a.size); if (big[0] && !keepBig.includes(big[0]) && big[0].n > 3) keepBig[0] = big[0];
  const names = { 1: ['heading'], 2: ['display', 'heading'], 3: ['display', 'heading', 'subheading'], 4: ['display', 'heading-lg', 'heading', 'subheading'], 5: ['display', 'heading-lg', 'heading', 'heading-sm', 'subheading'], 6: ['display', 'heading-xl', 'heading-lg', 'heading', 'heading-sm', 'subheading'] }[keepBig.length] || [];
  scale = [...keepBig.map((s, i) => ({ ...s, name: names[i] })), ...(body ? [{ ...body, name: 'body' }] : []), ...small.sort((a, b) => b.n - a.n).slice(0, 2).sort((a, b) => b.size - a.size).map((s, i) => ({ ...s, name: ['body-sm', 'caption'][i] }))];
  const lead = keepBig[0]?.font; for (const f of fonts) f.role = /mono|code/i.test(f.name) ? 'Code and small labels' : f.name === body?.font ? (f.name === lead || !lead ? 'Everything' : 'Body text and interface') : f.name === lead ? 'Headlines' : 'Supporting text';

  // --- spacing, shape, shadow
  const sp = raw.space.filter((s) => s.n > 2).slice(0, 24), fits = (u) => sp.filter((s) => s.v % u === 0).reduce((a, s) => a + s.n, 0) / (sp.reduce((a, s) => a + s.n, 0) || 1), unit = fits(8) > 0.75 ? 8 : fits(4) > 0.6 ? 4 : fits(5) > 0.6 ? 5 : 4;
  const steps = [...new Set(sp.filter((s) => s.v % 2 === 0 || s.v % 5 === 0).slice(0, 14).map((s) => s.v))].sort((a, b) => a - b).slice(0, 12);
  const radii = raw.radii.filter((r) => r.v < 9999 && r.v <= 80).slice(0, 5).sort((a, b) => a.v - b.v).map((r, i, a) => ({ px: r.v, name: (a.length < 4 ? ['sm', 'md', 'lg'] : ['xs', 'sm', 'md', 'lg', 'xl'])[i], on: Object.entries(r.on).sort((x, y) => y[1] - x[1])[0]?.[0] || '' }));
  const pill = raw.radii.find((r) => r.v === 9999); if (pill) radii.push({ px: 9999, name: 'full', on: Object.entries(pill.on).sort((x, y) => y[1] - x[1])[0]?.[0] || 'buttons' });
  const spread = (v) => Math.max(0, ...v.split(/,(?![^(]*\))/).map((l) => { const n = l.replace(/[a-z]+\([^)]*\)/, '').match(/-?[\d.]+(?=px)/g) || []; return Math.abs(+n[2] || 0); }));
  const shadows = raw.shadows.slice(0, 5).sort((a, b) => spread(a.v) - spread(b.v)).map((s, i, a) => ({ css: s.v, on: s.on, name: spread(s.v) === 0 ? (a.slice(0, i).some((x) => spread(x.v) === 0) ? 'ring-2' : 'ring') : ['sm', 'md', 'lg', 'xl', '2xl'][i - a.filter((x) => spread(x.v) === 0).length] }));

  // --- motion tokens
  const timed = raw.motion.filter((m) => m.duration && m.trigger !== 'scroll' && m.iterations !== -1).sort((a, b) => a.duration - b.duration);
  const eases = new Map(); for (const m of timed) if (m.easing) eases.set(m.easing, (eases.get(m.easing) || 0) + (m.uses || 1)); const ease = [...eases].sort((a, b) => b[1] - a[1])[0]?.[0];
  const ds = [...new Set(timed.map((m) => Math.round(m.duration / 10) * 10))]; const motionTokens = ds.length ? [['quick', ds[0]], ...(ds.length > 2 ? [['base', ds[ds.length >> 1]]] : []), ...(ds.length > 1 ? [['slow', ds[ds.length - 1]]] : [])].map(([name, d]) => ({ name, duration: d, easing: timed.find((m) => Math.round(m.duration / 10) * 10 === d)?.easing || ease || 'ease' })) : [];

  const sheet = { site: siteName(raw), host: raw.host, url: raw.url, title: raw.title, favicon: raw.favicon, dark, colours: out, onPrimary: out.onPrimary || out.find((c) => c.token === 'on-primary')?.hex, fonts, scale, unit, spacing: steps, radii, shadows, motionTokens, motion: fewer(raw.motion, (m) => m.id + m.trigger, (m) => (/colour|generic|fade|underline|transition/.test(m.id) && m.trigger === 'hover' ? 1 : /generic|loop$|custom/.test(m.id) ? 2 : 3)), looks: fewer(raw.looks, (l) => l.id, (l) => (/gradient$|glow|aurora/.test(l.id) && l.id !== 'text-gradient' ? 5 : 2)), buttons: raw.buttons.map((b) => b.facts).filter((b, i, all) => plainBtn(b) || !all.some(plainBtn)), inputs: raw.inputs.map((b) => b.facts), cards: raw.cards.map((b) => b.facts), layout: raw.layout, breakpoints: raw.breakpoints, sections: raw.sections.map((x) => { if (x.id !== 'section') return x; const m = raw.motion.find((m) => m.id === 'marquee' && m.top >= x.top - 4 && m.top < x.top + x.h && x.h < 420); return m ? { ...x, name: 'Marquee strip' } : x; }), tech: raw.tech, icons: raw.icons, images: raw.images, fontFiles: raw.fontFiles || [], vars: raw.vars, missed: raw.missed, scanned: raw.scanned };
  sheet.summary = summary(sheet); sheet.rules = rules(sheet);
  return sheet;
}
const plainBtn = (b) => (parseColour(b.bg)?.a || 0) > 0.04 || !!b.border || /gradient/.test(b.image || '');
// The same effect with slightly different numbers is one entry with a count, not ten entries.
const fewer = (list, key, max) => { const kept = new Map(), out = []; for (const x of list) { const k = key(x), g = kept.get(k) || []; kept.set(k, g); if (g.length < max(x)) { const y = { ...x }; g.push(y); out.push(y); } else g[g.length - 1].uses = (g[g.length - 1].uses || 1) + (x.uses || 1); } return out; };
const siteName = (r) => { const b = (r.brand || '').trim(); if (b && b.length < 32) return b; const parts = r.title.split(/\s+[|–—·:-]\s+/); if (/^(localhost|\d+\.\d+)/.test(r.host) || !r.host) return parts[0] || 'This page'; const core = r.host.split('.').slice(-2)[0]; return parts.find((p) => p.replace(/\W/g, '').toLowerCase().includes(core.replace(/\W/g, '')) && p.length < 32) || core.replace(/^./, (c) => c.toUpperCase()); };
const pick = (s, t) => s.colours.find((c) => c.token === t);
const tight = (s) => (s.scale[0]?.spacing || 0) <= -0.015;
const a = (w) => (/^[aeiou]/i.test(w) ? 'an' : 'a');

function summary(s) {
  const bg = pick(s, 'background'), p = pick(s, 'primary'), t = pick(s, 'text') || p, d = s.scale[0], accents = s.colours.filter((c) => /^accent/.test(c.token));
  const corner = parseFloat(s.buttons[0]?.radius) || 0, words = [...new Set(accents.map((c) => c.word))].filter((w) => w !== p?.word && w !== t?.word).slice(0, 2);
  const pill = s.buttons[0] && parseFloat(s.buttons[0].radius) >= s.buttons[0].h / 2 - 1, flat = !s.shadows.some((x) => !/^ring/.test(x.name));
  return [
    `${s.dark ? 'A dark page' : 'A light page'} on ${bg?.word || 'white'} (${bg?.hex}) with ${t?.word || 'black'} text (${t?.hex}).`,
    p && t !== p ? `Main actions are ${p.word} (${p.hex})${words.length ? `, with ${words.join(' and ')} used in small doses` : ' and nothing else competes with it'}.` : `Buttons use the text colour, so ${words.length ? `${words.join(' and ')} ${words.length > 1 ? 'stand' : 'stands'} out when ${words.length > 1 ? 'they appear' : 'it appears'}` : 'the page stays almost colourless'}.`,
    d ? `Headlines are ${d.font} at up to ${round(d.size)}px, weight ${d.weight}${tight(s) ? ', set tight' : ''}.` : '',
    `${pill ? 'Buttons are pills' : !s.buttons[0] ? s.radii[0] ? `Corners are ${s.radii[0].px}px round` : 'Corners are square' : corner < 1 ? 'Buttons have square corners' : `Buttons have ${round(corner)}px corners`}, and surfaces are ${flat ? 'flat, separated by colour and thin lines' : 'lifted with shadows'}.`,
  ].filter(Boolean).join(' ');
}
function rules(s) {
  const p = pick(s, 'primary'), t = pick(s, 'text') || p, bg = pick(s, 'background'), d = s.scale[0], b = s.buttons[0], yes = [], no = [];
  if (p) { yes.push(`Use ${p.name} (${p.hex}) for the one main action in view.`); if (t && contrast(parseColour(p.hex), parseColour(bg.hex)) < 3) no.push(`Do not set text in ${p.name} on the page background. The contrast is only ${round(contrast(parseColour(p.hex), parseColour(bg.hex)), 1)}:1.`); }
  if (t && t.hex !== '#000000' && s.dark === false) no.push(`Do not swap the text colour for pure black. The site uses ${t.hex}.`);
  if (d) yes.push(`Set the largest headlines in ${d.font}, weight ${d.weight}, line height ${d.line}${d.spacing ? `, letter spacing ${d.spacing}em` : ''}.`);
  if (d && d.weight <= 500) no.push('Do not make headlines bold. Size carries the weight here.');
  if (b) { const pill = parseFloat(b.radius) >= b.h / 2 - 1; yes.push(pill ? 'Give buttons fully round ends.' : `Give buttons a ${b.radius} corner.`); if (pill) no.push('Do not mix square buttons with the pill ones.'); }
  if (!s.shadows.some((x) => !/^ring/.test(x.name))) no.push('Do not add drop shadows. Separate surfaces with colour or a thin line.'); else yes.push(`Use the ${s.shadows.find((x) => !/^ring/.test(x.name)).name} shadow for raised ${s.shadows.find((x) => !/^ring/.test(x.name)).on}.`);
  yes.push(`Keep spacing on a ${s.unit}px step.`); if (s.colours.filter((c) => /^accent/.test(c.token)).length === 0) no.push('Do not add new accent colours.');
  const m = s.motionTokens[0]; if (m) yes.push(`Keep interface motion near ${m.duration} ms with ${m.easing}.`);
  return { yes, no };
}

// ---- Printers ----------------------------------------------------------------------------------
const q = (v) => JSON.stringify(String(v));
const stackOf = (f) => (f.licence === 'system' ? f.name : `'${f.use}'`) + (/mono/i.test(f.use) ? ', ui-monospace, monospace' : /serif|newsreader/i.test(f.use) && !/sans/i.test(f.use) ? ', Georgia, serif' : ', system-ui, sans-serif');
const fontKey = (f) => (f.role === 'Headlines' ? 'display' : /Code/.test(f.role) ? 'mono' : f.role === 'Supporting text' ? 'extra' : 'body');
const fontFor = (s, name) => s.fonts.find((f) => f.name === name) || s.fonts[0];
const em = (n) => `${n}em`;
const onPrimary = (s) => (s.onPrimary && !pick(s, 'on-primary') ? s.onPrimary : null);
const radiusOf = (r) => (r.px === 9999 ? '9999px' : `${r.px}px`);

export function designMd(s, { full = true, motionLimit = 14 } = {}) {
  const p = pick(s, 'primary'), b = s.buttons[0], L = [];
  L.push('---', 'version: alpha', `name: ${q(s.site)}`, `description: ${q(s.summary)}`, 'colors:');
  for (const c of s.colours) L.push(`  ${c.token}: "${c.hex}"`); if (onPrimary(s)) L.push(`  on-primary: "${onPrimary(s)}"`);
  L.push('typography:'); for (const t of s.scale) L.push(`  ${t.name}:`, `    fontFamily: ${q(fontFor(s, t.font)?.use || t.font)}`, `    fontSize: ${round(t.size, 1)}px`, `    fontWeight: ${t.weight}`, `    lineHeight: ${t.line}`, ...(t.spacing ? [`    letterSpacing: ${em(t.spacing)}`] : []));
  if (s.radii.length) { L.push('rounded:'); for (const r of s.radii) L.push(`  ${r.name}: ${radiusOf(r)}`); }
  if (s.spacing.length) { L.push('spacing:'); s.spacing.forEach((v) => L.push(`  "${v}": ${v}px`)); }
  if (s.motionTokens.length) { L.push('motion:'); for (const m of s.motionTokens) L.push(`  ${m.name}:`, `    duration: ${m.duration}ms`, ...(/^(linear$|ease|steps|cubic)/.test(m.easing) ? [`    timingFunction: ${q(m.easing)}`] : [])); }
  if (b && p) { const same = parseColour(b.bg) && gap(over(parseColour(b.bg), parseColour(pick(s, 'background').hex)), parseColour(p.hex)) < 0.03; if (same) { const onp = pick(s, 'on-primary') || onPrimary(s); L.push('components:', '  button-primary:', '    backgroundColor: "{colors.primary}"', ...(onp ? ['    textColor: "{colors.on-primary}"'] : []), `    rounded: ${parseFloat(b.radius) >= b.h / 2 - 1 && s.radii.some((r) => r.name === 'full') ? '"{rounded.full}"' : /%/.test(b.radius) ? '9999px' : b.radius.split(' ')[0]}`, `    padding: ${b.padX}px`, `    height: ${b.h}px`); } }
  L.push('---', '', `# ${s.site}`, '', `Source: ${s.url}`, '', '## Overview', '', s.summary, '');
  if (s.sections.length && full) L.push(`The page runs in this order: ${s.sections.map((x) => x.name.toLowerCase()).filter((x, i, ar) => x !== ar[i - 1]).slice(0, 14).join(', ')}.`, '');
  L.push('## Colors', '', ...s.colours.map((c) => `- **${c.name} (${c.hex})**, \`${c.token}\`: ${c.role}.${c.share >= 1 ? ` Covers about ${round(c.share)}% of painted area.` : ''}`), '');
  if (full && s.looks.some((l) => l.kind === 'gradient')) { L.push('Backgrounds seen on the page:', ''); for (const g of s.looks.filter((l) => l.kind === 'gradient').slice(0, 5)) L.push(`- **${g.name}**: ${g.why[0]}`, '', '  ```css', ...g.css.split('\n').map((x) => '  ' + x), '  ```', ''); }
  L.push('## Typography', '', ...s.fonts.map((f) => `- **${f.name}** (${f.weights.join(', ')}): ${f.role.toLowerCase()}.${f.licence === 'licensed' ? ` ${f.note}` : f.licence === 'free' ? ' Free on Google Fonts.' : ''}`), '');
  if (full) L.push('| Level | Font | Size | Weight | Line height | Letter spacing |', '|---|---|---|---|---|---|', ...s.scale.map((t) => `| ${t.name} | ${t.font} | ${round(t.size, 1)}px | ${t.weight} | ${t.line} | ${t.spacing ? em(t.spacing) : '0'} |`), '');
  L.push('## Layout', '', `- Content width: ${s.layout.width}px`, ...(s.layout.section ? [`- Space above and below sections: about ${s.layout.section}px`] : []), ...(s.layout.gap ? [`- Usual gap between items: ${s.layout.gap}px`] : []), ...(s.layout.pad ? [`- Card padding: ${s.layout.pad}px`] : []), `- Base step: ${s.unit}px`, ...(s.breakpoints.length ? [`- Breakpoints in the code: ${s.breakpoints.map((x) => x + 'px').join(', ')}`] : []), '');
  L.push('## Elevation & Depth', '', ...(s.shadows.length ? s.shadows.map((x) => `- **${x.name}** (${x.on}): \`${x.css}\``) : ['The surfaces are flat. No shadows were found.']), '');
  L.push('## Shapes', '', ...(s.radii.length ? s.radii.map((r) => `- **${r.name}**: ${r.px === 9999 ? 'fully round' : r.px + 'px'}${r.on ? `, mostly on ${r.on}` : ''}`) : ['Corners are square.']), '');
  if (s.motion.length) { L.push('## Motion & Micro-interaction', ''); for (const m of s.motion.slice(0, full ? motionLimit : 5)) { const f = motionFacts(m); L.push(`- **${m.name}** ${!spoken(m.on) ? 'on an element without text' : `on “${m.on.slice(0, 40).trim()}”`}. ${f.when}.${f.changes.length ? ` ${f.changes.slice(0, 3).map(([k, x, y]) => `${k} ${x} to ${y}`).join(', ')}.` : ''}${f.duration ? ` ${m.guessTiming ? 'Timing not visible in the code; try' : 'Takes'} ${f.duration}, ${f.feels}.` : ''}`); } L.push('', 'Turn all of this off when the visitor asks for reduced motion.', ''); }
  L.push('## Components', '');
  for (const [i, x] of s.buttons.slice(0, full ? 4 : 2).entries()) L.push(`### ${i && s.buttons.slice(0, i).some((y) => y.name === x.name) ? `${x.name} ${i + 1}` : x.name}`, '', `Background \`${hexOf(x.bg)}\`, text \`${hexOf(x.fg)}\`, ${x.border ? `border \`${x.border.replace(/rgba?\([^)]*\)/, hexOf)}\`` : 'no border'}, corner \`${short(x.radius)}\`, height ${x.h}px, side padding ${x.padX}px, text ${round(x.size, 1)}px weight ${x.weight}.${x.shadow !== 'none' ? ` Shadow \`${x.shadow}\`.` : ''}`, '');
  if (s.cards[0]) { const c = s.cards[0]; L.push('### Card', '', `Background \`${hexOf(c.bg)}\`, ${c.border ? `border \`${c.border.replace(/rgba?\([^)]*\)/, hexOf)}\`` : 'no border'}, corner \`${short(c.radius)}\`, padding ${c.pad}px, ${c.shadow !== 'none' ? `shadow \`${c.shadow}\`` : 'no shadow'}.`, ''); }
  if (s.inputs[0]) { const c = s.inputs[0]; L.push('### Text field', '', `Background \`${hexOf(c.bg)}\`, ${c.border ? `border \`${c.border.replace(/rgba?\([^)]*\)/, hexOf)}\`` : 'no border'}, corner \`${short(c.radius)}\`, height ${c.h}px.`, ''); }
  L.push("## Do's and Don'ts", '', ...s.rules.yes.map((x) => `- ${x}`), ...s.rules.no.map((x) => `- ${x}`), '');
  return L.join('\n').replace(/\n{3,}/g, '\n\n');
}
const hexOf = (c) => { const p = parseColour(c); return p ? (p.a < 0.01 ? 'transparent' : hex(p)) : c; };
const short = (r) => (parseFloat(r) > 200 || /%/.test(r) ? 'fully round' : r);

export function cssVars(s) {
  const l = [`/* ${s.site}: ${s.url} */`, ':root {', '  /* Colours */', ...s.colours.map((c) => `  --color-${c.token}: ${c.hex}; /* ${c.name} */`)]; if (onPrimary(s)) l.push(`  --color-on-primary: ${onPrimary(s)};`);
  l.push('', '  /* Fonts */'); const fk = new Set(); for (const f of s.fonts) { const k = fontKey(f); if (fk.has(k)) continue; fk.add(k); l.push(`  --font-${k}: ${stackOf(f)};${f.licence === 'licensed' ? ` /* stands in for ${f.name} */` : ''}`); }
  l.push('', '  /* Type scale */'); for (const t of s.scale) l.push(`  --text-${t.name}: ${round(t.size / 16, 4)}rem;`, `  --leading-${t.name}: ${t.line};`, ...(t.spacing ? [`  --tracking-${t.name}: ${em(t.spacing)};`] : []), `  --weight-${t.name}: ${t.weight};`);
  l.push('', '  /* Spacing */', ...s.spacing.map((v) => `  --space-${v}: ${v}px;`)); if (s.radii.length) l.push('', '  /* Corners */', ...s.radii.map((r) => `  --radius-${r.name}: ${radiusOf(r)};`)); if (s.shadows.length) l.push('', '  /* Shadows */', ...s.shadows.map((x) => `  --shadow-${x.name}: ${x.css};`));
  if (s.motionTokens.length) l.push('', '  /* Motion */', ...s.motionTokens.flatMap((m) => [`  --duration-${m.name}: ${m.duration}ms;`, `  --ease-${m.name}: ${m.easing};`])); l.push('', '  /* Layout */', `  --content-width: ${s.layout.width}px;`, '}', ''); return l.join('\n');
}
export function tailwind(s) {
  const l = ['@import "tailwindcss";', '', `/* ${s.site}: ${s.url} */`, '@theme {', ...s.colours.map((c) => `  --color-${c.token}: ${c.hex};`)]; if (onPrimary(s)) l.push(`  --color-on-primary: ${onPrimary(s)};`); const fk = new Set();
  l.push('', ...s.fonts.filter((f) => { const k = fontKey(f); if (fk.has(k)) return false; fk.add(k); return true; }).map((f) => `  --font-${fontKey(f)}: ${stackOf(f)};`), ''); for (const t of s.scale) l.push(`  --text-${t.name}: ${round(t.size / 16, 4)}rem;`, `  --text-${t.name}--line-height: ${t.line};`, ...(t.spacing ? [`  --text-${t.name}--letter-spacing: ${em(t.spacing)};`] : []), `  --text-${t.name}--font-weight: ${t.weight};`);
  l.push('', `  --spacing: ${s.unit === 5 ? '5px' : '4px'};`, `  --container-page: ${s.layout.width}px;`, '', ...s.radii.map((r) => `  --radius-${r.name}: ${radiusOf(r)};`), '', ...s.shadows.map((x) => `  --shadow-${x.name}: ${x.css};`)); if (s.motionTokens.length) l.push('', ...s.motionTokens.map((m) => `  --ease-${m.name}: ${m.easing};`));
  l.push('}', ''); const c = s.colours; l.push(`/* Try: <button class="bg-primary ${pick(s, 'on-primary') || onPrimary(s) ? 'text-on-primary ' : ''}${s.radii.some((r) => r.name === 'full' && r.on === 'buttons') ? 'rounded-full' : 'rounded-md'} px-6 py-3">…</button> */`, ''); return c.length ? l.join('\n').replace(/\n{3,}/g, '\n\n') : '';
}
export function tokensJson(s) {
  const colour = (h) => { const c = parseColour(h); return { colorSpace: 'srgb', components: [c.r, c.g, c.b].map((v) => round(v / 255, 4)), ...(c.a < 1 && { alpha: round(c.a, 3) }), hex: h.slice(0, 7) }; }, px = (v) => ({ value: v, unit: 'px' });
  const o = { $description: `${s.site}, read from ${s.url}`, color: { $type: 'color' }, font: { $type: 'fontFamily' }, typography: { $type: 'typography' }, space: { $type: 'dimension' }, radius: { $type: 'dimension' } };
  for (const c of s.colours) o.color[c.token] = { $value: colour(c.hex), $description: `${c.name}. ${c.role}.` }; if (onPrimary(s)) o.color['on-primary'] = { $value: colour(onPrimary(s)) }; for (const f of s.fonts) o.font[fontKey(f)] ??= { $value: [f.use, 'system-ui', 'sans-serif'], $description: f.licence === 'licensed' ? `Stands in for ${f.name}` : f.name };
  for (const t of s.scale) o.typography[t.name] = { $value: { fontFamily: [fontFor(s, t.font)?.use || t.font], fontSize: px(round(t.size, 1)), fontWeight: t.weight, lineHeight: t.line, letterSpacing: px(round(t.spacing * t.size, 2)) } };
  for (const v of s.spacing) o.space[v] = { $value: px(v) }; for (const r of s.radii) o.radius[r.name] = { $value: px(r.px) };
  if (s.motionTokens.length) { o.duration = { $type: 'duration' }; for (const m of s.motionTokens) o.duration[m.name] = { $value: { value: m.duration, unit: 'ms' } }; const curves = s.motionTokens.map((m) => [m.name, m.easing.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(',').map(Number) || { ease: [0.25, 0.1, 0.25, 1], linear: [0, 0, 1, 1], 'ease-in': [0.42, 0, 1, 1], 'ease-out': [0, 0, 0.58, 1], 'ease-in-out': [0.42, 0, 0.58, 1] }[m.easing]]).filter((c) => c[1]); if (curves.length) { o.easing = { $type: 'cubicBezier' }; for (const [n, v] of curves) o.easing[n] = { $value: v }; } }
  return JSON.stringify(o, null, 2) + '\n';
}
export function stylePrompt(s) {
  return `Build the page I describe below in this visual style. Use my content, not the content of the site the style came from.\n\n${s.summary}\n\nColours\n${s.colours.map((c) => `- ${c.token}: ${c.hex} (${c.role.toLowerCase()})`).join('\n')}${onPrimary(s) ? `\n- on-primary: ${onPrimary(s)} (text on main buttons)` : ''}\n\nType\n${s.scale.map((t) => `- ${t.name}: ${fontFor(s, t.font)?.use || t.font}, ${round(t.size)}px, weight ${t.weight}, line height ${t.line}${t.spacing ? `, letter spacing ${t.spacing}em` : ''}`).join('\n')}\n\nShape and space\n- Content width ${s.layout.width}px, ${s.unit}px spacing step${s.layout.section ? `, about ${s.layout.section}px above and below each section` : ''}\n- Corners: ${s.radii.map((r) => `${r.px === 9999 ? 'fully round' : r.px + 'px'}${r.on ? ` on ${r.on}` : ''}`).join(', ') || 'square'}\n- Shadows: ${s.shadows.length ? s.shadows.slice(0, 3).map((x) => x.css).join(' | ') : 'none'}\n${s.motion.length ? `\nMotion\n${s.motion.slice(0, 8).map((m) => { const f = motionFacts(m); return `- ${m.name}: ${f.when.toLowerCase()}${f.duration && !m.guessTiming ? `, ${f.duration}, ${m.easing}` : ''}`; }).join('\n')}\n- Respect prefers-reduced-motion.\n` : ''}\nRules\n${[...s.rules.yes, ...s.rules.no].map((x) => `- ${x}`).join('\n')}\n\nWhat I want built:\n[describe your page here]\n`;
}
export const STYLE_FORMATS = [['design', 'DESIGN.md', 'DESIGN.md', (s, o) => designMd(s, o)], ['tailwind', 'Tailwind v4', 'theme.css', tailwind], ['css', 'CSS variables', 'tokens.css', cssVars], ['json', 'Design tokens', 'tokens.json', tokensJson], ['prompt', 'AI prompt', 'prompt.txt', stylePrompt]];
