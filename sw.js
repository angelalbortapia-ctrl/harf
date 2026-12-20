/* Harf: abre al instante y funciona sin internet. v221: la página y el contenido salen de lo guardado en el teléfono;
   cada versión nueva se baja completa por detrás (install) y solo entonces se activa, así nunca se mezcla lo viejo con lo nuevo. */
const V="v296-8aa3edaedd641b",CORE="harf-core-"+V,ASSETS="harf-assets",META="harf-meta";
const CORE_FILES=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/apple-touch-icon.png","audio/sfx.json","audio/mz.json","fonts/dmserif.woff2","stories/covers.json","content/ar.js","content/video.js","content/rva.js","content/mx.js","content/juegos.js","content/tr.js","content/clase-tr.js","content/clase-ar.js","content/clase-en.js","content/clase-fr.js","content/clase-zh.js","content/arreglos.js","content/gram-zh-b1.js","content/gram-zh-b2.js","content/gram-ar-b1.js","content/gram-tr-b1.js","content/gram-en-b1.js","content/gram-fr-b1.js","content/gram-ar-b2.js","content/gram-tr-b2.js","content/gram-ar-c1.js","content/gram-tr-c1.js","content/gram-en-b2.js","content/gram-fr-b2.js","content/gram-en-c1.js","content/gram-fr-c1.js","content/gram-ar-c2.js","content/gram-tr-c2.js","content/gram-zh-c1.js","content/gram-zh-c2.js","content/gram-en-c2.js","content/gram-fr-c2.js","content/app/0044a428b772.js","content/app/0455ccf57d47.js","content/app/05e527192b36.js","content/app/06707cbaeae3.js","content/app/1177b85abc46.js","content/app/11e057eec7a1.js","content/app/12c8872de328.js","content/app/17ed8c2fc5ea.js","content/app/19adbf2451eb.js","content/app/19dde7541167.js","content/app/1e47e8f467f9.js","content/app/2104055e8710.js","content/app/246d52bf52bc.js","content/app/2be6f3ef08fe.js","content/app/304fa1e3d5c0.js","content/app/335deb801da4.js","content/app/39698d7a4cca.js","content/app/3ec6056312b3.js","content/app/47be8e0e9304.js","content/app/4ba603038a7d.js","content/app/4c6670aa7635.js","content/app/501f3235bf17.js","content/app/54b84e8dbef6.js","content/app/5ac22402474d.js","content/app/5bc77883b9c1.js","content/app/5d73041ca6d8.js","content/app/5da6a69fceec.js","content/app/6043ce61eb8f.js","content/app/628c38a9ded8.js","content/app/63bd00b8c77a.js","content/app/65d076057bab.js","content/app/668d87d9aa20.js","content/app/7950640c5a48.js","content/app/79f3858a7a1a.js","content/app/7a5bb9924a58.js","content/app/7cf8f9f1784a.js","content/app/8357b18ce006.js","content/app/850d531bc3ca.js","content/app/862623be16b9.js","content/app/902f7eca95de.js","content/app/97ad73ca35cc.js","content/app/ad3d0762b2a7.js","content/app/af49bd3bdbdc.js","content/app/b2cff3858860.js","content/app/b9b5d90b2ccf.js","content/app/bd50b1128774.js","content/app/bf1e8b15c19b.js","content/app/c5db3982f7f6.js","content/app/c8088b9225c1.js","content/app/cc278def231b.js","content/app/cc5bb48e301c.js","content/app/ce7bf4f73004.js","content/app/ceaf916e7818.js","content/app/cf106998400d.js","content/app/d90c7094e1cc.js","content/app/d96c2b4b65f1.js","content/app/d9800299fa9f.js","content/app/dd32046f3a78.js","content/app/e2289b257386.js","content/app/e239df880df4.js","content/app/f0c9c7d81726.js","content/app/f330efff4a39.js","content/app/f46895b8fcf4.js","content/app/f63955bf7917.js","content/app/f9a4a289ba49.js","content/app/fafb6254132f.js","content/app/fce3f0b245df.js"];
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
