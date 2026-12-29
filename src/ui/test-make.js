// Gathers what the test page needs: the original as it was seen, and code that can run.
import { boardOf, filmFile, storyboard } from './film.js';
import { filmName, forMotion, forPart } from '../shared/targets.js';
import { checkOf } from '../shared/motionkit.js';
import { aimAt } from '../shared/promptfor.js';
import { storyLines } from '../shared/story.js';

const original = (item, view) => { const f = item.film; return f?.clip instanceof Blob ? { kind: 'clip', clip: f.clip, fit: f.fit, ms: f.ms, view: f.box?.[0] ? f.box : [f.w, f.h] } : f?.frames?.length > 1 ? { kind: 'frames', film: { w: f.w, h: f.h, ms: f.ms, frames: f.frames }, ms: f.ms, view: f.mode === 'place' && view ? view : [f.w, f.h] } : null; };
/** The file that belongs to the code: { "film.mp4": Blob }. */
export async function filesOf(item) { const name = filmName(item); return name && item.film?.frames?.length ? { [name]: await filmFile(item.film) } : {}; }
const extra = async (item, m) => ({ board: item.film?.frames?.length > 1 && m?.scene ? await storyboard({ ...item.film, frames: item.film.frames }, item.name) : null, pictures: item.film ? boardOf(item.film).length : 0, story: storyLines(m?.scene?.story) });
const STAND = (m, film) => (m?.scene && !film ? `The original is drawn by code that cannot be copied. Whatsit's own version only keeps its colours and a slow drift. For the real scene, give the prompt and the storyboard to your AI tool and test its answer here.` : '');
// The picture of a part, at the size it had. Small things get room around them, so the test does not blow them up.
async function picture(src, [w, h]) {
  const i = new Image(); i.src = src; await i.decode(); const W = Math.max(64, w), H = Math.round((W * i.naturalHeight) / i.naturalWidth), small = W < 560 || H < 220, view = small ? [Math.max(640, W + 80), Math.max(320, H + 80)] : [W, H];
  return { kind: 'thumb', src, view, shown: [W, H], at: [w, Math.min(h, H)] };
}
export async function partTest(item, { scene, prompt, start }) {
  const lifted = item.data.lifted, it = { ...item, ...item.data, name: item.partName || item.name }, m = (item.data.motion || []).find((x) => x.scene), size = lifted.size, seen = original(item, m ? null : size) || (item.thumb && (await picture(item.thumb, size))), moves = (item.data.motion || []).filter((x) => !x.onParent).map((x) => x.trigger), auto = !!m || moves.some((t) => /^(loop|load|view|scroll)$/.test(t)), hand = !auto && moves.some((t) => /^(hover|press|pointer)$/.test(t)), view = seen?.kind === 'thumb' ? seen.view : size;
  return { name: item.name, start, how: m ? checkOf(m) : hand ? 'Point at the running code. It should react the way the original does on its page.' : 'Look at both sides. They should be the same.', loops: !!m, hand, still: !auto && !hand, stand: STAND(m, filmName(item)), original: seen || { kind: 'html', html: forPart(it, lifted, 'html', { keep: true, page: true }).code, files: {}, view: size, screen: lifted.view?.[0], part: true },
    code: { html: forPart(it, lifted, 'html', { keep: true, page: true, scene }).code, files: await filesOf(item), view, screen: lifted.view?.[0], part: true }, prompt: aimAt(prompt || forPart(it, lifted, 'prompt').code, 'html'), ...(await extra(item, m)) };
}
export async function motionTest(m, stage, item, { prompt, start }) {
  const film = filmName(item), html = forMotion(m, 'page', { look: stage?.look, lifted: stage?.lifted, keep: true, film }).code, box = stage?.lifted?.size, view = m.scene ? [m.scene.w, m.scene.h] : box ? [Math.max(640, box[0] + 160), Math.max(360, Math.min(900, box[1] + 120))] : [720, 420];
  const seen = m.scene ? original(item, null) || (item.thumb && { kind: 'thumb', src: item.thumb, view }) : null, code = { html, files: await filesOf(item), view: m.scene && seen?.kind === 'clip' ? seen.view : view, glide: m.trigger === 'scroll' };
  return { name: m.name, start, how: checkOf(m), hand: /^(hover|press|pointer)$/.test(m.trigger), loops: m.trigger === 'loop', stand: STAND(m, film), original: seen || { kind: 'html', ...code, own: true }, code, prompt: aimAt(prompt || forMotion(m, 'prompt', { look: stage?.look }).code, 'html'), ...(await extra(item, m)) };
}
