/* ================= IA: asistente, práctica extra y entrenador ================= */
const SPARK='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8zM19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9zM5 15l.7 1.8 1.8.7-1.8.7L5 20l-.7-1.8-1.8-.7 1.8-.7z"/></svg>';
function aiAvailable(){return typeof SAMPLE!=="undefined"&&!!SAMPLE}
const romHintFor=l=>l==="ar"?"transliteración latina":l==="zh"?"pinyin con tonos":"pronunciación escrita como se lee en español de México (la th inglesa se escribe «th»)";
function aiErr(e){const c=e&&e.code;return c==="not_granted"?"Para usar la IA, permite que Harf consulte a Claude cuando aparezca el aviso de claude.ai.":c==="rate_limited"?"Llegaste al límite de uso de IA por ahora. Intenta más tarde.":c==="invalid_json"?"La IA respondió en un formato inesperado. Intenta de nuevo.":"La IA no respondió. Intenta de nuevo."}
function md(t){
  let h=esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<em>$2</em>");
  const lines=h.split("\n"),out=[];let inl=false;
  for(const ln of lines){const m=ln.match(/^\s*(?:[-•]|\d+[.)])\s+(.*)/);
    if(m){if(!inl){out.push("<ul>");inl=true}out.push(`<li>${m[1]}</li>`)}
    else{if(inl){out.push("</ul>");inl=false}out.push(ln.trim()?`<p>${ln}</p>`:"")}}
  if(inl)out.push("</ul>");
  return fmt(out.join(""));
}

/* ---------- contexto actual del alumno ---------- */
function ctxNow(){
  const l=L(),p=prog(S.lang);let c=`Idioma que estudia: ${l.name}. Nivel A1. Sección abierta: ${PT[tab]||tab}.`;
  const done=l.units.map((u,i)=>p[i]?.done?`U${i+1} ${u.t}`:null).filter(Boolean);
  c+=` Unidades terminadas: ${done.length?done.join(", "):"ninguna"}.`;
  if(lesson&&tab==="path"){
    const u=LU(),s=lesson.steps[lesson.i];c+=`\nEstá en una lección: «${u.t}».`;
    if(s.k==="card")c+=` Mirando la palabra ${u.v[s.i][0]} (${u.v[s.i][1]}) = ${u.v[s.i][2]}.`;
    else if(s.k==="teach")c+=` Leyendo la explicación de gramática «${u.g[s.gi].h}»: ${unhtml(u.g[s.gi].b).slice(0,500)}`;
    else if(s.k==="check"){const q=u.g[s.gi].q[s.qi];c+=` Pregunta de gramática: ${q.q} Opciones: ${q.o.join(" / ")}.${lesson.ans?` Respuesta correcta: ${q.o[q.a]}.`:" (No le des la respuesta directa; dale una pista.)"}`}
    else if(s.k==="scene")c+=` Leyendo el diálogo: ${u.d.l.map(x=>`${x[0]}: ${x[1]} (${x[3]})`).join(" | ")}`;
    else if(s.k==="order"||s.k==="listen"){const se=u.s[s.si];c+=` Ejercicio de ordenar la frase «${se[2]}».${lesson.ans?` Solución: ${joinT(toks(se[0]))}.`:" (No le des la solución completa; dale una pista.)"}`}
    else if(s.k==="mc"||s.k==="type"||s.k==="spell"){const w=u.v[s.vi];c+=` Ejercicio de vocabulario sobre «${w[2]}».${lesson.ans?` Respuesta: ${w[0]}.`:" (No le des la respuesta directa; dale una pista.)"}`}
  }else{
    const cur=S.cur[S.lang],nx=l.units.findIndex((u,i)=>!p[i]?.done&&(i===0||p[i-1]?.done));const ui=cur?cur.u:nx;
    if(ui>=0){const u=l.units[ui];c+=`\nUnidad actual: «${u.t}». Gramática: ${u.g.map(g=>g.h).join("; ")}. Vocabulario: ${u.v.map(w=>w[0]+" = "+w[2]).join("; ")}.`}
  }
  return c;
}

/* ---------- asistente ---------- */
let asstOpen=false,asstBusy=false,asstLive="",asstErr="";
S.asst=S.asst||{};
const QUICK=["¿Cómo se dice…?","Explícame la gramática de esta unidad con ejemplos","Dame 5 frases útiles para hoy","¿Cuál es la diferencia entre…?","Ayúdame con la pronunciación"];
function asstMsgs(){S.asst=S.asst||{};return S.asst[S.lang]=S.asst[S.lang]||[]}
const SENDI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
function renderAsst(){
  const el=$("#asst");if(!el)return;el.hidden=!asstOpen;document.body.classList.toggle("asstopen",asstOpen);
  if(!asstOpen){el.innerHTML="";return}
  const ms=asstMsgs(),l=L(),busy=asstBusy||!aiAvailable();
  el.innerHTML=`<div class="sheetw"><div class="scrim" data-act="asstclose"></div><section class="sheet tall" role="dialog" aria-modal="true" aria-label="Asistente de ${esc(l.name.toLowerCase())}"><div class="grab"></div>
   <header class="shh"><div class="grow"><h2>Asistente de ${esc(l.name.toLowerCase())}</h2><small>${lesson&&tab==="path"?"Ve tu ejercicio actual":"Conoce tu curso"}</small></div>
     ${ms.length?`<button class="btn text" data-act="asstclear">Borrar</button>`:""}<button class="ib" data-act="asstclose" aria-label="Cerrar">${XI}</button></header>
   <div class="shb" id="asstbody"><div class="asst-body">
     ${!aiAvailable()?`<div class="empty"><b>El asistente funciona dentro de claude.ai</b>Abre Harf desde la app de Claude para preguntarle.</div>`:""}
     ${!ms.length&&aiAvailable()?`<div class="asst-hello"><p>Pregúntame lo que quieras de ${esc(l.name.toLowerCase())}: cómo se dice algo, por qué una frase va así o cómo se pronuncia.</p><div class="qchips">${QUICK.slice(0,4).map((q,i)=>`<button class="chip" data-quick="${i}">${esc(q)}</button>`).join("")}</div></div>`:""}
     ${ms.map(m=>m.who==="me"?`<div class="am me">${esc(m.text)}</div>`:`<div class="am ai">${md(m.text)}</div>`).join("")}
     ${asstBusy?`<div class="am ai" id="asstlive">${asstLive?md(asstLive):'<span class="typing" style="padding:4px 0!important"><span></span><span></span><span></span></span>'}</div>`:""}
     ${asstErr?`<p class="derr">${esc(asstErr)}</p>`:""}</div></div>
   <form class="shf chatin" data-form="asst"><textarea id="asstbox" rows="1" placeholder="Escribe tu pregunta" aria-label="Tu pregunta" ${busy?"disabled":""}></textarea><button class="send" type="submit" aria-label="Enviar" ${busy?"disabled":""}>${SENDI}</button></form>
  </section></div>`;
  const b=$("#asstbody");if(b)b.scrollTop=b.scrollHeight;
}
async function asstAsk(q){
  if(!aiAvailable()||asstBusy)return;const ms=asstMsgs(),l=L();
  ms.push({who:"me",text:q});asstBusy=true;asstLive="";asstErr="";renderAsst();
  const hist=ms.slice(-10,-1).map(m=>(m.who==="me"?"Alumno: ":"Asistente: ")+m.text).join("\n");
  const prompt=`Eres el asistente de Harf, una app para aprender ${l.name} desde el español (alumno de México, nivel ${LV()}).
Responde en español, claro, cálido y directo. Sé breve (unas 120 palabras) salvo que pida más detalle. Usa listas cortas cuando ayuden.
Cada vez que escribas algo en ${l.name}, ponlo en negritas y añade entre paréntesis su ${romHintFor(S.lang)} y su traducción.${S.lang==="ar"?" Escribe el árabe con vocales (tashkīl).":""}${S.lang==="zh"?" Usa caracteres simplificados.":""}
Si el alumno está resolviendo un ejercicio y aún no responde, dale una pista, no la solución.
No inventes reglas: si algo depende del dialecto o del contexto, dilo.

Contexto del alumno:
${ctxNow()}
${hist?`\nConversación previa:\n${hist}\n`:""}
Pregunta del alumno: ${q}`;
  try{
    const r=await SAMPLE(prompt,{modelTier:"default",cache:false,onText:({text})=>{asstLive=text;const el=$("#asstlive");if(el){el.innerHTML=md(text);const b=$("#asstbody");if(b)b.scrollTop=b.scrollHeight}}});
    ms.push({who:"ai",text:r.text});if(ms.length>30)ms.splice(0,ms.length-30);save();
  }catch(e){asstErr=aiErr(e);if(e&&e.text){ms.push({who:"ai",text:e.text});}}
  asstBusy=false;asstLive="";renderAsst();
}

/* ---------- práctica extra generada ---------- */
let pracBusy=null;
async function aiPractice(ui){
  if(!aiAvailable()){toast("La IA funciona dentro de claude.ai.");return}
  if(pracBusy!=null)return;const l=L(),lang0=S.lang,u=l.units[ui];if(!u)return;
  pracBusy=ui;render();toast("Preparando ejercicios nuevos…");
  const prompt=`Crea ejercicios NUEVOS de ${l.name} para un hispanohablante de nivel ${LV()}, sobre la unidad «${u.t}».
Objetivo de la unidad: ${u.goal}
Vocabulario que ya conoce: ${u.v.map(w=>w[0]+" = "+w[2]).join("; ")}
Gramática que ya conoce: ${u.g.map(g=>g.h+": "+unhtml(g.b).slice(0,220)).join(" || ")}
Reglas:
- Usa solo ese vocabulario y esa gramática (puedes combinarlos de formas nuevas). No repitas frases idénticas a estas: ${u.s.map(s=>s[2]).join("; ")}.
- "v": 8 expresiones cortas (1 a 4 palabras) útiles en la vida real, distintas entre sí.
- "s": 6 frases completas de 3 a 7 palabras. En "t" separa CADA palabra con un espacio${S.lang==="zh"?" (en chino, separa por palabras, por ejemplo: 我 是 学生)":""}, sin signos de puntuación al final.
- ${S.lang==="ar"?"Árabe estándar con vocales (tashkīl).":S.lang==="zh"?"Caracteres simplificados.":"Ortografía correcta."}
- "r" es la ${romHintFor(S.lang)}; "es" la traducción natural al español de México.
Devuelve SOLO JSON con esta forma: {"v":[{"t":"","r":"","es":""}],"s":[{"t":"","r":"","es":""}]}`;
  try{
    const r=await SAMPLE.json(prompt,{modelTier:"default",cache:false});
    const ok=x=>x&&typeof x.t==="string"&&x.t.trim()&&typeof x.es==="string";
    const v=(r&&Array.isArray(r.v)?r.v:[]).filter(ok).map(x=>[x.t.trim(),String(x.r||""),x.es.trim()]);
    const ss=(r&&Array.isArray(r.s)?r.s:[]).filter(ok).map(x=>[x.t.trim().replace(/[.。!！?？،؟]+$/,"").replace(/\s+/g," "),String(x.r||""),x.es.trim()]).filter(x=>toks(x[0]).length>=2);
    const uniq=a=>a.filter((x,i)=>a.findIndex(y=>y[0]===x[0]||y[2]===x[2])===i);
    const V=uniq(v).slice(0,8),SS=uniq(ss).slice(0,6);
    if(V.length<5||SS.length<4)throw {code:"invalid_json"};
    if(S.lang!==lang0){pracBusy=null;render();return}
    const syn={t:"Práctica extra · "+u.t,goal:u.goal,v:V,s:SS,g:u.g,d:u.d,c:u.c,ai:true};
    lesson={lang:lang0,u:ui,syn,steps:buildAISteps(syn),i:0,res:{},ans:null,x:{}};
    tab="path";window.scrollTo(0,0);
  }catch(e){toast(aiErr(e))}
  pracBusy=null;render();autoAudio();
}
function buildAISteps(u){
  const l=L(),tts=hasVoice(l.tts),nv=u.v.length,ns=u.s.length,st=[];
  st.push(mkMatch(range(Math.min(5,nv))));
  const vs=shuffle(range(nv)),types=tts?["meaning","word","listen","word","meaning"]:["meaning","word","meaning","word","meaning"];
  vs.slice(0,5).forEach((vi,k)=>st.push({k:"mc",vi,type:types[k],opts:vOpts(u.v,vi,false)}));
  const ss=shuffle(range(ns));
  ss.slice(0,3).forEach(si=>st.push(mkOrder(u,si,"order")));
  ss.slice(3,5).forEach(si=>st.push(mkOrder(u,si,tts?"listen":"order")));
  if(l.typing)vs.slice(5).filter(vi=>canTypeW(u.v[vi])).slice(0,2).forEach(vi=>st.push({k:"type",vi}));
  const gq=[];(u.g||[]).forEach((g,gi)=>(g.q||[]).forEach((q,qi)=>gq.push([gi,qi])));
  if(gq.length){const [gi,qi]=gq[Math.random()*gq.length|0];st.push({k:"check",gi,qi,perm:shuffle(range(u.g[gi].q[qi].o.length)),again:true})}
  const head=st.shift();const rest=shuffle(st);
  return [head,...rest,{k:"wrap"}];
}

/* ---------- entrenador ---------- */
let coachBusy=false,coachErr="";
S.coach=S.coach||{};
function coachData(){
  const l=L(),p=prog(S.lang),Q=srs(S.lang);
  const weak=Object.entries(Q).filter(([,c])=>c.box<=2).map(([k])=>{const w=findWord(S.lang,k);return w?`${w[0]} (${w[2]})`:null}).filter(Boolean).slice(0,15);
  return {idioma:l.name,unidades:l.units.map((u,i)=>({n:i+1,titulo:u.t,gramatica:u.g.map(g=>g.h),estado:p[i]?.done?"terminada":(i===0||p[i-1]?.done)?"disponible":"bloqueada",mejor:p[i]?.best!=null?Math.round(p[i].best*100)+"%":null,fallos_ultimo_intento:(p[i]?.missed||[]).map(m=>m.join(" = "))})),
    en_curso:S.cur[S.lang]?{unidad:S.cur[S.lang].u+1,avance:Math.round(S.cur[S.lang].i/(S.cur[S.lang].steps.length-1)*100)+"%"}:null,
    repaso_pendiente:dueList(S.lang).length,palabras_debiles:weak,racha_dias:S.streak,xp_hoy:S.today.d===dayStr()?S.today.xp:0,meta_diaria_xp:GOAL(),
    xp_ultimos_7_dias:range(7).map(i=>(S.hist||{})[dayStr(new Date(Date.now()-i*864e5))]||0).reverse()};
}
async function runCoach(){
  if(!aiAvailable()||coachBusy)return;coachBusy=true;coachErr="";render();
  const prompt=`Eres el entrenador personal de idiomas de un alumno hispanohablante (nivel ${LV()}) en la app Harf. Analiza sus datos y dile qué hacer HOY.
Datos (JSON):
${JSON.stringify(coachData())}
Reglas:
- "resumen": 1 o 2 frases en español, directas y motivadoras, con algo concreto de sus datos (por ejemplo, qué domina y qué le cuesta).
- "pasos": exactamente 3 pasos ordenados por prioridad, cada uno realizable hoy en 5-15 minutos. Si hay fallos, nombra el tema o la palabra concreta.
- "accion" debe ser una de: "lesson" (hacer o continuar una lección), "review" (repaso de tarjetas), "practice" (práctica extra con IA de una unidad ya disponible), "tutor" (conversación de una unidad disponible), "grammar" (leer gramática). "unidad" es el número de unidad (1-${L().units.length}) cuando aplique; solo unidades terminadas o disponibles.
Devuelve SOLO JSON: {"resumen":"","pasos":[{"titulo":"","detalle":"","accion":"","unidad":1}]}`;
  try{
    const r=await SAMPLE.json(prompt,{modelTier:"default",cache:false});
    const p=prog(S.lang),okU=n=>Number.isInteger(n)&&n>=1&&n<=L().units.length&&(n===1||p[n-2]?.done);
    const pasos=(r&&Array.isArray(r.pasos)?r.pasos:[]).filter(x=>x&&x.titulo&&["lesson","review","practice","tutor","grammar"].includes(x.accion)).map(x=>({titulo:String(x.titulo),detalle:String(x.detalle||""),accion:x.accion,unidad:okU(x.unidad)?x.unidad:null})).slice(0,3);
    if(!r||!r.resumen||!pasos.length)throw {code:"invalid_json"};
    S.coach[S.lang]={d:dayStr(),at:Date.now(),resumen:String(r.resumen),pasos};save();
  }catch(e){coachErr=aiErr(e)}
  coachBusy=false;render();
}
const ACTL={lesson:"Ir",review:"Repasar",practice:"Practicar con IA",tutor:"Conversar",grammar:"Leer"};
function coachCard(){
  if(!aiAvailable())return "";
  S.coach=S.coach||{};const c=S.coach[S.lang],fresh=c&&c.d===dayStr();
  const head=`<div class="ch"><b>${SPARK}Plan de hoy</b>${c?`<button class="btn text" data-act="coach" ${coachBusy?"disabled":""}>${coachBusy?"Analizando…":"Actualizar"}</button>`:""}</div>`;
  if(!c)return `<section class="card coach">${head}<p>Reviso tus errores y tu repaso pendiente y te armo un plan de 3 pasos.</p>${coachErr?`<p class="derr">${esc(coachErr)}</p>`:""}<button class="btn sec wide" data-act="coach" ${coachBusy?"disabled":""}>${coachBusy?'<span class="spin"></span>Analizando tu avance…':"Armar mi plan de hoy"}</button></section>`;
  return `<section class="card coach">${head}<p>${esc(c.resumen)}${fresh?"":" (plan de otro día)"}</p>
    <ol class="csteps">${c.pasos.map((x,k)=>`<li><div class="grow"><b>${esc(x.titulo)}</b><span>${esc(x.detalle)}</span></div><button class="btn sec sm" data-coach="${k}">${ACTL[x.accion]}</button></li>`).join("")}</ol>${coachErr?`<p class="derr">${esc(coachErr)}</p>`:""}</section>`;
}
function doCoach(k){
  const c=S.coach&&S.coach[S.lang],x=c&&Array.isArray(c.pasos)&&c.pasos[k];if(!x)return;const ui=x.unidad&&L().units[x.unidad-1]?x.unidad-1:null;
  if(x.accion==="review"){tab="review";render()}
  else if(x.accion==="grammar"){tab="grammar";render()}
  else if(x.accion==="tutor"){tab="tutor";if(ui!=null&&(!tState()||tState().u!==ui)){S.tutor[S.lang]={u:ui,msgs:[]};save();render();tutorTurn()}else render()}
  else if(x.accion==="practice"&&ui!=null)aiPractice(ui);
  else if(x.accion==="practice"){tab="path";render()}
  else if(x.accion==="lesson"){const cur=S.cur[S.lang];if(cur&&(ui==null||cur.u===ui)){lesson=cur;tab="path";render();autoAudio()}else if(ui!=null)startLesson(ui);else{tab="path";render()}}
  window.scrollTo(0,0);
}

/* ---------- eventos (sin botón flotante: el asistente se abre desde la cabecera y la lección) ---------- */
const _render=render;render=function(){_render();renderAsst()};
document.addEventListener("click",e=>{
  const t=e.target.closest("button,[data-act]");if(!t)return;const d=t.dataset;
  if(d.act==="asst"){asstOpen=true;render();setTimeout(()=>{const b=$("#asstbox");if(b)b.focus()},50)}
  else if(d.act==="asstclose"){asstOpen=false;render()}
  else if(d.act==="asstclear"){S.asst[S.lang]=[];save();renderAsst()}
  else if(d.quick!==undefined){const q=QUICK[+d.quick];if(q.endsWith("…?")){const b=$("#asstbox");if(b){b.value=q.replace("…?"," ");b.focus()}}else asstAsk(q)}
  else if(d.aiprac!==undefined)aiPractice(+d.aiprac);
  else if(d.act==="coach")runCoach();
  else if(d.coach!==undefined)doCoach(+d.coach);
});
document.addEventListener("submit",e=>{
  if(!e.target||!e.target.dataset||e.target.dataset.form!=="asst")return;
  e.preventDefault();e.stopImmediatePropagation();const b=$("#asstbox"),v=b&&b.value.trim();if(v)asstAsk(v);
},true);
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&asstOpen){e.stopImmediatePropagation();asstOpen=false;render()}
  if(e.key==="Enter"&&!e.shiftKey&&document.activeElement&&document.activeElement.id==="asstbox"){e.preventDefault();e.stopImmediatePropagation();const v=document.activeElement.value.trim();if(v)asstAsk(v)}
},true);

