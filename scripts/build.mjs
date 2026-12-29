// Builds the extension into dist/, ready for "Load unpacked".
import { build } from 'esbuild';
import { cp, mkdir, rm, readFile, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (...p) => path.join(root, ...p), dev = process.argv.includes('--dev');
await rm(at('dist'), { recursive: true, force: true }); await mkdir(at('dist/icons'), { recursive: true }); await mkdir(at('dist/data')); await mkdir(at('dist/fonts'));
const base = { bundle: true, target: 'chrome120', minify: !dev, legalComments: 'none', logLevel: 'warning', jsx: 'automatic', jsxImportSource: 'preact', loader: { '.svg': 'text' } };
await build({ ...base, entryPoints: [at('src/page/index.js')], outfile: at('dist/page.js'), format: 'iife' });
await build({ ...base, entryPoints: [at('src/background.js')], outfile: at('dist/background.js'), format: 'esm' });
await build({ ...base, entryPoints: [at('src/preview/index.js')], outfile: at('dist/preview.js'), format: 'iife' }); await cp(at('src/preview/index.html'), at('dist/preview.html'));
const ui = ['panel', 'library', 'test'].filter((n) => existsSync(at(`src/${n}/index.jsx`)));
if (ui.length) await build({ ...base, alias: { 'lucide-static/icons': at('node_modules/lucide-static/icons') }, entryPoints: Object.fromEntries(ui.map((n) => [n, at(`src/${n}/index.jsx`)])), outdir: at('dist'), format: 'esm', splitting: true, chunkNames: 'shared-[hash]' });
for (const n of ui) await cp(at(`src/${n}/index.html`), at(`dist/${n}.html`));
if (existsSync(at('src/assets/style.css'))) await cp(at('src/assets/style.css'), at('dist/style.css'));
await cp(at('src/data'), at('dist/data'), { recursive: true });
await cp(at('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'), at('dist/fonts/inter.woff2'));
await cp(at('node_modules/@fontsource-variable/inter/LICENSE'), at('dist/fonts/inter-licence.txt'));
if (existsSync(at('src/assets/icons'))) await cp(at('src/assets/icons'), at('dist/icons'), { recursive: true });
const m = JSON.parse(await readFile(at('src/manifest.json'), 'utf8')); m.version = JSON.parse(await readFile(at('package.json'), 'utf8')).version;
for (const [k, f] of Object.entries(m.icons)) if (!existsSync(at('dist', f))) { console.warn(`Missing ${f}`); delete m.icons[k]; }
await writeFile(at('dist/manifest.json'), JSON.stringify(m, null, 2) + '\n');
console.log('Built dist/:', (await readdir(at('dist'))).join(', '));
