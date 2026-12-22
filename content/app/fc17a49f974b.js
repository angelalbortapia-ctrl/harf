(function(){"use strict";if(window.E64)return;var hc=window.__hc||function(){},R=document.documentElement;
/* ---------- 1. La pantalla se ajusta: tamaño de letra, zoom de Safari y pantallas bajas ---------- */
var MQ=[];
function reglas(L){for(var i=0;i<L.length;i++){var r=L[i];try{if(r.media&&r.cssRules){var t=r.media.mediaText;if(/max-height:\s*\d/.test(t)||/max-width:\s*[1-5]\d\d(\.\d+)?px/.test(t))MQ.push([r,t]);reglas(r.cssRules)}}catch(x){window.__hc&&__hc(x)}}}
function junta(){MQ=[];for(var i=0;i<document.styleSheets.length;i++){try{var c=document.styleSheets[i].cssRules;c&&reglas(c)}catch(x){window.__hc&&__hc(x)}}}
var zA=1;
function mide(){/* cuánto agranda el navegador «100dvh» cuando la letra es más grande: Safari y Chrome no hacen lo mismo */
  var z=parseFloat(R.style.zoom)||1,k=1;
  if(z>1.001&&document.body){var d=document.createElement("div");d.style.cssText="position:absolute;left:-9px;top:0;width:1px;visibility:hidden;padding:0;border:0";d.style.setProperty("height","100vh","important");document.body.appendChild(d);var a=d.getBoundingClientRect().height;d.style.setProperty("height","1000px","important");var b=d.getBoundingClientRect().height;d.remove();
    /* a/b no depende de si el navegador reporta las medidas con o sin aumento */
    if(a&&b){var alto=Math.max(document.documentElement.clientHeight,1);k=a/b*1000*z/(innerHeight);k=Math.abs(k-z)<Math.abs(k-1)?z:1}}
  R.style.setProperty("--zv",k);R.classList.toggle("an64",innerWidth/z<368);R.classList.toggle("ba64",innerHeight/z<682&&innerWidth<900);
  if(z!==zA){zA=z;if(!MQ.length)junta();MQ.forEach(function(m){try{m[0].media.mediaText=z>1.001?m[1].replace(/(max-(?:height|width):\s*)(\d+(?:\.\d+)?)px/g,function(_,p,n){return +n<900||/height/.test(p)?p+Math.round(n*z)+"px":_}):m[1]}catch(x){window.__hc&&__hc(x)}})}
}
/* si Safari se quedó con la página ampliada (doble toque, pellizco o al escribir), vuelve a su tamaño */
var META=document.querySelector('meta[name="viewport"]'),BASE=META?META.content:"";
function suelta(){var v=window.visualViewport;if(!v||!META||v.scale<1.02)return;META.content=BASE.replace(/,?\s*(minimum|maximum)-scale=[\d.]+/g,"")+", minimum-scale=1, maximum-scale=1.0001, user-scalable=no";setTimeout(function(){META.content=BASE},350)}
addEventListener("pageshow",function(){setTimeout(suelta,300)});document.addEventListener("focusout",function(){setTimeout(suelta,300)});document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(suelta,300)});
/* ---------- 2. Nunca una pantalla muerta ---------- */
function vivo(){try{var b=document.body.classList;if(lesson||!b.contains("inlesson"))return;
  if(document.querySelector(".gm,.hj,.m52-gift")||window.drill)return;
  var v=document.getElementById("view");if(v&&!v.querySelector(".lesson,.stage"))return;
  tab=tab||"path";render();window.scrollTo(0,0)}catch(x){hc(x)}}
document.addEventListener("click",function(){setTimeout(vivo,60);setTimeout(vivo,700)},true);
document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(vivo,200)});addEventListener("pageshow",function(){setTimeout(vivo,600)});
/* ---------- 3. Al terminar, siempre hay hacia dónde seguir ---------- */
function falladas(les){return Object.keys(les.res||{}).filter(function(k){return les.res[k]===false&&les.steps[k]&&les.steps[k].k!=="match"}).map(Number)}
function pasos(L){return falladas(L).map(function(k){var c=JSON.parse(JSON.stringify(L.steps[k]));delete c.retry;delete c.e21;return c})}
/* lo que falta corregir se guarda: si sales a la mitad, sigues ahí */
function guarda(u,F,st){S.cx64=S.cx64||{};if(st&&st.length)S.cx64[S.lang]={u:u,part:F.part,np:F.np||3,st:st};else delete S.cx64[S.lang];save()}
function pend(u,p){var c=(S.cx64||{})[S.lang];if(!c||c.u!==u||(p!=null&&c.part!==p))return 0;var q=prog(S.lang)[u];if(q&&q.parts&&q.parts[c.part])return 0;return c.st.length}
function sigue(){var c=(S.cx64||{})[S.lang];if(!c)return false;if(S.cur&&S.cur[S.lang]&&S.cur[S.lang].u===c.u)delete S.cur[S.lang];
  var st=JSON.parse(JSON.stringify(c.st)),h=st.findIndex(function(x){return x.k==="storyq"});if(h>=0)st.splice(h,0,{k:"story"});
  lesson={lang:S.lang,u:c.u,syn:HARF[S.lang].units[c.u],review:true,fix64:{part:c.part,np:c.np},steps:st.concat([{k:"wrap"}]),i:0,res:{},ans:null,x:{}};tab="path";window.scrollTo(0,0);save();render();try{autoAudio()}catch(x){window.__hc&&__hc(x)}return true}
var _an=answer;answer=function(){var r=_an.apply(this,arguments);try{var L=lesson;if(L&&L.fix64&&(L.steps[L.i]||{}).k!=="wrap"){var q=[];L.steps.forEach(function(x,k){if(x.k!=="wrap"&&x.k!=="story"&&x.e21!=="fin"&&L.res[k]!==true){var c=JSON.parse(JSON.stringify(x));delete c.retry;q.push(c)}});guarda(L.u,L.fix64,q)}}catch(x){hc(x)}return r};
function sig(v){var u=HARF[S.lang].units,p=prog(S.lang),i;if(v!=null)for(i=v+1;i<u.length;i++)if(!(p[i]&&p[i].done))return i;return harfSig(u,p)}
function B(a,t,c){return '<button class="btn '+(c||"wide")+'" data-j64="'+a+'">'+t+'</button>'}
function acciones(h,b){return h.replace(/(<div class="dock[^>]*>(?:<div[^>]*>)?)[\s\S]*?<\/button>(?!\s*<button)/,function(_,a){return a+b})}
function titulo(h,t,s){return h.replace(/<h1>[\s\S]*?<\/h1><p class="sub">[\s\S]*?<\/p>/,"<h1>"+t+'</h1><p class="sub">'+s+"</p>")}
var _c=commit;commit=function(score){var les=lesson,was=les&&les.f64;_c.apply(this,arguments);
  try{if(les&&les.fix64&&!was&&score>=.8){les.f64=1;var P=prog(S.lang),c=P[les.u]=P[les.u]||{},pp=c.parts=c.parts||[];pp[les.fix64.part]=true;var n=les.fix64.np||3,all=true;for(var k=0;k<n;k++)if(!pp[k])all=false;if(all){c.done=true;c.best=Math.max(c.best||0,.8);c.at=Date.now()}try{delete S.pfail[S.lang+":"+les.u+":"+les.fix64.part]}catch(_){window.__hc&&__hc(_)}guarda(les.u,les.fix64,null)}
    else if(les&&!was&&les.part!=null&&!les.syn&&!les.review&&!les.warm&&!les.exam&&les.verdict&&!les.c64){les.c64=1;if(!les.verdict.pass)guarda(les.u,{part:les.part,np:les.np||3},pasos(les));else if(pend(les.u,les.part)||((S.cx64||{})[S.lang]||{}).u===les.u&&S.cx64[S.lang].part===les.part)guarda(les.u,{part:les.part},null)}}catch(x){hc(x)}};
var _rw=renderWrap;renderWrap=function(l,u,AI){var h=_rw.apply(this,arguments);try{var L=lesson;if(!L)return h;
  h=h.replace(" que fallaste cuando vuelvan</li>"," que fallaste</li>");
  var n=Object.keys(L.res).length,ok=Object.values(L.res).filter(Boolean).length,sc=n?ok/n:0,pct=Math.round(sc*100)+"&nbsp;%",N=sig(L.hito64?null:L.u),un=L.u+1;
  if((L.testout!=null&&sc<.85)||(L.exam&&sc<.8)||(L.fix64&&sc<.8))L.verdict={pass:false,score:sc,lost:[],weak:[],reasons:[]};/* sin fiesta cuando no se pasó */
  if(L.fix64){var p=prog(S.lang)[L.u]||{},bien=!!(p.parts&&p.parts[L.fix64.part]);
    if(bien){h=titulo(h,p.done?"Unidad "+un+" superada":"Parte "+(L.fix64.part+1)+" lista","Corregiste lo que habías fallado. Eso es aprenderlo.");
      h=acciones(h,p.done?(N>=0?B("ir:"+N,"Ir a la unidad "+(N+1)):B("casa","Volver al curso")):B("ir:"+L.u,"Seguir con la parte siguiente"))}
    else{h=titulo(h,"Ya casi","Corregiste "+ok+" de "+n+". Quedan "+(n-ok)+": va otra vuelta corta solo con esas.");h=acciones(h,B("corrige","Corregir las que faltan")+B("casa","Volver al panel","text"))}
    return h}
  if(L.testout!=null){var t=L.testout+1;
    if(sc>=.85){h=titulo(h,"Unidad "+t+" superada","La saltaste con la prueba: "+pct+".");h=acciones(h,N>=0?B("ir:"+N,"Ir a la unidad "+(N+1)):B("casa","Volver al curso"))}
    else{h=titulo(h,"Todavía no","Sacaste "+pct+" y la prueba pide 85&nbsp;%. La unidad "+t+" sigue abierta: hazla completa o intenta otra vez.");h=acciones(h,B("ir:"+L.testout,"Hacer la unidad "+t)+B("prueba:"+L.testout,"Repetir la prueba","text"))}
    return h}
  if(L.hito64){h=titulo(h,"Bloque "+(L.hito64[0]+1)+"–"+(L.hito64[1]+1)+" repasado",ok+" de "+n+" a la primera.");h=acciones(h,(N>=0?B("ir:"+N,"Seguir con la unidad "+(N+1)):B("casa","Volver al curso"))+B("hito:"+L.hito64.join("-"),"Otra ronda","text"));return h}
  if(L.part!=null&&!L.syn&&!L.review&&!L.warm&&!L.exam&&L.verdict&&!L.verdict.pass){var f=falladas(L).length;
    if(f)h=h.replace(/<ul class="need">[\s\S]*?<\/ul>/,function(m){var x=m.match(/<li>Acertar la mitad[\s\S]*?<\/li>|<li class="fpnote">[\s\S]*?<\/li>/g);return x?'<ul class="need">'+x.join("")+"</ul>":""}).replace('<button class="btn text" data-act="finishhome">Volver al panel</button>',"").replace(/<button class="btn wide" data-start="\d+">Repetir (?:esta parte|unidad)<\/button>/,B("corrige",f===1?"Corregir el que fallé":"Corregir los "+f+" que fallé")+'<button class="btn text" data-start="'+L.u+'">Repetir toda la parte</button>').replace(/<p class="sub">Sacaste[\s\S]*?<\/p>/,'<p class="sub">Sacaste '+Math.round(L.verdict.score*100)+"&nbsp;% y se pide 80&nbsp;%. Corrige lo que fallaste y sigues adelante.</p>")}
  }catch(x){hc(x)}return h};
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-j64]");if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  var a=b.dataset.j64.split(":"),L=lesson;try{typeof stopAuto==="function"&&stopAuto()}catch(x){window.__hc&&__hc(x)}
  try{if(a[0]==="casa"){lesson=null;tab="path";render();window.scrollTo(0,0)}
  else if(a[0]==="ir"){lesson=null;tab="path";render();window.scrollTo(0,0);startLesson(+a[1])}
  else if(a[0]==="prueba")H41.startTestOut(+a[1]);
  else if(a[0]==="hito"){var q=a[1].split("-");lesson=null;E30.startM(+q[0],+q[1]);if(!lesson){tab="path";render()}}
  else if(a[0]==="corrige"&&L){var F=L.fix64||{part:L.part,np:L.np||3};if(!pend(L.u,F.part))guarda(L.u,F,pasos(L));sigue()}
  }catch(x){hc(x);lesson=null;tab="path";render()}
  vivo()},true);
window.E64={pend:pend,sigue:sigue,mide:mide,vivo:vivo,suelta:suelta,falladas:falladas};
try{mide();addEventListener("resize",function(){mide()})}catch(x){hc(x)}
})();
