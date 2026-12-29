// Prints one motion for every place people paste it.
import { hex, parseColour } from './colour.js';
import { readTransform, gsapEase, easingWords } from './motion.js';

const kebab = (k) => (k.startsWith('webkit') ? '-' : '') + k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
const secs = (ms) => `${Math.round(ms) / 1000}`;
const cssTime = (ms) => (ms >= 1000 ? `${Math.round(ms / 10) / 100}s` : `${Math.round(ms)}ms`);
const clean = (f) => Object.entries(f).filter(([k, v]) => v != null && v !== '' && !['offset', 'easing', 'composite', 'computedOffset'].includes(k));
export const motionClass = (m) => m.id.replace(/^hover-/, '');

export function framesCss(m, name) {
  const n = m.frames.length;
  return `@keyframes ${name} {\n${m.frames.map((f, i) => `  ${Math.round((f.offset ?? i / Math.max(1, n - 1)) * 1000) / 10}% { ${clean(f).map(([k, v]) => `${kebab(k)}: ${v};`).join(' ')} }`).join('\n')}\n}`;
}
const REDUCED = (sel) => `@media (prefers-reduced-motion: reduce) {\n  ${sel} { animation: none; transition: none; }\n}`;

export function motionCss(m) {
  const cls = motionClass(m), dur = cssTime(m.duration || 600), ease = m.easing || 'ease';
  if (m.id === 'count-up') return `/* Add to your page, then give the number: <span data-count="${(m.numbers?.[1] || '100').replace(/"/g, '')}"></span> */`;
  if (m.trigger === 'hover') {
    const a = m.frames[0], z = m.frames[m.frames.length - 1], props = clean(z).map(([k]) => kebab(k));
    const inner = m.onChild ? `.${cls} > *` : `.${cls}`, on = m.onChild ? `.${cls}:hover > *` : `.${cls}:hover`;
    const pe = m.pseudo || '';
    return `${m.isImage && m.onChild ? `.${cls} { overflow: hidden; }\n` : ''}${inner}${pe} {\n${clean(a).map(([k, v]) => `  ${kebab(k)}: ${v};`).join('\n')}\n  transition: ${props.map((p) => `${p} ${dur} ${ease}`).join(', ')};\n}\n${on}${pe} {\n${clean(z).map(([k, v]) => `  ${kebab(k)}: ${v};`).join('\n')}\n}\n${REDUCED(inner + pe)}`;
  }
  const frames = m.raw || framesCss(m, cls);
  const title = (m.raw?.match(/@keyframes\s+([^\s{]+)/) || [])[1] || cls;
  if (m.trigger === 'scroll') return `.${cls} {\n  animation: ${title} linear both;\n  animation-timeline: view();\n  animation-range: ${m.range || 'cover 0% cover 100%'};\n}\n${frames}\n${REDUCED(`.${cls}`)}`;
  const loops = m.iterations === Infinity || m.iterations === -1;
  const line = `${title} ${dur} ${ease}${m.delay ? ` ${cssTime(m.delay)}` : ''}${loops ? ' infinite' : ' both'}${m.direction && m.direction !== 'normal' ? ` ${m.direction}` : ''}`;
  const extra = m.id === 'marquee' ? `/* Put the content twice inside .${cls}, side by side, so the loop has no seam. */\n.${cls}-frame { overflow: hidden; }\n.${cls} { display: flex; width: max-content; }\n` : '';
  if (loops || m.trigger === 'load') return `${extra}.${cls} { animation: ${line}; }\n${m.stagger ? `.${cls}:nth-child(n) { animation-delay: calc(var(--i, 0) * ${Math.round(m.stagger)}ms); }\n` : ''}${frames}\n${REDUCED(`.${cls}`)}`;
  return `.${cls} { opacity: 0; }\n.${cls}.is-visible {\n  opacity: 1;\n  animation: ${line};\n${m.stagger ? `  animation-delay: calc(var(--i, 0) * ${Math.round(m.stagger)}ms);\n` : ''}}\n${frames}\n@media (prefers-reduced-motion: reduce) {\n  .${cls} { opacity: 1; animation: none; }\n}`;
}

export function motionJs(m) {
  const cls = motionClass(m);
  if (m.id === 'count-up') return `const run = (el) => {\n  const end = parseFloat(el.dataset.count.replace(/[^\\d.]/g, ''));\n  const [before, after] = el.dataset.count.split(/[\\d.,]+/);\n  const start = performance.now();\n  const step = (now) => {\n    const p = Math.min(1, (now - start) / ${m.duration || 1500});\n    el.textContent = before + Math.round(end * (1 - (1 - p) ** 3)).toLocaleString() + (after || '');\n    if (p < 1) requestAnimationFrame(step);\n  };\n  requestAnimationFrame(step);\n};\nconst seen = new IntersectionObserver((entries) => entries.forEach((e) => {\n  if (e.isIntersecting) { run(e.target); seen.unobserve(e.target); }\n}));\ndocument.querySelectorAll('[data-count]').forEach((el) => seen.observe(el));`;
  if (m.id === 'typewriter') return `document.querySelectorAll('.typewriter').forEach((el) => {\n  const text = el.textContent; el.textContent = '';\n  [...text].forEach((c, i) => setTimeout(() => { el.textContent += c; }, i * ${Math.max(20, Math.round((m.duration || 1500) / 30))}));\n});`;
  if (m.trigger !== 'view') return '';
  return `// Plays once, the first time each element enters the screen.\nconst seen = new IntersectionObserver((entries) => entries.forEach((e) => {\n  if (e.isIntersecting) { e.target.classList.add('is-visible'); seen.unobserve(e.target); }\n}), { threshold: 0.2 });\ndocument.querySelectorAll('.${cls}').forEach((el, i) => {\n${m.stagger ? "  el.style.setProperty('--i', [...el.parentElement.children].indexOf(el));\n" : ''}  seen.observe(el);\n});`;
}

const vars = (f, forGsap) => {
  const t = readTransform(f), o = {};
  if (f.opacity != null) o[forGsap ? 'autoAlpha' : 'opacity'] = +f.opacity;
  if (f.transform || f.translate || f.scale || f.rotate) {
    const put = (k, v, u) => { o[u === '%' && forGsap ? `${k}Percent` : k] = u === '%' && !forGsap ? `${v}%` : +v.toFixed(2); };
    put('x', t.x, t.unitX); put('y', t.y, t.unit);
    if (Math.abs(t.scaleX - t.scaleY) < 0.01) o.scale = +t.scaleX.toFixed(3); else { o.scaleX = +t.scaleX.toFixed(3); o.scaleY = +t.scaleY.toFixed(3); }
    o[forGsap ? 'rotation' : 'rotate'] = +t.rotate.toFixed(1); o[forGsap ? 'rotationX' : 'rotateX'] = +t.rotateX.toFixed(1); o[forGsap ? 'rotationY' : 'rotateY'] = +t.rotateY.toFixed(1);
  }
  for (const [k, v] of clean(f)) if (!['opacity', 'transform', 'translate', 'scale', 'rotate'].includes(k)) o[k] = /^-?[\d.]+$/.test(v) ? +v : v;
  return o;
};
function pair(m, forGsap) {
  const a = vars(m.frames[0] || {}, forGsap), z = vars(m.frames[m.frames.length - 1] || {}, forGsap);
  const still = { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotate: 0, rotation: 0, rotateX: 0, rotateY: 0, rotationX: 0, rotationY: 0, xPercent: 0, yPercent: 0, opacity: 1, autoAlpha: 1 };
  for (const k of new Set([...Object.keys(a), ...Object.keys(z)])) { a[k] ??= still[k]; z[k] ??= still[k]; if (a[k] === z[k] || a[k] == null || z[k] == null) { delete a[k]; delete z[k]; } }
  return [a, z];
}
const obj = (o) => `{ ${Object.entries(o).map(([k, v]) => `${k}: ${typeof v === 'string' ? JSON.stringify(v) : v}`).join(', ')} }`;
const objOpen = (o, extra) => `{ ${[...Object.entries(o).map(([k, v]) => `${k}: ${typeof v === 'string' ? JSON.stringify(v) : v}`), ...extra].join(', ')} }`;

export function motionGsap(m) {
  const cls = motionClass(m), [a, z] = pair(m, true), loops = m.iterations === Infinity || m.iterations === -1;
  if (m.id === 'count-up') return `gsap.registerPlugin(ScrollTrigger);\ngsap.from(".count", {\n  textContent: 0, duration: ${secs(m.duration || 1500)}, ease: "power2.out", snap: { textContent: 1 },\n  scrollTrigger: ".count"\n});`;
  if (m.id === 'smooth-scroll') return `import Lenis from "lenis";\nconst lenis = new Lenis();\nlenis.on("scroll", ScrollTrigger.update);\ngsap.ticker.add((t) => lenis.raf(t * 1000));\ngsap.ticker.lagSmoothing(0);`;
  if (m.trigger === 'hover') return `document.querySelectorAll(".${cls}").forEach((el) => {\n  const target = ${m.onChild ? 'el.firstElementChild' : 'el'};\n  const move = gsap.to(target, ${objOpen(z, [`duration: ${secs(m.duration || 300)}`, `ease: "${gsapEase(m.easing)}"`, 'paused: true'])});\n  el.addEventListener("mouseenter", () => move.play());\n  el.addEventListener("mouseleave", () => move.reverse());\n});`;
  const timing = [`duration: ${secs(m.duration || 600)}`, `ease: "${gsapEase(m.easing)}"`];
  if (m.delay) timing.push(`delay: ${secs(m.delay)}`);
  if (m.stagger) timing.push(`stagger: ${secs(m.stagger)}`);
  if (m.trigger === 'scroll') return `gsap.registerPlugin(ScrollTrigger);\ngsap.fromTo(".${cls}", ${obj(a)}, ${objOpen(z, ['ease: "none"', `scrollTrigger: { trigger: ".${cls}", start: "${m.st?.start || 'top bottom'}", end: "${m.st?.end || 'bottom top'}", scrub: ${m.st?.scrub ?? true}${m.pinned ? ', pin: true' : ''} }`])});`;
  if (loops && m.frames.length > 2) return `gsap.to(".${cls}", {\n  keyframes: [${m.frames.slice(1).map((f) => obj(vars(f, true))).join(', ')}],\n  duration: ${secs(m.duration || 2000)}, ease: "${gsapEase(m.easing)}", repeat: -1\n});`;
  if (loops) return `gsap.fromTo(".${cls}", ${obj(a)}, ${objOpen(z, [...timing, 'repeat: -1', ...(/alternate/.test(m.direction || '') ? ['yoyo: true'] : [])])});`;
  const st = m.trigger === 'view' ? [`scrollTrigger: { trigger: ".${cls}", start: "${m.st?.start || 'top 85%'}" }`] : [];
  return `${st.length ? 'gsap.registerPlugin(ScrollTrigger);\n' : ''}gsap.fromTo(".${cls}", ${obj(a)}, ${objOpen(z, [...timing, ...st])});`;
}

export function motionReact(m) {
  const [a, z] = pair(m, false), b = (m.easing || '').match(/cubic-bezier\(([^)]+)\)/)?.[1];
  const name = { linear: '"linear"', 'ease-in': '"easeIn"', 'ease-out': '"easeOut"', 'ease-in-out': '"easeInOut"' }[m.easing] || (b ? `[${b}]` : '"easeOut"');
  const spring = m.overshoot || /^linear\(/.test(m.easing || '');
  const loops = m.iterations === Infinity || m.iterations === -1;
  const t = spring ? '{ type: "spring", stiffness: 260, damping: 18 }' : `{ duration: ${secs(m.duration || 600)}, ease: ${name}${m.delay ? `, delay: ${secs(m.delay)}` : ''}${loops ? `, repeat: Infinity${/alternate/.test(m.direction || '') ? ', repeatType: "reverse"' : ''}` : ''} }`;
  if (m.trigger === 'hover') return `import { motion } from "motion/react";\n\n<motion.div whileHover={${obj(z)}} transition={${t}}>\n  …\n</motion.div>`;
  if (m.trigger === 'scroll') { const k = Object.keys(z)[0] || 'y'; return `import { motion, useScroll, useTransform } from "motion/react";\nimport { useRef } from "react";\n\nexport function ${pascal(m.id)}({ children }) {\n  const ref = useRef(null);\n  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });\n  const ${k} = useTransform(scrollYProgress, [0, 1], [${JSON.stringify(a[k])}, ${JSON.stringify(z[k])}]);\n  return <motion.div ref={ref} style={{ ${k} }}>{children}</motion.div>;\n}`; }
  if (loops) { const keys = Object.keys(z), many = m.frames.length > 2 ? m.frames.map((f) => vars(f, false)) : null; const anim = many ? `{ ${keys.concat(Object.keys(many[1] || {}).filter((k) => !keys.includes(k) && many.some((v) => v[k] !== many[0][k]))).map((k) => `${k}: [${many.map((v) => JSON.stringify(v[k] ?? 0)).join(', ')}]`).join(', ')} }` : obj(z); return `import { motion } from "motion/react";\n\n<motion.div${many ? '' : ` initial={${obj(a)}}`} animate={${anim}} transition={${t}}>\n  …\n</motion.div>`; }
  if (m.stagger) return `import { motion } from "motion/react";\n\nconst list = { show: { transition: { staggerChildren: ${secs(m.stagger)} } } };\nconst item = {\n  hidden: ${obj(a)},\n  show: { ...${obj(z)}, transition: ${t} },\n};\n\n<motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>\n  {items.map((x) => <motion.li key={x.id} variants={item}>{x.label}</motion.li>)}\n</motion.ul>`;
  return `import { motion } from "motion/react";\n\n<motion.div\n  initial={${obj(a)}}\n  ${m.trigger === 'view' ? 'whileInView' : 'animate'}={${obj(z)}}\n  ${m.trigger === 'view' ? 'viewport={{ once: true, amount: 0.2 }}\n  ' : ''}transition={${t}}\n>\n  …\n</motion.div>`;
}
const pascal = (s) => s.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());

// Plain sentence with the exact numbers.
// An element without words is labelled with its tag, which means nothing to a visitor.
export const spoken = (on) => (on && !/^[a-z][a-z0-9-]*$/.test(on) ? on : '');
export function motionFacts(m) {
  const [a, z] = pair(m, false), W = { opacity: 'opacity', x: 'horizontal position', y: 'vertical position', scale: 'scale', scaleX: 'width scale', scaleY: 'height scale', rotate: 'rotation', rotateX: 'X rotation', rotateY: 'Y rotation', filter: 'blur' };
  const unit = (k, v) => (typeof v === 'number' && (k === 'x' || k === 'y') ? `${v}px` : typeof v === 'number' && /rotate/.test(k) ? `${v}°` : v);
  // A pulse starts and ends the same, so describe the frame in the middle that differs most.
  if (!Object.keys(z).length && m.frames.length > 2) { const mid = m.frames.slice(1, -1).map((f) => pair({ frames: [m.frames[0], f] }, false)).sort((x, y) => Object.keys(y[1]).length - Object.keys(x[1]).length)[0]; if (mid) { Object.assign(a, mid[0]); Object.assign(z, mid[1]); } }
  const hexed = (v) => (typeof v === 'string' ? v.replace(/rgba?\([^()]*\)/g, (c) => { const p = parseColour(c); return p ? hex(p) : c; }) : v), called = (k) => (k === 'filter' && !/blur/.test(`${a[k]}${z[k]}`) ? (/brightness/.test(`${a[k]}${z[k]}`) ? 'brightness' : 'filter') : W[k] || kebab(k).replace(/-/g, ' '));
  const parts = Object.keys(z).filter((k) => !/^(pointerEvents|visibility|zIndex)$/.test(k)).map((k) => [called(k), hexed(unit(k, a[k])), hexed(unit(k, z[k]))]);
  const when = { view: 'When it scrolls into view', load: 'When the page loads', hover: 'When you point at it', loop: 'All the time, on repeat', scroll: 'Tied to the scroll position', state: 'When its state changes' }[m.trigger] || 'When the page loads';
  return { when, changes: parts, duration: m.trigger === 'scroll' ? null : m.duration ? cssTime(m.duration) : null, delay: m.delay ? cssTime(m.delay) : null, stagger: m.stagger ? cssTime(m.stagger) : null, easing: m.trigger === 'scroll' ? null : m.easing, feels: m.trigger === 'scroll' ? null : easingWords(m.easing) };
}
