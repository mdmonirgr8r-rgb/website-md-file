// Every file a style can leave as. All of them print the same list of tokens, so no two formats can disagree.
import { hex, hslText, parseColour, rgbText } from './colour.js';
import { designMd, em, fontFor, fontKey, onPrimary, pick, radiusOf, round, stackOf, stylePrompt } from './sheet.js';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item';
const layersOf = (v) => { const out = []; let d = 0, b = ''; for (const c of v) { if (c === '(') d++; if (c === ')') d--; if (c === ',' && !d) { out.push(b.trim()); b = ''; } else b += c; } if (b.trim()) out.push(b.trim()); return out; };
const COLOUR = /(?:rgba?|hsla?|oklab|oklch|lab|lch|color)\([^()]*\)|#[0-9a-f]{3,8}\b/gi;
const shadowParts = (css) => layersOf(css).map((l) => { const c = l.match(COLOUR)?.[0] || '#000000', n = (l.replace(COLOUR, '').match(/-?[\d.]+(?=px|\s|$)/g) || []).map(Number); return { x: n[0] || 0, y: n[1] || 0, blur: n[2] || 0, spread: n[3] || 0, colour: hexA(c), inset: /inset/.test(l) }; });
const hexA = (c) => { const p = parseColour(c); if (!p) return c; const a = Math.round(p.a * 255).toString(16).padStart(2, '0'); return hex({ ...p, a: 1 }).slice(0, 7) + (p.a < 1 ? a : ''); };
const CURVE = { ease: [0.25, 0.1, 0.25, 1], linear: [0, 0, 1, 1], 'ease-in': [0.42, 0, 1, 1], 'ease-out': [0, 0, 0.58, 1], 'ease-in-out': [0.42, 0, 0.58, 1] };
const curveOf = (e) => e.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(',').map(Number) || CURVE[e];

export function tokensOf(s) {
  const colours = [...s.colours.map((c) => ({ key: c.token, hex: c.hex, name: c.name, role: c.role, share: c.share })), ...(onPrimary(s) ? [{ key: 'on-primary', hex: onPrimary(s), name: 'On primary', role: 'Text on main buttons', share: 0 }] : [])].map((c) => { const p = parseColour(c.hex); return { ...c, rgb: rgbText(p), hsl: hslText(p) }; });
  const fonts = []; for (const f of s.fonts) if (!fonts.some((x) => x.key === fontKey(f))) fonts.push({ key: fontKey(f), name: f.name, use: f.use, stack: stackOf(f), licence: f.licence, weights: f.weights });
  const keyOf = (name) => fonts.find((f) => f.name === fontFor(s, name)?.name)?.key || fonts[0]?.key || 'body';
  const type = s.scale.map((t) => ({ key: t.name, px: round(t.size, 1), weight: t.weight, line: t.line, spacing: t.spacing || 0, font: keyOf(t.font), use: fontFor(s, t.font)?.use || t.font }));
  const b = s.buttons[0], i = s.inputs[0];
  const size = [['content', s.layout.width], ['section-space', s.layout.section], ['gap', s.layout.gap], ['card-pad', s.layout.pad], ['button-height', b?.h], ['button-pad', b?.padX], ['field-height', i?.h]].filter((x) => x[1] > 0).map(([key, px]) => ({ key, px: round(px, 1) }));
  const gradient = []; for (const l of s.looks) { if (l.kind !== 'gradient' || !/gradient\(/.test(l.css)) continue; const css = l.css.match(/background-image:\s*([\s\S]*?);/)?.[1].replace(/\s*\n\s*/g, ' '); if (!css || gradient.some((g) => g.css === css) || gradient.length > 7) continue; let key = slug(l.name), n = 2; while (gradient.some((g) => g.key === key)) key = `${slug(l.name)}-${n++}`; gradient.push({ key, css, name: l.name }); }
  return { colours, fonts, type, size, gradient, space: s.spacing.map((v) => ({ key: String(v), px: v })), radius: s.radii.map((r) => ({ key: r.name, px: r.px, css: radiusOf(r) })), border: (s.borders || []).map((x) => ({ key: x.name, ...x })), shadow: s.shadows.map((x) => ({ key: x.name, css: x.css, layers: shadowParts(x.css) })), motion: s.motionTokens.map((m) => ({ key: m.name, ms: m.duration, easing: m.easing })), breakpoints: s.breakpoints || [] };
}

// [group, [name, value, note]] pairs behind every list of variables.
const listOf = (s) => {
  const t = tokensOf(s), rem = (px) => `${round(px / 16, 4)}rem`;
  return [
    ['Colours', t.colours.map((c) => [`color-${c.key}`, c.hex, `${c.name}. ${c.rgb}, ${c.hsl}`])],
    ['Gradients', t.gradient.map((g) => [`gradient-${g.key}`, g.css])],
    ['Fonts', t.fonts.map((f) => [`font-${f.key}`, f.stack, f.licence === 'licensed' ? `stands in for ${f.name}` : ''])],
    ['Type scale', t.type.flatMap((x) => [[`text-${x.key}`, rem(x.px), `${x.px}px`], [`leading-${x.key}`, x.line], ...(x.spacing ? [[`tracking-${x.key}`, em(x.spacing)]] : []), [`weight-${x.key}`, x.weight]])],
    ['Spacing', t.space.map((x) => [`space-${x.key}`, `${x.px}px`])],
    ['Sizes', t.size.map((x) => [`size-${x.key}`, `${x.px}px`])],
    ['Corners', t.radius.map((x) => [`radius-${x.key}`, x.css])],
    ['Borders', t.border.map((x) => [`border-${x.key}`, `${x.px}px ${x.style} ${x.colour}`])],
    ['Shadows', t.shadow.map((x) => [`shadow-${x.key}`, x.css])],
    ['Motion', t.motion.flatMap((x) => [[`duration-${x.key}`, `${x.ms}ms`], [`ease-${x.key}`, x.easing]])],
  ].filter((g) => g[1].length);
};
const head = (s) => `${s.site}: ${s.url}`;
const note = (n) => String(n).replace(/\*\//g, '* /');
const rootVars = (s, pad = '') => `${pad}:root {\n${listOf(s).map(([g, l]) => `${pad}  /* ${g} */\n${l.map(([k, v, n]) => `${pad}  --${k}: ${v};${n ? ` /* ${note(n)} */` : ''}`).join('\n')}`).join('\n\n')}\n${pad}}\n`;
export const cssVars = (s) => `/* ${note(head(s))} */\n${rootVars(s)}`;

export function scss(s) {
  const l = [`// ${head(s)}`], maps = [], t = tokensOf(s);
  for (const [g, list] of listOf(s)) l.push('', `// ${g}`, ...list.map(([k, v, n]) => `$${k}: ${v};${n ? ` // ${n}` : ''}`));
  for (const [name, keys, pre] of [['colors', t.colours, 'color'], ['spacing', t.space, 'space'], ['radii', t.radius, 'radius'], ['shadows', t.shadow, 'shadow']]) if (keys.length) maps.push('', `$${name}: (`, ...keys.map((x) => `  "${x.key}": $${pre}-${x.key},`), ');');
  l.push('', '// Maps, for loops and lookups', ...maps.slice(1), '', '// Usage: @include text("body");', '@mixin text($name) {');
  t.type.forEach((x, i) => l.push(`  ${i ? '} @else ' : ''}@if $name == "${x.key}" {`, `    font: $weight-${x.key} #{$text-${x.key}}/#{$leading-${x.key}} $font-${x.font};`, ...(x.spacing ? [`    letter-spacing: $tracking-${x.key};`] : [])));
  l.push('  }', '}', ''); return l.join('\n').replace(/\} @else @if/g, '} @else if').replace(/^ {2}\} @else if/gm, '  } @else if');
}

export function tailwind(s) {
  const t = tokensOf(s), rem = (px) => `${round(px / 16, 4)}rem`, l = ['@import "tailwindcss";', '', `/* ${note(head(s))} */`, '@theme {', ...t.colours.map((c) => `  --color-${c.key}: ${c.hex};`), '', ...t.fonts.map((f) => `  --font-${f.key}: ${f.stack};`), ''];
  for (const x of t.type) l.push(`  --text-${x.key}: ${rem(x.px)};`, `  --text-${x.key}--line-height: ${x.line};`, ...(x.spacing ? [`  --text-${x.key}--letter-spacing: ${em(x.spacing)};`] : []), `  --text-${x.key}--font-weight: ${x.weight};`);
  l.push('', `  --spacing: ${s.unit === 5 ? '5px' : '4px'};`, `  --container-page: ${s.layout.width}px;`, '', ...t.radius.map((r) => `  --radius-${r.key}: ${r.css};`), '', ...t.shadow.map((x) => `  --shadow-${x.key}: ${x.css};`), '', ...t.gradient.map((g) => `  --background-image-${g.key}: ${g.css};`), '', ...t.motion.map((m) => `  --ease-${m.key}: ${m.easing};`), '}', '');
  l.push(`/* Try: <button class="bg-primary ${pick(s, 'on-primary') || onPrimary(s) ? 'text-on-primary ' : ''}${s.radii.some((r) => r.name === 'full' && r.on === 'buttons') ? 'rounded-full' : 'rounded-md'} px-6 py-3">…</button> */`, '');
  return l.join('\n').replace(/\n{3,}/g, '\n\n');
}
export function tailwindConfig(s) {
  const t = tokensOf(s), rem = (px) => `${round(px / 16, 4)}rem`, of = (list, f) => Object.fromEntries(list.map((x) => [x.key, f(x)]));
  const extend = { colors: of(t.colours, (c) => c.hex), fontFamily: of(t.fonts, (f) => layersOf(f.stack).map((x) => x.replace(/^'|'$/g, ''))), fontSize: of(t.type, (x) => [rem(x.px), { lineHeight: String(x.line), letterSpacing: em(x.spacing), fontWeight: String(x.weight) }]), spacing: of(t.space.map((x) => ({ ...x, key: `${x.key}px` })), (x) => `${x.px}px`), maxWidth: { page: `${s.layout.width}px` }, borderRadius: of(t.radius, (x) => x.css), borderWidth: of(t.border, (x) => `${x.px}px`), boxShadow: of(t.shadow, (x) => x.css), backgroundImage: of(t.gradient, (x) => x.css), transitionDuration: of(t.motion, (x) => `${x.ms}ms`), transitionTimingFunction: of(t.motion, (x) => x.easing) };
  for (const k of Object.keys(extend)) if (!Object.keys(extend[k]).length) delete extend[k];
  return `// ${head(s)}\n/** @type {import('tailwindcss').Config} */\nmodule.exports = ${literal({ content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}', './app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'], theme: { extend }, plugins: [] })};\n`;
}
// JSON, written the way people write JavaScript.
const literal = (v, pad = '') => { if (Array.isArray(v)) return `[${v.map((x) => literal(x, pad)).join(', ')}]`; if (v && typeof v === 'object') { const e = Object.entries(v); return e.length ? `{\n${e.map(([k, x]) => `${pad}  ${/^[a-z_$][\w$]*$/i.test(k) ? k : JSON.stringify(k)}: ${literal(x, `${pad}  `)},`).join('\n')}\n${pad}}` : '{}'; } return JSON.stringify(v); };

const srgb = (h) => { const c = parseColour(h) || { r: 0, g: 0, b: 0, a: 0.1 }; return { colorSpace: 'srgb', components: [c.r, c.g, c.b].map((v) => round(v / 255, 4)), ...(c.a < 1 && { alpha: round(c.a, 3) }), hex: h.slice(0, 7) }; };
const px = (value) => ({ value, unit: 'px' });
const json = (o) => JSON.stringify(o, null, 2) + '\n';

// The full set in the W3C design token format.
export function tokensJson(s) {
  const t = tokensOf(s), o = { $description: `${s.site}, read from ${s.url}` }, put = (name, $type, list, f) => { if (list.length) o[name] = { $type, ...Object.fromEntries(list.map((x) => [x.key, f(x)])) }; };
  put('color', 'color', t.colours, (c) => ({ $value: srgb(c.hex), $description: `${c.name}. ${c.role}. ${c.rgb}, ${c.hsl}.` }));
  put('gradient', 'gradient', t.gradient.map((g) => ({ ...g, stops: stopsOf(g.css) })).filter((g) => g.stops.length > 1), (g) => ({ $value: g.stops.map((x) => ({ color: srgb(x.colour), position: x.at })), $description: `${g.name}. CSS: ${g.css}` }));
  put('font', 'fontFamily', t.fonts, (f) => ({ $value: [f.use, 'system-ui', 'sans-serif'], $description: f.licence === 'licensed' ? `Stands in for ${f.name}` : f.name }));
  put('typography', 'typography', t.type, (x) => ({ $value: { fontFamily: `{font.${x.font}}`, fontSize: px(x.px), fontWeight: x.weight, lineHeight: x.line, letterSpacing: px(round(x.spacing * x.px, 2)) } }));
  put('space', 'dimension', t.space, (x) => ({ $value: px(x.px) })); put('size', 'dimension', t.size, (x) => ({ $value: px(x.px) })); put('radius', 'dimension', t.radius, (x) => ({ $value: px(x.px) }));
  put('border', 'border', t.border, (x) => ({ $value: { color: srgb(x.colour), width: px(x.px), style: x.style } }));
  put('shadow', 'shadow', t.shadow, (x) => ({ $value: x.layers.map((l) => ({ color: srgbA(l.colour), offsetX: px(l.x), offsetY: px(l.y), blur: px(l.blur), spread: px(l.spread), ...(l.inset && { inset: true }) })) }));
  put('duration', 'duration', t.motion, (x) => ({ $value: { value: x.ms, unit: 'ms' } })); put('easing', 'cubicBezier', t.motion.filter((x) => curveOf(x.easing)), (x) => ({ $value: curveOf(x.easing) }));
  return json(o);
}
const srgbA = (h) => { const c = parseColour(h); return { colorSpace: 'srgb', components: [c.r, c.g, c.b].map((v) => round(v / 255, 4)), alpha: round(c.a, 3), hex: h.slice(0, 7) }; };
function stopsOf(css) {
  const body = css.match(/gradient\(([\s\S]*)\)/)?.[1]; if (!body) return [];
  const list = layersOf(body).map((p) => ({ colour: p.match(COLOUR)?.[0], at: p.replace(COLOUR, '').match(/([\d.]+)%/)?.[1] })).filter((x) => x.colour && parseColour(x.colour));
  return list.map((x, i) => ({ colour: hexA(x.colour), at: x.at != null ? round(x.at / 100, 3) : round(i / Math.max(1, list.length - 1), 3) }));
}
export const palette = (s) => json({ name: s.site, source: s.url, colors: tokensOf(s).colours.map(({ key, name, role, hex: h, rgb, hsl, share }) => ({ token: key, name, role, hex: h, rgb, hsl, ...(share >= 1 && { shareOfPage: `${round(share)}%` }) })) });

// Figma's own importer takes colour, number, text, px sizes and seconds. Nothing composite, so type is split into its parts.
export function figmaVariables(s) {
  const t = tokensOf(s), o = {}, put = (path, list, f) => { if (!list.length) return; let at = o; for (const p of path) at = at[p] ??= {}; for (const x of list) at[x.key] = f(x); };
  const size = (v) => ({ $type: 'dimension', $value: px(v) });
  put(['color'], t.colours, (c) => ({ $type: 'color', $value: { ...srgb(c.hex), alpha: 1 }, $description: `${c.name}. ${c.role}.` }));
  put(['font', 'family'], t.fonts, (f) => ({ $type: 'fontFamily', $value: f.use }));
  put(['font', 'size'], t.type, (x) => size(x.px)); put(['font', 'weight'], t.type, (x) => ({ $type: 'number', $value: x.weight })); put(['font', 'line-height'], t.type, (x) => size(round(x.px * x.line, 1))); put(['font', 'letter-spacing'], t.type, (x) => size(round(x.px * x.spacing, 2)));
  put(['space'], t.space, (x) => size(x.px)); put(['size'], t.size, (x) => size(x.px)); put(['radius'], t.radius, (x) => size(x.px)); put(['border-width'], t.border, (x) => size(x.px));
  put(['duration'], t.motion, (x) => ({ $type: 'duration', $value: { value: round(x.ms / 1000, 3), unit: 's' } }));
  return json(o);
}
export function tokensStudio(s) {
  const t = tokensOf(s), o = {}, put = (name, type, list, value, description) => { if (list.length) o[name] = Object.fromEntries(list.map((x) => [x.key, { value: value(x), type, ...(description && { description: description(x) }) }])); };
  put('color', 'color', t.colours, (c) => c.hex, (c) => `${c.name}. ${c.role}.`); put('gradient', 'color', t.gradient.filter((g) => /^linear-gradient/.test(g.css) && layersOf(g.css).length === 1), (g) => g.css.replace(COLOUR, hexA));
  put('fontFamilies', 'fontFamilies', t.fonts, (f) => f.use); put('fontSizes', 'fontSizes', t.type, (x) => String(x.px)); put('fontWeights', 'fontWeights', t.type, (x) => String(x.weight)); put('lineHeights', 'lineHeights', t.type, (x) => `${round(x.line * 100, 1)}%`); put('letterSpacing', 'letterSpacing', t.type, (x) => `${round(x.spacing * 100, 2)}%`);
  put('typography', 'typography', t.type, (x) => ({ fontFamily: `{fontFamilies.${x.font}}`, fontWeight: `{fontWeights.${x.key}}`, fontSize: `{fontSizes.${x.key}}`, lineHeight: `{lineHeights.${x.key}}`, letterSpacing: `{letterSpacing.${x.key}}` }));
  put('spacing', 'spacing', t.space, (x) => String(x.px)); put('sizing', 'sizing', t.size, (x) => String(x.px)); put('borderRadius', 'borderRadius', t.radius, (x) => String(x.px)); put('borderWidth', 'borderWidth', t.border, (x) => String(x.px)); put('border', 'border', t.border, (x) => ({ color: x.colour, width: String(x.px), style: x.style === 'dashed' ? 'dashed' : 'solid' }));
  put('boxShadow', 'boxShadow', t.shadow, (x) => x.layers.map((l) => ({ x: String(l.x), y: String(l.y), blur: String(l.blur), spread: String(l.spread), color: l.colour, type: l.inset ? 'innerShadow' : 'dropShadow' })));
  return json(o);
}

// ---- Components, written with the variables above ----------------------------------------------
function componentRules(s) {
  const t = tokensOf(s), named = (v) => { const p = parseColour(v); if (!p) return v; if (p.a < 0.01) return 'transparent'; const c = p.a === 1 && t.colours.find((x) => x.hex === hex(p)); return c ? `var(--color-${c.key})` : hexA(v); };
  const line = (b) => (b ? b.replace(COLOUR, named) : ''), corner = (r) => { const n = /%/.test(r) ? 9999 : parseFloat(r) || 0, k = t.radius.find((x) => (n > 200 ? x.px === 9999 : Math.abs(x.px - n) < 0.6)); return k ? `var(--radius-${k.key})` : `${n > 200 ? 9999 : round(n, 1)}px`; }, lift = (v) => { const k = t.shadow.find((x) => x.css === v); return k ? `var(--shadow-${k.key})` : v; };
  const m = t.motion[0], move = m ? `var(--duration-${m.key}) var(--ease-${m.key})` : '160ms ease', bodyFont = t.type.find((x) => x.key === 'body')?.font || t.fonts[0]?.key || 'body';
  const text = (x) => [`font: var(--weight-${x.key}) var(--text-${x.key})/var(--leading-${x.key}) var(--font-${x.font})`, ...(x.spacing ? [`letter-spacing: var(--tracking-${x.key})`] : [])], out = [];
  const ink = t.colours.find((c) => c.key === 'text') ? 'text' : 'primary';
  out.push(['Page', 'body', ['margin: 0', 'background: var(--color-background)', `color: var(--color-${ink})`, ...(t.type.find((x) => x.key === 'body') ? text(t.type.find((x) => x.key === 'body')) : [])]]);
  out.push(['', '.container', ['width: min(100% - 40px, var(--size-content))', 'margin-inline: auto']]); if (s.layout.section) out.push(['', '.section', ['padding-block: clamp(48px, 8vw, var(--size-section-space))']]);
  for (const x of t.type) if (x.key !== 'body') out.push([out.some((r) => r[0] === 'Text styles') ? '' : 'Text styles', `.${x.key}`, ['margin: 0', ...text(x), ...(x.px >= 40 ? [`font-size: clamp(${round(Math.max(32, x.px * 0.55) / 16, 3)}rem, ${round((x.px / 1280) * 100, 1)}vw, var(--text-${x.key}))`] : [])]]);
  const names = new Set(); s.buttons.slice(0, 4).forEach((b, i) => {
    let n = i ? slug(b.name).replace(/-?button-?/, '') || 'alt' : ''; while (n && names.has(n)) n += '-2'; names.add(n); const cls = i ? `.btn-${n}` : '.btn';
    out.push([i ? '' : 'Buttons', cls, [...(i ? [] : ['display: inline-flex', 'align-items: center', 'justify-content: center', 'gap: 8px', 'cursor: pointer', 'text-decoration: none', `transition: background-color ${move}, color ${move}, border-color ${move}, transform ${move}, opacity ${move}`]), `min-height: ${b.h}px`, `padding: ${b.padY}px ${b.padX}px`, `border: ${line(b.border) || '0'}`, `border-radius: ${corner(b.radius)}`, `background: ${b.image && b.image !== 'none' ? b.image : named(b.bg)}`, `color: ${named(b.fg)}`, `font: ${b.weight} ${round(b.size, 1)}px/1.2 var(--font-${bodyFont})`, ...(b.shadow && b.shadow !== 'none' ? [`box-shadow: ${lift(b.shadow)}`] : [])], i ? `btn btn-${n}` : 'btn', b.text || b.name]);
  });
  if (s.buttons.length) out.push(['', '.btn:hover', ['opacity: .88']], ['', '.btn:focus-visible', ['outline: 2px solid currentColor', 'outline-offset: 3px']]);
  const c = s.cards[0]; if (c) out.push(['Card', '.card', [`background: ${named(c.bg)}`, `border: ${line(c.border) || '0'}`, `border-radius: ${corner(c.radius)}`, `padding: ${c.pad || 24}px`, ...(c.shadow !== 'none' ? [`box-shadow: ${lift(c.shadow)}`] : [])]]);
  const f = s.inputs[0]; if (f) out.push(['Text field', '.field', ['width: 100%', 'box-sizing: border-box', `min-height: ${f.h}px`, `padding: 0 ${f.padX || 12}px`, `background: ${named(f.bg)}`, `color: ${named(f.fg)}`, `border: ${line(f.border) || '0'}`, `border-radius: ${corner(f.radius)}`, `font: 400 ${round(f.size || 16, 1)}px/1.4 var(--font-${bodyFont})`]], ['', '.field:focus-visible', ['outline: 2px solid var(--color-primary)', 'outline-offset: 2px']]);
  return out;
}
const rulesCss = (list, wrap = (x) => x) => list.map(([title, sel, decls]) => `${title ? `/* ${title} */\n` : ''}${wrap(sel)} {\n${decls.map((d) => `  ${d};`).join('\n')}\n}`).join('\n\n') + '\n';
export const componentsCss = (s) => `/* ${note(head(s))}\n   Needs variables.css on the same page. */\n\n${rulesCss(componentRules(s))}`;
const allCss = (s) => `${cssVars(s)}\n${rulesCss(componentRules(s))}`;

const escH = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fontLink = (s) => { const t = tokensOf(s).fonts.filter((f) => f.licence !== 'system'); return t.length ? `https://fonts.googleapis.com/css2?${[...new Map(t.map((f) => [f.use, f])).values()].map((f) => `family=${f.use.replace(/ /g, '+')}`).join('&')}&display=swap` : ''; };
const linkTag = (s, close = '') => { const l = fontLink(s); return l ? `<link rel="stylesheet" href="${escH(l)}"${close}>\n` : ''; };
const buttonsHtml = (s, pad, attr = 'class') => componentRules(s).filter((r) => r[3]).map((r) => `${pad}<button type="button" ${attr}="${r[3]}">${escH(neutral(r[3]))}</button>`).join('\n');
const neutral = (cls) => (cls === 'btn' ? 'Main action' : 'Second action');
const headType = (s) => s.scale.find((t) => t.name !== 'body' && t.size > 20)?.name || 'body';

// A page to look at, print or hand to a designer. It carries its own styles and needs no internet, apart from the fonts.
export function styleGuide(s) {
  const t = tokensOf(s), sec = (title, body) => (body ? `<section>\n<h2>${title}</h2>\n${body}\n</section>\n` : ''), grid = (cls, list) => (list.length ? `<div class="${cls}">\n${list.join('\n')}\n</div>` : '');
  const table = (heads, rows) => (rows.length ? `<table><thead><tr>${heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>\n${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('\n')}\n</tbody></table>` : '');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escH(s.site)} style guide</title>
${linkTag(s)}<style>
${allCss(s).replace(/<\/style/gi, '<\\/style')}
/* The guide itself */
body.guide { background: #fff; color: #171717; font: 400 14px/1.55 system-ui, sans-serif; padding: 48px clamp(20px, 5vw, 72px); }
.guide > header, .guide section { max-width: 1080px; margin: 0 auto 56px; }
.guide h1 { font: 600 40px/1.1 system-ui, sans-serif; letter-spacing: -.02em; margin: 0 0 12px; }
.guide h2 { font: 600 18px/1.3 system-ui, sans-serif; margin: 0 0 16px; padding-top: 16px; border-top: 1px solid #ddd; }
.guide header p { max-width: 68ch; margin: 0 0 8px; }
.guide small, .guide td, .guide th { font-size: 13px; }
.guide small { color: #666; display: block; }
.g-colours { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
.g-colours i { display: block; height: 88px; border-radius: 6px; box-shadow: inset 0 0 0 1px rgba(0,0,0,.1); margin-bottom: 8px; }
.g-shapes { display: flex; flex-wrap: wrap; gap: 28px; align-items: end; }
.g-shapes i { display: block; background: #e9e9e9; margin-bottom: 8px; }
.guide table { width: 100%; border-collapse: collapse; }
.guide th { text-align: left; font-weight: 500; color: #666; }
.guide th, .guide td { padding: 8px 12px 8px 0; border-bottom: 1px solid #eee; vertical-align: baseline; }
.g-stage { background: var(--color-background); color: var(--color-${t.colours.some((c) => c.key === 'text') ? 'text' : 'primary'}); border: 1px solid #e3e3e3; border-radius: 8px; padding: 32px; display: flex; flex-wrap: wrap; gap: 16px; align-items: center; overflow: hidden; }
</style>
</head>
<body class="guide">
<header>
<h1>${escH(s.site)}</h1>
<p>${escH(s.summary)}</p>
<small>Read from <a href="${escH(s.url)}">${escH(s.url)}</a></small>
</header>
${sec('Colours', grid('g-colours', t.colours.map((c) => `<div><i style="background:${c.hex}"></i><b>${escH(c.name)}</b><small>${escH(c.role)}</small><small>${c.hex}</small><small>${c.rgb}</small><small>${c.hsl}</small><small>--color-${c.key}</small></div>`)))}${sec('Gradients', grid('g-colours', t.gradient.map((g) => `<div><i style="background:${escH(g.css)}"></i><b>${escH(g.name)}</b><small>--gradient-${g.key}</small></div>`)))}${sec('Type', `${grid('g-stage', t.type.map((x) => `<div style="flex:1 0 100%;font:${x.weight} ${Math.min(x.px, 72)}px/${x.line} var(--font-${x.font});letter-spacing:${em(x.spacing)}">${escH(x.key)}</div>`))}\n${table(['Name', 'Font', 'Size', 'Weight', 'Line height', 'Letter spacing'], t.type.map((x) => [x.key, escH(x.use), `${x.px}px`, x.weight, x.line, em(x.spacing)]))}`)}${sec('Spacing and sizes', `${grid('g-shapes', t.space.map((x) => `<div><i style="width:${x.px}px;height:${x.px}px"></i><small>${x.px}</small></div>`))}\n${table(['Size', 'Value'], t.size.map((x) => [x.key, `${x.px}px`]))}`)}${sec('Corners', grid('g-shapes', t.radius.map((x) => `<div><i style="width:88px;height:64px;border-radius:${x.css}"></i><small>${x.key}, ${x.px === 9999 ? 'round' : x.css}</small></div>`)))}${sec('Borders', table(['Name', 'Value'], t.border.map((x) => [x.key, `${x.px}px ${x.style} ${x.colour}`])))}${sec('Shadows', grid('g-shapes', t.shadow.map((x) => `<div><i style="width:120px;height:72px;background:#fff;border-radius:8px;box-shadow:${escH(x.css)}"></i><small>${x.key}</small></div>`)))}${sec('Components', `<div class="g-stage">\n${buttonsHtml(s, '')}\n${s.cards[0] ? '<div class="card">Card</div>\n' : ''}${s.inputs[0] ? '<input class="field" placeholder="Text field" aria-label="Text field" style="max-width:280px">\n' : ''}</div>`)}${sec('Motion', table(['Name', 'Time', 'Curve'], t.motion.map((m) => [m.key, `${m.ms}ms`, `<code>${escH(m.easing)}</code>`])))}${sec('Rules', `<ul>\n${[...s.rules.yes, ...s.rules.no].map((r) => `<li>${escH(r)}</li>`).join('\n')}\n</ul>`)}</body>
</html>
`;
}

// ---- Code for frameworks and site builders ------------------------------------------------------
const tick = (t) => t.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const tokenObject = (s) => { const t = tokensOf(s), of = (l, f) => Object.fromEntries(l.map((x) => [x.key, f(x)])); return literal({ color: of(t.colours, (c) => c.hex), font: of(t.fonts, (f) => f.stack), text: of(t.type, (x) => ({ fontFamily: t.fonts.find((f) => f.key === x.font)?.stack, fontSize: `${x.px}px`, fontWeight: x.weight, lineHeight: x.line, letterSpacing: em(x.spacing) })), space: of(t.space, (x) => x.px), radius: of(t.radius, (x) => x.px), shadow: of(t.shadow, (x) => x.css), motion: of(t.motion, (x) => ({ duration: x.ms, easing: x.easing })) }); };
const kinds = (s) => componentRules(s).filter((r) => r[3]).map((r) => r[3].split('btn-')[1]).filter(Boolean);
export const reactTheme = (s) => `// ${head(s)}\nexport const tokens = ${tokenObject(s)};\n\nconst css = \`\n${tick(allCss(s))}\`;\n\n// Put <Theme> once, around your app.\nexport function Theme({ children }) {\n  return (\n    <>\n${fontLink(s) ? `      <link rel="stylesheet" href="${fontLink(s)}" />\n` : ''}      <style>{css}</style>\n      {children}\n    </>\n  );\n}\n\n${s.buttons.length ? `// kind: ${['main', ...kinds(s)].map((k) => `"${k}"`).join(', ')}\nexport function Button({ kind = "main", className = "", ...props }) {\n  return <button type="button" className={\`btn \${kind === "main" ? "" : \`btn-\${kind}\`} \${className}\`} {...props} />;\n}\n\n` : ''}${s.cards.length ? 'export function Card({ className = "", ...props }) {\n  return <div className={`card ${className}`} {...props} />;\n}\n\n' : ''}${s.inputs.length ? 'export function Field({ className = "", ...props }) {\n  return <input className={`field ${className}`} {...props} />;\n}\n\n' : ''}// name: ${tokensOf(s).type.map((x) => `"${x.key}"`).join(', ')}\nexport function Text({ as: Tag = "p", name = "body", className = "", ...props }) {\n  return <Tag className={\`\${name} \${className}\`} {...props} />;\n}\n`;
const nextFont = (s) => { const f = [...new Map(tokensOf(s).fonts.filter((x) => x.licence !== 'system').map((x) => [x.use, x])).values()]; return { list: f, id: (n) => n.replace(/ /g, '_'), v: (x) => `font${x.key.replace(/^./, (c) => c.toUpperCase())}` }; };
function nextFiles(s) {
  const n = nextFont(s), t = tokensOf(s); let css = allCss(s);
  for (const f of t.fonts) { const own = n.list.find((x) => x.use === f.use); if (own) css = css.replace(new RegExp(`(--font-${f.key}: )'[^']+'`), `$1var(--next-${own.key})`); }
  const w = (f) => [...new Set(f.weights.map((x) => Math.min(900, Math.max(100, Math.round(x / 100) * 100))))].map((x) => `"${x}"`).join(', ');
  return [
    { name: 'app/globals.css', text: css },
    ...(n.list.length ? [{ name: 'app/fonts.js', text: `import { ${n.list.map((f) => n.id(f.use)).join(', ')} } from "next/font/google";\n\n${n.list.map((f) => `export const ${n.v(f)} = ${n.id(f.use)}({ subsets: ["latin"], weight: [${w(f)}], variable: "--next-${f.key}" });`).join('\n')}\n` }] : []),
    { name: 'app/layout.jsx', text: `import "./globals.css";\n${n.list.length ? `import { ${n.list.map(n.v).join(', ')} } from "./fonts";\n` : ''}\nexport const metadata = { title: "Your site" };\n\nexport default function RootLayout({ children }) {\n  return (\n    <html lang="en"${n.list.length ? ` className={\`${n.list.map((f) => `\${${n.v(f)}.variable}`).join(' ')}\`}` : ''}>\n      <body>{children}</body>\n    </html>\n  );\n}\n` },
    { name: 'app/page.jsx', text: `export default function Page() {\n  return (\n    <main className="container section">\n      <h1 className="${headType(s)}">Your headline</h1>\n      <p>One sentence about what you do.</p>\n${s.buttons.length ? '      <button type="button" className="btn">Main action</button>\n' : ''}    </main>\n  );\n}\n` },
  ];
}
function htmlFiles(s) {
  const m = tokensOf(s).motion.at(-1);
  return [
    { name: 'index.html', text: `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Your site</title>\n${linkTag(s)}<link rel="stylesheet" href="style.css">\n</head>\n<body>\n<main class="container section">\n  <h1 class="${headType(s)}" data-reveal>Your headline</h1>\n  <p data-reveal>One sentence about what you do.</p>\n${s.buttons.length ? `  <p data-reveal>\n${buttonsHtml(s, '    ')}\n  </p>\n` : ''}${s.cards.length ? '  <div class="card" data-reveal>A card</div>\n' : ''}</main>\n<script src="script.js" defer></script>\n</body>\n</html>\n` },
    { name: 'style.css', text: allCss(s) },
    { name: 'script.js', text: `// Fades in every element marked data-reveal, once, when it enters the screen.\nif (!matchMedia("(prefers-reduced-motion: reduce)").matches) {\n  const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {\n    if (!isIntersecting) return;\n    seen.unobserve(target);\n    target.style.opacity = "";\n    target.animate(\n      [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],\n      { duration: ${m?.ms || 500}, easing: ${JSON.stringify(m && curveOf(m.easing) ? m.easing : 'ease-out')} }\n    );\n  }), { threshold: 0.2 });\n  document.querySelectorAll("[data-reveal]").forEach((el) => { el.style.opacity = 0; seen.observe(el); });\n}\n` },
  ];
}
function framerFile(s) {
  return `import { useEffect } from "react"\n\n// ${head(s)}\nexport const tokens = ${tokenObject(s)}\n\nconst css = \`\n${tick(rootVars(s))}\`\n\n/**\n * Adds the variables to the page it sits on. It draws nothing itself.\n * @framerSupportedLayoutWidth fixed\n * @framerSupportedLayoutHeight fixed\n */\nexport default function StyleTokens() {\n    useEffect(() => {\n        const style = document.createElement("style")\n        style.textContent = css\n        document.head.append(style)\n        return () => style.remove()\n    }, [])\n    return <div style={{ width: 1, height: 1 }} />\n}\n`;
}
function wordpressTheme(s) {
  const t = tokensOf(s), titled = (k) => k.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
  return json({
    $schema: 'https://schemas.wp.org/trunk/theme.json', version: 3,
    settings: {
      color: { palette: t.colours.map((c) => ({ slug: c.key, name: c.name, color: c.hex })), ...(t.gradient.length && { gradients: t.gradient.map((g) => ({ slug: g.key, name: g.name, gradient: g.css })) }) },
      layout: { contentSize: `${Math.min(s.layout.width, 760)}px`, wideSize: `${s.layout.width}px` },
      typography: { fluid: true, fontFamilies: t.fonts.map((f) => ({ slug: f.key, name: f.use, fontFamily: f.stack })), fontSizes: t.type.map((x) => ({ slug: x.key, name: titled(x.key), size: `${round(x.px / 16, 4)}rem` })) },
      spacing: { spacingSizes: t.space.map((x) => ({ slug: x.key, name: `${x.px}px`, size: `${x.px}px` })) },
      ...(t.shadow.length && { shadow: { presets: t.shadow.map((x) => ({ slug: x.key, name: titled(x.key), shadow: x.css })) } }),
      custom: { radius: Object.fromEntries(t.radius.map((x) => [x.key, x.css])) },
    },
    styles: { color: { background: 'var(--wp--preset--color--background)', text: `var(--wp--preset--color--${t.colours.some((c) => c.key === 'text') ? 'text' : 'primary'})` }, typography: { fontFamily: `var(--wp--preset--font-family--${t.type.find((x) => x.key === 'body')?.font || t.fonts[0]?.key})`, ...(t.type.some((x) => x.key === 'body') && { fontSize: 'var(--wp--preset--font-size--body)', lineHeight: String(t.type.find((x) => x.key === 'body').line) }) } },
  });
}

const one = (name, make) => (s, o) => [{ name, text: make(s, o) }];
// group, id, label, one line on what it is, files, steps, notes
export const GROUPS = [['read', 'Read and share'], ['code', 'Code'], ['design', 'Figma'], ['build', 'Site builders']];
export const FORMATS = [
  { group: 'read', id: 'design', label: 'DESIGN.md', files: one('DESIGN.md', designMd), steps: ['Put it in the root of your project.', 'Tell Claude, Cursor or any AI builder to follow DESIGN.md.'] },
  { group: 'read', id: 'prompt', label: 'AI prompt', files: one('style-prompt.txt', stylePrompt), steps: ['Paste it into your AI tool and describe your page on the last line.'] },
  { group: 'read', id: 'guide', label: 'Style guide', files: one('style-guide.html', styleGuide), steps: ['Open the file in any browser. Print it to PDF to share it.'] },
  { group: 'read', id: 'palette', label: 'Palette', files: one('palette.json', palette), steps: ['Every colour with its name, role, HEX, RGB and HSL value.'] },
  { group: 'code', id: 'css', label: 'CSS variables', files: one('variables.css', cssVars), steps: ['Load it before your own CSS. Use a value like this: color: var(--color-primary).'] },
  { group: 'code', id: 'scss', label: 'SCSS', files: one('_variables.scss', scss), steps: ['Put it with your Sass files and add: @use "variables" as *;', 'Set text with @include text("body");'] },
  { group: 'code', id: 'components', label: 'Components', files: one('components.css', componentsCss), steps: ['Load variables.css first, then this file.', 'Use the classes: btn, card, field, container and one class per text style.'] },
  { group: 'code', id: 'tailwind', label: 'Tailwind v4', files: one('theme.css', tailwind), steps: ['Use it as your main CSS file. The classes follow: bg-primary, text-display, rounded-md.'] },
  { group: 'code', id: 'tailwind3', label: 'Tailwind v3', files: one('tailwind.config.js', tailwindConfig), steps: ['Replace the config in your project root, or copy the extend part into yours.'] },
  { group: 'code', id: 'json', label: 'JSON tokens', files: one('design-tokens.json', tokensJson), steps: ['The W3C design token format. Style Dictionary and most token tools read it.'] },
  { group: 'code', id: 'react', label: 'React', files: one('theme.jsx', reactTheme), steps: ['Save it in your project and wrap your app in <Theme>.', 'Then use <Button>, <Card>, <Field> and <Text name="display">.'] },
  { group: 'code', id: 'next', label: 'Next.js', files: nextFiles, steps: ['Unzip it into your project. It fills app/globals.css, app/fonts.js, app/layout.jsx and app/page.jsx.', 'If you already have a layout, copy only the two import lines and the className.'], notes: ['If Next.js says a font has no such weight, delete that weight in app/fonts.js.'] },
  { group: 'code', id: 'html', label: 'HTML, CSS, JS', files: htmlFiles, steps: ['Unzip and open index.html. It is a small starter page in this style.'] },
  { group: 'design', id: 'figma', label: 'Figma variables', files: one('figma-variables.json', figmaVariables), steps: ['In Figma, open the Variables view and create a new collection.', 'Drag this file in. Colours, sizes, font names, weights, spacing and corners become variables. No plugin needed.', 'To update it later, right-click the mode and choose Import mode.'], notes: ['Figma cannot import text styles, shadows or gradients this way. Use the Tokens Studio file for those.'] },
  { group: 'design', id: 'studio', label: 'Tokens Studio', files: one('tokens-studio.json', tokensStudio), steps: ['Install the free plugin Tokens Studio for Figma and open it.', 'Select a token set, switch to the JSON view at the top right, paste this and save at the bottom.', 'Choose Export to Figma in the plugin to turn the tokens into variables, text styles and effect styles.'], notes: ['This uses the plugin’s default “legacy” token format. If yours is set to W3C DTCG, switch it under Settings first.'] },
  { group: 'build', id: 'webflow', label: 'Webflow', files: (s) => [{ name: 'webflow-head-code.html', text: `${linkTag(s)}<style>\n${allCss(s)}</style>\n` }], steps: ['Open Site settings, then Custom code, and paste this into the Head code box. Save and publish.', 'In the Designer, give elements the classes btn, card, field, container or a text style name such as display.', 'To get native Webflow variables, create them in the Variables panel, or paste variables.css into the third-party app Variable Importer.'], notes: ['Webflow has no built-in file import for variables. Custom code needs a paid Site plan or Workspace and shows on the published site, not on the canvas.'] },
  { group: 'build', id: 'framer', label: 'Framer', files: one('StyleTokens.tsx', framerFile), steps: ['Open Assets, then Code, create a new component and replace its content with this file.', 'Drop StyleTokens once on each page, or in a layout template. Your code can now use var(--color-primary).', 'For the visual editor, add the colours and text styles by hand under Assets, Styles. The values are in style-guide.html.'], notes: ['Framer has no file import for colour or text styles, so the last step is manual.'] },
  { group: 'build', id: 'wordpress', label: 'WordPress', files: one('theme.json', wordpressTheme), steps: ['For a block theme: put this in the root folder of your child theme. The colours, fonts and sizes appear in the Site Editor.', 'For a classic theme: open Appearance, Customize, Additional CSS and paste the CSS variables format instead.'], notes: ['Needs WordPress 6.6 or newer. If your theme already has a theme.json, merge the settings part.'] },
  { group: 'build', id: 'shopify', label: 'Shopify', files: (s) => [{ name: 'design-tokens.liquid', text: `{% comment %} ${head(s).replace(/%\}/g, '')} {% endcomment %}\n${linkTag(s)}<style>\n${allCss(s)}</style>\n` }], steps: ['Duplicate the theme. Choose Edit code and add this as snippets/design-tokens.liquid.', 'In layout/theme.liquid, add {% render "design-tokens" %} just before </head>.', 'Use the classes and variables in your sections.'] },
  { group: 'build', id: 'wix', label: 'Wix', files: one('global.css', allCss), steps: ['In Wix Studio, turn on code, open global.css and paste this in.', 'Give elements a custom class such as btn or card in the Inspector.', 'In the classic Wix editor, custom CSS is not available. Open Site Design and type in the HEX values from the palette.'] },
].map((f) => ({ notes: [], ...f }));
export const formatFiles = (s, id, o) => FORMATS.find((f) => f.id === id).files(s, o);

// Nothing is offered for download before it passes this.
export function checkFile(name, text) {
  if (typeof text !== 'string') return text?.size === 0 || text?.byteLength === 0 ? `${name} is empty.` : '';
  if (!text.trim()) return `${name} is empty.`;
  if (/\.json$/.test(name)) { try { JSON.parse(text); } catch { return `${name} is not valid JSON.`; } return ''; }
  if (/\.(css|scss)$/.test(name)) { const plain = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^)]*\)/g, ''); if (plain.split('{').length !== plain.split('}').length) return `${name} has a missing bracket.`; if (/:\s*(undefined|NaN|null|\[object)/.test(plain)) return `${name} has a value that could not be read.`; }
  return '';
}
