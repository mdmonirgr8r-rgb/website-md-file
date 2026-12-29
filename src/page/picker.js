// The pointer: outlines what is under the cursor and hangs its name on it.
import { ours, px, textOf, under } from './dom.js';
import { nameBackground, namePart } from './identify.js';
import { childOf, containerOf, parentOf, sectionOf } from './select.js';

let ui = null;
function build() {
  const host = document.createElement('div');
  host.setAttribute('data-whatsit', ''); host.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    .box{position:fixed;left:0;top:0;border:1.5px solid #171717;box-shadow:0 0 0 1.5px #fff;border-radius:3px;display:none}
    .box.live{border:2px solid #d92d20}
    .tag{position:fixed;left:0;top:0;display:none;max-width:320px;background:#171717;color:#fff;font:500 13px/18px Inter,system-ui,sans-serif;padding:6px 10px;border-radius:8px;box-shadow:0 0 0 1px rgba(255,255,255,.18),0 4px 14px rgba(0,0,0,.25);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .tag small{font:400 12px/16px Inter,system-ui,sans-serif;color:#b5b5b5;display:block}
    .spot{position:fixed;left:0;top:0;width:25px;height:25px;margin:-12.5px 0 0 -12.5px;display:none;border:1.5px solid #171717;border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 0 1.5px #fff}
    .spot::after{content:"";position:absolute;inset:9px;border-radius:50%;box-shadow:0 0 0 1px #171717}
    .bar{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);display:none;align-items:center;gap:10px;max-width:calc(100vw - 24px);background:#fff;color:#171717;border:1px solid #e3e3e3;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.18);font:500 13px/18px Inter,system-ui,sans-serif;padding:7px 7px 7px 14px;pointer-events:auto;cursor:default;white-space:nowrap}
    .bar.up{bottom:auto;top:16px}
    .bar i{width:9px;height:9px;border-radius:50%;background:#d92d20;flex:none}.bar i[hidden]{display:none}.bar.paused i{background:#9a9a9a}
    .bar .say{font-variant-numeric:tabular-nums}
    .bar small{font:400 12px/16px Inter,system-ui,sans-serif;color:#666}
    .bar button{all:unset;box-sizing:border-box;cursor:pointer;padding:6px 11px;border-radius:7px;font:inherit;color:#171717}
    .bar button:hover{background:#f1f1f1}.bar button:focus-visible{outline:2px solid #1d64d8;outline-offset:1px}
    .bar .set{display:flex;gap:2px;background:#ececec;padding:3px;border-radius:9px}.bar .set button{padding:4px 10px;border-radius:6px;color:#555}.bar .set button:hover{background:#f7f7f7}.bar .set button[aria-pressed=true]{background:#fff;color:#171717;box-shadow:0 1px 2px rgba(0,0,0,.14)}
    .bar .end{background:#171717;color:#fff}.bar .end:hover{background:#333}
    @media (max-width:760px){.bar small{display:none}}
  </style><div class="box"></div><div class="spot"></div><div class="tag" role="status"></div><div class="bar" role="toolbar" aria-label="Whatsit"></div>`;
  document.documentElement.append(host);
  const $ = (s) => root.querySelector(s);
  return { host, box: $('.box'), tag: $('.tag'), bar: $('.bar'), spot: $('.spot') };
}
export const overlay = () => (ui?.host.isConnected ? ui : (ui = build()));
export const removeOverlay = () => { ui?.host.remove(); ui = null; };

export function frame(el, live) { const u = overlay(), r = el.getBoundingClientRect(), g = live ? 5 : 1.5; u.box.className = `box${live ? ' live' : ''}`; u.box.style.cssText = `display:block;transform:translate(${r.left - g}px,${r.top - g}px);width:${r.width + (live ? 6 : 0)}px;height:${r.height + (live ? 6 : 0)}px`; return r; }
export function outline(el, title, note) {
  const u = overlay(), r = frame(el);
  u.tag.textContent = title; if (note) { const s = document.createElement('small'); s.textContent = note; u.tag.append(s); }
  u.tag.style.display = 'block';
  const t = u.tag.getBoundingClientRect(), above = r.top - t.height - 8, y = above > 6 ? above : r.bottom + t.height + 14 < innerHeight ? r.bottom + 8 : Math.max(8, r.top + 8), x = Math.min(Math.max(8, r.left), innerWidth - t.width - 8);
  u.tag.style.transform = `translate(${x}px,${y}px)`;
}
// The bar at the edge of the page. `items` are [label, action, kind].
export function setBar({ say, note, dot, paused, choices, value, onChoose, buttons = [], up }) {
  const bar = overlay().bar, make = (t, c, text) => { const e = document.createElement(t); if (c) e.className = c; if (text) e.textContent = text; return e; };
  bar.className = `bar${up ? ' up' : ''}${paused ? ' paused' : ''}`; bar.replaceChildren(); if (dot) bar.append(make('i')); const label = make('span', 'say', say); bar.append(label);
  if (choices) { const set = make('span', 'set'); for (const [id, text, tip] of choices) { const b = make('button', '', text); b.type = 'button'; b.title = tip; b.setAttribute('aria-pressed', String(id === value)); b.onclick = () => onChoose(id); set.append(b); } bar.append(set); }
  if (note) bar.append(make('small', '', note));
  for (const [text, act, kind] of buttons) { const b = make('button', kind || '', text); b.type = 'button'; b.onclick = act; bar.append(b); }
  bar.style.display = 'flex'; return label;
}

const lead = (el) => (el instanceof SVGElement ? el.closest('svg') || el : el);
let session = null;
export const picking = () => !!session;
export function stopPicking(reason = 'stopped') { if (!session) return; const s = session; session = null; s.off(); removeOverlay(); s.done?.(null, reason); }

const LEVELS = [['element', 'Element', 'Pick exactly what is under the cursor'], ['container', 'Container', 'Pick the box that holds it'], ['section', 'Section', 'Pick the whole section of the page']];
const SAY = { select: 'Select element', record: 'Choose what to record', spot: 'Focus point' };
// The overlay catches the pointer while you aim, so hover effects do not change what is being read. Hold Alt to open hover menus.
export function startPicking(done, { hold = true, mode = 'select', level = 'element' } = {}) {
  stopPicking('restarted'); const shield = (on) => { overlay().host.style.pointerEvents = on ? 'auto' : 'none'; }; shield(true);
  let current = null, x = -1, y = -1, tick = 0; const names = new WeakMap(), spot = mode === 'spot';
  const show = (el) => {
    if (!el || ours(el)) return; current = el;
    let n = names.get(el); if (!n) { n = namePart(el); const bg = nameBackground(el); n = { title: n.name, note: noteFor(el, bg) }; names.set(el, n); }
    outline(el, n.title, n.note);
  };
  const rise = (el) => (level === 'section' ? sectionOf(el) : level === 'container' ? containerOf(el) : null) || el;
  const look = () => { tick = 0; const hit = under(x, y, ours); if (!hit) return; const el = spot ? hit : rise(lead(hit)); if (el !== current) show(el); if (spot) { const s = overlay().spot; s.style.cssText = `display:block;transform:translate(${x}px,${y}px)`; } };
  const onBar = (e) => ui && e.composedPath().includes(ui.bar);
  const move = (e) => { if (onBar(e)) return; x = e.clientX; y = e.clientY; if (!tick) tick = requestAnimationFrame(look); };
  const swallow = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
  const finish = async (el, at) => { const s = session; session = null; s.off(); if (!el) return removeOverlay(); if (ui) ui.bar.style.display = 'none'; if (!hold) removeOverlay(); try { await done(el, '', at); } finally { if (hold && !session) removeOverlay(); } };
  const up = (e) => { if (e.key === 'Alt') shield(true); };
  const click = (e) => { if (onBar(e)) return; swallow(e); if (e.type !== 'click') return; x = e.clientX; y = e.clientY; const el = spot ? under(x, y, ours) : current || rise(lead(under(x, y, ours))); finish(el, { x, y }); };
  const set = (id) => { level = id; if (current && x >= 0) { current = null; look(); } bar(); };
  const key = (e) => {
    if (e.key === 'Escape') { swallow(e); return stopPicking('escape'); }
    if (onBar(e) && /^(Enter| |Tab)$/.test(e.key)) return;
    if (!spot && e.key === 'ArrowUp' && current) { swallow(e); const p = parentOf(current); if (p) show(p); }
    if (!spot && e.key === 'ArrowDown' && current) { swallow(e); const c = childOf(current); if (c) show(c); }
    if (e.key === 'Enter' && current) { swallow(e); finish(current, x >= 0 ? { x, y } : null); }
    if (e.key === 'Alt') { swallow(e); shield(false); }
  };
  const bar = () => setBar({ say: SAY[mode], ...(spot ? { note: 'Click the exact spot whose colour and layers you want.' } : { choices: LEVELS, value: level, onChoose: set, note: '↑ goes out, ↓ goes in, Esc stops' }), buttons: [['Exit', () => stopPicking('exit'), 'end']] });
  const events = [['mousemove', move], ['scroll', () => current && show(current)], ['click', click], ['mousedown', click], ['mouseup', click], ['pointerdown', click], ['pointerup', click], ['keydown', key], ['keyup', up]];
  for (const [n, f] of events) window.addEventListener(n, f, { capture: true, passive: false });
  const cursor = document.createElement('style'); cursor.setAttribute('data-whatsit', ''); cursor.textContent = `*{cursor:${spot ? 'none' : 'crosshair'} !important}`; document.documentElement.append(cursor);
  session = { done, off() { for (const [n, f] of events) window.removeEventListener(n, f, { capture: true }); cancelAnimationFrame(tick); cursor.remove(); } }; bar();
}
function noteFor(el, bg) {
  const r = el.getBoundingClientRect(), cs = getComputedStyle(el), bits = [`${Math.round(r.width)} × ${Math.round(r.height)}`];
  if (bg) bits.push(bg.name); else if (!el.children.length && textOf(el, 4)) bits.push(`${cs.fontFamily.split(',')[0].replace(/["']/g, '')} ${Math.round(px(cs.fontSize))}/${cs.fontWeight}`);
  return bits.join(', ');
}
