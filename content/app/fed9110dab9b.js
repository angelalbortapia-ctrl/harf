/* v97 · mascota viva: se mueve siempre, más gestos, reacciones al tocarla, piensa y habla como tutor */
(function(){
const B=window.HarfMascot;if(typeof B!=="function"||typeof gsap==="undefined"||B.__v97)return;
const NS="http://www.w3.org/2000/svg",rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const RM=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};
const HEART="M0 6C-7 0-8-5-4.5-7.2C-2-8.6 0-7 0-4.6C0-7 2-8.6 4.5-7.2C8-5 7 0 0 6Z";
const STAR="M0-8L2.3-2.4L8.2-2.4L3.5 1.2L5.2 7.4L0 3.9L-5.2 7.4L-3.5 1.2L-8.2-2.4L-2.3-2.4Z";
const intro={};
function el(tag,at,parent){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);parent&&parent.appendChild(e);return e}
function wrap(node,cls){const g=document.createElementNS(NS,"g");g.setAttribute("class",cls);node.parentNode.insertBefore(g,node);g.appendChild(node);return g}
const night=()=>{const h=new Date().getHours();return h>=22||h<6};
class Mz2 extends B{
  constructor(host,opt={}){super(host,opt);try{host.__mz=this;this._v97()}catch(e){console.warn("v97",e)}}
  _v97(){
    const $=this.$,rm=RM();this._t=[];
    /* capas extra que se suman a los movimientos que ya tiene */
    $.live=wrap($.all,"mz2-live");gsap.set($.live,{svgOrigin:"110 258"});
    $.hl=wrap($.head,"mz2-hl");gsap.set($.hl,{svgOrigin:"110 150"});
    $.gaze=wrap($.eyesO,"mz2-gaze");
    const eyesG=$.eyesO.closest(".mz-eyes")||$.eyesO.parentNode.parentNode;
    const ex=this.sp.eye==="small"?[86,134]:[88,132];
    $.love=el("g",{class:"mz2-love",opacity:"0"},eyesG);ex.forEach(x=>el("path",{d:HEART,transform:`translate(${x} 101) scale(1.85)`,fill:"#FF4F7E",stroke:"#B8264F","stroke-width":".9"},$.love));
    $.stary=el("g",{class:"mz2-stary",opacity:"0"},eyesG);ex.forEach(x=>el("path",{d:STAR,transform:`translate(${x} 99) scale(1.55)`,fill:"#FFC93C",stroke:"#B07800","stroke-width":".9"},$.stary));
    $.tear=el("path",{class:"mz2-tear",d:"M0-6c2.6 3.8 4.2 6.4 4.2 8.6a4.2 4.2 0 0 1-8.4 0c0-2.2 1.6-4.8 4.2-8.6z",fill:"#8FD2F7",stroke:"#3D8FC4","stroke-width":"1.2",opacity:"0"},$.head);
    $.tear2=$.tear.cloneNode();$.head.appendChild($.tear2);
    this._ptr=0;this._pm2=()=>{this._ptr=Date.now()};window.addEventListener("pointermove",this._pm2,{passive:true});
    if(!rm){
      /* se balancea suave todo el tiempo */
      this.tlSway=gsap.timeline({repeat:-1,yoyo:true,defaults:{ease:"sine.inOut"}});
      this.tlSway.fromTo($.live,{rotation:-1.3,x:-.8},{rotation:1.3,x:.8,duration:2.6});
      this._sacc();
      /* entra con estilo, sin repetirlo en cada pantalla */
      const key=(this.host.id||this.host.className||"mz").slice(0,40),now=Date.now();
      if(!intro[key]||now-intro[key]>30000){intro[key]=now;this.enter()}
    }
    /* mantener el dedo encima: abrazo */
    let lp=null,sx=0,sy=0,held=false;
    $.wrap.addEventListener("pointerdown",e=>{sx=e.clientX;sy=e.clientY;held=false;clearTimeout(lp);
      lp=setTimeout(()=>{if(this.dead||this.state==="sleep"||this.talking)return;held=true;this.petStart();},560)});
    $.wrap.addEventListener("pointermove",e=>{if(Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)>14)clearTimeout(lp)},{passive:true});
    const up=()=>{clearTimeout(lp)};$.wrap.addEventListener("pointerup",up);$.wrap.addEventListener("pointercancel",up);
    $.wrap.addEventListener("click",e=>{if(held){held=false;e.stopImmediatePropagation();return}
      /* panza: cosquillas, si la pantalla no le dio otro uso */
      if(this.opt.onTap||this.state==="sleep"||this.talking)return;const r=$.svg.getBoundingClientRect();if(!r.height)return;
      if((e.clientY-r.top)/r.height*280>=150){e.stopImmediatePropagation();this.tickle()}},true);
    /* tutor: mientras la IA piensa, la mascota piensa */
    this._mo=new MutationObserver(()=>{const on=this.host.classList.contains("v89-thinking");if(on&&this.state!=="thinking")this.thinkOn();else if(!on&&this.state==="thinking")this.thinkOff()});
    this._mo.observe(this.host,{attributes:true,attributeFilter:["class"]});
  }
  _later(f,ms){const t=setTimeout(()=>{if(!this.dead)f()},ms);this._t.push(t);return t}
  /* la mirada se mueve sola cuando nadie la toca */
  _sacc(){const go=()=>{if(this.dead)return;const $=this.$;
      if(Date.now()-this._ptr>2500&&(this.state==="idle"||this.state==="fidget")){const x=pick([0,0,rnd(-2.6,2.6),rnd(-2.6,2.6)]),y=rnd(-1.6,1.6);
        gsap.to($.gaze,{x,y,duration:.11,ease:"power2.out"});gsap.to($.hl,{rotation:x*.9,duration:.7,ease:"sine.inOut"})}
      this._later(go,rnd(900,3200))};this._later(go,1200)}
  eyes(n){const $=this.$;if(n==="love"||n==="star"){super.eyes("none");gsap.set($.love,{opacity:n==="love"?1:0});gsap.set($.stary,{opacity:n==="star"?1:0});
      gsap.fromTo(n==="love"?$.love:$.stary,{scale:.4,transformOrigin:"50% 50%"},{scale:1,duration:.35,ease:"back.out(3)"});return}
    if($.love){gsap.set([$.love,$.stary],{opacity:0})}super.eyes(n)}
  enter(){const $=this.$;gsap.fromTo($.live,{scale:.25,y:40,opacity:0},{scale:1.08,y:-10,opacity:1,duration:.34,ease:"back.out(2)",onComplete:()=>{
      gsap.to($.live,{scale:1,y:0,duration:.6,ease:"elastic.out(1,.45)"});this._fx("puff",4);this._fx("star",4,110,90)}})}
  _killMoves(){if(this._bub&&this.state==="thinking"){const g=this._bub;this._bub=null;if(this.tlDots){this.tlDots.kill();this.tlDots=null}g.remove();if(this.$.gaze)gsap.to(this.$.gaze,{x:0,y:0,duration:.2})}return super._killMoves()}
  /* ---- gestos sueltos ---- */
  _fid(build){const $=this.$;if(this.dead||this.state!=="idle"||this.talking)return;this.state="fidget";this.tlIdle&&this.tlIdle.pause();
    const tl=gsap.timeline({onComplete:()=>{if(this.state==="fidget"){this.state="idle";this.mouth("smile");this.eyes("open");this.brows("normal");this.tlIdle&&this.tlIdle.resume()}}});
    build(tl,$);this.tlAct=tl;return tl}
  _fidgetLoop(){const go=()=>{if(this.dead)return;
      if(this.state==="idle"&&!this.talking){const L=["lookAround","earFlick","tailFlick","groom","stretch","yawn","hop","sneeze","wink","spin","heartPop","wiggle","curious","lookAround","hop","wink"];
        if(night())L.push("yawn","yawn","stretch");const f=pick(L);this[f]&&this[f]()}
      this._ft=setTimeout(go,rnd(3800,7000))};this._ft=setTimeout(go,3500)}
  yawn(){return this._fid((tl,$)=>{tl.add(()=>{this.eyes("shut");this.mouth("o")}).to($.hl,{rotation:-5,y:-3,duration:.45,ease:"sine.out"}).add(()=>this.mouth("big"))
      .to($.armL,{rotation:118,duration:.45,ease:"power2.out"},"<").to($.body,{scaleY:1.05,duration:.5},"<").to({}, {duration:.7})
      .add(()=>{this.mouth("o");this._fx("z",1)}).to($.armL,{rotation:0,duration:.4}).to($.hl,{rotation:0,y:0,duration:.4},"<").to($.body,{scaleY:1,duration:.4},"<")
      .add(()=>{this.mouth("smile");this.eyes("open")}).to([$.eyeL,$.eyeR],{scaleY:.4,transformOrigin:"50% 50%",duration:.12,yoyo:true,repeat:3})})}
  hop(){return this._fid((tl,$)=>{tl.add(()=>{this.eyes("happy");this.mouth("big");this._tail(2,2.4)});
      for(let i=0;i<2;i++)tl.to($.all,{scaleY:.9,scaleX:1.07,y:3,duration:.1,ease:"power2.in"}).to($.all,{y:-22,scaleY:1.06,scaleX:.95,duration:.2,ease:"power2.out"}).to($.shadow,{attr:{rx:38},opacity:.6,duration:.2},"<")
        .to($.all,{y:0,scaleY:.93,scaleX:1.05,duration:.16,ease:"power2.in"}).to($.shadow,{attr:{rx:50},opacity:1,duration:.16},"<");
      tl.to($.all,{scaleY:1,scaleX:1,duration:.35,ease:"elastic.out(1,.4)"}).add(()=>this._tail(1,1))})}
  sneeze(){return this._fid((tl,$)=>{tl.add(()=>{this.eyes("shut");this.mouth("o");this.brows("up")})
      .to($.hl,{rotation:-4,y:-2,duration:.3}).to($.hl,{rotation:-7,y:-4,duration:.3}).to($.hl,{rotation:-10,y:-6,duration:.35})
      .add(()=>{this.mouth("big");this._fx("puff",5);this.hap&&this.hap(8)}).to($.hl,{rotation:9,y:5,duration:.08,ease:"power3.in"}).to($.all,{x:-5,duration:.08},"<")
      .to([$.earL,$.earR],{rotation:i=>i?22:-22,duration:.08},"<").to([$.earL,$.earR],{rotation:0,duration:.6,ease:"elastic.out(1,.3)"})
      .to($.hl,{rotation:0,y:0,duration:.45,ease:"elastic.out(1,.5)"},"<").to($.all,{x:0,duration:.3},"<").add(()=>{this.eyes("open");this.mouth("smile");this.brows("normal")})
      .to([$.eyeL,$.eyeR],{scaleY:.1,transformOrigin:"50% 50%",duration:.07,yoyo:true,repeat:3})})}
  wink(){return this._fid((tl,$)=>{tl.to([$.gaze],{x:0,y:0,duration:.1}).to($.hl,{rotation:7,duration:.25},"<").add(()=>this.mouth("big"))
      .to($.eyeR,{scaleY:.06,transformOrigin:"50% 50%",duration:.08}).add(()=>this._fx("heart",1,150,70)).to({}, {duration:.4})
      .to($.eyeR,{scaleY:1,duration:.12}).to($.hl,{rotation:0,duration:.35},"+=.15")})}
  spin(){return this._fid((tl,$)=>{tl.add(()=>{this.eyes("happy");this.mouth("big");this._tail(2.6,3)})
      .to($.all,{y:-14,duration:.2,ease:"power2.out"}).to($.all,{scaleX:-1,duration:.22,ease:"power1.inOut"},"<").to($.all,{scaleX:1,duration:.22,ease:"power1.inOut"})
      .to($.all,{scaleX:-1,duration:.2}).to($.all,{scaleX:1,duration:.2}).to($.all,{y:0,duration:.25,ease:"bounce.out"},"-=.15")
      .add(()=>{this._fx("puff",3);this.eyes("x");this.mouth("o")}).to($.hl,{rotation:-6,duration:.18,yoyo:true,repeat:3}).add(()=>this._tail(1,1))})}
  heartPop(){return this._fid((tl,$)=>{tl.add(()=>{this.eyes("love");this.mouth("smile")}).to($.blush,{opacity:.95,duration:.3},"<")
      .to($.hl,{rotation:-6,duration:.4,yoyo:true,repeat:3,ease:"sine.inOut"}).add(()=>this._fx("heart",3,110,70),.2).to($.blush,{opacity:.5,duration:.4})})}
  wiggle(){return this._fid((tl,$)=>{tl.add(()=>{this.eyes("happy");this.mouth("big");this._fx("note",2)});
      for(let i=0;i<3;i++)tl.to($.body,{rotation:7,duration:.18,ease:"sine.inOut"}).to($.armL,{rotation:40,duration:.18},"<").to($.armR,{rotation:-15,duration:.18},"<").to($.hl,{rotation:-5,duration:.18},"<")
        .to($.body,{rotation:-7,duration:.18,ease:"sine.inOut"}).to($.armL,{rotation:15,duration:.18},"<").to($.armR,{rotation:-40,duration:.18},"<").to($.hl,{rotation:5,duration:.18},"<");
      tl.to([$.body,$.armL,$.armR,$.hl],{rotation:0,duration:.3})})}
  curious(){return this._fid((tl,$)=>{tl.add(()=>{this.brows("up");this.mouth("o")}).to($.hl,{rotation:13,duration:.4,ease:"back.out(2)"}).to([$.earL,$.earR],{rotation:i=>i?-10:10,duration:.3},"<")
      .to($.gaze,{x:2,y:-1,duration:.2},"<").to({}, {duration:.8}).add(()=>this.mouth("smile")).to($.hl,{rotation:0,duration:.4}).to([$.earL,$.earR],{rotation:0,duration:.4},"<")})}
  /* ---- al tocarla: cada toque seguido cambia la reacción ---- */
  poke(){const now=Date.now();this._pk=now-(this._pkT||0)<2600?(this._pk||0)+1:1;this._pkT=now;
    const n=this._pk;if(n>=5){this._pk=0;return this.dizzy()}if(n===4)return this.love();if(n===3)return this.spinBig();if(n===2)return this.giggle();return super.poke()}
  giggle(){const $=this.$;this._killMoves();this._reset(.08);this.state="giggle";this.eyes("happy");this.mouth("big");this.brows("up");this.hap&&this.hap([8,30,8]);this._tail(2,2.4);
    this.tlAct=gsap.timeline({onComplete:()=>this._done()});
    this.tlAct.to($.all,{y:-8,duration:.1}).to($.all,{y:0,duration:.25,ease:"bounce.out"});
    for(let i=0;i<4;i++)this.tlAct.to($.head,{rotation:i%2?6:-6,duration:.09},i?">":0);
    this.tlAct.to($.armL,{rotation:-30,duration:.15},0).to($.armR,{rotation:30,duration:.15},0).add(()=>this._fx("heart",2,110,80),.15).to({}, {duration:.3}).to([$.head,$.armL,$.armR],{rotation:0,duration:.3});
    return this.tlAct}
  spinBig(){const $=this.$;this._killMoves();this._reset(.06);this.state="spin";this.eyes("happy");this.mouth("big");this.hap&&this.hap([12]);this._tail(2.6,3);
    this.tlAct=gsap.timeline({onComplete:()=>this._done()});
    this.tlAct.to($.all,{scaleY:.88,scaleX:1.08,y:4,duration:.1}).to($.all,{y:-40,scaleY:1.05,scaleX:.95,duration:.25,ease:"power2.out"}).to($.shadow,{attr:{rx:32},opacity:.5,duration:.25},"<")
      .to($.armL,{rotation:120,duration:.2},"<").to($.armR,{rotation:-120,duration:.2},"<");
    for(let i=0;i<3;i++)this.tlAct.to($.all,{scaleX:-.95,duration:.08,ease:"none"},i?">":"<").to($.all,{scaleX:.95,duration:.08,ease:"none"});
    this.tlAct.add(()=>this._fx("star",6)).to($.all,{y:0,scaleY:.9,scaleX:1.08,duration:.2,ease:"power2.in"}).add(()=>this._fx("puff",4))
      .to($.all,{scaleY:1,scaleX:1,duration:.4,ease:"elastic.out(1,.4)"}).to($.shadow,{attr:{rx:50},opacity:1,duration:.3},"<").to([$.armL,$.armR],{rotation:0,duration:.3},"<");
    return this.tlAct}
  love(){const $=this.$;this._killMoves();this._reset(.08);this.state="love";this.eyes("love");this.mouth("smile");this.brows("up");this.hap&&this.hap([6,40,6]);
    gsap.to($.blush,{opacity:.95,duration:.3});this._tail(.8,.8);
    this.tlAct=gsap.timeline({onComplete:()=>{gsap.to($.blush,{opacity:.5,duration:.4});this._done()}});
    this.tlAct.to($.armL,{rotation:-34,duration:.3,ease:"back.out(2)"}).to($.armR,{rotation:34,duration:.3,ease:"back.out(2)"},"<").to($.all,{scaleX:1.04,scaleY:.97,duration:.3},"<")
      .add(()=>this._fx("heart",5,110,80)).to($.head,{rotation:-7,duration:.45,yoyo:true,repeat:3,ease:"sine.inOut"}).to([$.armL,$.armR,$.head],{rotation:0,duration:.35}).to($.all,{scaleX:1,scaleY:1,duration:.35},"<");
    return this.tlAct}
  dizzy(){const $=this.$;this._killMoves();this._reset(.08);this.state="dizzy";this.eyes("x");this.mouth("o");this.brows("sad");this.hap&&this.hap([20,40,20]);
    const st=[0,1,2].map(i=>el("path",{d:STAR,fill:"#FFC93C",stroke:"#B07800","stroke-width":"1",opacity:"0"},$.head));const p={a:0};
    gsap.to(st,{opacity:1,duration:.2});
    gsap.to(p,{a:Math.PI*6,duration:2,ease:"none",onUpdate:()=>st.forEach((s,i)=>{const a=p.a+i*2.09;s.setAttribute("transform",`translate(${110+Math.cos(a)*42} ${50+Math.sin(a)*9}) scale(${.8+.25*Math.sin(a)})`)}),
      onComplete:()=>gsap.to(st,{opacity:0,duration:.25,onComplete:()=>st.forEach(s=>s.remove())})});
    this.tlAct=gsap.timeline({onComplete:()=>this._done()});
    this.tlAct.to($.all,{rotation:6,duration:.3,ease:"sine.inOut"}).to($.all,{rotation:-6,duration:.5,ease:"sine.inOut",yoyo:true,repeat:2}).to($.all,{rotation:0,duration:.3})
      .add(()=>{this.eyes("open");this.mouth("flat")}).to($.head,{rotation:8,duration:.07,yoyo:true,repeat:5}).add(()=>{this.mouth("smile");this.brows("normal")});
    return this.tlAct}
  tickle(){const $=this.$;this._killMoves();this._reset(.08);this.state="tickle";this.eyes("happy");this.mouth("big");this.brows("up");this.hap&&this.hap([6,25,6,25,6]);this._tail(2.4,3);
    this.tlAct=gsap.timeline({onComplete:()=>this._done()});
    this.tlAct.to($.armL,{rotation:-50,duration:.12}).to($.armR,{rotation:50,duration:.12},"<").to($.all,{scaleX:1.06,scaleY:.94,duration:.1},"<");
    for(let i=0;i<6;i++)this.tlAct.to($.all,{x:i%2?3:-3,rotation:i%2?2:-2,duration:.06,ease:"none"});
    this.tlAct.add(()=>this._fx("heart",2,110,150)).to($.all,{x:0,rotation:0,scaleX:1,scaleY:1,duration:.3,ease:"elastic.out(1,.4)"}).to([$.armL,$.armR],{rotation:0,duration:.3},"<");
    return this.tlAct}
  /* ---- al fallar dos veces seguidas, una lagrimita ---- */
  sad(){const now=Date.now(),again=now-(this._sadT||0)<25000;this._sadT=now;const tl=super.sad.apply(this,arguments);
    if(again){const $=this.$,x0=this.sp.eye==="small"?86:88,x1=this.sp.eye==="small"?134:132;
      [[$.tear,x0],[$.tear2,x1]].forEach(([t,x],i)=>gsap.fromTo(t,{x:x+(i?3:-3),y:110,opacity:0,scale:.6},{opacity:1,scale:1,duration:.2,delay:.25+i*.15,onComplete:()=>gsap.to(t,{y:150,opacity:0,duration:.9,ease:"power1.in"})}))}
    return tl}
  happy(){this._sadT=0;return super.happy.apply(this,arguments)}
  /* ---- tutor ---- */
  think(){if(this.host.classList.contains("v89-thinking"))return this.thinkOn();return super.think.apply(this,arguments)}
  thinkOn(){const $=this.$;this._killMoves();this._reset(.15);this.state="thinking";this.eyes("open");this.mouth("flat");this.brows("think");
    gsap.to($.gaze,{x:2.4,y:-2.2,duration:.3});
    const g=this._bub=el("g",{class:"mz2-think"},$.fx);
    el("circle",{cx:"150",cy:"76",r:"4.5",fill:"#FFFDF8",stroke:"#CFC4E3","stroke-width":"2"},g);el("circle",{cx:"160",cy:"62",r:"7.5",fill:"#FFFDF8",stroke:"#CFC4E3","stroke-width":"2"},g);
    el("path",{d:"M150 40c-2-14 14-22 24-14c6-10 26-8 28 6c12 2 14 20 2 24c-2 10-18 12-24 6c-8 8-26 6-28-4c-10-2-12-16-2-18z",fill:"#FFFDF8",stroke:"#CFC4E3","stroke-width":"2.2","stroke-linejoin":"round"},g);
    const d=[164,177,190].map(x=>el("circle",{cx:String(x),cy:"44",r:"3.6",fill:"#7B6FA0"},g));
    gsap.set(g,{svgOrigin:"150 76"});gsap.fromTo(g,{opacity:0,scale:.5},{opacity:1,scale:1,duration:.35,ease:"back.out(2.5)"});
    this.tlLoop=gsap.timeline({repeat:-1});
    this.tlLoop.to($.armR,{rotation:-128,duration:.4,ease:"power2.out"},0).to($.head,{rotation:-8,duration:.5},0)
      .to($.armR,{rotation:-122,duration:.18,yoyo:true,repeat:5},.5).to($.head,{rotation:-4,duration:1,yoyo:true,repeat:1,ease:"sine.inOut"},.5).to({}, {duration:.3});
    this.tlDots=gsap.timeline({repeat:-1});d.forEach((c,i)=>this.tlDots.to(c,{attr:{cy:38},duration:.22,yoyo:true,repeat:1,ease:"sine.inOut"},i*.16));
    this._tail(.6,.7)}
  thinkOff(){const $=this.$;if(this.tlDots){this.tlDots.kill();this.tlDots=null}
    const g=this._bub;this._bub=null;if(g)gsap.to(g,{opacity:0,scale:.6,duration:.2,onComplete:()=>g.remove()});
    if(this.tlLoop){this.tlLoop.kill();this.tlLoop=null}gsap.to($.gaze,{x:0,y:0,duration:.25});
    this._killMoves();this.state="eureka";this.eyes("happy");this.mouth("big");this.brows("up");this._fx("star",3,150,60);
    this.tlAct=gsap.timeline({onComplete:()=>{this._done();this._replyTalk()}});
    this.tlAct.to($.armR,{rotation:-165,duration:.22,ease:"back.out(3)"}).to($.head,{rotation:4,duration:.22},"<").to({}, {duration:.25}).to($.armR,{rotation:0,duration:.3}).to($.head,{rotation:0,duration:.3},"<")}
  _replyTalk(){const rows=document.querySelectorAll(".v89-chat .v89-row:not(.me)"),r=rows[rows.length-1];if(!r||!this.host.isConnected)return;
    if(r.querySelector(".v89-av.pp")){this._nod();return}
    const t=(r.querySelector(".v89-b")||r).textContent||"";this.talkFor(Math.max(1200,Math.min(5200,t.length*48)))}
  _nod(){const $=this.$;gsap.timeline().to($.hl,{rotation:4,y:3,duration:.18,yoyo:true,repeat:3})}
  talkFor(ms){if(this.dead||this.state==="sleep")return;this._talkStart();clearTimeout(this._tf);this._tf=setTimeout(()=>{if(!this.talking)this._talkStop()},ms)}
  destroy(){try{this._t.forEach(clearTimeout);clearTimeout(this._tf);this._mo&&this._mo.disconnect();window.removeEventListener("pointermove",this._pm2);
      [this.tlSway,this.tlDots].forEach(t=>t&&t.kill());const $=this.$;gsap.killTweensOf([$.live,$.hl,$.gaze,$.love,$.stary,$.tear,$.tear2])}catch(e){window.__hc&&__hc(e)}
    return super.destroy()}
}
Mz2.__v97=1;window.HarfMascot=Mz2;
/* cuando suena una frase en la pestaña Tutor, la mascota la dice con la boca */
if(typeof speak==="function"){const _s=speak;speak=function(text){const r=_s.apply(this,arguments);
  try{const h=document.getElementById("v89mz"),m=h&&h.__mz;if(m&&!m.dead&&h.isConnected&&m.state!=="thinking"){const n=String(text||"").length;m.talkFor(Math.max(900,Math.min(4000,n*90)))}}catch(e){window.__hc&&__hc(e)}return r}}
})();
