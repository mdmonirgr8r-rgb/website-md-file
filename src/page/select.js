// Moving the selection: out to the box around it, in to what it holds, up to the container or the whole section.
import { byRef, ours } from './dom.js';
import { findSections } from './style.js';

const box = (el) => el.getBoundingClientRect();
const same = (a, b) => { const p = box(a), q = box(b); return Math.abs(p.width - q.width) < 2 && Math.abs(p.height - q.height) < 2; };
const shown = (el) => { const r = box(el); return r.width > 2 && r.height > 2 && !ours(el) && !/^(script|style|template|noscript|link|br)$/.test(el.localName) && getComputedStyle(el).visibility !== 'hidden'; };
const top = (el) => !el || el === document.body || el === document.documentElement;
const came = new WeakMap(); // so that "Child" goes back the way you came

// Wrappers of the same size look identical on screen, so they are stepped over.
export function parentOf(el) { let p = el.parentElement; while (!top(p) && same(p, el)) p = p.parentElement; if (top(p)) return null; came.set(p, el); return p; }
export function childOf(el) {
  if (el instanceof SVGElement) return null; const back = came.get(el); if (back?.isConnected && el.contains(back)) return back;
  let now = el; for (let i = 0; i < 12; i++) { const kids = [...now.children].filter(shown); if (!kids.length) return null; const big = kids.sort((a, b) => box(b).width * box(b).height - box(a).width * box(a).height)[0]; if (!same(big, el)) return big; now = big; } return null;
}
export function containerOf(el) { const r = box(el); for (let p = el.parentElement; !top(p); p = p.parentElement) { const q = box(p); if (q.width * q.height > r.width * r.height * 1.15 && [...p.children].filter(shown).length > 1) return p; } return null; }
let sections = null, stamp = 0;
const allSections = () => { if (!sections || performance.now() - stamp > 4000 || sections.some((s) => !s.isConnected)) { sections = findSections().map((s) => byRef(s.ref)).filter(Boolean); stamp = performance.now(); } return sections; };
export function sectionOf(el) { return allSections().find((s) => s === el || s.contains(el)) || el.closest('section,header,footer,nav,article') || null; }
export const reach = { parent: parentOf, child: childOf, container: containerOf, section: sectionOf };
export const canReach = (el) => ({ parent: !!parentOf(el), child: !!childOf(el), container: !!containerOf(el), section: !!sectionOf(el) && sectionOf(el) !== el });
