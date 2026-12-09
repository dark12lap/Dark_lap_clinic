/* Dark Lap Clinic - service worker (enables app install + offline shell) */
const CACHE = 'dlc-shell-v1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png.jpg', './icon-512.png.jpg'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then((r) => r || caches.match('./index.html'))
    )
  );
});
