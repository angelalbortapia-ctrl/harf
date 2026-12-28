/* e96 · el mapa de turco es la calle de locales (content/calle.js, se carga solo). Si no llega, falla o se elige el mapa de antes, sale el mapa de siempre. */
(function(){if(window.E96||!window.H54)return;var hc=window.__hc||function(){},H=H54,om=H.mount,oo=H.open,oc=H.close,oi=H.isOpen,pide=null,mal=0;
function si(){return !mal&&typeof S!=="undefined"&&(S.lang==="tr"||S.lang==="ar")&&S.mapaTr!=="antes"}
function falla(e){if(!mal){mal=1;hc(e)}}
function carga(){return pide||(pide=new Promise(function(ok,no){if(window.HCALLE)return ok();var s=document.createElement("script");s.src="content/calle.js";s.onload=ok;s.onerror=function(){no(new Error("calle"))};document.head.appendChild(s);setTimeout(function(){no(new Error("calle tarda"))},9000)}).then(function(){HCALLE.viejo=viejo})).then(trae)}
/* cada idioma con calle trae sus propias misiones: al cambiar de idioma se piden las que falten */
function trae(){var l=S.lang;return HCALLE.lista().then(function(){E96.ok=l;if(S.lang!==l&&si())return trae()})}
/* los niveles que aún no tienen edificios conservan el mapa de antes */
function viejo(lv){if(!lv)return oo.call(H);var b=document.createElement("button");b.dataset.nm="lv";b.dataset.lv=lv;b.hidden=true;document.body.appendChild(b);b.click();b.remove()}
function puede(){return !!(window.HCALLE&&HCALLE.puede())}
function antes(h){om.call(H,h);if(S.lang!=="tr"&&S.lang!=="ar"||mal)return;var i=h&&h.querySelector(".nm-inl");if(i&&(S.mapaTr==="antes"||E96.ok&&!puede()&&(S.lang==="tr"||HCALLE.puede3())))i.insertAdjacentHTML("beforeend",'<button class="nm-big g" data-e96="calle" style="margin:4px 16px 12px!important;width:calc(100% - 32px)!important">Ver la calle de locales</button>')}
H.mount=function(h){if(!h)return H.open();if(!si())return antes(h);
  if(E96.ok===S.lang){if(!puede())return antes(h);try{return void HCALLE.mount(h)}catch(e){falla(e);return antes(h)}}
  h.innerHTML='<div class="nm-inl" style="height:540px"></div>';
  carga().then(function(){if(!si()||!puede())return antes(h);HCALLE.mount(h)}).catch(function(e){falla(e);antes(h)})};
H.open=function(){if(!si())return oo.apply(H,arguments);carga().then(function(){if(!puede())return viejo();HCALLE.open()}).catch(function(e){falla(e);oo.call(H)})};
H.close=function(){try{window.HCALLE&&HCALLE.close()}catch(e){hc(e)}return oc.apply(H,arguments)};
H.isOpen=function(){return !!(window.HCALLE&&HCALLE.isOpen())||oi.apply(H,arguments)};
window.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-e23h="map"],[data-e96]');if(!b)return;
  if(b.dataset.e96){e.preventDefault();e.stopPropagation();delete S.mapaTr;try{save()}catch(x){hc(x)}var m=b.closest(".m55-map");if(E96.ok&&!puede())HCALLE.open("A1");else m&&H.mount(m);return}
  if(si()){e.preventDefault();e.stopPropagation();H.open()}},true);
window.E96={ok:0}})();
/* «Esto no me gusta» (content/queja.js) se baja después de abrir; ahí mismo ve si este perfil es el del dueño */
setTimeout(function(){var s=document.createElement("script");s.src="content/queja.js";document.head.appendChild(s)},2500);
