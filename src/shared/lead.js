// Decides which name goes on the tag. "Container" helps nobody when the container is a marquee.
const PLAIN = new Set(['container', 'row', 'stack', 'section', 'list', 'photo']), WORDS = new Set(['heading', 'heading-display', 'body-text']), WEAK = /^(hover-colour|hover-generic|hover-fade|hover-shadow|loop)$/;
export function leadOf(d) {
  const looks = (d.found || []).filter((f) => !f.within && !f.behind), motion = (d.motion || []).filter((m) => !m.onParent).filter((m) => m.ref === d.ref || (d.rect && m.w >= d.rect.w * 0.8 && m.h >= d.rect.h * 0.8));
  const own = motion.filter((m) => !WEAK.test(m.id) && m.trigger !== 'hover'), glass = looks.find((f) => f.id === 'glass');
  const wear = (x) => ({ ...d, id: x.id, name: x.name, aka: x.aka, says: x.says, find: x.find, why: x.why, sure: x.sure, partName: d.name });
  // A section that lives from what is drawn behind it should say so.
  const scene = (d.motion || []).find((m) => m.scene && (m.scene.behind || m.scene.over || m.w * m.h > (d.rect?.w || 0) * (d.rect?.h || 0) * 0.3));
  if (scene && scene.ref === d.ref) return wear(scene);
  if (scene && !d.section && /^(container|row|stack)$/.test(d.id) && !scene.behind && scene.w * scene.h > (d.rect?.w || 0) * (d.rect?.h || 0) * 0.5) return wear(scene); // a plain box around one film is that film
  if (scene && (d.section || PLAIN.has(d.id) || /^hero/.test(d.id))) return { ...d, name: `${d.name.replace(/ section$/i, '')} with a ${scene.name.replace(/^(?!3D)./, (c) => c.toLowerCase())}`, says: `${d.says} ${scene.says}`, why: [...(d.why || []), ...scene.why], partName: d.name };
  if (d.id === 'card' && glass) return { ...d, name: 'Glass card', aka: ['Glassmorphism card', 'Frosted glass card'], says: 'A card that looks like frosted glass. It blurs whatever sits behind it.', find: 'glassmorphism card', why: [...glass.why, ...(d.why || [])], partName: d.name };
  // Whatever sits in it, a strip that slides forever is a marquee. One piece of it is a marquee item.
  const strip = motion.find((m) => m.id === 'marquee' && m.ref === d.ref); if (strip) return wear(strip);
  if (PLAIN.has(d.id) && !own.length && !looks.length && (d.motion || []).some((m) => m.onParent && m.id === 'marquee')) return wear({ id: 'marquee', name: 'Marquee item', aka: ['Ticker item'], says: 'One piece of a row that slides sideways forever. Step out to Marquee above to take the whole row.', find: 'infinite marquee', why: ['The row around it never stops moving.'], sure: d.sure });
  if (WORDS.has(d.id)) { const g = looks.find((f) => f.id === 'text-gradient'); return g ? wear(g) : d; }
  if (PLAIN.has(d.id)) { const m = own[0] || motion.find((x) => !WEAK.test(x.id) && !(/underline/.test(x.id) && d.rect?.h > 80)), l = looks.find((f) => !/shadow|ring|shine|edge-fade/.test(f.id)); if (own[0]) return wear(own[0]); if (l) return wear(l); if (m && d.id !== 'section') return wear(m); }
  return d;
}
