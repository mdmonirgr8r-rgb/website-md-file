import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { transform } from 'esbuild';
import { cssEase, curveAt, CURVES, gsapEase, nameMotion, readSamples, readTransform } from '../src/shared/motion.js';
import { contrast, colourName, hex, loadColourNames, parseColour } from '../src/shared/colour.js';
import { printCss, printHtml, splitDecls, withPlaceholders } from '../src/shared/markup.js';
import { motionCss, motionFacts, motionGsap, motionReact } from '../src/shared/motioncode.js';
import { partPrompt, forMotion, forPart, motionTargets, TARGETS } from '../src/shared/targets.js';
import { fontInfo, loadGoogleFonts } from '../src/shared/sheet.js';
import { NAMES } from '../src/shared/names.js';

const data = (f) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url)));
loadGoogleFonts(data('googlefonts.json')); loadColourNames(data('colours.json'));

const name = (f) => nameMotion({ iterations: 1, trigger: 'view', duration: 600, easing: 'ease-out', ...f }).id;
const go = (a, b) => [a, b];
test('names a motion from what it does', () => {
  assert.equal(name({ frames: go({ opacity: '0', transform: 'translateY(40px)' }, { opacity: '1', transform: 'none' }) }), 'fade-up');
  assert.equal(name({ frames: go({ opacity: '0' }, { opacity: '1' }) }), 'fade-in');
  assert.equal(name({ frames: go({ opacity: '0', transform: 'scale(0.8)' }, { opacity: '1', transform: 'none' }) }), 'scale-in');
  assert.equal(name({ trigger: 'loop', iterations: Infinity, easing: 'linear', frames: go({ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }) }), 'marquee');
  assert.equal(name({ trigger: 'loop', iterations: Infinity, easing: 'linear', frames: go({ transform: 'none' }, { transform: 'rotate(360deg)' }) }), 'spin');
  assert.equal(name({ trigger: 'hover', frames: go({ transform: 'none' }, { transform: 'translateY(-6px)' }) }), 'hover-lift');
});
test('every name explains itself without jargon or dashes', () => {
  for (const [id, n] of Object.entries(NAMES)) { assert.ok(n.name && n.says?.length > 8, id); assert.ok(!/[\u2013\u2014]/.test(`${n.name}${n.says}`), id); }
});
test('reads transforms, including matrices', () => {
  const t = readTransform({ transform: 'matrix(0, 1, -1, 0, 30, -12)' }); assert.equal(Math.round(t.rotate), 90); assert.equal(t.x, 30); assert.equal(t.y, -12);
});

const play = (make, { ms = 1000, hold = 300, step = 16 } = {}) => { const out = []; for (let t = 0; t <= ms + hold * 2; t += step) out.push({ t, sy: 0, v: { opacity: 1, x: 0, y: 0, scaleX: 1, scaleY: 1, rotate: 0, rotateX: 0, rotateY: 0, blur: 0, bpx: 0, dash: 0, width: 100, height: 100, clip: '', ...make(Math.min(1, Math.max(0, (t - hold) / ms)), t) } }); return out; };
test('works out easing, time and distance from recorded frames', () => {
  for (const ms of [400, 1000, 1600]) for (const [ease, c] of Object.entries(CURVES)) {
    const f = readSamples(play((p) => { const k = curveAt(c, p); return { opacity: k, y: 48 * (1 - k) }; }, { ms }));
    assert.equal(f.easing, ease, `${ms}ms ${ease}`); assert.ok(Math.abs(f.duration - ms) <= ms * 0.05, `${ease} ${ms}ms read as ${f.duration}ms`); assert.equal(f.frames[1].opacity, '1');
    if (!/1\.56/.test(ease)) assert.equal(nameMotion(f).id, 'fade-up');
  }
});
test('an entrance that snaps to its start state first is still an entrance', () => {
  const f = readSamples(play((p, t) => (t < 300 ? {} : { opacity: curveAt(CURVES.ease, p), y: 50 * (1 - curveAt(CURVES.ease, p)) }))); assert.equal(nameMotion(f).id, 'fade-up'); assert.equal(f.duration, 1000); assert.equal(f.easing, 'ease');
  const g = readSamples(play((p, t) => (t < 300 ? {} : { opacity: curveAt(CURVES.ease, p), y: 50 * (1 - curveAt(CURVES.ease, p)) }), { hold: 283 })); assert.match(g.frames[0].transform, /translate\(0px, 50px\)/); assert.equal(g.duration, 1000);
});
test('reads a full turn as one spin, not a jump', () => {
  const f = readSamples(play((_, t) => { const a = (t / 2000) * 360; return { rotate: ((a + 180) % 360) - 180 }; }, { ms: 3400 }));
  assert.equal(f.trigger, 'loop'); assert.ok(Math.abs(f.duration - 2000) <= 50, String(f.duration)); assert.equal(nameMotion(f).id, 'spin');
});
test('tells a scroll-driven motion from a timed one', () => {
  const s = play(() => ({})).map((x, i) => ({ ...x, sy: i * 14, v: { ...x.v, y: i * -5 } })); assert.equal(readSamples(s).trigger, 'scroll');
});
test('a still element gives nothing', () => assert.equal(readSamples(play(() => ({}))), null));
test('easing survives the trip to GSAP and back', () => { for (const e of ['linear', 'cubic-bezier(0.33, 1, 0.68, 1)', 'cubic-bezier(0.16, 1, 0.3, 1)']) assert.equal(cssEase(gsapEase(e)), e); });

test('colours', () => {
  assert.equal(hex(parseColour('rgb(232, 93, 4)')), '#e85d04'); assert.equal(hex(parseColour('#fff')), '#ffffff'); assert.equal(Math.round(contrast(parseColour('#000'), parseColour('#fff'))), 21);
  assert.ok(colourName(parseColour('#0000ff')).length > 2); assert.ok(parseColour('oklch(0.7 0.1 200)'));
});
test('fonts: free, system and licensed', () => {
  assert.equal(fontInfo('Inter').licence, 'free'); assert.equal(fontInfo('Arial').licence, 'system'); assert.equal(fontInfo('Gorp Private Sans').licence, 'licensed');
});

const part = { name: 'card', size: [320, 200], frames: [], registered: [], motions: [], families: [{ stack: '"Gorp Private Sans", serif', weights: [400, 700] }],
  css: [{ selector: '.card', conds: [], css: 'color: rgb(20, 33, 61); font-family: "Gorp Private Sans", serif; background: url("data:image/svg+xml,<svg fill=\'rgb(1, 2, 3)\'>")' }, { selector: '.card:hover', conds: ['@media (hover: hover)'], css: 'color: red' }],
  tree: { tag: 'article', attrs: { class: 'card' }, kids: [{ tag: 'h3', attrs: {}, kids: ['Kestrel {ridge} & co'] }, { tag: 'img', attrs: { src: 'https://x.test/a.png', alt: 'Hill' }, kids: [], box: [300, 140] }, { tag: 'a', attrs: { href: 'https://x.test' }, kids: ['Read more'] }] } };
const item = { name: 'Card', says: 'A box.', aka: ['Tile'], motion: [], colours: ['#14213d'], fonts: [{ family: 'Inter', size: 16, weight: 400 }], found: [] };
test('prints clean CSS and leaves addresses alone', () => {
  const css = printCss(part); assert.match(css, /color: #14213d;/); assert.match(css, /fill='rgb\(1, 2, 3\)'/); assert.match(css, /@media \(hover: hover\) \{\n {2}\.card:hover/);
  assert.deepEqual(splitDecls('a: url("x;y"); b: c'), ['a: url("x;y")', 'b: c']);
});
test('neutral copy never carries the original words or pictures', () => {
  const html = printHtml(withPlaceholders(part).tree); assert.ok(!/Kestrel|x\.test|Read more/.test(html), html);
});
test('code for every platform is valid', async () => {
  for (const [t] of TARGETS) {
    if (t === 'figma') continue; const o = forPart(item, part, t, { keep: true }); assert.ok(o.code.length > 60 && o.steps.length, t);
    if (o.lang === 'jsx') { const r = await transform(o.code, { loader: 'tsx', jsx: 'automatic' }); assert.ok(r.code, t); }
    if (t === 'shopify') { const s = JSON.parse(o.code.match(/\{% schema %\}([\s\S]*?)\{% endschema %\}/)[1]); assert.ok(s.name.length <= 25 && s.presets.length === 1); const ids = s.settings.map((x) => x.id); assert.equal(new Set(ids).size, ids.length); for (const m of o.code.matchAll(/section\.settings\.(\w+)/g)) assert.ok(ids.includes(m[1]), m[1]); }
    if (t === 'wordpress') assert.match(o.code, /^<!-- wp:html -->[\s\S]*<!-- \/wp:html -->\n$/);
  }
});
test('a private font gets a free stand-in and says so', () => { const o = forPart(item, part, 'html'); assert.match(o.code, /"Gorp Private Sans", "[A-Z][\w ]+"/); assert.match(o.code, /fonts\.googleapis\.com/); assert.ok(o.notes.some((n) => /not a free font/.test(n))); });

test('motion code for every platform is valid', async () => {
  const all = [
    { trigger: 'view', iterations: 1, duration: 600, easing: 'cubic-bezier(0.33, 1, 0.68, 1)', stagger: 80, count: 4, frames: go({ opacity: '0', transform: 'translateY(40px)' }, { opacity: '1', transform: 'none' }) },
    { trigger: 'hover', iterations: 1, duration: 200, easing: 'ease', frames: go({ transform: 'none' }, { transform: 'translateY(-6px)' }) },
    { trigger: 'loop', iterations: Infinity, duration: 9000, easing: 'linear', frames: go({ transform: 'none' }, { transform: 'translateX(-50%)' }) },
    { trigger: 'scroll', iterations: 1, duration: 0, easing: 'linear', frames: go({ transform: 'translateY(60px)' }, { transform: 'translateY(-60px)' }) },
  ].map((f) => ({ ...f, ...nameMotion(f) }));
  for (const m of all) {
    assert.ok(motionFacts(m).when); await transform(motionCss(m), { loader: 'css', logLevel: 'error' }); await transform(motionGsap(m), { loader: 'js' }); await transform(motionReact(m), { loader: 'tsx', jsx: 'automatic' });
    for (const [t] of motionTargets(m)) { const o = forMotion(m, t); assert.ok(o.code.trim() && o.steps.length, `${m.id} ${t}`); assert.ok(!/undefined|NaN|\[object/.test(o.code), `${m.id} ${t}: ${o.code}`); }
  }
  assert.match(motionCss(all[0]), /prefers-reduced-motion/);
});

test('the prompt asks for the thing by its name', () => {
  const box = { name: 'Container', says: 'An invisible box.', data: {} }, part = { name: 'x', html: '', css: '' };
  const say = (item) => partPrompt(item, null).split('\n').filter(Boolean).slice(0, 2).join(' ');
  assert.equal(say({ ...box, lead: { name: 'Shimmer', says: 'A band of light sweeps across the surface.', aka: ['Shine'] } }), 'Build a container for my site with this effect: shimmer. What the effect is: A band of light sweeps across the surface. Also called: Shine.');
  assert.equal(say({ name: 'Card', lead: { name: 'Glass card', says: 'Frosted.' } }), 'Build a glass card for my site. What it is: Frosted.');
  assert.match(say({ name: 'FAQ accordion', says: 'Questions.' }), /^Build an FAQ accordion for my site\./);
});
