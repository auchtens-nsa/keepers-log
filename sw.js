/* Keeper's log — offline shell.
 *
 * Deliberately shaped so it can never trap her on an old copy of the page:
 *   - index.html is network-first, so a wording change lands the next time
 *     the iPad has signal
 *   - fonts and icons are cache-first, because they never change
 *   - if the network is gone, everything comes from cache and the page works
 *
 * Bump CACHE when the shell file list changes.
 */

var CACHE = 'keeperslog-v1';

var SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './fonts/bricolage-grotesque-var.woff2',
  './fonts/public-sans-var.woff2',
  './fonts/space-mono-400.woff2',
  './fonts/space-mono-700.woff2'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        return name === CACHE ? null : caches['delete'](name);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;

  if (request.method !== 'GET') { return; }

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) { return; }

  var isPage = request.mode === 'navigate' || /\.html$/.test(url.pathname) ||
               url.pathname === '/' || /\/$/.test(url.pathname);

  if (isPage) {
    /* network first, so edits are never stranded behind the cache */
    event.respondWith(
      fetch(request).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        return response;
      })['catch'](function () {
        return caches.match(request).then(function (hit) {
          return hit || caches.match('./index.html');
        });
      })
    );
    return;
  }

  /* everything else: cache first, refresh quietly in the background */
  event.respondWith(
    caches.match(request).then(function (hit) {
      if (hit) {
        fetch(request).then(function (response) {
          if (response && response.ok) {
            caches.open(CACHE).then(function (cache) { cache.put(request, response); });
          }
        })['catch'](function () { /* offline is fine */ });
        return hit;
      }
      return fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      });
    })
  );
});
