// "I want a page like this": one prompt for the whole page, or every section copied into one working page.
import { useMemo, useRef, useState } from 'preact/hooks';
import { Button, Code, CopyButton, Icon, Tray, saveFile, saveZip, toast } from './kit.jsx';
import { usePromptFor } from './prompt-for.jsx';
import { openPage } from './test-page.js';
import { kebab } from './packs.js';
import { pageHtml, pagePrompt, partFiles } from '../shared/sitekit.js';
import { designMd } from '../shared/sheet.js';
import { forPart } from '../shared/targets.js';

const two = (n) => String(n).padStart(2, '0');
export function PageBuild({ sheet, copy, open, home }) {
  const [seen, setSeen] = useState(false), [job, setJob] = useState(null), got = useRef(null), plain = useMemo(() => pagePrompt(sheet), [sheet]), [prompt, where] = usePromptFor(plain), list = sheet.sections, moves = list.reduce((a, s) => a + (s.moves?.length || 0), 0);
  const collect = async () => {
    if (got.current?.sheet === sheet) return got.current.parts; const parts = [], missed = [];
    for (const [i, s] of list.slice(0, 24).entries()) { setJob({ at: i + 1, of: Math.min(24, list.length) }); try { const { item, film, lifted } = await copy(s); parts.push({ item: { ...item, name: item.partName || item.name, ...(film && { film: { ...film, file: film.file.replace('.', `-${i + 1}.`) } }) }, lifted }); } catch { missed.push(s.name); } }
    await home(); if (!parts.length) throw new Error('No section could be copied. Reload the page and scan it again.'); if (missed.length) toast(`Copied ${parts.length} sections. Not copied: ${missed.slice(0, 3).join(', ')}.`); got.current = { sheet, parts }; return parts;
  };
  const films = (p) => Object.fromEntries(p.filter((x) => x.item.film).map((x) => [x.item.film.file, x.item.film.clip]));
  const run = (work) => async () => { try { await work(await collect()); } catch (e) { toast(e.message); } finally { setJob(null); } };
  const test = run((p) => openPage(pageHtml(sheet, p, { keep: true }), films(p)));
  const pack = run((p) => saveZip(`${kebab(sheet.host)}-page`, [
    { name: 'index.html', text: pageHtml(sheet, p) }, ...Object.entries(films(p)).map(([name, text]) => ({ name, text })), { name: 'page-prompt.txt', text: prompt }, { name: 'DESIGN.md', text: designMd(sheet, { full: true }) },
    ...p.flatMap(({ item, lifted }, i) => [partFiles([{ item, lifted }], 'html')[0], forPart(item, lifted, 'react')].map((o) => ({ name: `sections/${two(i + 1)}-${kebab(item.name)}/${o.file}`, text: o.code }))),
    { name: 'README.md', text: `# A page in the style of ${sheet.site}\n\n- \`index.html\` is the whole page, section by section, with its motion. Open it in a browser. Texts and pictures are neutral, ready for yours.\n- \`page-prompt.txt\` asks an AI tool to build the same page. Fill in the two lines about your business first.\n- \`DESIGN.md\` holds the colours, type and rules.\n- \`sections/\` has every section on its own, as HTML and React.\n\nScenes drawn on a canvas cannot be copied. \`index.html\` has a moving field in the same colours where they stood. Select the section in Whatsit to get its film and a storyboard for an AI tool.\n` },
  ]));
  if (!list.length) return null;
  return <Tray title="Build a page like this" aside={<span class="count">{list.length} sections{moves ? `, ${moves} motions` : ''}</span>}><div class="take">
    <ol class="plan">{list.slice(0, 14).map((s, i) => <li key={i}><button type="button" onClick={() => open(s)}><b>{s.id === 'section' && s.title ? s.title.slice(0, 44) : s.name}</b><small>{s.moves?.length ? s.moves.slice(0, 2).map((m) => m.name).join(', ') + (s.moves.length > 2 ? ` and ${s.moves.length - 2} more` : '') : 'No motion'}</small><Icon name="chevron" size={13} /></button></li>)}</ol>
    {where}<CopyButton primary text={prompt}>Copy the page prompt</CopyButton>
    <p class="soft">It lists every section in order with its exact motion, plus the colours, type and spacing. Paste it into Claude, ChatGPT, Cursor, v0 or Lovable.</p>
    <div class="duo"><Button icon="external" disabled={!!job} onClick={test}>Open as a page</Button><Button icon="archive" disabled={!!job} onClick={pack}>Download the code</Button></div>
    {job && <p class="wait" role="status">Copying section {job.at} of {job.of}. Leave the page in front.</p>}
    <button type="button" class="link" aria-expanded={seen} onClick={() => setSeen(!seen)}>{seen ? 'Hide the prompt' : 'Read the prompt first'}</button>
    {seen && <div class="take-code"><Code text={prompt} max={320} /><div class="take-bar"><Button icon="download" onClick={() => saveFile('page-prompt.txt', prompt)}>Download</Button></div></div>}
  </div></Tray>;
}
