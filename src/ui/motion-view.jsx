// Everything about one motion: see it, know it, take it, find more like it.
import { useEffect, useMemo, useState } from 'preact/hooks';
import { Button, Code, CopyButton, Icon, Note, Tabs, Tray, saveFile, saveZip } from './kit.jsx';
import { canPlay, canTry, Player, TryIt } from './player.jsx';
import { kebab, motionFiles } from './packs.js';
import { builderTargets, codeTargets, filmName, forMotion } from '../shared/targets.js';
import { usePromptFor } from './prompt-for.jsx';
import { examplesFor, similarParts } from '../shared/examples.js';
import { FilmView } from './film-view.jsx';
import { boardSize, storyboard } from './film.js';
import { openTest } from './test-page.js';
import { filesOf, motionTest } from './test-make.js';
import { categoriesOf, checkOf, factRows, learnLinks, LEVELS, proofOf, searchLinks, stepsOf } from '../shared/motionkit.js';
import { CURVES, curveAt } from '../shared/motion.js';

export function Curve({ easing }) {
  const e = easing || 'ease', b = CURVES[e] || e.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(',').map(Number), list = e.match(/^linear\((.+)\)$/)?.[1].split(',').map((p) => p.trim().split(/\s+/));
  const pts = b ? Array.from({ length: 41 }, (_, i) => [i / 40, curveAt(b, i / 40)]) : (list || []).map(([v, at], i, a) => [at ? parseFloat(at) / 100 : i / (a.length - 1), +v]); if (pts.length < 3) return null;
  const X = (x) => 6 + x * 88, Y = (y) => 74 - y * 48;
  return <svg class="curve" viewBox="0 0 100 80" role="img" aria-label={`Speed curve for ${easing}`}><path d={`M6 ${Y(0)}H94M6 ${Y(1)}H94`} /><polyline points={pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')} /></svg>;
}
export const Proof = ({ m }) => { const p = proofOf(m); return <span class={`proof proof-${p.level}`} data-tip={p.text}>{p.label}</span>; };
// Start, in between, end: what a person would see, in words and with the time.
export function Steps({ m }) {
  const list = stepsOf(m); if (!list.length) return null;
  return <ol class="phases">{list.map((s, i) => <li key={i} class={s.name === 'Start' || s.name === 'End' ? 'is-end' : ''}><b>{s.name}</b><time>{s.at}</time><p>{s.text}</p></li>)}</ol>;
}
export function MotionFacts({ m }) {
  const rows = factRows(m), p = proofOf(m);
  return <><table class="table"><tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}<tr><th scope="row">Confidence</th><td>{p.level === 'none' ? 'Reference only' : LEVELS[p.level]}</td></tr></tbody></table>
    {m.easing && m.trigger !== 'scroll' && m.frames?.length > 0 && <figure class="curve-row"><Curve easing={m.easing} /><figcaption><span>Speed curve</span><code>{m.easing.replace(/^(linear\(.{44}).*/, '$1…)')}</code></figcaption></figure>}
    <Note>{p.text}</Note></>;
}
const last = (k) => { try { return localStorage.getItem(k); } catch { return null; } }, keep = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };
export function MotionCode({ m, stage, tall, bare, item = {} }) {
  const code = codeTargets(m), build = builderTargets(m), all = [...code, ...build], [pick, set] = useState(() => (all.some((t) => t[0] === last('motion-code')) ? last('motion-code') : m.scene ? 'page' : 'css')), [words, setWords] = useState(false);
  if (!all.length) { const no = <p class="soft">This motion could not be read well enough to write code for it. Press Record motion and play it once, then the values can be measured.</p>; return bare ? no : <Tray title="Code">{no}</Tray>; }
  const film = m.id === 'video-loop' ? filmName(item) : '', now = all.some((t) => t[0] === pick) ? pick : all[0][0], group = code.some((t) => t[0] === now) ? 'code' : 'build', choose = (t) => { set(t); keep('motion-code', t); };
  const out = useMemo(() => { try { return forMotion(m, now, { look: stage?.look, lifted: stage?.lifted, keep: words, film }); } catch (e) { console.error(e); return null; } }, [m, now, stage, words, film]);
  const groups = <Tabs items={[['code', 'Code'], ['build', 'Site builders']]} value={group} onChange={(g) => choose((g === 'code' ? code : build)[0][0])} label="Kind of code" />;
  const test = () => openTest(() => motionTest(m, stage, item, { start: 'code' })), withFilm = film && out?.code.includes(film);
  const load = async () => (withFilm ? saveZip(kebab(m.name), [{ name: out.file, text: out.code }, ...Object.entries(await filesOf(item)).map(([name, text]) => ({ name, text }))]) : saveFile(out.file, out.code));
  const body = <div class="take">{bare && groups}
    <Tabs wrap items={group === 'code' ? code : build} value={now} onChange={choose} label="Format" />
    {!out ? <Note tone="warn">This format could not be written. Try another one.</Note> : <>
      <ol class="steps">{out.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <div class="take-code"><Code text={out.code} max={tall ? 420 : 240} /><div class="take-bar"><CopyButton primary text={out.code}>Copy code</CopyButton><Button icon="download" onClick={load}>{withFilm ? 'Download with video' : 'Download'}</Button></div></div>
      <div class="test"><Button icon="external" onClick={test}>Open and test it</Button><p><b>How to tell it works.</b> {checkOf(m)} The original runs next to it, and Whatsit compares both.</p></div>
      {out.lifted !== undefined && now === 'page' && stage?.lifted && <label class="toggle"><input type="checkbox" checked={words} onChange={(e) => setWords(e.currentTarget.checked)} /><span>Keep the original words and pictures<small>Off: you get neutral text and grey pictures, ready for your own.</small></span></label>}
      {out.notes.map((n) => <Note key={n}>{n}</Note>)}</>}
    <Button icon="archive" onClick={async () => saveZip(`${kebab(m.name)}-motion`, [...motionFiles(m, { look: stage?.look, lifted: stage?.lifted, film }), ...(film ? Object.entries(await filesOf(item)).map(([name, text]) => ({ name, text })) : [])])}>Download every format</Button>
  </div>;
  return bare ? body : <Tray title="Code" aside={groups}>{body}</Tray>;
}
export function MotionPrompt({ m, stage, tall, film, item = {} }) {
  const out = useMemo(() => forMotion(m, 'prompt', { look: stage?.look }), [m, stage]), [text, where] = usePromptFor(out.code);
  return <Tray title="AI recreation prompt"><div class="take"><p class="soft">{m.scene ? 'Paste it into Claude, ChatGPT, Cursor, v0 or Lovable, and attach the storyboard. Together they show what it looks like and how it moves.' : 'Paste it into Claude, ChatGPT, Cursor, v0 or Lovable. It carries the look, the timing and the rules for other screens.'}</p>{where}
    {m.scene && film && <Button icon="download" onClick={async () => saveFile(`${kebab(m.name)}-storyboard.png`, await storyboard(film, m.name))}>Download the storyboard, {boardSize(film)} pictures</Button>}
    <div class="take-code"><Code text={text} max={tall ? 360 : 200} /><div class="take-bar"><CopyButton primary text={text}>Copy prompt</CopyButton><Button icon="download" onClick={() => saveFile(`${kebab(m.name)}-prompt.txt`, text)}>Download</Button></div></div>
    <div class="test"><Button icon="external" onClick={() => openTest(() => motionTest(m, stage, item, { prompt: out.code, start: 'answer' }))}>Test the answer</Button><p><b>Did your AI tool get it right?</b> Paste its answer on the test page. It runs next to the original and says what differs.</p></div></div></Tray>;
}
export const WebLinks = ({ q, m }) => <ul class="links">{searchLinks(q, m).map((l) => <li key={l.id}><a href={l.url} target="_blank" rel="noreferrer"><b>{l.label}</b><small>{l.why}</small><Icon name="external" size={13} /></a></li>)}</ul>;
const Ref = ({ name, site, url }) => <li><a href={url} target="_blank" rel="noreferrer"><b>{name}</b><small>{site}</small><Icon name="external" size={13} /></a></li>;
// Real pages first, then a search. "item" is the section when there is one.
export function Similar({ m, item }) {
  const part = item?.kind === 'part' ? similarParts(item) : null, start = m ? m.find || `${m.name.toLowerCase()} animation` : item.find || item.name.toLowerCase(), [q, setQ] = useState(start); useEffect(() => setQ(start), [start]);
  const list = !m ? part.searches : q.trim() && q !== start ? searchLinks(q, m) : [...(part?.searches || []).filter((x) => /Land-book|Framer|Awwwards/.test(x.label)), ...searchLinks(q, m)];
  return <Tray title="Similar work to learn from"><div class="take">
    {m && <div><p class="sub">This motion, live</p><ul class="links">{examplesFor(m).map((x) => <Ref key={x.url} {...x} />)}</ul></div>}
    {part?.picks.length > 0 && <div><p class="sub">The same kind of section</p><ul class="links">{part.picks.map((x) => <Ref key={x.url} {...x} />)}</ul></div>}
    {item?.url && /^http/.test(item.url) && <div><p class="sub">The original</p><ul class="links"><Ref name={item.host} site={item.title || 'The page this came from'} url={item.url} /></ul></div>}
    <div><p class="sub">Search for more</p>{m && <label class="search"><Icon name="search" /><input type="search" value={q} aria-label="Words to search for" onInput={(e) => setQ(e.currentTarget.value)} /></label>}
      <ul class="link-chips">{[...new Map(list.map((l) => [l.label, l])).values()].map((l) => <li key={l.label}><a href={l.url} target="_blank" rel="noreferrer" title={l.why}>{l.label}<Icon name="external" size={12} /></a></li>)}</ul></div>
    {m && <div><p class="sub">Learn how it is built</p><ul class="links links-plain">{learnLinks(m).map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer"><b>{l.label}</b><Icon name="external" size={13} /></a></li>)}</ul></div>}</div></Tray>;
}
// The motion itself: a film for what is drawn, the copied element for everything with keyframes.
export function MotionStage({ m, item, live, stage, waiting, tall }) {
  const pic = stage?.thumb || item.thumb, ref = m.source === 'Reference';
  if (m.scene) return <FilmView film={item.film} filming={item.filming} error={item.filmError} name={m.name} shoot={live?.film} thumb={item.thumb} tall={tall} />;
  if (canPlay(m)) return <Player motion={m} stage={stage} thumb={pic} tall={tall} waiting={waiting} />;
  const shot = item.thumb && <img class="shot" src={item.thumb} alt={`${item.name} on ${item.host}`} />;
  if (canTry(m)) return <>{item.kind === 'motion' && shot}<TryIt motion={m} /></>;
  if (live?.film && !m.wide && !ref) return <FilmView film={item.film} filming={item.filming} error={item.filmError} name={m.name} shoot={live.film} thumb={item.thumb} tall={tall} />;
  return <div class="player">{shot}<p class="player-note">{ref ? 'This is a behaviour of the page or the pointer. Press “Open and test it” to try it.' : m.wide ? 'This belongs to the whole page, so there is no single element to play. Press “Open and test it” to try it.' : 'This reacts to the pointer or to scrolling, so it cannot be played as a clip. Press “Open and test it” to try it.'}</p></div>;
}
// Asks the page for the element behind a motion, once.
export function useStage(m, live, keep) {
  const [wait, setWait] = useState(false), key = m && `${m.ref}|${m.id}|${m.trigger}`;
  useEffect(() => { if (!m || m.stage || m.scene || m.source === 'Reference' || !live?.stage || !canPlay(m)) return; let on = true; setWait(true); (async () => { let s; try { s = await live.stage(m); } catch { s = null; } if (!on) return; setWait(false); keep(s || { missing: true }); })(); return () => { on = false; }; }, [key]);
  return wait;
}
export function MotionView({ item, live, wide, side }) {
  const m = item.data, stage = m.stage, ref = m.source === 'Reference', wait = useStage(m, live, (s) => live.update((now) => ({ data: { ...now.data, stage: s } })));
  useEffect(() => { if (m.scene && live?.film && !item.film && !item.filming) live.film('place'); }, [item.key]);
  const inferred = m.guessTiming && live?.record;
  const tag = <header class="tag tag-motion"><span class="hole" aria-hidden="true" /><p class="tag-sure">{ref ? 'Standard version of' : m.sure === 'sure' || !m.sure ? 'This is called' : 'Most likely called'}</p><h1>{item.name}</h1>{item.aka?.length > 0 && <p class="tag-aka">Also {item.aka.join(', ')}</p>}<p class="tag-says">{item.says}</p><ul class="tag-kinds" aria-label="Kind of motion">{categoriesOf(m).map((c) => <li key={c}>{c}</li>)}</ul></header>;
  const seen = <MotionStage m={m} item={item} live={live} stage={stage} waiting={wait} tall={wide} />;
  const facts = <Tray title="How it moves" aside={<Proof m={m} />}><Steps m={m} /><MotionFacts m={m} />{inferred && <div class="callout"><p>The time and speed are inferred. Record it once and they will be measured.</p><Button small icon="record" onClick={live.record}>Record it</Button></div>}</Tray>;
  const why = item.why?.filter(Boolean).length > 0 && <Tray title="Why this name"><ul class="why">{item.why.filter(Boolean).slice(0, 5).map((w) => <li key={w}>{w}</li>)}</ul></Tray>;
  const take = <><MotionCode m={m} stage={stage} tall={wide} item={item} /><MotionPrompt m={m} stage={stage} tall={wide} film={item.film} item={item} /></>, more = <Similar m={m} item={ref ? null : item} />;
  return wide ? <div class="detail detail-wide"><div class="col">{tag}{seen}{facts}{why}{side}</div><div class="col">{take}{more}</div></div> : <div class="detail">{tag}{seen}{facts}{take}{more}{why}{side}</div>;
}
