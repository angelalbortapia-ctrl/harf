/* ===== v89 · tu mascota con IA propia: platica, corrige y pone retos de opción múltiple.
   La IA corre dentro del celular (WebLLM + Gemma 3 1B de Google; Qwen2.5 0.5B si el teléfono no tiene f16).
   Gratis, sin cuenta ni clave: se baja una vez de Hugging Face y luego funciona sin internet.
   Lo que escribes no sale del celular: al registro de uso solo van tiempos y conteos.
   Sin WebGPU (iPhone con iOS anterior a 26, navegadores viejos) la mascota da retos y pláticas guiadas sin IA.
   Solo en la versión de GitHub Pages: dentro de claude.ai se queda el tutor de Claude. ===== */
(()=>{
if(window.claude)return;
const BASE=new URL("ai/",document.baseURI).href;
const MODELS={
  g:{k:"g",id:"gemma3-1b-it-q4f16_1-MLC",name:"Gemma 3 1B de Google",short:"la grande",mb:"unos 540 MB",model:"https://huggingface.co/mlc-ai/gemma3-1b-it-q4f16_1-MLC",lib:"gemma3-1b-it-q4f16_1_cs512-webgpu.wasm",vram:711.07,ov:{context_window_size:1536,sliding_window_size:-1}},
  l:{k:"l",id:"Qwen2.5-0.5B-Instruct-q4f16_1-MLC",name:"Qwen 2.5 0.5B de Alibaba",short:"la ligera",mb:"unos 300 MB",model:"https://huggingface.co/mlc-ai/Qwen2.5-0.5B-Instruct-q4f16_1-MLC",lib:"Qwen2-0.5B-Instruct-q4f16_1_cs1k-webgpu.wasm",vram:944.62,ov:{context_window_size:2048}},
  q:{k:"q",id:"Qwen2.5-0.5B-Instruct-q4f32_1-MLC",name:"Qwen 2.5 0.5B de Alibaba",short:"la ligera",mb:"unos 300 a 400 MB",model:"https://huggingface.co/mlc-ai/Qwen2.5-0.5B-Instruct-q4f32_1-MLC",lib:"Qwen2-0.5B-Instruct-q4f32_1_cs1k-webgpu.wasm",vram:1060.2,ov:{context_window_size:2048}}
};
const IOS=(()=>{try{return /iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}catch(e){return false}})();
const SPEC_EN={gato:"cat",zorro:"fox",conejo:"bunny",oso:"bear",pinguino:"penguin",rana:"frog",koala:"koala",erizo:"hedgehog",ajolote:"axolotl"};
const LANG_EN={tr:"Turkish",ar:"Modern Standard Arabic",en:"English",fr:"French",zh:"Mandarin Chinese"};
const PERS_EN=["curious and playful, loves little challenges","calm and patient, never rushes","sweet and steady, celebrates every small win","jokey and loyal, always cheers the student on"];
const LSK="harf-ai89";
const ls=()=>{try{return JSON.parse(localStorage.getItem(LSK)||"{}")||{}}catch(e){return {}}};
const setLs=o=>{try{localStorage.setItem(LSK,JSON.stringify(Object.assign(ls(),o)))}catch(e){window.__hc&&__hc(e)}};
const log=(e,o)=>{try{window.H82&&H82.log(e,o)}catch(_){window.__hc&&__hc(_)}};
const av=()=>(((S.profile&&S.profile.av)|0)%4+4)%4;
const SPc=()=>MZ_SPECIES.list[av()]||MZ_SPECIES.list[0];
const NAME=()=>SPc().name;
const E=s=>esc(String(s==null?"":s));
const dirA=l=>l==="ar"?' dir="rtl"':"";
const TL=(s,l)=>`<span class="v89-t ${l||S.lang}" lang="${l||S.lang}"${dirA(l||S.lang)}>${E(s)}</span>`;
const SPK='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const sp=s=>`<button class="v89-sp" data-say="${E(s)}" aria-label="Escuchar">${SPK}</button>`;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const cleanEs=s=>String(s||"").replace(/\([^)]*\)/g,"").split(/[;/]/)[0].replace(/\s+/g," ").trim();

/* ---------- 1 · el motor de IA ---------- */
const A={st:"idle",p:0,txt:"",mb:0,err:"",eng:null,m:null,busy:false,crashed:false,cph:"",cn:0,why:"",f16:false};
/* ---------- 1b · IA en la nube (Google Gemini por la función harf-ia de Supabase) ---------- */
const FN="https://amloxigjxnyhikfyoqae.supabase.co/functions/v1/harf-ia",FNK="sb_publishable_RYKGOtbEbiIkMu0f-2pZFQ_fwHSeG0t";
const C={st:"unk",at:0,model:"",fails:0,pf:0};
const meId=()=>{try{const m=typeof HSB!=="undefined"&&HSB&&HSB.me&&HSB.me();return m&&m.id&&m.key?m:null}catch(e){return null}};
const TO=ms=>{try{return AbortSignal.timeout(ms)}catch(e){return undefined}};
async function cloudPing(force){
  if(C.st==="checking")return;if(!force&&C.at&&Date.now()-C.at<(C.st==="on"?15*60:C.st==="off"&&C.pf<5?30:120)*1000)return;
  if(!meId()){C.st="off";return}
  const prev=C.st;C.st="checking";
  try{const r=await fetch(FN,{method:"POST",headers:{"Content-Type":"application/json",apikey:FNK},body:JSON.stringify({ping:1}),signal:TO(15000)});
    const d=await r.json().catch(()=>({}));C.st=d&&d.ready?"on":"nokey";C.model=(d&&(d.model||(d.models&&d.models[0])))||"";C.pf=0}
  catch(e){C.st="off";C.pf++}
  C.at=Date.now();if(C.st!==prev)log("ia_nube",{st:C.st});draw();
  if(C.st!=="on"&&A.st==="cached"&&!A.crashed&&tab==="tutor")load()}
async function cloudAsk(prompt,max,sys,tries){const m=meId();if(!m)throw new Error("sin perfil");
  let r,d;
  try{r=await fetch(FN,{method:"POST",headers:{"Content-Type":"application/json",apikey:FNK},body:JSON.stringify({id:m.id,key:m.key,prompt,sys:sys||"",max:max||400}),signal:TO(32000)});
    d=await r.json().catch(()=>({}))}
  catch(e){if((tries|0)<1&&navigator.onLine!==false){await new Promise(ok=>setTimeout(ok,900));return cloudAsk(prompt,max,sys,1)}throw e}
  if(!r.ok||!d.ok){const why=d&&d.why;if(why==="sin_clave")C.st="nokey";
    /* Google saturado o dos pedidos seguidos: un reintento callado antes de rendirse */
    if((tries|0)<1&&(why==="google"||why==="rapido"||r.status>=500)){await new Promise(ok=>setTimeout(ok,why==="rapido"?1600:1200));return cloudAsk(prompt,max,sys,1)}
    const e=new Error("nube:"+(why||r.status));e.why=why;throw e}
  C.fails=0;return d.text}
const brain=()=>C.st==="on"||A.st==="ready";
const src=()=>C.st==="on"?"nube":"cel";
function stFor(m){return ls().dl===m.id?"cached":"need"}
function pickModel(){if(!A.f16)return MODELS.q;if(IOS)return MODELS.l;const k=ls().pick||"g";return MODELS[k]||MODELS.l}
async function detect(){
  if(A.st!=="idle")return;A.st="checking";
  try{
    if(!navigator.gpu){A.st="nogpu";A.why="sin";return}
    const ad=await Promise.race([navigator.gpu.requestAdapter(),new Promise(r=>setTimeout(()=>r("slow"),6000))]);
    if(ad==="slow"){A.st="nogpu";A.why="slow";return}
    if(!ad){A.st="nogpu";A.why="noad";return}
    const lim=(ad.limits&&ad.limits.maxStorageBufferBindingSize)||0;
    if(lim&&lim<128*1024*1024){A.st="nogpu";A.why="mem";return}
    A.f16=!!(ad.features&&ad.features.has("shader-f16"));
    const L0=ls(),cm=L0.cm||"";
    if(L0.crash||L0.gen){const fx=L0.fx||{};A.crashed=true;A.cph=L0.gen?"resp":"carga";fx[cm]=(fx[cm]|0)+1;A.cn=fx[cm];
      const o={crash:0,gen:0,fx};if(IOS&&cm===MODELS.g.id&&!L0.pick)o.pick="l";setLs(o);
      log("ia_cierre",{fase:A.cph,m:cm.slice(0,16),n:A.cn})}
    A.m=pickModel();A.st=stFor(A.m);
  }catch(e){A.st="nogpu"}
  finally{if(A.st==="checking")A.st="nogpu";log("ia_estado",{st:A.st,why:A.why||"",m:A.m?A.m.id.slice(0,12):"",gpu:!!navigator.gpu,cr:A.crashed?1:0});draw();if(A.st==="cached"&&!A.crashed&&tab==="tutor"&&C.st!=="on"&&C.st!=="checking"&&C.st!=="unk")load()}
}
function friendly(e){const m=String(e&&(e.message||e)||"");
  if(/quota|QuotaExceeded|storage/i.test(m))return "Tu celular no tiene espacio libre para guardar la IA. Libera espacio e inténtalo otra vez.";
  if(/network|fetch|Failed to fetch|NetworkError|load failed/i.test(m))return "Se cortó la descarga. Revisa tu internet (mejor con Wi‑Fi) y vuelve a intentarlo: sigue donde se quedó.";
  if(/device|lost|memory|OOM|out of memory|buffer/i.test(m))return "Tu celular se quedó sin memoria para la IA. Cierra otras apps e inténtalo de nuevo.";
  if(/f16|feature/i.test(m))return "Tu celular no tiene una función que esta IA necesita.";
  return "La IA no pudo arrancar. Inténtalo de nuevo en un momento.";}
async function load(){
  if(!A.m||A.st==="loading"||A.st==="ready")return;const L1=ls();
  const wasCached=A.st==="cached";A.st="loading";A.p=0;A.mb=0;A.txt="";A.err="";A.crashed=false;draw();
  setLs({crash:Date.now(),cm:A.m.id});const t0=Date.now();
  try{
    const wl=await import(BASE+"web-llm.js");
    const worker=new Worker(BASE+"harf-ai-worker.js",{type:"module"});
    const m=A.m;
    const appConfig={model_list:[{model:m.model,model_id:m.id,model_lib:BASE+"libs/"+m.lib,vram_required_MB:m.vram,low_resource_required:true,overrides:m.ov}]};
    A.eng=await wl.CreateWebWorkerMLCEngine(worker,m.id,{appConfig,initProgressCallback:r=>{
      A.p=Math.max(A.p,+r.progress||0);A.txt=String(r.text||"");const mm=/([\d.]+)\s*MB/i.exec(A.txt);if(mm)A.mb=Math.round(+mm[1]);drawProg()}});
    A.st="ready";setLs({crash:0,dl:m.id});
    if(L1.dl&&L1.dl!==m.id){const old=Object.values(MODELS).find(x=>x.id===L1.dl);if(old)wl.deleteModelAllInfoInCache(old.id,{model_list:[{model:old.model,model_id:old.id,model_lib:BASE+"libs/"+old.lib}]}).catch(()=>{})}
    log("ia_carga",{ok:true,k:m.id.slice(0,16),ms:Date.now()-t0,c:wasCached?1:0,mb:A.mb});
  }catch(e){A.st="error";A.err=friendly(e);setLs({crash:0});try{A.eng&&A.eng.unload&&A.eng.unload()}catch(_){window.__hc&&__hc(_)}A.eng=null;
    log("ia_carga",{ok:false,k:A.m.id.slice(0,16),ms:Date.now()-t0,m:String(e&&e.message||e).slice(0,120)})}
  draw();
}
async function forget(){
  try{const wl=await import(BASE+"web-llm.js");try{A.eng&&await A.eng.unload()}catch(_){window.__hc&&__hc(_)}A.eng=null;
    const m=A.m;await wl.deleteModelAllInfoInCache(m.id,{model_list:[{model:m.model,model_id:m.id,model_lib:BASE+"libs/"+m.lib}]})}catch(e){window.__hc&&__hc(e)}
  setLs({dl:"",crash:0,gen:0});A.st="need";A.p=0;draw();toast("Listo: borré la IA de tu celular.")}
/* pide un objeto JSON; sin gramática (la gramática de WebLLM pesa en memoria con vocabularios grandes y en iPhone cerraba Safari) */
function pj(t){t=String(t||"").replace(/```(?:json)?/gi,"");const a=t.indexOf("{"),b=t.lastIndexOf("}");
  if(a>=0&&b>a){const x=t.slice(a,b+1);try{return JSON.parse(x)}catch(e){try{return JSON.parse(x.replace(/,\s*([}\]])/g,"$1").replace(/[“”]/g,'"'))}catch(_){window.__hc&&__hc(_)}}}
  return {_raw:t.trim()}}
async function ask(prompt,keys,max,sys){
  const full=prompt+`\nAnswer with ONLY one JSON object with the keys: ${keys}. No other text.`;
  if(C.st==="on"){try{return pj(await cloudAsk(full,Math.max(500,(max||260)*2),(sys||"")+(window.E2lvl?E2lvl():"")))}
    catch(e){C.fails++;if(e.why==="cupo")toast("Llegaste al límite de hoy de la IA en la nube.");if(C.fails>=3&&e.why!=="cupo")C.st="off";if(A.st!=="ready")throw e}}
  if(!A.eng)throw new Error("sin motor");
  let to;setLs({gen:Date.now(),cm:A.m.id});
  const run=A.eng.chat.completions.create({messages:[{role:"user",content:(sys?sys+"\n\n":"")+prompt+`\nAnswer with ONLY one JSON object with the keys: ${keys}. No other text.`}],temperature:.6,top_p:.9,max_tokens:max||260});
  const lim=new Promise((_,rej)=>{to=setTimeout(()=>{try{A.eng.interruptGenerate()}catch(_){window.__hc&&__hc(_)}rej(new Error("timeout"))},70000)});
  try{const r=await Promise.race([run,lim]);const t=r&&r.choices&&r.choices[0]&&r.choices[0].message&&r.choices[0].message.content||"";
    return pj(t)}finally{clearTimeout(to);setLs({gen:0})}
}

addEventListener("pagehide",()=>{const L=ls();if(L.crash||L.gen)setLs({crash:0,gen:0})});
function useModel(k){const m=MODELS[k];if(!m||A.st==="loading"||A.busy)return;setLs({pick:k});
  if(A.eng){try{A.eng.unload()}catch(e){window.__hc&&__hc(e)}A.eng=null}A.m=m;A.st=stFor(m);A.crashed=false;A.err="";log("ia_modelo",{k});draw()}

/* ---------- 2 · datos de la unidad ---------- */
const U=()=>HARF[S.lang].units;
function units(){let a=[];try{a=unlockedUnits()}catch(e){window.__hc&&__hc(e)}return a.filter(i=>U()[i]&&!U()[i].read)}
function vocab(ix){const out=[];ix.forEach(i=>{const u=U()[i];(u.v||[]).forEach(w=>{if(w&&w[0]&&w[2])out.push({t:w[0],es:cleanEs(w[2]),u:i})})});
  const seen=new Set();return out.filter(w=>{const k=w.t+"|"+w.es;if(seen.has(k)||!w.es)return false;seen.add(k);return true})}
const people=u=>u&&u.d&&Array.isArray(u.d.l)?[...new Set(u.d.l.map(z=>z[0]).filter(Boolean))].slice(0,3):[];
function face(name){try{if(name&&window.V84&&V84.person)return V84.person(name)}catch(e){window.__hc&&__hc(e)}
  try{return MZ_SPECIES.build(SPc(),"#2E2430").replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')}catch(e){return ""}}

/* ---------- 3 · platicar ---------- */
const st=()=>{const t=S.tutor&&S.tutor[S.lang];return t&&Number.isInteger(t.u)&&U()[t.u]&&Array.isArray(t.msgs)?t:null};
let mode=null,draft="",tErr="";
const LVL_HOW={A1:"very simple: at most 8 words per sentence, present tense, only the most common words",A2:"simple: at most 12 words per sentence; simple past and future are fine",B1:"everyday language: one or two natural sentences",B2:"natural everyday language with some idioms: up to two sentences",C1:"rich, natural language: up to three sentences",C2:"fully native style: up to three sentences"};
function lvlU(i){try{if(typeof lvlOf==="function"){const x=lvlOf(S.lang,i);if(LVL_HOW[x])return x}}catch(e){window.__hc&&__hc(e)}try{const x=LV();if(LVL_HOW[x])return x}catch(e){window.__hc&&__hc(e)}return "A1"}
const nick=()=>{try{return String(S.profile&&S.profile.name||"").trim().slice(0,24)}catch(e){return ""}};
/* lo fijo de la plática (va como instrucción del sistema) */
function convSys(t){return (window.E29sys||function(x){return x})(convSys0(t),t)}
function convSys0(t){
  const l=S.lang,u=U()[t.u],me=NAME(),who=t.p||"",lv=lvlU(t.u),nk=nick(),LN=LANG_EN[l];
  const set=String(u.d&&u.d.set||"").replace(/[.\s]+$/,""),topic=String(u.t).replace(/[.\s]+$/,"");
  const vv=(u.v||[]).slice(0,18).map(w=>`${w[0]} (${cleanEs(w[2])})`).join("; ");
  const role=who
    ?`You are ${who}, a character in this situation: ${set||topic}. The student talks to you as themself${nk?` (their name is ${nk})`:""}; never ask the student to play another character and never assume they are someone from the scene.`
    :`You are ${me}, a friendly ${SPEC_EN[SPc().k]||"pet"} and the student's ${LN} tutor in the app Harf. Personality: ${PERS_EN[av()]}.`;
  return `${role}
The student${nk?`, ${nk},`:""} speaks Spanish (Mexico) and is learning ${LN}. Their level: ${lv}. Today's topic: "${topic}"${set&&!who?` (situation: ${set})`:""}.
Words from this unit you can use: ${vv}.

How to talk:
- Sound like a real person chatting by text: warm, relaxed, a little playful. Never robotic, never like a textbook.
- First react briefly to what the student just said (agree, comment, joke), then ALWAYS end "reply" with ONE new question about their own life or opinion, related to the topic. Every "reply" ends with a question mark, so the student always has something to answer.
- Keep the chat moving: each new question opens something new (name, where they live, family, likes, plans...). Never ask about something the student already told you. Do not praise or state things about the student that they did not say.
- Never repeat a question that was already asked. Never greet again after the first message. Do not translate yourself inside "reply".
- Language level ${lv}: ${LVL_HOW[lv]}.
- If the student writes in Spanish or mixes languages, keep answering in ${LN} and show them how to say it in "better".

Output, as one JSON object:
- "reply": ONLY in ${LN}${l==="ar"?" with full vowel marks (harakat)":l==="zh"?" in simplified characters":""}. Short (see level).
- "es": natural Mexican Spanish translation of "reply".
- "better": if the student's last typed message has a real mistake (grammar, wrong word, word order, wrong suffix, or it was in Spanish), the corrected message in ${LN}; otherwise "". Ignore capital letters, punctuation and missing accent marks.
- "fix": when "better" is not empty, ONE friendly sentence about THIS last message only (never about older messages) in Mexican Spanish (max 20 words) talking to the student ("tú"), saying what changes and why. Otherwise "".
- "opts": 3 short things the student could answer next, in ${LN}, first person, true to what the student has said about themself${nk?` (name: ${nk})`:""}. All 3 must answer your new question. Make them different: one very easy, one a bit richer with one more detail, and one that answers briefly and then asks you the same back (like "And you?"). Never repeat something the student already said and never copy your own question.
- "opts_es": the Mexican Spanish translations of "opts".`;
}
function convPrompt(t){
  const me=NAME(),who=t.p||"";
  const hist=t.msgs.slice(C.st==="on"?-16:-8).map(m=>m.who==="me"?`Student${m.pick?" (tapped an option)":""}: ${m.text}`:`${who||me}: ${m.reply}`).join("\n");
  const last=t.msgs[t.msgs.length-1],typed=last&&last.who==="me"&&!last.pick;
  return hist
    ?`Conversation so far:\n${hist}\n\n${typed?"The student's last message was typed by them: check it for mistakes.":"The student's last message was a tapped option: \"better\" and \"fix\" must be \"\"."} Now write your next message.`
    :`Start the conversation${who?` as ${who} would in this situation`:""}: a natural hello, one short line about yourself, and one easy question to the student about the topic. "better" and "fix" must be "".`;
}
const CONV_SCHEMA_OLD={type:"object",properties:{reply:{type:"string"},es:{type:"string"},fix:{type:"string"},better:{type:"string"},opts:{type:"array",items:{type:"string"}},opts_es:{type:"array",items:{type:"string"}}},required:["reply","es","fix","better","opts","opts_es"]};
function fallbackOpts(u,reply){const pool=[];(u.s||[]).forEach(s=>{if(s&&s[0]){let t=s[0];try{if(typeof jt==="function")t=jt(S.lang,s[0])}catch(e){window.__hc&&__hc(e)}pool.push({t,es:s[2]||""})}});
  (u.d&&u.d.l||[]).forEach(z=>{if(z&&z[1])pool.push({t:z[1],es:z[3]||""})});return shuf(pool.filter(p=>p.t&&p.t!==reply)).slice(0,3)}
async function turn(){
  const t=st(),l0=S.lang;if(!t||A.busy||!brain())return;A.busy=true;tErr="";draw();think(true);const t0=Date.now();
  try{
    const r=await ask(convPrompt(t),'"reply", "es", "better", "fix", "opts" (array of 3 strings), "opts_es" (array of 3 strings)',320,convSys(t));
    if(r._raw!=null&&!r.reply){r.reply=r._raw.replace(/[{}"\[\]]/g,"").split("\n")[0].slice(0,200)}
    const reply=String(r.reply||"").trim();if(!reply)throw new Error("vacía");
    const last=t.msgs[t.msgs.length-1];
    if(last&&last.who==="me"&&!last.pick){const b=String(r.better||"").trim(),f=String(r.fix||"").trim();
      const nz=x=>String(x).normalize("NFD").replace(/[\u0300-\u036f\u064B-\u0652]/g,"").replace(/[\s\p{P}\p{S}]/gu,"").toLocaleLowerCase(S.lang==="tr"?"tr":undefined).replace(/ı/g,"i");
      if(b&&nz(b)!==nz(last.text)){last.better=b;last.fix=f}}
    const o=Array.isArray(r.opts)?r.opts:[],oe=Array.isArray(r.opts_es)?r.opts_es:[];
    let ideas=o.map((x,i)=>({t:String(x||"").trim(),es:String(oe[i]||"").trim()})).filter(x=>x.t&&x.t.length<120&&x.t!==reply);
    ideas=ideas.filter((x,i)=>ideas.findIndex(y=>y.t===x.t)===i).slice(0,3);
    if(ideas.length<2)ideas=ideas.concat(fallbackOpts(U()[t.u],reply)).slice(0,3);
    t.msgs.push({who:"t",reply,es:String(r.es||"").trim(),ideas,p:t.p||""});if(t.msgs.length>40)t.msgs=t.msgs.slice(-40);
    save();if(S.lang===l0&&tab==="tutor")sayReply(reply);
    log("ia_msg",{l:l0,u:String(t.u),ms:Date.now()-t0,n:t.msgs.length,s:src()});
    if(last&&last.who==="me"){if(last.better)mz("sad");else{mz("happy");setTimeout(()=>mz("heartPop"),900)}}
  }catch(e){tErr=String(e&&e.message)==="timeout"?"Me tardé demasiado pensando. ¿Lo intentamos otra vez?":"No me llegó la respuesta (Google está muy ocupado). Toca Reintentar.";log("ia_msg",{l:l0,ok:false,ms:Date.now()-t0})}
  A.busy=false;think(false);draw();scrollEnd();
}
/* la mascota dice su respuesta con la voz natural de Google (función harf-voz, la misma que usa el resto de la app);
   si no hay internet, cupo o tarda más de 8 s, suena la voz del celular como antes */
let saySeq=0;
async function sayReply(text){
  const my=++saySeq,H=window.H118,l=S.lang;
  try{if(H&&H.getAudio&&H.V&&meId()&&S.vozNube!==false&&navigator.onLine!==false&&Date.now()>(H.V.off||0)){
    const url=await Promise.race([H.getAudio(l,text),new Promise(r=>setTimeout(()=>r(null),8000))]);
    if(my!==saySeq||tab!=="tutor"||S.lang!==l)return;
    if(url){try{speechSynthesis.cancel()}catch(_){window.__hc&&__hc(_)}
      const e=H.V.el||(H.V.el=new Audio());e.onended=null;e.onerror=null;e.muted=false;e.src=url;
      try{e.preservesPitch=true;e.webkitPreservesPitch=true}catch(_){window.__hc&&__hc(_)}
      const R=typeof RATE==="function"?RATE():1;e.playbackRate=Math.max(.6,Math.min(1.4,R||1));
      try{MZI&&!MZI.dead&&MZI.talkFor&&MZI.talkFor(Math.max(1200,Math.min(6000,text.length*70)))}catch(_){window.__hc&&__hc(_)}
      await e.play();return}}}catch(e){if(e&&e.name==="AbortError")return}
  if(my===saySeq&&tab==="tutor")try{speak(text)}catch(e){window.__hc&&__hc(e)}}
function startConv(i,p){S.tutor=S.tutor||{};S.tutor[S.lang]={u:i,msgs:[],p:p||""};save();draw();turn()}
function send(text,isPick){const t=st();text=String(text||"").trim();if(!t||!text||A.busy)return;
  t.msgs.push({who:"me",text,pick:!!isPick});draft="";{const b=document.getElementById("v89box");if(b)b.value=""}save();try{sfx("tap")}catch(e){window.__hc&&__hc(e)}draw();scrollEnd();turn()}

/* ---------- 4 · reto de opción múltiple (funciona con y sin IA) ---------- */
let Q=null;
const CHEER=["Exacto.","Así es.","Correcto.","Eso es.","Así suena."];
function quizStart(){const ix=units();let pool=vocab(ix.length?ix:[]);
  if(pool.length<4){toast("Primero avanza una unidad para tener palabras de reto.");return}
  const qs=shuf(pool).slice(0,8).map(w=>{const kind=pick(hasTTSok()?["es","t","oir"]:["es","t"]);
    const others=shuf(pool.filter(x=>x.t!==w.t&&x.es!==w.es)).slice(0,3);return {w,kind,opts:shuf([w,...others])}});
  Q={qs,i:0,ok:0,ans:null,tip:"",tipBusy:false,t0:Date.now()};mode="quiz";draw();sayQ()}
function hasTTSok(){try{return "speechSynthesis" in window}catch(e){return false}}
function sayQ(){if(!Q)return;const q=Q.qs[Q.i];if(q&&q.kind!=="es")setTimeout(()=>{try{speak(q.w.t)}catch(e){window.__hc&&__hc(e)}},300)}
function quizPick(k){if(!Q||Q.ans!=null)return;const q=Q.qs[Q.i],o=q.opts[k];Q.ans=k;const ok=o===q.w;
  if(ok){Q.ok++;try{sfx("ok")}catch(e){window.__hc&&__hc(e)}mz("happy");Q.tip=pick(CHEER)}
  else{try{sfx("no")}catch(e){window.__hc&&__hc(e)}mz("sad");Q.tip=`Era «${q.w.t}»: ${q.w.es}.`;
    if(brain())quizTip(q.w,o)}
  try{speak(q.w.t)}catch(e){window.__hc&&__hc(e)}draw()}
async function quizTip(w,o){if(!Q)return;Q.tipBusy=true;draw();const me=Q;
  try{const r=await ask(`You are ${NAME()}, a ${PERS_EN[av()]} language tutor. A Spanish-speaking beginner learning ${LANG_EN[S.lang]} confused "${w.t}" (means "${w.es}") with "${o.t}" (means "${o.es}").
In Spanish (Mexico), give ONE short friendly tip (max 25 words) to remember which is which. Do not translate other words.`,'"tip"',90);
    if(r&&!r.tip&&r._raw)r.tip=r._raw.replace(/[{}"]/g,"").slice(0,160);
    if(Q===me&&r&&r.tip)Q.tip=`Era «${w.t}»: ${w.es}. ${String(r.tip).trim()}`}catch(e){window.__hc&&__hc(e)}
  if(Q===me){Q.tipBusy=false;draw()}}
function quizNext(){if(!Q)return;Q.i++;Q.ans=null;Q.tip="";Q.tipBusy=false;
  if(Q.i>=Q.qs.length){const n=Q.qs.length,ok=Q.ok;try{addXP(Math.max(2,ok))}catch(e){window.__hc&&__hc(e)}try{sfx(ok>=n-1?"win":"part")}catch(e){window.__hc&&__hc(e)}
    if(ok===n){mz("dance");try{typeof confetti==="function"&&confetti({particleCount:90,spread:80,origin:{y:.35},disableForReducedMotion:true})}catch(e){window.__hc&&__hc(e)}}else mz(ok>=n/2?"happy":"wave");
    log("ia_reto",{l:S.lang,ok,g:n,ms:Date.now()-Q.t0,ai:brain()?1:0})}
  draw();if(Q&&Q.i<Q.qs.length)sayQ()}

/* ---------- 5 · la mascota (dibujo animado) ---------- */
let MZI=null;
function mountMz(){const h=document.getElementById("v89mz");if(!h)return;
  try{if(MZI&&MZI.host===h)return;if(MZI)MZI.destroy()}catch(e){window.__hc&&__hc(e)}MZI=null;
  try{if(typeof HarfMascot==="function"&&typeof gsap!=="undefined"){MZI=new HarfMascot(h,{species:av(),collar:"#2E2430",name:NAME()});
      if(!mountMz.waved){mountMz.waved=1;setTimeout(()=>mz("wave"),350)}if(A.busy)think(true)}
    else h.innerHTML=face("")}catch(e){h.innerHTML=face("")}}
function mz(k){try{MZI&&!MZI.dead&&MZI[k]&&MZI[k]()}catch(e){window.__hc&&__hc(e)}}
function think(on){const h=document.getElementById("v89mz");if(h)h.classList.toggle("v89-thinking",!!on);if(on)mz("think")}
function scrollEnd(){const e=document.getElementById("v89end");if(e&&e.scrollIntoView)try{e.scrollIntoView({block:"end",behavior:"smooth"})}catch(_){e.scrollIntoView(false)}}

/* ---------- 6 · pantalla ---------- */
function crashMsg(){if(!A.crashed)return "";
  const what=A.cph==="resp"?"mientras pensaba su respuesta":"mientras se abría";
  if(A.cn>=2&&A.m.k!=="g")return `<p class="v89-warn">Safari cerró Harf ${A.cn} veces ${what}. Tu avance está guardado. Puede ser que este iPhone no tenga memoria para la IA: reinícialo, cierra otras apps y vuelve a intentar, o usa el reto y la práctica guiada, que funcionan igual.</p>`;
  return `<p class="v89-warn">La vez pasada Safari cerró Harf ${what}, casi seguro por falta de memoria. Tu avance está guardado. ${A.m.k==="g"?"Te recomiendo la IA ligera.":"Ahora uso la IA ligera, que pide mucha menos memoria. Cierra otras apps antes de empezar."}</p>`}
function altBtn(){if(!A.f16||A.st==="loading"||IOS)return "";
  if(A.m.k==="g")return `<button class="btn text v89-alt" data-v89="model" data-k="l">Usar la IA ligera (${E(MODELS.l.mb)}, pide menos memoria)</button>`;
  return `<button class="btn text v89-alt" data-v89="model" data-k="g">Prefiero la IA grande (${E(MODELS.g.mb)}, más lista, puede cerrar Safari en iPhone)</button>`}
function aiCard(){
  const nm=E(NAME()),ln=E(HARF[S.lang].name.toLowerCase());
  if(A.st==="idle"||A.st==="checking")return `<div class="v89-card v89-soft"><p>Revisando si tu celular puede correr la IA…</p></div>`;
  if(A.st==="nogpu")return `<div class="v89-card v89-soft"><b>${nm} trae retos y pláticas guiadas</b><p>${A.why==="mem"?"Tu celular no tiene memoria suficiente para la IA.":"La IA que platica libre necesita un iPhone con iOS 26 o más nuevo (Safari), o Chrome reciente en Android o computadora."} Todo lo demás funciona igual.</p></div>`;
  if(A.st==="need")return `<div class="v89-card v89-get">
    <div class="v89-gh"><span class="v89-badge">Gratis</span><b>Dale cerebro a ${nm}</b></div>
    <p>Descarga una IA que vive en tu celular: platica contigo en ${ln}, te corrige y te explica tus errores. Sin cuenta ni pagos, y lo que escribes no sale de tu celular.</p>
    <p class="v89-fine">Se baja una sola vez (${E(A.m.mb)}, mejor con Wi‑Fi) y después funciona sin internet. Modelo: ${E(A.m.name)}.</p>
    ${crashMsg()}
    <button class="btn wide" data-v89="dl">Descargar ${A.m.k==="g"?"la IA":"la IA ligera"}</button>${altBtn()}</div>`;
  if(A.st==="cached")return `<div class="v89-card v89-soft"><b>${nm} ya tiene su IA guardada</b><p>Toca para despertarla.</p>${crashMsg()}<button class="btn wide" data-v89="dl">Despertar a ${nm}</button>${altBtn()}</div>`;
  if(A.st==="loading"){const pc=Math.round(A.p*100),cache=/cache/i.test(A.txt)||pc>=98;
    return `<div class="v89-card v89-load"><b id="v89pt">${cache?`Despertando a ${nm}…`:`Descargando el cerebro de ${nm}…`}</b><div class="v89-bar"><i id="v89pb" style="width:${pc}%"></i></div><small id="v89ps">${pc}%${A.mb?` · ${A.mb} MB`:""}</small><p class="v89-fine">Deja Harf abierto mientras termina. La primera vez tarda unos minutos.</p></div>`}
  if(A.st==="error")return `<div class="v89-card v89-err"><b>No se pudo abrir la IA</b><p>${E(A.err)}</p><button class="btn wide" data-v89="dl">Reintentar</button>${altBtn()}</div>`;
  return "";
}
function drawProg(){const b=document.getElementById("v89pb");if(!b){draw();return}const pc=Math.round(A.p*100);b.style.width=pc+"%";
  const s=document.getElementById("v89ps");if(s)s.textContent=pc+"%"+(A.mb?` · ${A.mb} MB`:"");
  const t=document.getElementById("v89pt");if(t&&(/cache/i.test(A.txt)||pc>=98))t.textContent=`Despertando a ${NAME()}…`}
function guided(){const nm=E(NAME());return `<div class="v89-guide">
  <button class="v58-tb" data-h48="chat"><span class="v58-ti" style="background:var(--pink)"><svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a7 7 0 0 1-10.5 6L4 19l1.2-4.6A7 7 0 1 1 20 12z"/></svg></span><span><b>Charla guiada con ${nm}</b><small>Eliges la respuesta correcta en una plática de tu unidad</small></span></button>
  <button class="v58-tb" data-h46="rp"><span class="v58-ti" style="background:var(--lime)"><svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></span><span><b>Juego de rol</b><small>Actúa la escena de la unidad en voz alta</small></span></button>
  <button class="v58-tb" data-h48="story"><span class="v58-ti" style="background:#E4DBFF"><svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/></svg></span><span><b>Historia de la unidad</b><small>Escucha la plática y contesta preguntas</small></span></button></div>`}
function chatView(){
  const t=st(),un=units(),nm=E(NAME()),l=S.lang;
  if(!un.length){const f=U().findIndex(u=>!u.read);return `<div class="v89-card v89-soft"><b>Primero aprende a leer</b><p>La plática con ${nm} se abre al llegar a «${E(f>=0?U()[f].t:"")}».</p></div>`}
  const cur=t?t.u:null;
  const sel=cur!=null?cur:un[un.length-1];
  const chips=`<label class="v89-topic"><span>Tema</span><select id="v89unit" aria-label="Tema de la plática">${un.slice().reverse().map(i=>`<option value="${i}"${sel===i?" selected":""}>Unidad ${i+1} · ${E(U()[i].t)}</option>`).join("")}</select></label>`;
  if(!t){if(!A.busy)setTimeout(()=>{if(!st()&&tab==="tutor"&&mode==null&&brain()&&!A.busy)startConv(sel,"")},0);
    return chips+`<div class="v89-chat"><div class="v89-row"><span class="v89-av">${face("")}</span><div class="v89-b v89-typing" aria-label="Escribiendo"><span></span><span></span><span></span></div></div></div>`}
  const u=U()[t.u],ps=people(u);
  const who=`<div class="v89-who"><span>Platicas con:</span><button class="v89-chip sm" data-v89="who" data-p="" aria-pressed="${!t.p}">${nm}</button>${ps.map(p=>`<button class="v89-chip sm" data-v89="who" data-p="${E(p)}" aria-pressed="${t.p===p}">${E(p)}</button>`).join("")}<button class="v89-ib" data-v89="reset" aria-label="Empezar de nuevo" title="Empezar de nuevo"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button></div>`;
  const msgs=t.msgs.map(m=>m.who==="me"
    ?`<div class="v89-row me"><div class="v89-b me">${TL(m.text,!m.pick&&/[ñ¿¡]|\b(que|como|hola|yo|tengo|quiero|gracias)\b/i.test(m.text)?"es":l)}</div></div>${m.better?`<div class="v89-fix"><b>Mejor así:</b> ${TL(m.better)} ${sp(m.better)}${m.fix?`<small>${E(m.fix)}</small>`:""}</div>`:""}`
    :`<div class="v89-row"><span class="v89-av ${m.p?"pp":""}">${face(m.p)}</span><div class="v89-b"><div class="v89-n">${E(m.p||NAME())}</div>${TL(m.reply)} ${sp(m.reply)}${m.es?`<em>${E(m.es)}</em>`:""}</div></div>`).join("");
  {const lm=t.msgs[t.msgs.length-1];if(lm&&lm.who==="me"&&!A.busy&&!tErr&&brain())setTimeout(()=>{const t2=st();const l2=t2&&t2.msgs[t2.msgs.length-1];if(t2===t&&l2===lm&&!A.busy&&!tErr&&tab==="tutor")turn()},0)}
  const lastT=[...t.msgs].reverse().find(m=>m.who==="t");const lastIsT=t.msgs.length&&t.msgs[t.msgs.length-1].who==="t";
  const opts=lastT&&lastIsT&&!A.busy&&lastT.ideas&&lastT.ideas.length?`<p class="v89-ask">Elige tu respuesta:</p><div class="v89-opts">${lastT.ideas.map((x,k)=>`<button class="v89-op" data-v89="idea" data-k="${k}">${TL(x.t)}${x.es?`<small>${E(x.es)}</small>`:""}</button>`).join("")}</div>`:"";
  return chips+`${u.d&&u.d.set?`<p class="v89-set">${E(u.d.set)}</p>`:""}${who}
   <div class="v89-chat">${msgs}${A.busy?`<div class="v89-row"><span class="v89-av ${t.p?"pp":""}">${face(t.p)}</span><div class="v89-b v89-typing" aria-label="Escribiendo"><span></span><span></span><span></span></div></div>`:""}
   ${tErr?`<div class="v89-terr"><span>${E(tErr)}</span><button class="btn text" data-v89="retry">Reintentar</button></div>`:""}</div>
   ${opts}<div id="v89end"></div>
   <form class="v89-in" data-v89f="1"><input id="v89box" autocomplete="off" enterkeyhint="send" placeholder="O escribe tu respuesta" aria-label="Tu respuesta" value="${E(draft)}" ${A.busy?"disabled":""}><button class="v89-send" type="submit" aria-label="Enviar" ${A.busy?"disabled":""}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></form>`;
}
function quizView(){
  if(!Q)return "";const n=Q.qs.length,nm=E(NAME());
  if(Q.i>=n){const ok=Q.ok;return `<div class="v89-card v89-res"><span class="v89-big">${ok}/${n}</span><b>${ok===n?"Reto sin errores.":ok>=n/2?"Bien hecho.":"Otra ronda y sale."}</b><p>Ganaste ${Math.max(2,ok)} XP.</p>
    <div class="v89-two"><button class="btn" data-v89="quiz">Otro reto</button><button class="btn sec" data-v89="mode" data-m="">Terminar</button></div></div>`}
  const q=Q.qs[Q.i],w=q.w;
  const prompt=q.kind==="es"?`<p class="v89-qk">¿Cómo se dice?</p><div class="v89-qw es">${E(w.es)}</div>`
    :q.kind==="oir"?`<p class="v89-qk">Escucha y elige</p><button class="v89-big-sp" data-say="${E(w.t)}" aria-label="Escuchar otra vez">${SPK}</button>`
    :`<p class="v89-qk">¿Qué significa?</p><div class="v89-qw">${TL(w.t)} ${sp(w.t)}</div>`;
  const showEs=q.kind==="t";
  return `<div class="v89-qhead"><div class="v89-bar sm"><i style="width:${Math.round(Q.i/n*100)}%"></i></div><span>${Q.i+1}/${n}</span></div>
   <div class="v89-card v89-q">${prompt}</div>
   <div class="v89-opts">${q.opts.map((o,k)=>{const cls=Q.ans==null?"":o===w?"ok":k===Q.ans?"bad":"dim";return `<button class="v89-op ${cls}" data-v89="qa" data-k="${k}" ${Q.ans!=null?"disabled":""}>${showEs?`<span class="es">${E(o.es)}</span>`:TL(o.t)}</button>`}).join("")}</div>
   ${Q.ans!=null?`<div class="v89-tip ${q.opts[Q.ans]===w?"good":"bad"}"><span class="v89-av">${face("")}</span><p><b>${nm}:</b> ${E(Q.tip)}${Q.tipBusy?` <i class="v89-dots"><span></span><span></span><span></span></i>`:""}</p></div><button class="btn wide" data-v89="next">${Q.i+1<n?"Siguiente":"Ver resultado"}</button>`:""}`;
}
function view(){
  const nm=E(NAME()),ln=E(HARF[S.lang].name),ready=brain();
  const line=mode==="quiz"?"Te pregunto palabras de tus unidades. Tú eliges.":ready?`Platico contigo en ${ln.toLowerCase()}, te corrijo y te doy opciones para contestar.`:`Practica conmigo en ${ln.toLowerCase()}.`;
  const tabs=`<div class="v89-seg" role="tablist"><button role="tab" data-v89="mode" data-m="" aria-selected="${mode!=="quiz"&&mode!=="guide"}">Platicar</button><button role="tab" data-v89="mode" data-m="quiz" aria-selected="${mode==="quiz"}">Reto</button><button role="tab" data-v89="mode" data-m="guide" aria-selected="${mode==="guide"}">Guiada</button></div>`;
  let body="";
  if(mode==="quiz")body=Q?quizView():`<div class="v89-card v89-soft"><b>Reto de ${nm}</b><p>8 preguntas de opción múltiple con las palabras de tus unidades.${ready?` Si fallas, ${nm} te explica.`:""}</p><button class="btn wide" data-v89="quiz">Empezar reto</button></div>`;
  else if(mode==="guide")body=guided();
  else body=ready?chatView():(C.st==="checking"&&A.st!=="loading"?`<div class="v89-card v89-soft"><p>Despertando a ${nm}…</p></div>`:aiCard())+`<p class="v89-sub">Mientras tanto:</p><button class="v89-cta" data-v89="mode" data-m="quiz"><b>Reto de opción múltiple</b><small>Funciona sin IA y sin internet</small></button>`+guided();
  const foot=!ready||mode==="quiz"||mode==="guide"?"":C.st==="on"?`<p class="v89-foot">IA en la nube (Google Gemini). Lo que escribes aquí se manda a Google para contestarte.${ls().dl?` <button class="btn text" data-v89="forget">Borrar la IA del celular</button>`:""}</p>`:`<p class="v89-foot">IA en tu celular · ${E(A.m.name)} (${E(A.m.short)}) · funciona sin internet. <button class="btn text" data-v89="forget">Borrar la IA</button>${A.f16?` · <button class="btn text" data-v89="model" data-k="${A.m.k==="g"?"l":"g"}">Cambiar a ${A.m.k==="g"?"la ligera":"la grande"}</button>`:""}</p>`;
  const sm=ready&&mode!=="quiz"&&mode!=="guide"&&!!st();
  return `<div class="v58-tu v89"><div class="v89-hero${sm?" sm":""}"><div class="v89-mz" id="v89mz" aria-hidden="true"></div><div class="v89-hi"><span class="eyebrow">Tutor · ${ln}</span><h2>${nm}, tu tutor</h2><p>${line}</p>${ready?`<span class="v89-on">${C.st==="on"?"IA en la nube":"IA lista"}</span>`:""}</div></div>${tabs}${body}${foot}</div>`;
}
let drawing=false;
function draw(){if(tab!=="tutor"||drawing)return;const v=document.getElementById("view");if(!v)return;
  const inp=document.getElementById("v89box");if(inp)draft=inp.value;
  const keepMz=document.getElementById("v89mz");drawing=true;
  try{const html=view();v.innerHTML=html;
    /* conservar la mascota animada entre repintados */
    const nh=document.getElementById("v89mz");if(keepMz&&MZI&&MZI.host===keepMz&&nh){nh.replaceWith(keepMz)}mountMz();
  }finally{drawing=false}}

/* ---------- 7 · engancharse ---------- */
renderTutor=function(){return view()};
let prevTab="";
{const _r=render;render=function(){const keep=document.getElementById("v89mz");_r.apply(this,arguments);try{const vis=tab==="tutor"&&!lesson;if(vis&&prevTab!=="tutor"){log("ia_tutor",{st:A.st,de:openFrom||"barra"});openFrom="";setLs({tu:1})}prevTab=vis?"tutor":tab;if(tab==="tutor"){const v=document.getElementById("view");if(v&&!v.querySelector(".v89"))v.innerHTML=view();
      const nh=document.getElementById("v89mz");if(keep&&nh&&keep!==nh&&MZI&&MZI.host===keep)nh.replaceWith(keep);mountMz();cloudPing();if(A.st==="idle")detect();else if(A.st==="cached"&&!A.crashed&&C.st!=="on"&&C.st!=="checking")load()}else if(MZI){try{MZI.destroy()}catch(e){window.__hc&&__hc(e)}MZI=null}}catch(e){console.warn("v89",e)}}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-v89]");if(!b||!b.closest(".v89"))return;e.preventDefault();e.stopPropagation();
  const k=b.dataset.v89;
  if(k==="dl"){if(C.st==="checking")return;if(C.st!=="on"&&meId()){cloudPing(true).then(()=>{if(C.st==="on")draw();else{log("ia_dl",{k:A.m&&A.m.id.slice(0,16)});load()}});return}log("ia_dl",{k:A.m&&A.m.id.slice(0,16)});load()}
  else if(k==="model")useModel(b.dataset.k);
  else if(k==="forget"){if(confirm("¿Borrar la IA de tu celular? Se puede volver a bajar después."))forget()}
  else if(k==="mode"){mode=b.dataset.m||null;if(mode!=="quiz")Q=null;draw()}
  else if(k==="unit"){const i=+b.dataset.i,t=st();if(t&&t.u===i)return;startConv(i,"")}
  else if(k==="who"){const t=st();if(!t)return;const p=b.dataset.p||"";if((t.p||"")===p)return;startConv(t.u,p)}
  else if(k==="reset"){const t=st();if(t)startConv(t.u,t.p||"")}
  else if(k==="idea"){const t=st();const lt=t&&[...t.msgs].reverse().find(m=>m.who==="t");const x=lt&&lt.ideas&&lt.ideas[+b.dataset.k];if(x)send(x.t,true)}
  else if(k==="retry"){tErr="";turn()}
  else if(k==="quiz")quizStart();
  else if(k==="qa")quizPick(+b.dataset.k);
  else if(k==="next")quizNext();
},true);
document.addEventListener("submit",e=>{const f=e.target;if(!f||!f.dataset||!f.dataset.v89f)return;e.preventDefault();e.stopPropagation();const i=document.getElementById("v89box");send(i&&i.value)},true);
document.addEventListener("input",e=>{if(e.target&&e.target.id==="v89box")draft=e.target.value},true);
document.addEventListener("change",e=>{if(!e.target||e.target.id!=="v89unit")return;const i=+e.target.value,t=st();if(A.busy||(t&&t.u===i))return;startConv(i,"")},true);

/* ---------- 8 · que se vea desde Inicio ---------- */
let openFrom="";
function openTutor(de){openFrom=de;mode=null;try{goTab("tutor")}catch(e){tab="tutor";render()}try{window.scrollTo(0,0)}catch(e){window.__hc&&__hc(e)}}
const CHAT='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>';
function homeCard(){
  if(tab!=="path"||lesson)return;const v=document.getElementById("view");if(!v)return;
  const room=v.querySelector(".h60-room");if(!room||v.querySelector(".v89h"))return;
  const b=document.createElement("button");b.className="v89h";b.type="button";b.dataset.v89h="card";
  b.innerHTML=`<span class="v89h-i">${CHAT}</span><span class="v89h-t"><b>Platica con ${E(NAME())}</b><small>Tu tutor con IA. Gratis y en tu idioma.</small></span><span class="v89h-go" aria-hidden="true">›</span>`;
  room.after(b);
  room.querySelectorAll(".v89h-pill").forEach(p=>p.remove());
}
function tabDot(){const t=document.getElementById("tb-tutor");if(!t)return;const on=!ls().tu;let d=t.querySelector(".v89h-dot");
  if(on&&!d){d=document.createElement("span");d.className="v89h-dot";d.textContent="IA";t.appendChild(d)}else if(!on&&d)d.remove()}
let ovShown=false;
function notice(){
  if(ovShown||ls().seen||tab!=="path"||lesson)return;
  if(!Object.values(S.prog||{}).some(p=>p&&Object.keys(p).length)&&!(S.xp|0)){setLs({seen:1});return}
  if([...document.querySelectorAll(".ov,.sheet,.overlay,[role=dialog],.m52-gift")].some(e=>!e.hidden&&e.offsetParent!==null||(!e.hidden&&getComputedStyle(e).display!=="none"&&e.childElementCount>0)))return;
  ovShown=true;setLs({seen:1});log("ia_aviso",{});
  let mz="";try{mz=MZ_SPECIES.build(SPc(),"#2E2430").replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')}catch(e){window.__hc&&__hc(e)}
  const o=document.createElement("div");o.className="v89h-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Novedad");
  o.innerHTML=`<div class="v89h-box"><div class="v89h-mz">${mz}</div><span class="v89h-new">Nuevo</span><h2>${E(NAME())} ya platica contigo</h2>
   <p>Ahora tu mascota tiene su propia IA. Platica contigo en tu idioma, te corrige y te da respuestas para elegir. Es gratis y funciona en tu celular.</p>
   <button class="v89h-yes" data-v89h="yes">Platicar ahora</button><button class="v89h-no" data-v89h="no">Después</button>
   <small>La encuentras siempre en Inicio y en la pestaña Tutor.</small></div>`;
  document.body.appendChild(o);try{sfx("tap")}catch(e){window.__hc&&__hc(e)}
}
function closeNotice(){const o=document.querySelector(".v89h-ov");if(o)o.remove()}
{const _r2=render;render=function(){_r2.apply(this,arguments);try{tabDot();homeCard();if(tab==="path"&&!lesson)setTimeout(()=>{homeCard();notice()},1500)}catch(e){console.warn("v89h",e)}}}
try{new MutationObserver(()=>{if(tab==="path"&&!lesson&&!document.querySelector("#view .v89h"))homeCard()}).observe(document.getElementById("view")||document.body,{childList:true,subtree:true})}catch(e){window.__hc&&__hc(e)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-v89h]");if(!b)return;e.preventDefault();e.stopPropagation();const k=b.dataset.v89h;
  if(k==="no"){closeNotice();log("ia_aviso_no",{});return}
  if(k==="yes"){closeNotice();openTutor("aviso");return}
  openTutor(k==="pill"?"cuarto":"inicio")},true);
setTimeout(()=>{try{tabDot();homeCard();notice()}catch(e){window.__hc&&__hc(e)}},2500);
window.V89={A,C,cloudPing,brain,detect,load,forget,ask,convPrompt,quizStart,draw,MODELS,useModel,pj,openTutor,homeCard,notice};
})();
