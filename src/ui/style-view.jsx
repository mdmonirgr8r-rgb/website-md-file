// A whole site's style on one page.
import { useEffect, useState } from 'preact/hooks';
import { Button, Code, CopyButton, Swatch, Tabs, Tray, saveFile } from './kit.jsx';
import { designMd, STYLE_FORMATS } from '../shared/sheet.js';
import { contrast, parseColour } from '../shared/colour.js';

const fine = (s) => s.host.replace(/\W+/g, '-');
// Loads the site's own font files so the samples show the real typeface.
const loaded = new Set();
function useFonts(files, live) { const [, set] = useState(0); useEffect(() => { if (!live) return; let on = true; for (const f of files.slice(0, 8)) { const k = f.family + f.weight; if (loaded.has(k)) continue; loaded.add(k); (async () => { try { const b = await (await fetch(f.file)).arrayBuffer(), face = new FontFace(`site ${f.family}`, b, { weight: f.weight }); await face.load(); document.fonts.add(face); if (on) set((n) => n + 1); } catch { /* the sample falls back to a free font */ } })(); } return () => { on = false; }; }, [files]); }

export function StyleTake({ sheet, tall }) {
  const [format, setFormat] = useState('design'), [full, setFull] = useState(true), f = STYLE_FORMATS.find((x) => x[0] === format), text = format === 'design' ? designMd(sheet, { full }) : f[3](sheet);
  return <Tray title="Take the whole style" aside={format === 'design' && <Tabs items={[['full', 'Full'], ['short', 'Short']]} value={full ? 'full' : 'short'} onChange={(v) => setFull(v === 'full')} label="How much detail" />}>
    <div class="take"><Tabs wrap items={STYLE_FORMATS.map((x) => [x[0], x[1]])} value={format} onChange={setFormat} label="Format" /><div class="take-code"><Code text={text} max={tall ? 560 : 220} /><div class="take-bar"><CopyButton primary text={text}>Copy {format === 'prompt' ? 'prompt' : 'file'}</CopyButton><Button icon="download" onClick={() => saveFile(f[2] === 'DESIGN.md' ? 'DESIGN.md' : `${fine(sheet)}-${f[2]}`, text)}>Download</Button></div></div></div>
  </Tray>;
}
export function StyleFacts({ sheet: s, live }) {
  useFonts(s.fontFiles || [], live);
  const painted = s.colours.filter((c) => c.share > 0), rest = Math.max(0, 100 - painted.reduce((a, c) => a + c.share, 0)), bg = parseColour(s.colours.find((c) => c.token === 'background')?.hex || '#fff'), faces = (n) => { const raw = (s.fontFiles || []).find((f) => f.family === n || s.fonts.find((x) => x.name === n && x.stack?.includes(f.family))); return `${raw ? `"site ${raw.family}", ` : ''}"${n}", "${s.fonts.find((f) => f.name === n)?.use || 'Inter'}", Inter, sans-serif`; };
  return <>
    <Tray title="Colours" flush><div class="mix" role="img" aria-label={painted.map((c) => `${c.name} ${Math.round(c.share)}%`).join(', ')}>{painted.map((c) => <i key={c.token} style={{ flexGrow: Math.max(c.share, 1.2), '--c': c.hex }} />)}{rest > 1 && <i class="mix-rest" style={{ flexGrow: rest }} />}</div>
      <ul class="rows">{s.colours.map((c) => <li key={c.token}><CopyRow text={c.hex}><Swatch colour={c.hex} /><span class="row-text"><b>{c.name}</b><small>{c.role}</small></span><span class="row-side"><code>{c.hex}</code>{c.share >= 1 ? <small>{Math.round(c.share)}% of the page</small> : null}</span></CopyRow></li>)}</ul></Tray>
    <Tray title="Type" flush><ul class="rows still">{s.fonts.map((f) => <li key={f.name}><div class="row font-row"><span class="font-aa" style={{ fontFamily: faces(f.name), fontWeight: f.weights[f.weights.length - 1] > 500 ? 600 : 400 }}>Aa</span><span class="row-text"><b>{f.name}</b><small>{f.role}. {f.licence === 'licensed' ? `Paid or private. Use ${f.use} for free.` : f.licence === 'free' ? 'Free on Google Fonts.' : 'Already on most devices.'}</small></span></div></li>)}</ul>
      <ol class="scale">{s.scale.map((t) => <li key={t.name}><span style={{ fontFamily: faces(t.font), fontSize: `${Math.min(t.size, 40)}px`, fontWeight: t.weight, letterSpacing: `${t.spacing}em`, textTransform: t.up ? 'uppercase' : 'none' }}>{t.sample || 'Sample'}</span><small>{t.name}, {Math.round(t.size)}px, weight {t.weight}, line {t.line}{t.spacing ? `, spacing ${t.spacing}em` : ''}</small></li>)}</ol></Tray>
    <Tray title="Shape and space"><dl class="facts-list"><div><dt>Content width</dt><dd>{s.layout.width}px</dd></div>{s.layout.section > 0 && <div><dt>Around sections</dt><dd>{s.layout.section}px</dd></div>}{s.layout.gap > 0 && <div><dt>Between items</dt><dd>{s.layout.gap}px</dd></div>}<div><dt>Spacing step</dt><dd>{s.unit}px</dd></div></dl>
      {s.radii.length > 0 && <div class="corners">{s.radii.map((r) => <span key={r.name}><i style={{ borderTopLeftRadius: `${Math.min(r.px, 40)}px` }} />{r.px === 9999 ? 'Round' : `${r.px}px`}</span>)}</div>}
      {s.shadows.length > 0 ? <div class="shadows">{s.shadows.slice(0, 4).map((x) => <span key={x.css}><i style={{ boxShadow: x.css }} />{x.name}</span>)}</div> : <p class="soft">No shadows. Surfaces are flat.</p>}</Tray>
    {s.buttons.length > 0 && <Tray title="Buttons"><div class="buttons" style={{ background: bg && s.buttons.some((b) => { const p = parseColour(b.bg); return p && p.a > 0.1 && contrast(p, bg) > 1.05; }) ? s.colours[0].hex : undefined }}>{s.buttons.slice(0, 4).map((b, i) => <span key={i} title={b.name} style={{ background: b.image && b.image !== 'none' ? b.image : b.bg, color: b.fg, border: b.border || 'none', borderRadius: b.radius, boxShadow: b.shadow, padding: `${Math.min(b.padY, 14)}px ${Math.min(b.padX, 26)}px`, font: `${b.weight} ${Math.min(b.size, 16)}px/1.2 ${faces(s.scale.find((t) => t.name === 'body')?.font)}` }}>{b.text || b.name}</span>)}</div></Tray>}
    <Tray title="Keep it on style"><ul class="dos">{s.rules.yes.map((r) => <li key={r} class="do">{r}</li>)}{s.rules.no.map((r) => <li key={r} class="dont">{r}</li>)}</ul></Tray>
    {s.tech?.length > 0 && <Tray title="Built with"><div class="chip-row">{s.tech.map((t) => <span key={t.name} class="chip">{t.name}{t.version ? ` ${t.version}` : ''}</span>)}</div></Tray>}
  </>;
}
function CopyRow({ text, children }) { const [done, set] = useState(false); return <button type="button" class="row" title={`Copy ${text}`} onClick={async () => { await navigator.clipboard.writeText(text); set(true); setTimeout(() => set(false), 1200); }}>{children}{done && <span class="row-done" role="status">Copied</span>}</button>; }
