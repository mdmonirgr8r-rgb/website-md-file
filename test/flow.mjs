// The whole road a person takes, in a real Chromium: select, look, record, save, find again, download. Build first: npm run build
import test, { after, before } from 'node:test'; import assert from 'node:assert/strict'; import { execFileSync } from 'node:child_process'; import { mkdtemp, readFile, rm } from 'node:fs/promises'; import os from 'node:os'; import path from 'node:path';
import { open, serve } from './harness.mjs';
let site, dir; const open_ = [];
before(async () => { site = await serve(); dir = await mkdtemp(path.join(os.tmpdir(), 'whatsit-')); });
after(async () => { await Promise.all(open_.map((x) => x.ctx.close())); site?.close(); await rm(dir, { recursive: true, force: true }); });

// A fresh browser with a page and the panel beside it. Every test ends by asking whether anything went wrong in the console.
async function start(file, { first = false } = {}) {
  const x = await open(), bad = []; open_.push(x); x.ctx.setDefaultTimeout(9000); const p = await x.ctx.newPage(); await p.goto(`${site.url}/${file}`); const ui = await x.panel(file, (t) => bad.push(t)); await p.bringToFront();
  if (!first) await ui.getByRole('button', { name: 'Got it' }).click(); await ui.waitForSelector(first ? '.how' : '.tag-style', { timeout: 20000 });
  const spot = async (sel, dx = 6, dy = 6) => { await p.evaluate((q) => document.querySelector(q).scrollIntoView({ block: 'center', behavior: 'instant' }), sel); await p.waitForTimeout(150); const r = await p.evaluate((q) => { const b = document.querySelector(q).getBoundingClientRect(); return [b.x, b.y]; }, sel); return [r[0] + dx, r[1] + dy]; };
  const press = async (sel, dx, dy) => { await p.waitForTimeout(200); const at = await spot(sel, dx, dy); await p.mouse.move(...at); await p.waitForTimeout(120); await p.mouse.click(...at); };
  const select = async (sel, dx, dy) => { await ui.getByRole('button', { name: 'Select element' }).click(); await press(sel, dx, dy); await ui.waitForSelector('.tag h1'); };
  const get = async (page, button) => { const [d] = await Promise.all([page.waitForEvent('download'), button.click()]), to = path.join(dir, `${Math.random()}-${d.suggestedFilename()}`); await d.saveAs(to); return { name: d.suggestedFilename(), to }; };
  const library = async () => { const lib = await x.ctx.newPage(); lib.on('pageerror', (e) => bad.push(e.stack)); lib.on('console', (m) => m.type() === 'error' && bad.push(m.text())); await lib.goto(`chrome-extension://${x.id}/library.html`); await lib.waitForSelector('.side'); return lib; };
  return { x, p, ui, bad, spot, press, select, get, library, name: () => ui.locator('.tag h1').innerText() };
}
const names = (zip) => execFileSync('unzip', ['-Z1', zip]).toString().trim().split('\n'), tested = (zip) => assert.match(execFileSync('unzip', ['-t', zip]).toString(), /No errors detected/);
const inside = (zip, name) => execFileSync('unzip', ['-p', zip, name]).toString();

test('first run explains the tools, once', { timeout: 40000 }, async () => {
  const s = await start('known.html', { first: true }); assert.equal(await s.ui.locator('.how li').count(), 11); await s.ui.getByRole('button', { name: 'Got it' }).click(); await s.ui.waitForSelector('.tag-style', { timeout: 20000 });
  await s.ui.reload(); await s.ui.waitForSelector('.tag-style', { timeout: 20000 }); assert.equal(await s.ui.locator('.how').count(), 0); assert.deepEqual(s.bad, []);
});

test('select an element, then move out, in, to the container and the section', { timeout: 60000 }, async () => {
  const s = await start('known.html'); await s.select('.card h3', 4, 4); const first = await s.name();
  for (const [to, want] of [['Section', 'Card grid'], ['Child', 'Card']]) { await s.ui.locator('.move').getByRole('button', { name: to }).click(); await s.ui.waitForFunction((w) => document.querySelector('.tag h1')?.textContent === w, want); }
  assert.ok(first); assert.equal(await s.ui.locator('.move').getByRole('button', { name: 'Parent' }).isDisabled(), false);
  const pic = await s.get(s.ui, s.ui.getByRole('button', { name: 'Download picture' })); assert.match(pic.name, /\.png$/); assert.equal((await readFile(pic.to)).subarray(1, 4).toString(), 'PNG');
  // Taking a whole section straight from the bar on the page.
  await s.ui.getByRole('button', { name: 'Back', exact: true }).click(); await s.ui.getByRole('button', { name: 'Select element' }).click(); await s.p.waitForTimeout(250); await s.p.evaluate(() => document.querySelector('[data-whatsit]')); await s.p.keyboard.press('Escape'); await s.ui.waitForSelector('.acts-more'); assert.equal(await s.ui.locator('.busy').count(), 0);
  assert.deepEqual(s.bad, []);
});

test('focus point reads one pixel and its layers, and is not a selection', { timeout: 40000 }, async () => {
  const s = await start('known.html'); await s.ui.getByRole('button', { name: 'Focus point' }).click(); await s.press('.hero a, .hero button', 14, 12); await s.ui.waitForSelector('.spot-codes');
  assert.match(await s.ui.locator('.spot-codes').innerText(), /#e85d04/i); assert.ok(await s.ui.locator('main .row').count() >= 1); assert.equal(await s.ui.locator('footer.save').count(), 0);
  await s.ui.locator('main .row').first().click(); await s.ui.waitForSelector('.move'); assert.deepEqual(s.bad, []);
});

test('the motion preview plays the real element and obeys its buttons', { timeout: 40000 }, async () => {
  const s = await start('known.html'); await s.ui.getByRole('tab', { name: /Motion/ }).click(); await s.ui.locator('.row', { hasText: 'Marquee' }).first().click(); await s.ui.waitForSelector('.player iframe'); await s.ui.waitForTimeout(900);
  const frame = s.ui.frames().find((f) => f.url().includes('preview.html')), state = () => frame.evaluate(() => document.getAnimations().map((a) => Math.round(a.currentTime))); assert.match(await frame.evaluate(() => document.body.textContent), /Ridge/);
  const t1 = await state(); await s.ui.waitForTimeout(250); const t2 = await state(); assert.ok(t2[0] > t1[0], `${t1} then ${t2}`);
  await s.ui.getByRole('button', { name: 'Pause' }).click(); await s.ui.waitForTimeout(120); const t3 = await state(); await s.ui.waitForTimeout(250); assert.deepEqual(await state(), t3);
  await s.ui.getByRole('button', { name: 'Reset' }).click(); await s.ui.waitForTimeout(120); assert.equal((await state()).length, 0); await s.ui.getByRole('button', { name: 'Replay' }).click(); await s.ui.waitForTimeout(300); assert.ok((await state())[0] < 900);
  assert.match(await s.ui.locator('.table').innerText(), /18s/); assert.match(await s.ui.locator('main').innerText(), /Similar work to learn from/);
  const css = await s.get(s.ui, s.ui.locator('.take-bar').first().getByRole('button', { name: 'Download' })); assert.equal(css.name, 'marquee.css'); assert.match(await readFile(css.to, 'utf8'), /@keyframes/); assert.deepEqual(s.bad, []);
});

test('record a hover, pause it, save it, and find it after a restart of the page', { timeout: 60000 }, async () => {
  const s = await start('known.html'), { ui, p } = s; await ui.getByRole('button', { name: 'Record motion' }).click(); assert.match(await ui.locator('.flow').innerText(), /Nothing is recorded until you press Start/);
  await ui.getByRole('button', { name: 'Choose the element' }).click(); await s.press('.card'); await ui.getByRole('button', { name: 'Start recording' }).waitFor(); await p.mouse.move(2, 2); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => /Recording/.test(document.querySelector('[data-whatsit]')?.shadowRoot?.textContent || '')), false);
  await ui.getByRole('button', { name: 'Start recording' }).click(); await ui.waitForSelector('.rec-now'); await p.waitForTimeout(600); const at = await s.spot('.card', 60, 40); await p.mouse.move(...at, { steps: 6 }); await p.waitForTimeout(800);
  await ui.getByRole('button', { name: 'Pause' }).click(); await ui.waitForSelector('.is-paused'); const t = await ui.locator('.rec-time').innerText(); await p.waitForTimeout(1100); assert.equal(await ui.locator('.rec-time').innerText(), t); await ui.getByRole('button', { name: 'Go on' }).click();
  await p.mouse.move(2, 2, { steps: 4 }); await p.waitForTimeout(700); await ui.getByRole('button', { name: 'Stop' }).click(); await ui.waitForSelector('.tag-recording'); assert.match(await s.name(), /Lift on hover/); assert.match(await ui.locator('.events').innerText(), /Pointer moved onto it[\s\S]*Pointer left it/);
  const lib = await s.library(); assert.equal(await lib.locator('.card').count(), 0); // not saved, so not there
  await ui.getByLabel('Name').fill('Card hover'); await ui.getByLabel('Notes').fill('for pricing'); await ui.getByRole('button', { name: 'Save' }).click(); await ui.waitForSelector('.saved');
  await lib.reload(); await lib.getByRole('link', { name: /My Motion Recordings/ }).click(); await lib.waitForSelector('.rec-list'); const row = await lib.locator('.rec-list tbody tr').first().innerText(); assert.match(row, /Card hover/); assert.match(row, /for pricing/); assert.match(row, /localhost/);
  await lib.locator('.rec-name').first().click(); await lib.waitForSelector('.player iframe'); await lib.waitForTimeout(700); const frame = lib.frames().find((f) => f.url().includes('preview.html')); assert.ok(await frame.evaluate(() => document.getAnimations().length) > 0);
  const zip = await s.get(lib, lib.getByRole('button', { name: 'Everything as zip' })); tested(zip.to); const list = names(zip.to); for (const f of ['recording.json', 'replay.html']) assert.ok(list.includes(f), f); const r = JSON.parse(inside(zip.to, 'recording.json')); assert.equal(r.name, 'Card hover'); assert.ok(r.lengthMs > 1000);
  assert.deepEqual(s.bad, []);
});

test('an empty recording says so and saves nothing', { timeout: 40000 }, async () => {
  const s = await start('known.html'); await s.ui.getByRole('button', { name: 'Record motion' }).click(); await s.ui.getByRole('button', { name: 'Choose the element' }).click(); await s.press('footer, .faq'); await s.ui.getByRole('button', { name: 'Start recording' }).waitFor(); await s.p.mouse.move(2, 2); await s.p.waitForTimeout(500);
  await s.ui.getByRole('button', { name: 'Start recording' }).click(); await s.ui.waitForSelector('.rec-now'); await s.p.waitForTimeout(500); await s.ui.getByRole('button', { name: 'Stop' }).click(); await s.ui.waitForSelector('text=Nothing changed in the last try'); assert.equal(await s.ui.locator('.tag-recording').count(), 0); assert.deepEqual(s.bad, []);
});

test('reloads a page to measure an entrance', { timeout: 40000 }, async () => {
  const s = await start('entrance.html'); await s.ui.getByRole('tab', { name: /Motion/ }).click(); await s.ui.locator('.row', { hasText: /Fade up/ }).first().click(); await s.ui.getByRole('button', { name: 'Record it' }).click(); await s.ui.getByRole('button', { name: /Reload the page/ }).click();
  await s.ui.waitForSelector('.tag-recording', { timeout: 20000 }); assert.match(await s.name(), /Fade up/); assert.match(await s.ui.locator('.table').innerText(), /700ms/); assert.deepEqual(s.bad, []);
});

test('design pack and full page picture are whole files', { timeout: 60000 }, async () => {
  const s = await start('known.html'), pack = await s.get(s.ui, s.ui.getByRole('button', { name: 'Download pack' })); tested(pack.to); const list = names(pack.to);
  for (const f of ['DESIGN.md', 'README.md', 'tokens/design-tokens.json', 'tokens/variables.css', 'tokens/tailwind.config.js']) assert.ok(list.includes(`design-pack/${f}`), f); for (const d of ['components', 'animations', 'assets', 'screenshots']) assert.ok(list.some((n) => n.startsWith(`design-pack/${d}/`)), d);
  assert.ok(JSON.parse(inside(pack.to, 'design-pack/tokens/design-tokens.json')));
  await s.ui.getByRole('button', { name: 'Full page' }).click(); await s.ui.waitForSelector('.page-shot img', { timeout: 30000 }); const pic = await s.get(s.ui, s.ui.getByRole('button', { name: 'Download the picture' })), b = await readFile(pic.to), page = await s.p.evaluate(() => [innerWidth, document.documentElement.scrollHeight]); assert.equal(b.readUInt32BE(16), page[0]); assert.ok(Math.abs(b.readUInt32BE(20) - page[1]) <= 2, `${b.readUInt32BE(20)} for ${page[1]}`);
  assert.deepEqual(s.bad, []);
});

test('library: folders, notes, search, back up, delete and undo', { timeout: 60000 }, async () => {
  const s = await start('known.html'), { ui } = s; for (const [sel, name, dx, dy] of [['.card', 'Card', 6, 6], ['.glass', 'Glass card', 60, 20]]) { await s.select(sel, dx, dy); assert.equal(await s.name(), name); await ui.getByRole('button', { name: 'Save', exact: true }).click(); await ui.waitForSelector('.saved'); }
  const lib = await s.library(), cards = async (n) => { await lib.waitForFunction((k) => document.querySelectorAll('.card').length === k, n); }; await cards(2); const all = () => lib.getByRole('link', { name: /Everything/ }).click();
  await lib.getByRole('button', { name: 'New folder' }).click(); await lib.keyboard.type('Client work'); await lib.keyboard.press('Enter'); await lib.waitForSelector('nav >> text=Client work');
  await all(); await lib.locator('.card', { hasText: 'Glass card' }).first().click(); await lib.waitForSelector('.detail-wide'); assert.match(await lib.locator('.item-bar').innerText(), /localhost/); await lib.locator('.item-bar select').selectOption({ label: 'Client work' }); await lib.getByLabel('Note').fill('for the pricing page'); await lib.waitForTimeout(700);
  await lib.reload(); await lib.waitForSelector('.detail-wide'); assert.equal(await lib.getByLabel('Note').inputValue(), 'for the pricing page');
  await lib.getByRole('button', { name: 'Rename' }).first().click(); await lib.locator('.item-bar input').fill('Frosted box'); await lib.keyboard.press('Enter'); await lib.waitForSelector('.tag h1 >> text=Frosted box');
  await lib.locator('nav').getByRole('link', { name: /Client work/ }).click(); await cards(1); await all(); await lib.getByLabel('Search your library').fill('pricing page'); await cards(1); await lib.getByLabel('Search your library').fill(''); await cards(2);
  await lib.getByRole('link', { name: /Components/ }).click(); await cards(2); await all();
  const zip = await s.get(lib, lib.getByRole('button', { name: /as zip/ })); tested(zip.to); const file = await s.get(lib, lib.getByRole('button', { name: 'Back up' })); assert.equal(JSON.parse(await readFile(file.to, 'utf8')).items.length, 2);
  await lib.locator('.card', { hasText: 'Frosted box' }).first().click(); await lib.waitForSelector('.detail-wide'); await lib.locator('.item-bar').getByRole('button', { name: 'Delete' }).click(); await cards(1); await lib.getByRole('button', { name: 'Undo' }).click(); await cards(2); assert.deepEqual(s.bad, []);
});

// ---- 0.3: the motion itself in the panel
test('a selected section plays its scene, step by step, and hands it over', { timeout: 80000 }, async () => {
  const x = await open(), bad = []; open_.push(x); x.ctx.setDefaultTimeout(12000); const p = await x.ctx.newPage(); await p.goto(`${site.url}/scene.html`); await x.click(p); const ui = await x.panel('scene.html', (t) => bad.push(t)); await p.bringToFront(); await ui.getByRole('button', { name: 'Got it' }).click(); await ui.waitForSelector('.plan');
  const get = async (b) => { const [d] = await Promise.all([ui.waitForEvent('download'), b.click()]), to = path.join(dir, `${Math.random()}-${d.suggestedFilename()}`); await d.saveAs(to); return { name: d.suggestedFilename(), to }; };
  await ui.locator('.plan button').first().click(); await ui.waitForSelector('.player-film'); assert.equal(await ui.locator('.tag h1').innerText(), 'Hero with a 3D scene'); assert.doesNotMatch(await ui.locator('main').innerText(), /Search for\n/);
  assert.doesNotMatch(await ui.locator('.player-film .player-note').innerText(), /two pictures/, 'smooth after the click on the icon'); assert.equal(await ui.locator('.player-film .strip button').count(), 6);
  const board = await get(ui.locator('.film-take').getByRole('button', { name: 'Storyboard' })); assert.ok((await readFile(board.to)).length > 20000); const film = await get(ui.locator('.film-take').getByRole('button', { name: 'Video' })); assert.equal((await readFile(film.to)).subarray(0, 4).toString('hex'), '1a45dfa3');
  assert.match(await ui.locator('main').innerText(), /How to tell it works/); assert.ok(await ui.locator('main a[href^="https:"]').count() > 8);
  const [test_] = await Promise.all([x.ctx.waitForEvent('page'), ui.getByRole('button', { name: 'Open and test it' }).click()]); await test_.waitForFunction(() => /It moves, but it does not look like/.test(document.querySelector('.bench-result h2')?.textContent)); assert.match(await test_.locator('.bench-result').innerText(), /cannot be copied/); await test_.getByRole('button', { name: 'Rebuild it with your AI tool' }).click(); await test_.locator('textarea').waitFor(); await test_.close(); await p.bringToFront();
  await ui.getByRole('button', { name: 'Save', exact: true }).click(); await ui.getByText(/saved/i).first().waitFor(); const lib = await x.ctx.newPage(); lib.on('pageerror', (e) => bad.push(e.stack)); await lib.goto(`chrome-extension://${x.id}/library.html`); await lib.getByText('Hero with a 3D scene').first().click(); await lib.waitForSelector('.player-film'); assert.equal(await lib.locator('.player-film .strip button').count(), 6); assert.deepEqual(bad, []);
});
// ---- 0.4: a real video, and a test that tests
const verdict = async (t) => { await t.waitForFunction(() => !/Running both|Waiting/.test(document.querySelector('.bench-result h2')?.textContent || 'Waiting'), null, { timeout: 15000 }); return (await t.locator('.bench-result').innerText()).replace(/\n+/g, ' | '); };
const testOf = async (s, page, name = 'Open and test it') => { const [t] = await Promise.all([s.x.ctx.waitForEvent('page'), page.getByRole('button', { name }).click()]); t.on('pageerror', (e) => s.bad.push(e.stack)); await t.bringToFront(); return t; };
const answer = async (t, text) => { await t.locator('textarea').fill(text); await t.getByRole('button', { name: 'Run it' }).click(); await t.waitForTimeout(300); return verdict(t); };
test('a video comes as its own file, told second by second, and the test runs it beside the code', { timeout: 80000 }, async () => {
  const s = await start('film.html'); await s.select('.viewer', 8, 8); await s.ui.waitForSelector('.player-film video', { timeout: 20000 }); assert.equal(await s.name(), 'Looping video'); assert.match(await s.ui.locator('.player-film .player-note').innerText(), /the video itself/);
  const prompt = await s.ui.locator('.take .code').last().innerText(); assert.match(prompt, /second by second[\s\S]+slides to the left[\s\S]+Cut to a new picture[\s\S]+Cut to a new picture/); assert.match(prompt, /do not answer with a video tag, a grey box/); assert.doesNotMatch(prompt, /webkit-datetime|<video/);
  await s.ui.getByRole('tab', { name: /whole component/ }).click(); await s.ui.getByRole('tab', { name: 'HTML', exact: true }).click(); const code = await s.ui.locator('.take .code').first().innerText(); assert.match(code, /<video[^>]+src="film\.webm"[^>]*>/); assert.match(code, / muted/); assert.doesNotMatch(code, /webkit|placeholder/);
  const zip = await s.get(s.ui, s.ui.getByRole('button', { name: 'Download with video' })); tested(zip.to); assert.ok(names(zip.to).includes('film.webm')); assert.equal(execFileSync('unzip', ['-p', zip.to, 'film.webm']).compare(await readFile(new URL('./fixtures/film.webm', import.meta.url))), 0, 'the very same file');
  const t = await testOf(s, s.ui), own = await verdict(t); assert.match(own, /^It works and looks like the original \| It runs without errors\. \| It moves\./); assert.ok(+own.match(/looks (\d+)%/)[1] >= 90, own); assert.deepEqual(s.bad, []); await t.close(); await s.p.bringToFront();
  await s.ui.getByRole('button', { name: 'Save', exact: true }).click(); await s.ui.getByText(/saved/i).first().waitFor(); const lib = await s.library(); await lib.getByText('Looping video').first().click(); await lib.waitForSelector('.player-film video'); await lib.waitForFunction(() => document.querySelector('.player-film video').currentTime > 0.2); assert.deepEqual(s.bad, []);
});
test('the answer of an AI tool is run, measured, and sent back with what to fix', { timeout: 80000 }, async () => {
  const s = await start('film.html'); await s.x.ctx.grantPermissions(['clipboard-read', 'clipboard-write']); await s.select('.viewer', 8, 8); await s.ui.waitForSelector('.player-film video', { timeout: 20000 }); const t = await testOf(s, s.ui, 'Test the answer'); await t.locator('textarea').waitFor();
  const grey = await answer(t, 'Here it is:\n```html\n<div style="height:100vh;background:#888"></div>\n```'); assert.match(grey, /^Nothing moves yet/); assert.ok(+grey.match(/looks (\d+)%/)[1] < 60, grey);
  await t.getByRole('button', { name: 'Copy what to fix' }).click(); const fix = await t.evaluate(() => navigator.clipboard.readText()); assert.match(fix, /Nothing moves[\s\S]+second by second[\s\S]+Cut to a new picture/);
  assert.match(await answer(t, '<video autoplay loop><source src="your-video.mp4"></video>'), /^It only plays a video file, and it has none/);
  assert.match(await answer(t, '```html\n<p>x</p><script>document.querySelector("#no").style.top = 0</script>\n```'), /^The code has an error \| .*Cannot read properties of null/);
  await t.locator('textarea').fill('```jsx\nexport default function A() { return <div className="a" /> }\n```'); await t.getByRole('button', { name: 'Run it' }).click(); assert.match(await t.getByRole('alert').innerText(), /React code/);
  await t.reload(); await t.waitForSelector('.bench-result');
});
test('copied parts look like the page they came from', { timeout: 80000 }, async () => {
  const a = await start('scene.html'), b = await start('known.html'), one = async (s, sel, at) => { await s.select(sel, at, at); await s.ui.getByRole('tab', { name: /^The whole/ }).click(); await s.ui.getByRole('tab', { name: 'HTML', exact: true }).click(); const t = await testOf(s, s.ui); return verdict(t); };
  const cards = await one(a, '.cards', 30), pill = await one(b, '.btn', 12); assert.match(cards, /^It works and looks like the original/); assert.ok(+cards.match(/looks (\d+)%/)[1] >= 95, cards); assert.match(pill, /^It runs\. Now try it with your pointer/); assert.ok(+pill.match(/looks (\d+)%/)[1] >= 88, pill); assert.deepEqual([...a.bad, ...b.bad], []);
});
test('without the click on the icon the film still comes, and says how to get a better one', { timeout: 60000 }, async () => {
  const s = await start('scene.html'); await s.ui.locator('.plan button').first().click(); await s.ui.waitForSelector('.player-film', { timeout: 15000 }); assert.match(await s.ui.locator('.player-film .player-note').innerText(), /two pictures a second\. Click the Whatsit icon/); assert.deepEqual(s.bad, []);
});
test('cards show their start, their end and what comes between', { timeout: 60000 }, async () => {
  const s = await start('scene.html'); await s.select('.cards', 30, 30); await s.ui.waitForSelector('.strip iframe'); assert.equal(await s.ui.locator('.pick button').first().innerText(), 'Staggered fade up'); assert.match(await s.ui.locator('.phases').innerText(), /Start\s+0ms\s+Invisible, 40px lower[\s\S]+End\s+700ms\s+Fully visible[\s\S]+100ms/);
  await s.ui.getByRole('tab', { name: 'The whole section' }).click(); await s.ui.locator('.take .code').first().waitFor(); assert.deepEqual(s.bad, []);
});
test('a whole page comes out as one prompt and one zip', { timeout: 60000 }, async () => {
  const s = await start('scene.html'), zip = await s.get(s.ui, s.ui.getByRole('button', { name: 'Download the code' })); tested(zip.to); const list = names(zip.to); for (const f of ['index.html', 'page-prompt.txt', 'DESIGN.md', 'README.md']) assert.ok(list.includes(f), f); assert.equal(list.filter((n) => /^sections\/.*\.jsx$/.test(n)).length, 2);
  const html = inside(zip.to, 'index.html'); assert.match(html, /hero-section-scene/); assert.match(inside(zip.to, 'page-prompt.txt'), /1\. Hero section[\s\S]+2\. Bento grid[\s\S]+Staggered fade up/); const p = await s.x.ctx.newPage(), bad = []; p.on('pageerror', (e) => bad.push(e.message)); await p.setContent(html); await p.waitForTimeout(600); assert.equal(await p.locator('section').count(), 2); assert.deepEqual([...bad, ...s.bad], []);
});
