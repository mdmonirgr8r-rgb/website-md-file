// The file behind a video on the page. A film of the screen would also show the buttons on top of it, so the file comes first.
const LIMIT = 40e6, toUrl = (blob) => new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(blob); });
export const videoIn = (el) => { if (el.localName === 'video') return el; const size = (v) => { const r = v.getBoundingClientRect(); return r.width * r.height; }; return [...el.querySelectorAll('video')].sort((a, b) => size(b) - size(a))[0] || null; };

// Streams have no file that can be fetched. They are played once and recorded, without the page around them.
async function recorded(v, ms) {
  const tracks = (v.captureStream?.() || new MediaStream()).getVideoTracks(); if (!tracks.length) return null;
  const type = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8'].find((t) => MediaRecorder.isTypeSupported(t)), rec = new MediaRecorder(new MediaStream(tracks), { mimeType: type, videoBitsPerSecond: 6e6 }), parts = [], was = { t: v.currentTime, stopped: v.paused, muted: v.muted };
  rec.ondataavailable = (e) => e.data.size && parts.push(e.data); const over = new Promise((ok) => { rec.onstop = ok; });
  try { v.muted = true; v.currentTime = 0; await v.play(); rec.start(); await new Promise((r) => setTimeout(r, ms)); rec.stop(); await over; } finally { v.muted = was.muted; v.currentTime = was.t; if (was.stopped) v.pause(); }
  return new Blob(parts, { type: 'video/webm' });
}
/** how: "look" only says what is there, "fetch" reads the file in the page, "record" plays it once. */
export async function clipOf(el, how) {
  const v = videoIn(el); if (!v) return null; const r = v.getBoundingClientRect(), src = v.currentSrc || v.src || '', out = { box: [Math.round(r.width), Math.round(r.height)], fit: getComputedStyle(v).objectFit, src, w: v.videoWidth, h: v.videoHeight, length: Number.isFinite(v.duration) ? v.duration : 0 };
  if (how === 'look') return out;
  const blob = how === 'fetch' ? await (await fetch(src)).blob() : await recorded(v, Math.min(12, out.length || 8) * 1000 + 100);
  return blob && blob.size > 500 && blob.size < LIMIT ? { ...out, data: await toUrl(blob) } : out;
}
