/* e27 · videos de las clases. Para agregar uno: una línea en VID (idioma → índice de unidad → archivo y minutos).
   src puede ser una ruta del sitio (video/…) o una dirección completa (por ejemplo Cloudflare R2).
   Se ve en: la tarjeta «Continuar» del inicio, un ícono en la unidad del mapa y el selector de partes. Solo aparece cuando el archivo responde. */
(function(){
/* poster: un cuadro real del propio video; ar: proporción del video (ancho/alto). Los videos de los otros idiomas usan este mismo reproductor. */
var VID={tr:{0:{src:"video/tr-a1-u01.mp4",r2:"https://pub-2d7879c45ee64a17b321ff1a948a4c59.r2.dev/tr/a1/u01.mp4",min:13,poster:"video/tr-a1-u01.jpg",ar:9/16,t:"Sonidos del turco"},1:{src:"video/tr-a1-u02.mp4",r2:"https://pub-2d7879c45ee64a17b321ff1a948a4c59.r2.dev/tr/a1/u02.mp4",min:15,poster:"video/tr-a1-u02.jpg",ar:9/16,t:"Saludos y presentarte"}}},ok={};
window.E27={VID:VID,open:openFull};
function L_(){try{return S.lang}catch(_){return ""}}
function log(k,o){try{window.H82&&H82.log(k,o)}catch(_){window.__hc&&__hc(_)}}
function vOf(l,ui){var v=(VID[l]||{})[ui];if(typeof v==="string")v={src:v,min:13};return v||null}
function avail(v){return exists(v.src).then(function(y){if(y||!v.r2)return y;v.src=v.r2;return true})}
function exists(src){if(ok[src]!=null)return Promise.resolve(ok[src]);
  if(/^https?:\/\//.test(src)&&src.indexOf(location.origin)!==0){ok[src]=true;return Promise.resolve(true)}
  if(typeof fetch!=="function")return Promise.resolve(false);
  return fetch(src,{method:"HEAD",cache:"no-store"}).then(function(r){var t=r.headers.get("content-type")||"";ok[src]=r.ok&&!/html/.test(t);return ok[src]}).catch(function(){return false})}
var PLAY='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
/* reproductor a pantalla completa */
var XI='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>';
var PAU='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>';
var PLB='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
var B10='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M11 6L5 12l6 6M19 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function tm(x){x=Math.max(0,Math.floor(x||0));return Math.floor(x/60)+":"+("0"+x%60).slice(-2)}
/* reproductor a pantalla completa: el video del tamaño exacto de su cuadro (sin franjas) y controles propios en la paleta de papel */
function openFull(l,ui){var v=vOf(l,ui);if(!v)return;closeFull();
  var d=document.createElement("div");d.className="e27full";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","Video de la clase");
  d.innerHTML='<div class="e27fh"><div><p class="e27fk">Unidad '+(ui+1)+' · la clase en video</p><p class="e27fn">'+(v.t?v.t+' · ':'')+v.min+' min · opcional</p></div><button type="button" class="e27x" data-e27x aria-label="Cerrar video">'+XI+'</button></div>'+
    '<div class="e27st"><video class="e27fv" playsinline webkit-playsinline preload="metadata"'+(v.poster?' poster="'+v.poster+'"':'')+' src="'+v.src+'"></video><button type="button" class="e27big" data-e27c="pp" aria-label="Reproducir">'+PLB+'</button></div>'+
    '<div class="e27bar"><button type="button" class="e27b e27pp" data-e27c="pp" aria-label="Reproducir">'+PLB+'</button><button type="button" class="e27b e27bk" data-e27c="back" aria-label="Regresar 10 segundos">'+B10+'</button>'+
    '<span class="e27t e27cur">0:00</span><input class="e27r" type="range" min="0" max="1000" step="1" value="0" aria-label="Avance del video"><span class="e27t e27dur">'+v.min+':00</span>'+
    '<button type="button" class="e27b e27sp" data-e27c="sp" aria-label="Velocidad">1×</button></div>';
  document.body.appendChild(d);document.body.classList.add("e27open");var vid=d.querySelector("video"),st=d.querySelector(".e27st"),r=d.querySelector(".e27r"),cur=d.querySelector(".e27cur"),dur=d.querySelector(".e27dur"),drag=false;
  var ratio=v.ar||9/16;
  function fit(){var bw=st.clientWidth,bh=st.clientHeight;if(!bw||!bh)return;var w=bw,h=w/ratio;if(h>bh){h=bh;w=h*ratio}vid.style.width=Math.round(w)+"px";vid.style.height=Math.round(h)+"px"}
  d.__fit=fit;fit();window.addEventListener("resize",fit);
  vid.addEventListener("error",function(){if(v.r2&&vid.src.indexOf(v.r2)<0){vid.src=v.r2;v.src=v.r2;try{vid.play()}catch(_){window.__hc&&__hc(_)}}});
  vid.addEventListener("loadedmetadata",function(){if(vid.videoWidth&&vid.videoHeight){ratio=vid.videoWidth/vid.videoHeight;fit()}dur.textContent=tm(vid.duration)});
  function ui2(){var on=!vid.paused&&!vid.ended;d.classList.toggle("on",on);d.querySelectorAll('[data-e27c="pp"]').forEach(function(b){b.setAttribute("aria-label",on?"Pausar":"Reproducir")});var p=d.querySelector(".e27pp");if(p)p.innerHTML=on?PAU:PLB}
  vid.addEventListener("play",ui2);vid.addEventListener("pause",ui2);vid.addEventListener("ended",ui2);
  vid.addEventListener("timeupdate",function(){if(drag||!vid.duration)return;r.value=Math.round(vid.currentTime/vid.duration*1000);r.style.setProperty("--p",(r.value/10)+"%");cur.textContent=tm(vid.currentTime)});
  r.addEventListener("input",function(){drag=true;r.style.setProperty("--p",(r.value/10)+"%");if(vid.duration)cur.textContent=tm(r.value/1000*vid.duration)});
  r.addEventListener("change",function(){drag=false;if(vid.duration)vid.currentTime=r.value/1000*vid.duration});
  vid.addEventListener("click",function(){toggle(d)});
  vid.addEventListener("play",function(){log("e27_play",{u:ui,w:"full"})},{once:true});
  try{var p=vid.play();if(p&&p.catch)p.catch(function(){ui2()})}catch(_){window.__hc&&__hc(_)}
  setTimeout(function(){var b=d.querySelector(".e27x");if(b)try{b.focus({preventScroll:true})}catch(_){window.__hc&&__hc(_)}},60)}
function toggle(d){var vid=d&&d.querySelector("video");if(!vid)return;if(vid.paused||vid.ended){try{var p=vid.play();if(p&&p.catch)p.catch(function(){})}catch(_){window.__hc&&__hc(_)}}else vid.pause()}
var SPEEDS=[1,1.25,.75];
function ctl(d,k){var vid=d.querySelector("video");if(!vid)return;
  if(k==="pp")toggle(d);
  else if(k==="back"){vid.currentTime=Math.max(0,vid.currentTime-10)}
  else if(k==="fwd"){vid.currentTime=Math.min(vid.duration||1e9,vid.currentTime+10)}
  else if(k==="sp"){var i=(SPEEDS.indexOf(vid.playbackRate)+1)%SPEEDS.length;vid.playbackRate=SPEEDS[i];var b=d.querySelector(".e27sp");if(b){b.textContent=String(SPEEDS[i]).replace(".",",")+"×";b.setAttribute("aria-label","Velocidad "+b.textContent)}}}
function closeFull(){var d=document.querySelector(".e27full");if(!d)return;var v=d.querySelector("video");try{v.pause()}catch(_){window.__hc&&__hc(_)}if(d.__fit)window.removeEventListener("resize",d.__fit);d.remove();document.body.classList.remove("e27open")}
/* selector de partes: tarjeta con miniatura que abre el reproductor */
function thumb(v,cls){return v.poster?'<span class="'+cls+'"><img src="'+v.poster+'" alt="" loading="lazy" decoding="async"><i>'+PLAY+'</i></span>':'<span class="'+cls+' e27nt"><i>'+PLAY+'</i></span>'}
function box(v,ui){return '<div class="e27v"><button type="button" class="e27vc" data-e27v="'+ui+'">'+thumb(v,"e27vt")+'<span class="e27vx"><b>La clase en video</b><small>'+v.min+' min · opcional</small><span>Puedes verla antes o después de las partes.</span></span></button></div>'}
function add(ov){if(!ov||ov.__e27)return;ov.__e27=1;var ui=+ov.dataset.u,v=vOf(L_(),ui);if(!v)return;
  avail(v).then(function(y){if(!y||!document.body.contains(ov))return;var sh=ov.querySelector(".e23-sh");if(!sh||sh.querySelector(".e27v"))return;sh.insertAdjacentHTML("beforeend",box(v,ui));})}
/* tarjeta Continuar: el video de esta unidad, o el último de las unidades anteriores */
function hero(){var h=document.querySelector(".e23-hero");if(!h||h.querySelector(".e27hb"))return;var l=L_(),m=(h.textContent||"").match(/Unidad\s+(\d+)/);if(!m)return;
  var cur=+m[1]-1,list=Object.keys(VID[l]||{}).map(Number).filter(function(i){return i<=cur}).sort(function(a,b){return b-a}),ui=list[0];if(ui==null){if(!h.querySelector(".e27nx"))nextV(h,l,cur);return}var v=vOf(l,ui);
  avail(v).then(function(y){if(!y||!document.body.contains(h)||h.querySelector(".e27hb"))return;
    var t=ui===cur?"Ver la clase en video · "+v.min+" min":"Video de la unidad "+(ui+1)+" · "+v.min+" min";
    var b='<button class="e27hb'+(v.poster?' e27hbt':'')+'" data-e27v="'+ui+'">'+(v.poster?thumb(v,"e27ht"):PLAY)+'<span>'+t+'</span></button>',pts=h.querySelector(".e23-pts");
    if(pts)pts.insertAdjacentHTML("afterend",b);else h.insertAdjacentHTML("beforeend",b);nextV(h,l,cur)})}
function nextV(h,l,cur){var nx=Object.keys(VID[l]||{}).map(Number).filter(function(i){return i>cur}).sort(function(a,b){return a-b})[0];if(nx==null)return;var v=vOf(l,nx);
  avail(v).then(function(y){if(!y||!document.body.contains(h)||h.querySelector(".e27nx"))return;var hb=h.querySelector(".e27hb");
    var b='<button class="e27hb e27nx'+(v.poster?' e27hbt':'')+'" data-e27v="'+nx+'">'+(v.poster?thumb(v,"e27ht"):PLAY)+'<span><small>Adelanto · se abre aunque no hayas llegado</small>Video de la unidad '+(nx+1)+(v.t?' · '+v.t:'')+' · '+v.min+' min</span></button>';
    if(hb)hb.insertAdjacentHTML("afterend",b);else h.insertAdjacentHTML("beforeend",b)})}
/* mapa: ícono de video en las unidades que tienen uno */
function map(root){var l=L_(),V=VID[l];if(!V)return;(root||document).querySelectorAll('button[aria-label^="Unidad "]').forEach(function(b){if(b.querySelector(".e27vb"))return;
  var m=b.getAttribute("aria-label").match(/^Unidad (\d+)\b/);if(!m)return;var ui=+m[1]-1,v=vOf(l,ui);if(!v)return;
  avail(v).then(function(y){if(!y||b.querySelector(".e27vb"))return;if(getComputedStyle(b).position==="static")b.style.position="relative";
    b.insertAdjacentHTML("beforeend",'<span class="e27vb" data-e27v="'+ui+'" title="Ver el video de la unidad '+(ui+1)+'">'+PLAY+'</span>');b.setAttribute("aria-label",b.getAttribute("aria-label")+" · con video")})})}
function sheetV(sh){if(!sh||sh.querySelector(".e27sv"))return;var l=L_(),m=(sh.textContent||"").match(/Unidad (\d+)/);if(!m)return;var ui=+m[1]-1,v=vOf(l,ui);if(!v)return;
  avail(v).then(function(y){if(!y||!document.body.contains(sh)||sh.querySelector(".e27sv"))return;var h4=sh.querySelector("h4");
    var b='<button type="button" class="e27hb e27sv'+(v.poster?' e27hbt':'')+'" data-e27v="'+ui+'">'+(v.poster?thumb(v,"e27ht"):PLAY)+'<span>Ver el video de esta unidad · '+v.min+' min</span></button>';
    if(h4)h4.insertAdjacentHTML("afterend",b);else sh.insertAdjacentHTML("afterbegin",b)})}
var pend=0;function deco(){if(pend)return;pend=1;(window.requestAnimationFrame||setTimeout)(function(){pend=0;try{hero();map();document.querySelectorAll(".nm-sh").forEach(sheetV)}catch(_){window.__hc&&__hc(_)}})}
new MutationObserver(function(ms){var any=0;ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.classList&&n.classList.contains("e23-ov"))add(n);any=1})});if(any)deco()}).observe(document.body,{childList:true,subtree:true});
deco();
document.addEventListener("click",function(e){var t=e.target&&e.target.closest;if(!t)return;
  var b=e.target.closest("[data-e27v]");if(b){e.preventDefault();e.stopPropagation();openFull(L_(),+b.dataset.e27v);return}
  if(e.target.closest("[data-e27x]")||e.target.classList&&e.target.classList.contains("e27full")){closeFull();return}
  var c=e.target.closest(".e27full [data-e27c]");if(c){e.preventDefault();e.stopPropagation();ctl(c.closest(".e27full"),c.dataset.e27c);return}
},true);
document.addEventListener("keydown",function(e){var d=document.querySelector(".e27full");if(!d)return;
  if(e.key==="Escape"){e.stopImmediatePropagation();closeFull();return}
  var tg=e.target&&e.target.tagName;if(tg==="INPUT"&&(e.key==="ArrowLeft"||e.key==="ArrowRight"))return;
  if(e.key===" "||e.key==="k"||e.key==="K"){if(tg==="BUTTON"&&e.key===" ")return;e.preventDefault();e.stopImmediatePropagation();toggle(d)}
  else if(e.key==="ArrowLeft"){e.preventDefault();e.stopImmediatePropagation();ctl(d,"back")}
  else if(e.key==="ArrowRight"){e.preventDefault();e.stopImmediatePropagation();ctl(d,"fwd")}},true);
})();
