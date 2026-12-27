// Guarda la app en el móvil para que abra sin cobertura.
const C='compra-v1',F=['./','manifest.webmanifest','icono-180.png','icono-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('compra-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  const clave=r.mode==='navigate'?'./':r;
  e.respondWith((async()=>{
    const c=await caches.open(C),g=await c.match(clave);
    const red=fetch(r).then(x=>{if(x.ok)c.put(clave,x.clone());return x});
    if(!g)return red;
    red.catch(()=>{});
    return Promise.race([red.then(x=>x.ok?x:g).catch(()=>g),new Promise(s=>setTimeout(()=>s(g),2000))]);
  })());
});
