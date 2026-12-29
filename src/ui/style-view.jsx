// A whole site's style on one page.
import { useEffect, useState } from 'preact/hooks';
import { Button, Code, CopyButton, Note, Swatch, Tabs, Tray, saveFile, saveZip } from './kit.jsx';
import { FORMATS, GROUPS, tokensOf } from '../shared/exports.js';
import { stylePack } from './packs.js';
import { contrast, parseColour } from '../shared/colour.js';

const fine = (s) => s.host.replace(/\W+/g, '-');
// Loads the site's own font files so the samples show the real typeface.
const loaded = new Set();
function useFonts(files, live) { const [, set] = useState(0); useEffect(() => { if (!live) return; let on = true; for (const f of files.slice(0, 8)) { const k = f.family + f.weight; if (loaded.has(k)) continue; loaded.add(k); (async () => { try { const b = await (await fetch(f.file)).arrayBuffer(), face = new FontFace(`site ${f.family}`, b, { weight: f.weight }); await face.load(); document.fonts.add(face); if (on) set((n) => n + 1); } catch { /* the sample falls back to a free font */ } })(); } return () => { on = false; }; }, [files]); }

const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { /* private mode */ } return null; };
export function StyleTake({ sheet, tall, getShot }) {
  const [id, setId] = useState(() => (FORMATS.some((f) => f.id === keep('format')) ? keep('format') : 'design')), [full, setFull] = useState(true), [at, setAt] = useState(0), [packing, setPacking] = useState(false), [pictures, setPictures] = useState(false);
  const f = FORMATS.find((x) => x.id === id), files = f.files(sheet, { full }), file = files[Math.min(at, files.length - 1)], choose = (x) => { setId(x); setAt(0); keep('format', x); };
  const pack = async () => { setPacking(true); try { await saveZip(`${fine(sheet)}-design-pack`, await stylePack(sheet, { shot: await getShot?.(), pictures })); } finally { setPacking(false); } };
  return <Tray title="Take the whole style">
    <div class="take">
      <div class="pack"><div><b>Design pack</b><p>All tokens, components, animations, icons, a style guide and DESIGN.md in one zip.</p><label class="toggle toggle-small"><input type="checkbox" checked={pictures} onChange={(e) => setPictures(e.currentTarget.checked)} /><span>Add the picture files too<small>They belong to the site. Use them as reference only.</small></span></label></div><Button primary icon="archive" disabled={packing} onClick={pack}>{packing ? 'Packing' : 'Download pack'}</Button></div>
      <Tabs items={GROUPS} value={f.group} onChange={(g) => choose(FORMATS.find((x) => x.group === g).id)} label="Kind of file" />
      <Tabs wrap items={FORMATS.filter((x) => x.group === f.group).map((x) => [x.id, x.label])} value={id} onChange={choose} label="Format" />
      <ol class="steps">{f.steps.map((x) => <li key={x}>{x}</li>)}</ol>
      {id === 'design' && <Tabs items={[['full', 'Full'], ['short', 'Short']]} value={full ? 'full' : 'short'} onChange={(v) => setFull(v === 'full')} label="How much detail" />}
      <div class="take-code">{files.length > 1 && <div class="files"><Tabs items={files.map((x, i) => [i, x.name.split('/').pop()])} value={at} onChange={setAt} label="Files" /></div>}<Code text={file.text} max={tall ? 520 : 220} />
        <div class="take-bar"><CopyButton primary text={file.text}>Copy {id === 'prompt' ? 'prompt' : file.name.split('/').pop()}</CopyButton>{files.length > 1 ? <Button icon="download" onClick={() => saveZip(`${fine(sheet)}-${id}`, files)}>All {files.length} files</Button> : <Button icon="download" onClick={() => saveFile(file.name, file.text)}>Download</Button>}</div></div>
      {f.notes.map((n) => <Note key={n}>{n}</Note>)}
    </div>
  </Tray>;
}
export function StyleFacts({ sheet: s, live }) {
  const [way, setWay] = useState('hex'), t = tokensOf(s), said = Object.fromEntries(t.colours.map((c) => [c.key, c]));
  useFonts(s.fontFiles || [], live);
  const painted = s.colours.filter((c) => c.share > 0), rest = Math.max(0, 100 - painted.reduce((a, c) => a + c.share, 0)), bg = parseColour(s.colours.find((c) => c.token === 'background')?.hex || '#fff'), faces = (n) => { const raw = (s.fontFiles || []).find((f) => f.family === n || s.fonts.find((x) => x.name === n && x.stack?.includes(f.family))); return `${raw ? `"site ${raw.family}", ` : ''}"${n}", "${s.fonts.find((f) => f.name === n)?.use || 'Inter'}", Inter, sans-serif`; };
  return <>
    <Tray title="Colours" aside={<Tabs items={[['hex', 'HEX'], ['rgb', 'RGB'], ['hsl', 'HSL']]} value={way} onChange={setWay} label="How colours are written" />} flush><div class="mix" role="img" aria-label={painted.map((c) => `${c.name} ${Math.round(c.share)}%`).join(', ')}>{painted.map((c) => <i key={c.token} style={{ flexGrow: Math.max(c.share, 1.2), '--c': c.hex }} />)}{rest > 1 && <i class="mix-rest" style={{ flexGrow: rest }} />}</div>
      <ul class="rows">{s.colours.map((c) => <li key={c.token}><CopyRow text={said[c.token][way]}><Swatch colour={c.hex} /><span class="row-text"><b>{c.name}</b><small>{c.role}</small></span><span class="row-side"><code>{said[c.token][way]}</code>{c.share >= 1 ? <small>{Math.round(c.share)}% of the page</small> : null}</span></CopyRow></li>)}</ul></Tray>
    <Tray title="Type" flush><ul class="rows still">{s.fonts.map((f) => <li key={f.name}><div class="row font-row"><span class="font-aa" style={{ fontFamily: faces(f.name), fontWeight: f.weights[f.weights.length - 1] > 500 ? 600 : 400 }}>Aa</span><span class="row-text"><b>{f.name}</b><small>{f.role}. {f.licence === 'licensed' ? `Paid or private. Use ${f.use} for free.` : f.licence === 'free' ? 'Free on Google Fonts.' : 'Already on most devices.'}</small></span></div></li>)}</ul>
      <ol class="scale">{s.scale.map((t) => <li key={t.name}><span style={{ fontFamily: faces(t.font), fontSize: `${Math.min(t.size, 40)}px`, fontWeight: t.weight, letterSpacing: `${t.spacing}em`, textTransform: t.up ? 'uppercase' : 'none' }}>{t.sample || 'Sample'}</span><small>{t.name}, {Math.round(t.size)}px, weight {t.weight}, line {t.line}{t.spacing ? `, spacing ${t.spacing}em` : ''}</small></li>)}</ol></Tray>
    <Tray title="Shape and space"><dl class="facts-list"><div><dt>Content width</dt><dd>{s.layout.width}px</dd></div>{s.layout.section > 0 && <div><dt>Around sections</dt><dd>{s.layout.section}px</dd></div>}{s.layout.gap > 0 && <div><dt>Between items</dt><dd>{s.layout.gap}px</dd></div>}<div><dt>Spacing step</dt><dd>{s.unit}px</dd></div></dl>
      {s.radii.length > 0 && <div class="corners">{s.radii.map((r) => <span key={r.name}><i style={{ borderTopLeftRadius: `${Math.min(r.px, 40)}px` }} />{r.px === 9999 ? 'Round' : `${r.px}px`}</span>)}</div>}
      {s.shadows.length > 0 ? <div class="shadows">{s.shadows.slice(0, 4).map((x) => <span key={x.css}><i style={{ boxShadow: x.css }} />{x.name}</span>)}</div> : <p class="soft">No shadows. Surfaces are flat.</p>}</Tray>
    {(t.border.length > 0 || t.gradient.length > 0) && <Tray title="Lines and gradients" flush><ul class="rows">{t.border.map((b) => <li key={b.key}><CopyRow text={`${b.px}px ${b.style} ${b.colour}`}><span class="line-art"><i style={{ borderTop: `${Math.min(b.px, 8)}px ${b.style} ${b.colour}` }} /></span><span class="row-text"><b>{b.px}px {b.style} line</b><small>{b.colour}</small></span></CopyRow></li>)}{t.gradient.map((g) => <li key={g.key}><CopyRow text={g.css}><span class="swatch" style={{ background: g.css, width: '28px', height: '28px' }} /><span class="row-text"><b>{g.name}</b><small>{g.css}</small></span></CopyRow></li>)}</ul></Tray>}
    {s.buttons.length > 0 && <Tray title="Buttons"><div class="buttons" style={{ background: bg && s.buttons.some((b) => { const p = parseColour(b.bg); return p && p.a > 0.1 && contrast(p, bg) > 1.05; }) ? s.colours[0].hex : undefined }}>{s.buttons.slice(0, 4).map((b, i) => <span key={i} title={b.name} style={{ background: b.image && b.image !== 'none' ? b.image : b.bg, color: b.fg, border: b.border || 'none', borderRadius: b.radius, boxShadow: b.shadow, padding: `${Math.min(b.padY, 14)}px ${Math.min(b.padX, 26)}px`, font: `${b.weight} ${Math.min(b.size, 16)}px/1.2 ${faces(s.scale.find((t) => t.name === 'body')?.font)}` }}>{b.text || b.name}</span>)}</div></Tray>}
    <Tray title="Keep it on style"><ul class="dos">{s.rules.yes.map((r) => <li key={r} class="do">{r}</li>)}{s.rules.no.map((r) => <li key={r} class="dont">{r}</li>)}</ul></Tray>
    {s.tech?.length > 0 && <Tray title="Built with"><div class="chip-row">{s.tech.map((t) => <span key={t.name} class="chip">{t.name}{t.version ? ` ${t.version}` : ''}</span>)}</div></Tray>}
  </>;
}
function CopyRow({ text, children }) { const [done, set] = useState(false); return <button type="button" class="row" title={`Copy ${text}`} onClick={async () => { await navigator.clipboard.writeText(text); set(true); setTimeout(() => set(false), 1200); }}>{children}{done && <span class="row-done" role="status">Copied</span>}</button>; }
