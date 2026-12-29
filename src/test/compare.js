// Looks at both sides at the same moment. One picture of the tab holds both, so the comparison is fair.
import { GH, GW, judge } from '../shared/answer.js';
const pause = (ms) => new Promise((r) => setTimeout(r, ms)), c = new OffscreenCanvas(GW, GH), g = c.getContext('2d', { willReadFrequently: true });
function grid(bmp, k, r) {
  const x = Math.max(0, r.x), y = Math.max(0, r.y), w = Math.min(innerWidth, r.x + r.w) - x, h = Math.min(innerHeight, r.y + r.h) - y; if (w < 20 || h < 20) return null;
  g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, GW, GH); g.drawImage(bmp, x * k, y * k, w * k, h * k, 0, 0, GW, GH); const d = g.getImageData(0, 0, GW, GH).data, o = new Float32Array(GW * GH * 3); for (let i = 0; i < GW * GH; i++) for (let q = 0; q < 3; q++) o[i * 3 + q] = d[i * 4 + q]; return o;
}
export async function compare(left, right, { ms = 3000, stop, onStep } = {}) {
  const tab = await chrome.tabs.getCurrent(), n = 6, gap = Math.max(560, Math.min(1100, ms / n)), a = [], b = [], from = performance.now();
  for (let i = 0; i < n; i++) {
    await pause(Math.max(0, from + i * gap + 120 - performance.now())); if (stop()) return null; if (document.hidden) throw new Error('Keep this tab in front while it compares, then press Run again.');
    let url; try { url = await chrome.tabs.captureVisibleTab(tab.windowId, { format: 'jpeg', quality: 88 }); } catch (e) { if (!/quota|MAX_CAPTURE/i.test(e.message)) throw e; continue; }
    const p = left(), q = right(), bmp = await createImageBitmap(await (await fetch(url)).blob()), k = bmp.width / innerWidth, u = p && grid(bmp, k, p), v = q && grid(bmp, k, q); if (u && v) { a.push(u); b.push(v); } onStep?.((i + 1) / n);
  }
  return a.length > 1 ? judge(a, b) : null;
}
