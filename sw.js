const CACHE = 'flade-v98';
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
  const url = new URL(req.url);
  const isCode = req.mode === 'navigate' || /\.(html|css|js)$/.test(url.pathname) || url.pathname === '/';
  if (isCode) {
    // Код и страницы: сначала сеть (свежие стили), кэш только если сети нет
    e.respondWith(fetch(req).then(r => {
      if (r.ok) caches.open(CACHE).then(c => c.put(req, r.clone()));
      return r;
    }).catch(() => caches.match(req)));
    return;
  }
  // Картинки и прочая статика: сначала из кэша, в фоне обновляем
  e.respondWith(caches.match(req).then(cached => {
    const fresh = fetch(req).then(r => {
      if (r.ok) caches.open(CACHE).then(c => c.put(req, r.clone()));
      return r;
    }).catch(() => cached);
    return cached || fresh;
  }));
});

// Push-уведомления от сервера
self.addEventListener('push', e => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch (err) { data = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(data.title || 'Flade Games', {
    body: data.body || '',
    icon: '/icon-512.png',
    badge: '/icon-512.png',
    data: { url: data.url || '/' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
