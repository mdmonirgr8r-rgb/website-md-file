// Finds which free icon set a drawing comes from, or which free icons look closest to it.
import { inkMap, likeness, soften, unpack, SIDE } from '../shared/looks.js';
import { hash8, iconKey } from '../shared/iconkey.js';
const grab = async (f, as = 'json') => (await fetch(chrome.runtime.getURL(`data/${f}`)))[as]();
let sets, looks;
const loadSets = () => (sets ??= grab('icons.json').then((d) => d.sets.map((s) => ({ ...s, names: s.names.split('|'), index: new Map(Array.from({ length: s.keys.length / 8 }, (_, i) => [s.keys.slice(i * 8, i * 8 + 8), i])) }))));
const loadLooks = () => (looks ??= Promise.all([grab('looks.bin', 'arrayBuffer'), grab('looks.json')]).then(([b, n]) => { const bytes = new Uint8Array(b), size = (SIDE * SIDE) / 2; return n.split('|').map((x, i) => { const [set, ...name] = x.split(':'); return { set: +set, name: name.join(':'), v: soften(unpack(bytes, i * size)) }; }); }));
const words = (n) => n.replace(/\s*\(.*\)$/, '').replace(/^bx[sl]?-/, '').replace(/-(fill|line|outline|sharp|bold|thin|light|regular|duotone|filled)$/, '').replace(/-/g, ' ');
const camel = (n) => n.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
export function importLine(m) {
  if (!m?.name) return null;
  const base = m.name.replace(/\s*\(.*\)$/, '');
  if (m.set === 'Lucide') return { install: 'npm install lucide-react', code: `import { ${camel(base)} } from "lucide-react";\n\n<${camel(base)} size={24} />` };
  if (m.set === 'Tabler') return { install: 'npm install @tabler/icons-react', code: `import { Icon${camel(base)} } from "@tabler/icons-react";\n\n<Icon${camel(base)} size={24} />` };
  if (m.set === 'Phosphor') { const w = base.match(/-(bold|thin|light|fill|duotone)$/)?.[1], n = camel(base.replace(/-(bold|thin|light|fill|duotone)$/, '')); return { install: 'npm install @phosphor-icons/react', code: `import { ${n}Icon } from "@phosphor-icons/react";\n\n<${n}Icon size={24}${w ? ` weight="${w}"` : ''} />` }; }
  if (m.set === 'Heroicons') { const s = m.name.match(/\((\w+) (\d+)/); return { install: 'npm install @heroicons/react', code: `import { ${camel(base)}Icon } from "@heroicons/react/${s?.[2] || 24}/${s?.[1] || 'outline'}";\n\n<${camel(base)}Icon width={24} />` }; }
  return null;
}
async function silhouette(markup, colour) {
  let svg = markup.replace(/\sdata-(fill|stroke)="[^"]*"/g, '').replace(/currentColor/gi, '#000').replace(/<svg\b([^>]*)>/, (_, a) => { const box = /viewBox/i.test(a) ? '' : ` viewBox="0 0 ${parseFloat(a.match(/\bwidth="([\d.]+)/)?.[1]) || 24} ${parseFloat(a.match(/\bheight="([\d.]+)/)?.[1]) || 24}"`; return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"${box}${a.replace(/\s(width|height|xmlns|style|class)="[^"]*"/g, '')}>`; });
  const img = new Image(); img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`; try { await img.decode(); } catch { return null; }
  const c = new OffscreenCanvas(96, 96), x = c.getContext('2d'); x.drawImage(img, 0, 0, 96, 96); const m = inkMap(x.getImageData(0, 0, 96, 96).data, 96, 96); return m && soften(m);
}
const cache = new Map();
export async function lookup({ markup, key, logo }) {
  if (!markup) return { exact: [], close: [] }; const k = key || iconKey(markup) || hash8(markup); if (cache.has(k)) return cache.get(k);
  const all = await loadSets(), exact = [];
  for (const s of all) { const i = s.index.get(k); if (i != null) exact.push({ set: s.name, name: s.names[i], words: words(s.names[i]), licence: s.licence, url: s.url, brand: !!s.brand }); }
  let close = [];
  if (!exact.length && !logo) { const v = await silhouette(markup); if (v) { const list = await loadLooks(); const seen = new Set(); close = list.map((l) => ({ l, s: likeness(v, l.v) })).sort((a, b) => b.s - a.s).slice(0, 40).filter(({ l, s }) => { const w = words(l.name); if (s < 0.62 || seen.has(w)) return false; seen.add(w); return true; }).slice(0, 4).map(({ l, s }) => ({ set: all[l.set].name, name: l.name, words: words(l.name), licence: all[l.set].licence, url: all[l.set].url, score: Math.round(s * 100) })); } }
  const out = { exact, close }; cache.set(k, out); return out;
}
export const iconTitle = (icon, r) => { const w = r?.exact[0]?.words || (r?.close[0]?.score >= 80 ? r.close[0].words : '') || icon.hint?.replace(/^.*: |[“”]/g, '') || r?.close[0]?.words; return w ? `${w[0].toUpperCase()}${w.slice(1)} ${icon.logo || r?.exact[0]?.brand ? 'logo' : 'icon'}` : 'Custom icon'; };
