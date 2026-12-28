/* Harf · content/leccion.js · Acomodo de la lección en el teléfono y dibujos 3D en los pasos.
   Una sola idea: la pregunta es una escena (la ciudad, Moncho y su globo) que crece hasta llenar lo que sobra, y las respuestas van pegadas debajo.
   Corre al final de cada render(): solo mueve y viste lo que ya pintó la lección. Si algo falla, queda la pantalla de siempre. */
(function(){
"use strict";
if(window.LEC||typeof render!=="function")return;
const hc=window.__hc||function(){},D=window.DIB,CEL=matchMedia("(max-width:640px)"),$=q=>document.querySelector(q);
const P="html.th-brut:root body.inlesson.inlesson.inlesson #view",css=document.createElement("style");css.id="lec-css";css.textContent=`
/* lo de arriba queda sólido: así iOS no lo difumina debajo de la hora */
${P} .lesson>.lhead{position:sticky!important;top:0!important;z-index:16;background:var(--page) url(img/papel-grano.png)!important}
.d3{display:block;object-fit:contain}
${P} .opts .opt .d3{width:46px;height:46px;flex:none;margin:-6px 0 -6px auto}
${P} .dock .sol>.d3{width:72px;height:72px;flex:none;margin:-4px 2px -4px -2px;animation:lecPop .42s cubic-bezier(.3,1.6,.5,1) both}
/* «Eso es.» repetía el título y tapaba los puntos ganados */
${P} .dock.fb .v184.ok{display:none!important}
@keyframes lecPop{0%{transform:scale(.4);opacity:0}100%{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){${P} .dock .sol>.d3,${P} .esc3 .lado{animation:none!important}}
@media (max-width:640px){
${P} .lesson .lhead .v76-combo{right:22px!important}
${P} .stage.lec3{gap:12px!important;padding-top:4px!important}
${P} .stage.lec3:not(:has(~.dock:not(.fb))){padding-bottom:calc(14px + env(safe-area-inset-bottom))!important}
${P} .stage.lec3>.steplab{margin:0!important}
${P} .stage.lec3>:is(.opts,.sptiles,.bank,.match){margin-top:0!important}
/* la escena */
${P} .stage.lec3>.esc3{flex:1 1 auto!important;display:flex!important;align-items:flex-end!important;gap:0!important;min-height:0!important;margin:0!important;padding:12px 12px 10px 4px!important;border-radius:26px!important;overflow:hidden!important;isolation:isolate;box-sizing:border-box;
 background:var(--esc3,var(--esc61)) center bottom -2px/max(100%,440px) auto no-repeat,linear-gradient(var(--c161),var(--c261) 88%)!important}
${P} .stage.lec3>.esc3::after,${P} .stage.lec3>.esc3::before{display:none!important}
${P} .esc3 .h60-amz{flex:none!important;width:calc(var(--mz3,140px)*.8)!important;height:var(--mz3,140px)!important;margin:0!important;align-self:flex-end!important;background:none!important}
${P} .esc3 .h60-amz::before,${P} .esc3 .h60-amz::after{display:none!important}
${P} .esc3 .h60-amz svg.mz{width:100%!important;height:100%!important;margin:0!important}
${P} .esc3 .h60-abub{flex:1 1 0!important;min-width:0!important;align-self:center!important;margin:0 0 0 8px!important;padding:14px 16px!important;border-radius:22px!important;background:#FFFDF8!important;box-shadow:0 10px 24px -14px rgba(40,50,60,.45)!important;overflow:visible!important}
${P} .esc3 .h60-abub::after{display:none!important}
${P} .esc3 .h60-abub::before{content:""!important;display:block!important;position:absolute!important;left:-11px!important;bottom:26px!important;top:auto!important;width:13px!important;height:20px!important;background:#FFFDF8!important;border:0!important;border-radius:0!important;box-shadow:none!important;transform:none!important;clip-path:polygon(100% 0,0 62%,100% 100%)!important}
${P} .esc3 .h60-abub .lh{gap:4px!important;margin:0!important}
${P} .esc3 .h60-abub .lh h2{font:600 16px/1.3 var(--f-disp)!important;color:#5A4636!important;margin:0!important}
${P} .esc3 .h60-abub .lh h1{font-size:30px!important;line-height:1.15!important;margin:0!important}
${P} .esc3 .h60-abub .lh p.big,${P} .stage.v192o .esc3 .lh p.big{position:static!important;width:auto!important;height:auto!important;clip:auto!important;white-space:normal!important;overflow:visible!important;font:600 21px/1.3 var(--f)!important;color:#1C1915!important;margin:2px 0 0!important}
${P} .esc3 .v192q{display:none!important}
${P} .esc3 .lado{display:none}
/* con lugar de sobra: el globo arriba a todo lo ancho, Moncho abajo en la calle y el dibujo a su lado */
${P} .stage.lec3>.esc3.alta{flex-direction:column!important;align-items:stretch!important;padding:14px 14px 12px!important}
${P} .esc3.alta .h60-abub{order:1;flex:none!important;align-self:stretch!important;margin:auto 0 0!important;padding:16px 18px!important;text-align:center}
${P} .esc3.alta .h60-abub .lh{align-items:center!important;text-align:center!important}
${P} .esc3.alta .h60-abub .lh h2{font-size:18px!important}
${P} .lesson:is([data-k95=check],[data-k95=storyq]) .esc3.alta .lh h2{font-size:21px!important;line-height:1.32!important;color:#1C1915!important}
${P} .esc3.alta .h60-abub .lh h1{font-size:36px!important}
${P} .esc3.alta .h60-abub .lh p.big{font-size:23px!important}
${P} .esc3.alta .h60-abub .qcenter{justify-content:center!important}
${P} .esc3.alta .h60-abub::before{left:var(--punta,86px)!important;bottom:-12px!important;width:24px!important;height:13px!important;clip-path:polygon(0 0,100% 0,34% 100%)!important}
${P} .esc3.alta .h60-amz{order:2;flex:1 1 0!important;min-height:0!important;max-height:min(300px,58%)!important;width:auto!important;height:auto!important;aspect-ratio:220/280;align-self:flex-start!important;margin:14px 0 0 14px!important;position:relative!important}
${P} .esc3.alta .h60-amz svg.mz{position:absolute!important;inset:0!important}
${P} .esc3.alta .lado{display:block;position:absolute;right:22px;bottom:18px;width:min(168px,40%);aspect-ratio:1;animation:lecPop .5s cubic-bezier(.3,1.5,.5,1) both}
${P} .esc3.alta .lado>.d3{width:100%;height:100%}
/* letras y fichas, pegadas a su renglón */
${P} .stage.lec3 .spans{margin:0!important;min-height:64px!important}
${P} .stage.lec3 .answer{margin:0!important}
${P} .stage.lec3 .e39hint{margin:-4px 0!important}
${P} .stage.lec3 .lcenter{margin:-4px 0 0!important}
/* al escribir sube el teclado: la escena se hace chica para que el renglón se vea */
body.tecl3 ${"#view"} .lec3>.esc3{flex:none!important}
body.tecl3 ${"#view"} .lec3>.esc3 .h60-amz,body.tecl3 ${"#view"} .lec3>.esc3 .lado{display:none!important}
/* parejas: los renglones se reparten el alto */
${P} .stage.lec3>.match{flex:1 1 auto!important;align-content:stretch!important;grid-auto-rows:minmax(48px,1fr)!important;max-height:660px}
${P} .stage.lec3>.match>*{height:auto!important;align-self:stretch!important}
${P} .stage.lec3>.match .opt{height:100%!important;font-size:19px!important}
/* palabra nueva */
${P} .stage.lec3>.wcard{flex:1 1 auto!important;min-height:0!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;padding:16px 14px 18px!important;border-radius:26px!important;
 background:linear-gradient(rgba(255,253,248,.0),rgba(255,253,248,.0)),var(--esc3,var(--esc61)) center bottom -2px/max(100%,440px) auto no-repeat,linear-gradient(var(--c161),var(--c261) 88%)!important}
${P} .stage.lec3>.wcard::before,${P} .stage.lec3>.wcard::after{display:none!important}
${P} .stage.lec3>.wcard>*{position:relative;z-index:1}
${P} .stage.lec3>.wcard>.d3{flex:0 0 auto!important;width:auto!important;height:var(--d3,210px)!important;max-width:78%!important;margin:0 auto 4px!important}
${P} .lec3 .ficha3{align-self:stretch;margin:auto 0 0;padding:14px 12px 14px;border-radius:22px;background:rgba(255,253,248,.95);box-shadow:0 10px 24px -16px rgba(40,50,60,.5);text-align:center}
${P} .lec3 .wcard:not(:has(>.d3)) .ficha3{margin:auto 0}
${P} .lec3 .ficha3 .arow{justify-content:center}
${P} .stage.lec3>:is(.ctx,.u95){margin:0!important}
/* «¿te acuerdas?»: solo la silueta, hasta que ves el significado */
${P} .lec3>.wcard.e42hid>.d3{filter:brightness(0) opacity(.22)}
${P} .lec3>.wcard>.d3{transition:filter .35s}
/* las hojas para leer: los renglones se reparten el lugar */
${P} .stage.s95.lec3 .l95{display:flex;flex-direction:column;gap:10px}
${P} .stage.s95.lec3 .l95.gr3>.r95{padding-top:18px;padding-bottom:18px;align-items:center}
${P} .stage.s95.lec3 .l95.gr3>.pl95{padding-top:28px}
html.th-brut:root body.inlesson.inlesson main#view.aire61::before{opacity:.75!important}
${P} .lesson[data-k95=wrap] .stage{justify-content:space-evenly!important}
${P} .stage.s95.lec3 .l95.gr3 .r95 b{font-size:20px!important;line-height:1.3!important}
${P} .stage.s95.lec3 .l95.gr3 .r95 small{font-size:16px!important}
}
@media (max-width:640px) and (max-height:620px){
${P} .stage.lec3{gap:8px!important}
${P} .stage.lec3>.wcard{padding:8px 10px 10px!important}
${P} .lec3 .ficha3{padding:8px 10px!important}
${P} .lec3 .ficha3 .word{font-size:36px!important}
${P} .lec3 .ficha3 :is(.arow,.mean,.e42rv){margin-top:4px!important;margin-bottom:0!important}
${P} .stage.lec3>.esc3:not(.alta){padding:8px 8px 6px 2px!important}
${P} .stage.lec3 .answer{min-height:112px!important}
}`;document.head.appendChild(css);

const paso=()=>lesson&&tab==="path"&&lesson.steps&&lesson.steps[lesson.i]||null;
/* la palabra de la que trata el paso: [turco, pronunciación, español] */
function palabra(s){try{const u=s.ui!=null?HARF[S.lang].units[s.ui]:LU(),i=s.k==="card"?s.i:["mc","spell","type"].includes(s.k)?s.vi:null;return u&&i!=null&&u.v[i]||null}catch(_){return null}}
const img=(k,c)=>{const i=new Image();i.className="d3"+(c?" "+c:"");i.alt="";i.decoding="async";i.src=D.url(k);i.onerror=()=>i.remove();return i};
const moncho=()=>window.H60&&H60.body?H60.body():"";
function escena(st,s){
  let a=st.querySelector(":scope>.h60-ask");
  if(!a&&["spell","type","order","listen","storyq"].includes(s.k)){const lh=st.querySelector(":scope>.lh");if(!lh)return null;
    a=document.createElement("div");a.className="h60-ask";a.innerHTML=`<span class="h60-amz">${moncho()}</span><div class="h60-abub"></div>`;lh.replaceWith(a);a.lastChild.appendChild(lh);
    const q=st.querySelector(":scope>.v192q");if(q){if(!lh.querySelector("p.big")){const p=document.createElement("p");p.className="big";p.textContent=q.querySelector(".q").textContent;lh.appendChild(p)}q.remove()}
    /* el botón de oír, si el paso trae uno, también va en el globo */
    let n=a.nextElementSibling;if(n&&(n.classList.contains("qcenter")||s.k==="storyq"&&n.tagName==="P"))a.lastChild.appendChild(n)}
  if(a)a.classList.add("esc3");return a}
/* dibujo grande junto a Moncho: solo cuando la palabra ya se ve en español, así no regala nada */
function junto(a,s,w){if(!a||a.querySelector(".lado")||!w)return;const k=D.de(w[2]);if(!k)return;if(!(s.k==="spell"||s.k==="type"||s.k==="mc"&&s.type==="word"||s.k==="mc"&&lesson.ans&&s.type!=="pic"))return;
  const l=document.createElement("span");l.className="lado";l.appendChild(img(k));a.appendChild(l)}
/* en las respuestas, solo si las cuatro tienen el suyo y ninguno se repite */
function enOpciones(st,s){if(s.k!=="mc"||s.type==="word"||s.type==="pic")return;const u=s.ui!=null?HARF[S.lang].units[s.ui]:LU(),K=(s.opts||[]).map(i=>u.v[i]&&D.de(u.v[i][2]));if(K.length<2||K.some(k=>!k)||new Set(K).size<K.length)return;
  st.querySelectorAll(".opts>.opt").forEach(b=>{const k=K[(s.opts||[]).indexOf(+b.dataset.opt)];if(k&&!b.querySelector(".d3"))b.appendChild(img(k))})}
function tarjeta(st,w){const c=st.querySelector(":scope>.wcard");if(!c)return;const k=w&&D.de(w[2]),v=c.querySelector(".vpic:not(.d3)");
  if(CEL.matches&&!c.querySelector(".ficha3")){const f=document.createElement("div");f.className="ficha3";[...c.childNodes].forEach(n=>{if(n!==v&&!(n.classList&&n.classList.contains("d3")))f.appendChild(n)});c.appendChild(f)}
  if(k&&!c.querySelector(".d3")){const i=img(k,"vpic");v?v.replaceWith(i):c.insertBefore(i,c.firstChild)}else if(v)v.classList.add("d3")}
function viste(){const st=$("#view .lesson .stage"),s=paso();if(!st||!s||["intro","wrap"].includes(s.k))return;
  const w=palabra(s);
  if(s.k==="card")tarjeta(st,w);
  else{if(s.k==="mc"&&s.type==="pic"&&w){const k=D.de(w[2]),v=st.querySelector(".vpic.big:not(.d3)");if(k&&v)v.replaceWith(img(k,"vpic big"))}
    if(CEL.matches)junto(escena(st,s),s,w);enOpciones(st,s)}
  const sol=lesson.ans&&$("#view .dock.fb .sol");if(sol&&w&&!sol.querySelector(".d3")){const k=D.de(w[2]);if(k)sol.insertBefore(img(k),sol.firstChild)}
  if(CEL.matches&&(st.querySelector(".esc3,.wcard,.match")||st.matches(".s95")))st.classList.add("lec3");
  mide()}
/* ¿cabe el globo arriba y Moncho abajo? */
function mide(){const st=$("#view .stage.lec3");if(!st||!CEL.matches||document.body.classList.contains("tecl3"))return;const sobra=()=>Math.max(0,document.documentElement.scrollHeight-document.documentElement.clientHeight-2),
  a=st.querySelector(":scope>.esc3"),c=st.querySelector(":scope>.wcard"),l=st.querySelector(".l95");
  /* ya contestada, la pregunta se queda como estaba: el aviso va encima */
  if(lesson.ans&&a&&HOY3.s===paso()){a.classList.toggle("alta",HOY3.alta);st.style.setProperty("--mz3",HOY3.mz);a.style.setProperty("flex","0 0 "+HOY3.h+"px","important");a.style.setProperty("height",HOY3.h+"px","important");return}
  st.style.zoom="";st.style.removeProperty("--mz3");st.style.removeProperty("--d3");
  if(a){a.classList.add("alta");const g=a.clientHeight-a.querySelector(".h60-abub").offsetHeight-26;if(g<128||sobra())a.classList.remove("alta");let mz="140px";
    for(let k=0,h=140;k<3&&sobra()&&h>72;k++){h=Math.max(72,h-sobra());mz=h+"px";st.style.setProperty("--mz3",mz)}HOY3={s:paso(),alta:a.classList.contains("alta"),mz,h:a.offsetHeight}}
  if(c&&c.querySelector(".d3"))for(let k=0,h=210;k<3&&sobra()&&h>64;k++){h=Math.max(64,h-sobra());st.style.setProperty("--d3",h+"px")}
  if(l){l.classList.add("gr3");if(sobra()||l.scrollHeight>l.clientHeight+3)l.classList.remove("gr3")}
  if(sobra())for(let z=1,k=0;k<6&&sobra()&&z>.8;k++){z=Math.max(.8,z-.04);st.style.zoom=z}}
let HOY3={};
let fr=0;const luego=()=>{cancelAnimationFrame(fr);fr=requestAnimationFrame(()=>{try{viste()}catch(e){hc(e)}})};
function pide(){try{if(!lesson||!lesson.steps)return;const L=[];for(let i=lesson.i;i<Math.min(lesson.steps.length,lesson.i+6);i++){const w=palabra(lesson.steps[i]);w&&L.push(w[2])}D.trae(L)}catch(e){hc(e)}}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(lesson){viste();luego();setTimeout(luego,300);setTimeout(pide,400)}else document.body.classList.remove("tecl3")}catch(e){hc(e)}return r};
addEventListener("resize",luego);
/* el teclado: se sabe por el dedo en el renglón (antes de que suba) y por la ventana visible; el foco solo no basta, porque la app lo pone sin teclado */
const CAMPO="#view .lec3 :is(input,textarea)",TE=on=>{if(document.body.classList.contains("tecl3")!==on){document.body.classList.toggle("tecl3",on);if(!on)luego()}};
document.addEventListener("pointerdown",e=>{if(CEL.matches&&"ontouchstart" in window&&e.target.matches&&e.target.matches(CAMPO))TE(true)},true);
document.addEventListener("focusout",()=>setTimeout(()=>{const a=document.activeElement;if(!(a&&a.matches&&a.matches(CAMPO)))TE(false)},120));
if(window.visualViewport)visualViewport.addEventListener("resize",()=>{const a=document.activeElement,c=a&&a.matches&&a.matches(CAMPO),t=visualViewport.height*visualViewport.scale<innerHeight-120;if(!c||!t)TE(false);else TE(true)});
window.LEC={viste,mide,palabra};
})();
