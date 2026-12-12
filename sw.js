const CACHE='hsk-20261212-1';
const FILES=["apple-touch-icon.png","hero-VKGCFZDM.png","icon-192.png","icon-512.png","icon-maskable-512.png","index.html","main.css","main.js","speak-module.js","manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);const rs=await Promise.allSettled(FILES.map(async f=>{const r=await fetch(f);if(!r.ok||r.status!==200)throw new Error('bad '+f);await c.put(f,r);}));const failed=rs.filter(r=>r.status==='rejected').length;if(failed>0)console.warn('[hsk-sw] install: '+failed+'/'+FILES.length+' files not cached; they will be cached on first use');await self.skipWaiting();})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(m=>m||fetch(r)));return;}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(n=>{if(n&&n.ok){try{if(new URL(r.url).origin===self.location.origin){const cp=n.clone();caches.open(CACHE).then(c=>c.put(r,cp));}}catch(_){}}return n;})));});
