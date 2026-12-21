/* Contractor Job Board - Houston — minimal service worker (Dirt King playbook template).
   Caches the app shell on install, then serves same-origin requests
   cache-first with a network fallback. Cross-origin requests are NOT
   intercepted. Bump CACHE_VERSION whenever the shell files change. */

const CACHE_VERSION = 'contractor-job-board-houston-v1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './local-actions.js',
  './assets/index-a74xm82a.css',
  './assets/index-h601a4mf.js',
  './icons/icon-192.png',
  './icons/icon-256.png',
  './icons/icon-384.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
