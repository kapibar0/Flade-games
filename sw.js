const CACHE = 'flade-v10';
const FILES = ['/', '/index.html', '/style.css', '/game.js', '/account.js', '/supabase.js', '/manifest.json'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))
      .then(() => self.clients.claim())
  );
});
// Статика: сначала из кэша (быстрый запуск), в фоне обновляем.
// Запросы к Supabase и другим сайтам не трогаем и не кэшируем.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.match(req).then(cached => {
    const fresh = fetch(req).then(r => {
      if (r.ok) caches.open(CACHE).then(c => c.put(req, r.clone()));
      return r;
    }).catch(() => cached);
    return cached || fresh;
  }));
});
