/* MPSC Career Hub — offline service worker (versioned) */
var VERSION = 'mpsc-v2026-12-23-25-rajyaghatana-complete';
var CORE = ['./','index.html','abhyaskram.html','quiz.html','notes/','notes/index.html','notes/bhugol.html','notes/rajyaghatana.html','notes/buddhimatta.html','notes/itihas.html','notes/arthashastra.html','notes/vidnyan.html','notes-quiz/','notes-quiz/index.html','notes-quiz/bhugol.html','notes-quiz/bhugol-data.js','notes-quiz/rajyaghatana.html','notes-quiz/rajyaghatana-data.js','notes-quiz/buddhimatta.html','notes-quiz/buddhimatta-data.js','notes-quiz/itihas.html','notes-quiz/itihas-data.js','notes-quiz/arthashastra.html','notes-quiz/arthashastra-data.js','notes-quiz/vidnyan.html','notes-quiz/vidnyan-data.js','chalu-ghadamodi.html','jahirati.html','about.html','privacy.html','rajyaseva.html','gat-b.html','gat-c.html','site.js','logo.svg','icon-192.svg','icon-512.svg','manifest.webmanifest'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){
    return Promise.all(CORE.map(function(u){ return c.add(u).catch(function(){}); }));
  }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== VERSION; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);
  if(url.origin !== self.location.origin) return; /* GA/बाह्य दुवे network वरच */
  if(req.mode === 'navigate'){
    /* HTML: network-first — नवीन आवृत्ती लगेच, offline असल्यास cache */
    e.respondWith(fetch(req).then(function(res){
      var copy = res.clone();
      caches.open(VERSION).then(function(c){ c.put(req, copy); });
      return res;
    }).catch(function(){
      return caches.match(req, {ignoreSearch:true}).then(function(hit){
        return hit || caches.match('index.html');
      });
    }));
    return;
  }
  /* JS: network-first — जुना cached JS क्विझ मोडू नये; offline असल्यास cache */
  if(/\.js(\?|$)/.test(url.pathname + url.search)){
    e.respondWith(fetch(req).then(function(res){
      if(res && res.ok){ var copy = res.clone(); caches.open(VERSION).then(function(c){ c.put(req, copy); }); }
      return res;
    }).catch(function(){ return caches.match(req, {ignoreSearch:true}); }));
    return;
  }
  /* CSS/SVG/manifest व lazy data: stale-while-revalidate */
  e.respondWith(caches.match(req).then(function(hit){
    var net = fetch(req).then(function(res){
      if(res && res.ok){ var copy = res.clone(); caches.open(VERSION).then(function(c){ c.put(req, copy); }); }
      return res;
    }).catch(function(){ return hit; });
    return hit || net;
  }));
});
