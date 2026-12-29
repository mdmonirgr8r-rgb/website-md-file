// The library. Everything stays in this browser.
const DB = 'whatsit', bell = new BroadcastChannel('whatsit');
let opening;
const open = () => (opening ??= new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('items', { keyPath: 'id' }); d.createObjectStore('folders', { keyPath: 'id' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
const wait = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function tx(names, mode, work) { const d = await open(), t = d.transaction(names, mode), out = await work(t); await new Promise((ok, no) => { if (mode === 'readonly') return ok(); t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error || new Error('The browser refused to save. The disk may be full.')); }); return out; }
const listeners = new Set(), ring = () => { listeners.forEach((f) => f()); bell.postMessage(1); };
bell.onmessage = () => listeners.forEach((f) => f());
export const onChange = (f) => { listeners.add(f); return () => listeners.delete(f); };
const id = () => crypto.randomUUID();

export const all = async () => (await tx(['items'], 'readonly', (t) => wait(t.objectStore('items').getAll()))).sort((a, b) => b.created - a.created);
export const folders = async () => (await tx(['folders'], 'readonly', (t) => wait(t.objectStore('folders').getAll()))).sort((a, b) => a.name.localeCompare(b.name));
export async function save(item) { const full = { id: id(), created: Date.now(), folder: '', tags: [], note: '', ...item }; await tx(['items'], 'readwrite', (t) => t.objectStore('items').put(full)); ring(); return full; }
export async function patch(key, change) { const r = await tx(['items'], 'readwrite', async (t) => { const s = t.objectStore('items'), old = await wait(s.get(key)); if (!old) return null; const now = { ...old, ...change }; s.put(now); return now; }); ring(); return r; }
export async function remove(key) { const old = await tx(['items'], 'readwrite', async (t) => { const s = t.objectStore('items'), o = await wait(s.get(key)); s.delete(key); return o; }); ring(); return old; }
export async function putBack(item) { await tx(['items'], 'readwrite', (t) => t.objectStore('items').put(item)); ring(); }
export async function addFolder(name) { const clean = name.trim().slice(0, 60); if (!clean) return null; const same = (await folders()).find((f) => f.name.toLowerCase() === clean.toLowerCase()); if (same) return same; const f = { id: id(), name: clean, created: Date.now() }; await tx(['folders'], 'readwrite', (t) => t.objectStore('folders').put(f)); ring(); return f; }
export async function renameFolder(key, name) { if (!name.trim()) return; await tx(['folders'], 'readwrite', async (t) => { const s = t.objectStore('folders'), f = await wait(s.get(key)); if (f) s.put({ ...f, name: name.trim().slice(0, 60) }); }); ring(); }
// Deleting a folder keeps what was in it.
export async function removeFolder(key) { await tx(['items', 'folders'], 'readwrite', async (t) => { t.objectStore('folders').delete(key); const s = t.objectStore('items'); for (const i of await wait(s.getAll())) if (i.folder === key) s.put({ ...i, folder: '' }); }); ring(); }
export const exportAll = async () => JSON.stringify({ app: 'whatsit', version: 1, exported: new Date().toISOString(), folders: await folders(), items: await all() });
export async function importAll(text) {
  let d; try { d = JSON.parse(text); } catch { throw new Error('That file is not a Whatsit backup.'); }
  if (d?.app !== 'whatsit' || !Array.isArray(d.items)) throw new Error('That file is not a Whatsit backup.');
  const good = d.items.filter((i) => i && typeof i.id === 'string' && typeof i.name === 'string' && i.kind && i.data);
  await tx(['items', 'folders'], 'readwrite', (t) => { for (const f of d.folders || []) if (f?.id && typeof f.name === 'string') t.objectStore('folders').put({ id: f.id, name: f.name, created: f.created || Date.now() }); for (const i of good) t.objectStore('items').put(i); }); ring(); return good.length;
}
