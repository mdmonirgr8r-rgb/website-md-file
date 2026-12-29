import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { forPart } from '../shared/targets.js';
import { Tabs } from './kit.jsx';
import { filesOf } from './test-make.js';
// The copied part, running on its own in a sealed frame. If it looks right here, it will look right on your site.
export function LivePreview({ item }) {
  const box = useRef(null), [view, setView] = useState('wide'), [w, setW] = useState(0), [h, setH] = useState(0), part = item.data.lifted, files = useMemo(() => filesOf(item).catch(() => ({})), [item.film]);
  useEffect(() => { const o = new ResizeObserver(([e]) => setW(e.contentRect.width)); o.observe(box.current); return () => o.disconnect(); }, []);
  const width = view === 'phone' ? 390 : Math.max(w, part.size[0]), k = w ? Math.min(1, w / width) : 1;
  // A small part still gets the full screen width around it, because its rules for screen size were made for that.
  const screen = view === 'phone' ? 390 : Math.max(width, part.view?.[0] || 0);
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>html,body{margin:0}body{display:grid;align-content:center}</style></head><body>${forPart({ ...item, ...item.data }, part, 'html', { keep: true }).code}<script>const tell=()=>parent.postMessage({h:Math.ceil(document.body.getBoundingClientRect().height)},'*');new ResizeObserver(tell).observe(document.body);tell()</script></body></html>`;
  useEffect(() => { const f = box.current?.querySelector('iframe'); const on = async (e) => { if (e.source !== f?.contentWindow) return; if (e.data?.ready) f.contentWindow?.postMessage({ html, files: await files }, '*'); if (e.data?.h) setH(Math.min(4000, e.data.h)); }; addEventListener('message', on); return () => removeEventListener('message', on); }, [view, html, w > 0]);
  return <div class="live"><div class="live-top"><Tabs items={[['wide', 'Desktop'], ['phone', 'Phone']]} value={view} onChange={setView} label="Preview width" /><span>{width === 390 ? '390px wide' : `${Math.round(width)}px wide, shown at ${Math.round(k * 100)}%`}</span></div>
    <div class="live-box" ref={box} style={{ height: `${Math.max(60, (h || part.size[1]) * k)}px` }}>{w > 0 && <iframe key={view} title="Live preview" src="preview.html" style={{ width: `${screen}px`, height: `${Math.max(60, h || part.size[1])}px`, transform: `scale(${k})`, marginLeft: view === 'phone' ? `${Math.max(0, (w - width * k) / 2)}px` : `${((width - screen) / 2) * k}px` }} />}</div></div>;
}
