// What happens in a film, in words with times. It works on tiny pictures: 32 by 18 dots is enough to see a cut, a slide or a zoom.
export const TW = 32, TH = 18;
const N = TW * TH, hx = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`, mean = (l) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length), mid = (l) => [...l].sort((a, b) => a - b)[l.length >> 1] || 0;
const grey = (d) => { const o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11; return o; };
const apart = (a, b) => { let s = 0; for (let i = 0; i < N * 4; i++) if (i % 4 < 3) s += Math.abs(a[i] - b[i]); return s / (N * 3); };
// The difference left when picture b is seen as picture a, moved by x and y and grown by z.
function left(a, b, x, y, z = 1) {
  let s = 0, n = 0;
  for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) { const u = Math.round((i - TW / 2 + 0.5 - x) / z + TW / 2 - 0.5), v = Math.round((j - TH / 2 + 0.5 - y) / z + TH / 2 - 0.5); if (u < 0 || v < 0 || u >= TW || v >= TH) continue; s += Math.abs(a[v * TW + u] - b[j * TW + i]); n++; }
  return n > N * 0.6 ? s / n : Infinity;
}
function moved(a, b) {
  const still = left(a, b, 0, 0); let best = { x: 0, y: 0, z: 1, d: still };
  for (let y = -3; y <= 3; y++) for (let x = -7; x <= 7; x++) { const d = left(a, b, x, y) + (Math.abs(x) + Math.abs(y)) * 0.02; if (d < best.d) best = { x, y, z: 1, d }; }
  for (const z of [0.88, 0.94, 1.06, 1.13]) { const d = left(a, b, 0, 0, z) + 0.05; if (d < best.d * 0.92) best = { x: 0, y: 0, z, d }; }
  return { ...best, still, sure: still > 1 ? 1 - best.d / still : 0 };
}
function mainColours(list) {
  const bins = new Map(); for (const d of list) for (let i = 0; i < N; i++) { const c = [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]], k = c.map((v) => v >> 5).join(); const b = bins.get(k) || [0, 0, 0, 0]; c.forEach((v, q) => { b[q] += v; }); b[3]++; bins.set(k, b); }
  const out = []; for (const [r, g, b, n] of [...bins.values()].sort((a, b) => b[3] - a[3])) { const c = [r / n, g / n, b / n]; if (out.every((o) => o.reduce((s, v, i) => s + Math.abs(v - c[i]), 0) > 70)) out.push(c); if (out.length === 3) break; }
  return out.map(hx);
}
function where(list) {
  const h = new Float64Array(N); for (let k = 1; k < list.length; k++) for (let i = 0; i < N; i++) h[i] += Math.abs(list[k][i] - list[k - 1][i]); const all = h.reduce((a, b) => a + b, 0); if (!all) return '';
  const part = (f) => { let s = 0; for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) if (f((i + 0.5) / TW, (j + 0.5) / TH)) s += h[j * TW + i]; return s / all; };
  if (part((x, y) => x > 0.25 && x < 0.75 && y > 0.25 && y < 0.75) > 0.5) return 'in the middle'; const [k, v] = Object.entries({ 'on the left': part((x) => x < 0.34), 'on the right': part((x) => x > 0.66), 'at the top': part((_, y) => y < 0.34), 'at the bottom': part((_, y) => y > 0.66) }).sort((a, b) => b[1] - a[1])[0]; return v > 0.55 ? k : '';
}
/** frames: [{ t, px }], px is RGBA of a TW × TH picture. Gives [{ from, to, cut, text, colours }]. */
export function storyOf(frames, ms) {
  if (frames.length < 4) return []; const step = mid(frames.slice(1).map((f, i) => f.t - frames[i].t)), jump = frames.map((f, i) => (i ? apart(frames[i - 1].px, f.px) : 0)), cuts = [0];
  // A cut is one big change with calm on both sides. Below four pictures a second a cut and a fast move look the same.
  if (step <= 260) for (let i = 1; i < frames.length; i++) { const near = Math.max(jump[i - 1] || 0, jump[i + 1] || 0); if (jump[i] > 12 && jump[i] > near * 2.4 && frames[i].t - frames[cuts.at(-1)].t >= 250 && ms - frames[i].t > 120) cuts.push(i); }
  return cuts.map((a, n) => {
    const z = (cuts[n + 1] ?? frames.length) - 1, own = frames.slice(a, z + 1), g = own.map((f) => grey(f.px)), k = Math.max(1, Math.round(300 / Math.max(1, step))), pairs = []; for (let i = k; i < g.length; i++) pairs.push(moved(g[i - k], g[i]));
    const secs = (k * step) / 1000, sure = pairs.filter((p) => p.sure > 0.18), x = mean(sure.map((p) => p.x)), y = mean(sure.map((p) => p.y)), zoom = mean(sure.map((p) => p.z)), change = mean(pairs.map((p) => p.still)), most = sure.length >= pairs.length * 0.45 && sure.length > 0, light = mean([...g.at(-1)]) - mean([...g[0]]);
    const pace = (v) => (v > 0.45 ? 'fast' : v > 0.15 ? 'at an even pace' : 'slowly'), side = Math.abs(x) >= Math.abs(y) ? (x < 0 ? 'to the left' : 'to the right') : y < 0 ? 'up' : 'down', far = Math.hypot(x / TW, y / TH) / Math.max(0.05, secs), at = where(g);
    let text = !pairs.length ? 'One short picture.' : change < 0.9 ? 'The picture stands still.' : most && Math.hypot(x, y) >= 0.6 ? `The picture slides ${side} ${pace(far)}, about ${Math.max(5, Math.round((far * 100) / 5) * 5)}% of its ${/left|right/.test(side) ? 'width' : 'height'} a second.` : most && Math.abs(zoom - 1) > 0.025 ? `It zooms ${zoom > 1 ? 'in' : 'out'} ${pace(Math.abs(zoom - 1) / Math.max(0.05, secs) / 1.5)}.` : `Things move ${at || 'across the whole picture'}${change > 14 ? ', fast' : change < 3 ? ', slowly' : ''}.`;
    if (Math.abs(light) > 22) text += ` It gets ${light > 0 ? 'brighter' : 'darker'}.`;
    return { from: Math.round(own[0].t), to: Math.round(cuts[n + 1] != null ? frames[cuts[n + 1]].t : ms), cut: n > 0, text, colours: mainColours(own.map((f) => f.px)) };
  });
}
const sec = (t) => `${(t / 1000).toFixed(1)}s`;
export const storyLines = (story, max = 16) => (story || []).slice(0, max).map((s) => `${sec(s.from)} to ${sec(s.to)}: ${s.cut ? 'Cut to a new picture. ' : ''}${s.text} Main colours ${s.colours.join(', ')}.`);
