// Builds the download page into public/ and packs dist/ into whatsit.zip. Needs no packages.
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { crc32, deflateRawSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { NAMES } from '../src/shared/names.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (...p) => path.join(root, ...p);
await rm(at('public'), { recursive: true, force: true }); await mkdir(at('public')); await cp(at('site'), at('public'), { recursive: true });
await cp(at('dist/fonts/inter.woff2'), at('public/inter.woff2')); await cp(at('dist/icons/128.png'), at('public/icon.png'));

const SHOWN = { mesh: 'mesh-gradient', shimmer: 'shimmer', avatars: 'avatar-stack', pill: 'button-pill', grad: 'text-gradient', marquee: 'marquee' };
const names = Object.fromEntries(Object.entries(SHOWN).map(([k, id]) => { const n = NAMES[id]; if (!n) throw new Error(`No name called ${id}`); return [k, { name: n.name, aka: n.aka, says: n.says, find: n.find || n.name.toLowerCase() }]; }));
names.glass = { name: 'Glass card', aka: ['Glassmorphism card', 'Frosted glass card'], says: 'A card that looks like frosted glass. It blurs whatever sits behind it.', find: 'glassmorphism card' }; // as in src/shared/lead.js
await writeFile(at('public/index.html'), (await readFile(at('site/index.html'), 'utf8')).replace('__NAMES__', () => JSON.stringify(names)));

const files = (await readdir(at('dist'), { recursive: true, withFileTypes: true })).filter((f) => f.isFile()).map((f) => path.join(f.parentPath, f.name)).sort();
const parts = [], index = []; let offset = 0;
for (const f of files) {
  const data = await readFile(f), body = deflateRawSync(data, { level: 9 }), name = Buffer.from('whatsit/' + path.relative(at('dist'), f).split(path.sep).join('/')), h = Buffer.alloc(26);
  h.writeUInt16LE(20, 0); h.writeUInt16LE(0x800, 2); h.writeUInt16LE(8, 4); h.writeUInt16LE(0, 6); h.writeUInt16LE(0x21, 8); h.writeUInt32LE(crc32(data), 10); h.writeUInt32LE(body.length, 14); h.writeUInt32LE(data.length, 18); h.writeUInt16LE(name.length, 22);
  parts.push(Buffer.from('PK\x03\x04', 'latin1'), h, name, body);
  const tail = Buffer.alloc(14); tail.writeUInt32LE(offset, 10); index.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), h, tail.subarray(0, 14), name); offset += 30 + name.length + body.length;
}
const dir = Buffer.concat(index), end = Buffer.alloc(22); end.write('PK\x05\x06', 0, 'latin1'); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(dir.length, 12); end.writeUInt32LE(offset, 16);
await writeFile(at('public/whatsit.zip'), Buffer.concat([...parts, dir, end]));
console.log(`Built public/ with ${files.length} files in whatsit.zip`);
