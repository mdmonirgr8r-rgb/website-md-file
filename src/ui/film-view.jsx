// A film of the page: play it, step through it from start to end, take it along.
import { useEffect, useRef, useState } from 'preact/hooks';
import { Button, Tabs, saveFile } from './kit.jsx';
import { frameAt, sixOf, stepName, storyboard, videoFile } from './film.js';
import { kebab } from './packs.js';

const secs = (t) => `${(t / 1000).toFixed(2)}s`;
const MODES = [['place', 'Standing still'], ['scroll', 'While scrolling'], ['load', 'Page load']];
const SAYS = { place: 'Filmed on the page without touching it.', scroll: 'Filmed while the page scrolled past this part.', load: 'Filmed from the moment the page started to load.' };
export function FilmView({ film, filming, error, name, shoot, thumb, tall }) {
  const canvas = useRef(null), clock = useRef({ t: 0, on: false, rate: 1 }), [now, setNow] = useState({ t: 0, on: false }), [rate, setRate] = useState(1), [pics, setPics] = useState(null), [job, setJob] = useState(-1);
  const draw = (t) => { if (!pics || !canvas.current) return; const i = film.frames.indexOf(frameAt(film, t)); canvas.current.getContext('2d').drawImage(pics[i], 0, 0, canvas.current.width, canvas.current.height); };
  useEffect(() => { setPics(null); if (!film) return; let on = true; Promise.all(film.frames.map(async (f) => { const i = new Image(); i.src = f.src; await i.decode(); return i; })).then((l) => on && setPics(l)).catch(() => {}); return () => { on = false; }; }, [film]);
  useEffect(() => {
    if (!pics) return; const c = clock.current; Object.assign(c, { t: 0, on: !matchMedia('(prefers-reduced-motion: reduce)').matches }); let last = 0, told = 0, id;
    const tick = (n) => { if (c.on) { if (last) c.t += (n - last) * c.rate; if (c.t > film.ms + 350) c.t = 0; } last = n; if (n - told > 60) { told = n; draw(Math.min(c.t, film.ms)); setNow({ t: Math.min(c.t, film.ms), on: c.on }); } id = requestAnimationFrame(tick); }; draw(0); id = requestAnimationFrame(tick); return () => cancelAnimationFrame(id);
  }, [pics]);
  const seek = (t) => { clock.current.t = t; clock.current.on = false; draw(t); setNow({ t, on: false }); }, play = (on) => { clock.current.on = on; setNow((x) => ({ ...x, on })); };
  const again = shoot && <div class="film-modes"><span>{film ? 'Film it again' : 'Film it'}</span>{MODES.map(([id, label]) => <Button key={id} small disabled={!!filming} onClick={() => shoot(id)}>{label}</Button>)}</div>;
  if (filming || !film) return <div class="player"><div class="film-screen">{(filming?.src || thumb) ? <img class="shot" src={filming?.src || thumb} alt={`${name} on the page`} /> : <div class="player-empty"><p>No film yet</p></div>}{filming && <p class="film-now" role="status"><i style={{ width: `${Math.round((filming.p || 0) * 100)}%` }} /><span>{filming.wait ? 'Getting ready to film' : 'Filming the page. Leave it in front.'}</span></p>}</div>
    {!filming && again}{error ? <p class="player-note">{error}</p> : !filming && <p class="player-note">A film shows what you see on the page, also when it is drawn by code.</p>}</div>;
  const six = sixOf(film);
  return <div class="player player-film">
    <div class="film-screen"><canvas ref={canvas} width={film.w} height={film.h} style={{ maxHeight: `${tall ? 460 : 320}px` }} aria-label={`Film of ${name}`} role="img" /></div>
    <div class="player-line"><input type="range" min="0" max={film.ms} value={Math.round(now.t)} aria-label="Position in the film" onInput={(e) => seek(+e.currentTarget.value)} /><output>{secs(now.t)}</output></div>
    <div class="player-bar"><Button small primary icon={now.on ? 'pause' : 'play'} onClick={() => play(!now.on)}>{now.on ? 'Pause' : 'Play'}</Button><Button small quiet icon="repeat" onClick={() => { clock.current.t = 0; play(true); }}>Replay</Button><span class="grow" /><Tabs items={[[1, '1×'], [0.25, 'Slow']]} value={rate} onChange={(r) => { setRate(r); clock.current.rate = r; }} label="Speed" /></div>
    <ol class="strip" aria-label="Start to end">{six.map((f, i) => <li key={i}><button type="button" aria-pressed={!now.on && Math.abs(now.t - f.t) < 1} onClick={() => seek(f.t)}><img src={f.src} alt={`At ${secs(f.t)}`} /><span><b>{stepName(i)}</b>{secs(f.t)}</span></button></li>)}</ol>
    <div class="film-take"><Button small icon="download" onClick={async () => saveFile(`${kebab(name)}-storyboard.png`, await storyboard(film, name))}>Storyboard</Button><Button small icon="film" disabled={job >= 0} onClick={async () => { setJob(0); try { saveFile(`${kebab(name)}.webm`, await videoFile(film, setJob)); } finally { setJob(-1); } }}>{job >= 0 ? `Making it, ${Math.round(job * 100)}%` : 'Video'}</Button></div>
    {again}
    <p class="player-note">{SAYS[film.mode]}{film.smooth ? '' : shoot ? ' Chrome allowed only two pictures a second. Click the Whatsit icon in the toolbar once, and it is filmed again as smooth video.' : ''}{film.moves === 'none' ? ' Nothing moved during this film. Try “While scrolling” or “Page load”.' : ''}</p>
  </div>;
}
