// A film of the page: play it, step through it from start to end, take it along.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Button, Tabs, saveFile } from './kit.jsx';
import { filmFile, frameAt, sixOf, stepName, storyboard } from './film.js';
import { kebab } from './packs.js';

const secs = (t) => `${(t / 1000).toFixed(2)}s`;
const MODES = [['place', 'Standing still'], ['scroll', 'While scrolling'], ['load', 'Page load']];
const SAYS = { file: 'This is the video itself, from its first to its last picture.', place: 'Filmed on the page without touching it.', scroll: 'Filmed while the page scrolled past this part.', load: 'Filmed from the moment the page started to load.' };
export function FilmView({ film, filming, error, name, shoot, thumb, tall }) {
  const canvas = useRef(null), clock = useRef({ t: 0, on: false, rate: 1 }), [now, setNow] = useState({ t: 0, on: false }), [rate, setRate] = useState(1), [pics, setPics] = useState(null), [job, setJob] = useState(-1);
  const real = film?.clip instanceof Blob, clip = useRef(null), url = useMemo(() => (real ? URL.createObjectURL(film.clip) : ''), [film]); useEffect(() => () => url && URL.revokeObjectURL(url), [url]);
  // The file plays by itself. The clock only follows it.
  useEffect(() => { const v = clip.current; if (!v) return; let id, told = 0; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {}); const tick = (n) => { if (n - told > 60) { told = n; setNow((x) => { const t = Math.min(film.ms, v.currentTime * 1000), on = !v.paused; return x.t === t && x.on === on ? x : { t, on }; }); } id = requestAnimationFrame(tick); }; id = requestAnimationFrame(tick); return () => cancelAnimationFrame(id); }, [url]);
  const draw = (t) => { if (!pics || !canvas.current) return; const i = film.frames.indexOf(frameAt(film, t)); canvas.current.getContext('2d').drawImage(pics[i], 0, 0, canvas.current.width, canvas.current.height); };
  useEffect(() => { setPics(null); if (!film || real) return; let on = true; Promise.all(film.frames.map(async (f) => { const i = new Image(); i.src = f.src; await i.decode(); return i; })).then((l) => on && setPics(l)).catch(() => {}); return () => { on = false; }; }, [film]);
  useEffect(() => {
    if (!pics) return; const c = clock.current; Object.assign(c, { t: 0, on: !matchMedia('(prefers-reduced-motion: reduce)').matches }); let last = 0, told = 0, id;
    const tick = (n) => { if (c.on) { if (last) c.t += (n - last) * c.rate; if (c.t > film.ms + 350) c.t = 0; } last = n; if (n - told > 60) { told = n; draw(Math.min(c.t, film.ms)); setNow({ t: Math.min(c.t, film.ms), on: c.on }); } id = requestAnimationFrame(tick); }; draw(0); id = requestAnimationFrame(tick); return () => cancelAnimationFrame(id);
  }, [pics]);
  const seek = (t) => { if (real) { clip.current.pause(); clip.current.currentTime = t / 1000; return setNow({ t, on: false }); } clock.current.t = t; clock.current.on = false; draw(t); setNow({ t, on: false }); }, play = (on) => { if (real) return on ? clip.current.play() : clip.current.pause(); clock.current.on = on; setNow((x) => ({ ...x, on })); };
  const again = shoot && <div class="film-modes"><span>{film ? 'Film it again' : 'Film it'}</span>{MODES.map(([id, label]) => <Button key={id} small disabled={!!filming} onClick={() => shoot(id)}>{label}</Button>)}</div>;
  if (filming || !film) return <div class="player"><div class="film-screen">{(filming?.src || thumb) ? <img class="shot" src={filming?.src || thumb} alt={`${name} on the page`} /> : <div class="player-empty"><p>No film yet</p></div>}{filming && <p class="film-now" role="status"><i style={{ width: `${Math.round((filming.p || 0) * 100)}%` }} /><span>{filming.wait ? 'Getting ready to film' : filming.file ? 'Reading the video from start to end' : 'Filming the page. Leave it in front.'}</span></p>}</div>
    {!filming && again}{error ? <p class="player-note">{error}</p> : !filming && <p class="player-note">A film shows what you see on the page, also when it is drawn by code.</p>}</div>;
  const six = sixOf(film);
  return <div class="player player-film">
    <div class="film-screen">{real ? <video ref={clip} src={url} muted loop playsInline width={film.w} height={film.h} style={{ maxHeight: `${tall ? 460 : 320}px` }} aria-label={`Video: ${name}`} /> : <canvas ref={canvas} width={film.w} height={film.h} style={{ maxHeight: `${tall ? 460 : 320}px` }} aria-label={`Film of ${name}`} role="img" />}</div>
    <div class="player-line"><input type="range" min="0" max={film.ms} value={Math.round(now.t)} aria-label="Position in the film" onInput={(e) => seek(+e.currentTarget.value)} /><output>{secs(now.t)}</output></div>
    <div class="player-bar"><Button small primary icon={now.on ? 'pause' : 'play'} onClick={() => play(!now.on)}>{now.on ? 'Pause' : 'Play'}</Button><Button small quiet icon="repeat" onClick={() => { if (real) clip.current.currentTime = 0; clock.current.t = 0; play(true); }}>Replay</Button><span class="grow" /><Tabs items={[[1, '1×'], [0.25, 'Slow']]} value={rate} onChange={(r) => { setRate(r); clock.current.rate = r; if (real) clip.current.playbackRate = r; }} label="Speed" /></div>
    <ol class="strip" aria-label="Start to end">{six.map((f, i) => <li key={i}><button type="button" aria-pressed={!now.on && Math.abs(now.t - f.t) < 1} onClick={() => seek(f.t)}><img src={f.src} alt={`At ${secs(f.t)}`} /><span><b>{stepName(i)}</b>{secs(f.t)}</span></button></li>)}</ol>
    <div class="film-take"><Button small icon="download" onClick={async () => saveFile(`${kebab(name)}-storyboard.png`, await storyboard(film, name))}>Storyboard</Button><Button small icon="film" disabled={job >= 0} onClick={async () => { setJob(0); try { saveFile(`${kebab(name)}.${film.file?.split('.')[1] || 'webm'}`, await filmFile(film, setJob)); } finally { setJob(-1); } }}>{job >= 0 ? `Making it, ${Math.round(job * 100)}%` : 'Video'}</Button></div>
    {!real && again}
    <p class="player-note">{SAYS[film.mode]}{film.smooth ? '' : shoot ? ' Chrome allowed only two pictures a second. Click the Whatsit icon in the toolbar once, and it is filmed again as smooth video.' : ''}{film.moves === 'none' ? ' Nothing moved during this film. Try “While scrolling” or “Page load”.' : ''}</p>
  </div>;
}
