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
${P} .stage.lec3>.esc3{flex:1 1 auto!important;display:flex!important;align-items:flex-end!important;gap:0!important;min-height:0!important;margin:0!important;padding:12px 12px 10px 4px!important;border-radius:28px!important;overflow:hidden!important;isolation:isolate;box-sizing:border-box;
 background:var(--esc3,var(--esc61)) center bottom -2px/max(100%,440px) auto no-repeat,linear-gradient(var(--c161),var(--c261) 88%)!important}
${P} .stage.lec3.loc3>.esc3{background:var(--loc3) center 88%/cover no-repeat,linear-gradient(var(--c161),var(--c261) 88%)!important}
${P} .stage.lec3.loc3>.esc3.alta{background-position:60% 100%,center!important}
${P} .stage.lec3.loc3>.esc3.alta .h60-amz{max-height:min(212px,42%)!important}
${P} .stage.lec3>.esc3::after,${P} .stage.lec3>.esc3::before{display:none!important}
${P} .esc3 .h60-amz{flex:none!important;width:calc(var(--mz3,140px)*.8)!important;height:var(--mz3,140px)!important;margin:0!important;align-self:flex-end!important;background:none!important}
${P} .esc3 .h60-amz::before,${P} .esc3 .h60-amz::after{display:none!important}
${P} .esc3 .h60-amz svg.mz{width:100%!important;height:100%!important;margin:0!important}
${P} .esc3 .h60-abub{flex:1 1 0!important;min-width:0!important;align-self:center!important;margin:0 0 0 8px!important;padding:14px 16px!important;border-radius:18px!important;background:#FFFDF8!important;box-shadow:var(--e1)!important;overflow:visible!important}
${P} .esc3 .h60-abub::after{display:none!important}
${P} .esc3 .h60-abub::before{content:""!important;display:block!important;position:absolute!important;left:-11px!important;bottom:26px!important;top:auto!important;width:13px!important;height:20px!important;background:#FFFDF8!important;border:0!important;border-radius:0!important;box-shadow:none!important;transform:none!important;clip-path:polygon(100% 0,0 62%,100% 100%)!important}
${P} .esc3 .h60-abub .lh{gap:4px!important;margin:0!important}
${P} .esc3 .h60-abub .lh h2{font:600 17px/1.3 var(--f-disp)!important;color:#5A4F43!important;margin:0!important}
${P} .esc3 .h60-abub .lh h1{font-size:26px!important;line-height:1.15!important;margin:0!important}
${P} .esc3 .h60-abub .lh p.big,${P} .stage.v192o .esc3 .lh p.big{position:static!important;width:auto!important;height:auto!important;clip:auto!important;white-space:normal!important;overflow:visible!important;font:600 20px/1.3 var(--f)!important;color:#1C1915!important;margin:2px 0 0!important}
${P} .esc3 .v192q{display:none!important}
${P} .esc3 .lado{display:none}
/* con lugar de sobra: el globo arriba a todo lo ancho, Moncho abajo en la calle y el dibujo a su lado */
${P} .stage.lec3>.esc3.alta{flex-direction:column!important;align-items:stretch!important;padding:14px 14px 12px!important}
${P} .esc3.alta .h60-abub{order:1;flex:none!important;align-self:stretch!important;margin:auto 0 0!important;padding:16px 18px!important;text-align:center}
${P} .esc3.alta .h60-abub .lh{align-items:center!important;text-align:center!important}
${P} .esc3.alta .h60-abub .lh h2{font-size:17px!important}
${P} .lesson:is([data-k95=check],[data-k95=storyq]) .esc3.alta .lh h2{font-size:20px!important;line-height:1.32!important;color:#1C1915!important}
${P} .esc3.alta .h60-abub .lh h1{font-size:36px!important}
${P} .esc3.alta .h60-abub .lh p.big{font-size:26px!important}
${P} .esc3.alta .h60-abub .qcenter{justify-content:center!important}
${P} .esc3.alta .h60-abub::before{left:var(--punta,86px)!important;bottom:-12px!important;width:24px!important;height:13px!important;clip-path:polygon(0 0,100% 0,34% 100%)!important}
${P} .esc3.alta .h60-amz{order:2;flex:1 1 0!important;min-height:0!important;max-height:min(300px,58%)!important;width:auto!important;height:auto!important;aspect-ratio:220/280;align-self:flex-start!important;margin:14px 0 0 14px!important;position:relative!important}
${P} .esc3.alta .h60-amz svg.mz{position:absolute!important;inset:0!important}
${P} .esc3.alta .lado{display:block;position:absolute;right:22px;bottom:18px;width:min(168px,40%);aspect-ratio:1;animation:lecPop .5s cubic-bezier(.3,1.5,.5,1) both}
${P} .esc3.alta .lado>.d3{width:100%;height:100%}
/* «Toca lo que oyes»: cuatro dibujos y un audio, sin español de por medio */
${P} .stage.lec3>.opts.dib3{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}
${P} .opts.dib3>.opt{position:relative;display:grid!important;place-items:center!important;height:clamp(92px,17.5dvh,158px)!important;padding:8px!important;overflow:hidden}
${P} .opts.dib3>.opt .d3{width:auto!important;height:100%!important;max-height:136px;margin:0!important;min-height:0}
${P} .opts.dib3>.opt .h60-n{display:none!important}
${P} .opts.dib3>.opt>span:not(.h60-n){position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
${P} .v192h.con3{padding-top:0!important;overflow:hidden!important}
${P} .v192h.con3>:is(.w3d,.v192b,.sello62){display:none!important}
${P} .v192h.con3{gap:8px!important}
${P} .v192h.con3>.lh{margin-top:0!important;padding-top:0!important}
${P} .v192h.con3::before{display:none!important}
${P} .sube3{position:relative;align-self:stretch;height:clamp(150px,23dvh,210px);margin:0 -16px;flex:none;overflow:hidden;background:linear-gradient(var(--c161),var(--c261))}
${P} .sube3::before{content:"";position:absolute;inset:0;background:var(--loc3) center 80%/cover;filter:blur(6px) opacity(.55);transform:scale(1.06);transition:opacity .5s}
${P} .sube3.ok::before{opacity:0}
${P} .sube3 canvas{position:absolute;inset:0;width:100%!important;height:100%!important;pointer-events:none}
${P} .stage:has(.con3)>.foot{display:none!important}
/* letras y fichas, pegadas a su renglón */
${P} .stage.lec3 .spans{margin:0!important;min-height:64px!important}
${P} .stage.lec3 .answer{margin:0!important}
${P} .stage.lec3 .e39hint{margin:-4px 0!important}
${P} .stage.lec3 .lcenter{margin:-4px 0 0!important}
/* al escribir sube el teclado: la escena se hace chica para que el renglón se vea */
html.th-brut:root body.inlesson.inlesson.inlesson.inlesson.tecl3 #view .stage.lec3>.esc3{flex:none!important}
html.th-brut:root body.inlesson.inlesson.inlesson.inlesson.tecl3 #view .lec3>.esc3 :is(.h60-amz,.lado){display:none!important}
/* parejas: los renglones se reparten el alto */
${P} .stage.lec3>.match{flex:1 1 auto!important;align-content:stretch!important;grid-auto-rows:minmax(48px,1fr)!important;max-height:660px}
${P} .stage.lec3>.match>*{height:auto!important;align-self:stretch!important}
${P} .stage.lec3>.match .opt{height:100%!important;font-size:20px!important}
/* palabra nueva */
${P} .stage.lec3>.wcard{flex:1 1 auto!important;min-height:0!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;padding:16px 14px 18px!important;border-radius:28px!important;
 background:linear-gradient(rgba(255,253,248,.0),rgba(255,253,248,.0)),var(--esc3,var(--esc61)) center bottom -2px/max(100%,440px) auto no-repeat,linear-gradient(var(--c161),var(--c261) 88%)!important}
${P} .stage.lec3>.wcard::before,${P} .stage.lec3>.wcard::after{display:none!important}
${P} .stage.lec3>.wcard>*{position:relative;z-index:1}
${P} .stage.lec3>.wcard>.d3{flex:0 0 auto!important;width:auto!important;height:var(--d3,210px)!important;max-width:78%!important;margin:0 auto 4px!important}
${P} .lec3 .ficha3{align-self:stretch;margin:auto 0 0;padding:14px 12px 14px;border-radius:18px;background:rgba(255,253,248,.95);box-shadow:var(--e1);text-align:center}
${P} .lec3 .wcard:not(:has(>.d3)) .ficha3{margin:auto 0}
${P} .lec3 .ficha3 .arow{justify-content:center}
${P} .stage.lec3>:is(.ctx,.u95){margin:0!important}
/* «¿te acuerdas?»: solo la silueta, hasta que ves el significado */
${P} .lec3>.wcard.e42hid>.d3{filter:brightness(0) opacity(.22)}
${P} .lec3>.wcard.e42hid>.d3.nume{visibility:hidden}
${P} .lec3>.wcard>.d3{transition:filter .35s}
/* las hojas para leer: los renglones se reparten el lugar */
${P} .stage.s95.lec3 .l95{display:flex;flex-direction:column;gap:10px}
${P} .stage.s95.lec3 .l95.gr3>.r95{padding-top:18px;padding-bottom:18px;align-items:center}
${P} .stage.s95.lec3 .l95.gr3>.pl95{padding-top:28px}
html.th-brut:root body.inlesson.inlesson main#view.aire61::before{opacity:.75!important}
${P} .lesson[data-k95=wrap] .stage{justify-content:space-evenly!important}
${P} .stage.s95.lec3 .l95.gr3 .r95 b{font-size:20px!important;line-height:1.3!important}
${P} .stage.s95.lec3 .l95.gr3 .r95 small{font-size:17px!important}
}
@media (max-width:640px) and (max-height:620px){
${P} .stage.lec3{gap:8px!important}
${P} .stage.lec3>.wcard{padding:8px 10px 10px!important}
${P} .lec3 .ficha3{padding:8px 10px!important}
${P} .lec3 .ficha3 .word{font-size:36px!important}
${P} .lec3 .ficha3 :is(.arow,.mean,.e42rv){margin-top:4px!important;margin-bottom:0!important}
${P} .stage.lec3>.esc3:not(.alta){padding:8px 8px 6px 2px!important}
${P} .stage.lec3 .answer{min-height:112px!important}
}
/* v382 · Moncho a su tamaño, el local se ve y el encuadre cambia de un paso a otro */
@media (max-width:640px){
${P} .stage.lec3>.esc3.alta .h60-amz{flex:0 0 auto!important;height:var(--mzh,168px)!important;max-height:52%!important;margin-top:auto!important;margin-bottom:4px!important}
${P} .stage.lec3>.esc3.alta .h60-abub{margin:0!important;flex:0 0 auto!important}
${P} .stage.lec3>.esc3.alta.der .h60-abub::before{left:auto!important;right:86px!important;transform:scaleX(-1)!important}
${P} .stage.lec3>.esc3.alta.der .h60-amz{align-self:flex-end!important;margin:auto 14px 6px 0!important}
${P} .stage.lec3.loc3>.esc3{background-size:var(--zx,cover)!important;background-position:var(--px,center) var(--py,88%)!important}
html.th-brut:root body.inlesson #view>.air3{position:fixed;z-index:-1;left:0;right:0;bottom:calc(76px + env(safe-area-inset-bottom));height:var(--ah,230px);pointer-events:none;background:var(--loc3) center 92%/cover no-repeat;-webkit-mask:linear-gradient(transparent,#000 42%);mask:linear-gradient(transparent,#000 42%)}
#view>.air3>span{position:absolute;right:20px;bottom:10px;width:104px;height:132px}
#view>.air3>span svg{width:100%;height:100%;display:block}
html.th-brut:root body.inlesson.inlesson.inlesson main#view.aire61.con3d::before{display:none!important}
}
html.th-brut:root body.inlesson #view.con3d .stage .linkbtn{background:#FFFDF8!important;border-radius:999px!important;padding:8px 16px!important;box-shadow:var(--e1)!important;align-self:center;width:auto!important}
/* final sin edificio: la escena arriba y el texto abajo, sin encimarse */
${P} .wrapv .v192h:not(.con3){background:linear-gradient(transparent 150px,#FFFDF8 188px),var(--fin3,var(--esc61)) center bottom calc(100% - 190px)/100% auto no-repeat,#FFFDF8!important;padding-top:0!important}
${P} .wrapv .v192h.fin3{background:linear-gradient(transparent 158px,#FFFDF8 188px),var(--fin3) center -182px/100% auto no-repeat,#FFFDF8!important}
${P} .wrapv .v192h:not(.con3)>.w3d{height:172px!important;width:140px!important;margin:12px auto 0!important;display:flex!important;align-items:flex-end;justify-content:center}
${P} .wrapv .v192h:not(.con3)>.v192b{display:none!important}
${P} .wrapv .v192h:not(.con3)>.lh{margin-top:14px!important}
/* teléfonos bajitos: la foto se encoge para que todo quepa sin deslizar */
@media (max-height:770px){${P} .wrapv .v192h.fin3:not(.con3){background:linear-gradient(transparent 92px,#FFFDF8 120px),var(--fin3) center -236px/100% auto no-repeat,#FFFDF8!important}
${P} .wrapv .v192h:not(.con3)>.w3d{height:108px!important;width:96px!important;margin-top:8px!important}
${P} .wrapv .v192h:not(.con3)>.lh{margin-top:8px!important}}`;document.head.appendChild(css);

/* foto del local de cada unidad (img/esc), en los idiomas que ya tienen calle */
const LOCS={tr:58,ar:21},fotoL=u=>u>=0&&u<(LOCS[S.lang]||0)?`url(img/esc/${S.lang==="tr"?"":S.lang+"-"}${u}.webp)`:null;
const paso=()=>lesson&&tab==="path"&&lesson.steps&&lesson.steps[lesson.i]||null;
/* la palabra de la que trata el paso: [turco, pronunciación, español] */
function palabra(s){try{const u=s.ui!=null?HARF[S.lang].units[s.ui]:LU(),i=s.k==="card"?s.i:["mc","spell","type"].includes(s.k)?s.vi:null;return u&&i!=null&&u.v[i]||null}catch(_){return null}}
const img=(k,c)=>{const i=new Image();i.className="d3"+(/^n\d/.test(k)?" nume":"")+(c?" "+c:"");i.alt="";i.decoding="async";i.src=D.url(k);/* sin internet y sin guardar: vuelve el texto */i.onerror=()=>{const o=i.closest(".dib3");o&&o.classList.remove("dib3");i.remove()};return i};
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
  st.querySelectorAll(".opts>.opt").forEach(b=>{const k=K[(s.opts||[]).indexOf(+b.dataset.opt)];if(k&&!b.querySelector(".d3"))b.appendChild(img(k))});
  if(s.dib&&CEL.matches){st.querySelector(".opts").classList.add("dib3");const h=st.querySelector(".lh h2"),b=st.querySelector(".steplab");if(h&&!lesson.ans)h.textContent="¿Cuál es?";if(b&&b.firstChild&&!s.ui)b.firstChild.textContent="Toca lo que oyes"}}
function tarjeta(st,w){const c=st.querySelector(":scope>.wcard");if(!c)return;const k=w&&D.de(w[2]),v=c.querySelector(".vpic:not(.d3)");
  if(CEL.matches&&!c.querySelector(".ficha3")){const f=document.createElement("div");f.className="ficha3";[...c.childNodes].forEach(n=>{if(n!==v&&!(n.classList&&n.classList.contains("d3")))f.appendChild(n)});c.appendChild(f)}
  if(k&&!c.querySelector(".d3")){const i=img(k,"vpic");v?v.replaceWith(i):c.insertBefore(i,c.firstChild)}else if(v)v.classList.add("d3")}
function viste(){const st=$("#view .lesson .stage"),s=paso();if(!st||!s||s.k==="intro")return;if(s.k==="wrap"){fin3(st);return obra(st)}
  const w=palabra(s);
  if(s.k==="card")tarjeta(st,w);
  else{if(s.k==="mc"&&s.type==="pic"&&w){const k=D.de(w[2]),v=st.querySelector(".vpic.big:not(.d3)");if(k&&v)v.replaceWith(img(k,"vpic big"))}
    if(CEL.matches)junto(escena(st,s),s,w);enOpciones(st,s)}
  const sol=lesson.ans&&$("#view .dock.fb .sol");if(sol&&w&&!sol.querySelector(".d3")){const k=D.de(w[2]);if(k)sol.insertBefore(img(k),sol.firstChild)}
  /* turco: la clase pasa en el local de su unidad, con su dueño (fotos de la maqueta, img/esc) */
  if(CEL.matches&&!lesson.syn&&fotoL(lesson.u)){st.classList.add("loc3");st.style.setProperty("--loc3",s.ui!=null&&fotoL(s.ui)||fotoL(lesson.u))}
  if(CEL.matches&&(st.querySelector(".esc3,.wcard,.match")||st.matches(".s95")))st.classList.add("lec3");
  gesto(st,s);aire3(st);mide()}
/* Moncho reacciona a cada paso y cambia de lado; el local se ve desde tres encuadres */
let GE=null,gT=0;const ENC=[["cover","50%","88%"],["155% auto","18%","84%"],["155% auto","82%","84%"]];
function gesto(st,s){const a=st.querySelector(":scope>.esc3");if(!a)return;const n=lesson.i|0,e=ENC[n%3];a.classList.toggle("der",n%2===1);if(st.classList.contains("loc3")){a.style.setProperty("--zx",e[0]);a.style.setProperty("--px",e[1]);a.style.setProperty("--py",e[2])}
  if(GE===s||lesson.ans)return;GE=s;clearInterval(gT);const mz=()=>document.querySelector("#view .esc3 .h60-amz svg.mz"),rx=(k,d)=>{const m=mz();if(!m||m.dataset.rx==="no"||m.dataset.rx==="ok")return;m.dataset.rx=k;if(d)m.dataset.rxd=d;m.dataset.rxt=performance.now()};
  const R={spell:"ipiensa",order:"ipiensa",type:"ipiensa",mc:s.oye||s.type==="listen"?"iear":"iask",sceneq:"iear",storyq:"iask",check:"iask"}[s.k]||"iask";setTimeout(()=>GE===s&&rx(R),420);
  let k=0;gT=setInterval(()=>{if(GE!==s||!mz())return clearInterval(gT);if(lesson&&lesson.ans)return;rx(["ipiensa","ilook","iear","ipiensa"][k++%4],k%2?"r":"l")},7000)}
/* reglas y diálogos: abajo, tu local con Moncho, en vez del paisaje plano */
function aire3(st){const v=$("#view"),b=v&&v.querySelector(":scope>.air3"),si=v&&v.classList.contains("aire61")&&st.classList.contains("loc3");if(!si){if(b)b.remove();v&&v.classList.remove("con3d");return}v.classList.add("con3d");const d=b||document.createElement("div");if(!b){d.className="air3";setTimeout(()=>{const q=$("#view .stage");if(q===st)try{aire3(st)}catch(e){hc(e)}},450)}d.setAttribute("aria-hidden","true");if(!b)d.innerHTML=`<span>${moncho()}</span>`;d.style.setProperty("--loc3",st.style.getPropertyValue("--loc3"));if(!b)v.appendChild(d);
  let m=0;st.querySelectorAll("*").forEach(e=>{if(e.children.length)return;const r=e.getBoundingClientRect();if(r.width&&r.height)m=Math.max(m,r.bottom)});const dk=$("#view .dock"),h=(dk?dk.getBoundingClientRect().top:innerHeight-76)-m;if(h<140){d.remove();v.classList.remove("con3d");return}d.style.setProperty("--ah",Math.min(330,h-4)+"px")}
function fin3(st){const h=st.querySelector(".v192h");if(h&&!lesson.syn&&fotoL(lesson.u)){h.classList.add("fin3");h.style.setProperty("--fin3",fotoL(lesson.u))}}
/* resultado en turco: arriba, tu edificio sube un piso de verdad */
function obra(st){const h=st.querySelector(".v192h");if(!h||h.querySelector(".sube3")||!st.matches(".v83-pass")||lesson.syn||!fotoL(lesson.u)||!CEL.matches||!(window.HCALLE&&HCALLE.sube))return;
  const d=document.createElement("div");d.className="sube3";d.setAttribute("aria-hidden","true");d.style.setProperty("--loc3",fotoL(lesson.u));h.insertBefore(d,h.firstChild);h.classList.add("con3");HCALLE.sube(d,lesson.u)}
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
/* ---------- menos repetición: se oye, se toca y se arma por turnos, en vez de cuatro iguales seguidos ---------- */
function mezclaPasos(L,ui){const U=HARF[S.lang].units[ui],st=L&&L.steps;if(!st||!L.e95||!U||U.read||L.mez3)return L;L.mez3=1;
  const i0=st.findIndex(s=>s.k==="mc"&&s.oye);if(i0<0)return L;let n=0;while(st[i0+n]&&st[i0+n].k==="mc"&&st[i0+n].oye)n++;const X=st.slice(i0,i0+n);
  /* dibujos distintos para las cuatro; primero palabras de esta unidad que ya se vieron */
  const vis=st.slice(0,i0).filter(s=>s.k==="card").map(s=>s.i),mas=U.v.map((_,i)=>i).filter(i=>!vis.includes(i));let c=0;
  X.forEach((s,j)=>{if(j%2===0&&n>1)return;const k=D.de(U.v[s.vi][2]);if(!k)return;const K=new Set([k]),O=[s.vi];for(const i of azar(vis).concat(azar(mas))){const q=D.de(U.v[i][2]);if(q&&!K.has(q)&&O.length<4){K.add(q);O.push(i)}}if(O.length===4){s.opts=azar(O);s.dib=1;c++}});
  const fin=st.findIndex((s,i)=>i>=i0+n&&["e95g","check","wrap"].includes(s.k)),V=X.map(s=>s.vi),Y=st.slice(i0+n,fin<0?st.length:fin).filter(s=>(s.k==="spell"||s.k==="mc"&&!s.oye)&&V.includes(s.vi)&&s.ui==null&&!s._syn);if(!Y.length)return L;
  const pegado=st[i0+n]===Y[0],R=[],usa=pegado?Y.length:1,pend=X.map(s=>Y.find(y=>y.vi===s.vi)).filter(Boolean).slice(0,usa);let y=0;
  X.forEach((s,j)=>{R.push(s);if(j>=1&&y<pend.length&&X.slice(0,j).some(q=>q.vi===pend[y].vi))R.push(pend[y++])});if(pegado)while(y<pend.length)R.push(pend[y++]);
  const q=new Set(R),resto=st.slice(i0+n).filter(s=>!q.has(s));L.steps=st.slice(0,i0).concat(R,resto);return L}
const azar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
if(typeof buildLesson==="function"){const _b=buildLesson;buildLesson=function(ui){const L=_b.apply(this,arguments);try{return mezclaPasos(L,ui)}catch(e){hc(e);return L}}}
let fr=0;const luego=()=>{cancelAnimationFrame(fr);fr=requestAnimationFrame(()=>{try{viste()}catch(e){hc(e)}})};
function pide(){try{if(!lesson||!lesson.steps)return;const L=[];for(let i=lesson.i;i<Math.min(lesson.steps.length,lesson.i+6);i++){const s=lesson.steps[i],w=palabra(s),u=s.ui!=null?HARF[S.lang].units[s.ui]:LU();w&&L.push(w[2]);if(s.k==="mc"&&u)(s.opts||[]).forEach(o=>u.v[o]&&L.push(u.v[o][2]))}D.trae(L);if(S.lang==="tr"&&!lesson.syn&&lesson.u<LOCS&&CEL.matches)new Image().src=`img/esc/${lesson.u}.webp`}catch(e){hc(e)}}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(lesson){viste();luego();setTimeout(luego,300);setTimeout(pide,400)}else document.body.classList.remove("tecl3")}catch(e){hc(e)}return r};
addEventListener("resize",luego);
/* el teclado: se sabe por el dedo en el renglón (antes de que suba) y por la ventana visible; el foco solo no basta, porque la app lo pone sin teclado */
const CAMPO="#view .lec3 :is(input,textarea)",TE=on=>{if(document.body.classList.contains("tecl3")!==on){document.body.classList.toggle("tecl3",on);if(!on)luego()}};
document.addEventListener("pointerdown",e=>{if(CEL.matches&&"ontouchstart" in window&&e.target.matches&&e.target.matches(CAMPO))TE(true)},true);
document.addEventListener("focusout",()=>setTimeout(()=>{const a=document.activeElement;if(!(a&&a.matches&&a.matches(CAMPO)))TE(false)},120));
if(window.visualViewport)visualViewport.addEventListener("resize",()=>{const a=document.activeElement,c=a&&a.matches&&a.matches(CAMPO),t=visualViewport.height*visualViewport.scale<innerHeight-120;if(!c||!t)TE(false);else TE(true)});
window.LEC={fotoL,viste,mide,palabra};
})();
