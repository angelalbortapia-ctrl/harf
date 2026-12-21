/* v185 · clase guiada (lee u.g[].dis/tip y u.hs de content/clase-*.js)
   1) Cada tema de gramática en 3 pasos cortos con la mascota: Descúbrelo (3 frases y una pregunta) → La regla (explicación, tabla y la trampa típica) → Ejemplos (con audio).
   2) Unidades con 3 temas: la parte 2 enseña los temas 1 y 2; la parte 3 el tema 3 (antes 2 y 3 iban juntos al final).
   3) La práctica final va de fácil a difícil (reconocer → ordenar → escuchar → escribir → hablar).
   4) Al final de la unidad, una mini historia que usa todo lo aprendido, con 3 preguntas de comprensión.
   Pasos nuevos: {k:"story"} y {k:"storyq",qi,perm}. No cambia índices de unidades ni el avance guardado. */
(function(){if(window.__v185)return;window.__v185=1;
const SPKI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>';
const av=()=>(((S.profile&&S.profile.av)|0)%4+4)%4;
const mzName=()=>{try{return MZ_SPECIES.list[av()].name}catch(e){return "Tu mascota"}};
const mzOn=()=>S.mz!==false;
const e_=s=>esc(String(s==null?"":s));
const plain=t=>String(t).replace(/[{}]/g,"");
const mark=t=>e_(t).replace(/\{(.*?)\}/g,'<mark class="gx">$1</mark>');
const tg=(t)=>{const p=plain(t),c=scr(p);return `<span class="t ${c}" lang="${S.lang}"${c==="ar"?' dir="rtl"':""}>${mark(t)}</span>`};
const sayB=t=>`<button class="abtn" data-say="${e_(plain(t))}" aria-label="Escuchar">${SPKI}</button>`;
const perm=(s,k,n)=>{if(!Array.isArray(s[k])||s[k].length!==n)s[k]=shuffle(range(n));return s[k]};
const okLes=()=>{try{return typeof lesson!=="undefined"&&lesson&&tab==="path"&&!lesson.exam&&!lesson.syn}catch(e){return false}};

/* ---------- la mascota que guía ---------- */
const mzSVG=()=>{try{return MZ_SPECIES.build(MZ_SPECIES.list[av()],"#2E2430").replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')}catch(e){return ""}};
function guide(text,mood,label){
  return `<div class="cl-g">${mzOn()?`<span class="h60-amz cl-mz" data-clmz="${mood||""}">${mzSVG()}</span>`:""}<div class="cl-b">${label?`<small>${e_(label)}</small>`:""}${text}</div></div>`}
/* la mascota usa el mismo dibujo vivo que hace las preguntas (respira, parpadea, habla) y reacciona con data-rx */
function mountGuide(){try{const h=document.querySelector(".lesson .cl-mz");if(!h)return;const sv=h.querySelector("svg"),m=h.dataset.clmz;
  if(sv&&(m==="happy"||m==="think")){sv.dataset.rx=m==="happy"?"ok":"cheer";sv.dataset.rxt=performance.now()}}catch(e){window.__hc&&__hc(e)}}

/* ---------- 1 · tema de gramática en 3 pasos ---------- */
const PH=["Descúbrelo","La regla","Ejemplos"];
function stepsBar(cp){return `<div class="cl-steps" aria-hidden="true">${PH.map((t,i)=>`<i class="${i<cp?"ok":i===cp?"on":""}"></i>`).join("")}</div>`}
function teachHTML(s,u,g){
  const n=u.g.length,cp=s.cp|0,dis=g.dis;
  const lab=`<p class="steplab">Gramática · tema ${s.gi+1} de ${n} · ${PH[cp]}</p>${stepsBar(cp)}<div class="lh"><h2>${e_(g.h)}</h2></div>`;
  if(cp===0){
    const P=perm(s,"cperm",dis.o.length),done=s.cok!=null;
    const opts=P.map((k,i)=>{const c=done?(k===0?"ok":k===s.csel?"no":""):(s.csel===k?"sel":"");
      return `<button class="opt ${c}" data-clo="${k}" ${done?"disabled":""}><span class="lt">${"ABC"[i]}</span><span class="grow">${e_(dis.o[k])}</span></button>`}).join("");
    const say=done?(s.cok?`¡Eso! Lo descubriste tú.`:`Casi. Mira otra vez lo marcado: es «${e_(dis.o[0])}».`):`Mira estas tres frases y fíjate en lo marcado. Antes de la regla, ¿qué crees que pasa?`;
    return lab+guide(say,done?(s.cok?"happy":"think"):"wave",mzName())+
      `<div class="gxex">${dis.d.map(([t,es])=>`<button class="gxe" data-say="${e_(plain(t))}"><span class="gxet">${tg(t)}<small>${e_(es)}</small></span><span class="gxsp">${SPKI}</span></button>`).join("")}</div>
      <p class="gxq">${e_(dis.q)}</p><div class="opts cl-q">${opts}</div>
      ${done?`<div class="cl-res ${s.cok?"":"meh"}"><b>En corto:</b> ${dis.r}</div>`:""}`}
  if(cp===1){
    return lab+guide(`Así funciona. Lee con calma y mira la tabla: ahí está todo junto.`,"",mzName())+
      `<div class="cl-card"><div class="body17">${fmt(g.b)}</div></div>
      ${g.tb?`<div class="cl-card"><h3>Para tenerlo a la mano</h3>${table(g.tb)}</div>`:""}
      ${g.tip?`<div class="cl-tip"><b class="k">Ojo, la trampa típica</b>${g.tip}</div>`:""}`}
  return lab+guide(`Escucha cada ejemplo y repítelo en voz alta. Luego practicamos con ${g.q.length} preguntas.`,"happy",mzName())+
    `<p class="exk">Ejemplos</p>${exList(g.ex||[])}`}
function teachDock(s){const cp=s.cp|0;
  if(cp===0){const done=s.cok!=null;
    return `<div class="dock"><div class="dockin"><div class="row"><button class="btn sec" data-act="prev">Anterior</button>${done?`<button class="btn x2" data-cl="nx">Ver la regla</button>`:`<button class="btn x2" data-cl="chk" ${s.csel==null?"disabled":""}>Comprobar</button>`}</div></div></div>`}
  if(cp===1)return `<div class="dock"><div class="dockin"><div class="row"><button class="btn sec" data-cl="pv">Anterior</button><button class="btn x2" data-cl="nx">Ver ejemplos</button></div></div></div>`;
  return `<div class="dock"><div class="dockin"><div class="row"><button class="btn sec" data-cl="pv">Anterior</button><button class="btn x2" data-act="next">A practicar</button></div></div></div>`}

/* ---------- 4 · mini historia ---------- */
function storyHTML(s,u){const h=u.hs,tr=!!s.ctr;
  return `<p class="steplab">Para cerrar · una historia</p><div class="lh"><h2>${e_(h.t)}</h2></div>`+
    guide(`Te cuento una historia con todo lo que aprendiste en esta unidad. Escúchala y léela; después te hago ${h.q.length} preguntas.`,"wave",mzName())+
    `<div class="cl-ctl"><button class="abtn soft" data-cl="play">${SPKI}Escuchar la historia</button><button class="toggle" data-cl="tr" aria-pressed="${tr}">Traducción<span class="sw"></span></button></div>
    <div class="cl-card cl-st">${h.p.map((p,i)=>`<div class="cl-p ${tr?"":"hide"}" data-clp="${i}">${sayB(p[0])}<div><div class="t ${scr(p[0])}" lang="${S.lang}"${scr(p[0])==="ar"?' dir="rtl"':""}>${e_(p[0])}</div>${S.rom?`<div class="r">${e_(p[1])}</div>`:""}<div class="e">${e_(p[2])}</div></div></div>`).join("")}</div>`}
function storyQHTML(s,u){const q=u.hs.q[s.qi],a=lesson.ans,x=lesson.x||{};
  const opts=s.perm.map((k,n)=>{const c=a?(k===q.a?"ok":a.pick===k?"no":""):(x.clpick===k?"sel":"");
    return `<button class="opt ${c}" data-clq="${k}" ${a?"disabled":""}><span class="lt">${"ABCD"[n]}</span><span class="grow">${fmt(e_(q.o[k]))}</span></button>`}).join("");
  return `<div class="stage"><p class="steplab ${s.retry?"rt":""}">${s.retry?"Otra vez: lo que fallaste":"La historia · pregunta "+(s.qi+1)+" de "+u.hs.q.length}</p>
    <div class="lh"><h2>${e_(q.q)}</h2><p class="sub">${e_(u.hs.t)}</p></div><div class="opts cl-q">${opts}</div>
    <details class="cl-card"><summary>Ver la historia otra vez</summary><div class="cl-st">${u.hs.p.map(p=>`<div class="cl-p">${sayB(p[0])}<div><div class="t ${scr(p[0])}" lang="${S.lang}"${scr(p[0])==="ar"?' dir="rtl"':""}>${e_(p[0])}</div>${a?`<div class="e">${e_(p[2])}</div>`:""}</div></div>`).join("")}</div></details></div>
    ${a?`<div class="dock fb ${a.ok?"ok":"no"}" role="status"><div class="dockin"><div class="fbh"><b>${a.ok?["¡Bien!","Correcto","Exacto"][lesson.i%3]:["¡Casi!","Uy, por poco","¡Casi lo tienes!"][lesson.i%3]}</b></div>
      ${a.ok?"":`<div class="sol"><div>${fmt(e_(q.o[q.a]))}</div></div>`}<div class="why">${e_(q.why||"")}</div>
      <button class="btn wide ${a.ok?"ok":"no"}" data-act="cont">Continuar</button></div></div>`
      :`<div class="dock"><div class="dockin"><button class="btn wide" data-cl="sq" ${x.clpick!=null?"":"disabled"}>Revisar</button></div></div>`}`}

/* ---------- render ---------- */
const _r=render;
render=function(){
  _r.apply(this,arguments);
  try{
    if(!okLes())return;const s=lesson.steps[lesson.i],u=LU();if(!s||!u||u.read)return;
    const lw=document.querySelector(".lesson");if(!lw)return;
    if((s.k==="story"||s.k==="storyq")&&!lw.querySelector(".stage"))lw.insertAdjacentHTML("beforeend",'<div class="stage"></div>');
    const stg=lw.querySelector(".stage");if(!stg)return;
    if(s.k==="teach"){const g=u.g[s.gi];if(!g)return;
      if(g.dis&&g.dis.d&&g.dis.o){
        stg.className="stage cl-t";stg.innerHTML=teachHTML(s,u,g);
        const d=document.querySelector(".lesson .dock");if(d)d.outerHTML=teachDock(s);
        mountGuide();return}
      /* temas sin «descúbrelo» nuevo: después de la regla corta, la tabla y los ejemplos completos */
      if(stg.classList.contains("gxs")&&s.ph&&!stg.querySelector(".cl-more")){
        stg.insertAdjacentHTML("beforeend",`<div class="cl-more">${g.tb?`<p class="gxsh">La tabla completa</p>${table(g.tb)}`:""}${g.ex&&g.ex.length?`<p class="gxsh">Ejemplos</p>${exList(g.ex)}`:""}${g.b?`<details class="cl-card"><summary>Explicación completa</summary><div class="body17">${fmt(g.b)}</div></details>`:""}</div>`)}
      return}
    if(s.k==="story"&&u.hs){
      stg.className="stage cl-s";stg.innerHTML=storyHTML(s,u);
      const d=document.querySelector(".lesson .dock");
      const dk=`<div class="dock"><div class="dockin"><div class="row"><button class="btn sec" data-act="prev">Anterior</button><button class="btn x2" data-act="next">A las preguntas</button></div></div></div>`;
      if(d)d.outerHTML=dk;else stg.insertAdjacentHTML("afterend",dk);
      mountGuide();return}
    if(s.k==="storyq"&&u.hs&&u.hs.q[s.qi]){
      const box=document.createElement("div");box.innerHTML=storyQHTML(s,u);
      const d=document.querySelector(".lesson .dock");if(d)d.remove();
      stg.replaceWith(...box.childNodes);return}
    if((s.k==="story"||s.k==="storyq")&&!u.hs){stg.innerHTML=`<p class="steplab">Para cerrar</p>`}
  }catch(e){console.warn("v185",e)}
};

document.addEventListener("click",e=>{
  const t=e.target&&e.target.closest&&e.target.closest("[data-cl],[data-clo],[data-clq]");if(!t||!okLes())return;
  const s=lesson.steps[lesson.i];if(!s)return;const u=LU();
  const stop=()=>{e.stopPropagation();e.preventDefault()};
  if(t.dataset.clo!=null&&s.k==="teach"&&s.cok==null){stop();s.csel=+t.dataset.clo;render();return}
  if(t.dataset.clq!=null&&s.k==="storyq"&&!lesson.ans){stop();lesson.x=lesson.x||{};lesson.x.clpick=+t.dataset.clq;render();return}
  const a=t.dataset.cl;if(!a)return;stop();
  if(a==="chk"&&s.k==="teach"&&s.csel!=null){s.cok=s.csel===0;try{blip(s.cok)}catch(x){window.__hc&&__hc(x)}try{save()}catch(x){window.__hc&&__hc(x)}render();return}
  if(a==="nx"&&s.k==="teach"){s.cp=Math.min(2,(s.cp|0)+1);try{save()}catch(x){window.__hc&&__hc(x)}render();window.scrollTo(0,0);return}
  if(a==="pv"&&s.k==="teach"){s.cp=Math.max(0,(s.cp|0)-1);try{save()}catch(x){window.__hc&&__hc(x)}render();window.scrollTo(0,0);return}
  if(a==="tr"&&s.k==="story"){s.ctr=!s.ctr;render();return}
  if(a==="play"&&s.k==="story"&&u.hs){try{speechSynthesis.cancel()}catch(x){window.__hc&&__hc(x)}u.hs.p.forEach(p=>speak(p[0],false,true));return}
  if(a==="sq"&&s.k==="storyq"&&lesson.x&&lesson.x.clpick!=null&&!lesson.ans){const q=u.hs.q[s.qi];answer(lesson.x.clpick===q.a,{pick:lesson.x.clpick});return}
},true);

/* ---------- 2, 3, 4 · el orden de la clase ---------- */
const RANK=s=>{switch(s.k){
  case"mc":return s.type==="meaning"||s.type==="pic"?0:s.type==="listen"?2:1;
  case"sceneq":return 1;case"check":return 2;case"tone":return 2;case"order":return 3;case"listen":return 4;case"spell":return 4;
  case"type":return 5;case"typeS":return 6;case"say":return 7;default:return 3}};
function easyFirst(st){
  let last=-1;st.forEach((s,i)=>{if(s.k==="scene"||s.k==="sceneq")last=i});if(last<0)return;
  let end=st.length-1;while(end>last&&st[end].k!=="wrap")end--;
  let a=last+1,b=end;const seg=st.slice(a,b);if(seg.length<3)return;
  const sorted=seg.map((s,i)=>[RANK(s),i,s]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]).map(z=>z[2]);
  st.splice(a,seg.length,...sorted)}
function gramSteps(u,gi){const out=[{k:"teach",gi}];
  u.g[gi].q.forEach((q,qi)=>out.push({k:"check",gi,qi,perm:shuffle(range(q.o.length))}));
  let gx=shuffle((u._gx||[]).filter(x=>x.gi===gi).map(x=>x.si)).slice(0,2);
  gx.forEach(si=>{try{const o=mkOrder(u,si,"order");o.g=gi;out.push(o)}catch(e){window.__hc&&__hc(e)}});return out}
if(typeof buildRecall==="function"){const _br=buildRecall;buildRecall=function(ui,u,part){
  const les=_br.apply(this,arguments);
  try{if(!u||!u._cl||u.g.length<3||les.part==null)return les;const st=les.steps;
    if(les.part===1&&!st.some(s=>s.k==="teach"&&s.gi===1)){
      let at=-1;st.forEach((s,i)=>{if((s.k==="teach"||s.k==="check")&&s.gi===0||s.k==="order"&&s.g===0)at=i});
      if(at<0){at=st.findIndex(s=>s.k==="say"||s.k==="wrap")-1}
      st.splice(at+1,0,...gramSteps(u,1));les.gis=[0,1]}
    if(les.part===2){for(let i=st.length-1;i>=0;i--){const s=st[i];if(((s.k==="teach"||s.k==="check")&&s.gi===1&&!s.again)||(s.k==="order"&&s.g===1))st.splice(i,1)}les.gis=les.gis.filter(g=>g!==1)}
    if(les.plan){const gn=les.gis.map(g=>"«"+esc(u.g[g].h)+"»").join(" y ");
      les.plan=les.plan.filter(p=>p&&p[0]!=="g");if(gn)les.plan.splice(les.part===0?les.plan.length:1,0,["g",`<b>Gramática con ${esc(mzName())}:</b> ${gn}`]);
      if(les.part===2&&u.hs)les.plan.push(["d",`<b>Para cerrar:</b> una historia con todo lo de la unidad`])}
  }catch(e){console.warn("v185 parts",e)}
  return les}}
if(typeof buildLesson==="function"){const _bl=buildLesson;buildLesson=function(ui,part){
  const les=_bl.apply(this,arguments);
  try{const u=L().units[ui];if(!les||!les.steps||!u||u.read||les.exam||les.syn||les.review||les.warm)return les;const st=les.steps;
    const final=les.part==null||les.part===(les.np||3)-1;
    if(final){easyFirst(st);
      if(u.hs&&u.hs.p&&u.hs.q&&!st.some(s=>s.k==="story")){let w=st.findIndex(s=>s.k==="wrap");if(w<0)w=st.length;
        st.splice(w,0,{k:"story"},...u.hs.q.map((q,qi)=>({k:"storyq",qi,perm:shuffle(range(q.o.length))})))}}
  }catch(e){console.warn("v185 lesson",e)}
  return les}}
/* la pregunta de la historia también sale en «¿Por qué?» de la mascota */
if(typeof coachTip==="function"){const _ct=coachTip;coachTip=function(){try{const s=lesson&&lesson.steps[lesson.i],u=LU();if(s&&s.k==="storyq"&&u.hs){const q=u.hs.q[s.qi];return `${esc(q.why||"")} La correcta es <b>${esc(q.o[q.a])}</b>.`}}catch(e){window.__hc&&__hc(e)}return _ct.apply(this,arguments)}}
})();
