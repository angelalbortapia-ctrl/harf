/* ================= GUÍA: bienvenida, siguiente paso, primeros pasos y ayudas ================= */
S.tips=S.tips||{};S.done=S.done||{};
const LANGINFO={
  tr:{hello:"Merhaba",speakers:"Más de 80 millones de hablantes",desc:"Se escribe con letras latinas y se lee tal como se escribe. Lo nuevo son los sufijos que se pegan a las palabras.",lvl:"Dificultad media",script:"Alfabeto latino"},
  ar:{hello:"مَرْحَبًا",speakers:"Más de 400 millones de hablantes",desc:"Alfabeto propio de 28 letras que se lee de derecha a izquierda. No necesitas saber leerlo: las primeras 5 unidades te enseñan letra por letra.",lvl:"Dificultad alta",script:"Alifato, de derecha a izquierda"},
  en:{hello:"Hello",speakers:"Unos 1,500 millones de hablantes",desc:"El idioma más útil para trabajar y viajar. La gramática es sencilla; lo difícil es que no se lee como se escribe.",lvl:"Dificultad baja",script:"Alfabeto latino"},
  zh:{hello:"你好",speakers:"Más de 1,000 millones de hablantes",desc:"Caracteres y 4 tonos, pero sin conjugaciones ni géneros. La primera unidad te enseña los tonos y el pinyin desde cero.",lvl:"Dificultad alta",script:"Caracteres y pinyin"}
,fr:{"hello": "Bonjour", "speakers": "Unos 320 millones de hablantes", "desc": "El idioma de Francia, Canadá y media África. Comparte muchísimas palabras con el español; lo difícil son las letras mudas y los sonidos nasales.", "lvl": "Dificultad media", "script": "Alfabeto latino"}};
const GOALS=[{xp:30,min:"5 min",t:"Casual",d:"Media lección al día"},{xp:60,min:"10 min",t:"Constante",d:"Una lección cada día o dos",rec:true},{xp:120,min:"20 min",t:"Intenso",d:"Una lección diaria más repaso"}];
let onb=null;
function needOnb(){return !S.onboarded&&!Object.values(S.prog||{}).some(p=>Object.keys(p||{}).length)}
const OI={a:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/>',r:'<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>',i:'<path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"/>',w:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'};
const oic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${OI[k]}</svg>`;
const OSUB={tr:"Alfabeto latino · dificultad media",ar:"Se lee de derecha a izquierda · empiezas leyendo",en:"Alfabeto latino · dificultad baja",zh:"Tonos y caracteres · empiezas con pinyin",fr:"Alfabeto latino · dificultad media"};
function renderOnb(){
  let el=$("#onb");
  if(!el&&document.createElement){el=document.createElement("div");el.id="onb";el.className="onb";el.setAttribute&&el.setAttribute("role","dialog");if(document.body.appendChild)document.body.appendChild(el)}
  if(!el)return;
  if(!needOnb()){el.hidden=true;document.body.classList.remove("onbopen");return}
  onb=onb||{step:0,lang:S.lang,goal:S.goal||60};
  el.hidden=false;document.body.classList.add("onbopen");
  const st=Math.min(onb.step,2),k=onb.lang,nm=HARF[k].name.toLowerCase(),ai=typeof aiAvailable==="function"&&aiAvailable();
  const dots=`<div class="odots" aria-label="Paso ${st+1} de 3">${[0,1,2].map(i=>`<i class="${i<=st?"on":""}"></i>`).join("")}</div>`;
  let body="",bar="";
  if(st===0){body=`<h1>Aprende turco, árabe, inglés o chino desde cero.</h1>
    <ul class="ovals"><li>${oic("a")}Lecciones de 5 a 7 minutos con audio grabado</li><li>${oic("r")}Repaso que vuelve antes de que olvides</li>${ai?`<li>${oic("i")}Tutor y asistente con IA</li>`:`<li>${oic("w")}Lectura y escritura desde cero: alfabeto, tonos y sonidos</li>`}</ul>`;
    bar=`<button class="btn wide" data-onb="next">Empezar</button><button class="btn text" data-onb="skip">${typeof MCP!=="undefined"&&MCP?"Ya tengo avance":"Ir al panel"}</button>`}
  else if(st===1){body=`<h1>¿Qué idioma quieres aprender?</h1><div class="olangs" role="radiogroup">${Object.entries(HARF).map(([c,v])=>`<button class="olang ${k===c?"on":""}" style="--c:var(--c-${c})" data-onb="lang:${c}" role="radio" aria-checked="${k===c}"><span class="gl ${scr(GL[c])}" lang="${c}" aria-hidden="true">${GL[c]}</span><span class="grow"><b>${v.name}</b><small>${OSUB[c]}</small></span><span class="radio"></span></button>`).join("")}</div>`;
    bar=`<button class="btn wide" data-onb="next">Seguir con ${nm}</button>`}
  else{const u=HARF[k].units[0];body=`<h1>¿Cuánto tiempo al día?</h1><div class="ogoals" role="radiogroup">${GOALS.map(g=>`<button class="ogoal ${onb.goal===g.xp?"on":""}" data-onb="goal:${g.xp}" role="radio" aria-checked="${onb.goal===g.xp}"><span class="min">${g.min}</span><span class="grow"><b>${g.t}${g.rec?"<em>Recomendado</em>":""}</b><small>${g.d}</small></span><span class="radio"></span></button>`).join("")}</div>
    <p class="ofirst">Tu primera unidad: <b>${esc(u.t)}</b> · 3 partes de 5 a 7 min</p>`;
    bar=`<button class="btn wide" data-onb="start">Empezar la unidad 1</button><button class="btn text" data-onb="panel">Ver el panel primero</button>`}
  const hello=LANGINFO[k].hello,hc=scr(hello),C=typeof CITY!=="undefined"?CITY[k]:null;
  const foot={tr:"#3E73C2",ar:"#2F8C84",en:"#3E73C2",zh:"#B8463A",fr:"#2F4FA8"}[k];
  el.className="onb"+(st>0?" compact":"");el.innerHTML=`<div class="onb-art" style="--sky:${C?C.sky:"var(--tint)"};--cityink:${C?C.ink:"var(--ink)"};--onbfoot:${foot}">
     <div class="onb-top">${st>0?`<button class="oback" data-onb="back" aria-label="Atrás">${typeof CHEVL!=="undefined"?CHEVL:"‹"}</button>`:""}<span class="brandm">${BRAND()}</span></div>
     <p class="onb-hello ${hc}" lang="${k}" ${hc==="ar"?'dir="rtl"':""}>${hello}</p>${typeof SKY!=="undefined"?SKY[k]:""}</div>
   <section class="onb-main">${dots}${body}</section><div class="onb-bar"><div class="in">${bar}</div></div>`;
  const svg=el.querySelector&&el.querySelector(".onb-art .sky");if(svg&&svg.setAttribute)svg.setAttribute("preserveAspectRatio","xMidYMax meet");
}
function onbTop(){const o=$("#onb");if(o)o.scrollTop=0}
function finishOnb(go){
  S.onboarded=true;S.lang=onb.lang;S.goal=onb.goal;lesson=null;save();onb=null;
  document.body.classList.remove("onbopen");const el=$("#onb");if(el)el.hidden=true;
  if(go==="start")startLesson(0);else{tab="path";render()}
}

/* ---------- siguiente paso y primeros pasos ---------- */
function nextStep(){
  const l=L(),p=prog(S.lang),cur=S.cur[S.lang],due=dueList(S.lang).filter(k=>findWord(S.lang,k)).length,tx=S.today.d===dayStr()?S.today.xp:0;
  const nx=harfSig(l.units,p);
  if(cur){const pc=Math.round(cur.i/(cur.steps.length-1)*100);return {t:`Continúa tu lección «${l.units[cur.u].t}»`,d:`Vas en ${pc} %. Retomas justo donde te quedaste.`,cta:"Continuar",act:'data-resume="1"'}}
  if(!Object.keys(p).length)return {t:`Empieza tu primera lección: «${l.units[0].t}»`,d:`Unos 5 a 7 minutos, con audio en todo. ${l.units[0].goal}`,cta:"Empezar ahora",act:'data-start="0"'};
  if(due)return {t:`Repasa ${due} tarjeta${due===1?"":"s"} antes de seguir`,d:"Toma unos 2 minutos y evita que se te olviden las palabras que ya aprendiste.",cta:"Repasar",act:'data-tab="review"'};
  if(nx>=0&&p[nx]&&!p[nx].done)return {t:`Vuelve a intentar «${l.units[nx].t}»`,d:retryWhy(p[nx]).replace(/&nbsp;/g," "),cta:"Intentar de nuevo",act:`data-start="${nx}"`};
  if(tx>=GOAL()&&typeof aiAvailable==="function"&&aiAvailable())return {t:"Meta de hoy cumplida",d:"Si quieres seguir, practica una conversación con el tutor: es la mejor forma de soltarte.",cta:"Ir al tutor",act:'data-tab="tutor"'};
  if(nx>=0)return {t:`Sigue con la unidad ${nx+1}: «${l.units[nx].t}»`,d:l.units[nx].goal,cta:"Empezar lección",act:`data-start="${nx}"`};
  const ai=typeof aiAvailable==="function"&&aiAvailable(),lv=typeof lvlNow==="function"?lvlNow(S.lang):"A1",ex=typeof lvlDone==="function"&&lvlDone(S.lang,lv)&&!((S.cert||{})[S.lang]||{})[lv];
  if(ex)return {t:`Terminaste las unidades del nivel ${lv}`,d:"Presenta el examen del nivel para comprobar lo que aprendiste.",cta:`Presentar examen ${lv}`,act:`data-exam="${lv}"`};
  if(!ai)return {t:`Terminaste el ${lv} de ${l.name.toLowerCase()}`,d:"El siguiente nivel se prepara cuando abres Harf en claude.ai. Mientras, repasa tus tarjetas y vuelve a presentar el examen cuando quieras.",cta:"Ir al repaso",act:'data-tab="review"'};
  return {t:`Terminaste el ${lv} de ${l.name.toLowerCase()}`,d:"La siguiente unidad se está preparando. Mientras, repasa y conversa con el tutor.",cta:"Ir al repaso",act:'data-tab="review"'};
}
/* ---------- enganches ---------- */
const _rg=render;render=function(){
  _rg();
  renderOnb();
};
const _gc=gradeCard;gradeCard=function(ok){S.done.review=true;_gc(ok)};
document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;const d=t.dataset;
  if(d.onb){if(!onb)return;/* «Empezar sin avance» desde el perfil toca un botón de una bienvenida ya cerrada */const v=d.onb;
    if(v==="next"){onb.step++;renderOnb();onbTop()}
    else if(v==="back"){onb.step=Math.max(0,onb.step-1);renderOnb();onbTop()}
    else if(v.startsWith("lang:")){onb.lang=v.slice(5);S.lang=onb.lang;render()}
    else if(v.startsWith("goal:")){onb.goal=+v.slice(5);renderOnb()}
    else if(v==="start")finishOnb("start");
    else if(v==="panel"||v==="skip")finishOnb("panel");
    return}
  if(d.guide){const v=d.guide;
    if(v.startsWith("tip:")){S.tips[v.slice(4)]=true;save();render()}
    else if(v==="hidecl"){S.tips.clHidden=true;save();render()}
    else if(v==="start"){const p=prog(S.lang),nx=harfSig(L().units,p);startLesson(Math.max(0,nx))}
    else if(v==="review"||v==="tutor"||v==="script"){tab=v;if(v==="script"){S.tips.script=true;save()}render();window.scrollTo(0,0)}
    else if(v==="asst"&&typeof asstOpen!=="undefined"){asstOpen=true;render()}
  }
});
/* el primer render se hace al final de app.html, cuando ya cargaron todos los módulos */
