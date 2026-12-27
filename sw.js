// Dahle App Family hub service worker — caches ONLY the hub shell.
// All sub-app requests pass through untouched (each app has its own SW/scope).
const CACHE = 'dahle-hub-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const isHubDoc = url.pathname.endsWith('/dahle-app-family/') || url.pathname.endsWith('/dahle-app-family/index.html');
  if (e.request.mode === 'navigate' && isHubDoc) {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put('./index.html', copy));
      return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  if (SHELL.some(s => url.pathname.endsWith('/dahle-app-family/' + s.replace('./','')))) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
  }
  // everything else: default network behavior, no respondWith
});
