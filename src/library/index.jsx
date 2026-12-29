import { render } from 'preact';
import { useEffect, useMemo, useRef, useState, useLayoutEffect } from 'preact/hooks';
import { ago, Button, favicon, Icon, IconButton, Tabs, Toast, toast as say, Tray, saveFile, saveZip } from '../ui/kit.jsx';
import { Detail, IconArt, LookSample } from '../ui/detail.jsx';
import { clock } from '../ui/recording-view.jsx';
import { StyleFacts, StyleTake } from '../ui/style-view.jsx';
import { LivePreview } from '../ui/preview.jsx';
import { FolderPick } from '../ui/save.jsx';
import { folderPack, itemFiles, kebab } from '../ui/packs.js';
import { boot, useLibrary } from '../ui/library-hook.js';
import { addFolder, exportAll, importAll, patch, putBack, putFolderBack, remove, removeFolder, renameFolder, save, shelfOf, SHELVES } from '../ui/store.js';
import { searchMotions } from '../shared/motionkit.js';

const hash = () => decodeURIComponent(location.hash.slice(1));
const words = (i) => [i.name, i.partName, ...(i.aka || []), i.says, i.find, i.host, i.title, i.note, ...(i.tags || []), SHELVES.find((h) => h[0] === shelfOf(i))[1], ...(/part|recording/.test(i.kind) ? [...(i.data.found || []), ...(i.data.motion || [])].flatMap((x) => [x.name, ...(x.aka || [])]) : []), i.data.recording?.target.name].filter(Boolean).join(' ').toLowerCase();

const order = { new: (a, b) => b.created - a.created, old: (a, b) => a.created - b.created, name: (a, b) => a.name.localeCompare(b.name), site: (a, b) => a.host.localeCompare(b.host) || b.created - a.created };
const EMPTY = { site: ['No websites yet', 'Open a website and press the bookmark at the top of the Whatsit panel.'], section: ['No sections yet', 'Press Select element, choose Section on the page, click one and save it.'], component: ['No components yet', 'Press Select element, click a card or a button and save it.'], motion: ['No animations yet', 'Open the Motion tab on any website, press an animation and save it.'], recording: ['No recordings yet', 'Press Record motion in the Whatsit panel, choose an element, then use it. Your recording shows up here once you save it.'], style: ['No design systems yet', 'Open the Style tab on any website and press Save.'], extra: ['Nothing here yet', 'Gradients, glass, shadows and icons you save show up here.'] };

function App() {
  const lib = useLibrary(), [at, setAt] = useState(hash()), [sort, setSort] = useState('new'), [q, setQ] = useState(''), [packing, setPacking] = useState(false), file = useRef(), find = useRef(), back = useRef(0), came = useRef(null);
  useEffect(() => { const on = () => setAt(hash()); addEventListener('hashchange', on); return () => removeEventListener('hashchange', on); }, []);
  const item = lib.items.find((i) => i.id === at), folder = at.startsWith('folder=') ? at.slice(7) : at === 'loose' ? '-' : '', shelf = at.startsWith('shelf=') ? at.slice(6) : '', kind = SHELVES.find((s) => s[0] === shelf), title = lib.folders.find((f) => f.id === folder)?.name || (folder === '-' ? 'No folder' : kind?.[1]) || 'Everything';
  if (!item) came.current = at;
  const go = (to) => { if (!item) back.current = scrollY; location.hash = to; };
  useEffect(() => { scrollTo(0, item ? 0 : back.current); document.title = item ? `${item.name}, Whatsit` : 'Whatsit library'; }, [item?.id]);
  useEffect(() => { const k = (e) => { const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName); if (e.key === 'Escape' && item && !typing) go(came.current ?? ''); if (e.key === '/' && !typing) { e.preventDefault(); find.current?.focus(); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [item?.id]);
  const all = useMemo(() => lib.items.filter((i) => (folder ? (folder === '-' ? !i.folder : i.folder === folder) : !shelf || shelfOf(i) === shelf)), [lib, folder, shelf]);
  const list = useMemo(() => { const w = q.toLowerCase().split(/\s+/).filter(Boolean); return all.filter((i) => !w.length || w.every((x) => words(i).includes(x))).sort(order[sort]); }, [all, sort, q]);
  const types = useMemo(() => (q.trim().length > 2 ? searchMotions(q).all.slice(0, 4) : []), [q]);
  const drop = async (i) => { const old = await remove(i.id); if (item) go(came.current ?? (i.folder ? `folder=${i.folder}` : '')); say(`${i.name} deleted.`, () => putBack(old)); };
  const count = (f) => lib.items.filter((i) => i.folder === f).length;
  const catcher = (to) => ({ onDragOver: (e) => { e.preventDefault(); e.currentTarget.classList.add('drop'); }, onDragLeave: (e) => e.currentTarget.classList.remove('drop'), onDrop: async (e) => { e.preventDefault(); e.currentTarget.classList.remove('drop'); const id = e.dataTransfer.getData('text/whatsit'); if (id && (await patch(id, { folder: to }))) say(to ? `Moved to ${lib.folders.find((f) => f.id === to)?.name}.` : 'Taken out of its folder.'); } });
  const pack = async () => { setPacking(true); try { await saveZip(kebab(title), await folderPack(title, list, shelfOf)); } catch (e) { say(`The zip could not be made. ${e.message}`); } finally { setPacking(false); } };
  const none = q ? [`Nothing matches “${q}”`, 'Try the name of a site, or a word like “card” or “fade”.'] : !lib.items.length ? ['Nothing saved yet', 'Open any website, click the Whatsit icon and select something you like. Press Save and it will show up here.'] : EMPTY[shelf] || ['This folder is empty', 'Drag something here from Everything.'];

  return <div class={`shell ${item ? 'shell-item' : ''}`}>
    <aside class="side">
      <a class="brand" href="#"><img src="icons/48.png" width="26" height="26" alt="" />Whatsit</a>
      <label class="search"><Icon name="search" /><input ref={find} type="search" placeholder="Search your library" aria-label="Search your library" value={q} onInput={(e) => { setQ(e.currentTarget.value); if (item) go(''); }} /></label>
      <nav aria-label="Kinds"><a href="#" aria-current={!folder && !shelf && !item ? 'page' : undefined}><Icon name="library" /><span>Everything</span><em>{lib.items.length}</em></a>
        {SHELVES.map(([id, name, icon]) => <a key={id} href={`#shelf=${id}`} aria-current={shelf === id ? 'page' : undefined}><Icon name={icon} /><span>{name}</span><em>{lib.items.filter((i) => shelfOf(i) === id).length || ''}</em></a>)}</nav>
      <nav aria-label="Folders"><h2>Folders</h2>{lib.folders.map((f) => <Folder key={f.id} f={f} n={count(f.id)} on={folder === f.id} catcher={catcher(f.id)} />)}
        {lib.folders.length > 0 && <a href="#loose" aria-current={folder === '-' ? 'page' : undefined} {...catcher('')}><Icon name="folder" /><span>No folder</span><em>{count('')}</em></a>}<NewFolder /></nav>
      <div class="side-end"><p>Everything is kept in this browser only.</p><div><Button small icon="download" onClick={async () => { saveFile(`whatsit-${new Date().toISOString().slice(0, 10)}.json`, await exportAll()); }}>Back up</Button><Button small icon="upload" onClick={() => file.current.click()}>Restore</Button><input ref={file} type="file" accept="application/json,.json" hidden onChange={async (e) => { const f = e.currentTarget.files[0]; e.currentTarget.value = ''; if (!f) return; try { const n = await importAll(await f.text()); say(`${n} ${n === 1 ? 'thing' : 'things'} restored.`); } catch (x) { say(x.message); } }} /></div></div>
    </aside>
    <main>{!lib.ready ? null : item ? <Item key={item.id} item={item} lib={lib} go={go} drop={drop} came={came.current} /> : <>
      <div class="head"><h1>{title}</h1>{all.length > 0 && <div class="head-tools"><label class="sort">Sort by<select value={sort} onChange={(e) => setSort(e.currentTarget.value)}><option value="new">Newest</option><option value="old">Oldest</option><option value="name">Name</option><option value="site">Website</option></select></label><Button icon="archive" disabled={packing || !list.length} onClick={pack}>{packing ? 'Packing' : `Download ${list.length === all.length ? 'all' : list.length} as zip`}</Button></div>}</div>
      {list.length ? shelf === 'recording' ? <Recordings list={list} lib={lib} drop={drop} /> : <ul class="grid">{list.map((i) => <Card key={i.id} i={i} />)}</ul> : <div class="empty"><h2>{none[0]}</h2><p>{none[1]}</p></div>}
      {types.length > 0 && <section class="types"><h2>Motion types that match</h2><ul class="rows">{types.map((m) => <li key={m.id}><button type="button" class="row" onClick={async () => { const s = lib.items.find((i) => i.kind === 'motion' && i.data.source === 'Reference' && i.data.id === m.id) || (await save({ kind: 'motion', name: m.name, aka: m.aka, says: m.says, find: m.find, sure: 'sure', why: [], url: 'https://www.google.com/search?q=' + encodeURIComponent(m.find || m.name), title: 'Reference', host: 'reference', data: m })); setQ(''); go(s.id); }}><Icon name="motion" /><span class="row-text"><b>{m.name}</b><small>{m.says}</small></span><span class="row-side">Add to library</span></button></li>)}</ul></section>}
    </>}</main>
    <Toast />
  </div>;
}
// Recordings, with everything you need to tell them apart.
function Recordings({ list, lib, drop }) {
  return <div class="scroll-x rec-list"><table class="table"><thead><tr><th>Recording</th><th>Element</th><th>Motion</th><th>Length</th><th>Date</th><th>Notes</th><th><span class="off">Actions</span></th></tr></thead><tbody>{list.map((i) => { const r = i.data.recording; return <tr key={i.id} draggable onDragStart={(e) => e.dataTransfer.setData('text/whatsit', i.id)}>
    <td><a class="rec-name" href={`#${i.id}`}>{i.thumb ? <img src={i.thumb} alt="" /> : <span class="mini"><Icon name="film" /></span>}<span><b>{i.name}</b><small>{i.host}</small></span></a></td><td>{r.target.name}</td><td>{[...new Set(i.data.motion.map((m) => m.name))].slice(0, 2).join(', ') || 'Not named'}</td><td>{clock(r.full)}</td><td>{ago(i.created)}</td><td class="rec-note">{i.note || <span class="soft">None</span>}</td>
    <td><span class="rec-acts"><a class="btn btn-small" href={`#${i.id}`}><Icon name="play" size={14} /><span>Replay</span></a><IconButton icon="download" label="Download as zip" onClick={async () => saveZip(`${kebab(i.name)}-recording`, await itemFiles(i))} /><IconButton icon="trash" label="Delete" onClick={() => drop(i)} /></span></td></tr>; })}</tbody></table></div>;
}
function Folder({ f, n, on, catcher }) {
  const [edit, set] = useState(false), input = useRef(); useLayoutEffect(() => { if (edit) input.current?.select(); }, [edit]);
  const done = async () => { if (!edit) return; set(false); await renameFolder(f.id, input.current.value); };
  if (edit) return <form class="folder-new" onSubmit={(e) => { e.preventDefault(); done(); }}><input ref={input} defaultValue={f.name} aria-label="Folder name" maxLength={60} onBlur={done} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); set(false); } }} /></form>;
  return <div class="folder"><a href={`#folder=${f.id}`} aria-current={on ? 'page' : undefined} {...catcher}><Icon name="folder" /><span>{f.name}</span><em>{n}</em></a>{on && <span class="folder-tools"><IconButton icon="pencil" label="Rename folder" onClick={() => set(true)} /><IconButton icon="trash" label="Delete folder" onClick={async () => { const old = await removeFolder(f.id); location.hash = ''; say(`Folder ${f.name} deleted. What was inside is still in Everything.`, () => putFolderBack(old)); }} /></span>}</div>;
}
function NewFolder() { const [on, set] = useState(false), input = useRef(); useLayoutEffect(() => { if (on) input.current?.focus(); }, [on]); const add = async () => { const f = await addFolder(input.current.value); set(false); if (f) location.hash = `folder=${f.id}`; }; return on ? <form class="folder-new" onSubmit={(e) => { e.preventDefault(); add(); }}><input ref={input} aria-label="New folder name" placeholder="Folder name" maxLength={60} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); set(false); } }} /><Button small type="submit">Add</Button></form> : <button type="button" class="new" onClick={() => set(true)}><Icon name="folderPlus" />New folder</button>; }

function Card({ i }) {
  const shelf = SHELVES.find((h) => h[0] === shelfOf(i));
  return <li class={`card card-${i.kind}`} draggable onDragStart={(e) => e.dataTransfer.setData('text/whatsit', i.id)}><a href={`#${i.id}`}>
    <span class="card-art">{i.kind === 'icon' ? <IconArt i={i.data} size={52} /> : i.kind === 'look' ? <LookSample l={i.data} big /> : i.thumb ? <img src={i.thumb} alt="" loading="lazy" draggable={false} /> : i.kind === 'style' ? <span class="card-mix">{i.data.colours.slice(0, 6).map((c) => <i key={c.token} style={{ '--c': c.hex }} />)}</span> : <Icon name={shelf[2]} size={30} />}{i.kind === 'recording' && <span class="card-time">{clock(i.data.recording.full)}</span>}</span>
    <span class="card-text"><b>{i.name}</b><small>{i.host !== 'reference' && <img src={favicon(i.url)} width="14" height="14" alt="" />}{i.host === 'reference' ? 'Motion type' : i.host}</small></span></a></li>;
}
function Title({ item }) {
  const [edit, set] = useState(false), input = useRef(); useLayoutEffect(() => { if (edit) input.current?.select(); }, [edit]);
  const done = async () => { const name = input.current?.value.trim(); set(false); if (name && name !== item.name) { await patch(item.id, { name }); say('Renamed.'); } };
  return edit ? <form class="folder-new" onSubmit={(e) => { e.preventDefault(); done(); }}><input ref={input} defaultValue={item.name} aria-label="Name" maxLength={90} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); set(false); } }} /><Button small type="submit">Rename</Button></form> : <Button icon="pencil" onClick={() => set(true)}>Rename</Button>;
}
function Item({ item, lib, go, drop, came }) {
  // Back goes to where you came from. A direct link goes to the folder it lives in.
  const live = item.kind === 'part' && item.data.lifted, [show, setShow] = useState('live'), home = came ?? (item.folder ? `folder=${item.folder}` : ''), from = home.startsWith('shelf=') ? SHELVES.find((h) => h[0] === home.slice(6))?.[1] : home === 'loose' ? 'No folder' : lib.folders.find((f) => `folder=${f.id}` === home)?.name;
  const about = <Tray title="Your notes"><Notes item={item} /></Tray>;
  return <article>
    <div class="item-bar"><Button icon="back" quiet onClick={() => go(from ? home : '')}>{from || 'Everything'}</Button><span class="grow" />{item.host !== 'reference' && <a class="btn" href={item.url} target="_blank" rel="noreferrer"><img src={favicon(item.url)} width="16" height="16" alt="" /><span>Open {item.host}</span><Icon name="external" size={14} /></a>}<Title item={item} /><FolderPick folders={lib.folders} value={item.folder} onChange={async (f) => { await patch(item.id, { folder: f }); say(f ? 'Moved.' : 'Taken out of its folder.'); }} /><IconButton icon="download" label="Download as zip" onClick={async () => saveZip(kebab(item.name), await itemFiles(item))} /><IconButton icon="trash" label="Delete" onClick={() => drop(item)} /></div>
    {item.kind === 'style' ? <div class="detail detail-wide"><div class="col"><header class="tag tag-style"><span class="hole" aria-hidden="true" /><p class="tag-sure">The style of</p><h1>{item.name}</h1><p class="tag-says">{item.says}</p></header>{item.thumb && <img class="shot" src={item.thumb} alt={`The page at ${item.host}`} />}<StyleFacts sheet={item.data} live />{about}</div><div class="col"><StyleTake sheet={item.data} tall getShot={() => item.thumb} /></div></div>
      : <Detail wide item={item} open={async (x) => { const s = await save({ ...x, folder: item.folder }); say(`${s.name} saved as its own item.`); go(s.id); }} live={{ update: (c) => patch(item.id, c), preview: live && <Tray title="How it looks on its own" aside={<Tabs items={[['live', 'Live'], ['none', 'Hide']]} value={show} onChange={setShow} label="Preview" />}>{show === 'live' ? <LivePreview item={item} /> : <p class="soft">Preview hidden.</p>}</Tray> }} side={about} />}
    <p class="saved-on">Saved {ago(item.created).toLowerCase()}{item.host !== 'reference' && <> from <a href={item.url} target="_blank" rel="noreferrer">{item.title || item.host}</a></>}</p>
  </article>;
}
function Notes({ item }) {
  const [note, setNote] = useState(item.note || ''), [tags, setTags] = useState((item.tags || []).join(', ')), t = useRef(); const keep = (c) => { clearTimeout(t.current); t.current = setTimeout(() => patch(item.id, c), 400); };
  return <div class="notes"><label>Note<textarea rows={3} placeholder="Where would you use this?" value={note} onInput={(e) => { setNote(e.currentTarget.value); keep({ note: e.currentTarget.value }); }} /></label><label>Tags<input placeholder="hero, dark, client work" value={tags} onInput={(e) => { setTags(e.currentTarget.value); keep({ tags: e.currentTarget.value.split(',').map((x) => x.trim()).filter(Boolean) }); }} /></label></div>;
}
boot().finally(() => render(<App />, document.getElementById('app')));
