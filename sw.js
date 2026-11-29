const V='bc-cad554bb1e';const PRE=["apple-icon.png", "fraunces-600.woff2", "fraunces-700.woff2", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "jspdf.umd.min.js", "manifest.webmanifest", "pdf.min.js", "pdf.worker.min.js", "source-sans-3-400.woff2", "source-sans-3-600.woff2", "source-sans-3-700.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE.map(f=>f=='index.html'?'./':f))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
  const u=new URL(r.url),fresh=r.mode=='navigate'||u.pathname.endsWith('.json');
  if(fresh){e.respondWith(fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(r.mode=='navigate'?'./':r,cl))}return res}).catch(()=>caches.match(r.mode=='navigate'?'./':r)));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(r,cl))}return res})))});
