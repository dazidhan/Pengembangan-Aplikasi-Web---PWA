const CACHE_NAME = 'pwa-cache-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/about.html',
  '/style.css',
  '/offline.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => { return cache.addAll(urlsToCache); })
  );
});

self.addEventListener('activate', event => {
  self.registration.showNotification("Service Worker Aktif!", {
    body: "PWA sekarang siap offline.",
    icon: "/images/icons/icon-192.png"
  });

  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(k => k !== CACHE_NAME && caches.delete(k)))
    )
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(res => res || fetch(event.request).catch(() => caches.match('/offline.html')))
  );
});

