// Everything about one motion: see it, know it, take it, find more like it.
import { useEffect, useMemo, useState } from 'preact/hooks';
import { Button, Code, CopyButton, Icon, Note, Tabs, Tray, saveFile, saveZip } from './kit.jsx';
import { canPlay, canTry, Player, TryIt } from './player.jsx';
import { kebab, motionFiles } from './packs.js';
import { builderTargets, codeTargets, forMotion } from '../shared/targets.js';
import { categoriesOf, factRows, learnLinks, LEVELS, proofOf, searchLinks } from '../shared/motionkit.js';
import { CURVES, curveAt } from '../shared/motion.js';

export function Curve({ easing }) {
  const e = easing || 'ease', b = CURVES[e] || e.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(',').map(Number), list = e.match(/^linear\((.+)\)$/)?.[1].split(',').map((p) => p.trim().split(/\s+/));
  const pts = b ? Array.from({ length: 41 }, (_, i) => [i / 40, curveAt(b, i / 40)]) : (list || []).map(([v, at], i, a) => [at ? parseFloat(at) / 100 : i / (a.length - 1), +v]); if (pts.length < 3) return null;
  const X = (x) => 6 + x * 88, Y = (y) => 74 - y * 48;
  return <svg class="curve" viewBox="0 0 100 80" role="img" aria-label={`Speed curve for ${easing}`}><path d={`M6 ${Y(0)}H94M6 ${Y(1)}H94`} /><polyline points={pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')} /></svg>;
}
export const Proof = ({ m }) => { const p = proofOf(m); return <span class={`proof proof-${p.level}`} data-tip={p.text}>{p.label}</span>; };
export function MotionFacts({ m }) {
  const rows = factRows(m), p = proofOf(m);
  return <><table class="table"><tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}<tr><th scope="row">Confidence</th><td>{p.level === 'none' ? 'Reference only' : LEVELS[p.level]}</td></tr></tbody></table>
    {m.easing && m.trigger !== 'scroll' && m.frames?.length > 0 && <figure class="curve-row"><Curve easing={m.easing} /><figcaption><span>Speed curve</span><code>{m.easing.replace(/^(linear\(.{44}).*/, '$1…)')}</code></figcaption></figure>}
    <Note>{p.text}</Note></>;
}
const last = (k) => { try { return localStorage.getItem(k); } catch { return null; } }, keep = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };
export function MotionCode({ m, stage, tall }) {
  const code = codeTargets(m), build = builderTargets(m), all = [...code, ...build], [pick, set] = useState(() => (all.some((t) => t[0] === last('motion-code')) ? last('motion-code') : 'css')), [words, setWords] = useState(false);
  if (!all.length) return <Tray title="Code"><p class="soft">This motion could not be read well enough to write code for it. Press Record motion and play it once, then the values can be measured.</p></Tray>;
  const now = all.some((t) => t[0] === pick) ? pick : all[0][0], group = code.some((t) => t[0] === now) ? 'code' : 'build', choose = (t) => { set(t); keep('motion-code', t); };
  const out = useMemo(() => { try { return forMotion(m, now, { look: stage?.look, lifted: stage?.lifted, keep: words }); } catch (e) { console.error(e); return null; } }, [m, now, stage, words]);
  return <Tray title="Code" aside={<Tabs items={[['code', 'Code'], ['build', 'Site builders']]} value={group} onChange={(g) => choose((g === 'code' ? code : build)[0][0])} label="Kind of code" />}><div class="take">
    <Tabs wrap items={group === 'code' ? code : build} value={now} onChange={choose} label="Format" />
    {!out ? <Note tone="warn">This format could not be written. Try another one.</Note> : <>
      <ol class="steps">{out.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <div class="take-code"><Code text={out.code} max={tall ? 420 : 240} /><div class="take-bar"><CopyButton primary text={out.code}>Copy code</CopyButton><Button icon="download" onClick={() => saveFile(out.file, out.code)}>Download</Button></div></div>
      {out.lifted !== undefined && now === 'page' && stage?.lifted && <label class="toggle"><input type="checkbox" checked={words} onChange={(e) => setWords(e.currentTarget.checked)} /><span>Keep the original words and pictures<small>Off: you get neutral text and grey pictures, ready for your own.</small></span></label>}
      {out.notes.map((n) => <Note key={n}>{n}</Note>)}</>}
    <Button icon="archive" onClick={() => saveZip(`${kebab(m.name)}-motion`, motionFiles(m, { look: stage?.look, lifted: stage?.lifted }))}>Download every format as a zip</Button>
  </div></Tray>;
}
export function MotionPrompt({ m, stage, tall }) {
  const out = useMemo(() => forMotion(m, 'prompt', { look: stage?.look }), [m, stage]);
  return <Tray title="AI recreation prompt"><div class="take"><p class="soft">Paste it into Claude, ChatGPT, Cursor, v0 or Lovable. It carries the look, the timing and the rules for other screens.</p>
    <div class="take-code"><Code text={out.code} max={tall ? 360 : 200} /><div class="take-bar"><CopyButton primary text={out.code}>Copy prompt</CopyButton><Button icon="download" onClick={() => saveFile(`${kebab(m.name)}-prompt.txt`, out.code)}>Download</Button></div></div></div></Tray>;
}
export const WebLinks = ({ q, m }) => <ul class="links">{searchLinks(q, m).map((l) => <li key={l.id}><a href={l.url} target="_blank" rel="noreferrer"><b>{l.label}</b><small>{l.why}</small><Icon name="external" size={13} /></a></li>)}</ul>;
export function Similar({ m }) {
  const start = m.find || `${m.name.toLowerCase()} animation`, [q, setQ] = useState(start); useEffect(() => setQ(start), [start]);
  return <Tray title="Explore Similar Motion"><div class="take">
    <label class="search"><Icon name="search" /><input type="search" value={q} aria-label="Words to search for" onInput={(e) => setQ(e.currentTarget.value)} /></label>
    <WebLinks q={q} m={m} />
    <div><p class="sub">Learn how it is built</p><ul class="links links-plain">{learnLinks(m).map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer"><b>{l.label}</b><Icon name="external" size={13} /></a></li>)}</ul></div>
    <Note>These open a search on each site. Whatsit does not check the results.</Note></div></Tray>;
}
export function MotionView({ item, live, wide, side }) {
  const m = item.data, stage = m.stage, [state, setState] = useState(''), playable = canPlay(m), ref = m.source === 'Reference';
  // Ask the page for the element once. It is kept with the item, so a saved motion still plays when the site is gone.
  useEffect(() => { if (stage || ref || !live?.stage || !playable) return; let on = true; setState('wait'); (async () => { let s; try { s = await live.stage(m); } catch { s = null; } if (!on) return; setState(''); live.update({ data: { ...m, stage: s || { missing: true } } }); })(); return () => { on = false; }; }, [item.key]);
  const inferred = m.guessTiming && live?.record;
  const tag = <header class="tag tag-motion"><span class="hole" aria-hidden="true" /><p class="tag-sure">{ref ? 'Standard version of' : m.sure === 'sure' || !m.sure ? 'This is called' : 'Most likely called'}</p><h1>{item.name}</h1>{item.aka?.length > 0 && <p class="tag-aka">Also {item.aka.join(', ')}</p>}<p class="tag-says">{item.says}</p><ul class="tag-kinds" aria-label="Kind of motion">{categoriesOf(m).map((c) => <li key={c}>{c}</li>)}</ul></header>;
  const seen = playable ? <Player motion={m} stage={stage} thumb={item.thumb} tall={wide} waiting={state === 'wait'} /> : canTry(m) ? <>{item.thumb && <img class="shot" src={item.thumb} alt={`${item.name} on ${item.host}`} />}<TryIt motion={m} /></> : <div class="player">{item.thumb && <img class="shot" src={item.thumb} alt={`${item.name} on ${item.host}`} />}<p class="player-note">{ref ? 'This is a behaviour of the page or the pointer. Open the HTML page under Code to try it.' : m.wide ? 'This belongs to the whole page, so there is no single element to play. Open the HTML page under Code to try it.' : 'This reacts to the pointer or to scrolling, so it cannot be played as a clip. Try it on the page, or open the HTML page under Code.'}</p></div>;
  const facts = <Tray title="How it moves" aside={<Proof m={m} />}><MotionFacts m={m} />{inferred && <div class="callout"><p>The time and speed are inferred. Record it once and they will be measured.</p><Button small icon="record" onClick={live.record}>Record it</Button></div>}</Tray>;
  const why = item.why?.filter(Boolean).length > 0 && <Tray title="Why this name"><ul class="why">{item.why.filter(Boolean).slice(0, 5).map((w) => <li key={w}>{w}</li>)}</ul></Tray>;
  const take = <><MotionCode m={m} stage={stage} tall={wide} /><MotionPrompt m={m} stage={stage} tall={wide} /></>;
  return wide ? <div class="detail detail-wide"><div class="col">{tag}{seen}{facts}{why}{side}</div><div class="col">{take}<Similar m={m} /></div></div> : <div class="detail">{tag}{seen}{facts}{take}<Similar m={m} />{why}{side}</div>;
}
