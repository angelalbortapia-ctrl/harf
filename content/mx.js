/* Harf · content/mx.js (v263)
   1) Errores que se explican: al fallar, Harf dice por qué está mal (la regla, la palabra con la que la confundiste,
      la letra que cambió, el orden de la frase) y mete de inmediato un ejercicio parecido.
   2) Mezclar temas: cada parte de una lección revuelve de 2 a 4 ejercicios de unidades pasadas con lo nuevo,
      para que elijas la regla tú solo. Lo de unidades pasadas se califica en tu repaso (FSRS), no frena la unidad nueva por sí solo.
   Fuente: /mnt/project-files/harf/metodo/mx.js */
(function(){
"use strict";
if(window.HMX||typeof S==="undefined"||typeof HARF==="undefined"||typeof buildLesson!=="function"||typeof answer!=="function")return;
const M={};window.HMX=M;
const E_=s=>typeof esc==="function"?esc(s):String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const logE=(k,o)=>{try{window.H82&&H82.log(k,o)}catch(_){}};
const rnd=a=>a[Math.random()*a.length|0];
const shuf=a=>typeof shuffle==="function"?shuffle(a):a.slice().sort(()=>Math.random()-.5);
const rng=n=>[...Array(n).keys()];
const lowL=(t,l)=>String(t||"").toLocaleLowerCase(l==="tr"?"tr":"en");
const Wt=(t,l)=>{l=l||S.lang;return `<span class="${l} hx-t" lang="${l}"${l==="ar"?' dir="rtl"':""}>${E_(t)}</span>`};
const strip=h=>String(h||"").replace(/<br\s*\/?>/gi," ").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
const firstSent=(h,n)=>{const t=strip(h);const m=t.match(/^.{20,}?[.!?](\s|$)/);let s=m?m[0].trim():t;if(s.length>(n||170))s=s.slice(0,(n||170)-1).replace(/\s+\S*$/,"")+"…";return s};
const PRACT=new Set(["mc","type","spell","order","listen","typeS","check","sceneq","tone","say","match"]);

/* ================= lección: unidad propia de cada paso =================
   Un paso mezclado trae xu (la unidad de donde viene). Mientras ese paso está en pantalla, lesson.u apunta a esa unidad,
   así todo lo que lee LU() (dibujar, audio, calificar, el registro) usa el contenido correcto. Al guardar se guarda la unidad real. */
function guard(les){
  try{if(!les||typeof les!=="object"||les.syn||!Array.isArray(les.steps))return les;
    const d=Object.getOwnPropertyDescriptor(les,"u");if(d&&d.get)return les;
    if(!les.steps.some(s=>s&&s.xu!=null))return les;
    let base=les.u;
    Object.defineProperty(les,"u",{configurable:true,enumerable:true,
      get(){try{if(this===lesson&&tab==="path"){const s=this.steps&&this.steps[this.i],l=this.lang||S.lang;
        if(s&&s.xu!=null&&s.k!=="mixdone"&&HARF[l]&&HARF[l].units[s.xu])return s.xu}}catch(_){}return base},
      set(v){base=v}});
    Object.defineProperty(les,"toJSON",{configurable:true,enumerable:false,writable:true,
      value:function(){const o={};for(const k of Object.keys(this))o[k]=this[k];o.u=base;return o}});
  }catch(e){console.warn("hmx guard",e)}return les}
M.guard=guard;

/* la lección guardada se valida contra los datos: cada paso mezclado se revisa con su propia unidad */
if(typeof curOk==="function"){const _ok=curOk;curOk=function(l,c){
  try{if(c&&Array.isArray(c.steps)&&c.steps.some(s=>s&&s.xu!=null)){
    const U=HARF[l]&&HARF[l].units;if(!U)return _ok.apply(this,arguments);
    for(let i=0;i<c.steps.length;i++){const s=c.steps[i];if(!s||s.xu==null||s.k==="mixdone")continue;
      if(!Number.isInteger(s.xu)||!U[s.xu]||!_ok(l,{u:s.xu,steps:[s,{k:"wrap"}],i:0,res:{},x:{}})){c.steps[i]={k:"mixdone",mix:1,retry:s.retry,of:s.of,xu:null};if(c.res)delete c.res[i]}}
    const keep=c.steps;c.steps=keep.map(s=>s&&s.xu!=null?{k:"mixdone"}:s);
    try{return _ok.call(this,l,c)}finally{const done=c.steps;c.steps=keep.map((s,i)=>s&&s.xu!=null?s:done[i])}}
  }catch(e){console.warn("hmx curOk",e)}
  return _ok.apply(this,arguments)}}

/* ================= 2. MEZCLAR TEMAS ================= */
function unitDone(l,ui){try{const p=prog(l)[ui];return !!(p&&p.done)}catch(_){return false}}
function resolve(l,k,cache){if(cache.has(k))return cache.get(k);let r=null;try{r=pedResolve(l,k)}catch(_){}cache.set(k,r);return r}
function kindOf(k){return /^g:/.test(k)?"g":/^s:/.test(k)?"s":/^d:/.test(k)?"d":"w"}
/* candidatos: lo que ya viste de unidades anteriores (está en tu repaso); si no hay, lo de unidades que ya terminaste */
function candidates(l,ui){
  const U=HARF[l].units,Q=(S.srs&&S.srs[l])||{},E=(S.e48&&S.e48[l])||{},now=Date.now(),cache=new Map(),out=[];
  const ret=k=>{try{return window.RVA&&RVA.ret?RVA.ret(Q[k],now):.8}catch(_){return .8}};
  Object.keys(Q).forEach(k=>{const r=resolve(l,k,cache);if(!r||r.ui>=ui)return;const u=U[r.ui];if(!u||u.read)return;
    if(r.t==="s"&&u._ns!=null&&r.si>=u._ns&&!(u._gx||[]).some(x=>x.si===r.si))return;
    out.push({k,r,t:kindOf(k),err:E[k]&&E[k].n>0?E[k]:null,rt:ret(k)})});
  if(out.length<3){/* sin repaso todavía: tomar de las unidades ya terminadas */
    for(let j=ui-1;j>=0&&out.length<12;j--){const u=U[j];if(!u||u.read||!unitDone(l,j))continue;
      (u.g||[]).forEach((g,gi)=>(g.q||[]).forEach((q,qi)=>{if(out.length<12)out.push({k:"g:"+gKey(q),r:{t:"g",ui:j,gi,qi},t:"g",rt:.8})}));
      (u.s||[]).slice(0,u._ns!=null?u._ns:u.s.length).forEach((s,si)=>{if(out.length<12)out.push({k:"s:"+s[0],r:{t:"s",ui:j,si},t:"s",rt:.8})})}}
  return out}
function pickMix(l,ui,n,part){
  const c=candidates(l,ui);if(!c.length)return [];
  c.forEach(x=>{let s=Math.random();
    if(x.err)s+=3+Math.min(3,x.err.n||1)*.5;
    s+=x.t==="g"?1.6:x.t==="s"?1.2:x.t==="d"?.6:.8;
    const gap=ui-x.r.ui;s+=gap<=3?1:gap<=8?.6:.4;
    s+=(1-(x.rt==null?.8:x.rt))*2.5;
    if(part===0&&x.t==="g")s-=.6;
    x.sc=s});
  c.sort((a,b)=>b.sc-a.sc);
  const out=[],cnt={w:0,s:0,g:0,d:0},units=new Set(),max={w:2,s:2,g:2,d:1};
  for(const x of c){if(out.length>=n)break;if(cnt[x.t]>=max[x.t])continue;
    if(out.some(o=>o.k===x.k))continue;
    if(units.has(x.r.ui)&&out.length<n-1&&c.some(y=>!units.has(y.r.ui)&&!out.includes(y)&&y.sc>x.sc-1.2))continue;
    out.push(x);cnt[x.t]++;units.add(x.r.ui)}
  /* que al menos uno venga de más atrás (no solo de la unidad pasada) */
  if(out.length>=3&&ui>=4&&!out.some(x=>ui-x.r.ui>=3)){const far=c.find(x=>ui-x.r.ui>=3&&!out.includes(x));if(far)out[out.length-1]=far}
  return out}
function mixStep(l,x){
  const U=HARF[l].units,r=x.r,u=U[r.ui];if(!u)return null;let st=null;
  try{
    if(r.t==="w"){const w=u.v[r.vi];if(!w)return null;
      if(S.mode!=="facil"&&typeof spellOk==="function"&&spellOk(w)&&Math.random()<.45)st=mkSpell(u,r.vi);
      else st={k:"mc",vi:r.vi,type:Math.random()<.5?"meaning":"word",opts:vOpts(u.v,r.vi,false)}}
    else if(r.t==="s"){if(!u.s[r.si])return null;
      st=l!=="ar"&&S.mode==="reto"&&Math.random()<.5?{k:"typeS",si:r.si}:mkOrder(u,r.si,"order")}
    else if(r.t==="g"){const g=u.g[r.gi],q=g&&g.q[r.qi];if(!q)return null;st={k:"check",gi:r.gi,qi:r.qi,perm:shuf(rng(q.o.length))}}
    else if(r.t==="d"){if(!u.d||!u.d.l[r.li])return null;st=mkSceneQ(u.d.l,r.li)}
  }catch(e){console.warn("hmx mixStep",e);return null}
  if(!st)return null;st.xu=r.ui;st.key=x.k;st.mix=1;return st}
function injectMix(les,ui,part){
  const l=S.lang,u=HARF[l].units[ui];if(!u||u.read||ui<1)return;
  const n=part===0?2:part===1?3:4,pick=pickMix(l,ui,n,part);if(!pick.length)return;
  const steps=pick.map(x=>mixStep(l,x)).filter(Boolean);if(!steps.length)return;
  const st=les.steps,W=st.findIndex(s=>s.k==="wrap");if(W<0)return;
  const from=Math.max(2,Math.floor(W*.35)),spots=[];
  for(let j=from;j<=W;j++){const a=st[j-1],b=st[j];if(a&&b&&PRACT.has(a.k)&&(PRACT.has(b.k)||b.k==="wrap"))spots.push(j)}
  if(!spots.length)spots.push(W);
  /* repartir: posiciones parejas entre los huecos posibles, de atrás hacia adelante para no mover índices */
  const pos=steps.map((_,k)=>spots[Math.min(spots.length-1,Math.floor((k+1)*spots.length/(steps.length+1)))]);
  for(let k=steps.length-1;k>=0;k--)st.splice(pos[k],0,steps[k]);
  les.mixN=steps.length;
  if(Array.isArray(les.plan))les.plan.push(["p",`<b>Mezcla:</b> ${steps.length} ejercicios de unidades pasadas, revueltos con lo nuevo`]);
}
{const _bl=buildLesson;buildLesson=function(ui,part){
  const les=_bl.apply(this,arguments);
  try{if(les&&!les.syn&&!les.exam&&!les.review&&!les.warm&&!les.test&&les.lang===S.lang&&les.u===ui&&S.mix!==false){
    injectMix(les,ui,les.part!=null?les.part:null);guard(les)}}catch(e){console.warn("hmx mix",e)}
  return les}}
M.pickMix=pickMix;

/* al llegar al final: lo mezclado se califica en tu repaso con su propia tarjeta y se quita de las cuentas de la unidad */
function grade(Q,k,ok,helped,now){
  try{if(typeof fsGrade==="function"&&fsGrade(Q,k,ok,helped,now)){if(!ok)Q[k].due=now;return}}catch(_){}
  const c=Q[k]||{box:1,due:now},G=typeof GAP!=="undefined"?GAP:[0,1,2,4,8,16,32,64,120],box=ok?Math.min((c.box||1)+1,8):Math.max(1,(c.box||1)-2);
  Q[k]=Object.assign({},c,{box,due:ok?now+G[box]*864e5:now})}
function labelOf(l,k){try{const r=pedResolve(l,k);if(!r)return null;const u=HARF[l].units[r.ui];
  if(r.t==="w")return [u.v[r.vi][0],u.v[r.vi][2]];
  if(r.t==="s")return [u.s[r.si][0],u.s[r.si][2]];
  if(r.t==="d")return [u.d.l[r.li][1],u.d.l[r.li][3]];
  const q=u.g[r.gi].q[r.qi];return [q.o[q.a],q.q,"es"]}catch(_){return null}}
function settle(les){
  if(!les||les._mxSet||!Array.isArray(les.steps))return;
  const idx=[];les.steps.forEach((s,i)=>{if(s&&s.xu!=null&&s.k!=="mixdone")idx.push(i)});
  les._mxSet=1;if(!idx.length)return;
  const l=les.lang||S.lang,now=Date.now(),seen={};
  try{const Q=srs(l);
    idx.forEach(i=>{const s=les.steps[i];if(s.retry||!(i in (les.res||{}))||!s.key||seen[s.key])return;seen[s.key]=1;
      let ok=!!les.res[i];/* si lo fallaste pero lo corregiste al volver, cuenta como difícil, no como olvidado */
      if(!ok&&les.rr&&les.rr[i]===true)ok=true;
      grade(Q,s.key,ok,!les.res[i]||!!s.helped,now)});
    les.mxMiss=[];idx.forEach(i=>{if(les.res&&les.res[i]===false){const lb=labelOf(l,les.steps[i].key);if(lb)les.mxMiss.push(lb)}});
  }catch(e){console.warn("hmx settle",e)}
  /* lo mezclado sale de la cuenta de esta unidad: ya quedó calificado en su propia tarjeta de repaso */
  les.mxRes={};idx.forEach(i=>{const s=les.steps[i];if(les.res&&i in les.res){les.mxRes[i]=les.res[i];delete les.res[i]}if(les.rr&&i in les.rr)delete les.rr[i];
    les.steps[i]={k:"mixdone",mix:1,retry:s.retry,of:s.of,mk:s.key,xu:s.xu}});
  try{save()}catch(_){}
}
M.settle=settle;
{const _c=commit;commit=function(){try{if(lesson)settle(lesson)}catch(_){}return _c.apply(this,arguments)}}
if(typeof lessonMissed==="function"){const _lm=lessonMissed;lessonMissed=function(){const r=_lm.apply(this,arguments);
  try{if(lesson&&lesson.mxMiss&&lesson.mxMiss.length){const have=new Set(r.map(x=>x[0]));lesson.mxMiss.forEach(x=>{if(!have.has(x[0]))r.push(x)})}}catch(_){}return r}}

/* ================= 1. ERRORES QUE SE EXPLICAN ================= */
const LET={
 tr:{"ı":"la <b>ı</b> sin punto es otra letra: una i seca, entre i y u","i":"la <b>i</b> con punto es la i del español","ş":"la <b>ş</b> suena «sh»","s":"la <b>s</b> suena como en español","ç":"la <b>ç</b> suena «ch»","c":"la <b>c</b> turca suena «y», como en «yo»","ğ":"la <b>ğ</b> casi no suena: alarga la vocal de antes","g":"la <b>g</b> siempre suena como en «gato»","ö":"la <b>ö</b> es una e dicha con labios de o","o":"la <b>o</b> es como en español","ü":"la <b>ü</b> es una i dicha con labios de u","u":"la <b>u</b> es como en español","h":"la <b>h</b> sí suena, como una j suave","j":"la <b>j</b> turca suena como la «ll» argentina","y":"la <b>y</b> suena como en «yo»","v":"la <b>v</b> se dice con los dientes sobre el labio"},
 fr:{"é":"la <b>é</b> es una e cerrada","è":"la <b>è</b> es una e abierta","ê":"la <b>ê</b> suena como è","e":"la <b>e</b> sin acento a veces casi no suena","à":"<b>à</b> lleva acento grave","ç":"la <b>ç</b> suena «s» delante de a, o, u","c":"la <b>c</b> suena «k» delante de a, o, u","ô":"la <b>ô</b> es una o cerrada","û":"<b>û</b> lleva sombrerito","î":"<b>î</b> lleva sombrerito","ë":"<b>ë</b> se pronuncia aparte","h":"la <b>h</b> nunca suena, pero sí se escribe","s":"la <b>s</b> final casi nunca suena, pero sí se escribe","t":"la <b>t</b> final casi nunca suena, pero sí se escribe","x":"la <b>x</b> final casi nunca suena","r":"la <b>r</b> francesa se dice con la garganta"},
 en:{"h":"la <b>h</b> inglesa suena como una j suave (y a veces no suena)","w":"la <b>w</b> suena «u»","y":"la <b>y</b> suena «i» al final de palabra","k":"la <b>k</b> antes de n no suena (know)","e":"la <b>e</b> final casi nunca suena, pero sí se escribe","gh":"«gh» casi nunca suena"},
 ar:{"ت":"<b>ت</b> es la t suave","ط":"<b>ط</b> es la t enfática, más hueca","س":"<b>س</b> es la s suave","ص":"<b>ص</b> es la s enfática","د":"<b>د</b> es la d suave","ض":"<b>ض</b> es la d enfática","ذ":"<b>ذ</b> suena como la th de «this»","ز":"<b>ز</b> es una s zumbada, como z","ظ":"<b>ظ</b> es la ذ enfática","ه":"<b>ه</b> es una h suave de aire","ح":"<b>ح</b> es una h fuerte desde la garganta","خ":"<b>خ</b> es la j del español","ك":"<b>ك</b> es la k normal","ق":"<b>ق</b> es una k desde el fondo de la garganta","ا":"<b>ا</b> es la a larga","ع":"<b>ع</b> es un sonido de garganta que no existe en español","ء":"<b>ء</b> es un corte de voz","ث":"<b>ث</b> suena como la z de España","ة":"<b>ة</b> marca el femenino y suena a","ى":"<b>ى</b> al final suena a"}};
function graphs(t,l){t=String(t||"");if(l==="ar"&&typeof AR_HARK!=="undefined")t=t.replace(AR_HARK,"");return Array.from(l==="ar"?t:lowL(t,l))}
/* alineación letra por letra: dice qué letra falta, cuál sobra, cuál se cambió o si dos van al revés */
function letterDiff(want,got,l){
  const a=graphs(want,l),b=graphs(got,l),n=a.length,m=b.length;
  if(n>40||m>40)return null;
  const D=[...Array(n+1)].map(()=>new Array(m+1).fill(0));
  for(let i=0;i<=n;i++)D[i][0]=i;for(let j=0;j<=m;j++)D[0][j]=j;
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])D[i][j]=Math.min(D[i][j],D[i-2][j-2]+1)}
  const ops=[];let i=n,j=m;
  while(i>0||j>0){
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]&&a[i-1]!==a[i-2]&&D[i][j]===D[i-2][j-2]+1){ops.push({t:"swap",x:a[i-2],y:a[i-1],at:i-2});i-=2;j-=2;continue}
    if(i>0&&j>0&&D[i][j]===D[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){if(a[i-1]!==b[j-1])ops.push({t:"sub",x:a[i-1],y:b[j-1],at:i-1});i--;j--;continue}
    if(i>0&&D[i][j]===D[i-1][j]+1){ops.push({t:"miss",x:a[i-1],at:i-1});i--;continue}
    ops.push({t:"extra",y:b[j-1],at:i});j--}
  return {ops:ops.reverse(),a,dist:D[n][m]}}
function markWord(a,at,l){/* palabra correcta con las letras del error resaltadas */
  const set=new Set(at);return `<span class="${l} hx-t" lang="${l}"${l==="ar"?' dir="rtl"':""}>${a.map((c,k)=>set.has(k)?`<mark class="hx-mk">${E_(c)}</mark>`:E_(c)).join("")}</span>`}
function letterNote(l,x,y){const T=LET[l]||{};
  if(l==="tr"&&((x==="ı"&&y==="i")||(x==="i"&&y==="ı")))return "En turco <b>ı</b> (sin punto) e <b>i</b> (con punto) son letras distintas y cambian la palabra.";
  if(l==="tr"&&((x==="ş"&&y==="s")||(x==="ç"&&y==="c")||(x==="ğ"&&y==="g")||(x==="ö"&&y==="o")||(x==="ü"&&y==="u")))return `La letra con marca es otra letra: ${T[x]}.`;
  const nx=T[x],ny=T[y];if(nx&&ny)return `Ojo: ${nx}; ${ny}.`;if(nx)return `Ojo: ${nx}.`;return ""}
function spellWhy(want,got,pron,l){
  const d=letterDiff(want,got,l);if(!d||!d.ops.length)return "";
  const shown=markWord(d.a,d.ops.filter(o=>o.t!=="extra").flatMap(o=>o.t==="swap"?[o.at,o.at+1]:[o.at]),l);
  const pr=pron&&lowL(pron,l)!==lowL(want,l)?` <span class="hx-pr">(${E_(pron)})</span>`:"";
  if(d.ops.length>2)return `Se escribe ${shown}${pr}. Escribiste «${E_(got)}». Dila en voz alta sílaba por sílaba mientras la armas.`;
  const parts=d.ops.map(o=>{
    if(o.t==="swap")return `Las letras <b>${E_(o.x)}</b> y <b>${E_(o.y)}</b> van al revés: primero <b>${E_(o.x)}</b>, luego <b>${E_(o.y)}</b>.`;
    if(o.t==="sub"){const n=letterNote(l,o.x,o.y);return `Pusiste <b>${E_(o.y)}</b> donde va <b>${E_(o.x)}</b>.${n?" "+n:""}`}
    if(o.t==="miss"){const n=(LET[l]||{})[o.x];return `Te faltó la <b>${E_(o.x)}</b>.${n?" Ojo: "+n+".":""}`}
    return `La <b>${E_(o.y)}</b> sobra.`});
  return `Se escribe ${shown}${pr}. ${parts.join(" ")}`}
/* vocabulario de todo el idioma para explicar palabras compuestas (bugün = bu + gün) */
const VIDX={};
function vocabIdx(l){if(VIDX[l])return VIDX[l];const m=new Map();(HARF[l].units||[]).forEach(u=>(u.v||[]).forEach(w=>{const k=lowL(String(w[0]).split("/")[0].trim(),l);if(k&&!m.has(k))m.set(k,w)}));return VIDX[l]=m}
function mcWhy(u,s,a,l){
  const c=u.v[s.vi],w=u.v[a.pick];if(!c||!w)return "";
  const L1=`Elegiste ${Wt(w[0],l)}, que es «${E_(w[2])}». Buscabas ${Wt(c[0],l)} = «${E_(c[2])}».`;
  const A=lowL(String(c[0]).split("/")[0].trim(),l),B=lowL(String(w[0]).split("/")[0].trim(),l);let L2="";
  if(l!=="zh"&&l!=="ar"&&A.length>2&&B.length>1&&(A.includes(B)||B.includes(A))&&A!==B){
    const big=A.length>B.length?A:B,sm=A.length>B.length?B:A,big0=A.length>B.length?c:w,sm0=A.length>B.length?w:c;
    const rest=big.replace(sm,"").replace(/^[-\s]+|[-\s]+$/g,"");const rw=rest&&vocabIdx(l).get(rest);
    L2=rw?`Se parecen porque ${Wt(big0[0],l)} lleva dentro ${Wt(sm0[0],l)}: ${Wt(rest,l)} (${E_(rw[2])}) + ${Wt(sm0[0],l)} (${E_(sm0[2])}) = «${E_(big0[2])}».`
      :`Se parecen porque ${Wt(big0[0],l)} lleva dentro ${Wt(sm0[0],l)}. Fíjate en lo que se agrega: cambia el sentido.`}
  else if(l==="zh"&&A&&B){const sh=Array.from(A).filter(ch=>B.includes(ch));if(sh.length)L2=`Las dos llevan ${Wt(sh.join(""),"zh")}: fíjate en el otro carácter, ahí está la diferencia.`}
  else if(l!=="zh"&&A.length>2&&B.length>2){const d=letterDiff(A,B,l);if(d&&d.dist<=2)L2=`Se escriben casi igual: ${Wt(c[0],l)} y ${Wt(w[0],l)}. Fíjate en las letras que cambian.`
    else if(A.slice(0,2)===B.slice(0,2)&&A.length>3&&B.length>3)L2=`Empiezan igual (${Wt(A.slice(0,2),l)}…): fíjate en el final.`}
  let L3="";try{const e=(S.e48&&S.e48[l]||{})[c[0]];if(e&&e.n>=2)L3=`Esta ya te costó ${e.n} veces: la vas a ver seguido en tu repaso hasta que salga sola.`}catch(_){}
  return [L1,L2,L3].filter(Boolean).map(x=>`<span class="hx-l">${x}</span>`).join("")}
const QW={tr:["ne","nerede","nereye","nereden","kim","nasıl","kaç","hangi","niye","neden","ne zaman"],en:["what","where","when","who","how","why","which"],fr:["où","quand","comment","pourquoi","qui","que","quel","quelle","combien"]};
const AUX_EN=["do","does","did","is","are","am","was","were","can","could","will","would","have","has","should"];
const TIME_ZH=["今天","明天","昨天","现在","早上","晚上","上午","下午","中午","每天","周末","去年","明年","今年","刚才","以后","以前"];
function rootShare(a,b,l){const x=lowL(a,l),y=lowL(b,l);let k=0;while(k<x.length&&k<y.length&&x[k]===y[k])k++;return k>=3||(k>=2&&Math.min(x.length,y.length)<=4)}
function orderWhy(u,s,a,l){
  const sen=u.s[s.si];if(!sen)return "";
  const want=toks(sen[0]).map(nt),got=String(a.val||"").split(/\s+/).filter(Boolean),out=[];
  const left=want.slice(),extra=[];got.forEach(g=>{const k=left.indexOf(g);if(k>=0)left.splice(k,1);else extra.push(g)});
  extra.forEach(x=>{const y=left.find(w=>rootShare(w,x,l))||want.find(w=>w!==x&&rootShare(w,x,l));
    out.push(y?`${Wt(x,l)} no va aquí: se parece a ${Wt(y,l)} (misma raíz, otra terminación) y la terminación cambia el sentido. La frase pide ${Wt(y,l)}.`
      :`${Wt(x,l)} sobra: no es parte de esta frase.`)});
  if(!extra.length&&left.length)out.push(`Te faltó ${left.map(w=>Wt(w,l)).join(", ")}.`);
  if(!extra.length&&!left.length){
    if(l==="ar"&&got.slice().reverse().join(" ")===want.join(" "))out.push("Pusiste las palabras al revés. El árabe se lee de derecha a izquierda: la primera palabra va a la derecha.");
    else{let d=0;while(d<want.length&&want[d]===got[d])d++;
      out.push(d===0?`La frase empieza con ${Wt(want[0],l)}.`:`Después de ${Wt(want[d-1],l)} va ${Wt(want[d],l)}.`)}}
  /* una regla de orden, solo si tiene que ver con este error */
  let rule="";
  if(l==="tr"){const qp=want.findIndex(w=>/^m[ıiuü](s[ıiuü]n(ız)?|y[ıiuü]m|y[ıiuü]z|d[ıiuü]r)?$/.test(w));
    if(QW.tr.includes(want[0])&&got[0]!==want[0])rule=`En esta pregunta ${Wt(want[0],l)} va al principio.`;
    else if(qp>=0&&got.indexOf(want[qp])!==qp)rule=`La partícula de pregunta ${Wt(want[qp],l)} va justo después de la palabra que preguntas${qp===want.length-1?", al final":""}.`;
    else if(got[got.length-1]!==want[want.length-1]&&!QW.tr.includes(want[want.length-1]))rule=`En turco la frase cierra con el verbo o con lo que dice cómo está la cosa: aquí cierra ${Wt(want[want.length-1],l)}.`
    else if(want.length>=2&&got[0]!==want[0]&&/(ın|in|un|ün|nın|nin|nun|nün)$/.test(want[0]))rule=`En turco el dueño va primero: ${Wt(want[0],l)} (de…) y luego lo que tiene.`}
  else if(l==="zh"){const last=want[want.length-1];
    if(["吗","呢","吧"].includes(last)&&got[got.length-1]!==last)rule=`${Wt(last,"zh")} siempre cierra la pregunta: va al final.`;
    else{const tw=want.find(w=>TIME_ZH.includes(w));if(tw&&got.indexOf(tw)!==want.indexOf(tw))rule=`En chino el cuándo (${Wt(tw,"zh")}) va antes del verbo, casi siempre al principio o después de quién.`;
      else if(want.includes("了")&&got.indexOf("了")!==want.indexOf("了"))rule=`${Wt("了","zh")} va justo después del verbo o al final de la frase.`;
      else if(want.includes("的")&&got.indexOf("的")!==want.indexOf("的"))rule=`${Wt("的","zh")} une al dueño con lo que tiene: dueño + 的 + cosa.`}}
  else if(l==="en"){if(AUX_EN.includes(want[0])&&got[0]!==want[0])rule=`Las preguntas de sí o no empiezan con ${Wt(want[0],l)} (do, is, can…).`;
    else if(QW.en.includes(want[0])&&got[0]!==want[0])rule=`La palabra de pregunta ${Wt(want[0],l)} va al principio.`;
    else if(want.length>2&&want[0]!==got[0])rule="En inglés casi siempre va primero quién hace la acción y luego el verbo."}
  else if(l==="fr"){if(want.includes("ne")&&want.includes("pas")&&(got.indexOf("ne")!==want.indexOf("ne")||got.indexOf("pas")!==want.indexOf("pas")))rule=`La negación rodea al verbo: ${Wt("ne","fr")} + verbo + ${Wt("pas","fr")}.`;
    else if(want[0]==="est-ce"&&got[0]!==want[0])rule=`«Est-ce que» abre la pregunta.`;
    else if(QW.fr.includes(want[0])&&got[0]!==want[0])rule=`La palabra de pregunta ${Wt(want[0],l)} va al principio.`}
  if(rule)out.push(rule);
  out.push(`La buena: ${Wt(withPunct(joinT(toks(sen[0])),sen[2]),l)} = «${E_(sen[2])}».`);
  return out.map(x=>`<span class="hx-l">${x}</span>`).join("")}
function checkWhy(u,s,a,l){
  const g=u.g[s.gi],q=g&&g.q[s.qi];if(!q)return "";const out=[];
  const picked=a.pick!=null?q.o[a.pick]:null;
  if(picked!=null&&a.pick!==q.a)out.push(`Elegiste ${fmtO(picked,l)}. La correcta es ${fmtO(q.o[q.a],l)}.`);
  if(q.why)out.push(E_(q.why));
  const tip=g.tip?strip(g.tip):"";
  if(tip&&!(q.why&&strip(q.why).includes(tip.slice(0,30))))out.push(`<b>La trampa típica:</b> ${E_(tip.length>220?firstSent(tip,220):tip)}`);
  if(!q.why&&!tip&&g.b)out.push(`<b>La regla:</b> ${E_(firstSent(g.b,190))}`);
  out.push(`<span class="hx-tema">Tema: ${E_(strip(g.h))}</span>`);
  return out.map(x=>`<span class="hx-l">${x}</span>`).join("")}
function fmtO(t,l){t=String(t);return /[\u0600-\u06FF\u3400-\u9FFF]/.test(t)||/[A-Za-zÀ-ÿĞğİıŞşÇçÖöÜü]/.test(t)&&!/^(sí|no|verdadero|falso)$/i.test(t)?`<b class="hx-o">«${typeof fmt==="function"?fmt(E_(t)):E_(t)}»</b>`:`<b>«${E_(t)}»</b>`}
function sceneWhy(u,s,a,l){const L=u.d&&u.d.l;if(!L)return "";const z=L[s.li],p=a.pick!=null?L[a.pick]:null;if(!z)return "";
  const out=[];if(p&&a.pick!==s.li)out.push(`Lo que elegiste, «${E_(p[3])}», es otra línea del diálogo: ${Wt(p[1],l)}`);
  out.push(`${Wt(z[1],l)} quiere decir «${E_(z[3])}»`);
  return out.map(x=>`<span class="hx-l">${x}</span>`).join("")}
const TONO=["","alto y plano","sube, como preguntando","baja y luego sube","baja fuerte, como una orden"];
function toneOf(p){p=String(p).normalize("NFD");if(/\u0304/.test(p))return 1;if(/\u0301/.test(p))return 2;if(/\u030C/.test(p))return 3;if(/\u0300/.test(p))return 4;return 0}
function toneWhy(u,s,a){const ok=s.tv[s.ta],pk=a.pick!=null?s.tv[a.pick]:null;if(!ok)return "";
  const desc=p=>String(p).split(/\s+/).map(sy=>{const t=toneOf(sy);return t?`<b>${E_(sy)}</b> (tono ${t}: ${TONO[t]})`:`<b>${E_(sy)}</b> (tono neutro: corto y suave)`}).join(", ");
  const out=[`Se dice ${desc(ok)}.`];if(pk&&pk!==ok)out.push(`Tú elegiste ${E_(pk)}. Escúchala otra vez y fíjate hacia dónde va la voz.`);
  return out.map(x=>`<span class="hx-l">${x}</span>`).join("")}
function explain(les,s,a){
  const l=les.lang||S.lang,u=LU();if(!u||!s||!a||a.ok)return "";
  try{
    if(s.k==="check")return checkWhy(u,s,a,l);
    if(s.k==="mc"&&a.pick!=null&&a.pick!==s.vi)return mcWhy(u,s,a,l);
    if((s.k==="spell"||s.k==="type")&&a.val!=null&&u.v[s.vi]){const w=u.v[s.vi],want=s.k==="spell"&&typeof spellBase==="function"?spellBase(w):String(w[0]).split("/")[0].trim();
      if(l==="zh")return `<span class="hx-l">Se escribe ${Wt(w[0],l)} (${E_(w[1])}) = «${E_(w[2])}».</span>`;
      const r=spellWhy(want,a.val,w[1],l)||`Se escribe ${Wt(want,l)}${w[1]?` <span class="hx-pr">(${E_(w[1])})</span>`:""}. Fíjate en el orden de las letras${l==="ar"?" de derecha a izquierda":""}.`;return `<span class="hx-l">${r}</span>`}
    if(s.k==="typeS"&&a.val!=null&&u.s[s.si]){const sen=u.s[s.si],W0=toks(sen[0]).map(nt),G0=String(a.val).split(/\s+/).filter(Boolean).map(nt);
      let d=0;while(d<W0.length&&W0[d]===G0[d])d++;
      const bad=G0[d],good=W0[d],sw=bad&&good&&l!=="zh"?spellWhy(good,bad,"",l):"";
      return `<span class="hx-l">La buena: ${Wt(withPunct(joinT(toks(sen[0])),sen[2]),l)}.</span>${good?`<span class="hx-l">${bad?`Donde pusiste ${Wt(bad,l)}`:"Al final"} va ${Wt(good,l)}.${sw&&bad&&rootShare(bad,good,l)?" "+sw.replace(/^Se escribe [^.]*\.\s*/,""):""}</span>`:""}`}
    if(s.k==="order"||s.k==="listen")return orderWhy(u,s,a,l);
    if(s.k==="sceneq")return sceneWhy(u,s,a,l);
    if(s.k==="tone")return toneWhy(u,s,a);
  }catch(e){console.warn("hmx explain",e)}return ""}
M.explain=explain;M.letterDiff=letterDiff;

/* ---------- uno parecido, justo después del error ---------- */
function simFor(les,s,extra){
  const l=les.lang||S.lang,u=LU();if(!u||les.syn||les.exam)return null;const ar=l==="ar";let st=null;
  if(s.k==="check"){const g=u.g[s.gi];if(!g)return null;
    const gx=(u._gx||[]).filter(x=>x.gi===s.gi).map(x=>x.si).filter(si=>u.s[si]);
    const qs=rng(g.q.length).filter(q=>q!==s.qi);
    if(gx.length&&(!qs.length||Math.random()<.55)){const si=rnd(gx);st=mkOrder(u,si,"order");st.g=s.gi}
    else if(qs.length){const qi=rnd(qs);st={k:"check",gi:s.gi,qi,perm:shuf(rng(g.q[qi].o.length))}}}
  else if(s.k==="mc"){const pk=extra&&extra.pick;
    if(pk!=null&&pk!==s.vi&&u.v[pk]){let o=[pk,s.vi];try{vOpts(u.v,pk,false).forEach(k=>{if(o.length<4&&!o.includes(k))o.push(k)})}catch(_){}
      st={k:"mc",vi:pk,type:s.type==="meaning"?"word":"meaning",opts:shuf(o)}}
    else st={k:"mc",vi:s.vi,type:s.type==="meaning"?"word":"meaning",opts:vOpts(u.v,s.vi,false)}}
  else if(s.k==="spell"||s.k==="type"){const w=u.v[s.vi],val=extra&&extra.val;if(!w||val==null)return null;
    const want=s.k==="spell"?spellBase(w):String(w[0]).split("/")[0].trim(),d=letterDiff(want,val,l);
    const keyCh=d&&d.ops.length?d.ops.map(o=>o.x||o.y).filter(Boolean):[];
    const ok=vi=>vi!==s.vi&&u.v[vi]&&(s.k==="spell"?spellOk(u.v[vi]):canTypeW(u.v[vi]));
    let pool=rng(u.v.length).filter(vi=>ok(vi)&&keyCh.some(c=>graphs(s.k==="spell"?spellBase(u.v[vi]):u.v[vi][0],l).includes(c)));
    if(!pool.length)pool=rng(u.v.length).filter(ok);
    if(pool.length){const vi=rnd(pool);st=s.k==="spell"?mkSpell(u,vi):{k:"type",vi}}}
  else if(s.k==="order"||s.k==="listen"||s.k==="typeS"){
    const want=toks(u.s[s.si][0]).map(nt),n=want.length;
    let pool=[];if(s.g!=null)pool=(u._gx||[]).filter(x=>x.gi===s.g).map(x=>x.si);
    else{const gx=(u._gx||[]).find(x=>x.si===s.si);if(gx)pool=(u._gx||[]).filter(x=>x.gi===gx.gi).map(x=>x.si)}
    pool=pool.filter(si=>si!==s.si&&u.s[si]);
    if(!pool.length){const sc=si=>{const t=toks(u.s[si][0]).map(nt);return Math.abs(t.length-n)-t.filter(w=>want.includes(w)).length*1.5+Math.random()};
      pool=rng(u.s.length).filter(si=>si!==s.si&&u.s[si]&&toks(u.s[si][0]).length>=2).sort((a,b)=>sc(a)-sc(b)).slice(0,3)}
    if(pool.length){const si=rnd(pool);st=s.k==="typeS"&&!ar?{k:"typeS",si}:mkOrder(u,si,s.k==="listen"?"listen":"order");if(s.g!=null)st.g=s.g}}
  else if(s.k==="sceneq"){const L=u.d&&u.d.l;if(!L||L.length<3)return null;const pk=extra&&extra.pick;
    const li=pk!=null&&pk!==s.li&&L[pk]?pk:rnd(rng(L.length).filter(x=>x!==s.li));st=mkSceneQ(L,li);if(s.aud)st.aud=s.aud}
  if(!st)return null;
  st.retry=true;st.sim=1;if(s.xu!=null){st.xu=s.xu;st.mix=1}return st}
{const _a=answer;answer=function(ok,extra){
  const les=lesson;guard(les);
  const i=les?les.i:-1,s=les&&les.steps?les.steps[i]:null;let sim=null;
  try{if(!ok&&s&&!s.retry&&!s.sim&&!les.exam&&!les.syn&&S.sim!==false&&(les.simN|0)<6)sim=simFor(les,s,extra||{});if(sim)s._hs=1}catch(e){console.warn("hmx sim",e);sim=null}
  const r=_a.apply(this,arguments);
  try{if(sim&&lesson===les&&les.steps[i]===s){les.steps.splice(i+1,0,sim);les.simN=(les.simN|0)+1;guard(les);
      if(!les.syn)S.cur[S.lang]=les;save();logE("parecido",{k:s.k,a:sim.k,u:s.xu!=null?s.xu:les.u})}
    else if(sim&&s)delete s._hs}catch(e){console.warn("hmx sim2",e)}
  return r}}

/* ---------- pintar: explicación, aviso de «uno parecido» y etiqueta de los pasos mezclados ---------- */
function decorate(){
  try{if(tab!=="path"||!lesson||lesson.exam)return;
    const les=lesson,s=les.steps&&les.steps[les.i];if(!s)return;
    const lab=document.querySelector(".lesson .stage .steplab");
    if(lab&&!lab.dataset.hx){
      if(s.sim){lab.dataset.hx=1;lab.classList.remove("rt");lab.classList.add("hx-sl","hx-sim");lab.textContent="Uno parecido · para que te quede"}
      else if(s.xu!=null&&s.mix&&!s.retry){const U=HARF[les.lang||S.lang].units[s.xu];lab.dataset.hx=1;lab.classList.add("hx-sl","hx-mix");
        lab.innerHTML=`Mezcla · de la unidad ${s.xu+1}${U&&U.t?`: ${E_(U.t)}`:""}`}}
    const lc=document.querySelector(".lesson .lhead .lcount");
    if(lc&&s.sim&&!lc.dataset.hx){lc.dataset.hx=1;lc.classList.remove("rt");lc.textContent="Parecido"}
    const a=les.ans;if(!a||a.ok)return;
    const d=document.querySelector(".dock.fb.no .dockin");if(!d||d.dataset.hx)return;d.dataset.hx=1;
    if(a._hx==null)a._hx=explain(les,s,a)||"";
    const html=a._hx,nx=s._hs&&!s.retry&&!s.sim;
    if(html){const cb=d.querySelector(".m48-co .m48-cb");
      if(cb){const b=cb.querySelector(":scope>b");cb.innerHTML=(b?b.outerHTML:"")+html;cb.classList.add("hx-cb")}
      else{const w=d.querySelector(".why");if(w)w.remove();const h=d.querySelector(".fbh");(h||d).insertAdjacentHTML(h?"afterend":"afterbegin",`<div class="hx-why">${html}</div>`)}}
    if(nx&&!d.querySelector(".hx-next")){const btn=d.querySelector('[data-act="cont"],[data-act="dnext"],.btn.wide');
      const t=`<p class="hx-next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Sigue uno parecido para que lo practiques ya.</p>`;
      if(btn)btn.insertAdjacentHTML("beforebegin",t);else d.insertAdjacentHTML("beforeend",t)}
  }catch(e){console.warn("hmx deco",e)}}
{const _r=render;render=function(){
  try{if(lesson){guard(lesson);let n=0;while(lesson.steps[lesson.i]&&lesson.steps[lesson.i].k==="mixdone"&&lesson.i<lesson.steps.length-1&&n++<20)lesson.i++;
    const s=lesson.steps&&lesson.steps[lesson.i];if(s&&s.k==="wrap")settle(lesson)}}catch(_){}
  const r=_r.apply(this,arguments);decorate();return r}}
M.decorate=decorate;

/* un paso mezclado que ya se calificó (mixdone) no se vuelve a mostrar: si por algo se llega a uno, se salta */
{const _go=typeof go==="function"?go:null;if(_go){go=function(d){const r=_go.apply(this,arguments);
  try{let n=0;while(lesson&&n++<20){const s=lesson.steps[lesson.i];if(!s||s.k!=="mixdone")break;_go(d<0?-1:1)}}catch(_){}return r}}}

/* estilos (tema claro de la app) */
const css=document.createElement("style");css.id="hmx-css";css.textContent=`
.hx-why{margin:4px 0 10px;padding:10px 12px;border-radius:14px;background:#fff;border:1.5px solid #E6E9F0;font:600 14.5px/1.45 var(--f,system-ui);color:var(--ink,#1C2033)}
.hx-l{display:block;margin-top:5px}.hx-l:first-of-type{margin-top:0}.m48-cb.hx-cb>b:first-child+.hx-l{margin-top:2px}
.hx-l b{font-weight:800}.hx-t{font-weight:800;color:#1F4FB8}.hx-t.ar{font-size:1.15em}.hx-o{color:#1F4FB8}
.hx-mk{background:#FFE08A;color:#7A3E00;border-radius:4px;padding:0 2px;font-weight:900}
.hx-pr{color:#62677A;font-weight:600}.hx-tema{display:inline-block;margin-top:2px;font-size:12.5px;font-weight:700;color:#62677A}
.hx-next{display:flex;align-items:center;gap:8px;margin:2px 0 10px;padding:9px 12px;border-radius:12px;background:#EEF4FF;color:#1F4FB8;font:700 14px/1.3 var(--f,system-ui)}
.hx-next svg{width:18px;height:18px;flex:none}
.steplab.hx-sl{color:#1F4FB8}.steplab.hx-mix{color:#7A4CC2}
.dock.fb .dockin{max-height:72vh;overflow:auto}
`;document.head.appendChild(css);
})();
