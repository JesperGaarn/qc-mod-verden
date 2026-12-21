// Netværk først: nyeste version når der er net, gemt kopi når der ikke er.
const C='qc-mod-verden';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json')||u.pathname.endsWith('.mp4'))return;
 e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(u.pathname,k))}return res})
  .catch(()=>caches.match(u.pathname)));});
