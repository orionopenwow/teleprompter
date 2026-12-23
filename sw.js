// Lets the app open without a connection. With one, the newest version always wins.
const CACHE = 'tp-1';
const LIB = 'https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js';
const SHELL = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', LIB];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

const keep = (key, res) => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); return res; };

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // The page fetches scripts.json itself and keeps its own copy.
  if (e.request.method !== 'GET' || u.pathname.endsWith('/scripts.json')) return;
  if (u.href === LIB || u.host.startsWith('fonts.')) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => keep(e.request, r))));
    return;
  }
  if (u.origin !== location.origin) return;
  const net = fetch(u.href, { cache: 'no-store' }).then(r => r.ok ? keep(u.pathname, r) : r);
  const slow = new Promise((_, no) => setTimeout(no, 3500));
  e.respondWith(Promise.race([net, slow]).catch(() => caches.match(u.pathname).then(hit => hit || net)));
});
