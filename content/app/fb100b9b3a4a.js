/* ===== v73 · personajes vivos: lip-sync con los audios grabados, toque elástico, cuarto con día y noche ===== */
(function(){
const RM=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 1 · lip-sync ----------
   Se decodifica el mp3 que va a sonar (sin tocar el <audio>) y se saca su envolvente de volumen: 60 muestras por segundo.
   Mientras suena, la boca sigue esa envolvente con el tiempo real del audio. Así el audio nunca se desvía por Web Audio
   (en iPhone eso puede dejarlo mudo); si la decodificación falla, la boca usa la animación de habla de siempre. */
const FPS=60,ENV=new Map(),MAX=60;let actx=null,cur=null;
function ctx(){if(!actx){const C=window.AudioContext||window.webkitAudioContext;if(C)actx=new C()}return actx}
function b64(u){const i=u.indexOf(",");const bin=atob(u.slice(i+1));const a=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)a[k]=bin.charCodeAt(k);return a.buffer}
function key(src){return src.length+":"+src.slice(-48)}
function envelope(src){const k=key(src);if(ENV.has(k))return ENV.get(k);
  const p=(async()=>{const c=ctx();if(!c)throw 0;let buf;
    if(src.startsWith("data:"))buf=b64(src);else{const r=await fetch(src);buf=await r.arrayBuffer()}
    const ab=await new Promise((res,rej)=>{try{const q=c.decodeAudioData(buf,res,rej);if(q&&q.then)q.then(res,rej)}catch(e){rej(e)}});
    const d=ab.getChannelData(0),step=Math.max(1,Math.floor(ab.sampleRate/FPS)),n=Math.ceil(d.length/step),out=new Float32Array(n);let mx=1e-4;
    for(let i=0;i<n;i++){let s=0;const a=i*step,b=Math.min(d.length,a+step);for(let j=a;j<b;j+=2)s+=d[j]*d[j];const v=Math.sqrt(s/Math.max(1,(b-a)/2));out[i]=v;if(v>mx)mx=v}
    for(let i=0;i<n;i++)out[i]=Math.min(1,out[i]/(mx*.85));return out})();
  p.catch(()=>{});ENV.set(k,p);if(ENV.size>MAX)ENV.delete(ENV.keys().next().value);return p}
const voice=el=>{const s=el&&(el.currentSrc||el.src)||"";return /^data:audio\/(mpeg|mp3)/.test(s)||/\.mp3(\?|$)/.test(s)};
const _play=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){try{if(voice(this)&&!this._u){const el=this,src=el.currentSrc||el.src;cur={el,env:null};envelope(src).then(e=>{if(cur&&cur.el===el)cur.env=e}).catch(()=>{})}}catch(_){window.__hc&&__hc(_)}return _play.apply(this,arguments)};
function active(){if(cur&&cur.el&&!cur.el.paused&&!cur.el.ended)return true;try{return !!(window.speechSynthesis&&speechSynthesis.speaking)}catch(_){return false}}
let sm=0;
function level(){if(!(cur&&cur.el&&!cur.el.paused&&!cur.el.ended))return -1;if(!cur.env)return -1;const i=Math.floor(cur.el.currentTime*FPS);const v=cur.env[Math.min(cur.env.length-1,Math.max(0,i))]||0;sm=sm+(v-sm)*.55;return sm}
window.H73={active,level};
/* sin animador (mascota animada apagada): la boca cambia directo */
const MO=["smile","o","open","big"];
function staticLips(){if(S.mzt!==false&&window.H49)return;const on=active(),lv=level();
  document.querySelectorAll(".h60-mz svg.mz,.h60-amz svg.mz").forEach(svg=>{const k=!on?"smile":lv<0?MO[(Math.floor(performance.now()/110)%4)]:lv>.62?"big":lv>.38?"open":lv>.16?"o":"smile";
    if(svg._m73===k)return;svg._m73=k;svg.querySelectorAll(".mz-mouth > [class^='mz-m-']").forEach(e=>e.setAttribute("opacity",e.getAttribute("class")==="mz-m-"+k?1:0))})}
(function loop(){try{staticLips()}catch(_){window.__hc&&__hc(_)}requestAnimationFrame(loop)})();

/* ---------- 2 · tocar al compañero: rebote elástico, guiño, sonido y frase ---------- */
const FACTS={
 tr:["El turco se escribe con letras latinas desde 1928.","«Çay» (té) es la palabra más dicha en una casa turca. ¿Un vasito?","En turco la ı sin punto y la i con punto son letras distintas.","Estambul está en dos continentes a la vez: Europa y Asia."],
 ar:["El árabe se lee de derecha a izquierda, pero los números van de izquierda a derecha.","Casi todas las palabras árabes salen de una raíz de 3 letras.","«Álgebra», «azúcar» y «almohada» vienen del árabe.","El árabe tiene 28 letras y casi nunca escribe las vocales cortas."],
 en:["En inglés, «I» (yo) siempre va con mayúscula.","«Set» es una de las palabras con más significados del inglés.","El inglés no tiene academia que lo regule.","«Goodbye» viene de «God be with you»."],
 zh:["En chino, «mā», «má», «mǎ» y «mà» son palabras distintas por el tono.","Con unos 1000 caracteres entiendes casi todo un periódico chino.","El chino no conjuga verbos: el tiempo lo dicen otras palabras.","«你好» (nǐ hǎo) significa literalmente «tú bien»."],
 fr:["En francés muchas letras finales no suenan: «petit» se dice pe-tí.","El francés y el español comparten miles de palabras.","«Rendez-vous» y «menú» llegaron al español desde el francés.","En Quebec dicen «bonjour» también para despedirse."]};
const HI=["¡Jajaja, me haces cosquillas!","¡Otra vez, otra vez!","¿Seguimos aprendiendo?","¡Eso me gustó!"];
let fi=0;
function say(text){const b=document.querySelector(".h60-bub");if(!b)return;const nm=b.querySelector("b");b.innerHTML=(nm?nm.outerHTML:"")+esc(text);b.classList.remove("v73-pop");void b.offsetWidth;b.classList.add("v73-pop")}
function wink(svg){if(!svg)return;const g=svg.querySelector(".mz-eyeR");if(!g)return;const NS="http://www.w3.org/2000/svg";const p=document.createElementNS(NS,"path");p.setAttribute("d","M119 101q11 9 22 0");p.setAttribute("stroke","#1A120F");p.setAttribute("stroke-width","4.4");p.setAttribute("fill","none");p.setAttribute("stroke-linecap","round");p.setAttribute("class","v73-wink");
  const eyes=svg.querySelector(".mz-eyes");(eyes||svg).appendChild(p);g.style.opacity="0";setTimeout(()=>{g.style.opacity="";p.remove()},520)}
function poke(host){const svg=host.querySelector("svg.mz");if(!RM()){host.classList.remove("v73-sq");void host.offsetWidth;host.classList.add("v73-sq")}
  wink(svg);try{window.H70&&H70.ui("reaction",{pitch:1.1+Math.random()*.25})}catch(_){window.__hc&&__hc(_)}
  if(svg){svg.dataset.rx="ok";svg.dataset.rxt=performance.now()}
  const L=FACTS[S.lang]||FACTS.en,n=fi++;say(n%2?L[(n>>1)%L.length]:HI[(n>>1)%HI.length])}
window.addEventListener("click",e=>{const h=e.target.closest&&e.target.closest(".h60-mz");if(!h)return;e.preventDefault();e.stopPropagation();poke(h)},true);

/* ---------- 3 · cuarto: día, atardecer y noche + objetos que se tocan ---------- */
function tod(){const h=new Date().getHours();return h>=7&&h<17?"day":h>=17&&h<20?"dusk":h>=5&&h<7?"dawn":"night"}
function room(){const r=document.querySelector(".h60-room");if(!r)return;const t=tod();
  if(r.dataset.t73!==t){["day","dusk","dawn","night"].forEach(x=>r.classList.toggle("v73-"+x,x===t));r.dataset.t73=t}
  const w=r.querySelector(".h60-win");if(w&&!w.querySelector(".v73-stars"))w.insertAdjacentHTML("beforeend",'<span class="v73-stars"></span>');
  if(!r.querySelector(".v73-lamp"))r.insertAdjacentHTML("beforeend",'<span class="v73-glow"></span><button class="v73-lamp" aria-label="Lámpara"><svg viewBox="0 0 40 56"><path d="M8 22L14 4h12l6 18z" fill="#FDE68A" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/><path d="M20 22v24" stroke="#1C2033" stroke-width="3"/><path d="M10 50h20l-3-5H13z" fill="#C98A52" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/></svg></button>');
  const sh=r.querySelector(".h60-shelf");if(sh&&!sh.dataset.t73){sh.dataset.t73=1;sh.querySelectorAll(".b1,.b2,.b3").forEach(b=>{b.setAttribute("role","button");b.setAttribute("aria-label","Ir a Lecturas")});const c=sh.querySelector(".cup");if(c){c.setAttribute("role","button");c.setAttribute("aria-label","Taza")}}}
const CUP={tr:"Un çay recién hecho. Afiyet olsun!",ar:"Un té con hierbabuena. ¡Bil hana!",en:"A nice cup of tea. Cheers!",zh:"Un té verde calientito. 请喝茶!",fr:"Un café crème. Bon appétit !"};
function steam(cup){const s=document.createElement("span");s.className="v73-steam";s.innerHTML="<i></i><i></i><i></i>";cup.appendChild(s);setTimeout(()=>s.remove(),1700)}
window.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
  const cup=t.closest(".h60-shelf .cup");if(cup){e.preventDefault();e.stopPropagation();steam(cup);try{window.H70&&H70.ui("pop")}catch(_){window.__hc&&__hc(_)}say(CUP[S.lang]||CUP.en);return}
  const bk=t.closest(".h60-shelf .b1,.h60-shelf .b2,.h60-shelf .b3");if(bk){e.preventDefault();e.stopPropagation();try{window.H70&&H70.ui("open")}catch(_){window.__hc&&__hc(_)}S.libTab="read";try{save()}catch(_){window.__hc&&__hc(_)}goTab("lib");S.libTab="read";render();window.scrollTo(0,0);return}
  const lp=t.closest(".v73-lamp");if(lp){e.preventDefault();e.stopPropagation();const r=lp.closest(".h60-room");r.classList.toggle("v73-lampoff");try{window.H70&&H70.ui(r.classList.contains("v73-lampoff")?"deselect":"select")}catch(_){window.__hc&&__hc(_)}}},true);
if(typeof render==="function"){const _r=render;render=function(){const r=_r.apply(this,arguments);try{room()}catch(_){window.__hc&&__hc(_)}return r}}
setInterval(()=>{try{room()}catch(_){window.__hc&&__hc(_)}},60000);
})();
