// Keeps the card working with no signal: fresh from the network when there is one, the saved copy when there is not.
const CACHE = 'greek-mama-v3';
const FILES = ['./', 'index.html', 'fonts/cinzel.woff2', 'fonts/cormorant-italic.woff2', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const saved = req => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('./') : undefined));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // a slow or failing network must never leave her looking at a blank screen: after 3.5 seconds the saved copy wins
  const net = fetch(e.request).then(r => {
    if (!r.ok) return saved(e.request).then(c => c || r);
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  });
  const slow = new Promise(res => setTimeout(res, 3500)).then(() => saved(e.request));
  e.respondWith(Promise.race([net.catch(() => undefined), slow]).then(r => r || saved(e.request)).then(r => r || net));
});
