// One thing with its name on it. The panel and the library share this page.
import { useEffect, useState } from 'preact/hooks';
import { Button, CopyButton, Icon, Note, Swatch, Tray } from './kit.jsx';
import { Curve, MotionStage } from './motion-stage.jsx';
import { Take } from './take.jsx';
import { iconTitle, lookup } from './icons-lookup.js';
import { motionFacts, spoken } from '../shared/motioncode.js';
import { colourName, hex, parseColour } from '../shared/colour.js';
import { fontInfo } from '../shared/sheet.js';

export const lookCss = (l) => Object.fromEntries(l.css.replace(/,\n\s*/g, ', ').split(/;\s*(?:\n|$)/).filter((d) => d.includes(':')).map((d) => { const i = d.indexOf(':'); return [d.slice(0, i).trim(), d.slice(i + 1).trim()]; }).filter(([k]) => !/^(width|height|position)$/.test(k)));
const sampleOf = (id) => (/glass|blend/.test(id) ? ' look-over' : /shadow|ring|shine|border/.test(id) ? ' look-raised' : /edge-fade|mask/.test(id) ? ' look-ink' : '');
export const LookSample = ({ l, big }) => <span class={`look${big ? ' look-big' : ''}${sampleOf(l.id)}`} aria-hidden="true"><i style={lookCss(l)}>{l.id === 'text-gradient' ? 'Aa' : ''}</i></span>;
export const asMotion = (m, from) => ({ kind: 'motion', name: m.name, aka: m.aka, says: m.says, find: m.find, why: m.why, sure: m.sure, ...from, data: m });
export const asLook = (l, from) => ({ kind: 'look', name: l.name, aka: l.aka, says: l.says, find: l.find, why: l.why, sure: l.sure, ...from, data: l });
export const asIcon = (i, from) => ({ kind: 'icon', name: iconTitle(i), says: 'A small symbol drawn as SVG.', ...from, data: i });
export const paintIcon = (i) => { const f = i.markup.match(/data-fill="([^"]*)"/)?.[1], s = i.markup.match(/data-stroke="([^"]*)"/)?.[1]; return { '--fill': f && f !== 'none' ? f : undefined, color: i.colour, ...(f === 'none' && s && s !== 'none' && { stroke: s }), ...(f && { fill: f }) }; };
export const IconArt = ({ i, size = 24 }) => <span class="art" style={{ ...paintIcon(i), '--size': `${size}px` }} dangerouslySetInnerHTML={{ __html: i.markup }} />;

const Row = ({ art, name, note, onClick, side }) => <li><button type="button" class="row" onClick={onClick}>{art}<span class="row-text"><b>{name}</b>{note && <small>{note}</small>}</span>{side && <span class="row-side">{side}</span>}<Icon name="chevron" size={14} /></button></li>;

function MotionFacts({ m }) {
  const f = motionFacts(m), rows = [['When', f.when], ...f.changes.slice(0, 6).map(([k, a, b]) => [k[0].toUpperCase() + k.slice(1), `${a} to ${b}`]), f.duration && [m.guessTiming ? 'Suggested time' : 'Takes', f.duration], f.delay && ['Waits', f.delay], f.stagger && ['Between items', f.stagger], f.easing && ['Speed', f.feels ? `${f.feels[0].toUpperCase()}${f.feels.slice(1)}` : f.easing], ['Made with', m.source]].filter(Boolean);
  return <div class="facts"><dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>{f.easing && <figure><Curve easing={m.easing} /><figcaption><code>{m.easing.replace(/^(linear\(.{24}).*/, '$1…)')}</code></figcaption></figure>}</div>;
}

export function Detail({ item, open, live, side, wide }) {
  const { kind, data } = item, [icon, setIcon] = useState(kind === 'icon' ? data.matches : null), from = { url: item.url, title: item.title, host: item.host };
  useEffect(() => { if (kind !== 'icon' || data.matches) return; let on = true; lookup(data).then((r) => { if (on) { setIcon(r); live?.update?.({ name: iconTitle(data, r), data: { ...data, matches: r } }); } }); return () => { on = false; }; }, [item.data]);
  const looks = kind === 'part' ? data.found || [] : [], motion = kind === 'part' ? data.motion || [] : [], icons = kind === 'part' ? data.icons || [] : [];
  const tag = <header class={`tag tag-${kind}`}>
    <span class="hole" aria-hidden="true" />
    <p class="tag-sure">{item.sure === 'likely' ? 'Most likely called' : kind === 'style' ? 'The style of' : 'This is called'}</p>
    <h1>{item.name}</h1>
    {item.aka?.length > 0 && <p class="tag-aka">Also {item.aka.join(', ')}</p>}
    {item.says && <p class="tag-says">{item.says}</p>}
    {item.find && <div class="tag-find"><span>Search for</span><code>{item.find}</code><CopyButton small quiet text={item.find}>Copy</CopyButton></div>}
  </header>;
  const art = <>
    {kind === 'motion' && data.frames?.length > 0 && <div class="art-box"><MotionStage m={data} big auto /><p>Click the picture to play it again.</p></div>}
    {kind === 'look' && <div class="art-box art-look"><LookSample l={data} big /></div>}
    {kind === 'icon' && <div class="art-box art-icon"><IconArt i={data} size={72} /><IconArt i={data} size={24} /></div>}
    {item.thumb && kind !== 'icon' && <img class="shot" src={item.thumb} alt={`${item.name} on ${item.host}`} />}
  </>;
  const rest = <>
    {kind === 'motion' && <Tray title="What it does"><MotionFacts m={data} /></Tray>}
    {icons.length > 0 && <Tray title={icons.length > 1 ? 'Icons' : 'Icon'}><div class="icon-grid">{icons.filter((i) => i.markup).map((i) => <button key={i.key} type="button" title="Name this icon" onClick={() => open(asIcon(i, from))}><IconArt i={i} /></button>)}{icons.filter((i) => !i.markup).map((i) => <span key={i.hint} class="chip">{i.hint}</span>)}</div></Tray>}
    {kind === 'icon' && <Tray title="Where it comes from" flush>{!icon ? <p class="wait pad" role="status">Looking through 44,785 free icons</p> : icon.exact.length || icon.close.length ? <ul class="rows still">{(icon.exact.length ? icon.exact : icon.close).slice(0, 5).map((m) => <li key={m.set + m.name}><a class="row" href={m.url} target="_blank" rel="noreferrer"><span class="row-text"><b>{m.set}: {m.name}</b><small>{icon.exact.length ? `The exact same drawing. Licence: ${m.licence}` : `Looks ${m.score}% alike. Licence: ${m.licence}`}</small></span><Icon name="external" size={14} /></a></li>)}</ul> : <p class="pad">No free icon set has this drawing. It was probably made for this site.</p>}</Tray>}
    {kind === 'part' && data.fonts?.length > 0 && <Tray title="Text" flush><ul class="rows still">{data.fonts.map((f, i) => { const info = fontInfo(f.family); return <li key={i}><div class="row"><span class="row-text"><b>{info.name}</b><small>{f.size}px, weight {f.weight}{info.licence === 'licensed' ? `. Paid or private. Free stand-in: ${info.use}` : info.licence === 'free' ? '. Free on Google Fonts' : ''}</small></span><Swatch colour={f.colour} size={16} /></div></li>; })}</ul></Tray>}
    {data.picture && <Tray title="Picture file"><dl class="facts-list"><div><dt>Real size</dt><dd>{data.picture.w} × {data.picture.h}px</dd></div><div><dt>Shown at</dt><dd>{Math.round(data.rect.w)} × {Math.round(data.rect.h)}px</dd></div></dl><p class="soft">Pictures usually belong to someone. <a href={data.picture.src} target="_blank" rel="noreferrer">Open the original</a> to study it, and use your own on your site.</p></Tray>}
    {(kind === 'part' || kind === 'look') && data.colours?.length > 0 && <Tray title="Colours"><div class="colour-chips">{data.colours.map((c) => { const p = parseColour(c); return p && <CopyButton key={c} small text={hex(p)} title={`Copy ${hex(p)}`}><Swatch colour={c} size={14} />{hex(p)}<small>{colourName(p)}</small></CopyButton>; })}</div></Tray>}
    {item.why?.length > 0 && kind !== 'style' && <Tray title="Why this name"><ul class="why">{item.why.filter(Boolean).slice(0, 5).map((w) => <li key={w}>{w}</li>)}</ul></Tray>}
    {side}
  </>;
  const inside = (looks.length > 0 || motion.length > 0) && <Tray title="Also in here" flush><ul class="rows">
      {motion.map((m, i) => <Row key={`m${i}`} art={<MotionStage m={m} />} name={m.name} note={m.onParent ? (m.trigger === 'loop' ? 'This is why it moves' : 'On the box around it') : spoken(m.on) && m.ref !== data.ref ? `On “${m.on.slice(0, 34)}”` : motionFacts(m).when} side={m.duration && !m.guessTiming && m.trigger !== 'scroll' ? motionFacts(m).duration : ''} onClick={() => open(asMotion(m, from))} />)}
      {looks.map((l, i) => <Row key={`l${i}`} art={<LookSample l={l} />} name={l.name} note={l.behind ? 'On the box behind it' : l.why?.[0]} onClick={() => open(asLook(l, from))} />)}
    </ul></Tray>;
  const take = <Tray title="Take it to"><Take item={item} getFigma={live?.figma} tall={wide} />{live?.record && kind === 'motion' && data.guessTiming && <Note>Want the real timing? <button type="button" class="link" onClick={live.record}>Record it on the page</button></Note>}</Tray>;
  return wide ? <div class="detail detail-wide"><div class="col">{tag}{art}{inside}{rest}</div><div class="col">{live?.preview}{take}</div></div> : <div class="detail">{tag}{art}{inside}{take}{rest}</div>;
}
