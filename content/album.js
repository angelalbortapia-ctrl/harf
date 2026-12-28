/* Harf · content/album.js · Biblioteca · Palabras como álbum: una página por unidad y cada palabra es una estampa con su dibujo 3D.
   La estampa se pinta cuando ya la recuerdas (caja 3 o más, la misma regla del premio de «página llena»). Al buscar o filtrar se abren todas. */
(function(){
"use strict";
const hc=window.__hc||function(){},X=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),A={l:"",ab:null};
const ya=r=>!!(r.c&&(r.c.box|0)>=3),NOM={new:"Nueva",strong:"Dominada",weak:"Por reforzar",mid:"Aprendiendo"};
const CH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function estampa(r,op){const w=r.w,cl=scr(w[0]),k=window.DIB?DIB.de(w[2]):null,st=wSt(r.c),es=X(w[0]);
  return `<div class="wrow est ${ya(r)?"on":""} ${st} ${w[0].length>11?"lar":""}"><button class="wt" data-say="${es}" aria-label="Escuchar ${es}, ${X(w[2])}. ${NOM[st]}"><span class="bi" aria-hidden="true">${k?`<img src="${DIB.url(k)}" alt="" loading="lazy" decoding="async" width="64" height="64">`:`<i class="${cl}">${X(Array.from(w[0].replace(/^[^\p{L}]+/u,""))[0]||"·")}</i>`}</span><span class="ww ${cl}" ${cl==="ar"?'dir="rtl"':""} lang="${S.lang}">${es}</span>${S.rom&&w[1]&&w[1]!==w[0]?`<span class="wr">${X(w[1])}</span>`:""}<span class="wm">${X(w[2])}</span></button>${w[3]?`<button class="wx" data-wx="${es}" aria-expanded="${op}" aria-label="Nota de uso de ${es}">i</button>`:""}</div>${op&&w[3]?`<p class="wnote"><b>${es}</b> ${X(w[3])}</p>`:""}`}
function hoja(f,l,todo){
  const g=new Map();f.forEach(r=>{g.has(r.i)||g.set(r.i,[]);g.get(r.i).push(r)});const us=[...g.keys()];
  if(A.l!==S.lang||!A.ab){A.l=S.lang;A.ab=new Set([us[us.length-1]])}
  return us.map(i=>{const R=g.get(i),n=R.filter(ya).length,op=todo||A.ab.has(i),p=todo?0:Math.round(n/R.length*100);
    return `<section class="alb3 ${op?"ab":""} ${p===100?"llena":""}"><button class="albh" data-alb="${i}" aria-expanded="${op}"><span class="num">${i+1}</span><span class="tx"><b>${X(l.units[i].t)}</b><small>${todo?`${R.length} ${R.length===1?"palabra":"palabras"}`:p===100?"Página llena":`${n} de ${R.length} estampas`}</small>${todo?"":`<i class="ba"><u style="width:${p}%"></u></i>`}</span>${CH}</button>${op?`<div class="list">${R.map(r=>estampa(r,wopen===r.w[0])).join("")}</div>`:""}</section>`}).join("")}
window.HALB=(f,l)=>{try{return hoja(f,l,!!wq.trim()||wf!=="all")}catch(e){hc(e);return ""}};
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-alb]");if(!b||!A.ab)return;const i=+b.dataset.alb,c=b.closest(".wlist"),y=b.getBoundingClientRect().top;A.ab.has(i)?A.ab.delete(i):A.ab.add(i);c.innerHTML=wordList(wordRows());
  const n=c.querySelector(`[data-alb="${i}"]`);if(n){scrollBy(0,n.getBoundingClientRect().top-y);n.focus({preventScroll:true})}});
if(typeof render==="function"){const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(tab==="lib"&&!lesson&&window.E12&&E12.openPc){const w=document.querySelector("#view .wlist");if(w&&!document.querySelector(".post3")){const n=Object.values(S.prog[S.lang]||{}).filter(p=>p&&p.done).length;if(n){const b=document.createElement("button");b.className="post3";b.innerHTML=`<span>Tus postales<small>${n===1?"1 recuerdo":n+" recuerdos"} de tus unidades</small></span>`;b.onclick=()=>E12.openPc();(document.querySelector("#view .legend")||w).after(b)}}}
    if(tab==="lib"&&!lesson&&window.E47&&document.querySelector(".wlist .alb3.llena")){const b=E47.cobra();if(b&&typeof toast==="function")toast(`Página llena: ganaste ${b} liras`)}}catch(e){hc(e)}return r}}
try{if(tab==="lib")render()}catch(e){hc(e)}
})();
