import { render } from 'preact';
import { useCallback, useEffect, useRef, useState } from 'preact/hooks';
import { ago, Button, favicon, host, Icon, IconButton, saveFile, saveZip, Tabs, Toast, toast as say, Tray } from '../ui/kit.jsx';
import { asIcon, asLook, asMotion, Detail, IconArt, LookSample, MotionRow } from '../ui/detail.jsx';
import { MotionSign } from '../ui/motion-sign.jsx';
import { boardSize, clipFile, clipFilm, makeFilm, quickColours, slimFilm } from '../ui/film.js';
import { PageBuild } from '../ui/page-build.jsx';
import { WebLinks } from '../ui/motion-view.jsx';
import { RecordFlow, RecordingMeta } from '../ui/record-flow.jsx';
import { SpotView } from '../ui/spot-view.jsx';
import { How } from '../ui/how.jsx';
import { StyleFacts, StyleTake } from '../ui/style-view.jsx';
import { FolderPick } from '../ui/save.jsx';
import { iconFiles, kebab, pictureFiles } from '../ui/packs.js';
import { boot, useLibrary } from '../ui/library-hook.js';
import { ask, CLOSED, currentTab, elementPicture, fullPage, pixelAt, readable, recordLoad, shot, snap } from '../ui/live.js';
import { putBack, remove, save, shelfOf, SHELVES } from '../ui/store.js';
import { makeSheet } from '../shared/sheet.js';
import { searchMotions } from '../shared/motionkit.js';
import { leadOf } from '../shared/lead.js';

const openLibrary = (to) => chrome.tabs.create({ url: chrome.runtime.getURL(`library.html${to ? `#${to}` : ''}`) });
const plain = (t) => t.replace(/ \(#[0-9a-f]+\)/g, '');
const AIM = { select: ['Click a component on the page', 'Choose Element, Container or Section in the bar on the page.'], record: ['Click the element you want to record', 'Recording starts later, when you press Start.'], spot: ['Click one exact spot on the page', 'You get its colour and the layers under it.'] };
const lost = (e) => (/channel|port|back\/forward|Receiving end/i.test(e.message) ? 'The recording ended because the page changed. Nothing was kept.' : e.message);

function App() {
  const lib = useLibrary(), [tab, setTab] = useState(null), [sheet, setSheet] = useState(null), [state, setState] = useState({ is: 'idle' }), [view, setView] = useState('style'), [stack, setStack] = useState([]), [folder, setFolder] = useState(''), [rec, setRec] = useState(null), [how, setHow] = useState(false), [q, setQ] = useState(''), now = useRef({}), find = useRef(null), blobs = useRef(new Map()), taking = useRef(false), film = useRef(null);
  now.current = { tab, sheet, stack, state, rec };
  const item = stack[stack.length - 1], from = tab ? { url: tab.url, title: tab.title, host: host(tab.url) } : {}, live = rec?.step === 'live';
  const up = () => requestAnimationFrame(() => scrollTo(0, 0));
  const push = (i) => { setHow(false); setRec(null); setStack((s) => [...s, { key: crypto.randomUUID(), ...i }]); up(); };
  const change = (key, f) => setStack((s) => s.map((x) => (x.key === key ? f(x) : x)));
  const back = () => { if (how) return setHow(false); if (rec) { if (rec.step === 'live') return; setRec(null); } else setStack((s) => s.slice(0, -1)); up(); };

  const read = useCallback(async (t = now.current.tab) => {
    if (!t) return; if (!readable(t)) { setSheet(null); setState({ is: 'closed' }); return; }
    setState({ is: 'reading' }); try { const raw = await ask(t, 'scan'); if (now.current.tab?.id !== t.id) return; setSheet({ ...makeSheet(raw), tabUrl: t.url }); setState((s) => (s.is === 'reading' ? { is: 'ready' } : { ...s, was: 'ready' })); } catch (e) { setState({ is: e.message === CLOSED ? 'closed' : 'error', text: e.message }); }
  }, []);
  const point = async (mode = 'select') => { const t = now.current.tab; setHow(false); try { setState((s) => ({ ...s, was: s.is === 'pointing' ? s.was : s.is, is: 'pointing', mode })); await ask(t, 'pick', { mode }); } catch (e) { setState({ is: e.message === CLOSED ? 'closed' : 'error', text: e.message }); } };
  const calm = () => setState((s) => ({ is: now.current.sheet ? 'ready' : s.was === 'reading' ? 'reading' : 'idle' }));

  // The page can do one thing at a time: a picture, a film and a copy all need it to stand still.
  const line = useRef(Promise.resolve()), inLine = (work) => { const p = line.current.then(work); line.current = p.catch(() => {}); return p; };
  const open = (key) => now.current.stack.some((x) => x.key === key);
  const shootFilm = (key, target, mode = 'place', auto = false, video = null) => {
    const t = now.current.tab; let told = 0; change(key, (x) => ({ ...x, filmError: '', filming: { p: 0, wait: true, src: x.filming?.src || x.thumb } }));
    return inLine(async () => {
      if (!open(key)) return;
      try {
        const opts = { mode, stop: () => !open(key), onFrame: (src, p) => { if (Date.now() - told > 140) { told = Date.now(); change(key, (x) => ({ ...x, filming: { p, src, file: !!video } })); } } };
        const f = (video && (await clipFilm(t, video, opts))) || (open(key) && (await makeFilm(t, target, opts))); if (!f) return;
        const paint = (m) => (!m.scene ? m : mode === 'place' ? { ...m, scene: { ...m.scene, palette: f.palette, moves: f.moves, story: f.story, board: boardSize(f), length: f.clip ? f.ms / 1000 : m.scene.length } } : mode === 'scroll' && f.moves !== 'none' && m.scene.moves === 'none' ? { ...m, scene: { ...m.scene, moves: 'scroll', story: f.story } } : m);
        if (auto && mode === 'place' && f.moves === 'none') setTimeout(() => shootFilm(key, target, 'scroll')); // a scene that waits for the scroll is filmed again while the page scrolls
        change(key, (x) => ({ ...x, film: f, filming: null, data: x.kind === 'part' ? { ...x.data, motion: x.data.motion.map(paint) } : x.kind === 'motion' ? paint(x.data) : x.data }));
      } catch (e) { change(key, (x) => ({ ...x, filming: null, filmError: e.message })); }
    });
  };
  // Everything after the click: name first, then picture, film, code and icon matches as they arrive.
  const fill = async (key, d) => {
    const t = now.current.tab, target = { ref: d.ref, sel: d.sel };
    try { const thumb = await inLine(() => shot(t, target)); change(key, (x) => ({ ...x, thumb })); } catch { /* no picture, the rest still works */ }
    const drawn = d.motion?.find((m) => m.scene); if (drawn) shootFilm(key, target, 'place', true, drawn.id === 'video-loop' && { ref: drawn.ref, sel: drawn.sel });
    try { const lifted = await inLine(() => ask(t, 'lift', target)); change(key, (x) => ({ ...x, data: { ...x.data, lifted } })); } catch (e) { change(key, (x) => ({ ...x, data: { ...x.data, liftError: `This part could not be copied. ${e.message}` } })); }
  };
  const showPart = (d) => {
    const base = { url: d.url, title: d.title, host: d.host }, key = crypto.randomUUID();
    if ((d.id === 'icon' || d.id === 'logo') && d.icons[0]?.markup) return push({ ...asIcon({ ...d.icons[0], logo: d.id === 'logo' }, base), key });
    const l = leadOf(d); push({ key, kind: 'part', name: l.name, partName: l.partName, aka: l.aka, says: l.says, find: l.find, why: l.why, sure: l.sure, ...base, data: d }); fill(key, d);
  };
  const openPart = async (x) => { try { await ask(tab, 'rect', { ref: x.ref, sel: x.sel, scroll: true }); showPart(await ask(tab, 'describe', { ref: x.ref, sel: x.sel })); } catch (e) { say(e.message); } };
  // The element behind a motion. One that is too big to copy is shown as a picture instead.
  const stageOf = (m) => inLine(async () => { const t = now.current.tab, s = await ask(t, 'stage', { ref: m.ref, sel: m.sel, childRef: m.childRef, refs: m.refs, stagger: m.stagger, clipped: m.clipped }); if (s.big) { try { s.thumb = await shot(t, { ref: m.ref, sel: m.sel }); } catch { /* a plain shape stands in */ } } return s; });
  const copyPart = (s) => inLine(async () => { const t = now.current.tab, target = { ref: s.ref, sel: s.sel }; await ask(t, 'rect', { ...target, scroll: true }); const item = await ask(t, 'describe', target);
    if (item.motion?.some((m) => m.scene)) { const palette = await quickColours(t, target).catch(() => null); if (palette) item.motion = item.motion.map((m) => (m.scene ? { ...m, scene: { ...m.scene, palette } } : m)); }
    const video = item.motion?.find((m) => m.scene), film = video?.id === 'video-loop' ? await clipFile(t, { ref: video.ref, sel: video.sel }).catch(() => null) : null;
    return { item, film, lifted: await ask(t, 'lift', target) };
  });
  const swap = async (to) => { try { const d = await ask(tab, 'relate', { ref: item.data.ref, sel: item.data.sel, way: to }); setStack((s) => s.slice(0, -1)); showPart(d); } catch (e) { say(e.message); } };
  const spot = async (m) => { try { const p = await pixelAt(now.current.tab, { ...m.at, vw: m.vw }); push({ kind: 'spot', name: 'Focus point', data: { ...p, layers: m.layers } }); } catch (e) { say(`The colour could not be read. ${e.message}`); push({ kind: 'spot', name: 'Focus point', data: { layers: m.layers } }); } };

  // ---- Recording ----
  const ready = async (target, more) => { setState((s) => ({ is: s.is === 'recording' || s.is === 'pointing' ? (now.current.sheet ? 'ready' : 'idle') : s.is })); setHow(false); setRec({ step: 'ready', target, ...more }); up(); try { const thumb = await shot(now.current.tab, { ref: target.ref, sel: target.sel }); setRec((r) => (r?.target === target ? { ...r, thumb } : r)); } catch { /* fine without */ } };
  const start = async (load) => {
    const { target, thumb } = now.current.rec, t = now.current.tab, frames = []; if (now.current.rec.step === 'live') return; const base = { url: t.url, title: t.title, host: host(t.url) };
    film.current = frames; setRec({ step: 'live', target, thumb, load, t: 0, frames }); setState({ is: 'recording' });
    try {
      const r = load ? await recordLoad(t, target.sel) : await ask(t, 'record', { ref: target.ref, sel: target.sel }), { motion, recording } = r; film.current = null; calm();
      if (!motion.length && !recording.tracks.length) return ready(target, { empty: true });
      if (motion.length) setSheet((s) => s && { ...s, motion: [...motion, ...s.motion.filter((m) => !motion.some((n) => n.ref === m.ref && n.id === m.id))] });
      setRec(null); setStack([]); push({ kind: 'recording', name: motion.length ? `${motion[0].name}, ${recording.target.name.toLowerCase()}` : `${recording.target.name} recording`, says: motion[0]?.says || '', find: motion[0]?.find, ...base, note: '', thumb: thumb || frames[0]?.src || '', data: { motion, recording, frames } });
    } catch (e) { film.current = null; calm(); setRec(null); say(lost(e)); }
  };
  const tick = async (m) => {
    setRec((r) => (r?.step === 'live' ? { ...r, t: m.t, state: m.state, events: m.events } : r)); const list = film.current, t = now.current.tab;
    if (!list || taking.current || m.state === 'paused' || list.length > 23 || m.t - (list.at(-1)?.t ?? -999) < 480) return; taking.current = true;
    try { const src = await snap(t, { ...m.rect, vw: m.vw, vh: m.vh }); if (src && film.current === list) { list.push({ t: m.t, src }); setRec((r) => (r?.step === 'live' ? { ...r, last: src } : r)); } } finally { taking.current = false; }
  };
  // The click on the icon allows real video. A film made of single pictures is then made again.
  const smoother = useRef(() => {}); smoother.current = () => { const x = now.current.stack.at(-1); if (x && !x.filming && (x.filmError || (x.film && !x.film.smooth)) && x.data.sel) shootFilm(x.key, { ref: x.data.ref, sel: x.data.sel }, x.film?.mode); };
  const flow = { choose: () => point('record'), start, stop: () => ask(tab, 'rec-stop').catch((e) => say(e.message)), pause: (p) => ask(tab, p ? 'rec-pause' : 'rec-resume').catch((e) => say(e.message)) };

  const shoot = async () => {
    setState({ is: 'shooting', p: 0 }); try { const r = await fullPage(tab, (p) => setState({ is: 'shooting', p })), key = crypto.randomUUID(); blobs.current.set(key, r.blob); calm(); setStack([]); push({ key, kind: 'site', name: tab.title || host(tab.url), says: sheet ? plain(sheet.summary) : '', ...from, thumb: r.thumb, data: { whole: true, w: r.w, h: r.h, src: r.src, colours: sheet?.colours.slice(0, 6).map((c) => c.hex) || [] } }); if (r.cut) say('The page is very long, so the picture stops before the end.'); } catch (e) { calm(); say(e.message); }
  };
  const keepSite = async () => {
    const same = lib.items.find((i) => i.kind === 'site' && i.url === tab.url); if (same) return say('This website is already in your library.');
    let thumb = ''; try { thumb = await shot(tab); } catch { /* fine without */ }
    try { await save({ kind: 'site', name: tab.title || host(tab.url), says: sheet ? plain(sheet.summary) : '', ...from, thumb, folder, data: { colours: sheet?.colours.slice(0, 6).map((c) => c.hex) || [] } }); say('Website saved to your library.'); } catch (e) { say(e.message); }
  };

  useEffect(() => {
    let on = true;
    const settle = async (first) => { const t = await currentTab(); if (!on || !t) return; const old = now.current.tab; if (!first && old?.id === t.id && old.url === t.url) return; setTab(t); now.current.tab = t; if (!first) { setSheet(null); setRec(null); setState({ is: readable(t) ? 'idle' : 'closed' }); } else read(t); wanted(); };
    const wanted = async () => { const { wantPick } = await chrome.storage.session.get('wantPick'); const t = now.current.tab; if (wantPick && t && wantPick.tab === t.id && Date.now() - wantPick.at < 8000) { await chrome.storage.session.remove('wantPick'); setStack([]); point(); } };
    settle(true); const act = () => settle(false), upd = (id, c) => { if (id === now.current.tab?.id && c.url && now.current.state.is !== 'recording') settle(false); }, store = (c) => { if (c.wantPick?.newValue) wanted(); if (c.mayFilm?.newValue?.tab === now.current.tab?.id) smoother.current(); };
    const heard = (m) => { if (m.to !== 'panel') return; if (m.type === 'rec-tick') tick(m); if (m.type === 'pick-stopped') calm(); if (m.type === 'picked') { calm(); setStack([]); showPart(m.item); } if (m.type === 'spot') { calm(); setStack([]); spot(m); } if (m.type === 'record-target') { setStack([]); ready(m); } if (m.type === 'failed') { calm(); say(m.message); } };
    chrome.tabs.onActivated.addListener(act); chrome.tabs.onUpdated.addListener(upd); chrome.storage.session.onChanged.addListener(store); chrome.runtime.onMessage.addListener(heard);
    chrome.storage.local.get('seenHow').then((x) => { if (on && !x.seenHow) setHow(true); });
    return () => { on = false; chrome.tabs.onActivated.removeListener(act); chrome.tabs.onUpdated.removeListener(upd); chrome.storage.session.onChanged.removeListener(store); chrome.runtime.onMessage.removeListener(heard); };
  }, []);
  useEffect(() => { const esc = (e) => { if (e.key !== 'Escape' || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; const n = now.current; if (n.state.is === 'pointing') ask(n.tab, 'stop-pick').catch(() => {}); else if (n.rec) n.rec.step !== 'live' && setRec(null); else if (n.stack.length) setStack((s) => s.slice(0, -1)); }; addEventListener('keydown', esc); return () => removeEventListener('keydown', esc); }, []);

  const keep = async (x) => {
    const { key, saved, filming, filmError, ...rest } = x; let data = rest.data; if (rest.film) rest.film = slimFilm(rest.film);
    if (x.kind === 'part' && !data.figma && data.lifted) { try { const f = await ask(tab, 'figma', { ref: data.ref, sel: data.sel }); if (f.svg.length < 3e6) data = { ...data, figma: f }; } catch { /* the Figma copy is a bonus */ } }
    let thumb = rest.thumb; if (!thumb && (x.kind === 'motion' || x.kind === 'look') && data.ref && !data.stage?.hidden && !data.stage?.missing) { try { thumb = await shot(tab, { ref: data.ref, sel: data.sel }); } catch { /* fine without */ } }
    try { const s = await save({ ...rest, name: rest.name.trim() || 'Untitled', thumb, data, folder }); if (key) change(key, (y) => ({ ...y, saved: s.id })); say(`Saved to ${lib.folders.find((f) => f.id === folder)?.name || SHELVES.find((h) => h[0] === shelfOf(s))[1]}.`); return s; } catch (e) { say(e.message); return null; }
  };
  const pageShot = async () => { try { await ask(tab, 'rect', { sel: 'body', scroll: true }).catch(() => {}); return await shot(tab); } catch { return ''; } };
  const keepStyle = async () => { const thumb = await pageShot(), { tabUrl, ...data } = sheet; const s = await keep({ kind: 'style', name: sheet.site, says: plain(sheet.summary), ...from, thumb, data }); if (s) setSheet((x) => ({ ...x, saved: s.id })); };
  const seen = () => { setHow(false); chrome.storage.local.set({ seenHow: true }); };
  const search = () => { setHow(false); setRec(null); setStack([]); setView('motion'); requestAnimationFrame(() => find.current?.focus()); };

  const busy = /pointing|recording|shooting/.test(state.is), off = state.is === 'closed' || !tab || busy, inside = item || rec || how, d = item?.data;
  const subject = how || rec ? null : item ? (item.kind === 'spot' ? null : item) : view === 'style' && sheet ? { saved: sheet.saved, style: true } : null;
  const where = d?.sel && <div class="end"><Button quiet icon="locate" onClick={() => ask(tab, 'show', { ref: d.ref, sel: d.sel, name: item.name }).catch((e) => say(e.message))}>Show it on the page</Button></div>;
  const mover = item?.kind === 'motion' && d.source !== 'Reference' && d.sel && { ref: d.ref, sel: d.sel, name: d.wide ? 'The page' : item.name, text: d.on };
  return <>
    <header class="bar">
      <div class="bar-site">{inside && !live ? <IconButton icon="back" label="Back" onClick={back} /> : tab && readable(tab) ? <img src={favicon(tab.url)} width="18" height="18" alt="" /> : null}<b>{item && stack.length > 1 && !rec && !how ? stack[stack.length - 2].name : host(tab?.url || '') || 'Whatsit'}</b>
        {!inside && <><IconButton icon="search" label="Search motion" onClick={search} /><IconButton icon="bookmark" label="Save this website" onClick={keepSite} disabled={off} /><IconButton icon="rotate" label="Scan again" onClick={() => read()} disabled={off || state.is === 'reading'} /></>}{!how && !live && <IconButton icon="help" label="How it works" onClick={() => setHow(true)} />}<IconButton icon="library" label="Open library" onClick={() => openLibrary()} /></div>
      {state.is === 'pointing' ? <div class="busy" role="status"><i class="dot-aim" /><span>{AIM[state.mode][0]}<small>{AIM[state.mode][1]}</small></span><Button small onClick={() => ask(tab, 'stop-pick').catch(calm)}>Exit</Button></div>
        : state.is === 'shooting' ? <div class="busy" role="status"><i class="dot-aim" /><span>Capturing the full page, {Math.round(state.p * 100)}%<small>Keep the page open and do not scroll.</small></span></div>
        : live ? null : <div class="acts"><Button primary icon="select" onClick={() => point('select')} disabled={off} data-tip={item ? undefined : 'Click any component to inspect its design, code and motion'}>Select element</Button>{!inside && <div class="acts-more"><Button small icon="spot" onClick={() => point('spot')} disabled={off} data-tip="Read the colour and layers of one exact spot">Focus point</Button><Button small icon="record" onClick={() => { setRec({ step: 'how' }); up(); }} disabled={off} data-tip="Capture how an element moves when you use it">Record motion</Button><Button small icon="camera" onClick={shoot} disabled={off} data-tip="One picture of the whole page">Full page</Button></div>}</div>}
      {!inside && <Tabs items={[['style', 'Style'], ['motion', 'Motion', sheet?.motion.length], ['parts', 'Parts', sheet?.sections.length], ['saved', 'Saved', lib.items.length]]} value={view} onChange={setView} label="Sections" />}
    </header>
    <main>
      {how ? <How onClose={seen} /> : rec ? <RecordFlow rec={rec} act={flow} /> : item ? <>
        {item.kind === 'part' && d.trail?.length > 1 && <nav class="trail" aria-label="Boxes around this">{[...d.trail].reverse().map((t, i, a) => (i === a.length - 1 ? <b key={t.ref} aria-current="true">{t.name}</b> : <button key={t.ref} type="button" onClick={() => { setStack((s) => s.slice(0, -1)); openPart(t); }}>{t.name}</button>))}</nav>}
        {item.kind === 'part' && d.can && <div class="move" role="group" aria-label="Change the selection">{[['parent', 'Parent', 'up', 'The box around it'], ['child', 'Child', 'down', 'The biggest thing inside it'], ['container', 'Container', 'container', 'The box that holds it and its neighbours'], ['section', 'Section', 'section', 'The whole section of the page']].map(([to, name, icon, tip]) => <Button key={to} small icon={icon} disabled={!d.can[to] || busy} data-tip={tip} onClick={() => swap(to)}>{name}</Button>)}</div>}
        {item.kind === 'spot' ? <SpotView item={item} open={openPart} /> : <Detail key={item.key} item={item} open={push} live={{ blob: blobs.current.get(item.key), stage: stageOf, figma: () => ask(tab, 'figma', { ref: d.ref, sel: d.sel }), record: mover && !d.wide ? () => ready(mover) : item.kind === 'part' ? (m) => ready({ ref: m.ref, sel: m.sel, name: m.what || m.name, text: m.on }) : null, film: d.sel && !d.wide && d.source !== 'Reference' && /^(part|motion)$/.test(item.kind) ? (mode) => shootFilm(item.key, { ref: d.ref, sel: d.sel }, mode) : null, update: (c) => change(item.key, (x) => ({ ...x, ...(typeof c === 'function' ? c(x) : c) })) }}
          side={item.kind === 'recording' ? !item.saved && <RecordingMeta item={item} update={(c) => change(item.key, (x) => ({ ...x, ...c }))} /> : item.kind === 'part' ? <div class="end end-row"><Button icon="camera" onClick={async () => { try { saveFile(`${kebab(item.name)}.png`, await elementPicture(tab, { ref: d.ref, sel: d.sel })); } catch (e) { say(e.message); } }}>Download picture</Button><Button icon="record" onClick={() => ready({ ref: d.ref, sel: d.sel, name: item.partName || item.name, text: d.text })}>Record its motion</Button><Button quiet icon="locate" onClick={() => ask(tab, 'show', { ref: d.ref, sel: d.sel, name: item.name }).catch((e) => say(e.message))}>Show on page</Button></div> : where} />}
      </> : view === 'saved' ? <Saved lib={lib} openLibrary={openLibrary} />
        : <>{view === 'motion' && <Finder q={q} setQ={setQ} input={find} sheet={sheet} open={(m) => push(asMotion(m, from))} />}{view === 'motion' && q.trim() ? null : state.is === 'closed' ? <Empty title="This page is closed to extensions">{CLOSED}</Empty> : state.is === 'reading' ? <Reading /> : state.is === 'error' && !sheet ? <Empty title="The page could not be read" action={<Button onClick={() => read()}>Try again</Button>}>{state.text}</Empty> : !sheet ? <Empty title="Scan this page" action={<Button onClick={() => read()}>Scan this page</Button>}>Get its colours, type, motion and sections in one go. Select element works right away, without a scan.</Empty>
          : view === 'style' ? <div class="detail"><header class="tag tag-style"><span class="hole" aria-hidden="true" /><p class="tag-sure">The style of</p><h1>{sheet.site}</h1><p class="tag-says">{plain(sheet.summary)}</p></header><PageBuild sheet={sheet} open={openPart} copy={copyPart} home={() => ask(tab, 'rect', { ref: sheet.sections[0].ref, sel: sheet.sections[0].sel, scroll: true }).catch(() => {})} /><StyleTake sheet={sheet} getShot={pageShot} /><StyleFacts sheet={sheet} live /></div>
          : view === 'motion' ? <Motion sheet={sheet} open={(m) => push(asMotion(m, from))} record={() => setRec({ step: 'how' })} />
          : <Parts sheet={sheet} open={openPart} push={push} from={from} show={(x) => ask(tab, 'show', { ref: x.ref, sel: x.sel, name: x.name }).catch((e) => say(e.message))} />}</>}
    </main>
    {subject && <footer class="save">{subject.saved ? <><span class="saved"><Icon name="check" />Saved</span><Button onClick={() => openLibrary(subject.saved)}>Open in library</Button></> : <><FolderPick folders={lib.folders} value={folder} onChange={setFolder} />{item?.kind === 'recording' && <Button onClick={() => { setStack([]); say('Recording discarded.'); }}>Discard</Button>}<Button primary icon="bookmark" disabled={busy || (item?.kind === 'part' && !d.lifted && !d.liftError)} onClick={() => (item ? keep(item) : keepStyle())}>Save</Button></>}</footer>}
    <Toast />
  </>;
}
const Empty = ({ title, children, action }) => <div class="empty"><h2>{title}</h2><p>{children}</p>{action}</div>;
const Reading = () => <div class="reading" role="status" aria-label="Reading the page"><p>Reading the page. It scrolls once so lazy parts load.</p>{[150, 220, 180].map((h, i) => <i key={i} style={{ height: `${h}px` }} />)}</div>;

// One search for every motion: on this page, in the full list of types, and on other sites.
function Finder({ q, setQ, input, sheet, open }) {
  const on = q.trim().length > 1, { here, all } = on ? searchMotions(q, sheet?.motion || []) : { here: [], all: [] };
  return <div class="finder"><label class="search"><Icon name="search" /><input ref={input} type="search" value={q} placeholder="Find motion: magnetic button, text slides up" aria-label="Search motion" onInput={(e) => setQ(e.currentTarget.value)} /></label>
    {on && <div class="detail">{here.length > 0 && <Tray title="On this page" aside={<span class="count">{here.length}</span>} flush><ul class="rows">{here.slice(0, 12).map((m, i) => <MotionRow key={i} m={m} open={open} when />)}</ul></Tray>}
      {all.length > 0 && <Tray title="Motion types" flush><ul class="rows">{all.slice(0, 8).map((m) => <li key={m.id}><button type="button" class="row" onClick={() => open(m)}><MotionSign m={m} /><span class="row-text row-tall"><b>{m.name}</b><small>{m.says}</small></span><Icon name="chevron" size={14} /></button></li>)}</ul></Tray>}
      {!here.length && !all.length && <Empty title={`No motion matches “${q.trim()}”`}>Describe what you see, like “cards tilt with the mouse”, or search the web below.</Empty>}
      <Tray title="Search other sites"><WebLinks q={q} m={all[0]} /></Tray></div>}</div>;
}
const GROUPS = [['Entrances', (m) => /load|view|state/.test(m.trigger) && !m.wide], ['Loops', (m) => m.trigger === 'loop' && !m.wide], ['Follows the scroll', (m) => m.trigger === 'scroll' && !m.wide], ['Hover and press', (m) => /hover|press|pointer/.test(m.trigger) && !m.wide], ['Whole page', (m) => m.wide]];
function Motion({ sheet, open, record }) {
  if (!sheet.motion.length) return <Empty title="Nothing seems to move here" action={<Button icon="record" onClick={record}>Record motion</Button>}>Some motion only shows up when you use the page. Record an element while you hover, click or scroll it.</Empty>;
  return <div class="detail">{GROUPS.map(([name, f]) => [name, sheet.motion.filter(f)]).filter((g) => g[1].length).map(([name, list]) => <Tray key={name} title={name} aside={<span class="count">{list.length}</span>} flush><ul class="rows">{list.map((m, i) => <MotionRow key={i} m={m} open={open} plain />)}</ul></Tray>)}</div>;
}
function Parts({ sheet, open, push, from, show }) {
  const total = sheet.sections.reduce((a, s) => a + s.h, 0) || 1, icons = sheet.icons.filter((i) => i.markup), [busy, setBusy] = useState(false);
  const pictures = async () => { setBusy(true); try { const f = await pictureFiles(sheet); if (f.length) await saveZip(`${kebab(sheet.host)}-pictures`, f); else say('The site does not let these pictures be downloaded.'); } finally { setBusy(false); } };
  return <div class="detail">
    {sheet.sections.length > 0 && <Tray title="Sections, top to bottom" flush><ul class="rows map">{sheet.sections.map((s, i) => <li key={i} class="map-row"><button type="button" class="row" onClick={() => open(s)}><i class="map-bar" style={{ height: `${Math.max(10, Math.min(56, (s.h / total) * 420))}px`, '--c': s.bg }} /><span class="row-text"><b>{s.id === 'section' && s.title ? s.title : s.name}</b><small>{s.id === 'section' ? `Section, ${s.h}px tall` : s.title || `${s.h}px tall`}</small></span></button><IconButton icon="locate" label="Show on page" onClick={() => show(s)} /></li>)}</ul></Tray>}
    {sheet.looks.length > 0 && <Tray title="Backgrounds and effects" flush><ul class="rows">{sheet.looks.map((l, i) => <li key={i}><button type="button" class="row" onClick={() => push(asLook(l, from))}><LookSample l={l} /><span class="row-text"><b>{l.name}</b><small>{l.why?.[0]}</small></span>{l.uses > 1 && <span class="row-side">{l.uses}×</span>}<Icon name="chevron" size={14} /></button></li>)}</ul></Tray>}
    {icons.length > 0 && <Tray title="Icons and logos" aside={<Button small icon="download" onClick={() => saveZip(`${kebab(sheet.host)}-icons`, iconFiles(sheet))}>{icons.length} as SVG</Button>}><div class="icon-grid">{icons.slice(0, 72).map((i) => <button key={i.key + i.ref} type="button" title={i.hint || 'Name this icon'} onClick={() => push(asIcon(i, from))}><IconArt i={i} /></button>)}</div></Tray>}
    {sheet.images.length > 0 && <Tray title="Pictures" aside={<Button small icon="download" disabled={busy} onClick={pictures}>{busy ? 'Packing' : 'Download'}</Button>}><div class="pic-grid">{sheet.images.slice(0, 24).map((p, i) => <button key={i} type="button" title={`${p.name}, ${p.w} × ${p.h}`} onClick={() => open(p)}>{p.kind === 'video' ? <span>Video</span> : <img src={p.src} alt={p.alt} loading="lazy" />}</button>)}</div></Tray>}
  </div>;
}
function Saved({ lib, openLibrary: go }) {
  if (!lib.items.length) return <Empty title="Nothing saved yet">Select something you like and press Save. It keeps the name, the picture, the code and the link, so you never have to hunt for the site again.</Empty>;
  const n = (f) => lib.items.filter(f).length;
  return <div class="detail"><Tray title="By kind" flush><ul class="rows">{SHELVES.map(([id, name, icon]) => [id, name, icon, n((i) => shelfOf(i) === id)]).filter((s) => s[3]).map(([id, name, icon, c]) => <li key={id}><button type="button" class="row row-low" onClick={() => go(`shelf=${id}`)}><Icon name={icon} /><span class="row-text"><b>{name}</b></span><span class="row-side">{c}</span><Icon name="chevron" size={14} /></button></li>)}{lib.folders.map((f) => <li key={f.id}><button type="button" class="row row-low" onClick={() => go(`folder=${f.id}`)}><Icon name="folder" /><span class="row-text"><b>{f.name}</b></span><span class="row-side">{n((i) => i.folder === f.id)}</span><Icon name="chevron" size={14} /></button></li>)}</ul></Tray>
    <Tray title="Newest" flush><ul class="rows">{lib.items.slice(0, 30).map((i) => <li key={i.id} class="map-row"><button type="button" class="row" onClick={() => go(i.id)}><Thumb i={i} /><span class="row-text"><b>{i.name}</b><small>{i.host}, {ago(i.created).toLowerCase()}</small></span></button><IconButton icon="trash" label="Delete" onClick={async () => { const old = await remove(i.id); say(`${i.name} deleted.`, () => putBack(old)); }} /></li>)}</ul></Tray><div class="end"><Button onClick={() => go()}>Open the library</Button></div></div>;
}
const Thumb = ({ i }) => (i.kind === 'icon' ? <span class="mini"><IconArt i={i.data} size={20} /></span> : i.kind === 'look' ? <LookSample l={i.data} /> : i.thumb ? <img class="mini" src={i.thumb} alt="" /> : i.kind === 'motion' ? <span class="mini"><Icon name="motion" /></span> : <span class="mini" />);
boot().finally(() => render(<App />, document.getElementById('app')));
