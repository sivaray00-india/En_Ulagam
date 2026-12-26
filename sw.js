/* Keeps En Ulagam working without internet. Change the version name when you upload a new index.html. */
const CACHE = 'en-ulagam-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'logo-vel.png', 'logo-murugan.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

/* Show the saved copy at once, and fetch a fresh one in the background for next time. */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(saved => {
    const fresh = fetch(e.request).then(res => {
      if (res && (res.ok || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => saved);
    return saved || fresh;
  }));
});
