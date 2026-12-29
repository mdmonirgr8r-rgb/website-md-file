// "Looks like" matching: shrink any icon to a 16x16 ink map and compare it with known icons.
export const SIDE = 16;

// data: RGBA pixels of a w*h render. Returns SIDE*SIDE coverage values 0..15, or null when empty.
export function inkMap(data, w, h) {
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (data[(y * w + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return null;
  const side = Math.max(x1 - x0, y1 - y0) + 1;
  const ox = x0 - (side - (x1 - x0 + 1)) / 2, oy = y0 - (side - (y1 - y0 + 1)) / 2;
  const sum = new Float32Array(SIDE * SIDE), cell = side / SIDE;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const cx = Math.min(SIDE - 1, Math.floor((x - ox) / cell)), cy = Math.min(SIDE - 1, Math.floor((y - oy) / cell));
    sum[cy * SIDE + cx] += data[(y * w + x) * 4 + 3] / 255;
  }
  const out = new Uint8Array(SIDE * SIDE), full = Math.max(1, cell * cell);
  for (let i = 0; i < out.length; i++) out[i] = Math.min(15, Math.round((sum[i] / full) * 15));
  return out;
}

// Slight blur so stroke width and tiny offsets matter less, then unit length.
export function soften(map) {
  const v = new Float32Array(SIDE * SIDE);
  let len = 0, mean = 0;
  for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++) {
    let s = 0, n = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const yy = y + dy, xx = x + dx;
      if (yy < 0 || xx < 0 || yy >= SIDE || xx >= SIDE) continue;
      const k = dx || dy ? 1 : 2;
      s += map[yy * SIDE + xx] * k; n += k;
    }
    v[y * SIDE + x] = s / n; mean += s / n;
  }
  mean /= v.length;
  for (let i = 0; i < v.length; i++) { v[i] -= mean; len += v[i] * v[i]; }
  len = Math.sqrt(len) || 1;
  for (let i = 0; i < v.length; i++) v[i] /= len;
  return v;
}

export function likeness(a, b) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

export const pack = (map) => { const o = new Uint8Array(map.length / 2); for (let i = 0; i < o.length; i++) o[i] = (map[i * 2] << 4) | map[i * 2 + 1]; return o; };
export const unpack = (bytes, at) => { const n = (SIDE * SIDE) / 2, o = new Uint8Array(SIDE * SIDE); for (let i = 0; i < n; i++) { o[i * 2] = bytes[at + i] >> 4; o[i * 2 + 1] = bytes[at + i] & 15; } return o; };
