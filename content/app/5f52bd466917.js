/* ===== v70 · Fase 2: física táctil, sonidos de interfaz (websfx), confeti, combo, protector de racha, voz ===== */
(function(){
const RM=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 1 · física táctil: marca todo lo que tiene sombra dura ---------- */
const HARD=/(\d+(\.\d+)?)px (\d+(\.\d+)?)px 0px/;
function markTact(root){(root||document).querySelectorAll("button,a.btn,.rdcard,[role=button],[data-act],[data-h48],[data-h60],[data-gm],[data-story],[data-v58]").forEach(el=>{
  if(el.dataset.t70)return;el.dataset.t70=1;const bs=getComputedStyle(el).boxShadow;if(bs&&bs!=="none"&&HARD.test(bs))el.classList.add("tact")})}
let mq=0;const mark=()=>{if(mq)return;mq=requestAnimationFrame(()=>{mq=0;try{markTact()}catch(_){window.__hc&&__hc(_)}})};
new MutationObserver(mark).observe(document.documentElement,{childList:true,subtree:true});mark();
/* en iPhone :active no siempre pinta: se simula con una clase mientras el dedo está encima */
document.addEventListener("touchstart",e=>{const t=e.target.closest&&e.target.closest(".tact");if(t){t.classList.add("pressed");setTimeout(()=>t.classList.remove("pressed"),180)}},{passive:true});

/* ---------- 2 · barra de avance: anima desde donde iba ---------- */
let lastW=[];
function animBar(){const bars=[...document.querySelectorAll(".lhead .segbar i")];if(!bars.length){lastW=[];return}
  const tgt=bars.map(b=>b.style.width);if(lastW.length===bars.length&&!RM()){bars.forEach((b,k)=>{b.style.transition="none";b.style.width=lastW[k]});void document.body.offsetWidth;bars.forEach((b,k)=>{b.style.transition="";b.style.width=tgt[k]})}lastW=tgt}

/* ---------- 3 · sonidos de interfaz con websfx ---------- */
const UI=()=>S.uisfx!==false&&S.snd!==false&&!!window.websfx;
const vol=()=>S.sv==="lo"?.25:.5;
function ui(name,opt){try{if(UI()&&websfx[name])websfx[name](Object.assign({volume:vol()},opt||{}))}catch(_){window.__hc&&__hc(_)}}
window.H70={ui};
if(typeof sfx==="function"){const _s=sfx;sfx=function(name){
  if(UI()){const c=(typeof FX!=="undefined"&&FX.combo)|0;
    if(name==="ok"){ui("success",{pitch:1+Math.min(c,10)*.035});return}
    if(name==="no"||name==="lose"){ui("error");return}
    if(name==="tap"||name==="tile"){ui("select");return}
    if(name==="undo"){ui("deselect");return}
    if(name==="open"){ui("open");return}}
  return _s.apply(this,arguments)}}
/* clic suave en botones (no en opciones, que ya suenan con «select») */
document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest("button,.rdcard,[role=button]");if(!b||b.disabled)return;const d=b.dataset;
  if(d.opt!==undefined||d.dopt!==undefined||d.m!==undefined||d.bank!==undefined||d.pick!==undefined||d.sp!==undefined)return;ui("click",{volume:vol()*.6})},true);

/* ajuste «Sonidos de interfaz» */
if(typeof renderSheet==="function"){const _rs=renderSheet;renderSheet=function(){const r=_rs.apply(this,arguments);try{if(sheet!=="settings")return r;const sb=document.querySelector('#sheet [data-act="snd"]');
  if(sb&&!document.querySelector('#sheet [data-v70="ui"]'))sb.insertAdjacentHTML("afterend",`<button class="toggle" data-v70="ui" aria-pressed="${S.uisfx!==false}" style="width:100%">Sonidos de interfaz<span class="sw"></span></button>`)}catch(_){window.__hc&&__hc(_)}return r}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest('[data-v70="ui"]');if(!b)return;e.preventDefault();e.stopPropagation();S.uisfx=S.uisfx===false;save();b.setAttribute("aria-pressed",S.uisfx!==false);if(S.uisfx!==false)ui("select")},true);

/* ---------- 4 · confeti con respeto a «reducir movimiento» ---------- */
if(typeof window.confetti==="function"&&!window.confetti._v70){const _c=window.confetti;const c=function(o){return _c(Object.assign({disableForReducedMotion:true,zIndex:99999},o||{}))};c._v70=1;c.reset=_c.reset;c.create=_c.create;window.confetti=c}
function burst(big){try{if(typeof window.confetti!=="function")return;const col=["#FFC53D","#2457D6","#F76B15","#1F9D63","#7C6CF2","#FFFDF8"];
  confetti({particleCount:big?140:90,spread:big?100:75,origin:{y:.65},colors:col});if(big)setTimeout(()=>confetti({particleCount:70,angle:60,spread:60,origin:{x:0,y:.7},colors:col}),180),setTimeout(()=>confetti({particleCount:70,angle:120,spread:60,origin:{x:1,y:.7},colors:col}),260)}catch(_){window.__hc&&__hc(_)}}
window.H70.burst=burst;

/* ---------- 5 · unidad terminada: confeti y protector de racha (+1, máximo 2) ---------- */
if(S.frz70==null){S.frz70=1;if((S.frz|0)<1)S.frz=1;try{save()}catch(_){window.__hc&&__hc(_)}}
if(typeof commit==="function"){const _cm=commit;commit=function(score,ok){const les=lesson,l=S.lang;
  const was=les&&!les.syn&&!les.review&&!les.warm&&les.u!=null&&!!(prog(l)[les.u]&&prog(l)[les.u].done);
  const r=_cm.apply(this,arguments);
  try{if(les&&!les.syn&&!les.review&&!les.warm&&!les.exam&&les.u!=null&&!was&&prog(l)[les.u]&&prog(l)[les.u].done){
      les._v70unit=1;if((S.frz|0)<2){S.frz=(S.frz|0)+1;les._v70frz=1}save()}
    if(les&&les.exam&&score>=.8)les._v70unit=1;
    if(les&&les.verdict&&les.verdict.pass&&les.part!=null)les._v70part=1}catch(_){window.__hc&&__hc(_)}
  return r}}

/* ---------- 6 · después de pintar: barra, sacudida, confeti, racha en el encabezado ---------- */
let shook=null,partied=null;
if(typeof render==="function"){const _r=render;render=function(){const r=_r.apply(this,arguments);try{
  animBar();
  if(lesson&&lesson.ans&&lesson.ans!==shook){shook=lesson.ans;if(!lesson.ans.ok&&!RM()){const c=document.querySelector(".h60-abub,.stage .card,.stage .q,.stage .opts");if(c){c.classList.remove("v70-shake");void c.offsetWidth;c.classList.add("v70-shake")}}}
  if(lesson&&lesson.steps[lesson.i]&&lesson.steps[lesson.i].k==="wrap"&&partied!==lesson){partied=lesson;
    if(lesson._v70unit){setTimeout(()=>burst(true),250);if(lesson._v70frz)setTimeout(()=>{try{toast("Ganaste un protector de racha · tienes "+S.frz+" de 2")}catch(_){window.__hc&&__hc(_)}},900)}}
  /* racha que sube: confeti una vez al día */
  const st=S.streak|0;if(S.stk70==null)S.stk70=st;if(st>S.stk70&&!lesson){S.stk70=st;save();if(!(window.__hq&&Date.now()-window.__hq<5000))setTimeout(()=>burst(false),300)}else if(st<S.stk70){S.stk70=st;save()}
  frzChip()}catch(_){window.__hc&&__hc(_)}return r}}
const SH='<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#7FB2FF" stroke="#1C2033" stroke-width="2.2"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="#1C2033" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function frzChip(){const s=document.getElementById("streak");if(!s)return;let c=document.getElementById("v70frz");const n=S.frz|0;
  if(!c){c=document.createElement("button");c.id="v70frz";c.className="v70-frz";c.type="button";s.after(c);
    c.addEventListener("click",()=>{try{toast(n?`Tienes ${S.frz|0} de 2 protectores: si un día no practicas, se usa uno y tu racha sigue.`:"Sin protectores. Termina una unidad para ganar uno (máximo 2).")}catch(_){window.__hc&&__hc(_)}})}
  c.className="v70-frz"+(n?"":" zero");c.innerHTML=SH+"<span>"+n+"</span>";c.setAttribute("aria-label",`Protectores de racha: ${n} de 2`)}

/* ---------- 7 · Probar voz: aviso claro si no hay voz para el idioma ---------- */
function hasVoice(cb){try{if(!("speechSynthesis" in window))return cb(false,true);const pre=(L().tts||"").slice(0,2).toLowerCase();
  const chk=()=>speechSynthesis.getVoices().some(v=>(v.lang||"").toLowerCase().replace("_","-").startsWith(pre));
  const vs=speechSynthesis.getVoices();if(vs.length)return cb(chk());let done=0;const f=()=>{if(done)return;done=1;cb(chk())};speechSynthesis.addEventListener("voiceschanged",f,{once:true});setTimeout(f,350)}catch(_){cb(true)}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest('[data-act="vtest"]');if(!b)return;
  hasVoice((ok,none)=>{if(ok)return;const nm=HARF[S.lang].name.toLowerCase();
    let p=b.parentElement.querySelector(".v70-vmsg");if(!p){p=document.createElement("p");p.className="sfoot v70-vmsg";b.after(p)}
    p.innerHTML=none?`Este navegador no tiene voz del sistema. Las lecciones usan audio grabado, así que igual oyes todo.`:`Tu dispositivo no tiene voz de <b>${nm}</b> instalada. Las lecciones usan audio grabado, así que igual oyes todo. Para instalarla en iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → ${HARF[S.lang].name}.`})},true);
})();
