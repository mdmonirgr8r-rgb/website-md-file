// Whole folders of files, ready for a zip. Every file here comes from the same printers as the single downloads.
import { cssVars, componentsCss, figmaVariables, formatFiles, palette, reactTheme, scss, styleGuide, tailwind, tailwindConfig, tokensJson, tokensStudio } from '../shared/exports.js';
import { designMd } from '../shared/sheet.js';
import { codeTargets, forLook, forMotion, forPart, motionPrompt, partPrompt } from '../shared/targets.js';
import { factRows, proofOf } from '../shared/motionkit.js';
import { cleanSvg } from './icon-code.js';
import { replayHtml } from './player.jsx';
import { storyboard } from './film.js';

export const kebab = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'item';
const EXT = { 'image/png': 'png', 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/svg+xml': 'svg', 'image/gif': 'gif', 'image/avif': 'avif', 'video/mp4': 'mp4', 'video/webm': 'webm' };
const blobOf = async (url) => { try { const r = await fetch(url, { credentials: 'omit' }); if (!r.ok) return null; const b = await r.blob(); return b.size && b.size < 25e6 ? b : null; } catch { return null; } };
async function picture(files, name, url) { if (!url) return false; const b = await blobOf(url); const ext = b && EXT[b.type]; if (!ext) return false; files.push({ name: `${name}.${ext}`, text: b }); return true; }
// Two files may not share a name.
const once = () => { const used = new Map(); return (n) => { const c = (used.get(n) || 0) + 1; used.set(n, c); return c > 1 ? `${n}-${c}` : n; }; };
const under = (dir, files) => files.map((f) => ({ ...f, name: `${dir}/${f.name}` }));
const tree = (files) => { const dirs = new Map(); for (const f of files) { const p = f.name.split('/'), d = p.slice(0, -1).join('/') || '.'; (dirs.get(d) || dirs.set(d, []).get(d)).push(p.at(-1)); } return [...dirs].map(([d, l]) => `- ${d === '.' ? 'Top level' : `\`${d}/\``}: ${l.slice(0, 8).join(', ')}${l.length > 8 ? ` and ${l.length - 8} more` : ''}`).join('\n'); };

export const factsMd = (m) => `# ${m.name}\n\n${m.says}\n\n${factRows(m).map(([k, v]) => `- ${k}: ${v}`).join('\n')}\n- How sure: ${proofOf(m).label}. ${proofOf(m).text}\n`;
// One motion: every code format, the prompt and the facts.
export function motionFiles(m, { look, lifted, film } = {}) {
  const out = []; for (const [t] of codeTargets(m)) { const o = forMotion(m, t, { look, lifted, keep: true, film }); if (o.code.trim()) out.push({ name: o.file, text: o.code }); }
  out.push({ name: 'prompt.txt', text: motionPrompt(m, look) }, { name: 'about.md', text: factsMd(m) }); return out;
}
export function iconFiles(s) { const names = once(); return (s.icons || []).filter((x) => x.markup).slice(0, 120).map((i) => ({ name: `${names(kebab(i.hint || (i.logo ? 'logo' : 'icon')))}.svg`, text: `${cleanSvg(i.markup)}\n` })); }
const picturesOf = (s) => (s.images || []).filter((p) => /^https?:/.test(p.src)).slice(0, 40);
export async function pictureFiles(s) { const files = []; await Promise.all(picturesOf(s).map((p, i) => picture(files, `picture-${String(i + 1).padStart(2, '0')}`, p.src))); return files.sort((a, b) => a.name.localeCompare(b.name)); }
export async function stylePack(s, { shot, pictures } = {}) {
  const files = [], f = (name, text) => files.push({ name, text }), moves = once();
  f('tokens/design-tokens.json', tokensJson(s)); f('tokens/variables.css', cssVars(s)); f('tokens/_variables.scss', scss(s)); f('tokens/tailwind.config.js', tailwindConfig(s)); f('tokens/tailwind-v4.css', tailwind(s)); f('tokens/palette.json', palette(s)); f('tokens/figma-variables.json', figmaVariables(s)); f('tokens/tokens-studio.json', tokensStudio(s));
  f('components/components.css', componentsCss(s)); f('components/theme.jsx', reactTheme(s)); files.push(...under('components/html', formatFiles(s, 'html')));
  for (const m of (s.motion || []).filter((x) => codeTargets(x).length).slice(0, 24)) files.push(...under(`animations/${moves(kebab(m.name))}`, motionFiles(m)));
  files.push(...under('assets/icons', iconFiles(s)));
  const pics = picturesOf(s); if (pics.length) f('assets/pictures.md', `# Pictures on ${s.host}\n\nThese belong to the site or its photographers. Use them as reference and put your own in place.\n\n${pics.map((p) => `- ${p.w} by ${p.h}px: ${p.src}`).join('\n')}\n`);
  const got = pictures ? await pictureFiles(s) : []; files.push(...under('assets/pictures', got));
  const shots = await picture(files, 'screenshots/page', shot); f('style-guide.html', styleGuide(s)); f('DESIGN.md', designMd(s, { full: true }));
  files.sort((a, b) => a.name.localeCompare(b.name));
  files.push({ name: 'README.md', text: `# Design pack: ${s.site}\n\nRead from ${s.url} on ${new Date().toISOString().slice(0, 10)} with Whatsit.\n\n## Start here\n\n- Open \`style-guide.html\` in a browser to see everything on one page.\n- Give \`DESIGN.md\` to an AI builder, or to a teammate.\n- Link \`tokens/variables.css\` first, then \`components/components.css\`.\n\n## What is inside\n\n${tree(files)}\n\n## Figma\n\n- \`tokens/figma-variables.json\`: open the Variables window in Figma, make a collection and drag the file in. No plugin needed. Figma takes colours, numbers and font names this way.\n- \`tokens/tokens-studio.json\`: for the free Tokens Studio plugin. It also carries text styles, shadows and borders.\n\n## Good to know\n\n- Values are measured on the live page. Check important ones before you build on them.\n- Fonts, logos and pictures belong to their owners. This pack does not give you a licence for them.${shots ? '' : '\n- No screenshot is inside, because the page was not open when this pack was made.'}${pictures ? `\n- ${got.length} of ${pics.length} pictures could be downloaded.` : ''}\n` });
  return under('design-pack', files);
}
// ---- Recordings -----------------------------------------------------------------------------------
export const recordingJson = (item) => { const r = item.data.recording; return JSON.stringify({ app: 'whatsit', kind: 'motion-recording', name: item.name, page: { title: r.title, url: r.url }, element: { name: r.target.name, selector: r.target.sel, text: r.target.text }, recorded: r.began, lengthMs: r.full, playedRangeMs: [r.from, r.to], framesPerSecond: r.fps, screen: r.screen, note: item.note || '', motions: item.data.motion.map((m) => ({ name: m.name, trigger: m.trigger, facts: Object.fromEntries(factRows(m)), keyframes: m.frames })), events: r.events, changes: r.changes, timeline: r.tracks.map((t) => ({ element: t.label, properties: t.props, keyframes: t.keys, ...(t.texts.length && { text: t.texts }) })) }, null, 2) + '\n'; };
export async function recordingFiles(item) {
  const files = [{ name: 'recording.json', text: recordingJson(item) }], names = once(); if (item.data.recording.lifted) files.push({ name: 'replay.html', text: replayHtml(item) });
  for (const m of item.data.motion) if (codeTargets(m).length) files.push(...under(`code/${names(kebab(m.name))}`, motionFiles(m, { look: item.data.recording.look })));
  for (const [i, f] of (item.data.frames || []).entries()) await picture(files, `frames/${String(i + 1).padStart(2, '0')}-${Math.round(f.t)}ms`, f.src); await picture(files, 'preview', item.thumb); return files;
}
// ---- Anything saved -------------------------------------------------------------------------------
export async function itemFiles(item) {
  const d = item.data; if (item.kind === 'style') return stylePack(d, { shot: item.thumb }); if (item.kind === 'recording') return recordingFiles(item);
  const files = []; await picture(files, 'screenshot', d.src || item.thumb);
  if (item.kind === 'motion') files.push(...motionFiles(d, { look: d.stage?.look, lifted: d.stage?.lifted }));
  if (item.kind === 'part' && d.lifted) { const it = { ...item, ...d, name: item.partName || item.name }; for (const t of ['html', 'react']) { const o = forPart(it, d.lifted, t, { keep: true }); files.push({ name: o.file, text: o.code }); } files.push({ name: 'prompt.txt', text: partPrompt(it, d.lifted) }); if (d.figma?.svg) files.push({ name: 'figma.svg', text: d.figma.svg }); for (const [i, m] of (d.motion || []).filter((x) => codeTargets(x).length).entries()) files.push(...under(`animations/${i + 1}-${kebab(m.name)}`, motionFiles(m))); }
  if (item.film?.frames?.length > 1) { try { files.push({ name: 'storyboard.png', text: await storyboard(item.film, item.name) }); } catch { /* the rest of the pack still helps */ } }
  if (item.kind === 'look') for (const t of ['css', 'react']) { const o = forLook(d, t); files.push({ name: o.file, text: o.code }); }
  if (item.kind === 'icon' && d.markup) files.push({ name: `${kebab(item.name)}.svg`, text: `${cleanSvg(d.markup)}\n` });
  files.push({ name: 'README.md', text: `# ${item.name}\n\n${item.says || ''}\n\nFrom [${item.title || item.host}](${item.url}), saved ${new Date(item.created || Date.now()).toISOString().slice(0, 10)}.\n${item.note ? `\n${item.note}\n` : ''}` }); return files;
}
const HOME = { site: 'websites', section: 'sections', component: 'components', motion: 'animations', recording: 'recordings', style: 'design-systems', extra: 'effects-and-icons' };
export async function folderPack(name, items, shelfOf) {
  const files = [], names = once(); for (const i of items) { const dir = `${HOME[shelfOf(i)]}/${names(kebab(`${i.name}-${i.host}`))}`; files.push(...under(dir, await itemFiles(i))); }
  files.push({ name: 'README.md', text: `# ${name}\n\n${items.length} ${items.length === 1 ? 'thing' : 'things'} from the Whatsit library.\n\n${items.map((i) => `- ${i.name}, from ${i.url}`).join('\n')}\n` }); return under(kebab(name), files);
}
