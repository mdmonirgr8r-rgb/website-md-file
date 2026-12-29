// The whole page in one go: a prompt that lists every section with its motion, and one page made of all copied sections.
import { motionFacts } from './motioncode.js';
import { stateWords } from './motionkit.js';
import { hex, parseColour } from './colour.js';
import { stylePrompt } from './sheet.js';
import { forPart } from './targets.js';
import { esc } from './markup.js';

const said = (on) => (on && !/^[a-z][a-z0-9-]*$/.test(on) ? `“${on.slice(0, 48).trim()}”` : '');
// One line a builder can work from: what moves, when, from where to where, how long.
export function motionLineFor(m) {
  const f = motionFacts(m), a = m.frames?.length > 1 && stateWords(m.frames[0]), z = a && stateWords(m.frames.at(-1)), who = said(m.on) || m.what || 'the element';
  if (m.scene) return `${m.name} ${m.scene.over ? 'on top of' : m.scene.behind ? 'behind' : 'among'} the content${m.scene.engine ? `, drawn by ${m.scene.engine}` : ''}.${m.scene.fixed ? ' It fills the window and stays put while the content scrolls over it.' : ''}`;
  return `${m.name} on ${who}. ${f.when}.${a && a !== z ? ` Starts ${a}. Ends ${z}.` : ''}${f.duration ? ` Takes ${f.duration}${m.guessTiming ? ' (estimate)' : ''}${f.easing ? `, ${m.easing}` : ''}.` : ''}${f.stagger ? ` ${f.stagger} between items.` : ''}`;
}
export function pagePrompt(s) {
  const look = stylePrompt(s).split('\n\nMotion\n')[0].split('\n\nRules\n')[0].replace(/^[^\n]*\n\n/, ''), wide = (s.motion || []).filter((m) => m.wide), colour = (c) => { const p = c && parseColour(c); return p && p.a > 0.02 ? hex(p) : ''; };
  // One scene behind the whole page is said once, not in every section.
  const held = s.sections.flatMap((x) => x.moves || []).filter((m) => m.scene?.fixed), page = held.find((m) => held.filter((x) => x.ref === m.ref).length > 1), mine = (x) => (x.moves || []).filter((m) => !page || m.ref !== page.ref);
  const parts = s.sections.map((x, i) => `${i + 1}. ${x.name}${x.title && x.title !== x.name ? `, about “${x.title.slice(0, 60)}”` : ''}. About ${x.h}px tall${colour(x.bg) ? `, background ${colour(x.bg)}` : ''}.${mine(x).length ? `\n${mine(x).slice(0, 6).map((m) => `   - ${motionLineFor(m)}`).join('\n')}` : ''}`).join('\n');
  return `Build a complete, working page with the structure, look and motion below. Use my own words, pictures and logo. The notes describe the style of a reference page, so do not copy its text or brand.

My business and page:
[say in two lines what you do and what a visitor should do on this page]

LOOK

${look}

SECTIONS, TOP TO BOTTOM

${parts}

MOTION ON THE WHOLE PAGE

${page ? `- ${motionLineFor(page)} It runs through all sections. I will attach a storyboard of it. Until then, use a slow colour field in the page colours.\n` : ''}${wide.length ? wide.map((m) => `- ${m.name}: ${m.says}`).join('\n') : page ? '- Keep the normal scrolling of the browser.' : '- No page-wide effect. Keep the normal scrolling of the browser.'}
- Entrances play once, the first time they come into view. Hover effects run back when the pointer leaves.
- Animate only transform, opacity, filter and clip-path.
- With prefers-reduced-motion, show every end state at once.

HOW TO WORK

- Build section by section in this order. After each one, check that its motion starts, runs and ends as described.
- Make it work at 390, 768 and 1440px wide without sideways scrolling.
- Use the stack of my project. If there is none, use plain HTML, CSS and a little JavaScript.
`;
}
export const partFiles = (list, target, keep) => list.map(({ item, lifted }) => forPart(item, lifted, target, { keep, scene: (item.motion || []).find((m) => m.scene && m.scene.palette && m.id !== 'video-loop') || null }));
export function pageHtml(s, list, { keep = false } = {}) {
  const made = partFiles(list, 'html', keep), links = [...new Set(made.flatMap((x) => x.code.match(/<link rel="stylesheet"[^>]*>/g) || []))], bg = s.colours.find((c) => c.token === 'background')?.hex || '#ffffff';
  return `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${esc(`Page in the style of ${s.site}`)}</title>\n${links.join('\n')}\n<style>\nbody { margin: 0; background: ${bg}; }\n</style>\n</head>\n<body>\n${made.map((x, i) => `<!-- ${i + 1}. ${esc(list[i].item.name).replace(/--/g, '-')} -->\n${x.code.replace(/<link rel="stylesheet"[^>]*>\n/g, '').trim()}`).join('\n\n')}\n</body>\n</html>\n`;
}

