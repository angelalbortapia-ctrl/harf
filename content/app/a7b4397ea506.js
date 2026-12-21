/* e9 · tu lista (20 dic): sin pistas que regalan la respuesta, sin botón Revisar de más, sin doble castigo, todo fallo al repaso FSRS desde el minuto uno, elegir cualquier parte, árabe sin letras revueltas, panel de respuesta compacto */
(function(){if(window.__e9)return;window.__e9=1;window.__e9nr=1;
var ONE=["mc","check","sceneq","tone","lmc","mcr"],ARX=/[\u0600-\u06FF\u0750-\u077F]/,LAT=/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ¿¡0-9]/;
function lg(k,o){try{window.H82&&H82.log(k,o)}catch(_){window.__hc&&__hc(_)}}
try{S.sim=false}catch(_){window.__hc&&__hc(_)}
/* ---------- 1. una sola fuente de verdad: todo fallo (lección o juego) entra al repaso FSRS ---------- */
function okKey(l,k){try{return !!(k&&pedResolve(l,k))}catch(_){return false}}
function miss(l,k,now){if(!okKey(l,k))return;var q=srs(l);try{if(typeof fsGrade==="function"&&fsGrade(q,k,false,false,now)){q[k].due=Math.min(q[k].due,now);return}}catch(_){window.__hc&&__hc(_)}q[k]={box:1,due:now}}
function seen(l,k,now,ok){if(!okKey(l,k))return;var q=srs(l);if(q[k])return;if(ok){try{if(typeof fsGrade==="function"&&fsGrade(q,k,true,false,now))return}catch(_){window.__hc&&__hc(_)}}q[k]={box:1,due:now+15*60000}}
window.E9={miss:miss,seen:seen};
var busy=false;
function sync(){if(busy)return;busy=true;try{var E=S.e48||{},first=!S.e9m;if(first)S.e9m={};var M=S.e9m,now=Date.now();
  for(var l in E){var e=E[l]||{},m=M[l]=M[l]||{};for(var k in e){var x=e[k],t=x&&x.t;if(!t||m[k]===t)continue;m[k]=t;if(!first&&x.ok===0&&HARF[l])miss(l,k,now)}}}catch(_){window.__hc&&__hc(_)}busy=false}
var _sv=save;save=function(){sync();return _sv.apply(this,arguments)};
sync();
function keyOf2(s,u){try{if(!s||!u)return null;if(s.key)return s.key;
  if(["mc","type","spell","tone","lmc","mcr"].indexOf(s.k)>=0&&s.vi!=null&&u.v[s.vi])return u.v[s.vi][0];
  if(s.k==="check")return "g:"+gKey(u.g[s.gi].q[s.qi]);
  if((s.k==="order"||s.k==="listen"||s.k==="typeS")&&u.s[s.si])return "s:"+u.s[s.si][0];
  if(s.k==="sceneq"&&u.d&&u.d.l[s.li])return "d:"+u.d.l[s.li][1]}catch(_){window.__hc&&__hc(_)}return null}
var _a=answer;answer=function(ok){var les=lesson,s=les&&les.steps&&les.steps[les.i],u=null;try{u=LU()}catch(_){window.__hc&&__hc(_)}
  var r=_a.apply(this,arguments);
  try{if(les&&s&&u&&!les.exam){var l=les.lang||S.lang,now=Date.now();S.e48=S.e48||{};var E=S.e48[l]=S.e48[l]||{};
    var note=function(k){if(!okKey(l,k))return;var x=E[k]||{n:0,ok:0};if(x.t&&now-x.t<1500&&x.ok===0)return;x.n++;x.ok=0;x.t=now;E[k]=x};
    if(s.k==="match"&&Array.isArray(s.miss))s.miss.forEach(function(i){var w=u.v[i];if(w)note(w[0])});
    var k=keyOf2(s,u);if(k){if(ok)seen(l,k,now,true);else note(k)}
    save()}}catch(e){window.__hc&&__hc(e)}return r};
/* ---------- 2. las tarjetas vistas entran al repaso desde ya ---------- */
function onCard(){try{if(!lesson||tab!=="path"||lesson.review||lesson.warm||lesson.exam||lesson.syn)return;var s=lesson.steps[lesson.i];if(!s||s.k!=="card")return;
  var u=LU(),w=u&&u.v[s.i];if(!w)return;var l=lesson.lang||S.lang,q=srs(l);if(q[w[0]])return;seen(l,w[0],Date.now(),false);save()}catch(_){window.__hc&&__hc(_)}}
/* ---------- 3. unidades de lectura: en vez de preguntas de teoría del alfabeto, reconocer y leer la letra ---------- */
var _bl=buildLesson;buildLesson=function(ui,part){var les=_bl.apply(this,arguments);try{var u=L().units[ui];
  if(u&&u.read&&les&&Array.isArray(les.steps)){var st=les.steps,n=0,out=[];
    for(var i=0;i<st.length;i++){var x=st[i];if(x.k!=="check"){out.push(x);continue}
      var before=out.filter(function(z){return z.k==="card"}).map(function(z){return z.i});var pool=before.length?before:st.filter(function(z){return z.k==="card"}).map(function(z){return z.i});
      if(!pool.length)continue;var vi=pool[(n++*5+pool.length-1)%pool.length];var op=[vi];shuffle(pool.filter(function(z){return z!==vi&&u.v[z]&&u.v[z][2]!==u.v[vi][2]})).forEach(function(z){if(op.length<4)op.push(z)});
      if(op.length<3)op=vOpts(u.v,vi,true);out.push({k:"mc",vi:vi,type:"meaning",opts:shuffle(op),e9r:1})}
    les.steps=out}}catch(e){lg("e9_err",{w:"read",m:String(e&&e.message).slice(0,80)})}return les};
/* ---------- 4. elegir la parte: todas se pueden abrir o repetir ---------- */
function partsOf(ui){var u=L().units[ui];if(!u||(!u.read&&u.v.length<8))return null;return typeof npOf==="function"?npOf(u):3}
function e9start(ui,p){try{window.H54&&H54.close&&H54.close()}catch(_){window.__hc&&__hc(_)}try{if(typeof goTab==="function")goTab("path")}catch(_){window.__hc&&__hc(_)}tab="path";try{stopAuto()}catch(_){window.__hc&&__hc(_)}
  lesson=buildLesson(ui,p);if(!lesson.syn)S.cur[S.lang]=lesson;save();render();window.scrollTo(0,0);try{autoAudio()}catch(_){window.__hc&&__hc(_)}lg("e9_parte",{u:ui,p:p})}
window.E9.start=e9start;
function chips(box){try{if(!box||box.querySelector(".e9p"))return;var go=box.querySelector('[data-nm="go"][data-i]');if(!go)return;var ui=+go.dataset.i,np=partsOf(ui);if(!np)return;
  var pr=(prog(S.lang)[ui]||{}),ps=pr.parts||[],nx=typeof nextPart==="function"?nextPart(ui):null,h="";
  for(var p=0;p<np;p++){var d=!!(ps[p]||pr.done);h+='<button class="e9pb'+(d?" ok":"")+(p===nx?" cur":"")+'" data-e9p="'+p+'" data-i="'+ui+'">Parte '+(p+1)+(d?' <i aria-hidden="true">✓</i>':"")+"</button>"}
  go.insertAdjacentHTML("beforebegin",'<div class="e9p"><small>O elige la parte que quieras</small><div class="e9pr">'+h+"</div></div>")}catch(_){window.__hc&&__hc(_)}}
new MutationObserver(function(){document.querySelectorAll(".nm-sh").forEach(chips)}).observe(document.body,{childList:true,subtree:true});
window.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-e9p]");if(!b)return;e.preventDefault();e.stopPropagation();e9start(+b.dataset.i,+b.dataset.e9p)},true);
/* ---------- 4b. al reanudar: empezar de nuevo o elegir otra parte, a la vista ---------- */
var _sl=startLesson;startLesson=function(ui){var c=S.cur&&S.cur[S.lang],was=c&&c.u===ui&&c.i>0;var r=_sl.apply(this,arguments);
  try{if(was&&lesson&&lesson.u===ui&&lesson.i>0&&!lesson.warm&&!lesson.review&&!lesson.exam){lesson.e9res=lesson.i}}catch(_){window.__hc&&__hc(_)}try{render()}catch(_){window.__hc&&__hc(_)}return r};
function resBar(){try{if(!lesson||tab!=="path"||lesson.e9res==null||lesson.i!==lesson.e9res)return;var st=document.querySelector(".lesson .stage");if(!st||document.querySelector(".e9res"))return;
  var np=partsOf(lesson.u),h='<button data-e9r="re">Empezar de nuevo</button>';
  if(np)for(var p=0;p<np;p++)if(p!==lesson.part)h+='<button data-e9p="'+p+'" data-i="'+lesson.u+'">Ir a la parte '+(p+1)+'</button>';
  st.insertAdjacentHTML("beforebegin",'<div class="e9res"><span>Seguiste donde te quedaste</span><div>'+h+'</div></div>')}catch(_){window.__hc&&__hc(_)}}
window.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-e9r]");if(!b||!lesson)return;e.preventDefault();e.stopPropagation();e9start(lesson.u,lesson.part!=null?lesson.part:undefined)},true);
/* ---------- 5. árabe: cada tramo de letras árabes aislado para que no se revuelva con el español ---------- */
var RUN=/([\u0600-\u06FF\u0750-\u077F]+)/;
function bidi(root){if(!root||!document.createTreeWalker)return;var w=document.createTreeWalker(root,4),list=[],n;
  while((n=w.nextNode())){var t=n.nodeValue;if(!ARX.test(t)||!LAT.test(t))continue;var p=n.parentNode;if(!p||(p.closest&&p.closest("bdi,[dir=rtl],script,style,textarea,input")))continue;list.push(n)}
  list.forEach(function(n){var f=document.createDocumentFragment();n.nodeValue.split(RUN).forEach(function(x,i){if(!x)return;if(i%2){var b=document.createElement("bdi");b.setAttribute("dir","rtl");b.textContent=x;f.appendChild(b)}else f.appendChild(document.createTextNode(x))});n.parentNode.replaceChild(f,n)})}
window.E9.bidi=bidi;
/* ---------- 6. después de pintar: sin «Revisar» cuando tocar ya califica, panel que no tapa, bidi ---------- */
function after(){try{var s=lesson&&tab==="path"&&lesson.steps&&lesson.steps[lesson.i];
  if(s&&!lesson.ans&&S.tap1!==false&&ONE.indexOf(s.k)>=0)document.querySelectorAll('[data-act="checkopt"]').forEach(function(b){var d=b.closest(".dock");if(d)d.classList.add("e9h")});
  var les=document.querySelector(".lesson"),dk=document.querySelector(".lesson .dock:not(.e9h),.dock.fb");
  if(les){var h=dk?dk.getBoundingClientRect().height:0;les.style.paddingBottom=h?Math.ceil(h+20)+"px":""}
  if(S.lang==="ar"||document.querySelector("#view .ar"))bidi(document.getElementById("view"));
  if(s&&s.e9r){var lb=document.querySelector(".lesson .steplab");if(lb&&!lb.dataset.e9){lb.dataset.e9=1;lb.textContent="Lee la letra"}}
  resBar();
  if(s&&s.k==="card")onCard()}catch(e){window.__hc&&__hc(e)}}
var _r=render;render=function(){var r=_r.apply(this,arguments);after();return r};
document.addEventListener("keydown",function(e){try{if(e.code!=="Space"&&e.key!==" ")return;var ae=document.activeElement;if(ae&&(/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)||ae.isContentEditable))return;
  if(!lesson||tab!=="path")return;var b=document.querySelector('.dock [data-act="cont"]')||document.querySelector('.dock [data-act="next"]');if(b){e.preventDefault();b.click()}}catch(_){window.__hc&&__hc(_)}});
})();
