/* v58 · respaldo del avance, instalar, tutor sin Claude, protector de racha, resumen y meta semanal, logros, enlaces directos */
(function(){
const P=k=>{try{H50.play(k)}catch(e){window.__hc&&__hc(e)}};
const av=()=>(((S.profile&&S.profile.av)|0)%4+4)%4,NM=()=>MZ_SPECIES.list[av()].name;
const body=()=>MZ_SPECIES.build(MZ_SPECIES.list[av()],"#2E2430").replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"');
const ds=d=>typeof dayStr==="function"?dayStr(d):d.toISOString().slice(0,10);
const today_=()=>ds(new Date());
const inFrame=window.self!==window.top,standalone=navigator.standalone||matchMedia("(display-mode: standalone)").matches,isIOS=/iP(hone|ad|od)/.test(navigator.userAgent);
/* ================= 1 · respaldo automático ================= */
/* copia espejo en IndexedDB en cada guardado; si Safari borra localStorage, se recupera sola */
const DB="harf-bk",ST="s";
function idb(){return new Promise((res,rej)=>{try{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(ST);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}})}
async function bkPut(v){try{const db=await idb();db.transaction(ST,"readwrite").objectStore(ST).put(v,"state")}catch(e){window.__hc&&__hc(e)}}
async function bkGet(){try{const db=await idb();return await new Promise(r=>{const q=db.transaction(ST).objectStore(ST).get("state");q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)})}catch(e){return null}}
const score=s=>{if(!s)return 0;let n=(s.xp|0);for(const l in (s.prog||{}))n+=Object.keys(s.prog[l]||{}).length*50;return n};
let bkT=0;const _save=save;save=function(){_save.apply(this,arguments);clearTimeout(bkT);bkT=setTimeout(()=>bkPut(JSON.stringify(S)),800)};
(async()=>{const raw=await bkGet();if(!raw)return bkPut(JSON.stringify(S));let b;try{b=JSON.parse(raw)}catch(e){return}
  if(score(b)>score(S)+40){localStorage.setItem("harf-v2",raw);try{toast("Recuperé tu avance guardado")}catch(_){window.__hc&&__hc(_)}setTimeout(()=>location.reload(),600)}})();
function bkFile(){const d=new Date(),name=`harf-respaldo-${ds(d)}.json`;return new File([JSON.stringify({app:"harf",v:1,at:Date.now(),state:S})],name,{type:"application/json"})}
async function bkSave(){const f=bkFile();S.bk58=Date.now();save();P("chime");
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:"Respaldo de Harf"});return "share"}}catch(e){if(e&&e.name==="AbortError")return "abort"}
  if(inFrame)return "frame";
  const u=URL.createObjectURL(f),a=document.createElement("a");a.href=u;a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},1500);return "dl"}
function bkRestore(file){const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result),st=j.state||j;if(!st||!st.prog)throw 0;localStorage.setItem("harf-v2",JSON.stringify(st));bkPut(JSON.stringify(st));P("chime");setTimeout(()=>location.reload(),300)}catch(e){alertBox("Ese archivo no es un respaldo de Harf.")}};r.readAsText(file)}
function alertBox(t){try{toast(t)}catch(_){window.__hc&&__hc(_)}}
/* ================= 2 · protector de racha ================= */
const yd=n=>{const d=new Date();d.setDate(d.getDate()-n);return ds(d)};
(function freeze(){try{if(!S.last||S.last===today_()||S.last===yd(1))return;let f=S.frz|0;if(!f)return;
  let miss=0;for(let i=2;i<=4;i++){if(S.last===yd(i)){miss=i-1;break}}if(!miss||miss>f)return;
  S.frz=f-miss;S.last=yd(1);S.frzUsed=today_();save()}catch(e){window.__hc&&__hc(e)}})();
/* el protector ahora se gana al terminar una unidad (v70) */
/* ================= 3 · semana ================= */
function week(){const out=[];const H=S.hist||{};for(let i=6;i>=0;i--){const d=yd(i);out.push({d,xp:H[d]|0})}return out}
const GOALW=()=>Math.max(100,((typeof GOAL==="function"?GOAL():30)|0)*5);
function weekXP(){return week().reduce((a,x)=>a+x.xp,0)}
function words(){let n=0;for(const l in (S.srs||{}))n+=Object.keys(S.srs[l]||{}).filter(k=>!/^[sgd]:/.test(k)).length;return n}
function units(){let n=0;for(const l in (S.prog||{}))for(const k in S.prog[l])if(S.prog[l][k]&&S.prog[l][k].done)n++;return n}
/* resumen: el primer día que abres en una semana nueva */
function wkKey(d){d=d||new Date();const t=new Date(d);t.setHours(0,0,0,0);t.setDate(t.getDate()-((t.getDay()+6)%7));return ds(t)}
function weeklySummary(){const k=wkKey();if(!S.wk58){S.wk58={k,w:words(),u:units()};save();return}if(S.wk58.k===k)return;
  const prev=S.wk58,H=S.hist||{};let xp=0,days=0;const st=new Date(prev.k+"T00:00:00");for(let i=0;i<7;i++){const d=new Date(st);d.setDate(st.getDate()+i);const v=H[ds(d)]|0;xp+=v;if(v)days++}
  const dw=Math.max(0,words()-prev.w),du=Math.max(0,units()-prev.u);S.wk58={k,w:words(),u:units()};save();
  if(!xp)return;setTimeout(()=>showSheet(`<p class="v58-k">Tu semana</p><h2>${days} de 7 días practicando</h2>
   <div class="v58-wk"><div><b>${dw}</b><small>palabras nuevas</small></div><div><b>${du}</b><small>${du===1?"unidad":"unidades"}</small></div><div><b>${xp}</b><small>XP</small></div><div><b>${S.streak|0}</b><small>días de racha</small></div></div>
   <div class="v58-mz">${body()}</div><p class="v58-p">${days>=5?"Semana redonda. Así se aprende de verdad.":days>=3?"Buen ritmo. Si subes a 5 días, se nota el doble.":"Arrancamos. Esta semana vamos por 4 días."}</p>`,"¡Vamos!"),900)}
/* ================= 4 · logros ================= */
const ACH=[["u1","Primera unidad","Terminaste tu primera unidad",()=>units()>=1],["u5","Cinco unidades","5 unidades terminadas",()=>units()>=5],["u15","Quince unidades","15 unidades terminadas",()=>units()>=15],
 ["s3","Tres seguidos","3 días de racha",()=>(S.streak|0)>=3],["s7","Una semana","7 días de racha",()=>(S.streak|0)>=7],["s30","Un mes","30 días de racha",()=>(S.streak|0)>=30],
 ["w50","50 palabras","50 palabras en tu repaso",()=>words()>=50],["w200","200 palabras","200 palabras en tu repaso",()=>words()>=200],
 ["g10","Jugador","10 partidas jugadas",()=>(S.gp48|0)>=10],["st5","Lector","5 cuentos leídos",()=>{let n=0;for(const l in (S.storyDone||{}))n+=Object.keys(S.storyDone[l]||{}).length;return n>=5}],
 ["l2","Políglota","Empezaste un segundo idioma",()=>Object.keys(S.prog||{}).filter(l=>Object.keys(S.prog[l]||{}).length).length>=2],["a1","Nivel A1","Aprobaste el A1 de un idioma",()=>!!(S.cert&&Object.values(S.cert).some(c=>c&&c.A1))]];
const MED='<svg viewBox="0 0 40 40"><path d="M13 3h6l3 9h-6zM27 3h-6l-3 9h6z" fill="#7FB2FF" stroke="#1C2033" stroke-width="2"/><circle cx="20" cy="24" r="11" fill="#FFD43B" stroke="#1C2033" stroke-width="2.4"/><path d="M20 18l1.8 3.7 4 .6-2.9 2.8.7 4L20 27.2 16.4 29l.7-4-2.9-2.8 4-.6z" fill="#FFFDF8" stroke="#1C2033" stroke-width="1.4" stroke-linejoin="round"/></svg>';
function checkAch(){S.ach58=S.ach58||{};let nw=null;ACH.forEach(([id,t,,ok])=>{try{if(!S.ach58[id]&&ok()){S.ach58[id]=today_();nw=[id,t]}}catch(e){window.__hc&&__hc(e)}});
  if(nw){save();if(window.__achLive){P("fanfare");showToastAch(nw[1])}}}
function showToastAch(t){const d=document.createElement("div");d.className="v58-ach";d.innerHTML=`<span>${MED}</span><span><small>Logro nuevo</small><b>${esc(t)}</b></span>`;document.body.appendChild(d);setTimeout(()=>d.classList.add("in"),20);setTimeout(()=>{d.classList.remove("in");setTimeout(()=>d.remove(),400)},3200)}
function achSheet(){S.ach58=S.ach58||{};const n=ACH.filter(a=>S.ach58[a[0]]).length;
  showSheet(`<p class="v58-k">Tus logros · ${n} de ${ACH.length}</p><div class="v58-al">${ACH.map(([id,t,s])=>`<div class="${S.ach58[id]?"on":""}"><span>${MED}</span><b>${t}</b><small>${s}</small></div>`).join("")}</div>`,"Listo")}
/* ================= hoja simple ================= */
function showSheet(html,btn){const o=document.createElement("div");o.className="v58-ov";o.innerHTML=`<div class="v58-sh">${html}<button class="v58-btn" data-v58="x">${btn}</button></div>`;document.body.appendChild(o);P("open")}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-v58]");if(!b){if(e.target.classList&&e.target.classList.contains("v58-ov"))e.target.remove();return}e.preventDefault();e.stopPropagation();const a=b.dataset.v58;
  if(a==="x"){const o=b.closest(".v58-ov");if(o)o.remove();return}
  if(a==="ach")return achSheet();
  if(a==="story"){try{goTab("lib");S.libTab="read";save();if(window.H25&&H25.open)H25.open(b.dataset.id);else render();window.scrollTo(0,0)}catch(_){window.__hc&&__hc(_)}return}
  if(a==="bk"){bkSave().then(r=>{if(r==="frame")showSheet(`<p class="v58-k">Respaldo</p><h2>Aquí dentro no puedo guardar archivos</h2><p class="v58-p">Abre Harf desde tu pantalla de inicio (la versión web) y respalda ahí, o usa Ajustes → Exportar avance.</p>`,"Entendido");else{render()}});return}
  if(a==="bkno"){S.bk58=Date.now();save();render();return}
  if(a==="inst"){showSheet(`<p class="v58-k">Instalar Harf</p><h2>Ponla en tu pantalla de inicio</h2><ol class="v58-ol"><li>Toca el botón <b>Compartir</b> de Safari (el cuadro con flecha).</li><li>Elige <b>Agregar a inicio</b>.</li><li>Abre Harf desde el ícono nuevo.</li></ol><p class="v58-p">Así abre a pantalla completa, funciona sin internet y Safari no borra tu avance.</p>`,"Listo");return}
  if(a==="instno"){S.inst58=1;save();render();return}
  if(a==="restore"){const i=document.createElement("input");i.type="file";i.accept="application/json,.json";i.onchange=()=>{if(i.files[0])bkRestore(i.files[0])};i.click();return}
},true);
/* ================= 5 · tutor sin Claude ================= */
function tutorFallback(){if(tab!=="tutor"||window.claude&&window.claude.complete)return;const v=document.querySelector("#view");if(!v||v.querySelector(".v58-tu"))return;
  v.innerHTML=`<div class="v58-tu"><div class="pagehead"><span class="eyebrow">Tutor · ${esc(HARF[S.lang].name)}</span><h2>Practica la conversación</h2></div>
   <div class="v58-tc"><span class="v58-tm">${body()}</span><p><b>${esc(NM())}</b>Aquí platicamos con lo que ya aprendiste. Yo pregunto, tú contestas, y te corrijo.</p></div>
   <button class="v58-tb" data-h48="chat"><span class="v58-ti" style="background:#FF9EBB"><svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a7 7 0 0 1-10.5 6L4 19l1.2-4.6A7 7 0 1 1 20 12z"/></svg></span><span><b>Platica con ${esc(NM())}</b><small>Preguntas de tu unidad, contestas escribiendo o con voz</small></span></button>
   <button class="v58-tb" data-h46="rp"><span class="v58-ti" style="background:#B6F36A"><svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></span><span><b>Juego de rol</b><small>Actúa la escena de la unidad en voz alta</small></span></button>
   <button class="v58-tb" data-h48="story"><span class="v58-ti" style="background:#C9B6FF"><svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/></svg></span><span><b>Historia de la unidad</b><small>Escucha la plática y contesta preguntas</small></span></button>
   <p class="v58-note">El tutor que escribe libre (con inteligencia artificial) funciona cuando abres Harf dentro de la app de Claude.</p></div>`}
/* ================= 6 · tarjetas del inicio: semana, respaldo, instalar ================= */
function homeCards(){if(tab!=="path"||lesson||review)return;const root=document.querySelector("#view .hm .m48");if(!root||root.querySelector(".v58-week"))return;
  const W=week(),xp=weekXP(),g=GOALW(),pct=Math.min(100,Math.round(xp/g*100)),dn=["L","M","M","J","V","S","D"];const n=Object.keys(S.ach58||{}).length;
  const card=document.createElement("div");card.className="v58-week";
  card.innerHTML=`<div class="v58-wh"><b>Esta semana</b><button class="v58-al-b" data-v58="ach">${MED}<span>Logros ${n}/${ACH.length}</span></button></div>
   <div class="v58-days">${W.map(x=>{const d=new Date(x.d+"T12:00:00");return `<span class="${x.xp?"on":""} ${x.d===today_()?"hoy":""}"><i>${x.xp?'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#FFFDF8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4 4 10-10"/></svg>':""}</i><small>${dn[(d.getDay()+6)%7]}</small></span>`}).join("")}</div>
   <div class="v58-goal"><span>Meta semanal</span><b>${xp} / ${g} XP</b></div><div class="v58-bar"><i style="width:${pct}%"></i></div>
   <div class="v58-frz"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#7FB2FF" stroke="#1C2033" stroke-width="2"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="#1C2033" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg><span>${(S.frz|0)?`Tienes <b>${S.frz}</b> protector${S.frz>1?"es":""} de racha: si un día no practicas, no la pierdes.`:"Termina una unidad para ganar un protector de racha."}</span></div>
   ${S.frzUsed===today_()?`<p class="v58-used">Ayer no practicaste y usaste un protector: tu racha sigue viva.</p>`:""}`;
  const q=root.querySelector(".h60-after")||root.querySelector(".h57-quest");if(q)q.after(card);else root.appendChild(card);
  /* cuento recomendado: el siguiente sin leer de tu nivel */
  try{const L=(window.H25&&H25.stories)?H25.stories():[],dn=(S.storyDone&&S.storyDone[S.lang])||{},st=L.find(x=>!dn[x.id]&&(x.lvl||"A1")==="A1")||L.find(x=>!dn[x.id]);
    if(st){const c=document.createElement("button");c.className="v58-story";c.dataset.v58="story";c.dataset.id=st.id;
      c.innerHTML=`<span class="v58-ti" style="background:#C9B6FF"><svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/></svg></span><span><small>Cuento para hoy · ${st.n||8} páginas con audio</small><b>${esc((st.t&&st.t[S.lang])||st.es)}</b><small>${esc(st.es||"")}</small></span><i>›</i>`;card.after(c)}}catch(e){window.__hc&&__hc(e)}
  /* respaldo semanal */
  const due=!S.bk58||Date.now()-S.bk58>7*864e5,hasProg=units()>0||(S.xp|0)>60;
  if(due&&hasProg&&!inFrame){const b=document.createElement("div");b.className="v58-tip";b.innerHTML=`<span class="v58-ti" style="background:#FFD43B"><svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg></span><span><b>Respalda tu avance</b><small>Guárdalo en Archivos o iCloud. Toma 5 segundos.</small></span><button data-v58="bk">Guardar</button><button class="x" data-v58="bkno" aria-label="Ahora no">×</button>`;card.after(b)}
  if(isIOS&&!standalone&&!inFrame&&!S.inst58){const b=document.createElement("div");b.className="v58-tip";b.innerHTML=`<span class="v58-ti" style="background:#7FB2FF"><svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span><span><b>Instala Harf</b><small>Así Safari no borra tu avance</small></span><button data-v58="inst">Cómo</button><button class="x" data-v58="instno" aria-label="Ahora no">×</button>`;root.prepend(b)}}
/* ================= 7 · ajustes: respaldo ================= */
const _rs=renderSheet;renderSheet=function(){_rs.apply(this,arguments);try{if(sheet!=="settings")return;const el=document.querySelector("#sheet");if(!el||el.querySelector(".v58-set"))return;const a=el.querySelector(".s55");if(!a)return;
  a.insertAdjacentHTML("beforebegin",`<div class="v58-set"><p class="sgh">Respaldo</p><div class="sbox s55-r"><button class="btn wide" data-v58="bk">Guardar respaldo como archivo</button><button class="btn sec wide" data-v58="restore">Restaurar desde un archivo</button><p class="s55-n">${S.bk58?`Último respaldo: ${new Date(S.bk58).toLocaleDateString("es-MX",{day:"numeric",month:"long"})}.`:"Aún no tienes respaldos."} Además guardo una copia en este dispositivo que se recupera sola si el navegador borra los datos.</p></div></div>`)}catch(e){window.__hc&&__hc(e)}};
/* ================= 8 · enlaces directos (Atajos / Siri) ================= */
/* ?go=clase · ?go=repaso · ?go=mapa · &lang=tr|ar|zh|en */
function deep(){try{const q=new URLSearchParams(location.search||location.hash.replace(/^#/,""));const go=q.get("go"),lg=q.get("lang");if(!go&&!lg)return;
  if(lg&&HARF[lg]){S.lang=lg;save()}
  setTimeout(()=>{if(go==="repaso"){const x=document.createElement("button");x.dataset.lr="daily";x.hidden=true;document.body.appendChild(x);x.click();x.remove()}
   else if(go==="clase"){const U=HARF[S.lang].units,p=prog(S.lang);let c=U.findIndex((u,k)=>!(p[k]&&p[k].done));if(c<0)c=U.length-1;tab="path";startLesson(c);render()}
   else if(go==="mapa"){try{H54.open()}catch(_){window.__hc&&__hc(_)}}else render();
   try{history.replaceState(null,"",location.pathname)}catch(_){window.__hc&&__hc(_)}},700)}catch(e){window.__hc&&__hc(e)}}
deep();
/* ================= render ================= */
const _r=render;render=function(){_r.apply(this,arguments);try{homeCards();tutorFallback();if(!lesson)checkAch()}catch(e){console.warn("v58",e)}};
setTimeout(()=>{try{weeklySummary()}catch(e){window.__hc&&__hc(e)}},2200);
window.H58={bkSave,achSheet,week};
})();
