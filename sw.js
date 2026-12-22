const C='setpulse-v19';
const local=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','capa.jpg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(local.map(u=>new Request(u,{cache:'reload'})));await c.add(new Request('buddy-evolution.png?v=19',{cache:'reload'})).catch(()=>{});
const html=await (await c.match('index.html')).text();
await Promise.all([...html.matchAll(/<script src="(https[^"]+)"/g)].map(async m=>c.put(m[1],await fetch(m[1],{mode:'no-cors'}))));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&/^(setpulse|carga)/.test(n)).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request)))});
