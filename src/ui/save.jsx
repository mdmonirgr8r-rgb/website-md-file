import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Button, Icon } from './kit.jsx';
import { addFolder } from './store.js';
// A folder menu that can also make a folder.
export function FolderPick({ folders, value, onChange, label = 'Folder' }) {
  const [making, setMaking] = useState(false), input = useRef(null); useLayoutEffect(() => { if (making) input.current?.focus(); }, [making]);
  const make = async () => { const f = await addFolder(input.current?.value || ''); setMaking(false); if (f) onChange(f.id); };
  if (making) return <form class="folder-new" onSubmit={(e) => { e.preventDefault(); make(); }}><input ref={input} aria-label="New folder name" placeholder="Folder name" maxLength={60} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setMaking(false); } }} /><Button small type="submit" onClick={make}>Add</Button></form>;
  return <label class="folder-pick"><Icon name="folder" /><select aria-label={label} value={value} onChange={(e) => { if (e.currentTarget.value === '+') { e.currentTarget.value = value; setMaking(true); } else onChange(e.currentTarget.value); }}><option value="">No folder</option>{folders.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}<option value="+">New folder…</option></select></label>;
}
