// Talks to the page in the current tab.
const forced = new URLSearchParams(location.search).get('tab');
export async function currentTab() { if (forced) return chrome.tabs.get(+forced); const [t] = await chrome.tabs.query({ active: true, currentWindow: true }); return t; }
export const readable = (tab) => /^(https?|file):/.test(tab?.url || '') && !/^https:\/\/(chromewebstore\.google\.com|chrome\.google\.com\/webstore)/.test(tab.url);
export const CLOSED = 'Chrome does not let any extension read this page. Open a normal website and try again.';
const send = (tab, type, data) => chrome.tabs.sendMessage(tab.id, { to: 'page', type, ...data }, { frameId: 0 });
export async function ask(tab, type, data = {}) {
  if (!readable(tab)) throw new Error(CLOSED);
  let r; try { r = await send(tab, 'ping'); } catch { r = null; }
  if (!r?.ok) { try { await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['page.js'] }); } catch { throw new Error(/^file:/.test(tab.url) ? 'Turn on “Allow access to file URLs” for Whatsit in chrome://extensions first.' : CLOSED); } }
  r = await send(tab, type, data); if (!r?.ok) throw new Error(r?.error || 'The page did not answer. Reload it and try again.'); return r.value;
}
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function capture(tab) { for (let i = 0; ; i++) { try { return await chrome.tabs.captureVisibleTab(tab.windowId, { format: 'png' }); } catch (e) { if (i > 3 || !/quota|MAX_CAPTURE/i.test(e.message)) throw e; await pause(550); } } }
const toUrl = (blob) => new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(blob); });
// A picture of one element, or of the visible page.
export async function shot(tab, target, max = 900) {
  const now = await chrome.tabs.get(tab.id); if (!now.active) return ''; const r = target ? await ask(tab, 'rect', { ...target, scroll: true }) : null, png = await capture(now), bmp = await createImageBitmap(await (await fetch(png)).blob());
  // Measure against the picture itself, so page zoom and screen density cannot shift the cut. Thin things get some air.
  if (r) for (const [at, len] of [['x', 'w'], ['y', 'h']]) if (r[len] < 64) { r[at] -= (64 - r[len]) / 2; r[len] = 64; }
  const k = r ? bmp.width / r.vw : 1, box = r ? { x: Math.max(0, r.x) * k, y: Math.max(0, r.y) * k, r: Math.min(r.vw, r.x + r.w) * k, b: Math.min(r.vh, r.y + r.h) * k } : { x: 0, y: 0, r: bmp.width, b: bmp.height };
  const w = Math.max(1, box.r - box.x), h = Math.max(1, box.b - box.y), s = Math.min(1, (max * (globalThis.devicePixelRatio || 1)) / w, 1400 / h), c = new OffscreenCanvas(Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s)));
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, box.x, box.y, w, h, 0, 0, c.width, c.height); return toUrl(await c.convertToBlob({ type: 'image/webp', quality: 0.86 }));
}
// Reload, get in before the first paint, and watch the entrance play.
export async function recordLoad(tab, sel) {
  const from = Date.now(); await chrome.tabs.reload(tab.id);
  for (let i = 0; i < 160; i++) {
    try { await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['page.js'], injectImmediately: true }); const p = await send(tab, 'ping'); if (p?.value?.born > from - 40) { const r = await send(tab, 'record', { wait: true, sel }); if (!r?.ok) throw Object.assign(new Error(r?.error), { real: true }); return r.value; } } catch (e) { if (e.real) throw e; }
    await pause(25);
  }
  throw new Error('The page took too long to reload. Try again.');
}
