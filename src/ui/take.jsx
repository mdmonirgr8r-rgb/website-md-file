// "Take it to…": the code for one place, and how to put it there.
import { useEffect, useMemo, useState } from 'preact/hooks';
import { Button, Code, CopyButton, Note, Tabs, saveFile } from './kit.jsx';
import { forLook, forMotion, forPart, LOOK_TARGETS, motionTargets, TARGETS } from '../shared/targets.js';
import { importLine } from './icons-lookup.js';

const last = (k) => { try { return localStorage.getItem(`target:${k}`); } catch { return null; } };
const cleanSvg = (m) => m.replace(/\sdata-(fill|stroke)="[^"]*"/g, '');
const jsx = (s) => s.replace(/\bclass=/g, 'className=').replace(/\s(stroke|fill|clip|stop|text|font)-(\w+)(?:-(\w+))?=/g, (_, a, b, c) => ` ${a}${b[0].toUpperCase()}${b.slice(1)}${c ? c[0].toUpperCase() + c.slice(1) : ''}=`).replace(/\sxlink:href=/g, ' xlinkHref=').replace(/\sstyle="[^"]*"/g, '');
function forIcon(item, target) {
  const svg = cleanSvg(item.data.markup), m = item.data.matches?.exact?.[0] || item.data.matches?.close?.[0], line = m && importLine(m), name = item.name.replace(/\W+(\w)?/g, (_, c) => (c || '').toUpperCase());
  if (target === 'import' && line) return { code: line.code + '\n', lang: 'jsx', file: `${name}.jsx`, steps: [`Install it once: ${line.install}`], notes: item.data.matches.exact.length ? [] : [`This is the closest free icon, from ${m.set}. It is not the exact drawing.`] };
  if (target === 'react') return { code: `export default function ${name}(props) {\n  return (\n    ${jsx(svg).replace(/<svg\b/, '<svg {...props}')}\n  );\n}\n`, lang: 'jsx', file: `${name}.jsx`, steps: ['Save it in your components folder and import it.'], notes: [] };
  return { code: svg + '\n', lang: 'svg', file: `${item.name.toLowerCase().replace(/\W+/g, '-')}.svg`, steps: ['Figma and Framer: copy, then paste on the canvas.', 'Webflow, WordPress, Shopify and Wix: download the file and upload it as an image, or paste the code in an embed.'], notes: item.data.logo ? ['Logos are trademarks. Use them only to refer to that company.'] : [] };
}
const targetsFor = (item) => (item.kind === 'motion' ? motionTargets(item.data) : item.kind === 'look' ? LOOK_TARGETS : item.kind === 'icon' ? [...(importLine(item.data.matches?.exact?.[0] || item.data.matches?.close?.[0]) ? [['import', 'Import']] : []), ['svg', 'SVG'], ['react', 'React']] : TARGETS);

export function Take({ item, getFigma, tall }) {
  const list = targetsFor(item), [target, setTarget] = useState(() => (list.some((t) => t[0] === last(item.kind)) ? last(item.kind) : list[0][0])), [keep, setKeep] = useState(false), [figma, setFigma] = useState(null), now = list.some((t) => t[0] === target) ? target : list[0][0];
  const choose = (t) => { setTarget(t); try { localStorage.setItem(`target:${item.kind}`, t); } catch { /* private mode */ } };
  useEffect(() => { if (now !== 'figma') return; let on = true; setFigma({ wait: true }); (async () => { try { const f = item.data.figma || (await getFigma?.()); if (on) setFigma(f || { error: 'Open the original page to copy this part to Figma.' }); } catch (e) { if (on) setFigma({ error: e.message }); } })(); return () => { on = false; }; }, [now, item]);
  const lifted = item.data.lifted;
  const out = useMemo(() => { try {
    if (item.kind === 'motion') return forMotion(item.data, now); if (item.kind === 'look') return forLook(item.data, now); if (item.kind === 'icon') return forIcon(item, now);
    if (now === 'figma') return figma?.svg ? { code: figma.svg, lang: 'svg', file: `${item.name.toLowerCase().replace(/\W+/g, '-')}.svg`, steps: ['Copy the SVG.', 'Click the Figma canvas and paste. Texts, boxes and pictures arrive as separate layers.'], notes: ['Install the fonts first, or Figma will ask you to replace them.', ...(figma.skipped ? [`${figma.skipped} drawn or embedded ${figma.skipped === 1 ? 'piece' : 'pieces'} could not be converted.`] : []), 'This is a picture of the look, so hover and motion do not come along.'] } : null;
    return lifted ? forPart({ ...item, ...item.data, name: item.partName || item.name, lead: item.partName && item.partName !== item.name ? { name: item.name, says: item.says, aka: item.aka } : null }, lifted, now, { keep }) : null;
  } catch (e) { console.error(e); return { code: '', steps: [], notes: ['This one could not be written. Try another format.'] }; } }, [item, now, keep, figma]);
  return <div class="take">
    <Tabs wrap items={list} value={now} onChange={choose} label="Where it is going" />
    {!out ? <p class="wait" role="status">{figma?.error || item.data.liftError || 'Preparing the code'}</p> : <>
      <ol class="steps">{out.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <div class="take-code"><Code text={out.code} max={tall ? 460 : 260} />
        <div class="take-bar"><CopyButton primary text={out.code}>Copy {now === 'prompt' ? 'prompt' : now === 'figma' ? 'SVG' : 'code'}</CopyButton><Button icon="download" onClick={() => saveFile(out.file, out.code)}>Download</Button></div></div>
      {item.kind === 'part' && now !== 'figma' && <label class="toggle"><input type="checkbox" checked={keep} onChange={(e) => setKeep(e.currentTarget.checked)} /><span>Keep the original words and pictures<small>{keep ? 'These belong to the site you took them from. Replace them before you publish.' : 'Off: you get neutral text and grey pictures, ready for your own.'}</small></span></label>}
      {out.notes.map((n) => <Note key={n}>{n}</Note>)}
      {item.kind === 'part' && now !== 'figma' && lifted?.warnings.map((n) => <Note key={n} tone="warn">{n}</Note>)}
    </>}
  </div>;
}
