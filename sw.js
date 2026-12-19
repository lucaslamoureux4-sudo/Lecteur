const V="lecteur-v1";
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(V).then(c=>c.addAll(["./","./index.html"])).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET")return;
  const u=new URL(r.url);
  const ok=u.origin===location.origin||u.host==="fonts.googleapis.com"||u.host==="fonts.gstatic.com";
  if(!ok)return;
  e.respondWith(
    fetch(r).then(res=>{
      if(res&&(res.ok||res.type==="opaque")){const copy=res.clone();caches.open(V).then(c=>c.put(r,copy))}
      return res;
    }).catch(()=>caches.match(r).then(m=>m||(r.mode==="navigate"?caches.match("./index.html"):Response.error())))
  );
});
