// A small zip writer, so a whole design pack leaves as one file without a library or a server.
const TABLE = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc32 = (b) => { let c = ~0; for (let i = 0; i < b.length; i++) c = TABLE[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
const bytesOf = async (v) => (typeof v === 'string' ? new TextEncoder().encode(v) : v instanceof Uint8Array ? v : new Uint8Array(await v.arrayBuffer()));
async function squeeze(b) { const s = new Blob([b]).stream().pipeThrough(new CompressionStream('deflate-raw')); return new Uint8Array(await new Response(s).arrayBuffer()); }

export async function makeZip(files, date = new Date()) {
  const parts = [], index = [], seen = new Set(); let at = 0, listed = 0;
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1), day = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  for (const f of files) {
    let path = f.name.replace(/^\/+/, '').replace(/\.\.(\/|$)/g, ''), n = 2; const [, stem, ext] = path.match(/^(.*?)(\.[^./]*)?$/); while (seen.has(path.toLowerCase())) path = `${stem}-${n++}${ext || ''}`; seen.add(path.toLowerCase());
    const name = new TextEncoder().encode(path), raw = await bytesOf(f.text), small = /\.(png|jpe?g|webp|gif|woff2?|zip|mp4)$/i.test(path) ? raw : await squeeze(raw), packed = small.length < raw.length, body = packed ? small : raw;
    const h = new DataView(new ArrayBuffer(26)); [[0, 20], [2, 0x800], [4, packed ? 8 : 0], [6, time], [8, day], [22, name.length], [24, 0]].forEach(([o, v]) => h.setUint16(o, v, true)); [[10, crc32(raw)], [14, body.length], [18, raw.length]].forEach(([o, v]) => h.setUint32(o, v, true));
    const mark = (n2, extra) => { const v = new DataView(new ArrayBuffer(4 + extra)); v.setUint32(0, n2, true); return v; }, local = mark(0x04034b50, 0), c = mark(0x02014b50, 2), tail = new DataView(new ArrayBuffer(14)); c.setUint16(4, 20, true); tail.setUint32(10, at, true);
    parts.push(local, h, name, body); index.push(c, h, tail, name); at += 30 + name.length + body.length; listed += 46 + name.length;
  }
  const end = new DataView(new ArrayBuffer(22)); end.setUint32(0, 0x06054b50, true); end.setUint16(8, seen.size, true); end.setUint16(10, seen.size, true); end.setUint32(12, listed, true); end.setUint32(16, at, true);
  return new Blob([...parts, ...index, end], { type: 'application/zip' });
}
