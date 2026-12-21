/* v55 · Biblioteca dentro de las lecciones, mapa en el inicio, más sonidos, tamaño de letra, recordatorios */
(function(){
const av=()=>(((S.profile&&S.profile.av)|0)%4+4)%4;
const SP=()=>MZ_SPECIES.list[av()];
const NM=()=>SP().name;
/* ================= sonidos nuevos ================= */
try{const w=H50.wav,X=H50.SND;
  X.step=w([[150,0,.05,.16,95]],.07,"ok");            /* paso suave */
  X.pop=w([[660,0,.06,.22,990]],.1,"ok");             /* llegar a un nivel */
  X.tick=w([[1400,0,.025,.12]],.04,"ok");             /* tocar navegación */
  X.thud=w([[180,0,.09,.26,120]],.12,"no");           /* bloqueado */
  X.open=w([[520,0,.08,.16,780],[780,.05,.1,.14,1040]],.18,"ok");
  X.chime=w([[1046.5,0,.18,.22],[1568,.07,.3,.2]],.4,"ok");
  X.fanfare=w([[523.3,0,.14,.26],[659.3,.12,.14,.26],[784,.24,.14,.28],[1046.5,.36,.5,.32],[784,.36,.5,.12]],.95,"ok");
  X.flip=w([[900,0,.04,.12,1300]],.06,"ok");
}catch(e){window.__hc&&__hc(e)}
const P=k=>{try{H50.play(k)}catch(e){window.__hc&&__hc(e)}};
window.H55={P};
/* dónde suenan: navegación, hojas, final de clase, misión cumplida */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button,a");if(!b)return;
  if(b.closest(".tabbar,nav.tabs,.tabs")||b.matches("[data-tab]"))return P("tick");
  if(b.matches('[data-act="settings"],[data-act="langs"],[data-h48="comp"],[data-h48="map"]'))return P("open");
  if(b.matches('.b53-sp,[data-say]'))return; /* el audio ya suena */
},true);
/* ================= tamaño de letra ================= */
const ZS=[["Normal",1],["Grande",1.12],["Muy grande",1.24]];
function zoomFor(v){/* nunca dejar el ancho útil por debajo de 320 px */const maxZ=Math.max(1,innerWidth/320);return Math.min(v,maxZ)}
function applyZoom(){const v=+(S.fs55||1),z=zoomFor(v);document.documentElement.style.setProperty("--z",z);document.documentElement.classList.toggle("z55",z>1.001);document.documentElement.style.zoom=z>1.001?z:""}
addEventListener("resize",applyZoom);applyZoom();
/* ================= recordatorios ================= */
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent),inFrame=window.self!==window.top,standalone=navigator.standalone||matchMedia("(display-mode: standalone)").matches;
function icsFor(t){const [h,m]=t.split(":").map(Number),pad=n=>String(n).padStart(2,"0"),d=new Date();d.setHours(h,m,0,0);if(d<new Date())d.setDate(d.getDate()+1);
  const dt=`${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}T${pad(h)}${pad(m)}00`,uid="harf-"+Date.now()+"@harf";
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Harf//ES","BEGIN:VEVENT","UID:"+uid,"DTSTAMP:"+dt,"DTSTART:"+dt,"DURATION:PT10M","RRULE:FREQ=DAILY","SUMMARY:Harf · tu clase de hoy","DESCRIPTION:"+NM()+" te espera. 7 minutos y no pierdes la racha.","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+NM()+" te espera en Harf","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n")}
async function notifPerm(){if(!("Notification" in window))return "no";if(Notification.permission==="granted")return "granted";try{return await Notification.requestPermission()}catch(e){return "no"}}
/* aviso al abrir: si ya pasó tu hora y no has practicado, te lo recuerda dentro de la app y con notificación si hay permiso */
function nudge(){try{const t=S.rem55;if(!t)return;const [h,m]=t.split(":").map(Number),now=new Date();if(now.getHours()*60+now.getMinutes()<h*60+m)return;
  const today=typeof dayStr==="function"?dayStr(now):now.toDateString();if(S.nud55===today)return;
  const p=prog(S.lang),did=Object.values(p).some(x=>x&&x.at&&(typeof dayStr==="function"?dayStr(new Date(x.at)):"")===today);if(did)return;
  S.nud55=today;save();
  if("Notification" in window&&Notification.permission==="granted"&&navigator.serviceWorker&&navigator.serviceWorker.ready){navigator.serviceWorker.ready.then(r=>r.showNotification("Harf",{body:`${NM()} te espera: 7 minutos y no pierdes la racha.`,tag:"harf-day"})).catch(()=>{})}
}catch(e){window.__hc&&__hc(e)}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)nudge()});setTimeout(nudge,2500);
/* ================= Ajustes: letra y recordatorios ================= */
const _rs=renderSheet;renderSheet=function(){_rs.apply(this,arguments);try{if(sheet!=="settings")return;const el=document.querySelector("#sheet");if(!el||el.querySelector(".s55"))return;
  const anchor=[...el.querySelectorAll(".sgh")].find(x=>/Meta diaria/.test(x.textContent));if(!anchor)return;
  const v=+(S.fs55||1),maxZ=Math.max(1,innerWidth/320);
  const html=`<div class="s55"><p class="sgh">Tamaño de letra</p><div class="seg" role="group" aria-label="Tamaño de letra">${ZS.map(([n,z])=>`<button data-s55="fs" data-v="${z}" aria-pressed="${Math.abs(v-z)<.01}" ${z>maxZ+.001?'data-cap="1"':""}><span style="font-size:${Math.round(13*z)}px">${n}</span></button>`).join("")}</div>
   <p class="s55-n">${v>maxZ+.001?"Tu pantalla es angosta: lo dejé en el máximo que cabe sin cortar nada.":"Todo crece parejo: letras, botones y tarjetas. Nada se sale de la pantalla."}</p>
   <p class="sgh">Recordatorio diario</p><div class="sbox s55-r"><label class="s55-t"><span>Hora</span><input type="time" value="${S.rem55||"20:00"}" data-s55="time"></label>
   <button class="btn wide" data-s55="rem">${S.rem55?"Actualizar recordatorio":"Activar recordatorio"}</button><p class="s55-n s55-why"></p></div><p class="s55-n">Mapa: Kenney (CC0).</p></div>`;
  anchor.insertAdjacentHTML("beforebegin",html)}catch(e){console.warn("v55 ajustes",e)}};
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-s55]");if(!b)return;const a=b.dataset.s55;
  if(a==="fs"){S.fs55=+b.dataset.v;save();applyZoom();P("tick");if(typeof renderSheet==="function"){const el=document.querySelector("#sheet .s55");if(el)el.remove();renderSheet()}return}
  if(a==="rem"){const inp=document.querySelector('[data-s55="time"]'),t=(inp&&inp.value)||"20:00";S.rem55=t;save();P("chime");const why=document.querySelector(".s55-why");
    const perm=await notifPerm();
    if(!inFrame){try{const url=URL.createObjectURL(new Blob([icsFor(t)],{type:"text/calendar"})),aa=document.createElement("a");aa.href=url;aa.download="harf-recordatorio.ics";document.body.appendChild(aa);aa.click();setTimeout(()=>{aa.remove();URL.revokeObjectURL(url)},1500)}catch(x){window.__hc&&__hc(x)}
      if(why)why.innerHTML=`Listo. Abre el archivo y toca <b>Agregar todo</b>: tu iPhone te avisará diario a las ${esc(t)}, aunque Harf esté cerrada.`}
    else if(why)why.innerHTML=`Aquí dentro de Claude no puedo crear el aviso del calendario. Abre Harf desde tu pantalla de inicio (la versión web) y activa el recordatorio ahí, o dile a Siri: «Recuérdame todos los días a las ${esc(t)} practicar Harf».`;
    if(perm==="granted"&&why)why.innerHTML+=" También te aviso al abrir la app si ya pasó tu hora y no has practicado.";
  }
},true);
/* ================= Biblioteca dentro de las lecciones ================= */
const GN={rain:"Lluvia de palabras",mem:"Memorama",tf:"Contrarreloj",ws:"Sopa de letras",e11suf:"Cadena de sufijos",e11imp:"El Impostor",e11duel:"Duelo de sonidos",e11tren:"Ordena el tren",e11bomb:"Bomba de respuesta rápida"};
function errCount(){try{const e=(S.e48||{})[S.lang];return e?Object.keys(e).length:0}catch(x){return 0}}
function extras(){if(!lesson||lesson.part==null||lesson.exam||lesson.review||lesson.warm||lesson.place||lesson.syn)return[];
  const ui=lesson.u,pt=lesson.part|0,u=HARF[S.lang].units[ui];if(!u)return[];const out=[];
  if(u.read){if(pt===0&&S.lang==="ar")out.push({t:"tr"});else if(pt===1)out.push({t:"ear"});else out.push({t:"game",g:"mem"});return out}
  if(pt===0)out.push({t:"game",g:ui%2?"rain":"mem"});
  if(pt===1){if(ui<6)out.push({t:"ear"});else out.push({t:"game",g:ui%2?"tf":"ws"})}
  if(pt===2){const dl=(u.d&&u.d.l&&u.d.l.length)||0;out.push(dl>=4&&ui%2===0?{t:"rol"}:{t:"chat"});if(errCount()>=3)out.push({t:"lib"})}
  return out}
function inject(){try{if(lesson&&lesson.steps&&!lesson._x55){lesson._x55=1;const w=lesson.steps.findIndex(s=>s.k==="wrap");if(w>0){const X=extras().map(x=>Object.assign({k:"x55"},x));if(X.length)lesson.steps.splice(w,0,...X)}}}catch(e){console.warn("v55 steps",e)}}
const ICO={game:'<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><rect x="2" y="6" width="20" height="12" rx="6"/>',ear:'<path d="M6 9a6 6 0 1 1 12 0c0 3-2 4-3 5s-1 3-3 4-4 0-4-2"/><path d="M9 9a3 3 0 0 1 6 0"/>',rol:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',chat:'<path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4a8 8 0 1 1 16-4z"/>',lib:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 8h6M9 12h6"/>',tr:'<path d="M4 20c4-1 6-4 8-8s4-7 8-8"/><circle cx="4" cy="20" r="1.5"/>'};
function info(s,u){const n=(u.v||[]).length,set=(u.d&&u.d.set)||"";
  switch(s.t){
   case"game":return{k:"Juego · 2 min",h:GN[s.g],c:"var(--pink)",b:`Fija las ${n} palabras de hoy jugando. Sólo salen las de esta unidad.`,go:"Jugar",a:`data-gm="play" data-g="${s.g}"`};
   case"ear":return{k:"Entrena el oído · 2 min",h:"Sonidos que el español no tiene",c:"#BDE3FF",b:"Escucha dos palabras que suenan casi igual y elige cuál oíste. Así no te confundes al hablar.",go:"Empezar",a:'data-mp="start"'};
   case"rol":return{k:"Reto final · 3 min",h:"Actúa la escena",c:"var(--lime)",b:`${set?esc(set)+" ":""}Tú haces uno de los papeles en voz alta; yo digo el otro.`,go:"Actuar",a:'data-h46="rp"'};
   case"chat":return{k:"Reto final · 3 min",h:"Platica con "+esc(NM()),c:"var(--pink)",b:"Te hago preguntas como en una plática real y contestas con lo que aprendiste.",go:"Platicar",a:'data-h48="chat"'};
   case"lib":return{k:"Antes de terminar · 2 min",h:"Tus errores de esta semana",c:"var(--yel)",b:`Tienes ${errCount()} cosas en tu libreta que te han costado. Las repasamos rapidito.`,go:"Repasar",a:'data-h48="lib"'};
   case"tr":return{k:"Escritura · 2 min",h:"Traza las letras",c:"#C9B6FF",b:"Escribe con el dedo las letras de hoy. Así las reconoces más rápido al leer.",go:"Trazar",a:'data-h46="tr"'};}
  return null}
function renderX(s,u){if(s.t==="game")try{H45.focus=lesson.u}catch(e){window.__hc&&__hc(e)}
  const st=document.querySelector(".lesson .stage"),dock=document.querySelector(".lesson .dock");if(!st)return;const x=info(s,u);if(!x)return;
  const body=MZ_SPECIES.build(SP(),"#2E2430").replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"');
  st.className="stage x55";
  st.innerHTML=`<p class="steplab">${x.k}</p><div class="lh"><h2>${x.h}</h2></div>
   <div class="x55-c" style="--xc:${x.c}"><span class="x55-i"><svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICO[s.t]}</svg></span>
    <div class="x55-b"><span class="x55-mz">${body}</span><p><b>${esc(NM())}</b>${x.b}</p></div></div>
   ${s.done55?`<p class="x55-ok">Hecho. ¡Bien!</p>`:""}`;
  document.querySelectorAll(".lesson > *").forEach(n=>{if(!n.matches(".lhead,.stage,.dock"))n.remove()});st.querySelectorAll(".t41,.lf41").forEach(n=>n.remove());
  if(dock)dock.innerHTML=`<div class="row"><button class="btn sec" data-x55="skip">${s.done55?"Seguir":"Saltar"}</button><button class="btn x2" data-x55="go" ${x.a}>${s.done55?"Otra vez":x.go}</button></div>`}
/* lanzar la actividad y volver a la clase cuando se cierre */
let watch=null;
function launch(s){clearInterval(watch);setTimeout(()=>{const ovEl=[...document.body.children].reverse().find(n=>n.nodeType===1&&/(^| )(gm|mp)( |$)/.test(n.className||""));if(!ovEl)return;
  watch=setInterval(()=>{if(document.body.contains(ovEl))return;clearInterval(watch);if(!lesson)return;const st=lesson.steps[lesson.i];if(st!==s)return;s.done55=1;P("chime");lesson.i++;render()},300)},80)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-x55]");if(!b||!lesson)return;const s=lesson.steps[lesson.i];if(!s||s.k!=="x55")return;
  if(b.dataset.x55==="skip"){e.preventDefault();e.stopPropagation();lesson.i++;render();return}
  if(b.dataset.x55==="go"&&s.t==="lib"){e.preventDefault();e.stopPropagation();
    /* el repaso es otra lección: se guarda la clase y se regresa a ella al terminar o cerrar el repaso */
    const par=lesson;try{window.H48&&H48.libGo&&H48.libGo()}catch(_){window.__hc&&__hc(_)}
    if(lesson&&lesson!==par){PAR=par}else{s.done55=1;lesson.i++;render()}return}
  if(b.dataset.x55==="go"){launch(s)} /* deja pasar el clic al lanzador de la actividad */
},true);
let MC={key:null,el:null},PAR=null;
/* ================= render ================= */
const _r=render;render=function(){
  if(!lesson&&PAR){const p=PAR;PAR=null;const s=p.steps[p.i];if(s&&s.k==="x55"){s.done55=1;p.i++}lesson=p;tab="path";try{P("chime")}catch(_){window.__hc&&__hc(_)}}
  inject();let swap=null;try{const s=lesson&&tab==="path"&&lesson.steps[lesson.i];if(s&&s.k==="x55"){swap=s;lesson.steps[lesson.i]={k:"intro",_x55:1}}}catch(e){window.__hc&&__hc(e)}
  try{_r.apply(this,arguments)}finally{if(swap)lesson.steps[lesson.i]=swap}
  try{
    if(swap){renderX(swap,LU())}
    /* el «Entre clases» ya va dentro de la lección */
    document.querySelectorAll(".m48-next,.gm-after").forEach(n=>n.remove());
    /* inicio: el mapa ya abierto */
    if(tab==="path"&&!lesson&&!review&&window.H54&&!H54.isOpen()){const hm=document.querySelector("#view .hm");if(hm&&!hm.querySelector(".m55-map")){const ts=hm.querySelectorAll(".m48-ts"),after=ts.length?ts[ts.length-1]:hm.querySelector(".m48-hero");if(after){const key=S.lang+"|"+JSON.stringify(prog(S.lang))+"|"+((S.profile&&S.profile.av)|0)+"|"+(S.eq48||[]).join();
        if(MC.key===key&&MC.el&&!H54.isOpen()){after.insertAdjacentElement("afterend",MC.el);H54.adopt(MC.el.firstElementChild);setTimeout(()=>{try{H54.recenter()}catch(_){window.__hc&&__hc(_)}},0)}
        else{const sec=document.createElement("section");sec.className="m55-map";after.insertAdjacentElement("afterend",sec);H54.mount(sec);MC={key,el:sec}}}}}
    /* misión cumplida: campanita una vez al día */
    const hm=document.querySelector("#view .hm");if(hm&&/Misión cumplida/.test((hm.querySelector("h1,h2,.m48-h")||{}).textContent||"")){const t=typeof dayStr==="function"?dayStr(new Date()):"";if(S.mc55!==t){S.mc55=t;save();setTimeout(()=>P("chime"),300)}}
  }catch(e){console.warn("v55",e)}};
})();
