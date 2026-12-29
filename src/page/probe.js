// Runs in the page's own JavaScript world to read libraries we cannot see from outside. Returns plain data only.
export function probe() {
  const w = window, out = { libs: [], gsap: [] };
  const path = (el) => { const parts = []; for (let n = el; n && n.nodeType === 1 && n !== document.documentElement; n = n.parentElement) { if (n === document.body) { parts.unshift('body'); break; } const same = [...(n.parentElement?.children || [])].filter((c) => c.localName === n.localName); parts.unshift(CSS.escape(n.localName) + (same.length > 1 ? `:nth-of-type(${same.indexOf(n) + 1})` : '')); } return parts.join(' > '); };
  const lib = (name, ok, version) => { if (ok) out.libs.push({ name, version: version ? String(version) : '' }); };
  try {
    lib('GSAP', w.gsap || w.TweenMax, w.gsap?.version); lib('ScrollTrigger', w.ScrollTrigger); lib('Lenis', w.lenis || w.Lenis || document.querySelector('html.lenis')); lib('Locomotive Scroll', w.LocomotiveScroll || w.locomotive); lib('Lottie', w.lottie || w.bodymovin); lib('Three.js', w.THREE || w.__THREE__, w.THREE?.REVISION || (typeof w.__THREE__ === 'string' ? w.__THREE__ : '')); lib('Swiper', w.Swiper); lib('Barba.js', w.barba); lib('AOS', w.AOS); lib('jQuery', w.jQuery, w.jQuery?.fn?.jquery); lib('Alpine.js', w.Alpine, w.Alpine?.version); lib('Anime.js', w.anime, w.anime?.version); lib('Spline', document.querySelector('spline-viewer')); lib('Unicorn Studio', w.UnicornStudio); lib('Splitting', w.Splitting); lib('SplitType', w.SplitType); lib('Matter.js', w.Matter); lib('PixiJS', w.PIXI);
    lib('Next.js', w.next || document.getElementById('__NEXT_DATA__') || w.__next_f, w.next?.version); lib('Nuxt', w.__NUXT__ || w.useNuxtApp || document.getElementById('__nuxt')); lib('Gatsby', document.getElementById('___gatsby')); lib('Astro', document.querySelector('astro-island,[data-astro-cid]')); lib('Remix', w.__remixContext); lib('SvelteKit', document.querySelector('[data-sveltekit-preload-data]') || Object.keys(w).some((k) => k.startsWith('__sveltekit')));
    lib('React', w.React || [...document.querySelectorAll('body, body > div, #root, #__next')].some((e) => Object.keys(e).some((k) => /^__react/.test(k)))); lib('Vue', w.Vue || w.__VUE__);
    lib('Shopify', w.Shopify, w.Shopify?.theme?.name); lib('Webflow', w.Webflow || document.documentElement.dataset.wfSite); lib('Wix', w.wixBiSession || w.wixEmbedsAPI || /Wix\.com/.test(document.querySelector('meta[name=generator]')?.content || '')); lib('Framer', w.__framer_importFromPackage || document.querySelector('[data-framer-name],[data-framer-hydrate-v2]') || /Framer/.test(document.querySelector('meta[name=generator]')?.content || '')); lib('WordPress', w.wp || document.querySelector('link[href*="wp-content"],script[src*="wp-content"]')); lib('Elementor', w.elementorFrontend || document.querySelector('.elementor')); lib('Squarespace', w.Static?.SQUARESPACE_CONTEXT); lib('Ghost', /Ghost/.test(document.querySelector('meta[name=generator]')?.content || ''));
    out.lenis = !!(w.lenis || document.querySelector('html.lenis'));
  } catch { /* some pages guard their globals */ }
  try {
    const g = w.gsap; if (!g) return out;
    const tweens = new Set(g.globalTimeline.getChildren(true, true, false)); const st = new Map();
    for (const t of w.ScrollTrigger?.getAll?.() || []) { const a = t.animation; const info = { start: typeof t.vars.start === 'string' ? t.vars.start : '', end: typeof t.vars.end === 'string' ? t.vars.end : '', scrub: t.vars.scrub ?? false, pin: !!t.vars.pin }; if (!a) continue; for (const c of a.getChildren ? a.getChildren(true, true, false) : [a]) { tweens.add(c); st.set(c, info); } }
    const plain = (v) => { const o = {}; for (const [k, x] of Object.entries(v || {})) if ((typeof x === 'number' || typeof x === 'string') && !/^(ease|duration|delay|repeat|id|overwrite|data|onC|onU)/.test(k)) o[k] = x; return o; };
    for (const t of [...tweens].slice(0, 120)) {
      const els = (t.targets?.() || []).filter((x) => x instanceof Element); if (!els.length) continue; const v = t.vars;
      out.gsap.push({ path: path(els[0]), paths: els.slice(1, 40).map(path), count: els.length, to: plain(v), from: v.startAt && !v.runBackwards ? plain(v.startAt) : null, backwards: !!v.runBackwards, duration: (v.stagger && t.timeline?.getChildren?.(true, true, false)[0]?.duration()) || t.duration(), delay: t.delay(), ease: typeof v.ease === 'string' ? v.ease : 'power1.out', repeat: t.repeat?.() ?? 0, yoyo: !!t.yoyo?.(), stagger: typeof v.stagger === 'number' ? v.stagger : v.stagger?.each || (v.stagger?.amount ? v.stagger.amount / els.length : 0), st: st.get(t) || null });
    }
  } catch { /* unknown build */ }
  return out;
}
