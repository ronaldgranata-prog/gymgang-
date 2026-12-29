// guarda o app no aparelho para abrir sem internet
const V='gymgang-ed18c65688',FILES=["./", "index.html", "manifest.webmanifest", "icone-c-180.png", "icone-c-192.png", "icone-c-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gymgang-')&&n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const font=/fonts\.(googleapis|gstatic)\.com/.test(r.url);
e.respondWith(caches.match(r,{ignoreSearch:!font}).then(h=>h||fetch(r).then(res=>{if(font&&(res.ok||res.type=='opaque')){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>r.mode=='navigate'?caches.match('index.html'):Response.error())))});
