import { render } from 'preact';
import { useCallback, useEffect, useRef, useState } from 'preact/hooks';
import { ago, Button, favicon, host, Icon, IconButton, Tabs, Tray } from '../ui/kit.jsx';
import { asIcon, asLook, asMotion, Detail, IconArt, LookSample } from '../ui/detail.jsx';
import { MotionStage } from '../ui/motion-stage.jsx';
import { StyleFacts, StyleTake } from '../ui/style-view.jsx';
import { FolderPick } from '../ui/save.jsx';
import { boot, useLibrary } from '../ui/library-hook.js';
import { ask, CLOSED, currentTab, readable, recordLoad, shot } from '../ui/live.js';
import { putBack, remove, save } from '../ui/store.js';
import { makeSheet } from '../shared/sheet.js';
import { motionFacts, spoken } from '../shared/motioncode.js';
import { leadOf } from '../shared/lead.js';

const openLibrary = (id) => chrome.tabs.create({ url: chrome.runtime.getURL(`library.html${id ? `#${id}` : ''}`) });
const small = (m) => { const f = motionFacts(m); return `${{ view: 'On scroll', load: 'On load', hover: 'On hover', loop: 'Loops', scroll: 'Follows scroll', state: 'On change' }[m.trigger] || 'On load'}${spoken(m.on) ? `, “${m.on.slice(0, 30)}”` : ''}${f.duration && !m.guessTiming ? `, ${f.duration}` : ''}`; };

function App() {
  const lib = useLibrary(), [tab, setTab] = useState(null), [sheet, setSheet] = useState(null), [state, setState] = useState({ is: 'idle' }), [view, setView] = useState('style'), [stack, setStack] = useState([]), [toast, setToast] = useState(null), [folder, setFolder] = useState(''), now = useRef({}), top = useRef(null);
  now.current = { tab, sheet, stack, state };
  const item = stack[stack.length - 1], from = tab ? { url: tab.url, title: tab.title, host: host(tab.url) } : {};
  const say = useCallback((text, undo) => { setToast({ text, undo }); clearTimeout(say.t); say.t = setTimeout(() => setToast(null), undo ? 7000 : 3200); }, []);
  const push = (i) => { setStack((s) => [...s, i]); requestAnimationFrame(() => scrollTo(0, 0)); };
  const change = (key, f) => setStack((s) => s.map((x) => (x.key === key ? f(x) : x)));

  const read = useCallback(async (t = now.current.tab) => {
    if (!t) return; if (!readable(t)) { setSheet(null); setState({ is: 'closed' }); return; }
    setState({ is: 'reading' }); try { const raw = await ask(t, 'scan'); if (now.current.tab?.id !== t.id) return; setSheet({ ...makeSheet(raw), tabUrl: t.url }); setState({ is: 'ready' }); } catch (e) { setState({ is: e.message === CLOSED ? 'closed' : 'error', text: e.message }); }
  }, []);

  const point = async (mode) => { const t = now.current.tab; try { setState((s) => ({ ...s, was: s.is === 'pointing' ? s.was : s.is, is: 'pointing', mode })); await ask(t, 'pick', { mode }); } catch (e) { setState({ is: e.message === CLOSED ? 'closed' : 'error', text: e.message }); } };
  const calm = () => setState((s) => ({ is: now.current.sheet ? 'ready' : s.was === 'reading' ? 'reading' : 'idle' }));

  // Everything after the click: name first, then picture, code and icon matches as they arrive.
  const fill = async (key, d) => {
    const t = now.current.tab, target = { ref: d.ref, sel: d.sel };
    try { const thumb = await shot(t, target); change(key, (x) => ({ ...x, thumb })); } catch { /* no picture, the rest still works */ }
    try { const lifted = await ask(t, 'lift', target); change(key, (x) => ({ ...x, data: { ...x.data, lifted } })); } catch (e) { change(key, (x) => ({ ...x, data: { ...x.data, liftError: `This part could not be copied. ${e.message}` } })); }
  };
  const showPart = (d) => {
    const base = { url: d.url, title: d.title, host: d.host }, key = crypto.randomUUID();
    if ((d.id === 'icon' || d.id === 'logo') && d.icons[0]?.markup) return push({ ...asIcon({ ...d.icons[0], logo: d.id === 'logo' }, base), key });
    const l = leadOf(d); push({ key, kind: 'part', name: l.name, partName: l.partName, aka: l.aka, says: l.says, find: l.find, why: l.why, sure: l.sure, ...base, data: d }); fill(key, d);
  };
  const openPart = async (x) => { try { showPart(await ask(tab, 'describe', { ref: x.ref, sel: x.sel })); } catch (e) { say(e.message); } };

  const gotMotion = (list) => { calm(); if (!list.length) return say('Nothing moved during the recording. Try again and scroll, hover or click while it runs.'); setSheet((s) => s && { ...s, motion: [...list, ...s.motion.filter((m) => !list.some((n) => n.ref === m.ref && n.id === m.id))] }); setView('motion'); push({ ...asMotion(list[0], from), key: crypto.randomUUID() }); if (list.length > 1) say(`${list.length} motions recorded. The others are in the Motion tab.`); };
  const record = async (target) => { try { setState((s) => ({ ...s, is: 'recording' })); gotMotion((await ask(now.current.tab, 'record', target)).motion); } catch (e) { calm(); say(e.message); } };
  const reloadAndRecord = async (target) => { try { setState({ is: 'recording', load: true }); const r = await recordLoad(now.current.tab, target.sel); gotMotion(r.motion); } catch (e) { calm(); say(e.message); } };

  useEffect(() => {
    let on = true;
    const settle = async (first) => { const t = await currentTab(); if (!on || !t) return; const old = now.current.tab; if (!first && old?.id === t.id && old.url === t.url) return; setTab(t); now.current.tab = t; if (!first) { setSheet(null); setState({ is: readable(t) ? 'idle' : 'closed' }); } else read(t); wanted(); };
    const wanted = async () => { const { wantPick } = await chrome.storage.session.get('wantPick'); const t = now.current.tab; if (wantPick && t && wantPick.tab === t.id && Date.now() - wantPick.at < 8000) { await chrome.storage.session.remove('wantPick'); setStack([]); point(); } };
    settle(true); const act = () => settle(false), upd = (id, c) => { if (id === now.current.tab?.id && c.url && now.current.state.is !== 'recording') settle(false); }, store = (c) => c.wantPick?.newValue && wanted();
    const heard = (m) => { if (m.to !== 'panel') return; if (m.type === 'pick-stopped') calm(); if (m.type === 'picked') { calm(); setStack([]); showPart(m.item); } if (m.type === 'record-target') record({ ref: m.ref, sel: m.sel }); if (m.type === 'failed') { calm(); say(m.message); } };
    chrome.tabs.onActivated.addListener(act); chrome.tabs.onUpdated.addListener(upd); chrome.storage.session.onChanged.addListener(store); chrome.runtime.onMessage.addListener(heard);
    return () => { on = false; chrome.tabs.onActivated.removeListener(act); chrome.tabs.onUpdated.removeListener(upd); chrome.storage.session.onChanged.removeListener(store); chrome.runtime.onMessage.removeListener(heard); };
  }, []);
  useEffect(() => { const esc = (e) => { if (e.key !== 'Escape') return; if (now.current.state.is === 'pointing') ask(now.current.tab, 'stop-pick').catch(() => {}); else if (now.current.stack.length) setStack((s) => s.slice(0, -1)); }; addEventListener('keydown', esc); return () => removeEventListener('keydown', esc); }, []);

  const keep = async (x) => {
    const { key, saved, ...rest } = x; let data = rest.data;
    if (x.kind === 'part' && !data.figma && data.lifted) { try { const f = await ask(tab, 'figma', { ref: data.ref, sel: data.sel }); if (f.svg.length < 3e6) data = { ...data, figma: f }; } catch { /* the Figma copy is a bonus */ } }
    let thumb = rest.thumb; if (!thumb && (x.kind === 'motion' || x.kind === 'look') && data.ref) { try { thumb = await shot(tab, { ref: data.ref, sel: data.sel }); } catch { /* fine without */ } }
    try { const s = await save({ ...rest, thumb, data, folder }); if (key) change(key, (y) => ({ ...y, saved: s.id })); say(`Saved to ${lib.folders.find((f) => f.id === folder)?.name || 'your library'}.`); return s; } catch (e) { say(e.message); return null; }
  };
  const keepStyle = async () => { let thumb = ''; try { await ask(tab, 'rect', { sel: 'body', scroll: true }).catch(() => {}); thumb = await shot(tab); } catch { /* fine without */ } const { tabUrl, ...data } = sheet; const s = await keep({ kind: 'style', name: sheet.site, says: sheet.summary.replace(/ \(#[0-9a-f]+\)/g, ''), ...from, thumb, data }); if (s) setSheet((x) => ({ ...x, saved: s.id })); };

  const busy = state.is === 'pointing' || state.is === 'recording', subject = item || (view === 'style' && sheet ? { saved: sheet.saved, style: true } : null);
  return <>
    <header class="bar" ref={top}>
      <div class="bar-site">{item ? <IconButton icon="back" label="Back" onClick={() => setStack((s) => s.slice(0, -1))} /> : tab && readable(tab) ? <img src={favicon(tab.url)} width="18" height="18" alt="" /> : null}<b>{item && stack.length > 1 ? stack[stack.length - 2].name : host(tab?.url || '') || 'Whatsit'}</b>
        {!item && <IconButton icon="rotate" label="Read this page again" onClick={() => read()} disabled={busy || state.is === 'reading'} />}<IconButton icon="library" label="Open your library" onClick={() => openLibrary()} /></div>
      {busy ? <div class="busy" role="status"><i class={state.is === 'recording' ? 'dot-rec' : 'dot-aim'} /><span>{state.is === 'recording' ? (state.load ? 'Reloading the page and watching it' : 'Recording. Use the page as you normally would.') : state.mode === 'record' ? 'Click the thing that moves' : 'Click anything on the page'}<small>{state.is === 'pointing' ? 'Arrow up picks the box around it. Esc stops.' : 'Press Stop on the page when it has finished.'}</small></span><Button small onClick={() => ask(tab, state.is === 'recording' ? 'stop-record' : 'stop-pick').catch(calm)}>Stop</Button></div>
        : <div class="acts"><Button primary icon="point" onClick={() => point()} disabled={state.is === 'closed' || !tab}>Point at anything</Button><Button icon="record" onClick={() => point('record')} disabled={state.is === 'closed' || !tab} title="Watch something move and work out its animation">Record motion</Button></div>}
      {!item && <Tabs items={[['style', 'Style'], ['motion', 'Motion', sheet?.motion.length], ['parts', 'Parts', sheet?.sections.length], ['saved', 'Saved', lib.items.length]]} value={view} onChange={setView} label="Sections" />}
    </header>
    <main>
      {item ? <>
        {item.data.trail?.length > 1 && <nav class="trail" aria-label="Boxes around this">{[...item.data.trail].reverse().map((t, i, a) => (i === a.length - 1 ? <b key={t.ref} aria-current="true">{t.name}</b> : <button key={t.ref} type="button" onClick={() => { setStack((s) => s.slice(0, -1)); openPart(t); }}>{t.name}</button>))}</nav>}
        <Detail key={item.key} item={item} open={(x) => push({ ...x, key: crypto.randomUUID() })} live={{ figma: () => ask(tab, 'figma', { ref: item.data.ref, sel: item.data.sel }), record: item.data.trigger === 'load' || item.data.trigger === 'view' ? () => reloadAndRecord({ sel: item.data.sel }) : () => record({ ref: item.data.ref, sel: item.data.sel }), update: (c) => change(item.key, (x) => ({ ...x, ...c })) }} side={item.data.sel && <div class="end"><Button quiet icon="locate" onClick={() => ask(tab, 'show', { ref: item.data.ref, sel: item.data.sel, name: item.name }).catch((e) => say(e.message))}>Show it on the page</Button></div>} />
      </> : view === 'saved' ? <Saved lib={lib} openLibrary={openLibrary} say={say} /> : state.is === 'closed' ? <Empty title="This page is closed to extensions">{CLOSED}</Empty> : state.is === 'reading' ? <Reading /> : state.is === 'error' && !sheet ? <Empty title="The page could not be read" action={<Button onClick={() => read()}>Try again</Button>}>{state.text}</Empty> : !sheet ? <Empty title="Read this page" action={<Button onClick={() => read()}>Read this page</Button>}>Get its colours, type, motion and sections in one go. Pointing at things works right away.</Empty>
        : view === 'style' ? <div class="detail"><header class="tag tag-style"><span class="hole" aria-hidden="true" /><p class="tag-sure">The style of</p><h1>{sheet.site}</h1><p class="tag-says">{sheet.summary.replace(/ \(#[0-9a-f]+\)/g, '')}</p></header><StyleTake sheet={sheet} /><StyleFacts sheet={sheet} live /></div>
        : view === 'motion' ? <Motion sheet={sheet} open={(m) => push({ ...asMotion(m, from), key: crypto.randomUUID() })} />
        : <Parts sheet={sheet} open={openPart} push={(x) => push({ ...x, key: crypto.randomUUID() })} from={from} show={(x) => ask(tab, 'show', { ref: x.ref, sel: x.sel, name: x.name }).catch((e) => say(e.message))} />}
    </main>
    {subject && <footer class="save">{subject.saved ? <><span class="saved"><Icon name="check" />Saved</span><Button onClick={() => openLibrary(subject.saved)}>Open in library</Button></> : <><FolderPick folders={lib.folders} value={folder} onChange={setFolder} /><Button primary icon="bookmark" disabled={busy || (item?.kind === 'part' && !item.data.lifted && !item.data.liftError)} onClick={() => (item ? keep(item) : keepStyle())}>Save</Button></>}</footer>}
    {toast && <div class="toast" role="status">{toast.text}{toast.undo && <button type="button" onClick={() => { toast.undo(); setToast(null); }}>Undo</button>}</div>}
  </>;
}
const Empty = ({ title, children, action }) => <div class="empty"><h2>{title}</h2><p>{children}</p>{action}</div>;
const Reading = () => <div class="reading" role="status" aria-label="Reading the page"><p>Reading the page. It scrolls once so lazy parts load.</p>{[150, 220, 180].map((h, i) => <i key={i} style={{ height: `${h}px` }} />)}</div>;

const GROUPS = [['Entrances', (m) => /load|view|state/.test(m.trigger)], ['Loops', (m) => m.trigger === 'loop'], ['Follows the scroll', (m) => m.trigger === 'scroll'], ['Hover', (m) => m.trigger === 'hover']];
function Motion({ sheet, open }) {
  if (!sheet.motion.length) return <Empty title="Nothing seems to move here">Some motion only shows up when you use the page. Press “Record motion”, click the thing that moves, then use it.</Empty>;
  return <div class="detail">{GROUPS.map(([name, f]) => [name, sheet.motion.filter(f)]).filter((g) => g[1].length).map(([name, list]) => <Tray key={name} title={name} aside={<span class="count">{list.length}</span>} flush><ul class="rows">{list.map((m, i) => <li key={i}><button type="button" class="row" onClick={() => open(m)}><MotionStage m={m} /><span class="row-text"><b>{m.name}</b><small>{small(m)}</small></span>{m.uses > 1 && <span class="row-side">{m.uses}×</span>}<Icon name="chevron" size={14} /></button></li>)}</ul></Tray>)}</div>;
}
function Parts({ sheet, open, push, from, show }) {
  const total = sheet.sections.reduce((a, s) => a + s.h, 0) || 1;
  return <div class="detail">
    {sheet.sections.length > 0 && <Tray title="Sections, top to bottom" flush><ul class="rows map">{sheet.sections.map((s, i) => <li key={i} class="map-row"><button type="button" class="row" onClick={() => open(s)}><i class="map-bar" style={{ height: `${Math.max(10, Math.min(56, (s.h / total) * 420))}px`, '--c': s.bg }} /><span class="row-text"><b>{s.id === 'section' && s.title ? s.title : s.name}</b><small>{s.id === 'section' ? `Section, ${s.h}px tall` : s.title || `${s.h}px tall`}</small></span></button><IconButton icon="locate" label={`Show ${s.name} on the page`} onClick={() => show(s)} /></li>)}</ul></Tray>}
    {sheet.looks.length > 0 && <Tray title="Backgrounds and effects" flush><ul class="rows">{sheet.looks.map((l, i) => <li key={i}><button type="button" class="row" onClick={() => push(asLook(l, from))}><LookSample l={l} /><span class="row-text"><b>{l.name}</b><small>{l.why?.[0]}</small></span>{l.uses > 1 && <span class="row-side">{l.uses}×</span>}<Icon name="chevron" size={14} /></button></li>)}</ul></Tray>}
    {sheet.icons.some((i) => i.markup) && <Tray title="Icons and logos" aside={<span class="count">{sheet.icons.length}</span>}><div class="icon-grid">{sheet.icons.filter((i) => i.markup).slice(0, 72).map((i) => <button key={i.key + i.ref} type="button" title={i.hint || 'Name this icon'} onClick={() => push(asIcon(i, from))}><IconArt i={i} /></button>)}</div></Tray>}
    {sheet.images.length > 0 && <Tray title="Pictures" aside={<span class="count">{sheet.images.length}</span>}><div class="pic-grid">{sheet.images.slice(0, 24).map((p, i) => <button key={i} type="button" title={`${p.name}, ${p.w} × ${p.h}`} onClick={() => open(p)}>{p.kind === 'video' ? <span>Video</span> : <img src={p.src} alt={p.alt} loading="lazy" />}</button>)}</div></Tray>}
  </div>;
}
function Saved({ lib, openLibrary: go, say }) {
  if (!lib.items.length) return <Empty title="Nothing saved yet">Point at something you like and press Save. It keeps the name, the picture, the code and the link, so you never have to hunt for the site again.</Empty>;
  return <div class="detail">{lib.folders.length > 0 && <Tray title="Folders" flush><ul class="rows">{lib.folders.map((f) => <li key={f.id}><button type="button" class="row" onClick={() => go(`folder=${f.id}`)}><Icon name="folder" /><span class="row-text"><b>{f.name}</b></span><span class="row-side">{lib.items.filter((i) => i.folder === f.id).length}</span><Icon name="chevron" size={14} /></button></li>)}</ul></Tray>}
    <Tray title="Newest" flush><ul class="rows">{lib.items.slice(0, 30).map((i) => <li key={i.id} class="map-row"><button type="button" class="row" onClick={() => go(i.id)}><Thumb i={i} /><span class="row-text"><b>{i.name}</b><small>{i.host}, {ago(i.created).toLowerCase()}</small></span></button><IconButton icon="trash" label={`Delete ${i.name}`} onClick={async () => { const old = await remove(i.id); say(`${i.name} deleted.`, () => putBack(old)); }} /></li>)}</ul></Tray><div class="end"><Button onClick={() => go()}>Open the library</Button></div></div>;
}
const Thumb = ({ i }) => (i.kind === 'icon' ? <span class="mini"><IconArt i={i.data} size={20} /></span> : i.kind === 'look' ? <LookSample l={i.data} /> : i.thumb ? <img class="mini" src={i.thumb} alt="" /> : <span class="mini" />);
boot().finally(() => render(<App />, document.getElementById('app')));
