// Hra funguje i bez internetu. Nejdřív zkusí síť, když nejde, vezme uloženou verzi.
const C='servisak-2',F=['./','index.html','manifest.webmanifest','baloo2.woff2','baloo2-ext.woff2','icon-192.png','icon-512.png','hlas-1.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('servisak-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
if(/hlas-\d\.mp3$/.test(e.request.url))return e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.status===200){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})));
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
