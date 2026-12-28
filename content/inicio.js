/* Harf · content/inicio.js · Inicio directo: primero el local de hoy (su foto de la calle en 3D, con la mascota en la puerta), luego lo demás; el cuarto queda más abajo.
   En los idiomas sin calle la tarjeta conserva su paisaje. Los estilos van en index.html (#sis-css). */
(function(){
"use strict";
const hc=window.__hc||function(){},N=58,X=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function arma(){
  if(typeof tab==="undefined"||tab!=="path"||typeof lesson!=="undefined"&&lesson)return;
  const h=document.querySelector("#view .hm .e23-hero");if(!h||h.dataset.ini)return;h.dataset.ini=1;
  const u=+h.dataset.u;h.closest(".hm").classList.add("ini");
  const fo=window.LEC&&LEC.fotoL?LEC.fotoL(u):S.lang==="tr"&&u>=0&&u<N?`url(img/esc/${u}.webp)`:null;if(fo){h.classList.add("foto");h.style.setProperty("--foto",fo)}
  if(typeof MZ_SPECIES!=="undefined"){const m=document.createElement("span"),sp=MZ_SPECIES.list[(((S.profile&&S.profile.av)|0)%4+4)%4];m.className="ini-mz";m.setAttribute("aria-hidden","true");m.innerHTML=MZ_SPECIES.build(sp,"#2E2430",{});h.appendChild(m)}
  const r=document.querySelector("#view .h60-room");if(r&&!r.querySelector(".cua3")){const i=new Image();i.className="cua3";i.alt="";i.decoding="async";i.loading="lazy";i.onload=()=>r.classList.add("t3d");i.onerror=()=>i.remove();i.src="img/cab/cuarto.webp";r.insertBefore(i,r.firstChild)}
  if(r&&!document.querySelector(".ini-t")){const t=document.createElement("h2");t.className="ini-t";t.textContent="El cuarto de "+((typeof MZ_SPECIES!=="undefined"&&MZ_SPECIES.list[(((S.profile&&S.profile.av)|0)%4+4)%4].name)||"tu mascota");r.before(t)}
}
if(typeof render==="function"){const _r=render;render=function(){const r=_r.apply(this,arguments);try{arma()}catch(e){hc(e)}return r}}
try{arma()}catch(e){hc(e)}
/* la foto del local crece y se vuelve la escena de la lección */
window.addEventListener("click",e=>{const g=e.target.closest&&e.target.closest("#view .e23-hero.foto .e23-go");if(!g||!g.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const f=getComputedStyle(g.closest(".foto")).getPropertyValue("--foto"),r=g.getBoundingClientRect(),d=document.createElement("div"),px=q=>({left:q.left+"px",top:q.top+"px",width:q.width+"px",height:q.height+"px"});
  d.className="vue3";d.style.backgroundImage=f;Object.assign(d.style,px(r),{borderRadius:"28px 28px 0 0"});document.body.appendChild(d);
  let n=0;const va=()=>{const s=document.querySelector("#view .stage.loc3>.esc3");if(!s&&n++<8)return setTimeout(va,30);const t=s?s.getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};
    const a=d.animate([{...px(r),borderRadius:"28px 28px 0 0",opacity:1},{...px(t),borderRadius:"0",opacity:1,offset:.72},{...px(t),borderRadius:"0",opacity:0}],{duration:520,easing:"cubic-bezier(.2,.8,.2,1)",fill:"forwards"});a.onfinish=()=>d.remove()};
  setTimeout(va,20);setTimeout(()=>d.remove(),1400)},true);
window.HINI={arma};
})();
