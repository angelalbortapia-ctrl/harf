/* e15 · interacción: salir sin aviso (el avance ya se guarda), candado contra toques dobles, «Deshacer» 1.5 s tras un error
   de opción, atajos R y L, audio lento al mantener presionado, letra que falló resaltada, aviso para lector de pantalla
   y avance solo al acertar (opcional, apagado). */
(function(){if(window.__e15)return;window.__e15=1;
var $q=function(s,r){return (r||document).querySelector(s)};
function live(t){try{var el=document.getElementById("e15live");if(!el){el=document.createElement("div");el.id="e15live";el.className="e15-sr";el.setAttribute("aria-live","polite");el.setAttribute("role","status");document.body.appendChild(el)}el.textContent="";setTimeout(function(){el.textContent=t},30)}catch(_){window.__hc&&__hc(_)}}
/* 1. salir de una lección normal sin la hoja de «¿Salir?»: hace lo mismo que su botón Salir */
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-act="quit"]');if(!b)return;
  try{if(typeof lesson==="undefined"||!lesson||lesson.warm||lesson.review)return}catch(_){return}
  e.preventDefault();e.stopImmediatePropagation();var f=document.createElement("button");f.type="button";f.setAttribute("data-act","quitok");f.style.display="none";document.body.appendChild(f);f.click();f.remove()},true);
/* 2. candado: un toque doble no califica ni avanza dos veces */
var LOCK='[data-act="cont"],[data-act="next"],[data-act="checkopt"],[data-act="checkorder"],[data-act="checkspell"],[data-act="dnext"],[data-act="finish"]',last=0;
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest(LOCK);if(!b)return;var t=Date.now();
  if(t-last<320){e.preventDefault();e.stopImmediatePropagation();return}last=t},true);
/* 3. Deshacer: tras un error al comprobar una opción, 1.5 s para corregir un toque accidental antes de que cuente */
var OPT={mc:1,check:1,sceneq:1,tone:1},UNDO=null;
if(typeof answer==="function"){var _a=answer;answer=function(ok,extra){var les=lesson,i=les&&les.i,st=les&&les.steps[i],n=les&&les.steps.length,had=les&&les.res&&Object.prototype.hasOwnProperty.call(les.res,i),prev=had?les.res[i]:undefined;
  var r=_a.apply(this,arguments);
  try{if(les&&st){live(ok?"Exacto.":"No era esa.");
    if(!ok&&OPT[st.k]&&!les.exam&&extra&&extra.pick!=null){UNDO={les:les,i:i,added:les.steps.length>n,had:had,prev:prev,t:Date.now()};paintUndo()}
    if(ok&&OPT[st.k]&&S.e15auto&&!(les.x&&les.x.hint)){var i0=i;setTimeout(function(){try{if(lesson===les&&les.i===i0&&les.ans&&les.ans.ok){var c=$q('.dock [data-act="cont"]')||$q('.dock [data-act="next"]');if(c)c.click()}}catch(_){window.__hc&&__hc(_)}},900)}}}catch(_){window.__hc&&__hc(_)}
  return r}}
function paintUndo(){var u=UNDO;if(!u)return;var left=1500-(Date.now()-u.t);if(left<=0||lesson!==u.les||lesson.i!==u.i||!lesson.ans){UNDO=null;var o=$q(".e15-undo");if(o)o.remove();return}
  var fb=$q(".dock.fb .dockin");if(fb&&!$q(".e15-undo",fb)){fb.insertAdjacentHTML("beforeend",'<button class="e15-undo" type="button" data-e15="undo">Deshacer</button>')}
  clearTimeout(paintUndo.t);paintUndo.t=setTimeout(paintUndo,left+20)}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-e15="undo"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  var u=UNDO;UNDO=null;if(!u||lesson!==u.les||lesson.i!==u.i)return;
  try{if(u.added){var j=lesson.steps.length-2;if(j>=0&&lesson.steps[j]&&lesson.steps[j].retry)lesson.steps.splice(j,1)}
    if(u.had)lesson.res[u.i]=u.prev;else delete lesson.res[u.i];lesson.ans=null;lesson.x=lesson.x||{};lesson.x.pick=null;
    try{if(typeof audStop==="function")audStop()}catch(_){window.__hc&&__hc(_)}
    try{if(typeof logE==="function")logE("deshacer",{l:S.lang,u:lesson.u,i:u.i})}catch(_){window.__hc&&__hc(_)}
    (lesson.syn||(S.cur[S.lang]=lesson));save();render();live("Puedes elegir otra vez.")}catch(_){window.__hc&&__hc(_)}},true);
/* 4. atajos: R repite, L lento (no cuentan si escribes en una caja) */
document.addEventListener("keydown",function(e){if(e.metaKey||e.ctrlKey||e.altKey)return;var ae=document.activeElement;if(ae&&(/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)||ae.isContentEditable))return;
  var k=(e.key||"").toLowerCase();if(k!=="r"&&k!=="l")return;var b=$q(".stage [data-say]")||$q(".dock [data-say]")||$q("[data-say]");if(!b)return;e.preventDefault();try{speak(b.getAttribute("data-say"),k==="l")}catch(_){window.__hc&&__hc(_)}});
/* 5. mantener presionado el botón de audio (280 ms o más) lo dice lento */
var pd=null;
document.addEventListener("pointerdown",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-say]");pd=b?{b:b,t:Date.now()}:null},true);
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-say]");if(!b||!pd||pd.b!==b)return;var held=Date.now()-pd.t>=280;pd=null;
  if(held&&!b.hasAttribute("data-slow")){b.setAttribute("data-slow","1");setTimeout(function(){b.removeAttribute("data-slow")},0)}},true);
/* 6. al escribir mal, se marca la letra o el pedazo exacto que cambió */
function diff(a,b){var n=a.length,m=b.length,D=[];for(var i=0;i<=n;i++){D[i]=[];for(var j=0;j<=m;j++)D[i][j]=i===0?j:j===0?i:0}
  for(i=1;i<=n;i++)for(j=1;j<=m;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  var A=[],B=[];i=n;j=m;while(i>0||j>0){if(i>0&&j>0&&D[i][j]===D[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){A.unshift([a[i-1],a[i-1]!==b[j-1]]);B.unshift([b[j-1],a[i-1]!==b[j-1]]);i--;j--}
    else if(i>0&&D[i][j]===D[i-1][j]+1){A.unshift([a[i-1],true]);i--}else{B.unshift([b[j-1],true]);j--}}return [A,B]}
function mk(x){var h="";x.forEach(function(c){var t=typeof esc==="function"?esc(c[0]):c[0];h+=c[1]?'<mark>'+t+'</mark>':t});return h}
function paintDiff(){try{if(typeof lesson==="undefined"||!lesson||!lesson.ans||lesson.ans.ok)return;var s=lesson.steps[lesson.i],v=lesson.ans.val;if(!s||typeof v!=="string"||!v.trim())return;
  if(!(s.k==="type"||s.k==="typeS"||s.k==="spell"))return;var u=LU(),want=s.k==="typeS"?u.s[s.si][0]:u.v[s.vi][0];if(!want)return;
  var fb=$q(".dock.fb .dockin");if(!fb||$q(".e15-diff",fb))return;var lc=function(x){return String(x).trim().replace(/[.!?¿¡,،。？！]+$/,"")};
  var a=lc(v),b=lc(want);if(a.length>60||b.length>60||a.toLocaleLowerCase(S.lang)===b.toLocaleLowerCase(S.lang))return;var d=diff(a,b);
  fb.insertAdjacentHTML("beforeend",'<div class="e15-diff" lang="'+S.lang+'"><div><span>Escribiste</span><b dir="auto">'+mk(d[0])+'</b></div><div><span>Es</span><b dir="auto">'+mk(d[1])+'</b></div></div>')}catch(_){window.__hc&&__hc(_)}}
/* 9. en un error de vocabulario se oyen las dos: la que elegiste y la correcta */
function paintCmp(){try{if(typeof lesson==="undefined"||!lesson||!lesson.ans||lesson.ans.ok)return;var s=lesson.steps[lesson.i];if(!s||s.k!=="mc"||s.type==="meaning"||lesson.ans.pick==null)return;
  var u=LU(),a=u.v[lesson.ans.pick],c=u.v[s.vi];if(!a||!c||a[0]===c[0])return;var fb=$q(".dock.fb .dockin");if(!fb||$q(".e15-cmp",fb))return;
  fb.insertAdjacentHTML("beforeend",'<div class="e15-cmp">'+say(a[0],false,"Tu opción")+say(c[0],false,"La correcta")+'</div>')}catch(_){window.__hc&&__hc(_)}}
if(typeof render==="function"){var _r=render;render=function(){var x=_r.apply(this,arguments);try{paintDiff();paintCmp();if(UNDO)paintUndo()}catch(_){window.__hc&&__hc(_)}return x}}
/* 7. ajuste «Avanzar solo al acertar» (apagado por defecto) */
if(typeof renderSheet==="function"){var _rs=renderSheet;renderSheet=function(){var x=_rs.apply(this,arguments);try{if(sheet!=="settings")return x;var box=$q("#sheet .sbox");if(!box||$q('[data-e15="auto"]'))return x;
  box.insertAdjacentHTML("beforeend",'<button class="toggle" data-e15="auto" aria-pressed="'+(!!S.e15auto)+'" style="width:100%">Avanzar solo al acertar<span class="sw"></span></button>')}catch(_){window.__hc&&__hc(_)}return x}}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-e15="auto"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();S.e15auto=!S.e15auto;try{save()}catch(_){window.__hc&&__hc(_)}b.setAttribute("aria-pressed",String(!!S.e15auto))},true);
/* 8. con «reducir movimiento» no hay confeti */
try{var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");if(RM&&RM.matches&&typeof window.confetti==="function"){window.confetti=function(){return Promise.resolve()}}}catch(_){window.__hc&&__hc(_)}
})();
