/* Harf: abre al instante y funciona sin internet. v221: la página y el contenido salen de lo guardado en el teléfono;
   cada versión nueva se baja completa por detrás (install) y solo entonces se activa, así nunca se mezcla lo viejo con lo nuevo. */
const V="v383-ed5079eebb3c1c",CORE="harf-core-"+V,ASSETS="harf-assets",META="harf-meta";
const CORE_FILES=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/apple-touch-icon.png","audio/sfx.json","audio/mz.json","audio/mascota.mp3","fonts/dmserif.woff2","stories/covers.json","content/ar.js","content/video.js","content/rva.js","content/mx.js","content/juegos.js","content/dibujos.js","content/leccion.js","content/piezas.js","content/cafe.js","content/e96.js","content/calle.js","content/misiones.js","content/viaje.js","content/queja.js","content/partes-tr.js","content/tr.js","content/clase-tr.js","content/clase-ar.js","content/clase-en.js","content/clase-fr.js","content/clase-zh.js","content/arreglos.js","content/gram-zh-b1.js","content/gram-zh-b2.js","content/gram-ar-b1.js","content/gram-tr-b1.js","content/gram-en-b1.js","content/gram-fr-b1.js","content/gram-ar-b2.js","content/gram-tr-b2.js","content/gram-ar-c1.js","content/gram-tr-c1.js","content/gram-en-b2.js","content/gram-fr-b2.js","content/gram-en-c1.js","content/gram-fr-c1.js","content/gram-ar-c2.js","content/gram-tr-c2.js","content/gram-zh-c1.js","content/gram-zh-c2.js","content/gram-en-c2.js","content/gram-fr-c2.js","content/moncho3d.js","content/inicio.js","content/album.js","img/cab/practicar.webp","img/cab/tutor.webp","img/cab/biblioteca.webp","content/app/02cc50f00823.js","content/app/059d37913f68.js","content/app/0644293a6d64.js","content/app/076d06b6b823.js","content/app/0ed32adeb1da.js","content/app/11d9568e3d90.js","content/app/160bece74512.js","content/app/187e4614b88d.js","content/app/1a38fbeb4c12.js","content/app/20a7da922b05.js","content/app/23aefd0bf43a.js","content/app/250b9684c36e.js","content/app/256e922d0dd1.js","content/app/25b30b8662de.js","content/app/279a8f5ce92d.js","content/app/2aab3165f351.js","content/app/2c5797e10b0b.js","content/app/2f278f485d7f.js","content/app/30e94035028a.js","content/app/3380986e859a.js","content/app/34c5daa1d4c0.js","content/app/34f0fbaedaec.js","content/app/34fe7f2914dd.js","content/app/3a4746cbd2f9.js","content/app/3fa9eaf5a040.js","content/app/432db2a46986.js","content/app/43e55ac8c721.js","content/app/4695598c5ff3.js","content/app/49a80ee47fa0.js","content/app/5223b0060199.js","content/app/52e122fe0c25.js","content/app/536854e0888e.js","content/app/58c3759fb1be.js","content/app/590b7c9ff836.js","content/app/5e46fe708c15.js","content/app/6622f75ff843.js","content/app/66bb69016c07.js","content/app/696bc5726805.js","content/app/70e8b071fc24.js","content/app/72182f78d309.js","content/app/725daa7cd08a.js","content/app/77d0a4103498.js","content/app/7d69143910b0.js","content/app/7db6c10f7e4e.js","content/app/8e38900a268a.js","content/app/8f3c30d35fa2.js","content/app/8fbba6313a3c.js","content/app/9008b2a50b83.js","content/app/94296404f55a.js","content/app/95084e99aee3.js","content/app/965f2af3bcf4.js","content/app/9f9b5a349765.js","content/app/a3c185dfe1e5.js","content/app/a44f7b800330.js","content/app/a861ea5ae489.js","content/app/abe8319831eb.js","content/app/b4d2bc9ce29f.js","content/app/b5b518469a2b.js","content/app/b905f03f817a.js","content/app/b9c096342d9d.js","content/app/b9f924a01f09.js","content/app/ba05b50c8c6d.js","content/app/bca5f2463f40.js","content/app/bec35f9470fe.js","content/app/bf1fc5f69b7e.js","content/app/c0b5c97fefa6.js","content/app/c0d0ab9593e4.js","content/app/c3bad62f15ba.js","content/app/c8d3122371b7.js","content/app/cc9edcda7657.js","content/app/cd9e6d889d02.js","content/app/cebab6317e61.js","content/app/ced0fb3d67a1.js","content/app/d4b8ee918b9f.js","content/app/da98f8a960ec.js","content/app/dd5f30065e98.js","content/app/e5df0e806290.js","content/app/e6ea1a305712.js","content/app/e94835a9ca86.js","content/app/ebdff2832f50.js","content/app/f08b81856345.js","content/app/f0e3aac187ca.js","content/app/f51c46db00ca.js","content/app/f83db60f54d4.js","content/app/f8a7a61e58b1.js","content/app/f9b9e059c32b.js","content/app/f9d41ca15fc6.js","content/app/fe1b49a6c48a.js"];
const FONTS="harf-fonts",KEEP=[CORE,ASSETS,META,FONTS];
const bust=u=>u+(u.includes("?")?"&":"?")+"sw="+encodeURIComponent(V);
async function grab(c,u,tries,check){for(let k=0;k<tries;k++){try{const r=await fetch(bust(u)+(k?"&t="+k:""),{cache:"reload",credentials:"same-origin"});
  if(r.ok){if(check&&!check(await r.clone().text()))continue;await c.put(u,r);return true}}catch(x){}}return false}
/* C2 + C8 (v333) · una sola página y solo lo que cambió:
   - primero app.html (la misma app con los scripts aparte); index.html completa solo si app.html no llega.
   - los scripts content/app/<huella>.js y los archivos cuya huella no cambió en files.json se copian de la versión
     anterior ya guardada en vez de bajarse otra vez. files.json trae "_core" = la versión para la que se calcularon. */
async function oldHit(u){for(const k of await caches.keys()){if(!k.startsWith("harf-core-")||k===CORE)continue;
  const h=await (await caches.open(k)).match(u,{ignoreSearch:true});if(h)return h}return null}
self.addEventListener("install",e=>{e.waitUntil((async()=>{
  const c=await caches.open(CORE);
  /* la página tiene que ser exactamente de esta versión (la CDN a veces da la anterior unos minutos) */
  const ver='VER="'+V.split("-")[0]+'"';
  let nf=null,of=null;
  try{nf=await (await fetch(bust("files.json"),{cache:"reload"})).json()}catch(x){}
  try{const o=await (await caches.open(META)).match("files.json");if(o)of=await o.json()}catch(x){}
  const same=u=>!!(nf&&of&&nf._core===V&&of._core&&nf[u]&&of[u]&&nf[u][1]===of[u][1]);
  let page=false;
  try{for(let k=0;k<3&&!page;k++){const r=await fetch(bust("app.html")+(k?"&t="+k:""),{cache:"reload",credentials:"same-origin"});if(r.ok){const t=await r.clone().text();if(t.includes(ver)&&t.includes('data-app="1"')){await c.put("index.html",new Response(t,{headers:{"Content-Type":"text/html; charset=utf-8"}}));page=true}}}}catch(x){}
  if(!page&&!await grab(c,"index.html",4,t=>t.includes(ver)))throw new Error("pagina");
  const rest=CORE_FILES.filter(u=>u!=="./"&&u!=="index.html");
  const okC=await Promise.all(rest.map(async u=>{
    if(/^content\/app\/[0-9a-f]+\.js$/.test(u)||same(u)){try{const h=await oldHit(u);if(h){await c.put(u,h);return true}}catch(x){}}
    return grab(c,u,/^content\//.test(u)?3:1)}));
  if(rest.some((u,i)=>/^content\//.test(u)&&!okC[i]))throw new Error("contenido");
  /* archivos que cambiaron desde la versión anterior: se sacan de la caché para que se bajen nuevos */
  try{const m=await caches.open(META);
    if(nf&&of){const a=await caches.open(ASSETS);for(const k in of)if(k!=="_core"&&(!nf[k]||nf[k][1]!==of[k][1]))await a.delete(new Request(k))}
    if(nf)await m.put("files.json",new Response(JSON.stringify(nf)))}catch(x){}
  self.skipWaiting()})())});
/* al activarse borra las cachés de versiones viejas (no toca el audio guardado harf-voz-* ni la IA) */
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("harf-")&&!k.startsWith("harf-voz-")&&!KEEP.includes(k))await caches.delete(k);await self.clients.claim()})())});
/* primero la dirección exacta: con ignoreSearch, Chrome revisa todas las entradas guardadas en cada búsqueda, y al abrir son más de 100 búsquedas */
const fromCore=key=>caches.open(CORE).then(c=>c.match(key).then(h=>h||c.match(key,{ignoreSearch:true}))).then(h=>h||caches.match(key,{ignoreSearch:true}));
const net=(url,key,ms)=>Promise.race([fetch(url,{cache:"no-cache",credentials:"same-origin"}).then(res=>{if(!res.ok)throw 0;const cp=res.clone();caches.open(CORE).then(c=>c.put(key,cp));return res}),new Promise((_,no)=>setTimeout(no,ms||6000))]).catch(()=>caches.match(key,{ignoreSearch:true}).then(h=>h||fetch(url)));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){e.respondWith(caches.open(FONTS).then(async c=>{const hit=await c.match(r);const up=fetch(r).then(res=>{if(res.ok||res.type==="opaque")c.put(r,res.clone());return res}).catch(()=>hit);if(hit){if(u.hostname==="fonts.googleapis.com")e.waitUntil(up);return hit}return up}));return}
  if(u.origin!==location.origin)return;
  const isPage=r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("/index.html");
  /* página y contenido: primero lo guardado (al instante); solo si no hay copia se pide a la red */
  if(isPage){e.respondWith(fromCore("index.html").then(h=>h||net(r.url,"index.html",15000)));return}
  if(/\/content\/(app\/)?[a-z0-9-]+\.js$/.test(u.pathname)){const k=u.pathname.slice(u.pathname.indexOf("/content/")+1);e.respondWith(fromCore(k).then(h=>h||net(u.href,k)));return}
  if(u.pathname.endsWith("files.json")||u.pathname.endsWith("sw.js"))return;
  if(/\/video\/[^/]+\.(mp4|m4v|webm)$/.test(u.pathname))return; /* e27 · video: directo a la red, sin caché */
  e.respondWith((async()=>{const hit=await (await caches.open(CORE)).match(r)||await (await caches.open(ASSETS)).match(r)||await caches.match(r);if(hit)return hit;
    let res;try{res=await fetch(r)}catch(x){const h=await caches.match(r,{ignoreSearch:true});if(h)return h;throw x}
    if(res.ok){const cp=res.clone();caches.open(ASSETS).then(c=>c.put(r,cp))}return res})())});
/* v259 · avisos de repaso (Web Push): se muestran y al tocarlos abren el repaso */
self.addEventListener("push",e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){try{d={body:e.data.text()}}catch(y){}}
  e.waitUntil(self.registration.showNotification(d.title||"Harf",{body:d.body||"Tienes tarjetas por repasar.",tag:d.tag||"harf-repaso",icon:"icons/icon-192.png",badge:"icons/icon-192.png",data:{url:d.url||"./?rep=1"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||"./?rep=1";
  e.waitUntil((async()=>{let l="";try{l=new URL(url,self.registration.scope).searchParams.get("l")||""}catch(x){}
    const cs=await clients.matchAll({type:"window",includeUncontrolled:true});
    for(const c of cs){try{c.postMessage({rep:1,l});if("focus" in c)return c.focus()}catch(x){}}
    return clients.openWindow(new URL(url,self.registration.scope).href)})())});
