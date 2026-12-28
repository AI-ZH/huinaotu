/* 会脑图 Service Worker：离线可用 */
const VERSION = 'v1.4.0';
const CACHE = 'huinaotu-' + VERSION;

function abs(p){ return new URL(p, self.registration.scope).href; }

const CORE = [
  abs('./'),
  abs('./index.html'),
  abs('./manifest.webmanifest'),
  abs('./icons/icon.svg'),
  abs('./icons/icon-192.png'),
  abs('./icons/icon-512.png'),
  abs('./icons/icon-maskable-512.png'),
  abs('./icons/apple-touch-icon.png')
];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(cache){
      return cache.addAll(CORE.map(function(u){ return new Request(u, { cache: 'reload' }); })).catch(function(){
        return Promise.all(CORE.map(function(u){ return cache.add(u).catch(function(){}); }));
      });
    }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){
        return k.indexOf('huinaotu-') === 0 && k !== CACHE;
      }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return;

  // 页面导航：联网优先，失败回退缓存里的 index.html（离线也能打开）
  if(req.mode === 'navigate'){
    e.respondWith(
      fetch(req).then(function(res){
        if(res && res.ok){
          const copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(abs('./index.html'), copy); }).catch(function(){});
        }
        return res;
      }).catch(function(){
        return caches.match(abs('./index.html')).then(function(hit){
          return hit || caches.match(abs('./')) || new Response('<h1>会脑图 · 离线</h1>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
        });
      })
    );
    return;
  }

  // 其它同源资源：缓存优先，后台补网
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function(hit){
      if(hit) return hit;
      return fetch(req).then(function(res){
        if(res && res.status === 200 && (res.type === 'basic' || res.type === 'cors')){
          const copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); }).catch(function(){});
        }
        return res;
      }).catch(function(){
        return caches.match(abs('./index.html')).then(function(fallback){
          if(fallback && req.destination === 'document') return fallback;
          return new Response('', { status: 504, statusText: 'Offline' });
        });
      });
    })
  );
});

self.addEventListener('message', function(e){
  if(e.data === 'skipWaiting') self.skipWaiting();
});