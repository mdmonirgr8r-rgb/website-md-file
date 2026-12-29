// Runs the built extension in a real Chromium against local pages. Build first: npm run build
import test, { after, before } from 'node:test'; import assert from 'node:assert/strict'; import { execFile } from 'node:child_process'; import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'; import { readFileSync } from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { open, serve } from './harness.mjs';
import { designMd, loadGoogleFonts, makeSheet, STYLE_FORMATS } from '../src/shared/sheet.js'; import { loadColourNames } from '../src/shared/colour.js'; import { forPart, forMotion } from '../src/shared/targets.js'; import { leadOf } from '../src/shared/lead.js';
const data = (f) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url))); loadGoogleFonts(data('googlefonts.json')); loadColourNames(data('colours.json'));

let site, a, b;
before(async () => { site = await serve(); [a, b] = await Promise.all([open(), open()]); });
after(async () => { await Promise.all([a?.ctx.close(), b?.ctx.close()]); site?.close(); });
const visit = async (x, file) => { const p = await x.ctx.newPage(); await p.goto(`${site.url}/${file}`); return p; };

test('names what is on the page', { timeout: 40000 }, async () => {
  const p = await visit(a, 'known.html'), ask = (sel) => a.send('known.html', { type: 'describe', sel });
  const want = { '.card': 'Card', '.glass': 'Glass card', '.grad': 'Gradient text', '.hero': 'Hero section', '.faq': 'FAQ accordion', '.bento': 'Bento grid', 'header.top': 'Sticky navigation bar' };
  for (const [sel, name] of Object.entries(want)) assert.equal(leadOf(await ask(sel)).name, name, sel);
  const q = await visit(a, 'lists.html'), kinds = { '#ticks': 'Checklist', '#menu': 'List', '#still': 'Logo strip', '#moving': 'Marquee', '#moving li': 'Marquee item' };
  for (const [sel, name] of Object.entries(kinds)) assert.equal(leadOf(await a.send('lists.html', { type: 'describe', sel })).name, name, sel); await q.close();
  const moves = async (sel) => (await ask(sel)).motion.map((m) => m.id);
  assert.ok((await moves('.track')).includes('marquee')); assert.ok((await moves('.skeleton')).includes('shimmer')); assert.ok((await moves('.spin')).includes('spin')); assert.ok((await moves('.card')).includes('hover-lift'));
  await p.close();
});

test('writes a DESIGN.md that passes Google\'s own checker', { timeout: 40000 }, async () => {
  const p = await visit(a, 'known.html'), sheet = makeSheet(await a.send('known.html', { type: 'scan' })), dir = await mkdtemp(path.join(os.tmpdir(), 'whatsit-'));
  try {
    assert.equal(sheet.dark, false); assert.ok(sheet.colours.some((c) => c.hex === '#e85d04')); assert.ok(sheet.colours.some((c) => c.hex === '#14213d')); assert.ok(sheet.sections.some((s) => /Hero/.test(s.name)));
    const file = path.join(dir, 'DESIGN.md'); await writeFile(file, designMd(sheet));
    const out = await new Promise((ok) => execFile(process.execPath, [new URL('../node_modules/@google/design.md/dist/index.js', import.meta.url).pathname, 'lint', file], (e, o, er) => ok(o + er)));
    const r = JSON.parse(out); assert.equal(r.summary.errors, 0, out);
    for (const [id, , , make] of STYLE_FORMATS) { const t = make(sheet, {}); assert.ok(t.length > 100 && !/undefined|NaN|\[object/.test(t), id); }
  } finally { await rm(dir, { recursive: true }); await p.close(); }
});

test('reads GSAP exactly, and the copy still moves', { timeout: 40000 }, async () => {
  const p = await visit(a, 'gsap.html'), s = await a.send('gsap.html', { type: 'scan' }), tile = s.motion.find((m) => m.source === 'GSAP' && m.stagger);
  assert.ok(tile, 'found the tiles'); assert.equal(tile.duration, 800); assert.equal(Math.round(tile.stagger), 120); assert.equal(tile.gsapEase, 'power3.out'); assert.ok(s.motion.some((m) => m.trigger === 'scroll' && m.source === 'GSAP'));
  const part = await a.send('gsap.html', { type: 'lift', sel: '.row' }), code = forPart({ name: 'Row', says: '', motion: [] }, part, 'html', { keep: true }).code; await p.close();
  const q = await a.ctx.newPage(); await q.setContent(`<!doctype html><body>${code}`); await q.waitForTimeout(260);
  const mid = await q.evaluate(() => document.getAnimations().map((x) => ({ d: x.effect.getTiming().duration, delay: x.effect.getTiming().delay }))); assert.equal(mid.length, 4); assert.equal(mid[0].d, 800); assert.equal(Math.round(mid[1].delay - mid[0].delay), 120);
  await q.waitForTimeout(1300); assert.equal(await q.evaluate(() => [...document.querySelectorAll('[data-motion]')].every((e) => getComputedStyle(e).opacity === '1' && getComputedStyle(e).visibility === 'visible')), true); await q.close();
});

test('records motion hidden inside bundled code', { timeout: 40000 }, async () => {
  const p = await visit(b, 'hidden.html'); await p.bringToFront(); const seen = b.send('hidden.html', { type: 'record', sel: '#stage', max: 3200 }); await p.waitForTimeout(900); await p.evaluate(() => dispatchEvent(new Event('play-now')));
  const { motion } = await seen, up = motion.find((m) => m.id === 'fade-up'), spin = motion.find((m) => m.id === 'spin');
  assert.ok(up, JSON.stringify(motion.map((m) => m.id))); assert.ok(Math.abs(up.duration - 1000) <= 60, `${up.duration}ms`); { const y = +up.frames[0].transform.match(/, ([\d.]+)px/)[1]; assert.ok(Math.abs(y - 50) <= 3, `starts ${y}px down`); } assert.equal(up.frames[1].opacity, '1'); assert.equal(up.easing, 'cubic-bezier(0.33, 1, 0.68, 1)');
  assert.ok(spin); assert.ok(Math.abs(spin.duration - 2000) <= 60, `${spin.duration}ms`); assert.ok(forMotion(up, 'css').code.includes('@keyframes')); await p.close();
});

test('reloads a page to record its entrance', { timeout: 40000 }, async () => {
  const p = await visit(a, 'entrance.html'), ui = await a.panel('entrance.html'); await ui.waitForSelector('.tag-style', { timeout: 20000 });
  await ui.getByRole('tab', { name: /Motion/ }).click(); const row = ui.locator('.row', { hasText: /Fade up/ }).first(); await row.click(); await ui.getByRole('button', { name: 'Record it on the page' }).click();
  await ui.waitForSelector('text=700ms', { timeout: 15000 }); assert.equal(await ui.locator('.tag h1').innerText(), 'Fade up'); await ui.close(); await p.close();
});

test('panel to library: point, save, sort, back up, undo', { timeout: 60000 }, async () => {
  const bad = [], p = await visit(b, 'known.html'), ui = await b.panel('known.html', (t) => bad.push(t)); b.ctx.setDefaultTimeout(8000); await p.bringToFront(); await ui.waitForSelector('.tag-style', { timeout: 20000 });
  const point = async (sel, dx = 6, dy = 6) => { await p.evaluate((q) => document.querySelector(q).scrollIntoView({ block: 'center', behavior: 'instant' }), sel); await ui.getByRole('button', { name: 'Point at anything' }).click(); await p.waitForTimeout(250); const r = await p.evaluate((q) => { const x = document.querySelector(q).getBoundingClientRect(); return [x.x, x.y]; }, sel); r[0] += dx; r[1] += dy; await p.mouse.move(...r); await p.waitForTimeout(80); await p.mouse.click(...r); await ui.waitForSelector('.tag h1'); };
  await point('.card'); assert.equal(await ui.locator('.tag h1').innerText(), 'Card'); await ui.getByRole('button', { name: 'Save' }).click(); await ui.waitForSelector('.saved');
  await point('.glass', 60, 20); assert.equal(await ui.locator('.tag h1').innerText(), 'Glass card'); await ui.getByRole('button', { name: 'Save' }).click(); await ui.waitForSelector('.saved');

  const lib = await b.ctx.newPage(); lib.on('pageerror', (e) => bad.push(e.stack)); await lib.goto(`chrome-extension://${b.id}/library.html`); await lib.waitForSelector('.card'); assert.equal(await lib.locator('.card').count(), 2);
  await lib.getByRole('button', { name: 'New folder' }).click(); await lib.keyboard.type('Client work'); await lib.keyboard.press('Enter'); await lib.waitForSelector('nav >> text=Client work');
  await lib.getByRole('link', { name: /Everything/ }).click(); await lib.locator('.card', { hasText: 'Glass card' }).first().click(); await lib.waitForSelector('.detail-wide');
  assert.match(await lib.locator('.item-bar').innerText(), /localhost/); await lib.locator('.item-bar select').selectOption({ label: 'Client work' }); await lib.getByLabel('Note').fill('for the pricing page'); await lib.waitForTimeout(700);
  await lib.reload(); await lib.waitForSelector('.detail-wide'); assert.equal(await lib.getByLabel('Note').inputValue(), 'for the pricing page');
  await lib.getByRole('link', { name: /Client work/ }).click(); await lib.waitForSelector('.card'); assert.equal(await lib.locator('.card').count(), 1);
  await lib.getByRole('link', { name: /Everything/ }).click(); await lib.getByLabel('Search your library').fill('pricing page'); await lib.waitForTimeout(300); assert.equal(await lib.locator('.card').count(), 1); await lib.getByLabel('Search your library').fill('');

  const [file] = await Promise.all([lib.waitForEvent('download'), lib.getByRole('button', { name: 'Back up' }).click()]), text = await readFile(await file.path(), 'utf8'); assert.equal(JSON.parse(text).items.length, 2);
  await lib.locator('.card', { hasText: 'Glass card' }).first().click(); await lib.waitForSelector('.detail-wide'); await lib.locator('.item-bar button').last().click(); await lib.waitForSelector('text=This folder is empty');
  await lib.getByRole('button', { name: 'Undo' }).click(); await lib.waitForSelector('.card'); await lib.getByRole('link', { name: /Everything/ }).click(); await lib.waitForTimeout(200); assert.equal(await lib.locator('.card').count(), 2);
  assert.deepEqual(bad, []); await lib.close(); await ui.close(); await p.close();
});
