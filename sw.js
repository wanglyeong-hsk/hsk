const CACHE='hsk-eb8ef60bf5';
const FILES=["apple-touch-icon.png","hero-VKGCFZDM.png","icon-192.png","icon-512.png","icon-maskable-512.png","index.html","main.css","main.js","manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>{if(!r.ok||r.status!==200)throw new Error('bad '+f);return c.put(f,r);}))).then(()=>self.skipWaiting())));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(m=>m||fetch(r)));return;}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));});
