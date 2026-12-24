// Change the version number whenever you edit index.html, so phones fetch the new copy.
const CACHE = 'trip-compare-v10';
const FILES = ['./', 'index.html', 'te.js', 'manifest.webmanifest', 'logo-192.png', 'logo-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('trip-compare-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const font = /fonts\.(googleapis|gstatic)\.com$|^cdnjs\.cloudflare\.com$/.test(url.hostname);
  if (e.request.method !== 'GET' || (url.origin !== location.origin && !font)) return;
  // The page itself: newest version when online, saved copy when offline or slow.
  if (e.request.mode === 'navigate') {
    e.respondWith(Promise.race([
      fetch(e.request).then(res => {
        if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('./', copy))); }
        return res;
      }),
      new Promise((_, no) => setTimeout(no, 4000))
    ]).catch(() => caches.match('./').then(hit => hit || fetch(e.request))));
    return;
  }
  // Saved copy first, so it opens without a signal.
  e.respondWith(caches.match(e.request, { ignoreSearch: !font }).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone();
    if (res.ok || res.type === 'opaque') e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
    return res;
  })));
});
