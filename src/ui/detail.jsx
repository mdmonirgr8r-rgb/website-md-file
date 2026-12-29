// One thing with its name on it. The panel and the library share this page.
import { useEffect, useState } from 'preact/hooks';
import { Button, CopyButton, Icon, saveFile, saveZip, Swatch, Tabs, Tray } from './kit.jsx';
import { MotionCode, MotionPrompt, MotionStage, MotionView, Proof, MotionFacts, Similar, Steps, useStage } from './motion-view.jsx';
import { FilmView } from './film-view.jsx';
import { canPlay } from './player.jsx';
import { MotionSign } from './motion-sign.jsx';
import { RecordingView } from './recording-view.jsx';
import { itemFiles, kebab } from './packs.js';
import { Take } from './take.jsx';
import { iconTitle, lookup } from './icons-lookup.js';
import { motionFacts, spoken } from '../shared/motioncode.js';
import { categoriesOf, proofOf } from '../shared/motionkit.js';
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

const WHEN = { view: 'On scroll', load: 'On load', hover: 'On hover', press: 'On press', pointer: 'Near the pointer', loop: 'Loops', scroll: 'Follows scroll', state: 'On change' };
export const motionLine = (m) => [spoken(m.on) ? `“${m.on.slice(0, 40)}”` : m.wide ? 'The whole page' : m.what || m.on, !m.frames?.length || m.guessTiming ? proofOf(m).label.toLowerCase() : ''].filter(Boolean).join(', ');
export function MotionRow({ m, open, when, note, plain }) { const f = motionFacts(m); return <li><button type="button" class="row" onClick={() => open(m)}>{!plain && <MotionSign m={m} />}<span class="row-text"><b>{m.name}</b><small>{note ?? `${when ? `${WHEN[m.trigger] || 'On load'}, ` : ''}${motionLine(m)}`}</small></span><span class="row-side">{f.duration && !m.guessTiming && m.trigger !== 'scroll' ? <span>{f.duration}</span> : null}{m.uses > 1 && <small>{m.uses} places</small>}</span><Icon name="chevron" size={14} /></button></li>; }

const SiteView = ({ item, side, wide, live }) => { const d = item.data; return <div class={`detail${wide ? ' detail-wide' : ''}`}><div class="col"><header class="tag"><span class="hole" aria-hidden="true" /><p class="tag-sure">Website</p><h1>{item.name}</h1>{item.says && <p class="tag-says">{item.says}</p>}</header>{side}{d.colours?.length > 0 && <Tray title="Main colours"><div class="colour-chips">{d.colours.map((c) => <CopyButton key={c} small text={c}><Swatch colour={c} size={14} />{c}</CopyButton>)}</div></Tray>}</div><div class="col"><Tray title={d.whole ? 'Full page picture' : 'Picture of the page'} aside={d.whole ? <span class="count">{d.w} × {d.h}</span> : null} flush>{d.whole && <div class="pad"><Button icon="download" onClick={async () => saveFile(`${kebab(item.host)}-page.${live?.blob ? 'png' : 'webp'}`, live?.blob || await (await fetch(d.src)).blob())}>Download the picture</Button></div>}<div class="page-shot"><img src={d.src || item.thumb} alt={`The page ${item.name}`} /></div></Tray></div></div>; };

export function Detail(props) { const { item } = props; return item.kind === 'motion' ? <MotionView {...props} /> : item.kind === 'recording' ? <RecordingView {...props} /> : item.kind === 'site' ? <SiteView {...props} /> : <Thing {...props} />; }
function Thing({ item, open, live, side, wide }) {
  const { kind, data } = item, [icon, setIcon] = useState(kind === 'icon' ? data.matches : null), from = { url: item.url, title: item.title, host: item.host };
  useEffect(() => { if (kind !== 'icon' || data.matches) return; let on = true; lookup(data).then((r) => { if (on) { setIcon(r); live?.update?.({ name: iconTitle(data, r), data: { ...data, matches: r } }); } }); return () => { on = false; }; }, [item.data]);
  const looks = kind === 'part' ? data.found || [] : [], motion = kind === 'part' ? data.motion || [] : [], icons = kind === 'part' ? data.icons || [] : [];
  const tag = <header class={`tag tag-${kind}`}>
    <span class="hole" aria-hidden="true" />
    <p class="tag-sure">{item.sure === 'likely' ? 'Most likely called' : kind === 'style' ? 'The style of' : 'This is called'}</p>
    <h1>{item.name}</h1>
    {item.aka?.length > 0 && <p class="tag-aka">Also {item.aka.join(', ')}</p>}
    {item.says && <p class="tag-says">{item.says}</p>}
  </header>;
  const art = <>
    {kind === 'look' && <div class="art-box art-look"><LookSample l={data} big /></div>}
    {kind === 'icon' && <div class="art-box art-icon"><IconArt i={data} size={72} /><IconArt i={data} size={24} /></div>}
    {item.thumb && kind !== 'icon' && !motion.length && <img class="shot" src={item.thumb} alt={`${item.name} on ${item.host}`} />}
  </>;
  const rest = <>
    {icons.length > 0 && <Tray title={icons.length > 1 ? 'Icons' : 'Icon'}><div class="icon-grid">{icons.filter((i) => i.markup).map((i) => <button key={i.key} type="button" title="Name this icon" onClick={() => open(asIcon(i, from))}><IconArt i={i} /></button>)}{icons.filter((i) => !i.markup).map((i) => <span key={i.hint} class="chip">{i.hint}</span>)}</div></Tray>}
    {kind === 'icon' && <Tray title="Where it comes from" flush>{!icon ? <p class="wait pad" role="status">Looking through 44,785 free icons</p> : icon.exact.length || icon.close.length ? <ul class="rows still">{(icon.exact.length ? icon.exact : icon.close).slice(0, 5).map((m) => <li key={m.set + m.name}><a class="row" href={m.url} target="_blank" rel="noreferrer"><span class="row-text"><b>{m.set}: {m.name}</b><small>{icon.exact.length ? `The exact same drawing. Licence: ${m.licence}` : `Looks ${m.score}% alike. Licence: ${m.licence}`}</small></span><Icon name="external" size={14} /></a></li>)}</ul> : <p class="pad">No free icon set has this drawing. It was probably made for this site.</p>}</Tray>}
    {kind === 'part' && data.fonts?.length > 0 && <Tray title="Text" flush><ul class="rows still">{data.fonts.map((f, i) => { const info = fontInfo(f.family); return <li key={i}><div class="row"><span class="row-text"><b>{info.name}</b><small>{f.size}px, weight {f.weight}{info.licence === 'licensed' ? `. Paid or private. Free stand-in: ${info.use}` : info.licence === 'free' ? '. Free on Google Fonts' : ''}</small></span><Swatch colour={f.colour} size={16} /></div></li>; })}</ul></Tray>}
    {data.picture && <Tray title="Picture file"><dl class="facts-list"><div><dt>Real size</dt><dd>{data.picture.w} × {data.picture.h}px</dd></div><div><dt>Shown at</dt><dd>{Math.round(data.rect.w)} × {Math.round(data.rect.h)}px</dd></div></dl><p class="soft">Pictures usually belong to someone. <a href={data.picture.src} target="_blank" rel="noreferrer">Open the original</a> to study it, and use your own on your site.</p></Tray>}
    {(kind === 'part' || kind === 'look') && data.colours?.length > 0 && <Tray title="Colours"><div class="colour-chips">{data.colours.map((c) => { const p = parseColour(c); return p && <CopyButton key={c} small text={hex(p)} title={`Copy ${hex(p)}`}><Swatch colour={c} size={14} />{hex(p)}<small>{colourName(p)}</small></CopyButton>; })}</div></Tray>}
    {item.why?.length > 0 && kind !== 'style' && <Tray title="Why this name"><ul class="why">{item.why.filter(Boolean).slice(0, 5).map((w) => <li key={w}>{w}</li>)}</ul></Tray>}
    {side}
  </>;
  const inside = looks.length > 0 && <Tray title="Colours and effects in here" flush><ul class="rows">
      {looks.map((l, i) => <Row key={`l${i}`} art={<LookSample l={l} />} name={l.name} note={l.behind ? 'On the box behind it' : l.why?.[0]} onClick={() => open(asLook(l, from))} />)}
    </ul></Tray>;
  const zip = (kind !== 'part' || data.lifted) && <div class="all"><Button icon="archive" onClick={async () => saveZip(kebab(item.name), await itemFiles(item))}>Download everything as a zip</Button></div>;
  if (kind === 'part') return <PartView {...{ item, live, wide, tag, art, inside, rest, zip, motion }} />;
  const take = <Tray title="Code and files"><Take item={item} getFigma={live?.figma} tall={wide} />{zip}</Tray>;
  return wide ? <div class="detail detail-wide"><div class="col">{tag}{art}{inside}{rest}</div><div class="col">{live?.preview}{take}</div></div> : <div class="detail">{tag}{art}{inside}{take}{rest}</div>;
}

// The motion a person most likely selected this for: what is drawn first, then what can be played, big before small.
export const leadMotion = (list) => { const score = (m) => (m.scene ? 100 : 0) + (canPlay(m) ? 50 : 0) + (m.onParent ? 20 : 0) + ({ loop: 8, view: 7, load: 7, scroll: 6, state: 4, hover: 3, press: 1 }[m.trigger] || 0) - (/generic|colour|^loop$/.test(m.id) ? 6 : 0); return list.reduce((best, m, i) => (score(m) > score(list[best]) ? i : best), 0); };
// A selected part: its motion first, then the code for that motion or for the whole part, then work like it.
function PartView({ item, live, wide, tag, art, inside, rest, zip, motion }) {
  const d = item.data, [at, setAt] = useState(() => leadMotion(motion)), film = at === 'film', m = film ? null : motion[Math.min(at, motion.length - 1)], scene = motion.some((x) => x.scene), [what, setWhat] = useState('motion');
  const wait = useStage(m, live, (s) => live.update((now) => ({ data: { ...now.data, motion: now.data.motion.map((x) => (x.ref === m.ref && x.id === m.id && x.trigger === m.trigger ? { ...x, stage: s } : x)) } })));
  const thing = item.partName || item.name, kind = d.section || /hero|section|page/i.test(thing) ? 'section' : 'component', show = motion.length > 0 && m;
  const tabs = (motion.length > 1 || (!scene && motion.length > 0 && (live?.film || item.film))) && <div class="chips pick" role="tablist" aria-label={`Motion in this ${kind}`}>{motion.map((x, i) => <button key={i} type="button" role="tab" aria-selected={at === i} onClick={() => setAt(i)}>{x.name}{motion.filter((y) => y.name === x.name).length > 1 ? <small>{(x.what || x.trigger).toLowerCase()}</small> : null}</button>)}{!scene && <button type="button" role="tab" aria-selected={film} onClick={() => setAt('film')}>Film of the page</button>}</div>;
  const filming = <FilmView film={item.film} filming={item.filming} error={item.filmError} name={item.name} shoot={live?.film} thumb={item.thumb} tall={wide} />;
  const stage = motion.length > 0 ? <Tray title={`Motion in this ${kind}`} aside={<span class="count">{motion.length}</span>}>{tabs}{film ? filming : <>
      <MotionStage key={at} m={m} item={item} live={live} stage={m.stage} waiting={wait} tall={wide} />
      <div class="about"><h3>{m.name}</h3><p>{m.says}</p><ul class="kinds">{categoriesOf(m).map((c) => <li key={c}>{c}</li>)}</ul></div></>}</Tray>
    : live?.film || item.film ? <Tray title="Motion"><p class="soft pad-low">Nothing moves here by itself. If it moves when you scroll or when the page loads, film it.</p>{filming}</Tray> : null;
  const moves = show && <Tray title={m.scene ? 'How it moves' : 'From start to end'} aside={<Proof m={m} />}>{m.scene ? <><p class="pad-low">{m.id === 'video-loop' ? 'It plays by itself and starts again when it ends.' : 'It is drawn new for every frame, so it has no fixed start or end. The six pictures above show one stretch of it.'}</p><MotionFacts m={m} /></> : <><Steps m={m} /><details class="more"><summary>All values</summary><MotionFacts m={m} /></details></>}{m.guessTiming && live?.record && <div class="callout"><p>The time and speed are inferred. Record it once and they will be measured.</p><Button small icon="record" onClick={() => live.record(m)}>Record it</Button></div>}</Tray>;
  const pick = show ? what : 'part', code = <Tray title="Get the code">{show && <div class="switch"><Tabs items={[['motion', 'Only this animation'], ['part', kind === 'section' ? 'The whole section' : 'The whole component']]} value={pick} onChange={setWhat} label="What to take" /></div>}{pick === 'motion' ? <MotionCode key={m.id + at} m={m} stage={m.stage} tall={wide} item={item} bare /> : <Take item={item} getFigma={live?.figma} tall={wide} />}{pick === 'part' && zip}</Tray>;
  const prompt = pick === 'motion' && <MotionPrompt m={m} stage={m.stage} tall={wide} film={item.film} item={item} />, like = <Similar m={m} item={item} />;
  return wide ? <div class="detail detail-wide"><div class="col">{tag}{stage}{!motion.length && art}{moves}{inside}{rest}</div><div class="col">{live?.preview}{code}{prompt}{like}</div></div> : <div class="detail">{tag}{!motion.length && art}{stage}{moves}{code}{prompt}{like}{inside}{rest}</div>;
}
