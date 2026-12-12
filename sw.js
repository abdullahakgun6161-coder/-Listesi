var C="is-listesi-v5";
var F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(C).then(function(c){
    return Promise.all(F.map(function(u){
      return fetch(u,{cache:"reload"}).then(function(r){if(r.ok)return c.put(u,r)}).catch(function(){});
    }));
  }));
  self.skipWaiting();
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}));
  }));
  self.clients.claim();
});
/* önce ağ: güncel dosya her zaman gelir, internet yoksa kayıtlı kopya açılır */
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(
    fetch(e.request.url,{cache:"no-cache"}).then(function(r){
      if(r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp)})}
      return r;
    }).catch(function(){return caches.match(e.request)})
  );
});
