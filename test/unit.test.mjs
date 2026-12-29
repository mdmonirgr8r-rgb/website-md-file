import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { transform } from 'esbuild';
import { changes, cssEase, curveAt, CURVES, gsapEase, nameMotion, readSamples, readTransform } from '../src/shared/motion.js';
import { contrast, colourName, hex, loadColourNames, parseColour } from '../src/shared/colour.js';
import { printCss, printHtml, splitDecls, withFilm, withPlaceholders } from '../src/shared/markup.js';
import { motionCss, motionFacts, motionGsap, motionReact } from '../src/shared/motioncode.js';
import { builderTargets, codeTargets, partPrompt, forMotion, forPart, motionPrompt, TARGETS } from '../src/shared/targets.js';
import { categoriesOf, checkOf, stepsOf, learnLinks, proofOf, searchLinks, searchMotions, standard } from '../src/shared/motionkit.js';
import { examplesFor, similarParts } from '../src/shared/examples.js';
import { pageHtml, pagePrompt } from '../src/shared/sitekit.js';
import { PROMPT_FOR, aimAt } from '../src/shared/promptfor.js';
import { makeZip } from '../src/shared/zip.js';
import { checkFile } from '../src/shared/exports.js';
import { storyLines, storyOf, TH, TW } from '../src/shared/story.js';
import { fixPrompt, GH, GW, judge, readAnswer } from '../src/shared/answer.js';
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
test('does not call an exit or a nudge an entrance', () => {
  const load = { trigger: 'load' };
  assert.equal(name({ ...load, frames: go({ transform: 'translateX(0px)' }, { transform: 'translateX(5px)' }) }), 'shift');
  assert.equal(name({ ...load, clipped: true, frames: go({ transform: 'translateY(0%)' }, { transform: 'translateY(-100%)' }) }), 'slide-out');
  assert.equal(name({ ...load, frames: go({ transform: 'translateY(-65px)' }, { transform: 'none' }) }), 'slide-down');
  assert.equal(name({ ...load, frames: [{ opacity: '0' }, { opacity: '1' }, { opacity: '1' }, { opacity: '0' }] }), 'fade-through');
  assert.equal(name({ trigger: 'loop', iterations: Infinity, easing: 'linear', frames: go({ transform: 'translate(0px)' }, { transform: 'translateX(calc(-100% - 40px))' }) }), 'marquee');
});
test('a value that never changes is not motion', () => {
  assert.equal(changes([{ opacity: '1' }, { opacity: '1' }]), false); assert.equal(changes([{ transform: 'none' }, { transform: 'translate(0px, 0%)' }]), false); assert.equal(changes([{ transform: 'none' }, { transform: 'scale(1)' }]), false);
  assert.equal(changes([{ opacity: '0' }, { opacity: '1' }]), true); assert.equal(changes([{ transform: 'none' }, { transform: 'scale(1.05)' }]), true);
});
test('finds a motion from a name, a description or a behaviour', () => {
  const first = (q) => searchMotions(q).all.slice(0, 4).map((m) => m.id);
  for (const [q, id] of [['magnetic button', 'magnetic'], ['logo ticker', 'marquee'], ['cards tilt with the mouse', 'hover-tilt'], ['text typed one letter at a time', 'typewriter'], ['background moves slower than the page', 'parallax'], ['words appear one by one', 'text-split']]) assert.ok(first(q).includes(id), `${q}: ${first(q)}`);
  assert.equal(searchMotions('zzqx').all.length, 0);
});
test('search links are real addresses and carry the words', () => {
  const m = standard('marquee'); for (const l of searchLinks('logo marquee', m)) { assert.match(l.url, /^https:\/\//); new URL(l.url); assert.ok(/logo/i.test(decodeURIComponent(l.url)), l.url); }
  for (const l of learnLinks(m)) assert.match(l.url, /^https:\/\//);
});
test('a looked-up motion never claims to come from the site', () => { const m = standard('magnetic'); assert.equal(proofOf(m).level, 'none'); assert.ok(categoriesOf(m).includes('Magnetic cursor')); });
test('zip files open, and keep names and words', async () => {
  const words = 'Ünïcode ✓ \n'.repeat(400), bytes = new Uint8Array(await (await makeZip([{ name: 'a/DESIGN.md', text: words }, { name: 'b.json', text: '{}' }])).arrayBuffer());
  assert.deepEqual([...bytes.slice(0, 4)], [0x50, 0x4b, 3, 4]); const end = bytes.length - 22, v = new DataView(bytes.buffer); assert.equal(v.getUint32(end, true), 0x06054b50); assert.equal(v.getUint16(end + 10, true), 2);
});
test('a broken file is caught before it is offered', () => { assert.match(checkFile('a.json', '{'), /not valid JSON/); assert.equal(checkFile('a.json', '{}'), ''); assert.match(checkFile('a.css', 'a{color:undefined}'), /could not be read/); assert.match(checkFile('a.css', 'a{'), /bracket/); assert.match(checkFile('b.md', ' '), /empty/); });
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
test('text that passes through its mask is not called a reveal', () => {
  const f = (a, z) => nameMotion({ frames: [{ transform: a }, { transform: z }], pieces: 3, clipped: true, text: true, duration: 900, trigger: 'load' }).id;
  assert.equal(f('translate(0px, 100%)', 'none'), 'text-mask'); assert.equal(f('translate(0px, 100%)', 'translate(0px, -100%)'), 'shift'); assert.equal(f('none', 'translate(0px, -100%)'), 'slide-out');
});
test('every colour notation a browser can report is understood', () => {
  const near = (text, want, a = 1) => { const c = parseColour(text); assert.ok(c, text); ['r', 'g', 'b'].forEach((k, i) => assert.ok(Math.abs(c[k] - want[i]) <= 2, `${text}: ${c[k]} for ${want[i]}`)); assert.ok(Math.abs(c.a - a) < 0.01, text); };
  near('lch(100 0 0 / 0.137)', [255, 255, 255], 0.137); near('lch(54.29 106.84 40.86)', [255, 0, 0]); near('hsl(210 50% 40%)', [51, 102, 153]); near('hsla(0, 100%, 50%, 0.5)', [255, 0, 0], 0.5); near('hwb(120 0% 0%)', [0, 255, 0]); near('color(display-p3 1 1 1)', [255, 255, 255]); near('color(srgb 0.2 0.4 0.6 / 0.5)', [51, 102, 153], 0.5); near('transparent', [0, 0, 0], 0);
  assert.equal(parseColour('nonsense'), null);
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
    for (const [t] of [...codeTargets(m), ...builderTargets(m)]) { const o = forMotion(m, t); assert.ok(o.code.trim() && o.steps.length, `${m.id} ${t}`); assert.ok(!/undefined|NaN|\[object/.test(o.code), `${m.id} ${t}: ${o.code}`); }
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

// ---- 0.3: scenes, steps, examples and whole pages
const scene = (more = {}) => ({ id: 'webgl-scene', name: '3D scene', aka: ['WebGL scene'], says: 'A picture the graphics card draws live.', find: 'webgl hero', trigger: 'loop', source: 'Scene', frames: [], iterations: -1, ref: 'c1', sel: '#world', scene: { engine: 'three.js r178', w: 1280, h: 800, fixed: true, over: false, behind: true, length: 0, palette: Array.from({ length: 24 }, (_, i) => `#0000${(16 + i).toString(16)}`), moves: 'right', ...more } });
const rise = { id: 'fade-up', name: 'Fade up', aka: [], says: 'It fades in while it moves up.', trigger: 'view', source: 'CSS', sure: 'sure', frames: [{ opacity: '0', transform: 'translateY(40px)' }, { opacity: '1', transform: 'none' }], duration: 700, delay: 0, easing: 'ease-out', stagger: 100, iterations: 1, on: 'Low lamps', what: 'card', ref: 'm1', sel: '.card' };
const box = (name) => ({ ...part, name, families: [], css: [{ selector: `.${name}`, conds: [], css: 'background: #111111' }], tree: { tag: 'section', attrs: { class: name }, kids: ['Words'] } });

test('says where a motion starts, what happens between, and where it ends', () => {
  const s = stepsOf(rise); assert.deepEqual(s.map((x) => x.name), ['Start', 'Halfway', 'End', 'Next item']); assert.match(s[0].text, /Invisible, 40px lower/); assert.match(s[2].text, /Fully visible/); assert.equal(s[2].at, '700ms');
  assert.match(checkOf(rise), /700ms/); assert.ok(checkOf(scene()).length > 20);
});
test('a drawn scene comes with its film colours, in every format, and always as valid code', async () => {
  const m = scene(); assert.deepEqual(categoriesOf(m).slice(0, 1), ['3D motion']); assert.match(proofOf(m).text, /film/i);
  for (const t of ['css', 'js', 'react', 'page', 'webflow', 'wordpress', 'framer', 'wix', 'shopify']) { const o = forMotion(m, t); assert.ok(o.code.length > 200, t); assert.doesNotMatch(o.code, /COLOURS_HERE|undefined|NaN/, t); }
  assert.match(forMotion(m, 'page').code, /#000010 #000011/); await transform(forMotion(m, 'react').code, { loader: 'jsx' });
  const p = motionPrompt(m); assert.match(p, /three\.js r178/); assert.match(p, /storyboard/); assert.match(motionPrompt(scene({ moves: 'scroll' })), /Scrolling drives it/);
});
test('two sections with a scene can share one page', async () => {
  const code = ['one', 'two'].map((n) => forPart({ name: n, colours: [], fonts: [] }, box(n), 'html', { keep: true, scene: scene() }).code); assert.match(code[0], /class="one-scene"/); assert.match(code[1], /class="two-scene"/); assert.match(code[0], /\.one-scene-box > \.one \{\n {2}background: none/);
  const js = code.map((c) => c.match(/<script>\n([\s\S]*?)<\/script>/)[1]).join('\n'); await transform(js, { loader: 'js' }); assert.doesNotMatch(js, /querySelector\("\.scene"\)/);
});
test('every known motion and section has live examples, and every link is a real address', () => {
  for (const id of ['webgl-scene', 'canvas-scene', 'video-loop', 'fade-up', 'marquee', 'lift', 'text-split', 'parallax']) { const l = examplesFor({ id, trigger: 'view' }); assert.ok(l.length, id); for (const x of l) assert.match(new URL(x.url).protocol, /https:/); }
  for (const kind of ['hero', 'pricing', 'faq', 'bento', 'testimonials', 'footer', 'section']) { const { picks, searches } = similarParts({ id: kind, name: kind, find: kind, data: {} }); assert.ok(picks.length + searches.length > 1, kind); for (const x of [...picks, ...searches]) assert.match(new URL(x.url).protocol, /https:/); }
});
test('one prompt and one file hold the whole page', () => {
  const sheet = { site: 'Lamps', host: 'lamps.test', summary: 'A dark page.', scale: [], layout: { width: 1120, section: 110 }, unit: 4, radius: [], rules: { yes: [], no: [] }, cards: [], inputs: [], colours: [{ token: 'background', hex: '#12061f', name: 'Crow', role: 'Page background', share: 1 }], type: [], fonts: [], shape: {}, radii: [], shadows: [], buttons: [], motion: [], dos: [], donts: [], sections: [{ id: 'hero', name: 'Hero section', title: 'Things that glow', h: 800, bg: '', moves: [scene()] }, { id: 'bento', name: 'Bento grid', title: 'Three ways', h: 600, bg: 'rgb(255, 255, 255)', moves: [scene(), rise] }] };
  let text; try { text = pagePrompt(sheet); } catch (e) { assert.fail(`${e.message} ${e.stack.split('\n')[1]}`); }
  assert.match(text, /1\. Hero section, about “Things that glow”/); assert.match(text, /2\. Bento grid.*background #ffffff/); assert.match(text, /Fade up on “Low lamps”\. .*Starts invisible, 40px lower\. Ends fully visible\. Takes 700ms, ease-out\. 100ms between items\./); assert.equal(text.match(/three\.js/g).length, 1); assert.doesNotMatch(text, /undefined|NaN|—/);
  const html = pageHtml(sheet, [{ item: { name: 'Hero section', motion: [scene()] }, lifted: box('hero') }, { item: { name: 'Bento grid', motion: [rise] }, lifted: box('bento') }], { keep: true }); assert.match(html, /^<!doctype html>/); assert.ok(html.indexOf('1. Hero section') < html.indexOf('2. Bento grid')); assert.match(html, /class="hero-scene"/); assert.match(html, /background: #12061f/);
});
test('a prompt can be aimed at one tool, and Figma gets its own settings', () => {
  for (const [id, label] of PROMPT_FOR) { const t = aimAt('Do this.', id); id === 'any' ? assert.equal(t, 'Do this.') : assert.match(t, new RegExp(`^Do this\\.\\n\\nWhere it goes: ${label}\\n- `)); assert.doesNotMatch(t, /undefined|—/); }
  const f = forMotion({ ...rise, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }, 'figma').code; assert.match(f, /Frame Start\n- Invisible, 40px lower[\s\S]+Frame End\n- Fully visible[\s\S]+Custom bezier, 0\.22, 1, 0\.36, 1\n- Duration: 700ms/);
});

// ---- 0.4: what happens in a film, and the test of an answer
const dots = (paint, w = TW, h = TH) => { const o = new Uint8ClampedArray(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) o.set([...paint(x, y), 255], (y * w + x) * 4); return o; };
test('a film is told as cuts, slides and stillness, with times', () => {
  const film = [], stripes = (off, a, b) => dots((x) => ((Math.floor((x + off) / 6) % 2) ? a : b)); for (let i = 0; i < 40; i++) film.push({ t: i * 100, px: i < 20 ? stripes(i, [230, 220, 210], [120, 90, 70]) : dots(() => [30, 20, 60]) });
  const s = storyOf(film, 4000); assert.equal(s.length, 2); assert.match(s[0].text, /slides to the left/); assert.deepEqual([s[0].from, s[0].to, s[1].from, s[1].to, s[1].cut], [0, 2000, 2000, 4000, true]); assert.match(s[1].text, /stands still/); assert.deepEqual(s[1].colours, ['#1e143c']);
  assert.match(storyLines(s)[1], /^2\.0s to 4\.0s: Cut to a new picture\. The picture stands still\. Main colours #1e143c\.$/); assert.deepEqual(storyOf(film.slice(0, 3), 300), []); assert.deepEqual(storyLines(undefined), []);
});
test('an answer of an AI tool becomes one page, or says why not', () => {
  const three = readAnswer('Sure!\n```html\n<div class="a"></div>\n```\n```css\n.a { color: red }\n```\n```js\nlet a = "$&";\n```').html; assert.match(three, /<style>\n\.a \{ color: red \}\n<\/style>[\s\S]+<div class="a">[\s\S]+<script>\nlet a = "\$&";/);
  const whole = '<!doctype html><html><head><title>x</title></head><body><p>y</p></body></html>'; assert.equal(readAnswer(whole).html, whole); assert.equal(readAnswer('```html\n' + whole).html, whole, 'also when the last fence is missing');
  assert.match(readAnswer('```jsx\nexport default function A() { return <div className="a" /> }\n```').error, /React code/); assert.match(readAnswer('I cannot do that.').error, /no HTML/); assert.match(readAnswer('  ').error, /Paste the answer/);
});
test('the comparison knows the same from the different, and says where', () => {
  const flat = (c) => { const o = new Float32Array(GW * GH * 3); for (let i = 0; i < o.length; i++) o[i] = c[i % 3]; return o; }, film = [[240, 230, 220], [40, 30, 20], [200, 120, 60]].map(flat), grey = film.map(() => flat([136, 136, 136]));
  const same = judge(film, film); assert.equal(same.alike, 100); assert.deepEqual(same.moves, [true, true]); assert.deepEqual(same.zones, []);
  const part = judge(film, [film[0], film[0], film[0]]).alike, other = judge(film, [[0, 0, 255], [0, 255, 0], [0, 0, 255]].map(flat)).alike; assert.ok(part > other * 2 && part < 60, `${part} ${other}`);
  const off = judge(film, grey); assert.ok(off.alike < 60, `${off.alike}`); assert.deepEqual(off.moves, [true, false]); assert.match(off.zones[0]?.place || 'Top left', /^(Top|Middle|Bottom) (left|centre|right)$/);
  const say = fixPrompt({ errors: ['x is not defined'], moves: false, wantMove: true, alike: 28, zones: [{ place: 'Top left', want: '#ffffff', have: '#000000' }], story: ['0.0s to 1.0s: It zooms in.'], name: 'Looping video' }); for (const re of [/x is not defined/, /Nothing moves/, /28%/, /Top left: the original is #ffffff/, /second by second\n- 0\.0s/]) assert.match(say, re); assert.doesNotMatch(say, /undefined\n|—/); assert.match(fixPrompt({ empty: true, moves: true, alike: 97, name: 'A' }), /video tag, but there is no video file/);
});
test('a video tag gets its file, or an honest name to fill in', () => {
  const v = (attrs, box = [600, 300]) => ({ tag: 'video', cls: 'v', attrs, box, kids: [] }), tree = { tag: 'div', cls: 'a', attrs: {}, kids: [v({ src: 'blob:https://a.b/1', autoplay: '' }), v({ src: 'https://a.b/small.mp4' }, [60, 30])] };
  const own = withFilm(tree, 'film.mp4', false).kids; assert.equal(own[0].attrs.src, 'film.mp4'); assert.equal(own[1].attrs.src, 'https://a.b/small.mp4'); const none = withFilm(tree, '', false).kids; assert.equal(none[0].attrs.src, 'your-film.mp4'); assert.equal(tree.kids[0].attrs.src, 'blob:https://a.b/1', 'the original stays as it was');
});
