// A sealed page with no access to the extension. It shows a copied part running on its own, inside the panel or in a tab for testing.
const host = parent !== window ? parent : opener;
addEventListener('message', (e) => { if (!host || e.source !== host || typeof e.data?.html !== 'string') return; document.open(); document.write(e.data.html); document.close(); }, { once: true });
host?.postMessage({ ready: true }, '*');
