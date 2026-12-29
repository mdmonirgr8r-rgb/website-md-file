// Plays the real element from the page inside a sealed frame, with play, pause, replay, reset and a time slider.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Button, IconButton, Tabs } from './kit.jsx';
import { forMotion, forPart } from '../shared/targets.js';
import { readTransform } from '../shared/motion.js';
import { SIX, stepName } from './film.js';

// The frame is as large as the page was, so rules for screen size and units like vw give the same result as on the site.
// Runs inside the frame. One clock drives every element, so pause and the slider are exact.
const SCRIPT = String.raw`(() => {
  const D = JSON.parse(document.getElementById('data').textContent), all = [...document.querySelectorAll('[data-el]')].sort((a, b) => a.dataset.el - b.dataset.el), at = new Map(all.map((e) => [+e.dataset.el, e])), M = D.motion;
  let anims = [], words = [], t = 0, on = false, rate = 1, last = 0, told = 0;
  const dur = M ? (M.trigger === 'scroll' ? 1800 : Math.max(60, M.duration || 600)) : D.to - D.from, loop = !!M && M.iterations === -1, mirror = !!M && !loop && /^(hover|press|scroll)$/.test(M.trigger), hold = M && M.trigger === 'scroll' ? 400 : 600;
  const step = M && M.stagger > 0 ? M.stagger : 0, wait = M ? Math.min(M.delay || 0, 800) : 0, run = dur * (M && M.iterations > 1 ? M.iterations : 1) + step * Math.max(0, all.length - 1), total = !M ? dur : loop ? dur * (/alternate/.test(M.direction || '') ? 2 : 1) : mirror ? run * 2 + hold : wait + run;
  const add = (el, frames, o) => { const go = (x) => { const a = el.animate(frames, { fill: 'both', ...x }); a.pause(); anims.push(a); }; try { go(o); } catch { try { go({ ...o, easing: 'ease' }); } catch { /* a value this browser cannot animate */ } } };
  const digits = (s) => parseFloat(String(s).replace(/[^\d.-]/g, '')) || 0;
  function build() {
    clear();
    if (!M) { D.tracks.forEach((k, i) => { const el = at.get(i); if (!el) return; if (k.props.length) add(el, k.keys.map((x) => { const f = { offset: Math.min(1, Math.max(0, x.t / D.full)) }; for (const p of k.props) if (x[p] !== '') f[p] = x[p]; return f; }), { duration: D.full, easing: 'linear' }); if (k.texts.length) words.push({ el, was: el.textContent, say: (n) => { let s = k.texts[0][1]; for (const [x, y] of k.texts) if (x <= n) s = y; return s; } }); }); return; }
    if (M.numbers) { const [a, b] = M.numbers.map(digits), el = all[0]; if (el) words.push({ el, was: el.textContent, say: (n) => String(M.numbers[1]).replace(/[\d.,]+/, () => { const p = 1 - (1 - Math.min(1, n / dur)) ** 3, v = a + (b - a) * p; return /\.\d/.test(M.numbers[1]) ? v.toFixed(1) : Math.round(v).toLocaleString('en-US'); }) }); return; }
    if (M.typed) { const el = all[0]; if (el) { const s = el.textContent; words.push({ el, was: s, say: (n) => s.slice(0, Math.round(s.length * Math.min(1, n / dur))) }); } return; }
    const each = M.source === 'CSS animation' || M.frames.some((f) => f.easing), frames = M.frames.map((f) => ({ ...f, ...(each && !f.easing && { easing: M.easing || 'ease' }) }));
    all.forEach((el, i) => add(el, frames, { duration: dur, delay: (mirror || loop ? 0 : wait) + i * step, easing: each || M.trigger === 'scroll' ? 'linear' : M.easing || 'ease', iterations: loop ? Infinity : M.iterations > 1 ? M.iterations : 1, direction: M.direction || 'normal', ...(M.pseudo && { pseudoElement: M.pseudo }) }));
  }
  function clear() { anims.forEach((a) => a.cancel()); anims = []; words.forEach((w) => { w.el.textContent = w.was; }); words = []; }
  const place = () => { const n = !M ? D.from + t : mirror ? (t <= run ? t : t <= run + hold ? run : Math.max(0, run - (t - run - hold))) : t; for (const a of anims) a.currentTime = Math.min(n, loop ? n : 1e7); for (const w of words) { const s = w.say(n); if (w.el.textContent !== s) w.el.textContent = s; } };
  const tell = () => parent.postMessage({ player: true, t: loop ? t % total : t, total, on, loop }, '*');
  const tick = (now) => { if (!on) return; if (last) t += (now - last) * rate; last = now; if (!loop && t >= total) { t = total; on = false; } place(); if (!on || now - told > 60) { told = now; tell(); } if (on) requestAnimationFrame(tick); };
  const play = () => { if (!loop && t >= total) t = 0; if (!anims.length && !words.length) build(); on = true; last = 0; place(); requestAnimationFrame(tick); };
  const act = { play, pause() { on = false; tell(); }, replay() { t = 0; if (!on) play(); else place(); }, reset() { on = false; t = 0; clear(); tell(); }, seek(m) { on = false; if (!anims.length && !words.length) build(); t = Math.max(0, Math.min(total, m.t)); place(); tell(); }, rate(m) { rate = m.rate; } };
  addEventListener('message', (e) => { if (e.source === parent && act[e.data?.cmd]) act[e.data.cmd](e.data); });
  const size = () => parent.postMessage({ player: true, h: Math.ceil(document.getElementById('stage').getBoundingClientRect().height) }, '*'); new ResizeObserver(size).observe(document.getElementById('stage')); size();
  if (D.still != null) { // A dashed line marks the final place, so an invisible start is not just an empty box.
    if (M && D.still < 0.5 && /^(view|load)$/.test(M.trigger)) for (const el of all) { const r = el.getBoundingClientRect(), g = document.createElement('div'); g.style.cssText = 'position:absolute;box-sizing:border-box;border:3px dashed rgba(128,128,128,.5);border-radius:' + getComputedStyle(el).borderRadius + ';left:' + (r.left + scrollX) + 'px;top:' + (r.top + scrollY) + 'px;width:' + r.width + 'px;height:' + r.height + 'px'; document.body.append(g); }
    build(); t = (mirror || loop ? 0 : wait) + D.still * (loop ? dur : run); place(); parent.postMessage({ still: true, t }, '*'); }
  else if (D.auto) setTimeout(play, 350); else tell();
})()`;
const safe = (d) => JSON.stringify(d).replace(/</g, '\\u003c');
const page = (body, data, { bg, w, pad }) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>html,body{margin:0;overflow:hidden;background:${bg}}#stage{width:${w + pad[0] * 2}px;padding:${pad[1]}px ${pad[0]}px;box-sizing:border-box}#stage>.fit{width:${w}px;max-width:none}#stage *,#stage *::before,#stage *::after{animation:none!important;transition:none!important}</style></head><body><div id="stage"><div class="fit">${body}</div></div><script id="data" type="application/json">${safe(data)}</script><script>${SCRIPT}</script></body></html>`;
const safeColour = (c) => (/^[a-z0-9#(),.%\s/-]+$/i.test(c || '') ? c : '#fff');
const reach = (m) => { const t = (m.frames || []).map((f) => readTransform(f)), px = (v, u) => (u === '%' ? Math.abs(v) * 1.2 : Math.abs(v)); return [Math.min(90, 20 + Math.max(0, ...t.map((x) => px(x.x, x.unitX)))), Math.min(90, 20 + Math.max(0, ...t.map((x) => px(x.y, x.unit))))].map(Math.round); };

// Neutral shapes, used only for a motion that was looked up by name and so has no element.
const BOX = 'width:220px;height:120px;border-radius:10px;background:#171717';
function sample(m) {
  const wrap = (inner, w = 320, h = 160) => ({ body: `<div style="width:${w}px;height:${h}px;display:grid;place-items:center;font:600 34px/1.2 Inter,system-ui,sans-serif;color:#171717;letter-spacing:-.02em">${inner}</div>`, w, bg: '#fafafa', pad: [20, 20] });
  if (m.id === 'marquee') return wrap(`<div style="width:320px;overflow:hidden"><div data-el="0" style="display:flex;width:max-content">${Array.from({ length: 16 }, (_, i) => `<i style="flex:none;width:72px;height:44px;margin-right:14px;border-radius:8px;background:${i % 8 % 3 ? '#171717' : '#9a9a9a'}"></i>`).join('')}</div></div>`);
  if (m.id === 'line-draw') return wrap('<svg width="220" height="90" viewBox="0 0 220 90" fill="none" stroke="#171717" stroke-width="5" stroke-linecap="round"><path data-el="0" pathLength="1" stroke-dasharray="1" d="M8 70C40 8 70 8 84 48s44 34 62-6 46-34 66-6"/></svg>');
  if (m.id === 'count-up') return wrap('<span data-el="0" style="font-variant-numeric:tabular-nums">1,200</span>');
  if (/^(spin|loading)$/.test(m.id)) return wrap('<i data-el="0" style="width:52px;height:52px;border-radius:50%;border:6px solid #d0d0d0;border-top-color:#171717;box-sizing:border-box"></i>');
  if (/shimmer|gradient-shift/.test(m.id)) return wrap(`<i data-el="0" style="width:260px;height:64px;border-radius:10px;background:linear-gradient(90deg,${m.id === 'shimmer' ? '#e2e2e2 25%,#f8f8f8 40%,#e2e2e2 60%' : '#171717,#8a8a8a,#e2e2e2,#171717'}) 0 0/300% 100%"></i>`);
  if (/^hover-underline$/.test(m.id)) return wrap('<span style="display:grid">A link<i data-el="0" style="height:3px;background:#171717;transform-origin:left"></i></span>');
  if (/^text-|typewriter/.test(m.id)) { const w = m.id === 'text-split' || m.id === 'text-mask' ? 'One word at a time'.split(' ') : ['Words you can read']; return wrap(`<span style="display:flex;gap:.26em">${w.map((x, i) => `<span style="display:block;${m.id === 'text-mask' ? 'overflow:hidden' : ''}"><b data-el="${i}" style="display:block;font-weight:600">${x}</b></span>`).join('')}</span>`, 360); }
  if (m.stagger) return wrap(`<span style="display:flex;gap:12px">${[0, 1, 2, 3].map((i) => `<i data-el="${i}" style="width:62px;height:88px;border-radius:9px;background:#171717"></i>`).join('')}</span>`);
  return wrap(`<i data-el="0" style="${m.id === 'progress-bar' ? 'width:280px;height:8px;border-radius:8px;background:#171717;transform-origin:left' : /ping|orbit|bounce|blink/.test(m.id) ? 'width:36px;height:36px;border-radius:50%;background:#171717' : /colour/.test(m.id) ? BOX.replace('#171717', '#e8e8e8') : BOX}"></i>`);
}
const escUrl = (u) => String(u).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
export const canPlay = (m) => !!(m.frames?.length || m.numbers || m.typed);
// What to put on stage: the copied element, a picture of it, or a plain shape when there never was one.
function cast({ motion: m, stage, thumb, recording: r }) {
  const lifted = r ? r.lifted : stage?.lifted, look = r ? r.look : stage?.look;
  if (lifted) return { body: forPart({ name: 'Stage' }, { ...lifted, motions: [] }, 'html', { keep: true }).code, w: lifted.size[0], h: lifted.size[1], view: lifted.view, bg: safeColour(look?.behind), pad: r ? [32, 32] : reach(m), real: true };
  if (m?.source === 'Reference') return { ...sample(m), h: 160, sample: true };
  if (thumb && m && !stage?.hidden && !stage?.missing) { const w = Math.min(look?.w || m.w || 360, 1200); return { body: `<img data-el="0" alt="" src="${escUrl(thumb)}" style="display:block;width:${w}px;height:auto">`, w, h: look?.h || m.h || 200, bg: safeColour(look?.behind), pad: reach(m), picture: true }; }
  if (m && stage) return { ...sample(m), h: 160, stand: stage.hidden ? 'hidden on the page right now' : stage.big ? 'too large to copy' : 'not on the page right now' };
  return null;
}
const slimMotion = (m) => ({ id: m.id, trigger: m.trigger, frames: m.frames, duration: m.duration, delay: m.delay, easing: m.easing, stagger: m.stagger, iterations: m.iterations, direction: m.direction, source: m.source, pseudo: m.pseudo || '', numbers: m.numbers, typed: m.typed });
export function replayHtml(item) { const r = item.data.recording, c = cast({ recording: r }); return page(c.body, { tracks: r.tracks, from: r.from, to: r.to, full: r.full, auto: true }, c).replace('<head>', `<head><title>${item.name.replace(/[<&]/g, '')}</title>`).replace('</body>', `<button style="position:fixed;right:16px;bottom:16px;font:500 14px system-ui;padding:9px 14px;border:0;border-radius:8px;background:#171717;color:#fff;cursor:pointer" onclick="postMessage({cmd:'replay'},'*')">Replay</button></body>`); }

// The same scene, standing still at one moment. Six of them tell the motion from start to end.
function Still({ html, c, h, p, label, onPick }) {
  const box = useRef(null), frame = useRef(null), [w, setW] = useState(0), [t, setT] = useState(null), width = c.w + c.pad[0] * 2, height = h || c.h + c.pad[1] * 2, k = w ? Math.min(1, Math.max(w / width, Math.min(1, 52 / height))) : 1;
  useEffect(() => { const o = new ResizeObserver(([e]) => setW(e.contentRect.width)); o.observe(box.current); return () => o.disconnect(); }, []);
  useEffect(() => { const on = (e) => { const f = frame.current?.contentWindow; if (!f || e.source !== f) return; if (e.data?.ready) f.postMessage({ html: html(p) }, '*'); if (e.data?.still) setT(e.data.t); }; addEventListener('message', on); return () => removeEventListener('message', on); }, [html]);
  return <li><button type="button" onClick={() => onPick(t || 0)}><span class="strip-view" ref={box} style={{ height: `${Math.min(96, Math.max(44, Math.round(height * k)))}px`, background: c.bg }}>{w > 0 && <iframe ref={frame} title={label || 'Between'} src="preview.html" tabIndex={-1} loading="lazy" style={{ width: `${Math.max(width, c.view?.[0] || 0)}px`, height: `${Math.max(height, c.view?.[1] || 0)}px`, transform: `scale(${k})`, left: `${Math.max(0, (w - width * k) / 2)}px`, top: `${Math.max(0, (44 - height * k) / 2)}px` }} />}</span><span><b>{label}</b>{t == null ? '' : secs(t)}</span></button></li>;
}
const secs = (t) => (t < 9950 ? `${(t / 1000).toFixed(2)}s` : `${(t / 1000).toFixed(1)}s`);
export function Player({ motion, stage, thumb, recording, tall, waiting }) {
  const box = useRef(null), frame = useRef(null), [w, setW] = useState(0), [h, setH] = useState(0), [now, setNow] = useState({ t: 0, total: 1, on: false }), [rate, setRate] = useState(1);
  useEffect(() => { const o = new ResizeObserver(([e]) => setW(e.contentRect.width)); o.observe(box.current); return () => o.disconnect(); }, []);
  const c = useMemo(() => cast({ motion, stage, thumb, recording }), [motion, stage, thumb, recording]);
  const html = useMemo(() => c && page(c.body, recording ? { tracks: recording.tracks, from: recording.from, to: recording.to, full: recording.full, auto: !matchMedia('(prefers-reduced-motion: reduce)').matches } : { motion: slimMotion(motion), auto: !matchMedia('(prefers-reduced-motion: reduce)').matches }, c), [c]);
  const moment = useMemo(() => c && ((p) => page(c.body, { motion: slimMotion(motion), still: p }, c)), [c]), six = c && !recording && motion ? (c.body.length > 260000 ? [0, 0.5, 1] : SIX) : [];
  const send = (cmd, more) => frame.current?.contentWindow?.postMessage({ cmd, ...more }, '*');
  useEffect(() => { setH(0); setRate(1); const on = (e) => { if (!frame.current || e.source !== frame.current.contentWindow) return; if (e.data?.ready) frame.current.contentWindow.postMessage({ html }, '*'); if (e.data?.player) { if (e.data.h) setH(Math.min(5000, e.data.h)); else setNow(e.data); } }; addEventListener('message', on); return () => removeEventListener('message', on); }, [html]);
  if (!c) return <div class="player"><div class="player-view player-empty" ref={box}>{waiting ? <p role="status">Copying the element from the page</p> : <p>The element is not on the page right now, so it cannot be shown.</p>}</div></div>;
  const width = c.w + c.pad[0] * 2, height = h || c.h + c.pad[1] * 2, least = recording || c.sample || c.stand ? 0 : motion?.id === 'marquee' ? 0.7 : height * (w / width) < 70 ? Math.min(0.6, 90 / height) : 0, k = w ? Math.min(1, Math.max(least, w / width), (tall ? 460 : 300) / height) : 1, end = now.total || 1;
  return <div class="player">
    <div class="player-view" ref={box} style={{ height: `${Math.max(90, Math.round(height * k))}px`, background: c.bg }}>{w > 0 && <iframe key={html.length + (c.real ? 'r' : 's')} ref={frame} title="Motion preview" src="preview.html" tabIndex={-1} style={{ width: `${Math.max(width, c.view?.[0] || 0)}px`, height: `${Math.max(height, c.view?.[1] || 0)}px`, transform: `scale(${k})`, left: `${Math.max(0, (w - width * k) / 2)}px`, top: `${Math.max(0, (90 - height * k) / 2)}px` }} />}</div>
    <div class="player-line"><input type="range" min="0" max={Math.round(end)} value={Math.round(now.t)} aria-label="Position in the animation" onInput={(e) => send('seek', { t: +e.currentTarget.value })} /><output>{secs(now.t)}</output></div>
    <div class="player-bar"><Button small primary icon={now.on ? 'pause' : 'play'} onClick={() => send(now.on ? 'pause' : 'play')}>{now.on ? 'Pause' : 'Play'}</Button><Button small quiet icon="repeat" onClick={() => send('replay')}>Replay</Button><Button small quiet icon="undo" data-tip="Back to how it normally looks" onClick={() => { send('reset'); }}>Reset</Button><span class="grow" />
      <Tabs items={[[1, '1×'], [0.25, 'Slow']]} value={rate} onChange={(r) => { setRate(r); send('rate', { rate: r }); }} label="Speed" /></div>
    {h > 0 && six.length > 0 && <ol class="strip" aria-label="Start to end" key={html.length}>{six.map((p, i) => <Still key={p} p={p} c={c} h={h} html={moment} label={stepName(i, six.length)} onPick={(t) => send('seek', { t })} />)}</ol>}
    <p class="player-note">{c.stand ? `The element is ${c.stand}. A plain shape shows the exact values.` : c.sample ? 'A neutral shape. Select an element on a page to see the motion on the real thing.' : c.picture ? `Played on a picture of the element${stage?.big ? ', because it is too large or too complex to copy' : ''}.` : recording ? 'Rebuilt from the values measured while you recorded.' : `The real element from the page${k < 0.98 ? `, shown at ${Math.round(k * 100)}%` : ''}${width * k > w + 2 ? ' and cut at the side' : ''}.`}{motion?.trigger === 'scroll' && !c.sample ? ' On the site the scrollbar drives it. Here it plays by itself.' : ''}</p>
  </div>;
}
// Effects that follow the pointer or the scroll cannot be a clip, so here you try the standard version yourself.
export const canTry = (m) => /^(magnetic|custom-cursor|pin)$/.test(m.id);
export function TryIt({ motion }) {
  const frame = useRef(null), html = useMemo(() => forMotion(motion, 'page').code, [motion.id]);
  useEffect(() => { const on = (e) => { if (frame.current && e.source === frame.current.contentWindow && e.data?.ready) frame.current.contentWindow.postMessage({ html }, '*'); }; addEventListener('message', on); return () => removeEventListener('message', on); }, [html]);
  return <div class="player"><iframe class="try" ref={frame} title={`Try: ${motion.name}`} src="preview.html" /><p class="player-note">{motion.id === 'pin' ? 'Scroll inside the box to try it.' : 'Move the pointer inside the box to try it.'}{motion.source === 'Reference' ? '' : ' This is the standard version, not the code of the site.'}</p></div>;
}
