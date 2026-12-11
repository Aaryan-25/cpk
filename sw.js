const C = 'p-v1', SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/__media/')) return;
  const key = u.origin + u.pathname;
  e.respondWith(fetch(e.request).then(n => { if (n.ok) { const k = n.clone(); caches.open(C).then(c => c.put(key, k)); } return n; })
    .catch(() => caches.match(key).then(r => r || caches.match(e.request, { ignoreSearch: true }))));
});
