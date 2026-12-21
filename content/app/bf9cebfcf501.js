/* e23 · arranque limpio: 1 acción principal en Aprender, repaso solo si quieres, selector de partes al entrar a una unidad,
   «¿Qué quieres hacer hoy?» al volver, sin calentamiento forzado ni reanudar a mitad sin avisar. */
(function(){
function lv(i,u){try{return (typeof lvlOf==="function"?lvlOf(S.lang,i):u&&u.lvl)||u&&u.lvl||"A1"}catch(_){return u&&u.lvl||"A1"}}

function e(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var LSK="harf-e23",st={};try{st=JSON.parse(localStorage.getItem(LSK)||"{}")}catch(_){window.__hc&&__hc(_)}
function sv(){try{localStorage.setItem(LSK,JSON.stringify(st))}catch(_){window.__hc&&__hc(_)}}
try{if(typeof PED!=="undefined")PED.warm=false}catch(_){window.__hc&&__hc(_)}
var PN3=["Palabras","Palabras y gramática","Escena y práctica"];
function U(){return HARF[S.lang].units}
function nxt(){var l=S.lang,u=U(),p=prog(l),c=u.findIndex(function(x,k){return !(p[k]&&p[k].done)});if(c<0)c=u.length-1;var k=Math.min(2,((p[c]&&p[c].parts)||[]).filter(Boolean).length);return {c:c,k:k}}
function curMid(ui){var c=S.cur&&S.cur[S.lang];if(c&&c.u===ui&&Array.isArray(c.steps)&&c.i>0&&c.i<c.steps.length-1&&!c.exam&&!c.review&&!c.warm&&!c.syn)return c;return null}
function due(){try{return dueList(S.lang).filter(function(k){return typeof findWord!=="function"||findWord(S.lang,k)}).length}catch(_){return 0}}
function np(ui){try{return npOf(U()[ui])}catch(_){return 3}}
var PN2=["Las letras nuevas","Leer y escribir"];window.E23pname=function(ui,p){return pname(ui,p)};
function pname(ui,p){try{if(S.lang==="tr"&&ui===0&&window.G2GUION){var t=G2GUION.partes[p].titulo;return t.split("·").slice(1).join("·").trim()||t}}catch(_){window.__hc&&__hc(_)}return np(ui)===3?PN3[p]:(PN2[p]||"Más práctica")}
function progOf(c){var tot=c.steps.filter(function(s){return !s.retry&&s.k!=="intro"&&s.k!=="wrap"}).length,pos=c.steps.slice(0,c.i).filter(function(s){return !s.retry&&s.k!=="intro"&&s.k!=="wrap"}).length+1;return {pos:Math.min(pos,tot),tot:tot}}
function lg_(n,d){try{lg(n,d||{})}catch(_){window.__hc&&__hc(_)}}

/* ---------- empezar una parte concreta (el usuario la eligió) ---------- */
var DIRECT=0;
function startPart(ui,p,resume){DIRECT=1;try{closeOv();var c=curMid(ui);tab="path";
  if(resume&&c){lesson=c}else{lesson=buildLesson(ui,p);(lesson.syn||(S.cur[S.lang]=lesson))}
  save();window.scrollTo(0,0);render();try{autoAudio()}catch(_){window.__hc&&__hc(_)}}finally{DIRECT=0}
  lg_("e23_parte",{u:ui,p:p,r:resume?1:0})}
var _sl=startLesson;startLesson=function(ui){
  if(!DIRECT&&typeof ui==="number"&&!lesson&&!window.__e23skip){try{openParts(ui);return}catch(_){window.__hc&&__hc(_)}}
  return _sl.apply(this,arguments)};
window.E23={startPart:startPart,openParts:function(u){openParts(u)}};

/* ---------- selector de partes ---------- */
function closeOv(){document.querySelectorAll(".e23-ov").forEach(function(n){n.remove()})}
function openParts(ui){closeOv();var u=U()[ui];if(!u)return;var n=np(ui),pp=(prog(S.lang)[ui]&&prog(S.lang)[ui].parts)||[],c=curMid(ui),nxp=pp.findIndex(function(x,k){return !x&&k<n});if(nxp<0)nxp=0;
  var rows="";for(var p=0;p<n;p++){var done=!!pp[p],mid=c&&(c.part===p||c.part==null&&p===nxp),pr=mid?progOf(c):null;
    rows+='<div class="e23-pc'+(done?" done":"")+(p===nxp&&!done?" next":"")+'"><div class="e23-pt"><b>Parte '+(p+1)+' · '+e(pname(ui,p))+'</b><small>'+(done?"Hecha":mid?"Vas en el paso "+pr.pos+" de "+pr.tot:"Sin empezar")+' · unos 5 min</small></div>'+
      (mid?'<div class="e23-pb"><button class="btn" data-e23p="'+p+'" data-r="1">Seguir</button><button class="linkbtn" data-e23p="'+p+'">Empezar de nuevo</button></div>':'<button class="btn'+(done?" sec":"")+'" data-e23p="'+p+'">'+(done?"Repetir":"Empezar")+'</button>')+'</div>'}
  var vid="";try{if(window.HV&&HV.has&&HV.has(S.lang,ui)&&!(S.lang==="tr"&&ui===0))vid='<button class="e23-vid" data-e23v="1">Ver la clase en video (opcional)</button>'}catch(_){window.__hc&&__hc(_)}
  var ov=document.createElement("div");ov.className="e23-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Elige la parte");ov.dataset.u=ui;
  ov.innerHTML='<div class="e23-sh"><div class="e23-hd"><div><p class="e23-k">Unidad '+(ui+1)+' · '+e(lv(ui,u))+'</p><h2>'+e(u.t)+'</h2></div><button class="x" data-e23x="1" aria-label="Cerrar">×</button></div>'+rows+vid+'</div>';
  document.body.appendChild(ov);lg_("e23_sel",{u:ui});
  if(!vid&&window.HVload&&!(S.lang==="tr"&&ui===0))try{HVload();setTimeout(function(){if(document.body.contains(ov)&&window.HV&&HV.has&&HV.has(S.lang,ui)&&!ov.querySelector("[data-e23v]")){ov.querySelector(".e23-sh").insertAdjacentHTML("beforeend",'<button class="e23-vid" data-e23v="1">Ver la clase en video (opcional)</button>')}},1500)}catch(_){window.__hc&&__hc(_)}}

/* ---------- «¿Qué quieres hacer hoy?» al volver ---------- */
var AWAY=3*3600e3;
function touch(){st.at=Date.now();sv()}
function hasHistory(){try{var p=prog(S.lang);return Object.keys(p).length>0||!!(S.cur&&S.cur[S.lang])}catch(_){return false}}
function welcome(){if(document.querySelector(".e23-ov"))return;var n=nxt(),u=U()[n.c],c=curMid(n.c)||((S.cur&&S.cur[S.lang]&&curMid(S.cur[S.lang].u))?S.cur[S.lang]:null),d=due();
  var seg=c?(e(U()[c.u].t)+" · parte "+((c.part|0)+1)+" (paso "+progOf(c).pos+" de "+progOf(c).tot+")"):(e(u.t)+" · parte "+(n.k+1));
  var ov=document.createElement("div");ov.className="e23-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","¿Qué quieres hacer hoy?");
  ov.innerHTML='<div class="e23-sh"><div class="e23-hd"><h2>¿Qué quieres hacer hoy?</h2><button class="x" data-e23x="1" aria-label="Cerrar">×</button></div>'+
    '<button class="e23-ch main" data-e23w="seguir"><b>Seguir donde iba</b><small>'+seg+'</small></button>'+
    '<button class="e23-ch" data-e23w="nuevo"><b>Empezar algo nuevo</b><small>Elige otra unidad en el mapa</small></button>'+
    (d?'<button class="e23-ch" data-e23w="repaso"><b>Repasar 2 min</b><small>'+d+' listas para repasar</small></button>':"")+'</div>';
  document.body.appendChild(ov);lg_("e23_hoy",{d:d})}
function checkAway(boot){try{if(!S||!S.profile&&!S.onboarded)return;var last=st.at||0,now=Date.now();
  if(last&&now-last>AWAY&&hasHistory()){if(lesson&&!lesson.exam&&tab==="path"){lesson=null;tab="path";render()}if(typeof tab!=="undefined"&&tab==="path"&&window.__e34hoy)welcome()}
  touch()}catch(_){window.__hc&&__hc(_)}}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")checkAway();else touch()});
window.addEventListener("pagehide",touch);
document.addEventListener("pointerdown",function(){if(Date.now()-(st.at||0)>60e3)touch()},true);

/* ---------- clics ---------- */
document.addEventListener("click",function(ev){var b=ev.target&&ev.target.closest&&ev.target.closest("[data-e23p],[data-e23x],[data-e23w],[data-e23v],[data-e23h],.e23-ov");if(!b)return;
  if(b.classList.contains("e23-ov")){if(ev.target===b){closeOv()}return}
  ev.preventDefault();ev.stopPropagation();var ov=b.closest(".e23-ov");
  if(b.dataset.e23x){closeOv();return}
  if(b.dataset.e23p!=null){startPart(+ov.dataset.u,+b.dataset.e23p,!!b.dataset.r);return}
  if(b.dataset.e23v){var ui=+ov.dataset.u;closeOv();try{HV.open(S.lang,ui,{})}catch(_){window.__hc&&__hc(_)}return}
  if(b.dataset.e23w){var w=b.dataset.e23w;closeOv();lg_("e23_hoy_elige",{w:w});
    if(w==="seguir"){var c=S.cur&&S.cur[S.lang];if(c&&curMid(c.u)){startPart(c.u,c.part|0,true)}else{var n=nxt();openParts(n.c)}}
    else if(w==="nuevo"){tab="path";lesson=null;render();setTimeout(function(){var m=document.querySelector(".m55-map");if(m)m.scrollIntoView({behavior:"smooth",block:"start"})},80)}
    else if(w==="repaso"){daily()}return}
  if(b.dataset.e23h){var a=b.dataset.e23h;if(a==="go"){var n0=nxt(),c0=curMid(n0.c);startPart(n0.c,c0?(c0.part|0):n0.k,!!c0)}else if(a==="part"){var nn=nxt(),pp=+b.dataset.p,cc=curMid(nn.c);startPart(nn.c,pp,!!(cc&&(cc.part|0)===pp))}else if(a==="rep"){daily()}else if(a==="map"){var m=document.querySelector(".m55-map");if(m)m.scrollIntoView({behavior:"smooth",block:"start"})}}},true);
function daily(){var x=document.createElement("button");x.dataset.lr="daily";x.hidden=true;document.body.appendChild(x);x.click();x.remove()}

/* ---------- Aprender: tarjeta de continuar ---------- */
function partsRow(ui,c){var n=np(ui);if(!(n>1))return "";var pp=(prog(S.lang)[ui]&&prog(S.lang)[ui].parts)||[],b="";
  for(var p=0;p<n;p++){var mid=c&&(c.part|0)===p,done=!!pp[p];b+='<button class="e23-pt'+(done?" ok":"")+(mid?" mid":"")+'" data-e23h="part" data-p="'+p+'">Parte '+(p+1)+(done?' <i>✓</i>':mid?' <i class="e32-mid" aria-label="en curso"></i>':'')+'</button>'}
  return '<div class="e23-pts" style="--n:'+n+'">'+b+'</div>'}
function hero(hm){if(!hm||hm.querySelector(".e23-hero"))return;var n=nxt(),u=U()[n.c],c=curMid(n.c),d=due(),fresh=!hasHistory();
  var h=document.createElement("section");h.className="e23-hero";
  var sub=c?"Parte "+((c.part|0)+1)+" · vas en el paso "+progOf(c).pos+" de "+progOf(c).tot:"Parte "+(n.k+1)+" de "+np(n.c)+" · unos 5 min";
  h.innerHTML='<p class="e23-k">'+e((L().name||"")+" · "+lv(n.c,u))+'</p>'+
    '<button class="e23-go" data-e23h="go"><span>'+(fresh?"Empezar":"Continuar")+' Unidad '+(n.c+1)+'</span><b>'+e(u.t)+'</b><small>'+sub+'</small></button>'+
    partsRow(n.c,c)+
    (d?'<button class="e23-rep" data-e23h="rep">Repaso rápido · 2 min · '+d+' listas</button>':"")+
    '<button class="e23-map" data-e23h="map">Ver mapa o elegir unidad</button>';
  /* el cuarto de Lady se queda arriba como estaba; la tarjeta va donde estaba el botón «Sigue» del cuarto */
  var h60=hm.querySelector(".h60");if(h60){var g=h60.querySelector(".h60-go");if(g){g.replaceWith(h)}else{var sec=h60.querySelector(".h60-sec");if(sec)sec.before(h);else h60.after(h)}}else hm.prepend(h);
  var map2=hm.querySelector(".m55-map");if(map2&&!map2.querySelector(".e23-mt")){map2.insertAdjacentHTML("afterbegin","")}}
var _r=render;var booted=0;render=function(){var r=_r.apply(this,arguments);
  try{if(typeof tab!=="undefined"&&tab==="path"&&!lesson&&!(typeof review!=="undefined"&&review)){var hm=document.querySelector("#view .hm");if(hm)hero(hm)}
    if(!booted&&S&&HARF&&HARF[S.lang]){booted=1;setTimeout(function(){checkAway(1)},600)}}catch(_){window.__hc&&__hc(_)}
  return r};
try{render()}catch(_){window.__hc&&__hc(_)}
})();
