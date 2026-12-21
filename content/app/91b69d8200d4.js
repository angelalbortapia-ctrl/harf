/* e28 · repaso nuevo (Angel eligió las 5, 21 dic):
   1 · FSRS (ts-fsrs, ya en la app desde v23) calificando cada respuesta al momento, no solo al terminar;
   2 · recordar, no adivinar: opciones solo la primera vez; acertar con opciones ya no sube la tarjeta;
   3 · tarjeta terca: a los 3 fallos, el par que confundes lado a lado con la regla y luego otra forma de pregunta;
   4 · al fallar gramática en el repaso: la regla y un ejemplo nuevo, y la pregunta vuelve 4 pasos después;
   5 · sesiones de 5 tarjetas y hasta 3 vencidas metidas en la lección, sin contar para pasar la unidad.
   Las tarjetas guardadas se conservan: las cajas viejas se convierten a estabilidad la primera vez que se tocan. */
(function(){
if(window.__e28)return;window.__e28=1;
var DAY=864e5,TERCA=3,MIXN=3,GAPS=[0,1,2,4,8,16,32,64,120];
/* la app ya trae ts-fsrs (v23: FS, fsGrade, fsBox). Aquí solo cambia CUÁNDO y CÓMO se califica:
   al momento de responder, con «difícil» si pidió opciones, y sin subir la tarjeta si acertó con opciones. */
function mig(c,now){return c||{box:1,due:now}}
function seenOf(c){return !!(c&&((c.f&&c.f.reps>0)||(c.box||1)>=2))}
function grade(c,g,now,keep){c=c||{box:1,due:now};var fx=(c.fx||0)+(g===1?1:0),o;
  if(keep&&c.f){var sd=Math.max(1,Math.round((c.f.scheduled_days||1)/2));o=Object.assign({},c,{due:now+sd*DAY});o.fx=fx;o.lok=true;return o}
  var Q={k:c};try{if(typeof fsGrade==="function"&&fsGrade(Q,"k",g>1,g===2,now)){o=Q.k;o.fx=fx;o.lok=g>1;return o}}catch(_){window.__hc&&__hc(_)}
  var b=g>1?Math.min((c.box||1)+1,8):1;return {box:b,due:g>1?now+GAPS[b]*DAY:now+DAY/2,fx:fx}}
window.E28={grade:grade,mig:mig,seenOf:seenOf};

function esc_(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function log(k,o){try{window.H82&&H82.log(k,o)}catch(_){window.__hc&&__hc(_)}}
function shf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function lw(x){return String(x||"").toLocaleLowerCase(S.lang==="tr"?"tr":"en")}
function diffIdx(a,b){a=Array.from(String(a));b=Array.from(String(b));var r=[];for(var i=0;i<Math.max(a.length,b.length);i++)if(a[i]!==b[i])r.push(i);return r}
function hl(w,idx){return Array.from(String(w)).map(function(c,i){return idx.indexOf(i)>=0?'<mark class="e28m">'+esc_(c)+'</mark>':esc_(c)}).join("")}
function strip(h){return String(h||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()}
function firstSent(t){t=strip(t);var m=t.match(/^.{20,220}?[.!?](\s|$)/);return m?m[0].trim():t.slice(0,200)}
function ruleOf(g){if(!g)return "";return strip(g.tip||g.dis||"")||firstSent(g.b)}
function wordMean(t){var U=HARF[S.lang].units,k=lw(t);for(var i=0;i<U.length;i++){var v=U[i].v||[];for(var j=0;j<v.length;j++)if(lw(v[j][0])===k)return v[j]}return null}
function gramFor(u,tokens){if(!u||!u.g||!u.g.length)return null;var T=tokens.map(lw),best=null,bs=0;
  u.g.forEach(function(g){var txt=lw(strip(g.b)+" "+(g.ex||[]).map(function(e){return e&&e[0]}).join(" ")),sc=0;T.forEach(function(t){if(t.length>2&&txt.indexOf(t.slice(0,Math.max(3,t.length-2)))>=0)sc++});if(sc>bs){bs=sc;best=g}});
  return best||u.g[0]}

/* ---------- 1+2+3+4 · la sesión de repaso ---------- */
function setPR(v){try{PED_REVIEW=v}catch(_){window.__hc&&__hc(_)}}
function buildSession(keys,flag,opt){opt=opt||{};
  var l=S.lang,syn={t:flag==="warm"?"Calentamiento":"Repaso",goal:"",v:[],s:[],g:[],d:{set:"",l:[]},c:"",pr:true},st=[],now=Date.now(),Q=srs(l);
  var addV=function(w){var i=syn.v.findIndex(function(x){return x[0]===w[0]});if(i<0){syn.v.push(w);i=syn.v.length-1}return i};
  var addS=function(s){var i=syn.s.findIndex(function(x){return x[0]===s[0]});if(i<0){syn.s.push(s);i=syn.s.length-1}return i};
  var addD=function(x){var i=syn.d.l.findIndex(function(y){return y[1]===x[1]});if(i<0){syn.d.l.push(x);i=syn.d.l.length-1}return i};
  var tts=hasVoice(HARF[l].tts),typing=HARF[l].typing;
  setPR(true);
  try{keys.forEach(function(key,n){var r=pedResolve(l,key);if(!r)return;var u=HARF[l].units[r.ui],c=mig(Q[key],now),seen=seenOf(c),terca=(c.fx||0)>=TERCA;
    if(r.t==="w"){var w=u.v[r.vi],vi=addV(w),opts=vOpts(u.v,r.vi,!!u.read).map(function(k){return addV(u.v[k])});
      if(terca&&!u.read){var sim=similarWords(w,3);st.push({k:"e28t",kind:"w",key:key,ui:r.ui,a:w,b:sim[0]||null});
        var oo=[vi].concat(sim.map(function(x){return addV(x)}));if(oo.length<3)opts.forEach(function(k){if(oo.indexOf(k)<0&&oo.length<4)oo.push(k)});
        st.push({k:"mc",vi:vi,key:key,type:"word",opts:shf(oo),e28terca:1});return}
      if(seen&&!u.read){
        if((typing||S.mode!=="facil")&&canTypeW(w)){st.push({k:"type",vi:vi,key:key,e28rec:1});return}
        if(typeof spellOk==="function"&&spellOk(w)){var sp=mkSpell(syn,vi);sp.key=key;sp.e28rec=1;st.push(sp);return}}
      st.push({k:"mc",vi:vi,key:key,type:u.read?(tts?"listen":"word"):(n%2?"meaning":"word"),opts:shf(opts),e28mc:seen?1:0})}
    else if(r.t==="s"){var s0=u.s[r.si],si=addS(s0);(u._ns!=null?u.s.slice(0,u._ns):u.s).forEach(addS);
      if(terca){var tk=toks(s0[0]),vs=variants(s0[0],tk,u),g=gramFor(u,tk);
        st.push({k:"e28t",kind:"s",key:key,ui:r.ui,a:[withPunct(joinT(tk),s0[2]),s0[1],s0[2]],b:vs[0]?[vs[0].t,"",vs[0].m||""]:null,rule:ruleOf(g),rh:g&&g.h});
        if(vs.length){var a=addV([withPunct(joinT(tk),s0[2]),s0[1],s0[2]]),oo2=[a].concat(vs.slice(0,2).map(function(x){return addV([x.t,"",x.m||""])}));
          st.push({k:"mc",vi:a,key:key,type:"word",opts:shf(oo2),e28terca:1,e28s:1});return}}
      st.push(l!=="ar"&&c.box>=3&&S.mode==="reto"?{k:"typeS",si:si,key:key}:{k:"order",si:si,key:key})}
    else if(r.t==="g"){var gg=u.g[r.gi],q=gg.q[r.qi];
      syn.g.push({h:gg.h,b:gg.b||"",tip:gg.tip||"",dis:gg.dis||"",ex:exFor(gg,q),q:[q]});var gi=syn.g.length-1;
      if(terca)st.push({k:"e28r",gi:gi,key:key,terca:1});
      st.push({k:"check",gi:gi,qi:0,perm:shuffle(range(q.o.length)),key:key})}
    else if(r.t==="d"){u.d.l.forEach(addD);st.push({k:"sceneq",li:addD(u.d.l[r.li]),key:key,_d:1})}
  })}finally{setPR(false)}
  /* el orden se baraja por tarjeta; lo de la tarjeta terca va pegado a su pregunta */
  var groups=[],cur=null;st.forEach(function(x){if(x.k==="e28t"||x.k==="e28r"){cur=[x];groups.push(cur);return}if(cur&&cur.length===1&&(cur[0].key===x.key)){cur.push(x);cur=null;return}groups.push([x]);cur=null});
  var steps=[];(opt.keep?groups:shf(groups)).forEach(function(gp){gp.forEach(function(x){
    if(x.k==="order"){var o=mkOrder(syn,x.si,"order");o.key=x.key;steps.push(o);return}
    if(x._d){var o2=mkSceneQ(syn.d.l,x.li);o2.key=x.key;steps.push(o2);return}steps.push(x)})});
  if(!steps.length)return null;
  var p=prog(l),lastOpen=Math.max(0,HARF[l].units.findIndex(function(u,i){return !(p[i]&&p[i].done)}));
  var les={lang:l,u:lastOpen,syn:syn,steps:steps.concat([{k:"wrap"}]),i:0,res:{},ans:null,x:{}};les[flag]=true;return les}
function exFor(g,q){var ex=(g.ex||[]).filter(function(e){return e&&e[0]&&q&&String(q.q).indexOf(e[0])<0&&q.o.indexOf(e[0])<0});ex=shf(ex);return ex.length?ex:(g.ex||[]).slice()}
function similarWords(w,n){var U=HARF[S.lang].units,out=[],seen={},a=lw(w[0]);seen[a]=1;
  U.forEach(function(u){if(u.read)return;(u.v||[]).forEach(function(x){var k=lw(x[0]);if(seen[k]||x[2]===w[2])return;seen[k]=1;var d=typeof lev==="function"?lev(a,k):9;if(d<=3)out.push([d,x])})});
  out.sort(function(p,q){return p[0]-q[0]});return out.slice(0,n).map(function(p){return p[1]})}
function sentWith(tok){var U=HARF[S.lang].units,k=lw(tok);for(var i=0;i<U.length;i++){var ss=U[i]._ns!=null?U[i].s.slice(0,U[i]._ns):U[i].s;for(var j=0;j<ss.length;j++){if(toks(ss[j][0]).map(lw).indexOf(k)>=0)return ss[j]}}return null}
function confus(tok,u){var a=lw(tok),c={},out=[];
  try{if(S.lang==="tr"&&typeof trNeighbors==="function")trNeighbors([tok],u).forEach(function(x){c[x]=1})}catch(_){window.__hc&&__hc(_)}
  try{pedCorpusRaw(S.lang).tok.forEach(function(x){if(x!==a&&Math.abs(x.length-a.length)<=2&&x.slice(0,2)===a.slice(0,2)&&lev(a,x)<=2)c[x]=1})}catch(_){window.__hc&&__hc(_)}
  Object.keys(c).forEach(function(x){if(x!==a)out.push([lev(a,x),Math.abs(x.length-a.length),x])});out.sort(function(p,q){return p[0]-q[0]||p[1]-q[1]});return out.map(function(p){return p[2]})}
function variants(t,tk,u){var out=[];try{var es=(u.s.find(function(x){return x[0]===t})||[])[2]||"";
  tk.forEach(function(w,ix){if(out.length>=3||w.length<3)return;confus(w,u).slice(0,2).forEach(function(nb){if(out.length>=3)return;
    var t2=tk.slice();t2[ix]=/^[A-ZÇĞİÖŞÜ]/.test(w)?nb.charAt(0).toLocaleUpperCase(S.lang==="tr"?"tr":"en")+nb.slice(1):nb;
    var wm=wordMean(nb),sw=wm?null:sentWith(nb);out.push({t:withPunct(joinT(t2),es),w:nb,from:w,m:wm?("«"+nb+"» = "+wm[2]):sw?("como en «"+sw[0]+"»: "+sw[2]):""})})})}catch(_){window.__hc&&__hc(_)}
  out.sort(function(p,q){return (p.m?0:1)-(q.m?0:1)});return out}
pedSession=function(keys,flag){return buildSession(keys,flag)};
PED.REVIEW_N=5;

/* ---------- calificar al momento (si sales a medias, lo respondido ya cuenta) ---------- */
function rate(st,ok,c){if(!ok)return 1;if(st.helped)return 2;return 3}
function applyStep(les,st,ok){if(!st||!st.key||st.retry||st._fs)return;var l=les.lang||S.lang,Q=srs(l),now=Date.now(),c=mig(Q[st.key],now);
  var keep=ok&&st.k==="mc"&&!st.e28terca&&seenOf(c)&&!st.helped;  /* acertar con opciones no sube la tarjeta */
  var g=rate(st,ok,c),nc=grade(c,g,now,keep);if(st.e28terca&&ok)nc.fx=0;Q[st.key]=nc;st._fs=1;les._fsq=les._fsq||{};les._fsq[st.key]=nc;
  if(st.e28terca)log("e28_terca",{k:st.key.slice(0,40),ok:ok?1:0})}

/* paso de otra unidad metido en la lección: mientras se muestra, la lección usa sus datos */
function syncSyn(){try{if(!lesson||!lesson._mx)return;var s=lesson.steps[lesson.i],z=s&&(s._syn||(s.src&&s.src._syn));
  if(z)lesson.syn=z;else delete lesson.syn}catch(_){window.__hc&&__hc(_)}}

var _ans=answer;answer=function(ok,extra){syncSyn();var les=lesson,i=les&&les.i,st=les&&les.steps[i],kind=st&&st.k;
  var r=_ans.apply(this,arguments);
  try{if(les&&st&&st.key&&(les.review||les.warm||st._syn)){applyStep(les,st,ok);
      /* 4 · gramática fallada: la regla y un ejemplo nuevo ahora, y la pregunta otra vez 4 pasos después */
      if(!ok&&kind==="check"&&!st.retry){var gi=st.gi,ins={k:"e28r",gi:gi,key:st.key};if(st._syn)ins._syn=st._syn;
        les.steps.splice(i+1,0,ins);var c=JSON.parse(JSON.stringify(st));c.retry=true;c.e28again=1;delete c._fs;if(c.perm)c.perm=shuffle(c.perm);
        var to=Math.min(i+6,les.steps.length-1);les.steps.splice(to,0,c);log("e28_regla",{u:les.u})}}}catch(_){window.__hc&&__hc(_)}
  return r};

var _cm=commit;commit=function(score,ok){var les=lesson;
  try{if(les&&les._mx&&!les.committed){syncSyn();delete les.syn;var R=les.res,keep={};Object.keys(R).forEach(function(k){var st=les.steps[k];if(st&&st._syn){keep[k]=R[k];delete R[k]}});
      var g=Object.keys(R).length,o=Object.values(R).filter(Boolean).length;score=g?o/g:0;ok=o;les._mxres=keep}}catch(_){window.__hc&&__hc(_)}
  var l=S.lang,Q=srs(l),before={};try{if(les&&!les.review&&!les.warm&&!les.syn){for(var k in Q)if(Q[k]&&(Q[k].f||Q[k].fx))before[k]=Q[k]}}catch(_){window.__hc&&__hc(_)}
  var r=_cm.apply(this,arguments);
  try{/* lo calificado al momento no lo pisa el sistema de cajas */
    if(les&&les._fsq)for(var k2 in les._fsq)Q[k2]=les._fsq[k2];
    /* en una lección normal, una tarjeta que vuelve a la caja 1 por un fallo cuenta como olvido en FSRS */
    var now=Date.now();for(var k3 in before){var c=Q[k3];if(c&&!c.f&&c!==before[k3]&&c.due<=now+1000)Q[k3]=grade(before[k3],1,now)}
    save()}catch(_){window.__hc&&__hc(_)}
  return r};

/* ---------- 5 · hasta 3 tarjetas vencidas dentro de la lección ---------- */
function mixInto(les){try{
  if(!les||!Array.isArray(les.steps)||les.exam||les.review||les.warm||les.syn||les.g2||les._mx)return les;
  var l=les.lang||S.lang,U=HARF[l].units,u=U[les.u];if(!u||u.read)return les;
  var Q=srs(l),now=Date.now(),due=pedDue(l).filter(function(k){var r=pedResolve(l,k);return r&&r.ui!==les.u&&!U[r.ui].read});
  if(!due.length)return les;
  due.sort(function(a,b){return (Q[a].due||0)-(Q[b].due||0)});
  var picked=due.slice(0,MIXN),ins=[];
  picked.forEach(function(k){var m=buildSession([k],"review",{keep:1});if(!m)return;m.steps.filter(function(x){return x.k!=="wrap"}).forEach(function(x){x._syn=m.syn;x._mx=1;x._ui=pedResolve(l,k).ui;ins.push(x)})});
  if(!ins.length)return les;
  var st=les.steps,ev=[];st.forEach(function(s,i){if(s&&["intro","wrap","card","teach","scene","story","match"].indexOf(s.k)<0&&!/^g2/.test(s.k))ev.push(i)});
  if(ev.length<4)return les;
  /* repartidas: después de la primera cuarta parte de las preguntas, nunca antes de lo nuevo */
  var groups=[],g=null;ins.forEach(function(x){if(!g||x.k==="e28t"||x.k==="e28r"||g.done){g={a:[x]};groups.push(g);if(x.k!=="e28t"&&x.k!=="e28r")g.done=1}else{g.a.push(x);g.done=1}});
  var pos=groups.map(function(_,n){return ev[Math.min(ev.length-1,Math.floor(ev.length*(n+1)/(groups.length+1)))]+1});
  for(var n=groups.length-1;n>=0;n--)st.splice.apply(st,[pos[n],0].concat(groups[n].a));
  les._mx=1;log("e28_mix",{n:groups.length,u:les.u});
}catch(err){try{log("e28_err",{w:"mix",m:String(err&&err.message).slice(0,80)})}catch(_){window.__hc&&__hc(_)}}
  return les}
var _bl=buildLesson;buildLesson=function(ui,part){return mixInto(_bl.apply(this,arguments))};

/* ---------- pintar los pasos nuevos ---------- */
function hd(){var a="",b="";try{a=segBar()}catch(_){window.__hc&&__hc(_)}try{b=lcount()}catch(_){window.__hc&&__hc(_)}return '<div class="lhead"><button class="x" data-act="quit" aria-label="Salir de la lección">'+XI+'</button>'+a+b+'</div>'}
function dockN(t){return '<div class="dock"><div class="dockin"><button class="btn wide" data-act="next">'+esc_(t)+'</button></div></div>'}
function sayB(w){return '<button class="abtn round" data-say="'+esc_(w)+'" aria-label="Escuchar">'+(typeof SPK!=="undefined"?SPK:"▶")+'</button>'}
function card(w,idx,cls){if(!w)return "";var lg_=S.lang;return '<div class="e28w '+(cls||"")+'"><div class="e28t1" lang="'+lg_+'"'+(lg_==="ar"?' dir="rtl"':"")+'>'+hl(w[0],idx||[])+'</div>'+(S.rom&&w[1]&&w[1]!==w[0]?'<div class="e28r1">'+esc_(w[1])+'</div>':"")+(w[2]?'<div class="e28m1">'+esc_(w[2])+'</div>':"")+sayB(w[0])+'</div>'}
function renderE28(s){var u=LU();
  if(s.k==="e28t"){var d=s.b?diffIdx(s.a[0],s.b[0]):[];
    var h=s.kind==="s"?"Esta frase se te ha resistido":"Esta palabra se te ha resistido";
    var tip=s.b?(s.kind==="s"?"Solo cambia lo marcado, y con eso cambia lo que dices.":"Se parecen. Fíjate en las letras marcadas."):"Escúchala con calma antes de la pregunta.";
    return hd()+'<div class="stage e28"><p class="steplab">Repaso · 3 fallos con esta</p><div class="lh"><h2>'+h+'</h2></div>'+
      '<div class="e28pair">'+card(s.a,d,"ok")+(s.b?'<span class="e28vs">no es</span>'+card(s.b,d,"no"):"")+'</div>'+
      '<p class="e28tip">'+esc_(tip)+'</p>'+(s.rule?'<div class="e28rule"><b>'+esc_(s.rh||"La regla")+'</b><span>'+esc_(s.rule)+'</span></div>':"")+'</div>'+dockN("Ahora pregúntame")}
  if(s.k==="e28r"){var g=u.g&&u.g[s.gi]||{},q=g.q&&g.q[0],ex=(g.ex||[])[0],rule=ruleOf(g);
    return hd()+'<div class="stage e28"><p class="steplab">'+(s.terca?"Repaso · 3 fallos con esta":"Repaso · la regla")+'</p><div class="lh"><h2>'+esc_(g.h||"La regla")+'</h2></div>'+
      (rule?'<div class="e28rule"><span>'+esc_(rule)+'</span></div>':"")+
      (q&&!s.terca?'<p class="e28tip">La respuesta era <b>'+esc_(q.o[q.a])+'</b>.'+(q.why?' '+esc_(q.why):'')+'</p>':"")+
      (ex?'<p class="e28k">Otro ejemplo</p><div class="e28pair">'+card([ex[0],ex[1]||"",ex[2]||ex[1]||""],[],"ok")+'</div>':"")+
      '<p class="e28tip">'+(s.terca?"Ahora la pregunta.":"La pregunta vuelve en unos pasos.")+'</p></div>'+dockN("Seguir")}
  return null}
var _rl=renderLesson;renderLesson=function(){syncSyn();var s=lesson&&lesson.steps&&lesson.steps[lesson.i];
  if(s&&/^e28/.test(s.k)){var h=renderE28(s);if(h!=null)return '<div class="lesson">'+h+'</div>'}
  var r=_rl.apply(this,arguments);
  try{if(s&&(s._syn||s.e28again)&&typeof r==="string"){var t=s._syn?("Repaso · unidad "+((s._ui|0)+1)):"Otra vez, ya con la regla";var at=r.indexOf('<div class="stage');
      if(at>=0){var e2=r.indexOf(">",at)+1;r=r.slice(0,e2)+'<p class="e28tag">'+esc_(t)+'</p>'+r.slice(e2)}}}catch(_){window.__hc&&__hc(_)}
  return r};
var _rn=render;render=function(){syncSyn();var r=_rn.apply(this,arguments);
  try{var v=document.getElementById("view");if(v&&tab!=="path"||v&&!lesson){v.querySelectorAll("small,span,p,div").forEach(function(n){if(n.childNodes.length===1&&n.firstChild.nodeType===3){var t=n.firstChild.nodeValue;
      if(t==="Unos 12 ejercicios · 5 min")n.firstChild.nodeValue="5 tarjetas · unos 2 min";
      else if(t&&t.indexOf("si fallas, la tarjeta vuelve en la misma sesión y otra vez mañana")>=0)n.firstChild.nodeValue="Respondes de memoria y la app califica. Cada tarjeta lleva su propia curva de olvido y vuelve justo antes de que se te olvide. Si fallas tres veces la misma, te enseña la diferencia con lo que confundes.";}})}}catch(_){window.__hc&&__hc(_)}
  return r};

/* repaso de hoy (Lo de hoy): 5 tarjetas, primero las vencidas */
function startShort(daily){var l=S.lang,due=shf(pedDue(l)),keys=due.slice(0,PED.REVIEW_N);
  if(keys.length<PED.REVIEW_N)keys=keys.concat(pedPick(l,PED.REVIEW_N*2).filter(function(k){return keys.indexOf(k)<0}).slice(0,PED.REVIEW_N-keys.length));
  var les=buildSession(keys,"review");if(!les){toast("Todavía no hay suficiente para repasar.");return}
  if(daily)les.daily=true;stopAuto();lesson=les;tab="path";window.scrollTo(0,0);render();autoAudio()}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-lr='daily']");if(!b)return;
  try{if(!HARF[S.lang]||!Object.keys(srs(S.lang)).length)return}catch(_){return}
  e.stopImmediatePropagation();e.preventDefault();startShort(true)},true);
window.E28.startShort=startShort;window.E28.mixInto=mixInto;window.E28.buildSession=buildSession;
})();
