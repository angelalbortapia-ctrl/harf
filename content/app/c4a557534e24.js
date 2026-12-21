/* ================= ESCUELA: niveles A1–C2, exámenes, insignias de nivel y diccionario ================= */
const LEVELS=[["A1","Principiante"],["A2","Básico"],["B1","Intermedio"],["B2","Intermedio alto"],["C1","Avanzado"],["C2","Maestría"]];
const SYL={
 A2:[["Mi casa y mi barrio","Describir dónde vives, qué hay cerca y cómo es tu casa."],["Lo que hice ayer","Contar acciones terminadas en el pasado."],["De compras y ropa","Comprar ropa, comparar precios, tallas y colores."],["El cuerpo y la salud","Decir qué te duele, ir al médico y a la farmacia."],["Planes para el fin de semana","Hablar del futuro, invitar y aceptar o rechazar."],["Viajes y transporte","Comprar boletos, preguntar horarios y moverte por la ciudad."],["Gustos y tiempo libre","Hablar de pasatiempos, deportes y lo que sabes hacer."],["Recuerdos de mi infancia","Describir cómo eran las cosas antes y lo que solías hacer."]],
 B1:[["El trabajo","Hablar de tu empleo, tu rutina laboral y tus responsabilidades."],["Contar una experiencia","Narrar una historia con orden: antes, después y mientras."],["Dar mi opinión","Expresar y justificar opiniones, estar de acuerdo o no."],["Si pasara…","Plantear condiciones posibles e hipotéticas."],["Noticias y medios","Entender y comentar una noticia sencilla."],["Relaciones personales","Hablar de amistad, pareja y familia con más matices."],["Problemas de la ciudad","Quejarte, pedir soluciones y proponer cambios."],["Fiestas y tradiciones","Explicar celebraciones y costumbres del país."]],
 B2:[["Debatir un tema","Argumentar a favor y en contra con conectores."],["Ciencia y tecnología","Explicar cómo funciona algo y sus efectos."],["Historia del país","Narrar hechos históricos y sus consecuencias."],["Economía y dinero","Hablar de finanzas personales, precios y empleo."],["Medio ambiente","Hablar de causas, consecuencias y soluciones."],["Arte y cine","Reseñar una película, un libro o una obra."],["Salud y bienestar","Hablar de hábitos, estrés y recomendaciones."],["Sociedad y política","Comentar temas sociales con lenguaje formal."]],
 C1:[["Escribir un ensayo","Estructurar un texto argumentativo formal."],["Humor y refranes","Entender dichos, ironía y expresiones idiomáticas."],["Lenguaje académico","Leer y producir textos académicos."],["Prensa y editoriales","Analizar el tono y la postura de un artículo."],["Negociar","Negociar con cortesía y precisión."],["Registros y dialectos","Distinguir lo formal, lo coloquial y las variantes regionales."]],
 C2:[["Retórica y estilo","Usar recursos de estilo para convencer y emocionar."],["Traducción de matices","Traducir con precisión entre el español y el idioma."],["Literatura y poesía","Leer y comentar textos literarios auténticos."],["Proyecto final","Producir un texto o discurso propio de alto nivel."]]
};
const SYLL=[];LEVELS.slice(1).forEach(([k])=>SYL[k].forEach(x=>SYLL.push([k,...x])));
const STATIC={};for(const k in HARF)STATIC[k]=HARF[k].units.length;
S.gen=S.gen||{};S.cert=S.cert||{};
/* Una unidad generada guardada (localStorage o Drive) solo se agrega si tiene la forma mínima; si falta una, se detiene para no desfasar los índices */
function genOk(x){const A=Array.isArray;return !!x&&typeof x==="object"&&typeof x.t==="string"&&A(x.v)&&x.v.length>=4&&x.v.every(w=>A(w)&&typeof w[0]==="string"&&typeof w[2]==="string")&&A(x.g)&&x.g.length>=1&&x.g.every(g=>g&&typeof g.h==="string"&&typeof g.b==="string"&&A(g.q)&&g.q.length&&g.q.every(q=>q&&A(q.o)&&q.o.length>=2&&Number.isInteger(q.a)&&q.a>=0&&q.a<q.o.length))&&x.d&&A(x.d.l)&&x.d.l.length>=4&&x.d.l.every(l=>A(l)&&l.length>=4)&&A(x.s)&&x.s.length>=4&&x.s.every(s=>A(s)&&typeof s[0]==="string"&&s[0].trim().split(" ").length>=2)}
function applyGen(lang){const g=Array.isArray(S.gen[lang])?S.gen[lang]:[],u=HARF[lang].units;for(let i=u.length-STATIC[lang];i<g.length&&i<SYLL.length;i++){if(!genOk(g[i]))break;u.push(g[i])}}
for(const k in HARF)applyGen(k);
function lvlOf(lang,i){return i<STATIC[lang]?"A1":(HARF[lang].units[i]&&HARF[lang].units[i].lvl)||SYLL[i-STATIC[lang]][0]}
function totalUnits(lang){return STATIC[lang]+SYLL.length}
/* nivel en curso: el de la primera unidad sin aprobar (o el último con unidades) */
function lvlNow(l){const p=prog(l),U=HARF[l].units;const i=U.findIndex((u,k)=>!p[k]?.done);return lvlOf(l,i<0?U.length-1:i)}
unitPct=function(l){const lv=lvlNow(l),p=prog(l),us=lvlUnits(l,lv),need=lv==="A1"?STATIC[l]:SYL[lv].length;return Math.min(1,us.filter(i=>p[i]?.done).length/need)};

/* ---------- generar la siguiente unidad con IA ---------- */
let genBusy=null,genErr="",genT=null;
const ROMS={tr:"pronunciación escrita como se lee en español de México, con la sílaba tónica acentuada; la ü se escribe ü y la ı se escribe ı (nunca «iu» ni «e»); los sufijos de persona (-ım, -sın, -yım…) no llevan acento (ej.: mer-ja-bá, öö-ren-yí-yim)",ar:"transliteración con macrones y signos (ej.: as-salāmu ʿalaykum, ḥ, ṣ, ʿ)",en:"pronunciación escrita como se lee en español de México; la th sorda se escribe «th» (ej.: jáu ar iu, thénk iu)",zh:"pinyin con marcas de tono (ej.: nǐ hǎo)",fr:"pronunciación escrita como se lee en español de México; «zh» = j francesa, «ü» = u francesa, «ö» = eu (ej.: bon-zhúr, mer-sí)"};
function cleanB(h){return String(h||"").replace(/<(?!\/?b>|br\s*\/?>)[^>]*>/gi,"").slice(0,1600)}
const str=(x,n)=>typeof x==="string"&&x.trim()?x.trim().slice(0,n||400):null;
function validUnit(r,lvl,title){
  if(!r||typeof r!=="object")return null;
  const v=(Array.isArray(r.v)?r.v:[]).map(x=>Array.isArray(x)?[str(x[0],80),str(x[1],120)||"",str(x[2],160),str(x[3],240)||""]:null).filter(x=>x&&x[0]&&x[2]).map(x=>x[3]?x:x.slice(0,3));
  const g=(Array.isArray(r.g)?r.g:[]).map(x=>{if(!x||!str(x.h)||!str(x.b,2000))return null;
    const q=(Array.isArray(x.q)?x.q:[]).map(y=>y&&str(y.q)&&Array.isArray(y.o)&&y.o.length>=2&&Number.isInteger(y.a)&&y.a>=0&&y.a<y.o.length?{q:str(y.q),o:y.o.slice(0,4).map(o=>String(o).slice(0,160)),a:Math.min(y.a,3),why:str(y.why,300)||""}:null).filter(Boolean).slice(0,3);
    const tb=Array.isArray(x.tb)&&x.tb.length>1&&x.tb.every(rw=>Array.isArray(rw))?x.tb.slice(0,10).map(rw=>rw.slice(0,6).map(c=>String(c).slice(0,120))):null;
    const ex=(Array.isArray(x.ex)?x.ex:[]).map(e=>Array.isArray(e)&&str(e[0])&&str(e[2])?[str(e[0],200),str(e[1],200)||"",str(e[2],200)]:null).filter(Boolean).slice(0,5);
    return q.length?{h:str(x.h,120),b:cleanB(x.b),tb,ex,q}:null}).filter(Boolean).slice(0,3);
  const dl=r.d&&Array.isArray(r.d.l)?r.d.l.map(x=>Array.isArray(x)&&str(x[0])&&str(x[1])&&str(x[3])?[str(x[0],40),str(x[1],300),str(x[2],300)||"",str(x[3],300)]:null).filter(Boolean).slice(0,12):[];
  const s=(Array.isArray(r.s)?r.s:[]).map(x=>Array.isArray(x)&&str(x[0])&&str(x[2])?[x[0].trim().replace(/[.。!！?？،؟]+$/,"").replace(/\s+/g," ").slice(0,200),str(x[1],200)||"",str(x[2],200)]:null).filter(x=>x&&x[0].split(" ").length>=2).slice(0,10);
  if(v.length<10||g.length<2||dl.length<5||s.length<5)return null;
  const tokOk=s.every(x=>!/[,;:]$/.test(x[0]));if(!tokOk)return null;
  return {lvl,ai:true,t:str(r.t,80)||title,goal:str(r.goal,300)||"",v:v.slice(0,18),g,d:{set:str(r.d.set,300)||"",l:dl},s,c:str(r.c,700)||""};
}
async function genNext(lang){
  if(genBusy||typeof SAMPLE==="undefined"||!SAMPLE)return;
  const l=HARF[lang],idx=l.units.length,k=idx-STATIC[lang];if(k>=SYLL.length)return;
  const [lvl,title,aim]=SYLL[k];genBusy=lang+idx;genErr="";render();
  const prevV=[];l.units.forEach(u=>u.v.forEach(w=>prevV.push(w[0])));
  const prevG=l.units.map(u=>u.g.map(g=>g.h)).flat();
  const prompt=`Eres el jefe académico de una escuela de idiomas. Diseña una unidad COMPLETA de ${l.name}${lang==="ar"?" (árabe estándar moderno)":""} para hispanohablantes de México, nivel MCER ${lvl}.
Tema de la unidad: «${title}». Objetivo comunicativo: ${aim}
El alumno ya domina esta gramática (no la repitas; construye sobre ella y elige el siguiente paso natural del programa estándar de ${lvl} para este idioma): ${prevG.slice(-40).join("; ")}.
Vocabulario que ya conoce (no lo repitas): ${prevV.slice(-160).join(", ")}.
Requisitos de calidad:
- "v": 15 palabras o expresiones nuevas, útiles y frecuentes, del nivel ${lvl}. Formato [palabra, pronunciación, significado, nota de uso opcional].
- "g": 2 o 3 temas de gramática del nivel ${lvl}. Cada uno con "h" (título corto), "b" (explicación clara en español de 90 a 160 palabras; puedes usar <b> y <br>), "tb" (tabla como lista de filas; la primera fila son los encabezados), "ex" (3 ejemplos [frase, pronunciación, traducción]) y "q" (2 preguntas de opción múltiple con 3 opciones, "a" = índice de la correcta, varía su posición, y "why" con la explicación).
- "d": un diálogo realista de 8 líneas sobre el tema: "set" describe la situación y "l" es una lista de [nombre, texto, pronunciación, traducción].
- "s": 8 frases clave de 3 a 9 palabras. En el texto separa CADA palabra con un espacio${lang==="zh"?" (en chino separa por palabras: 我 想 去 北京)":""} y no pongas puntuación al final.
- "c": una nota cultural interesante y verdadera de 2 o 3 frases.
- "t": título en español; "goal": objetivo en una frase.
- La pronunciación siempre es ${ROMS[lang]}.${lang==="ar"?" Escribe el árabe con todas las vocales (tashkīl).":""}${lang==="zh"?" Usa caracteres simplificados.":""}
- Todo el texto explicativo, en español de México. Sé preciso: nada inventado.
Devuelve SOLO el objeto JSON: {"t":"","goal":"","v":[],"g":[],"d":{"set":"","l":[]},"s":[],"c":""}`;
  let u=null;
  for(const tier of ["complex","default"]){
    try{const r=await SAMPLE.json(prompt,{modelTier:tier,cache:false});u=validUnit(r,lvl,title);if(u)break}catch(e){genErr=aiErr(e);if(e&&(e.code==="not_granted"||e.code==="rate_limited"))break}
  }
  if(u&&HARF[lang].units.length===idx){S.gen[lang]=S.gen[lang]||[];S.gen[lang][k]=u;HARF[lang].units.push(u);genErr="";save();if(typeof schedulePush==="function")schedulePush(true);if(typeof syncLibrary==="function")syncLibrary()}
  else if(!genErr)genErr="No se pudo preparar la siguiente unidad. Toca para intentar de nuevo.";
  genBusy=null;render();
}
function maybeGen(){genT=null;const l=L(),p=prog(S.lang),n=l.units.length;if(n-STATIC[S.lang]>=SYLL.length||genBusy||genErr)return;
  if(n===0||p[n-2]?.done||p[n-1]?.done)genNext(S.lang)}

/* ---------- exámenes por nivel ---------- */
function lvlUnits(lang,lv){return HARF[lang].units.map((u,i)=>i).filter(i=>lvlOf(lang,i)===lv)}
function lvlDone(lang,lv){const p=prog(lang),us=lvlUnits(lang,lv),need=lv==="A1"?STATIC[lang]:SYL[lv].length;return us.length>=need&&us.every(i=>p[i]?.done)}
function startExam(lv){
  const l=L(),us=lvlUnits(S.lang,lv);
  const U={t:`Examen de nivel ${lv}`,goal:`Demuestra lo que aprendiste en el nivel ${lv}.`,v:[],s:[],g:[],d:{set:"Examen",l:[]},c:"",exam:lv};
  /* sin duplicados: la misma palabra, frase o traducción en dos unidades daría dos opciones correctas */
  const seen=new Set(),add=(arr,x,k)=>{if(seen.has(k))return;seen.add(k);arr.push(x)};
  us.forEach(i=>{const u=l.units[i];u.v.forEach(w=>add(U.v,w,"v"+w[0]));u.s.forEach(x=>add(U.s,x,"s"+x[0]));U.g.push(...u.g);u.d.l.forEach(x=>add(U.d.l,x,"d"+x[3]))});
  if(U.v.length<4||U.s.length<2){toast("Todavía no hay contenido suficiente para este examen.");return}
  const tts=hasVoice(l.tts),nv=U.v.length,ns=U.s.length,st=[];
  const vs=shuffle(range(nv)).slice(0,12),types=tts?["meaning","word","listen"]:["meaning","word"];
  vs.forEach((vi,k)=>st.push({k:"mc",vi,type:types[k%types.length],opts:vOpts(U.v,vi,false)}));
  shuffle(range(ns)).slice(0,7).forEach((si,k)=>st.push(mkOrder(U,si,tts&&k%3===2?"listen":"order")));
  const gq=[];U.g.forEach((g,gi)=>g.q.forEach((q,qi)=>gq.push([gi,qi])));
  shuffle(gq).slice(0,7).forEach(([gi,qi])=>st.push({k:"check",gi,qi,perm:shuffle(range(U.g[gi].q[qi].o.length)),again:true}));
  const nl=U.d.l.length;shuffle(range(nl)).slice(0,4).forEach(li=>st.push(mkSceneQ(U.d.l,li)));
  if(l.typing)shuffle(range(nv)).filter(vi=>canTypeW(U.v[vi])).slice(0,3).forEach(vi=>st.push({k:"type",vi}));
  lesson={lang:S.lang,u:0,syn:U,exam:lv,steps:[{k:"intro"},...shuffle(st),{k:"wrap"}],i:0,res:{},ans:null,x:{}};
  tab="path";window.scrollTo(0,0);render();
}
const _commitS=commit;commit=function(score,ok){
  const ex=lesson&&lesson.exam;_commitS(score,ok);
  if(ex&&!lesson.certDone){lesson.certDone=true;S.cert[S.lang]=S.cert[S.lang]||{};const prev=S.cert[S.lang][ex];
    if(score>=.8&&(!prev||score>prev.score)){S.cert[S.lang][ex]={score,date:dayStr()};save();certDoc(S.lang,ex,score)}}
};
async function certDoc(lang,lv,score){
  if(typeof MCP==="undefined"||!MCP||!S.drive.linked)return;
  try{const fid=await langFolder(lang),l=HARF[lang],us=lvlUnits(lang,lv);
    const md=`# Insignia de nivel ${lv} · ${l.name}\n\n**Harf**\n\nAprobaste el examen del nivel **${lv} (${LEVELS.find(x=>x[0]===lv)[1]})** de **${l.name.toLowerCase()}** con **${Math.round(score*100)} %**.\n\n**Fecha:** ${new Date().toLocaleDateString("es-MX",{day:"numeric",month:"long",year:"numeric"})}\n\n## Lo que cubre el nivel\n\n`+us.map(i=>`- Unidad ${i+1}: ${l.units[i].t} — ${l.units[i].g.map(g=>g.h).join("; ")}`).join("\n")+`\n`;
    const c=await dcall("create_file",{title:`Insignia de nivel ${lv} · ${l.name}`,parentId:fid,textContent:md,contentMimeType:"text/markdown"});
    S.cert[lang][lv].url=pickUrl(c)||(pickId(c)?`https://docs.google.com/document/d/${pickId(c)}/edit`:"");save();schedulePush(true);render();
  }catch(e){window.__hc&&__hc(e)}
}

/* ---------- álbum del nivel actual (panel) y mapa del curso (hoja) ---------- */
function ucard(u,i,cur,here){const C=CITY[S.lang],p=prog(S.lang),done=p[i]?.done,open=i===0||p[i-1]?.done,inprog=cur&&cur.u===i,col=C.pal[i%C.pal.length];
  const [k]=typeof unitOfLevel==="function"?unitOfLevel(i):[i+1];
  const pc=inprog?Math.round((typeof lessonProgress==="function"?lessonProgress(cur).frac:cur.i/(cur.steps.length-1))*100):0;
  const act=!open?"disabled":inprog?'data-resume="1"':`data-start="${i}"`;
  return `<button class="pc ${open?"":"locked"} ${here?"here":""} ${done?"done":""}" style="--pc:${col}" ${act} aria-label="Unidad ${k}: ${esc(u.t)}${done?`, aprobada con ${Math.round((p[i].best||0)*100)} %`:open?"":", bloqueada"}">
    <span class="pcn">${u.read?(S.lang==="zh"?"Tonos · ":"Lectura · "):""}Unidad ${k}</span><b>${esc(u.t)}</b>
    <span class="stmp">${open?k:LOCK}</span>${UICON(S.lang,i,u)}
    ${done?`<span class="mark">${Math.round((p[i].best||0)*100)}%<small>✓</small></span>`:""}
    <span class="pcs">${inprog?`<i style="--w:${pc}%"></i>${pc}&nbsp;%`:done?"":open?partTxt(i):""}</span></button>`}
function schoolJourney(){
  const l=L(),p=prog(S.lang),cur=S.cur[S.lang],lv=lvlNow(S.lang),nm=(LEVELS.find(x=>x[0]===lv)||[])[1];
  const ids=lvlUnits(S.lang,lv),tot=lv==="A1"?STATIC[S.lang]:SYL[lv].length,done=ids.filter(i=>p[i]?.done).length;
  const N=typeof nowState==="function"?nowState():{},here=N.u!=null?N.u:-1;
  const cert=(S.cert[S.lang]||{})[lv],examReady=lvlDone(S.lang,lv);
  let ghost="";
  if(lv!=="A1"||examReady){const k=l.units.length-STATIC[S.lang];if(k<SYLL.length&&SYLL[k][0]===(lv==="A1"?"A2":lv)&&(lv!=="A1"||cert||examReady)){const ai=typeof aiAvailable==="function"&&aiAvailable(),busy=genBusy===S.lang+l.units.length;
    ghost=`<button class="pc ghost" ${ai&&genErr&&!busy?'data-act="regen"':"disabled"}><span class="pcn">${SYLL[k][0]} · Unidad ${k+1-(SYLL.findIndex(x=>x[0]===SYLL[k][0]))}</span><b>${esc(SYLL[k][1])}</b><span class="pcs">${!ai?"Se prepara al abrir Harf en claude.ai":busy?'<span class="spin"></span>Preparando…':genErr?"Toca para reintentar":"Se prepara en un momento"}</span></button>`}}
  const exam=`<button class="pc exam ${cert?"gold":""} ${examReady?"":"locked"}" ${examReady?`data-exam="${lv}"`:"disabled"}><span class="pcn">Insignia de nivel</span><b>Examen ${lv}</b><span class="stmp">${examReady?lv:LOCK}</span><span class="ugl">${lv}</span><span class="pcs">${cert?`Aprobado · ${Math.round(cert.score*100)}&nbsp;%`:examReady?"Presentar examen":`Termina las ${tot} unidades`}</span></button>`;
  /* el examen del nivel anterior sigue a la mano mientras no se apruebe */
  const li=LEVELS.findIndex(x=>x[0]===lv),pv=li>0?LEVELS[li-1][0]:null,pend=pv&&lvlDone(S.lang,pv)&&!(S.cert[S.lang]||{})[pv]?`<button class="pc exam" data-exam="${pv}"><span class="pcn">Insignia de nivel</span><b>Examen ${pv}</b><span class="stmp">${pv}</span><span class="ugl">${pv}</span><span class="pcs">Presentar examen</span></button>`:"";
  return `<section aria-label="Tu álbum"><div class="psh"><div class="grow"><h2 class="secth">Nivel ${lv} · ${nm}</h2><span>${done} de ${tot} unidades</span></div><button class="btn text" data-act="coursemap" style="padding:0 4px">Ver todo</button></div>
    <div class="alb" id="alb">${pend}${ids.map(i=>ucard(l.units[i],i,cur,i===here)).join("")}${ghost}${exam}</div></section>`;
}
function courseMapHtml(){
  const l=L(),p=prog(S.lang),cur=S.cur[S.lang],now=lvlNow(S.lang);
  return LEVELS.map(([lv,name],li)=>{
    const ids=lvlUnits(S.lang,lv),tot=lv==="A1"?STATIC[S.lang]:SYL[lv].length,done=ids.filter(i=>p[i]?.done).length,cert=(S.cert[S.lang]||{})[lv];
    const titles=lv==="A1"?ids.map(i=>[i,l.units[i].t]):SYL[lv].map((x,j)=>[ids[j]!=null?ids[j]:null,ids[j]!=null?l.units[ids[j]].t:x[0]]);
    const rows=titles.map(([i,t],j)=>{const ok=i!=null&&p[i]?.done,open=i!=null&&(i===0||p[i-1]?.done),inprog=i!=null&&cur&&cur.u===i;
      const st=ok?`<span class="st ok">${OKI}${Math.round((p[i].best||0)*100)}&nbsp;%</span>`:inprog?`<span class="st on">En curso</span>`:open?`<span class="st">Disponible</span>`:i==null?`<span class="st">Al llegar</span>`:`<span class="st">${LOCK}</span>`;
      return `<button class="murow" ${open?(inprog?'data-resume="1"':`data-start="${i}"`):"disabled"}><span class="n">${j+1}</span><span class="tt">${esc(t)}</span>${st}</button>`}).join("")
      +`<button class="murow" ${lvlDone(S.lang,lv)?`data-exam="${lv}"`:"disabled"}><span class="n">★</span><span class="tt">Examen ${lv} · Insignia de nivel</span><span class="st ${cert?"ok":""}">${cert?`${OKI}${Math.round(cert.score*100)}&nbsp;%`:lvlDone(S.lang,lv)?"Disponible":LOCK}</span></button>`;
    const noAI=lv!=="A1"&&!ids.length&&!(typeof aiAvailable==="function"&&aiAvailable());
    const head=`<div class="mapl"><span class="lvb">${lv}</span><div class="grow"><b>${name}</b><small>${done} de ${tot}${noAI?" · se prepara al abrir Harf en claude.ai":""}</small></div><div class="pbar"><i style="width:${done/tot*100}%"></i></div></div>`;
    return lv===now||done?`<section>${head}${rows}</section>`:`<details class="lvf"><summary>${head}</summary>${rows}</details>`}).join("");
}

/* ---------- diccionario (Biblioteca · Palabras) ---------- */
let wq="",wf="all",wopen=null;
function wordRows(){
  const l=L(),p=prog(S.lang),Q=srs(S.lang),seen=new Set(),rows=[];
  l.units.forEach((u,i)=>{if(u.read||!(i===0||p[i-1]?.done))return;u.v.forEach(w=>{if(seen.has(w[0]))return;seen.add(w[0]);rows.push({w,i,c:Q[w[0]]})})});
  return rows}
/* búsqueda: sin tashkīl ni tatwīl, alif con hamza = alif, sin tonos del pinyin, sin espacios */
const sNorm=s=>strip(String(s).toLowerCase()).replace(/[ً-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[\s\-·]+/g,"");
const wSt=c=>!c?"new":c.box>=4?"strong":c.due<=Date.now()?"weak":"mid";
function wordMatch(rows){const nq=sNorm(wq);return rows.filter(r=>(wf==="all"||wSt(r.c)===wf)&&(!nq||sNorm(r.w[0]).includes(nq)||sNorm(r.w[1]).includes(nq)||sNorm(r.w[2]).includes(nq)))}
function wordList(rows){
  const f=wordMatch(rows),l=L();
  if(!f.length)return `<div class="empty"><b>Sin resultados${wq.trim()?` para «${esc(wq.trim())}»`:""}</b><button class="btn text" data-act="wclear">Quitar filtro</button></div>`;
  let out="",last=-1;
  f.slice(0,400).forEach(r=>{if(r.i!==last){if(last>=0)out+=`</div>`;out+=`<p class="wgh">Unidad ${r.i+1} · ${esc(l.units[r.i].t)}</p><div class="list">`;last=r.i}
    const c=wSt(r.c),op=wopen===r.w[0],cl=scr(r.w[0]);
    out+=`<div class="wrow ${cl==="ar"&&r.w[0].length>10||r.w[0].length>16?"long":""}"><span class="dot ${c}" title="${{new:"Nueva",strong:"Dominada",weak:"Por reforzar",mid:"Aprendiendo"}[c]}"></span><button class="wt" data-say="${esc(r.w[0])}" aria-label="Escuchar ${esc(r.w[0])}"><span class="ww ${cl}" ${cl==="ar"?'dir="rtl"':""} lang="${S.lang}">${esc(r.w[0])}</span>${S.rom||cl?`<span class="wr">${esc(r.w[1])}</span>`:""}</button><span class="wm">${esc(r.w[2])}</span>${r.w[3]?`<button class="wx" data-wx="${esc(r.w[0])}" aria-expanded="${op}" aria-label="Nota de uso">${CHEVD}</button>`:`<span style="width:32px"></span>`}</div>${op&&r.w[3]?`<p class="wnote">${esc(r.w[3])}</p>`:""}`});
  return out+`</div>`;
}
function wordsTools(){
  const rows=wordRows();if(!rows.length)return "";const cnt=k=>rows.filter(r=>k==="all"||wSt(r.c)===k).length,l=L();
  const ex=S.lang==="ar"?"مرحبا":S.lang==="zh"?"nihao":S.lang==="tr"?"merhaba":"hello";
  return `<label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="wsearch" type="search" placeholder="Buscar en ${l.name.toLowerCase()} o en español" value="${esc(wq)}" autocomplete="off" aria-label="Buscar palabra (por ejemplo, ${ex})"></label>
    <div class="chiprow" role="group" aria-label="Filtro">${[["all","Todas"],["weak","Por reforzar"],["new","Nuevas"],["strong","Dominadas"]].map(([k,t])=>`<button class="chip" data-wf="${k}" aria-pressed="${wf===k}">${t} <small>${cnt(k)}</small></button>`).join("")}</div>`;
}
function renderWords(){
  const rows=wordRows();
  if(!rows.length){const l=L(),fc=l.units.findIndex(u=>!u.read);
    return `<div class="empty"><span class="eico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h6"/></svg></span><b>Todavía no hay palabras</b>Tus palabras aparecen aquí al terminar las unidades de lectura${fc>0?` y abrir la unidad ${fc+1} · ${esc(l.units[fc].t)}`:""}.<button class="btn" data-libt="script">Ver ${S.lang==="zh"?"los tonos":"las letras"}</button></div>`}
  return `<p class="foot" id="wcount" style="padding:0 4px">${wq.trim()?`${wordMatch(rows).length} de ${rows.length} palabras`:`${rows.length} palabras y expresiones`}</p>
    <div class="wlist">${wordList(rows)}</div>
    <div class="legend" aria-hidden="true"><span><i class="dot weak"></i>Por reforzar</span><span><i class="dot mid"></i>Aprendiendo</span><span><i class="dot strong"></i>Dominada</span><span><i class="dot"></i>Nueva</span></div>`;
}

/* ---------- enganches ---------- */
const _rs=render;render=function(){
  _rs();
  const inLesson=lesson&&lesson.lang===S.lang&&tab==="path";
  if(!inLesson&&!genT&&!genBusy&&typeof aiAvailable==="function"&&aiAvailable())genT=setTimeout(maybeGen,400);
};
function wRefresh(){const box=document.querySelector&&document.querySelector(".wlist");if(!box||tab!=="lib"){render();return}
  const rows=wordRows();box.innerHTML=wordList(rows);const h=document.querySelector("#wcount");if(h)h.textContent=wq.trim()?`${wordMatch(rows).length} de ${rows.length} palabras`:`${rows.length} palabras y expresiones`;if(typeof toneize==="function")toneize(box)}
document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;const d=t.dataset;
  if(d.exam){if(typeof closeSheet==="function")closeSheet(true);startExam(d.exam)}
  else if(d.act==="regen"){genErr="";genNext(S.lang)}
  else if(d.wf){wf=d.wf;render()}
  else if(d.wx){wopen=wopen===d.wx?null:d.wx;wRefresh()}
  else if(d.act==="wclear"){wq="";wf="all";render()}
});
document.addEventListener("input",e=>{if(!e.target||e.target.id!=="wsearch")return;wq=e.target.value;if(e.isComposing)return;wRefresh()});
document.addEventListener("compositionend",e=>{if(e.target&&e.target.id==="wsearch"){wq=e.target.value;wRefresh()}});
