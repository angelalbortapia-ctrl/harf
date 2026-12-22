/* e60 · v336
   1 · Avisos sin ventanas: al abrir nada tapa la app; lo que se ganó o es nuevo espera en una línea de Inicio.
   2 · Accesos rápidos en Inicio: De oído, Repasar, Jugar.
   3 · Buscador de toda la app: palabras, frases, unidades, gramática y acciones.
   4 · De oído: practicar sin ver la pantalla. Español → pausa para decirlo → la respuesta. Sigue con la pantalla bloqueada.
   5 · Voz grabada para lo que faltaba de A1 a C2: audio/nx-<idioma>.json dice en qué paquete está cada texto. */
(function(){
var hc=function(e){window.__hc&&__hc(e)};
function E(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function T(t){return String(t==null?"":t).replace(/<[^>]+>/g,"")}
function I(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'}
var IC={x:I('<path d="M6 6l12 12M18 6L6 18"/>'),ear:I('<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 16a2 2 0 0 1-2 2h-1v-6h3zM3 16a2 2 0 0 0 2 2h1v-6H3z"/>'),rev:I('<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>'),game:I('<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.500 12.500h3M16 11h.01M18.500 13.500h.01"/>'),find:I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),spk:I('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7"/>'),book:I('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'),pin:I('<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>'),go:I('<path d="M9 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',prev:I('<path d="M19 6l-8 6 8 6zM5 6v12"/>'),next:I('<path d="M5 6l8 6-8 6zM19 6v12"/>'),flag:I('<path d="M5 21V4h12l-2 4 2 4H5"/>')};
function log(k,o){try{window.H82&&H82.log(k,o||{})}catch(_){hc(_)}}
function home(){return typeof tab!=="undefined"&&tab==="path"&&!lesson&&!(typeof review!=="undefined"&&review)}
function due(){try{return dueList(S.lang).filter(function(k){return findWord(S.lang,k)}).length}catch(_){return 0}}
function ord(n,h){if(n&&h)n.style.order=getComputedStyle(h).order;return n}
function pet(){try{return MZ_SPECIES.build(MZ_SPECIES.list[(((S.profile&&S.profile.av)|0)%4+4)%4],"#2E2430").replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')}catch(_){return ""}}

/* ---------- 1 · avisos ---------- */
var LS="harf-e60",L={};try{L=JSON.parse(localStorage.getItem(LS)||"{}")||{}}catch(_){hc(_)}
function sv(){try{localStorage.setItem(LS,JSON.stringify(L))}catch(_){hc(_)}}
L.q=Array.isArray(L.q)?L.q:[];
window.E60={aviso:function(id,t,s,b,act){if(!L.q.some(function(x){return x.id===id})){L.q.push({id:id,t:t,s:s,b:b,act:act});L.q=L.q.slice(-6);sv()}setTimeout(notice,0)}};
function notice(){if(!home())return;var hm=document.querySelector("#view .hm .e23-hero");if(!hm)return;var o=document.querySelector(".e60n"),n=L.q[0];
  if(!n){if(o)o.remove();return}if(o&&o.dataset.id===n.id)return;if(o)o.remove();
  hm.insertAdjacentHTML("beforebegin",'<div class="e60n" role="status" data-id="'+E(n.id)+'"><span class="mz50">'+pet()+'</span><p><b>'+E(n.t)+'</b>'+E(n.s)+'</p>'+(n.b?'<button data-e60="av">'+E(n.b)+'</button>':'')+'<button class="x50" data-e60="avx" aria-label="Quitar aviso">'+IC.x+'</button></div>');ord(document.querySelector(".e60n"),hm)}
function avisoGo(run){var n=L.q.shift();sv();notice();if(!run||!n)return;try{if(n.act[0]==="eq"){if(window.H48&&H48.equip)H48.equip(n.act[1],true);S.eq48=S.eq48||[];if(S.eq48.indexOf(n.act[1])<0)S.eq48.push(n.act[1]);save();render()}
  else if(n.act[0]==="tab"){document.querySelector('[data-tab="'+n.act[1]+'"]').click()}}catch(_){hc(_)}}

/* ---------- 2 · Inicio ---------- */
function quick(){if(!home())return;var h=document.querySelector("#view .hm .e23-hero");if(!h||document.querySelector(".e60q"))return;var d=due();
  h.insertAdjacentHTML("afterend",'<div class="e60q"><button data-e60="oido">'+IC.ear+'<b>De oído</b><small>Sin ver la pantalla</small></button><button data-e60="rep">'+IC.rev+'<b>Repasar</b><small>'+(d?d+(d===1?" lista":" listas")+" hoy":"Todo al día")+'</small></button><button data-e60="juego">'+IC.game+'<b>Jugar</b><small>60 s contra tu récord</small></button></div>');ord(document.querySelector(".e60q"),h)}
function avatar(){var b=document.querySelector('.top .avb .chr');if(!b||typeof charSVG!=='function')return;var i=(S.profile&&S.profile.av)|0;if(b.dataset.e60===String(i))return;var t=document.createElement('i');t.innerHTML=charSVG(i);var n=t.firstElementChild;if(n){n.dataset.e60=i;b.replaceWith(n)}}
function juntos(){var c=document.querySelector("#view .hm .e46c");if(!c)return;var off=/Sin conexión por ahora/.test(c.textContent);c.classList.toggle("on50",!off)}
function lupa(){var t=document.querySelector("#top");if(!t||t.querySelector(".e60srch"))return;var s=t.querySelector(".sp");if(!s)return;s.insertAdjacentHTML("afterend",'<button class="ib e60srch" data-e60="buscar" aria-label="Buscar en toda la app">'+IC.find+'</button>')}

/* ---------- 5 · voz grabada que faltaba ---------- */
var NX={};
/* los paquetes nuevos se llaman <idioma>-m<unidad>; el cargador de v44 solo conoce los que venían en el índice de arranque */
if(typeof audBundle==="function"){var _ab60=audBundle;audBundle=function(l,b){b=String(b);if(!/^m\d/.test(b))return _ab60.apply(this,arguments);var k=l+"-"+b;if(AUD.cache[k])return Promise.resolve(AUD.cache[k]);
  return AUD.loading[k]=AUD.loading[k]||fetch("audio/"+k+".json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){return AUD.cache[k]=j}).catch(function(){delete AUD.loading[k];return null})}}
function nx(l){if(NX[l])return NX[l];if(typeof fetch!=="function"||typeof AUD==="undefined")return Promise.resolve();
  return NX[l]=fetch("audio/nx-"+l+".json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){var m=AUD.idx[l]=AUD.idx[l]||{};for(var b in j)for(var t in j[b])if(!m[t])m[t]=["m"+b,j[b][t]]}).catch(function(){delete NX[l]}).then(function(){return window.H119&&H119.loadIdx?H119.loadIdx(l):0})}

/* ---------- capas ---------- */
var last=null;
function layer(cls,label,html){close();last=document.activeElement;var d=document.createElement("div");d.className="e60ov "+cls;d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label",label);d.innerHTML=html;document.body.appendChild(d);document.documentElement.style.overflow="hidden";return d}
function close(){var o=document.querySelector(".e60ov");stop();if(o){o.remove();document.documentElement.style.overflow="";try{last&&last.focus&&last.focus({preventScroll:true})}catch(_){hc(_)}}}

/* ---------- 3 · buscador ---------- */
var IDX={};
function fold(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,"").replace(/ı/g,"i").replace(/[أإآ]/g,"ا").replace(/[¿?¡!.,;:«»"]/g," ").replace(/\s+/g," ").trim()}
function index(l){if(IDX[l]&&IDX[l].n===HARF[l].units.length)return IDX[l];var o=[],seen={};
  HARF[l].units.forEach(function(u,i){var g=(u.g||[]).map(function(x){return T(x.h)});
    o.push({k:"u",i:i,t:u.t,s:"Unidad "+(i+1)+(g.length?" · "+g.join(" · "):""),f:" "+fold(u.t)});
    (u.g||[]).forEach(function(x){o.push({k:"g",i:i,t:T(x.h),s:"Unidad "+(i+1)+" · "+u.t,f:" "+fold(T(x.h))+" "+fold(T(x.b)).slice(0,160)})});
    (u.v||[]).concat(u.s||[]).forEach(function(w,n){if(!w[0]||seen[w[0]])return;seen[w[0]]=1;o.push({k:"w",i:i,t:w[0],r:w[1],s:T(w[2]),f:" "+fold(w[0])+" | "+fold(w[1]).replace(/-/g,"")+" | "+(l==="zh"?fold(w[1]).replace(/[ -]/g,"")+" | ":"")+fold(T(w[2]))})})});
  o.n=HARF[l].units.length;return IDX[l]=o}
var ACT=[["Ajustes","Voz, sonidos, texto, respaldo","ajustes configuracion voz sonido letra respaldo tema oscuro","settings"],["Cambiar de idioma","Turco, árabe, inglés, chino, francés","idioma cambiar turco arabe ingles chino frances","langsheet"],["Tu perfil","Nombre, compañero y avance","perfil nombre companero avatar mascota","profile"],["De oído","Practicar sin ver la pantalla","oido escuchar audio manos libres caminar manejar podcast","oido"],["Mapa del curso","Todas las unidades","mapa unidades curso camino","mapa"],["Repasar","Lo que toca hoy","repaso repasar tarjetas","rep"],["Jugar","60 segundos contra tu récord","juego jugar juegos record","juego"]];
function search(){var l=S.lang;var d=layer("e60find","Buscar",'<div class="e60h"><label class="e60s">'+IC.find+'<input type="search" enterkeyhint="search" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Palabra, tema o ajuste" aria-label="Buscar"></label><button class="e60x" data-e60="x" aria-label="Cerrar">'+IC.x+'</button></div><div class="e60r" aria-live="polite"></div>');
  var i=d.querySelector("input"),r=d.querySelector(".e60r"),tm;function run(){r.innerHTML=results(i.value,l)}i.addEventListener("input",function(){clearTimeout(tm);tm=setTimeout(run,60)});run();i.focus();log("e60_buscar",{l:l})}
function rowW(x){var l=S.lang;return '<button class="row" data-e60="say" data-t="'+E(x.t)+'"><i>'+IC.spk+'</i><span><b lang="'+l+'" dir="auto">'+E(x.t)+'</b><small>'+(x.r&&l!=="en"?E(x.r)+" · ":"")+E(x.s)+'</small></span></button>'}
function rowU(x){return '<button class="row" data-e60="'+(x.k==="u"?"unidad":"gram")+'" data-i="'+x.i+'"><i>'+(x.k==="u"?IC.pin:IC.book)+'</i><span><b>'+E(x.t)+'</b><small>'+E(x.s)+'</small></span></button>'}
function rowA(a){return '<button class="row" data-e60="act" data-a="'+a[3]+'"><i>'+IC.go+'</i><span><b>'+a[0]+'</b><small>'+a[1]+'</small></span></button>'}
function results(q,l){q=fold(q);if(!q)return '<h3>Ir a</h3>'+ACT.map(rowA).join("");
  var X=index(l),sc=[];X.forEach(function(x){var p=x.f.indexOf(" "+q),s=-1;if(p===0&&x.f.length===q.length+1)s=0;else if(p>=0&&(x.f.charAt(p+q.length+1)===" "||x.f.length===p+q.length+1))s=1;else if(p>=0)s=2;else if(q.length>2&&x.f.indexOf(q)>=0)s=3;if(s>=0)sc.push([s*1000+Math.min(900,x.t.length*4),x])});
  sc.sort(function(a,b){return a[0]-b[0]});var by={w:[],u:[],g:[]};sc.forEach(function(a){by[a[1].k].push(a[1])});
  var A=ACT.filter(function(a){return fold(a[0]).indexOf(q)>=0||(" "+a[2]).indexOf(" "+q)>=0}),h="";
  if(A.length)h+='<h3>Ir a</h3>'+A.map(rowA).join("");
  if(by.w.length)h+='<h3>Palabras y frases</h3>'+by.w.slice(0,12).map(rowW).join("");
  if(by.g.length)h+='<h3>Gramática</h3>'+by.g.slice(0,6).map(rowU).join("");
  if(by.u.length)h+='<h3>Unidades</h3>'+by.u.slice(0,6).map(rowU).join("");
  return h||'<p class="no">No está «'+E(q)+'» en el curso de '+E(HARF[l].name.toLowerCase())+'.<br>Prueba en español o escribe solo el principio.</p>'}
function goAct(a){close();if(a==="oido")return oido();if(a==="juego")return juego();if(a==="rep")return rep();if(a==="mapa"){try{H48T;}catch(_){window.__hc&&__hc(_)}var m=document.querySelector('[data-nm="full"]');if(m){m.click();return}document.querySelector('[data-tab="path"]').click();setTimeout(function(){var n=document.querySelector('[data-nm="full"]');if(n)n.click()},200);return}
  var b=document.querySelector('.top [data-act="'+a+'"],[data-act="'+a+'"]');if(b)b.click()}
function gram(i){close();document.querySelector('[data-tab="lib"]').click();setTimeout(function(){var s=[].slice.call(document.querySelectorAll(".libhead .seg button")).find(function(b){return /Gram/.test(b.textContent)});if(s)s.click();setTimeout(function(){var g=document.querySelector('[data-gopen="'+i+'"]');if(g){g.click();window.scrollTo(0,0)}},120)},120)}
function juego(){try{S.e47tf=dayStr();save();H45.open();setTimeout(function(){var t=document.querySelector('[data-gm="play"][data-g="tf"]');if(t&&!t.disabled)t.click()},60)}catch(_){hc(_)}}
function rep(){if(due()){var x=document.createElement("button");x.dataset.lr="daily";x.hidden=true;document.body.appendChild(x);x.click();x.remove()}else document.querySelector('[data-tab="review"]').click()}

/* ---------- 4 · De oído ---------- */
var P=null,O=Object.assign({src:"auto",min:5,mode:"di"},L.o||{}),SR=22050;
function done(l){var p=prog(l);return HARF[l].units.map(function(u,i){return i}).filter(function(i){return p[i]&&(p[i].done||(p[i].parts||[]).some(Boolean))})}
function cur(l){var p=prog(l),c=harfSig(HARF[l].units,p);return c<0?HARF[l].units.length-1:c}
function pool(l,src){var U=HARF[l].units,o=[],add=function(i,w,k){if(w&&w[0]&&w[2])o.push({l:l,u:i,t:w[0],r:w[1],e:T(w[2]),k:k})},D=done(l),c=cur(l);
  if(src==="unidad"){(U[c].v||[]).forEach(function(w){add(c,w,"v")});(U[c].s||[]).slice(0,14).forEach(function(w){add(c,w,"s")});return o}
  if(src==="repaso"){var ks={};try{dueList(l).forEach(function(k){ks[k]=1})}catch(_){hc(_)}U.forEach(function(u,i){(u.v||[]).forEach(function(w){if(ks[w[0]])add(i,w,"v")})});return o}
  (D.length?D:[c]).slice(-10).forEach(function(i){(U[i].v||[]).forEach(function(w){add(i,w,"v")});(U[i].s||[]).slice(0,8).forEach(function(w){add(i,w,"s")})});return mix(o)}
function mix(a){for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function oido(){var l=S.lang,d=due();if(O.src==="repaso"&&!d||O.src==="auto")O.src=d>5?"repaso":"todo";
  var c=cur(l),opt=function(k,v,b,s){return '<button data-e60="o" data-k="'+k+'" data-v="'+v+'" aria-pressed="'+(String(O[k])===String(v))+'">'+b+(s?'<small>'+s+'</small>':'')+'</button>'};
  layer("e60set","De oído",'<div class="e60h"><h2>De oído</h2><button class="e60x" data-e60="x" aria-label="Cerrar">'+IC.x+'</button></div>'+
   '<p class="e60nt" style="margin-top:0!important">Para practicar caminando o en el camión. Ponte los audífonos: puedes bloquear la pantalla y sigue sonando.</p>'+
   '<fieldset class="e60f"><legend>Cómo</legend><div class="e60o">'+opt("mode","di","Dilo tú primero","Oyes el español, lo dices en voz alta y luego oyes la respuesta dos veces")+opt("mode","en","Entiéndelo","Oyes "+E(HARF[l].name.toLowerCase())+", piensas qué es y luego oyes el español")+'</div></fieldset>'+
   '<fieldset class="e60f"><legend>Qué</legend><div class="e60o">'+(d?opt("src","repaso","Lo que toca repasar",d+(d===1?" palabra":" palabras")):"")+opt("src","unidad","Unidad "+(c+1),E(HARF[l].units[c].t))+opt("src","todo","Mezcla de lo que ya viste","De tus últimas unidades")+'</div></fieldset>'+
   '<fieldset class="e60f"><legend>Cuánto</legend><div class="e60o r">'+opt("min",5,"5 min")+opt("min",10,"10 min")+opt("min",15,"15 min")+'</div></fieldset>'+
   '<div class="e60go"><button class="e60b" data-e60="play">Empezar</button></div>');log("e60_oido_abre",{})}
var AC=null;function dec(b64){var s=atob(b64),n=s.length,u=new Uint8Array(n);while(n--)u[n]=s.charCodeAt(n);
  AC=AC||new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,SR,SR);
  return new Promise(function(ok,no){var p=AC.decodeAudioData(u.buffer,function(b){ok(b.getChannelData(0))},no);if(p&&p.catch)p.catch(no)})}
var ESB={};function esB(l,u){var k=l+"-e"+u;return ESB[k]=ESB[k]||fetch("audio/"+k+".json").then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){delete ESB[k];return {}})}
function clip(x){var n=audNorm(x.l,x.t),h=audHit(x.l,x.t);if(!h)return Promise.resolve(null);
  return Promise.all([audBundle(x.l,h[0]),esB(x.l,x.u)]).then(function(r){var a=r[0]&&r[0][h[1]],e=r[1]&&r[1][n];if(!a||!e)return null;return Promise.all([dec(a),dec(e)]).then(function(c){return {a:c[0],e:c[1]}})}).catch(function(){return null})}
function wav(parts,len){var b=new ArrayBuffer(44+len*2),v=new DataView(b),w=function(o,s){for(var i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  w(0,"RIFF");v.setUint32(4,36+len*2,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,SR,true);v.setUint32(28,SR*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,len*2,true);
  var o=new Int16Array(b,44),p=0;parts.forEach(function(c){if(typeof c==="number"){p+=c;return}for(var i=0;i<c.length;i++){var s=c[i];o[p++]=s>1?32767:s<-1?-32768:s*32767}});return new Blob([b],{type:"audio/wav"})}
function mk(o,min,mode){/* arma una sola pista: así el teléfono no la corta al bloquear la pantalla */
  var parts=[],marks=[],len=0,want=min*60*SR,i=0,used=0,push=function(c){parts.push(c);len+=typeof c==="number"?c:c.length},sil=function(s){push(Math.round(s*SR))},bad=0;
  function step(){if(len>=want||i>=o.length)return Promise.resolve();var g=o.slice(i,i+6);i+=6;
    return Promise.all(g.map(clip)).then(function(cs){cs.forEach(function(c,k){if(!c){bad++;return}if(len>=want)return;var m={x:g[k],s:len/SR},d=c.a.length/SR;used++;
      if(mode==="di"){push(c.e);m.w=len/SR;sil(1.1+d*1.35);m.a=len/SR;push(c.a);sil(.75+d*.9);push(c.a);sil(1)}
      else{push(c.a);sil(.7);push(c.a);m.w=len/SR;sil(1.5+Math.min(1.5,d*.5));m.a=len/SR;push(c.e);sil(.5);push(c.a);sil(1)}
      m.f=len/SR;marks.push(m)});var b=document.querySelector(".e60b");if(b)b.textContent="Preparando… "+Math.min(99,Math.round(Math.max(len/want,i/o.length)*100))+" %";return step()})}
  return step().then(function(){return marks.length?{blob:wav(parts,len),marks:marks,dur:len/SR}:null})}
function start(btn){var l=S.lang,o=pool(l,O.src);if(O.src!=="todo"&&o.length<60){var a=o.slice();while(o.length&&o.length<140)o=o.concat(mix(a.slice()))}
  btn.disabled=true;btn.textContent="Preparando… 0 %";
  /* el toque desbloquea el audio en iPhone antes de armar la pista */
  var au=new Audio();au.preload="auto";au.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQAAAAA=";try{var q=au.play();if(q&&q.catch)q.catch(function(){})}catch(_){hc(_)}
  try{audStop()}catch(_){hc(_)}
  nx(l).then(function(){return mk(o,O.min,O.mode)}).then(function(t){if(!document.contains(btn))return;if(!t){btn.disabled=false;btn.textContent="Empezar";toast("No se pudo cargar el audio. Revisa tu conexión.");return}
    player(l,t,au)}).catch(function(e){hc(e);if(document.contains(btn)){btn.disabled=false;btn.textContent="Empezar";toast("No se pudo preparar el audio. Inténtalo otra vez.")}})}
function mmss(s){s=Math.max(0,Math.round(s));return (s/60|0)+":"+("0"+s%60).slice(-2)}
function player(l,t,au){var d=layer("e60play","De oído",'<div class="e60h"><h2>De oído</h2><button class="e60x" data-e60="x" aria-label="Terminar">'+IC.x+'</button></div>'+
   '<div class="e60p"><p class="ph" style="margin:0"></p><div class="tg" dir="auto" lang="'+l+'"></div><div class="ro"></div><div class="es"></div><div class="e60w" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>'+
   '<div><div class="e60bar"><i></i></div><div class="e60t"><span class="a">0:00</span><span class="n"></span><span class="b"></span></div></div>'+
   '<div class="e60c"><button data-e60="prev" aria-label="Repetir esta">'+IC.prev+'</button><button class="pp" data-e60="pp" aria-label="Pausar">'+IC.pause+'</button><button data-e60="next" aria-label="Siguiente">'+IC.next+'</button></div><button class="e60k" data-e60="flag">No me la supe, mándala al repaso</button>');
  P={l:l,t:t,au:au,d:d,i:-1,ph:"",url:URL.createObjectURL(t.blob),fl:{},from:Date.now(),heard:0,lt:0};
  au.src=P.url;au.ontimeupdate=tick;au.onended=fin;au.onplay=au.onpause=function(){var b=d.querySelector(".pp");if(b){b.innerHTML=au.paused?IC.play:IC.pause;b.setAttribute("aria-label",au.paused?"Seguir":"Pausar")}if(au.paused)d.classList.remove("say");try{navigator.mediaSession.playbackState=au.paused?"paused":"playing"}catch(_){hc(_)}};
  var p=au.play();if(p&&p.catch)p.catch(function(){au.onpause()});
  if("mediaSession" in navigator){var h={play:function(){au.play()},pause:function(){au.pause()},nexttrack:function(){jump(1)},previoustrack:function(){jump(0)}};for(var k in h)try{navigator.mediaSession.setActionHandler(k,h[k])}catch(_){hc(_)}}
  tick();log("e60_oido",{m:O.mode,s:O.src,min:O.min,n:t.marks.length})}
function tick(){if(!P||!P.t)return;var a=P.au.currentTime,M=P.t.marks,i=P.i<0?0:P.i,q=function(s){return P.d.querySelector(s)};
  if(P.lt&&a>P.lt&&a-P.lt<2)P.heard+=a-P.lt;P.lt=a;
  while(i<M.length-1&&a>=M[i].f)i++;while(i>0&&a<M[i].s)i--;var m=M[i],ph=a<m.w?"oye":a<m.a?"di":"fin",x=m.x,di=O.mode==="di";
  q(".e60bar i").style.width=a/P.t.dur*100+"%";q(".e60t .a").textContent=mmss(a);q(".e60t .b").textContent="−"+mmss(P.t.dur-a);
  if(i!==P.i||ph!==P.ph){var nw=i!==P.i;P.i=i;P.ph=ph;q(".e60t .n").textContent=(i+1)+" de "+M.length;
    q(".ph").textContent=di?(ph==="oye"?"Escucha":ph==="di"?"Dilo en voz alta":"Así se dice"):(ph==="oye"?"Escucha":ph==="di"?"¿Qué significa?":"Significa");
    var g=q(".tg");g.textContent=x.t;g.classList.toggle("lg",x.t.length>14);g.classList.toggle("hid",di&&ph!=="fin");q(".ro").textContent=di&&ph!=="fin"||P.l==="en"?"":x.r||"";q(".es").textContent=!di&&ph!=="fin"?"":x.e;
    P.d.classList.toggle("say",ph==="di"&&!P.au.paused);var k=q(".e60k"),f=!!P.fl[x.t];k.classList.toggle("on",f);k.textContent=f?"Va al repaso":"No me la supe, mándala al repaso";
    if(nw&&"mediaSession" in navigator&&window.MediaMetadata)try{navigator.mediaSession.metadata=new MediaMetadata({title:di?x.e:x.t,artist:di?x.t+(x.r&&P.l!=="en"?" · "+x.r:""):x.e,album:"Harf · De oído",artwork:[{src:new URL("icons/icon-192.png",location.href).href,sizes:"192x192",type:"image/png"}]})}catch(_){hc(_)}}}
function jump(n){if(!P)return;var M=P.t.marks,a=P.au.currentTime,i=Math.max(0,P.i);if(n)i=i+1;else if(a-M[i].s<1.5)i=i-1;if(i>=M.length){fin();return}P.lt=0;P.au.currentTime=M[Math.max(0,i)].s+.01;if(P.au.paused)P.au.play();tick()}
function fin(){if(!P)return;var p=P,n=Math.min(p.t.marks.length,p.i+1),min=Math.round(p.heard/60),fl=Object.keys(p.fl).length,l=p.l;credit(p);stop();
  layer("e60fin","De oído",'<div class="e60h"><h2>Listo</h2><button class="e60x" data-e60="x" aria-label="Cerrar">'+IC.x+'</button></div><div class="e60p"><div style="width:130px;height:150px">'+pet()+'</div><div class="tg lg">'+n+(n===1?" palabra o frase":" palabras y frases")+'</div><div class="es">'+(min?min+" min de práctica":"Menos de un minuto")+(fl?" · "+fl+(fl===1?" va":" van")+" al repaso":"")+'</div></div><div class="e60go"><button class="e60b" data-e60="oido">Otra ronda</button><button class="e60k" style="width:100%;border:0;margin-bottom:0!important" data-e60="x">Volver a Inicio</button></div>');void l}
function credit(p){if(p.cr)return;p.cr=1;try{var s=Math.round(p.heard);if(s>=5&&window.H80){var o=H80.ST(),k=dayStr(),d=o.d[k]=o.d[k]||{s:0};d.s+=s;d[p.l]=(d[p.l]||0)+s;o.t+=s}
    var xp=Math.min(20,Math.floor(s/45));if(xp)addXP(xp);
    var Q=srs(p.l);Object.keys(p.fl).forEach(function(t){if(findWord(p.l,t)){if(Q[t])Q[t].due=Date.now();else srsPut(Q,t,1,Date.now())}});save()}catch(_){hc(_)}}
function stop(){if(!P)return;var p=P;P=null;credit(p);try{p.au.ontimeupdate=p.au.onended=p.au.onplay=p.au.onpause=null;p.au.pause();p.au.removeAttribute("src");URL.revokeObjectURL(p.url);if("mediaSession" in navigator){navigator.mediaSession.metadata=null;["play","pause","nexttrack","previoustrack"].forEach(function(k){navigator.mediaSession.setActionHandler(k,null)})}}catch(_){hc(_)}}

/* ---------- toques ---------- */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-e60]");if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.e60;
  if(a==="x"){var w=!!document.querySelector(".e60fin,.e60play");close();if(w)render()}
  else if(a==="av")avisoGo(1);else if(a==="avx")avisoGo(0);
  else if(a==="oido")oido();else if(a==="rep")rep();else if(a==="juego")juego();else if(a==="buscar")search();
  else if(a==="say"){try{speak(b.dataset.t)}catch(_){hc(_)}}
  else if(a==="unidad"){close();document.querySelector('[data-tab="path"]').click();setTimeout(function(){try{E23.openParts(+b.dataset.i)}catch(_){hc(_)}},80)}
  else if(a==="gram")gram(+b.dataset.i);else if(a==="act")goAct(b.dataset.a);
  else if(a==="o"){O[b.dataset.k]=b.dataset.k==="min"?+b.dataset.v:b.dataset.v;L.o=O;sv();b.parentNode.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",String(x===b))})}
  else if(a==="play")start(b);else if(a==="pp"){if(P){if(P.au.paused)P.au.play();else P.au.pause()}}
  else if(a==="next")jump(1);else if(a==="prev")jump(0);
  else if(a==="flag"&&P){var x=P.t.marks[P.i].x;if(P.fl[x.t])delete P.fl[x.t];else P.fl[x.t]=1;var on=!!P.fl[x.t];b.classList.toggle("on",on);b.textContent=on?"Va al repaso":"No me la supe, mándala al repaso"}},true);
document.addEventListener("keydown",function(e){var o=document.querySelector(".e60ov");
  if(!o){if(e.key==="/"&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName)&&home()){e.preventDefault();search()}return}
  if(e.key==="Escape"){e.stopImmediatePropagation();close();return}
  if(e.key==="Tab"){var f=[].slice.call(o.querySelectorAll("button:not(:disabled),input")),i=f.indexOf(document.activeElement);if(!f.length)return;if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}return}
  if(P&&e.key===" "&&e.target.tagName!=="BUTTON"){e.preventDefault();if(P.au.paused)P.au.play();else P.au.pause()}},true);
window.addEventListener("pagehide",function(){if(P)credit(P)});
var warm=0,fin1=false,_r=render;render=function(){try{if(typeof lesson!=="undefined"&&lesson){var st=lesson.steps&&lesson.steps[lesson.i];fin1=!!(st&&st.k==="wrap")}else if(fin1){fin1=false;window.__fin60=Date.now()}}catch(_){hc(_)}
  var r=_r.apply(this,arguments);try{lupa();avatar();quick();juntos();notice();
    if(tab==="lib"){if(window.HVload)HVload();if(warm!==S.lang){warm=S.lang;audBundle(S.lang,"g")}}
    if(S&&S.lang)nx(S.lang)}catch(_){hc(_)}return r};
new MutationObserver(function(m){for(var i=0;i<m.length;i++)if(m[i].target.closest&&m[i].target.closest(".e46c")){juntos();return}}).observe(document.body,{childList:true,subtree:true});
Object.assign(window.E60,{oido:oido,search:search,results:results,nx:nx,_p:function(){return P},_mk:mk,_pool:pool,_jump:jump,_fin:fin});
try{render()}catch(_){hc(_)}
})();
