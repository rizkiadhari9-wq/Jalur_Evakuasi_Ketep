const CACHE_NAME = 'evakuasi-ketep-v1';
const urlsToCache = [
  './',
  './index.html',
  './lib/leaflet.css',
  './lib/leaflet.js',
  './lib/L.Control.Locate.min.css',
  './lib/L.Control.Locate.min.js',
  './data/batas_ketep.geojson',
  './data/jalur_evakuasi.geojson'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});