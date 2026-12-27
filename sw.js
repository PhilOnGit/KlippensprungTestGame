const NAME='klippensprung-0.30 Test 14.2-cd9ae98172',DATEIEN=['./','manifest.webmanifest','symbol-192.png','symbol-512.png','symbol-maske-512.png','symbol-180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith('klippensprung-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(NAME).then(async c=>await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})||fetch(r)))});
