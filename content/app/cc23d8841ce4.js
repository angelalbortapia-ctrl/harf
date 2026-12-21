/* v33: pantalla principal con estructura (propuesta A) + widgets de avance */
(()=>{
const HM={map:false};window.HM=HM;
const hmSeen={};function hmBad(k,e){try{const m=String(e&&e.message||e).slice(0,160);if(hmSeen[k+m])return;hmSeen[k+m]=1;(window.__hb=window.__hb||[]).push([k,m,String(e&&e.stack||"").split("\n").slice(0,3).join(" | ").slice(0,300)]);if(window.H82)H82.log("hm_err",{k,m,st:window.__hb[window.__hb.length-1][2]})}catch(_){window.__hc&&__hc(_)}}
const DIAS=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const INI=["D","L","M","M","J","V","S"];
const CHK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const dAgo=k=>dayStr(new Date(Date.now()-k*864e5));
const xpOn=d=>(S.hist&&S.hist[d])|0;
const goal=()=>S.goal||60;
function bestStreak(){const H=S.hist||{};const ds=Object.keys(H).filter(d=>H[d]>0).sort();let best=0,run=0,prev=null;
  ds.forEach(d=>{const t=new Date(d+"T12:00:00").getTime();run=prev&&Math.round((t-prev)/864e5)===1?run+1:1;prev=t;best=Math.max(best,run)});return Math.max(best,S.streak|0)}
function words(){const c=srs(S.lang);let m=0,a=0,n=0;for(const k in c){if(/^[sgd]:/.test(k))continue;const b=c[k].box|0;if(b>=4)m++;else if(b>=2)a++;else n++}return {m,a,n,t:m+a+n}}
function level(){const lv=typeof lvlNow==="function"?lvlNow(S.lang):"A1",nm=((typeof LEVELS!=="undefined"?LEVELS:[]).find(x=>x[0]===lv)||[])[1]||"";
  const ids=typeof lvlUnits==="function"?lvlUnits(S.lang,lv):L().units.map((u,i)=>i),p=prog(S.lang);
  const tot=lv==="A1"&&typeof STATIC!=="undefined"&&STATIC[S.lang]?Math.min(STATIC[S.lang],ids.length||STATIC[S.lang]):ids.length;
  const done=ids.filter(i=>p[i]&&p[i].done).length;return {lv,nm,ids,tot:tot||ids.length,done}}
function stories(){try{const L_=window.H25&&H25.stories?H25.stories():[];const d=(S.storyDone&&S.storyDone[S.lang])||{};return {n:L_.filter(s=>d[s.id]).length,t:L_.length}}catch(e){return {n:0,t:0}}}
const ring=(p,inner,cls="")=>{const r=26,c=2*Math.PI*r,o=c*(1-Math.max(0,Math.min(1,p)));return `<svg class="hm-ring ${cls}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="bg"/><circle cx="32" cy="32" r="${r}" class="fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${o.toFixed(1)}"/></svg><div class="hm-ringc">${inner}</div>`};

/* ---------- widgets ---------- */
function wStreak(){const st=S.streak|0,best=bestStreak();
  const days=[...Array(7)].map((_,k)=>{const off=6-k,d=dAgo(off),x=xpOn(d),dt=new Date(d+"T12:00:00");return {l:INI[dt.getDay()],x,today:off===0}});
  return `<div class="hm-w wide streak"><div class="hm-wh"><span class="hm-fl ${st?"":"off"}">🔥</span><div><b>${st} día${st===1?"":"s"}</b><small>de racha · mejor: ${best}</small></div></div>
    <div class="hm-week">${days.map(d=>`<div class="${d.x>=goal()?"full":d.x>0?"some":""} ${d.today?"today":""}"><i>${d.x>=goal()?CHK:d.x>0?"·":""}</i><span>${d.l}</span></div>`).join("")}</div></div>`}
function wBars(){const ds=[...Array(7)].map((_,k)=>dAgo(6-k)),xs=ds.map(xpOn),mx=Math.max(goal(),...xs,1),g=goal();
  const tot=xs.reduce((a,b)=>a+b,0);
  return `<div class="hm-w wide"><div class="hm-wt"><b>XP de la semana</b><small>${tot} XP · meta ${g} al día</small></div>
    <div class="hm-bars"><i class="gl" style="--r:${(g/mx).toFixed(3)}"></i>${ds.map((d,k)=>{const x=xs[k],dt=new Date(d+"T12:00:00");return `<div class="b ${k===6?"today":""} ${x>=g?"ok":""}"><span class="v">${x||""}</span><i style="--r:${(x/mx).toFixed(3)}"></i><small>${INI[dt.getDay()]}</small></div>`}).join("")}</div></div>`}
function wWords(){const w=words(),t=w.t||1,r=26,c=2*Math.PI*r;let acc=0;const seg=(v,cls)=>{const len=c*v/t,s=`<circle cx="32" cy="32" r="${r}" class="${cls}" stroke-dasharray="${len.toFixed(1)} ${(c-len).toFixed(1)}" stroke-dashoffset="${(-acc).toFixed(1)}"/>`;acc+=len;return v?s:""};
  return `<div class="hm-w words"><div class="hm-wt"><b>Palabras</b></div><div class="hm-dn"><svg class="hm-ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="bg"/>${seg(w.m,"m")}${seg(w.a,"a")}${seg(w.n,"n")}</svg><div class="hm-ringc"><b>${w.t}</b><small>vistas</small></div></div>
    <div class="hm-lg"><span><i class="m"></i>${w.m} dominadas</span><span><i class="a"></i>${w.a} aprendiendo</span><span><i class="n"></i>${w.n} nuevas</span></div></div>`}
function wLevel(){const v=level(),p=v.tot?v.done/v.tot:0;return `<div class="hm-w lvl"><div class="hm-wt"><b>Nivel ${v.lv}</b></div><div class="hm-dn">${ring(p,`<b>${Math.round(p*100)}%</b><small>${v.done}/${v.tot}</small>`,"lv")}</div><p class="hm-wn">${v.done===v.tot&&v.tot?"Listo para el examen":`${v.tot-v.done} unidades para el examen ${v.lv}`}</p></div>`}
function wStories(){const s=stories();return `<button class="hm-w sm st" data-libgo="read"><img src="img/u/openbook.webp" alt=""><div><b>${s.n}<small> / ${s.t}</small></b><span>cuentos leídos</span></div></button>`}
function wTime(){const all=Object.values(S.hist||{}).reduce((a,b)=>a+(b|0),0),wk=[...Array(7)].map((_,k)=>xpOn(dAgo(k))).reduce((a,b)=>a+b,0);
  const fm=m=>m>=60?`${Math.floor(m/60)} h ${m%60} min`:`${m} min`;return `<div class="hm-w sm tm"><img src="img/u/hourglass.webp" alt=""><div><b>${fm(Math.round(all/4))}</b><span>estudiados · ${fm(Math.round(wk/4))} esta semana</span></div></div>`}
function wHeat(){const now=new Date(),dow=(now.getDay()+6)%7,cols=10,start=cols*7-(7-dow);/* columnas = semanas, filas = L..D */
  let cells="";for(let c=0;c<cols;c++){cells+='<div class="col">';for(let r=0;r<7;r++){const off=start-(c*7+r);const d=dAgo(off),x=xpOn(d),lv=off<0?"f":x<=0?0:x<goal()/2?1:x<goal()?2:x<goal()*2?3:4;cells+=`<i class="h${lv}${off===0?" t":""}" title="${d}: ${x} XP"></i>`}cells+="</div>"}
  const act=[...Array(70)].filter((_,k)=>xpOn(dAgo(k))>0).length;
  return `<div class="hm-w wide heat"><div class="hm-wt"><b>Tus últimas 10 semanas</b><small>${act} día${act===1?"":"s"} con práctica</small></div><div class="hm-hm"><div class="rows"><span>L</span><span></span><span>M</span><span></span><span>V</span><span></span><span>D</span></div>${cells}</div>
    <div class="hm-hl">Menos<i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i>Más</div></div>`}

/* ---------- pantalla ---------- */
const _rp=renderPath;
renderPath=function(){
  const h=_rp.apply(this,arguments);
  try{
    if(lesson&&lesson.lang===S.lang)return h;
    const T=document.createElement("div");T.innerHTML=h;
    const q=s=>T.querySelector(s),oh=e=>e?e.outerHTML:"";
    const pnow=q(".pnow"),psecs=[...T.querySelectorAll(".pmain > section")],pathSec=psecs.find(s=>s.querySelector(".ppath"))||q(".ppath")&&q(".ppath").closest("section"),wodSec=psecs.find(s=>s.querySelector(".wod"));
    /* v217: si falta una pieza se anota, pero Inicio se arma igual con el diseño nuevo */
    if(!pnow||!pathSec)hmBad("falta",{message:(pnow?"":"pnow ")+(pathSec?"":"camino")});
    if(HM.map&&pathSec)return `<div class="hm-mapv"><div class="hm-maph"><button class="hm-back" data-hm="back">‹ Inicio</button><b>Mapa del nivel</b></div>${oh(pathSec)}</div>`;
    const sf=f=>{try{return f()}catch(e){hmBad("w",e);return ""}};
    const now=new Date(),date=sf(()=>`${DIAS[now.getDay()]} ${now.getDate()} de ${MES[now.getMonth()]}`);
    const greet=q(".pgreet"),gs=q(".pgs");const name=S.profile&&S.profile.name?S.profile.name:"";
    const pq=s=>pnow?pnow.querySelector(s):null;
    const btn=pq(".btn"),img=pq("img.u3d"),h2=pq("h2"),top=pq(".ptop"),goalP=pq(".pgoal");
    let N={},ui=null;try{N=typeof nowState==="function"?nowState()||{}:{};ui=N.u!=null?N.u:null}catch(e){hmBad("n",e)}
    const parts=sf(()=>{const pr=ui!=null?(prog(S.lang)[ui]||{}):{},ps=pr.parts||[];const np=ui!=null&&typeof npOf==="function"?npOf(L().units[ui]):3;
      return ui!=null&&np>1?`<div class="hm-pp" aria-label="Partes de la unidad">${[...Array(np)].map((_,k)=>`<i class="${ps[k]?"ok":(N.pn===k||(!ps[k]&&ps.filter(Boolean).length===k))?"on":""}"></i>`).join("")}</div>`:""});
    const lv=sf(level)||{lv:"A1",nm:"",ids:[],tot:0,done:0};
    const hero=sf(()=>`<section class="hm-hero"><div class="hm-mzslot"></div>
        <div class="hm-u">${img?`<img class="hm-ui" src="${img.getAttribute("src")}" alt="">`:""}<div><small>${top?[...top.children].map(c=>c.textContent.trim()).filter(Boolean).join(" · ")||top.textContent.trim():""}</small><b>${h2?h2.innerHTML:""}</b>${parts}</div></div>
        ${goalP?`<p class="hm-goal">${goalP.innerHTML}</p>`:""}${btn?btn.outerHTML:""}</section>`);
    const day3=sf(()=>{const due=typeof dueList==="function"?dueList(S.lang).length:0,tx=xpOn(dayStr()),g=goal();
      return `<h3 class="hm-sh">Tu día</h3>
      <div class="hm-day3">
        <div class="hm-d"><div class="hm-dn sm">${ring(tx/g,`<b>${tx}</b><small>de ${g}</small>`)}</div><span>XP de hoy</span></div>
        <button class="hm-d" data-tab="review"><div class="hm-di rv ${due?"":"zero"}">${due}</div><span>${due?"Por repasar":"Repaso al día"}</span></button>
        <button class="hm-d" data-libgo="read"><div class="hm-di bk"><img src="img/u/openbook.webp" alt=""></div><span>Cuento del día</span></button></div>`});
    const strip=sf(()=>{const p=prog(S.lang),U=L().units;return lv.ids.slice(0,lv.tot).map((i,k)=>{const u=U[i];if(!u)return "";const d=p[i]&&p[i].done,on=i===ui;const nm=typeof u3dName==="function"?u3dName(S.lang,i,u):"star";
      return `<button class="hm-us ${d?"done":on?"on":"lk"}" data-hm="map" aria-label="${esc(u.t)}"><img src="img/u/${nm}.webp" alt="">${d?`<span class="ck">${CHK}</span>`:""}<small>${k+1}</small></button>`}).join("")});
    const lvl=sf(()=>`<div class="hm-secH"><h3 class="hm-sh">Nivel ${lv.lv} · ${esc(lv.nm)}</h3><button class="hm-link" data-hm="map">Ver mapa</button></div>
      <div class="hm-lvl"><div class="hm-bar"><i style="width:${lv.tot?(lv.done/lv.tot*100).toFixed(1):0}%"></i></div><small>${lv.done} de ${lv.tot} unidades · examen al final</small><div class="hm-strip">${strip}</div></div>`);
    const story=q(".rdhome"),wod=wodSec?wodSec.querySelector(".wod"):q(".wod");
    const more=sf(()=>`<h3 class="hm-sh">Para leer y practicar</h3>
      <div class="hm-more">${oh(story)}${S.lang==="tr"||S.lang==="ar"?`<button class="hm-mini" data-libgo="prac"><img src="img/u/brain.webp" alt=""><span><b>Práctica</b><small>${S.lang==="tr"?"Sufijos con explicación":S.lang==="ar"?"Conjugación de verbos":"Ejercicios extra"}</small></span><span class="hm-chev">›</span></button>`:""}</div>`);
    return `<div class="hm">
      <div class="hm-greet"><p class="hm-date">${date}</p><div class="hm-gl">${greet?greet.outerHTML:""}${name?`<span class="hm-nm">${esc(name)}</span>`:""}</div>${gs?`<p class="hm-gs">${gs.innerHTML}</p>`:""}</div>
      ${hero}${day3}
      <h3 class="hm-sh">Tu avance</h3>
      <div class="hm-grid">${[wStreak,wBars,wWords,wLevel,wStories,wTime,wHeat].map(sf).join("")}</div>
      ${lvl}${more}
      ${wod?`<h3 class="hm-sh">Palabra del día</h3>${wod.outerHTML}`:""}
    </div>`;
  }catch(e){hmBad("x",e);return h}
};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-hm]");if(!b)return;e.stopPropagation();HM.map=b.dataset.hm==="map";render();window.scrollTo(0,0)},true);
/* al salir de la pestaña, el mapa se cierra */
if(typeof goTab==="function"){const _g=goTab;goTab=function(){HM.map=false;return _g.apply(this,arguments)}}
})();
/* «Escuchar todo»: una pausa entre frase y frase para que no vaya atropellado */
(()=>{if(typeof audNext!=="function"||typeof AUD==="undefined")return;const _an=audNext;
  audNext=function(){if(AUD.playing&&AUD.q&&AUD.q.length){AUD._gapT=setTimeout(_an,S.lang==="ar"?650:450);return}return _an()};
  if(typeof audStop==="function"){const _st=audStop;audStop=function(){clearTimeout(AUD._gapT);return _st.apply(this,arguments)}}
})();
