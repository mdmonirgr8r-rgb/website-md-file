// The test page. Left: the original. Right: the code, running. Below: what the comparison found, and a place for the answer of an AI tool.
import { render } from 'preact';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Button, Code, CopyButton, Icon, saveFile, Tabs, Toast, Tray } from '../ui/kit.jsx';
import { frameAt } from '../ui/film.js';
import { kebab } from '../ui/packs.js';
import { fixPrompt, readAnswer } from '../shared/answer.js';
import { compare } from './compare.js';

const shape = ([w, h]) => ({ aspectRatio: `${w} / ${h}`, maxWidth: `calc(54vh * ${w / h})` });
// Code in a sealed frame, as wide as it was on the page, shown smaller.
function Sealed({ code, watch, film, title, on, box }) {
  const own = useRef(null), frame = useRef(null), [w, setW] = useState(0), [vw, vh] = code.view, screen = Math.max(vw, code.screen || 0), k = w / vw, [off, setOff] = useState([(vw - screen) / 2, 0]), at = useRef(off); at.current = off; const place = box || own;
  // A copied part sits wherever its page puts it. Here it goes to the middle, like the original beside it.
  const centre = (r) => { const x = Math.round(vw / 2 - r[0] - r[2] / 2), y = Math.round(r[3] < vh - 16 ? vh / 2 - r[1] - r[3] / 2 : -r[1]); if (x !== at.current[0] || y !== at.current[1]) setOff((at.current = [x, y])); };
  useEffect(() => { const o = new ResizeObserver(([e]) => setW(e.contentRect.width)); o.observe(place.current); return () => o.disconnect(); }, []);
  useEffect(() => { const hear = (e) => { const f = frame.current; if (!f || e.source !== f.contentWindow) return; if (e.data?.ready) f.contentWindow.postMessage({ html: code.html, files: { ...film, ...code.files }, watch, glide: code.glide }, '*'); if (e.data?.probe) { const r = e.data.probe.state?.root; if (r && code.part) centre(r); on?.(e.data.probe, k, at.current); } }; addEventListener('message', hear); return () => removeEventListener('message', hear); }, [code, k]);
  return <div class="bench-view" ref={place} style={shape(code.view)}>{w > 0 && <iframe ref={frame} title={title} src="preview.html" allow="autoplay" style={{ width: `${screen}px`, height: `${vh}px`, transform: `translate(${off[0] * k}px, ${off[1] * k}px) scale(${k})` }} />}</div>;
}
function Original({ o, go, box }) {
  const el = useRef(null), url = useMemo(() => (o.kind === 'clip' ? URL.createObjectURL(o.clip) : ''), [o]);
  useEffect(() => { if (o.kind === 'clip' && el.current && go) { el.current.currentTime = 0; el.current.play().catch(() => {}); } }, [go]);
  useEffect(() => {
    if (o.kind !== 'frames') return; let on = true, id; (async () => { const pics = await Promise.all(o.film.frames.map(async (f) => { const i = new Image(); i.src = f.src; await i.decode(); return i; })), g = el.current?.getContext('2d'), from = performance.now(); const tick = () => { if (!on || !g) return; const t = (performance.now() - from) % (o.film.ms + 60); g.drawImage(pics[o.film.frames.indexOf(frameAt(o.film, t))], 0, 0, o.film.w, o.film.h); id = requestAnimationFrame(tick); }; tick(); })(); return () => { on = false; cancelAnimationFrame(id); };
  }, [go]);
  if (o.kind === 'html') return <Sealed key={go} code={o} watch title="The original" box={box} />;
  return <div class="bench-view" ref={box} style={shape(o.view)}>{o.kind === 'clip' ? <video ref={el} src={url} muted loop playsInline style={{ objectFit: o.fit || 'contain' }} /> : o.kind === 'frames' ? <canvas ref={el} width={o.film.w} height={o.film.h} /> : <img src={o.src} alt="The original on the page" style={o.shown ? { width: `${(o.shown[0] / o.view[0]) * 100}%`, height: `${(o.shown[1] / o.view[1]) * 100}%`, margin: `${((1 - o.shown[1] / o.view[1]) / 2) * (o.view[1] / o.view[0]) * 100}% auto` } : null} />}</div>;
}
const Line = ({ ok, children }) => <li class={ok == null ? 'is-wait' : ok ? 'is-ok' : 'is-off'}><Icon name={ok == null ? 'repeat' : ok ? 'check' : 'x'} size={14} /><span>{children}</span></li>;

function Bench({ test }) {
  const [side, setSide] = useState(test.start || 'code'), [text, setText] = useState(''), [answer, setAnswer] = useState(null), [wrong, setWrong] = useState(''), [run, setRun] = useState(1), [go, setGo] = useState(0), [found, setFound] = useState({ errors: [], missing: [] }), [score, setScore] = useState(null), [p, setP] = useState(-1), [say, setSay] = useState('');
  const left = useRef(null), right = useRef(null), frame = useRef(null), root = useRef(null), turn = useRef(0), first = useRef(null), o = test.original, film = Object.keys(test.code.files).length ? { ...test.code.files } : o.kind === 'clip' ? { 'film.mp4': o.clip } : null;
  const code = useMemo(() => (side === 'code' ? test.code : answer && { html: answer, files: {}, view: o.kind === 'clip' ? o.view : test.code.view, glide: test.code.glide }), [side, answer]);
  const again = () => { turn.current++; frame.current = null; root.current = null; setFound({ errors: [], missing: [] }); setScore(null); setSay(''); setP(-1); setRun((n) => n + 1); };
  useEffect(again, [side, answer]); useEffect(() => { document.title = `Test: ${test.name}`; if (test.start === 'answer') first.current?.focus(); }, []);
  const rect = (el) => { const r = el?.getBoundingClientRect(); return r && { x: r.x, y: r.y, w: r.width, h: r.height }; };
  // When the code shows one film inside a bigger box, only the film is compared with the film.
  const mine = () => { const r = rect(right.current), f = o.kind === 'clip' ? frame.current : o.at && side === 'code' && root.current; return r && f ? { x: r.x + f[0], y: r.y + f[1], w: f[2], h: Math.min(f[3], r.h) } : r; };
  // A small thing is compared without the empty space around it.
  const theirs = () => { const r = rect(left.current), k = r && r.w / o.view?.[0]; return r && o.at && side === 'code' ? { x: r.x + (r.w - o.at[0] * k) / 2, y: r.y + (r.h - o.at[1] * k) / 2, w: o.at[0] * k, h: o.at[1] * k } : r; };
  const hear = async (d, k, off) => {
    if (d.error) setFound((f) => ({ ...f, errors: [...f.errors, d.error] })); if (d.missing) setFound((f) => ({ ...f, missing: [...f.missing, d.missing] })); if (d.moved) setFound((f) => ({ ...f, moved: true })); if (d.lent) setFound((f) => ({ ...f, lent: true }));
    if (d.state) { const put = (q) => q && [(q[0] + off[0]) * k, (q[1] + off[1]) * k, q[2] * k, q[3] * k]; frame.current = put(d.state.frame); root.current = put(d.state.root); if (d.state.moving) setFound((f) => (f.moved ? f : { ...f, moved: true })); }
    if (d.ready) { const mark = ++turn.current; setGo((n) => n + 1); setP(0); scrollTo({ top: 0 }); try { const r = await compare(theirs, mine, { ms: o.ms || 3000, stop: () => mark !== turn.current, onStep: (x) => mark === turn.current && setP(x) }); if (mark === turn.current) { setScore(r); setP(1); } } catch (e) { if (mark === turn.current) { setSay(e.message); setP(1); } } }
  };
  const start = () => { const a = readAnswer(text); setWrong(a.error || ''); if (a.html) { if (a.html === answer) again(); else setAnswer(a.html); } };
  const done = p >= 1, moves = found.moved || score?.moves[1], alike = score?.alike, bad = found.errors.length > 0, empty = side === 'answer' && found.lent, need = !test.hand && !test.still, near = alike == null || alike >= 85, good = done && !bad && !empty && (moves || !need) && near;
  const verdict = !code ? 'Waiting for the answer of your AI tool' : !done ? 'Running both and comparing' : bad ? 'The code has an error' : empty ? 'It only plays a video file, and it has none' : need && !moves ? 'Nothing moves yet' : !near ? `It ${moves ? 'moves, but it ' : ''}does not look like the original yet` : test.hand && !moves ? 'It runs. Now try it with your pointer' : alike == null ? 'It runs. Compare both sides with your own eyes' : test.still ? 'It looks like the original' : 'It works and looks like the original';
  const fix = done && !good && side === 'answer' && code && fixPrompt({ errors: found.errors, empty, moves, wantMove: need, alike: alike ?? 100, zones: score?.zones, story: test.story, name: test.name });
  return <div class="bench-page">
    <header class="bench-top"><img src="icons/48.png" width="26" height="26" alt="" /><h1>Test: {test.name}</h1><Tabs items={[['code', 'Code from Whatsit'], ['answer', 'Answer of your AI tool']]} value={side} onChange={setSide} label="What to test" /></header>
    <div class="bench-pair">
      <figure><figcaption>The original{o.own ? ', rebuilt from the values measured on the page' : o.kind === 'thumb' ? ', as a picture' : ''}</figcaption><Original key={o.kind === 'html' ? `h${run}` : 'o'} o={o} go={o.kind === 'html' ? 0 : go} box={left} /></figure>
      <figure><figcaption>{side === 'code' ? 'The code, running' : 'The answer, running'}</figcaption>{code ? <Sealed key={run} code={code} watch film={film} title="The tested code" on={hear} box={right} /> : <div class="bench-view bench-empty" ref={right} style={shape(o.view || test.code.view)}><p>Paste the answer below and press Run it.</p></div>}</figure>
    </div>
    <div class="bench-low">
      <section class={`bench-result${good ? ' is-good' : ''}`} aria-live="polite"><h2>{verdict}</h2>
        {code && <ul class="bench-checks">
          <Line ok={done ? !bad : null}>{bad ? found.errors[0] : done ? 'It runs without errors.' : 'Looking for errors'}</Line>
          {(moves || !test.still) && <Line ok={moves ? true : done && !test.hand ? false : null}>{moves ? 'It moves.' : test.hand ? 'Point at it and press it to see it move.' : done ? 'Nothing moved while it was watched.' : 'Waiting for something to move'}</Line>}
          <Line ok={alike == null ? null : alike >= 85}>{alike != null ? `It looks ${alike}% like the original, measured at six moments.` : say || (done ? 'The pictures could not be compared.' : `Comparing pictures, ${Math.round(Math.max(0, p) * 100)}%`)}</Line>
        </ul>}
        {found.lent && <p class="soft">{empty ? 'Nothing was rebuilt. The answer is a video tag without a file. What you see is the original video, put in for this test only.' : 'This code asks for a video file it does not have. The original video was put in, for this test only.'}</p>}
        {found.missing.length > 0 && <p class="soft">{found.missing.length === 1 ? 'One file' : `${found.missing.length} files`} did not load, for example {found.missing[0]}.</p>}
        {done && !good && side === 'code' && test.stand && <><p class="soft">{test.stand}</p><div class="bench-do"><Button primary onClick={() => setSide('answer')}>Rebuild it with your AI tool</Button></div></>}
        <p class="soft"><b>How to tell with your own eyes.</b> {test.how}</p>
        <div class="bench-do">{code && <Button icon="repeat" onClick={again}>Run again</Button>}{fix && <CopyButton primary text={fix}>Copy what to fix</CopyButton>}</div>
        {fix && <p class="soft">Paste it into the same chat. It tells your AI tool what differs, and when each thing has to happen.</p>}
      </section>
      {side === 'answer' ? <section class="bench-form">
        <ol class="steps"><li>Give your AI tool the prompt{test.board ? ` and the storyboard with ${test.pictures} pictures` : ''}.</li><li>Paste its whole answer here and press Run it.</li><li>If something differs, copy what to fix and send that back.</li></ol>
        <div class="bench-do"><CopyButton text={test.prompt}>Copy the prompt</CopyButton>{test.board && <Button icon="download" onClick={() => saveFile(`${kebab(test.name)}-storyboard.png`, test.board)}>Storyboard</Button>}</div>
        <textarea ref={first} value={text} spellcheck={false} aria-label="Answer of your AI tool" placeholder="Paste the HTML here" onInput={(e) => setText(e.currentTarget.value)} />
        {wrong && <p class="note note-warn" role="alert">{wrong}</p>}
        <div class="bench-do"><Button primary icon="play" onClick={start}>Run it</Button></div>
      </section> : <Tray title="The code on the right"><div class="take"><p class="soft">It has the original words and pictures, so both sides can be compared. Take your own version from the Whatsit panel.</p><div class="take-code"><Code text={test.code.html} max={300} /><div class="take-bar"><CopyButton text={test.code.html}>Copy code</CopyButton></div></div></div></Tray>}
    </div>
  </div>;
}
function App() {
  const [test, setTest] = useState(null), [late, setLate] = useState(!location.hash);
  useEffect(() => { if (!location.hash) return; const line = new BroadcastChannel(`test-${location.hash.slice(1)}`); line.onmessage = (e) => { if (e.data?.test) setTest(e.data.test); }; line.postMessage({ testReady: true }); const t = setTimeout(() => setLate(true), 9000); return () => { line.close(); clearTimeout(t); }; }, []);
  return <>{test?.error ? <p class="bench-note">This test could not be prepared. {test.error}</p> : test ? <Bench test={test} /> : <p class="bench-note" role="status">{late ? 'This test is over. Open it again from the Whatsit panel with “Open and test it”.' : 'Preparing the test'}</p>}<Toast /></>;
}
render(<App />, document.getElementById('app'));
