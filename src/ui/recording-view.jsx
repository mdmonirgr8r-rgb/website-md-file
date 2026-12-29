// A recording: play it again, see what moved, what happened when, and take it along.
import { useState } from 'preact/hooks';
import { Button, Icon, Note, Tray, saveFile, saveZip } from './kit.jsx';
import { Player } from './player.jsx';
import { MotionCode, MotionFacts, MotionPrompt, Proof, Similar } from './motion-view.jsx';
import { kebab, recordingFiles, recordingJson } from './packs.js';
import { categoriesOf } from '../shared/motionkit.js';
import { readTransform } from '../shared/motion.js';

export const clock = (t) => `${Math.floor(t / 60000)}:${String(Math.floor(t / 1000) % 60).padStart(2, '0')}`;
const sec = (t) => `${(t / 1000).toFixed(2)}s`, short = (v) => (String(v).length > 46 ? `${String(v).slice(0, 44)}…` : String(v));
// matrix(1, 0, 0, 1, 0, -6) says nothing to a person, translateY(-6px) does.
const num = (n) => Math.round(n * 100) / 100;
const value = (p, v) => { if (p !== 'transform' || !/^matrix/.test(v)) return v === 'none' && p === 'transform' ? 'not moved' : short(v); const t = readTransform({ transform: v }); return [Math.abs(t.x) > 0.05 && `translateX(${num(t.x)}px)`, Math.abs(t.y) > 0.05 && `translateY(${num(t.y)}px)`, Math.abs(t.scaleX - t.scaleY) < 0.002 ? Math.abs(t.scaleX - 1) > 0.002 && `scale(${num(t.scaleX)})` : `scale(${num(t.scaleX)}, ${num(t.scaleY)})`, Math.abs(t.rotate) > 0.1 && `rotate(${num(t.rotate)}deg)`, Math.abs(t.rotateX) > 0.1 && `rotateX(${num(t.rotateX)}deg)`, Math.abs(t.rotateY) > 0.1 && `rotateY(${num(t.rotateY)}deg)`].filter(Boolean).join(' ') || 'not moved'; };
const PROP = { opacity: 'Opacity', transform: 'Transform', translate: 'Position', scale: 'Scale', rotate: 'Rotation', filter: 'Filter', clipPath: 'Clip', color: 'Text colour', backgroundColor: 'Background', borderColor: 'Border colour', boxShadow: 'Shadow', borderRadius: 'Corners', backgroundPosition: 'Background position', strokeDashoffset: 'Line length', width: 'Width', height: 'Height' };
const ICON = { enter: 'mouse', leave: 'mouse', press: 'mouse', click: 'mouse', scroll: 'scroll', class: 'code', state: 'code', dom: 'layers', pause: 'pause', resume: 'play', focus: 'eye', key: 'type' };
export function RecordingView({ item, live, wide, side, open }) {
  const r = item.data.recording, list = item.data.motion, [at, setAt] = useState(0), m = list[Math.min(at, list.length - 1)], shots = item.data.frames || [], stage = { look: r.look };
  const tag = <header class="tag tag-recording"><span class="hole" aria-hidden="true" /><p class="tag-sure">{item.saved || item.id ? 'Your recording' : 'Recorded, not saved yet'}</p><h1>{item.name}</h1><p class="tag-says">{r.target.name}{r.target.text ? ` “${r.target.text}”` : ''} on {item.host}. {clock(r.full)} long, {r.fps} readings a second.</p>{m && <ul class="tag-kinds">{categoriesOf(m).map((c) => <li key={c}>{c}</li>)}</ul>}</header>;
  const film = shots.length > 0 && <Tray title="Pictures from the recording" aside={<span class="count">{shots.length}</span>}><ul class="film">{shots.map((s) => <li key={s.t}><img src={s.src} alt={`The element at ${sec(s.t)}`} /><small>{sec(s.t)}</small></li>)}</ul><Note>Chrome allows about two pictures a second, so fast motion shows better in the replay above.</Note></Tray>;
  const found = <Tray title="What moved" aside={m && <Proof m={m} />}>{!list.length ? <p class="soft">Something changed, but it did not match a known motion. The timeline and the changes are below.</p> : <>{list.length > 1 && <div class="chips pick" role="tablist" aria-label="Motions in this recording">{list.map((x, i) => <button key={i} type="button" role="tab" aria-selected={i === at} onClick={() => setAt(i)}>{x.name}</button>)}</div>}<MotionFacts m={m} /></>}</Tray>;
  const events = <Tray title="Timeline" aside={<span class="count">{r.events.length}</span>} flush>{r.events.length ? <ol class="events">{r.events.slice(0, 60).map((e, i) => <li key={i}><time>{sec(e.t)}</time><Icon name={ICON[e.type] || 'info'} size={14} /><span>{e.label}</span></li>)}</ol> : <p class="pad soft">You did not touch the element. It moved by itself.</p>}</Tray>;
  const changes = r.changes.length > 0 && <Tray title="CSS that changed" aside={<span class="count">{r.changes.length}</span>} flush><ul class="changes">{r.changes.slice(0, 40).map((c, i) => <li key={i}><b>{PROP[c.prop] || c.prop}</b><small>{short(c.on)}</small><p><code>{value(c.prop, c.from)}</code><Icon name="arrowRight" size={13} /><code>{value(c.prop, c.to)}</code>{c.back && <small>and back</small>}</p></li>)}</ul></Tray>;
  const take = <Tray title="Take the recording"><div class="take"><div class="duo"><Button icon="download" onClick={() => saveFile(`${kebab(item.name)}.json`, recordingJson(item))}>Timeline as JSON</Button><Button icon="archive" onClick={async () => saveZip(`${kebab(item.name)}-recording`, await recordingFiles(item))}>Everything as zip</Button></div><Note>The zip holds a replay page you can open in any browser, the timeline, the pictures and the code.</Note></div></Tray>;
  const play = <Player recording={r.lifted ? r : null} motion={null} thumb={item.thumb} tall={wide} />;
  const lead = <>{tag}{r.lifted ? play : item.thumb && <div class="player"><img class="shot" src={item.thumb} alt="" /><p class="player-note">The element was too large to copy, so there is no replay. The timeline below is complete.</p></div>}</>;
  const code = m && <><MotionCode m={m} stage={stage} tall={wide} /><MotionPrompt m={m} stage={stage} tall={wide} /></>;
  return wide ? <div class="detail detail-wide"><div class="col">{lead}{found}{film}{events}{changes}{side}</div><div class="col">{take}{code}{m && <Similar m={m} />}</div></div> : <div class="detail">{lead}{side}{found}{film}{events}{changes}{take}{code}{m && <Similar m={m} />}</div>;
}
