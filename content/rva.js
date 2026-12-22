/* Harf · content/rva.js (v259)
   1) Repaso con FSRS en los 5 idiomas: primero lo que fallaste, luego lo que toca y lo que estás por olvidar.
   2) Hablar en voz alta: si el dictado del iPhone no funciona (app en pantalla de inicio), se graba y se revisa en harf-habla.
   3) Avisos de repaso: Web Push a la hora que elijas, solo si hay tarjetas pendientes. */
(function(){
"use strict";
if(window.RVA||typeof S==="undefined"||typeof HARF==="undefined")return;
const R={};window.RVA=R;
const DAY=864e5,LANGS=["tr","ar","en","fr","zh"];
const NOM={tr:"Turco",ar:"Árabe",en:"Inglés",fr:"Francés",zh:"Chino"},DE={tr:"turco",ar:"árabe",en:"inglés",fr:"francés",zh:"chino"};
const FN="https://amloxigjxnyhikfyoqae.supabase.co/functions/v1/",FNK="sb_publishable_RYKGOtbEbiIkMu0f-2pZFQ_fwHSeG0t";
const VAPID="BJbnO7FHTrQ-I5ND3KVyiFjnj1HsgF7_Xbb-xed5SFR_SIbV_gw00G8J1qhR84NTXqo_A76v3jnColNrJj5SoFs";
const E_=s=>typeof esc==="function"?esc(s):String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const logE=(k,o)=>{try{window.H82&&H82.log(k,o)}catch(_){}};
const has=l=>!!(HARF[l]&&HARF[l].units&&HARF[l].units.length);
const HS=()=>typeof HSB!=="undefined"?HSB:null;
const me=()=>{try{const m=HS()&&HS().me();return m&&m.id&&m.key?m:null}catch(_){return null}};
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const standalone=!!(navigator.standalone||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches));

/* ================= 1. REPASO CON FSRS ================= */
const OKS={};/* claves que sí existen en el contenido, por idioma */
function okKey(l,k){const m=OKS[l]||(OKS[l]=new Map());if(m.has(k))return m.get(k);let v=false;try{v=!!pedResolve(l,k)}catch(_){}m.set(k,v);return v}
function keysOf(l){const Q=(S.srs&&S.srs[l])||{};return Object.keys(Q).filter(k=>Q[k]&&okKey(l,k))}
/* estabilidad en días: la de FSRS, o una aproximada por la caja vieja */
function stab(c){if(c&&c.f&&c.f.stability>0)return c.f.stability;return Math.max(.5,Math.pow(2,Math.min(c&&c.box||1,9)-1))}
function lastRev(c){if(c&&c.f&&c.f.last_review)return +c.f.last_review;return (c&&c.due||Date.now())-stab(c)*DAY}
/* probabilidad de recordarla en el momento t */
function ret(c,t){const el=Math.max(0,(t-lastRev(c))/DAY),s=stab(c);
  if(c&&c.f&&typeof FS!=="undefined"&&FS&&typeof fsCard==="function"){try{const r=FS.get_retrievability(fsCard(c,t),new Date(t),false);if(typeof r==="number"&&isFinite(r))return r}catch(_){}}
  return Math.pow(1+19/81*el/s,-.5)}
function mistakes(l){const E=(S.e48&&S.e48[l])||{},Q=srs(l);return Object.keys(E).filter(k=>E[k]&&E[k].n>0&&Q[k]&&okKey(l,k)).sort((a,b)=>(E[b].t||0)-(E[a].t||0))}
function buckets(l){const Q=srs(l),now=Date.now(),ks=keysOf(l),tom=now+DAY;
  const due=ks.filter(k=>Q[k].due<=now),soon=ks.filter(k=>Q[k].due>now&&ret(Q[k],tom)<.85);
  return {ks,due,soon,mist:mistakes(l)}}
/* la cola del día: fallos recientes, lo que toca (lo más olvidado primero) y lo que está por olvidarse */
function queue(l,n,fill){const Q=srs(l),now=Date.now(),b=buckets(l),out=[],seen=new Set(),add=k=>{if(!seen.has(k)&&out.length<n){seen.add(k);out.push(k)}};
  b.mist.slice(0,5).forEach(add);
  b.due.map(k=>[k,ret(Q[k],now)]).sort((x,y)=>x[1]-y[1]).forEach(x=>add(x[0]));
  b.soon.map(k=>[k,ret(Q[k],now+DAY)]).sort((x,y)=>x[1]-y[1]).forEach(x=>add(x[0]));
  if(fill)b.ks.map(k=>[k,ret(Q[k],now)]).sort((x,y)=>x[1]-y[1]).forEach(x=>add(x[0]));
  return out}
R.queue=queue;R.ret=ret;R.buckets=buckets;
function pendN(l){try{if(!has(l))return 0;const b=buckets(l);return new Set([...b.due,...b.mist.slice(0,5)]).size}catch(_){return 0}}
R.pendN=pendN;

/* sesión de repaso: misma pantalla de siempre, con la cola nueva */
if(typeof startReview==="function"&&typeof pedSession==="function"){
  const _sr=startReview;
  startReview=function(all){try{
    const l=S.lang,n=(typeof PED!=="undefined"&&PED.REVIEW_N)||15,keys=queue(l,n,!!all);
    if(!keys.length){if(all)return _sr(all);toast("No hay tarjetas para repasar.");return}
    const les=pedSession(keys,"review");if(!les)return _sr(all);les.rva=1;
    stopAuto();lesson=les;tab="path";window.scrollTo(0,0);render();try{autoAudio()}catch(_){}
    logE("rva_go",{l,n:keys.length,all:all?1:0})}catch(e){console.warn("rva",e);return _sr(all)}};
}
/* «Repaso de hoy» del Inicio: sus 8 tarjetas salen de la misma cola */
window.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-lr="daily"]');
  if(!b||!window.H41||typeof H41.startDaily!=="function"||typeof pedDue!=="function")return;
  e.stopImmediatePropagation();e.preventDefault();
  const l=S.lang,top=queue(l,8,false),o=pedDue;
  try{pedDue=function(x){return x===l?top.slice():o(x)};H41.startDaily()}catch(err){console.warn("rva daily",err)}finally{pedDue=o}},true);

/* clave de repaso de un paso de lección (igual que en la app) */
function kOf(s,u){try{if(s.key)return s.key;if((s.k==="mc"||s.k==="type"||s.k==="spell")&&u.v[s.vi])return u.v[s.vi][0];
  if(s.k==="check"&&u.g[s.gi]&&u.g[s.gi].q[s.qi])return "g:"+gKey(u.g[s.gi].q[s.qi]);
  if((s.k==="order"||s.k==="listen"||s.k==="typeS")&&u.s[s.si])return "s:"+u.s[s.si][0];
  if(s.k==="sceneq"&&u.d&&u.d.l[s.li])return "d:"+u.d.l[s.li][1]}catch(_){}return null}
/* en las lecciones normales, lo que ya conocías se califica con FSRS (antes se reiniciaba a la caja 1) */
if(typeof commit==="function"){
  const _c=commit;
  commit=function(){const les=lesson,l=S.lang;let snap=null;
    try{if(les&&!les._rva&&!les.review&&!les.warm&&!les.exam&&!les.daily&&!les.syn&&les.u!=null&&typeof FS!=="undefined"&&FS&&typeof fsGrade==="function")snap=JSON.parse(JSON.stringify(srs(l)))}catch(_){}
    const r=_c.apply(this,arguments);
    try{if(snap){les._rva=1;const Q=srs(l),now=Date.now(),u=HARF[l].units[les.u],seen={};let n=0;
      Object.keys(les.res||{}).forEach(i=>{const st=les.steps[i];if(!st||st.again)return;const k=kOf(st,u);
        if(!k||seen[k]||!snap[k])return;seen[k]=1;const ok=!!les.res[i];Q[k]=snap[k];if(fsGrade(Q,k,ok,!!st.helped,now)){n++;if(!ok)Q[k].due=now}});
      if(n)save()}}catch(e){console.warn("rva commit",e)}
    avSoon();return r};
}

/* ----- pestaña Repaso ----- */
const CH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
const MICI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function label(l,k){const r=pedResolve(l,k);if(!r)return null;const u=HARF[l].units[r.ui];
  if(r.t==="w")return {t:u.v[r.vi][0],m:u.v[r.vi][2]};
  if(r.t==="s")return {t:u.s[r.si][0],m:u.s[r.si][2]};
  if(r.t==="d")return {t:u.d.l[r.li][1],m:u.d.l[r.li][3]};
  const g=u.g[r.gi],q=g.q[r.qi];return {t:q.q,m:g.h}}
function whenTxt(t){const d=new Date(t),dd=Math.round((new Date(d.toDateString())-new Date(new Date().toDateString()))/DAY);
  return dd<=0?`hoy a las ${d.toLocaleTimeString("es-MX",{hour:"numeric",minute:"2-digit"})}`:dd===1?"mañana":`en ${dd} días`}
function view(){
  const l=S.lang,Q=srs(l),now=Date.now(),b=buckets(l);
  if(!b.ks.length)return null;
  const n=(typeof PED!=="undefined"&&PED.REVIEW_N)||15,q=queue(l,n,false),qs=new Set(q);
  const nm=b.mist.filter(k=>qs.has(k)).length,nd=b.due.filter(k=>qs.has(k)&&!b.mist.slice(0,5).includes(k)).length,ns=q.length-nm-nd;
  const head=`<div class="phead"><h1>Repaso</h1><p>${q.length?"Primero lo que fallaste, luego lo que se te está olvidando.":"Todo al día en "+DE[l]+"."}</p></div>`;
  let main;
  if(q.length){main=`<section class="card rva-main"><div class="rva-big"><b>${q.length}</b><span>${q.length===1?"tarjeta":"tarjetas"} para hoy · unos ${Math.max(2,Math.round(q.length*.3))} min</span></div>
    <div class="rva-tri"><div><b>${nm}</b><small>Lo que fallaste</small></div><div><b>${nd}</b><small>Toca hoy</small></div><div><b>${Math.max(0,ns)}</b><small>Por olvidar</small></div></div>
    <button class="btn wide" data-act="rvgo">Empezar repaso</button></section>`}
  else{const next=Math.min(...b.ks.map(k=>Q[k].due));
    main=`<section class="card rva-main rva-ok"><b class="rva-okt">Todo al día</b><span class="foot">Lo siguiente vuelve ${whenTxt(next)}.</span><button class="btn sec wide" data-act="rvgo" data-all="1">Repasar de todos modos</button></section>`}
  /* otros idiomas */
  const others=LANGS.filter(x=>x!==l&&has(x)&&keysOf(x).length);
  const langs=others.length?`<p class="sgh rva-h">Tus otros idiomas</p><div class="list">${others.map(x=>{const p=pendN(x);
    return `<button class="li" data-rva-l="${x}"><span class="grow"><b>${NOM[x]}</b><small class="rva-sub">${p?p+(p===1?" tarjeta pendiente":" tarjetas pendientes"):"Al día"}</small></span>${p?`<span class="rva-pill">Repasar</span>`:""}<span class="chev">${CH}</span></button>`}).join("")}</div>`:"";
  /* próximos 7 días */
  const t0=new Date(new Date().toDateString()).getTime(),days=[0,1,2,3,4,5,6].map(d=>{const end=t0+(d+1)*DAY,start=d?t0+d*DAY:-Infinity;return b.ks.filter(k=>Q[k].due<end&&Q[k].due>=start).length});
  const mx=Math.max(1,...days),DN=["dom","lun","mar","mié","jue","vie","sáb"];
  const fc=`<p class="sgh rva-h">Próximos 7 días</p><div class="card rva-fc">${days.map((c,d)=>`<div><span class="rva-n">${c}</span><i style="height:${Math.round(6+c/mx*64)}px"></i><small>${d?DN[new Date(t0+d*DAY+3600e3).getDay()]:"hoy"}</small></div>`).join("")}</div>`;
  /* memoria */
  const lv=[["Nuevas","menos de 3 días"],["Aprendiendo","3 a 21 días"],["Firmes","21 a 90 días"],["Dominadas","más de 90 días"]];
  const cnt=[0,0,0,0];b.ks.forEach(k=>{const s=stab(Q[k]);cnt[s<3?0:s<21?1:s<90?2:3]++});const cm=Math.max(1,...cnt);
  const mem=`<p class="sgh rva-h">Tu memoria · ${b.ks.length} tarjetas</p><div class="card rva-mem">${cnt.map((c,i)=>`<div><span class="grow"><b>${lv[i][0]}</b><small>la recuerdas ${lv[i][1]}</small></span><i><em style="width:${Math.round(c/cm*100)}%"></em></i><b class="rva-n">${c}</b></div>`).join("")}</div>`;
  /* las que más cuestan */
  const E=(S.e48&&S.e48[l])||{};
  const hard=b.ks.map(k=>[k,((Q[k].f&&Q[k].f.lapses)||0)+((E[k]&&E[k].n)||0)]).filter(x=>x[1]>0).sort((x,y)=>y[1]-x[1]).slice(0,5).map(x=>[label(l,x[0]),x[1]]).filter(x=>x[0]);
  const dir=l==="ar"?' dir="rtl"':"";
  const hd=hard.length?`<p class="sgh rva-h">Las que más te cuestan</p><div class="list">${hard.map(([o,c])=>`<div class="li rva-hd"><span class="grow"><span class="rva-t ${l}"${dir} lang="${l}">${E_(o.t)}</span><small class="rva-sub">${E_(o.m||"")}</small></span><small class="rva-c">${c} ${c===1?"fallo":"fallos"}</small></div>`).join("")}</div>`:"";
  const talk=`<section class="card rva-talk"><span class="rva-mic">${MICI}</span><div class="grow"><b>Repite después de mí</b><span class="foot">8 frases de lo que ya estudiaste. Escuchas, las dices en voz alta y Harf te dice qué sonó bien.</span></div><button class="btn sec sm" data-rva="habla">Empezar</button></section>`;
  const how=`<details class="how"><summary>Cómo funciona${typeof CHEVD!=="undefined"?CHEVD:""}</summary><p class="foot rva-how">Harf calcula para cada palabra, frase y pregunta qué tan probable es que la recuerdes hoy. Primero vuelve lo que fallaste en tus lecciones, luego lo que toca y lo que está por olvidarse. Si aciertas, tarda más en volver; si fallas, vuelve hoy mismo y mañana otra vez. Esto también cuenta en las lecciones: lo que ya conocías se califica igual.</p></details>`;
  let coach="";try{coach=typeof coachCard==="function"?coachCard():""}catch(_){}
  return head+main+talk+langs+fc+mem+hd+how+coach}
if(typeof renderReview==="function"){
  const _rr=renderReview;
  renderReview=function(){try{const h=view();if(h)return h}catch(e){console.warn("rva view",e)}return _rr.apply(this,arguments)};
}
function switchLang(l,then){if(!has(l))return;if(l===S.lang){then&&then();return}
  const hb=document.createElement("button");hb.type="button";hb.hidden=true;hb.dataset.lang=l;document.body.appendChild(hb);
  try{hb.click()}finally{hb.remove()}
  setTimeout(()=>{try{then&&then()}catch(e){console.warn("rva lang",e)}},90)}
R.switchLang=switchLang;
function openReview(l){const go=()=>{try{if(typeof lesson!=="undefined"&&lesson)return;tab="review";render();window.scrollTo(0,0)}catch(_){}};
  if(typeof lesson!=="undefined"&&lesson)return;if(l&&l!==S.lang&&has(l))switchLang(l,go);else go()}
R.openReview=openReview;

/* ================= 2. HABLAR EN VOZ ALTA ================= */
const H=window.H37;
const NAT=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
const cloudOK=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&(window.AudioContext||window.webkitAudioContext));
const MODO="harf-habla-modo",FALL=/not-allowed|service-not-allowed|nosupport|^start$|network|language-not-supported|audio-capture/;
function mode(){let m=null;try{m=localStorage.getItem(MODO)}catch(_){}
  if(!NAT)return cloudOK()?"nube":"nativo";if(m==="nube"&&cloudOK())return "nube";return isIOS&&standalone&&cloudOK()?"nube":"nativo"}
R.mode=mode;
let AC=null,REC=null;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)try{AC=new C()}catch(_){}}return AC}
function warm(){if(!cloudOK()||mode()!=="nube")return;try{const a=ac();if(a&&a.state!=="running")a.resume()}catch(_){}}
function cleanup(j){try{j.pr&&(j.pr.onaudioprocess=null,j.pr.disconnect())}catch(_){}try{j.src&&j.src.disconnect()}catch(_){}try{j.sink&&j.sink.disconnect()}catch(_){}
  try{j.stream&&j.stream.getTracks().forEach(t=>t.stop())}catch(_){}clearTimeout(j.wd);if(REC===j)REC=null;if(H)H.rec=false;try{window.H44&&H44.sess("playback")}catch(_){}}
function stopCloud(){const j=REC;if(!j)return;j.dead=true;cleanup(j)}
function wav(chunks,sr,a,b){/* recorta a lo hablado (con margen) y baja a 16 kHz, 16 bits */
  const all=chunks.reduce((s,c)=>s+c.length,0),buf=new Float32Array(all);let o=0;for(const c of chunks){buf.set(c,o);o+=c.length}
  const s0=Math.max(0,Math.floor((a-400)/1000*sr)),s1=Math.min(all,Math.ceil((b+450)/1000*sr)),seg=buf.subarray(s0,s1>s0?s1:all);
  const OUT=16000,ratio=sr/OUT,n=Math.floor(seg.length/ratio),pcm=new Int16Array(n);let peak=0;for(let i=0;i<seg.length;i++)peak=Math.max(peak,Math.abs(seg[i]));
  const g=peak>0&&peak<.5?Math.min(4,.7/peak):1;
  for(let i=0;i<n;i++){const st=Math.floor(i*ratio),en=Math.min(seg.length,Math.floor((i+1)*ratio));let s=0;for(let k=st;k<en;k++)s+=seg[k];const v=Math.max(-1,Math.min(1,(en>st?s/(en-st):0)*g));pcm[i]=v<0?v*32768:v*32767}
  const ab=new ArrayBuffer(44+pcm.length*2),dv=new DataView(ab),W=(p,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(p+i,s.charCodeAt(i))};
  W(0,"RIFF");dv.setUint32(4,36+pcm.length*2,true);W(8,"WAVE");W(12,"fmt ");dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);
  dv.setUint32(24,OUT,true);dv.setUint32(28,OUT*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);W(36,"data");dv.setUint32(40,pcm.length*2,true);
  new Int16Array(ab,44).set(pcm);const u8=new Uint8Array(ab);let bin="";for(let i=0;i<u8.length;i+=32768)bin+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));return btoa(bin)}
async function send(l,target,audio){const m=me();if(!m)return {ok:false,why:"perfil"};
  const c=new AbortController(),t=setTimeout(()=>c.abort(),26000);
  try{const r=await fetch(FN+"harf-habla",{method:"POST",signal:c.signal,headers:{"Content-Type":"application/json",apikey:FNK},body:JSON.stringify({id:m.id,key:m.key,lang:l,target,audio,mime:"audio/wav"})});
    const j=await r.json().catch(()=>null);return j||{ok:false,why:"red"}}catch(e){return {ok:false,why:"red"}}finally{clearTimeout(t)}}
function cloudListen(l,target,cb){
  stopCloud();try{if(typeof audStop==="function")audStop()}catch(_){}
  const a=ac();if(!a){cb({err:"nosupport"});return}
  try{if(a.state!=="running")a.resume()}catch(_){}
  try{window.H44&&H44.sess("play-and-record")}catch(_){}
  const j={chunks:[],t0:0,spoke:false,first:0,last:0,fl:0,fn:0,fin:false,dead:false,got:false};REC=j;if(H)H.rec=true;
  const t00=Date.now();
  const finish=(ok,why)=>{if(j.fin||j.dead)return;j.fin=true;const ch=j.chunks,sr=j.sr,fi=j.first,la=j.last,spoke=j.spoke;cleanup(j);
    if(!ok||!spoke){cb({err:why||"no-speech"});return}
    cb({interim:"Revisando lo que dijiste…"});
    let audio;try{audio=wav(ch,sr,fi,la)}catch(e){cb({err:"rva-nube"});return}
    send(l,target,audio).then(o=>{if(j.dead)return;const ms=Date.now()-t00;
      if(!o||!o.ok){logE("habla",{l,ok:0,why:o&&o.why||"",modo:"nube"});cb({err:o&&o.why==="perfil"?"rva-perfil":o&&o.why==="cupo"?"rva-cupo":"rva-nube"});return}
      const c=H.compare(l,target,o.heard||"");logE("habla",{l,ok:1,sc:Math.round(c.score*100),ms,modo:"nube"});
      cb({final:Object.assign({},c,{heard:o.heard||"",tips:Array.isArray(o.tips)?o.tips.slice(0,3):[],src:"nube"})})})};
  j.finish=finish;
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}).then(ms=>{
    if(j.dead||j.fin){ms.getTracks().forEach(t=>t.stop());return}
    j.stream=ms;try{if(a.state!=="running")a.resume()}catch(_){}
    const src=a.createMediaStreamSource(ms),pr=a.createScriptProcessor(4096,1,1),sink=a.createGain();sink.gain.value=0;
    j.src=src;j.pr=pr;j.sink=sink;j.sr=a.sampleRate;src.connect(pr);pr.connect(sink);sink.connect(a.destination);
    j.t0=Date.now();cb({start:true});
    /* si el audio nunca llega (contexto dormido), se avisa en vez de quedarse esperando */
    j.wd=setTimeout(()=>{if(!j.got&&!j.fin&&!j.dead)finish(false,"rva-start")},2500);
    pr.onaudioprocess=e=>{if(j.fin||j.dead)return;j.got=true;const d=e.inputBuffer.getChannelData(0),c=new Float32Array(d);j.chunks.push(c);
      let s=0;for(let i=0;i<c.length;i+=2)s+=c[i]*c[i];const rms=Math.sqrt(s/Math.max(1,c.length/2)),t=Date.now()-j.t0;
      if(t<300){j.fl=j.fn?Math.min(j.fl,rms):rms;j.fn++}
      const thr=Math.max(.012,Math.min(.03,(j.fn?j.fl:.004)*3));
      if(rms>thr){if(!j.spoke){j.spoke=true;j.first=t}j.last=t}
      if(j.spoke&&t-j.last>1100&&j.last-j.first>250)finish(true);
      else if(!j.spoke&&t>7000)finish(false,"no-speech");
      else if(t>11000)finish(true)};
  }).catch(err=>{if(j.dead||j.fin)return;j.fin=true;cleanup(j);const nm=err&&err.name||"";cb({err:/NotAllowed|Security/.test(nm)?"not-allowed":"audio-capture"})});
}
if(H&&typeof H.listen==="function"&&typeof H.compare==="function"){
  const origListen=H.listen,origStop=H.stopRec;
  const listen=function(l,target,cb){
    if(mode()==="nube"&&cloudOK())return cloudListen(l,target,cb);
    if(!NAT)return origListen(l,target,cb);
    let fell=false;const t0=Date.now();
    origListen(l,target,ev=>{
      if(ev&&ev.err&&!fell&&cloudOK()&&FALL.test(ev.err)){fell=true;try{localStorage.setItem(MODO,"nube")}catch(_){}logE("habla",{l,cambio:ev.err});cloudListen(l,target,cb);return}
      if(ev&&ev.final)logE("habla",{l,ok:1,sc:Math.round((ev.final.score||0)*100),ms:Date.now()-t0,modo:"nativo"});
      cb(ev)})};
  H.listen=listen;R.listen=listen;
  H.stopRec=function(soft){if(REC&&!REC.fin){if(soft&&REC.finish&&REC.spoke)REC.finish(true);else stopCloud()}return origStop.apply(this,arguments)};
  if(!H.SRC&&cloudOK())H.SRC=true;
}
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopCloud()});

/* paso «Habla» de las lecciones: el mismo flujo, pero con la escucha que sí funciona en el iPhone */
function sayStep(){try{const s=lesson&&tab==="path"&&lesson.steps[lesson.i];return s&&s.k==="say"?s:null}catch(_){return null}}
function sayState(){lesson.x=lesson.x||{};return lesson.x.sr=lesson.x.sr||{}}
const MSG={"rva-nube":"No pude revisar tu voz esta vez. Toca el micrófono e inténtalo otra vez.","rva-perfil":"Para revisar tu voz, Harf necesita tu perfil. Ábrelo en Ajustes y vuelve a intentar.",
  "rva-cupo":"Por hoy ya revisé muchas frases. Mañana sigo; mientras, escucha y repite en voz alta.","rva-start":"El micrófono no arrancó. Tócalo otra vez.",
  "not-allowed":"Harf no tiene permiso para usar el micrófono. En el iPhone: Ajustes → Harf (o Safari) → Micrófono → Permitir.","no-speech":"No te oí. Toca el micrófono y habla cerca del teléfono.","audio-capture":"No encontré el micrófono."};
function goSay(s){if(!H)return;const u=(typeof LU==="function"&&LU())||null,sen=u&&u.s&&u.s[s.si];if(!sen)return;const st=sayState();
  st.on=true;st.err=null;st.interim="";st.res=null;render();
  H.listen(S.lang,sen[0],ev=>{if(sayStep()!==s)return;
    if(ev.interim!=null){st.interim=ev.interim;const h=document.querySelector(".srhint");if(h)h.innerHTML=`<span class="${S.lang}" ${S.lang==="ar"?'dir="rtl"':""}>${E_(ev.interim)}</span>`;return}
    if(ev.start)return;st.on=false;
    if(ev.err){st.err=ev.err;render();return}
    if(ev.final){st.res=ev.final;try{sfx(ev.final.score>=.8?"ok":ev.final.score>=.45?"part":"no")}catch(_){}render()}})}
window.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("button");if(!b)return;
  if(b.matches('[data-sr],[data-rva="mic"],[class*="mic"]')||b.innerHTML.indexOf("M5 11a7 7")>=0)warm();
  if(b.dataset.sr!=="go")return;const s=sayStep();if(!s||!H)return;
  e.stopImmediatePropagation();e.preventDefault();
  const st=sayState();if(st.on){H.stopRec(true);if(!REC){st.on=false;render()}return}
  goSay(s)},true);
/* después de pintar: consejos de pronunciación y mensajes claros */
function decoSay(){const s=sayStep();if(!s)return;const st=lesson.x&&lesson.x.sr;if(!st)return;const box=document.querySelector(".srbox");if(!box)return;
  if(st.res&&st.res.tips&&st.res.tips.length&&!box.querySelector(".rva-tips")){const v=box.querySelector(".srv");
    const h=`<div class="rva-tips"><b>Para que suene mejor</b><ul>${st.res.tips.map(t=>`<li><span class="${S.lang}" ${S.lang==="ar"?'dir="rtl"':""}>${E_(t.w)}</span> ${E_(t.t)}</li>`).join("")}</ul></div>`;
    if(v)v.insertAdjacentHTML("afterend",h);else box.insertAdjacentHTML("beforeend",h)}
  if(!st.on&&st.err&&MSG[st.err]){const h=box.querySelector(".srhint");if(h)h.textContent=MSG[st.err]}}
if(typeof render==="function"){const _r=render;render=function(){const r=_r.apply(this,arguments);try{decoSay()}catch(_){}return r}}

/* ----- «Repite después de mí»: práctica suelta de pronunciación ----- */
let SH=null;
function shPick(l){const U=HARF[l].units,p=prog(l),done=U.map((u,i)=>i).filter(i=>p[i]&&p[i].done&&!U[i].read);const pool=done.length?done:[0];
  const out=[],seen=new Set(),add=(t,rom,es,key)=>{if(!t||seen.has(t)||out.length>=8)return;const nw=l==="zh"?[...t].length:t.split(/\s+/).length;if(nw<2||nw>(l==="zh"?16:12))return;seen.add(t);out.push({t,rom:rom||"",es:es||"",key})};
  const Q=srs(l);mistakes(l).concat(queue(l,40,false)).forEach(k=>{if(!/^[sd]:/.test(k))return;const o=label(l,k),r=pedResolve(l,k);if(!o||!r)return;const u=U[r.ui];
    if(r.t==="s")add(u.s[r.si][0],u.s[r.si][1],u.s[r.si][2],k);else add(u.d.l[r.li][1],u.d.l[r.li][2],u.d.l[r.li][3],Q[k]?k:null)});
  const rest=[];pool.forEach(i=>{const u=U[i];(u.s||[]).forEach(s=>rest.push([s[0],s[1],s[2],"s:"+s[0]]));((u.d&&u.d.l)||[]).forEach(x=>rest.push([x[1],x[2],x[3],"d:"+x[1]]))});
  (typeof shuffle==="function"?shuffle(rest):rest).forEach(x=>add(x[0],x[1],x[2],Q[x[3]]?x[3]:null));
  return out}
function shOpen(){const l=S.lang;if(!has(l))return;const items=shPick(l);if(!items.length){toast("Termina tu primera unidad y aquí practicas en voz alta.");return}
  try{stopAuto()}catch(_){}SH={l,items,i:0,ok:0,st:{}};let ov=document.getElementById("rva-ov");if(!ov){ov=document.createElement("div");ov.id="rva-ov";ov.className="rva-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");document.body.appendChild(ov)}
  document.body.classList.add("rva-lock");shDraw();setTimeout(()=>{try{SH&&speak(SH.items[0].t)}catch(_){}},350);logE("habla",{k:"sombra",l})}
function shClose(){try{H&&H.stopRec()}catch(_){}stopCloud();const ov=document.getElementById("rva-ov");if(ov)ov.remove();document.body.classList.remove("rva-lock");
  if(SH&&SH.i>0)logE("habla",{k:"sombra_fin",l:SH.l,n:SH.i,ok:SH.ok});SH=null;try{render()}catch(_){}}
function shDraw(){const ov=document.getElementById("rva-ov");if(!ov||!SH)return;const l=SH.l,it=SH.items[SH.i],st=SH.st,dir=l==="ar"?' dir="rtl"':"";
  if(SH.end){ov.innerHTML=`<div class="rva-ovin"><div class="rva-ovh"><span class="grow"></span><button class="ib" data-rva="x" aria-label="Cerrar">✕</button></div>
    <div class="rva-end"><b>${SH.ok} de ${SH.items.length}</b><p>frases dichas con claridad.${SH.ok<SH.items.length?" Las que costaron vuelven en tu repaso.":""}</p><button class="btn wide" data-rva="x">Terminar</button><button class="btn text" data-rva="again">Otra ronda</button></div></div>`;return}
  const chips=st.res?st.res.res.map(t=>`<span class="srw ${t.st}">${E_(t.raw)}</span>`).join(l==="zh"?"":" "):"";
  const sc=st.res?st.res.score:0,vv=st.res?(sc>=.8?["¡Se entendió perfecto!","good"]:sc>=.45?["Casi. Revisa las palabras marcadas.","meh"]:["No se entendió bien. Escucha y vuelve a intentar.","bad"]):null;
  const sayB=typeof say==="function"?say(it.t)+say(it.t,true,"Lento",true):"";
  ov.innerHTML=`<div class="rva-ovin"><div class="rva-ovh"><button class="ib" data-rva="x" aria-label="Cerrar">✕</button><span class="grow rva-pg"><i style="width:${Math.round(SH.i/SH.items.length*100)}%"></i></span><span class="lcount">${SH.i+1}/${SH.items.length}</span></div>
    <p class="steplab">Escucha y repite en voz alta</p>
    <div class="rva-line ${l}"${dir} lang="${l}">${st.res?chips:E_(it.t)}</div>
    ${S.rom&&it.rom?`<p class="rom">${E_(it.rom)}</p>`:""}<p class="rva-es">${E_(it.es)}</p>
    <div class="arow">${sayB}</div>
    ${vv?`<div class="srv ${vv[1]}"><b>${vv[0]}</b><span>te entendí: «${E_(st.res.heard||"")}»</span></div>`:""}
    ${st.res&&st.res.tips&&st.res.tips.length?`<div class="rva-tips"><b>Para que suene mejor</b><ul>${st.res.tips.map(t=>`<li><span class="${l}"${dir}>${E_(t.w)}</span> ${E_(t.t)}</li>`).join("")}</ul></div>`:""}
    <div class="rva-micw"><button class="srmic ${st.on?"on":""}" data-rva="mic" aria-label="${st.on?"Escuchando":"Toca y habla"}">${MICI}</button>
    <p class="srhint">${st.on?(st.interim?E_(st.interim):"Te escucho… cuando termines, paro solo."):st.err?E_(MSG[st.err]||"No pude escucharte. Toca el micrófono otra vez."):st.res?"":"Toca el micrófono y dilo completo."}</p></div>
    <div class="rva-ovf">${st.res?`<button class="btn sec" data-rva="mic">Otra vez</button>`:`<button class="btn text" data-rva="skip">Saltar</button>`}<button class="btn" data-rva="next" ${st.res?"":"disabled"}>${SH.i+1<SH.items.length?"Siguiente":"Ver resultado"}</button></div></div>`}
function shMic(){if(!SH||!H)return;const st=SH.st;if(st.on){H.stopRec(true);return}const it=SH.items[SH.i],l=SH.l,me_=SH;
  st.on=true;st.err=null;st.interim="";st.res=null;shDraw();
  H.listen(l,it.t,ev=>{if(SH!==me_||me_.items[me_.i]!==it)return;
    if(ev.interim!=null){st.interim=ev.interim;const h=document.querySelector("#rva-ov .srhint");if(h)h.textContent=ev.interim;return}
    if(ev.start)return;st.on=false;if(ev.err){st.err=ev.err;shDraw();return}
    if(ev.final){const first=!st.graded;st.res=ev.final;st.graded=1;const sc=ev.final.score||0;try{sfx(sc>=.8?"ok":sc>=.45?"part":"no")}catch(_){}
      if(first){if(sc>=.8){me_.ok++;try{addXP(1)}catch(_){}}
        else if(sc<.6&&it.key){const Q=srs(l);if(Q[it.key]){Q[it.key].due=Date.now();try{save()}catch(_){}}}}
      shDraw()}})}
window.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-rva],[data-rva-l]");if(!b)return;
  if(b.dataset.rvaL){e.stopImmediatePropagation();e.preventDefault();const l=b.dataset.rvaL;switchLang(l,()=>{tab="review";render();window.scrollTo(0,0)});return}
  const a=b.dataset.rva;if(!/^(habla|x|mic|next|skip|again)$/.test(a))return;e.stopImmediatePropagation();e.preventDefault();
  if(a==="habla"){warm();shOpen();return}
  if(!SH){const ov=document.getElementById("rva-ov");if(ov)ov.remove();document.body.classList.remove("rva-lock");return}
  if(a==="x")return shClose();
  if(a==="again"){shClose();shOpen();return}
  if(a==="mic"){warm();return shMic()}
  if(a==="next"||a==="skip"){try{H&&H.stopRec()}catch(_){}stopCloud();SH.st={};SH.i++;if(SH.i>=SH.items.length){SH.end=1;shDraw();return}shDraw();setTimeout(()=>{try{SH&&!SH.end&&speak(SH.items[SH.i].t)}catch(_){}},250)}},true);

/* ================= 3. AVISOS DE REPASO ================= */
const AVK="harf-avisos";
const avCfg=()=>{try{return JSON.parse(localStorage.getItem(AVK))||{}}catch(_){return {}}};
const avSet=o=>{try{localStorage.setItem(AVK,JSON.stringify(Object.assign(avCfg(),o)))}catch(_){}};
const pushOK=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const tz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"America/Mexico_City"}catch(_){return "America/Mexico_City"}};
const mins=h=>{const m=/^(\d{1,2}):(\d{2})/.exec(h||"");return m?Math.min(1439,(+m[1])*60+(+m[2])):1200};
function pend(){const o={};LANGS.forEach(l=>{if(!has(l)||!S.srs||!S.srs[l])return;const Q=S.srs[l],ds=keysOf(l).map(k=>Math.round(Q[k].due)).concat(window.E80?E80.pend(l):[]).sort((a,b)=>a-b).slice(0,300);if(ds.length)o[l]=ds});return o}
function sig(p){let h=0;const s=JSON.stringify(p);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h}
function u8(b64){const p="=".repeat((4-b64.length%4)%4),s=atob((b64+p).replace(/-/g,"+").replace(/_/g,"/")),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);return o}
function b64u(buf){const a=new Uint8Array(buf);let s="";for(let i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
async function avSync(force){const c=avCfg(),m=me();if(!c.on||!m||!HS())return;
  const p=pend(),g=sig(p);if(!force&&c.sig===g&&Date.now()-(c.at||0)<6*36e5)return;
  try{const r=await HSB.rpc("harf_avisos_guardar",{p_id:m.id,p_key:m.key,p_tz:tz(),p_pend:p},12000);if(r&&r.ok)avSet({sig:g,at:Date.now()});else if(r&&r.why==="sin_sub")avSet({on:false})}catch(_){}}
let avT=0;function avSoon(){clearTimeout(avT);avT=setTimeout(()=>avSync(false),4000)}
R.avSync=avSync;
/* v351 · lo usa la tarjeta del inicio: activar con la hora elegida, sin entrar a Ajustes */
R.av={ok:()=>pushOK()&&(!isIOS||standalone)&&!!me(),on:()=>!!avCfg().on,activa:async hora=>{const m=me();
  if(!m)return {ok:false,t:"Para avisarte, Harf necesita tu perfil. Ábrelo en Ajustes y vuelve a intentar."};
  let perm="default";try{perm=await Notification.requestPermission()}catch(_){perm=Notification.permission}
  if(perm!=="granted"){logE("avisos",{on:0,perm});return {ok:false,t:"El iPhone no dio permiso. Puedes darlo en Ajustes → Notificaciones → Harf."}}
  try{const sub=await subscribe(),p=pend(),r=await HSB.rpc("harf_avisos_guardar",{p_id:m.id,p_key:m.key,p_sub:sub,p_hora:mins(hora),p_tz:tz(),p_on:true,p_pend:p},15000);
    if(r&&r.ok){avSet({on:true,hora,sig:sig(p),at:Date.now()});logE("avisos",{on:1,h:mins(hora),inicio:1});return {ok:true,t:`Listo. Te aviso a las ${hora} los días que tengas algo por repasar. Se cambia en Ajustes → Recordatorios.`}}}catch(e){logE("avisos",{on:0,why:String(e&&e.name||e).slice(0,40)})}
  return {ok:false,t:"No se pudo activar. Revisa tu internet y toca la hora otra vez."}}};
async function subscribe(){const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
  if(sub){try{const k=sub.options&&sub.options.applicationServerKey;if(k&&b64u(k)!==VAPID){await sub.unsubscribe();sub=null}}catch(_){}}
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(VAPID)});
  const j=sub.toJSON();return {endpoint:j.endpoint,p256dh:j.keys&&j.keys.p256dh,auth:j.keys&&j.keys.auth}}
function avNote(t,bad){const n=document.querySelector("#sheet .rva-avn");if(n){n.textContent=t;n.classList.toggle("bad",!!bad)}}
async function avToggle(btn){const c=avCfg(),m=me();
  if(c.on){avSet({on:false});btn.setAttribute("aria-pressed","false");redrawAv();
    if(m)try{await HSB.rpc("harf_avisos_guardar",{p_id:m.id,p_key:m.key,p_on:false},12000)}catch(_){}logE("avisos",{on:0});return}
  if(!pushOK()){avNote(isIOS&&!standalone?"En el iPhone los avisos solo funcionan con Harf en tu pantalla de inicio: en Safari toca Compartir → Agregar a inicio y ábrela desde ese ícono.":"Este navegador no puede mostrar avisos de Harf.",true);return}
  if(!m){avNote("Para avisarte, Harf necesita tu perfil. Ábrelo en Ajustes y vuelve a intentar.",true);return}
  let perm="default";try{perm=await Notification.requestPermission()}catch(_){perm=Notification.permission}
  if(perm!=="granted"){avNote("Harf no tiene permiso para avisarte. Puedes darlo en Ajustes del iPhone → Notificaciones → Harf.",true);logE("avisos",{on:0,perm});return}
  avNote("Activando…");
  try{const sub=await subscribe(),hora=c.hora||"20:00",p=pend();
    const r=await HSB.rpc("harf_avisos_guardar",{p_id:m.id,p_key:m.key,p_sub:sub,p_hora:mins(hora),p_tz:tz(),p_on:true,p_pend:p},15000);
    if(r&&r.ok){avSet({on:true,hora,sig:sig(p),at:Date.now()});logE("avisos",{on:1,h:mins(hora)});redrawAv();avNote(`Listo. Te aviso a las ${hora} los días que tengas tarjetas pendientes.`)}
    else{avNote("No pude activar los avisos. Inténtalo otra vez en un momento.",true);logE("avisos",{on:0,why:r&&r.why||"?"})}}
  catch(e){avNote("No pude activar los avisos. Inténtalo otra vez en un momento.",true);logE("avisos",{on:0,why:String(e&&e.name||e).slice(0,40)})}}
async function avHora(v){const c=avCfg();avSet({hora:v});const m=me();if(!c.on||!m)return;
  try{const r=await HSB.rpc("harf_avisos_guardar",{p_id:m.id,p_key:m.key,p_hora:mins(v),p_tz:tz()},12000);if(r&&r.ok)avNote(`Listo. Ahora te aviso a las ${v}.`)}catch(_){avNote("No pude guardar la hora. Inténtalo otra vez.",true)}}
async function avTest(btn){const m=me();if(!m)return;btn.disabled=true;avNote("Enviando…");
  try{await avSync(true);const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
    const r=await fetch(FN+"harf-avisos",{method:"POST",signal:c.signal,headers:{"Content-Type":"application/json",apikey:FNK},body:JSON.stringify({prueba:1,id:m.id,key:m.key})});clearTimeout(t);
    const j=await r.json().catch(()=>null);
    if(j&&j.ok)avNote("Listo. Debe llegarte en unos segundos; si no llega, revisa que Harf tenga permiso en Ajustes del iPhone → Notificaciones.");
    else avNote("No pude enviar el aviso de prueba. Apaga y vuelve a prender los avisos.",true);logE("avisos",{prueba:j&&j.ok?1:0,st:j&&j.st||0})}
  catch(_){avNote("No pude enviar el aviso de prueba. Revisa tu conexión.",true)}finally{btn.disabled=false}}
function avHtml(){const c=avCfg(),on=!!c.on,h=c.hora||"20:00";
  const note=!pushOK()&&isIOS&&!standalone?"Funcionan con Harf en tu pantalla de inicio.":on?`Te aviso a las ${h} solo los días que tengas tarjetas pendientes, una vez al día.`:"Un aviso al día, a tu hora, y solo si tienes tarjetas por repasar.";
  return `<div class="rva-av"><p class="sgh">Avisos de repaso</p><div class="sbox s55-r">
    <button class="toggle" data-rva-av="on" aria-pressed="${on}" style="width:100%">Avisarme cuando tenga repaso<span class="sw"></span></button>
    <label class="s55-t"><span>Hora</span><input type="time" value="${E_(h)}" data-rva-av="hora"></label>
    ${on?`<button class="btn sec wide" data-rva-av="test">Probar aviso</button>`:""}<p class="s55-n rva-avn">${note}</p></div></div>`}
function redrawAv(){const el=document.querySelector("#sheet .rva-av");if(el)el.outerHTML=avHtml()}
if(typeof renderSheet==="function"){const _rs=renderSheet;renderSheet=function(){const r=_rs.apply(this,arguments);
  try{if(typeof sheet==="undefined"||sheet!=="settings")return r;const el=document.querySelector("#sheet");if(!el||el.querySelector(".rva-av"))return r;
    const s55=el.querySelector(".s55");if(s55)s55.insertAdjacentHTML("afterend",avHtml());
    else{const a=[...el.querySelectorAll(".sgh")].find(x=>/Meta diaria/.test(x.textContent));if(a)a.insertAdjacentHTML("beforebegin",avHtml())}}catch(e){console.warn("rva ajustes",e)}return r}}
window.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-rva-av]");if(!b)return;const a=b.dataset.rvaAv;if(a==="hora")return;
  e.stopImmediatePropagation();e.preventDefault();if(a==="on")avToggle(b);else if(a==="test")avTest(b)},true);
document.addEventListener("change",e=>{const t=e.target;if(t&&t.dataset&&t.dataset.rvaAv==="hora"&&t.value)avHora(t.value)});
document.addEventListener("visibilitychange",()=>{if(document.hidden)avSync(false)});
setTimeout(()=>avSync(false),5000);

/* abrir el repaso desde un aviso */
function fromUrl(){try{const q=new URLSearchParams(location.search);if(!q.get("rep"))return;const l=q.get("l")||"";
  history.replaceState(null,"",location.pathname+location.hash);logE("avisos",{abre:1,l});openReview(LANGS.includes(l)?l:"")}catch(_){}}
if(document.readyState==="complete")setTimeout(fromUrl,400);else window.addEventListener("load",()=>setTimeout(fromUrl,400));
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener("message",e=>{const d=e.data||{};if(d&&d.rep){logE("avisos",{abre:1,l:d.l||""});openReview(LANGS.includes(d.l)?d.l:"")}});

/* estilos (tema claro, tokens de la app) */
const css=`
.rva-main{padding:20px;display:flex;flex-direction:column;gap:14px}
.rva-big{display:flex;align-items:baseline;gap:8px}.rva-big b{font-size:44px;line-height:48px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--accd)}.rva-big span{font-size:15px;color:var(--ink2)}
.rva-tri{display:grid;grid-template-columns:repeat(3,1fr);background:var(--page);border-radius:var(--r-md,16px)}
.rva-tri>div{display:flex;flex-direction:column;align-items:center;padding:10px 4px;text-align:center;position:relative}
.rva-tri>div+div::before{content:"";position:absolute;left:0;top:12px;bottom:12px;border-left:.5px solid var(--hair)}
.rva-tri b{font-size:22px;line-height:26px;font-weight:700;font-variant-numeric:tabular-nums}.rva-tri small{font-size:12px;color:var(--ink2);font-weight:500}
.rva-tri>div:first-child b{color:var(--badd)}
.rva-ok{align-items:flex-start}.rva-okt{font-size:22px;line-height:28px;color:var(--good)}
.rva-h{margin-top:8px}
.rva-sub{display:block;font-size:13px;color:var(--ink2);font-weight:400}
.rva-pill{font-size:13px;font-weight:600;color:var(--accd);background:var(--tint);border-radius:999px;padding:4px 10px}
.rva-fc{display:grid;grid-template-columns:repeat(7,1fr);align-items:end;gap:6px;padding:16px 14px 12px}
.rva-fc>div{display:flex;flex-direction:column;align-items:center;gap:4px}.rva-fc i{display:block;width:100%;max-width:28px;border-radius:6px 6px 3px 3px;background:var(--tint2)}
.rva-fc>div:first-child i{background:var(--acc)}.rva-fc small{font-size:12px;color:var(--ink2)}.rva-n{font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}
.rva-mem{padding:6px 16px}.rva-mem>div{display:flex;align-items:center;gap:12px;min-height:52px}.rva-mem>div+div{border-top:.5px solid var(--hair)}
.rva-mem small{display:block;font-size:12px;color:var(--ink2)}.rva-mem i{flex:0 0 32%;height:6px;border-radius:3px;background:var(--sunk);overflow:hidden}.rva-mem em{display:block;height:100%;background:var(--acc);border-radius:3px}
.rva-mem .rva-n{min-width:28px;text-align:right;font-size:15px}
.rva-hd .rva-t{display:block;font-size:17px;line-height:23px;font-weight:600}.rva-hd .rva-t.ar{font-family:var(--f-ar);font-size:21px;line-height:34px}.rva-hd .rva-t.zh{font-family:var(--f-zh)}
.rva-c{font-size:12px;color:var(--badd);font-weight:600;white-space:nowrap}
.rva-talk{display:flex;align-items:center;gap:12px;padding:14px 16px;margin-top:16px}.rva-talk b{display:block;font-size:16px}.rva-talk .foot{display:block}
.rva-mic{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--tint);color:var(--accd);flex:none}.rva-mic svg{width:20px;height:20px}
.rva-how{font-size:15px;line-height:21px}
.rva-tips{background:var(--sunk);border-radius:var(--r-sm,12px);padding:10px 14px;font-size:15px;line-height:21px;text-align:left;margin-top:8px}
.rva-tips>b{display:block;font-size:13px;color:var(--ink2);margin-bottom:2px}.rva-tips ul{margin:0;padding-left:18px}.rva-tips li span{font-weight:600}.rva-tips li span.ar{font-family:var(--f-ar)}
body.rva-lock{overflow:hidden}
.rva-ov{position:fixed;inset:0;z-index:60;background:var(--surface);overflow:auto;-webkit-overflow-scrolling:touch}
.rva-ovin{max-width:640px;margin:0 auto;min-height:100%;display:flex;flex-direction:column;gap:14px;padding:calc(8px + var(--safe-t,0px)) var(--gutr,16px) calc(24px + var(--safe-b,0px)) var(--gut,16px)}
.rva-ovh{display:flex;align-items:center;gap:8px;min-height:52px}.rva-ovh .ib{font-size:18px;color:var(--ink2)}
.rva-pg{height:8px;border-radius:4px;background:var(--sunk);overflow:hidden}.rva-pg i{display:block;height:100%;background:var(--acc);border-radius:4px;transition:width .3s}
.rva-line{font-size:26px;line-height:36px;font-weight:600;text-align:center;word-break:break-word;padding-top:4vh}
.rva-line.ar{font-family:var(--f-ar);font-size:32px;line-height:54px}.rva-line.zh{font-family:var(--f-zh);font-size:32px;line-height:44px;font-weight:500}
.rva-ovin .rom{text-align:center}.rva-es{text-align:center;font-size:17px;color:var(--ink2)}
.rva-micw{display:flex;flex-direction:column;align-items:center;gap:10px;margin-top:8px}.rva-micw .srhint{text-align:center;font-size:15px;color:var(--ink2);min-height:22px;max-width:420px}
.rva-ovf{margin-top:auto;display:flex;gap:10px}.rva-ovf .btn{flex:1}.rva-ovf .btn.text{flex:none}
.rva-end{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding-top:12vh}.rva-end b{font-size:40px;line-height:46px;color:var(--accd)}.rva-end p{color:var(--ink2);font-size:17px;margin-bottom:12px}
.rva-avn.bad{color:var(--badd)}
`;
const st=document.createElement("style");st.id="rva-css";st.textContent=css;document.head.appendChild(st);
})();
