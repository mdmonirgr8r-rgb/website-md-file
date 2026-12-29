// What one motion is, how sure we are, what a standard version looks like, and where to see more of it.
import { NAMES, nameOf } from './names.js';
import { CURVES, curveAt, isSpring, readTransform } from './motion.js';
import { hex, parseColour } from './colour.js';
import { motionFacts } from './motioncode.js';

// ---- Category -----------------------------------------------------------------------------------
const ENTRANCE = /^(fade-in|fade-up|fade-down|slide-in-left|slide-in-right|slide-up|slide-down|scale-in|scale-down-in|pop-in|blur-in|flip-in|rotate-in)$/;
const HOME = {
  'fade-in': 'Fade in', 'fade-up': 'Fade in', 'fade-down': 'Fade in', 'blur-in': 'Fade in', 'fade-out': 'Fade out', 'slide-out': 'Fade out', 'slide-in-left': 'Slide in', 'slide-in-right': 'Slide in', 'slide-up': 'Slide in', 'slide-down': 'Slide in', shift: 'State change', 'fade-through': 'Fade in',
  'scale-in': 'Scale in', 'scale-down-in': 'Scale in', 'pop-in': 'Spring motion', 'flip-in': '3D motion', 'rotate-in': 'Rotation', 'clip-reveal': 'Mask reveal', stagger: 'Stagger', 'text-split': 'Split text', 'text-mask': 'Text reveal', 'text-fill': 'Text reveal', typewriter: 'Text reveal',
  'webgl-scene': '3D motion', 'canvas-scene': 'Canvas motion', 'video-loop': 'Video', marquee: 'Marquee', 'line-draw': 'SVG animation', lottie: 'SVG animation', parallax: 'Parallax', 'scroll-scrub': 'Scroll-linked motion', 'scroll-scale': 'Scroll-linked motion', 'progress-bar': 'Scroll-linked motion', 'smooth-scroll': 'Smooth scroll', pin: 'Sticky scroll', 'horizontal-scroll': 'Horizontal scroll',
  'hover-tilt': '3D tilt', magnetic: 'Magnetic cursor', 'custom-cursor': 'Custom cursor', 'page-transition': 'Page transition', loading: 'Loading animation', shimmer: 'Loading animation', 'count-up': 'Counter', press: 'Micro-interaction', transition: 'State change', resize: 'State change', 'colour-shift': 'State change',
};
export function categoriesOf(m) {
  const out = [], add = (c) => c && !out.includes(c) && out.push(c);
  if (m.trigger === 'view' && (ENTRANCE.test(m.id) || /^(clip-reveal|stagger)$/.test(m.id))) add('Scroll reveal');
  if (HOME[m.id]) add(HOME[m.id]); else if (/^hover-/.test(m.id)) add(m.w > 150 && m.h > 90 ? 'Card hover' : 'Micro-interaction'); else if (m.trigger === 'loop') add('Infinite loop'); else if (m.trigger === 'scroll') add('Scroll-linked motion');
  if (m.trigger === 'loop' && m.id !== 'marquee') add('Infinite loop'); if (m.stagger > 8 || m.id === 'text-split') add('Stagger'); if (isSpring(m)) add('Spring motion'); if (m.onSvg) add('SVG animation');
  if (!out.length) add('Custom motion'); return out;
}

// ---- How we know --------------------------------------------------------------------------------
// level: high = read or running, medium = measured or library defaults, low = partly worked out.
const PROOF = {
  'CSS animation': ['high', 'Read from the site', 'The values come from the CSS of the site.'], 'Hover rule': ['high', 'Read from the site', 'The values come from the hover styles of the site.'], 'CSS transition': ['high', 'Read from the site', 'The values come from the CSS of the site.'],
  GSAP: ['high', 'Read from the site', 'The values come from the GSAP animation running on the page.'], Framer: ['high', 'Read from the site', 'The values come from the Framer settings inside the page.'], 'Web Animations': ['high', 'Read from the site', 'The values come from an animation the page was running.'],
  Recorded: ['medium', 'Measured', 'The values were measured while it played. Distances are exact. Time and speed curve are the closest fit.'], 'AOS library': ['medium', 'Reconstructed', 'The page names the preset. The distance and time are the defaults of that library.'], Elementor: ['medium', 'Reconstructed', 'The page names the preset. The distance and time are the defaults of that builder.'],
  'Scroll library': ['low', 'Reconstructed', 'The page gives a speed. How far it travels is an estimate.'], JavaScript: ['low', 'Partly inferred', 'The start state is read from the page. The time and speed curve sit inside JavaScript, so they are a sensible guess.'],
  Scene: ['high', 'Filmed from the page', 'The film shows what the page really draws. The code behind a drawn scene cannot be read, so the code below is a starting point in the same colours.'], Video: ['high', 'Filmed from the page', 'This is a video file on the page, so there is no animation code behind it.'],
  Reference: ['none', 'Standard version', 'This is the usual way to build it. It was not taken from a website.'],
};
export function proofOf(m) {
  if (!m.frames?.length && !m.scene && m.source !== 'Reference') return { level: 'medium', label: 'Reconstructed', text: 'The page clearly uses this effect. The code is a standard way to build it, not the code of the site.' };
  const [level, label, text] = PROOF[m.source] || PROOF.JavaScript, weak = m.sure === 'guess' || m.sure === 'likely';
  return { level, label, text: weak && level !== 'none' ? `${text} The name is the closest match, not a certain one.` : text };
}
export const LEVELS = { high: 'High', medium: 'Medium', low: 'Low', none: 'Reference' };

// ---- The facts, as rows --------------------------------------------------------------------------
const cap = (t) => t[0].toUpperCase() + t.slice(1), n1 = (v) => Math.round(v * 10) / 10;
const MOVES = { all: 'Everywhere in the picture', edges: 'Mostly along the edges', centre: 'Mostly in the middle', left: 'Mostly on the left', right: 'Mostly on the right', top: 'Mostly at the top', bottom: 'Mostly at the bottom', none: 'Nothing moved while it was filmed', scroll: 'It stands still until the page scrolls, then it changes with the scroll' };
export const sceneRows = (m) => { const s = m.scene; return [['Drawn by', s.engine || (m.id === 'video-loop' ? 'A video file' : 'JavaScript on a canvas')], ['Size on screen', `${s.w} × ${s.h}px`], ['Layer', s.behind ? 'Behind the content' : s.over ? 'On top of the content' : 'Part of the content'], ['Stays put while you scroll', s.fixed ? 'Yes' : 'No'], ...(s.length ? [['One round', `${Math.round(s.length * 10) / 10}s, then again`]] : []), ...(s.moves ? [['What moves', MOVES[s.moves]]] : [])]; };
export function factRows(m) {
  if (m.scene) return sceneRows(m);
  const f = motionFacts(m), a = readTransform(m.frames?.[0] || {}), z = readTransform(m.frames?.at(-1) || {}), rows = [], put = (k, v) => v && rows.push([k, v]), loops = m.iterations === -1 || m.iterations === Infinity;
  put('Starts', m.trigger === 'press' ? 'When you press it' : m.trigger === 'pointer' ? 'When the cursor is near' : f.when);
  put(m.guessTiming ? 'Duration, estimated' : 'Duration', f.duration); if (f.duration) put('Delay', f.delay || 'None'); put('Between items', f.stagger);
  put('Easing', f.easing && (f.feels ? cap(f.feels) : f.easing));
  const move = [Math.abs(a.x - z.x) > 0.1 && `${n1(a.x)}${a.unitX} to ${n1(z.x)}${z.unitX} sideways`, Math.abs(a.y - z.y) > 0.1 && `${n1(a.y)}${a.unit} to ${n1(z.y)}${z.unit} up or down`].filter(Boolean).join(', '); put('Position', move && cap(move));
  const other = f.changes.filter(([k]) => !/position|^opacity$/.test(k)); if (m.frames?.length) put('Opacity', (f.changes.find(([k]) => k === 'opacity') || []).slice(1).join(' to ') || 'Does not change');
  for (const [k, x, y] of other.slice(0, 6)) put(cap(k), `${x} to ${y}`);
  put('Scroll', { scroll: m.pinned ? 'Stays pinned while you scroll past' : 'Follows the scrollbar, forward and back', view: 'Plays once when it enters the screen' }[m.trigger] || 'Not linked to scrolling');
  put('Interaction', { hover: 'Plays when you point at it and reverses when you leave', press: 'Plays while the button is held down', pointer: 'Follows the cursor', state: 'Plays when its state changes, for example after a click' }[m.trigger] || (/smooth|cursor|page-tr/.test(m.id) ? '' : 'None'));
  if (m.frames?.length) put('Repeats', loops ? (/alternate/.test(m.direction || '') ? 'Forever, back and forth' : 'Forever') : m.iterations > 1 ? `${m.iterations} times` : 'No');
  if (m.uses > 1) put('Used on', `${m.uses} elements`); if (m.source && m.source !== 'Reference') put('Found in', m.source === 'Recorded' ? 'Your recording' : m.source);
  return rows;
}

// ---- The motion step by step: how it begins, what is in between, how it ends ----------------------
const mm = (t) => (t < 1000 ? `${Math.round(t)}ms` : `${Math.round(t / 10) / 100}s`), tint = (v) => { const p = parseColour(v); return p ? hex(p) : v; };
export function stateWords(f = {}) {
  const t = readTransform(f), out = [], far = (v, u, a, b) => Math.abs(v) > 0.5 && out.push(`${Math.round(Math.abs(v) * 10) / 10}${u} ${v > 0 ? a : b}`);
  if (f.opacity != null && +f.opacity < 0.99) out.push(+f.opacity < 0.01 ? 'invisible' : `${Math.round(f.opacity * 100)}% visible`); else if (f.opacity != null) out.push('fully visible');
  far(t.y, t.unit, 'lower', 'higher'); far(t.x, t.unitX, 'to the right', 'to the left');
  if (Math.abs(t.scaleX - 1) > 0.002 && Math.abs(t.scaleX - t.scaleY) < 0.002) out.push(`at ${Math.round(t.scaleX * 1000) / 10}% size`); else { if (Math.abs(t.scaleX - 1) > 0.002) out.push(`${Math.round(t.scaleX * 100)}% wide`); if (Math.abs(t.scaleY - 1) > 0.002) out.push(`${Math.round(t.scaleY * 100)}% tall`); }
  if (Math.abs(t.rotate) > 0.1) out.push(`turned ${Math.round(t.rotate)}°`); if (Math.abs(t.rotateX) > 0.1 || Math.abs(t.rotateY) > 0.1) out.push('tilted in depth');
  const blur = parseFloat(String(f.filter || '').match(/blur\(([\d.]+)/)?.[1] || 0); if (blur) out.push(`blurred by ${blur}px`);
  if (f.clipPath && f.clipPath !== 'none') { const n = Math.max(0, ...(f.clipPath.match(/-?[\d.]+(?=%)/g) || []).map(Number)); out.push(/^inset/.test(f.clipPath) ? (n >= 99 ? 'covered by a mask' : n > 0.5 ? `${Math.round(100 - n)}% uncovered` : 'fully uncovered') : 'cut to a shape'); }
  if (f.backgroundColor) out.push(`background ${tint(f.backgroundColor)}`); if (f.color) out.push(`text ${tint(f.color)}`); if (f.borderColor) out.push(`border ${tint(f.borderColor)}`); if (f.boxShadow) out.push(f.boxShadow === 'none' || /^rgba\(0, 0, 0, 0\)/.test(f.boxShadow) ? 'no shadow' : 'with a shadow');
  if (f.strokeDashoffset != null) out.push(Math.abs(parseFloat(f.strokeDashoffset)) > 0.01 ? 'line not drawn yet' : 'line fully drawn'); if (f.width) out.push(`${f.width} wide`); if (f.height) out.push(`${f.height} tall`);
  return out.length ? out.join(', ') : 'in its normal place and look';
}
const say1 = (t) => t[0].toUpperCase() + t.slice(1);
export function stepsOf(m) {
  if (m.numbers) return [{ name: 'Start', at: '0ms', text: `Shows ${m.numbers[0]}` }, { name: 'End', at: mm(m.duration || 1500), text: `Shows ${m.numbers[1]}` }];
  const list = m.frames || [], n = list.length; if (n < 2) return []; const scroll = m.trigger === 'scroll', dur = m.duration || 600, when = (p) => (scroll ? `${Math.round(p * 100)}% scrolled` : mm(p * dur)), out = [];
  const keep = n > 6 ? [0, Math.round((n - 1) / 4), Math.round((n - 1) / 2), Math.round(((n - 1) * 3) / 4), n - 1] : list.map((_, i) => i);
  for (const i of keep) { const p = list[i].offset ?? i / (n - 1); out.push({ p, name: i === 0 ? 'Start' : i === n - 1 ? 'End' : 'Between', at: when(p), text: say1(stateWords(list[i])) }); }
  const b = CURVES[m.easing || 'ease'] || m.easing?.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(',').map(Number);
  if (n === 2 && b && !scroll) { const half = Math.round(curveAt(b, 0.5) * 100); out.splice(1, 0, { p: 0.5, name: 'Halfway', at: when(0.5), text: half === 50 ? 'Exactly half of the way. The speed is even.' : `${half}% of the way. ${half > 60 ? 'It starts fast and slows down.' : half < 40 ? 'It starts slowly and speeds up.' : 'Slow, fast, slow.'}` }); }
  if (n === 2 && scroll) out.splice(1, 0, { p: 0.5, name: 'Halfway', at: when(0.5), text: 'Half of the way. The scrollbar is the clock.' });
  if (m.stagger > 0) out.push({ name: 'Next item', at: `+${mm(m.stagger)}`, text: `Every following item starts ${mm(m.stagger)} after the one before.` });
  if (m.iterations === -1) out.push({ name: 'Then', at: '', text: /alternate/.test(m.direction || '') ? 'It runs back to the start, again and again.' : 'It jumps to the start and goes on without a stop.' });
  if (m.trigger === 'hover') out.push({ name: 'Pointer leaves', at: '', text: 'The same way back to the start.' });
  return out;
}
// How to tell that the copy on your own site is right.
export function checkOf(m) {
  const f = motionFacts(m), a = m.frames?.length > 1 ? stateWords(m.frames[0]) : '', time = f.duration ? ` and be finished after ${f.duration}` : '';
  if (m.scene) return m.id === 'video-loop' ? 'Reload the page. The film should start by itself, without sound, and begin again at the end.' : 'Reload the page. The colours should drift slowly and lean a little toward your pointer.';
  if (!a) return 'Open the page and use the element. It should feel like the preview above.';
  return { view: `Reload the page and scroll to the element. It should begin ${a}${time}.`, load: `Reload the page. It should begin ${a}${time}.`, hover: `Point at the element. The change should take ${f.duration || 'a moment'} and go back when you leave.`, press: 'Hold the mouse button down on it, then let go. It should give way and come back.', loop: `Watch it for ${f.duration || 'one round'}. The start and the end should meet without a jump.`, scroll: 'Scroll slowly down, then up again. It should follow your scrolling both ways.', state: `Open or change the element. It should begin ${a}${time}.` }[m.trigger] || `It should begin ${a}${time}.`;
}

// ---- Standard versions, for motions people look up by name ---------------------------------------
const up = (y, more = {}) => [{ opacity: '0', transform: `translateY(${y})`, ...more }, { opacity: '1', transform: 'translateY(0px)', ...Object.fromEntries(Object.keys(more).map((k) => [k, k === 'filter' ? 'blur(0px)' : 'none'])) }];
const S = (trigger, duration, frames, extra) => ({ trigger, duration, frames, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', iterations: 1, ...extra }), loop = (duration, frames, extra) => S('loop', duration, frames, { iterations: -1, easing: 'linear', ...extra }), hover = (from, to, extra) => S('hover', 250, [from, to], { easing: 'ease-out', ...extra }), scroll = (from, to, extra) => S('scroll', 0, [from, to], { easing: 'linear', ...extra });
const t = (transform, extra) => ({ transform, ...extra });
const SAMPLES = {
  'fade-in': S('view', 600, [{ opacity: '0' }, { opacity: '1' }]), 'fade-up': S('view', 700, up('24px')), 'fade-down': S('view', 700, up('-24px')), 'fade-out': S('state', 300, [{ opacity: '1' }, { opacity: '0' }], { easing: 'ease-in' }), 'slide-out': S('state', 350, [{ opacity: '1', transform: 'translateY(0px)' }, { opacity: '0', transform: 'translateY(-24px)' }], { easing: 'ease-in' }),
  'slide-in-left': S('view', 700, [{ opacity: '0', transform: 'translateX(-48px)' }, { opacity: '1', transform: 'translateX(0px)' }]), 'slide-in-right': S('view', 700, [{ opacity: '0', transform: 'translateX(48px)' }, { opacity: '1', transform: 'translateX(0px)' }]), 'slide-up': S('view', 700, [t('translateY(100%)'), t('translateY(0%)')]), 'slide-down': S('view', 700, [t('translateY(-100%)'), t('translateY(0%)')]), shift: S('state', 300, [t('translateX(0px)'), t('translateX(24px)')]), 'fade-through': S('state', 3000, [{ offset: 0, opacity: '0' }, { offset: 0.1, opacity: '1' }, { offset: 0.9, opacity: '1' }, { offset: 1, opacity: '0' }]),
  'scale-in': S('view', 600, [{ opacity: '0', transform: 'scale(0.9)' }, { opacity: '1', transform: 'scale(1)' }]), 'scale-down-in': S('view', 900, [{ opacity: '0', transform: 'scale(1.15)' }, { opacity: '1', transform: 'scale(1)' }]), 'pop-in': S('view', 500, [{ opacity: '0', transform: 'scale(0.6)' }, { opacity: '1', transform: 'scale(1)' }], { easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }), 'blur-in': S('view', 800, up('12px', { filter: 'blur(12px)' })),
  'clip-reveal': S('view', 900, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }]), 'flip-in': S('view', 800, [{ opacity: '0', transform: 'perspective(800px) rotateX(60deg)' }, { opacity: '1', transform: 'perspective(800px) rotateX(0deg)' }]), 'rotate-in': S('view', 700, [{ opacity: '0', transform: 'rotate(-12deg)' }, { opacity: '1', transform: 'rotate(0deg)' }]),
  stagger: S('view', 600, up('20px'), { stagger: 90, count: 4 }), 'text-split': S('view', 700, up('0.6em'), { stagger: 45, count: 5, pieces: 5 }), 'text-mask': S('view', 800, [t('translateY(110%)'), t('translateY(0%)')], { stagger: 80, count: 3, clipped: true }), typewriter: S('load', 1500, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], { easing: 'steps(24)' }), 'text-fill': scroll({ opacity: '0.2' }, { opacity: '1' }),
  marquee: loop(18000, [t('translateX(0%)'), t('translateX(-50%)')]), spin: loop(1000, [t('rotate(0deg)'), t('rotate(360deg)')]), float: loop(2400, [t('translateY(0px)'), t('translateY(-12px)')], { easing: 'ease-in-out', direction: 'alternate' }), pulse: loop(1600, [{ transform: 'scale(1)', opacity: '1' }, { transform: 'scale(1.05)', opacity: '0.7' }], { easing: 'ease-in-out', direction: 'alternate' }), ping: loop(1200, [{ transform: 'scale(1)', opacity: '0.8' }, { transform: 'scale(2.2)', opacity: '0' }], { easing: 'cubic-bezier(0, 0, 0.2, 1)' }),
  blink: loop(1000, [{ opacity: '1' }, { opacity: '0' }], { easing: 'steps(2, jump-none)' }), shimmer: loop(1600, [{ backgroundPosition: '200% 0' }, { backgroundPosition: '-200% 0' }]), 'gradient-shift': loop(8000, [{ backgroundPosition: '0% 50%' }, { backgroundPosition: '100% 50%' }], { easing: 'ease-in-out', direction: 'alternate' }), orbit: loop(6000, [t('rotate(0deg) translateX(60px) rotate(0deg)'), t('rotate(360deg) translateX(60px) rotate(-360deg)')]), bounce: loop(700, [t('translateY(0px)'), t('translateY(-24px)')], { easing: 'cubic-bezier(0.33, 1, 0.68, 1)', direction: 'alternate' }), loop: loop(4000, [t('rotate(-3deg)'), t('rotate(3deg)')], { easing: 'ease-in-out', direction: 'alternate' }), loading: loop(900, [t('rotate(0deg)'), t('rotate(360deg)')]),
  shake: S('state', 400, [t('translateX(0px)'), t('translateX(-8px)'), t('translateX(8px)'), t('translateX(-5px)'), t('translateX(5px)'), t('translateX(0px)')], { easing: 'ease-in-out' }), 'line-draw': S('view', 1600, [{ strokeDashoffset: '1' }, { strokeDashoffset: '0' }], { easing: 'ease-in-out' }), 'count-up': S('view', 1500, [], { numbers: ['0', '1,200'] }),
  parallax: scroll(t('translateY(80px)'), t('translateY(-80px)')), 'scroll-scrub': scroll({ opacity: '0', transform: 'translateY(60px)' }, { opacity: '1', transform: 'translateY(0px)' }), 'scroll-scale': scroll(t('scale(0.8)'), t('scale(1)')), 'progress-bar': scroll(t('scaleX(0)'), t('scaleX(1)')), 'horizontal-scroll': scroll(t('translateX(0%)'), t('translateX(-66%)'), { pinned: true }),
  'hover-lift': hover(t('translateY(0px)'), t('translateY(-6px)')), 'hover-grow': hover(t('scale(1)'), t('scale(1.04)')), 'hover-shrink': hover(t('scale(1)'), t('scale(0.97)')), 'hover-image-zoom': hover(t('scale(1)'), t('scale(1.06)'), { onChild: true, isImage: true, duration: 600 }), 'hover-underline': hover(t('scaleX(0)'), t('scaleX(1)'), { pseudo: '::after' }), 'hover-colour': hover({ backgroundColor: '#ffffff', color: '#171717' }, { backgroundColor: '#171717', color: '#ffffff' }), 'hover-shadow': hover({ boxShadow: '0 1px 2px rgba(0,0,0,.08)' }, { boxShadow: '0 14px 30px rgba(0,0,0,.16)' }), 'hover-fade': hover({ opacity: '1' }, { opacity: '0.7' }),
  'hover-reveal': hover({ opacity: '0' }, { opacity: '1' }, { onChild: true }), 'hover-nudge': hover(t('translateX(0px)'), t('translateX(4px)'), { onChild: true }), 'hover-swap': hover(t('translateY(0%)'), t('translateY(-100%)'), { onChild: true }), 'hover-tilt': hover(t('perspective(800px) rotateX(0deg) rotateY(0deg)'), t('perspective(800px) rotateX(6deg) rotateY(-8deg)')), 'hover-generic': hover({ opacity: '1', transform: 'scale(1)' }, { opacity: '0.9', transform: 'scale(1.02)' }), press: S('press', 120, [t('scale(1)'), t('scale(0.96)')], { easing: 'ease-out' }),
  transition: S('state', 300, [{ opacity: '0.4', transform: 'scale(0.98)' }, { opacity: '1', transform: 'scale(1)' }], { easing: 'ease-in-out' }), 'colour-shift': loop(4000, [{ backgroundColor: '#e8e8e8' }, { backgroundColor: '#9a9a9a' }], { easing: 'ease-in-out', direction: 'alternate' }), resize: S('state', 350, [{ height: '0px' }, { height: '120px' }]),
};
const PLACE = { 'webgl-scene': 'loop', 'canvas-scene': 'loop', 'video-loop': 'loop', 'smooth-scroll': 'scroll', pin: 'scroll', magnetic: 'pointer', 'custom-cursor': 'pointer', 'page-transition': 'load', lottie: 'load' };
export function standard(id) { const n = nameOf(id); return { ...n, trigger: PLACE[id] || 'load', frames: [], iterations: 1, ...SAMPLES[id], source: 'Reference', sure: 'sure', why: [] }; }

// ---- Similar work to learn from ----------------------------------------------------------------------
const G = 'https://gsap.com/docs/v3/', M = 'https://motion.dev/docs/', W = 'https://developer.mozilla.org/en-US/docs/Web/';
const DOC = {
  trigger: ['GSAP ScrollTrigger', `${G}Plugins/ScrollTrigger/`], split: ['GSAP SplitText', `${G}Plugins/SplitText/`], draw: ['GSAP DrawSVG', `${G}Plugins/DrawSVGPlugin/`], smoother: ['GSAP ScrollSmoother', `${G}Plugins/ScrollSmoother/`], flip: ['GSAP Flip', `${G}Plugins/Flip/`], text: ['GSAP TextPlugin', `${G}Plugins/TextPlugin/`], quick: ['GSAP quickTo', `${G}GSAP/gsap.quickTo()/`], fromto: ['GSAP fromTo', `${G}GSAP/gsap.fromTo()/`], eases: ['GSAP ease visualiser', `${G}Eases/`], staggers: ['GSAP staggers', 'https://gsap.com/resources/getting-started/Staggers/'], seamless: ['GSAP seamless loop', `${G}HelperFunctions/helpers/seamlessLoop/`],
  mscroll: ['Motion scroll animations', `${M}react-scroll-animations`], mhover: ['Motion hover animation', `${M}react-hover-animation`], manim: ['Motion for React', `${M}react-animation`], mspring: ['Motion springs', `${M}react-transitions`], mstagger: ['Motion stagger', `${M}stagger`], msplit: ['Motion splitText', `${M}split-text`], mcursor: ['Motion cursor', `${M}cursor`], mticker: ['Motion Ticker', `${M}react-ticker`], mgest: ['Motion gestures', `${M}react-gestures`], msvg: ['Motion SVG animation', `${M}react-svg-animation`], mlayout: ['Motion layout animation', `${M}react-layout-animations`], mnumber: ['Motion AnimateNumber', `${M}react-animate-number`],
  three: ['three.js manual', 'https://threejs.org/manual/'], webgl: ['MDN: WebGL', `${W}API/WebGL_API/Tutorial`], canvas: ['MDN: Canvas', `${W}API/Canvas_API/Tutorial`], video: ['MDN: the video element', `${W}HTML/Reference/Elements/video`],
  css: ['MDN: CSS animation', `${W}CSS/animation`], sda: ['MDN: scroll-driven animations', `${W}CSS/CSS_scroll-driven_animations`], view: ['MDN: View Transitions', `${W}API/View_Transition_API`], waapi: ['MDN: Web Animations', `${W}API/Web_Animations_API`], lenis: ['Lenis', 'https://github.com/darkroomengineering/lenis'], lottie: ['Lottie docs', 'https://lottie.airbnb.tech/'],
};
const LEARN = { 'webgl-scene': ['three', 'webgl'], 'canvas-scene': ['canvas', 'webgl'], 'video-loop': ['video'], 'text-split': ['split', 'msplit', 'mstagger'], 'text-mask': ['split', 'msplit'], 'text-fill': ['split', 'trigger', 'mscroll'], typewriter: ['text'], 'line-draw': ['draw', 'msvg'], marquee: ['seamless', 'mticker'], 'count-up': ['mnumber', 'trigger'], stagger: ['staggers', 'mstagger'], magnetic: ['quick', 'mcursor', 'mspring'], 'custom-cursor': ['quick', 'mcursor'], 'hover-tilt': ['quick', 'mgest'], press: ['mgest', 'mspring'], 'smooth-scroll': ['lenis', 'smoother'], pin: ['trigger', 'sda'], 'horizontal-scroll': ['trigger', 'mscroll'], 'page-transition': ['view', 'flip', 'mlayout'], lottie: ['lottie'], resize: ['mlayout', 'flip'], 'pop-in': ['mspring', 'eases'] };
export function learnLinks(m) {
  const by = LEARN[m.id] || (m.trigger === 'scroll' ? ['trigger', 'mscroll', 'sda'] : m.trigger === 'view' ? ['trigger', 'mscroll'] : m.trigger === 'hover' ? ['mhover', 'mgest'] : m.trigger === 'loop' ? ['css', 'manim'] : ['fromto', 'manim', 'css']);
  return [...new Set([...by, ...(isSpring(m) ? ['mspring'] : []), ...(m.stagger > 8 ? ['mstagger'] : [])])].slice(0, 4).map((k) => ({ label: DOC[k][0], url: DOC[k][1] }));
}
const dash = (q) => q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function searchLinks(query, m) {
  const q = query.trim() || m?.find || 'web animation', e = encodeURIComponent(q), vector = m && /^(lottie|loading|line-draw|shimmer|spin|pulse|ping|loop|bounce|orbit)$/.test(m.id), wide = m && /scene|scroll|parallax|pin|page-transition|smooth|marquee|text-|cursor|magnetic/.test(m.id);
  const all = {
    google: ['Google', `https://www.google.com/search?q=${e}`, 'Articles and tutorials'], codepen: ['CodePen', `https://codepen.io/search/pens?q=${e}`, 'Working code to open and edit'], dribbble: ['Dribbble', `https://dribbble.com/search/${dash(q)}`, 'Designer shots'], pinterest: ['Pinterest', `https://www.pinterest.com/search/pins/?q=${e}`, 'Visual references'], awwwards: ['Awwwards', `https://www.awwwards.com/inspiration_search/${dash(q)}/`, 'Award-winning sites'], lottie: ['LottieFiles', `https://lottiefiles.com/search?q=${e}&category=animations`, 'Ready vector animations'], youtube: ['YouTube', `https://www.youtube.com/results?search_query=${encodeURIComponent(`${q} tutorial`)}`, 'Video tutorials'],
  };
  return (vector ? ['lottie', 'codepen', 'dribbble', 'pinterest', 'youtube', 'google'] : wide ? ['codepen', 'awwwards', 'youtube', 'pinterest', 'dribbble', 'google'] : ['codepen', 'dribbble', 'pinterest', 'youtube', 'google']).map((k) => ({ id: k, label: all[k][0], url: all[k][1], why: all[k][2] }));
}

// ---- Search every motion -------------------------------------------------------------------------
const MORE = {
  'webgl-scene': 'three.js shader background glow model hero', 'canvas-scene': 'particles background generative', 'video-loop': 'background video hero film',
  magnetic: 'follow mouse pointer pull attract button sticky', 'custom-cursor': 'follow mouse pointer blob dot trail', 'hover-tilt': 'mouse 3d card perspective follow', marquee: 'logos scrolling text running news infinite sideways', 'text-split': 'letters words characters headline title type kinetic appear one by one each line', 'text-mask': 'headline lines title type hidden', 'text-fill': 'words paragraph highlight read', typewriter: 'letters typing headline', 'pop-in': 'spring bouncy elastic', 'clip-reveal': 'image mask curtain wipe picture reveal', parallax: 'depth background slower layers', pin: 'sticky fixed stays apple scroll', 'horizontal-scroll': 'sideways gallery', 'page-transition': 'route navigation between pages barba', loading: 'wait spinner progress', shimmer: 'skeleton placeholder wait', 'line-draw': 'svg stroke path signature pen', lottie: 'after effects json vector svg', 'smooth-scroll': 'inertia momentum lenis locomotive', 'count-up': 'numbers stats digits', stagger: 'cascade list cards one by one', float: 'hover up down levitate', press: 'click tap button micro interaction active', resize: 'accordion open close expand collapse', 'hover-lift': 'card hover raise', 'hover-image-zoom': 'card hover picture', 'hover-underline': 'link menu line', 'hover-swap': 'button text roll', bounce: 'jump ball', 'scroll-scale': 'zoom scroll', 'progress-bar': 'reading blog', ping: 'live dot status notification',
};
const STOP = new Set('a an the of on in to and or with for that when while it is are my from at by me i like effect effects animation animations animated motion'.split(' '));
const triggerWords = { view: 'scroll reveal appears enters screen', load: 'page load start', hover: 'hover mouse over point', loop: 'infinite loop forever repeat', scroll: 'scroll linked scrub scrolltrigger', pointer: 'cursor mouse', press: 'click tap', state: 'click change state' };
const index = Object.entries(NAMES).filter(([id, n]) => n.kind === 'motion' && id !== 'custom-motion').map(([id]) => { const m = standard(id); return { m, strong: [m.name, ...m.aka, ...categoriesOf(m)].join(' ').toLowerCase(), weak: [m.says, m.find, MORE[id], triggerWords[m.trigger], ...learnLinks(m).map((l) => l.label)].join(' ').toLowerCase() }; });
export function searchMotions(query, page = []) {
  const words = query.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w)), stem = (w) => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w), score = (strong, weak) => { let s = 0, hit = 0; for (const w of words.map(stem)) { const a = new RegExp(`\\b${w}`).test(strong), b = new RegExp(`\\b${w}`).test(weak); if (a || b) hit++; s += a ? 3 : b ? 1 : 0; } return hit >= Math.ceil(words.length * 0.6) ? s * (hit === words.length ? 2 : 1) : 0; };
  if (!words.length) return { here: page, all: index.map((x) => x.m) };
  const rank = (list, f) => list.map((x) => [f(x), x]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
  const text = (m) => [[m.name, ...(m.aka || []), ...categoriesOf(m), m.on].join(' ').toLowerCase(), [m.says, m.source, MORE[m.id], triggerWords[m.trigger]].join(' ').toLowerCase()];
  return { here: rank(page, (m) => score(...text(m))), all: rank(index, (x) => score(x.strong, x.weak)).map((x) => x.m) };
}
