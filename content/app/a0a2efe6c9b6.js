/* e41 · interfaz lotes 2 y 3: U3 huecos y arrastre al ordenar, U4 parejas que bajan, U5 deslizar para salir,
   U6 partes en la hoja de la unidad, U7/U13 foco dentro de hojas y ventanas (focus-trap), U10 aviso sin internet */
(function(){
function q(s,r){return (r||document).querySelector(s)}
/* U3 huecos */
function slots(){try{if(typeof lesson==="undefined"||!lesson||lesson.ans)return;var s=lesson.steps[lesson.i];if(!s||(s.k!=="order"&&s.k!=="listen"))return;
  var an=q(".stage .answer");if(!an||an.querySelector(".e41slot"))return;var want=toks(LU().s[s.si][0]).length,have=(lesson.x.p||[]).length;
  for(var i=have;i<want;i++){var e=document.createElement("span");e.className="e41slot";e.setAttribute("aria-hidden","true");an.appendChild(e)}}catch(_){window.__hc&&__hc(_)}}
/* U3 arrastrar una ficha ya puesta */
var dg=null,justDragged=0;
document.addEventListener("pointerdown",function(e){var t=e.target.closest&&e.target.closest(".answer .tok[data-pick]");if(!t||t.disabled||!lesson||lesson.ans)return;
  dg={el:t,from:+t.dataset.pick,x:e.clientX,y:e.clientY,on:false,id:e.pointerId}},true);
document.addEventListener("pointermove",function(e){if(!dg||e.pointerId!==dg.id)return;var dx=e.clientX-dg.x,dy=e.clientY-dg.y;
  if(!dg.on&&Math.abs(dx)+Math.abs(dy)<10)return;if(!dg.on){dg.on=true;dg.el.classList.add("e41drag");try{dg.el.setPointerCapture(e.pointerId)}catch(_){window.__hc&&__hc(_)}}
  dg.el.style.transform="translate("+dx+"px,"+dy+"px) scale(1.06)";var to=target(e.clientX,e.clientY);
  document.querySelectorAll(".answer .e41ins").forEach(function(n){n.classList.remove("e41ins")});if(to&&to.el)to.el.classList.add("e41ins");e.preventDefault()},{passive:false});
function target(x,y){var ts=[].slice.call(document.querySelectorAll(".answer .tok[data-pick]")).filter(function(n){return n!==dg.el});var best=null,bd=1e9;
  ts.forEach(function(n){var r=n.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,d=Math.hypot(cx-x,(cy-y)*2);if(d<bd){bd=d;best={el:n,i:+n.dataset.pick,after:x>cx}}});
  return best}
function endDrag(e){if(!dg)return;var d=dg;dg=null;if(!d.on)return;justDragged=Date.now();d.el.classList.remove("e41drag");d.el.style.transform="";
  document.querySelectorAll(".answer .e41ins").forEach(function(n){n.classList.remove("e41ins")});
  try{var t=target(e.clientX,e.clientY);if(!t)return;var p=lesson.x.p.slice(),v=p.splice(d.from,1)[0],i=t.i>d.from?t.i-1:t.i;if(t.after)i++;p.splice(Math.max(0,Math.min(p.length,i)),0,v);
    if(p.join()!==lesson.x.p.join()){lesson.x.p=p;render();if(window.H82)H82.log("arrastre",{k:"order"})}}catch(_){window.__hc&&__hc(_)}}
document.addEventListener("pointerup",endDrag,true);document.addEventListener("pointercancel",function(){if(dg){dg.el.classList.remove("e41drag");dg.el.style.transform="";dg=null}},true);
document.addEventListener("click",function(e){if(Date.now()-justDragged<350&&e.target.closest&&e.target.closest(".answer")){e.stopImmediatePropagation();e.preventDefault()}},true);
/* U5 deslizar la lección hacia abajo para salir */
var pl=null,hint=null;
document.addEventListener("touchstart",function(e){try{if(!lesson||tab!=="path"||document.body.classList.contains("sheetopen")||e.touches.length!==1)return;var t=e.target;
  if(t.closest(".answer,.bank,.match,.sptiles,.keys,input,textarea,.e27,video,.dock,[role=dialog]"))return;if((window.scrollY||document.documentElement.scrollTop)>2)return;
  var y=e.touches[0].clientY;if(y>window.innerHeight*.45)return;pl={y:y,x:e.touches[0].clientX,dy:0}}catch(_){window.__hc&&__hc(_)}},{passive:true});
document.addEventListener("touchmove",function(e){if(!pl)return;var t=e.touches[0],dy=t.clientY-pl.y,dx=Math.abs(t.clientX-pl.x);if(dx>dy){pl=null;return}pl.dy=dy;
  var v=q("#view");if(v&&dy>0){v.style.transform="translateY("+Math.min(dy*.5,90)+"px)";document.documentElement.classList.add("e41pull")}
  if(!hint){hint=document.createElement("div");hint.className="e41pullh";document.body.appendChild(hint)}hint.textContent=dy>140?"Suelta para salir":"Desliza para salir";hint.classList.toggle("on",dy>40)},{passive:true});
document.addEventListener("touchend",function(){if(!pl)return;var go=pl.dy>140;pl=null;var v=q("#view");if(v)v.style.transform="";document.documentElement.classList.remove("e41pull");if(hint)hint.classList.remove("on");
  if(go){var x=q('[data-act="quit"]');if(x){x.click();if(window.H82)H82.log("salir_desliza",{})}}},{passive:true});
/* U6 partes en la hoja de la unidad del mapa */
function sheetParts(){try{var go=q('.nm-sh [data-nm="go"][data-i]');if(!go||go.parentNode.querySelector(".e41parts"))return;var i=+go.dataset.i,l=S.lang,U=HARF[l].units[i];if(!U)return;
  var np=typeof npOf==="function"?npOf(U):3,P=(prog(l)||{})[i]||{},ps=P.parts||[],done=!!P.done;if(np<2)return;
  var h='<div class="e41parts" role="group" aria-label="Elegir parte">';
  for(var k=0;k<np;k++){var en=done||k===0||ps[k-1]||ps[k];h+='<button type="button" data-e41p="'+i+':'+k+'" '+(en?"":"disabled")+' aria-label="Parte '+(k+1)+(ps[k]?" hecha":en?"":" bloqueada")+'">Parte '+(k+1)+(ps[k]?'<span class="ok" aria-hidden="true">✓</span>':"")+'</button>'}
  go.insertAdjacentHTML("beforebegin",h+"</div>")}catch(_){window.__hc&&__hc(_)}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-e41p]");if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  var a=b.dataset.e41p.split(":"),i=+a[0],k=+a[1];var x=q('[data-nm="close"]');if(x)x.click();
  try{if(window.E23&&E23.startPart){var c=(S.cur||{})[S.lang];E23.startPart(i,k,!!(c&&c.u===i&&c.part===k))}if(window.H82)H82.log("parte_mapa",{u:i,p:k})}catch(_){window.__hc&&__hc(_)}},true);
/* U7/U13 el foco entra a la hoja y regresa al cerrar */
var trap=null,trapEl=null,lastOut=null;
function vis(n){return n&&n.isConnected&&n.getClientRects().length>0&&getComputedStyle(n).visibility!=="hidden"}
function topDialog(){var ds=[].slice.call(document.querySelectorAll('[role="dialog"],.e23-ov,.nm-shw .nm-sh')).filter(vis);return ds.length?ds[ds.length-1]:null}
function syncTrap(){try{if(!window.focusTrap)return;var d=topDialog();if(d===trapEl&&trap)return;
  if(trap){var ok=trapEl&&trapEl.isConnected;try{trap.deactivate({returnFocus:!d&&!ok?false:!d})}catch(_){window.__hc&&__hc(_)}trap=null;trapEl=null;
    if(!d&&lastOut&&lastOut.isConnected&&document.activeElement===document.body){try{lastOut.focus({preventScroll:true})}catch(_){window.__hc&&__hc(_)}}}
  if(!d)return;if(!d.hasAttribute("tabindex"))d.setAttribute("tabindex","-1");
  var act=document.activeElement;if(!d.contains(act)&&act&&act!==document.body)lastOut=act;
  trap=focusTrap.createFocusTrap(d,{initialFocus:function(){var a=document.activeElement;if(d.contains(a))return a;return d.querySelector("h1,h2,h3,h4,[autofocus]")?d:(d.querySelector("button,[href],input,select,textarea")||d)},
    fallbackFocus:d,escapeDeactivates:false,allowOutsideClick:true,clickOutsideDeactivates:false,returnFocusOnDeactivate:true,preventScroll:true});
  trap.activate();trapEl=d}catch(_){trap=null;trapEl=null}}
var tq=0;function soon(){if(tq)return;tq=setTimeout(function(){tq=0;syncTrap();sheetParts()},60)}
function loadFT(){if(window.focusTrap||loadFT.s)return;loadFT.s=1;var s=document.createElement("script");s.src="lib/focus-trap-8.2.6.js";s.async=true;s.onload=soon;document.head.appendChild(s)}
/* U10 sin internet */
function offline(){try{var b=q(".e41off");if(navigator.onLine!==false){if(b)b.remove();return}
  var L=HARF[S.lang]&&HARF[S.lang].name||"tu idioma",saved=S.offline&&S.offline[S.lang];
  var t=saved?"Sin internet. Guardaste "+L.toLowerCase()+" en este teléfono: puedes seguir con tus lecciones y su audio.":"Sin internet. Puedes seguir con tus lecciones; el audio grabado y los videos vuelven cuando te conectes.";
  if(!b){b=document.createElement("div");b.className="e41off";b.setAttribute("role","status");document.body.appendChild(b)}b.textContent=t}catch(_){window.__hc&&__hc(_)}}
window.addEventListener("offline",function(){offline();if(window.H82)H82.log("sin_red",{})});window.addEventListener("online",offline);
var _r=render;render=function(){var r=_r.apply(this,arguments);slots();soon();return r};
function start(){new MutationObserver(soon).observe(document.body,{childList:true,subtree:true});offline();
  (window.requestIdleCallback||function(f){setTimeout(f,1500)})(loadFT)}
if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
window.E41={syncTrap:syncTrap,offline:offline,sheetParts:sheetParts};
})();
