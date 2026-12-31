// İnternet varsa yeni sürümü al, yoksa telefondaki kopyayı aç
const A='tarla-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(A).then(c=>c.addAll(['./','index.html'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>new URL(e.request.url).origin==location.origin&&e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(A).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}))));
