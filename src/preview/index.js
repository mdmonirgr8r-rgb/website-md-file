// A sealed page with no access to the extension. It shows a copied part running on its own, inside the panel or on the test page.
const host = parent !== window ? parent : opener;
// Runs inside the tested code, before anything else. It tells the test page what goes wrong and what moves.
function probe(o) {
  const up = (d) => parent.postMessage({ probe: d }, '*'), told = new Set(), once = (k, d) => { if (!told.has(k) && told.size < 12) { told.add(k); up(d); } };
  addEventListener('error', (e) => { const t = e.target; if (t && t !== window && t.localName) { if (!/^(video|source)$/.test(t.localName)) { const f = String(t.src || t.href || t.localName).slice(0, 120); once(f, /^script$/.test(t.localName) ? { error: `A script did not load: ${f}` } : { missing: f }); } } else once(e.message, { error: String(e.message).slice(0, 200) }); }, true);
  addEventListener('unhandledrejection', (e) => { const t = String(e.reason?.message || e.reason).slice(0, 200); if (!/play\(\)/.test(t)) once(t, { error: t }); });
  for (const n of ['transitionrun', 'animationstart']) document.addEventListener(n, () => once('moved', { moved: true }), true);
  const run = Element.prototype.animate; Element.prototype.animate = function (...x) { once('moved', { moved: true }); return run.apply(this, x); };
  let began = false; const begin = () => {
    if (began) return; began = true; const videos = [...document.querySelectorAll('video')], size = (v) => { const r = v.getBoundingClientRect(); return r.width * r.height; };
    for (const v of videos) { const src = v.getAttribute('src') || v.querySelector('source')?.getAttribute('src') || ''; if (o.film && !/^(https?|blob|data):/.test(src)) { v.src = o.film; v.muted = true; v.play().catch(() => {}); once('lent', { lent: true }); } else if (v.autoplay) v.currentTime = 0; }
    const tell = () => { const v = videos.filter((x) => x.videoWidth).sort((a, b) => size(b) - size(a))[0], r = v?.getBoundingClientRect(); const root = [...document.body.children].find((e) => e.offsetWidth > 1 && !/^(style|script|link)$/.test(e.localName)); up({ state: { root: root && [root.offsetLeft, root.offsetTop, root.offsetWidth, root.offsetHeight], moving: document.getAnimations().some((a) => a.playState === 'running') || (!!v && !v.paused && v.readyState > 2), frame: r && size(v) > innerWidth * innerHeight * 0.3 ? [r.x, r.y, r.width, r.height] : null } }); };
    up({ ready: true }); tell(); setInterval(tell, 250);
    if (o.glide) { const end = document.documentElement.scrollHeight - innerHeight, from = performance.now(), ms = 3200, step = (n) => { const p = Math.min(1, (n - from) / ms); scrollTo(0, end * p); if (p < 1) requestAnimationFrame(step); }; if (end > 40) requestAnimationFrame(step); }
  };
  addEventListener('load', () => setTimeout(begin, 60)); setTimeout(begin, 5000);
}
addEventListener('message', (e) => {
  if (!host || e.source !== host || typeof e.data?.html !== 'string') return; let { html } = e.data, film = '';
  for (const [name, blob] of Object.entries(e.data.files || {})) { const url = URL.createObjectURL(blob); film ||= url; html = html.replace(new RegExp(`(["'(])(?:\\.?/)?${name.replace(/\W/g, '\\$&')}(?=["')])`, 'g'), `$1${url}`); }
  if (e.data.watch) { const tag = `<script>(${probe})(${JSON.stringify({ film, glide: !!e.data.glide })})</script>`; html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (h) => h + tag) : tag + html; }
  document.open(); document.write(html); document.close();
}, { once: true });
host?.postMessage({ ready: true }, '*');
