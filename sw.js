const C='setpulse-v5';
const local=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','capa.jpg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(local);
const html=await (await c.match('index.html')).text();
await Promise.all([...html.matchAll(/<script src="(https[^"]+)"/g)].map(async m=>c.put(m[1],await fetch(m[1],{mode:'no-cors'}))));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request)))});
