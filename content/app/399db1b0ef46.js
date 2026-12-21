/* v76 · trazos de chino con Hanzi Writer · etiquetas sueltas · racha en la barra · animaciones en ejercicios y juegos
   Librerías: @formkit/auto-animate (MIT) y anime.js (MIT), empaquetadas en V76L. */
(function(){
const RM=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(_){return false}};
const L76=window.V76L||{};

/* ---------- 1 · Ver trazos (Hanzi Writer) ---------- */
let hzSlow=null,hzMode="anim",hzText="";
function hzSpeed(){if(hzSlow===null){try{hzSlow=typeof RATE==="function"&&RATE()<.95}catch(_){hzSlow=false}}return hzSlow}
function hzOpen76(text,mode){const box=document.getElementById("hzbox");if(!box||typeof hzChars!=="function")return;const chars=hzChars(text);if(!chars.length)return;
  hzMode=mode;hzText=text;box.hidden=false;
  box.innerHTML=`<div class="hzrow">${chars.map((c,i)=>`<div class="hzc" id="hz${i}" style="width:140px;height:140px"></div>`).join("")}</div>
    <p class="hzmsg" id="hzmsg">${mode==="quiz"?"Dibuja cada trazo con el dedo, en orden.":"Así se escribe, trazo por trazo. El radical va en morado."}</p>
    <div class="hz76">${mode==="quiz"?`<button class="hz76b" data-hz76="again">Empezar de nuevo</button>`:`<button class="hz76b" data-hz76="replay"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>Repetir</button><button class="hz76b" data-hz76="slow" aria-pressed="${hzSpeed()}">Lento</button>`}</div>`;
  hzLoad().then(D=>{const msg=document.getElementById("hzmsg");if(!D){if(msg)msg.textContent="No se pudieron cargar los trazos.";return}
    let tries=0;const start=()=>{if(!box.isConnected)return;if(!box.offsetWidth&&tries++<40)return requestAnimationFrame(start);
      HZ.writers=[];const slow=hzSpeed();
      const run=i=>{if(i>=chars.length){if(mode==="quiz"){const m=document.getElementById("hzmsg");if(m)m.textContent="Completo. Lo escribiste bien.";if(typeof sfx==="function")sfx("combo")}return}
        const el=document.getElementById("hz"+i);if(!el||!D[chars[i]])return run(i+1);el.innerHTML="";
        const w=HanziWriter.create(el,chars[i],{width:140,height:140,padding:6,showOutline:true,strokeAnimationSpeed:slow?.5:1.1,delayBetweenStrokes:slow?450:180,
          strokeColor:"#1D1A17",radicalColor:"#8B5CF6",outlineColor:"#E7DED2",drawingColor:"#2F6CC4",highlightColor:"#22A06B",charDataLoader:(c,ok)=>ok(D[c]),showCharacter:mode!=="quiz"});
        HZ.writers.push(w);
        if(mode==="quiz")w.quiz({onComplete:()=>{if(typeof sfx==="function")sfx("ok");run(i+1)},onMistake:()=>{if(typeof sfx==="function")sfx("undo")}});
        else w.animateCharacter({onComplete:()=>setTimeout(()=>run(i+1),250)})};
      run(0)};
    requestAnimationFrame(start)})}
try{if(typeof hzOpen==="function")hzOpen=hzOpen76}catch(_){window.__hc&&__hc(_)}
window.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-hz76]");if(b){e.preventDefault();e.stopPropagation();const a=b.dataset.hz76;
    if(a==="slow"){hzSlow=!hzSpeed();b.setAttribute("aria-pressed",hzSlow)}hzOpen76(hzText,hzMode);return}
  const z=e.target.closest&&e.target.closest("button[data-hz]");if(z){e.preventDefault();e.stopPropagation();hzOpen76(z.dataset.hzt,z.dataset.hz)}},true);

/* ---------- 2 · etiquetas <b>, <i>, <strong>, <em> que llegan como texto ---------- */
const TAG=/<\/?(b|i|strong|em)>/i,SKIP=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","CODE","PRE"]);
function fixText(t){const parts=t.nodeValue.split(/(<\/?(?:b|i|strong|em)>)/i);const frag=document.createDocumentFragment();const st=[frag];
  for(const p of parts){if(!p)continue;const m=p.match(/^<(\/?)(b|i|strong|em)>$/i);
    if(m){if(m[1]){if(st.length>1)st.pop()}else{const el=document.createElement(m[2].toLowerCase());st[st.length-1].appendChild(el);st.push(el)}}
    else st[st.length-1].appendChild(document.createTextNode(p))}
  t.parentNode.replaceChild(frag,t)}
function fixTags(root){if(!root||!root.textContent||root.textContent.indexOf("<")<0)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode&&!SKIP.has(n.parentNode.nodeName)&&TAG.test(n.nodeValue)?1:3});
  const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(fixText)}

/* ---------- 3 · racha como píldora dentro de la barra de la lección ---------- */
function combo(){const h=document.querySelector(".lesson .lhead");if(!h)return;let p=h.querySelector(".v76-combo");const n=(typeof FX!=="undefined"&&FX.combo)|0;
  if(!lesson||n<3){if(p)p.remove();return}
  if(!p){p=document.createElement("span");p.className="v76-combo";const bar=h.querySelector(".segbar");(bar||h.firstChild).after(p)}
  const t=`${n} seguidas`;if(p.dataset.n!==String(n)){p.dataset.n=n;p.innerHTML=`<i aria-hidden="true"></i>${t}`;p.setAttribute("aria-label",t);if(!RM()){p.classList.remove("pop");void p.offsetWidth;p.classList.add("pop")}}}

/* ---------- 4 · animaciones ---------- */
/* fichas de «Arma la frase» y «Deletrea»: se deslizan a su lugar (FLIP, la técnica de auto-animate; aquí la vista se redibuja entera) */
const TOKS=".lesson .answer .tok, .lesson .bank .tok:not(.used), .lesson .sptiles .tok:not(.used), .lesson .match .opt";
function snap(){const M=new Map(),cnt={};document.querySelectorAll(TOKS).forEach(el=>{const k=(el.dataset.m?"m"+el.dataset.m:"t"+el.textContent.trim());cnt[k]=(cnt[k]||0)+1;M.set(k+"#"+cnt[k],el.getBoundingClientRect())});return M}
function flip(M){if(RM()||!M||!M.size)return;const cnt={};document.querySelectorAll(TOKS).forEach(el=>{const k0=(el.dataset.m?"m"+el.dataset.m:"t"+el.textContent.trim());cnt[k0]=(cnt[k0]||0)+1;const k=k0+"#"+cnt[k0];
  const r=el.getBoundingClientRect(),o=M.get(k);
  if(o){const dx=o.left-r.left,dy=o.top-r.top;if(Math.abs(dx)>1||Math.abs(dy)>1)el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}],{duration:280,easing:"cubic-bezier(.2,.8,.2,1)"})}
  else if(!el.dataset.m)el.animate([{transform:"scale(.6)",opacity:0},{transform:"none",opacity:1}],{duration:220,easing:"cubic-bezier(.3,1.4,.5,1)"})})}
let stepKey=null,lastAns=null;
function lessonFx(){if(!lesson||tab!=="path")return;const st=document.querySelector(".lesson .stage");if(!st)return;
  const k=(lesson.part||0)+":"+lesson.i;if(k!==stepKey){const first=stepKey===null;stepKey=k;if(!first&&!RM()){st.classList.remove("v76-in");void st.offsetWidth;st.classList.add("v76-in")}}
  const a=lesson.ans;if(a&&a!==lastAns){lastAns=a;const s=lesson.steps[lesson.i]||{};const box=document.querySelector(".lesson .answer, .lesson .sptiles");
    if(box&&["order","listen","spell"].includes(s.k)&&!RM()){box.classList.remove("v76-good","v76-bad");void box.offsetWidth;box.classList.add(a.ok?"v76-good":"v76-bad")}}
  else if(!a)lastAns=null}
/* juegos: Memorama (CSS 3D), Contrarreloj (salida de tarjeta), Sopa y Crucigrama (ola de letras) */
window.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest('[data-gm="tf"]');if(!b||RM())return;const c=document.querySelector(".gm-tfc");if(!c)return;
  const r=c.getBoundingClientRect(),cl=c.cloneNode(true),right=b.dataset.v==="1";cl.classList.remove("in","good","bad");cl.classList.add("v76-ghost");
  Object.assign(cl.style,{position:"fixed",left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px",margin:0,zIndex:600,pointerEvents:"none"});document.body.appendChild(cl);
  c.style.setProperty("--v76x",right?"-46px":"46px");
  setTimeout(()=>{if(c.classList.contains("good"))cl.classList.add("good");if(c.classList.contains("bad"))cl.classList.add("bad")},0);
  cl.animate([{transform:"none",opacity:1},{transform:`translateX(${right?130:-130}%) rotate(${right?14:-14}deg)`,opacity:0}],{duration:340,easing:"cubic-bezier(.4,0,.7,.2)"}).onfinish=()=>cl.remove()},true);
const seenOk=new WeakSet();let pend=[],raf=0;
function wave(els,big){if(RM()||!els.length||!L76.animate)return;try{L76.animate(els,{scale:[{to:big?1.18:1.32,duration:170},{to:1,duration:260}],delay:L76.stagger(big?28:70),ease:"outQuad"})}catch(_){window.__hc&&__hc(_)}}
function gameFx(){const groups={};pend.forEach(el=>{const g=el.closest(".gm-ws,.gm-cw");if(!g)return;(groups[g.className]=groups[g.className]||{g,els:[]}).els.push(el)});pend=[];raf=0;
  Object.values(groups).forEach(({g,els})=>{wave(els);const host=g.closest(".gm-play,.gm,body")||document;const cl=[...document.querySelectorAll(".gm-cl")];
    if(cl.length&&cl.every(x=>x.classList.contains("done")))setTimeout(()=>wave([...g.querySelectorAll(".gm-wc,.gm-cc")],true),450)})}
function autoAni(){if(!L76.autoAnimate||RM())return;document.querySelectorAll(".gm-clues,.gm-bank").forEach(el=>{if(!el.dataset.aa76){el.dataset.aa76=1;try{L76.autoAnimate(el,{duration:220})}catch(_){window.__hc&&__hc(_)}}})}

/* ---------- observador único ---------- */
let fr=0;
const mo=new MutationObserver(ms=>{for(const m of ms){
    if(m.type==="attributes"){const el=m.target;if(el.classList&&(el.classList.contains("gm-wc")&&el.classList.contains("fd")||el.classList.contains("gm-cc")&&el.classList.contains("ok"))&&!seenOk.has(el)){seenOk.add(el);pend.push(el)}}
    else if(m.addedNodes.length){for(const n of m.addedNodes){if(n.nodeType===1&&n.classList.contains("fxfloat")&&n.classList.contains("combo")&&document.querySelector(".lesson .lhead"))n.remove()}}}
  if(pend.length&&!raf)raf=requestAnimationFrame(gameFx);
  if(!fr)fr=requestAnimationFrame(()=>{fr=0;try{["#view","#sheet","#asst",".gm"].forEach(s=>document.querySelectorAll(s).forEach(fixTags));autoAni()}catch(_){window.__hc&&__hc(_)}})});
mo.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});

if(typeof render==="function"){const _r=render;render=function(){let M=null;try{if(lesson&&tab==="path")M=snap()}catch(_){window.__hc&&__hc(_)}
  const r=_r.apply(this,arguments);
  try{flip(M);lessonFx();combo()}catch(e){console.warn("v76",e)}return r}}

/* el paquete grande de audio del idioma se baja en segundo plano: así suena al primer toque en Biblioteca y Práctica */
const warm=()=>{try{const c=navigator.connection;if(c&&c.saveData)return;if(typeof audBundle==="function"&&S.lang)audBundle(S.lang,"g")}catch(_){window.__hc&&__hc(_)}};
setTimeout(()=>{(window.requestIdleCallback||setTimeout)(warm,{timeout:4000})},6000);
})();
/* francés: las unidades de vocabulario extra comparten paquete de audio (k16, k20…) */
(function(){if(typeof audPreload!=="function")return;const _p=audPreload;audPreload=function(l,u){const r=_p.apply(this,arguments);try{if(l==="fr"&&u!=null&&+u>=16)audBundle("fr","k"+(16+Math.floor((+u-16)/4)*4))}catch(_){window.__hc&&__hc(_)}return r}})();
