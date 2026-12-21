/* Validador de Harf: carga la app completa (los 5 idiomas) en un navegador simulado y revisa reglas duras.
   Uso: node herramientas/validar/validar.js [carpeta del repo]   → sale con código 1 si hay errores.
   Escribe herramientas/tablero.json (paridad de los 5 idiomas y salud del código). */
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'..','..'));
let JSDOM,VirtualConsole,ResourceLoader;try{({JSDOM,VirtualConsole,ResourceLoader}=require(path.join(__dirname,'node_modules','jsdom')))}catch(e){({JSDOM,VirtualConsole,ResourceLoader}=require('jsdom'))}
const IPA=JSON.parse(fs.readFileSync(path.join(__dirname,'pares-ipa.json'),'utf8'));
const LANGS=['tr','ar','en','fr','zh'],PROD=new Set(['type','typeS','spell','order']),PASSIVE=new Set(['intro','card','teach','scene','story','g2look','g2card','g2gram','x7g','e28t','e28r']);
function load(){const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.message||e).slice(0,200)));
  class RL extends ResourceLoader{fetch(url){const b='https://example.org/harf/';if(url.startsWith(b)){const f=path.join(ROOT,url.slice(b.length).split('?')[0].split('#')[0]);if(fs.existsSync(f)&&fs.statSync(f).isFile()){const p=Promise.resolve(fs.readFileSync(f));p.abort=()=>{};return p}}const p=Promise.reject(new Error('no '+url));p.abort=()=>{};return p}}
  const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
  const st={onboarded:true,lang:'tr',mascot:'pamuk',prog:{},xp:0,mode:'normal'};
  const dom=new JSDOM(html,{runScripts:'dangerously',resources:new RL(),pretendToBeVisual:true,url:'https://example.org/harf/',virtualConsole:vc,beforeParse(w){
    w.speechSynthesis={getVoices:()=>[],speak(){},cancel(){},addEventListener(){},onvoiceschanged:null};w.SpeechSynthesisUtterance=function(){};
    w.matchMedia=()=>({matches:false,addEventListener(){},addListener(){},removeEventListener(){}});w.HTMLCanvasElement.prototype.getContext=()=>null;
    w.AudioContext=undefined;w.fetch=()=>Promise.reject(new Error('nofetch'));w.scrollTo=()=>{};w.getComputedStyle=function(){return new Proxy({},{get:(t,k)=>k==='getPropertyValue'?()=>'':k==='display'?'block':''})};
    w.HTMLElement.prototype.scrollIntoView=function(){};w.IntersectionObserver=function(){return{observe(){},disconnect(){},unobserve(){}}};w.ResizeObserver=w.IntersectionObserver;
    w.HTMLMediaElement.prototype.play=function(){return Promise.resolve()};w.HTMLMediaElement.prototype.pause=function(){};
    w.localStorage.setItem('harf-v2',JSON.stringify(st))}});return {dom,errs}}
function lev(a,b){a=Array.isArray(a)?a:[...a];b=Array.isArray(b)?b:[...b];const m=a.length,n=b.length;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const noHar=s=>String(s).normalize('NFC').replace(/[\u064B-\u0652\u0670\u0640]/g,'');
function codeHealth(){const s=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');const css=[...s.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('');
  const js=fs.readdirSync(path.join(ROOT,'content','app')).map(f=>fs.readFileSync(path.join(ROOT,'content','app',f),'utf8')).join('')+s;
  const hex=css.match(/#[0-9a-fA-F]{3,8}\b/g)||[];
  return {css_kb:Math.round(css.length/1024),hex:hex.length,hex_distintos:new Set(hex.map(x=>x.toLowerCase())).size,clases_vNN:new Set(css.match(/\.v\d{2,3}[\w-]*/g)||[]).size,
    fisicas_left_right:(css.match(/(?:margin|padding|border)-(?:left|right)\s*:|text-align\s*:\s*(?:left|right)|(?<![-\w])(?:left|right)\s*:/g)||[]).length,
    logicas:(css.match(/inline-(?:start|end)|text-align\s*:\s*(?:start|end)|inset-inline/g)||[]).length,
    radios_distintos:new Set((css.match(/border-radius\s*:\s*[^;}]+/g)||[]).map(x=>x.trim())).size,sombras_distintas:new Set((css.match(/box-shadow\s*:\s*[^;}]+/g)||[]).map(x=>x.trim())).size,
    vh_sin_dvh:(js.match(/100vh/g)||[]).length,dvh:(js.match(/\d+dvh/g)||[]).length,safe_area:(js.match(/safe-area-inset/g)||[]).length}}
const {dom,errs}=load();const W=dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),ERR=[],WARN=[],T={v:null,fecha:new Date().toISOString(),idiomas:{},codigo:codeHealth()};
  try{T.v=E('typeof HSB!=="undefined"&&HSB.VER||""')}catch(_){}
  let cefr=null;try{cefr=JSON.parse(fs.readFileSync(path.join(ROOT,'content','cefr.json'),'utf8')).idiomas}catch(_){ERR.push('falta content/cefr.json')}
  const audioF=new Set(fs.existsSync(path.join(ROOT,'audio'))?fs.readdirSync(path.join(ROOT,'audio')):[]);
  for(const l of LANGS){
    await W.eval(`HCL.load("${l}")`);E(`S.lang="${l}"`);
    const D=JSON.parse(E(`(function(){const U=HARF["${l}"].units;return JSON.stringify(U.map((u,i)=>({i,lv:lvlOf("${l}",i),t:u.t,goal:u.goal,read:!!u.read,v:u.v,g:(u.g||[]).map(g=>({h:g.h,q:(g.q||[]).map(q=>({q:q.q,o:q.o,a:q.a}))})),ns:(u.s||[]).length,nd:(u.d&&u.d.l||[]).length,np:u.read?2:3})))})()`));
    const L={unidades:D.length,niveles:{},con_cefr:0,con_audio:0,con_alineacion:0,con_ipa:0,produccion_por_parte:0,partes_sin_produccion:0,racha_pasiva_max:0,b1b2:0,b1b2_con_produccion:0};
    const pe=(u,m)=>ERR.push(`${l} U${u+1}: ${m}`);
    D.forEach(u=>{L.niveles[u.lv]=(L.niveles[u.lv]||0)+1;
      if(!u.t||!u.goal)pe(u.i,'sin título u objetivo');
      const seen=new Set();(u.v||[]).forEach(w=>{if(!w||!String(w[0]||'').trim()||!String(w[2]||'').trim())pe(u.i,`palabra sin texto o sin explicación: ${w&&w[0]}`);if(seen.has(w[0]))WARN.push(`${l} U${u.i+1}: palabra repetida en la unidad: ${w[0]}`);seen.add(w[0])});
      u.g.forEach((g,gi)=>g.q.forEach((q,qi)=>{const o=(q.o||[]).map(x=>String(x));
        if(q.a==null||q.a<0||q.a>=o.length)pe(u.i,`gramática ${gi+1}.${qi+1}: respuesta fuera de las opciones`);
        if(o.some(x=>!x.trim()))pe(u.i,`gramática ${gi+1}.${qi+1}: opción vacía`);
        if(new Set(o).size!==o.length)pe(u.i,`gramática ${gi+1}.${qi+1}: opciones repetidas`);
        if(o.some((x,k)=>k!==q.a&&x.trim()===String(q.q).trim()))pe(u.i,`gramática ${gi+1}.${qi+1}: un distractor es la misma pregunta`)}));
      const c=cefr&&cefr[l]&&cefr[l][u.i];if(!c||!c.escalas||!c.escalas.length)pe(u.i,'sin escalas CEFR');else{if(c.nivel!==u.lv)pe(u.i,`nivel CEFR ${c.nivel} ≠ temario ${u.lv}`);L.con_cefr++}
      if(audioF.has(`${l}-${u.i}.json`)||audioF.has(`${l}-n${u.i}.json`))L.con_audio++;
      if(fs.existsSync(path.join(ROOT,'audio','alineado',`${l}-${u.i}.json`)))L.con_alineacion++;
      /* títulos de partes del selector: nunca «Parte N · Parte N» */
      for(let p=0;p<u.np;p++){let nm='';try{nm=E(`E23pname(${u.i},${p})`)}catch(_){}if(nm===`Parte ${p+1}`)pe(u.i,`título de parte repetido: Parte ${p+1} · Parte ${p+1}`)}
      /* lecciones: se arman, obligan a escribir y sin rachas pasivas largas */
      let prodU=0;for(let p=0;p<u.np;p++){let ks;try{ks=JSON.parse(E(`(function(){var s=srs("${l}");var b=JSON.stringify(s);var x=buildLesson(${u.i},${p});var Q=srs("${l}");for(var k in Q)delete Q[k];Object.assign(Q,JSON.parse(b));return JSON.stringify(x.steps.map(function(z){return z.k}))})()`))}catch(e){pe(u.i,`parte ${p+1} no se arma: ${String(e.message).slice(0,80)} @ ${String((e.stack||"").split("\n")[1]||"").trim().slice(0,120)}`);continue}
        const pr=ks.filter(k=>PROD.has(k)).length;prodU+=pr;if(!pr&&!u.read)L.partes_sin_produccion++;
        let run=0,mx=0;ks.forEach(k=>{if(PASSIVE.has(k)){run++;mx=Math.max(mx,run)}else run=0});L.racha_pasiva_max=Math.max(L.racha_pasiva_max,mx)}
      L.produccion_por_parte+=prodU/u.np;
      if(u.lv==='B1'||u.lv==='B2'){L.b1b2++;if(prodU>=u.np)L.b1b2_con_produccion++}});
    L.produccion_por_parte=+(L.produccion_por_parte/D.length).toFixed(1);
    if(L.racha_pasiva_max>6)WARN.push(`${l}: hay lecciones con ${L.racha_pasiva_max} pantallas seguidas sin pregunta`);
    if(L.partes_sin_produccion)WARN.push(`${l}: ${L.partes_sin_produccion} partes sin un solo ejercicio de escritura`);
    T.idiomas[l]=L}
  /* pares mínimos: se leen del código fuente */
  try{const s=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),i=s.indexOf('const MP={'),j=s.indexOf('};',i);const MP=Function('return '+s.slice(i+'const MP='.length,j+1))();
    for(const l in MP){let bad=0;MP[l].forEach(x=>{const a=x[1][0],b=x[2][0];let d;
        if(l==='tr')d=lev(a.toLocaleLowerCase('tr'),b.toLocaleLowerCase('tr'));else if(l==='ar')d=lev(noHar(a),noHar(b));
        else{const A=IPA[l]&&IPA[l][a],B=IPA[l]&&IPA[l][b];if(!A||!B){ERR.push(`${l} par mínimo ${a}/${b}: falta su IPA en pares-ipa.json`);return}d=lev(A.split(' '),B.split(' '))}
        if(d!==1){bad++;ERR.push(`${l} par mínimo ${a}/${b}: difiere en ${d} sonidos (debe ser 1)`)}});
      if(T.idiomas[l])T.idiomas[l].pares_minimos=MP[l].length,T.idiomas[l].pares_malos=bad}}catch(e){ERR.push('no se pudieron leer los pares mínimos: '+e.message)}
  const jsErr=errs.filter(x=>!/HTMLMediaElement|nofetch|getContext|Not implemented/.test(x));if(jsErr.length)ERR.push(...jsErr.slice(0,5).map(x=>'error de JavaScript al cargar: '+x));
  T.errores=ERR.length;T.avisos=WARN.length;T.lista_errores=ERR.slice(0,200);T.lista_avisos=WARN.slice(0,200);
  fs.writeFileSync(path.join(ROOT,'herramientas','tablero.json'),JSON.stringify(T,null,1));
  console.log(`Harf · validador · ${T.v}\nErrores: ${ERR.length} · Avisos: ${WARN.length}`);ERR.slice(0,60).forEach(x=>console.log('  ✗ '+x));WARN.slice(0,15).forEach(x=>console.log('  · '+x));
  for(const l in T.idiomas){const x=T.idiomas[l];console.log(`  ${l}: ${x.unidades} unidades · CEFR ${x.con_cefr} · audio ${x.con_audio} · escritura/parte ${x.produccion_por_parte} · racha pasiva máx ${x.racha_pasiva_max} · B1–B2 ${x.b1b2}`)}
  process.exit(ERR.length?1:0)},9000);
