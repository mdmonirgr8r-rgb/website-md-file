import { useEffect, useRef, useState } from 'preact/hooks';
import arrowLeft from 'lucide-static/icons/arrow-left.svg'; import bookmark from 'lucide-static/icons/bookmark.svg'; import check from 'lucide-static/icons/check.svg'; import chevron from 'lucide-static/icons/chevron-right.svg'; import record from 'lucide-static/icons/circle-dot.svg'; import copyI from 'lucide-static/icons/copy.svg'; import point from 'lucide-static/icons/crosshair.svg'; import download from 'lucide-static/icons/download.svg'; import external from 'lucide-static/icons/external-link.svg'; import folderPlus from 'lucide-static/icons/folder-plus.svg'; import folder from 'lucide-static/icons/folder.svg'; import library from 'lucide-static/icons/library.svg'; import locate from 'lucide-static/icons/locate.svg'; import monitor from 'lucide-static/icons/monitor.svg'; import pencil from 'lucide-static/icons/pencil.svg'; import play from 'lucide-static/icons/play.svg'; import rotate from 'lucide-static/icons/rotate-cw.svg'; import search from 'lucide-static/icons/search.svg'; import phone from 'lucide-static/icons/smartphone.svg'; import trash from 'lucide-static/icons/trash-2.svg'; import upload from 'lucide-static/icons/upload.svg'; import xI from 'lucide-static/icons/x.svg';

const SVG = { back: arrowLeft, bookmark, check, chevron, record, copy: copyI, point, download, external, folderPlus, folder, library, locate, monitor, pencil, play, rotate, search, phone, trash, upload, x: xI };
const bare = Object.fromEntries(Object.entries(SVG).map(([k, v]) => [k, v.slice(v.indexOf('<svg')).replace(/class="[^"]*"/, '')]));
export const Icon = ({ name, size = 16 }) => <span class="icon" style={{ '--size': `${size}px` }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: bare[name] }} />;

export const Button = ({ icon, primary, quiet, small, children, class: c = '', ...rest }) => <button type="button" class={`btn${primary ? ' btn-main' : ''}${quiet ? ' btn-quiet' : ''}${small ? ' btn-small' : ''} ${c}`} {...rest}>{icon && <Icon name={icon} size={small ? 14 : 16} />}{children && <span>{children}</span>}</button>;
export const IconButton = ({ icon, label, ...rest }) => <button type="button" class="btn-icon" aria-label={label} title={label} {...rest}><Icon name={icon} /></button>;

// One choice out of a few. Arrow keys move, like native tabs.
export function Tabs({ items, value, onChange, label, wrap }) {
  const ref = useRef(null), move = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = items.findIndex((x) => x[0] === value), n = items[(i + d + items.length) % items.length]; onChange(n[0]); requestAnimationFrame(() => ref.current?.querySelector('[aria-selected=true]')?.focus()); };
  return <div class={wrap ? 'chips' : 'tabs'} role="tablist" aria-label={label} ref={ref} onKeyDown={move}>{items.map(([id, name, count]) => <button key={id} type="button" role="tab" aria-selected={id === value} tabIndex={id === value ? 0 : -1} onClick={() => onChange(id)}>{name}{count > 0 && <em>{count}</em>}</button>)}</div>;
}
export const Tray = ({ title, aside, children, flush }) => <section class="tray"><header><h2>{title}</h2>{aside && <div class="aside">{aside}</div>}</header><div class={`well${flush ? ' well-flush' : ''}`}>{children}</div></section>;

export async function copyText(text) { try { await navigator.clipboard.writeText(text); return true; } catch { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok; } }
export function CopyButton({ text, children = 'Copy', primary, small, onCopied, ...rest }) {
  const [done, set] = useState(false), t = useRef(); useEffect(() => () => clearTimeout(t.current), []);
  return <Button icon={done ? 'check' : 'copy'} primary={primary} small={small} {...rest} onClick={async () => { const value = typeof text === 'function' ? await text() : text; if (value && (await copyText(value))) { set(true); onCopied?.(); clearTimeout(t.current); t.current = setTimeout(() => set(false), 1400); } }}>{done ? 'Copied' : children}</Button>;
}
export function saveFile(name, text, type = 'text/plain') { const a = document.createElement('a'), blob = text instanceof Blob ? text : new Blob([text], { type }); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
export const Code = ({ text, max = 320 }) => <pre class="code" tabIndex={0} style={{ maxHeight: `${max}px` }}><code>{text.length > 60000 ? `${text.slice(0, 60000)}\n\n… ${(text.length - 60000).toLocaleString('en-US')} more characters. Copy or download to get all of it.` : text}</code></pre>;
export const Swatch = ({ colour, size = 28 }) => <span class="swatch" style={{ '--c': colour, width: `${size}px`, height: `${size}px` }} />;
export const Note = ({ children, tone }) => <p class={`note${tone ? ` note-${tone}` : ''}`}>{children}</p>;
export const host = (u) => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return ''; } };
export const favicon = (u, size = 32) => { const x = new URL(chrome.runtime.getURL('/_favicon/')); x.searchParams.set('pageUrl', u); x.searchParams.set('size', size); return x.href; };
export const ago = (t) => { const d = (Date.now() - t) / 864e5; return d < 1 && new Date(t).getDate() === new Date().getDate() ? 'Today' : d < 2 ? 'Yesterday' : new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(d > 300 && { year: 'numeric' }) }); };
