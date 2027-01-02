const C='el2';
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.js','manifest.json','icon.png'])));
self.onfetch=e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))};
