/* Harf: funciona sin internet. index.html se pide primero a la red (para recibir cambios); lo demás sale de la caché. */
const V="v219-d0641a50b3",CORE="harf-core-"+V,ASSETS="harf-assets",META="harf-meta";
const CORE_FILES=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/apple-touch-icon.png","audio/sfx.json","audio/mz.json","fonts/dmserif.woff2","stories/covers.json","content/ar.js","content/video.js","content/tr.js","content/clase-tr.js","content/clase-ar.js","content/clase-en.js","content/clase-fr.js","content/clase-zh.js","content/arreglos.js","content/gram-zh-b1.js","content/gram-zh-b2.js","content/gram-ar-b1.js","content/gram-tr-b1.js","content/gram-en-b1.js","content/gram-fr-b1.js","content/gram-ar-b2.js","content/gram-tr-b2.js","content/gram-ar-c1.js","content/gram-tr-c1.js","content/gram-en-b2.js","content/gram-fr-b2.js","content/gram-en-c1.js","content/gram-fr-c1.js","content/gram-ar-c2.js","content/gram-tr-c2.js","content/gram-zh-c1.js","content/gram-zh-c2.js","content/gram-en-c2.js","content/gram-fr-c2.js"];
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
  /* página y contenido del curso: primero la red (versión nueva), con tope de 6 s; sin internet sale de la caché */
  const net=(url,key,ms)=>Promise.race([fetch(url,{cache:"no-cache",credentials:"same-origin"}).then(res=>{if(!res.ok)throw 0;const cp=res.clone();caches.open(CORE).then(c=>c.put(key,cp));return res}),new Promise((_,no)=>setTimeout(no,ms||6000))]).catch(()=>caches.match(key,{ignoreSearch:true}).then(h=>h||fetch(url)));
  /* v218: la página pesa ~4 MB; con 6 s en datos móviles salía la copia vieja. Se espera hasta 15 s (sin internet sale la copia al instante) */
 if(isPage){e.respondWith(net(r.url,"index.html",15000));return}
  if(/\/content\/[a-z-]+\.js$/.test(u.pathname)){e.respondWith(net(u.href,"content/"+u.pathname.split("/").pop()));return}
  if(u.pathname.endsWith("files.json")||u.pathname.endsWith("sw.js"))return;
  e.respondWith((async()=>{const hit=await caches.match(r,{ignoreSearch:true});if(hit)return hit;
    const res=await fetch(r);if(res.ok){const cp=res.clone();caches.open(ASSETS).then(c=>c.put(r,cp))}return res})())});
