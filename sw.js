/* 词觉中枢 P27/P28 Service Worker：仅 http/https 下由页面注册，file:// 不注册不报错 */
var CACHE = 'wb-cache-v2';
var CORE = ['./', './index.html', './dict.js', './dict/manifest.js', './articles/pack.js', './manifest.webmanifest', './favicon.svg'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (u) {
        return cache.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;
  var path = url.pathname;
  var isDoc = req.mode === 'navigate' || /\/$/.test(path) || /\/index\.html$/.test(path);
  var isCore = isDoc || /\/(dict\.js|manifest\.js|favicon\.svg|manifest\.webmanifest)$/.test(path);
  var isAsset = /\/(dict|articles)\//.test(path) || /pack[^/]*\.js$/.test(path);
  if (isCore) {
    e.respondWith(
      fetch(req).then(function (res) {
        try { var copy = res.clone(); caches.open(CACHE).then(function (c) { return c.put(req, copy); }).catch(function () {}); } catch (err) {}
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match('./index.html'); });
      })
    );
    return;
  }
  if (isAsset) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          try { var copy = res.clone(); caches.open(CACHE).then(function (c) { return c.put(req, copy); }).catch(function () {}); } catch (err) {}
          return res;
        });
      })
    );
  }
});
