/* ===== v41 · repaso diario, examen de ubicación, prueba de unidad, «ya puedes…», escuchar primero ===== */
(function(){
  const H={};window.H41=H;
  const today=()=>dayStr();
  const doneUnits=l=>{const p=prog(l);return HARF[l].units.map((u,i)=>i).filter(i=>p[i]&&(p[i].done||p[i].best>0))};

  /* ---------- 1 · Repaso diario: palabras y frases que tocan + gramática + lo que fallaste ---------- */
  function startDaily(){
    const l=S.lang,du=doneUnits(l);if(!du.length){toast("Termina tu primera unidad y aquí aparecerá tu repaso.");return}
    let keys=[];try{keys=shuffle(pedDue(l)).slice(0,8);if(keys.length<8)keys=keys.concat(pedPick(l,8-keys.length).filter(k=>!keys.includes(k)))}catch(e){window.__hc&&__hc(e)}
    const les=pedSession(keys,"review");if(!les){toast("Todavía no hay suficiente para repasar.");return}
    const syn=les.syn,p=prog(l),extra=[];
    /* gramática: 2 preguntas de unidades ya vistas, primero de las que fallaste */
    const gq=[];du.forEach(ui=>{const u=HARF[l].units[ui];(u.g||[]).forEach(g=>(g.q||[]).forEach(q=>gq.push({g,q,w:(p[ui].best||0)<.9?2:1})))});
    gq.sort((a,b)=>b.w-a.w+Math.random()-.5).slice(0,2).forEach(({g,q})=>{let gi=syn.g.indexOf(g);if(gi<0){syn.g.push(g);gi=syn.g.length-1}
      extra.push({k:"check",gi,qi:g.q.indexOf(q),perm:shuffle(range(q.o.length)),again:true})});
    /* lo que fallaste en tus unidades: vuelve como opción múltiple */
    du.forEach(ui=>{const m=(p[ui].missed||[]).slice(0,2),u=HARF[l].units[ui];m.forEach(([t])=>{const vi0=u.v.findIndex(w=>w[0]===t);if(vi0>=0&&extra.length<6){let vi=syn.v.findIndex(w=>w[0]===t);if(vi<0){syn.v.push(u.v[vi0]);vi=syn.v.length-1}
      if(syn.v.length>=4)extra.push({k:"mc",vi,type:"meaning",opts:vOpts(syn.v,vi,false)})}})});
    const w=les.steps.findIndex(s=>s.k==="wrap");les.steps.splice(w<0?les.steps.length:w,0,...shuffle(extra));
    les.daily=true;stopAuto();lesson=les;tab="path";window.scrollTo(0,0);render();autoAudio();
  }
  H.startDaily=startDaily;
  function dailyInfo(){const l=S.lang;let n=0;try{n=pedDue(l).length}catch(e){window.__hc&&__hc(e)}return {n:Math.max(n,8)+2,done:S.daily&&S.daily[l]===today()}}

  /* ---------- 5 · Examen de ubicación (A1) y prueba de unidad ---------- */
  function startPlacement(){startExam("A1");if(lesson&&lesson.exam)lesson.place=true}
  function startTestOut(ui){
    const l=L(),u=l.units[ui];if(!u)return;
    const U={t:`Prueba: ${u.t}`,goal:u.goal,v:u.v.slice(),s:u.s.slice(),g:u.g,d:u.d,c:""},tts=hasVoice(l.tts),st=[];
    shuffle(range(U.v.length)).slice(0,6).forEach((vi,k)=>st.push({k:"mc",vi,type:["meaning","word"][k%2],opts:vOpts(U.v,vi,false)}));
    shuffle(range(U.s.length)).slice(0,3).forEach((si,k)=>st.push(mkOrder(U,si,tts&&k===2?"listen":"order")));
    const gq=[];U.g.forEach((g,gi)=>(g.q||[]).forEach((q,qi)=>gq.push([gi,qi])));
    shuffle(gq).slice(0,3).forEach(([gi,qi])=>st.push({k:"check",gi,qi,perm:shuffle(range(U.g[gi].q[qi].o.length)),again:true}));
    if(U.d&&U.d.l&&U.d.l.length>3)shuffle(range(U.d.l.length)).slice(0,2).forEach(li=>st.push(mkSceneQ(U.d.l,li)));
    stopAuto();lesson={lang:S.lang,u:ui,syn:U,review:true,testout:ui,steps:[...shuffle(st),{k:"wrap"}],i:0,res:{},ans:null,x:{}};
    tab="path";window.scrollTo(0,0);render();
  }
  H.startPlacement=startPlacement;H.startTestOut=startTestOut;
  const _c=commit;commit=function(score,ok){
    const L0=lesson,lang=S.lang;_c(score,ok);
    try{
      if(L0&&L0.daily){S.daily=S.daily||{};S.daily[lang]=today();save()}
      if(L0&&L0.place&&score>=.8){const p=prog(lang);for(let i=0;i<STATIC[lang];i++){const c=p[i]||{};p[i]=Object.assign(c,{done:true,best:Math.max(c.best||0,score),parts:[true,true,true]})}save();
        L0.placeOK=true;try{maybeGen()}catch(e){window.__hc&&__hc(e)}}
      if(L0&&L0.testout!=null){L0.toScore=score;if(score>=.85){const p=prog(lang),c=p[L0.testout]||{};p[L0.testout]=Object.assign(c,{done:true,best:Math.max(c.best||0,score),parts:[true,true,true],at:Date.now()});save()}}
    }catch(e){console.warn(e)}
  };

  /* ---------- pintar: tarjetas en el inicio, botón en la portada, «ya puedes…» al final ---------- */
  const CHK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
  function homeCards(){
    if(tab!=="path"||lesson)return;const hero=document.querySelector(".hm-hero");if(!hero||document.querySelector(".lr-cards"))return;
    const l=S.lang,du=doneUnits(l),cert=S.cert&&S.cert[l]&&S.cert[l].A1;let h="";
    /* el repaso de hoy vive en «Tu día»: la casilla de repaso abre el repaso diario */
    const tile=document.querySelector('.hm-d[data-tab="review"]');
    if(tile&&du.length){const d=dailyInfo();tile.removeAttribute("data-tab");tile.dataset.lr="daily";tile.classList.toggle("lr-done",d.done);
      const n=tile.querySelector(".hm-di");if(n){n.classList.toggle("zero",d.done);n.innerHTML=d.done?CHK:String(d.n)}
      const sp=tile.querySelector("span");if(sp)sp.textContent=d.done?"Repaso listo":"Repaso de hoy"}
    if(false&&!cert&&du.length<2){h+=`<button class="lr-card alt" data-lr="place"><span class="lr-ic">A1</span><span class="lr-t"><b>¿Ya sabes algo de ${HARF[l].name.toLowerCase()}?</b><small>Examen de ubicación: si sacas 80&nbsp;% saltas al nivel A2</small></span><span class="lr-go">›</span></button>`}
    if(h)hero.insertAdjacentHTML("afterend",`<div class="lr-cards">${h}</div>`)}
  function coverBtn(){
    try{if(tab!=="path"||!lesson||lesson.syn)return;const s=lesson.steps[lesson.i];if(!s||s.k!=="intro")return;
      const p=prog(S.lang)[lesson.u];if(p&&p.done)return;if(document.querySelector(".lr-test"))return;
      const host=document.querySelector(".cv-tl, .csteps, .stage");if(!host)return;
      host.insertAdjacentHTML("afterend",`<button class="lr-test" data-lr="test" data-u="${lesson.u}"><b>¿Ya lo sabes?</b> Haz la prueba de la unidad (3 min). Con 85&nbsp;% la das por terminada.</button>`)}catch(e){window.__hc&&__hc(e)}}
  function wrapExtras(){
    try{if(tab!=="path"||!lesson)return;const s=lesson.steps[lesson.i];if(!s||s.k!=="wrap")return;if(document.querySelector(".lr-can"))return;
      const box=document.querySelector(".stage")||document.querySelector(".wrap");if(!box)return;
      let h="";
      if(lesson.testout!=null){const sc=lesson.toScore||0,ok=sc>=.85,u=L().units[lesson.testout];
        h=`<div class="lr-can ${ok?"ok":""}"><b>${ok?"¡Unidad superada!":"Todavía no"}</b><span>${ok?`Sacaste ${Math.round(sc*100)} %. Ya puedes: ${esc(u.goal)}`:`Sacaste ${Math.round(sc*100)} %. Te conviene hacer la unidad completa: ahí está lo que te falta.`}</span></div>`}
      else if(lesson.place){h=`<div class="lr-can ${lesson.placeOK?"ok":""}"><b>${lesson.placeOK?"¡Saltas al nivel A2!":"Empieza por A1"}</b><span>${lesson.placeOK?"Marqué el nivel A1 como terminado. Tu siguiente unidad ya es de A2.":"Las unidades de A1 te van a servir. Puedes volver a intentar el examen cuando quieras."}</span></div>`}
      else if(!lesson.syn){const p=prog(S.lang)[lesson.u],u=LU();if(p&&p.done&&u.goal)h=`<div class="lr-can ok"><b>${CHK}Ya puedes…</b><span>${esc(u.goal)}</span></div>`}
      if(h)box.insertAdjacentHTML("afterbegin",h)}catch(e){window.__hc&&__hc(e)}}
  document.addEventListener("click",e=>{const b=e.target.closest("[data-lr]");if(!b)return;e.preventDefault();e.stopPropagation();
    const a=b.dataset.lr;if(a==="daily")startDaily();else if(a==="place")startPlacement();else if(a==="test")startTestOut(+b.dataset.u)},true);

  /* ---------- 2 · Escuchar primero: en los cuentos el texto se ve hasta que lo pides ---------- */
  function listenFirst(){
    try{if(!window.H25||!H25.rd||tab!=="lib")return;const t=document.querySelector(".rdtext");if(!t||document.querySelector(".lf-tg"))return;
      const ctl=document.querySelector(".rdctl");if(!ctl)return;const on=S.lf!==false;
      ctl.insertAdjacentHTML("beforeend",`<button class="btn text sm lf-tg" data-lf="tg" aria-pressed="${on}">${on?"Escuchar primero: sí":"Escuchar primero: no"}</button>`);
      const k=H25.rd.data&&H25.rd.data.id+":"+H25.rd.i;
      if(on&&H25.rd.i>0&&H.shown!==k){t.classList.add("lf-hide");t.insertAdjacentHTML("afterend",`<button class="lf-show" data-lf="show">Escucha la página y luego toca aquí para ver el texto</button>`)}}catch(e){window.__hc&&__hc(e)}}
  document.addEventListener("click",e=>{const b=e.target.closest("[data-lf]");if(!b)return;e.preventDefault();e.stopPropagation();
    if(b.dataset.lf==="tg"){S.lf=S.lf===false;save();render()}
    else{try{H.shown=H25.rd.data.id+":"+H25.rd.i}catch(_){window.__hc&&__hc(_)}const t=document.querySelector(".rdtext");if(t)t.classList.remove("lf-hide");b.remove()}},true);

  const _r=render;render=function(){_r();homeCards();coverBtn();wrapExtras();listenFirst()};
})();
