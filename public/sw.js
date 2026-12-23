// Offline support: hashed build assets are cached for good, everything else is network first.
const CACHE = 'sportiya-v1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add('/')).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;

  const save = res => {
    if (res.ok) {
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(request, copy)));
    }
    return res;
  };

  if (url.pathname.startsWith('/assets/')) {
    e.respondWith(caches.match(request).then(hit => hit || fetch(request).then(save)));
    return;
  }
  e.respondWith(fetch(request).then(save).catch(async () =>
    (await caches.match(request)) || (request.mode === 'navigate' ? caches.match('/') : Response.error())));
});
