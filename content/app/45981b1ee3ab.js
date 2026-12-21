/* v118 · voz natural en la nube para la mascota (Moncho y compañía): lo que dice el tutor ya no suena con la voz
   robótica del celular. Cuando una frase no trae audio grabado y la pestaña Tutor está abierta, se pide a la función
   harf-voz de Supabase (voz de Google Gemini), se guarda en el celular para no pedirla dos veces y se reproduce.
   Si no hay internet, perfil, cupo o tarda más de 9 s, suena la voz del celular como antes. */
(function(){try{
  if(typeof speechSynthesis==="undefined"||!speechSynthesis||typeof Audio!=="function")return;
  const FN="https://amloxigjxnyhikfyoqae.supabase.co/functions/v1/harf-voz",FNK="sb_publishable_RYKGOtbEbiIkMu0f-2pZFQ_fwHSeG0t";
  const SS=speechSynthesis,oSpeak=SS.speak.bind(SS),oCancel=SS.cancel.bind(SS);
  const V={off:0,fail:0,seq:0,q:[],playing:false,mem:new Map(),el:null,unlocked:false,n:0,badM:0};
  const log=(e,o)=>{try{window.H82&&H82.log(e,o)}catch(_){window.__hc&&__hc(_)}};
  const me=()=>{try{const m=typeof HSB!=="undefined"&&HSB&&HSB.me&&HSB.me();return m&&m.id&&m.key?m:null}catch(e){return null}};
  const TO=ms=>{try{return AbortSignal.timeout(ms)}catch(e){return undefined}};
  const SIL="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
  function el(){if(!V.el){V.el=new Audio();V.el.preload="auto"}return V.el}
  /* iPhone: el audio solo puede sonar solo si antes sonó tras un toque; se "despierta" en el primer toque */
  function unlock(){if(V.unlocked)return;try{const e=el();if(V.playing)return;e.muted=true;e.src=SIL;const p=e.play();
    if(p&&p.then)p.then(()=>{e.pause();e.muted=false;V.unlocked=true}).catch(()=>{e.muted=false});else{e.muted=false;V.unlocked=true}}catch(_){window.__hc&&__hc(_)}}
  ["touchend","click","keydown"].forEach(t=>document.addEventListener(t,unlock,{capture:true,passive:true}));
  const enabled=()=>{try{return !(typeof S!=="undefined"&&S&&S.vozNube===false)}catch(e){return true}};
  const inTutor=()=>{const h=document.getElementById("v89mz");return !!(h&&h.isConnected)};
  function want(u){const t=String(u&&u.text||"").trim();
    return t&&t.length<=700&&enabled()&&inTutor()&&Date.now()>V.off&&navigator.onLine!==false&&!!me()}
  const L2=u=>String(u&&u.lang||"").slice(0,2).toLowerCase()||(typeof S!=="undefined"&&S.lang)||"";
  function hash(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)+s.length.toString(36)}
  const CN="harf-voz-1";
  async function fromCache(k){try{if(!self.caches)return null;const c=await caches.open(CN);const r=await c.match(k);return r?await r.blob():null}catch(e){return null}}
  async function toCache(k,b){try{if(!self.caches)return;const c=await caches.open(CN);await c.put(k,new Response(b,{headers:{"Content-Type":"audio/wav"}}));
    const ks=await c.keys();if(ks.length>400)for(const x of ks.slice(0,ks.length-400))await c.delete(x)}catch(e){window.__hc&&__hc(e)}}
  function b2blob(b64){const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Blob([u],{type:"audio/wav"})}
  /* la promesa vive aunque se corte la reproducción: así la siguiente vez ya está guardada */
  /* v212 · algunos modelos de voz de Google leen en voz alta, en inglés, la instrucción que acompaña a la frase
     (una palabra de 1 s llegaba como audio de 10 a 15 s). Si el audio dura mucho más de lo que tarda en decirse
     el texto, no se usa: suena el audio grabado o la voz del celular en el idioma correcto. */
  /* v213: la voz en la nube ya se arregló de raíz (14 dic): se olvidan los rechazos anteriores para volver a pedirlos */
  try{localStorage.removeItem("harf-voz-rej")}catch(e){window.__hc&&__hc(e)}
  const RJK="harf-voz-rej2",rej=new Set((()=>{try{return JSON.parse(localStorage.getItem(RJK)||"[]")}catch(e){return []}})());
  const maxSec=(lang,text)=>{const n=String(text).replace(/[\s.,!?¿¡،؟。！？…"'«»“”\u064B-\u0652]/g,"").length;return 1.5+n*(lang==="zh"?.45:.14)};
  const secOf=b=>Math.max(0,((b&&b.size)||0)-44)/48000;
  const tooLong=(lang,text,b)=>secOf(b)>maxSec(lang,text);
  function reject(id,lang,text,b,from){rej.add(hash(id));
    /* si el modelo nuevo falla tres veces seguidas, la voz en la nube descansa una hora (no gasta cupo ni hace esperar) */
    if(from!=="cel"&&from!=="guardada"&&++V.badM>=3){V.off=Date.now()+60*60e3;V.badM=0}try{localStorage.setItem(RJK,JSON.stringify([...rej].slice(-600)))}catch(e){window.__hc&&__hc(e)}
    log("voz_nube",{ok:false,why:"largo",s:+secOf(b).toFixed(2),max:+maxSec(lang,text).toFixed(2),de:from,l:lang});return null}
  function getAudio(lang,text){
    const id=lang+"|"+text;if(rej.has(hash(id)))return Promise.resolve(null);if(V.mem.has(id))return V.mem.get(id);
    const k="https://harf.voz/"+lang+"/"+hash(text);
    const p=(async()=>{
      let b=await fromCache(k);if(b){if(tooLong(lang,text,b)){try{const c=await caches.open(CN);await c.delete(k)}catch(e){window.__hc&&__hc(e)}return reject(id,lang,text,b,"cel")}return URL.createObjectURL(b)}
      const m=me();if(!m)return null;const t0=Date.now();
      try{const r=await fetch(FN,{method:"POST",headers:{"Content-Type":"application/json",apikey:FNK},body:JSON.stringify({id:m.id,key:m.key,text,lang}),signal:TO(25000)});
        const d=await r.json().catch(()=>({}));
        if(!r.ok||!d.ok||!d.b64){const why=(d&&d.why)||String(r.status);
          if(/cupo|clave|sin_clave|datos/.test(why))V.off=Date.now()+30*60e3;else if(++V.fail>=2){V.off=Date.now()+10*60e3;V.fail=0}
          log("voz_nube",{ok:false,why:why.slice(0,20),m:String(d&&d.msg||"").slice(0,80)});return null}
        V.fail=0;b=b2blob(d.b64);if(tooLong(lang,text,b))return reject(id,lang,text,b,String(d.model||"").slice(0,30));if(d.model!=="guardada")V.badM=0;toCache(k,b);if(V.n++<3)log("voz_nube",{ok:true,ms:Date.now()-t0,s:d.sec||0,mo:String(d.model||"").slice(0,30)});
        return URL.createObjectURL(b)}
      catch(e){if(++V.fail>=2){V.off=Date.now()+10*60e3;V.fail=0}log("voz_nube",{ok:false,why:"red"});return null}
    })();
    V.mem.set(id,p);p.then(x=>{if(!x)V.mem.delete(id)});if(V.mem.size>120)V.mem.delete(V.mem.keys().next().value);
    return p}
  function toDevice(jobs){jobs.forEach(j=>(j.all||[j.u]).forEach(u=>{try{oSpeak(u)}catch(_){window.__hc&&__hc(_)}}))}
  async function run(){
    const job=V.q.shift();if(!job){V.playing=false;return}
    V.playing=true;const my=V.seq;
    const url=await Promise.race([job.p,new Promise(r=>setTimeout(()=>r(null),9000))]);
    if(my!==V.seq)return;
    if(!url){const rest=[job].concat(V.q);V.q=[];V.playing=false;toDevice(rest);return}
    const e=el();
    e.onended=()=>{if(my===V.seq)run()};
    e.onerror=()=>{if(my!==V.seq)return;const rest=[job].concat(V.q);V.q=[];V.playing=false;toDevice(rest)};
    try{window.H44&&H44.sess&&H44.sess("playback")}catch(_){window.__hc&&__hc(_)}
    e.muted=false;e.src=url;
    try{e.preservesPitch=true;e.webkitPreservesPitch=true}catch(_){window.__hc&&__hc(_)}
    const R=typeof RATE==="function"?RATE():1,slow=(+job.u.rate||1)<.75*R;
    e.playbackRate=Math.max(.5,Math.min(1.5,(slow?.78:1)*R));
    try{await e.play();V.unlocked=true}catch(x){if(my!==V.seq||(x&&x.name==="AbortError"))return;const rest=[job].concat(V.q);V.q=[];V.playing=false;toDevice(rest)}
  }
  /* una frase larga llega en varios pedazos seguidos: se juntan en una sola petición */
  let pend=[],pT=0;
  function flush(){pT=0;const g=pend;pend=[];if(!g.length)return;
    const t=g.map(u=>String(u.text).replace(/\s+/g," ").trim()).join(" ").slice(0,700);
    V.q.push({u:g[0],all:g,p:getAudio(L2(g[0]),t)});if(!V.playing)run()}
  SS.speak=function(u){
    if(!want(u))return oSpeak(u);
    pend.push(u);if(!pT)pT=setTimeout(flush,0);
  };
  SS.cancel=function(){V.seq++;V.q=[];pend=[];clearTimeout(pT);pT=0;V.playing=false;try{if(V.el&&!V.el.paused)V.el.pause()}catch(_){window.__hc&&__hc(_)}return oCancel()};
  window.H118={V,getAudio,want};
}catch(e){window.__hc&&__hc(e)}})();
