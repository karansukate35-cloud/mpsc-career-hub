/* MPSC Career Hub — offline service worker (versioned)
   धोरण (24 Dec 2026, Part C):
   - Precache फक्त app shell (सुमारे १ MB): मुख्य पाने + site.js + icons.
     आधी सर्व नोट्स पाने (~९.४ MB) व notes-quiz data आपोआप precache होत होते —
     विद्यार्थ्यांचा data वाया जात होता, म्हणून काढले.
   - नोट्स पाने, notes-quiz data व quiz-part-*.js: पहिल्या वापरावर runtime-cache.
     म्हणजे एकदा उघडलेले पान/विषय नंतर offline चालते.
   - सर्व नोट्स एकदम हवे असतील तर वापरकर्ता 🔖 पॅनेलमधील
     "📥 सर्व नोट्स ऑफलाइन साठवा" बटणाने स्वतः साठवू शकतो (site.js).
   - HTML/JS: network-first (नवीन आवृत्ती लगेच), offline असल्यास cache.
   - जुने cache आवृत्ती बदलल्यावर activate वेळी साफ होतात. */
var VERSION = 'mpsc-v2027-01-01-menu-contrast-v20';
var CORE_CACHE = VERSION + '-core';
var RUNTIME_CACHE = VERSION + '-runtime';
var CORE = [
  './', 'index.html', 'quiz.html', 'abhyaskram.html',
  'notes/', 'notes/index.html', 'notes-quiz/', 'notes-quiz/index.html',
  'rajyaseva.html', 'gat-b.html', 'gat-c.html',
  /* jahirati/chalu-ghadamodi/about/privacy: runtime-cache (पहिल्या भेटीवर) */
  '404.html', 'ai-assistant.html', 'site.js', 'design-tokens.css','premium-3d.css','premium-3d.js','ultimate-v4.css','ultimate-v4.js','luxury.css','luxury.js','flagship.css','flagship.js','cinematic.css','cinematic.js', 'logo.svg','favicon-48.ppm','favicon-96.ppm','favicon-192.ppm', 'app-icon-192.svg', 'app-icon-512.svg', 'app-icon-maskable.svg',
  'vanrakshak-bharati/','vanrakshak-bharati/index.html','vanrakshak-bharati/mocks/','vanrakshak-bharati/mocks/index.html','vanrakshak-bharati/booster.html','vanrakshak-bharati/vr.css','vanrakshak-bharati/vr.js',
  'manifest.webmanifest'
];
var RUNTIME_MAX = 140; /* runtime cache मधील कमाल entries; जुन्या आधी काढल्या जातात */

function trimRuntime() {
  return caches.open(RUNTIME_CACHE).then(function (c) {
    return c.keys().then(function (keys) {
      if (keys.length <= RUNTIME_MAX) return;
      return Promise.all(keys.slice(0, keys.length - RUNTIME_MAX).map(function (k) {
        return c.delete(k);
      }));
    });
  }).catch(function () {});
}
function putRuntime(req, res) {
  if (!res || !res.ok || res.type === 'opaque') return;
  var copy = res.clone();
  caches.open(RUNTIME_CACHE).then(function (c) {
    return c.put(req, copy);
  }).then(trimRuntime).catch(function () {});
}
function matchAny(req) {
  return caches.match(req, { ignoreSearch: true });
}

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CORE_CACHE).then(function (c) {
      /* एक फाइल अयशस्वी झाली तरी install थांबू नये */
      return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k !== CORE_CACHE && k !== RUNTIME_CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; /* GA/बाह्य दुवे network वरच */

  if (req.mode === 'navigate') {
    /* HTML: network-first — नवीन आवृत्ती लगेच; offline असल्यास cache,
       तेही नसेल तर मुख्य पेज (app shell) */
    e.respondWith(
      fetch(req.url, {cache:'no-store', credentials:'same-origin'}).then(function (res) {
        putRuntime(req, res);
        return res;
      }).catch(function () {
        return matchAny(req).then(function (hit) {
          return hit || caches.match('index.html');
        });
      })
    );
    return;
  }

  /* JS/CSS/data (quiz-part-*.js, notes-quiz *-data.js, bhugol-data-*.js):
     network-first — जुना cached JS क्विझ मोडू नये;
     पहिल्या वापरावर runtime-cache, म्हणून नंतर offline चालते. */
  if (/\.(js|css|json|webmanifest)(\?|$)/.test(url.pathname + url.search)) {
    e.respondWith(
      fetch(req.url, {cache:'no-store', credentials:'same-origin'}).then(function (res) {
        putRuntime(req, res);
        return res;
      }).catch(function () { return matchAny(req); })
    );
    return;
  }

  /* नोट्स पाने fetch() ने मागितल्यास (ऑफलाइन साठवा बटण) व इतर फाइल्स:
     stale-while-revalidate — cache मधून लगेच, मागे नवीन प्रत साठवली जाते. */
  e.respondWith(
    matchAny(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        putRuntime(req, res);
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
