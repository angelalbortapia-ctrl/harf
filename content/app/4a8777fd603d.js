/* v82 · registro anónimo de uso (versión de GitHub Pages → Supabase) y botón para reportar un ejercicio.
   Los eventos se guardan primero en el celular (localStorage "harf-uso-sb") y se mandan en lotes a
   public.harf_eventos cuando hay internet. Sin nombre ni correo: solo el id del perfil. Esquema en tracking.md. */
(function(){if(typeof HSB==="undefined"||!HSB.on)return;
const VER=HSB.VER,MAXQ=1500,MAXERR=25,LSK="harf-uso-sb",plat=HSB.plat;
const pad=n=>String(n).padStart(2,"0");
const day=()=>{const d=new Date();return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
const cut=(s,n)=>{s=s==null?"":String(s);return s.length>n?s.slice(0,n-1)+"…":s};
let loc={};try{loc=JSON.parse(localStorage.getItem(LSK)||"{}")||{}}catch(_){loc={}}
if(!Array.isArray(loc.q))loc.q=[];loc.seq=loc.seq|0;
const dev=()=>{const m=HSB.me();return (m&&m.dev)||"x"};
const U={timer:0,busy:false,fail:0,lastRes:0};
function keep(){try{localStorage.setItem(LSK,JSON.stringify(loc))}catch(_){/* sin espacio: se recorta la cola */loc.q=loc.q.slice(-300);try{localStorage.setItem(LSK,JSON.stringify(loc))}catch(__){window.__hc&&__hc(__)}}}
function log(e,o){try{const ev=Object.assign({cid:dev()+"-"+(++loc.seq),t:Date.now(),d:day(),e},o||{});
    if(typeof ev.l==="string"&&/^[a-z]{2}[-_]/i.test(ev.l))ev.l=ev.l.slice(0,2).toLowerCase();/* «tr-TR» y «tr» son el mismo idioma */
    loc.q.push(ev);if(loc.q.length>MAXQ){loc.drop=(loc.drop|0)+(loc.q.length-MAXQ);loc.q=loc.q.slice(-MAXQ)}
    keep();sched(e==="err"||e==="lec_fin"||e==="lec_sal"||e==="rep"?4000:20000)}catch(_){window.__hc&&__hc(_)}}
function sched(ms){clearTimeout(U.timer);U.timer=setTimeout(flush,ms)}
async function flush(){if(!HSB.ready||U.busy||!loc.q.length)return;U.busy=true;
  const batch=loc.q.slice(0,200),m=HSB.me();
  try{await HSB.rpc("harf_eventos",{p_id:m.id,p_key:m.key,p_dev:dev(),p_ver:VER,p_plat:plat,p_ev:batch},20000);
    const sent=new Set(batch.map(x=>x.cid));loc.q=loc.q.filter(x=>!sent.has(x.cid));keep();U.fail=0}
  catch(e){U.fail++}
  U.busy=false;if(loc.q.length)sched(U.fail?Math.min(300000,15000*Math.pow(2,Math.min(U.fail,4))):1000)}
{const _o=HSB.onReady;HSB.onReady=function(){try{if(_o)_o.apply(this,arguments)}catch(_){window.__hc&&__hc(_)}sched(2000)}}
window.addEventListener("online",()=>sched(1500));

/* resumen del día (tiempo estudiando, xp, avance), como mucho cada 20 minutos */
function resumen(force){if(!force&&Date.now()-U.lastRes<1200000)return;U.lastRes=Date.now();
  const p={};try{for(const l in (S.prog||{})){const q=S.prog[l]||{};let d=0,s=0;for(const k in q){if(q[k]&&q[k].done)d++;else if(q[k])s++}if(d||s)p[l]={hechas:d,empezadas:s}}}catch(_){window.__hc&&__hc(_)}
  let secs=0;try{const o=S.st80;const k=day();secs=Math.round((o&&o.d&&o.d[k]&&o.d[k].s)||0)}catch(_){window.__hc&&__hc(_)}
  log("resumen",{l:S.lang||"",segHoy:secs,xp:S.xp|0,racha:S.streak|0,modo:S.mode||"",avance:p,drop:loc.drop|0})}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){if(lesson)pauseEv();resumen(false);clearTimeout(U.timer);flush()}});
window.addEventListener("pagehide",()=>{if(lesson)pauseEv();flush()});

/* ---------- errores de la app ---------- */
const seenErr={};
function errEv(m,src,ln){m=cut(m,220);if(/^ResizeObserver loop/.test(m))return;/* aviso del navegador, no una falla */const k=m+"|"+ln;const d=day();if(!loc.err||loc.err.d!==d)loc.err={d,n:0};if(seenErr[k]||loc.err.n>=MAXERR)return;seenErr[k]=1;loc.err.n++;
  log("err",{m,src:cut(String(src||"").split("/").pop(),60),ln:ln|0,scr:where()})}
window.addEventListener("error",e=>{try{errEv(e.message||(e.error&&e.error.message)||"error",e.filename,e.lineno)}catch(_){window.__hc&&__hc(_)}});
window.addEventListener("unhandledrejection",e=>{try{const r=e.reason;errEv("promesa: "+(r&&(r.message||r.code)||String(r)),"",0)}catch(_){window.__hc&&__hc(_)}});
function where(){try{if(lesson)return "leccion";if(typeof review!=="undefined"&&review)return "repaso";return typeof tab!=="undefined"?String(tab):""}catch(_){return ""}}

/* ---------- lecciones: inicio, respuestas, fin y abandono ---------- */
const T={L:null,i:-1,stepAt:0,ansSeen:null,fin:false,at0:0};
function lid(L){if(!L._t82)L._t82=Math.random().toString(36).slice(2,9);return L._t82}
function unitOf(L){try{return L.syn||(HARF[L.lang||S.lang]||HARF[S.lang]).units[L.u]}catch(_){return null}}
function base(L){const u=unitOf(L);return {l:L.lang||S.lang,u:L.syn?"x":L.u,p:L.part!=null?L.part:(L.p!=null?L.p:""),tit:cut(u&&u.t,40)}}
function tipo(L){return L.exam?"examen":L.warm?"calentamiento":L.review?"repaso":L.syn?"practica":"leccion"}
function item(L,s){try{if(s&&s.k==="g2ab")return cut(s.pair?s.pair.join(" / "):(s.say||"")+" · fuerza",70);const u=unitOf(L);if(!u||!s)return "";
  if(s.vi!=null&&u.v&&u.v[s.vi])return cut(u.v[s.vi][0]+" = "+(u.v[s.vi][2]||""),70);
  if(s.si!=null&&u.s&&u.s[s.si])return cut(u.s[s.si][0],70);
  if(s.li!=null&&u.d&&u.d.l&&u.d.l[s.li])return cut(u.d.l[s.li][1],70);
  if(s.gi!=null){const g=u.g&&u.g[s.gi],q=g&&g.q&&s.qi!=null?g.q[s.qi]:null;return cut("gramática "+s.gi+(q&&q.q?": "+String(q.q).replace(/<[^>]+>/g,""):""),70)}return ""}catch(_){return ""}}
function said(L,a){try{const o={};for(const k in a){if(k==="ok")continue;const v=a[k];if(v==null||typeof v==="function")continue;o[k]=typeof v==="object"?cut(JSON.stringify(v),60):cut(v,60)}
  const s=L.steps[L.i];if(o.pick!=null&&s&&s.k==="mc"){const u=unitOf(L),vv=u&&u.v&&u.v[+o.pick];if(vv)o.pick=cut(vv[0],40)}
  else if(o.pick!=null&&s&&Array.isArray(s.opts)){const op=s.opts[+o.pick];const u=unitOf(L);
    if(typeof op==="number"&&u&&u.v&&u.v[op])o.pick=cut(u.v[op][0],40);else if(op!=null&&typeof op!=="object")o.pick=cut(op,40)}
  if(L.x&&typeof L.x.val==="string")o.txt=cut(L.x.val,60);
  const j=JSON.stringify(o);return j==="{}"?"":cut(j,120)}catch(_){return ""}}
function graded(L){const R=L.res||{},g=Object.keys(R).length,ok=Object.values(R).filter(Boolean).length;return {g,ok,sc:g?Math.round(ok/g*100):0}}
function finEv(L){if(T.fin)return;T.fin=true;const r=graded(L);log("lec_fin",Object.assign(base(L),{tipo:tipo(L),ok:r.ok,g:r.g,sc:r.sc,n:L.steps.length,xp:L.xp|0,ms:Date.now()-T.at0}))}
function leaveEv(L){if(T.fin)return;const s=L.steps[L.i]||{};const r=graded(L);
  log("lec_sal",Object.assign(base(L),{tipo:tipo(L),i:L.i,k:s.k||"",n:L.steps.length,ok:r.ok,g:r.g,it:item(L,s),ms:Date.now()-T.at0}))}
let pauseAt=0;function pauseEv(){const L=lesson;if(!L||T.fin||Date.now()-pauseAt<1500)return;pauseAt=Date.now();const s=L.steps[L.i]||{};log("lec_pausa",Object.assign(base(L),{i:L.i,k:s.k||"",n:L.steps.length}))}
function watch(){const L=(typeof lesson!=="undefined")?lesson:null;
  if(T.L&&T.L!==L&&L&&L._t82&&L._t82===T.L._t82){T.L=L}
  if(T.L&&T.L!==L){const P=T.L,ps=P.steps&&P.steps[P.i];if(P.result||(ps&&ps.k==="wrap"))finEv(P);
    /* «Tus errores de esta semana» abre un repaso a media clase y luego regresa: es una pausa, no una salida */
    else if(L&&ps&&ps.k==="x55")log("lec_pausa",Object.assign(base(P),{i:P.i,k:"x55",n:P.steps.length,why:"libreta"}));
    else leaveEv(P);T.L=null}
  if(!L||!Array.isArray(L.steps))return;
  if(T.L!==L){const seen=!!L._t82;const id=lid(L);T.L=L;T.i=-1;T.ansSeen=L.ans||null;T.fin=false;T.at0=Date.now();
    const done=loc.lec&&loc.lec[id];
    if(!done){loc.lec=loc.lec||{};loc.lec[id]=day();const ks=Object.keys(loc.lec);if(ks.length>40)delete loc.lec[ks[0]];
      log("lec_ini",Object.assign(base(L),{tipo:tipo(L),n:L.steps.length,i:L.i|0}))}
    else log("lec_sigue",Object.assign(base(L),{i:L.i|0,n:L.steps.length}));
    if(!seen&&L===S.cur[S.lang]){try{save()}catch(_){window.__hc&&__hc(_)}}}
  if(L.i!==T.i){T.i=L.i;T.stepAt=Date.now();T.ansSeen=L.ans||null}
  const s=L.steps[L.i]||{};
  if(L.ans&&L.ans!==T.ansSeen){T.ansSeen=L.ans;
    log("paso",{l:L.lang||S.lang,u:L.syn?"x":L.u,i:L.i,k:s.k||"",ok:!!L.ans.ok,re:s.retry?1:0,it:item(L,s),r:L.ans.ok?"":said(L,L.ans),ms:Date.now()-T.stepAt})}
  if(s.k==="wrap")finEv(L)}
if(typeof render==="function"){const _r=render;render=function(){const r=_r.apply(this,arguments);try{watch()}catch(e){window.__hc&&__hc(e)}try{repBtn()}catch(e){window.__hc&&__hc(e)}return r}}
log("abrir",{scr:where(),plat});

/* ---------- reportar un ejercicio ---------- */
const WHY=[["mal","Mi respuesta estaba bien"],["audio","El audio no se oye bien"],["confuso","No entendí la pregunta"],["otro","Otro problema"]];
function repBtn(){if(!lesson)return;const dk=document.querySelector(".dock.fb .dockin");if(!dk||dk.querySelector(".v82-rep,.v82-why,.v82-thx"))return;
  const b=document.createElement("button");b.type="button";b.className="v82-rep";b.textContent="¿Algo suena raro? Avisar";b.setAttribute("data-v82","rep");
  const c=dk.querySelector('[data-act="cont"]');if(c)dk.insertBefore(b,c);else dk.appendChild(b)}
function repMenu(btn){const dk=btn.parentNode;if(dk.querySelector(".v82-why"))return;
  const w=document.createElement("div");w.className="v82-why";w.setAttribute("role","group");w.setAttribute("aria-label","¿Qué pasó?");
  WHY.forEach(([k,t])=>{const o=document.createElement("button");o.type="button";o.textContent=t;o.setAttribute("data-v82why",k);w.appendChild(o)});
  btn.replaceWith(w)}
document.addEventListener("click",e=>{const t=e.target&&e.target.closest&&e.target.closest("[data-v82],[data-v82why]");if(!t)return;
  e.stopPropagation();e.preventDefault();
  if(t.dataset.v82==="rep")return repMenu(t);
  const L=lesson;if(!L)return;const s=L.steps[L.i]||{};
  log("rep",Object.assign(base(L),{i:L.i,k:s.k||"",it:item(L,s),r:L.ans?said(L,L.ans):"",ok:L.ans?!!L.ans.ok:null,why:t.dataset.v82why}));
  const w=t.parentNode;const p=document.createElement("p");p.className="v82-thx";p.textContent="Gracias. Queda anotado para corregirlo.";w.replaceWith(p)},true);
window.H82={log,flush,T,loc:()=>loc};
/* registro para los demás scripts: antes lg y logE solo vivían dentro de los suyos, y los eventos de clase guiada, temario, frase y deshacer se perdían */
window.lg=window.logE=(k,o)=>{try{log(k,o)}catch(_){window.__hc&&__hc(_)}};
/* C9 · errores atrapados: 10 distintos por día como máximo */window.__hcLog=function(it){const d=day();if(!loc.errc||loc.errc.d!==d)loc.errc={d,n:0};if(loc.errc.n>=10)return;loc.errc.n++;log("err_atrapado",{m:cut(it[0],160),st:cut(it[1],200),scr:where()})};(window.__hq||[]).splice(0).forEach(it=>{try{window.__hin=1;window.__hcLog(it)}catch(_){void 0}finally{window.__hin=0}});
})();
