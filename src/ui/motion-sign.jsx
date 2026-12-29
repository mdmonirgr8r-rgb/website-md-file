// A tiny shape that makes the move a row talks about, so the list shows motion instead of only naming it.
import { useEffect, useRef } from 'preact/hooks';
import { Icon } from './kit.jsx';
import { readTransform } from '../shared/motion.js';

const SIGN = { view: 'eye', load: 'play', hover: 'mouse', press: 'mouse', pointer: 'mouse', loop: 'repeat', scroll: 'scroll', state: 'rotate' };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
// The real frames, with distances shrunk so they fit in 30 pixels.
export function miniFrames(m) {
  const list = m.frames || []; if (list.length < 2) return null; const t = list.map((f) => readTransform(f)), far = Math.max(1, ...t.flatMap((x) => [Math.abs(x.x), Math.abs(x.y)])), k = Math.min(1, 13 / far), size = Math.max(0.01, ...t.flatMap((x) => [Math.abs(x.scaleX - 1), Math.abs(x.scaleY - 1)])), grow = Math.max(1, Math.min(8, 0.3 / size)), turn = Math.max(1, ...t.map((x) => Math.abs(x.rotate))), spin = turn < 20 ? 20 / turn : 1;
  const out = list.map((f, i) => ({ ...(f.offset != null && { offset: f.offset }), transform: `translate(${t[i].x * k}px, ${t[i].y * k}px) rotate(${t[i].rotate * (turn > 0.5 && turn < 20 ? spin : 1)}deg) scale(${Math.max(0, 1 + (t[i].scaleX - 1) * grow)}, ${Math.max(0, 1 + (t[i].scaleY - 1) * grow)})`, ...(f.opacity != null && { opacity: f.opacity }), ...(f.clipPath && /^inset/.test(f.clipPath) && { clipPath: f.clipPath }), ...(f.filter && /blur/.test(f.filter) && { filter: `blur(${Math.min(4, parseFloat(f.filter.match(/blur\(([\d.]+)/)?.[1] || 0))}px)` }), ...(f.backgroundColor && { backgroundColor: f.backgroundColor }) }));
  return new Set(out.map(({ offset, ...f }) => JSON.stringify(f))).size > 1 ? out : null;
}
export function MotionSign({ m }) {
  const dot = useRef(null), frames = miniFrames(m);
  useEffect(() => {
    const el = dot.current, row = el?.closest('.row'); if (!frames || !el) return; let a;
    const play = (n) => { if (calm.matches) return; a?.cancel(); try { a = el.animate(frames, { duration: Math.max(350, Math.min(1400, m.duration || 700)), iterations: n, direction: /^(hover|press|scroll)$/.test(m.trigger) || /alternate/.test(m.direction || '') ? 'alternate' : 'normal', easing: /^linear\(/.test(m.easing || '') ? 'ease-out' : m.easing || 'ease', endDelay: 300 }); } catch { /* a value this browser cannot play */ } };
    const over = () => play(Infinity), out = () => a?.cancel(), eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); setTimeout(() => play(m.trigger === 'loop' ? 1 : 2), 250); } }, { threshold: 1 }); eye.observe(el);
    row?.addEventListener('pointerenter', over); row?.addEventListener('pointerleave', out); row?.addEventListener('focus', over); row?.addEventListener('blur', out);
    return () => { eye.disconnect(); a?.cancel(); row?.removeEventListener('pointerenter', over); row?.removeEventListener('pointerleave', out); row?.removeEventListener('focus', over); row?.removeEventListener('blur', out); };
  }, [m]);
  return <span class="sign" aria-hidden="true">{frames ? <i class="sign-dot" ref={dot} /> : <Icon name={m.scene ? 'film' : SIGN[m.trigger] || 'play'} size={15} />}</span>;
}
