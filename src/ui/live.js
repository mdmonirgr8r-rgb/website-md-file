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
export async function shot(tab, target, max = 900, type = 'image/webp') {
  const now = await chrome.tabs.get(tab.id); if (!now.active) return ''; const r = target ? await ask(tab, 'rect', { ...target, scroll: true }) : null, png = await capture(now), bmp = await createImageBitmap(await (await fetch(png)).blob());
  // Measure against the picture itself, so page zoom and screen density cannot shift the cut. Thin things get some air.
  if (r) for (const [at, len] of [['x', 'w'], ['y', 'h']]) if (r[len] < 64) { r[at] -= (64 - r[len]) / 2; r[len] = 64; }
  const k = r ? bmp.width / r.vw : 1, box = r ? { x: Math.max(0, r.x) * k, y: Math.max(0, r.y) * k, r: Math.min(r.vw, r.x + r.w) * k, b: Math.min(r.vh, r.y + r.h) * k } : { x: 0, y: 0, r: bmp.width, b: bmp.height };
  const w = Math.max(1, box.r - box.x), h = Math.max(1, box.b - box.y), s = Math.min(1, (max * (globalThis.devicePixelRatio || 1)) / w, 1400 / h), c = new OffscreenCanvas(Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s)));
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, box.x, box.y, w, h, 0, 0, c.width, c.height); return toUrl(await c.convertToBlob({ type, quality: 0.86 }));
}
const cut = async (png, r, max, type = 'image/webp') => { const bmp = await createImageBitmap(await (await fetch(png)).blob()), k = bmp.width / r.vw, x = Math.max(0, r.x) * k, y = Math.max(0, r.y) * k, w = Math.min(r.vw, r.x + r.w) * k - x, h = Math.min(r.vh, r.y + r.h) * k - y; if (w < 2 || h < 2) return ''; const s = Math.min(1, max / w, max / h), c = new OffscreenCanvas(Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s))), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(bmp, x, y, w, h, 0, 0, c.width, c.height); return toUrl(await c.convertToBlob({ type, quality: 0.8 })); };
// One quick picture while recording. Skipped without fuss when Chrome says "too many".
export async function snap(tab, r) { try { return await cut(await chrome.tabs.captureVisibleTab(tab.windowId, { format: 'jpeg', quality: 80 }), r, 420); } catch { return ''; } }
// The exact pixel under one spot, and the pixels around it enlarged.
export async function pixelAt(tab, { x, y, vw }) {
  const bmp = await createImageBitmap(await (await fetch(await capture(tab))).blob()), k = bmp.width / vw, c = new OffscreenCanvas(bmp.width, bmp.height), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bmp, 0, 0); const px = Math.min(bmp.width - 1, Math.round(x * k)), py = Math.min(bmp.height - 1, Math.round(y * k)), [r, gr, b] = g.getImageData(px, py, 1, 1).data;
  const n = 13, cell = 12, z = new OffscreenCanvas(n * cell, n * cell), q = z.getContext('2d'); q.imageSmoothingEnabled = false; q.fillStyle = '#eee'; q.fillRect(0, 0, z.width, z.height); q.drawImage(bmp, px - (n >> 1), py - (n >> 1), n, n, 0, 0, z.width, z.height); const at = (n >> 1) * cell; q.strokeStyle = '#fff'; q.lineWidth = 3; q.strokeRect(at, at, cell, cell); q.strokeStyle = '#171717'; q.lineWidth = 1; q.strokeRect(at - 0.5, at - 0.5, cell + 1, cell + 1);
  return { pixel: { r, g: gr, b, a: 1 }, zoom: await toUrl(await z.convertToBlob({ type: 'image/png' })) };
}
// The whole page, or one element taller than the window, as one picture: scroll, take a picture, scroll on, then join them.
export async function longShot(tab, target, onStep = () => {}) {
  const size = await ask(tab, 'page-size', target || {}), a = size.area; let c, g, k, H;
  try {
    for (let y = a.y, n = 0; n < 60; n++) {
      const at = await ask(tab, 'page-scroll', { y, hide: n > 0 || !!target, keep: target }); if (!(await chrome.tabs.get(tab.id)).active) throw new Error('The page was no longer in front, so the picture was not finished. Keep it open until it is done.');
      const bmp = await createImageBitmap(await (await fetch(await capture(tab))).blob()); if (!c) { k = bmp.width / size.vw; H = Math.min(a.h, Math.floor(30000 / k), Math.floor(180e6 / (a.w * k * k))); c = new OffscreenCanvas(Math.max(1, Math.round(a.w * k)), Math.max(1, Math.round(H * k))); g = c.getContext('2d'); }
      g.drawImage(bmp, -Math.round(a.x * k), Math.round((at.y - a.y) * k)); const done = at.y + size.vh - a.y; onStep(Math.min(1, done / H)); if (done >= H - 1 || at.y < y - 1) break; y += size.vh;
    }
  } finally { await ask(tab, 'page-restore').catch(() => {}); }
  return { canvas: c, blob: await c.convertToBlob({ type: 'image/png' }), w: c.width, h: c.height, cut: H < a.h - 2 };
}
export async function fullPage(tab, onStep) {
  const { canvas, ...r } = await longShot(tab, null, onStep), s = Math.min(1, 1400 / canvas.width, 12000 / canvas.height), t = new OffscreenCanvas(Math.round(canvas.width * s), Math.round(canvas.height * s)), g = t.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(canvas, 0, 0, t.width, t.height);
  const u = new OffscreenCanvas(480, Math.min(360, Math.round((480 / canvas.width) * canvas.height))), h = u.getContext('2d'); h.imageSmoothingQuality = 'high'; h.drawImage(canvas, 0, 0, 480, (480 / canvas.width) * canvas.height);
  return { ...r, src: await toUrl(await t.convertToBlob({ type: 'image/webp', quality: 0.82 })), thumb: await toUrl(await u.convertToBlob({ type: 'image/webp', quality: 0.84 })) };
}
export async function elementPicture(tab, target) { const r = await ask(tab, 'rect', { ...target, scroll: true }); if (r.h > r.vh) return (await longShot(tab, target)).blob; return (await fetch(await shot(tab, target, 2400, 'image/png'))).blob(); }
// Reload, get in before the first paint, and watch the entrance play.
export async function recordLoad(tab, sel) {
  const from = Date.now(); await chrome.tabs.reload(tab.id);
  for (let i = 0; i < 160; i++) {
    try { await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['page.js'], injectImmediately: true }); const p = await send(tab, 'ping'); if (p?.value?.born > from - 40) { const r = await send(tab, 'record', { load: true, sel }); if (!r?.ok) throw Object.assign(new Error(r?.error), { real: true }); return r.value; } } catch (e) { if (e.real) throw e; }
    await pause(25);
  }
  throw new Error('The page took too long to reload. Try again.');
}
