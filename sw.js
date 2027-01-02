const CACHE='stardecoding-news-v2';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);if(url.origin!==self.location.origin)return;if(e.request.mode==='navigate'||url.pathname==='/'||url.pathname.endsWith('.html')){e.respondWith((async()=>{try{const fresh=await fetch(e.request,{cache:'no-store'});const copy=fresh.clone();const c=await caches.open(CACHE);c.put('/',copy);return fresh;}catch(err){const hit=await caches.match('/');if(hit)return hit;throw err;}})());}});
