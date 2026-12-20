/* ================= TEMA E INTERFAZ v15: hojas, cabecera, repaso, sonidos ================= */
/* Se carga al final (después de pedagogy.js). Solo interfaz: no cambia la lógica de lecciones ni del repaso. */

/* ---------- iconos de la barra de pestañas ---------- */
(function(){if(!document.querySelectorAll)return;document.querySelectorAll(".tab").forEach(b=>{if(b.insertAdjacentHTML&&TABI[b.dataset.tab]&&!b.querySelector("svg"))b.insertAdjacentHTML("afterbegin",TABI[b.dataset.tab])})})();

/* ---------- hojas inferiores ---------- */
let sheet=null;
function openSheet(n){sheet=n;renderSheet();setTimeout(()=>{const f=document.querySelector&&document.querySelector("#sheet .sheet");if(f&&f.focus)f.focus()},30)}
function closeSheet(silent){if(!sheet)return;sheet=null;if(!silent)renderSheet();else{const el=$("#sheet");if(el){el.hidden=true;el.innerHTML=""}document.body.classList.remove("sheetopen")}}
function miniPostal(k){const crop={tr:"290 12 150 150",ar:"250 30 210 140",en:"280 8 160 160",zh:"300 40 150 130",fr:"370 4 110 130"}[k];
  return String(SKY[k]).replace(/viewBox="[^"]*"/,`viewBox="${crop}"`).replace("xMidYMax slice","xMidYMid slice")}
function sheetHtml(){
  const l=L();
  const shell=(title,sub,body,foot,tall)=>`<div class="scrim" data-act="sheetclose"></div><section class="sheet ${tall?"tall":""}" role="dialog" aria-modal="true" aria-label="${title}" tabindex="-1"><div class="grab" aria-hidden="true"></div>
    <header class="shh"><div class="grow"><h2>${title}</h2>${sub?`<small>${sub}</small>`:""}</div><button class="ib" data-act="sheetclose" aria-label="Cerrar">${XI}</button></header>
    <div class="shb">${body}</div>${foot?`<div class="shf">${foot}</div>`:""}</section>`;
  if(sheet==="lang")return shell("Idioma","",Object.entries(HARF).map(([k,v])=>{const p=prog(k),cur=S.cur[k],nx=v.units.findIndex((u,i)=>!p[i]?.done);const ui=cur?cur.u:nx<0?v.units.length-1:nx;
      const pc=Math.round(unitPct(k)*100),C=CITY[k];
      return `<button class="lrow" data-lang="${k}" aria-pressed="${k===S.lang}"><span class="lmini" style="--sky:${C.sky};--cityink:${C.ink}">${miniPostal(k)}<span class="${scr(GL[k])}">${GL[k]}</span></span><span class="grow"><b>${v.name}</b><small>${C.name} · Unidad ${ui+1} · ${typeof lvlNow==="function"?lvlNow(k):"A1"} ${pc}&nbsp;%</small></span>${k===S.lang?`<svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-label="Actual"><path d="M5 12l5 5 9-10"/></svg>`:""}</button>`}).join(""));
  if(sheet==="settings")return shell("Ajustes","",(typeof voiceSection==="function"?voiceSection():"")+
      `<p class="sgh">Lección</p><div class="sbox"><button class="toggle" data-act="rom" aria-pressed="${S.rom}" style="width:100%">Mostrar pronunciación<span class="sw"></span></button><button class="toggle" data-act="snd" aria-pressed="${S.snd!==false}" style="width:100%">Sonidos y vibración<span class="sw"></span></button></div>
      <p class="sgh">Modo de práctica</p><div class="seg" role="group" aria-label="Modo de práctica">${MODES.map(m=>`<button data-mode="${m[0]}" aria-pressed="${S.mode===m[0]}">${m[1]}</button>`).join("")}</div>
      <p class="sfoot mdesc">${esc((MODES.find(m=>m[0]===S.mode)||MODES[1])[2])}</p>
      <p class="sgh">Meta diaria</p><div class="seg" role="group" aria-label="Meta diaria">${GOALS.map(g=>`<button data-goal="${g.xp}" aria-pressed="${GOAL()===g.xp}">${g.min}</button>`).join("")}</div>
      <p class="sfoot">${typeof profSaveNote==="function"?esc(profSaveNote()):"Tu avance se guarda solo."}</p>`,"",true);
  if(sheet==="map")return shell("Mapa del curso",esc(l.name),typeof courseMapHtml==="function"?courseMapHtml():"","",true);
  if(sheet==="quit")return shell("¿Salir de la lección?","Tu avance se guarda.","",`<div class="row"><button class="btn sec" data-act="quitok" style="flex:1">Salir</button><button class="btn" data-act="sheetclose" style="flex:2">Seguir aprendiendo</button></div>`);
  if(sheet==="glyph")return shell("Letra","",typeof glyphSheet==="function"?glyphSheet():"");
  return "";
}
function renderSheet(){
  const el=$("#sheet");if(!el)return;
  if(sheet==="glyph"&&(S.lang!=="ar"||openGlyph==null))sheet=null;
  el.hidden=!sheet;document.body.classList.toggle("sheetopen",!!sheet);
  el.innerHTML=sheet?sheetHtml():"";
  if(sheet&&typeof toneize==="function")toneize(el);
}

/* ---------- pestaña Repaso: diseño sobre los datos de pedagogy.js ---------- */
const _rvPed=renderReview;
renderReview=function(){
  if(typeof pedResolve!=="function"||typeof PED==="undefined")return _rvPed();
  const l=L(),Q=srs(S.lang),keys=Object.keys(Q).filter(k=>pedResolve(S.lang,k)),now=Date.now(),due=keys.filter(k=>Q[k].due<=now);
  const kind=k=>/^s:/.test(k)?"s":/^g:/.test(k)?"g":/^d:/.test(k)?"d":"w",cnt=t=>due.filter(k=>kind(k)===t).length;
  const n=Math.min(due.length,PED.REVIEW_N);
  const head=`<div class="phead"><h1>Repaso</h1><p>${!keys.length?"Lo que aprendes vuelve aquí antes de que se te olvide.":due.length?"Responde de memoria; la app califica.":"Todo al día"}</p></div>`;
  const RI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/></svg>';
  if(!keys.length)return head+`<div class="empty"><span class="eico">${RI}</span><b>Aún no hay tarjetas</b>Termina la unidad 1 y sus palabras aparecen aquí.<button class="btn" data-start="0">Ir a la unidad 1</button></div>`+(typeof coachCard==="function"?coachCard():"");
  const levels=[["Nuevas","1 día"],["Caja 2","2 días"],["Caja 3","4 días"],["Caja 4","8 días"],["Caja 5","16 días"],["Dominadas","32 días"]];
  const counts=[1,2,3,4,5,6].map(b=>keys.filter(k=>Math.min(Q[k].box,6)===b).length),mx=Math.max(1,...counts);
  const how=`<details class="how"><summary>Cómo funciona${CHEVD}</summary><p class="foot" style="font-size:15px;line-height:21px">Respondes de memoria y la app califica. Cada acierto aleja el siguiente repaso; si fallas, la tarjeta vuelve en la misma sesión y otra vez mañana.</p>
    <div class="levels">${counts.map((c,i)=>`<div><span>${levels[i][0]} · ${levels[i][1]}</span><i style="--w:${c/mx*100}%"></i><b>${c}</b></div>`).join("")}</div></details>`;
  const coach=typeof coachCard==="function"?coachCard():"";
  if(due.length){const rows=[["w","Palabras"],["s","Frases"],["g","Gramática"],["d","Diálogo"]].filter(([t])=>cnt(t));
    return head+`<section class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px">
      <div class="row" style="align-items:baseline;gap:8px"><b style="font-size:44px;line-height:48px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--accd)">${n}</b><span class="foot" style="font-size:15px">${n===1?"tarjeta":"tarjetas"} ${due.length>n?`de ${due.length} en esta sesión`:"para hoy"} · unos ${Math.max(2,Math.round(n*.3))} min</span></div>
      <div class="list" style="box-shadow:none;background:var(--page)">${rows.map(([t,nm])=>`<div class="li" style="min-height:44px"><span class="grow">${nm}</span><b style="font-variant-numeric:tabular-nums">${cnt(t)}</b></div>`).join("")}</div>
      <button class="btn wide" data-act="rvgo">Empezar repaso</button></section>${how}${coach}`}
  const next=Math.min(...keys.map(k=>Q[k].due)),nd=new Date(next),dd=Math.round((new Date(nd.toDateString())-new Date(new Date().toDateString()))/864e5);
  const when=dd<=0?`hoy a las ${nd.toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"})}`:dd===1?"mañana":`en ${dd} días`;
  return head+`<div class="empty"><span class="eico ok">${OKI}</span><b>Sin pendientes por ahora.</b>Próximo repaso ${when}.<button class="btn text" data-act="rvgo" data-all="1">Repasar de todos modos</button></div>${how}${coach}`;
};

/* ---------- sonidos cortos al responder (se pueden apagar en Ajustes) ---------- */
let actx=null,lastAns=null;


/* ---------- después de pintar ---------- */
const _rTheme=render;
render=function(){
  _rTheme();
  renderSheet();
  if(typeof driveAlert==="function")driveAlert();
  const a=lesson&&tab==="path"&&lesson.ans;if(a&&a!==lastAns){lastAns=a;const s=lesson.steps[lesson.i];if(s&&s.k!=="match"||!a.ok)blip(a.ok)}else if(!a)lastAns=null;
  if(drill&&drill.ans&&drill.ans!==lastAns){lastAns=drill.ans;blip(drill.ans.ok)}
  /* el álbum se centra en la unidad actual sin mover la página */
  const alb=document.querySelector&&document.querySelector("#alb"),here=alb&&alb.querySelector&&alb.querySelector(".here");
  if(alb&&here&&here.offsetLeft!=null)alb.scrollLeft=Math.max(0,here.offsetLeft-(alb.clientWidth-here.offsetWidth)/2);
  topSolid();
};

/* ---------- cabecera: transparente sobre la postal, opaca al bajar ---------- */
function topSolid(){const t=$("#top");if(t&&t.classList)t.classList.toggle("solid",(window.scrollY||0)>200)}
if(window.addEventListener){window.addEventListener("scroll",topSolid,{passive:true});
  /* teclado abierto: la barra de acción sube con él */
  const vv=window.visualViewport;if(vv&&vv.addEventListener){const fit=()=>{const d=document.querySelector(".dock");if(!d||!d.style)return;const off=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);d.style.transform=off>60?`translateY(${-off}px)`:""};vv.addEventListener("resize",fit);vv.addEventListener("scroll",fit)}}

/* ---------- eventos de la interfaz ---------- */
document.addEventListener("click",e=>{
  if(e.target.classList&&e.target.classList.contains("scrim")&&e.target.parentNode&&e.target.parentNode.id==="sheet"){closeSheet();return}
  const t=e.target.closest("button");if(!t)return;const d=t.dataset;
  if(d.act==="langsheet")openSheet("lang");
  else if(d.act==="settings")openSheet("settings");
  else if(d.act==="coursemap")openSheet("map");
  else if(d.act==="sheetclose")closeSheet();
  else if(d.act==="snd"){S.snd=S.snd===false;save();renderSheet()}
  else if(d.goal){S.goal=+d.goal;save();render()}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&sheet){e.stopImmediatePropagation();closeSheet()}},true);
/* arrastrar la hoja hacia abajo para cerrarla */
(function(){let y0=null,sh=null;
  document.addEventListener("touchstart",e=>{const g=e.target&&e.target.closest&&e.target.closest(".grab,.shh");if(!g)return;sh=g.closest(".sheet");y0=e.touches[0].clientY},{passive:true});
  document.addEventListener("touchmove",e=>{if(y0==null||!sh)return;const dy=Math.max(0,e.touches[0].clientY-y0);sh.style.transform=`translateY(${dy}px)`;sh.style.transition="none"},{passive:true});
  document.addEventListener("touchend",e=>{if(y0==null||!sh)return;const dy=(e.changedTouches[0].clientY-y0);sh.style.transition="";
    if(dy>90){if(sh.closest("#asst")){asstOpen=false;render()}else closeSheet()}else sh.style.transform="";y0=null;sh=null});
})();
