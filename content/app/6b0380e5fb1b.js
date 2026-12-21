/* ===== v49 · personaje vivo: respira, parpadea, te mira, reacciona con efectos y habla contigo ===== */
(function(){
const H={};window.H49=H;
const RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const NS="http://www.w3.org/2000/svg";
let ptr={x:-1,y:-1,t:0};
addEventListener("pointermove",e=>{ptr={x:e.clientX,y:e.clientY,t:performance.now()}},{passive:true});
addEventListener("pointerdown",e=>{ptr={x:e.clientX,y:e.clientY,t:performance.now()}},{passive:true});
addEventListener("touchmove",e=>{const t=e.touches&&e.touches[0];if(t)ptr={x:t.clientX,y:t.clientY,t:performance.now()}},{passive:true});
const talking=()=>{try{if(window.H73&&H73.active())return true;const e=typeof AUD==="object"&&AUD.el;if(e&&!e.paused&&!e.ended&&e.currentTime>0)return true;if(typeof speechSynthesis!=="undefined"&&speechSynthesis.speaking)return true}catch(x){window.__hc&&__hc(x)}return false};
H.talking=talking;
const sc=(cx,cy,sx,sy)=>`translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`;
function star(x,y,r,o){let d="";for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;d+=(i?"L":"M")+(x+Math.cos(a)*rr).toFixed(1)+" "+(y+Math.sin(a)*rr).toFixed(1)}return `<path d="${d}Z" fill="#FFD43B" stroke="#1C2033" stroke-width="2" opacity="${o.toFixed(2)}"/>`}
const C=new WeakMap();
function prep(svg){let c=C.get(svg);if(c)return c;const q=s=>svg.querySelector(s);
  c={all:q(".mz-all"),head:q(".mz-head"),body:q(".mz-body"),armR:q(".mz-armR"),armL:q(".mz-armL"),earL:q(".mz-earL"),earR:q(".mz-earR"),eyes:q(".mz-eyesO"),legL:q(".mz-legL"),legR:q(".mz-legR"),happy:q(".mz-eyesHappy"),browL:q(".mz-browL"),browR:q(".mz-browR"),sweat:q(".mz-sweat"),fx:q(".mz-fx"),
    m:{},ph:Math.random()*6.28,blink:performance.now()+1500+Math.random()*2500,ear:performance.now()+3000+Math.random()*4000,wave:performance.now()+9000+Math.random()*9000,mouth:"smile",lastM:0};
  svg.querySelectorAll(".mz-mouth > [class^='mz-m-']").forEach(e=>{c.m[e.getAttribute("class").slice(5)]=e});
  if(c.all&&!svg.querySelector(".aura49")){const g=document.createElementNS(NS,"g");g.setAttribute("class","aura49");c.all.parentNode.insertBefore(g,c.all);c.aura=g}else c.aura=svg.querySelector(".aura49");
  if(!c.fx&&c.all){const g=document.createElementNS(NS,"g");g.setAttribute("class","mz-fx");svg.appendChild(g);c.fx=g}
  C.set(svg,c);return c}
const T=(el,v)=>{if(el){const o=el.getAttribute("transform")||"";if(o!==v)el.setAttribute("transform",v)}};
function mouth(c,k){if(c.mouth===k)return;c.mouth=k;for(const n in c.m)c.m[n].setAttribute("opacity",n===k?1:0)}
function frame(now){
  const L=document.querySelectorAll("svg.mz, svg.chr");
  const tk=talking();
  L.forEach(svg=>{if(svg.closest(".mzhost")||svg.closest(".m48-po"))return;if(!svg.isConnected||svg.getClientRects().length===0)return;
    const c=prep(svg);if(!c.head)return;const t=now/1000+c.ph,rx=svg.dataset.rx,r0=+svg.dataset.rxt||0,age=Math.max(0,now-r0);
    let all="",head="",body="",armR="",armL="",eyes="",earR="",earL="",bL="",bR="",fx="",aura="",m="smile",happy=false,shut=false,ang=false;
    /* respira y se mece */
    if(!RM){body=sc(110,243,1,1+.022*Math.sin(t*3.1));head=`translate(0 ${(1.6*Math.sin(t*3.1)).toFixed(2)})`}
    /* te sigue con la mirada */
    let dx=0,dy=0;const rc=svg.getBoundingClientRect();
    if(now-ptr.t<4000&&ptr.x>=0){const cx=rc.left+rc.width/2,cy=rc.top+rc.height*.36;dx=Math.max(-3,Math.min(3,(ptr.x-cx)/40));dy=Math.max(-2.5,Math.min(2.5,(ptr.y-cy)/50))}
    else if(!RM){dx=2.2*Math.sin(t*.7);dy=.8*Math.sin(t*1.1)}
    /* suavizado: las pupilas se acercan poco a poco al objetivo */
    c.ex=(c.ex||0)+(dx-(c.ex||0))*.18;c.ey=(c.ey||0)+(dy-(c.ey||0))*.18;dx=c.ex;dy=c.ey;
    eyes=`translate(${dx.toFixed(2)} ${dy.toFixed(2)})`;
    /* parpadeo */
    if(now>c.blink){if(now>c.blink+140){c.blink=now+2200+Math.random()*3200}else eyes=sc(110,100,1,.12)}
    /* orejas */
    if(!RM&&now>c.ear){const k=(now-c.ear)/360;if(k>1)c.ear=now+4000+Math.random()*5000;else earR=`rotate(${(-16*Math.sin(k*Math.PI*2)).toFixed(1)} 154 70)`}
    /* saludo de vez en cuando (solo en el inicio) */
    if(!RM&&!rx&&!tk&&svg.closest(".m48-mz")&&now>c.wave){const k=(now-c.wave)/1300;if(k>1)c.wave=now+12000+Math.random()*10000;else{armR=`rotate(${(-140+18*Math.sin(k*Math.PI*6)).toFixed(1)} 138 172)`;m="big";happy=true}}
    /* habla: boca al ritmo del audio y señala */
    if(tk&&!rx&&(svg.closest(".m48-hero,.h48,.m48-co,.m48-nx,.rx48,.gm-hero,.rp-chat,.m48-msg,.h60-mz,.h60-amz,.b53-mm,.b53-mz,.gxh,.m48-rb,.v73-talk")||svg.classList.contains("chr"))){const lv=window.H73?H73.level():-1;if(lv>=0)m=lv>.62?"big":lv>.38?"open":lv>.16?"o":"smile";else{const f=Math.floor(now/105)%4;m=["open","smile","o","big"][f]}head=`rotate(${(4*Math.sin(now/260)).toFixed(1)} 110 150)`;if(svg.classList.contains("mz"))armR=`rotate(${(-95+8*Math.sin(now/140)).toFixed(1)} 138 172)`}
    /* caminar (mapa): piernas y brazos alternados, sin brincar */
    let lgL="",lgR="";
    if(svg.dataset.walk==="1"){const t=(now-(+svg.dataset.wt||0))/1000,p=t*Math.PI*2*1.6,s1=Math.sin(p),a1=Math.abs(s1),wd=+svg.dataset.wdir||0;
      /* caminado tierno: el pie que avanza se levanta, el cuerpo se mece hacia el pie que apoya, rebota y se aplasta poquito al pisar */
      const kick=wd?6:9;
      lgL=`translate(${(wd*2*s1).toFixed(2)} ${(-9*Math.max(0,s1)).toFixed(2)}) rotate(${(-kick*Math.max(0,s1)).toFixed(1)} 91 222)`;
      lgR=`translate(${(-wd*2*s1).toFixed(2)} ${(-9*Math.max(0,-s1)).toFixed(2)}) rotate(${(kick*Math.max(0,-s1)).toFixed(1)} 129 222)`;
      armL=`rotate(${(-12-20*s1).toFixed(1)} 82 172)`;armR=`rotate(${(12-20*s1).toFixed(1)} 138 172)`;
      const sy=1-.045*(1-a1),sx=1+.035*(1-a1);
      all=`translate(0 ${(-5*a1).toFixed(2)}) rotate(${(-6*s1+wd*4).toFixed(2)} 110 258) translate(110 258) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-110 -258)`;
      head=`rotate(${(3.5*s1+wd*2).toFixed(2)} 110 150)`;m="smile";eyes=`translate(${(wd*5).toFixed(1)} 0)`;
      earR=`rotate(${(9*s1).toFixed(1)} 154 70)`}
    /* reacciones */
    const burst=(x,y,r,n,col,rot,txt,ts)=>{let d="";for(let i=0;i<n*2;i++){const an=i*Math.PI/n+rot,rr=i%2?r*.62:r;d+=(i?"L":"M")+(x+Math.cos(an)*rr).toFixed(1)+" "+(y+Math.sin(an)*rr).toFixed(1)}return `<path d="${d}Z" fill="${col}" stroke="#1C2033" stroke-width="3.5" stroke-linejoin="round"/><text x="${x}" y="${y+ts*.36}" text-anchor="middle" font-family="BRIC,sans-serif" font-weight="800" font-size="${ts}" fill="#FFFDF8" stroke="#1C2033" stroke-width="4" paint-order="stroke" transform="rotate(-8 ${x} ${y})">${txt}</text>`};
    const eob=x=>1+2.70158*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2);
    if(rx==="ok"&&age<1600){const q=age/1600,tt=age/1000;happy=true;m="big";let y=0,sx=1,sy=1;
      if(tt<.12){const k=tt/.12;sx=1+.12*k;sy=1-.14*k}else if(tt<.5){const k=(tt-.12)/.38;y=-48*Math.sin(Math.PI*k);sx=1-.06*Math.sin(Math.PI*k);sy=1+.1*Math.sin(Math.PI*k)}else if(tt<.7){const k=(tt-.5)/.2;sx=1+.15*Math.sin(Math.PI*k);sy=1-.15*Math.sin(Math.PI*k)}
      all=`translate(0 ${y.toFixed(1)}) ${sc(110,258,sx.toFixed(3),sy.toFixed(3))}`;armR=`rotate(${(-118+14*Math.sin(tt*20)).toFixed(1)} 138 172)`;armL=`rotate(${(118-14*Math.sin(tt*20)).toFixed(1)} 82 172)`;earR=`rotate(${(10*Math.sin(tt*14)).toFixed(1)} 154 70)`;
      const k=eob(Math.min(1,tt/.32)),op=Math.max(0,1-Math.max(0,q-.75)*4);
      let lines="";for(let i=0;i<12;i++){const an=i*Math.PI/6;lines+=`<path d="M${(110+Math.cos(an)*95*k).toFixed(1)} ${(120+Math.sin(an)*105*k).toFixed(1)}L${(110+Math.cos(an)*(118*k+8)).toFixed(1)} ${(120+Math.sin(an)*(128*k+8)).toFixed(1)}" stroke="#1C2033" stroke-width="3.5" stroke-linecap="round"/>`}
      let stars="";for(let i=0;i<5;i++){const an=-2.5+i*.5,d=40+tt*190;stars+=star(110+Math.cos(an)*d,96+Math.sin(an)*d,9,1).replace('stroke-width="2"','stroke-width="2.5"').replace('opacity="1.00"',`transform="rotate(${(tt*240+i*40).toFixed(0)} ${(110+Math.cos(an)*d).toFixed(1)} ${(96+Math.sin(an)*d).toFixed(1)})"`)}
      fx=`<g opacity="${op.toFixed(2)}">${lines}${stars}${burst(22,64,46*k,10,"#FFD43B",tt*.5,"¡BIEN!",21*k)}</g>`}
    else if(rx==="cheer"&&age<2400){const tt=age/1000;
      if(tt<.45){const k=Math.min(1,tt/.2);head=`translate(${(6*Math.sin(tt*22)*(1-tt/.45)).toFixed(1)} ${(4*k).toFixed(1)})`;m="sad";bL="rotate(-14 90 77)";bR="rotate(14 130 77)"}
      else{const k=eob(Math.min(1,(tt-.45)/.3)),b=Math.sin((tt-.45)*9);happy=true;m="big";armR=`rotate(${(-100*k+8*b).toFixed(1)} 138 172)`;armL=`rotate(${(14).toFixed(0)} 82 172)`;
        head=`translate(0 ${(3*b).toFixed(1)}) rotate(${(-4*k).toFixed(1)} 110 150)`;all=`translate(0 ${(-4*Math.abs(b)*k).toFixed(1)})`;bL="rotate(-6 90 77)";bR="rotate(6 130 77)";
        const kk=eob(Math.min(1,(tt-.45)/.3)),op=Math.max(0,1-Math.max(0,tt-1.9)*2);fx=`<g opacity="${op.toFixed(2)}">${burst(26,64,48*kk,10,"#BBF7D0",tt*.4,"¡TÚ PUEDES!",15*kk)}</g>`}}
    else if(rx==="no"){const tt=age/1000,k=Math.min(1,tt/.35);head=`translate(${(7*Math.sin(tt*18)*Math.exp(-tt*2.4)).toFixed(1)} ${(7*k).toFixed(1)}) rotate(${(6*k).toFixed(1)} 110 150)`;all=sc(110,258,(1+.04*k).toFixed(3),(1-.05*k).toFixed(3));m="sad";bL="rotate(-18 90 77)";bR="rotate(18 130 77)";
      earR=`rotate(${(26*k).toFixed(1)} 154 70)`;
      const kk=eob(Math.min(1,tt/.3));fx=`${burst(24,66,42*kk,9,"#D5D9E0",-tt*.3,"¡UPS!",20*kk)}<path d="M168 70q8 8 0 16M178 64q10 12 0 24" stroke="#1C2033" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="${Math.min(1,tt*3).toFixed(2)}"/>`;
      if(c.sweat){c.sweat.setAttribute("opacity",1);T(c.sweat,`translate(0 ${Math.min(10,tt*14).toFixed(1)})`)}}
    else if(rx==="fire"&&age<2300){const q=age/2300,tt=age/1000;happy=true;m="open";all=`translate(0 ${(-12*Math.abs(Math.sin(q*Math.PI*4))).toFixed(1)})`;armR=`rotate(-120 138 172)`;armL=`rotate(120 82 172)`;
      for(let i=0;i<7;i++){const x=40+i*23,h=70+18*Math.sin(now/90+i*1.7);aura+=`<path d="M${x} 252Q${x-14} ${(252-h*.6).toFixed(0)} ${x+6} ${(252-h).toFixed(0)}Q${x+22} ${(252-h*.5).toFixed(0)} ${x+12} 252Z" fill="${i%2?"#FF8A1E":"#FFC800"}" stroke="#1C2033" stroke-width="3" opacity="${(1-Math.max(0,q-.8)*5).toFixed(2)}"/>`}
      const k=eob(Math.min(1,tt/.3));fx=`<g opacity="${(1-Math.max(0,q-.8)*5).toFixed(2)}">${burst(18,62,50*k,11,"#FF6A1A",tt*.4,"¡RACHA!",18*k)}</g>`}
    /* ===== emociones (una vez con data-rx, o de fondo con data-mood) ===== */
    const md=svg.dataset.mood,emo=(rx==="happy"||rx==="sad"||rx==="angry")&&age<(rx==="happy"?2000:2600)?rx:(!rx||age>2600)&&md?md:"";
    if(emo==="happy"){const tt=now/1000;happy=true;m="big";const hop=Math.abs(Math.sin(tt*5.2));
      all=`translate(0 ${(-7*hop).toFixed(2)}) ${sc(110,258,(1+.03*(1-hop)).toFixed(3),(1-.035*(1-hop)).toFixed(3))}`;armR=`rotate(${(-115+16*Math.sin(tt*10)).toFixed(1)} 138 172)`;armL=`rotate(${(115-16*Math.sin(tt*10)).toFixed(1)} 82 172)`;
      earR=`rotate(${(8*Math.sin(tt*9)).toFixed(1)} 154 70)`;earL=`rotate(${(-8*Math.sin(tt*9)).toFixed(1)} 66 70)`;head=`rotate(${(5*Math.sin(tt*5.2)).toFixed(1)} 110 150)`;
      const hs=[0,1,2].map(i=>{const ph=((tt*0.7+i/3)%1),x=50+i*60+10*Math.sin(tt*2+i),y=120-ph*60,o=(1-ph).toFixed(2);return `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(.7+ph*.5).toFixed(2)})" d="M0 4C-6-4-14 2-8 9L0 16 8 9C14 2 6-4 0 4Z" fill="#FF6B8B" stroke="#1C2033" stroke-width="2.4" opacity="${o}"/>`}).join("");fx=hs}
    else if(emo==="sad"){const tt=now/1000;m="sad";bL="rotate(-20 90 77)";bR="rotate(20 130 77)";
      head=`translate(0 ${(7+1.2*Math.sin(tt*1.6)).toFixed(2)}) rotate(${(-5+2*Math.sin(tt*.8)).toFixed(1)} 110 150)`;body=sc(110,243,1,(1+.012*Math.sin(tt*1.6)).toFixed(3));
      earR="rotate(34 154 70)";earL="rotate(-34 66 70)";armR="rotate(10 138 172)";armL="rotate(-10 82 172)";eyes="translate(0 4)";
      const ph=(tt*.55)%1,ty=104+ph*60;fx=`<path d="M86 ${ty.toFixed(1)}c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z" fill="#7FC8FF" stroke="#1C2033" stroke-width="2.2" opacity="${(1-ph).toFixed(2)}"/>`}
    else if(emo==="angry"){const tt=now/1000;m="flat";ang=true;bL="rotate(22 90 77) translate(0 3)";bR="rotate(-22 130 77) translate(0 3)";
      const tr=Math.sin(tt*38)*1.6;all=`translate(${tr.toFixed(2)} 0)`;armR="rotate(62 138 172)";armL="rotate(-62 82 172)";
      const st=Math.max(0,Math.sin(tt*4));if(c.legR)T(c.legR,`translate(0 ${(-7*st).toFixed(1)})`);
      const puff=i=>{const ph=((tt*.9+i*.5)%1),x=(i?168:52)+(i?1:-1)*ph*14,y=86-ph*34;return `<g opacity="${(1-ph).toFixed(2)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(.6+ph*.7).toFixed(2)})"><circle r="9" fill="#FFFDF8" stroke="#1C2033" stroke-width="2.4"/><circle cx="9" cy="-4" r="7" fill="#FFFDF8" stroke="#1C2033" stroke-width="2.4"/></g>`};
      fx=`<ellipse cx="110" cy="112" rx="58" ry="46" fill="#FF3B30" opacity=".16"/>${puff(0)}${puff(1)}<path d="M146 58l6 6M156 52l-2 9M142 70l9-2" stroke="#E8453C" stroke-width="4" stroke-linecap="round"/>`}
    /* e31 · caricias y gestos de reposo */
    let e31b=null;
    if((rx==="pet"||rx==="pet2")&&age<(rx==="pet2"?2400:1900)){const tt=age/1000,b=Math.exp(-tt*1.6),big=rx==="pet2";happy=true;m="big";e31b=.95;
      if(!RM){all=`translate(0 ${(-(big?16:9)*Math.abs(Math.sin(tt*7))*b).toFixed(1)}) ${sc(110,258,(1+.06*Math.sin(tt*14)*b).toFixed(3),(1-.06*Math.sin(tt*14)*b).toFixed(3))}`;
        earR=`rotate(${(-18+5*Math.sin(tt*16)).toFixed(1)} 154 70)`;earL=`rotate(${(18-5*Math.sin(tt*16)).toFixed(1)} 66 70)`;head=`rotate(${(7*Math.sin(tt*5)*b).toFixed(1)} 110 150)`;
        armR=`rotate(${(-(big?130:60)*b).toFixed(1)} 138 172)`;armL=`rotate(${((big?130:60)*b).toFixed(1)} 82 172)`}
      fx=[0,1,2,3,4].slice(0,big?5:3).map(i=>{const ph=Math.min(1,Math.max(0,tt*1.1-i*.16)),x=60+i*(big?25:45),y=96-ph*70;return ph<=0?"":`<path transform="translate(${x} ${y.toFixed(1)}) scale(${(.8+ph*.6).toFixed(2)})" d="M0 4C-6-4-14 2-8 9L0 16 8 9C14 2 6-4 0 4Z" fill="#FF6B8B" stroke="#1C2033" stroke-width="2.4" opacity="${(1-ph).toFixed(2)}"/>`}).join("")}
    else if(!RM&&rx&&rx.length>3&&rx[0]==="i"&&age<2600){const tt=age/1000,a=Math.sin(Math.min(1,tt/2.4)*Math.PI);
      if(rx==="iear"){earR=`rotate(${(-22*Math.sin(tt*14)*a).toFixed(1)} 154 70)`;earL=`rotate(${(14*Math.sin(tt*11+1)*a).toFixed(1)} 66 70)`;head=`rotate(${(-6*a).toFixed(1)} 110 150)`}
      else if(rx==="ilook"){const d=svg.dataset.rxd==="r"?1:-1;head=`rotate(${(10*d*a).toFixed(1)} 110 150) translate(0 ${(-3*a).toFixed(1)})`;eyes=`translate(${(5*d*a).toFixed(1)} ${(-4*a).toFixed(1)})`;bL=`translate(0 ${(-3*a).toFixed(1)})`;bR=bL}
      else if(rx==="iyawn"){shut=a>.35;m=a>.55?"open":a>.25?"o":"smile";head=`rotate(${(-5*a).toFixed(1)} 110 150) translate(0 ${(-2*a).toFixed(1)})`;armR=`rotate(${(-120*a).toFixed(1)} 138 172)`;armL=`rotate(${(120*a).toFixed(1)} 82 172)`;all=sc(110,258,1,(1+.04*a).toFixed(3))}
      else if(rx==="iwave"){happy=true;m="big";armR=`rotate(${(-140*a+18*Math.sin(tt*12)*a).toFixed(1)} 138 172)`;head=`rotate(${(4*Math.sin(tt*6)*a).toFixed(1)} 110 150)`}}
    if(c.e31k==null)c.e31k=svg.querySelector(".mz-blush")||0;if(c.e31k){if(c.e31o==null)c.e31o=c.e31k.getAttribute("opacity")||".5";const want=e31b!=null?String(e31b):c.e31o;if(c.e31k.getAttribute("opacity")!==want)c.e31k.setAttribute("opacity",want)}
    /* movimientos extra de reposo: voltea a los lados y se estira de vez en cuando (en el inicio) */
    if(!RM&&!rx&&!emo&&!tk&&svg.dataset.walk!=="1"){if(!c.look)c.look=now+5000+Math.random()*6000;if(now>c.look){const k=(now-c.look)/1600;if(k>1)c.look=now+7000+Math.random()*8000;else{const a=Math.sin(k*Math.PI);head=`rotate(${(9*a*(c.ph>.5?1:-1)).toFixed(1)} 110 150)`;eyes=`translate(${(4*a*(c.ph>.5?1:-1)).toFixed(1)} 0)`}}
      if(svg.closest(".h60-mz")){if(!c.str)c.str=now+9000+Math.random()*8000;if(now>c.str){const k=(now-c.str)/1500;if(k>1)c.str=now+20000+Math.random()*15000;else{const a=Math.sin(k*Math.PI);armR=`rotate(${(-150*a).toFixed(1)} 138 172)`;armL=`rotate(${(150*a).toFixed(1)} 82 172)`;all=sc(110,258,1,(1+.05*a).toFixed(3));shut=a>.5;m=a>.5?"o":m}}}}
    if(rx!=="no"&&c.sweat&&c.sweat.getAttribute("opacity")==="1"){c.sweat.setAttribute("opacity",0);T(c.sweat,"")}
    T(c.all,all);T(c.head,head);T(c.legL,lgL);if(!ang)T(c.legR,lgR);T(c.earL,earL);T(c.body,body);T(c.armR,armR);T(c.armL,armL);T(c.eyes,eyes);T(c.earR,earR);T(c.browL,bL);T(c.browR,bR);
    if(c.happy){c.happy.setAttribute("opacity",happy?1:0);if(c.eyes)c.eyes.setAttribute("opacity",happy||shut?0:1)}if(!c.shutEl)c.shutEl=svg.querySelector(".mz-eyesShut");if(c.shutEl)c.shutEl.setAttribute("opacity",shut&&!happy?1:0);if(!c.anger)c.anger=svg.querySelector(".mz-anger");if(c.anger)c.anger.setAttribute("opacity",ang?1:0);
    mouth(c,m);if(c.fx&&c.fx._h!==fx){c.fx.innerHTML=fx;c.fx._h=fx}if(c.aura&&c.aura._h!==aura){c.aura.innerHTML=aura;c.aura._h=aura}
  });
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);

/* ---------- reacción en las lecciones: tu compañero aparece sobre la respuesta ---------- */
let rxEl=null,rxT=null;
function rxShow(kind,combo){const av=(((S.profile&&S.profile.av)|0)%4+4)%4;
  if(!rxEl){rxEl=document.createElement("div");rxEl.className="rx48";document.body.appendChild(rxEl)}
  rxEl.innerHTML=MZ_SPECIES.build(MZ_SPECIES.list[av],"#2E2430").replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')+(kind==="fire"?`<b class="rx48-c">${combo} seguidas</b>`:"");
  const s=rxEl.querySelector("svg");s.dataset.rx=kind;s.dataset.rxt=performance.now();
  const d=document.querySelector(".dock.fb");const h=d?d.getBoundingClientRect().height:200;rxEl.style.bottom=(h-24)+"px";
  rxEl.classList.remove("out");rxEl.classList.add("in",kind==="no"?"no":"ok");rxEl.classList.toggle("no",kind==="no");document.body.classList.add("rx48on");
  clearTimeout(rxT);if(kind!=="no")rxT=setTimeout(rxHide,kind==="fire"?2400:1700)}
function rxHide(){if(!rxEl)return;rxEl.classList.add("out");document.body.classList.remove("rx48on");setTimeout(()=>{if(rxEl&&rxEl.classList.contains("out")){rxEl.remove();rxEl=null}},250)}
H.rxShow=rxShow;
if(typeof answer==="function"){const _a=answer;answer=function(ok){const r=_a.apply(this,arguments);try{if(lesson&&!lesson.exam&&tab==="path"){lesson._c49=ok?(lesson._c49|0)+1:0;const c=lesson._c49;if(ok)setTimeout(()=>rxShow(c>=3&&c%3===0?"fire":"ok",c),60);else rxHide()}}catch(e){window.__hc&&__hc(e)}return r}}
const _r=render;render=function(){_r.apply(this,arguments);try{if(rxEl&&(!lesson||!lesson.ans||tab!=="path"))rxHide();const f=document.querySelector('.m48-co svg');if(f&&!f.dataset.rx){f.dataset.rx='no';f.dataset.rxt=performance.now()}}catch(e){window.__hc&&__hc(e)}};
})();
