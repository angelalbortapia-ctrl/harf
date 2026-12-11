/* Harf: funciona sin internet. index.html se pide primero a la red (para recibir cambios); lo demás sale de la caché. */
const V="v143-3f823f7f50",CORE="harf-core-"+V,ASSETS="harf-assets",META="harf-meta";
const CORE_FILES=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/apple-touch-icon.png","audio/sfx.json","audio/mz.json","fonts/dmserif.woff2","stories/covers.json","content/ar.js","content/tr.js"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{
  const c=await caches.open(CORE);await Promise.all(CORE_FILES.map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})));
  /* archivos que cambiaron desde la versión anterior: se sacan de la caché para que se bajen nuevos */
  try{const nf=await (await fetch("files.json",{cache:"reload"})).json();const m=await caches.open(META);const old=await m.match("files.json");
    if(old){const of=await old.json(),a=await caches.open(ASSETS);for(const k in of)if(!nf[k]||nf[k][1]!==of[k][1])await a.delete(new Request(k))}
    await m.put("files.json",new Response(JSON.stringify(nf)))}catch(x){}
  self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("harf-core-")&&k!==CORE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  const isPage=r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("/index.html");
  if(isPage){e.respondWith(fetch(r.url,{cache:"no-cache",credentials:"same-origin"}).then(res=>{if(!res.ok)throw 0;const cp=res.clone();caches.open(CORE).then(c=>c.put("index.html",cp));return res}).catch(()=>caches.match("index.html")));return}
  if(u.pathname.endsWith("files.json")||u.pathname.endsWith("sw.js"))return;
  e.respondWith((async()=>{const hit=await caches.match(r,{ignoreSearch:true});if(hit)return hit;
    const res=await fetch(r);if(res.ok){const cp=res.clone();caches.open(ASSETS).then(c=>c.put(r,cp))}return res})())});
