const C="ahmed-combini-1796000002";
const FILES=["./", "index.html", "d01.js", "d02.js", "d03.js", "d04.js", "d05.js", "d06.js", "d07.js", "d08.js", "d09.js", "d10.js", "d11.js", "d12.js", "d13.js", "d14.js", "d15.js", "d16.js", "manifest.webmanifest", "icon.svg"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf("ahmed-combini-")===0&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))))});
