// Builds the offline lookup tables: icon names, icon silhouettes, colour names, Google Fonts list.
// Run once (npm run data); the results live in src/data and are committed.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { iconKey } from '../src/shared/iconkey.js';
import { pack } from '../src/shared/looks.js';

const require = createRequire(import.meta.url);
const nm = (p) => path.join('node_modules', p);
const OUT = 'src/data';
fs.mkdirSync(OUT, { recursive: true });

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.svg') ? [path.join(dir, e.name)] : []);

// Order matters: when two sets share a drawing, the first one is shown as the main match.
const SETS = [
  { name: 'Lucide', pkg: 'lucide', url: 'https://lucide.dev/icons/{name}', licence: 'ISC', dirs: [nm('lucide-static/icons')] },
  { name: 'Heroicons', pkg: '@heroicons/react', url: 'https://heroicons.com', licence: 'MIT', dirs: [nm('heroicons')], label: (f) => `${path.basename(f, '.svg')} (${f.split(path.sep).at(-2)} ${f.split(path.sep).at(-3)})` },
  { name: 'Phosphor', pkg: '@phosphor-icons/react', url: 'https://phosphoricons.com/?q={name}', licence: 'MIT', dirs: [nm('@phosphor-icons/core/assets')] },
  { name: 'Tabler', pkg: '@tabler/icons', url: 'https://tabler.io/icons/icon/{name}', licence: 'MIT', dirs: [nm('@tabler/icons/icons')], label: (f) => path.basename(f, '.svg') + (f.includes('filled') ? '-filled' : '') },
  { name: 'Feather', pkg: 'feather-icons', url: 'https://feathericons.com/?query={name}', licence: 'MIT', dirs: [nm('feather-icons/dist/icons')] },
  { name: 'Radix Icons', pkg: '@radix-ui/react-icons', url: 'https://www.radix-ui.com/icons', licence: 'MIT', radix: true },
  { name: 'Font Awesome', pkg: '@fortawesome/fontawesome-free', url: 'https://fontawesome.com/icons/{name}', licence: 'CC BY 4.0', dirs: [nm('@fortawesome/fontawesome-free/svgs'), nm('fa6/svgs'), nm('fa5/svgs')], label: (f) => `${path.basename(f, '.svg')} (${f.split(path.sep).at(-2)})` },
  { name: 'Material Icons', pkg: '@material-design-icons/svg', url: 'https://fonts.google.com/icons?icon.query={name}', licence: 'Apache 2.0', dirs: ['filled', 'outlined', 'round'].map((d) => nm(`@material-design-icons/svg/${d}`)), label: (f) => `${path.basename(f, '.svg')} (${f.split(path.sep).at(-2)})` },
  { name: 'Bootstrap Icons', pkg: 'bootstrap-icons', url: 'https://icons.getbootstrap.com/icons/{name}/', licence: 'MIT', dirs: [nm('bootstrap-icons/icons')] },
  { name: 'Remix Icon', pkg: 'remixicon', url: 'https://remixicon.com', licence: 'Remix Icon License', dirs: [nm('remixicon/icons')] },
  { name: 'Ionicons', pkg: 'ionicons', url: 'https://ionic.io/ionicons/{name}', licence: 'MIT', dirs: [nm('ionicons/dist/svg')] },
  { name: 'Octicons', pkg: '@primer/octicons', url: 'https://primer.style/octicons', licence: 'MIT', dirs: [nm('@primer/octicons/build/svg')], label: (f) => path.basename(f, '.svg').replace(/-(\d+)$/, ' ($1px)') },
  { name: 'Iconoir', pkg: 'iconoir', url: 'https://iconoir.com', licence: 'MIT', dirs: [nm('iconoir/icons')] },
  { name: 'Boxicons', pkg: 'boxicons', url: 'https://boxicons.com', licence: 'MIT', dirs: [nm('boxicons/svg')] },
  { name: 'Simple Icons', pkg: 'simple-icons', url: 'https://simpleicons.org/?q={name}', licence: 'CC0 (brand logos stay trademarks)', brand: true, dirs: [nm('simple-icons/icons')] },
];

// Radix ships React components, not SVG files. Pull the paths out of the built bundle.
function radixIcons() {
  const src = fs.readFileSync(nm('@radix-ui/react-icons/dist/react-icons.esm.js'), 'utf8');
  return [...src.matchAll(/(?:const|var|let)\s+(\w+Icon)\b[\s\S]*?(?=(?:const|var|let)\s+\w+Icon\b|export\s*\{|$)/g)].map(([block, name]) => {
    const ds = [...block.matchAll(/\bd:\s*"([^"]+)"/g)].map((m) => `<path d="${m[1]}">`).join('');
    return [name.replace(/Icon$/, '').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase(), ds];
  });
}

const tables = [], silhouettes = [];
let total = 0;
SETS.forEach((set, si) => {
  const seen = new Map();
  const items = set.radix ? radixIcons() : set.dirs.flatMap((d) => walk(d)).map((f) => [(set.label || ((x) => path.basename(x, '.svg')))(f), fs.readFileSync(f, 'utf8'), f]);
  for (const [name, svg, file] of items) {
    const key = iconKey(svg);
    if (!key || seen.has(key)) continue;
    seen.set(key, name);
    const outline = set.name === 'Lucide', solid = set.name === 'Phosphor' && file.includes(`${path.sep}fill${path.sep}`);
    if (outline || solid || set.brand) silhouettes.push({ set: si, name: name.replace(/-fill$/, ''), svg });
  }
  total += seen.size;
  tables.push({ name: set.name, pkg: set.pkg, url: set.url, licence: set.licence, brand: !!set.brand, keys: [...seen.keys()].join(''), names: [...seen.values()].join('|') });
  console.log(set.name.padEnd(16), seen.size);
});
fs.writeFileSync(`${OUT}/icons.json`, JSON.stringify({ sets: tables }));
console.log('icons total', total, (fs.statSync(`${OUT}/icons.json`).size / 1024) | 0, 'KB');

// Silhouettes, drawn in a real browser so build time and run time agree.
const { chromium } = require('playwright');
const browser = await chromium.launch();
const pages = await Promise.all([0, 1, 2, 3].map(async () => {
  const p = await browser.newPage();
  await p.addScriptTag({ type: 'module', content: fs.readFileSync('src/shared/looks.js', 'utf8') + '\nwindow.inkMap = inkMap;' });
  await p.waitForFunction(() => window.inkMap);
  return p;
}));
const CHUNK = 250, chunks = [];
for (let i = 0; i < silhouettes.length; i += CHUNK) chunks.push(silhouettes.slice(i, i + CHUNK));
const drawn = new Array(chunks.length);
let next = 0;
await Promise.all(pages.map(async (p) => {
  while (next < chunks.length) {
    const i = next++;
    drawn[i] = await p.evaluate(async (svgs) => {
      const c = new OffscreenCanvas(96, 96), g = c.getContext('2d', { willReadFrequently: true }), out = [];
      for (let svg of svgs) {
        svg = svg.replace(/<svg\b([^>]*)>/, (_, a) => `<svg${a.replace(/\s(width|height)="[^"]*"/g, '')} width="96" height="96">`).replace(/currentColor/g, '#000');
        const img = new Image();
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        try { await img.decode(); g.clearRect(0, 0, 96, 96); g.drawImage(img, 0, 0, 96, 96); const m = window.inkMap(g.getImageData(0, 0, 96, 96).data, 96, 96); out.push(m ? [...m] : null); } catch { out.push(null); }
      }
      return out;
    }, chunks[i].map((s) => s.svg));
  }
}));
await browser.close();
const maps = drawn.flat(), kept = [], bytes = [];
maps.forEach((m, i) => { if (!m) return; kept.push(`${silhouettes[i].set}:${silhouettes[i].name}`); bytes.push(pack(m)); });
fs.writeFileSync(`${OUT}/looks.bin`, Buffer.concat(bytes));
fs.writeFileSync(`${OUT}/looks.json`, JSON.stringify(kept.join('|')));
console.log('silhouettes', kept.length, (fs.statSync(`${OUT}/looks.bin`).size / 1024) | 0, 'KB');

// Colour names: short, friendly ones only.
const colours = JSON.parse(fs.readFileSync(nm('color-name-list/dist/colornames.short.min.json'), 'utf8'));
const rude = /blood|poison|drunk|sick|vomit|snot|slime|puke|corpse|dead|death|kill|sex|naked|urine|pee|booger|nazi|hell|damn|demon|devil/i;
const pairs = Object.entries(colours).filter(([, n]) => !rude.test(n) && /^[\x20-\x7e]+$/.test(n));
fs.writeFileSync(`${OUT}/colours.json`, JSON.stringify(pairs.map(([h, n]) => h + n).join('|')));
console.log('colours', pairs.length);

// Google Fonts families, so we can say which fonts are free to use.
const meta = await (await fetch('https://fonts.google.com/metadata/fonts')).json();
const fams = meta.familyMetadataList.map((f) => f.family);
fs.writeFileSync(`${OUT}/googlefonts.json`, JSON.stringify(fams.join('|')));
console.log('google fonts', fams.length);
