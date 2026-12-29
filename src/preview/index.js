// A sealed page with no access to the extension. It shows a copied part running on its own.
addEventListener('message', (e) => { if (e.source !== parent || typeof e.data?.html !== 'string') return; document.open(); document.write(e.data.html); document.close(); }, { once: true });
parent.postMessage({ ready: true }, '*');
