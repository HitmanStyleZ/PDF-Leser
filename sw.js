// Hält die App offline bereit und holt neue Versionen im Hintergrund (sichtbar beim nächsten Start).
const CACHE='pdf-leser';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const fresh=caches.open(CACHE).then(async c=>{const r=await fetch(key,{cache:'no-cache'});if(r.ok)await c.put(key,r.clone());return r});
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(caches.match(key).then(hit=>hit||fresh));
});
