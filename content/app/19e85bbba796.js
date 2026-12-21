/* ===== v28: la mascota vive en Harf ===== */
(()=>{
if(typeof HarfMascot!=="function"||typeof MZ_SPECIES!=="object")return;
const MZ={home:null,peek:null,ends:[],greetDay:null,lastAns:null,lastI:null,lastLes:null,lastCombo:0,idleT:null,hintFor:null,introFor:null,buf:{},raw:null,purr:null,softT:null};
window.HMZ=MZ;
const on=()=>S.mz!==false;
const spIdx=()=>(((S.profile&&S.profile.av)|0)%4+4)%4;
const SP=()=>MZ_SPECIES.list[spIdx()];
const acc=()=>{try{return getComputedStyle(document.body).getPropertyValue("--acc").trim()||"#1E3FA6"}catch(e){return "#1E3FA6"}};
/* ---------- sonidos de la mascota ---------- */
function loadMz(){if(MZ.loading)return MZ.loading;MZ.loading=fetch("audio/mz.json").then(r=>r.json()).then(j=>{MZ.raw=j;const c=fxCtx();if(c)decodeMz(c);return j}).catch(()=>{MZ.loading=null});return MZ.loading}
function decodeMz(c){if(!MZ.raw||MZ.dec)return;MZ.dec=1;Object.entries(MZ.raw).forEach(([k,v])=>{try{const s=atob(v.b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);const p=c.decodeAudioData(a.buffer,b=>MZ.buf[k]={b,v:v.v},()=>{});if(p&&p.catch)p.catch(()=>{})}catch(e){window.__hc&&__hc(e)}})}
function playBuf(c,n,mul){const s=MZ.buf[n];if(!s)return false;const src=c.createBufferSource(),g=c.createGain();src.buffer=s.b;g.gain.value=Math.min(1,s.v*mul);if(n==="type")src.playbackRate.value=.9+Math.random()*.25;src.connect(g);g.connect(c.destination);src.start();return true}
function purrStart(c){if(MZ.purr)return;const len=c.sampleRate*2,b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<len;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3}
  const n=c.createBufferSource();n.buffer=b;n.loop=true;const f=c.createBiquadFilter();f.type="lowpass";f.frequency.value=380;const am=c.createGain();am.gain.value=0;const lfo=c.createOscillator();lfo.frequency.value=26;const lg=c.createGain();lg.gain.value=.55;lfo.connect(lg);lg.connect(am.gain);
  const out=c.createGain();out.gain.value=0;out.gain.linearRampToValueAtTime(.9,c.currentTime+.3);n.connect(f);f.connect(am);am.connect(out);out.connect(c.destination);n.start();lfo.start();MZ.purr={n,lfo,out,c}}
function purrStop(){const p=MZ.purr;if(!p)return;MZ.purr=null;p.out.gain.linearRampToValueAtTime(0,p.c.currentTime+.4);setTimeout(()=>{try{p.n.stop();p.lfo.stop()}catch(e){window.__hc&&__hc(e)}},500)}
function mkSfx(quiet){return n=>{
  if(quiet&&(n==="ok"||n==="no"||n==="party"))return;
  const c=fxCtx();if(!c)return;if(!MZ.raw)loadMz();else decodeMz(c);
  const k=SP().k;
  if(k!=="gato"){const M2={meow:"call",meowUp:"up",meowSad:"sad",meowLong:"long",type:"talk"};
    if(n==="purrStart"){MZ_VOICE.play(c,c.destination,k,"soft");clearInterval(MZ.softT);MZ.softT=setInterval(()=>{const c2=fxCtx();c2&&MZ_VOICE.play(c2,c2.destination,k,"soft")},1500);return}
    if(n==="purrStop"){clearInterval(MZ.softT);MZ.softT=null;return}
    if(M2[n]){MZ_VOICE.play(c,c.destination,k,M2[n]);return}}
  if(n==="purrStart")return purrStart(c);if(n==="purrStop")return purrStop();
  const mul=(n.startsWith("meow")?1.1:1)*(S.sv==="lo"?.5:1);
  if(!playBuf(c,n,mul)&&(n==="ok"||n==="no"||n==="tap"||n==="combo"))sfx(n);
}}
const hap=p=>{try{buzz(p)}catch(e){window.__hc&&__hc(e)}};
function mount(host,opt={}){return new HarfMascot(host,Object.assign({species:spIdx(),collar:acc(),sfx:mkSfx(opt.quiet),hap},opt))}

/* ---------- avatares: la misma cara del personaje ---------- */
charSVG=function(i){i=((i|0)%4+4)%4;const bg=(CHARS[i]&&CHARS[i][1])||"#FFF3E2";
  return MZ_SPECIES.build(MZ_SPECIES.list[i],acc()).replace('<svg class="mz" viewBox="0 0 220 280" aria-hidden="true" overflow="visible">',`<svg class="chr" viewBox="44 16 132 132" aria-hidden="true" focusable="false"><circle cx="110" cy="82" r="66" fill="${bg}"/>`).replace(/<ellipse class="mz-shadow"[^>]*\/>/,"")};
try{MZ_SPECIES.list.forEach((sp,i)=>{if(CHARS[i])CHARS[i][0]=sp.name})}catch(e){window.__hc&&__hc(e)}

/* ---------- textos ---------- */
const LTIP={tr:["En turco no hay género: «o» es él, ella y eso.","El turco pega terminaciones: ev, evde, evden. Casa, en la casa, desde la casa.","La ı sin punto suena como una i dicha con la boca relajada."],
 ar:["El árabe se lee de derecha a izquierda.","Casi nunca se escriben las vocales cortas. Por eso al principio te las pongo.","La ع no existe en español: sale del fondo de la garganta. Escúchala varias veces."],
 zh:["En chino el tono cambia todo: mā es mamá y mǎ es caballo.","Los verbos chinos no se conjugan: 我去, 他去, 我们去. Siempre igual.","Si ves dos terceros tonos seguidos, el primero se dice como segundo: nǐ hǎo suena ní hǎo."],
 en:["En inglés casi nada se lee como se escribe. Escucha antes de leer.","La «th» se dice con la lengua entre los dientes.","En inglés el sujeto casi siempre va: «It rains», no solo «rains»."],fr:["En francés muchas letras finales no se pronuncian: «petit» se dice pe-tí.", "El francés comparte miles de palabras con el español: aprovecha lo que ya sabes.", "Todo sustantivo es masculino o femenino: aprende cada palabra con su le o su la."]};
const GTIP=["Repite en voz alta. Tu boca también tiene que aprender.","Si fallas, mejor: lo que te cuesta es lo que más se te queda.","Cinco minutos diarios le ganan a una hora el domingo.","Rascarme la cabeza no da puntos, pero me pone feliz.","Los cuentos de la Biblioteca te ayudan a leer de corrido."];
let tipI=Math.floor(Math.random()*10);
function tip(){const a=(LTIP[S.lang]||[]).concat(GTIP);return a[tipI++%a.length]}
function greet(){
  const sp=SP(),name=(S.profile&&S.profile.name)||"",lv=L(),lines=[];
  let due=0;try{due=typeof pedDue==="function"?pedDue(S.lang).length:dueList(S.lang).length}catch(e){window.__hc&&__hc(e)}
  const st=S.streak|0;
  if(due>0)lines.push(`${sp.word} ${name?name+", t":"T"}ienes ${due} tarjeta${due===1?"":"s"} por repasar. Dos minutos y listo.`);
  else if(st>1)lines.push(`${sp.word} Llevas ${st} días seguidos${name?", "+name:""}. No la rompas hoy.`);
  else lines.push(`${sp.word} ${name?"Hola, "+name+". ":""}Soy ${sp.name}, tu tutor de ${lv.name.toLowerCase()}.`);
  try{const us=lv.units,i=us.findIndex((u,k)=>!(prog(S.lang)[k]||{}).done);if(i>=0){const u=us[i];let g=String(u.goal||"").split(/[.;]/)[0];if(g.length>90)g=g.slice(0,88)+"…";lines.push(`Hoy toca «${u.t}»${g?": "+g.charAt(0).toLowerCase()+g.slice(1):""}.`)}}catch(e){window.__hc&&__hc(e)}
  return lines;
}
function daysAway(){try{if(!S.last)return 0;const a=new Date(S.last+"T12:00:00"),b=new Date(dayStr()+"T12:00:00");return Math.round((b-a)/864e5)}catch(e){return 0}}

/* ---------- inicio ---------- */
function homeMount(){
  const v=$("#view");if(!v)return;
  const want=on()&&tab==="path"&&!(lesson&&lesson.lang===S.lang);
  const slot=want&&v.querySelector(".hm-mzslot");const anchor=want&&(slot||v.querySelector(".ptoday"));
  if(!anchor){return}
  const sig=spIdx()+"|"+S.lang+"|"+acc();
  if(MZ.home&&MZ.homeSig!==sig){MZ.home.destroy();MZ.home=null;if(MZ.homeCard)MZ.homeCard.remove();MZ.homeCard=null}
  if(!MZ.homeCard){const d=document.createElement("section");d.className="mzcard";d.setAttribute("aria-label","Tu tutor");d.innerHTML='<div class="mzh"></div>';MZ.homeCard=d}
  if(slot){if(MZ.homeCard.parentNode!==slot)slot.appendChild(MZ.homeCard)}else if(anchor.nextElementSibling!==MZ.homeCard)anchor.insertAdjacentElement("afterend",MZ.homeCard);
  if(!MZ.home){
    const m=mount(MZ.homeCard.querySelector(".mzh"),{onTap:mm=>mm.say(tip(),{mood:"wave"}),onWake:mm=>mm.say(greet(),{})});
    MZ.home=m;MZ.homeSig=sig;
    const key=S.lang+dayStr();
    if(daysAway()>=2&&MZ.greetDay!==key){MZ.greetDay=key;m.sleep();return}
    if(MZ.greetDay!==key){MZ.greetDay=key;setTimeout(()=>{if(!m.dead)m.say(greet(),{mood:"wave"})},700)}
  }
}
/* ---------- lección ---------- */
function peekHost(){let h=document.getElementById("mzpeek");if(!h){h=document.createElement("div");h.id="mzpeek";h.className="mzpeek";document.body.appendChild(h)}return h}
function peekShow(){
  if(!on())return null;const h=peekHost();
  if(!MZ.peek||MZ.peek.dead||MZ.peek.opt.species!==spIdx()){if(MZ.peek)MZ.peek.destroy();MZ.peek=mount(h,{quiet:true,autoHide:2600});}
  const dock=document.querySelector(".dock");let bottom=96;if(dock){const r=dock.getBoundingClientRect();if(r.height>0)bottom=Math.max(70,window.innerHeight-r.top-18)}
  h.style.bottom=bottom+"px";
  clearTimeout(MZ.posT);MZ.posT=setTimeout(()=>{const d=document.querySelector(".dock");if(d){const r=d.getBoundingClientRect();if(r.height>0)h.style.bottom=Math.max(70,window.innerHeight-r.top-18)+"px"}},450);
  if(!h.classList.contains("on")){h.classList.add("on");gsap.fromTo(h.querySelector(".mzwrap"),{y:80,opacity:0},{y:0,opacity:1,duration:.35,ease:"back.out(1.8)"})}
  return MZ.peek}
function peekHide(){const h=document.getElementById("mzpeek");if(!h||!h.classList.contains("on"))return;h.classList.remove("on");if(MZ.peek)MZ.peek.hush();gsap.to(h.querySelector(".mzwrap"),{y:80,opacity:0,duration:.25})}
const WRONG=["Uy, casi. Abajo está la buena.","No pasa nada: esta te la vuelvo a preguntar al final.","Se aprende fallando. Fíjate en la respuesta y seguimos.","Casi. Léela en voz alta una vez y se te queda."];
const COMBO={3:"¡Tres seguidas!",5:"¡Cinco seguidas! Vas que vuelas.",10:"¡Diez seguidas! Ni yo."};
function hintFor(s,u){
  try{if(s.k==="mc"||s.k==="check"||s.k==="sceneq"||s.k==="tone"){const a=s.k==="check"?u.g[s.gi].q[s.qi].a:s.k==="sceneq"?s.li:s.k==="tone"?s.ta:s.vi;const b=document.querySelector(`[data-opt="${a}"]`);
      const t=b?(b.querySelector(".grow")||b).textContent.trim():"";if(t&&s.k!=="tone"&&Array.from(t).length>=4)return `Pista: la respuesta empieza con «${Array.from(t).slice(0,Math.min(2,Math.max(1,Math.floor(t.length/3)))).join("")}…».`}}catch(e){window.__hc&&__hc(e)}
  return ["Léelo con calma. Si dudas, descarta primero las que seguro no son.","Toca la bocina para oírlo otra vez. A veces el oído sabe antes que tú.","Respira. La respuesta está en lo que viste hace un momento."][Math.floor(Math.random()*3)];
}
function lessonTick(){
  if(!on()||!(lesson&&tab==="path"&&lesson.lang===S.lang)){peekHide();clearTimeout(MZ.idleT);MZ.lastLes=null;return}
  const s=lesson.steps[lesson.i];if(!s)return;const u=LU();
  if(MZ.lastLes!==lesson){MZ.lastLes=lesson;MZ.lastCombo=0;MZ.lastAns=null;MZ.introFor=null}
  if(s.k==="wrap"){peekHide();clearTimeout(MZ.idleT);wrapMount();return}
  const a=lesson.ans;
  if(MZ.lastI!==lesson.i){MZ.lastI=lesson.i;clearTimeout(MZ.idleT);if(!a)peekHide();
    if(s.k==="scene"&&s.hook&&!lesson.review&&MZ.introFor!==lesson){MZ.introFor=lesson;setTimeout(()=>{const m=peekShow();if(!m)return;m.say(`${SP().word} Escucha cómo suena. Aún no tienes que entenderla.`,{mood:"wave"})},500)}
    const q=["mc","check","sceneq","tone","order","listen","spell","type","typeS"].includes(s.k);
    if(q&&!a){MZ.idleT=setTimeout(()=>{if(lesson&&lesson.steps[lesson.i]===s&&!lesson.ans){const m=peekShow();m&&m.say(hintFor(s,u),{mood:"think"})}},20000)}}
  if(a&&a!==MZ.lastAns){MZ.lastAns=a;clearTimeout(MZ.idleT);if(s.k==="match"||s.k==="card")return;
    const m=peekShow();if(!m)return;
    if(a.ok){const cb=FX&&FX.combo|0;if(COMBO[cb]&&cb!==MZ.lastCombo){MZ.lastCombo=cb;m.say(COMBO[cb],{mood:"dance"})}else{m.hush();m.happy()}}
    else{m.say(WRONG[Math.floor(Math.random()*WRONG.length)],{mood:"sad"})}}
  if(!a&&MZ.lastAns){MZ.lastAns=null}
}
/* ---------- final de lección, cuentos y práctica ---------- */
function endMount(container,pass,line){
  if(!on()||!container||container.querySelector(".mzend"))return;
  const old=container.querySelector(".wchr");const box=document.createElement("div");box.className="mzend";
  if(old)old.replaceWith(box);else container.prepend(box);
  const m=mount(box,{quiet:true,autoHide:3800});MZ.ends.push(m);
  setTimeout(()=>{if(m.dead)return;if(line)m.say(line,{mood:pass?"dance":"sad"});else pass?m.dance():m.sad()},350);
}
function wrapMount(){const w=document.querySelector("#view .wrapv .w3d");if(!w||w.querySelector(".mzend"))return;
  const pass=!lesson.verdict||lesson.verdict.pass!==false;endMount(w,pass,null)}
function cleanEnds(){MZ.ends=MZ.ends.filter(m=>{if(!document.body.contains(m.host)){m.destroy();return false}return true})}
/* ---------- engancharse al pintado ---------- */
{const _r=render;render=function(){_r();try{document.body.classList.toggle("mzon",on());cleanEnds();homeMount();lessonTick();
  const re=document.querySelector("#view .rdendc");if(re&&!re.querySelector(".mzend"))endMount(re,true,null);
}catch(e){console.warn("mz",e)}}}
/* también después de contestar (algunos pasos no repintan todo) */
document.addEventListener("click",()=>setTimeout(()=>{try{lessonTick()}catch(e){window.__hc&&__hc(e)}},30),true);
/* ajustes: prender o apagar la mascota */
{const _rs=renderSheet;renderSheet=function(){const r=_rs.apply(this,arguments);try{const b=document.querySelector('#sheet [data-act="snd"]');if(b&&!document.querySelector('#sheet [data-act="mzt"]'))b.insertAdjacentHTML("afterend",`<button class="toggle" data-act="mzt" aria-pressed="${on()}" style="width:100%">Mascota animada<span class="sw"></span></button>`)}catch(e){window.__hc&&__hc(e)}return r}}
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-act="mzt"]');if(!b)return;e.stopPropagation();S.mz=!on();save();if(!on()){peekHide();if(MZ.home){MZ.home.destroy();MZ.home=null;if(MZ.homeCard)MZ.homeCard.remove();MZ.homeCard=null}}renderSheet();render()},true);
document.addEventListener("pointerdown",()=>{loadMz()},{once:true,capture:true});
setTimeout(()=>{try{render()}catch(e){window.__hc&&__hc(e)}},50);
})();
