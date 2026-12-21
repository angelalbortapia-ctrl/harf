/* e11 · juegos nuevos (tu lista): Cadena de sufijos, El Impostor, Duelo de sonidos, Ordena el tren, Bomba de respuesta rápida.
   Sopa de letras queda como extra; Lluvia y Contrarreloj con modo solo audio; Lo de hoy rota Lluvia con Cadena de sufijos o Bomba. */
(function(){if(window.__e11)return;var G=window.H45;if(!G||!G.PLAY||!G.GAMES)return;window.__e11=1;
var lg=function(k,o){try{window.H82&&H82.log(k,o)}catch(_){window.__hc&&__hc(_)}};
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a){return a[Math.random()*a.length|0]}
function E_(s){return typeof esc==="function"?esc(s):String(s)}
function lo(w){return String(w).toLocaleLowerCase(S.lang==="tr"?"tr":"en").normalize("NFC")}
function TX(t){var l=S.lang;return '<span class="'+l+'" lang="'+l+'"'+(l==="ar"?' dir="rtl"':"")+'>'+E_(t)+'</span>'}
function mzName(){try{return MZ_SPECIES.list[((S.profile&&S.profile.av)|0)%4].name}catch(_){return "tu compañero"}}
function $(s){return G.el&&G.el.querySelector(s)}
function curIdx(){var U=HARF[S.lang].units,p=prog(S.lang),i=U.findIndex(function(u,k){return !(p[k]&&p[k].done)});return i<0?U.length-1:i}
function seenUnits(){var U=HARF[S.lang].units,c=curIdx(),out=[];for(var i=0;i<=c&&i<U.length;i++)if(!U[i].read)out.push(i);if(!out.length)out.push(U.findIndex(function(u){return !u.read}));return out}
function tokz(t){return String(t).replace(/[.,!?¿¡؟،…«»"。，！？·•]/g," ").split(/\s+/).filter(Boolean)}
function fin(g,sc,info,missed){try{G.results(g,sc,info,missed)}catch(e){lg("e11_err",{g:g,m:String(e&&e.message).slice(0,80)})}lg("e11_fin",{g:g,sc:sc,m:(missed||[]).length})}
function hud(extra){return '<div class="gm-hud e11hud"><span class="e11h1">Ronda <b class="e11r">1</b>/<b class="e11n">8</b></span><b class="gm-sc">0</b><span class="e11h3"><span class="gm-cb"></span>'+(extra||"")+'</span></div>'}
function setHud(st){var N=st.n||8,r=$(".e11r");if(r)r.textContent=Math.min(N,st.i+1);var nn=$(".e11n");if(nn)nn.textContent=N;var s=$(".gm-sc");if(s)s.textContent=st.score;var c=$(".gm-cb");if(c)c.textContent=st.combo>=3?"Racha ×"+st.combo:""}
function good(st,el,t){st.combo++;var p=10+Math.min(st.combo,10)*2;st.score+=p;try{G.SND.hit(st.combo);var c=G.center(el||$(".gm-b"));G.burst(c[0],c[1]);G.floatTxt(c[0],c[1],"+"+p)}catch(_){window.__hc&&__hc(_)}if(t)try{speak(t)}catch(_){window.__hc&&__hc(_)}setHud(st)}
function bad(st){st.combo=0;try{G.SND.miss()}catch(_){window.__hc&&__hc(_)}setHud(st)}
/* ======================= 1 · Cadena de sufijos (turco) ======================= */
var VOW="aeıioöuü",FRONT="eiöü",HARD="çfhkpsşt";
function lastV(w){w=lo(w);for(var i=w.length-1;i>=0;i--)if(VOW.indexOf(w[i])>=0)return w[i];return "e"}
function I4(v){return "ei".indexOf(v)>=0?"i":"aı".indexOf(v)>=0?"ı":"ou".indexOf(v)>=0?"u":"ü"}
function A2(v){return FRONT.indexOf(v)>=0?"e":"a"}
function endV(w){return VOW.indexOf(lo(w).slice(-1))>=0}
function mor(w,m){var v=lastV(w),i=I4(v),a=A2(v),ev=endV(w),c=lo(w).slice(-1),d=HARD.indexOf(c)>=0?"t":"d";
  return m==="PL"?"l"+a+"r":m==="P1"?(ev?"m":i+"m"):m==="P2"?(ev?"n":i+"n"):m==="LOC"?d+a:m==="ABL"?d+a+"n":m==="DAT"?(ev?"y"+a:a):""}
function wrongs(b){var o=[],sw={a:"e",e:"a",ı:"i",i:"ı",u:"ü",ü:"u",o:"ö",ö:"o"};var x=b.replace(/[aeıiouöü]/,function(c){return sw[c]||c});if(x!==b)o.push(x);
  if(/^d/.test(b))o.push("t"+b.slice(1));if(/^t/.test(b))o.push("d"+b.slice(1));if(/^[ıiuü][mn]$/.test(b))o.push(b.slice(1));if(/^[mn]$/.test(b))o.push("i"+b);return o}
var NOUNS=[["ev","casa","casas","la","las"],["okul","escuela","escuelas","la","las"],["oda","cuarto","cuartos","el","los"],["araba","coche","coches","el","los"],["masa","mesa","mesas","la","las"],["kapı","puerta","puertas","la","las"],["çanta","bolsa","bolsas","la","las"],["otel","hotel","hoteles","el","los"],["köy","pueblo","pueblos","el","los"],["bahçe","jardín","jardines","el","los"],["deniz","mar","mares","el","los"],["şehir","ciudad","ciudades","la","las"],["göz","ojo","ojos","el","los"],["kardeş","hermano","hermanos","el","los"],["arkadaş","amigo","amigos","el","los"],["ders","clase","clases","la","las"]];
var SEQ=[["PL"],["P1"],["P2"],["PL","P1"],["P1","LOC"],["P2","LOC"],["PL","LOC"],["PL","P1","LOC"],["P1","ABL"],["P1","DAT"],["PL","P2","LOC"],["PL","ABL"]];
function gloss(n,q){var pl=q.indexOf("PL")>=0,pos=q.indexOf("P1")>=0?(pl?"mis ":"mi "):q.indexOf("P2")>=0?(pl?"tus ":"tu "):"",noun=pl?n[2]:n[1],art=pos?"":(pl?n[4]:n[3])+" ";
  var core=pos+(pos?noun:art+noun),cs=q.indexOf("LOC")>=0?"en ":q.indexOf("ABL")>=0?"desde ":q.indexOf("DAT")>=0?"a ":"";
  if(!cs&&!pos)return noun;var t=cs+core;return t.replace(/^a el /,"al ").replace(/^desde el /,"desde el ")}
function chain(){for(var k=0;k<50;k++){var n=pick(NOUNS),q=pick(SEQ);
  if(n[0]==="şehir"&&(q[0]==="P1"||q[0]==="P2"))continue; /* şehrim: la vocal se cae */
  if(q[0]==="DAT"||((q[0]==="P1"||q[0]==="P2")&&"çkpt".indexOf(lo(n[0]).slice(-1))>=0))continue;
  var w=n[0],bl=[];q.forEach(function(m){var s=mor(w,m);bl.push(s);w+=s});
  var bank=bl.slice();bl.forEach(function(b){wrongs(b).forEach(function(x){if(bank.length<bl.length+3&&bank.indexOf(x)<0&&bl.indexOf(x)<0)bank.push(x)})});
  return {n:n,q:q,bl:bl,word:w,es:gloss(n,q),bank:sh(bank)}}return null}
function gSuf(){var st=G.st={g:"e11suf",i:0,score:0,combo:0,missed:[],cur:null,dead:false};
  G.shell("Cadena de sufijos",hud()+'<p class="e11q"></p><div class="e11w"></div><div class="e11bank"></div><div class="e11act"><button class="btn sec" data-e11="undo">Borrar el último</button></div><p class="e11why"></p>',true);
  function next(){if(st.dead)return;if(st.i>=8){fin("e11suf",st.score,"Armaste palabras completas con la armonía vocálica.",st.missed);return}st.cur=chain();st.cur.p=[];st.cur.done=false;paint();setHud(st)}
  function paint(){var c=st.cur;$(".e11q").innerHTML="Arma: <b>«"+E_(c.es)+"»</b>";
    $(".e11w").innerHTML='<span class="e11root">'+E_(c.n[0])+'</span>'+c.p.map(function(i){return '<span class="e11blk on">'+E_(c.bank[i])+'</span>'}).join("")+(c.p.length<c.bl.length&&!c.done?'<span class="e11blk ph">?</span>':"");
    $(".e11bank").innerHTML=c.bank.map(function(b,i){return '<button class="e11b" data-e11="b" data-i="'+i+'" '+(c.p.indexOf(i)>=0||c.done?"disabled":"")+'>-'+E_(b)+'</button>'}).join("");$(".e11why").innerHTML=""}
  st.tap=function(i){var c=st.cur;if(!c||c.done||c.p.indexOf(i)>=0)return;c.p.push(i);paint();if(c.p.length===c.bl.length)check()};
  st.undo=function(){var c=st.cur;if(c&&!c.done){c.p.pop();paint()}};
  function check(){var c=st.cur;c.done=true;var got=c.p.map(function(i){return c.bank[i]}).join("|"),ok=got===c.bl.join("|");
    if(ok)good(st,$(".e11w"),c.word);else{bad(st);st.missed.push({t:c.word,es:c.es});$(".e11w").innerHTML='<span class="e11root">'+E_(c.n[0])+'</span>'+c.bl.map(function(b){return '<span class="e11blk ok">'+E_(b)+'</span>'}).join("");try{speak(c.word)}catch(_){window.__hc&&__hc(_)}}
    $(".e11why").innerHTML=(ok?"":"Así va: ")+"<b>"+E_(c.n[0])+" + "+c.bl.map(E_).join(" + ")+" = "+E_(c.word)+"</b>. El orden es raíz, plural, de quién es y dónde; cada terminación copia la vocal de lo que tiene antes.";
    st.i++;st.to=setTimeout(next,ok?1300:2600)}
  next()}
/* ======================= 2 · El Impostor ======================= */
var SUFR=/(yım|yim|yum|yüm|sın|sin|sun|sün|ım|im|um|üm|da|de|ta|te|lar|ler)$/;
function corruptTr(t){var tk=t.split(" ");var cand=[];tk.forEach(function(w,i){var m=lo(w.replace(/[.,!?]/g,"")).match(SUFR);if(m&&w.length>=m[1].length+2&&/[aeıioöuü]/.test(lo(w).slice(0,-m[1].length)))cand.push(i)});
  if(/^Ben /.test(t)){var j=tk.findIndex(function(w){return /(y?[ıiuü]m)[.!?]?$/.test(lo(w))&&w.length>4});if(j>0&&Math.random()<.5){var w0=tk[j],p=w0.match(/[.!?]$/),bare=w0.replace(/[.!?]$/,""),v=lastV(bare.replace(/y?[ıiuü]m$/,""));tk[j]=bare.replace(/y?[ıiuü]m$/,"s"+I4(v)+"n")+(p?p[0]:"");return {bad:tk.join(" "),tag:"la persona no coincide con «Ben»"}}}
  if(!cand.length)return null;var k=pick(cand),w=tk[k],pu=w.match(/[.!?]$/),b=w.replace(/[.!?]$/,""),m2=lo(b).match(SUFR)[1],sw={a:"e",e:"a",ı:"i",i:"ı",u:"ü",ü:"u"};
  var bad=b.slice(0,b.length-m2.length)+m2.replace(/[aeıiuü](?=[^aeıiuü]*$)/,function(c){return sw[c]||c});if(lo(bad)===lo(b))return null;tk[k]=bad+(pu?pu[0]:"");return {bad:tk.join(" "),tag:"la vocal de la terminación no sigue la armonía"}}
var SWP={fr:[[/\bje suis\b/i,"je es"],[/\btu es\b/i,"tu est"],[/\bil est\b/i,"il es"],[/\belle est\b/i,"elle es"],[/\bnous sommes\b/i,"nous êtes"],[/\bvous êtes\b/i,"vous sommes"],[/\bj'ai\b/i,"j'as"],[/\btu as\b/i,"tu a"],[/\bil a\b/i,"il as"],[/\belle a\b/i,"elle as"],[/\bnous avons\b/i,"nous avez"],[/\bje m'appelle\b/i,"je t'appelle"]],
  en:[[/\bI am\b/,"I is"],[/\byou are\b/i,"you is"],[/\bhe is\b/i,"he are"],[/\bshe is\b/i,"she are"],[/\bit is\b/i,"it are"],[/\bwe are\b/i,"we is"],[/\bthey are\b/i,"they is"],[/\bI have\b/,"I has"],[/\bhe has\b/i,"he have"],[/\bshe has\b/i,"she have"],[/\bI'm\b/,"I's"],[/\bmy name is\b/i,"my name are"]]};
function corrupt(t){if(S.lang==="tr")return corruptTr(t);var L=SWP[S.lang];if(!L)return null;var c=sh(L).find(function(r){return r[0].test(t)});if(!c)return null;
  var bad=t.replace(c[0],function(m){var r=c[1];return /^[A-Z]/.test(m)?r.charAt(0).toUpperCase()+r.slice(1):r});return bad===t?null:{bad:bad,tag:"el verbo no concuerda con la persona"}}
function sents(min,max){var U=HARF[S.lang].units,out=[],seen={};seenUnits().forEach(function(i){(U[i].s||[]).forEach(function(s){var n=tokz(s[0]).length;if(n>=min&&n<=max&&!seen[s[0]]){seen[s[0]]=1;out.push({t:s[0],es:s[2]||s[1],u:i})}})});return out}
function gImp(){var st=G.st={g:"e11imp",i:0,score:0,combo:0,missed:[],dead:false};var P=sents(2,7);
  G.shell("El Impostor",hud('<span class="gm-tm">8</span>')+'<div class="gm-bar"><i></i></div><p class="e11q">Toca la frase que tiene un error.</p><div class="e11list"></div><p class="e11why"></p>',true);
  function round(){if(st.dead)return;if(st.i>=8){fin("e11imp",st.score,"Encontraste los errores antes de que se te pasaran.",st.missed);return}
    var bads=sh(P),r=null,src=null;for(var k=0;k<bads.length&&!r;k++){r=corrupt(bads[k].t);src=bads[k]}if(!r){$(".e11q").textContent="Todavía no hay suficientes frases para este juego en este idioma.";return}
    var ok3=sh(P.filter(function(x){return x!==src})).slice(0,3),items=sh(ok3.map(function(x){return {t:x.t,b:0}}).concat([{t:r.bad,b:1}]));st.cur={items:items,src:src,r:r,done:false};
    $(".e11list").innerHTML=items.map(function(x,i){return '<button class="e11s" data-e11="s" data-i="'+i+'">'+TX(x.t)+'</button>'}).join("");$(".e11why").innerHTML="";setHud(st);
    var t0=Date.now();clearInterval(st.iv);st.iv=setInterval(function(){var left=Math.max(0,8-(Date.now()-t0)/1000),e=$(".gm-tm"),b=$(".gm-bar i");if(e)e.textContent=Math.ceil(left);if(b)b.style.width=(left/8*100)+"%";if(left<=0){clearInterval(st.iv);st.pick(-1)}},100)}
  st.pick=function(i){var c=st.cur;if(!c||c.done)return;c.done=true;clearInterval(st.iv);var bi=c.items.findIndex(function(x){return x.b});var bs=G.el.querySelectorAll(".e11s");
    bs.forEach(function(b,k){b.disabled=true;if(k===bi)b.classList.add("imp")});var ok=i===bi;if(ok)good(st,bs[bi]);else{if(i>=0)bs[i].classList.add("no");bad(st);st.missed.push({t:c.src.t,es:c.src.es,k:"s:"+c.src.t})}
    $(".e11why").innerHTML=(ok?"¡Lo cazaste! ":"El impostor era el marcado. ")+"Error: "+E_(c.r.tag)+". Lo correcto: <b>"+TX(c.src.t)+"</b>";try{speak(c.src.t)}catch(_){window.__hc&&__hc(_)}
    st.i++;st.to=setTimeout(round,ok?1800:3000)};
  round()}
/* ======================= 3 · Duelo de sonidos ======================= */
function gDuel(){var MP=(window.H42&&H42.MP||{})[S.lang]||[];var st=G.st={g:"e11duel",i:0,score:0,combo:0,best:0,missed:[],dead:false};
  G.shell("Duelo de sonidos",hud('<span class="e11st">Racha 0</span>')+'<p class="e11q">Escucha y toca la que sonó.</p><div class="e11rep"><button class="abtn big" data-e11="rep" aria-label="Escuchar otra vez">'+(typeof SPK!=="undefined"?SPK:"▶")+'</button></div><div class="e11duo"></div><p class="e11why"></p>',true);
  if(!MP.length){$(".e11q").textContent="Este idioma todavía no tiene pares de sonidos.";return}
  function round(){if(st.dead)return;if(st.i>=8){fin("e11duel",st.score,"Mejor racha: "+st.best+".",st.missed);return}var p=pick(MP),w=Math.random()<.5?1:2;st.cur={p:p,w:w,done:false,t0:Date.now()};
    $(".e11duo").innerHTML=sh([1,2]).map(function(k){return '<button class="e11d" data-e11="d" data-k="'+k+'">'+TX(String(p[k][0]).replace(/\s*[(\[].*$/,""))+'</button>'}).join("");$(".e11why").innerHTML="";setHud(st);
    setTimeout(function(){try{speak(p[w][0])}catch(_){window.__hc&&__hc(_)}},250)}
  st.rep=function(){if(st.cur)try{speak(st.cur.p[st.cur.w][0])}catch(_){window.__hc&&__hc(_)}};
  st.pick=function(k){var c=st.cur;if(!c||c.done)return;c.done=true;var ok=k===c.w,bs=G.el.querySelectorAll(".e11d");bs.forEach(function(b){b.disabled=true;if(+b.dataset.k===c.w)b.classList.add("ok");else if(+b.dataset.k===k)b.classList.add("no")});
    if(ok){good(st,bs[0]);if(Date.now()-c.t0<2500){st.score+=5;setHud(st)}}else{bad(st);st.missed.push({t:c.p[c.w][0],es:c.p[c.w][1]})}st.best=Math.max(st.best,st.combo);var s=$(".e11st");if(s)s.textContent="Racha "+st.combo;
    $(".e11why").innerHTML="Sonó <b>"+TX(c.p[c.w][0])+"</b> ("+E_(c.p[c.w][1])+"). La otra era "+TX(c.p[3-c.w][0])+" ("+E_(c.p[3-c.w][1])+"). Diferencia: "+E_(c.p[0]);st.i++;st.to=setTimeout(round,ok?1200:2400)};
  round()}
/* ======================= 4 · Ordena el tren ======================= */
function realS(x){var t=String(x.t);return !/[·•\/|]/.test(t)&&!/(^|\s)-|-(\s|$)/.test(t)&&!/[·•]/.test(String(x.es||""))&&/[\p{L}]/u.test(t)&&tokz(t).every(function(w){return w.length>1||/^[\p{L}]$/u.test(w)&&!/^[\-–]$/.test(w)})}
function gTren(){var st=G.st={g:"e11tren",i:0,score:0,combo:0,missed:[],dead:false};var P=sents(3,6).filter(realS);if(P.length<3)P=sents(2,6).filter(realS);if(P.length<3){var U0=HARF[S.lang].units,sn={};P=[];for(var ui=0;ui<U0.length&&P.length<12;ui++){if(U0[ui].read)continue;(U0[ui].s||[]).forEach(function(x){var o={t:x[0],es:x[2]||x[1],u:ui},n=tokz(o.t).length;if(n>=2&&n<=6&&!sn[o.t]&&realS(o)){sn[o.t]=1;P.push(o)}})}}var ar=S.lang==="ar",dir=ar?' dir="rtl"':"";
  G.shell("Ordena el tren",hud('<span class="gm-tm">0</span>')+'<div class="gm-bar"><i></i></div><p class="e11q"></p><div class="e11train"'+dir+'></div><div class="e11bank"'+dir+'></div><p class="e11why"></p>',true);
  if(P.length<3){$(".e11q").textContent="Todavía no hay frases suficientes. Termina una parte de tu unidad.";return}
  function round(){if(st.dead)return;if(st.i>=8){fin("e11tren",st.score,"Pusiste las frases en orden"+(S.lang==="tr"?", con el verbo al final.":"."),st.missed);return}
    if(!st.q||!st.q.length)st.q=sh(P);var s=st.q.pop(),tk=tokz(s.t);$(".e11why").innerHTML="";st.cur={s:s,tk:tk,bank:sh(tk.map(function(t,i){return i})),p:[],done:false};var T=4+2.5*tk.length,t0=Date.now();paint();setHud(st);
    clearInterval(st.iv);st.iv=setInterval(function(){var left=Math.max(0,T-(Date.now()-t0)/1000),e=$(".gm-tm"),b=$(".gm-bar i");if(e)e.textContent=Math.ceil(left);if(b)b.style.width=(left/T*100)+"%";if(left<=0){clearInterval(st.iv);check(true)}},100)}
  function paint(){var c=st.cur;$(".e11q").innerHTML="Ordena: <b>«"+E_(c.s.es)+"»</b>";
    $(".e11train").innerHTML=(c.p.length?"":'<span class="e11ph">Toca las palabras en orden</span>')+c.p.map(function(bi){return '<span class="e11wag">'+TX(c.tk[bi])+'</span>'}).join("");
    $(".e11bank").innerHTML=c.bank.map(function(bi){return '<button class="e11b" data-e11="w" data-i="'+bi+'" '+(c.p.indexOf(bi)>=0||c.done?"disabled":"")+'>'+TX(c.tk[bi])+'</button>'}).join("")}
  st.tap=function(bi){var c=st.cur;if(!c||c.done||c.p.indexOf(bi)>=0)return;c.p.push(bi);paint();if(c.p.length===c.tk.length)check(false)};
  function check(to){var c=st.cur;if(c.done)return;c.done=true;clearInterval(st.iv);var ok=!to&&c.p.map(function(i){return lo(c.tk[i])}).join(" ")===c.tk.map(lo).join(" ");
    if(ok)good(st,$(".e11train"),c.s.t);else{bad(st);st.missed.push({t:c.s.t,es:c.s.es,k:"s:"+c.s.t});try{speak(c.s.t)}catch(_){window.__hc&&__hc(_)}}
    $(".e11why").innerHTML=(ok?"":to?"Se fue el tren. ":"No era ese orden. ")+"<b>"+TX(c.s.t)+"</b>"+(S.lang==="tr"?" · En turco el verbo va al final.":"");st.i++;st.to=setTimeout(round,ok?1300:2800)}
  round()}
/* ======================= 5 · Bomba de respuesta rápida ======================= */
var PSW={tr:[[/\bbenim\b/gi,"senin"],[/\bben\b/gi,"sen"]],fr:[[/\bje m'appelle\b/gi,"tu t'appelles"],[/\bje suis\b/gi,"tu es"],[/\bj'ai\b/gi,"tu as"],[/\bje\b/gi,"tu"],[/\bmon\b/gi,"ton"],[/\bma\b/gi,"ta"]],
  en:[[/\bI'm\b/g,"You're"],[/\bI am\b/g,"You are"],[/\bmy\b/gi,"your"],[/\bI\b/g,"You"]],ar:[[/أنا/g,"أنت"],[/اسمي/g,"اسمك"]],zh:[[/我/g,"你"]]};
function personTrap(t){var L=PSW[S.lang]||[],x=t;if(S.lang==="tr"){x=t.split(" ").map(function(w){var p=w.match(/[.!?]$/),b=w.replace(/[.!?]$/,"");var MAP={ben:"sen",benim:"senin",Ben:"Sen",Benim:"Senin"};if(MAP[b])return MAP[b]+(p?p[0]:"");
      if(/y?[ıiuü]m$/.test(lo(b))&&b.length>4&&!/^(benim)$/i.test(b)){var v=lastV(b.replace(/y?[ıiuü]m$/,""));return b.replace(/y?[ıiuü]m$/,"s"+I4(v)+"n")+(p?p[0]:"")}return w}).join(" ");return x!==t?x:null}
  L.forEach(function(r){if(x===t)x=t.replace(r[0],function(m){return /^[A-Z]/.test(m)?r[1].charAt(0).toUpperCase()+r[1].slice(1):r[1]})});return x!==t?x:null}
function qa(){var U=HARF[S.lang].units,out=[],ans=[];seenUnits().forEach(function(i){var L=U[i].d&&U[i].d.l||[];for(var j=0;j+1<L.length;j++){var q=L[j],a=L[j+1];ans.push(a);if(/[?؟？]\s*$/.test(q[1])&&a[0]!==q[0]&&tokz(a[1]).length<=8)out.push({q:q,a:a,u:i})}});return {qs:out,ans:ans}}
function gBomb(){var D=qa(),st=G.st={g:"e11bomb",i:0,score:0,combo:0,missed:[],dead:false};(function(){var seen={};D.qs=D.qs.filter(function(x){var k=lo(x.q[1]).trim();if(seen[k])return false;seen[k]=1;return true})})();var QS={};D.qs.forEach(function(x){QS[lo(x.q[1]).trim()]=1});D.ans=D.ans.filter(function(a){return !QS[lo(a[1]).trim()]&&!/[?؟？]\s*$/.test(a[1])});st.q=sh(D.qs);st.n=Math.min(8,D.qs.length);var nm=mzName();
  G.shell("Bomba de respuesta rápida",hud('<span class="gm-tm">7</span>')+'<div class="gm-bar e11fuse"><i></i></div><div class="e11bq"><b>'+E_(nm)+'</b> te pregunta: <button class="abtn" data-e11="rep" aria-label="Escuchar otra vez">'+(typeof SPK!=="undefined"?SPK:"▶")+'</button><div class="e11qt"></div></div><div class="e11list"></div><p class="e11why"></p>',true);
  if(D.qs.length<2){$(".e11qt").textContent="Todavía no hay preguntas suficientes en tus unidades.";return}
  function round(){if(st.dead)return;if(st.i>=st.n){fin("e11bomb",st.score,"Contestaste sin traducir en la cabeza.",st.missed);return}
    var it=st.q.pop();st.last=it;var qk=lo(it.q[1]).trim(),trap=personTrap(it.a[1]);if(trap&&lo(trap).trim()===qk)trap=null;var pool=D.ans.filter(function(a){return a[1]!==it.a[1]&&a[1]!==trap&&lo(a[1]).trim()!==qk}),off=pick(pool)||pick(D.ans);
    var ops=[{t:it.a[1],k:"ok"},{t:off[1],k:"off"}];if(trap)ops.push({t:trap,k:"trap"});else{var o2=pick(pool.filter(function(a){return a[1]!==off[1]}));if(o2)ops.push({t:o2[1],k:"off"})}
    st.cur={it:it,ops:sh(ops),done:false};$(".e11qt").innerHTML="";$(".e11list").innerHTML=st.cur.ops.map(function(o,i){return '<button class="e11s" data-e11="s" data-i="'+i+'">'+TX(o.t)+'</button>'}).join("");$(".e11why").innerHTML="";setHud(st);
    setTimeout(function(){try{speak(it.q[1])}catch(_){window.__hc&&__hc(_)}},200);var t0=Date.now()+700;clearInterval(st.iv);st.iv=setInterval(function(){var left=Math.max(0,7-(Date.now()-t0)/1000),e=$(".gm-tm"),b=$(".gm-bar i");if(e)e.textContent=Math.ceil(left);if(b)b.style.width=(left/7*100)+"%";if(left<=0){clearInterval(st.iv);st.pick(-1)}},100)}
  st.rep=function(){if(st.cur)try{speak(st.cur.it.q[1])}catch(_){window.__hc&&__hc(_)}};
  st.pick=function(i){var c=st.cur;if(!c||c.done)return;c.done=true;clearInterval(st.iv);var bs=G.el.querySelectorAll(".e11s"),oi=c.ops.findIndex(function(o){return o.k==="ok"});bs.forEach(function(b,k){b.disabled=true;if(k===oi)b.classList.add("ok")});
    var ok=i===oi;if(ok)good(st,bs[oi]);else{if(i>=0)bs[i].classList.add("no");bad(st);try{G.SND.splash()}catch(_){window.__hc&&__hc(_)}st.missed.push({t:c.it.a[1],es:c.it.a[3]||"",k:"d:"+c.it.a[1]})}
    var pk=i>=0?c.ops[i].k:"";$(".e11qt").innerHTML=TX(c.it.q[1])+'<small>'+E_(c.it.q[3]||"")+'</small>';
    $(".e11why").innerHTML=ok?"Respuesta natural: "+E_(c.it.a[3]||""):pk==="trap"?"Esa cambia la persona: hablaba de ti, no de él.":pk==="off"?"Esa no contesta la pregunta.":"Se acabó la mecha. Lo natural: "+TX(c.it.a[1]);
    st.i++;st.to=setTimeout(round,ok?1500:2800)};
  round()}
/* ---------- alta en el centro de juegos ---------- */
var IC={suf:'<rect x="3" y="15" width="7" height="6" rx="1.5"/><rect x="8" y="9" width="7" height="6" rx="1.5"/><rect x="13" y="3" width="7" height="6" rx="1.5"/>',imp:'<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5M8 11h6"/>',duel:'<path d="M3 10v4M7 7v10M11 4v16M15 8v8M19 11v2"/>',tren:'<rect x="2" y="8" width="7" height="8" rx="1.5"/><rect x="10" y="8" width="5" height="8" rx="1.5"/><rect x="16" y="8" width="5" height="8" rx="1.5"/><path d="M2 19h20"/>',bomb:'<circle cx="11" cy="14" r="7"/><path d="M15 8l3-3M18 3v2M21 5h-2"/>'};
[{k:"e11suf",n:"Cadena de sufijos",d:"Pega las terminaciones en orden y con la vocal correcta: ev + ler + im + de.",ic:IC.suf,no:["ar","zh","fr","en"],f:gSuf},
 {k:"e11imp",n:"El Impostor",d:"Cuatro frases, una tiene un error real. Tócala antes de 8 segundos.",ic:IC.imp,no:["ar","zh"],f:gImp},
 {k:"e11duel",n:"Duelo de sonidos",d:"Solo audio: dos palabras que suenan casi igual. Toca la que sonó.",ic:IC.duel,f:gDuel},
 {k:"e11tren",n:"Ordena el tren",d:"Acomoda los vagones de la frase antes de que se vaya el tren.",ic:IC.tren,f:gTren},
 {k:"e11bomb",n:"Bomba de respuesta rápida",d:mzName()+" te hace una pregunta hablada. Contesta antes de que explote la mecha.",ic:IC.bomb,f:gBomb}].forEach(function(g){G.PLAY[g.k]=g.f;G.GAMES.splice(G.GAMES.length,0,g)});
/* Sopa de letras: queda al final como extra */
(function(){var i=G.GAMES.findIndex(function(g){return g.k==="ws"});if(i>=0){var w=G.GAMES.splice(i,1)[0];w.extra=1;w.n="Sopa de letras · extra";G.GAMES.push(w)}})();
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-e11]");if(!b||!G.st)return;e.preventDefault();e.stopPropagation();var a=b.dataset.e11,st=G.st;
  if(a==="b"||a==="w"){st.tap&&st.tap(+b.dataset.i)}else if(a==="undo"){st.undo&&st.undo()}else if(a==="s"){st.pick&&st.pick(+b.dataset.i)}else if(a==="d"){st.pick&&st.pick(+b.dataset.k)}else if(a==="rep"){st.rep&&st.rep()}},true);
/* modo solo audio para Lluvia y Contrarreloj */
function audBtn(){return '<button class="gm-audt'+(S.gmAud?" on":"")+'" data-e11aud="1"><span>Solo audio en Lluvia y Contrarreloj</span><b>'+(S.gmAud?"Prendido":"Apagado")+'</b></button>'}
new MutationObserver(function(){var l=G.el&&G.el.querySelector(".gm-list");if(l&&!G.el.querySelector(".gm-audt"))l.insertAdjacentHTML("beforebegin",audBtn())}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-e11aud]");if(!b)return;e.preventDefault();e.stopPropagation();S.gmAud=!S.gmAud;save();b.outerHTML=audBtn();lg("e11_aud",{on:S.gmAud?1:0})},true);
})();
