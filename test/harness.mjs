// Loads the built extension in a real browser and talks to it the way the panel does.
import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url'; import path from 'node:path'; import http from 'node:http'; import { readFile } from 'node:fs/promises';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = path.dirname(fileURLToPath(import.meta.url)); export const dist = path.join(here, '..', 'dist');
export async function open({ width = 1280, height = 800, scale = 1 } = {}) {
  const ctx = await chromium.launchPersistentContext('', { channel: 'chromium', headless: true, viewport: { width, height }, deviceScaleFactor: scale, args: [`--disable-extensions-except=${dist}`, `--load-extension=${dist}`] });
  const sw = ctx.serviceWorkers()[0] || (await ctx.waitForEvent('serviceworker')), id = sw.url().split('/')[2];
  const send = (urlPart, msg) => sw.evaluate(async ([u, m]) => { const t = (await chrome.tabs.query({})).find((x) => x.url?.includes(u)); await chrome.scripting.executeScript({ target: { tabId: t.id }, files: ['page.js'] }); const r = await chrome.tabs.sendMessage(t.id, { to: 'page', ...m }); if (!r?.ok) throw new Error(r?.error || 'no reply'); return r.value; }, [urlPart, msg]);
  // The panel gets its own window, the way Chrome keeps it beside the page.
  const panel = async (urlPart, onLog) => {
    const tab = await sw.evaluate(async (u) => (await chrome.tabs.query({})).find((t) => t.url?.includes(u)).id, urlPart), wait = ctx.waitForEvent('page');
    await sw.evaluate((url) => chrome.windows.create({ url, width: 392, height: 900, focused: false }), `chrome-extension://${id}/panel.html?tab=${tab}`);
    const ui = await wait; if (onLog) { ui.on('console', (m) => ['error', 'warning'].includes(m.type()) && onLog(m.text())); ui.on('pageerror', (e) => onLog(e.stack)); } await ui.setViewportSize({ width: 392, height: 900 }); return ui;
  };
  return { ctx, sw, id, send, panel };
}
export async function serve() { const s = http.createServer(async (q, r) => { try { const n = path.basename(new URL(q.url, 'http://x').pathname), f = path.join(here, /^(gsap|ScrollTrigger)\.min\.js$/.test(n) ? '../node_modules/gsap/dist' : 'fixtures', n); r.setHeader('content-type', f.endsWith('.css') ? 'text/css' : f.endsWith('.js') ? 'text/javascript' : 'text/html'); r.end(await readFile(f)); } catch { r.statusCode = 404; r.end(); } }); await new Promise((d) => s.listen(0, d)); return { url: `http://localhost:${s.address().port}`, close: () => s.close() }; }
