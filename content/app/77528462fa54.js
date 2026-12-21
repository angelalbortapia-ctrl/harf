/* ===== v46 · juego de rol, trazo de letras árabes, recordatorio diario y ajustes de la Biblioteca ===== */
(function(){
const H={};window.H46=H;
const XIc='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const MICi='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const SPKs=typeof SPK==="string"?SPK:"";
const dirA=()=>S.lang==="ar"?' dir="rtl"':"";
let ov=null;
function overlay(html){if(!ov){ov=document.createElement("div");ov.className="gm h46";document.body.appendChild(ov)}ov.innerHTML=`<div class="gm-p">${html}</div>`;return ov}
function closeOv(){try{window.H37&&H37.stopRec&&H37.stopRec()}catch(e){window.__hc&&__hc(e)}if(ov){ov.remove();ov=null}H.rp=null;try{render()}catch(e){window.__hc&&__hc(e)}}
const head=(t,back)=>`<div class="gm-h">${back?`<button class="gm-bk" data-h46="${back}">‹ Atrás</button><b class="gm-tt sm">${t}</b>`:`<b class="gm-tt">${t}</b>`}<button class="gm-x" data-h46="x" aria-label="Cerrar">${XIc}</button></div>`;
const romOn=()=>S.rom||(typeof ROMHIDE!=="undefined"&&ROMHIDE);

/* ---------- 1 · Biblioteca: en turco e inglés la pestaña «Escritura» es de sonidos ---------- */
function tabNames(){if(tab!=="lib")return;const b=document.querySelector('[data-libt="script"]');if(b&&(S.lang==="tr"||S.lang==="en"||S.lang==="fr"))b.textContent="Sonidos"}

/* ---------- 2 · Juego de rol: tú eres un personaje del diálogo ---------- */
function units(){const l=S.lang,U=HARF[l].units,p=prog(l);return U.map((u,i)=>({u,i})).filter(x=>!x.u.read&&x.u.d&&x.u.d.l&&x.u.d.l.length>=4&&p[x.i]&&(p[x.i].done||(p[x.i].parts||[]).some(Boolean)))}
function rpPick(){const L=units();
  overlay(head("Juego de rol")+`<div class="gm-b"><div class="gm-hero"><p>Escoge una conversación y un papel. Yo digo las frases del otro personaje y tú dices las tuyas en voz alta. Te digo qué palabras se entendieron.</p></div>
    ${L.length?`<div class="gm-list">${L.map(x=>{const who=[...new Set(x.u.d.l.map(z=>z[0]))].slice(0,2);return `<div class="rp-u"><b>${esc(x.u.t)}</b><small>${esc(x.u.d.set||"")}</small><div class="rp-who">${who.map(w=>`<button class="btn sec sm" data-h46="rpgo" data-u="${x.i}" data-w="${esc(w)}">Soy ${esc(w)}</button>`).join("")}</div></div>`}).join("")}</div>`
    :`<p class="gm-warn">Termina tu primera unidad para practicar su conversación.</p>`}</div>`)}
function rpStart(ui,who){const u=HARF[S.lang].units[ui];H.rp={ui,who,lines:u.d.l,i:0,res:{},set:u.d.set};rpStep()}
function rpStep(){const R=H.rp;if(!R)return;const L=R.lines,z=L[R.i];
  if(!z){const mine=L.map((z,i)=>i).filter(i=>L[i][0]===R.who),sc=mine.length?mine.reduce((a,i)=>a+(R.res[i]?R.res[i].score:0),0)/mine.length:0,pct=Math.round(sc*100);
    try{addXP(10);if(pct>=85&&typeof confetti==="function")confetti({particleCount:90,spread:70,origin:{y:.7},zIndex:99999});sfx(pct>=70?"win":"part")}catch(e){window.__hc&&__hc(e)}
    overlay(head("Juego de rol","rp")+`<div class="gm-b"><div class="gm-res"><span class="gm-big">${mine.some(i=>R.res[i]&&R.res[i].self)?mine.length+"/"+mine.length:pct+"%"}</span><b>${mine.some(i=>R.res[i]&&R.res[i].self)?"Practicaste toda la conversación.":pct>=85?"¡Te entendieron perfecto!":pct>=60?"Bien. Unas palabras todavía cuestan.":"Vuelve a intentarlo: escucha y repite."}</b><span>${mine.some(i=>R.res[i]&&R.res[i].self)?`Dijiste tus ${mine.length} frases. Con micrófono te digo qué palabras se entendieron.`:`Promedio de lo que se entendió en tus ${mine.length} frases.`}</span></div>
      <div class="gm-rb"><button class="btn" data-h46="rpagain">Otra vez</button><button class="btn sec" data-h46="rpswap">Cambiar de papel</button></div></div>`);return}
  const hist=L.slice(0,R.i).map((y,k)=>bubble(y,k,true)).join("");
  const mine=z[0]===R.who;
  const st=R.cur=R.cur&&R.cur.i===R.i?R.cur:{i:R.i,show:false,on:false,res:null,err:null,interim:""};
  overlay(head("Juego de rol","rp")+`<p class="rp-set">${esc(R.set||"")} · Tú eres <b>${esc(R.who)}</b></p><div class="rp-chat">${hist}${mine?myTurn(z,st):bubble(z,R.i,false)}</div>
    <div class="rp-dock">${mine?myDock(z,st):`<button class="btn wide" data-h46="rpnext">Siguiente</button>`}</div>`);
  const c=ov.querySelector(".rp-chat");c.scrollTop=c.scrollHeight;
  if(!mine&&!st.played){st.played=true;setTimeout(()=>speak(z[1]),250)}}
function bubble(z,k,old){const R=H.rp,me=z[0]===R.who,r=R.res[k];
  return `<div class="rp-b ${me?"me":""} ${old?"old":""}"><small>${esc(z[0])}</small><p class="${S.lang}" lang="${S.lang}"${dirA()}>${esc(z[1])}</p>${romOn()&&z[2]?`<i>${esc(z[2])}</i>`:""}<em>${esc(z[3]||"")}</em>${r?`<span class="rp-sc ${r.score>=.85?"ok":r.score>=.5?"meh":"bad"}">${Math.round(r.score*100)}%</span>`:""}<button class="rp-pl" data-h46="say" data-t="${esc(z[1])}" aria-label="Escuchar">${SPKs}</button></div>`}
function myTurn(z,st){return `<div class="rp-b me now"><small>Tu turno · di en ${esc(HARF[S.lang].name.toLowerCase())}:</small><p class="rp-es">«${esc(z[3]||"")}»</p>
  ${st.show||st.res?`<p class="${S.lang}" lang="${S.lang}"${dirA()}>${st.res?st.res.res.map(t=>`<span class="srw ${t.st}">${esc(t.raw)}</span>`).join(S.lang==="zh"?"":" "):esc(z[1])}</p>${romOn()&&z[2]?`<i>${esc(z[2])}</i>`:""}`:`<button class="btn text sm" data-h46="rpshow">Ver la frase</button>`}
  ${st.res?`<span class="rp-heard">Te entendí: «${esc(st.res.heard)}»</span>`:st.on?`<span class="rp-heard">${st.interim?esc(st.interim):"Te escucho…"}</span>`:st.err?`<span class="rp-heard bad">${esc(st.err)}</span>`:""}</div>`}
function myDock(z,st){const sr=window.H37&&H37.SRC;
  if(st.res)return `<div class="row"><button class="btn sec" data-h46="rpmic">Otra vez</button><button class="btn" data-h46="rpok">Continuar</button></div>`;
  if(!sr)return `<div class="row"><button class="btn sec" data-h46="say" data-t="${esc(z[1])}">${SPKs}Escuchar</button><button class="btn" data-h46="rpself">Ya lo dije</button></div>`;
  return `<div class="row"><button class="btn sec" data-h46="say" data-t="${esc(z[1])}">${SPKs}Escuchar</button><button class="btn rp-mic ${st.on?"on":""}" data-h46="rpmic">${MICi}${st.on?"Escuchando…":"Decirlo"}</button></div>`}
const ERRS={"not-allowed":"Sin permiso de micrófono. En iPhone: Ajustes → Safari → Micrófono.","service-not-allowed":"Activa el dictado: Ajustes → General → Teclado → Dictado.","no-speech":"No te oí. Habla cerca del teléfono.","nosupport":"Este navegador no reconoce voz."};
function rpMic(){const R=H.rp,z=R.lines[R.i],st=R.cur;if(st.on){H37.stopRec(true);return}
  st.on=true;st.err=null;st.res=null;st.interim="";rpStep();
  H37.listen(S.lang,z[1],ev=>{if(!H.rp||H.rp.cur!==st)return;
    if(ev.interim!=null){st.interim=ev.interim;const h=ov&&ov.querySelector(".rp-heard");if(h)h.textContent=ev.interim;return}if(ev.start)return;
    st.on=false;if(ev.err){st.err=ERRS[ev.err]||"No pude escuchar. Intenta otra vez.";rpStep();return}
    if(ev.final){st.res=ev.final;R.res[R.i]=ev.final;try{sfx(ev.final.score>=.85?"ok":ev.final.score>=.5?"part":"no")}catch(e){window.__hc&&__hc(e)}rpStep()}})}

/* ---------- 3 · Trazo de letras árabes ---------- */
function arLetters(){const U=HARF.ar.units,o=[];U.forEach(u=>{if(!u.read)return;(u.v||[]).forEach(w=>{const t=String(w[0]).replace(/[ً-ْٰ]/g,"");if(t&&Array.from(t).length===1&&!o.some(x=>x.t===t))o.push({t,n:w[1],es:w[2]})})});return o}
function trPick(){const A=arLetters();
  overlay(head("Traza las letras")+`<div class="gm-b"><div class="gm-hero"><p>Sigue la letra con el dedo, en el orden en que se escribe: de derecha a izquierda. Escribir a mano fija la forma mucho mejor que solo verla.</p></div>
    <div class="tr-grid">${A.map((x,k)=>{const d=((S.trace||{})[x.t]||0);return `<button class="tr-l ${d?"done":""}" data-h46="trgo" data-k="${k}"><b lang="ar">${esc(x.t)}</b><small>${esc(x.n||"")}</small></button>`}).join("")}</div></div>`)}
function trStart(k){const A=arLetters(),x=A[k];if(!x)return;H.tr={A,k,x,strokes:[],done:false};
  overlay(head("Traza: "+(x.n||x.t),"tr")+`<div class="gm-b"><p class="tr-i">${esc(x.es||"")}</p>
    <div class="tr-box"><canvas class="tr-c"></canvas></div>
    <div class="tr-fb"></div>
    <div class="gm-rb"><button class="btn sec" data-h46="trclr">Borrar</button><button class="btn sec" data-h46="say" data-t="${esc(x.t)}">${SPKs}Oír</button><button class="btn" data-h46="trchk">Revisar</button></div>
    <div class="gm-rb"><button class="btn text sm" data-h46="trnext" data-d="-1">‹ Anterior</button><button class="btn text sm" data-h46="trnext" data-d="1">Siguiente ›</button></div></div>`);
  const c=ov.querySelector(".tr-c"),box=ov.querySelector(".tr-box"),dpr=window.devicePixelRatio||1,W=box.clientWidth;c.width=W*dpr;c.height=W*dpr;c.style.width=W+"px";c.style.height=W+"px";
  const g=c.getContext("2d");g.scale(dpr,dpr);H.tr.c=c;H.tr.g=g;H.tr.W=W;
  /* guía y máscara de la letra */
  const font=getComputedStyle(document.documentElement).getPropertyValue("--f-ar")||"serif";
  const m=document.createElement("canvas");m.width=m.height=W;const mg=m.getContext("2d");mg.fillStyle="#1C1915";mg.textAlign="center";mg.textBaseline="middle";mg.font=`${W*.62}px ${font}`;mg.direction="rtl";mg.fillText(x.t,W/2,W*.5);
  const md=mg.getImageData(0,0,W,W).data;H.tr.mask=md;
  mg.strokeStyle="#1C1915";mg.lineWidth=W*.1;mg.lineJoin="round";mg.strokeText(x.t,W/2,W*.5);H.tr.mask2=mg.getImageData(0,0,W,W).data;
  drawTr();
  const pos=e=>{const r=c.getBoundingClientRect(),p=e.touches?e.touches[0]:e;return [p.clientX-r.left,p.clientY-r.top]};
  let drawing=false;
  const dn=e=>{e.preventDefault();drawing=true;H.tr.strokes.push([pos(e)]);drawTr()};
  const mv=e=>{if(!drawing)return;e.preventDefault();H.tr.strokes[H.tr.strokes.length-1].push(pos(e));drawTr()};
  const up=()=>{drawing=false};
  c.addEventListener("touchstart",dn,{passive:false});c.addEventListener("touchmove",mv,{passive:false});c.addEventListener("touchend",up);
  c.addEventListener("mousedown",dn);c.addEventListener("mousemove",mv);window.addEventListener("mouseup",up);
  setTimeout(()=>speak(x.t),300)}
function drawTr(){const T=H.tr,g=T.g,W=T.W;g.clearRect(0,0,W,W);
  g.strokeStyle="#E5DCC8";g.lineWidth=1;g.setLineDash([6,6]);g.beginPath();g.moveTo(0,W*.62);g.lineTo(W,W*.62);g.stroke();g.setLineDash([]);
  const font=getComputedStyle(document.documentElement).getPropertyValue("--f-ar")||"serif";
  g.fillStyle=T.done?"#CFF5A8":"#ECE3CF";g.textAlign="center";g.textBaseline="middle";g.font=`${W*.62}px ${font}`;g.direction="rtl";g.fillText(T.x.t,W/2,W*.5);
  g.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue("--pop")||"#2F6CC4";g.lineWidth=Math.max(10,W*.045);g.lineCap="round";g.lineJoin="round";
  T.strokes.forEach(s=>{g.beginPath();s.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(s.length===1)g.lineTo(s[0][0]+.1,s[0][1]);g.stroke()})}
function trCheck(){const T=H.tr,W=T.W,md=T.mask,m2=T.mask2;
  /* tinta del usuario en un lienzo aparte */
  const u=document.createElement("canvas");u.width=u.height=W;const ug=u.getContext("2d");ug.strokeStyle="#1C1915";ug.lineWidth=Math.max(14,W*.07);ug.lineCap="round";ug.lineJoin="round";
  T.strokes.forEach(s=>{ug.beginPath();s.forEach(([x,y],i)=>i?ug.lineTo(x,y):ug.moveTo(x,y));if(s.length===1)ug.lineTo(s[0][0]+.1,s[0][1]);ug.stroke()});
  const ud=ug.getImageData(0,0,W,W).data;let gl=0,cov=0,ink=0,out=0;
  for(let i=3;i<md.length;i+=16){const a=md[i]>100,b=ud[i]>100;if(a){gl++;if(b)cov++}if(b){ink++;if(m2[i]<=100)out++}}
  const c=gl?cov/gl:0,o=ink?out/ink:1,ok=c>=.6&&o<=.3;const fb=ov.querySelector(".tr-fb");
  if(!T.strokes.length){fb.innerHTML=`<span class="bad">Primero traza la letra con el dedo.</span>`;return}
  if(ok){T.done=true;drawTr();S.trace=S.trace||{};S.trace[T.x.t]=(S.trace[T.x.t]||0)+1;save();try{sfx("ok");addXP(2)}catch(e){window.__hc&&__hc(e)}fb.innerHTML=`<span class="ok">¡Bien trazada! Cubriste ${Math.round(c*100)} % de la letra.</span>`}
  else{try{sfx("no")}catch(e){window.__hc&&__hc(e)}fb.innerHTML=`<span class="bad">${c<.55?`Cubriste ${Math.round(c*100)} % de la letra: sigue toda la forma.`:"Te saliste mucho de la letra: ve más despacio."}</span>`}}

/* ---------- 4 · Recordatorio diario (calendario del teléfono) ---------- */
function remSheet(){const t=(S.remind&&S.remind.t)||"20:00";
  overlay(head("Recordatorio diario")+`<div class="gm-b"><div class="gm-hero"><p>Cinco minutos diarios valen más que una hora el domingo. Elige una hora y lo agrego a tu calendario con alarma todos los días.</p></div>
    <label class="rm-l">Hora<input type="time" class="rm-t" value="${t}"></label>
    <button class="btn wide" data-h46="remgo">Agregar a mi calendario</button>
    <p class="gm-tip">En iPhone se abre Calendario: toca «Agregar todo». También puedes decirle a Siri: «Recuérdame todos los días a las ${t.replace(/^0/,"")} practicar Harf».</p></div>`)}
function remGo(){const t=ov.querySelector(".rm-t").value||"20:00",[hh,mm]=t.split(":");S.remind={t};save();
  const d=new Date();d.setHours(+hh,+mm,0,0);if(d<new Date())d.setDate(d.getDate()+1);const p=n=>String(n).padStart(2,"0");
  const dt=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Harf//ES","BEGIN:VEVENT","UID:harf-diario@harf","DTSTAMP:"+dt,"DTSTART:"+dt,"DURATION:PT10M","RRULE:FREQ=DAILY","SUMMARY:Harf · 5 minutos de "+HARF[S.lang].name.toLowerCase(),"DESCRIPTION:Repaso de hoy y una unidad.","BEGIN:VALARM","TRIGGER:PT0M","ACTION:DISPLAY","DESCRIPTION:Hora de Harf","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  if(window.claude||window.self!==window.top){const t2=ov.querySelector(".gm-tip");if(t2)t2.innerHTML=`Dentro de Claude no puedo crear el archivo de calendario. Hazlo así: abre <b>Recordatorios</b> en tu iPhone y dile a Siri «Recuérdame todos los días a las ${esc(t)} practicar Harf». En la versión web (GitHub Pages) este botón sí lo agrega al calendario.`;try{toast("Guardé tu hora. Usa Siri para el aviso.")}catch(e){window.__hc&&__hc(e)}return}
  (async()=>{
  try{const b=new Blob([ics],{type:"text/calendar"}),u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download="harf-recordatorio.ics";document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},4000)}
  catch(e){location.href="data:text/calendar;charset=utf-8,"+encodeURIComponent(ics)}})();
  try{toast("Abre el archivo para agregarlo a tu calendario.")}catch(e){window.__hc&&__hc(e)}}

/* ---------- entradas ---------- */
const PRAC=()=>`<div class="phc h46c"><b>Juego de rol</b><span>Tú eres un personaje de la conversación de la unidad. Yo digo lo del otro y tú contestas en voz alta.</span><button class="btn wide" data-h46="rp">Practicar conversación</button></div>`;
const _r=render;render=function(){_r.apply(this,arguments);try{
  tabNames();
  if(tab==="lib"&&typeof libTab==="function"){const lt=libTab();
    if(lt==="prac"){const h=document.querySelector(".phome");if(h&&!h.querySelector(".h46c")){const g=h.querySelector(".gm-entry");(g||h.firstChild)?(g?g.insertAdjacentHTML("afterend",PRAC()):h.insertAdjacentHTML("afterbegin",PRAC())):0}}
    if(lt==="script"&&S.lang==="ar"&&!document.querySelector(".tr-entry")){const v=document.querySelector("#view .seg");if(v)v.insertAdjacentHTML("afterend",`<button class="gm-entry tr-entry" data-h46="tr"><span class="gm-ei tr-ei" lang="ar">ب</span><span><b>Traza las letras</b><small>Escríbelas con el dedo, de derecha a izquierda.</small></span><i>›</i></button>`)}}
  if(tab==="path"&&!lesson&&!document.querySelector(".h46-rem")){const t=document.querySelector(".hm-day3");if(t)t.insertAdjacentHTML("afterend",`<button class="h46-rem" data-h46="rem">${S.remind?`Recordatorio diario: ${esc(S.remind.t)} · cambiar`:"Ponte un recordatorio diario ›"}</button>`)}
  if(tab==="path"&&!lesson){const m=document.querySelector(".hm-more");if(m&&!m.querySelector(".h46-rp"))m.insertAdjacentHTML("beforeend",`<button class="hm-mini h46-rp" data-h46="rp"><img src="img/u/brain.webp" alt=""><span><b>Juego de rol</b><small>Practica la conversación hablando</small></span><span class="hm-chev">›</span></button>`)}
}catch(e){window.__hc&&__hc(e)}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-h46]");if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.h46;
  if(a==="x")return closeOv();
  if(a==="say")return speak(b.dataset.t);
  if(a==="rp")return rpPick();
  if(a==="rpgo")return rpStart(+b.dataset.u,b.dataset.w);
  if(a==="rpagain"&&H.rp)return rpStart(H.rp.ui,H.rp.who);
  if(a==="rpswap"&&H.rp){const ws=[...new Set(H.rp.lines.map(z=>z[0]))];return rpStart(H.rp.ui,ws.find(w=>w!==H.rp.who)||H.rp.who)}
  if(a==="rpnext"&&H.rp){H.rp.i++;H.rp.cur=null;return rpStep()}
  if(a==="rpshow"&&H.rp){H.rp.cur.show=true;return rpStep()}
  if(a==="rpmic"&&H.rp)return rpMic();
  if(a==="rpok"&&H.rp){H.rp.i++;H.rp.cur=null;return rpStep()}
  if(a==="rpself"&&H.rp){H.rp.res[H.rp.i]={score:1,res:[],heard:"",self:true};H.rp.i++;H.rp.cur=null;return rpStep()}
  if(a==="tr")return trPick();
  if(a==="trgo")return trStart(+b.dataset.k);
  if(a==="trclr"&&H.tr){H.tr.strokes=[];H.tr.done=false;ov.querySelector(".tr-fb").innerHTML="";return drawTr()}
  if(a==="trchk"&&H.tr)return trCheck();
  if(a==="trnext"&&H.tr){const n=(H.tr.k+(+b.dataset.d)+H.tr.A.length)%H.tr.A.length;return trStart(n)}
  if(a==="rem")return remSheet();
  if(a==="remgo")return remGo();
},true);
})();
