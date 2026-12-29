// Turns what an AI tool sent back into one page that can run, and what the test found into words for that tool.
const page = (body) => `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<style>body { margin: 0; }</style>\n</head>\n<body>\n${body}\n</body>\n</html>\n`;
export function readAnswer(text) {
  const blocks = [...text.matchAll(/```([\w+-]*)[^\n]*\n([\s\S]*?)(?:```|$)/g)].map((m) => ({ lang: m[1].toLowerCase(), code: m[2].trim() })), pick = (re) => blocks.filter((b) => re.test(b.lang)).map((b) => b.code), wide = (l) => [...l].sort((a, b) => b.length - a.length)[0] || '';
  let html = blocks.length ? wide(pick(/^(html|liquid|vue)?$/).filter((c) => /<\w/.test(c))) : text.trim(); const css = pick(/^s?css$/).join('\n'), js = pick(/^(js|javascript)$/).join('\n');
  if (!html && css && js) html = '<div id="app"></div>';
  if (!/<[a-z!][\s\S]*>/i.test(html) || /\bclassName=|^\s*import .+ from ['"]|\bexport default\b|\buse(State|Effect|Ref)\(/m.test(html)) return { error: /className=|export default|use(State|Effect|Ref)\(|from ['"](react|motion|framer)/.test(text) ? 'This is React code. The test runs plain HTML. Ask your AI tool: “Give me the same thing as one HTML file”, and paste that.' : text.trim() ? 'There is no HTML in this text. Paste the whole answer, or only the HTML part.' : 'Paste the answer of your AI tool first.' };
  const add = (css && !html.includes(css.slice(0, 60)) ? `<style>\n${css}\n</style>\n` : ''), end = js && !html.includes(js.slice(0, 60)) ? `\n<script>\n${js}\n</script>` : '';
  if (!/<html|<!doctype/i.test(html)) return { html: page(`${add}${html}${end}`) };
  if (add) html = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, () => `${add}</head>`) : add + html; if (end) html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, () => `${end}\n</body>`) : html + end; return { html };
}

// ---- What the test saw. "a" is the original, "b" the tested code: lists of 24 × 16 colour grids taken at the same moments. ----
export const GW = 24, GH = 16;
const apart = (p, q) => { let s = 0; for (let i = 0; i < p.length; i++) s += Math.abs(p[i] - q[i]); return s / p.length; }, average = (l) => { const o = new Float32Array(l[0].length); for (const g of l) for (let i = 0; i < o.length; i++) o[i] += g[i] / l.length; return o; }, life = (l) => { let m = 0; for (let i = 1; i < l.length; i++) m = Math.max(m, apart(l[i - 1], l[i])); return m; };
const hx = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`, ROWS = ['Top', 'Middle', 'Bottom'], COLS = ['left', 'centre', 'right'];
// Strict near the top, softer below: a film with one of three shots right is a third of the way, not nowhere.
const mark = (d) => (d < 20 ? Math.min(100, 100.5 - d * 1.5) : 70.5 * Math.exp(-(d - 20) / 47));
export function judge(a, b) {
  const steps = a.map((g, i) => apart(g, b[i])), whole = apart(average(a), average(b)), alike = (steps.reduce((x, y) => x + mark(y), 0) / steps.length + mark(whole)) / 2, zones = [], A = average(a), B = average(b);
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { const p = [0, 0, 0], q = [0, 0, 0]; let n = 0; for (let j = Math.floor((y * GH) / 3); j < Math.floor(((y + 1) * GH) / 3); j++) for (let i = x * 8; i < x * 8 + 8; i++) { n++; for (let k = 0; k < 3; k++) { p[k] += A[(j * GW + i) * 3 + k]; q[k] += B[(j * GW + i) * 3 + k]; } } const u = p.map((v) => v / n), v = q.map((w) => w / n); zones.push({ place: `${ROWS[y]} ${COLS[x]}`, want: hx(u), have: hx(v), off: apart(u, v) }); }
  return { alike: Math.round(alike), moves: [life(a) > 0.8, life(b) > 0.8], zones: zones.filter((z) => z.off > 18).sort((p, q) => q.off - p.off).slice(0, 5) };
}
/** The next message for the AI tool, made from what the test found. */
export function fixPrompt({ errors = [], empty, moves, wantMove, alike, zones = [], story = [], name }) {
  const list = [...errors.map((e) => `The browser reports this error: ${e}`), empty && 'You answered with a video tag, but there is no video file. Remove it and build the scene itself with HTML, CSS and JavaScript, so the page moves without any file.', wantMove && !moves && 'Nothing moves. The motion has to start by itself as soon as the page is open.', alike < 85 && `It looks ${alike}% like the original. Compare it with the storyboard again: the layout, the sizes and the order of the pictures.`, ...zones.map((z) => `${z.place}: the original is ${z.want} on average, yours is ${z.have}.`)].filter(Boolean);
  return `I ran your page next to the original (${name}). Fix these points and send me the whole HTML file again.\n\n${list.map((l) => `- ${l}`).join('\n')}\n${story.length ? `\nWhat has to happen, second by second\n${story.map((l) => `- ${l}`).join('\n')}\n` : ''}\nKeep everything that already works. Answer with one complete HTML file.\n`;
}
