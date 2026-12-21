/* ---------- personajes del perfil (dibujos propios) ---------- */
const CHARS=[["Gato","#FFE3C2"],["Zorro","#FFE0CC"],["Panda","#E3F1E4"],["Búho","#EFE4D6"],["Conejo","#FBE3EC"],["Oso","#F3E3D3"],["Pingüino","#DDEBFA"],["Rana","#E2F4D9"],["Koala","#E7E9F0"],["Erizo","#F6E9D7"],["Ajolote","#FDE1EA"],["Pollito","#FFF3C4"]];
function charSVG(i){i=((i|0)%CHARS.length+CHARS.length)%CHARS.length;
  const eyes=(y,dx,r)=>`<g fill="#2B211C"><ellipse cx="${32-dx}" cy="${y}" rx="${r}" ry="${r*1.18}"/><ellipse cx="${32+dx}" cy="${y}" rx="${r}" ry="${r*1.18}"/></g><g fill="#FFFDF8"><circle cx="${32-dx+r*.38}" cy="${y-r*.45}" r="${r*.38}"/><circle cx="${32+dx+r*.38}" cy="${y-r*.45}" r="${r*.38}"/></g>`;
  const blush=(y,dx,c)=>`<g fill="${c||"#FF8FA3"}" opacity=".55"><ellipse cx="${32-dx}" cy="${y}" rx="3.6" ry="2.2"/><ellipse cx="${32+dx}" cy="${y}" rx="3.6" ry="2.2"/></g>`;
  const smile=(y,c)=>`<path d="M28.6 ${y}q1.7 2 3.4 0q1.7 2 3.4 0" fill="none" stroke="${c||"#2B211C"}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  let b="";
  switch(i){
    case 0: /* gato */
      b=`<path d="M14 26 L17 9 L28 19Z M50 26 L47 9 L36 19Z" fill="#F4A259"/><path d="M17.5 22 L18.8 13.5 L24.5 18.6Z M46.5 22 L45.2 13.5 L39.5 18.6Z" fill="#FFC9B9"/>
        <ellipse cx="32" cy="36" rx="20" ry="18" fill="#F4A259"/><path d="M27 19.5q5 4 10 0" stroke="#E07B39" stroke-width="2" fill="none" stroke-linecap="round"/>
        <ellipse cx="32" cy="42" rx="9" ry="6.5" fill="#FFE3C2"/>${eyes(34,7.5,2.6)}${blush(40,12)}<path d="M30.6 39.2h2.8l-1.4 1.6z" fill="#E0566F"/>${smile(41.4)}
        <g stroke="#B5652A" stroke-width="1" stroke-linecap="round"><path d="M17 39h-6M17 42l-5.5 2M47 39h6M47 42l5.5 2"/></g>`;break;
    case 1: /* zorro */
      b=`<path d="M13 30 L15 8 L29 21Z M51 30 L49 8 L35 21Z" fill="#E8723A"/><path d="M15.6 12 L15 8 L19.8 12.6Z M48.4 12 L49 8 L44.2 12.6Z" fill="#3A2A22"/><path d="M17 24 L17.5 13.5 L25 20Z M47 24 L46.5 13.5 L39 20Z" fill="#FFE0CC"/>
        <path d="M12 33q0-15 20-15t20 15q0 9-8 14l-12 6-12-6q-8-5-8-14z" fill="#E8723A"/><path d="M14 36q6 2 11 0q2 6 7 12q5-6 7-12q5 2 11 0q-1 7-8 11l-10 5-10-5q-7-4-8-11z" fill="#FFF4EA"/>
        ${eyes(33,8,2.5)}<ellipse cx="32" cy="43.6" rx="2.6" ry="1.9" fill="#2B211C"/>${blush(39,13)}`;break;
    case 2: /* panda */
      b=`<circle cx="15" cy="20" r="7" fill="#2E2A2B"/><circle cx="49" cy="20" r="7" fill="#2E2A2B"/><ellipse cx="32" cy="36" rx="21" ry="19" fill="#FFFDF8" stroke="#E6E1DC" stroke-width="1"/>
        <ellipse cx="23.5" cy="34.5" rx="5.6" ry="7" transform="rotate(-22 23.5 34.5)" fill="#2E2A2B"/><ellipse cx="40.5" cy="34.5" rx="5.6" ry="7" transform="rotate(22 40.5 34.5)" fill="#2E2A2B"/>
        <g fill="#FFFDF8"><circle cx="24.4" cy="33.4" r="2.3"/><circle cx="41.6" cy="33.4" r="2.3"/></g><g fill="#2E2A2B"><circle cx="24.6" cy="34" r="1.5"/><circle cx="41.4" cy="34" r="1.5"/></g>
        <ellipse cx="32" cy="41.2" rx="2.8" ry="2" fill="#2E2A2B"/>${smile(43.6)}${blush(42,13)}`;break;
    case 3: /* búho */
      b=`<path d="M14 22 L17 10 L25 18Z M50 22 L47 10 L39 18Z" fill="#8C5E3C"/><ellipse cx="32" cy="36" rx="20" ry="20" fill="#A87449"/><path d="M14 40q4 16 18 16t18-16q-8 6-18 6t-18-6z" fill="#E9D3B6"/>
        <circle cx="24.5" cy="32" r="7.6" fill="#FFF6E8"/><circle cx="39.5" cy="32" r="7.6" fill="#FFF6E8"/>
        <g fill="#2B211C"><circle cx="24.5" cy="32.5" r="3.6"/><circle cx="39.5" cy="32.5" r="3.6"/></g><g fill="#FFFDF8"><circle cx="25.8" cy="31" r="1.3"/><circle cx="40.8" cy="31" r="1.3"/></g>
        <path d="M29.6 38.6h4.8L32 43z" fill="#F2A33A"/><g stroke="#C9A27C" stroke-width="1.2" fill="none" stroke-linecap="round"><path d="M26 49q1.5 1.6 3 0M31 50.5q1.5 1.6 3 0M36 49q1.5 1.6 3 0"/></g>`;break;
    case 4: /* conejo */
      b=`<ellipse cx="24" cy="15" rx="5.6" ry="13" transform="rotate(-10 24 15)" fill="#FFFDF8" stroke="#EADFE3"/><ellipse cx="40" cy="15" rx="5.6" ry="13" transform="rotate(10 40 15)" fill="#FFFDF8" stroke="#EADFE3"/>
        <ellipse cx="24" cy="16" rx="2.8" ry="9" transform="rotate(-10 24 16)" fill="#FFB8C9"/><ellipse cx="40" cy="16" rx="2.8" ry="9" transform="rotate(10 40 16)" fill="#FFB8C9"/>
        <ellipse cx="32" cy="39" rx="19" ry="17" fill="#FFFDF8" stroke="#EADFE3"/>${eyes(37,7.5,2.5)}${blush(42.5,11.5)}<path d="M30.8 41.6h2.4l-1.2 1.4z" fill="#F07A93"/>${smile(43.6)}
        <g fill="#FFFDF8" stroke="#EADFE3" stroke-width=".8"><rect x="30.3" y="45.2" width="1.7" height="2.6" rx=".6"/><rect x="32" y="45.2" width="1.7" height="2.6" rx=".6"/></g>`;break;
    case 5: /* oso */
      b=`<circle cx="15.5" cy="20" r="7.5" fill="#9C6B45"/><circle cx="48.5" cy="20" r="7.5" fill="#9C6B45"/><circle cx="15.5" cy="20" r="3.8" fill="#D9A77E"/><circle cx="48.5" cy="20" r="3.8" fill="#D9A77E"/>
        <ellipse cx="32" cy="37" rx="20.5" ry="18.5" fill="#9C6B45"/><ellipse cx="32" cy="43" rx="9.5" ry="7" fill="#E8C49F"/>
        ${eyes(34,8,2.5)}<ellipse cx="32" cy="40.4" rx="3.2" ry="2.3" fill="#3A2A22"/>${smile(43.2,"#3A2A22")}${blush(40,13)}`;break;
    case 6: /* pingüino */
      b=`<ellipse cx="32" cy="36" rx="21" ry="20" fill="#2F3A4A"/><path d="M32 22q-11 0-13.5 10q-1.6 7 3 13q4.5 6 10.5 6t10.5-6q4.6-6 3-13Q43 22 32 22z" fill="#FFFDF8"/>
        <path d="M23 26q4.5-4 9 0q4.5-4 9 0" fill="#2F3A4A"/>${eyes(33,6.5,2.4)}<path d="M28.6 38.2q3.4-2 6.8 0l-3.4 3.6z" fill="#F5A623"/>${blush(39.5,11)}
        <path d="M12.4 39q-3 6 1 11M51.6 39q3 6-1 11" stroke="#2F3A4A" stroke-width="3" stroke-linecap="round" fill="none"/>`;break;
    case 7: /* rana */
      b=`<circle cx="21" cy="21" r="8" fill="#6CC24A"/><circle cx="43" cy="21" r="8" fill="#6CC24A"/><ellipse cx="32" cy="38" rx="22" ry="16" fill="#6CC24A"/>
        <circle cx="21" cy="21" r="5.3" fill="#FFFDF8"/><circle cx="43" cy="21" r="5.3" fill="#FFFDF8"/><g fill="#2B211C"><circle cx="21.6" cy="21.6" r="3"/><circle cx="43.6" cy="21.6" r="3"/></g><g fill="#FFFDF8"><circle cx="22.6" cy="20.4" r="1.1"/><circle cx="44.6" cy="20.4" r="1.1"/></g>
        <path d="M22 39q10 9 20 0" stroke="#2F6B23" stroke-width="2" fill="none" stroke-linecap="round"/>${blush(37,15,"#FF8FA3")}<ellipse cx="32" cy="48" rx="11" ry="3.5" fill="#A8E08A" opacity=".7"/>`;break;
    case 8: /* koala */
      b=`<circle cx="13.5" cy="25" r="10" fill="#A3AAB7"/><circle cx="50.5" cy="25" r="10" fill="#A3AAB7"/><circle cx="13.5" cy="25" r="5.6" fill="#F4E6EC"/><circle cx="50.5" cy="25" r="5.6" fill="#F4E6EC"/>
        <ellipse cx="32" cy="37" rx="19" ry="18" fill="#A3AAB7"/>${eyes(33,8.5,2.3)}<ellipse cx="32" cy="40" rx="4.6" ry="5.6" fill="#3F3A40"/><ellipse cx="30.6" cy="38" rx="1.3" ry="1.6" fill="#FFFDF8" opacity=".5"/>
        ${blush(41,13)}${smile(47)}`;break;
    case 9: /* erizo */
      b=`<path d="M10 40 L6 30 L13 31 L10 21 L18 24 L18 14 L25 19 L28 10 L33 17 L38 10 L40 19 L47 14 L47 24 L54 21 L51 31 L58 30 L54 40Z" fill="#8A5A3B"/>
        <ellipse cx="32" cy="40" rx="17" ry="14" fill="#F2D6B3"/>${eyes(37,6.5,2.3)}<circle cx="32" cy="42.6" r="2.2" fill="#2B211C"/>${blush(42,10.5)}${smile(45.2)}`;break;
    case 10: /* ajolote */
      b=`<g fill="#F06A93"><path d="M12 24q-6-2-8 2q4 1 8 4z"/><path d="M11 31q-7 0-8 4q5 0 9 2z"/><path d="M12 38q-6 2-6 6q5-2 8-2z"/><path d="M52 24q6-2 8 2q-4 1-8 4z"/><path d="M53 31q7 0 8 4q-5 0-9 2z"/><path d="M52 38q6 2 6 6q-5-2-8-2z"/></g>
        <ellipse cx="32" cy="36" rx="21" ry="17" fill="#FFB5CB"/>${eyes(33,10,2.4)}<path d="M23 40q9 6 18 0" stroke="#2B211C" stroke-width="1.7" fill="none" stroke-linecap="round"/>${blush(38,15,"#F06A93")}`;break;
    case 11: /* pollito */
      b=`<path d="M30 18q-2-6 2-8q0 4 3 5q1-4 4-3q-3 3-2 7z" fill="#F5B700"/><ellipse cx="32" cy="38" rx="19" ry="18" fill="#FFD43B"/>
        <path d="M14 42q-4 2-3 6q3-1 5-2zM50 42q4 2 3 6q-3-1-5-2z" fill="#F5B700"/>${eyes(34,7,2.4)}<path d="M28.6 39q3.4-1.6 6.8 0l-3.4 3.6z" fill="#F28C28"/>${blush(40.5,12)}`;break;
  }
  return `<svg class="chr" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="31" fill="${CHARS[i][1]}"/>${b}</svg>`}
avStamp=function(av,cls){return `<span class="avc ${cls||""}">${charSVG(av)}</span>`};

/* ---------- sonidos y efectos (sintetizados; se apagan en Ajustes) ---------- */
const FX={ctx:null,last:0,combo:0,lastAns:null,lastI:null,lastLes:null,lastHit:null,lastSp:0,wrapDone:null};
function fxCtx(){if(S.snd===false)return null;try{FX.ctx=FX.ctx||new (window.AudioContext||window.webkitAudioContext)();if(FX.ctx.state==="suspended")FX.ctx.resume();return FX.ctx}catch(e){return null}}
function tone(c,f,t,d,{type="sine",vol=.09,to=null,att=.008}={}){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}
function noise(c,t,d,vol,hp){const n=Math.floor(c.sampleRate*d),buf=c.createBuffer(1,n,c.sampleRate),a=buf.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);
  const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=buf;f.type="highpass";f.frequency.value=hp||1800;g.gain.value=vol;s.connect(f);f.connect(g);g.connect(c.destination);s.start(t)}
function sfx(name){const c=fxCtx();if(!c)return;const t=c.currentTime+.005;FX.last=Date.now();
  try{switch(name){
    case "tap":tone(c,520,t,.06,{type:"triangle",vol:.05,to:600});break;
    case "tile":tone(c,700+Math.random()*120,t,.07,{type:"triangle",vol:.05});break;
    case "undo":tone(c,500,t,.07,{type:"triangle",vol:.04,to:380});break;
    case "flip":noise(c,t,.12,.05,2600);tone(c,330,t,.1,{type:"sine",vol:.025,to:520});break;
    case "ok":tone(c,784,t,.14,{vol:.09});tone(c,1175,t+.08,.22,{vol:.08});tone(c,2349,t+.08,.12,{vol:.015});break;
    case "no":tone(c,220,t,.18,{type:"triangle",vol:.08,to:165});tone(c,175,t+.09,.2,{type:"triangle",vol:.05,to:140});break;
    case "match":tone(c,880,t,.1,{type:"triangle",vol:.06});tone(c,1320,t+.05,.12,{type:"triangle",vol:.05});break;
    case "combo":[784,988,1175,1568].forEach((f,k)=>tone(c,f,t+k*.06,.16,{vol:.06}));break;
    case "say":tone(c,440,t,.08,{vol:.04,to:660});break;
    case "win":[523,659,784,1047].forEach((f,k)=>tone(c,f,t+k*.11,.3,{type:"triangle",vol:.07}));tone(c,1568,t+.44,.5,{vol:.05});tone(c,2093,t+.5,.45,{vol:.02});break;
    case "part":[659,880,1175].forEach((f,k)=>tone(c,f,t+k*.09,.24,{type:"triangle",vol:.06}));break;
    case "lose":[392,349,294].forEach((f,k)=>tone(c,f,t+k*.13,.26,{type:"triangle",vol:.05}));break;
    case "open":tone(c,600,t,.09,{vol:.035,to:900});break;
  }}catch(e){window.__hc&&__hc(e)}}

/* la respuesta suena primero y la voz entra justo después */
blip=function(ok){sfx(ok?"ok":"no");buzz(ok?12:[12,50,12])};
{const _sp=speak;speak=function(){const a=arguments;if(Date.now()-FX.last<140&&S.snd!==false){setTimeout(()=>_sp.apply(this,a),260);return}return _sp.apply(this,a)}}
/* toques */
document.addEventListener("click",e=>{const t=e.target&&e.target.closest&&e.target.closest("button");if(!t||t.disabled)return;const d=t.dataset;
  if(d.opt!==undefined||d.dopt!==undefined||d.m!==undefined||d.bank!==undefined||d.pick!==undefined||d.av!==undefined||d.mode!==undefined)sfx("tap");
  else if(d.sp!==undefined)sfx("tile");
  else if(d.act==="spundo")sfx("undo");
  else if(d.act==="sayrev"||d.act==="showtxt")sfx("say");
  else if(d.act==="next"&&lesson&&lesson.steps[lesson.i]&&lesson.steps[lesson.i].k==="card")sfx("flip");
  else if(d.act==="langsheet"||d.act==="settings"||d.act==="profile")sfx("open");
},true);
/* efectos después de pintar */
function fxFloat(txt,cls){try{if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;const el=document.createElement("div");el.className="fxfloat "+(cls||"");el.textContent=txt;document.body.appendChild(el);setTimeout(()=>el.remove(),1300)}catch(e){window.__hc&&__hc(e)}}
{const _r=render;render=function(){_r();try{
  if(!(lesson&&tab==="path"&&lesson.lang===S.lang)){FX.lastI=null;return}
  const s=lesson.steps[lesson.i],stage=document.querySelector("#view .stage");if(!s)return;
  if(FX.lastLes!==lesson){FX.lastLes=lesson;FX.combo=0;FX.lastI=null;FX.wrapDone=null}
  if(stage&&FX.lastI!==lesson.i){stage.classList.add("fxin");FX.lastI=lesson.i}
  const a=lesson.ans;
  if(a&&a!==FX.lastAns){FX.lastAns=a;
    if(a.ok&&!s.retry){FX.combo++;if(FX.combo===3||FX.combo===5||FX.combo===10||(FX.combo>10&&FX.combo%5===0)){setTimeout(()=>sfx("combo"),180);fxFloat(FX.combo+" seguidas","combo")}}
    else if(!a.ok)FX.combo=0;
    const sel=a.ok?".opt.ok, .answer, .spans, #ans, .sol":".opt.no, .answer, .spans, #ans";
    document.querySelectorAll(sel).forEach(el=>{el.classList.remove("fxok","fxno");void el.offsetWidth;el.classList.add(a.ok?"fxok":"fxno")});
  }
  else if(!a)FX.lastAns=null;
  if(s.k==="match"){const h=lesson.x.hit;if(h!=null&&h!==FX.lastHit){FX.lastHit=h;sfx("match");buzz(8)}if(lesson.x.bad&&lesson.x.bad!==FX.lastBad){FX.lastBad=lesson.x.bad;sfx("no")}}else{FX.lastHit=null;FX.lastBad=null}
  if(s.k==="spell"){const n=(lesson.x.sp||[]).length;if(n!==FX.lastSp){const sp=document.querySelector(".spans");if(sp&&n>FX.lastSp){sp.classList.add("fxbump")}FX.lastSp=n}}else FX.lastSp=0;
  if(s.k==="wrap"&&FX.wrapDone!==lesson){FX.wrapDone=lesson;const V=lesson.verdict,g=Object.keys(lesson.res).length,ok=Object.values(lesson.res).filter(Boolean).length,sc=g?ok/g:0;
    const pass=lesson.exam?sc>=.8:V?V.pass:sc>=.7;
    {const snd=lesson.review||lesson.warm?"part":pass?(lesson.part!=null&&lesson.part<(lesson.np||3)-1?"part":"win"):"lose";setTimeout(()=>sfx(snd),250)}if(pass)buzz([15,60,15,60,30]);
    document.querySelectorAll(".wstats b").forEach(b=>{const m=String(b.textContent).match(/^([+]?)(\d+)(.*)$/);if(!m||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;
      const end=+m[2],t0=performance.now();const step=now=>{const k=Math.max(0,Math.min(1,(now-t0)/700));b.textContent=m[1]+Math.round(end*(1-Math.pow(1-k,3)))+m[3];if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
}catch(e){window.__hc&&__hc(e)}}}
