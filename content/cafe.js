/* Café de Estambul · la entrada en Practicar y en Repaso (solo turco), el respaldo de tu café y la carga del juego al abrirlo.
   El juego vive en cafe/ y no se baja hasta que lo tocas. Fuente y licencias: cafe/LEEME.md */
(function(){"use strict";if(window.CAFE)return;var hc=window.__hc||function(){},J="cafe/cafe-668fb149.js",P="cafe/portada-872bba26.webp",pide=null,abriendo=0;
var C=window.CAFE={
carga:function(){if(window.CafeEstambul)return Promise.resolve();return pide=pide||new Promise(function(si,no){var s=document.createElement("script");s.src=J;s.onload=function(){window.CafeEstambul?si():no(new Error("cafe"))};s.onerror=function(){pide=null;s.remove();no(new Error("cafe"))};document.head.appendChild(s)})},
abre:function(){if(abriendo)return Promise.resolve();abriendo=1;return C.carga().then(function(){return window.CafeEstambul.abrir(function(){try{render()}catch(e){hc(e)}})}).then(function(g){abriendo=0;return g},function(e){abriendo=0;hc(e);try{toast("No se pudo abrir el café. Revisa tu internet.")}catch(_){hc(_)}})}};
var st=document.createElement("style");st.textContent='html.th-brut:root body #view .cafe{order:0!important;display:block;position:relative;overflow:hidden;width:100%;height:168px;padding:0;border:0;border-radius:24px;text-align:left;background:#e9cfa9 center 38%/cover no-repeat;box-shadow:0 1px 3px rgba(59,42,26,.14);transition:transform .34s cubic-bezier(.3,1.7,.5,1)}html.th-brut:root body #view .cafe.chi{height:104px;margin:14px 0 0;background-position:right 40%}html.th-brut:root body #view .cafe:active{transform:scale(.975)}.cafe>span{position:absolute;left:10px;bottom:10px;right:10px;padding:9px 14px 11px;border-radius:17px;background:rgba(255,250,242,.95);color:#33211a}.cafe b{display:block;font:600 21px/1.15 var(--f-disp,Fraunces,Georgia,serif)}.cafe small{display:block;margin-top:2px;font:500 14px/1.3 var(--f,sans-serif);color:#5f4638}';document.head.appendChild(st);
function dice(){var k=S.kf&&typeof S.kf==="object"?S.kf:{};return k.d?"Día "+(k.d+1)+" · "+(k.m||0)+(k.m===1?" lira":" liras"):"Atiende en turco con las palabras que ya viste"}
function entrada(){if(S.lang!=="tr"||(typeof lesson!=="undefined"&&lesson))return;var h=null,chi=0,v=document.querySelector("#view");if(!v||v.querySelector(".cafe"))return;
  if(tab==="lib"&&typeof libTab==="function"&&libTab()==="prac")h=v.querySelector(".phome");else if(tab==="review"&&typeof review!=="undefined"&&!review){h=v.querySelector(".rva-main");chi=1}if(!h)return;
  var b=document.createElement("button");b.type="button";b.className="cafe"+(chi?" chi":"");b.dataset.cafe="1";b.style.backgroundImage="url("+P+")";b.innerHTML="<span><b>Café de Estambul</b><small>"+dice()+"</small></span>";
  if(chi)h.after(b);else{var a=h.querySelector(".a90");a?a.after(b):h.prepend(b)}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-cafe]");if(!b)return;e.preventDefault();e.stopPropagation();b.style.opacity=".75";C.abre().then(function(){b.style.opacity=""})},true);
/* respaldo: el café viaja con tu avance; si hay dos, gana el que más ha ganado y se juntan compras y palabras */
var ob=function(x){return x&&typeof x==="object"&&!Array.isArray(x)};
C.junta=function(a,b){if(!ob(b))return a;if(!ob(a))return b;var g=(b.tot||0)>(a.tot||0)?b:a,o=g===a?b:a,r=JSON.parse(JSON.stringify(g));["com","loc"].forEach(function(k){r[k]=(Array.isArray(g[k])?g[k]:[]).concat(Array.isArray(o[k])?o[k]:[]).filter(function(x,i,l){return typeof x==="string"&&l.indexOf(x)===i})});
  r.w=ob(r.w)?r.w:{};for(var w in ob(o.w)?o.w:{}){var x=o.w[w],y=r.w[w];if(Array.isArray(x)&&(!Array.isArray(y)||(x[2]||0)>(y[2]||0)))r.w[w]=x.slice(0,3)}r.g=ob(r.g)?r.g:{};for(var p in ob(o.g)?o.g:{})r.g[p]=Math.max(r.g[p]||0,o.g[p]||0);r.mejor=Math.max(g.mejor||0,o.mejor||0);return r};
if(typeof snapshot==="function"){var _s=snapshot;snapshot=function(){var x=_s.apply(this,arguments);try{if(x&&x.data&&ob(S.kf))x.data.cafe=JSON.parse(JSON.stringify(S.kf))}catch(e){hc(e)}return x}}
if(typeof mergeRemote==="function"){var _m=mergeRemote;mergeRemote=function(r){var z=_m.apply(this,arguments);try{var d=r&&r.data&&r.data.cafe;if(ob(d)&&!window.__cafe)S.kf=C.junta(S.kf,d)}catch(e){hc(e)}return z}}
var _r=render;render=function(){var r=_r.apply(this,arguments);try{entrada()}catch(e){hc(e)}return r};
try{entrada()}catch(e){hc(e)}
})();
