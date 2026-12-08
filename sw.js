const C='rummo-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/manifest.webmanifest','/icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const nav=e.request.mode==='navigate';e.respondWith(fetch(e.request,nav?{cache:'no-store'}:undefined).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(nav?'/':e.request,k))}return r}).catch(()=>caches.match(nav?'/':e.request).then(r=>r||caches.match('/'))))});
