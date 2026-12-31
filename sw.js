/* LineMoosa offline cache */
'use strict';

const CACHE = 'linemoosa-1.8.8';
const CORE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'js/perf.js',
  'js/data.js',
  'js/data-extra.js',
  'js/rocks.js',
  'js/i18n-en-minerals-1.js',
  'js/i18n-en-minerals-2.js',
  'js/i18n-en-minerals-3.js',
  'js/i18n-en-minerals-4.js',
  'js/i18n-en-rocks-1.js',
  'js/i18n-en-rocks-2.js',
  'js/i18n-en-new.js',
  'js/storage-shim.js',
  'js/i18n.js',
  'js/themes.js',
  'js/settings.js',
  'js/modes.js',
  'js/mineral-facts.js',
  'js/ranks.js',
  'js/testbank-extra.js',
  'js/testbank-extra-2.js',
  'js/testbank-extra-3.js',
  'js/testbank-extra-4.js',
  'js/testbank-extra-5.js',
  'js/testbank-extra-6.js',
  'js/testbank-extra-7.js',
  'js/testbank.js',
  'js/reference.js',
  'js/reference-extra.js',
  'js/reference-earth.js',
  'js/reference-shapes.js',
  'js/reference-facts.js',
  'js/geoscale.js',
  'js/earth-data.js',
  'js/course-data.js',
  'js/search.js',
  'js/plugins/theme-pack.js',
  'js/app.js',
  'js/profile.js',
  'js/offline.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) { return caches.delete(key); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(function (response) {
      const copy = response.clone();
      caches.open(CACHE).then(function (cache) { cache.put('index.html', copy); });
      return response;
    }).catch(function () {
      return caches.match('index.html', { ignoreSearch: true }).then(function (cached) { return cached || caches.match('./'); });
    }));
    return;
  }

  event.respondWith(caches.match(request, { ignoreSearch: true }).then(function (cached) {
    if (cached) return cached;
    return fetch(request).then(function (response) {
      if (response && response.status === 200) {
        const copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
      }
      return response;
    });
  }));
});
