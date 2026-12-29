import { useEffect, useRef } from 'preact/hooks';
import { CURVES, curveAt } from '../shared/motion.js';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Shrinks big moves so they fit a small stage and still read as the same motion.
function fit(frames, w, h) {
  const num = (s) => [...String(s).matchAll(/(-?[\d.]+)(px|%|vw|vh|rem|em)/g)].map((m) => Math.abs(parseFloat(m[1]) * ({ px: 1, rem: 16, em: 16, '%': 0.3, vw: 12, vh: 8 }[m[2]] || 1)));
  const big = Math.max(1, ...frames.flatMap((f) => (f.transform || f.translate ? num(String(f.transform || '').replace(/matrix3?d?\([^)]*\)/g, (m) => { const v = m.match(/-?[\d.e-]+/g).map(Number); const [x, y] = v.length > 7 ? [v[13], v[14]] : [v[4], v[5]]; return `translate(${x}px, ${y}px)`; }).replace(/(rotate|scale|skew|perspective)[^(]*\([^)]*\)/g, '') + ' ' + (f.translate || '')) : []))), k = Math.min(1, (Math.min(w, h) * 0.32) / big);
  const shrink = (s) => String(s).replace(/matrix\(([^)]+)\)/g, (_, a) => { const v = a.split(',').map(Number); v[4] *= k; v[5] *= k; return `matrix(${v.join(',')})`; }).replace(/(translate[^(]*\()([^)]*)\)/g, (_, a, b) => `${a}${b.replace(/(-?[\d.]+)(px|rem|em|vw|vh)/g, (_m, n, u) => `${n * k}${u}`)})`);
  return frames.map((f) => { const o = {}; for (const [key, v] of Object.entries(f)) { if (v == null || v === '' || /^(width|height|margin|padding|top|left|right|bottom|color|webkit)/.test(key)) continue; o[key] = key === 'transform' ? shrink(v) : key === 'translate' ? String(v).replace(/(-?[\d.]+)px/g, (_, n) => `${n * k}px`) : key === 'filter' ? String(v).replace(/blur\(([\d.]+)px\)/, (_, n) => `blur(${Math.min(8, n)}px)`) : v; } return o; });
}
const kindOf = (m) => (m.id === 'marquee' ? 'strip' : m.id === 'spin' ? 'ring' : /^text-|typewriter|count-up/.test(m.id) || (m.pieces > 2) ? 'text' : m.id === 'hover-underline' || m.thin ? 'line' : /shimmer|gradient-shift/.test(m.id) ? 'surface' : 'box');
export function MotionStage({ m, big, auto }) {
  const ref = useRef(null), running = useRef([]);
  const stop = () => { running.current.forEach((a) => a.cancel()); running.current = []; };
  const play = (repeat) => {
    stop(); const stage = ref.current; if (!stage || !m.frames?.length) return; const parts = [...stage.querySelectorAll('[data-p]')], r = stage.getBoundingClientRect();
    const loop = m.iterations === -1 || repeat, d = Math.min(m.trigger === 'scroll' ? 1400 : m.duration || 500, m.iterations === -1 ? 9000 : 2600);
    if (kindOf(m) === 'strip') { running.current = [stage.querySelector('.stage-strip').animate([{ transform: 'none' }, { transform: 'translateX(-50%)' }], { duration: big ? 6000 : 2600, iterations: loop ? Infinity : 1 })]; return; }
    let frames; try { frames = fit(m.frames, r.width, r.height); } catch { return; }
    const back = (m.trigger === 'hover' || m.trigger === 'scroll') && m.iterations !== -1;
    parts.forEach((p, i) => { try { const a = p.animate(back ? [...frames.map((f) => ({ ...f, offset: undefined })), ...frames.slice(0, -1).reverse().map((f) => ({ ...f, offset: undefined }))] : frames, { duration: back ? d * 2 + 300 : d, delay: i * Math.min(m.stagger || (parts.length > 1 ? 70 : 0), 160), easing: back ? 'ease-in-out' : m.easing || 'ease', iterations: loop && m.iterations === -1 ? Infinity : 1, direction: m.direction && m.direction !== 'normal' ? m.direction : 'normal', fill: 'both' }); if (repeat && m.iterations !== -1) a.onfinish = () => { if (i === parts.length - 1) running.current.t = setTimeout(() => ref.current && play(true), 900); }; running.current.push(a); } catch { /* a value this browser cannot animate */ } });
  };
  const end = () => { clearTimeout(running.current.t); stop(); };
  useEffect(() => { if (auto && !calm()) play(); return end; }, [m]);
  const k = kindOf(m), over = big ? {} : { onMouseEnter: () => !calm() && play(true), onMouseLeave: end };
  return <span class={`stage${big ? ' stage-big' : ''}`} ref={ref} {...over} onClick={big ? () => play() : undefined} aria-hidden="true">
    {k === 'strip' ? <span class="stage-strip">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</span> : k === 'ring' ? <i class="stage-ring" data-p /> : k === 'text' ? <span class="stage-text">{(big ? ['Words', 'come', 'in', 'like', 'this'] : ['A', 'b', 'c']).map((w) => <b key={w} data-p>{w}</b>)}</span> : k === 'line' ? <span class="stage-under"><b>Link</b><i data-p style={{ transformOrigin: 'left' }} /></span> : k === 'surface' ? <i class="stage-surface" data-p /> : m.stagger > 8 || m.count > 2 ? <span class="stage-row">{[0, 1, 2].map((i) => <i key={i} data-p />)}</span> : <i class="stage-box" data-p />}
  </span>;
}
export function Curve({ easing }) {
  const e = easing || 'ease', b = CURVES[e] || e.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(',').map(Number), list = e.match(/^linear\((.+)\)$/)?.[1].split(',').map((p) => p.trim().split(/\s+/));
  const pts = b ? Array.from({ length: 41 }, (_, i) => [i / 40, curveAt(b, i / 40)]) : (list || []).map(([v, at], i, a) => [at ? parseFloat(at) / 100 : i / (a.length - 1), +v]); if (pts.length < 3) return null;
  const X = (x) => 6 + x * 88, Y = (y) => 74 - y * 48;
  return <svg class="curve" viewBox="0 0 100 80" role="img" aria-label={`Speed curve for ${easing}`}><path d={`M6 ${Y(0)}H94M6 ${Y(1)}H94`} /><polyline points={pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')} /></svg>;
}
