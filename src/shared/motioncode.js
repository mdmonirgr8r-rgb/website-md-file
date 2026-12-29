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
  if (RECIPES[m.id] && !m.frames?.length) return RECIPES[m.id].css;
  const cls = motionClass(m), dur = cssTime(m.duration || 600), ease = m.easing || 'ease';
  if (m.id === 'count-up') return `/* Add to your page, then give the number: <span data-count="${(m.numbers?.[1] || '100').replace(/"/g, '')}"></span> */`;
  if (m.trigger === 'hover' || m.trigger === 'press') {
    const on1 = m.trigger === 'press' ? 'active' : 'hover', a = m.frames[0], z = m.frames[m.frames.length - 1], props = clean(z).map(([k]) => kebab(k));
    const inner = m.onChild ? `.${cls} > *` : `.${cls}`, on = m.onChild ? `.${cls}:${on1} > *` : `.${cls}:${on1}`;
    const pe = m.pseudo || '';
    return `${m.isImage && m.onChild ? `.${cls} { overflow: hidden; }\n` : ''}${inner}${pe} {\n${clean(a).map(([k, v]) => `  ${kebab(k)}: ${v};`).join('\n')}\n  transition: ${props.map((p) => `${p} ${dur} ${ease}`).join(', ')};\n}\n${on}${pe} {\n${clean(z).map(([k, v]) => `  ${kebab(k)}: ${v};`).join('\n')}\n}\n${REDUCED(inner + pe)}`;
  }
  const frames = m.raw || framesCss(m, cls);
  const title = (m.raw?.match(/@keyframes\s+([^\s{]+)/) || [])[1] || cls;
  if (m.trigger === 'scroll') return `.${cls} {\n  animation: ${title} linear both;\n  animation-timeline: view();\n  animation-range: ${m.range || 'cover 0% cover 100%'};\n}\n${frames}\n${REDUCED(`.${cls}`)}`;
  const loops = m.iterations === Infinity || m.iterations === -1;
  const line = `${title} ${dur} ${ease}${m.delay ? ` ${cssTime(m.delay)}` : ''}${loops ? ' infinite' : ' both'}${m.direction && m.direction !== 'normal' ? ` ${m.direction}` : ''}`;
  const extra = m.id === 'marquee' ? `/* Put the content twice inside .${cls}, side by side, so the loop has no seam. */\n.${cls}-frame { overflow: hidden; }\n.${cls} { display: flex; width: max-content; }\n` : '';
  if (m.trigger === 'state') return `/* Add the class is-on to play it. */\n.${cls}.is-on { animation: ${line}; }\n${frames}\n${REDUCED(`.${cls}.is-on`)}`;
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
  if (RECIPES[m.id] && !m.frames?.length) return RECIPES[m.id].gsap || '';
  const cls = motionClass(m), [a, z] = pair(m, true), loops = m.iterations === Infinity || m.iterations === -1;
  if (m.id === 'count-up') return `gsap.registerPlugin(ScrollTrigger);\ngsap.from(".count", {\n  textContent: 0, duration: ${secs(m.duration || 1500)}, ease: "power2.out", snap: { textContent: 1 },\n  scrollTrigger: ".count"\n});`;
  if (m.id === 'smooth-scroll') return `import Lenis from "lenis";\nconst lenis = new Lenis();\nlenis.on("scroll", ScrollTrigger.update);\ngsap.ticker.add((t) => lenis.raf(t * 1000));\ngsap.ticker.lagSmoothing(0);`;
  if (m.trigger === 'hover') return `document.querySelectorAll(".${cls}").forEach((el) => {\n  const target = ${m.onChild ? 'el.firstElementChild' : 'el'};\n  const move = gsap.to(target, ${objOpen(z, [`duration: ${secs(m.duration || 300)}`, `ease: "${gsapEase(m.easing)}"`, 'paused: true'])});\n  el.addEventListener("mouseenter", () => move.play());\n  el.addEventListener("mouseleave", () => move.reverse());\n});`;
  if (m.trigger === 'press') return `document.querySelectorAll(".${cls}").forEach((el) => {\n  const move = gsap.to(el, ${objOpen(z, [`duration: ${secs(m.duration || 120)}`, `ease: "${gsapEase(m.easing)}"`, 'paused: true'])});\n  el.addEventListener("pointerdown", () => move.play());\n  ["pointerup", "pointerleave"].forEach((name) => el.addEventListener(name, () => move.reverse()));\n});`;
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
  if (RECIPES[m.id] && !m.frames?.length) return RECIPES[m.id].motion || '';
  if (m.id === 'count-up') return COUNT_MOTION(m);
  const [a, z] = pair(m, false), b = (m.easing || '').match(/cubic-bezier\(([^)]+)\)/)?.[1];
  const name = { linear: '"linear"', 'ease-in': '"easeIn"', 'ease-out': '"easeOut"', 'ease-in-out': '"easeInOut"' }[m.easing] || (b ? `[${b}]` : '"easeOut"');
  const spring = m.overshoot || /^linear\(/.test(m.easing || '');
  const loops = m.iterations === Infinity || m.iterations === -1;
  const t = spring ? '{ type: "spring", stiffness: 260, damping: 18 }' : `{ duration: ${secs(m.duration || 600)}, ease: ${name}${m.delay ? `, delay: ${secs(m.delay)}` : ''}${loops ? `, repeat: Infinity${/alternate/.test(m.direction || '') ? ', repeatType: "reverse"' : ''}` : ''} }`;
  if (m.trigger === 'press') return `import { motion } from "motion/react";\n\n<motion.button whileTap={${obj(z)}} transition={${t}}>\n  …\n</motion.button>`;
  if (m.trigger === 'hover') return `import { motion } from "motion/react";\n\n<motion.div whileHover={${obj(z)}} transition={${t}}>\n  …\n</motion.div>`;
  if (m.trigger === 'scroll') { const k = Object.keys(z)[0] || 'y'; return `import { motion, useScroll, useTransform } from "motion/react";\nimport { useRef } from "react";\n\nexport function ${pascal(m.id)}({ children }) {\n  const ref = useRef(null);\n  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });\n  const ${k} = useTransform(scrollYProgress, [0, 1], [${JSON.stringify(a[k])}, ${JSON.stringify(z[k])}]);\n  return <motion.div ref={ref} style={{ ${k} }}>{children}</motion.div>;\n}`; }
  if (loops) { const keys = Object.keys(z), many = m.frames.length > 2 ? m.frames.map((f) => vars(f, false)) : null; const anim = many ? `{ ${keys.concat(Object.keys(many[1] || {}).filter((k) => !keys.includes(k) && many.some((v) => v[k] !== many[0][k]))).map((k) => `${k}: [${many.map((v) => JSON.stringify(v[k] ?? 0)).join(', ')}]`).join(', ')} }` : obj(z); return `import { motion } from "motion/react";\n\n<motion.div${many ? '' : ` initial={${obj(a)}}`} animate={${anim}} transition={${t}}>\n  …\n</motion.div>`; }
  if (m.stagger) return `import { motion } from "motion/react";\n\nconst list = { show: { transition: { staggerChildren: ${secs(m.stagger)} } } };\nconst item = {\n  hidden: ${obj(a)},\n  show: { ...${obj(z)}, transition: ${t} },\n};\n\n<motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>\n  {items.map((x) => <motion.li key={x.id} variants={item}>{x.label}</motion.li>)}\n</motion.ul>`;
  return `import { motion } from "motion/react";\n\n<motion.div\n  initial={${obj(a)}}\n  ${m.trigger === 'view' ? 'whileInView' : 'animate'}={${obj(z)}}\n  ${m.trigger === 'view' ? 'viewport={{ once: true, amount: 0.2 }}\n  ' : ''}transition={${t}}\n>\n  …\n</motion.div>`;
}
export const pascal = (s) => s.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());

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
  const when = { view: 'When it scrolls into view', load: 'When the page loads', hover: 'When you point at it', loop: 'All the time, on repeat', scroll: 'Tied to the scroll position', state: 'When its state changes', press: 'When you press it', pointer: 'When the cursor is near' }[m.trigger] || 'When the page loads';
  return { when, changes: parts, duration: m.trigger === 'scroll' ? null : m.duration ? cssTime(m.duration) : null, delay: m.delay ? cssTime(m.delay) : null, stagger: m.stagger ? cssTime(m.stagger) : null, easing: m.trigger === 'scroll' ? null : m.easing, feels: m.trigger === 'scroll' ? null : easingWords(m.easing) };
}

// ---- Plain JavaScript, using the animation engine built into every browser ------------------------
const forever = (m) => m.iterations === Infinity || m.iterations === -1;
const wobbly = (m) => Math.max(1, Math.round(m.duration || 600));
export const waapiFrames = (m) => m.frames.map((f) => ({ ...Object.fromEntries(clean(f)), ...(f.offset != null && m.frames.length > 2 && { offset: Math.round(f.offset * 1000) / 1000 }) }));
const keyframes = (m) => `const frames = [\n${waapiFrames(m).map((f) => `  ${obj(f)},`).join('\n')}\n];`;
const timingOf = (m) => `const timing = { duration: ${m.trigger === 'scroll' ? 1000 : wobbly(m)}, easing: ${JSON.stringify(m.trigger === 'scroll' ? 'linear' : m.easing || 'ease')}${m.delay && m.trigger !== 'scroll' ? `, delay: ${Math.round(m.delay)}` : ''}, ${forever(m) ? `iterations: Infinity${m.direction && m.direction !== 'normal' ? `, direction: "${m.direction}"` : ''}` : 'fill: "both"'} };`;
const pseudo = (m) => (m.pseudo ? `, pseudoElement: "${m.pseudo}"` : '');
// One element. `el` is the element, `i` its place in the row.
function playOne(m) {
  const child = m.onChild ? 'el.firstElementChild || el' : 'el', opts = `{ ...timing${m.stagger ? `, delay: ${Math.round(m.delay || 0)} + i * ${Math.round(m.stagger)}` : ''}${pseudo(m)} }`;
  if (m.trigger === 'hover' || m.trigger === 'press') { const [a, b] = m.trigger === 'hover' ? ['mouseenter', ['mouseleave']] : ['pointerdown', ['pointerup', 'pointerleave']]; return `const move = (${child}).animate(frames, ${opts});\nmove.pause();\nel.addEventListener("${a}", () => { move.playbackRate = 1; move.play(); });\n${b.map((x) => `el.addEventListener("${x}", () => { move.playbackRate = -1; move.play(); });`).join('\n')}`; }
  if (m.trigger === 'scroll') return `const move = el.animate(frames, timing);\nmove.pause();\nconst follow = () => {\n  const box = el.getBoundingClientRect();\n  const seen = (innerHeight - box.top) / (innerHeight + box.height);\n  move.currentTime = Math.min(1, Math.max(0, seen)) * 1000;\n};\naddEventListener("scroll", follow, { passive: true });\nfollow();`;
  if (m.trigger === 'state') return `el.addEventListener("click", () => el.animate(frames, ${opts}));`;
  if (m.trigger === 'view') return `const move = el.animate(frames, ${opts});\nmove.pause();\nnew IntersectionObserver(([entry], seen) => {\n  if (entry.isIntersecting) { move.play(); seen.disconnect(); }\n}, { threshold: 0.2 }).observe(el);`;
  return `el.animate(frames, ${opts});`;
}
const pad = (t, n) => t.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n');
export function motionVanilla(m) {
  const cls = motionClass(m); if (RECIPES[m.id] && !m.frames?.length) return RECIPES[m.id].js || ''; if (/^(count-up|typewriter)$/.test(m.id)) return motionJs(m); if (!m.frames?.length) return '';
  return `${keyframes(m)}\n${timingOf(m)}\n\nif (!matchMedia("(prefers-reduced-motion: reduce)").matches) {\n  document.querySelectorAll(".${cls}").forEach((el${m.stagger ? ', i' : ''}) => {\n${pad(playOne(m), 4)}\n  });\n}`;
}
export function motionReactPlain(m) {
  const name = pascal(m.id), special = /^(count-up|typewriter)$/.test(m.id), recipe = RECIPES[m.id] && !m.frames?.length ? RECIPES[m.id] : null;
  if (recipe) return `import { useEffect } from "react";\n\nconst css = \`\n${recipe.css.replace(/`/g, '\\`')}\n\`;\n\nexport function ${name}({ children }) {\n${recipe.js ? `  useEffect(() => {\n${pad(recipe.js.replace(/^import .*\n+/gm, ''), 4)}\n  }, []);\n\n` : ''}  return (\n    <>\n      <style>{css}</style>\n${recipe.jsx || '      {children}'}\n    </>\n  );\n}`.replace(recipe.js ? '\0' : 'import { useEffect } from "react";\n\n', '').replace(/^/, (recipe.js?.match(/^import .*$/gm) || []).map((l) => `${l}\n`).join(''));
  if (special) return m.id === 'count-up'
    ? `import { useEffect, useRef } from "react";\n\nexport function CountUp({ to = ${parseFloat((m.numbers?.[1] || '100').replace(/[^\d.]/g, '')) || 100}, duration = ${m.duration || 1500} }) {\n  const ref = useRef(null);\n\n  useEffect(() => {\n    const el = ref.current;\n    let frame;\n    const seen = new IntersectionObserver(([entry]) => {\n      if (!entry.isIntersecting) return;\n      seen.disconnect();\n      const start = performance.now();\n      const step = (now) => {\n        const p = Math.min(1, (now - start) / duration);\n        el.textContent = Math.round(to * (1 - (1 - p) ** 3)).toLocaleString();\n        if (p < 1) frame = requestAnimationFrame(step);\n      };\n      frame = requestAnimationFrame(step);\n    });\n    seen.observe(el);\n    return () => { seen.disconnect(); cancelAnimationFrame(frame); };\n  }, [to, duration]);\n\n  return <span ref={ref}>{to.toLocaleString()}</span>;\n}`
    : `import { useEffect, useState } from "react";\n\nexport function Typewriter({ text, speed = ${Math.max(20, Math.round((m.duration || 1500) / 30))} }) {\n  const [shown, setShown] = useState(0);\n\n  useEffect(() => {\n    if (shown >= text.length) return;\n    const timer = setTimeout(() => setShown(shown + 1), speed);\n    return () => clearTimeout(timer);\n  }, [shown, text, speed]);\n\n  return <span aria-label={text}>{text.slice(0, shown)}</span>;\n}`;
  const many = m.stagger > 0;
  return `import { useEffect, useRef } from "react";\n\n${keyframes(m)}\n${timingOf(m)}\n\nexport function ${name}({ children, ...props }) {\n  const ref = useRef(null);\n\n  useEffect(() => {\n    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;\n${many ? `    // Each direct child plays one after another.\n    [...ref.current.children].forEach((el, i) => {\n${pad(playOne(m), 6)}\n    });` : `    const el = ref.current;\n${pad(playOne(m), 4)}`}${m.trigger === 'scroll' ? '\n    return () => removeEventListener("scroll", follow);' : ''}\n  }, []);\n\n  return <div ref={ref} {...props}>{children}</div>;\n}`;
}
const COUNT_MOTION = (m) => `import { animate, useInView } from "motion/react";\nimport { useEffect, useRef } from "react";\n\nexport function CountUp({ to = ${parseFloat((m.numbers?.[1] || '100').replace(/[^\d.]/g, '')) || 100} }) {\n  const ref = useRef(null);\n  const seen = useInView(ref, { once: true });\n\n  useEffect(() => {\n    if (!seen) return;\n    const run = animate(0, to, {\n      duration: ${secs(m.duration || 1500)},\n      ease: "easeOut",\n      onUpdate: (v) => { ref.current.textContent = Math.round(v).toLocaleString(); },\n    });\n    return () => run.stop();\n  }, [seen, to]);\n\n  return <span ref={ref}>0</span>;\n}`;

// A starting point for scenes drawn on a canvas: a moving colour field in the colours of the scene. No library needed.
const SCENE = { html: "<canvas class=\"scene\" aria-hidden=\"true\"></canvas>", css: "/* Put it first inside the section it should fill. */\n.scene {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  z-index: -1;\n}\n/* The section around it. */\n:has(> .scene) {\n  position: relative;\n  isolation: isolate;\n  min-height: 100vh;\n}", js: "// 24 colours, six across and four down. They come from your recording of the scene.\nconst colours = \"COLOURS_HERE\".split(\" \");\n\nconst canvas = document.querySelector(\".scene\");\nconst gl = canvas.getContext(\"webgl\");\nconst calm = matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\nconst vertex = \"attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }\";\nconst fragment = `\n  precision highp float;\n  uniform sampler2D map;\n  uniform vec2 size, mouse;\n  uniform float time;\n  void main() {\n    vec2 uv = gl_FragCoord.xy / size;\n    uv.y = 1.0 - uv.y;\n    uv += vec2(sin(time * 0.6 + uv.y * 5.0), cos(time * 0.5 + uv.x * 5.0)) * 0.05;\n    uv += (mouse - 0.5) * 0.06;\n    vec3 colour = vec3(0.0);\n    float total = 0.0;\n    for (int y = 0; y < 4; y++) for (int x = 0; x < 6; x++) {\n      vec2 spot = (vec2(float(x), float(y)) + 0.5) / vec2(6.0, 4.0);\n      vec2 away = (uv - spot) * vec2(6.0, 4.0);\n      float near = exp(-dot(away, away) * 1.2);\n      colour += texture2D(map, spot).rgb * near;\n      total += near;\n    }\n    gl_FragColor = vec4(colour / total, 1.0);\n  }`;\n\nconst program = gl.createProgram();\nfor (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {\n  const shader = gl.createShader(type);\n  gl.shaderSource(shader, source);\n  gl.compileShader(shader);\n  gl.attachShader(program, shader);\n}\ngl.bindAttribLocation(program, 0, \"p\");\ngl.linkProgram(program);\ngl.useProgram(program);\ngl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());\ngl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);\ngl.enableVertexAttribArray(0);\ngl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);\n\nconst pixels = new Uint8Array(colours.flatMap((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).concat(255)));\ngl.bindTexture(gl.TEXTURE_2D, gl.createTexture());\ngl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 6, 4, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);\nfor (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, key, value);\n\nconst where = (name) => gl.getUniformLocation(program, name);\nconst size = where(\"size\"), mouse = where(\"mouse\"), time = where(\"time\");\nconst goal = { x: 0.5, y: 0.5 }, now = { x: 0.5, y: 0.5 };\naddEventListener(\"pointermove\", (e) => { goal.x = e.clientX / innerWidth; goal.y = e.clientY / innerHeight; });\n\nconst draw = (t) => {\n  if (!canvas.isConnected) return;\n  const ratio = 0.5; // soft colours do not need every pixel\n  canvas.width = canvas.clientWidth * ratio;\n  canvas.height = canvas.clientHeight * ratio;\n  gl.viewport(0, 0, canvas.width, canvas.height);\n  now.x += (goal.x - now.x) * 0.06;\n  now.y += (goal.y - now.y) * 0.06;\n  gl.uniform2f(size, canvas.width, canvas.height);\n  gl.uniform2f(mouse, now.x, now.y);\n  gl.uniform1f(time, t / 1000);\n  gl.drawArrays(gl.TRIANGLES, 0, 3);\n  if (!calm) requestAnimationFrame(draw);\n};\nrequestAnimationFrame(draw);", jsx: "      <canvas className=\"scene\" aria-hidden=\"true\" />\n      {children}" };
// Effects that are behaviour, not keyframes. These are standard ways to build them.
export const RECIPES = {
  'webgl-scene': SCENE, 'canvas-scene': SCENE,
  'video-loop': { html: "<video class=\"film\" src=\"your-film.mp4\" poster=\"your-poster.webp\" autoplay muted loop playsinline></video>", css: ".film {\n  display: block;\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  object-fit: cover;\n}", js: "// Save data and battery: play it only while it is on screen.\nconst film = document.querySelector(\".film\");\nconst calm = matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\nif (calm) film.pause();\nelse new IntersectionObserver(([e]) => (e.isIntersecting ? film.play().catch(() => {}) : film.pause()), { threshold: 0.2 }).observe(film);", jsx: "      <video className=\"film\" src=\"your-film.mp4\" poster=\"your-poster.webp\" autoPlay muted loop playsInline />" },
  pin: {
    html: '<section class="pin">\n  <div class="pin-inner">\n    <h2>This stays while you scroll</h2>\n  </div>\n</section>', css: '/* The outer box sets how long it stays. */\n.pin { height: 250vh; }\n.pin-inner { position: sticky; top: 0; height: 100vh; display: grid; place-items: center; }', js: '// Gives you --progress from 0 to 1 while the section is pinned.\nconst pin = document.querySelector(".pin");\nconst follow = () => {\n  const box = pin.getBoundingClientRect();\n  const p = -box.top / (box.height - innerHeight);\n  pin.style.setProperty("--progress", Math.min(1, Math.max(0, p)));\n};\naddEventListener("scroll", follow, { passive: true });\nfollow();',
    jsx: '      <section className="pin">\n        <div className="pin-inner">{children}</div>\n      </section>', gsap: 'gsap.registerPlugin(ScrollTrigger);\nScrollTrigger.create({\n  trigger: ".pin-inner",\n  start: "top top",\n  end: "+=150%",\n  pin: true,\n  scrub: true\n});', motion: 'import { motion, useScroll, useTransform } from "motion/react";\nimport { useRef } from "react";\n\nexport function Pin({ children }) {\n  const ref = useRef(null);\n  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });\n  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);\n  return (\n    <section ref={ref} style={{ height: "250vh" }}>\n      <motion.div style={{ scale, position: "sticky", top: 0, height: "100vh" }}>{children}</motion.div>\n    </section>\n  );\n}',
  },
  'smooth-scroll': {
    html: '<main>\n  <section style="height: 120vh">Scroll down</section>\n  <section style="height: 120vh">Keep going</section>\n</main>', css: '/* The browser version: only jumps to links glide. */\nhtml { scroll-behavior: smooth; }\n@media (prefers-reduced-motion: reduce) {\n  html { scroll-behavior: auto; }\n}', js: 'import Lenis from "lenis"; // npm install lenis\n\nconst lenis = new Lenis();\nconst frame = (time) => {\n  lenis.raf(time);\n  requestAnimationFrame(frame);\n};\nrequestAnimationFrame(frame);',
    gsap: 'import Lenis from "lenis";\n\nconst lenis = new Lenis();\nlenis.on("scroll", ScrollTrigger.update);\ngsap.ticker.add((t) => lenis.raf(t * 1000));\ngsap.ticker.lagSmoothing(0);', motion: 'import Lenis from "lenis";\nimport { cancelFrame, frame } from "motion/react";\nimport { useEffect } from "react";\n\nexport function SmoothScroll() {\n  useEffect(() => {\n    const lenis = new Lenis();\n    const update = ({ timestamp }) => lenis.raf(timestamp);\n    frame.update(update, true);\n    return () => { cancelFrame(update); lenis.destroy(); };\n  }, []);\n  return null;\n}',
  },
  magnetic: {
    html: '<button class="magnetic" type="button">Come closer</button>', css: '.magnetic {\n  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);\n  will-change: transform;\n}', js: '// strength: how far it leans, as a share of the distance.\nconst strength = 0.35;\n\nif (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {\n  document.querySelectorAll(".magnetic").forEach((el) => {\n    el.addEventListener("pointermove", (e) => {\n      const box = el.getBoundingClientRect();\n      const x = (e.clientX - box.left - box.width / 2) * strength;\n      const y = (e.clientY - box.top - box.height / 2) * strength;\n      el.style.transform = `translate(${x}px, ${y}px)`;\n    });\n    el.addEventListener("pointerleave", () => { el.style.transform = ""; });\n  });\n}',
    jsx: '      <button type="button" className="magnetic">{children}</button>', gsap: 'document.querySelectorAll(".magnetic").forEach((el) => {\n  const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });\n  const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });\n  el.addEventListener("pointermove", (e) => {\n    const box = el.getBoundingClientRect();\n    x((e.clientX - box.left - box.width / 2) * 0.35);\n    y((e.clientY - box.top - box.height / 2) * 0.35);\n  });\n  el.addEventListener("pointerleave", () => { x(0); y(0); });\n});', motion: 'import { motion, useMotionValue, useSpring } from "motion/react";\n\nexport function Magnetic({ children }) {\n  const x = useMotionValue(0);\n  const y = useMotionValue(0);\n  const spring = { stiffness: 200, damping: 15 };\n  return (\n    <motion.button\n      style={{ x: useSpring(x, spring), y: useSpring(y, spring) }}\n      onPointerMove={(e) => {\n        const box = e.currentTarget.getBoundingClientRect();\n        x.set((e.clientX - box.left - box.width / 2) * 0.35);\n        y.set((e.clientY - box.top - box.height / 2) * 0.35);\n      }}\n      onPointerLeave={() => { x.set(0); y.set(0); }}\n    >\n      {children}\n    </motion.button>\n  );\n}',
  },
  'custom-cursor': {
    html: '<div class="cursor" aria-hidden="true"></div>', css: '.cursor {\n  position: fixed;\n  inset: 0 auto auto 0;\n  width: 20px;\n  height: 20px;\n  margin: -10px 0 0 -10px;\n  border-radius: 50%;\n  background: #171717;\n  pointer-events: none;\n  z-index: 1000;\n}\n@media (hover: none) { .cursor { display: none; } }', js: 'const dot = document.querySelector(".cursor");\nconst to = { x: 0, y: 0 };\nconst now = { x: 0, y: 0 };\naddEventListener("pointermove", (e) => { to.x = e.clientX; to.y = e.clientY; });\n\n// 0.18 is how much of the gap it closes on each frame. Higher is tighter.\nconst follow = () => {\n  now.x += (to.x - now.x) * 0.18;\n  now.y += (to.y - now.y) * 0.18;\n  dot.style.transform = `translate(${now.x}px, ${now.y}px)`;\n  requestAnimationFrame(follow);\n};\nfollow();',
    jsx: '      <div className="cursor" aria-hidden="true" />', gsap: 'const x = gsap.quickTo(".cursor", "x", { duration: 0.4, ease: "power3" });\nconst y = gsap.quickTo(".cursor", "y", { duration: 0.4, ease: "power3" });\naddEventListener("pointermove", (e) => { x(e.clientX); y(e.clientY); });', motion: 'import { motion, useMotionValue, useSpring } from "motion/react";\nimport { useEffect } from "react";\n\nexport function Cursor() {\n  const x = useMotionValue(-100);\n  const y = useMotionValue(-100);\n  const spring = { stiffness: 400, damping: 30 };\n  useEffect(() => {\n    const move = (e) => { x.set(e.clientX - 10); y.set(e.clientY - 10); };\n    addEventListener("pointermove", move);\n    return () => removeEventListener("pointermove", move);\n  }, [x, y]);\n  return <motion.div className="cursor" style={{ x: useSpring(x, spring), y: useSpring(y, spring) }} />;\n}',
  },
  'page-transition': {
    html: '<main class="page">\n  <h1>First page</h1>\n  <a href="./next.html">Go to the next page</a>\n</main>', css: '/* Put this on both pages. Browsers without support simply switch pages. */\n@view-transition { navigation: auto; }\n::view-transition-old(root) { animation: page-out 0.25s ease-in both; }\n::view-transition-new(root) { animation: page-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) both; }\n@keyframes page-out { to { opacity: 0; transform: translateY(-12px); } }\n@keyframes page-in { from { opacity: 0; transform: translateY(12px); } }\n@media (prefers-reduced-motion: reduce) {\n  ::view-transition-old(root), ::view-transition-new(root) { animation: none; }\n}', js: '// For apps that change the page without a reload.\nfunction changePage(update) {\n  if (!document.startViewTransition) return update();\n  return document.startViewTransition(update);\n}\n\n// Example: changePage(() => { document.querySelector(".page").innerHTML = nextPage; });',
    jsx: '      <main className="page">{children}</main>', gsap: '// Fade out, load the next page, and let its own intro play there.\ndocument.querySelectorAll("a[href]").forEach((link) => {\n  link.addEventListener("click", (e) => {\n    if (link.origin !== location.origin || link.target) return;\n    e.preventDefault();\n    gsap.to("main", { autoAlpha: 0, y: -12, duration: 0.25, onComplete: () => { location.href = link.href; } });\n  });\n});\ngsap.from("main", { autoAlpha: 0, y: 12, duration: 0.4, ease: "power3.out" });', motion: 'import { AnimatePresence, motion } from "motion/react";\n\n// path: the current route, for example from your router.\nexport function PageTransition({ path, children }) {\n  return (\n    <AnimatePresence mode="wait">\n      <motion.main\n        key={path}\n        initial={{ opacity: 0, y: 12 }}\n        animate={{ opacity: 1, y: 0 }}\n        exit={{ opacity: 0, y: -12 }}\n        transition={{ duration: 0.3 }}\n      >\n        {children}\n      </motion.main>\n    </AnimatePresence>\n  );\n}',
  },
  lottie: {
    html: '<div class="lottie" data-src="animation.json"></div>', css: '.lottie { width: 100%; max-width: 480px; aspect-ratio: 1; }', js: 'import lottie from "lottie-web"; // npm install lottie-web\n\ndocument.querySelectorAll(".lottie").forEach((el) => {\n  lottie.loadAnimation({ container: el, renderer: "svg", loop: true, autoplay: true, path: el.dataset.src });\n});', jsx: '      <div className="lottie" data-src="/animation.json" />',
  },
};
