// The four steps of a recording: what it does, ready, running, and what came out.
import { Button, Note } from './kit.jsx';
import { clock } from './recording-view.jsx';

export function RecordFlow({ rec, act }) {
  const { step, target: t } = rec;
  if (step === 'how') return <div class="flow"><header><h1>Record motion</h1><p>Capture how a selected component changes when you interact with it. Good for animations that only show up when you hover, click or scroll.</p></header>
    <ol class="flow-steps"><li><b>Choose the element</b>Click the thing that moves on the page.</li><li><b>Press Start and use it</b>Hover it, click it or scroll past it, as a visitor would.</li><li><b>Press Stop</b>You see it played back, then save it or throw it away.</li></ol>
    <Button primary icon="select" onClick={act.choose}>Choose the element</Button><Note>Nothing is recorded until you press Start.</Note></div>;
  if (step === 'ready') return <div class="flow"><header><h1>Ready to record</h1><p>{t.name}{t.text ? ` “${t.text.slice(0, 50)}”` : ''}{t.w ? `, ${t.w} × ${t.h}px` : ''}</p></header>
    {rec.thumb ? <img class="shot" src={rec.thumb} alt={`The element to record: ${t.name}`} /> : <div class="shot shot-wait" />}
    {rec.empty && <Note tone="warn">Nothing changed in the last try. Start again, then hover, click or scroll the element while it runs.</Note>}
    <div class="flow-go"><Button primary icon="record" onClick={() => act.start(false)}>Start recording</Button><Button icon="rotate" onClick={() => act.start(true)}>Reload the page and record how it appears</Button><Button quiet icon="select" onClick={act.choose}>Choose another element</Button></div>
    <section class="flow-what"><h2>What gets recorded</h2><ul class="why"><li>Position, size, colour, shadow and text of the element and what is inside it, many times a second.</li><li>What you did: hover, click, scroll and focus. Never which keys you press.</li><li>About two pictures a second. Chrome allows no more than that.</li><li>It stops by itself after 30 seconds.</li></ul></section></div>;
  const paused = rec.state === 'paused';
  return <div class="flow flow-live"><header><p class={`rec-now${paused ? ' is-paused' : ''}`} role="status"><i />{rec.load && !rec.t ? 'Reloading the page' : paused ? 'Paused' : 'Recording'}</p><output class="rec-time">{clock(rec.t || 0)}</output><p>{t.name}{t.text ? ` “${t.text.slice(0, 40)}”` : ''}</p></header>
    {rec.last || rec.thumb ? <img class="shot" src={rec.last || rec.thumb} alt="The latest picture from the recording" /> : <div class="shot shot-wait" />}
    <p class="soft">{rec.load ? 'Watching how it appears. This stops by itself.' : 'Use the element on the page now.'} {rec.events || 0} {rec.events === 1 ? 'event' : 'events'} and {rec.frames?.length || 0} {rec.frames?.length === 1 ? 'picture' : 'pictures'} so far.</p>
    <div class="duo"><Button icon={paused ? 'play' : 'pause'} onClick={() => act.pause(!paused)}>{paused ? 'Go on' : 'Pause'}</Button><Button primary icon="stop" onClick={act.stop}>Stop</Button></div></div>;
}
export const RecordingMeta = ({ item, update }) => <div class="meta"><label>Name<input value={item.name} maxLength={90} onInput={(e) => update({ name: e.currentTarget.value })} /></label><label>Notes<textarea rows={2} placeholder="Where would you use this?" value={item.note || ''} onInput={(e) => update({ note: e.currentTarget.value })} /></label></div>;
