/* e19 · partes 14 y 15: sonidos propios hechos con Web Audio (sin pitidos de arcade), compresor, la voz baja
   los efectos −10 dB en 180 ms, 3 volúmenes en Ajustes, ambiente opcional por idioma (apagado), ondita de tinta
   al tocar y confeti solo al cerrar. Todo lo nuevo se mueve con transform y opacity. */
(function(){if(window.__e19)return;window.__e19=1;
const RM=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(_){return false}};
const V=k=>{const d={fxv:.8,vov:1,amv:.35};const x=S&&S[k];return typeof x==="number"&&x>=0&&x<=1?x:d[k]};
try{if(navigator.audioSession)navigator.audioSession.type="ambient"}catch(_){window.__hc&&__hc(_)}
let C=null,M=null,FXB=null,AMB=null,duckN=0,amb=null;
function ctx(){if(S.snd===false)return null;try{if(!C){C=(typeof FX!=="undefined"&&FX.ctx)||new (window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});if(typeof FX!=="undefined")FX.ctx=C}
    if(C.state==="suspended")C.resume();
    if(!M){M=C.createDynamicsCompressor();M.threshold.value=-18;M.knee.value=12;M.ratio.value=4;M.attack.value=.003;M.release.value=.18;M.connect(C.destination);
      FXB=C.createGain();FXB.gain.value=V("fxv");FXB.connect(M);AMB=C.createGain();AMB.gain.value=0;AMB.connect(M)}
    return C}catch(_){return null}}
const jit=()=>1+(Math.random()*2-1)*.025; /* ±2.5 % */
const PENTA=[1,9/8,5/4,3/2,5/3,2];
function sweep(f0,f1,ms,type,g,at){const c=ctx();if(!c)return;const t=(at||c.currentTime)+.002,d=ms/1000,o=c.createOscillator(),a=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.006);a.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(a);a.connect(FXB);o.start(t);o.stop(t+d+.02)}
let NB=null;function noiseBuf(c){if(NB)return NB;const n=c.sampleRate*.4,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return NB=b}
function burst(ms,f,q,g,type){const c=ctx();if(!c)return;const t=c.currentTime+.002,s=c.createBufferSource(),bq=c.createBiquadFilter(),a=c.createGain();
  s.buffer=noiseBuf(c);bq.type=type||"bandpass";bq.frequency.value=f*jit();bq.Q.value=q;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0001,t+ms/1000);
  s.connect(bq);bq.connect(a);a.connect(FXB);s.start(t,Math.random()*.2);s.stop(t+ms/1000+.02)}
let live=0;const slot=()=>{const n=Date.now();if(live>n)return false;return true};
const H=window.HarfSFX={
  ok(){const c=(typeof FX!=="undefined"&&FX.combo|0)||0,m=PENTA[Math.min(Math.max(c-1,0),PENTA.length-1)]*jit();sweep(520*m,660*m,150,"triangle",.07)},
  err(){const j=jit();sweep(190*j,145*j,165,"sine",.09)},
  stamp(){const j=jit();sweep(120*j,72*j,95,"triangle",.11);burst(60,900,.7,.05,"lowpass")},
  wood(){const j=jit();sweep(880*j,640*j,28,"triangle",.045);burst(22,2400,3,.03)},
  paper(){burst(140,3200,.6,.04);setTimeout(()=>burst(90,4200,.8,.025),60)}
};
const MAP={ok:"ok",match:"ok",combo:null,no:"err",lose:"err",tap:"wood",tile:"wood",undo:"wood",flip:"paper",open:"paper",win:"stamp",part:"stamp",finish:"stamp",say:null};
let lastN="",lastT=0;
if(typeof sfx==="function"){const _s=sfx;sfx=function(name){
  if(!(name in MAP))return _s.apply(this,arguments);
  try{const k=MAP[name];if(!k||S.snd===false)return;const t=Date.now();if(name===lastN&&t-lastT<90)return;lastN=name;lastT=t;
    if(typeof VIB==="object"&&typeof vib==="function"&&VIB[name]&&(name==="no"||name==="ok"||name==="tap"))try{vib(VIB[name])}catch(_){window.__hc&&__hc(_)}
    H[k]();if(typeof FX!=="undefined")FX.last=t}catch(_){window.__hc&&__hc(_)}}}
if(typeof blip==="function")blip=function(ok){sfx(ok?"ok":"no")};
/* desbloquear el audio con el primer toque (Safari) */
const unlock=()=>{const c=ctx();if(c){try{const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0)}catch(_){window.__hc&&__hc(_)}}
  document.removeEventListener("pointerdown",unlock,true);document.removeEventListener("keydown",unlock,true)};
document.addEventListener("pointerdown",unlock,true);document.addEventListener("keydown",unlock,true);
/* la voz baja efectos y ambiente −10 dB en 180 ms */
function duck(on){if(!C||!FXB)return;duckN=Math.max(0,duckN+(on?1:-1));const t=C.currentTime,k=duckN?Math.pow(10,-10/20):1;
  [[FXB,V("fxv")],[AMB,amb?V("amv"):0]].forEach(([g,base])=>{try{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(base*k,t+.18)}catch(_){window.__hc&&__hc(_)}})}
try{const P=HTMLMediaElement.prototype,_p=P.play;P.play=function(){try{if(!(this.dataset&&this.dataset.amb)){this.volume=V("vov");if(!this.__e19){this.__e19=1;
      const off=()=>{if(this.__dk){this.__dk=0;duck(false)}};this.addEventListener("ended",off);this.addEventListener("pause",off);this.addEventListener("error",off)}
    if(!this.__dk){this.__dk=1;duck(true)}}}catch(_){window.__hc&&__hc(_)}return _p.apply(this,arguments)}}catch(_){window.__hc&&__hc(_)}
try{if(window.speechSynthesis){const ss=window.speechSynthesis,_sp=ss.speak.bind(ss);ss.speak=function(u){try{u.volume=V("vov");duck(true);let d=0;const off=()=>{if(!d){d=1;duck(false)}};
    u.addEventListener("end",off);u.addEventListener("error",off);setTimeout(off,15000)}catch(_){window.__hc&&__hc(_)}return _sp(u)}}}catch(_){window.__hc&&__hc(_)}
/* ambiente por idioma: ruido suave hecho en el momento (no se descarga nada), apagado si no lo prendes */
const TINT={tr:[520,.07],ar:[380,.05],zh:[760,.09],fr:[600,.06],en:[480,.06]};
function ambOn(){const c=ctx();if(!c||amb)return;const L=TINT[S.lang]||[500,.06],n=c.sampleRate*4,b=c.createBuffer(2,n,c.sampleRate);
  for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let last=0;for(let i=0;i<n;i++){last=(last+.02*(Math.random()*2-1))/1.02;d[i]=last*3.2}}
  const s=c.createBufferSource(),lp=c.createBiquadFilter(),lfo=c.createOscillator(),lg=c.createGain();s.buffer=b;s.loop=true;lp.type="lowpass";lp.frequency.value=L[0];
  lfo.frequency.value=L[1];lg.gain.value=L[0]*.35;lfo.connect(lg);lg.connect(lp.frequency);s.connect(lp);lp.connect(AMB);s.start();lfo.start();amb={s,lfo,l:S.lang};
  AMB.gain.setTargetAtTime(V("amv")*(duckN?.316:1),c.currentTime,.4)}
function ambOff(){if(!amb||!C)return;const a=amb;amb=null;try{AMB.gain.setTargetAtTime(0,C.currentTime,.3);setTimeout(()=>{try{a.s.stop();a.lfo.stop()}catch(_){window.__hc&&__hc(_)}},1200)}catch(_){window.__hc&&__hc(_)}}
function ambSync(){try{if(S.amb===true&&S.snd!==false&&document.visibilityState!=="hidden"){if(amb&&amb.l!==S.lang)ambOff();if(!amb&&C)ambOn()}else ambOff()}catch(_){window.__hc&&__hc(_)}}
document.addEventListener("visibilitychange",ambSync);document.addEventListener("pointerdown",()=>setTimeout(ambSync,50),true);
/* Ajustes: tres volúmenes y el ambiente */
if(typeof sheetHtml==="function"){const _sh=sheetHtml;sheetHtml=function(){let h=_sh.apply(this,arguments);try{if(typeof sheet==="undefined"||sheet!=="settings")return h;
  const row=(k,t)=>`<label class="e19-r"><span>${t}</span><input type="range" min="0" max="100" step="5" value="${Math.round(V(k)*100)}" data-e19="${k}" aria-label="${t}"></label>`;
  const box=`<p class="sgh">Sonido</p><div class="sbox e19-box">${row("fxv","Efectos")}${row("vov","Voces")}${row("amv","Ambiente")}
    <button class="toggle" data-e19t="amb" aria-pressed="${S.amb===true}" style="width:100%">Ambiente del idioma<span class="sw"></span></button>
    <p class="sfoot">El ambiente es un ruido suave hecho en el celular, distinto en cada idioma. En iPhone el volumen de las voces lo manda el botón del teléfono.</p></div>`;
  const anc='<p class="sgh">Modo de práctica</p>';if(h.indexOf(anc)>=0)h=h.replace(anc,box+anc)}catch(_){window.__hc&&__hc(_)}return h}}
document.addEventListener("input",e=>{const t=e.target;if(!t||!t.dataset||!t.dataset.e19)return;const k=t.dataset.e19,v=Math.max(0,Math.min(1,(+t.value||0)/100));S[k]=v;
  try{if(C&&k==="fxv")FXB.gain.setTargetAtTime(v,C.currentTime,.05);if(C&&k==="amv"&&amb)AMB.gain.setTargetAtTime(v,C.currentTime,.05)}catch(_){window.__hc&&__hc(_)}
  clearTimeout(t.__sv);t.__sv=setTimeout(()=>{try{save()}catch(_){window.__hc&&__hc(_)}if(k==="fxv")try{H.ok()}catch(_){window.__hc&&__hc(_)}},250)});
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-e19t]");if(!b)return;S.amb=!(S.amb===true);try{save()}catch(_){window.__hc&&__hc(_)}ctx();ambSync();try{render()}catch(_){window.__hc&&__hc(_)}});
/* ondita de tinta al tocar (solo transform y opacity) */
document.addEventListener("pointerdown",e=>{try{if(RM())return;const b=e.target.closest&&e.target.closest("button,.btn,[role=button]");if(!b||b.disabled)return;
  const r=b.getBoundingClientRect();if(!r.width||r.width>900)return;const d=Math.max(r.width,r.height)*2,i=document.createElement("i");i.className="e19-ink";
  i.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
  const cs=getComputedStyle(b);if(cs.position==="static")b.style.position="relative";if(cs.overflow!=="hidden")b.classList.add("e19-clip");
  b.appendChild(i);setTimeout(()=>i.remove(),520)}catch(_){window.__hc&&__hc(_)}},{passive:true});
/* confeti solo al cerrar algo (fin de lección, de juego o de unidad), nunca a media lección */
if(typeof window.confetti==="function"){const _c=window.confetti;let lastC=0;const c=function(o){try{if(RM())return null;
    if(typeof lesson!=="undefined"&&lesson&&lesson.steps){const st=lesson.steps[lesson.i];if(st&&!/^(wrap|finish|end|exam)/.test(st.k))return null}
    const n=Date.now();if(n-lastC<2500)return null;lastC=n;return _c(o)}catch(_){return null}};
  Object.keys(_c).forEach(k=>{c[k]=_c[k]});window.confetti=c}
window.E19={ctx,duck,ambSync,H};
})();
