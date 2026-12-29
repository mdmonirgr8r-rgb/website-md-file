import { render } from 'preact';
import { useEffect, useMemo, useRef, useState, useLayoutEffect } from 'preact/hooks';
import { ago, Button, favicon, Icon, IconButton, Tabs, Tray, saveFile } from '../ui/kit.jsx';
import { Detail, IconArt, LookSample } from '../ui/detail.jsx';
import { MotionStage } from '../ui/motion-stage.jsx';
import { StyleFacts, StyleTake } from '../ui/style-view.jsx';
import { LivePreview } from '../ui/preview.jsx';
import { FolderPick } from '../ui/save.jsx';
import { boot, useLibrary } from '../ui/library-hook.js';
import { addFolder, exportAll, importAll, patch, putBack, remove, removeFolder, renameFolder } from '../ui/store.js';

const KINDS = [['', 'Everything'], ['style', 'Styles'], ['part', 'Parts'], ['motion', 'Motion'], ['look', 'Looks'], ['icon', 'Icons']];
const hash = () => decodeURIComponent(location.hash.slice(1));
const words = (i) => [i.name, i.partName, ...(i.aka || []), i.says, i.find, i.host, i.title, i.note, ...(i.tags || []), ...(i.kind === 'part' ? [...(i.data.found || []), ...(i.data.motion || [])].map((x) => x.name) : [])].filter(Boolean).join(' ').toLowerCase();

function App() {
  const lib = useLibrary(), [at, setAt] = useState(hash()), [kind, setKind] = useState(''), [q, setQ] = useState(''), [toast, setToast] = useState(null), timer = useRef(), file = useRef(), find = useRef(), back = useRef(0);
  useEffect(() => { const on = () => setAt(hash()); addEventListener('hashchange', on); return () => removeEventListener('hashchange', on); }, []);
  const item = lib.items.find((i) => i.id === at), folder = at.startsWith('folder=') ? at.slice(7) : at === 'loose' ? '-' : '', folderName = lib.folders.find((f) => f.id === folder)?.name;
  const say = (text, undo) => { setToast({ text, undo }); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(null), undo ? 7000 : 3200); };
  const go = (to) => { if (!item) back.current = scrollY; location.hash = to; };
  useEffect(() => { scrollTo(0, item ? 0 : back.current); document.title = item ? `${item.name}, Whatsit` : 'Whatsit library'; }, [item?.id]);
  useEffect(() => { const k = (e) => { if (e.key === 'Escape' && item) history.length > 1 ? history.back() : go(''); if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { e.preventDefault(); find.current?.focus(); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [item?.id]);
  const inFolder = useMemo(() => lib.items.filter((i) => (folder === '-' ? !i.folder : !folder || i.folder === folder)), [lib, folder]);
  const list = useMemo(() => { const w = q.toLowerCase().split(/\s+/).filter(Boolean); return inFolder.filter((i) => (!kind || i.kind === kind) && (!w.length || w.every((x) => words(i).includes(x)))); }, [inFolder, kind, q]);
  const drop = async (i) => { const old = await remove(i.id); if (item) go(i.folder ? `folder=${i.folder}` : ''); say(`${i.name} deleted.`, () => putBack(old)); };
  const count = (f) => lib.items.filter((i) => i.folder === f).length;
  const catcher = (to) => ({ onDragOver: (e) => { e.preventDefault(); e.currentTarget.classList.add('drop'); }, onDragLeave: (e) => e.currentTarget.classList.remove('drop'), onDrop: async (e) => { e.preventDefault(); e.currentTarget.classList.remove('drop'); const id = e.dataTransfer.getData('text/whatsit'); if (id) { await patch(id, { folder: to }); say(to ? `Moved to ${lib.folders.find((f) => f.id === to)?.name}.` : 'Taken out of its folder.'); } } });

  return <div class="shell">
    <aside class="side">
      <a class="brand" href="#"><img src="icons/48.png" width="26" height="26" alt="" />Whatsit</a>
      <label class="search"><Icon name="search" /><input ref={find} type="search" placeholder="Search names, sites, notes" aria-label="Search your library" value={q} onInput={(e) => { setQ(e.currentTarget.value); if (item) go(''); }} /></label>
      <nav aria-label="Folders"><a href="#" aria-current={!folder && !item ? 'page' : undefined}><Icon name="library" /><span>Everything</span><em>{lib.items.length}</em></a>
        {lib.folders.map((f) => <Folder key={f.id} f={f} n={count(f.id)} on={folder === f.id} catcher={catcher(f.id)} />)}
        {lib.folders.length > 0 && <a href="#loose" aria-current={folder === '-' ? 'page' : undefined} {...catcher('')}><Icon name="folder" /><span>No folder</span><em>{count('')}</em></a>}</nav>
      <NewFolder />
      <div class="side-end"><p>Everything is kept in this browser only.</p><div><Button small icon="download" onClick={async () => { saveFile(`whatsit-${new Date().toISOString().slice(0, 10)}.json`, await exportAll(), 'application/json'); }}>Back up</Button><Button small icon="upload" onClick={() => file.current.click()}>Restore</Button><input ref={file} type="file" accept="application/json,.json" hidden onChange={async (e) => { const f = e.currentTarget.files[0]; e.currentTarget.value = ''; if (!f) return; try { const n = await importAll(await f.text()); say(`${n} ${n === 1 ? 'thing' : 'things'} restored.`); } catch (x) { say(x.message); } }} /></div></div>
    </aside>
    <main>{!lib.ready ? null : item ? <Item key={item.id} item={item} lib={lib} go={go} drop={drop} /> : <>
      <div class="head"><h1>{folderName || (folder === '-' ? 'No folder' : 'Everything')}</h1>{inFolder.length > 0 && <Tabs items={KINDS.filter(([k]) => !k || inFolder.some((i) => i.kind === k)).map(([k, n]) => [k, n, k ? inFolder.filter((i) => i.kind === k).length : 0])} value={kind} onChange={setKind} label="Kind" />}</div>
      {list.length ? <ul class="grid">{list.map((i) => <Card key={i.id} i={i} />)}</ul> : <div class="empty"><h2>{q ? `Nothing matches “${q}”` : lib.items.length ? 'This folder is empty' : 'Nothing saved yet'}</h2><p>{q ? 'Try the name of a site, or a word like “card” or “fade”.' : lib.items.length ? 'Drag something here from Everything.' : 'Open any website, click the Whatsit icon and point at something you like. Press Save and it will show up here.'}</p></div>}
    </>}</main>
    {toast && <div class="toast" role="status">{toast.text}{toast.undo && <button type="button" onClick={() => { toast.undo(); setToast(null); }}>Undo</button>}</div>}
  </div>;
}
function Folder({ f, n, on, catcher }) {
  const [edit, set] = useState(false), input = useRef(); useLayoutEffect(() => { if (edit) input.current?.select(); }, [edit]);
  const done = async () => { if (!edit) return; set(false); await renameFolder(f.id, input.current.value); };
  if (edit) return <form class="folder-new" onSubmit={(e) => { e.preventDefault(); done(); }}><input ref={input} defaultValue={f.name} aria-label="Folder name" maxLength={60} onBlur={done} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); set(false); } }} /></form>;
  return <div class="folder"><a href={`#folder=${f.id}`} aria-current={on ? 'page' : undefined} {...catcher}><Icon name="folder" /><span>{f.name}</span><em>{n}</em></a>{on && <span class="folder-tools"><IconButton icon="pencil" label={`Rename ${f.name}`} onClick={() => set(true)} /><IconButton icon="trash" label={`Delete the folder ${f.name}. What is inside stays in Everything.`} onClick={async () => { await removeFolder(f.id); location.hash = ''; }} /></span>}</div>;
}
function NewFolder() { const [on, set] = useState(false), input = useRef(); useLayoutEffect(() => { if (on) input.current?.focus(); }, [on]); const add = async () => { const f = await addFolder(input.current.value); set(false); if (f) location.hash = `folder=${f.id}`; }; return on ? <form class="folder-new" onSubmit={(e) => { e.preventDefault(); add(); }}><input ref={input} aria-label="New folder name" placeholder="Folder name" maxLength={60} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); set(false); } }} /><Button small type="submit">Add</Button></form> : <button type="button" class="new" onClick={() => set(true)}><Icon name="folderPlus" />New folder</button>; }

function Card({ i }) {
  return <li class={`card card-${i.kind}`} draggable onDragStart={(e) => e.dataTransfer.setData('text/whatsit', i.id)}><a href={`#${i.id}`}>
    <span class="card-art">{i.kind === 'icon' ? <IconArt i={i.data} size={52} /> : i.kind === 'motion' ? <MotionStage m={i.data} /> : i.kind === 'look' ? <LookSample l={i.data} big /> : i.thumb ? <img src={i.thumb} alt="" loading="lazy" draggable={false} /> : i.kind === 'style' ? <span class="card-mix">{i.data.colours.slice(0, 6).map((c) => <i key={c.token} style={{ '--c': c.hex }} />)}</span> : null}</span>
    <span class="card-text"><b>{i.name}</b><small><img src={favicon(i.url)} width="14" height="14" alt="" />{i.host}</small></span></a></li>;
}

function Item({ item, lib, go, drop }) {
  const live = item.kind === 'part' && item.data.lifted, [show, setShow] = useState('live');
  const about = <Tray title="Your notes"><Notes item={item} /></Tray>;
  return <article>
    <div class="item-bar"><Button icon="back" quiet onClick={() => go(item.folder ? `folder=${item.folder}` : '')}>{lib.folders.find((f) => f.id === item.folder)?.name || 'Everything'}</Button><span class="grow" /><a class="btn" href={item.url} target="_blank" rel="noreferrer"><img src={favicon(item.url)} width="16" height="16" alt="" /><span>Open {item.host}</span><Icon name="external" size={14} /></a><FolderPick folders={lib.folders} value={item.folder} onChange={(f) => patch(item.id, { folder: f })} /><IconButton icon="trash" label="Delete" onClick={() => drop(item)} /></div>
    {item.kind === 'style' ? <div class="detail detail-wide"><div class="col"><header class="tag tag-style"><span class="hole" aria-hidden="true" /><p class="tag-sure">The style of</p><h1>{item.name}</h1><p class="tag-says">{item.says}</p></header>{item.thumb && <img class="shot" src={item.thumb} alt={`The page at ${item.host}`} />}<StyleFacts sheet={item.data} live />{about}</div><div class="col"><StyleTake sheet={item.data} tall /></div></div>
      : <Detail wide item={item} open={async (x) => { const { save } = await import('../ui/store.js'); const s = await save({ ...x, folder: item.folder }); go(s.id); }} live={{ update: (c) => patch(item.id, c), preview: live && <Tray title="How it looks on its own" aside={<Tabs items={[['live', 'Live'], ['none', 'Hide']]} value={show} onChange={setShow} label="Preview" />}>{show === 'live' ? <LivePreview item={item} /> : <p class="soft">Preview hidden.</p>}</Tray> }} side={about} />}
    <p class="saved-on">Saved {ago(item.created).toLowerCase()} from <a href={item.url} target="_blank" rel="noreferrer">{item.title || item.host}</a></p>
  </article>;
}
function Notes({ item }) {
  const [note, setNote] = useState(item.note || ''), [tags, setTags] = useState((item.tags || []).join(', ')), t = useRef(); const keep = (c) => { clearTimeout(t.current); t.current = setTimeout(() => patch(item.id, c), 400); };
  return <div class="notes"><label>Note<textarea rows={3} placeholder="Where would you use this?" value={note} onInput={(e) => { setNote(e.currentTarget.value); keep({ note: e.currentTarget.value }); }} /></label><label>Tags<input placeholder="hero, dark, client work" value={tags} onInput={(e) => { setTags(e.currentTarget.value); keep({ tags: e.currentTarget.value.split(',').map((x) => x.trim()).filter(Boolean) }); }} /></label></div>;
}
boot().finally(() => render(<App />, document.getElementById('app')));
