/* ================= v19: modo de práctica (escalera) y perfiles con cuenta ================= */
if(!["facil","normal","reto"].includes(S.mode))S.mode="normal";
let PED_REVIEW=false;
/* teclado: en Reto siempre; en Normal solo en el repaso; en Fácil nunca */
function typeAllowed(){return S.mode==="reto"||(S.mode==="normal"&&PED_REVIEW)}
{const _ps=pedSession;pedSession=function(){PED_REVIEW=true;try{return _ps.apply(this,arguments)}finally{PED_REVIEW=false}}}

/* ---------- fichas de letras ---------- */
const AR_HARK=/[ً-ٰٟـ]/g;
const AR_CONF=[["ب","ت","ث","ن","ي"],["ج","ح","خ"],["د","ذ"],["ر","ز"],["س","ش"],["ص","ض"],["ط","ظ"],["ع","غ"],["ف","ق"],["ه","ة"],["ا","أ","إ","آ"],["و","ؤ"],["ي","ى","ئ"]];
const TR_PAIR={"ı":"i","i":"ı","ş":"s","s":"ş","ç":"c","c":"ç","ğ":"g","g":"ğ","ö":"o","o":"ö","ü":"u","u":"ü"};
function spellBase(w){const t=String(w[0]).split("/")[0].trim();
  if(S.lang==="ar")return t.replace(AR_HARK,"");
  return t.toLocaleLowerCase(S.lang==="tr"?"tr":"en")}
function spellOk(w){if(!w||!w[0]||S.lang==="zh")return false;const b=spellBase(w),n=Array.from(b).length;
  if(/[\s'’.,!?¿¡\-]/.test(b))return false;
  return S.lang==="ar"?n>=2&&n<=7:n>=3&&n<=9}
function mkSpell(u,vi){const b=Array.from(spellBase(u.v[vi])),extra=[],has=c=>b.includes(c)||extra.includes(c);
  if(S.lang==="ar"){shuffle(b.slice()).forEach(c=>{const g=AR_CONF.find(G=>G.includes(c));if(g)shuffle(g).forEach(d=>{if(extra.length<3&&!has(d))extra.push(d)})})}
  else if(S.lang==="tr"){b.forEach(c=>{const d=TR_PAIR[c];if(d&&extra.length<2&&!has(d))extra.push(d)})}
  const pool=S.lang==="ar"?AR_KEYS.slice(0,28):"aeiounrstlmkdbgyhpzc".split("");
  for(const d of shuffle(pool)){if(extra.length>=3)break;if(!has(d))extra.push(d)}
  return {k:"spell",vi,bank:shuffle(b.concat(extra))}}
document.addEventListener("click",e=>{const t=e.target&&e.target.closest&&e.target.closest("button");if(!t||!lesson||tab!=="path")return;
  const s=lesson.steps[lesson.i];if(!s)return;const d=t.dataset;
  if(s.k==="spell"&&!lesson.ans){
    if(d.sp!==undefined){const x=lesson.x;x.sp=x.sp||[];const i=+d.sp;if(!x.sp.includes(i)){x.sp.push(i);render()}return}
    if(d.act==="spundo"){(lesson.x.sp||[]).pop();render();return}
    if(d.act==="checkspell"){const got=(lesson.x.sp||[]).map(i=>s.bank[i]).join(""),want=spellBase(LU().v[s.vi]);
      const alt=String(LU().v[s.vi][0]).split("/").map(t=>t.trim().toLocaleLowerCase(S.lang==="tr"?"tr":"en"));
      answer(S.lang==="ar"?sNorm(got)===sNorm(want):got===want||alt.includes(got),{val:got});return}}
  if(d.act==="giveopts"&&s.k==="type"&&!lesson.ans){const u=LU();s.k="mc";s.type="word";s.opts=vOpts(u.v,s.vi,false);s.helped=true;lesson.x={};render()}
});
/* modo desde Ajustes o el perfil */
document.addEventListener("click",e=>{const t=e.target&&e.target.closest&&e.target.closest("button[data-mode]");if(!t)return;
  S.mode=t.dataset.mode;save();if(typeof renderSheet==="function")renderSheet();toast("Modo "+(MODES.find(m=>m[0]===S.mode)||[])[1]+". Se aplica desde la siguiente lección.")});

/* ---------- v84 · Supabase: perfil, avance y uso guardados en la nube (versión de GitHub Pages) ----------
   Solo se usa fuera de Claude (sin window.claude). Todo sigue funcionando sin internet: el avance vive en el
   celular como siempre y se sincroniza cuando hay conexión. Cada aparato tiene un id y una clave propios
   (localStorage "harf-sb"); con esa clave, que se muestra como «código» en Tu perfil, se abre el mismo avance
   en otro celular. La app solo llama funciones public.harf_* que verifican la clave; las tablas no se pueden
   leer desde fuera. Esquema y consultas: tracking.md. */
const HSB=(function(){
  const SB_URL="https://amloxigjxnyhikfyoqae.supabase.co",SB_KEY="sb_publishable_RYKGOtbEbiIkMu0f-2pZFQ_fwHSeG0t",VER="v349",LSK="harf-sb";
  const ALPH="23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  const plat=(()=>{const u=navigator.userAgent||"";return /iPhone|iPod/.test(u)?"iphone":/iPad|Macintosh.*Mobile/.test(u)?"ipad":/Android/.test(u)?"android":/Mac/.test(u)?"mac":/Win/.test(u)?"windows":"otro"})();
  const rnd=n=>{const a=new Uint8Array(n);crypto.getRandomValues(a);return a};
  const uuid=()=>{if(crypto.randomUUID)return crypto.randomUUID();const b=rnd(16);b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,"0")).join("");
    return h.slice(0,8)+"-"+h.slice(8,12)+"-"+h.slice(12,16)+"-"+h.slice(16,20)+"-"+h.slice(20)};
  const newKey=()=>{let s="";for(const x of rnd(16))s+=ALPH[x%ALPH.length];return s};
  const norm=k=>String(k||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  const fmtKey=k=>norm(k).replace(/(.{4})(?=.)/g,"$1-");
  let me=null;try{me=JSON.parse(localStorage.getItem(LSK)||"null")}catch(_){me=null}
  function ident(){if(!me||!me.id||norm(me.key).length<12){me={id:uuid(),key:newKey(),dev:(me&&me.dev)||Math.random().toString(36).slice(2,8)};keepMe()}
    if(!me.dev){me.dev=Math.random().toString(36).slice(2,8);keepMe()}return me}
  function keepMe(){try{localStorage.setItem(LSK,JSON.stringify(me))}catch(_){window.__hc&&__hc(_)}}
  async function rpc(fn,args,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||15000);
    try{const r=await fetch(SB_URL+"/rest/v1/rpc/"+fn,{method:"POST",signal:c.signal,headers:{apikey:SB_KEY,"Content-Type":"application/json"},body:JSON.stringify(args)});
      const txt=await r.text();let j=null;try{j=txt?JSON.parse(txt):null}catch(_){window.__hc&&__hc(_)}
      if(!r.ok){const e=new Error((j&&j.message)||("http "+r.status));e.code=(j&&j.code)||("http"+r.status);e.status=r.status;throw e}
      return j}finally{clearTimeout(t)}}
  const H={on:true,ready:false,busy:false,pending:false,tries:0,timer:0,plat,VER,rpc,fmtKey,norm,
    me:()=>me,code:()=>me&&me.key?fmtKey(me.key):""};
  /* lo que el resto de la app ve como PROF.db (misma forma que la base de Claude) */
  const db={collection(path){return {
      async get(){return {docs:[]}},
      doc(id){return {async set(o){const m=ident();
        try{
          if(id==="state"){let s=o&&o.s;if(typeof s==="string")s=JSON.parse(s);await rpc("harf_guardar",{p_id:m.id,p_key:m.key,p_snap:s,p_ver:VER,p_plat:plat},30000)}
          else if(/^gen-/.test(id))await rpc("harf_guardar_gen",{p_id:m.id,p_key:m.key,p_l:o.l,p_k:o.k|0,p_u:o.u},30000);
          H.pending=false;H.tries=0}
        catch(e){H.pending=true;retry();throw e}}}}}}};
  H.db=db;
  function retry(){clearTimeout(H.timer);const ms=Math.min(300000,30000*Math.pow(2,Math.min(H.tries,4)));H.timer=setTimeout(()=>{H.tries++;if(!H.ready)connect();else if(H.pending&&typeof schedCloud==="function")schedCloud(200)},ms)}
  /* trae el avance guardado y lo junta con el de este celular (nadie pierde nada: se queda lo mejor de los dos) */
  async function pull(m){const d=await rpc("harf_cargar",{p_id:m.id,p_key:m.key});if(!d||!d.snap)return false;
    const r=d.snap;const gen={};
    for(const l in (d.gen||{})){if(!HARF[l])continue;const g=d.gen[l]||{};for(const k in g){try{(gen[l]=gen[l]||[])[+k]=JSON.parse(g[k]);PROF.genSent[l+"-"+k]=1}catch(_){window.__hc&&__hc(_)}}}
    if(r&&r.app==="harf"){for(const l in gen)gen[l]=gen[l].filter(Boolean);r.data=r.data||{};r.data.gen=gen;
      const inLesson=!!lesson;
      try{mergeRemote(r)}catch(e){window.__hc&&__hc(e)}
      if(r.profile&&r.profile.name&&!(S.profile&&S.profile.name))S.profile=r.profile;
      if(r.mode&&!S._modeSet)S.mode=r.mode;
      try{sanitizeState()}catch(e){window.__hc&&__hc(e)}
      /* v203: al abrir se queda en Inicio (antes metía a la lección a medias) */
      return true}
    return false}
  async function connect(){if(H.busy||H.ready)return;if(navigator.onLine===false){retry();return}
    H.busy=true;const m=ident();
    try{const h=await rpc("harf_hola",{p_id:m.id,p_key:m.key,p_ver:VER,p_plat:plat},10000);
      if(h&&h.tiene_estado)await pull(m);
      PROF.uid=m.id;PROF.db=db;PROF.cloud=true;PROF.local=false;PROF.err="";H.ready=true;H.tries=0;
      try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){window.__hc&&__hc(_)}
      if(PROF.state==="setup"&&S.profile&&S.profile.name)PROF.state="ready";
      if(PROF.state==="ready")schedCloud(400);/* sube lo que ya había en el celular */
      try{render()}catch(_){window.__hc&&__hc(_)}
      if(H.onReady)try{H.onReady()}catch(_){window.__hc&&__hc(_)}
    }catch(e){retry()}
    H.busy=false}
  /* arranca: la app se abre al instante con lo del celular y se conecta por detrás */
  H.start=function(){ident();PROF.local=true;profBegin();connect()};
  /* usar el avance de otro celular con su código */
  H.useCode=async function(code){const k=norm(code);if(k.length<12)return "corto";if(navigator.onLine===false)return "red";
    let id=null;try{id=await rpc("harf_buscar",{p_key:k},10000)}catch(e){return "red"}
    if(!id)return "no";
    const old=me;me={id,key:k,dev:(old&&old.dev)||Math.random().toString(36).slice(2,8)};keepMe();
    H.ready=false;PROF.cloud=false;await connect();return H.ready?"ok":"red"};
  window.addEventListener("online",()=>{H.tries=0;if(!H.ready)connect();else if(H.pending&&typeof schedCloud==="function")schedCloud(200)});
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&!H.ready&&!H.busy)connect()});
  return H})();

/* ---------- perfiles: cada persona entra con su cuenta y su avance vive en ella ---------- */
const AVATARS=[["ع","#A2601C"],["中","#C4322E"],["Ç","#2F6CC4"],["A","#1A7F6E"],["ب","#7B4FB8"],["好","#D9822B"],["Ş","#1F5F8B"],["Z","#B84A34"],["ح","#2E7D4F"],["山","#5B6B7A"],["Ü","#C2185B"],["Ñ","#8A6D1F"]];
const PROF={state:"wait",uid:null,db:null,cloud:false,writing:false,dirty:false,timer:null,genSent:{},err:""};
function avStamp(av,cls){const a=AVATARS[(av|0)%AVATARS.length];return STAMP(a[0],{sc:scr(a[0]),c:a[1],cls:cls||"avs"})}
function profSaveNote(){return PROF.cloud?"Tu avance se guarda en tu cuenta y aparece en cualquier celular donde entres.":PROF.local?"Tu avance se guarda solo en este celular.":"Tu avance se guarda solo."}
function cloudSnap(){const sn=snapshot();if(sn&&sn.data){delete sn.data.gen;delete sn.data.docs;delete sn.data.lib}
  sn.profile=S.profile||null;sn.mode=S.mode;let txt=JSON.stringify(sn);
  if(txt.length>230000&&sn.data){sn.data.tutor={};txt=JSON.stringify(sn)}
  if(txt.length>230000&&sn.data){sn.data.cur={};txt=JSON.stringify(sn)}
  return txt}
async function cloudWrite(){if(!PROF.cloud||!PROF.db)return;if(PROF.writing){PROF.dirty=true;return}
  PROF.writing=true;PROF.dirty=false;
  try{const col=PROF.db.collection("data/users/"+PROF.uid);
    await col.doc("state").set({app:"harf",at:Date.now(),s:cloudSnap()});
    for(const l in (S.gen||{})){const g=S.gen[l]||[];for(let k=0;k<g.length;k++){const key=l+"-"+k;if(!g[k]||PROF.genSent[key])continue;
      await col.doc("gen-"+key).set({l,k,u:JSON.stringify(g[k])});PROF.genSent[key]=1}}
  }catch(e){if(e&&e.code==="invalid_argument"){PROF.cloud=false;PROF.local=true;PROF.err="write";render()}}
  PROF.writing=false;if(PROF.dirty)schedCloud(400)}
function schedCloud(ms){if(!PROF.cloud)return;clearTimeout(PROF.timer);PROF.timer=setTimeout(cloudWrite,ms==null?1500:ms)}
{const _sv=save;save=function(){_sv();if(PROF.cloud&&PROF.state==="ready")schedCloud()}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&PROF.cloud&&PROF.timer){clearTimeout(PROF.timer);cloudWrite()}});
function withTO(p,ms){return Promise.race([p,new Promise((_,r)=>setTimeout(()=>r({code:"timeout"}),ms))])}
function profBegin(){PROF.state=S.profile&&S.profile.name?"ready":"setup";if(PROF.cloud&&PROF.state==="ready")schedCloud(300);render()}
(async function profInit(){
  const CLx=window.claude;let user=null,db=null;
  if(CLx&&CLx.use){try{[user,db]=await Promise.all([CLx.use("user"),CLx.use("db")])}catch(e){window.__hc&&__hc(e)}}
  let id=null;if(user&&db){try{id=await user.id()}catch(e){window.__hc&&__hc(e)}}
  if(!id){if(typeof HSB!=="undefined"&&HSB.on)return HSB.start();PROF.local=true;return profBegin()}
  PROF.uid=id;PROF.db=db;
  try{
    const qs=await withTO(db.collection("data/users/"+id).get(),10000);
    let st=null;const gen={};
    qs.docs.forEach(d=>{const b=d.data()||{};if(d.id==="state")st=b;else if(/^gen-/.test(d.id)&&HARF[b.l]){try{(gen[b.l]=gen[b.l]||[])[b.k]=JSON.parse(b.u);PROF.genSent[b.l+"-"+b.k]=1}catch(e){window.__hc&&__hc(e)}}});
    if(S.uid&&S.uid!==id){/* otra persona usó este aparato: se empieza limpio */
      const keep=S.lang;S=JSON.parse(JSON.stringify(DEF));S.lang=keep;fixTypes();S.mode="normal";S.drive={linked:false,docs:{}};S.tutor={};S.gen={};S.cert={};lesson=null}
    S.uid=id;
    if(st&&st.s){let r=null;try{r=JSON.parse(st.s)}catch(e){window.__hc&&__hc(e)}
      if(r&&r.app==="harf"){for(const l in gen)gen[l]=gen[l].filter(Boolean);r.data=r.data||{};r.data.gen=gen;
        try{mergeRemote(r)}catch(e){window.__hc&&__hc(e)}
        if(r.profile&&!(S.profile&&S.profile.name))S.profile=r.profile;
        if(r.mode&&!S._modeSet)S.mode=r.mode;
        try{sanitizeState()}catch(e){window.__hc&&__hc(e)}if(lesson&&!lesson.syn)lesson=S.cur[S.lang]||lesson}}
    PROF.cloud=true;
    try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){window.__hc&&__hc(e)}
  }catch(e){PROF.local=true;PROF.err="read";return profBegin()}
  profBegin();
})();
/* recordar que la persona eligió el modo en este aparato (para no pisarlo con el de la nube) */
document.addEventListener("click",e=>{const t=e.target&&e.target.closest&&e.target.closest("button[data-mode]");if(t){S._modeSet=true}},true);

/* pantalla para crear o editar el perfil */
let profEdit=null;
function profFormHtml(first){const f=profEdit||{name:(S.profile&&S.profile.name)||"",av:S.profile?S.profile.av:Math.random()*AVATARS.length|0};profEdit=f;
  return `<div class="pform">${first?`<div class="pfhead">${typeof BRAND==="function"?BRAND():""}</div><h1>Crea tu perfil</h1><p class="sub">Así Harf sabe quién eres y guarda tu avance aparte del de los demás.</p>`:""}
    <label class="pfl" for="pfname">Tu nombre o apodo</label>
    <input id="pfname" maxlength="20" autocomplete="nickname" placeholder="Por ejemplo: Angel" value="${esc(f.name)}">
    <p class="pfl">Elige tu personaje</p>
    <div class="avgrid" role="radiogroup" aria-label="Personaje">${AVATARS.map((a,i)=>`<button class="avopt" role="radio" aria-checked="${f.av===i}" data-av="${i}" aria-label="${CHARS[i]?CHARS[i][0]:"Personaje"}">${avStamp(i,"avs big")}</button>`).join("")}</div>
    <button class="btn wide" data-act="pfsave">${first?"Empezar":"Guardar"}</button></div>`}
function profOverlay(){let el=document.getElementById("profov");
  const show=PROF.state==="setup";
  if(!show){if(el)el.remove();return}
  if(!el){el=document.createElement("div");el.id="profov";el.className="profov";document.body.appendChild(el)}
  const keep=document.activeElement&&document.activeElement.id==="pfname";const v=keep?document.activeElement.value:null;
  el.innerHTML=`<div class="profin">${profFormHtml(true)}</div>`;
  if(keep){const i=document.getElementById("pfname");if(i){i.value=v;i.focus()}}}
document.addEventListener("input",e=>{if(e.target&&e.target.id==="pfname"&&profEdit)profEdit.name=e.target.value});
document.addEventListener("click",e=>{const t=e.target&&e.target.closest&&e.target.closest("button");if(!t)return;const d=t.dataset;
  if(d.av!==undefined&&profEdit){profEdit.av=+d.av;const i=document.getElementById("pfname");if(i)profEdit.name=i.value;
    document.querySelectorAll(".avopt").forEach(b=>b.setAttribute("aria-checked",b.dataset.av===d.av?"true":"false"));return}
  if(d.act==="pfsave"){const i=document.getElementById("pfname");const name=(i?i.value:profEdit.name).trim().slice(0,20);
    if(!name){if(i){i.focus();i.classList.add("bad")}toast("Escribe tu nombre o un apodo.");return}
    S.profile={name,av:profEdit.av};profEdit=null;const was=PROF.state;PROF.state="ready";save();if(PROF.cloud)schedCloud(200);
    if(typeof closeSheet==="function"&&sheet==="profile")closeSheet(true);render();if(was==="setup")toast("Listo, "+name+".");return}
  if(d.act==="profile"){profEdit=null;openSheet("profile");return}
  if(d.act==="pfedit"){profEdit=null;S._pfEdit=true;renderSheet();return}
});
/* hoja «Tu perfil» */
{const _sh=sheetHtml;sheetHtml=function(){if(sheet!=="profile"){S._pfEdit=false;return _sh()}
  const p=S.profile||{name:"",av:0},editing=!!S._pfEdit||!p.name;
  const done=Object.keys(HARF).map(l=>[l,Object.values(prog(l)).filter(x=>x&&x.done).length,HARF[l].units.length]).filter(x=>x[1]>0);
  const body=editing?profFormHtml(false):`<div class="pcard">${avStamp(p.av,"avs huge")}<div><b class="pname">${esc(p.name)}</b><small>${esc(profSaveNote())}</small></div></div>
    <div class="pstats"><div><b>${S.xp||0}</b><small>XP en total</small></div><div><b>${window.E21W?E21W():(S.streak||0)}</b><small>${(window.E21W?E21W():S.streak)===1?"día esta semana":"días esta semana"}</small></div><div><b>${done.reduce((a,x)=>a+x[1],0)}</b><small>unidades terminadas</small></div></div>
    ${done.length?`<p class="sgh">Tus idiomas</p><div class="sbox">${done.map(([l,n,t])=>`<div class="plrow"><span>${esc(HARF[l].name)}</span><span>${n} de ${t} unidades</span></div>`).join("")}</div>`:""}
    <p class="sgh">Modo de práctica</p><div class="seg" role="group" aria-label="Modo de práctica">${MODES.map(m=>`<button data-mode="${m[0]}" aria-pressed="${S.mode===m[0]}">${m[1]}</button>`).join("")}</div>
    <p class="sfoot">${esc((MODES.find(m=>m[0]===S.mode)||MODES[1])[2])}</p>
    <button class="btn sec wide" data-act="pfedit" style="margin-top:14px">Cambiar nombre o personaje</button>
    ${PROF.err==="write"?`<p class="sfoot">Para guardar en tu cuenta, quien te compartió Harf debe invitarte como Editor.</p>`:""}`;
  return `<div class="scrim" data-act="sheetclose"></div><section class="sheet tall" role="dialog" aria-modal="true" aria-label="Tu perfil" tabindex="-1"><div class="grab" aria-hidden="true"></div>
    <header class="shh"><div class="grow"><h2>Tu perfil</h2></div><button class="ib" data-act="sheetclose" aria-label="Cerrar">${XI}</button></header><div class="shb">${body}</div></section>`}}
/* cabecera y capa del perfil después de cada pintado */
{const _r=render;render=function(){_r();try{const b=document.getElementById("avbtn");if(b){const ok=!!(S.profile&&S.profile.name);b.hidden=!ok;
  if(ok){const k=(S.profile.av|0)+"|"+S.profile.name;if(b.dataset.k!==k){b.dataset.k=k;b.innerHTML=avStamp(S.profile.av,"avs hdr");b.setAttribute("aria-label","Tu perfil: "+S.profile.name)}}}
  profOverlay()}catch(e){window.__hc&&__hc(e)}}}
