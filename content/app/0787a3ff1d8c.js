/* ================= PEDAGOGÍA: recordar más que exponer, repaso que consolida, dominio real =================
   Este archivo solo reasigna funciones existentes y reutiliza los tipos de paso que ya existen
   (card, match, teach, check, scene, sceneq, order, listen, mc, type). No agrega plantillas.
   Las plantillas (app.html) leen lessonProgress(), lesson.verdict, PED.MASTERY, lesson.warm y lesson.review: aquí no se toca el HTML pintado. */
const PED={warm:true,MASTERY:{first:.8,topic:.5},WARM_N:3,REVIEW_N:15,DAY:864e5};
const PED_PUNCT=/[.,!?¿¡؟،。，！？…:;«»"]/g;

/* ---------- 1. migración: el árabe tiene ahora 5 unidades de lectura (antes 4) ---------- */
function pedShift(d){if(!isObj(d))return;
  const sh=i=>i>=4?i+1:i;
  if(isObj(d.prog)&&isObj(d.prog.ar)){const P=d.prog.ar,n={};for(const k in P){const i=+k;if(Number.isInteger(i))n[sh(i)]=P[k]}d.prog.ar=n}
  for(const f of ["cur","tutor"])if(isObj(d[f])&&isObj(d[f].ar)&&Number.isInteger(d[f].ar.u))d[f].ar.u=sh(d[f].ar.u);
  for(const f of ["docs","lib"]){const o=d[f];if(!isObj(o))continue;const n={};for(const k in o){const m=/^ar(\d+)$/.exec(k);n[m?"ar"+sh(+m[1]):k]=o[k]}d[f]=n}
}
(function pedMigrate(){
  if((S.curV||0)>=4)return;
  let stored=0;try{const r=JSON.parse(localStorage.getItem(KEY));stored=r&&r.curV||0}catch(e){window.__hc&&__hc(e)}
  /* curV 3 guardado = progreso con 4 unidades de lectura: se recorre. Si era menor, migrateRead ya lo acomodó con las 5. */
  if(stored===3){pedShift(S);if(S.drive){const t={docs:S.drive.docs,lib:S.drive.lib};pedShift(t);S.drive.docs=t.docs||S.drive.docs;if(t.lib)S.drive.lib=t.lib}}
  S.curV=4;save();
})();
if(typeof mergeRemote==="function"){const _mrP=mergeRemote;mergeRemote=function(r){
  if(r&&(r.curV||0)===3&&isObj(r.data)){pedShift(r.data);r.curV=4}return _mrP(r)}}

/* ---------- 2. frases de producción a partir de los ejemplos de gramática ---------- */
let ZHDICT=null;
function zhDict(){if(ZHDICT)return ZHDICT;ZHDICT=new Set(["卡洛斯","安娜","墨西哥","北京","上海","中国","西班牙","美国","王明","李华"]);
  HARF.zh.units.forEach(u=>{(u._ns!=null?u.s.slice(0,u._ns):u.s).forEach(s=>toks(s[0]).forEach(t=>ZHDICT.add(t)));u.v.forEach(w=>String(w[0]).split(/[\s\/]+/).forEach(t=>t&&ZHDICT.add(t)))});return ZHDICT}
function zhSeg(t){const D=zhDict(),a=Array.from(t.replace(PED_PUNCT,"").replace(/\s+/g,"")),out=[];
  for(let i=0;i<a.length;){let k=Math.min(4,a.length-i);for(;k>1;k--)if(D.has(a.slice(i,i+k).join("")))break;out.push(a.slice(i,i+k).join(""));i+=k}return out}
/* Se agregan al final de u.s (después de las frases originales) y se anota de qué tema vienen en u._gx */
function ensureGx(u,lang){
  if(!u||u._gx||u.read)return;lang=lang||S.lang;u._ns=u.s.length;u._gx=[];
  const key=x=>toks(x).map(t=>t.replace(PED_PUNCT,"").toLocaleLowerCase(lang==="tr"?"tr":"en")).join(" ");
  const have=new Map(u.s.map((s,i)=>[key(s[0]),i]));
  (u.g||[]).forEach((g,gi)=>(g.ex||[]).forEach(e=>{
    if(!Array.isArray(e)||!e[0]||/\s[·→=+|]\s/.test(e[0]))return; /* «kır · kir» compara dos palabras: no es una frase para ordenar */
    const tk=lang==="zh"?zhSeg(String(e[0])):String(e[0]).replace(PED_PUNCT," ").split(/\s+/).filter(Boolean);
    if(tk.length<2||tk.length>9)return;const t=tk.join(" "),k=key(t);
    if(have.has(k)){u._gx.push({gi,si:have.get(k)});return}
    u.s.push([t,String(e[1]||"").replace(/[.?!。？！؟]+$/,""),String(e[2]||"")]);const si=u.s.length-1;have.set(k,si);u._gx.push({gi,si})}));
}
for(const l in HARF)HARF[l].units.forEach(u=>ensureGx(u,l));

/* ---------- 3. lección: presentar → reconocer → recordar, en bloques de 4 ---------- */
function blocksOf(n){const b=[];for(let i=0;i<n;i+=4)b.push(range(n).slice(i,i+4));if(b.length>1&&b[b.length-1].length<2)b[b.length-2].push(...b.pop());return b}
function buildRecall(ui,u,part){
  const l=L(),tts=hasVoice(l.tts),nv=u.v.length,st=[{k:"intro"}],zh=S.lang==="zh",ar=S.lang==="ar";
  const prod=(vi,k)=>l.typing&&k%2===0&&canTypeW(u.v[vi])?{k:"type",vi}:{k:"mc",vi,type:"word",opts:vOpts(u.v,vi,false)};
  const B=blocksOf(nv),cut=Math.ceil(B.length/2);
  const useParts=part!=null&&nv>=8&&B.length>=2;
  const wordsBlocks=!useParts?B:part===0?B.slice(0,cut):part===1?B.slice(cut):[];
  const gis=!useParts?u.g.map((g,i)=>i):part===0?[]:part===1?(u.g.length?[0]:[]):u.g.map((g,i)=>i).slice(1);
  wordsBlocks.forEach((b)=>{const bi=B.indexOf(b);
    b.forEach((i,k)=>st.push({k:"card",i,blk:bi+1,pos:k+1,tot:b.length,blocks:B.length}));
    if(b.length>=2)st.push(mkMatch(b));
    shuffle(b).forEach((vi,k)=>st.push(prod(vi,k)));
  });
  /* parte 2: recuperar 2 palabras de la parte 1 antes de lo nuevo */
  if(S.mode==="normal"&&!zh){shuffle([].concat(...wordsBlocks)).filter(vi=>spellOk(u.v[vi])).slice(0,3).forEach(vi=>st.push(mkSpell(u,vi)))}
  if(useParts&&part===1){const old=[].concat(...B.slice(0,cut));shuffle(old).slice(0,2).forEach((vi,k)=>st.splice(1,0,k===0&&S.mode==="normal"&&spellOk(u.v[vi])?mkSpell(u,vi):k===0&&l.typing&&canTypeW(u.v[vi])?{k:"type",vi}:{k:"mc",vi,type:"meaning",opts:vOpts(u.v,vi,false)}))}
  gis.forEach(gi=>{const g=u.g[gi];st.push({k:"teach",gi});
    g.q.forEach((q,qi)=>st.push({k:"check",gi,qi,perm:shuffle(range(q.o.length))}));
    let gx=shuffle((u._gx||[]).filter(x=>x.gi===gi).map(x=>x.si)).slice(0,2);
    if(!gx.length){const ns=u._ns!=null?u._ns:u.s.length;if(ns)gx=[Math.random()*ns|0]}
    gx.forEach(si=>{const o=mkOrder(u,si,"order");o.g=gi;st.push(o)})});
  const ns=u._ns!=null?u._ns:u.s.length,ss=shuffle(range(ns));
  if(!useParts||part===2){
    const nl=u.d.l.length,q2=shuffle(range(nl)).slice(0,2);
    st.push({k:"scene",aud:tts});q2.forEach(li=>{const o=mkSceneQ(u.d.l,li);o.aud=tts;st.push(o)});
    if(tts)st.push({k:"scene",again:true});
    const pr=[];
    ss.slice(0,1).forEach(si=>pr.push(mkOrder(u,si,"order")));
    ss.slice(1,2).forEach(si=>pr.push(!ar&&S.mode==="reto"?{k:"typeS",si}:mkOrder(u,si,"order")));
    ss.slice(2,3).forEach(si=>pr.push(mkOrder(u,si,tts?"listen":"order")));
    shuffle(range(nv)).slice(0,2).forEach((vi,k)=>pr.push({k:"mc",vi,type:tts&&k===0?"listen":"meaning",opts:vOpts(u.v,vi,false)}));
    if(zh)toneSteps(u,2).forEach(x=>pr.push(x));
    st.push(...shuffle(pr));
    if(tts)ss.slice(3,5).forEach(si=>st.push({k:"say",si}));
  }else if(part===1){
    if(zh)toneSteps(u,1).forEach(x=>st.push(x));
    if(tts)ss.slice(0,1).forEach(si=>st.push({k:"say",si}));
  }else if(part===0&&zh)toneSteps(u,1).forEach(x=>st.push(x));
  st.push({k:"wrap"});
  const les={lang:S.lang,u:ui,steps:st,i:0,res:{},ans:null,x:{}};
  if(useParts){les.part=part;les.gis=gis;
    const w=[].concat(...wordsBlocks),gn=gis.map(g=>"«"+u.g[g].h+"»").join(" y ");
    les.plan=part===0?[["w",`<b>${w.length} palabras nuevas</b> con audio, y las escribes`]]
      :part===1?[["w",`<b>${w.length} palabras nuevas</b> y repaso de la parte 1`],["g",`<b>Gramática:</b> ${esc(gn)}`],["p","<b>Hablar:</b> una frase en voz alta"]]
      :[gn?["g",`<b>Gramática:</b> ${esc(gn)}`]:null,["d",`<b>Diálogo:</b> primero solo escuchas, luego lo lees`],["p","<b>Práctica:</b> escribir una frase completa y decir dos en voz alta"]].filter(Boolean)}
  return les;
}
const _blP=buildLesson;
buildLesson=function(ui,part){const u=L().units[ui];if(!u||u.read)return _blP(ui);ensureGx(u);if(part===undefined)part=nextPart(ui);return buildRecall(ui,u,part)};

/* ---------- 4. contador sin inflarse con los reintentos ---------- */
function lessonProgress(les){les=les||lesson;if(!les)return null;
  const isQ=s=>!s.retry&&s.k!=="intro"&&s.k!=="wrap",st=les.steps,cur=st[les.i]||{};
  const total=st.filter(isQ).length,pos=Math.max(cur.k==="intro"?0:1,st.slice(0,les.i+1).filter(isQ).length);
  const rt=st.filter(s=>s.retry).length,rpos=st.slice(0,les.i+1).filter(s=>s.retry).length;
  return {pos:Math.min(pos,total),total,retry:!!cur.retry,retryPos:rpos,retryTotal:rt,frac:cur.k==="wrap"?1:total?Math.min(pos,total)/total:0}}

/* ---------- 5. reintento 4 pasos después (no al final) y registro de lo recuperado ---------- */
const _ansP=answer;
answer=function(ok,extra){
  const les=lesson,i=les.i,st=les.steps[i],n0=les.steps.length;
  _ansP(ok,extra);
  if(lesson!==les)return;
  if(st.retry){les.rr=les.rr||{};les.rr[st.of]=ok}
  if(les.steps.length>n0){const j=les.steps.length-2,c=les.steps[j];c.of=i;
    const to=Math.min(i+4,les.steps.length-2);if(to<j){les.steps.splice(j,1);les.steps.splice(to,0,c)}
    if(!les.syn)S.cur[S.lang]=les;save()}
};

/* ---------- 6. llaves del repaso: palabras (como antes), frases, gramática y diálogo ---------- */
const gKey=q=>q.q+"¦"+q.o[q.a];
function pedResolve(l,key){const U=HARF[l]&&HARF[l].units;if(!U)return null;
  if(key.startsWith("s:")){const t=key.slice(2);for(let ui=0;ui<U.length;ui++){const si=U[ui].s.findIndex(s=>s[0]===t);if(si>=0)return {t:"s",ui,si}}return null}
  if(key.startsWith("g:")){const t=key.slice(2);for(let ui=0;ui<U.length;ui++)for(let gi=0;gi<U[ui].g.length;gi++){const qi=U[ui].g[gi].q.findIndex(q=>gKey(q)===t);if(qi>=0)return {t:"g",ui,gi,qi}}return null}
  if(key.startsWith("d:")){const t=key.slice(2);for(let ui=0;ui<U.length;ui++){const li=U[ui].d.l.findIndex(x=>x[1]===t);if(li>=0)return {t:"d",ui,li}}return null}
  for(let ui=0;ui<U.length;ui++){const vi=U[ui].v.findIndex(w=>w[0]===key);if(vi>=0)return {t:"w",ui,vi}}return null}
function pedClean(){for(const l in S.srs){const Q=S.srs[l];if(!HARF[l])continue;for(const k in Q)if(/^[sgd]:/.test(k)&&!pedResolve(l,k))delete Q[k]}}
pedClean();

/* ---------- 7. dominio real para aprobar ---------- */
function lessonVerdict(les,score){les=les||lesson;const R=les.res||{},graded=Object.keys(R).length,ok=Object.values(R).filter(Boolean).length;
  if(score==null)score=graded?ok/graded:0;
  const lost=[];Object.entries(R).forEach(([k,v])=>{const st=les.steps[k];if(!v&&st&&st.k!=="match"&&(les.rr||{})[k]!==true)lost.push(+k)});
  const top={};Object.entries(R).forEach(([k,v])=>{const st=les.steps[k];if(st&&st.k==="check"&&!st.again){const t=top[st.gi]=top[st.gi]||[0,0];t[1]++;if(v)t[0]++}});
  const weak=Object.keys(top).filter(g=>top[g][0]/top[g][1]<PED.MASTERY.topic).map(Number);
  const reasons=[];if(score<PED.MASTERY.first)reasons.push(`${Math.round(score*100)}\u00a0% a la primera (se pide ${Math.round(PED.MASTERY.first*100)}\u00a0%)`);
  if(lost.length&&!window.__e9nr)reasons.push(`${lost.length} ejercicio${lost.length===1?"":"s"} sin corregir en su segunda vuelta`);
  const U=LU();if(weak.length&&U)reasons.push("el tema «"+weak.map(g=>U.g[g]&&U.g[g].h).filter(Boolean).join("», «")+"»");
  return {pass:!reasons.length,score,lost,weak,reasons}}

/* ---------- 8. XP: una lección vale como mucho la meta «Constante» (60) ---------- */
function setLessonXP(n){const les=lesson,d=n-(les.xp||0);if(!d){les.xp=n;return}const day=dayStr();
  S.xp=Math.max(0,S.xp+d);if(S.today.d===day)S.today.xp=Math.max(0,S.today.xp+d);S.hist=S.hist||{};S.hist[day]=Math.max(0,(S.hist[day]||0)+d);les.xp=n}

/* ---------- 9. commit: repaso con frases y gramática, dominio y XP ---------- */
function srsPut(Q,k,box,due){Q[k]={box,due}}
const _cmP=commit;
commit=function(score,ok){
  const les=lesson;if(!les||les.pedDone)return _cmP(score,ok);
  const wasDone=!les.syn&&!!(prog(S.lang)[les.u]&&prog(S.lang)[les.u].done),_pp=((prog(S.lang)[les.u]||{}).parts||[]).slice();
  _cmP(score,ok);les.pedDone=true;
  const Q=srs(S.lang),now=Date.now();
  if(les.review||les.warm){
    Object.entries(les.res).forEach(([k,v])=>{const st=les.steps[k];if(!st||!st.key)return;const c=Q[st.key]||{box:1,due:now};
      const box=v?(st.helped?(c.box||1):Math.min((c.box||1)+1,8)):Math.max(1,(c.box||1)-2);srsPut(Q,st.key,box,v?now+GAP[box]*PED.DAY:now+PED.DAY/2)});
    setLessonXP(3*ok);if(les.review){S.done=S.done||{};S.done.review=true}save();return}
  if(les.exam){setLessonXP(Math.round(60*score));save();return}
  if(les.syn){setLessonXP(Math.round(40*score));save();return}
  const u=LU();
  if(les.part==null||les.part===(les.np||3)-1)(u._ns!=null?u.s.slice(0,u._ns):u.s).forEach(s=>{const k="s:"+s[0];if(!Q[k])srsPut(Q,k,1,now+PED.DAY)});
  u.g.forEach((g,gi)=>{if(les.gis&&!les.gis.includes(gi))return;g.q.forEach(q=>{const k="g:"+gKey(q);if(!Q[k])srsPut(Q,k,1,now+PED.DAY)})});
  Object.entries(les.say||{}).forEach(([si,r])=>{if(r<2&&u.s[si])srsPut(Q,"s:"+u.s[si][0],1,now)});
  Object.entries(les.res).forEach(([k,v])=>{if(v)return;const st=les.steps[k];if(!st)return;
    if(st.k==="order"||st.k==="listen"||st.k==="typeS")srsPut(Q,"s:"+u.s[st.si][0],1,now);
    else if(st.k==="check")srsPut(Q,"g:"+gKey(u.g[st.gi].q[st.qi]),1,now);
    else if(st.k==="sceneq")srsPut(Q,"d:"+u.d.l[st.li][1],1,now)});
  const V=lessonVerdict(les,score);les.verdict=V;
  const P=prog(S.lang);if(!P[les.u])P[les.u]={};
  try{if(V.pass)delete P[les.u].why;else{const U_=LU();P[les.u].why={l:V.lost.length,w:V.weak.map(g=>U_&&U_.g[g]&&U_.g[g].h).filter(Boolean)}}}catch(_){window.__hc&&__hc(_)}
  if(les.part!=null){const pp=P[les.u].parts=_pp;if(V.pass)pp[les.part]=true;P[les.u].done=wasDone||[...Array(les.np||3).keys()].every(k=>pp[k])}
  else P[les.u].done=wasDone||V.pass;
  setLessonXP(les.part!=null?Math.round(20*score)+(V.pass?10:0):Math.round(40*score)+(V.pass?20:0));save();
};

/* ---------- 10. sesión de repaso hecha con el motor de lecciones ---------- */
function pedSession(keys,flag){
  const l=S.lang,syn={t:flag==="warm"?"Calentamiento":"Repaso",goal:"",v:[],s:[],g:[],d:{set:"",l:[]},c:"",pr:true},st=[];
  const addV=w=>{let i=syn.v.findIndex(x=>x[0]===w[0]);if(i<0){syn.v.push(w);i=syn.v.length-1}return i};
  const addS=s=>{let i=syn.s.findIndex(x=>x[0]===s[0]);if(i<0){syn.s.push(s);i=syn.s.length-1}return i};
  const addD=x=>{let i=syn.d.l.findIndex(y=>y[1]===x[1]);if(i<0){syn.d.l.push(x);i=syn.d.l.length-1}return i};
  const tts=hasVoice(HARF[l].tts),typing=HARF[l].typing;
  keys.forEach((key,n)=>{const r=pedResolve(l,key);if(!r)return;const u=HARF[l].units[r.ui],c=srs(l)[key]||{box:1};
    if(r.t==="w"){const vi=addV(u.v[r.vi]),opts=vOpts(u.v,r.vi,!!u.read).map(k=>addV(u.v[k]));
      if(typing&&!u.read&&c.box>=3&&canTypeW(u.v[r.vi]))st.push({k:"type",vi,key});
      else st.push({k:"mc",vi,key,type:u.read?(tts?"listen":"word"):(n%2?"meaning":"word"),opts:shuffle(opts)})}
    else if(r.t==="s"){const si=addS(u.s[r.si]);(u._ns!=null?u.s.slice(0,u._ns):u.s).forEach(addS);st.push(l!=="ar"&&c.box>=3&&S.mode==="reto"?{k:"typeS",si,key}:{k:"order",si,key})}
    else if(r.t==="g"){const g=u.g[r.gi];syn.g.push({h:g.h,b:"",q:[g.q[r.qi]]});const gi=syn.g.length-1;st.push({k:"check",gi,qi:0,perm:shuffle(range(g.q[r.qi].o.length)),key})}
    else if(r.t==="d"){u.d.l.forEach(addD);st.push({k:"sceneq",li:addD(u.d.l[r.li]),key,_d:1})}
  });
  /* el banco de fichas y las opciones del diálogo se arman cuando ya están todas las frases y líneas */
  const steps=shuffle(st).map(x=>{if(x.k==="order"){const o=mkOrder(syn,x.si,"order");o.key=x.key;return o}
    if(x._d){const o=mkSceneQ(syn.d.l,x.li);o.key=x.key;return o}return x});
  if(!steps.length)return null;
  const p=prog(l),lastOpen=Math.max(0,harfSig(HARF[l].units,p));
  return {lang:l,u:lastOpen,syn,steps:[...steps,{k:"wrap"}],i:0,res:{},ans:null,x:{},[flag]:true};
}
function pedDue(l){const Q=srs(l),now=Date.now();return Object.keys(Q).filter(k=>Q[k].due<=now&&pedResolve(l,k))}
function pedPick(l,n,pred){const Q=srs(l),now=Date.now();
  const all=Object.keys(Q).filter(k=>{const r=pedResolve(l,k);return r&&(!pred||pred(r))});
  const due=shuffle(all.filter(k=>Q[k].due<=now)),rest=all.filter(k=>Q[k].due>now).sort((a,b)=>(Q[a].box-Q[b].box)||(Q[a].due-Q[b].due));
  return due.concat(rest).slice(0,n)}
function startReview(all){
  const l=S.lang,keys=all?pedPick(l,PED.REVIEW_N):shuffle(pedDue(l)).slice(0,PED.REVIEW_N);
  const les=pedSession(keys,"review");if(!les){toast("No hay tarjetas para repasar.");return}
  stopAuto();lesson=les;tab="path";window.scrollTo(0,0);render();autoAudio();
}
/* calentamiento: 2 a 4 ítems de unidades anteriores ya terminadas antes de una unidad nueva */
function warmFor(ui){
  if(!PED.warm)return null;const l=S.lang,U=HARF[l].units,u=U[ui],p=prog(l);if(!u||u.read)return null;
  const keys=pedPick(l,PED.WARM_N+(pedDue(l).length>6?1:0),r=>r.ui<ui&&p[r.ui]&&p[r.ui].done&&!U[r.ui].read);
  if(keys.length<2)return null;const les=pedSession(keys,"warm");if(!les)return null;les.next=ui;return les}
const _slP=startLesson;
startLesson=function(ui,noWarm){const np=nextPart(ui),w=!noWarm&&(np===0||np==null&&!(prog(S.lang)[ui]&&prog(S.lang)[ui].done))&&warmFor(ui);if(!w)return _slP(ui);stopAuto();lesson=w;window.scrollTo(0,0);render();autoAudio()};

/* ---------- 11. pestaña Repaso: recordar, no autocalificarse ---------- */
renderReview=function(){
  const l=L(),Q=srs(S.lang),keys=Object.keys(Q).filter(k=>pedResolve(S.lang,k)),due=keys.filter(k=>Q[k].due<=Date.now());
  const kind=k=>/^s:/.test(k)?"s":/^g:/.test(k)?"g":/^d:/.test(k)?"d":"w",cnt=t=>due.filter(k=>kind(k)===t).length;
  const counts=[1,2,3,4,5,6].map(b=>keys.filter(k=>Math.min(Q[k].box,6)===b).length);
  const head=`<div class="pagehead"><span class="eyebrow">Repaso espaciado · ${l.name}</span><h2>${due.length?`${due.length} para hoy`:"Todo al día"}</h2>
    <p>Vuelven palabras, frases, preguntas de gramática y líneas de diálogo. Respondes de memoria y la app califica. Cada acierto aleja el siguiente repaso: 1, 2, 4, 8, 16 y 32 días. Si fallas, la tarjeta vuelve en la misma sesión y otra vez mañana.</p>
    <div class="boxes">${counts.map((c,i)=>`<div><b>${c}</b><small>CAJA ${i+1}</small></div>`).join("")}</div></div>`;
  if(!keys.length)return head+`<div class="empty" style="margin-top:16px"><b>Aún no tienes tarjetas</b>Cada palabra que ves y cada cosa que fallas en tu clase entra aquí al momento.<button class="btn" data-tab="path">Ir al curso</button></div>`;
  if(due.length){const parts=[["w","palabra","palabras"],["s","frase","frases"],["g","pregunta de gramática","preguntas de gramática"],["d","línea de diálogo","líneas de diálogo"]].map(([t,a,b])=>{const n=cnt(t);return n?`${n} ${n===1?a:b}`:""}).filter(Boolean).join(" · ");
    const n=Math.min(due.length,PED.REVIEW_N);
    return head+`<div class="empty" style="margin-top:16px"><b>${parts}</b>${due.length>n?`Esta sesión trae ${n}; las demás quedan para la siguiente.`:`Son unos ${Math.max(2,Math.round(n*.3))} minutos.`}<button class="btn" data-act="rvgo">Empezar repaso · ${n}</button></div>`}
  const next=Math.min(...keys.map(k=>Q[k].due)),nd=new Date(next),dd=Math.round((new Date(nd.toDateString())-new Date(new Date().toDateString()))/PED.DAY);
  const when=dd<=0?`hoy a las ${nd.toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"})}`:dd===1?"mañana":`en ${dd} días`;
  return head+`<div class="empty" style="margin-top:16px"><b>Sin tarjetas pendientes</b>Próximo repaso ${when}.<button class="btn ghost" data-act="rvgo" data-all="1">Repasar de todos modos</button></div>`;
};
if(typeof TIPS!=="undefined"&&TIPS.review)TIPS.review=["Cómo funciona el repaso","Aquí vuelven las palabras, frases y preguntas de gramática que ya estudiaste, justo antes de que se te olviden. Respondes de memoria y la app califica. Con 5 minutos al día basta."];

/* ---------- 12. eventos (en captura: antes que el manejador general) ---------- */
document.addEventListener("click",e=>{
  const t=e.target&&e.target.closest&&e.target.closest("button");if(!t)return;const d=t.dataset;
  if(d.act==="rvgo"){e.stopImmediatePropagation();startReview(!!d.all);return}
  if(!lesson)return;
  /* del calentamiento se pasa directo a la lección, sin pantalla de resultados */
  if(lesson.warm&&(d.act==="cont"||d.act==="next")&&lesson.i>=lesson.steps.length-2){e.stopImmediatePropagation();
    const R=lesson.res,g=Object.keys(R).length,ok=Object.values(R).filter(Boolean).length;commit(g?ok/g:0,ok);const nx=lesson.next;lesson=null;_slP(nx);return}
  if(lesson.warm&&d.act==="quit"){e.stopImmediatePropagation();stopAuto();lesson=null;render();return}
  if(lesson.review&&(d.act==="finish"||d.act==="quit")){e.stopImmediatePropagation();stopAuto();lesson=null;review=null;tab="review";render();window.scrollTo(0,0);return}
  if(lesson.review&&d.start!==undefined&&t.closest(".result")){e.stopImmediatePropagation();startReview(true);return}
},true);

/* ---------- 13. formas de las letras nuevas de lectura (ء ؤ ى no se unen como las demás) ---------- */
const _afP=arForms;
arForms=function(g){if(g==="ء")return [["sola","ء"],["inicial","ء"],["media","ء"],["final","ء"]];
  if(g==="ؤ")return [["sola","ؤ"],["inicial","ؤ"],["media","ـؤ"],["final","ـؤ"]];
  if(g==="ى")return [["sola","ى"],["inicial","—"],["media","—"],["final","ـى"]];
  if(g==="آ")return [["sola","آ"],["inicial","آ"],["media","ـآ"],["final","ـآ"]];
  return _afP(g)};

/* ================= Ronda 2 del QA ================= */

/* ---------- 14. umbral único de aprobación (también en lectura): lo que se califica es lo que se muestra ---------- */
PED.passPct=()=>Math.round(PED.MASTERY.first*100);

/* ---------- 15. nombres propios en las fichas: mayúscula e İ con punto, también en derivados ---------- */
const _psP=properSet;
properSet=function(u){const P=_psP(u),low=new Map(),pre=[];
  const lang=S.lang,corpus=pedCorpusRaw(lang);
  /* palabra que en algún texto del idioma aparece con mayúscula a media frase = nombre propio */
  corpus.mid.forEach(w=>P.add(w));
  /* una palabra que a media frase sale más veces en minúscula que con mayúscula no es nombre propio (sen, ben, il, pas, is) */
  if(corpus.lowC){const keep=new Set(["I","May","Day","Dead",...(L().proper||[])]);[...P].forEach(w=>{if(keep.has(w)||corpus.pair.has(w))return;const k=lowL(String(w).split("'")[0]),lo=corpus.lowC.get(k)||0,ca=corpus.capC.get(k)||0;if(lo>ca)P.delete(w)})}
  P.forEach(w=>{low.set(lowL(w),w);const r=w.split("'")[0];if(r!==w)low.set(lowL(r),r)});
  if(lang==="tr")(L().proper||[]).forEach(w=>{if(w.length>=4)pre.push([lowL(w),w])});
  pre.sort((a,b)=>b[0].length-a[0].length);P.low=low;P.pre=pre;return P};
tokCase=function(w,P){const lw=lowL(w),low=P.low||new Map();
  if(low.has(lw))return low.get(lw);
  const ap=lw.indexOf("'");if(ap>0&&low.has(lw.slice(0,ap)))return low.get(lw.slice(0,ap))+w.slice(ap);
  for(const [s,f] of P.pre||[])if(lw.startsWith(s))return f+lw.slice(s.length);   /* Meksikalıyım, Türkçe, Cumartesi */
  return P.has(w)?w:lw};
/* textos de un idioma: fichas (en minúscula) y palabras con mayúscula a media frase */
const PED_CORP={};
function pedCorpusRaw(lang){if(PED_CORP[lang])return PED_CORP[lang];
  const tok=new Set(),mid=new Set(),lowC=new Map(),capC=new Map(),pair=new Set(),lw=x=>x.toLocaleLowerCase(lang==="tr"?"tr":"en");
  const add=tx=>String(tx||"").split(/[.!?¿¡;:]+/).forEach(se=>{let prev="";se.split(/[\s,«»"()·]+/).filter(Boolean).forEach((w,i)=>{w=w.replace(/[.,!?]+$/,"");if(!w)return;tok.add(lw(w));const up=/^[A-ZÇĞİÖŞÜ]/.test(w);if(i>0){const k=lw(w.split("'")[0]),C=up?capC:lowC;C.set(k,(C.get(k)||0)+1);if(up)mid.add(w);if(up&&prev){pair.add(w);pair.add(prev)}}prev=i>0&&up?w:""})});
  HARF[lang].units.forEach(u=>{u.v.forEach(w=>add(w[0]));(u._ns!=null?u.s.slice(0,u._ns):u.s).forEach(s=>add(s[0]));u.d.l.forEach(x=>add(x[1]));
    u.g.forEach(g=>{(g.ex||[]).forEach(e=>add(e[0]));/* las tablas mezclan español (encabezados, traducciones): no entran */
      String(g.b||"").replace(/<b>(.*?)<\/b>/g,(m,x)=>{x.split(/[\s,]+/).forEach(w=>{w=w.replace(/[.,!?¿¡«»"]/g,"");if(w&&!/[A-ZÁÉÍÓÚ]{2}/.test(w))tok.add(lw(w))});return m})})});
  return PED_CORP[lang]={tok,mid,lowC,capC,pair}}

/* ---------- 16. fichas trampa de turco: solo palabras reales o un cambio de persona válido ---------- */
function trUnitsTok(upto){const tok=new Set(),lw=x=>x.toLocaleLowerCase("tr");
  HARF.tr.units.slice(0,upto+1).forEach(u=>{const add=tx=>String(tx||"").split(/[\s,.!?¿¡«»"()·:;]+/).forEach(w=>w&&tok.add(lw(w)));
    u.v.forEach(w=>add(w[0]));(u._ns!=null?u.s.slice(0,u._ns):u.s).forEach(s=>add(s[0]));u.d.l.forEach(x=>add(x[1]));u.g.forEach(g=>{(g.ex||[]).forEach(e=>add(e[0]));(g.tb||[]).slice(1).forEach(r=>r.forEach(c=>{const x=String(c).split("·")[0];if(!pedIsSpanish(x))add(x)}))})});
  return tok}
/* Cambia el sufijo de persona (yo / tú / nosotros) con la armonía correcta. Solo tras raíces donde el sufijo es seguro:
   presente -yor, aoristo (-ar/-er/-ır/-ir/-ur/-ür), değil y el locativo -da/-de/-ta/-te. */
function trPersonSwap(a){
  const V="ıiuü",m=a.match(/^(.+?)(y?)([ıiuü])(m|z)$/)||a.match(/^(.+?)()s([ıiuü])(n)$/);if(!m)return [];
  let [,stem,y,v]=m;if(m[4]==="n")y="";
  const safe=/(yor|değil|[aeıiouü]r|[dt][ae])$/.test(stem);if(!safe)return [];
  const endV=/[aeıioöuü]$/.test(stem),Y=endV?"y":"",out=[stem+Y+v+"m",stem+"s"+v+"n",stem+Y+v+"z"].filter(x=>x!==a);
  return out.filter(x=>!V.includes(x.slice(-1))||true)}
trNeighbors=function(t,u){
  const U=HARF.tr.units,idx=U.indexOf(u),pool=trUnitsTok(idx<0?U.length-1:idx),T=t.map(w=>w.toLocaleLowerCase("tr")),out=[];
  T.forEach(a=>{if(a.length<3)return;const n=Math.max(3,a.length-3);for(const b of pool)if(b!==a&&!T.includes(b)&&b.length>=3&&b.slice(0,n)===a.slice(0,n)&&!out.includes(b))out.push(b)});
  if(!out.length)T.forEach(a=>trPersonSwap(a).forEach(b=>{if(!T.includes(b)&&!out.includes(b))out.push(b)}));
  return shuffle(out)};

/* ---------- 17. «Para repasar»: siempre idioma → significado ---------- */
/* léxico español del curso (significados, traducciones, preguntas) para distinguir español de idioma */
let PED_ES=null;
function pedEsLex(){if(PED_ES)return PED_ES;PED_ES=new Set();const add=t=>String(t||"").toLowerCase().split(/[^a-záéíóúñü]+/).forEach(w=>w&&PED_ES.add(w));
  for(const l in HARF)HARF[l].units.forEach(u=>{u.v.forEach(w=>add(String(w[2]).replace(/«[^»]*»/g,"")));u.s.forEach(x=>add(x[2]));u.d.l.forEach(x=>add(x[3]));add(u.goal)});return PED_ES}
/* español si hay más palabras del léxico español del curso que del idioma que se estudia */
function pedIsSpanish(x){const ws=String(x||"").split(/[\s,.!?¿¡«»"]+/).filter(w=>w&&/[^\d:]/.test(w));if(!ws.length)return false;
  const E=pedEsLex(),C=pedCorpusRaw(S.lang).tok,lo=w=>w.toLocaleLowerCase(S.lang==="tr"?"tr":"en");
  const inE=ws.filter(w=>E.has(w.toLowerCase())).length,inT=ws.filter(w=>C.has(lo(w))).length;return inE>inT}
/* ¿está en el idioma que se estudia? árabe y chino por su escritura; turco e inglés: no es español y tiene letras */
function pedIsTarget(x,loose){const t=String(x||"").trim();if(!t)return false;if(scr(t))return !/[a-záéíóúñ]{3,}/i.test(t.replace(/[\u0600-\u06FF\u3400-\u9FFF]/g,"").replace(/\b[a-zāīūḥṣḍṭẓʿʾ-]+\b/g,m=>/[āīūḥṣḍṭẓʿʾ]/.test(m)?"":m))||loose;
  if((S.lang==="ar"||S.lang==="zh")&&!loose)return false;return /[A-Za-zÀ-ɏ]/.test(t)&&!pedIsSpanish(t)}
lessonMissed=function(){const u=LU(),out=[];
  Object.entries(lesson.res).forEach(([k,v])=>{if(v)return;const st=lesson.steps[k];if(!st)return;
    if(st.k==="mc"||st.k==="type"||st.k==="spell")out.push([u.v[st.vi][0],u.v[st.vi][2]]);
    else if(st.k==="order"||st.k==="listen")out.push([withPunct(joinT(toks(u.s[st.si][0])),u.s[st.si][2]),u.s[st.si][2]]);
    else if(st.k==="sceneq")out.push([u.d.l[st.li][1],u.d.l[st.li][3]]);
    else if(st.k==="match")(st.miss||[]).forEach(i=>out.push([u.v[i][0],u.v[i][2]]));
    else if(st.k==="check"){const q=u.g[st.gi].q[st.qi],ans=q.o[q.a],qq=String(q.q).trim();
      const quoted=[...qq.matchAll(/«([^»]+)»/g)].map(m=>m[1]),inC=x=>{const C=pedCorpusRaw(S.lang).tok;return String(x).split(/[\s,.!?¿¡]+/).filter(Boolean).every(w=>C.has(w.toLocaleLowerCase(S.lang==="tr"?"tr":"en")))},
        qs=quoted.find(x=>!pedIsTarget(x,true))||quoted.find(x=>!scr(x)&&!inC(x)&&x!==ans),qt=quoted.find(x=>pedIsTarget(x,true));
      const bare=qq.replace(/[\s:…=]+$/,"").replace(/\s+se dice$/i,"").replace(/\s*\([^)]*\)\s*$/,"");
      if(pedIsTarget(ans))out.push([ans,qs||bare]);                 /* «Soy maestro» → Öğretmenim · 35 → otuz beş */
      else if(qt)out.push([qt,ans]);                                /* adım → mi nombre */
      else if(scr(qq)){const run=(qq.match(/[\u0600-\u06FF\u3400-\u9FFF][\u0600-\u06FF\u3400-\u9FFF\u064B-\u0652\u0670ـ]*/g)||[]).join(" ");out.push([run,ans])}  /* بُ → bu */
      else if(S.lang==="zh"&&/[āēīōūǎěǐǒǔàèìòùǖǘǚǜ]/.test(qq))out.push([qq.split(/[\s,¿?]+/).filter(w=>/[āēīōūǎěǐǒǔàèìòùǖǘǚǜ]/.test(w)).join(" · "),ans]) /* mǎ → Tono 3 */
      else out.push([`${bare.replace(/\?$/,"?")} → ${ans}`,"","es"])}/* sin texto en el idioma: una sola línea en español */
  });
  return out.filter((m,i)=>out.findIndex(x=>x[0]===m[0])===i)};

/* ---------- 18. papeles del diálogo en español y con artículo (las plantillas usan speakerRef) ---------- */
PED.who={Taxista:"el taxista",Vendedor:"el vendedor",Mesero:"el mesero",Señora:"la señora",Señor:"el señor",Barista:"el barista"};
function speakerRef(n){return PED.who[n]||n}

/* ---------- 19. metas diarias que corresponden a la duración real (una lección = 60 XP, 15 a 20 min) ---------- */
if(typeof GOALS!=="undefined"&&Array.isArray(GOALS))GOALS.forEach(g=>{
  if(g.xp===30){g.min="5 a 7 min";g.d="Una parte de lección al día"}
  if(g.xp===60){g.min="10 a 15 min";g.d="Dos partes de lección al día"}
  if(g.xp===120){g.min="25 a 30 min";g.d="Una unidad completa y un repaso al día"}});

/* ---------- 20. siguiente paso con el nivel terminado y aprobado ---------- */
if(typeof nextStep==="function"){const _nsP=nextStep;nextStep=function(){
  const r=_nsP(),l=L(),p=prog(S.lang),cur=S.cur[S.lang],nx=harfSig(l.units,p);
  if(r&&r.d)r.d=r.d.replace(/Con 70 %/,`Con ${PED.passPct()} % a la primera`);
  if(cur||nx>=0||typeof lvlNow!=="function")return r;
  const lv=lvlNow(S.lang),cert=((S.cert||{})[S.lang]||{})[lv];if(!cert)return r;
  const ai=typeof aiAvailable==="function"&&aiAvailable(),nl=(typeof LEVELS!=="undefined"?(LEVELS[LEVELS.findIndex(x=>x[0]===lv)+1]||[])[0]:"")||"siguiente nivel";
  return {t:`Ganaste la insignia ${lv}`,d:ai?`El ${nl} se está preparando. Mientras, repasa lo pendiente.`:`El ${nl} se prepara al abrir Harf en claude.ai. Mientras, repasa lo pendiente.`,cta:"Repasar",act:'data-tab="review"'}}}
