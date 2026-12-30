const CACHE="kurd-kala-v2";
const ASSETS=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const url=new URL(e.request.url);
 if(e.request.method!=="GET"||url.origin!==self.location.origin)return;
 const name=url.pathname.split("/").pop()||"index.html";
 if(!ASSETS.includes(name)&&e.request.mode!=="navigate")return;
 e.respondWith(fetch(e.request).then(res=>{if(res.ok&&ASSETS.includes(name)){const c=res.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
