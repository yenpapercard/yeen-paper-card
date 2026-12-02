const CACHE_NAME = 'yen-card-v1';
const STATIC_ASSETS = [
  '/',
  '/styles.css',
  '/assets/yen-logo.jpg',
  '/vendor/react.production.min.js',
  '/vendor/react-dom.production.min.js',
  '/vendor/htm.umd.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('/api/')) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
