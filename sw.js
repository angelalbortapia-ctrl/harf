/* Harf: abre al instante y funciona sin internet. v221: la página y el contenido salen de lo guardado en el teléfono;
   cada versión nueva se baja completa por detrás (install) y solo entonces se activa, así nunca se mezcla lo viejo con lo nuevo. */
const V="v332-4d97720bd469e4",CORE="harf-core-"+V,ASSETS="harf-assets",META="harf-meta";
const CORE_FILES=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/apple-touch-icon.png","audio/sfx.json","audio/mz.json","fonts/dmserif.woff2","stories/covers.json","content/ar.js","content/video.js","content/rva.js","content/mx.js","content/juegos.js","content/tr.js","content/clase-tr.js","content/clase-ar.js","content/clase-en.js","content/clase-fr.js","content/clase-zh.js","content/arreglos.js","content/gram-zh-b1.js","content/gram-zh-b2.js","content/gram-ar-b1.js","content/gram-tr-b1.js","content/gram-en-b1.js","content/gram-fr-b1.js","content/gram-ar-b2.js","content/gram-tr-b2.js","content/gram-ar-c1.js","content/gram-tr-c1.js","content/gram-en-b2.js","content/gram-fr-b2.js","content/gram-en-c1.js","content/gram-fr-c1.js","content/gram-ar-c2.js","content/gram-tr-c2.js","content/gram-zh-c1.js","content/gram-zh-c2.js","content/gram-en-c2.js","content/gram-fr-c2.js","content/app/0cab7c93114d.js","content/app/140fc317461e.js","content/app/19e85bbba796.js","content/app/1c302d77a3e4.js","content/app/1cf904c54fab.js","content/app/2c309feae0ad.js","content/app/2ddcf983a681.js","content/app/2f7ae5236685.js","content/app/31a177ec2508.js","content/app/335deb801da4.js","content/app/348a94191f4a.js","content/app/399db1b0ef46.js","content/app/40d1b0c4b092.js","content/app/43241db8d9cc.js","content/app/45981b1ee3ab.js","content/app/48c44568f114.js","content/app/4c6670aa7635.js","content/app/4e32a5af5f61.js","content/app/505bf634f3e7.js","content/app/5110dfd19977.js","content/app/53e21f6c9fc3.js","content/app/56528f8b4587.js","content/app/5a2f2b7fb09c.js","content/app/5f52bd466917.js","content/app/6428bbd319d0.js","content/app/650c7d7fbc2f.js","content/app/6b0380e5fb1b.js","content/app/6b0f00b2312e.js","content/app/6fe7c6286888.js","content/app/72538dd6a1ed.js","content/app/74c4f2fdde4e.js","content/app/76a021a6cf46.js","content/app/77528462fa54.js","content/app/7edcc65a31a2.js","content/app/8665c1a74605.js","content/app/89f7c7a2040f.js","content/app/89f8a14bba95.js","content/app/8dba01ae3af6.js","content/app/8edbcc266d29.js","content/app/91b69d8200d4.js","content/app/92e5e776e291.js","content/app/93cab064620c.js","content/app/9b621e3feb79.js","content/app/a0a2efe6c9b6.js","content/app/a0b7be65fcd1.js","content/app/a7b4397ea506.js","content/app/aca381c28386.js","content/app/af49bd3bdbdc.js","content/app/b0030430a831.js","content/app/b3200fb51e15.js","content/app/b86c11bbda7f.js","content/app/b9c2f7d19dcb.js","content/app/bb43783e7c68.js","content/app/bc015df41117.js","content/app/bf1e8b15c19b.js","content/app/bf9cebfcf501.js","content/app/bfca6048407c.js","content/app/c18e98e6e354.js","content/app/c4a557534e24.js","content/app/cb37ab31c327.js","content/app/cbb1e7aa9b96.js","content/app/cc23d8841ce4.js","content/app/cc3e009f4f38.js","content/app/cd2a48a1bf51.js","content/app/d1a7cdb9d8fc.js","content/app/d2137ee0a782.js","content/app/d293cb1878ac.js","content/app/d7cff7a2a0b1.js","content/app/daa7d9eb5937.js","content/app/dc24e95a8767.js","content/app/e2a6eac5256a.js","content/app/e32f5629323d.js","content/app/e885da2258ff.js","content/app/e9bc1ac7345b.js","content/app/eb8c2104b5c0.js","content/app/f2b997b2a1af.js","content/app/f9e01365e4d2.js","content/app/fb100b9b3a4a.js","content/app/fed9110dab9b.js"];
const FONTS="harf-fonts",KEEP=[CORE,ASSETS,META,FONTS];
const bust=u=>u+(u.includes("?")?"&":"?")+"sw="+encodeURIComponent(V);
async function grab(c,u,tries,check){for(let k=0;k<tries;k++){try{const r=await fetch(bust(u)+(k?"&t="+k:""),{cache:"reload",credentials:"same-origin"});
  if(r.ok){if(check&&!check(await r.clone().text()))continue;await c.put(u,r);return true}}catch(x){}}return false}
self.addEventListener("install",e=>{e.waitUntil((async()=>{
  const c=await caches.open(CORE);
  /* la página tiene que ser exactamente de esta versión (la CDN a veces da la anterior unos minutos) */
  const ver='VER="'+V.split("-")[0]+'"';
  if(!await grab(c,"index.html",4,t=>t.includes(ver)))throw new Error("pagina");
  /* v281 · app.html es la misma página con los scripts grandes en archivos aparte (el teléfono los compila en segundo plano y guarda lo compilado); si llega completa y de esta versión, se usa como la página */
  try{for(let k=0;k<3;k++){const r=await fetch(bust("app.html")+(k?"&t="+k:""),{cache:"reload",credentials:"same-origin"});if(r.ok){const t=await r.clone().text();if(t.includes(ver)&&t.includes('data-app="1"')){await c.put("index.html",new Response(t,{headers:{"Content-Type":"text/html; charset=utf-8"}}));break}}}}catch(x){}
  const rest=CORE_FILES.filter(u=>u!=="./"&&u!=="index.html");
  const okC=await Promise.all(rest.map(u=>grab(c,u,/^content\//.test(u)?3:1)));
  if(rest.some((u,i)=>/^content\//.test(u)&&!okC[i]))throw new Error("contenido");
  /* archivos que cambiaron desde la versión anterior: se sacan de la caché para que se bajen nuevos */
  try{const nf=await (await fetch("files.json",{cache:"reload"})).json();const m=await caches.open(META);const old=await m.match("files.json");
    if(old){const of=await old.json(),a=await caches.open(ASSETS);for(const k in of)if(!nf[k]||nf[k][1]!==of[k][1])await a.delete(new Request(k))}
    await m.put("files.json",new Response(JSON.stringify(nf)))}catch(x){}
  self.skipWaiting()})())});
/* al activarse borra las cachés de versiones viejas (no toca el audio guardado harf-voz-* ni la IA) */
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("harf-")&&!k.startsWith("harf-voz-")&&!KEEP.includes(k))await caches.delete(k);await self.clients.claim()})())});
const fromCore=key=>caches.open(CORE).then(c=>c.match(key,{ignoreSearch:true})).then(h=>h||caches.match(key,{ignoreSearch:true}));
const net=(url,key,ms)=>Promise.race([fetch(url,{cache:"no-cache",credentials:"same-origin"}).then(res=>{if(!res.ok)throw 0;const cp=res.clone();caches.open(CORE).then(c=>c.put(key,cp));return res}),new Promise((_,no)=>setTimeout(no,ms||6000))]).catch(()=>caches.match(key,{ignoreSearch:true}).then(h=>h||fetch(url)));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){e.respondWith(caches.open(FONTS).then(async c=>{const hit=await c.match(r);const up=fetch(r).then(res=>{if(res.ok||res.type==="opaque")c.put(r,res.clone());return res}).catch(()=>hit);if(hit){if(u.hostname==="fonts.googleapis.com")e.waitUntil(up);return hit}return up}));return}
  if(u.origin!==location.origin)return;
  const isPage=r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("/index.html");
  /* página y contenido: primero lo guardado (al instante); solo si no hay copia se pide a la red */
  if(isPage){e.respondWith(fromCore("index.html").then(h=>h||net(r.url,"index.html",15000)));return}
  if(/\/content\/[a-z0-9-]+\.js$/.test(u.pathname)){const k="content/"+u.pathname.split("/").pop();e.respondWith(fromCore(k).then(h=>h||net(u.href,k)));return}
  if(u.pathname.endsWith("files.json")||u.pathname.endsWith("sw.js"))return;
  if(/\/video\/[^/]+\.(mp4|m4v|webm)$/.test(u.pathname))return; /* e27 · video: directo a la red, sin caché */
  e.respondWith((async()=>{const hit=await caches.match(r,{ignoreSearch:true});if(hit)return hit;
    const res=await fetch(r);if(res.ok){const cp=res.clone();caches.open(ASSETS).then(c=>c.put(r,cp))}return res})())});
/* v259 · avisos de repaso (Web Push): se muestran y al tocarlos abren el repaso */
self.addEventListener("push",e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){try{d={body:e.data.text()}}catch(y){}}
  e.waitUntil(self.registration.showNotification(d.title||"Harf",{body:d.body||"Tienes tarjetas por repasar.",tag:d.tag||"harf-repaso",icon:"icons/icon-192.png",badge:"icons/icon-192.png",data:{url:d.url||"./?rep=1"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||"./?rep=1";
  e.waitUntil((async()=>{let l="";try{l=new URL(url,self.registration.scope).searchParams.get("l")||""}catch(x){}
    const cs=await clients.matchAll({type:"window",includeUncontrolled:true});
    for(const c of cs){try{c.postMessage({rep:1,l});if("focus" in c)return c.focus()}catch(x){}}
    return clients.openWindow(new URL(url,self.registration.scope).href)})())});
