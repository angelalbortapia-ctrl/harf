/* Harf · content/juegos.js (v263)
   1) Juegos con tus fallos: lluvia, memorama, contrarreloj, sopa y crucigrama se arman con lo que fallaste y lo que estás por olvidar.
   2) Jefe de unidad: al terminar una unidad, un reto que mezcla todo lo que viste. Si lo vences, se abre la siguiente.
      Las unidades que ya habías terminado antes de esta versión no se bloquean.
   3) Misiones de escena: taxi, restaurante, tienda y farmacia. Escoges qué decir y hay dos formas de ganar. */
(function(){
"use strict";
if(window.HJG||typeof S==="undefined"||typeof HARF==="undefined")return;
const J={};window.HJG=J;
const E_=s=>typeof esc==="function"?esc(s):String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const logE=(k,o)=>{try{window.H82&&H82.log(k,o)}catch(_){}};
const has=l=>!!(HARF[l]&&HARF[l].units&&HARF[l].units.length);
const UN=l=>HARF[l].units;
const sv=()=>{try{save()}catch(_){}};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cleanEs=s=>String(s||"").replace(/\([^)]*\)/g,"").split(/[;/]/)[0].replace(/\s+/g," ").trim();
const noTags=s=>String(s||"").replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").trim();
const romOn=()=>!!S.rom;
const TX=(l,t,cls)=>`<span class="${l}${cls?" "+cls:""}" lang="${l}"${l==="ar"?' dir="rtl"':""}>${E_(t)}</span>`;
const say=t=>{try{speak(t)}catch(_){}};
const xp=n=>{try{addXP(n)}catch(_){}};
const party=()=>{try{if(typeof confetti==="function")confetti({particleCount:120,spread:85,origin:{y:.6},zIndex:99999})}catch(_){}};
const fx=n=>{try{if(typeof sfx==="function")sfx(n)}catch(_){}};
const XI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const HEART=on=>`<svg class="hj-ht${on?"":" off"}" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.3C1 8.2 3.3 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.7 0 6 3.7 4.5 7.2C19.5 16.4 12 21 12 21z"/></svg>`;
const CROWN='<svg viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#FFC53D" stroke="#B7791F" stroke-width="1.4" stroke-linejoin="round"/></svg>';
const face=n=>{try{if(n&&window.V84&&V84.person)return V84.person(n)}catch(_){}try{return typeof charSVG==="function"?charSVG(((S.profile&&S.profile.av)|0)%4):""}catch(_){return ""}};
const gate=()=>{S.hjb=S.hjb||{};return S.hjb[S.lang]=S.hjb[S.lang]||{}};
const doneAt=l=>{S.hjbD=S.hjbD||{};return S.hjbD[l]=S.hjbD[l]||{}};

/* ======================= 1 · JUEGOS CON TUS FALLOS ======================= */
const mode=()=>S.gmMode==="todo"?"todo":"fallos";
function wItem(l,k){let r=null;try{r=pedResolve(l,k)}catch(_){}if(!r||r.t!=="w")return null;const u=UN(l)[r.ui],w=u&&u.v&&u.v[r.vi];
  if(!u||u.read||!w||!w[0]||!w[2])return null;const es=cleanEs(w[2]);if(!es)return null;return {t:w[0].split("/")[0].trim(),r:w[1]||"",es,u:r.ui,k:w[0]}}
function weak(l,max){max=max||14;const out=[],seen=new Set(),seenEs=new Set();let nf=0,no=0;
  const add=(k,why)=>{if(out.length>=max)return;const it=wItem(l,k);if(!it||seen.has(it.t)||seenEs.has(it.es.toLowerCase()))return;
    seen.add(it.t);seenEs.add(it.es.toLowerCase());it.why=why;out.push(it);if(why==="f")nf++;else no++};
  const E=(S.e48&&S.e48[l])||{};
  Object.keys(E).filter(k=>E[k]&&E[k].n>0).sort((a,b)=>(E[b].t||0)-(E[a].t||0)).forEach(k=>add(k,"f"));
  try{if(window.RVA&&RVA.buckets){const b=RVA.buckets(l),Q=srs(l),now=Date.now();
    b.due.map(k=>[k,RVA.ret(Q[k],now)]).sort((x,y)=>x[1]-y[1]).forEach(x=>add(x[0],"o"));
    b.soon.map(k=>[k,RVA.ret(Q[k],now+864e5)]).sort((x,y)=>x[1]-y[1]).forEach(x=>add(x[0],"o"))}}catch(_){}
  return {list:out,nf,no}}
J.weak=weak;J.mode=mode;
J.last={n:0,nf:0,no:0};
/* lo llama pool() del bloque v45: recibe la lista de siempre y regresa la de hoy */
J.pool=function(out,G){J.last={n:0,nf:0,no:0};try{
  if(!Array.isArray(out)||(G&&G.focus!=null)||mode()!=="fallos")return out;
  const W=weak(S.lang,14);if(W.list.length<3)return out;
  const res=W.list.slice(),seen=new Set(res.map(x=>x.t)),seenEs=new Set(res.map(x=>x.es.toLowerCase()));
  const want=Math.min(16,Math.max(10,res.length+4));
  for(const w of out){if(res.length>=want)break;if(seen.has(w.t)||seenEs.has(String(w.es).toLowerCase()))continue;seen.add(w.t);seenEs.add(String(w.es).toLowerCase());res.push(w)}
  if(res.length<6)return out;
  J.last={n:W.list.length,nf:W.nf,no:W.no};return res}catch(e){return out}};
/* texto de arriba del menú de juegos */
J.hero=function(P){const n=(P||[]).length;
  if(mode()==="fallos"&&J.last.n){const a=J.last.nf,b=J.last.no,parts=[];
    if(a)parts.push(`${a} ${a===1?"palabra que fallaste":"palabras que fallaste"}`);if(b)parts.push(`${b} que ${b===1?"estás":"estás"} por olvidar`);
    return `Hoy juegas con ${parts.join(" y ")}, más algunas que ya viste. Lo que falles se va a tu repaso.`}
  if(mode()==="fallos")return `Todavía no tienes fallos ni palabras por olvidar, así que juegas con las ${n} palabras que ya viste.`;
  return `Repasa jugando con las ${n} palabras que ya viste. Lo que falles se va a tu repaso.`};
J.modeBtn=function(){const f=mode()==="fallos";return `<div class="hj-mode"><button class="${f?"on":""}" data-gm="hjmode" data-v="fallos">Con mis fallos</button><button class="${f?"":"on"}" data-gm="hjmode" data-v="todo">Con todas mis palabras</button></div>`};
J.setMode=v=>{S.gmMode=v==="todo"?"todo":"fallos";sv()};
/* lo que fallaste en un juego entra a tu libreta de fallos y a tu repaso */
J.res=function(g,score,missed){try{const l=S.lang,U=UN(l);if(!Array.isArray(missed)||!missed.length)return;
  S.e48=S.e48||{};const E=S.e48[l]=S.e48[l]||{},now=Date.now();
  missed.forEach(w=>{let k=w.k;if(!k&&U[w.u]){const f=(U[w.u].v||[]).find(x=>x&&x[0]&&x[0].split("/")[0].trim()===w.t);k=f&&f[0]}
    if(!k)return;let ok=false;try{ok=!!pedResolve(l,k)}catch(_){}if(!ok)return;const x=E[k]||{n:0,ok:0};x.n++;x.ok=0;x.t=now;E[k]=x});
  sv();logE("hj_juego",{g,sc:score,m:missed.length,md:mode()})}catch(_){}};

/* ======================= overlay propio ======================= */
function shell(title,body,back){if(!J.el||!document.body.contains(J.el)){J.el=document.createElement("div");J.el.className="gm hj";document.body.appendChild(J.el)}
  J.el.innerHTML=`<div class="gm-p"><div class="gm-h">${back?`<button class="gm-bk" data-hj="${back}">‹ ${back==="mislist"?"Misiones":back==="bosslist"?"Jefes":"Atrás"}</button>`:""}<b class="gm-tt${back?" sm":""}">${title}</b><button class="gm-x" data-hj="x" aria-label="Cerrar">${XI}</button></div><div class="gm-b">${body}</div></div>`;
  J.el.scrollTop=0}
function closeAll(){J.st=null;if(J.el){J.el.remove();J.el=null}try{if(!(window.H45&&H45.el))render()}catch(_){}}
J.close=closeAll;
J._st=()=>J.st;J._draw=()=>bossDraw();

/* ======================= 2 · JEFE DE UNIDAD ======================= */
const ME=new Set(["Ana","Carlos","Tú","Yo"]);
function bossNpc(u){const L=(u&&u.d&&u.d.l)||[],c={};L.forEach(z=>{if(z&&z[0]&&!ME.has(z[0]))c[z[0]]=(c[z[0]]||0)+1});
  const k=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];return k||(L[0]&&L[0][0])||null}
function vocab(l,upto){const out=[],seen=new Set();for(let i=0;i<=upto;i++){const u=UN(l)[i];if(!u||u.read)continue;(u.v||[]).forEach(w=>{if(!w||!w[0]||!w[2])return;const t=w[0].split("/")[0].trim(),es=cleanEs(w[2]);if(!t||!es||seen.has(t))return;seen.add(t);out.push({t,es,r:w[1]||""})})}return out}
function okQ(q){return q&&q.q&&Array.isArray(q.o)&&q.o.length>=2&&Number.isInteger(q.a)&&q.a>=0&&q.a<q.o.length}
function tokOf(s){return String(s||"").split(" ").filter(Boolean)}
function rounds(l,ui){const U=UN(l),u=U[ui];if(!u||u.read)return [];const E=(S.e48&&S.e48[l])||{};
  const voc=vocab(l,Math.min(U.length-1,ui+3));
  const ws=(u.v||[]).map((w,vi)=>({w,vi})).filter(x=>x.w&&x.w[0]&&x.w[2]&&cleanEs(x.w[2]));
  const wsO=shuf(ws).sort((a,b)=>(E[b.w[0]]?1:0)-(E[a.w[0]]?1:0));
  const R={mean:[],rev:[],ord:[],gram:[],dlg:[],hsq:[]};
  const optEs=(es)=>{const o=[es],low=new Set([es.toLowerCase()]);shuf(voc).forEach(v=>{if(o.length<4&&!low.has(v.es.toLowerCase())){low.add(v.es.toLowerCase());o.push(v.es)}});return o};
  const optT=(t)=>{const o=[t],s=new Set([t]);shuf(voc).forEach(v=>{if(o.length<4&&!s.has(v.t)){s.add(v.t);o.push(v.t)}});return o};
  wsO.slice(0,3).forEach(x=>{const t=x.w[0].split("/")[0].trim(),es=cleanEs(x.w[2]),o=optEs(es);if(o.length>=3)R.mean.push({k:"mean",key:x.w[0],t,r:x.w[1]||"",es,o:shuf(o),a:es})});
  wsO.slice(3,5).forEach(x=>{const t=x.w[0].split("/")[0].trim(),es=cleanEs(x.w[2]),o=optT(t);if(o.length>=3)R.rev.push({k:"rev",key:x.w[0],t,r:x.w[1]||"",es,o:shuf(o),a:t})});
  const ss=(u.s||[]).filter(s=>s&&s[0]&&s[2]).map(s=>({s,n:tokOf(s[0]).length})).filter(x=>x.n>=3&&x.n<=8);
  shuf(ss).sort((a,b)=>(E["s:"+b.s[0]]?1:0)-(E["s:"+a.s[0]]?1:0)).slice(0,2).forEach(x=>R.ord.push({k:"ord",key:"s:"+x.s[0],toks:tokOf(x.s[0]),r:x.s[1]||"",es:x.s[2],t:x.s[0]}));
  const gq=[];(u.g||[]).forEach(g=>(g&&g.q||[]).forEach(q=>{if(okQ(q))gq.push(q)}));
  shuf(gq).slice(0,2).forEach(q=>{let key=null;try{key="g:"+gKey(q)}catch(_){}const o=q.o.map((x,i)=>({x:noTags(x),i}));R.gram.push({k:"gram",key,q:noTags(q.q),o:shuf(o),a:q.a,why:noTags(q.why||"")})});
  const D=(u.d&&u.d.l)||[];const lines=[];
  D.forEach((z,i)=>{if(i>0&&z&&z[1]&&D[i-1]&&D[i-1][0]!==z[0])lines.push(i)});
  shuf(lines).slice(0,2).forEach(i=>{const z=D[i],prev=D[i-1];const others=shuf(D.filter((y,j)=>j!==i&&j!==i-1&&y&&y[1]&&y[1]!==z[1]&&y[1]!==prev[1]).map(y=>y[1]));
    const uo=[...new Set(others)].slice(0,2);if(uo.length<2)return;R.dlg.push({k:"dlg",key:"d:"+z[1],who:prev[0],p:prev,me:z[0],a:z[1],r:z[2]||"",es:z[3]||"",o:shuf([z[1],...uo])})});
  const hq=(u.hs&&Array.isArray(u.hs.q)?u.hs.q:[]).filter(okQ);
  if(hq.length){const q=hq[Math.random()*hq.length|0];R.hsq.push({k:"hsq",q:noTags(q.q),o:shuf(q.o.map((x,i)=>({x:noTags(x),i}))),a:q.a,why:noTags(q.why||""),t:u.hs.t||""})}
  /* se intercalan los tipos para que no salgan tres iguales seguidos */
  const order=["mean","ord","dlg","rev","gram","mean","hsq","ord","dlg","rev","gram","mean"],out=[];
  order.forEach(k=>{const x=R[k].shift();if(x)out.push(x)});
  return out.slice(0,11)}
function bossOK(l,ui){try{const u=UN(l)[ui];if(!u||u.read)return false;return rounds(l,ui).length>=6}catch(_){return false}}
J.rounds=rounds;J.bossOK=bossOK;

function bossStart(ui,gated){const l=S.lang,u=UN(l)[ui],R=rounds(l,ui);if(R.length<6){try{toast("Esta unidad no tiene jefe.")}catch(_){}return}
  const npc=bossNpc(u);J.st={g:"boss",l,ui,gated:!!gated,npc,R,q:R.slice(),hp:R.length,max:R.length,hearts:3,miss:[],pick:[],lock:false};
  logE("hj_boss",{u:ui,ev:"ini",gt:!!gated});bossDraw()}
function bossIntro(ui,gated){const l=S.lang,U=UN(l),u=U[ui];const npc=bossNpc(u);const n=rounds(l,ui).length;
  const b=gate()[ui];const lost=((S.hjbL||{})[l]||{})[ui]|0;
  J.st={g:"bossintro",ui,gated};
  shell(gated?`Antes de la unidad ${ui+2}`:"Jefe de unidad",`<div class="hj-bi"><span class="hj-bf hj-big">${face(npc)}</span>
    <b class="hj-bn">${E_(npc||"Tu compañero")}</b><small>Jefe de «${E_(u.t)}»</small>
    <p>${gated?`Para abrir la unidad ${ui+2}, vence al jefe de la unidad ${ui+1}. `:""}${E_(npc||"El jefe")} te va a poner ${n} retos con todo lo de la unidad: palabras, frases, gramática y diálogo. Tienes 3 corazones.</p>
    ${u.d&&u.d.set?`<p class="hj-set">${E_(u.d.set)}</p>`:""}
    ${b&&b.w?`<p class="hj-won">${CROWN}<span>Ya lo venciste. Puedes jugar otra vez.</span></p>`:""}</div>
    <div class="hj-rb"><button class="btn" data-hj="bfight" data-i="${ui}">${b&&b.w?"Pelear otra vez":"Pelear"}</button>
    <button class="btn sec" data-hj="bstudy" data-i="${ui}">Repasar la unidad primero</button>
    ${gated&&lost>=3?`<button class="hj-lnk" data-hj="bskip" data-i="${ui}">Seguir a la unidad ${ui+2} sin vencerlo</button>`:""}</div>`,gated?null:"bosslist")}
J.bossIntro=bossIntro;
function hpBar(st){let h="";for(let i=0;i<st.max;i++)h+=`<i class="${i<st.hp?"on":""}"></i>`;return h}
function bossDraw(fb){const st=J.st;if(!st||st.g!=="boss")return;const l=st.l,c=st.q[0];if(!c)return bossEnd(true);
  const hdr=`<div class="hj-bh"><span class="hj-bf">${face(st.npc)}</span><div class="hj-bm"><b>${E_(st.npc||"Jefe")}</b><span class="hj-hp">${hpBar(st)}</span></div><span class="hj-hts">${HEART(st.hearts>0)+HEART(st.hearts>1)+HEART(st.hearts>2)}</span></div>`;
  let body="";
  if(c.k==="mean"){body=`<p class="hj-q">¿Qué significa?</p><button class="hj-word" data-hj="say" data-t="${E_(c.t)}">${TX(l,c.t)}${romOn()&&c.r?`<small>${E_(c.r)}</small>`:""}</button>
    <div class="hj-opts">${c.o.map((x,j)=>`<button class="hj-o" data-hj="bopt" data-j="${j}">${E_(x)}</button>`).join("")}</div>`}
  else if(c.k==="rev"){body=`<p class="hj-q">¿Cómo se dice «${E_(c.es)}»?</p><div class="hj-opts">${c.o.map((x,j)=>`<button class="hj-o" data-hj="bopt" data-j="${j}">${TX(l,x)}</button>`).join("")}</div>`}
  else if(c.k==="ord"){if(!c.bank)c.bank=shuf(c.toks.map((t,i)=>({t,i})));const pk=st.pick;
    body=`<p class="hj-q">Ordena lo que dice ${E_(st.npc||"el jefe")}</p><p class="hj-es">«${E_(c.es)}»</p>
    <div class="hj-ans" ${l==="ar"?'dir="rtl"':""}>${pk.length?pk.map((b,j)=>`<button class="hj-tk on" data-hj="bundo" data-j="${j}">${TX(l,c.bank[b].t)}</button>`).join(""):`<span class="hj-ph">Toca las fichas en orden</span>`}</div>
    <div class="hj-bank" ${l==="ar"?'dir="rtl"':""}>${c.bank.map((b,j)=>`<button class="hj-tk" data-hj="btile" data-j="${j}" ${pk.includes(j)?"disabled":""}>${TX(l,b.t)}</button>`).join("")}</div>
    <div class="hj-rb"><button class="btn" data-hj="bcheck" ${pk.length===c.toks.length?"":"disabled"}>Comprobar</button></div>`}
  else if(c.k==="gram"||c.k==="hsq"){body=`<p class="hj-q">${c.k==="hsq"?`Del cuento${c.t?` «${E_(c.t)}»`:""}`:"Gramática"}</p><p class="hj-qq">${E_(c.q)}</p>
    <div class="hj-opts">${c.o.map((x,j)=>`<button class="hj-o" data-hj="bopt" data-j="${j}">${/[؀-ۿ一-鿿]/.test(x.x)?TX(l,x.x):E_(x.x)}</button>`).join("")}</div>`}
  else if(c.k==="dlg"){body=`<p class="hj-q">¿Qué contesta ${E_(c.me)}?</p><div class="hj-dl"><span class="hj-bf sm">${face(c.who)}</span><div class="hj-bub"><small>${E_(c.who)}</small>${TX(l,c.p[1])}${romOn()&&c.p[2]?`<em>${E_(c.p[2])}</em>`:""}<span class="hj-es2">${E_(c.p[3]||"")}</span></div></div>
    <div class="hj-opts">${c.o.map((x,j)=>`<button class="hj-o" data-hj="bopt" data-j="${j}">${TX(l,x)}</button>`).join("")}</div>`}
  shell(st.gated?`Jefe de la unidad ${st.ui+1}`:"Jefe de unidad",hdr+`<div class="hj-card">${body}</div>${fb||""}`,null);
  if(c.k==="mean"&&!c.said){c.said=1;say(c.t)}
  if(c.k==="dlg"&&!c.said){c.said=1;say(c.p[1])}
  try{if(window.gsap&&!fb)gsap.from(J.el.querySelector(".hj-card"),{y:14,opacity:0,duration:.28,ease:"power2.out"})}catch(_){}}
function bossCheck(ok,shown){const st=J.st;if(!st||st.lock)return;const c=st.q[0];st.lock=true;
  if(ok){st.hp--;fx("ok");const f=J.el&&J.el.querySelector(".hj-bh .hj-bf");try{if(f&&window.gsap)gsap.fromTo(f,{x:-8},{x:0,duration:.4,ease:"elastic.out(1,.3)"})}catch(_){}
    if(c.k==="ord"||c.k==="rev"||c.k==="dlg")say(c.k==="dlg"?c.a:c.k==="ord"?c.t:c.t);
    st.q.shift();st.pick=[];
    bossDraw(`<div class="hj-fb ok"><b>¡Golpe!</b>${c.k==="gram"&&c.why?`<span>${E_(c.why)}</span>`:""}</div>`);
    setTimeout(()=>{st.lock=false;if(J.st!==st)return;if(!st.q.length)bossEnd(true);else bossDraw()},c.k==="gram"&&c.why?1500:750)}
  else{st.hearts--;fx("no");if(c.key&&!st.miss.includes(c.key))st.miss.push(c.key);
    try{if(window.gsap&&J.el)gsap.fromTo(J.el.querySelector(".hj-card"),{x:-10},{x:0,duration:.45,ease:"elastic.out(1,.25)"})}catch(_){}
    st.q.push(st.q.shift());st.pick=[];c.bank=null;
    const right=shown||"";
    bossDraw(`<div class="hj-fb no"><b>${st.hearts>0?`Te quedan ${st.hearts} ${st.hearts===1?"corazón":"corazones"}.`:"Te quedaste sin corazones."}</b>${right?`<span>Era: ${right}</span>`:""}${c.why?`<span>${E_(c.why)}</span>`:""}<button class="btn sm" data-hj="bnext">${st.hearts>0?"Seguir":"Ver cómo te fue"}</button></div>`);
    st.lock=false;st.wait=true}}
function bossAnswer(j){const st=J.st;if(!st||st.wait||st.lock)return;const c=st.q[0],l=st.l;if(!c)return;
  if(c.k==="mean"){bossCheck(c.o[j]===c.a,E_(c.a))}
  else if(c.k==="rev"){bossCheck(c.o[j]===c.a,TX(l,c.a))}
  else if(c.k==="dlg"){bossCheck(c.o[j]===c.a,TX(l,c.a)+(c.es?` <small>(${E_(c.es)})</small>`:""))}
  else if(c.k==="gram"||c.k==="hsq"){const x=c.o[j];const good=c.o.find(y=>y.i===c.a);bossCheck(x&&x.i===c.a,good?E_(good.x):"")}}
const nT=t=>String(t).replace(/[¿?¡!.,،؟。，！？…:;«»"]/g,"").toLocaleLowerCase(S.lang==="tr"?"tr":"en");
function bossOrd(){const st=J.st;if(!st||st.wait)return;const c=st.q[0];if(!c||c.k!=="ord")return;
  const got=st.pick.map(j=>nT(c.bank[j].t)).join(" "),want=c.toks.map(nT).join(" ");bossCheck(got===want,TX(st.l,c.t))}
function bossEnd(win){const st=J.st;if(!st)return;const l=st.l,ui=st.ui,G=gate();
  if(win){const was=G[ui]&&G[ui].w;G[ui]={w:1,t:Date.now(),h:st.hearts};xp(was?8:25);party();fx("win")}
  else{S.hjbL=S.hjbL||{};const L=S.hjbL[l]=S.hjbL[l]||{};L[ui]=(L[ui]|0)+1;fx("lose")}
  /* lo que fallaste contra el jefe entra a tu libreta de fallos */
  try{if(st.miss.length){S.e48=S.e48||{};const E=S.e48[l]=S.e48[l]||{},now=Date.now();st.miss.forEach(k=>{let ok=false;try{ok=!!pedResolve(l,k)}catch(_){}if(!ok)return;const x=E[k]||{n:0,ok:0};x.n++;x.ok=0;x.t=now;E[k]=x})}}catch(_){}
  sv();logE("hj_boss",{u:ui,ev:win?"gana":"pierde",h:st.hearts,m:st.miss.length,gt:st.gated});
  const lost=((S.hjbL||{})[l]||{})[ui]|0,nx=ui+1,U=UN(l),hasNx=st.gated&&U[nx];
  J.st={g:"bossend",ui,gated:st.gated};
  shell(win?"¡Lo venciste!":"Casi",`<div class="hj-bi"><span class="hj-bf hj-big${win?" won":""}">${face(st.npc)}</span>
    ${win?`<p class="hj-won">${CROWN}<span>Ganaste la corona de «${E_(U[ui].t)}»${st.hearts===3?" sin perder un solo corazón":""}.</span></p>${hasNx?`<p>Ya puedes seguir con la unidad ${nx+1}, «${E_(U[nx].t)}».</p>`:""}`
      :`<p>${E_(st.npc||"El jefe")} ganó esta vez. Lo que fallaste ya está en tu libreta y en tus juegos con fallos.</p>`}</div>
    <div class="hj-rb">${win?(hasNx?`<button class="btn" data-hj="bcont" data-i="${nx}">Empezar la unidad ${nx+1}</button>`:`<button class="btn" data-hj="x">Listo</button>`)
      :`<button class="btn" data-hj="bfight" data-i="${ui}">Otra vez</button><button class="btn sec" data-hj="bstudy" data-i="${ui}">Repasar la unidad</button>${st.gated&&lost>=3?`<button class="hj-lnk" data-hj="bskip" data-i="${ui}">Seguir a la unidad ${nx+1} sin vencerlo</button>`:""}`}</div>`,st.gated?null:"bosslist")}

/* lista de jefes: unidades terminadas */
function bossList(){const l=S.lang,U=UN(l),p=prog(l),G=gate();J.st={g:"bosslist"};
  const done=U.map((u,i)=>i).filter(i=>p[i]&&p[i].done&&!U[i].read).reverse();
  const items=done.filter(i=>bossOK(l,i)).slice(0,40);
  const won=items.filter(i=>G[i]&&G[i].w).length;
  shell("Jefes de unidad",`<div class="gm-hero"><span class="gm-mz">${CROWN}</span><p>${items.length?`Cada unidad que terminas tiene un jefe. Llevas ${won} ${won===1?"corona":"coronas"} de ${items.length}.`:"Termina tu primera unidad para pelear contra su jefe."}</p></div>
    <div class="hj-bl">${items.map(i=>{const w=G[i]&&G[i].w,n=bossNpc(U[i]);return `<button class="hj-bli" data-hj="boss" data-i="${i}"><span class="hj-bf sm">${face(n)}</span><span><b>${E_(U[i].t)}</b><small>Unidad ${i+1} · ${E_(n||"Jefe")}</small></span>${w?`<em class="hj-cr">${CROWN}</em>`:`<em class="hj-go">Pelear</em>`}</button>`}).join("")}</div>`,null)}

/* candado: al pasar a la siguiente unidad, primero el jefe (solo unidades terminadas desde esta versión) */
function gatedFor(ui){const l=S.lang;if(!has(l)||!Number.isInteger(ui)||ui<1)return false;const U=UN(l),p=prog(l),pi=ui-1;
  if(!U[ui]||U[ui].read||!U[pi]||U[pi].read)return false;
  if(!(p[pi]&&p[pi].done))return false;
  const c=p[ui];if(c&&(c.done||(c.parts||[]).some(Boolean)))return false;
  if(S.cur&&S.cur[l]&&S.cur[l].u===ui)return false;
  if(!doneAt(l)[pi])return false;
  const b=gate()[pi];if(b&&(b.w||b.s))return false;
  return bossOK(l,pi)}
J.gatedFor=gatedFor;
if(typeof startLesson==="function"){const _sl=startLesson;J._sl=_sl;
  startLesson=function(ui){try{if(gatedFor(ui)){logE("hj_boss",{u:ui-1,ev:"candado"});bossIntro(ui-1,true);return}}catch(_){}return _sl.apply(this,arguments)}}
/* anota cuándo terminas una unidad (el candado solo aplica a lo que termines desde ahora) */
if(typeof commit==="function"){const _c=commit;commit=function(score,ok){let l=S.lang,u=null,was=true;
  try{if(typeof lesson!=="undefined"&&lesson&&!lesson.syn&&!lesson.exam&&Number.isInteger(lesson.u)){u=lesson.u;was=!!(prog(l)[u]&&prog(l)[u].done)}}catch(_){}
  const r=_c.apply(this,arguments);
  try{if(u!=null&&!was&&prog(l)[u]&&prog(l)[u].done){doneAt(l)[u]=Date.now();sv()}}catch(_){}return r}}

/* ======================= 3 · MISIONES DE ESCENA ======================= */
/* plantilla en español; cada idioma pone sus frases en el mismo orden */
const MT=[
 {id:"taxi",u:{tr:1,ar:6,en:1,fr:1,zh:2},npc:"Taxista",me:"Carlos",t:"Taxi al hotel",goal:"Llega a tu hotel.",
  ways:["llegar rápido","pagar lo justo"],
  turns:[{es:"¡Hola! ¿A dónde vamos?",o:[["a","Al hotel {H}, por favor. Tengo prisa."],["b","Al hotel {H}, por favor. ¿Cuánto cuesta, más o menos?"],["x","Buenas noches. Adiós.","Te despediste antes de subir. Primero di a dónde vas."]]},
   {es:"Hay mucho tráfico en el centro.",o:[["a","¿Podemos ir por la autopista? Es más rápido."],["b","¿Puede poner el taxímetro, por favor?"],["x","Sí, me gusta mucho el centro.","Eso no te acerca al hotel. Pide otra ruta o el taxímetro."]]},
   {es:"Ya llegamos. Son {P}.",o:[["a","Aquí tiene. Quédese con el cambio. ¡Gracias!"],["b","Aquí tiene, la cantidad exacta. Gracias."],["x","Son las tres.","Te dijo cuánto cuesta, no qué hora es. Paga y da las gracias."]]}],
  ends:{a:["Llegaste rápido","Se fueron por la autopista y llegaste en quince minutos."],b:["Pagaste lo justo","Con el taxímetro pagaste exactamente lo que marcó."]}},
 {id:"rest",u:{tr:4,ar:9,en:4,fr:4,zh:5},npc:"Mesero",me:"Ana",t:"Cena en el restaurante",goal:"Cena a tu gusto.",
  ways:["probar el plato de la casa","cenar ligero y barato"],
  turns:[{es:"¡Bienvenida! ¿Cuántas personas son?",o:[["n","Una persona, por favor."],["n","Una. ¿Puede ser junto a la ventana?"],["x","Tengo una hermana.","Te preguntan cuántas personas van a comer."]]},
   {es:"Aquí está el menú. ¿Qué le traigo?",o:[["a","¿Qué me recomienda?"],["b","Una sopa, por favor. Algo ligero."],["x","La cuenta, por favor.","La cuenta se pide al final. Todavía no has comido."]]},
   {es:"¿Y para tomar?",o:[["a","Lo que usted me recomiende. ¡Quiero probar algo típico!"],["b","Solo agua, por favor."],["x","Estoy muy cansada.","Te preguntan qué quieres tomar."]]}],
  ends:{a:["Probaste el plato de la casa","Le hiciste caso al mesero y te trajo lo mejor del lugar."],b:["Cenaste ligero y barato","Sopa y agua: rico, ligero y sin gastar de más."]}},
 {id:"ropa",u:{tr:8,ar:13,en:8,fr:8,zh:9},npc:"Vendedor",me:"Ana",t:"Una camisa nueva",goal:"Compra una camisa.",
  ways:["encontrar tu camisa ideal","conseguir descuento"],
  turns:[{es:"¡Buenas tardes! ¿Le puedo ayudar?",o:[["a","Sí, busco una camisa azul."],["b","Sí, busco una camisa barata."],["x","No, gracias. Busco un taxi.","Estás en una tienda de ropa. Di qué buscas."]]},
   {es:"Tenemos estas. ¿Qué talla usa?",o:[["a","Mediana. ¿Me la puedo probar?"],["b","Mediana. ¿Cuánto cuesta?"],["x","Tengo veinte años.","Te preguntan la talla, no la edad."]]},
   {es:"Le queda muy bien. Cuesta {RP}.",o:[["a","¡Me encanta! Me la llevo."],["b","Es un poco cara. ¿Me hace un descuento?"],["x","Quiero una camisa.","Ya tienes la camisa en la mano. Decide si te la llevas o pide descuento."]]}],
  ends:{a:["Encontraste tu camisa ideal","Azul, de tu talla y te la probaste antes de pagar."],b:["Conseguiste descuento","Preguntaste el precio, pediste rebaja y te la dejó más barata."]}},
 {id:"farm",u:{tr:11,ar:16,en:11,fr:11,zh:12},npc:"Farmacéutico",me:"Ana",t:"En la farmacia",goal:"Consigue algo para sentirte mejor.",
  ways:["llevarte pastillas","llevarte un jarabe"],
  turns:[{es:"Buenos días. ¿Qué le pasa?",o:[["a","Me duele la cabeza y tengo fiebre."],["b","Tengo mucha tos."],["x","Estoy muy bien, gracias.","Si estás bien no necesitas medicina. Di qué te pasa."]]},
   {es:"¿Desde cuándo?",o:[["n","Desde ayer."],["n","Desde hace dos días."],["x","Mañana.","Te preguntan desde cuándo te sientes mal, no cuándo."]]},
   {es:"¿Es alérgica a alguna medicina?",o:[["a","No. ¿Me da unas pastillas, por favor?"],["b","No. ¿Tiene un jarabe para la tos, por favor?"],["x","Sí, me gusta mucho.","Te preguntan si eres alérgica. Contesta sí o no."]]}],
  ends:{a:["Te llevaste pastillas","Pastillas para el dolor de cabeza y la fiebre."],b:["Te llevaste un jarabe","Un jarabe para la tos, tres veces al día."]}}
];
/* frases por idioma: por misión, 3 turnos × [frase del otro, opción 1, opción 2, opción 3] y luego los dos finales [frase, lectura, español] */
const ML={
 tr:{v:{H:"de Sultanahmet",P:"ciento cincuenta liras",RP:"seiscientas liras"},
  set:{taxi:"Carlos toma un taxi en Estambul.",rest:"Ana cena en una lokanta de Estambul.",ropa:"Ana compra ropa en Kadıköy.",farm:"Ana no se siente bien y entra a una eczane, la farmacia."},
  taxi:[["Merhaba! Nereye gidiyoruz?","mer-ja-bá. ne-re-yé gui-di-yó-ruz"],["Sultanahmet'teki otele, lütfen. Acelem var.","sul-tan-aj-mét-te-ki o-te-lé, lǘt-fen. a-ye-lém var"],["Sultanahmet'teki otele, lütfen. Ne kadar tutar?","sul-tan-aj-mét-te-ki o-te-lé, lǘt-fen. ne ka-dár tu-tár"],["İyi geceler, hoşça kalın.","i-yí gue-ye-lér, jósh-cha ka-lın"],
   ["Merkezde çok trafik var.","mer-kez-dé chok tra-fík var"],["Otoyoldan gidebilir miyiz? Daha hızlı.","o-to-yol-dán gui-de-bi-lír mi-yiz. da-já jız-lı́"],["Taksimetreyi açar mısınız, lütfen?","tak-si-met-re-yí a-chár mı-sı-nız, lǘt-fen"],["Evet, merkezi çok seviyorum.","e-vét, mer-ke-zí chok se-ví-yo-rum"],
   ["Geldik. Yüz elli lira.","guel-dík. yüz el-lí li-rá"],["Buyurun. Üstü kalsın, teşekkürler!","bu-yú-run. üs-tǘ kal-sın, te-shek-kür-lér"],["Buyurun, tam yüz elli. Teşekkürler.","bu-yú-run, tam yüz el-lí. te-shek-kür-lér"],["Saat üç.","sa-át üch"],
   ["On beş dakikada geldik! İyi günler.","on besh da-ki-ka-dá guel-dík. i-yí gün-lér","¡Llegamos en quince minutos! Que tenga buen día."],["Taksimetreyle, doğru fiyat. İyi yolculuklar!","tak-si-met-rey-lé, do-rú fi-yát. i-yí yol-yu-luk-lár","Con el taxímetro, el precio justo. ¡Buen viaje!"]],
  rest:[["Hoş geldiniz! Kaç kişisiniz?","josh guel-dí-niz. kach ki-shi-sí-niz"],["Bir kişiyim, lütfen.","bir ki-shí-yim, lǘt-fen"],["Bir kişi. Pencere kenarı olabilir mi?","bir ki-shí. pen-ye-ré ke-na-rı́ o-la-bi-lír mi"],["Bir kız kardeşim var.","bir kız kar-de-shím var"],
   ["Buyurun, menü. Ne alırsınız?","bu-yú-run, me-nǘ. ne a-lır-sı-nız"],["Ne önerirsiniz?","ne ö-ne-rír-si-niz"],["Bir çorba, lütfen. Hafif bir şey.","bir chor-bá, lǘt-fen. ja-fíf bir shey"],["Hesap, lütfen.","je-sáp, lǘt-fen"],
   ["İçecek olarak ne istersiniz?","i-che-yék o-la-rák ne is-tér-si-niz"],["Siz ne önerirseniz. Yöresel bir şey denemek istiyorum!","siz ne ö-ne-rír-se-niz. yö-re-sél bir shey de-ne-mék is-tí-yo-rum"],["Sadece su, lütfen.","sa-dé-ye su, lǘt-fen"],["Çok yorgunum.","chok yor-gú-num"],
   ["Buyurun, İskender kebap, evin spesiyali! Afiyet olsun.","bu-yú-run, is-ken-dér ke-báp, e-vín spe-si-ya-lí. a-fi-yét ol-sún","¡Aquí tiene un İskender kebap, la especialidad de la casa! Buen provecho."],["Buyurun, çorba ve su. Afiyet olsun!","bu-yú-run, chor-bá ve su. a-fi-yét ol-sún","Aquí tiene: sopa y agua. ¡Buen provecho!"]],
  ropa:[["İyi günler! Yardımcı olabilir miyim?","i-yí gün-lér. yar-dım-yı́ o-la-bi-lír mi-yim"],["Evet, mavi bir gömlek arıyorum.","e-vét, ma-ví bir göm-lék a-rı́-yo-rum"],["Evet, ucuz bir gömlek arıyorum.","e-vét, u-yúz bir göm-lék a-rı́-yo-rum"],["Hayır, teşekkürler. Taksi arıyorum.","já-yır, te-shek-kür-lér. tak-sí a-rı́-yo-rum"],
   ["Bunlar var. Kaç beden giyiyorsunuz?","bun-lár var. kach be-dén gui-yí-yor-su-nuz"],["Orta. Deneyebilir miyim?","or-tá. de-ne-ye-bi-lír mi-yim"],["Orta. Ne kadar?","or-tá. ne ka-dár"],["Yirmi yaşındayım.","yir-mí ya-shın-dá-yım"],
   ["Size çok yakıştı. Altı yüz lira.","si-zé chok ya-kısh-tı́. al-tı́ yüz li-rá"],["Çok beğendim! Alıyorum.","chok be-en-dím. a-lı́-yo-rum"],["Biraz pahalı. İndirim yapar mısınız?","bi-ráz pa-ja-lı́. in-di-rím ya-pár mı-sı-nız"],["Bir gömlek istiyorum.","bir göm-lék is-tí-yo-rum"],
   ["Harika! Mavi ve tam bedeniniz. Güle güle giyin!","ja-ri-ká. ma-ví ve tam be-de-ni-níz. gü-lé gü-lé gui-yín","¡Perfecto! Azul y justo de su talla. ¡Que la disfrute!"],["Peki, sizin için beş yüz lira.","pe-kí, si-zín i-chín besh yüz li-rá","Está bien, para usted quinientas liras."]],
  farm:[["Günaydın. Neyiniz var?","gün-ai-dın. ne-yi-níz var"],["Başım ağrıyor ve ateşim var.","ba-shım a-rı́-yor ve a-te-shím var"],["Çok öksürüyorum.","chok ök-sü-rǘ-yo-rum"],["Çok iyiyim, teşekkürler.","chok i-yí-yim, te-shek-kür-lér"],
   ["Ne zamandan beri?","ne za-man-dán be-rí"],["Dünden beri.","dün-dén be-rí"],["İki gündür.","i-kí gün-dür"],["Yarın.","ya-rın"],
   ["Herhangi bir ilaca alerjiniz var mı?","jer-jan-guí bir i-la-yá a-ler-zhi-níz var mı"],["Hayır. Ağrı kesici verir misiniz, lütfen?","já-yır. a-rı́ ke-si-yí ve-rír mi-si-niz, lǘt-fen"],["Hayır. Öksürük şurubu var mı, lütfen?","já-yır. ök-sü-rǘk shu-ru-bú var mı, lǘt-fen"],["Evet, çok seviyorum.","e-vét, chok se-ví-yo-rum"],
   ["Sekiz saatte bir tane için. Geçmiş olsun!","se-kíz sa-at-té bir ta-né i-chín. guech-mísh ol-sún","Tome una cada ocho horas. ¡Que se mejore!"],["Günde üç kere bir kaşık için. Geçmiş olsun!","gün-dé üch ke-ré bir ka-shık i-chín. guech-mísh ol-sún","Tome una cucharada tres veces al día. ¡Que se mejore!"]]},
 ar:{v:{H:"Nilo",P:"cincuenta libras",RP:"treinta dinares"},
  set:{taxi:"Carlos toma un taxi en El Cairo.",rest:"Ana cena en un restaurante de Beirut.",ropa:"Ana compra ropa en Ammán.",farm:"Ana no se siente bien y entra a una farmacia de Ammán."},
  taxi:[["أَهْلًا! إِلَى أَيْنَ؟","ahlan! ilā ayna?"],["إِلَى فُنْدُقِ النِّيلِ، مِنْ فَضْلِكَ. أَنَا مُسْتَعْجِل.","ilā funduqi n-nīli, min faḍlika. anā mustaʿjil."],["إِلَى فُنْدُقِ النِّيلِ، مِنْ فَضْلِكَ. بِكَمْ تَقْرِيبًا؟","ilā funduqi n-nīli, min faḍlika. bikam taqrīban?"],["تُصْبِحُ عَلَى خَيْر. مَعَ السَّلَامَة.","tuṣbiḥu ʿalā khayr. maʿa s-salāma."],
   ["هُنَاكَ زَحْمَةٌ كَبِيرَةٌ فِي وَسَطِ الْبَلَد.","hunāka zaḥmatun kabīratun fī wasaṭi l-balad."],["هَلْ نَذْهَبُ مِنَ الطَّرِيقِ السَّرِيع؟ هُوَ أَسْرَع.","hal nadhhabu mina ṭ-ṭarīqi s-sarīʿ? huwa asraʿ."],["هَلْ تُشَغِّلُ الْعَدَّادَ، مِنْ فَضْلِكَ؟","hal tushaghghilu l-ʿaddāda, min faḍlika?"],["نَعَم، أُحِبُّ وَسَطَ الْبَلَدِ كَثِيرًا.","naʿam, uḥibbu wasaṭa l-baladi kathīran."],
   ["وَصَلْنَا. خَمْسُونَ جُنَيْهًا.","waṣalnā. khamsūna junayhan."],["تَفَضَّلْ. احْتَفِظْ بِالْبَاقِي، شُكْرًا!","tafaḍḍal. iḥtafiẓ bil-bāqī, shukran!"],["تَفَضَّلْ، خَمْسُونَ بِالضَّبْط. شُكْرًا.","tafaḍḍal, khamsūna biḍ-ḍabṭ. shukran."],["السَّاعَةُ الثَّالِثَة.","as-sāʿatu th-thālitha."],
   ["وَصَلْنَا فِي رُبْعِ سَاعَة! مَعَ السَّلَامَة.","waṣalnā fī rubʿi sāʿa! maʿa s-salāma.","¡Llegamos en un cuarto de hora! Que le vaya bien."],["بِالْعَدَّادِ، السِّعْرُ مَضْبُوط. رِحْلَةً سَعِيدَة!","bil-ʿaddādi, as-siʿru maḍbūṭ. riḥlatan saʿīda!","Con el taxímetro, el precio es justo. ¡Buen viaje!"]],
  rest:[["أَهْلًا وَسَهْلًا! كَمْ شَخْصًا؟","ahlan wa-sahlan! kam shakhṣan?"],["شَخْصٌ وَاحِد، مِنْ فَضْلِكَ.","shakhṣun wāḥid, min faḍlika."],["وَاحِد. هَلْ يُمْكِنُ بِجَانِبِ النَّافِذَة؟","wāḥid. hal yumkinu bijānibi n-nāfidha?"],["عِنْدِي أُخْتٌ وَاحِدَة.","ʿindī ukhtun wāḥida."],
   ["تَفَضَّلِي الْقَائِمَة. مَاذَا تُرِيدِينَ؟","tafaḍḍalī l-qāʾima. mādhā turīdīna?"],["مَاذَا تَقْتَرِحُ؟","mādhā taqtariḥu?"],["شُورْبَة، مِنْ فَضْلِكَ. شَيْءٌ خَفِيف.","shūrba, min faḍlika. shayʾun khafīf."],["الْحِسَاب، مِنْ فَضْلِكَ.","al-ḥisāb, min faḍlika."],
   ["وَمَاذَا تَشْرَبِينَ؟","wa-mādhā tashrabīna?"],["مَا تَقْتَرِحُهُ أَنْتَ. أُرِيدُ أَنْ أُجَرِّبَ شَيْئًا تَقْلِيدِيًّا!","mā taqtariḥuhu anta. urīdu an ujarriba shayʾan taqlīdiyyan!"],["مَاءٌ فَقَط، مِنْ فَضْلِكَ.","māʾun faqaṭ, min faḍlika."],["أَنَا مُتْعَبَةٌ جِدًّا.","anā mutʿabatun jiddan."],
   ["تَفَضَّلِي الْكُبَّة، طَبَقُ الْمَطْعَمِ الْمُمَيَّز! بِالْهَنَاءِ وَالشِّفَاء.","tafaḍḍalī l-kubba, ṭabaqu l-maṭʿami l-mumayyaz! bil-hanāʾi wa-sh-shifāʾ.","¡Aquí tiene el kibbeh, el plato especial de la casa! Buen provecho."],["تَفَضَّلِي: شُورْبَة وَمَاء. بِالْهَنَاءِ وَالشِّفَاء!","tafaḍḍalī: shūrba wa-māʾ. bil-hanāʾi wa-sh-shifāʾ!","Aquí tiene: sopa y agua. ¡Buen provecho!"]],
  ropa:[["مَسَاءَ الْخَيْر! هَلْ أُسَاعِدُكِ؟","masāʾa l-khayr! hal usāʿiduki?"],["نَعَم، أَبْحَثُ عَنْ قَمِيصٍ أَزْرَق.","naʿam, abḥathu ʿan qamīṣin azraq."],["نَعَم، أَبْحَثُ عَنْ قَمِيصٍ رَخِيص.","naʿam, abḥathu ʿan qamīṣin rakhīṣ."],["لَا، شُكْرًا. أَبْحَثُ عَنْ تَاكْسِي.","lā, shukran. abḥathu ʿan tāksī."],
   ["عِنْدَنَا هٰذِهِ. مَا مَقَاسُكِ؟","ʿindanā hādhihi. mā maqāsuki?"],["وَسَط. هَلْ يُمْكِنُ أَنْ أُجَرِّبَهُ؟","wasaṭ. hal yumkinu an ujarribahu?"],["وَسَط. بِكَمْ هُوَ؟","wasaṭ. bikam huwa?"],["عُمْرِي عِشْرُونَ سَنَة.","ʿumrī ʿishrūna sana."],
   ["يَلِيقُ بِكِ كَثِيرًا. سِعْرُهُ ثَلَاثُونَ دِينَارًا.","yalīqu biki kathīran. siʿruhu thalāthūna dīnāran."],["يُعْجِبُنِي كَثِيرًا! سَآخُذُهُ.","yuʿjibunī kathīran! saʾākhudhuhu."],["غَالٍ قَلِيلًا. هَلْ هُنَاكَ خَصْم؟","ghālin qalīlan. hal hunāka khaṣm?"],["أُرِيدُ قَمِيصًا.","urīdu qamīṣan."],
   ["مُمْتَاز! أَزْرَقُ وَعَلَى مَقَاسِكِ تَمَامًا.","mumtāz! azraqu wa-ʿalā maqāsiki tamāman.","¡Perfecto! Azul y justo de su talla."],["حَسَنًا، لَكِ بِخَمْسَةٍ وَعِشْرِينَ دِينَارًا.","ḥasanan, laki bikhamsatin wa-ʿishrīna dīnāran.","Está bien, para usted veinticinco dinares."]],
  farm:[["صَبَاحَ الْخَيْر. مَاذَا بِكِ؟","ṣabāḥa l-khayr. mādhā biki?"],["عِنْدِي صُدَاعٌ وَحُمَّى.","ʿindī ṣudāʿun wa-ḥummā."],["عِنْدِي سُعَالٌ شَدِيد.","ʿindī suʿālun shadīd."],["أَنَا بِخَيْرٍ جِدًّا، شُكْرًا.","anā bikhayrin jiddan, shukran."],
   ["مُنْذُ مَتَى؟","mundhu matā?"],["مُنْذُ أَمْس.","mundhu ams."],["مُنْذُ يَوْمَيْن.","mundhu yawmayn."],["غَدًا.","ghadan."],
   ["هَلْ عِنْدَكِ حَسَاسِيَّةٌ مِنْ أَيِّ دَوَاء؟","hal ʿindaki ḥasāsiyyatun min ayyi dawāʾ?"],["لَا. أَعْطِنِي حُبُوبًا، مِنْ فَضْلِكَ.","lā. aʿṭinī ḥubūban, min faḍlika."],["لَا. هَلْ عِنْدَكَ شَرَابٌ لِلسُّعَال؟","lā. hal ʿindaka sharābun lis-suʿāl?"],["نَعَم، أُحِبُّهُ كَثِيرًا.","naʿam, uḥibbuhu kathīran."],
   ["خُذِي حَبَّةً كُلَّ ثَمَانِي سَاعَات. سَلَامَتُكِ!","khudhī ḥabbatan kulla thamānī sāʿāt. salāmatuki!","Tome una pastilla cada ocho horas. ¡Que se mejore!"],["خُذِي مِلْعَقَةً ثَلَاثَ مَرَّاتٍ فِي الْيَوْم. سَلَامَتُكِ!","khudhī milʿaqatan thalātha marrātin fī l-yawm. salāmatuki!","Tome una cucharada tres veces al día. ¡Que se mejore!"]]},
 en:{v:{H:"Central",P:"treinta dólares",RP:"cuarenta dólares"},
  set:{taxi:"Carlos toma un taxi en Nueva York.",rest:"Ana cena en un restaurante de Chicago.",ropa:"Ana compra ropa en Nueva York.",farm:"Ana no se siente bien y entra a una farmacia de Chicago."},
  taxi:[["Hi! Where to?","jái. uér tu"],["The Central Hotel, please. I'm in a hurry.","de sén-tral jou-tél, pliiz. áim in a jé-ri"],["The Central Hotel, please. How much is it, more or less?","de sén-tral jou-tél, pliiz. jáu mach is it, mor or les"],["Good night. Goodbye.","gud náit. gud-bái"],
   ["There's a lot of traffic downtown.","ders a lot of trá-fik dáun-táun"],["Can we take the highway? It's faster.","ken ui teik de jái-uei. its fás-ter"],["Can you turn on the meter, please?","ken iu tern on de mí-ter, pliiz"],["Yes, I really like downtown.","ies, ái rí-li láik dáun-táun"],
   ["Here we are. That's thirty dollars.","jíir ui ar. dats thér-ti dá-lars"],["Here you go. Keep the change. Thanks!","jíir iu góu. kiip de cheinch. thenks"],["Here you go, exactly thirty. Thank you.","jíir iu góu, eg-sákt-li thér-ti. thénk iu"],["It's three o'clock.","its thrii o-klók"],
   ["We made it in fifteen minutes! Have a good day.","ui méid it in fif-tíin mí-nits. jav a gud dei","¡Llegamos en quince minutos! Que tenga buen día."],["With the meter, it's a fair price. Have a nice trip!","uiz de mí-ter, its a fer práis. jav a náis trip","Con el taxímetro, el precio es justo. ¡Buen viaje!"]],
  rest:[["Welcome! How many people?","uél-kam. jáu mé-ni pí-pol"],["Just one, please.","yast uan, pliiz"],["One. Can I sit by the window?","uan. ken ái sit bai de uín-dou"],["I have a sister.","ái jav a sís-ter"],
   ["Here's the menu. What can I get you?","jíirs de mé-niu. uát ken ái guet iu"],["What do you recommend?","uát du iu re-ko-ménd"],["A soup, please. Something light.","a súup, pliiz. sám-thing láit"],["The check, please.","de chek, pliiz"],
   ["And to drink?","and tu drink"],["Whatever you recommend. I want to try something local!","uat-é-ver iu re-ko-ménd. ái uant tu trái sám-thing lóu-kal"],["Just water, please.","yast uó-ter, pliiz"],["I'm very tired.","áim vé-ri táierd"],
   ["Here's our deep-dish pizza, the house special! Enjoy.","jíirs áur diip-dish pít-sa, de jáus spé-shal. en-yói","¡Aquí está la pizza de molde de Chicago, la especialidad de la casa! Buen provecho."],["Here you go: soup and water. Enjoy!","jíir iu góu: súup and uó-ter. en-yói","Aquí tiene: sopa y agua. ¡Buen provecho!"]],
  ropa:[["Good afternoon! Can I help you?","gud af-ter-núun. ken ái jelp iu"],["Yes, I'm looking for a blue shirt.","ies, áim lú-king for a bluu shert"],["Yes, I'm looking for a cheap shirt.","ies, áim lú-king for a chiip shert"],["No, thanks. I'm looking for a taxi.","nóu, thenks. áim lú-king for a ták-si"],
   ["We have these. What size are you?","ui jav diis. uát sáis ar iu"],["Medium. Can I try it on?","mí-di-um. ken ái trái it on"],["Medium. How much is it?","mí-di-um. jáu mach is it"],["I'm twenty years old.","áim tuén-ti iírs ould"],
   ["It looks great on you. It's forty dollars.","it luks greit on iu. its fór-ti dá-lars"],["I love it! I'll take it.","ái lav it. áil teik it"],["It's a little expensive. Can you give me a discount?","its a lí-tel eks-pén-siv. ken iu guiv mi a dís-kaunt"],["I want a shirt.","ái uant a shert"],
   ["Perfect! Blue and your size. Enjoy it!","pér-fekt. bluu and iur sáis. en-yói it","¡Perfecto! Azul y de su talla. ¡Que la disfrute!"],["Okay, you can have it for thirty-five.","ou-kéi, iu ken jav it for thér-ti fáiv","Está bien, se la dejo en treinta y cinco dólares."]],
  farm:[["Good morning. What's wrong?","gud mór-ning. uáts rong"],["I have a headache and a fever.","ái jav a jé-deik and a fí-ver"],["I have a bad cough.","ái jav a bad kof"],["I'm very well, thank you.","áim vé-ri uel, thénk iu"],
   ["Since when?","sins uén"],["Since yesterday.","sins iés-ter-dei"],["For two days.","for tuu deis"],["Tomorrow.","tu-mó-rou"],
   ["Are you allergic to any medicine?","ar iu a-lér-yik tu é-ni mé-di-sin"],["No. Can I have some pills, please?","nóu. ken ái jav sam pils, pliiz"],["No. Do you have a cough syrup, please?","nóu. du iu jav a kof sí-rap, pliiz"],["Yes, I like it a lot.","ies, ái láik it a lot"],
   ["Take one pill every eight hours. Feel better!","teik uan pil é-vri eit áuers. fiil bé-ter","Tome una pastilla cada ocho horas. ¡Que se mejore!"],["Take one spoonful three times a day. Feel better!","teik uan spúun-ful thrii táims a dei. fiil bé-ter","Tome una cucharada tres veces al día. ¡Que se mejore!"]]},
 fr:{v:{H:"Central",P:"treinta euros",RP:"cuarenta euros"},
  set:{taxi:"Carlos toma un taxi en París.",rest:"Ana cena en un bouchon, un restaurante típico de Lyon.",ropa:"Ana compra ropa en Marsella.",farm:"Ana no se siente bien y entra a una pharmacie de Lyon."},
  taxi:[["Bonjour ! On va où ?","bon-zhúr. on va u"],["À l'hôtel Central, s'il vous plaît. Je suis pressé.","a lo-tél san-trál, sil vu plé. zhe süi pre-sé"],["À l'hôtel Central, s'il vous plaît. Ça coûte combien, à peu près ?","a lo-tél san-trál, sil vu plé. sa kut kon-bián, a pö pré"],["Bonne nuit. Au revoir.","bon nüí. o re-vuár"],
   ["Il y a beaucoup de circulation dans le centre.","il ia bo-kú de sir-kü-la-sión dan le santr"],["On peut prendre l'autoroute ? C'est plus rapide.","on pö prandr lo-to-rút. se plü ra-píd"],["Vous pouvez mettre le compteur, s'il vous plaît ?","vu pu-vé metr le kon-tör, sil vu plé"],["Oui, j'aime beaucoup le centre.","uí, zhem bo-kú le santr"],
   ["Nous y voilà. Ça fait trente euros.","nu-zi vua-lá. sa fe trant ö-ró"],["Voilà. Gardez la monnaie. Merci !","vua-lá. gar-dé la mo-né. mer-sí"],["Voilà, trente euros pile. Merci.","vua-lá, trant ö-ró pil. mer-sí"],["Il est trois heures.","il e trua-zör"],
   ["On est arrivés en quinze minutes ! Bonne journée.","on e-ta-ri-vé an kanz mi-nüt. bon zhur-né","¡Llegamos en quince minutos! Que tenga buen día."],["Avec le compteur, c'est le bon prix. Bon voyage !","a-vék le kon-tör, se le bon pri. bon vua-yázh","Con el taxímetro, es el precio justo. ¡Buen viaje!"]],
  rest:[["Bienvenue ! Vous êtes combien ?","bian-ve-nü. vu-zet kon-bián"],["Une seule personne, s'il vous plaît.","ün söl per-són, sil vu plé"],["Une personne. Près de la fenêtre, c'est possible ?","ün per-són. pre de la fe-nétr, se po-síbl"],["J'ai une sœur.","zhe ün sör"],
   ["Voici la carte. Qu'est-ce que je vous sers ?","vua-sí la kart. kes ke zhe vu ser"],["Qu'est-ce que vous me conseillez ?","kes ke vu me kon-se-yé"],["Une soupe, s'il vous plaît. Quelque chose de léger.","ün sup, sil vu plé. kel-ke shoz de le-zhé"],["L'addition, s'il vous plaît.","la-di-sión, sil vu plé"],
   ["Et comme boisson ?","e kom bua-són"],["Ce que vous me conseillez. Je veux goûter quelque chose de typique !","se ke vu me kon-se-yé. zhe vö gu-té kel-ke shoz de ti-pík"],["Juste de l'eau, s'il vous plaît.","zhüst de lo, sil vu plé"],["Je suis très fatiguée.","zhe süi tre fa-ti-gué"],
   ["Voici la quenelle lyonnaise, la spécialité de la maison ! Bon appétit.","vua-sí la ke-nél lio-néz, la spe-sia-li-té de la me-són. bo-na-pe-tí","¡Aquí tiene la quenelle de Lyon, la especialidad de la casa! Buen provecho."],["Voilà : une soupe et de l'eau. Bon appétit !","vua-lá: ün sup e de lo. bo-na-pe-tí","Aquí tiene: sopa y agua. ¡Buen provecho!"]],
  ropa:[["Bonjour ! Je peux vous aider ?","bon-zhúr. zhe pö vu-ze-dé"],["Oui, je cherche une chemise bleue.","uí, zhe shersh ün she-míz blö"],["Oui, je cherche une chemise pas chère.","uí, zhe shersh ün she-míz pa sher"],["Non, merci. Je cherche un taxi.","non, mer-sí. zhe shersh an ták-si"],
   ["Nous avons celles-ci. Vous faites quelle taille ?","nu-za-vón sel-sí. vu fet kel tay"],["Du M. Je peux l'essayer ?","dü em. zhe pö le-se-yé"],["Du M. Elle coûte combien ?","dü em. el kut kon-bián"],["J'ai vingt ans.","zhe ven-tán"],
   ["Elle vous va très bien. Elle fait quarante euros.","el vu va tre bián. el fe ka-ránt ö-ró"],["Je l'adore ! Je la prends.","zhe la-dór. zhe la pran"],["C'est un peu cher. Vous me faites une réduction ?","se-tan pö sher. vu me fet ün re-dük-sión"],["Je veux une chemise.","zhe vö ün she-míz"],
   ["Parfait ! Bleue et à votre taille. Bonne journée !","par-fé. blö e a votr tay. bon zhur-né","¡Perfecto! Azul y de su talla. ¡Que tenga buen día!"],["D'accord, je vous la fais à trente-cinq euros.","da-kór, zhe vu la fe a trant-sank ö-ró","Está bien, se la dejo en treinta y cinco euros."]],
  farm:[["Bonjour. Qu'est-ce qui ne va pas ?","bon-zhúr. kes ki ne va pa"],["J'ai mal à la tête et j'ai de la fièvre.","zhe mal a la tet e zhe de la fiévr"],["Je tousse beaucoup.","zhe tus bo-kú"],["Je vais très bien, merci.","zhe ve tre bián, mer-sí"],
   ["Depuis quand ?","de-püí kan"],["Depuis hier.","de-püí iér"],["Depuis deux jours.","de-püí dö zhur"],["Demain.","de-mán"],
   ["Vous êtes allergique à un médicament ?","vu-zet a-ler-zhík a an me-di-ka-mán"],["Non. Vous pouvez me donner des comprimés, s'il vous plaît ?","non. vu pu-vé me do-né de kon-pri-mé, sil vu plé"],["Non. Vous avez un sirop pour la toux, s'il vous plaît ?","non. vu-za-vé an si-ró pur la tu, sil vu plé"],["Oui, j'aime beaucoup ça.","uí, zhem bo-kú sa"],
   ["Prenez un comprimé toutes les huit heures. Bon rétablissement !","pre-né an kon-pri-mé tut le üi-tör. bon re-ta-blis-mán","Tome una pastilla cada ocho horas. ¡Que se mejore!"],["Prenez une cuillère trois fois par jour. Bon rétablissement !","pre-né ün küi-iér trua fua par zhur. bon re-ta-blis-mán","Tome una cucharada tres veces al día. ¡Que se mejore!"]]},
 zh:{v:{H:"Central",P:"cincuenta yuanes",RP:"doscientos yuanes"},
  set:{taxi:"Carlos toma un taxi en Pekín.",rest:"Ana cena en un restaurante de Pekín.",ropa:"Ana compra ropa en Shanghái.",farm:"Ana no se siente bien y entra a una farmacia de Pekín."},
  taxi:[["你好！去哪儿？","nǐ hǎo! qù nǎr?"],["去中心酒店，谢谢。我很着急。","qù Zhōngxīn jiǔdiàn, xièxie. wǒ hěn zháojí."],["去中心酒店，谢谢。大概多少钱？","qù Zhōngxīn jiǔdiàn, xièxie. dàgài duōshao qián?"],["晚安，再见。","wǎn'ān, zàijiàn."],
   ["市中心很堵车。","shì zhōngxīn hěn dǔchē."],["可以走高速吗？那样快一点儿。","kěyǐ zǒu gāosù ma? nàyàng kuài yìdiǎnr."],["请打表，好吗？","qǐng dǎ biǎo, hǎo ma?"],["是的，我很喜欢市中心。","shì de, wǒ hěn xǐhuan shì zhōngxīn."],
   ["到了。五十块。","dào le. wǔshí kuài."],["给您。不用找了，谢谢！","gěi nín. búyòng zhǎo le, xièxie!"],["给您，正好五十。谢谢。","gěi nín, zhènghǎo wǔshí. xièxie."],["现在三点。","xiànzài sān diǎn."],
   ["十五分钟就到了！慢走。","shíwǔ fēnzhōng jiù dào le! màn zǒu.","¡Llegamos en solo quince minutos! Que le vaya bien."],["打表的价格很公道。一路顺风！","dǎ biǎo de jiàgé hěn gōngdao. yílù shùnfēng!","Con el taxímetro, el precio es justo. ¡Buen viaje!"]],
  rest:[["欢迎光临！几位？","huānyíng guānglín! jǐ wèi?"],["一位，谢谢。","yí wèi, xièxie."],["一位。可以坐窗边吗？","yí wèi. kěyǐ zuò chuāng biān ma?"],["我有一个姐姐。","wǒ yǒu yí ge jiějie."],
   ["这是菜单。您要点什么？","zhè shì càidān. nín yào diǎn shénme?"],["您推荐什么？","nín tuījiàn shénme?"],["一碗汤，谢谢。清淡一点儿的。","yì wǎn tāng, xièxie. qīngdàn yìdiǎnr de."],["买单，谢谢。","mǎidān, xièxie."],
   ["喝点儿什么？","hē diǎnr shénme?"],["听您的。我想尝尝地道的！","tīng nín de. wǒ xiǎng chángchang dìdao de!"],["只要水，谢谢。","zhǐ yào shuǐ, xièxie."],["我很累。","wǒ hěn lèi."],
   ["这是我们的招牌菜，北京烤鸭！请慢用。","zhè shì wǒmen de zhāopáicài, Běijīng kǎoyā! qǐng màn yòng.","¡Este es el plato de la casa, pato laqueado de Pekín! Buen provecho."],["您的汤和水。请慢用！","nín de tāng hé shuǐ. qǐng màn yòng!","Su sopa y su agua. ¡Buen provecho!"]],
  ropa:[["下午好！需要帮忙吗？","xiàwǔ hǎo! xūyào bāngmáng ma?"],["是的，我想买一件蓝色的衬衫。","shì de, wǒ xiǎng mǎi yí jiàn lánsè de chènshān."],["是的，我想买一件便宜的衬衫。","shì de, wǒ xiǎng mǎi yí jiàn piányi de chènshān."],["不用，谢谢。我在找出租车。","búyòng, xièxie. wǒ zài zhǎo chūzūchē."],
   ["这几件都不错。您穿多大号？","zhè jǐ jiàn dōu búcuò. nín chuān duō dà hào?"],["中号。可以试试吗？","zhōnghào. kěyǐ shìshi ma?"],["中号。多少钱？","zhōnghào. duōshao qián?"],["我二十岁。","wǒ èrshí suì."],
   ["您穿很好看。两百块。","nín chuān hěn hǎokàn. liǎng bǎi kuài."],["我很喜欢！我买了。","wǒ hěn xǐhuan! wǒ mǎi le."],["有点儿贵。能便宜一点儿吗？","yǒudiǎnr guì. néng piányi yìdiǎnr ma?"],["我想要衬衫。","wǒ xiǎng yào chènshān."],
   ["太好了！蓝色的，大小正合适。","tài hǎo le! lánsè de, dàxiǎo zhèng héshì.","¡Qué bien! Azul y justo de su talla."],["好吧，一百六十块给您。","hǎo ba, yìbǎi liùshí kuài gěi nín.","Está bien, se la dejo en ciento sesenta yuanes."]],
  farm:[["早上好。您哪儿不舒服？","zǎoshang hǎo. nín nǎr bù shūfu?"],["我头疼，还发烧。","wǒ tóu téng, hái fāshāo."],["我咳嗽得很厉害。","wǒ késou de hěn lìhai."],["我很好，谢谢。","wǒ hěn hǎo, xièxie."],
   ["多长时间了？","duō cháng shíjiān le?"],["从昨天开始。","cóng zuótiān kāishǐ."],["两天了。","liǎng tiān le."],["明天。","míngtiān."],
   ["您对什么药过敏吗？","nín duì shénme yào guòmǐn ma?"],["不过敏。请给我一些药片。","bú guòmǐn. qǐng gěi wǒ yìxiē yàopiàn."],["不过敏。有止咳糖浆吗？","bú guòmǐn. yǒu zhǐké tángjiāng ma?"],["对，我很喜欢。","duì, wǒ hěn xǐhuan."],
   ["每八个小时吃一片。祝您早日康复！","měi bā ge xiǎoshí chī yí piàn. zhù nín zǎorì kāngfù!","Tome una pastilla cada ocho horas. ¡Que se mejore pronto!"],["一天三次，每次一勺。祝您早日康复！","yì tiān sān cì, měi cì yì sháo. zhù nín zǎorì kāngfù!","Tres veces al día, una cucharada cada vez. ¡Que se mejore pronto!"]]}
};
J.MT=MT;J.ML=ML;
const fill=(s,v)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>v&&v[k]!=null?v[k]:m);
/* arma la misión del idioma actual */
function mis(l,id){const T=MT.find(m=>m.id===id),D=ML[l];if(!T||!D||!D[id])return null;const A=D[id],v=D.v;
  const turns=T.turns.map((tu,i)=>{const b=i*4;return {npc:[A[b][0],A[b][1],fill(tu.es,v)],o:tu.o.map((o,j)=>({k:o[0],t:A[b+1+j][0],r:A[b+1+j][1],es:fill(o[1],v),n:o[2]||""}))}});
  const e=A.slice(12,14);
  return {id,T,l,turns,set:D.set[id],ends:{a:{t:e[0][0],r:e[0][1],es:e[0][2],h:T.ends.a[0],d:T.ends.a[1]},b:{t:e[1][0],r:e[1][1],es:e[1][2],h:T.ends.b[0],d:T.ends.b[1]}}}}
J.mis=mis;
const MS=()=>{S.hjm=S.hjm||{};return S.hjm[S.lang]=S.hjm[S.lang]||{}};
function misList(){const l=S.lang,M=MS(),U=UN(l);J.st={g:"mislist"};
  const tot=MT.length*2,got=MT.reduce((s,m)=>s+((M[m.id]&&M[m.id].a)?1:0)+((M[m.id]&&M[m.id].b)?1:0),0);
  shell("Misiones de escena",`<div class="gm-hero"><span class="gm-mz">${face("Taxista")}</span><p>Estás en la escena y tú decides qué decir. Cada misión tiene dos formas de ganar. Llevas ${got} de ${tot} finales.</p></div>
    <div class="hj-bl">${MT.map(m=>{const r=M[m.id]||{},n=(r.a?1:0)+(r.b?1:0),ui=m.u[l],u=U[ui];return `<button class="hj-bli" data-hj="mis" data-id="${m.id}"><span class="hj-bf sm">${face(m.npc)}</span><span><b>${E_(m.t)}</b><small>${E_(ML[l].set[m.id])}${u?` Va con la unidad ${ui+1}.`:""}</small></span><em class="${n===2?"hj-cr":"hj-go"}">${n===2?CROWN:`${n}/2`}</em></button>`}).join("")}</div>`,null)}
function misStart(id){const m=mis(S.lang,id);if(!m)return;J.st={g:"mis",m,i:0,pat:3,tags:[],log:[],hint:false,ord:null,lock:false,stage:"intro"};misDraw();logE("hj_mis",{id,ev:"ini"})}
function bubble(l,who,t,r,es,mine){return `<div class="hj-dl${mine?" me":""}">${mine?"":`<span class="hj-bf sm">${face(who)}</span>`}<div class="hj-bub"><small>${E_(who)}</small><button class="hj-say" data-hj="say" data-t="${E_(t)}">${TX(l,t)}</button>${romOn()&&r?`<em>${E_(r)}</em>`:""}${es?`<span class="hj-es2">${E_(es)}</span>`:""}</div>${mine?`<span class="hj-bf sm">${face(who)}</span>`:""}</div>`}
function misDraw(fb){const st=J.st;if(!st||st.g!=="mis")return;const m=st.m,l=m.l,T=m.T;
  if(st.stage==="intro"){const r=MS()[m.id]||{};
    shell(T.t,`<div class="hj-bi"><span class="hj-bf hj-big">${face(T.npc)}</span><p class="hj-set">${E_(m.set)}</p><p><b>Tu meta:</b> ${E_(T.goal)} Hay dos formas de ganar: ${E_(T.ways[0])} o ${E_(T.ways[1])}. Si dices algo que no va, se le acaba un poco la paciencia a quien te atiende.</p>
      ${r.a||r.b?`<p class="hj-won">${CROWN}<span>${r.a&&r.b?"Ya encontraste los dos finales.":`Ya ganaste ${r.a?`«${E_(m.ends.a.h)}»`:`«${E_(m.ends.b.h)}»`}. Busca el otro.`}</span></p>`:""}</div>
      <div class="hj-rb"><button class="btn" data-hj="mgo">Empezar</button></div>`,"mislist");return}
  const tu=m.turns[st.i];if(!st.ord)st.ord=shuf(tu.o.map((o,j)=>j));
  const pat=`<span class="hj-pat" aria-label="Paciencia">${[0,1,2].map(i=>`<i class="${i<st.pat?"on":""}"></i>`).join("")}</span>`;
  const hist=st.log.map(x=>x).join("");
  const opts=st.ord.map(j=>{const o=tu.o[j];return `<button class="hj-mo" data-hj="mopt" data-j="${j}" ${st.lock?"disabled":""}>${TX(l,o.t)}${(romOn()||st.hint)&&o.r?`<em>${E_(o.r)}</em>`:""}${st.hint?`<span class="hj-es2">${E_(o.es)}</span>`:""}</button>`}).join("");
  shell(T.t,`<div class="hj-mh"><span>Paso ${st.i+1} de ${m.turns.length}</span>${pat}</div><div class="hj-chat">${hist}${bubble(l,T.npc,tu.npc[0],tu.npc[1],tu.npc[2])}</div>
    ${fb||""}<p class="hj-q">¿Qué le dices?</p><div class="hj-mopts">${opts}</div>
    ${st.hint?"":`<button class="hj-lnk" data-hj="mhint">Ver qué significa cada opción</button>`}`,"mislist");
  if(!fb&&!st.said){st.said=1;say(tu.npc[0])}
  try{const c=J.el.querySelector(".hj-chat");c&&c.lastElementChild&&c.lastElementChild.scrollIntoView&&c.lastElementChild.scrollIntoView({block:"nearest"})}catch(_){}}
function misPick(j){const st=J.st;if(!st||st.g!=="mis"||st.lock)return;const m=st.m,l=m.l,T=m.T,tu=m.turns[st.i],o=tu.o[j];if(!o)return;
  if(o.k==="x"){st.pat--;fx("no");
    if(st.pat<=0){logE("hj_mis",{id:m.id,ev:"pierde"});J.st={g:"misend",m};
      shell(T.t,`<div class="hj-bi"><span class="hj-bf hj-big">${face(T.npc)}</span><p>Se acabó la paciencia esta vez. ${E_(o.n)}</p></div><div class="hj-rb"><button class="btn" data-hj="mis" data-id="${m.id}">Intentar otra vez</button><button class="btn sec" data-hj="mislist">Otras misiones</button></div>`,"mislist");return}
    misDraw(`<div class="hj-fb no"><b>Mejor no.</b><span>${E_(o.n)}</span></div>`);
    try{if(window.gsap)gsap.fromTo(J.el.querySelector(".hj-mopts"),{x:-10},{x:0,duration:.45,ease:"elastic.out(1,.25)"})}catch(_){}
    return}
  fx("ok");st.tags.push(o.k);say(o.t);
  st.log.push(bubble(l,T.npc,tu.npc[0],tu.npc[1],tu.npc[2])+bubble(l,T.me,o.t,o.r,o.es,true));
  st.i++;st.ord=null;st.said=0;st.hint=false;
  if(st.i>=m.turns.length){st.lock=true;setTimeout(()=>misEnd(),900);misDrawDone();return}
  setTimeout(()=>{if(J.st===st)misDraw()},700);st.lock=true;setTimeout(()=>{st.lock=false},700)}
function misDrawDone(){const st=J.st,m=st.m;shell(m.T.t,`<div class="hj-chat">${st.log.join("")}</div>`,"mislist")}
function misEnd(){const st=J.st;if(!st||st.g!=="mis")return;const m=st.m,l=m.l,T=m.T;
  const a=st.tags.filter(k=>k==="a").length,b=st.tags.filter(k=>k==="b").length;
  let w=a>b?"a":b>a?"b":(st.tags.filter(k=>k!=="n").pop()||"a");const E=m.ends[w],M=MS(),r=M[m.id]=M[m.id]||{};const nw=!r[w];r[w]=1;r.t=Date.now();sv();
  xp(nw?15:5);if(nw)party();fx("win");logE("hj_mis",{id:m.id,ev:"gana",f:w,p:st.pat});
  const other=w==="a"?"b":"a",both=r.a&&r.b;J.st={g:"misend",m};
  shell(T.t,`<div class="hj-chat">${st.log.join("")}${bubble(l,T.npc,E.t,E.r,E.es)}</div>
    <div class="hj-end"><p class="hj-won">${CROWN}<span><b>${E_(E.h)}.</b> ${E_(E.d)}</span></p>
    <p>${both?"Ya tienes los dos finales de esta misión.":`Hay otra forma de ganar: ${E_(T.ways[other==="a"?0:1])}. Prueba otras respuestas.`}</p></div>
    <div class="hj-rb">${both?"":`<button class="btn" data-hj="mis" data-id="${m.id}">Buscar el otro final</button>`}<button class="btn${both?"":" sec"}" data-hj="mislist">Otras misiones</button></div>`,"mislist");
  try{const c=J.el.querySelector(".hj-chat");c&&c.lastElementChild&&c.lastElementChild.scrollIntoView&&c.lastElementChild.scrollIntoView({block:"nearest"})}catch(_){}
  setTimeout(()=>say(E.t),300)}

/* ======================= entradas ======================= */
const IC_M='<path d="M4 17V9a3 3 0 013-3h10a3 3 0 013 3v8"/><path d="M2 17h20M7 17v2M17 17v2"/><circle cx="8.5" cy="11.5" r="1"/><circle cx="15.5" cy="11.5" r="1"/>';
const IC_B='<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>';
J.hubEnd=function(){const l=S.lang,M=MS(),G=gate(),p=prog(l),U=UN(l);
  const got=MT.reduce((s,m)=>s+((M[m.id]&&M[m.id].a)?1:0)+((M[m.id]&&M[m.id].b)?1:0),0);
  const done=U.map((u,i)=>i).filter(i=>p[i]&&p[i].done&&!U[i].read).length,cr=Object.keys(G).filter(k=>G[k]&&G[k].w).length;
  return `<button class="gm-tile hj-tile" data-hj="mislist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC_M}</svg><span><b>Misiones de escena</b><small>Taxi, restaurante, tienda y farmacia. Escoges qué decir y hay dos formas de ganar.</small></span>${got?`<em>${got} de ${MT.length*2}</em>`:""}</button>
  <button class="gm-tile hj-tile" data-hj="bosslist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC_B}</svg><span><b>Jefes de unidad</b><small>Un reto por cada unidad que terminas, con todo lo que viste en ella.</small></span>${done?`<em>${cr} ${cr===1?"corona":"coronas"}</em>`:""}</button>`};

/* mapa: corona en las unidades con jefe vencido y botón «Reto del jefe» en la hoja de la unidad */
function decorate(){try{const l=S.lang;if(!has(l))return;const G=gate(),p=prog(l);
  document.querySelectorAll(".nm-n[data-i]").forEach(n=>{const i=+n.dataset.i,w=G[i]&&G[i].w;const c=n.querySelector(".hj-ncr");
    if(w&&!c)n.insertAdjacentHTML("beforeend",`<i class="hj-ncr">${CROWN}</i>`);else if(!w&&c)c.remove()});
  const go=document.querySelector('.nm-sh [data-nm="go"][data-i]');
  if(go&&!go.parentNode.querySelector(".hj-shb")){const i=+go.dataset.i;if(p[i]&&p[i].done&&bossOK(l,i)){const w=G[i]&&G[i].w;
    go.insertAdjacentHTML("afterend",`<button class="nm-big hj-shb" data-hj="boss" data-i="${i}">${w?"Pelear otra vez con el jefe":"Reto del jefe"}</button>`)}}}catch(_){}}
let dq=0;try{new MutationObserver(()=>{if(dq)return;dq=1;setTimeout(()=>{dq=0;decorate()},120)}).observe(document.body,{childList:true,subtree:true})}catch(_){}

/* ======================= eventos ======================= */
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-hj]");if(!b)return;e.preventDefault();e.stopPropagation();
  const a=b.dataset.hj,st=J.st;
  if(a==="x")return closeAll();
  if(a==="say")return say(b.dataset.t);
  if(a==="mislist")return misList();
  if(a==="bosslist")return bossList();
  if(a==="mis")return misStart(b.dataset.id);
  if(a==="mgo"){if(st&&st.g==="mis"){st.stage="play";misDraw()}return}
  if(a==="mopt")return misPick(+b.dataset.j);
  if(a==="mhint"){if(st&&st.g==="mis"){st.hint=true;misDraw()}return}
  if(a==="boss"){const i=+b.dataset.i;if(b.classList.contains("hj-shb")){const cl=document.querySelector('[data-nm="close"]');try{cl&&cl.click()}catch(_){}}return bossIntro(i,false)}
  if(a==="bfight")return bossStart(+b.dataset.i,!!(st&&st.gated));
  if(a==="bstudy"){const i=+b.dataset.i;closeAll();try{(J._sl||startLesson)(i)}catch(_){}try{render()}catch(_){}return}
  if(a==="bskip"){const i=+b.dataset.i;const G=gate();G[i]=Object.assign({},G[i]||{},{s:1,t:Date.now()});sv();logE("hj_boss",{u:i,ev:"salta"});closeAll();try{(J._sl||startLesson)(i+1)}catch(_){}try{render()}catch(_){}return}
  if(a==="bcont"){const i=+b.dataset.i;closeAll();try{(J._sl||startLesson)(i)}catch(_){}try{render()}catch(_){}return}
  if(!st||st.g!=="boss")return;
  if(a==="bopt")return bossAnswer(+b.dataset.j);
  if(a==="bnext"){st.wait=false;if(st.hearts<=0)return bossEnd(false);return bossDraw()}
  if(a==="btile"){if(st.wait)return;const j=+b.dataset.j;if(!st.pick.includes(j)){st.pick.push(j);fx("tile")}return bossDraw()}
  if(a==="bundo"){if(st.wait)return;st.pick.splice(+b.dataset.j,1);fx("undo");return bossDraw()}
  if(a==="bcheck")return bossOrd();
},true);
document.addEventListener("keydown",e=>{if(J.el&&e.key==="Escape"){e.stopPropagation();closeAll()}},true);

/* ======================= estilos (tema claro) ======================= */
const css=`
.gm.hj{z-index:90}
.hj-mode{display:flex;gap:6px;background:#EEF1F7;border-radius:14px;padding:4px}
.hj-mode button{flex:1;border:0;background:none;border-radius:11px;padding:9px 8px;font:700 14px var(--f,inherit);color:var(--ink2,#4B5167)}
.hj-mode button.on{background:#fff;color:var(--ink,#1C2033);box-shadow:0 1px 4px rgba(28,32,51,.12)}
.hj-bf{display:block;width:56px;height:56px;flex:none;border-radius:50%;background:#EEF2FD;overflow:hidden}
.hj-bf svg{width:100%;height:100%;display:block}.hj-bf.sm{width:40px;height:40px}.hj-bf.hj-big{width:104px;height:104px;margin:4px auto 0}
.hj-bf.won{box-shadow:0 0 0 4px #FFE08A}
.hj-bi{background:#fff;border:1px solid var(--ol,#E3E6EE);border-radius:20px;box-shadow:var(--e1);padding:16px;display:flex;flex-direction:column;gap:8px;text-align:center}
.hj-bi p{margin:0;font-size:15.5px;line-height:1.45;color:var(--ink,#1C2033)}.hj-bn{font:800 20px var(--fh,inherit)}.hj-bi>small{color:var(--ink2,#4B5167);margin-top:-6px}
.hj-set{color:var(--ink2,#4B5167)!important;font-style:italic}
.hj-won{display:flex;gap:8px;align-items:center;justify-content:center;text-align:left;background:#FFF7DE;border-radius:14px;padding:8px 12px}
.hj-won svg{width:26px;height:26px;flex:none}
.hj-rb{display:flex;flex-direction:column;gap:10px}
.hj-lnk{border:0;background:none;color:var(--acc,#2457D6);font-weight:700;font-size:14.5px;padding:8px;text-decoration:underline;text-underline-offset:3px}
.hj-bh{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--ol,#E3E6EE);border-radius:18px;padding:8px 12px;box-shadow:var(--e1)}
.hj-bm{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}.hj-bm b{font-size:15px}
.hj-hp{display:flex;gap:3px}.hj-hp i{flex:1;height:8px;border-radius:4px;background:#E6E9F0}.hj-hp i.on{background:linear-gradient(90deg,#F48A5C,#E5484D)}
.hj-hts{display:flex;gap:2px}.hj-ht{width:22px;height:22px;fill:#E5484D}.hj-ht.off{fill:#DADDE5}
.hj-card{background:#fff;border:1px solid var(--ol,#E3E6EE);border-radius:20px;box-shadow:var(--e1);padding:16px;display:flex;flex-direction:column;gap:12px}
.hj-q{margin:0;font-weight:800;font-size:15px;color:var(--ink2,#4B5167)}.hj-qq{margin:0;font-size:17px;line-height:1.4}
.hj-es{margin:0;color:var(--ink2,#4B5167)}
.hj-word{border:0;background:#F4F6FB;border-radius:16px;padding:14px;font-size:30px;font-weight:700;color:var(--ink,#1C2033);display:flex;flex-direction:column;align-items:center;gap:2px}
.hj-word small{font-size:14px;font-weight:600;color:var(--ink2,#4B5167)}
.hj-opts,.hj-mopts{display:flex;flex-direction:column;gap:9px}
.hj-o,.hj-mo{text-align:left;background:#fff;border:1.5px solid #DCE0EA;border-radius:14px;padding:12px 14px;font-size:16.5px;color:var(--ink,#1C2033);display:flex;flex-direction:column;gap:2px}
.hj-o:active,.hj-mo:active{background:#F1F4FB}.hj-o .ar,.hj-mo .ar,.hj-tk .ar{font-size:1.25em}
.hj-mo em,.hj-bub em{font-style:normal;font-size:13.5px;color:var(--ink2,#4B5167)}
.hj-es2{display:block;font-size:13.5px;color:#6B7385}
.hj-ans{min-height:52px;display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-radius:14px;background:#F4F6FB}
.hj-ph{color:#7D859A;font-size:14px;align-self:center}
.hj-bank{display:flex;flex-wrap:wrap;gap:7px}
.hj-tk{border:1.5px solid #DCE0EA;background:#fff;border-radius:12px;padding:8px 12px;font-size:17px;color:var(--ink,#1C2033)}
.hj-tk:disabled{opacity:.25}.hj-tk.on{border-color:var(--acc,#2457D6);background:#EEF2FD}
.hj-fb{border-radius:16px;padding:10px 14px;display:flex;flex-direction:column;gap:4px;font-size:15px}
.hj-fb.ok{background:#E7F7EE;color:#14663F}.hj-fb.no{background:#FFF1EE;color:#8A2B21}.hj-fb .btn{align-self:flex-start;margin-top:4px}
.hj-dl{display:flex;gap:8px;align-items:flex-end}.hj-dl.me{justify-content:flex-end}
.hj-bub{background:#fff;border:1px solid var(--ol,#E3E6EE);border-radius:16px 16px 16px 4px;padding:9px 12px;max-width:78%;display:flex;flex-direction:column;gap:2px;box-shadow:0 1px 3px rgba(28,32,51,.06)}
.hj-dl.me .hj-bub{background:#EEF2FD;border-color:#D5DEF8;border-radius:16px 16px 4px 16px}
.hj-bub small{font-weight:700;color:#6B7385;font-size:12px}
.hj-say{border:0;background:none;padding:0;text-align:inherit;font-size:17px;color:var(--ink,#1C2033)}
.hj-chat{display:flex;flex-direction:column;gap:10px}
.hj-mh{display:flex;justify-content:space-between;align-items:center;font-weight:700;color:var(--ink2,#4B5167);font-size:14px}
.hj-pat{display:flex;gap:4px}.hj-pat i{width:22px;height:8px;border-radius:4px;background:#E6E9F0}.hj-pat i.on{background:#34C38F}
.hj-end{background:#fff;border:1px solid var(--ol,#E3E6EE);border-radius:18px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}.hj-end p{margin:0;line-height:1.45}
.hj-bl{display:flex;flex-direction:column;gap:9px}
.hj-bli{display:flex;align-items:center;gap:12px;text-align:left;background:#fff;border:1px solid var(--ol,#E3E6EE);border-radius:18px;box-shadow:var(--e1);padding:10px 12px;color:var(--ink,#1C2033)}
.hj-bli>span:nth-child(2){flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.hj-bli b{font-size:16px}.hj-bli small{color:var(--ink2,#4B5167);font-size:13px;line-height:1.35}
.hj-bli em{font-style:normal;flex:none}.hj-go{background:#EEF2FD;color:var(--acc,#2457D6);font-weight:800;font-size:13px;border-radius:10px;padding:5px 9px}
.hj-cr svg{width:28px;height:28px;display:block}
.nm-n{position:relative}.hj-ncr{position:absolute;top:-10px;right:-8px;width:22px;height:22px;pointer-events:none}.hj-ncr svg{width:100%;height:100%;display:block}
.nm-big.hj-shb{margin-top:8px;background:#fff!important;color:var(--ink,#1C2033)!important;border:1.5px solid #DCE0EA!important}
`;
try{const s=document.createElement("style");s.id="hj-css";s.textContent=css;document.head.appendChild(s)}catch(_){}
})();
