// "Take it to…": one saved thing, printed for the place it is going, with the steps to put it there.
import { esc, escAttr, fillSlots, pascal, printCss, printHtml, printJsx, slots, splitDecls, withFilm, withPlaceholders } from './markup.js';
import { motionClass, motionCss, motionFacts, motionGsap, motionJs, motionReact, motionReactPlain, motionVanilla, RECIPES } from './motioncode.js';
import { readTransform } from './motion.js';
import { categoriesOf, proofOf, sceneRows, stateWords } from './motionkit.js';
import { fontInfo } from './sheet.js';
import { storyLines } from './story.js';

export const TARGETS = [['prompt', 'AI prompt'], ['html', 'HTML'], ['react', 'React'], ['webflow', 'Webflow'], ['framer', 'Framer'], ['shopify', 'Shopify'], ['wordpress', 'WordPress'], ['wix', 'Wix'], ['figma', 'Figma']];
export const targetName = (id) => TARGETS.find((t) => t[0] === id)?.[1] || id;
export const WEBFLOW_LIMIT = 50000;

// A copied part should not fall back to Times because its font is private. The original name stays first,
// so people who own the font get it, and the closest free font comes right after it.
function withFonts(part) {
  const swaps = [], load = new Map(), notes = [];
  for (const { stack, weights } of part.families || []) {
    const first = stack.split(',')[0].trim().replace(/^["']|["']$/g, ''), i = fontInfo(first); if (i.licence === 'system' || swaps.some((x) => x.first === first)) { if (i.licence !== 'system') weights.forEach((w) => load.get(i.use).add(w)); continue; }
    swaps.push({ first, use: i.use, own: i.licence === 'licensed' }); load.set(i.use, new Set([...(load.get(i.use) || []), ...weights]));
    if (i.licence === 'licensed') notes.push(`${i.name} is not a free font, so ${i.use} stands in for it.`);
  }
  if (!swaps.length) return { ...part, fontLink: '', fontNotes: [] };
  const text = (css) => {
    const out = splitDecls(css).map((d) => {
      const at = d.indexOf(':'), k = d.slice(0, at).trim(), v = d.slice(at + 1).trim();
      if (k === 'font-feature-settings' && swaps.some((x) => x.own) && !/tnum|normal/.test(v)) return '';
      if (k !== 'font-family' && !(k.startsWith('--') && swaps.some((x) => v.includes(x.first)))) return d;
      let n = v; for (const x of swaps) n = n.replace(new RegExp(`(["']?)${x.first.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\1(?=\\s*(,|$|\\)|!))`), x.own ? `"${x.first}", "${x.use}"` : `"${x.use}"`);
      if (k === 'font-family' && !n.includes('var(') && !/(sans-serif|serif|monospace|system-ui|cursive|inherit|initial|unset)\s*(!important)?$/.test(n)) n += /mono/i.test(n) ? ', monospace' : ', sans-serif';
      return `${k}: ${n}`;
    });
    return out.filter(Boolean).join('; ');
  };
  const link = `https://fonts.googleapis.com/css?family=${[...load].map(([f, w]) => `${f.replace(/ /g, '+')}:${[...w].join(',')}`).join('|')}&display=swap`;
  return { ...part, css: part.css.map((b) => ({ ...b, css: text(b.css) })).filter((b) => b.css), fontLink: link, fontNotes: [...notes, `The code loads ${[...load.keys()].join(' and ')} from Google Fonts. Remove that line if your site already has ${load.size > 1 ? 'them' : 'it'}.`] };
}
const linkTag = (part) => (part.fontLink ? `<link rel="stylesheet" href="${escAttr(part.fontLink)}">\n` : '');

// ---- The small script that replays motion the original site ran through JavaScript ---------------
function motionRunner(list, { scope, pad = '' }) {
  if (!list?.length) return '';
  const has = (t) => list.some((m) => (t === 'loop' ? m.loop || m.trigger === 'loop' : !m.loop && m.trigger === t)), wait = has('view') || has('load');
  const table = list.map((m) => { const on = m.loop ? 'loop' : m.trigger === 'load' ? 'view' : m.trigger; return `  ${JSON.stringify(m.key)}: { on: "${on}", frames: ${JSON.stringify(m.frames)}, timing: { duration: ${Math.round(m.duration)}, easing: ${JSON.stringify(m.easing)}${m.delay ? `, delay: ${m.delay}` : ''}${m.loop ? `, iterations: Infinity${/alternate/.test(m.direction || '') ? ', direction: "alternate"' : ''}` : ''} }${m.stagger ? `, stagger: ${m.stagger}` : ''} },`; }).join('\n');
  return [
    `const motions = {\n${table}\n};`,
    `const parts = [...${scope}.querySelectorAll("[data-motion]")];\nif (${scope}.matches("[data-motion]")) parts.unshift(${scope});`,
    wait && `const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {\n  if (!isIntersecting) return;\n  seen.unobserve(target);\n  const m = motions[target.dataset.motion];\n  const place = [...target.parentElement.children].filter((c) => c.dataset.motion === target.dataset.motion).indexOf(target);\n  target.style.visibility = "";\n  target.animate(m.frames, { ...m.timing, delay: (m.timing.delay || 0) + place * (m.stagger || 0), fill: "backwards" });\n}), { threshold: 0.15 });`,
    `for (const el of parts) {\n  const m = motions[el.dataset.motion];\n  if (!m) continue;${wait ? '\n  if (m.on === "view") { el.style.visibility = "hidden"; seen.observe(el); }' : ''}${has('loop') ? '\n  if (m.on === "loop") el.animate(m.frames, m.timing);' : ''}${has('scroll') ? '\n  if (m.on === "scroll" && "ViewTimeline" in window) el.animate(m.frames, { timeline: new ViewTimeline({ subject: el }), fill: "both" });' : ''}${has('hover') ? '\n  if (m.on === "hover") {\n    const move = el.animate(m.frames, { ...m.timing, fill: "both" });\n    move.pause();\n    el.addEventListener("mouseenter", () => { move.playbackRate = 1; move.play(); });\n    el.addEventListener("mouseleave", () => { move.playbackRate = -1; move.play(); });\n  }' : ''}\n}`,
  ].filter(Boolean).join('\n').split('\n').map((l) => (l ? pad + l : l)).join('\n');
}
const htmlScript = (part) => (part.motions?.length ? `(() => {\n  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;\n  document.querySelectorAll(".${part.name}").forEach((root) => {\n${motionRunner(part.motions, { scope: 'root', pad: '    ' })}\n  });\n})();` : '');
const doc = (body, title) => `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${esc(title)}</title>\n<style>body { margin: 0; }</style>\n</head>\n<body>\n${body}\n</body>\n</html>\n`;
const block = (part, inner) => `${linkTag(part)}<style>\n${printCss(part)}\n</style>\n\n${inner ?? printHtml(part.tree)}${part.motions?.length ? `\n\n<script>\n${htmlScript(part)}\n</script>` : ''}\n`;
const tick = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const size = (n) => n.toLocaleString('en-US');

function reactPart(part, name) {
  const has = part.motions?.length;
  return `${has ? 'import { useEffect, useRef } from "react";\n\n' : ''}const css = \`\n${tick(printCss(part))}\n\`;\n\nexport default function ${name}() {\n${has ? `  const ref = useRef(null);\n\n  useEffect(() => {\n    const root = ref.current;\n    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;\n${motionRunner(part.motions, { scope: 'root', pad: '    ' })}\n${/const seen/.test(motionRunner(part.motions, { scope: 'root' })) ? '    return () => seen.disconnect();\n' : ''}  }, []);\n\n` : ''}  return (\n    <>\n${part.fontLink ? `      <link rel="stylesheet" href="${part.fontLink}" />\n` : ''}      <style>{css}</style>\n${printJsx(has ? { ...part.tree, attrs: { ...part.tree.attrs, ref: { expr: 'ref' } } } : part.tree, '      ')}\n    </>\n  );\n}\n`;
}

function framerPart(part, name) {
  const { tree, slots: list } = slots(part), has = part.motions?.length, key = (id) => id.replace(/_(\w)/g, (_, c) => c.toUpperCase());
  const filled = fillSlots(tree, { text: (id) => ({ expr: `props.${key(id)}` }), link: (id) => ({ expr: `props.${key(id)}` }), image: (n) => ({ ...n, slot: undefined, attrs: { ...n.attrs, src: { expr: `props.${key(n.slot)}?.src || ${JSON.stringify(n.attrs.src)}` }, alt: { expr: `props.${key(n.slot)}?.alt || ${JSON.stringify(n.attrs.alt || '')}` } } }) });
  const controls = list.map((s) => `    ${key(s.id)}: { type: ControlType.${s.type === 'image' ? 'ResponsiveImage' : s.type === 'url' ? 'Link' : 'String'}, title: ${JSON.stringify(s.label)}${s.type === 'textarea' ? ', displayTextArea: true' : ''}${s.type === 'text' || s.type === 'textarea' ? `, defaultValue: ${JSON.stringify(s.value)}` : ''} },`).join('\n');
  return `import { addPropertyControls, ControlType${has ? ', useIsStaticRenderer' : ''} } from "framer"\n${has ? 'import { useEffect, useRef } from "react"\n' : ''}\nconst css = \`\n${tick(printCss(part))}\n\`\n\n/**\n * @framerSupportedLayoutWidth any-prefer-fixed\n * @framerSupportedLayoutHeight auto\n */\nexport default function ${name}(props) {\n${has ? `    const ref = useRef(null)\n    const onCanvas = useIsStaticRenderer()\n\n    useEffect(() => {\n        const root = ref.current\n        if (!root || onCanvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return\n${motionRunner(part.motions, { scope: 'root', pad: '        ' })}\n    }, [])\n\n` : ''}    return (\n        <div style={{ width: "100%", ...props.style }}>\n${part.fontLink ? `            <link rel="stylesheet" href="${part.fontLink}" />\n` : ''}            <style>{css}</style>\n${printJsx(has ? { ...filled, attrs: { ...filled.attrs, ref: { expr: 'ref' } } } : filled, '            ')}\n        </div>\n    )\n}\n${list.length ? `\naddPropertyControls(${name}, {\n${controls}\n})\n` : ''}`;
}

function shopifyPart(part, title) {
  const { tree, slots: list } = slots(part, 24), plain = (t) => t.replace(/\{\{|\{%/g, (m) => m.replace('{', '&#123;')), id = (s) => `section.settings.${s}`;
  const filled = fillSlots(tree, {
    text: (s) => ({ code: `{{ ${id(s)} | escape }}`, inline: true }), link: (s) => `{{ ${id(s)} | default: '#' }}`,
    image: (n) => { const c = n.attrs.class ? escAttr(n.attrs.class) : ''; return { code: `{% if ${id(n.slot)} != blank %}{{ ${id(n.slot)} | image_url: width: ${Math.min(2400, Math.max(400, (n.box?.[0] || 600) * 2))} | image_tag: loading: 'lazy'${c ? `, class: '${c}'` : ''} }}{% else %}{{ 'image' | placeholder_svg_tag${c ? `: '${c}'` : ''} }}{% endif %}` }; },
  });
  const name = title.slice(0, 25), one = (v) => v.replace(/\s+/g, ' ').trim();
  const schema = { name, tag: 'div', settings: list.map((s) => (s.type === 'image' ? { type: 'image_picker', id: s.id, label: s.label } : s.type === 'url' ? { type: 'url', id: s.id, label: s.label } : { type: s.type, id: s.id, label: s.label, default: one(s.value) })), presets: [{ name }] };
  const safe = (n) => (typeof n === 'string' ? plain(n) : n.kids ? { ...n, kids: n.kids.map(safe) } : n);
  return `${linkTag(part)}${printHtml(safe(filled)).replace(/&amp;#123;/g, '&#123;')}\n\n{% stylesheet %}\n${printCss(part)}\n{% endstylesheet %}\n${part.motions?.length ? `\n{% javascript %}\n${htmlScript(part)}\n{% endjavascript %}\n` : ''}\n{% schema %}\n${JSON.stringify(schema, null, 2)}\n{% endschema %}\n`;
}

const NATIVE = { view: ['Scroll into view', 'Appear'], load: ['Page load', 'Appear'], hover: ['Hover', 'Hover'], loop: ['Page load, with repeat on', 'Loop'], scroll: ['While scrolling in view', 'Scroll Transform'] };

const low = (t) => t.split(' ').map((w) => (/^[A-Z0-9]{2,}/.test(w) ? w : w.toLowerCase())).join(' '), an = (t) => `${/^([aeiou]|FAQ|SVG)/i.test(t) ? 'an' : 'a'} ${t}`;
// The name of the video file that leaves together with the code, when the page gave it.
export const filmName = (item) => { const m = (item.motion || item.data?.motion || (item.data?.scene ? [item.data] : [])).find((x) => x.scene); return m?.id === 'video-loop' ? item.film?.file || '' : ''; };
const moveLine = (x) => { const k = motionFacts(x); return `- ${x.name}. ${k.when}. ${k.changes.slice(0, 3).filter(([, b, d]) => !(/blur\(0/.test(b) && d === 'none')).map(([a, b, d]) => `${a} from ${b} to ${d}`).join(', ')}${k.duration && !x.guessTiming ? `, ${k.duration}, ${x.easing}` : ''}${k.stagger ? `, ${k.stagger} between items` : ''}`; };
export function partPrompt(item, part) {
  const drawn = (item.motion || []).find((x) => x.scene); if (drawn && (drawn.ref === item.ref || item.lead?.name === drawn.name)) return scenePrompt(drawn, (item.motion || []).filter((x) => !x.scene));
  const c = [...new Set((item.colours || []).slice(0, 6))], f = (item.fonts || [])[0], m = item.motion || [];
  const it = item.lead || item, effect = item.lead && !low(it.name).includes(low(item.name));
  return `Build ${an(low(effect ? item.name : it.name))} for my site${effect ? ` with this effect: ${low(it.name)}` : ''}.\n\nWhat ${effect ? 'the effect' : 'it'} is: ${it.says || an(low(it.name))}${it.aka?.length ? ` Also called: ${it.aka.join(', ')}.` : ''}\n${item.found?.length ? `\nVisual details\n${item.found.slice(0, 5).map((x) => `- ${x.name}: ${x.says}`).join('\n')}\n` : ''}${m.length ? `\nMotion\n${m.slice(0, 6).map((x) => { if (x.scene) return `- ${x.name} ${x.scene.over ? 'on top of' : x.scene.behind ? 'behind' : 'among'} the content${x.scene.engine ? `, drawn by ${x.scene.engine}` : ''}. ${x.says} I will attach a storyboard of it.${x.scene.palette ? ` Its colours, row by row from the top left, six in a row: ${x.scene.palette.join(' ')}.` : ''}${x.scene.story?.length ? `\n${storyLines(x.scene.story, 10).map((l) => `  - ${l}`).join('\n')}` : ''}`; return moveLine(x); }).join('\n')}\n- Turn it off for visitors who prefer reduced motion.\n` : ''}${f || c.length ? `\nStarting values\n${f ? `- Main text: ${f.family}, ${f.size}px, weight ${f.weight}\n` : ''}${c.length ? `- Colours used: ${c.join(', ')}\n` : ''}` : ''}\nRules\n- Use my own words, pictures and logo. Do not copy the ones from the reference.\n- Make it work from 360px phones to wide screens, with visible keyboard focus.\n- Match the stack and naming already used in my project.\n${part ? `\nWorking reference to follow for structure and measurements:\n\n\`\`\`html\n${block(part).trim()}\n\`\`\`\n` : ''}`;
}

// Code with a video needs the file too, and every place keeps files somewhere else.
const withFile = (steps, code, target, film) => (!film || target === 'prompt' || !code.includes(film) ? steps : [...steps, { html: `Keep ${film} in the same folder as the page. Download gives you both.`, page: `Keep ${film} in the same folder as the page. Download gives you both.`, react: `Put ${film} in your public folder and write the address as /${film}.` }[target] || `Upload ${film} to your site first, then put its address where the code says ${film}. Download gives you both.`]);
// ---- A whole part --------------------------------------------------------------------------------
const paintScene = (m) => RECIPES[m.id].js.replace('COLOURS_HERE', (m.scene?.palette || SKY).join(' '));
// Its own class name and its own scope, so several of them can share one page.
const onScene = (code, m, name) => { const own = `${name || 'part'}-scene`, r = RECIPES[m.id], mine = (t) => t.replace(/\.scene\b/g, `.${own}`).replace('class="scene"', `class="${own}"`); return `<div class="${own}-box">\n${mine(r.html)}\n\n${code.trim()}\n\n</div>\n\n<style>\n${mine(r.css).replace(/\n\s*min-height: 100vh;/, '')}\n/* The part lets the scene shine through. */\n.${own}-box > .${name} {\n  background: none;\n}\n</style>\n<script>\n{\n${mine(paintScene(m))}\n}\n</script>\n`; };
export function forPart(item, lifted, target, { keep = false, scene = null, page = false } = {}) {
  const film = filmName(item), part = withFonts(keep ? { ...lifted, tree: withFilm(lifted.tree, film) } : withPlaceholders(lifted, film)), title = item.name, name = pascal(part.name) || 'Section', notes = target === 'prompt' ? [] : part.fontNotes;
  const done = (code, lang, file, steps, extra = []) => ({ code, lang, file, steps: withFile(steps, code, target, film), notes: [...extra, ...notes] });
  if (target === 'prompt') return done(partPrompt(item, part), 'text', `${part.name}-prompt.txt`, ['Copy the prompt.', 'Paste it into Claude, ChatGPT, Cursor, v0, Lovable or any other AI builder.', 'Add one line about your own content before you send it.']);
  if (target === 'react') return done(reactPart(part, name), 'jsx', `${name}.jsx`, [`Save it as ${name}.jsx in your components folder.`, `Import it and place <${name} /> where you want it.`]);
  const markup = () => (scene ? onScene(block(part), scene, part.name) : block(part));
  if (target === 'webflow') { const code = markup(); return done(code, 'html', `${part.name}-webflow.html`, ['Drag a Code Embed element onto the page.', 'Paste the code and press Save & Close.', 'Publish or preview to see it. The canvas may show a plain box instead.'], [code.length > WEBFLOW_LIMIT ? `This code has ${size(code.length)} characters. A Webflow embed takes ${size(WEBFLOW_LIMIT)}, so pick a smaller piece.` : `${size(code.length)} of ${size(WEBFLOW_LIMIT)} characters allowed in one embed.`, 'Code Embed needs a paid Site plan or a paid Workspace.']); }
  if (target === 'framer') return done(framerPart(part, name), 'jsx', `${name}.tsx`, ['In Framer, open Assets, then Code, and create a new component.', 'Replace everything in the file with this code and save.', 'Drag the component onto the page and set its width to Fill.', 'Edit the texts, links and pictures in the right-hand panel.'], ['Phone styles follow the browser width, so check them in the published preview.']);
  if (target === 'shopify') return done(shopifyPart(part, title), 'liquid', `${part.name}.liquid`, ['In Shopify admin, open Online Store, then Themes. Duplicate the theme first.', `Choose Edit code. In the sections folder, add ${part.name}.liquid.`, 'Paste the code and save.', `Open Customize, press Add section and pick “${title.slice(0, 25)}”.`], ['Texts, links and pictures can be edited in the theme editor.']);
  if (target === 'wordpress') return done(`<!-- wp:html -->\n${markup().trim()}\n<!-- /wp:html -->\n`, 'html', `${part.name}-wordpress.html`, ['Open the page in the block editor and click an empty line.', 'Paste. It turns into a Custom HTML block by itself.', 'With Elementor, drag in an HTML widget and paste the same code.'], ['WordPress removes style and script tags for users who are not allowed to post raw HTML. An administrator account can.']);
  if (target === 'wix') return done(doc(markup().trim(), title), 'html', `${part.name}-wix.html`, ['Press Add Elements, then Embed Code, then Embed HTML.', 'Choose Code, paste this and press Update.', `Stretch the frame to full width and make it about ${lifted.size[1]}px tall.`], ['Wix shows it inside a frame with a fixed height, so set the phone height separately.']);
  return done(page ? doc(markup().trim(), title) : markup(), 'html', `${part.name}.html`, ['Paste it where the part should appear.', 'All class names start with ' + `“${part.name}”, so they should not clash with your own styles.`]);
}

// ---- One motion ----------------------------------------------------------------------------------
const settings = (m) => {
  const a = readTransform(m.frames?.[0] || {}), f = m.frames?.[0] || {}, out = [], px = (v, u) => `${Math.round(v * 10) / 10}${u}`;
  if (f.opacity != null && +f.opacity !== 1) out.push(`Opacity ${f.opacity}`); if (a.x) out.push(`Offset X ${px(a.x, a.unitX)}`); if (a.y) out.push(`Offset Y ${px(a.y, a.unit)}`); if (Math.abs(a.scaleX - 1) > 0.001) out.push(`Scale ${Math.round(a.scaleX * 100) / 100}`); if (a.rotate) out.push(`Rotate ${Math.round(a.rotate)}°`); const b = f.filter?.match(/blur\(([\d.]+)px/); if (b && +b[1]) out.push(`Blur ${b[1]}px`); return out;
};
const goal = (m) => settings({ frames: [m.frames?.[m.frames.length - 1] || {}] });
// A drawn scene has no keyframes. What can be handed over is what the film shows: colours, place, movement and size.
const PLACES = ['far left', 'left', 'left of the middle', 'right of the middle', 'right', 'far right'], ROWS = ['Top', 'Upper middle', 'Lower middle', 'Bottom'];
function scenePrompt(m, others = []) {
  const s = m.scene, p = s.palette || [], video = m.id === 'video-loop', rows = sceneRows(m).map(([k, v]) => `- ${k}: ${v}`).join('\n'), n = s.board || 6, lines = storyLines(s.story), long = s.length ? `${Math.round(s.length * 10) / 10}s` : '', cuts = (s.story?.length || 1) - 1;
  return `Recreate this ${video ? 'video as a live animation' : 'animated scene'} for my site. I will attach the storyboard picture: ${n} frames in order, from start to end, with their times.

What it is
- Name: ${m.name}${m.aka?.length ? ` (also called ${m.aka.join(', ')})` : ''}
- In plain words: ${m.says}
${rows}
${/^[1-9]/.test(s.radius || '') ? `- Corners: ${s.radius}\n` : ''}${lines.length ? `
What happens, second by second
${lines.map((l) => `- ${l}`).join('\n')}
` : ''}${others.length ? `
How it appears
${others.slice(0, 3).map(moveLine).join('\n')}
` : ''}${p.length ? `
Colours by place, the average of the whole film
${ROWS.map((r, y) => `- ${r}: ${p.slice(y * 6, y * 6 + 6).map((c, x) => `${c} ${PLACES[x]}`).join(', ')}`).join('\n')}
` : ''}
How it should behave
- It fills its section${video ? '' : `, sits ${s.over ? 'above the background and lets clicks through' : 'behind the text'}`} and never blocks reading.
- ${video ? `It starts by itself, without sound, and begins again after ${long || 'the last frame'} without a jump.` : s.moves === 'scroll' ? `It stands still until the page scrolls. Scrolling drives it: frame 1 is the start of the scroll, frame ${n} the end.` : 'It moves slowly by itself and leans a little toward the pointer.'}
- It pauses while it is off screen, and stands still for people who prefer reduced motion.

How to build it
${video ? `- Build it live with HTML, CSS and JavaScript. You do not have the video file, so do not answer with a video tag, a grey box or an empty frame.
- Read the storyboard first. Every picture you see becomes its own layer, and every line of text becomes real text in the same place and size.
- Follow the times above on one timeline. ${cuts > 0 ? `There ${cuts === 1 ? 'is 1 cut' : `are ${cuts} cuts`}: change the picture at once there. ` : ''}Let things slide, grow and fade between the frames, so it is smooth and not a slide show.
- Until I send my own pictures, paint each one with gradients and simple shapes in the colours given. The movement must be visible the first time I open it.` : `- Use ${/three/i.test(s.engine || '') ? 'three.js, as the original does' : 'WebGL or canvas'}. If the storyboard shows a real object, ask me for a 3D model and use a simple shape until I send it.\n- Draw light, glow and colour in a shader, not with pictures.\n- Limit the pixel ratio to 2 and keep it at 60 frames a second on a normal laptop.`}
- Match the storyboard in composition, light and mood. Use my own words, logo and objects.
- Answer with one complete HTML file that runs by itself, so I can test it next to the original.
`;
}
// Everything another person or an AI needs to rebuild it. `look` is what the element looks like, when we could read it.
export function motionPrompt(m, look) {
  if (m.scene) return scenePrompt(m);
  const f = motionFacts(m), proof = proofOf(m), from = settings(m), to = goal(m), css = m.frames?.length || RECIPES[m.id] ? motionCss(m) : '', js = m.trigger === 'hover' || m.trigger === 'press' ? '' : motionJs(m) || RECIPES[m.id]?.js || '', big = look && look.w > 700;
  const line = (k, v) => (v ? `- ${k}: ${v}\n` : '');
  const start = { view: 'Play it once, the first time the element is about 20% inside the screen.', load: 'Play it once when the page is ready.', hover: 'Play it on pointer enter and reverse it smoothly on pointer leave. Give keyboard focus the same effect.', press: 'Play it on pointer down and reverse it on release.', loop: 'Run it without stopping. Pause it while the element is off screen.', scroll: 'Tie the progress to the scroll position. It must run backward when the visitor scrolls up.', state: 'Play it when the state changes, for example after a click.', pointer: 'Follow the pointer while it is near, and return to rest when it leaves.' }[m.trigger] || 'Play it when the page is ready.';
  return `Recreate this animation for my site.

What it is
- Name: ${m.name}${m.aka?.length ? ` (also called ${m.aka.join(', ')})` : ''}
- Type: ${categoriesOf(m).join(', ')}
- In plain words: ${m.says}

${look ? `How the element looks
${line('Element', `${low(look.name)}, about ${look.w} by ${look.h}px`)}${line('Background', look.bg)}${line('Text colour', look.fg)}${line('Type', look.font && `${look.font}, ${look.size}px, weight ${look.weight}`)}${line('Corners', look.radius)}${line('Border', look.border)}${line('Shadow', look.shadow)}` : `How the element looks
- [describe your element, or paste a screenshot]
`}
How it behaves
- Trigger: ${f.when}. ${start}
${from.length ? `- Start state: ${from.join(', ')}\n` : ''}${to.length ? `- End state: ${to.join(', ')}\n` : from.length ? '- End state: its normal look, with no offset\n' : ''}${f.changes.length ? `- What changes: ${f.changes.map(([k, a, b]) => `${k} from ${a} to ${b}`).join('; ')}\n` : ''}${line('Duration', f.duration && `${f.duration}${m.guessTiming ? ' (an estimate, tune it by eye)' : ''}`)}${line('Delay', f.delay)}${line('Delay between items', f.stagger)}${line('Easing', f.easing && `${f.easing}${f.feels ? ` (${f.feels})` : ''}`)}- How sure these values are: ${proof.label}. ${proof.text}

On other screens
- ${big ? 'On phones, shorten long travel to about half and keep the same timing.' : 'Keep the same motion on phones. Nothing may cause sideways scrolling.'}
- ${m.trigger === 'hover' || m.trigger === 'pointer' ? 'Touch screens have no hover, so the element must look finished without the effect.' : 'If JavaScript fails, the element must still be visible in its end state.'}
- With prefers-reduced-motion, show the end state at once.

How to build it
- Use the stack and naming already in my project. If there is none, use plain CSS and a few lines of JavaScript.
- Animate only transform, opacity, filter and clip-path where possible.
- Clean up listeners and observers when the element is removed.
- Use my own words and pictures, not the ones from the reference.
${css ? `
Reference code to match:

\`\`\`css
${css}
\`\`\`
${js ? `\n\`\`\`js\n${js}\n\`\`\`\n` : ''}` : ''}`;
}
function framerOverride(m) {
  const body = motionReact(m).match(/<motion\.div([\s\S]*?)>\n/)?.[1].trim().replace(/\n\s*/g, '\n            '); if (!body) return '';
  return `import type { ComponentType } from "react"\n\nexport function with${pascal(m.id)}(Component): ComponentType {\n    return (props) => (\n        <Component\n            {...props}\n            ${body}\n        />\n    )\n}\n`;
}
const SKY = '#0f172a #1e293b #334155 #475569 #1e293b #0f172a #1e3a5f #155e75 #0e7490 #0891b2 #1d4ed8 #312e81 #312e81 #1d4ed8 #0891b2 #0e7490 #155e75 #1e3a5f #0f172a #1e293b #475569 #334155 #1e293b #0f172a'.split(' ');
function sceneFor(m, target, code, cls, film) {
  const fits = m.id === 'video-loop' ? `Upload ${film || 'your film'} to your site, then put its address where the code says ${film || 'your-film.mp4'}.` : 'Change the colours on the first line of the script to your own.';
  if (target === 'wordpress') return [`<!-- wp:html -->\n${code}\n<!-- /wp:html -->\n`, 'html', `${cls}-wordpress.html`, ['Paste this on an empty line inside the section, in the block editor.', fits]];
  if (target === 'framer') return [`${code}\n`, 'html', `${cls}-framer.html`, ['Add an Embed component, choose HTML and paste this.', 'Place it behind the content and set its width and height to Fill.', fits]];
  if (target === 'wix') return [doc(code, m.name), 'html', `${cls}-wix.html`, ['Press Add Elements, then Embed Code, then Embed HTML, and paste this.', 'Stretch it and send it to the back.', fits]];
  if (target === 'shopify') return [`${code}\n`, 'html', `${cls}.liquid`, ['In the theme editor, add a Custom Liquid section and paste this.', fits]];
  return [`${code}\n`, 'html', `${cls}.html`, ['Drop a Code Embed inside the section, as its first element, and paste this.', fits]];
}
// Figma has no code to paste. These are the values to type in, in the words Figma uses.
function figmaMotion(m) {
  const up = (t) => t[0].toUpperCase() + t.slice(1), b = (m.easing || '').match(/cubic-bezier\(([^)]*)\)/), curve = b ? `Custom bezier, ${b[1].replace(/\s*,\s*/g, ', ')}` : { linear: 'Linear', ease: 'Custom bezier, 0.25, 0.1, 0.25, 1', 'ease-in': 'Ease in', 'ease-out': 'Ease out', 'ease-in-out': 'Ease in and out' }[m.easing] || 'Gentle spring, the closest ready-made one', trigger = { hover: 'While hovering', press: 'While pressing' }[m.trigger] || 'After delay, 1ms';
  const odd = m.frames.some((f) => f.clipPath || f.filter || f.strokeDashoffset), mid = m.frames.length > 2 ? m.frames.slice(1, -1).map((f, i) => `\nFrame between ${i + 1}\n- ${up(stateWords(f))}\n`).join('') : '';
  return `${m.name} in Figma\n\nFrame Start\n- ${up(stateWords(m.frames[0]))}\n${mid}\nFrame End\n- ${up(stateWords(m.frames.at(-1)))}\n\nConnection\n- Trigger: ${trigger}\n- Action: Navigate to the next frame\n- Animation: Smart animate\n- Curve: ${curve}\n- Duration: ${m.duration || 600}ms${mid ? ' in total, shared by all steps' : ''}\n${m.stagger ? `- More items: add a frame for each one, ${Math.round(m.stagger)}ms later\n` : ''}${m.iterations === -1 ? '- To repeat it: connect End back to Start with After delay\n' : ''}${/^(view|scroll)$/.test(m.trigger) ? '- Figma cannot start it when it scrolls into view. After delay plays it when the frame opens\n' : ''}${odd ? '- Smart animate covers position, size, opacity, rotation and fill. Show other changes with a mask or a second layer\n' : ''}`;
}
export function forMotion(m, target, { look, lifted, keep, film = '' } = {}) {
  const cls = motionClass(m), css = m.frames?.length || m.id === 'count-up' || RECIPES[m.id] ? motionCss(m) : '', js = motionJs(m) || (RECIPES[m.id]?.js && !m.frames?.length ? RECIPES[m.id].js : ''), recipe = !m.frames?.length && RECIPES[m.id], module = /^import /m.test(js), tag = `${css ? `<style>\n${css}\n</style>` : ''}${js ? `\n<script${module ? ' type="module"' : ''}>\n${module ? js.replace(/from "(lenis|lottie-web)"/, 'from "https://esm.sh/$1"') : js}\n</script>` : ''}`.trim(), notes = m.guessTiming ? ['The start state is exact. The time and speed curve are inferred, because they sit inside JavaScript. Use Record motion to measure them.'] : m.scene ? [m.id === 'video-loop' ? 'The film belongs to the site you took it from. Use your own file before you publish, unless it is yours.' : 'A starting point, not the code of the site: a moving colour field in the colours of this scene. For the objects in it, use the AI prompt with the storyboard.'] : recipe && m.source !== 'Reference' ? ['Reconstructed. This is a standard way to build the effect, not the code of the site.'] : [], f = motionFacts(m), from = settings(m), to = goal(m), native = NATIVE[m.trigger];
  const paint = (c) => { const t = c.replace('COLOURS_HERE', (m.scene?.palette || SKY).join(' ')); if (m.id !== 'video-loop') return t; const shape = m.scene?.w ? t.replace('aspect-ratio: 16 / 9', `aspect-ratio: ${m.scene.w} / ${m.scene.h}`) : t; return film ? shape.replace(/your-film\.mp4/g, film).replace(/ poster="your-poster\.webp"/g, '') : shape; };
  const done = (code, lang, file, steps) => ({ code: paint(code), lang, file, steps: /^(html|page|react)$/.test(target) ? withFile(steps, paint(code), target, film) : steps, notes });
  if (recipe?.html && /-scene$|^video-loop$/.test(m.id) && !/^(prompt|page|css|js|react)$/.test(target)) return done(...sceneFor(m, target, `${recipe.html}\n${tag}`, cls, film));
  const values = [from.length && `Start: ${from.join(', ')}`, to.length && `End: ${to.join(', ')}`, f.duration && `Duration ${f.duration}`, f.easing && `Easing ${f.easing}`, f.stagger && `Stagger ${f.stagger}`].filter(Boolean).join('. ');
  if (target === 'prompt' || !tag) return done(motionPrompt(m, look), 'text', `${cls}-prompt.txt`, ['Copy the prompt and paste it into your AI tool.', 'Say which element should move.']);
  if (target === 'js') return done(motionVanilla(m) + '\n', 'js', `${cls}.js`, [recipe ? 'Use it with the HTML and CSS from the other tabs.' : `Give your element the class “${cls}”.`, 'Load the file at the end of the page. No library needed' + (module ? ', apart from the one on the first line.' : '.')]);
  if (target === 'react') return done(motionReactPlain(m) + '\n', 'jsx', `${pascal(m.id)}.jsx`, ['Save it in your components folder and wrap your element in it.', ...(module ? ['Install the package on the first line once.'] : ['It needs no extra package.'])]);
  if (target === 'motion') return done(motionReact(m) + '\n', 'jsx', `${pascal(m.id)}.motion.jsx`, ['Install it once: npm install motion. This is the new name of Framer Motion.', 'Wrap your element in the component below.']);
  if (target === 'figma') return done(figmaMotion(m), 'text', `${cls}-figma.txt`, ['Put your element in a frame and name the frame Start. Duplicate the frame and name it End. Keep the layer names the same.', 'Set the values below in each frame.', 'Open the Prototype tab, drag a connection from Start to End and enter the settings.', 'Press Play to test it. It runs in the prototype, not on a live website.']);
  if (target === 'page') return done(motionPage(m, { lifted, keep, tag }), 'html', `${cls}.html`, ['Open the file in any browser. HTML, CSS and JavaScript are all inside.'], lifted);
  if (target === 'gsap') return done(motionGsap(m) + '\n', 'js', `${cls}.gsap.js`, ['Load GSAP on the page first.', `Give your element the class “${cls}”.`]);
  if (target === 'webflow') return done(tag + '\n', 'html', `${cls}.html`, [`Select your element and give it the class “${cls}”.`, 'Drop a Code Embed on the page and paste this code.', ...(native && values ? [`To build it without code, open Interactions, choose “${native[0]}” and enter: ${values}.`] : [])]);
  if (target === 'framer') { const o = recipe ? '' : framerOverride(m); return done((o || tag) + '\n', o ? 'jsx' : 'html', `with${pascal(m.id)}.tsx`, [...(native && values ? [`Without code: select the layer, add an effect, choose ${native[1]} and enter: ${values}.`] : []), ...(o ? ['With code: create an override file in Assets, then Code, and paste this.', `Select the layer, open Code Overrides and pick with${pascal(m.id)}.`] : ['Add an Embed component and paste this code.'])]); }
  if (target === 'shopify') return done(tag + '\n', 'html', `${cls}.liquid`, ['In the theme editor, add a Custom Liquid section to the page.', 'Paste this code.', `Add the class “${cls}” to the element that should move.`]);
  if (target === 'wordpress') return done(`<!-- wp:html -->\n${tag}\n<!-- /wp:html -->\n`, 'html', `${cls}-wordpress.html`, ['Paste this on an empty line in the block editor.', `Select the block that should move. Under Advanced, add “${cls}” to Additional CSS class(es).`, `With Elementor, put “${cls}” in Advanced, then CSS Classes.`]);
  if (target === 'wix') return done(css + '\n', 'css', `${cls}.css`, [`In Wix Studio, turn on code and add this to global.css. Then give your element the custom class “${cls}”.`, `In the classic Wix editor, open Animations & Effects and use these values: ${values || m.name}.`]);
  return done((m.trigger === 'hover' || !js ? css : `${css}\n\n/* JavaScript\n${js.replace(/\*\//g, '* /')}\n*/`) + '\n', 'css', `${cls}.css`, [`Give your element the class “${cls}”.`, ...(js ? ['Put the JavaScript part in a script tag at the end of the page.'] : [])]);
}
// A page that runs on its own. With a copied element it shows that element, otherwise a plain box.
// The copied element, with this motion wired to the pieces it belongs to.
function wired(lifted, m) {
  const own = /^(CSS animation|Hover rule)$/.test(m.source), key = m.id, walk = (n) => { if (!n || typeof n === 'string' || !n.attrs) return n; const { 'data-el': mark, ...attrs } = n.attrs; if (mark != null && !own) attrs['data-motion'] = key; return { ...n, attrs, kids: n.kids?.map(walk) }; };
  return { ...lifted, name: 'element', css: lifted.css.map((b) => ({ ...b, selector: b.selector.replace(/\.stage\b/g, '.element') })), tree: walk(rename(lifted.tree)), motions: own ? [] : [{ key, name: m.name, trigger: { state: 'load', press: 'hover' }[m.trigger] || m.trigger, frames: m.frames, duration: m.duration || 600, delay: Math.round(m.delay || 0), stagger: Math.round(m.stagger || 0), easing: m.easing || 'ease-out', loop: m.iterations === -1, direction: m.direction, guess: !!m.guessTiming }] };
}
const rename = (n) => (!n || typeof n === 'string' || !n.attrs ? n : { ...n, attrs: n.attrs.class ? { ...n.attrs, class: n.attrs.class.replace(/\bstage\b/g, 'element') } : n.attrs, kids: n.kids?.map(rename) });
function motionPage(m, { lifted, keep, tag }) {
  const cls = motionClass(m), text = (m.on && spokenLabel(m.on)) || m.name;
  if (lifted && m.frames?.length) return doc(`<style>body { margin: 0; min-height: 100vh; display: grid; align-content: center; padding: ${m.trigger === 'scroll' ? '100vh 40px' : '40px'}; box-sizing: border-box; }</style>\n${forPart({ name: m.name }, wired(lifted, m), 'html', { keep }).code.trim()}`, m.name);
  const recipe = RECIPES[m.id], words = text.split(/\s+/).slice(0, 8), many = m.stagger > 0 || m.pieces > 2, box = many ? `<p class="row">${words.map((w, i) => `<span class="${cls}" style="--i: ${i}">${esc(w)}</span>`).join(' ')}</p>` : m.id === 'marquee' ? `<div class="marquee-frame"><div class="marquee">${'<span>Your logos or words</span>'.repeat(8)}</div></div>` : m.id === 'count-up' ? `<span data-count="${escAttr(m.numbers?.[1] || '1,200')}">${esc(m.numbers?.[1] || '1,200')}</span>` : `<div class="box ${cls}">${m.onChild ? `<span>${esc(m.name)}</span>` : esc(m.name)}</div>`;
  return doc(`<style>\nbody { font: 500 18px/1.5 system-ui, sans-serif; color: #171717;${recipe && !/^(magnetic|custom-cursor)$/.test(m.id) ? '' : ' min-height: 100vh; display: grid; place-content: center;'} }\n${m.id === 'magnetic' ? '.magnetic { padding: 14px 26px; border: 0; border-radius: 99px; background: #171717; color: #fff; font: inherit; }\n' : ''}${m.trigger === 'scroll' && !recipe ? 'body { padding: 100vh 0; }\n' : ''}.box { padding: 28px 40px; border-radius: 12px; background: #f1f1f1; }\n.row span { display: inline-block; }\n.marquee span { margin-right: 48px; white-space: nowrap; }\n</style>\n${m.id === 'custom-cursor' ? '<p>Move the pointer here</p>\n' : ''}${recipe ? recipe.html : box}\n${tag}`, m.name);
}
const spokenLabel = (on) => (/^[a-z][a-z0-9-]*$/.test(on) ? '' : on);
// Code first, then the places where you paste it.
export const codeTargets = (m) => { const recipe = !m.frames?.length && RECIPES[m.id], all = [['css', 'CSS'], ['js', 'JavaScript'], ['react', 'React'], ['motion', 'Framer Motion'], ['gsap', 'GSAP'], ['page', 'HTML page']]; return m.frames?.length || m.id === 'count-up' ? all : recipe ? all.filter(([k]) => (k === 'gsap' || k === 'motion' ? recipe[k] : true)) : []; };
export const builderTargets = (m) => (codeTargets(m).length ? [['webflow', 'Webflow'], ['framer', 'Framer'], ['shopify', 'Shopify'], ['wordpress', 'WordPress'], ['wix', 'Wix'], ...(m.frames?.length > 1 && !m.scene ? [['figma', 'Figma']] : [])] : []);

// ---- A gradient or effect -------------------------------------------------------------------------
export function forLook(l, target) {
  const cls = l.id, css = `.${cls}${l.pseudo || ''} {\n${l.css.split('\n').map((x) => '  ' + x).join('\n')}\n}\n`;
  const done = (code, lang, file, steps) => ({ code, lang, file, steps, notes: [] });
  if (target === 'css') return done(css, 'css', `${cls}.css`, [`Give your element the class “${cls}”.`]);
  if (target === 'react') { const o = l.css.replace(/,\n\s*/g, ', ').split(/;\s*(?:\n|$)/).filter(Boolean).map((d) => { const i = d.indexOf(':'); const k = d.slice(0, i).trim(); return `  ${k.replace(/^-(webkit)-/, '$1-').replace(/-(\w)/g, (_, c) => c.toUpperCase()).replace(/^webkit/, 'Webkit')}: ${JSON.stringify(d.slice(i + 1).trim())},`; }); return done(`const style = {\n${o.join('\n')}\n};\n\n<div style={style}>…</div>\n`, 'jsx', `${cls}.jsx`, ['Spread the style onto your own element.']); }
  if (target === 'platform') return done(`<style>\n${css}</style>\n`, 'html', `${cls}.html`, [`Give your element the class “${cls}”.`, 'Webflow: paste this in a Code Embed on the same page.', 'WordPress: paste only the CSS in Appearance, Customize, Additional CSS. Add the class under Advanced.', 'Shopify: paste it in a Custom Liquid section.', 'Wix Studio: paste only the CSS in global.css.', 'Framer: add an Embed or a code component, because layers cannot take a class.']);
  return done(`Give my element this look.\n\nName: ${l.name}${l.aka?.length ? ` (also called ${l.aka.join(', ')})` : ''}\nWhat it is: ${l.says}\n${l.why?.length ? `Seen on the reference: ${l.why.join(' ')}\n` : ''}${l.colours?.length ? `Colours: ${l.colours.join(', ')}\n` : ''}\nReference CSS:\n\n\`\`\`css\n${css.trim()}\n\`\`\`\n\nApply it to: [name the element here]\nSwap the colours for mine if I have given you a palette.\n`, 'text', `${cls}-prompt.txt`, ['Copy the prompt and paste it into your AI tool.']);
}
export const LOOK_TARGETS = [['prompt', 'AI prompt'], ['css', 'CSS'], ['react', 'React'], ['platform', 'Site builders']];
