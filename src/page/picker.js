// The pointer: outlines what is under the cursor and hangs its name on it.
import { ours, px, textOf, under } from './dom.js';
import { nameBackground, namePart } from './identify.js';

let ui = null;
function build() {
  const host = document.createElement('div');
  host.setAttribute('data-whatsit', ''); host.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    .box{position:fixed;left:0;top:0;border:1.5px solid #171717;box-shadow:0 0 0 1.5px #fff;border-radius:3px;display:none}
    .tag{position:fixed;left:0;top:0;display:none;max-width:320px;background:#171717;color:#fff;font:500 13px/18px Inter,system-ui,sans-serif;padding:6px 10px;border-radius:8px;box-shadow:0 0 0 1px rgba(255,255,255,.18),0 4px 14px rgba(0,0,0,.25);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .tag small{font:400 12px/16px Inter,system-ui,sans-serif;color:#b5b5b5;display:block}
    .bar{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);display:none;align-items:center;gap:12px;background:#fff;color:#171717;border:1px solid #e3e3e3;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.18);font:500 13px/18px Inter,system-ui,sans-serif;padding:8px 8px 8px 14px;pointer-events:auto}
    .bar i{width:9px;height:9px;border-radius:50%;background:#d92d20;flex:none}
    .bar button{all:unset;cursor:pointer;background:#171717;color:#fff;padding:6px 12px;border-radius:7px;font:inherit}
    .bar button:focus-visible{outline:2px solid #1d64d8;outline-offset:2px}
    .bar progress{width:80px;height:4px;appearance:none;border:0;border-radius:4px;overflow:hidden;background:#ececec}
    .bar progress::-webkit-progress-bar{background:#ececec}.bar progress::-webkit-progress-value{background:#171717}
  </style><div class="box"></div><div class="tag" role="status"></div><div class="bar"><i></i><span></span><progress max="1" value="0"></progress><button type="button">Stop</button></div>`;
  document.documentElement.append(host);
  const $ = (s) => root.querySelector(s);
  return { host, box: $('.box'), tag: $('.tag'), bar: $('.bar'), barText: $('.bar span'), meter: $('.bar progress'), stop: $('.bar button') };
}
export const overlay = () => (ui?.host.isConnected ? ui : (ui = build()));
export const removeOverlay = () => { ui?.host.remove(); ui = null; };

export function outline(el, title, note) {
  const u = overlay(), r = el.getBoundingClientRect();
  u.box.style.cssText = `display:block;transform:translate(${r.left - 1.5}px,${r.top - 1.5}px);width:${r.width}px;height:${r.height}px`;
  u.tag.textContent = title; if (note) { const s = document.createElement('small'); s.textContent = note; u.tag.append(s); }
  u.tag.style.display = 'block';
  const t = u.tag.getBoundingClientRect(), above = r.top - t.height - 8, y = above > 6 ? above : r.bottom + t.height + 14 < innerHeight ? r.bottom + 8 : Math.max(8, r.top + 8), x = Math.min(Math.max(8, r.left), innerWidth - t.width - 8);
  u.tag.style.transform = `translate(${x}px,${y}px)`;
}

const lead = (el) => (el instanceof SVGElement ? el.closest('svg') || el : el);
let session = null;
export const picking = () => !!session;
export function stopPicking(reason = 'stopped') { if (!session) return; const s = session; session = null; s.off(); removeOverlay(); s.done?.(null, reason); }

// The overlay catches the pointer while you aim, so hover effects do not change what is being read. Hold Alt to open hover menus.
export function startPicking(done, { hold = true } = {}) {
  stopPicking('restarted'); const shield = (on) => { overlay().host.style.pointerEvents = on ? 'auto' : 'none'; }; shield(true);
  let current = null, x = -1, y = -1, frame = 0; const names = new WeakMap();
  const show = (el) => {
    if (!el || ours(el)) return; current = el;
    let n = names.get(el); if (!n) { n = namePart(el); const bg = nameBackground(el); n = { title: n.name, note: noteFor(el, bg) }; names.set(el, n); }
    outline(el, n.title, n.note);
  };
  const look = () => { frame = 0; const el = under(x, y, ours); if (el && lead(el) !== current) show(lead(el)); };
  const move = (e) => { x = e.clientX; y = e.clientY; if (!frame) frame = requestAnimationFrame(look); };
  const swallow = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
  const finish = async (el) => { const s = session; session = null; s.off(); if (!el) return removeOverlay(); if (!hold) removeOverlay(); try { await done(el); } finally { if (hold && !session) removeOverlay(); } };
  const up = (e) => { if (e.key === 'Alt') shield(true); };
  const click = (e) => { swallow(e); if (e.type !== 'click') return; const el = current || lead(under(e.clientX, e.clientY, ours)); finish(el); };
  const key = (e) => {
    if (e.key === 'Escape') { swallow(e); return stopPicking('escape'); }
    if (e.key === 'ArrowUp' && current?.parentElement && current.parentElement !== document.documentElement) { swallow(e); show(current.parentElement); }
    if (e.key === 'ArrowDown' && current?.firstElementChild) { swallow(e); show(current.firstElementChild); }
    if (e.key === 'Enter' && current) { swallow(e); finish(current); }
    if (e.key === 'Alt') { swallow(e); shield(false); }
  };
  const events = [['mousemove', move], ['scroll', () => current && show(current)], ['click', click], ['mousedown', click], ['mouseup', click], ['pointerdown', click], ['pointerup', click], ['keydown', key], ['keyup', up]];
  for (const [n, f] of events) window.addEventListener(n, f, { capture: true, passive: false });
  const cursor = document.createElement('style'); cursor.setAttribute('data-whatsit', ''); cursor.textContent = '*{cursor:crosshair !important}'; document.documentElement.append(cursor);
  session = { done, off() { for (const [n, f] of events) window.removeEventListener(n, f, { capture: true }); cancelAnimationFrame(frame); cursor.remove(); } };
}
function noteFor(el, bg) {
  const r = el.getBoundingClientRect(), cs = getComputedStyle(el), bits = [`${Math.round(r.width)} × ${Math.round(r.height)}`];
  if (bg) bits.push(bg.name); else if (!el.children.length && textOf(el, 4)) bits.push(`${cs.fontFamily.split(',')[0].replace(/["']/g, '')} ${Math.round(px(cs.fontSize))}/${cs.fontWeight}`);
  return bits.join(', ');
}
