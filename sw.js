const CACHE_NAME = 'medibridge-kottayam-v1';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './firebase-config.js',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Hosts that must NEVER be cached (map tiles, live Overpass API, Firebase live traffic)
const BYPASS_HOSTS = [
  'arcgisonline.com',
  'basemaps.cartocdn.com',
  'tile.openstreetmap.org',
  'overpass-api.de',
  'overpass.kumi.systems',
  'firestore.googleapis.com',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never cache map tiles or live APIs
  if (BYPASS_HOSTS.some((host) => url.hostname.includes(host))) {
    event.respondWith(fetch(req));
    return;
  }

  // Same-origin app shell & data.js: cache-first, update in background
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  // External static CDN scripts/CSS (Tailwind, Leaflet): stale-while-revalidate
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
