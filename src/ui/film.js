// Films a part of the page as it really looks. With the user's click on the Whatsit icon Chrome gives a real video of the tab. Without it, single pictures.
import { ask } from './live.js';
import { storyOf, TH, TW } from '../shared/story.js';

const pause = (ms) => new Promise((r) => setTimeout(r, ms)), even = (n) => Math.max(2, Math.round(n / 2) * 2);
const toUrl = (blob) => new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(blob); });
const WIDE = 720, FPS = 16, GX = 24, GY = 16;
export const LONG = { place: 3600, scroll: 4600, load: 6000 };

// Chrome says no until the icon was clicked on this tab, or when another program films it.
export async function openCamera(tab, r) {
  if (!chrome.tabCapture?.getMediaStreamId) return null;
  try {
    let id; for (let i = 0; !id; i++) { try { id = await chrome.tabCapture.getMediaStreamId({ targetTabId: tab.id }); } catch (e) { if (i > 11 || !/active stream/i.test(e.message)) throw e; await pause(500); } } // another window may be filming this tab right now
    const w = Math.round(r.vw * r.dpr), h = Math.round(r.vh * r.dpr);
    return await navigator.mediaDevices.getUserMedia({ audio: false, video: { mandatory: { chromeMediaSource: 'tab', chromeMediaSourceId: id, maxWidth: w, maxHeight: h, maxFrameRate: 30 } } });
  } catch (e) { console.info('Filming with pictures.', e.message); return null; }
}
// Where the colours sit and where it moves, measured on a small grid. "words" are spots with text on them, which would spoil the colours.
function meter(words) {
  const c = new OffscreenCanvas(GX, GY), g = c.getContext('2d', { willReadFrequently: true }), sum = new Float64Array(GX * GY * 3), heat = new Float64Array(GX * GY), text = (x, y) => words.some(([l, t, r, b]) => (x + 1) / GX > l && x / GX < r && (y + 1) / GY > t && y / GY < b); let last = null, n = 0;
  g.imageSmoothingQuality = 'high';
  return {
    add(src) { g.drawImage(src, 0, 0, GX, GY); const d = g.getImageData(0, 0, GX, GY).data; for (let i = 0; i < GX * GY; i++) { let diff = 0; for (let k = 0; k < 3; k++) { const v = d[i * 4 + k]; sum[i * 3 + k] += v; if (last) diff += Math.abs(v - last[i * 4 + k]); } heat[i] += diff; } last = d; n++; },
    read() {
      if (!n) return {}; let cells = [];
      for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) { const v = [0, 0, 0]; let c = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const a = x * 4 + i, b = y * 4 + j; if (text(a, b)) continue; c++; for (let k = 0; k < 3; k++) v[k] += sum[(b * GX + a) * 3 + k]; } cells.push(c ? v.map((q) => q / c / n) : null); }
      // A field full of words takes the colour of its neighbours.
      for (let turn = 0; turn < 8 && cells.some((q) => !q) && cells.some(Boolean); turn++) cells = cells.map((q, i) => { if (q) return q; const x = i % 6, y = Math.floor(i / 6), near = [x > 0 && cells[i - 1], x < 5 && cells[i + 1], y > 0 && cells[i - 6], y < 3 && cells[i + 6]].filter(Boolean); return near.length ? [0, 1, 2].map((k) => near.reduce((a, b) => a + b[k], 0) / near.length) : null; });
      const palette = cells.map((q) => `#${(q || [128, 128, 128]).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`);
      const all = heat.reduce((a, b) => a + b, 0); if (all / (GX * GY * Math.max(1, n - 1)) < 0.35) return { palette, moves: 'none' };
      const part = (f) => { let s = 0; for (let y = 0; y < GY; y++) for (let x = 0; x < GX; x++) if (f((x + 0.5) / GX, (y + 0.5) / GY)) s += heat[y * GX + x]; return s / all; };
      const side = Object.entries({ left: part((x) => x < 0.34), right: part((x) => x > 0.66), top: part((_, y) => y < 0.34), bottom: part((_, y) => y > 0.66) }).sort((a, b) => b[1] - a[1])[0], mid = part((x, y) => x > 0.25 && x < 0.75 && y > 0.25 && y < 0.75);
      return { palette, moves: mid > 0.52 ? 'centre' : side[1] > 0.62 ? side[0] : mid < 0.1 ? 'edges' : 'all' };
    },
  };
}
// Tiny copies of every frame, to tell cuts, slides and zooms apart.
function tiny() { const c = new OffscreenCanvas(TW, TH), g = c.getContext('2d', { willReadFrequently: true }), list = []; g.imageSmoothingQuality = 'high'; return { add(src, t) { g.drawImage(src, 0, 0, TW, TH); list.push({ t, px: g.getImageData(0, 0, TW, TH).data }); }, read: (ms) => { const from = list[0]?.t || 0; return storyOf(list.map((f) => ({ ...f, t: f.t - from })), ms); } }; }
async function still(tab) { for (let i = 0; i < 4; i++) { try { return await createImageBitmap(await (await fetch(await chrome.tabs.captureVisibleTab(tab.windowId, { format: 'jpeg', quality: 88 }))).blob()); } catch (e) { if (!/quota|MAX_CAPTURE/i.test(e.message)) throw e; await pause(260); } } return null; }

/** The colours of a scene from one picture, for when a whole film would take too long. */
export async function quickColours(tab, target) {
  const r = await ask(tab, 'rect', { ...target, scroll: true, words: true }), x0 = Math.max(0, r.x), y0 = Math.max(0, r.y), w0 = Math.min(r.vw, r.x + r.w) - x0, h0 = Math.min(r.vh, r.y + r.h) - y0; if (w0 < 8 || h0 < 8) return null;
  const b = await still(tab); if (!b) return null; const k = b.width / r.vw, c = new OffscreenCanvas(480, Math.max(8, Math.round((480 * h0) / w0))), eye = meter((r.words || []).map(([l, t, a, d]) => [(l - x0) / w0, (t - y0) / h0, (a - x0) / w0, (d - y0) / h0]));
  c.getContext('2d').drawImage(b, x0 * k, y0 * k, w0 * k, h0 * k, 0, 0, c.width, c.height); eye.add(c); return eye.read().palette || null;
}

/** mode: place (stand still), scroll (scroll the part past the window) or load (reload and watch it appear). */
export async function makeFilm(tab, target, { mode = 'place', onFrame = () => {}, stop } = {}) {
  const r = await ask(tab, 'rect', { ...target, scroll: mode !== 'scroll', words: true }); if (!(await chrome.tabs.get(tab.id)).active) throw new Error('Open the page first, then film it.');
  const stream = await openCamera(tab, r), ms = LONG[mode], whole = mode !== 'place', x0 = whole ? 0 : Math.max(0, r.x), y0 = whole ? 0 : Math.max(0, r.y), w0 = whole ? r.vw : Math.min(r.vw, r.x + r.w) - x0, h0 = whole ? r.vh : Math.min(r.vh, r.y + r.h) - y0;
  if (w0 < 8 || h0 < 8) { stream?.getTracks().forEach((t) => t.stop()); throw new Error('This part is not on the screen, so it cannot be filmed.'); }
  const s = Math.min(1, WIDE / w0, 900 / h0) * Math.min(r.dpr, w0 < WIDE / 2 ? 2 : 1), c = new OffscreenCanvas(even(w0 * s), even(h0 * s)), g = c.getContext('2d'), frames = [], eye = meter((r.words || []).map(([l, t, a, b]) => [(l - x0) / w0, (t - y0) / h0, (a - x0) / w0, (b - y0) / h0])), jobs = [], small = tiny(); g.imageSmoothingQuality = 'high';
  const put = (src, sw, t) => { const k = sw / r.vw; g.drawImage(src, x0 * k, y0 * k, w0 * k, h0 * k, 0, 0, c.width, c.height); eye.add(c); small.add(c, t); const f = { t: Math.round(t), src: '' }; frames.push(f); jobs.push(c.convertToBlob({ type: 'image/webp', quality: 0.8 }).then(toUrl).then((u) => { f.src = u; onFrame(u, Math.min(1, t / ms)); })); };
  let video, going;
  try {
    if (stream) { video = Object.assign(document.createElement('video'), { muted: true, srcObject: stream }); await video.play(); for (let i = 0; i < 40 && !video.videoWidth; i++) await pause(25); await pause(120); }
    const act = () => { if (mode === 'scroll') going = ask(tab, 'glide', { ...target, ms: ms + 250 }).catch(() => {}); if (mode === 'load') chrome.tabs.reload(tab.id); }; act();
    const from = performance.now(); let next = 0;
    while (performance.now() - from < ms && !stop?.()) {
      const t = performance.now() - from; if (t < next) { await pause(Math.min(20, next - t)); continue; }
      if (video) { put(video, video.videoWidth, t); next = t + 1000 / FPS - 4; }
      else { const b = await still(tab).catch(() => null); if (b) put(b, b.width, performance.now() - from); next = t + 560; }
    }
    await Promise.all([...jobs, going]);
  } finally { video?.pause(); stream?.getTracks().forEach((t) => t.stop()); }
  const good = frames.filter((f) => f.src); if (good.length < 2) throw new Error('The page could not be filmed. Keep it in front and try again.');
  const start = good[0].t; return { mode, file: 'film.webm', story: small.read(good.at(-1).t - start), w: c.width, h: c.height, smooth: !!stream, ms: good.at(-1).t - start, frames: good.map((f) => ({ ...f, t: f.t - start })), ...eye.read() };
}

// ---- A video that is a file ------------------------------------------------------------------------
const event = (el, name, ms = 8000) => new Promise((ok, no) => { const end = (f, x) => { clearTimeout(id); el.removeEventListener(name, yes); el.removeEventListener('error', bad); f(x); }, yes = () => end(ok), bad = () => end(no, new Error('This video cannot be read.')), id = setTimeout(bad, ms); el.addEventListener(name, yes); el.addEventListener('error', bad); });
const endingOf = (type) => (/mp4/.test(type) ? 'mp4' : /quicktime/.test(type) ? 'mov' : /ogg/.test(type) ? 'ogv' : 'webm');
export async function readClip(blob, look = {}, { onFrame = () => {}, stop } = {}) {
  const v = Object.assign(document.createElement('video'), { muted: true, preload: 'auto', playsInline: true }), url = URL.createObjectURL(blob);
  try {
    let on = event(v, 'loadeddata'); v.src = url; await on; const go = async (t) => { on = event(v, 'seeked', 5000); v.currentTime = t; await on; };
    if (!Number.isFinite(v.duration)) await go(1e6); // recorded files do not say how long they are until they were read to the end
    const len = Number.isFinite(v.duration) ? v.duration : v.currentTime, s = Math.min(1, WIDE / v.videoWidth, 900 / v.videoHeight), c = new OffscreenCanvas(even(v.videoWidth * s), even(v.videoHeight * s)), g = c.getContext('2d'), frames = [], jobs = [], eye = meter([]), small = tiny(); if (!(len > 0.05) || !v.videoWidth) return null; g.imageSmoothingQuality = 'high';
    let step = len / (len > 20 ? 60 : Math.max(24, Math.min(120, Math.round(len * 10)))); const from = performance.now();
    for (let t = 0, i = 0; t < len - 0.02 && !stop?.(); t += step, i++) {
      await go(t); g.drawImage(v, 0, 0, c.width, c.height); eye.add(c); small.add(c, t * 1000); const f = { t: Math.round(t * 1000), src: '' }, p = t / len; frames.push(f); jobs.push(c.convertToBlob({ type: 'image/webp', quality: 0.8 }).then(toUrl).then((u) => { f.src = u; onFrame(u, p); }));
      if (i === 5) step = Math.max(step, len / Math.max(12, 12000 / ((performance.now() - from) / 6))); // a heavy file gets fewer pictures instead of a long wait
    }
    await Promise.all(jobs); if (frames.length < 2) return null; const ms = Math.round(len * 1000);
    return { mode: 'file', clip: blob, file: `film.${endingOf(blob.type)}`, box: look.box, fit: look.fit, w: c.width, h: c.height, smooth: true, ms, frames, story: small.read(ms), ...eye.read() };
  } finally { v.removeAttribute('src'); v.load(); URL.revokeObjectURL(url); }
}
async function* clips(tab, target) {
  const look = await ask(tab, 'clip', { ...target, how: 'look' }); if (!look) return;
  const ways = [/^https?:/.test(look.src) && (async () => { const r = await fetch(look.src, { credentials: 'include' }); if (!r.ok || +r.headers.get('content-length') > 6e7) throw new Error('no file'); return r.blob(); }), ...['fetch', 'record'].map((how) => async () => { const c = await ask(tab, 'clip', { ...target, how }); return c?.data ? (await fetch(c.data)).blob() : null; })].filter(Boolean);
  for (const way of ways) { try { const blob = await way(); if (blob?.size > 500 && /^video\/|octet/.test(blob.type)) yield { blob, look }; } catch (e) { console.info('Trying another way to read the video.', e.message); } }
}
/** The video file on the page itself, read from start to end. Gives null when the page does not hand it over. */
export async function clipFilm(tab, target, opts) {
  for await (const { blob, look } of clips(tab, target)) { if (opts?.stop?.()) return null; try { const film = await readClip(blob, look, opts); if (film) return film; } catch (e) { console.info('Trying another way to read the video.', e.message); } }
  return null;
}
/** Only the file, without reading it. */
export async function clipFile(tab, target) { for await (const { blob } of clips(tab, target)) return { clip: blob, file: `film.${endingOf(blob.type)}` }; return null; }

// ---- Files ----------------------------------------------------------------------------------------
const picture = async (src) => createImageBitmap(await (await fetch(src)).blob());
export const SIX = [0, 0.2, 0.4, 0.6, 0.8, 1];
export const frameAt = (film, t) => { let best = film.frames[0]; for (const f of film.frames) if (Math.abs(f.t - t) < Math.abs(best.t - t)) best = f; return best; };
export const sixOf = (film) => SIX.map((p) => frameAt(film, p * film.ms));
export const stepName = (i, n = 6) => (i === 0 ? 'Start' : i === n - 1 ? 'End' : '');
// A film with cuts gets twelve pictures, and every shot gets at least one.
export function boardOf(film) {
  const n = boardSize(film), at = Array.from({ length: n }, (_, i) => (i / (n - 1)) * film.ms);
  if (n > 6) for (const s of film.story || []) if (!at.some((t) => t >= s.from + 60 && t < s.to)) { const t = (s.from + s.to) / 2, k = at.reduce((b, x, i) => (i && i < n - 1 && Math.abs(x - t) < Math.abs(at[b] - t) ? i : b), 1); at[k] = t; }
  return [...new Set(at.sort((a, b) => a - b).map((t) => frameAt(film, t)))];
}
export const boardSize = (film) => ((film.story?.length > 2 || film.ms > 4700) && film.frames.length >= 14 ? 12 : 6);
/** The film as a file: the real one when there is one, otherwise the pictures joined together. */
export const filmFile = async (film, onStep) => (film.clip instanceof Blob ? film.clip : videoFile(film, onStep));
// One picture an AI tool can read: six frames, in order, with their times.
export async function storyboard(film, title) {
  const six = boardOf(film), list = await Promise.all(six.map((f) => picture(f.src))), W = 640, H = Math.round((W * film.h) / film.w), pad = 24, cap = 44, head = 74, c = new OffscreenCanvas(W * 3 + pad * 4, head + (H + cap) * Math.ceil(six.length / 3) + pad), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high';
  g.fillStyle = '#171717'; g.font = '600 26px Inter, system-ui, sans-serif'; g.fillText(`${title}. Storyboard, ${(film.ms / 1000).toFixed(1)} seconds`.slice(0, 110), pad, 48);
  six.forEach((f, i) => { const x = pad + (i % 3) * (W + pad), y = head + Math.floor(i / 3) * (H + cap); g.drawImage(list[i], x, y, W, H); g.strokeStyle = '#d4d4d4'; g.strokeRect(x + 0.5, y + 0.5, W - 1, H - 1); g.fillStyle = '#171717'; g.font = '500 20px Inter, system-ui, sans-serif'; g.fillText(`${i + 1}. ${stepName(i, six.length) || 'Between'}, ${(f.t / 1000).toFixed(2)}s`, x, y + H + 28); });
  return c.convertToBlob({ type: 'image/png' });
}
// Plays the frames once onto a canvas and records that, so it takes as long as the film is.
export async function videoFile(film, onStep = () => {}) {
  const list = await Promise.all(film.frames.map((f) => picture(f.src))), c = Object.assign(document.createElement('canvas'), { width: film.w, height: film.h }), g = c.getContext('2d'); g.drawImage(list[0], 0, 0, c.width, c.height);
  const type = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t)), rec = new MediaRecorder(c.captureStream(30), { mimeType: type, videoBitsPerSecond: 5e6 }), parts = []; rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
  const over = new Promise((ok) => { rec.onstop = ok; }); rec.start(); const from = performance.now(); let i = 0;
  while (true) { const t = performance.now() - from; while (i < list.length - 1 && film.frames[i + 1].t <= t) i++; g.drawImage(list[i], 0, 0, c.width, c.height); onStep(Math.min(1, t / film.ms)); if (t > film.ms + 120) break; await pause(16); }
  rec.stop(); await over; return new Blob(parts, { type: 'video/webm' });
}
// What is kept in the library: fewer frames, same story.
export function slimFilm(film, max = 36) { if (film?.clip?.size > 15e6) film = { ...film, clip: null, file: 'film.webm' }; if (!film || film.frames.length <= max) return film; const n = film.frames.length, keep = Array.from({ length: max }, (_, i) => film.frames[Math.round((i * (n - 1)) / (max - 1))]); return { ...film, frames: [...new Set(keep)] }; }
