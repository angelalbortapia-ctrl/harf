/* e10 · tu lista, parte de la clase: sufijos turcos con armonía vocálica y la y de enlace, escritura libre con teclas rápidas,
   pares mínimos desde el arranque, audio obligatorio al armar la palabra, reto final de conversación por parte, fases en orden */
(function(){if(window.__e10)return;window.__e10=1;
var lg=function(k,o){try{window.H82&&H82.log(k,o)}catch(_){window.__hc&&__hc(_)}};
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function E_(s){return typeof esc==="function"?esc(s):String(s)}
/* ---------- turco: motor de sufijos ---------- */
var VOW="aeıioöuü",FRONT="eiöü",HARD="çfhkpsşt";
function lo(w){return String(w).toLocaleLowerCase("tr")}
function lastV(w){w=lo(w);for(var i=w.length-1;i>=0;i--)if(VOW.indexOf(w[i])>=0)return w[i];return "e"}
function I4(v){return "ei".indexOf(v)>=0?"i":"aı".indexOf(v)>=0?"ı":"ou".indexOf(v)>=0?"u":"ü"}
function A2(v){return FRONT.indexOf(v)>=0?"e":"a"}
function endV(w){return VOW.indexOf(lo(w).slice(-1))>=0}
function suf(r,t){var v=lastV(r),i=I4(v),a=A2(v),ev=endV(r),c=lo(r).slice(-1);
  if(t==="P1")return ev?"m":i+"m";if(t==="P2")return ev?"n":i+"n";if(t==="C1")return ev?"y"+i+"m":i+"m";if(t==="C2")return "s"+i+"n";
  if(t==="L")return (HARD.indexOf(c)>=0?"t":"d")+a;if(t==="PL")return "l"+a+"r";return ""}
function sufOpts(r,t,ans){var o=[ans],ev=endV(r),add=function(x){if(x&&o.indexOf(x)<0&&o.length<4)o.push(x)};var IS=["i","ı","u","ü"];
  if(t==="L"){["de","da","te","ta"].forEach(add)}else if(t==="PL"){["ler","lar"].forEach(add)}
  else if(t==="C2"){IS.forEach(function(x){add("s"+x+"n")})}
  else{var e=t==="P2"?"n":"m";if(ev){if(t==="C1"){add(ans.slice(1));sh(IS).forEach(function(x){add("y"+x+e)})}else{add(I4(lastV(r))+e);add("y"+I4(lastV(r))+e);add(sh(IS.filter(function(x){return x!==I4(lastV(r))}))[0]+e)}}
    else{sh(IS).forEach(function(x){add(x+e)});if(t==="C1")o[o.length-1]="y"+ans}}
  return sh(o)}
function sufWhy(r,t,ans){var v=lastV(r),i=I4(v),a=A2(v),ev=endV(r),c=lo(r).slice(-1),B=function(x){return "<b>"+E_(x)+"</b>"};
  if(t==="L")return "Después de "+(HARD.indexOf(c)>=0?B(c)+" (ç f h k p s ş t) va -t":"vocal o consonante suave va -d")+", y la vocal sigue a la última de la palabra: "+B(v)+" → "+B(a)+". "+B(r+ans)+".";
  if(t==="PL")return "Última vocal "+B(v)+": "+(a==="e"?"de adelante (e i ö ü) → -ler":"de atrás (a ı o u) → -lar")+". "+B(r+ans)+".";
  if(ev&&t==="C1")return B(r)+" termina en vocal: se mete una "+B("y")+" de enlace, y la vocal sigue a la última ("+B(v)+" → "+B(i)+"). "+B(r+ans)+".";
  if(ev&&(t==="P1"||t==="P2"))return B(r)+" termina en vocal: solo se pega "+B("-"+ans)+", sin vocal ni y. "+B(r+ans)+".";
  return "La última vocal de "+B(r)+" es "+B(v)+", así que la terminación lleva "+B(i)+" (e, i → i · a, ı → ı · o, u → u · ö, ü → ü). "+B(r+ans)+".";}
var NOUN=[["ev","casa","casas","la",1],["okul","escuela","escuelas","la",1],["göz","ojo","ojos","el",0],["araba","coche","coches","el",1],["kedi","gato","gatos","el",0],["anne","mamá","",""],["baba","papá","",""],["kardeş","hermano","hermanos","",0],["arkadaş","amigo","amigos","",0],["oda","cuarto","cuartos","el",1],["masa","mesa","mesas","la",1],["kapı","puerta","puertas","la",1],["çanta","bolsa","bolsas","la",1],["telefon","teléfono","teléfonos","el",0],["ders","clase","clases","la",1],["deniz","mar","mares","el",1],["köy","pueblo","pueblos","el",1],["yol","camino","caminos","el",1],["el","mano","manos","la",0],["pazar","mercado","mercados","el",1],["otel","hotel","hoteles","el",1],["park","parque","parques","el",1],["otobüs","autobús","autobuses","el",1],["köpek","perro","perros","el",0]];
var COP=[["öğrenci","Soy estudiante","Eres estudiante"],["öğretmen","Soy maestro/a","Eres maestro/a"],["doktor","Soy doctor/a","Eres doctor/a"],["mühendis","Soy ingeniero/a","Eres ingeniero/a"],["hasta","Estoy enfermo/a","Estás enfermo/a"],["mutlu","Soy feliz","Eres feliz"],["yorgun","Estoy cansado/a","Estás cansado/a"],["evli","Estoy casado/a","Estás casado/a"],["Türk","Soy turco/a","Eres turco/a"],["Meksikalı","Soy mexicano/a","Eres mexicano/a"],["İspanyol","Soy español/a","Eres español/a"],["iyi","Estoy bien","Estás bien"]];
function seenSet(ui){var S0={};try{HARF.tr.units.slice(0,ui+1).forEach(function(u){(u.v||[]).concat(u.s||[]).forEach(function(w){lo(w[0]).replace(/[.,!?¿¡]/g," ").split(/\s+/).forEach(function(t){if(t)S0[t]=1})})})}catch(_){window.__hc&&__hc(_)}return S0}
function vocabKey(r){try{var U=HARF.tr.units;for(var a=0;a<U.length;a++)for(var b=0;b<U[a].v.length;b++){var w=String(U[a].v[b][0]);if(lo(w)===lo(r))return w}}catch(_){window.__hc&&__hc(_)}return null}
function mkSuf(ui,n){var E_=window.E13&&E13.done&&S.lang==="tr"?E13.pos:null;if(E_&&ui<E_("t0"))return [];var types=["C1","C2"];if(ui>=(E_?E_("t3"):3))types.push("P1","P2");if(ui>=(E_?E_("t4"):3))types.push("PL");if(ui>=(E_?E_("t5"):5))types.push("L");
  var seen=seenSet(ui),out=[],used={};
  for(var k=0;k<40&&out.length<n;k++){var t=types[(Math.random()*types.length)|0],r,es;
    if(t==="C1"||t==="C2"){var cs=COP.filter(function(c){return seen[lo(c[0])]});if(cs.length<2)cs=COP.slice(0,4);var c=cs[(Math.random()*cs.length)|0];r=c[0];es=t==="C1"?c[1]:c[2]}
    else{var ns=NOUN.filter(function(x){return seen[lo(x[0])]&&(t!=="L"||x[4]===1)&&(t!=="PL"||x[2])&&!((t==="P1"||t==="P2")&&"çkpt".indexOf(lo(x[0]).slice(-1))>=0)});
      if(ns.length<2)ns=NOUN.filter(function(x){return (t!=="L"||x[4]===1)&&(t!=="PL"||x[2])&&!((t==="P1"||t==="P2")&&"çkpt".indexOf(lo(x[0]).slice(-1))>=0)});
      var x=ns[(Math.random()*ns.length)|0];r=x[0];es=t==="P1"?"mi "+x[1]:t==="P2"?"tu "+x[1]:t==="PL"?x[2]:"en "+(x[3]==="la"?"la ":"el ")+x[1]}
    if(used[r+t])continue;used[r+t]=1;var ans=suf(r,t);out.push({k:"e9suf",r:r,t:t,ans:ans,opts:sufOpts(r,t,ans),es:es,key:vocabKey(r)||undefined})}
  return out}
/* ---------- turco: pares mínimos ---------- */
var MP=[["kır","el campo","kir","la mugre"],["kıl","un pelo","kil","el barro"],["un","la harina","ün","la fama"],["can","el alma","çan","la campana"],["kul","el siervo","kül","la ceniza"],["kas","el músculo","kaş","la ceja"],["kor","la brasa","kör","ciego"],["cam","el vidrio","çam","el pino"]];
function mkMP(n){return sh(MP).slice(0,n).map(function(p){var w=Math.random()<.5?0:1;return {k:"e9mp",p:p,w:w,o:sh([0,1])}})}
/* ---------- reto final: un turno de conversación con lo de esta parte ---------- */
function tokz(t){return String(t).replace(/[.,!?¿¡؟،…«»"]/g," ").split(/\s+/).filter(Boolean)}
function mkTurn(u,les,n){try{var L=u.d&&u.d.l;if(!L||L.length<3)return [];var voc={};
    les.steps.forEach(function(s){if(s.k==="card"&&u.v[s.i])tokz(u.v[s.i][0]).forEach(function(t){voc[lo(t)]=1});if((s.k==="order"||s.k==="listen")&&u.s[s.si])tokz(u.s[s.si][0]).forEach(function(t){voc[lo(t)]=1})});
    var c=[];for(var j=1;j<L.length;j++){if(L[j][0]===L[j-1][0])continue;var tk=tokz(L[j][1]);if(tk.length<2||tk.length>7)continue;var sc=tk.filter(function(t){return voc[lo(t)]}).length;if(sc>0)c.push({j:j,sc:sc+Math.random()*.5})}
    c.sort(function(a,b){return b.sc-a.sc});
    return c.slice(0,n).map(function(z){var tk=tokz(L[z.j][1]),pool=[];L.forEach(function(x,k){if(k!==z.j)tokz(x[1]).forEach(function(t){if(tk.map(lo).indexOf(lo(t))<0&&pool.map(lo).indexOf(lo(t))<0)pool.push(t)})});
      var bank=tk.concat(sh(pool).slice(0,2));return {k:"e9turn",li:z.j,tk:tk,bank:sh(bank),key:"d:"+L[z.j][1]}})}catch(e){return []}}
/* ---------- meter los pasos nuevos en la clase ---------- */
var CUT=["say","x55","wrap"];
function tailAt(st){for(var i=st.length-1;i>=0;i--){if(CUT.indexOf(st[i].k)<0)return i+1}return st.length}
var _bl=buildLesson;buildLesson=function(ui,part){var les=_bl.apply(this,arguments);
  try{var l=S.lang,u=L().units[ui];if(!les||!u||u.read||les.exam||les.syn||les.review||les.warm||!Array.isArray(les.steps))return les;var st=les.steps;
    var cards=st.filter(function(s){return s.k==="card"}).map(function(s){return s.i});
    if(l==="tr"&&ui<=2&&(les.part===0||les.part==null)){var mp=mkMP(2),at=st.findIndex(function(s){return s.k==="scene"});st.splice(at>=0?at+1:1,0,mp[0],mp[1])}
    if(["tr","fr","en"].indexOf(l)>=0){var have={};st.forEach(function(s){if(s.k==="type"||s.k==="spell")have[s.vi]=1});
      var tw=sh(cards.filter(function(vi){var w=u.v[vi];return w&&!have[vi]&&!/[\/()]/.test(w[0])&&String(w[0]).length<=20})).slice(0,2);
      var pos=tailAt(st);tw.forEach(function(vi,k){st.splice(Math.max(1,pos-3-k*2),0,{k:"type",vi:vi,e10:1})})}
    if(l==="tr"){var sf=mkSuf(ui,2),p2=tailAt(st);st.splice(p2,0,sf[0],sf[1]);if(!sf[1])st.splice(st.indexOf(undefined),1)}
    if(l!=="zh"){var last=les.part==null||les.part===(les.np||3)-1,tu=mkTurn(u,les,last?2:1);if(tu.length){var p3=tailAt(st);st.splice.apply(st,[p3,0].concat(tu))}}
    les.steps=st.filter(Boolean)}catch(e){lg("e10_err",{w:"build",m:String(e&&e.message).slice(0,100)})}return les};
/* ---------- pintar los pasos nuevos ---------- */
function headH(){return '<div class="lhead"><button class="x" data-act="quit" aria-label="Salir de la lección">'+XI+'</button>'+segBar()+lcount()+'</div>'+(typeof stations==="function"?stations():"")}
function fbH(ok,sol,sayT,why){var t=ok?["¡Bien!","Correcto","Exacto"][lesson.i%3]:["¡Casi!","Uy, por poco","¡Casi lo tienes!"][lesson.i%3];
  return '<div class="dock fb '+(ok?"ok":"no")+'" role="status"><div class="dockin"><div class="fbh"><span class="ico">'+(ok?OKI:NOI)+'</span><b>'+t+'</b></div>'+
    (sol?(ok?"":'<span class="fbk">La respuesta</span>')+'<div class="sol"><div>'+sol+'</div>'+(sayT?say(sayT):"")+'</div>':"")+(why?'<div class="why">'+why+'</div>':"")+
    '<button class="btn wide '+(ok?"ok":"no")+'" data-act="cont">Continuar</button></div></div>'}
function labH(t){return '<p class="steplab">'+t+'</p>'}
var _rl=renderLesson;renderLesson=function(){var s=lesson&&lesson.steps&&lesson.steps[lesson.i];if(!s||["e9suf","e9mp","e9turn"].indexOf(s.k)<0)return _rl.apply(this,arguments);
  var a=lesson.ans,x=lesson.x||(lesson.x={}),u=LU(),body="";
  if(s.k==="e9suf"){var opts=s.opts.map(function(o,n){var cl=a?(o===s.ans?"ok":a.pick===o?"no":""):"";return '<button class="opt '+cl+'" data-e9s="'+E_(o)+'" '+(a?"disabled":"")+'><span class="lt">'+(n+1)+'</span><span class="grow"><span class="t" lang="tr">-'+E_(o)+'</span></span></button>'}).join("");
    body='<div class="stage e10s">'+labH("Arma la palabra · terminación")+'<div class="lh"><h2>¿Qué terminación va?</h2><p class="big">«'+E_(s.es)+'»</p></div>'+
      '<div class="e10w"><span class="e10r" lang="tr">'+E_(s.r)+'</span><span class="e10p">+</span><span class="e10b'+(a?" on":"")+'" lang="tr">'+(a?E_(s.ans):"?")+'</span></div><div class="opts">'+opts+'</div></div>'+
      (a?fbH(a.ok,'<span class="t" lang="tr">'+E_(s.r+s.ans)+'</span><div class="e">'+E_(s.es)+'</div>',s.r+s.ans,sufWhy(s.r,s.t,s.ans)):"")}
  else if(s.k==="e9mp"){var p=s.p,w=p[s.w*2];var ob=s.o.map(function(k,n){var cl=a?(k===s.w?"ok":a.pick===k?"no":""):"";return '<button class="opt e10mp '+cl+'" data-e9m="'+k+'" '+(a?"disabled":"")+'><span class="lt">'+(n+1)+'</span><span class="grow"><span class="t" lang="tr">'+E_(p[k*2])+'</span>'+(a?'<small>'+E_(p[k*2+1])+'</small>':"")+'</span></button>'}).join("");
    body='<div class="stage">'+labH("Entrena el oído")+'<div class="lh"><h2>¿Cuál oíste?</h2></div><div class="lcenter"><button class="abtn big" data-say="'+E_(w)+'" aria-label="Escuchar">'+SPK+'</button>'+say(w,true,"Más lento",true)+'</div><div class="opts">'+ob+'</div></div>'+
      (a?fbH(a.ok,'<span class="t" lang="tr">'+E_(w)+'</span><div class="e">'+E_(p[s.w*2+1])+'</div>',w,"Las dos suenan casi igual: "+E_(p[0])+" y "+E_(p[2])+". La diferencia está en una sola vocal o consonante, y cambia el significado."):"")}
  else if(s.k==="e9turn"){var Ld=u.d.l,prev=Ld[s.li-1],me=Ld[s.li],ar=S.lang==="ar",dir=ar?' dir="rtl"':"",c=ar?"ar":"";x.tp=x.tp||[];
    body='<div class="stage e10t">'+labH("Reto final · tu turno en la conversación")+'<div class="e10ctx"><div class="who">'+E_(prev[0])+'</div><div class="e10l">'+T(prev[1])+say(prev[1])+'</div><div class="e">'+E_(prev[3]||"")+'</div></div>'+
      '<div class="lh"><h2>Respóndele como '+E_(me[0])+'</h2><p class="big">«'+E_(me[3]||"")+'»</p></div>'+
      '<div class="answer '+c+'"'+dir+' aria-label="Tu respuesta">'+x.tp.map(function(bi,k){return '<button class="tok '+c+'" data-e9u="'+k+'" '+(a?"disabled":"")+'>'+E_(s.bank[bi])+'</button>'}).join("")+'</div>'+
      '<div class="bank"'+dir+'>'+s.bank.map(function(w,bi){var us=x.tp.indexOf(bi)>=0;return '<button class="tok '+c+(us?" used":"")+'" data-e9a="'+bi+'" '+(a||us?"disabled":"")+'>'+E_(w)+'</button>'}).join("")+'</div></div>'+
      (a?fbH(a.ok,T(me[1])+'<div class="e">'+E_(me[3]||"")+'</div>',me[1],""):dock('<button class="btn wide" data-e9c="1" '+(x.tp.length?"":"disabled")+'>Revisar</button>'))}
  return headH()+body};
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-e9s],[data-e9m],[data-e9a],[data-e9u],[data-e9c]");if(!b||!lesson||lesson.ans)return;var s=lesson.steps[lesson.i];if(!s)return;e.preventDefault();
  if(b.dataset.e9s!=null&&s.k==="e9suf"){var o=b.dataset.e9s;answer(o===s.ans,{pick:o});lg("e10_suf",{t:s.t,ok:o===s.ans?1:0});return}
  if(b.dataset.e9m!=null&&s.k==="e9mp"){var k=+b.dataset.e9m;answer(k===s.w,{pick:k});return}
  if(s.k!=="e9turn")return;var x=lesson.x;x.tp=x.tp||[];
  if(b.dataset.e9a!=null){var bi=+b.dataset.e9a;if(x.tp.indexOf(bi)<0)x.tp.push(bi);render();return}
  if(b.dataset.e9u!=null){x.tp.splice(+b.dataset.e9u,1);render();return}
  if(b.dataset.e9c){var got=x.tp.map(function(i){return lo(s.bank[i])}).join(" "),want=s.tk.map(lo).join(" ");answer(got===want,{val:got});lg("e10_turn",{ok:got===want?1:0})}});
/* ---------- audio: pares mínimos y reto suenan solos; «Arma la palabra» no deja seguir sin escucharla ---------- */
var last={t:"",at:0};if(typeof speak==="function"){var _sp=speak;speak=function(t){try{last={t:String(t||""),at:Date.now()}}catch(_){window.__hc&&__hc(_)}return _sp.apply(this,arguments)}}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-say]");if(b&&lesson)lesson.x=lesson.x||{},lesson.x.heard=1;if(b&&lesson)setTimeout(function(){var c=document.querySelector('.dock [data-act="cont"][data-e10w]');if(c){c.disabled=false;c.removeAttribute("data-e10w");c.textContent="Continuar"}},50)},true);
function after(){try{if(!lesson||tab!=="path")return;var s=lesson.steps[lesson.i],x=lesson.x||{};if(!s)return;
  if((s.k==="e9mp"||s.k==="e9turn")&&!lesson.ans&&!x.auto){x.auto=1;setTimeout(function(){try{if(s.k==="e9mp")speak(s.p[s.w*2]);else speak(LU().d.l[s.li-1][1])}catch(_){window.__hc&&__hc(_)}},350)}
  if(s.k==="spell"&&lesson.ans&&!x.heard){var w=LU().v[s.vi][0];if(lo(last.t)===lo(w)&&Date.now()-last.at<4000)x.heard=1;else{var c=document.querySelector('.dock [data-act="cont"]');if(c){c.disabled=true;c.setAttribute("data-e10w","1");c.textContent="Escúchala para seguir"}
      var sb=document.querySelector(".dock .sol [data-say]");if(sb)sb.classList.add("e10pulse")}}
  }catch(_){window.__hc&&__hc(_)}}
var _r=render;render=function(){var r=_r.apply(this,arguments);after();return r};
/* ---------- fases en orden: Escucha → Aprende → Practica → Habla, sin saltos para atrás ---------- */
if(typeof stations==="function"&&typeof STN!=="undefined"){var _st=stations;
  var phase=function(st,i){var A0=-1,A1=-1,H0=-1;st.forEach(function(s,k){if(s.retry)return;if(["card","teach","match"].indexOf(s.k)>=0){if(A0<0)A0=k;A1=k}if(s.k==="say"&&H0<0)H0=k});
    var s=st[i];if(!s||s.k==="intro"||s.k==="wrap")return null;if(H0>=0&&i>=H0&&s.k==="say")return "h";if(A0<0)return i<1?"e":"p";if(i<A0)return "e";if(i<=A1)return "a";return "p"};
  stations=function(){try{var st=lesson.steps,ck=phase(st,lesson.i);if(!ck)return "";var have=STN.filter(function(p){return st.some(function(s,k){return phase(st,k)===p[0]})});if(have.length<2)return "";
    var ci=have.findIndex(function(p){return p[0]===ck});var CK=typeof CHK!=="undefined"?CHK:"✓";
    return '<div class="stn" aria-label="Estaciones de esta parte">'+have.map(function(p,n){var on=n===ci,done=n<ci;return (n?'<i class="stn-l'+(n<=ci?" v147f":"")+'"></i>':"")+'<div class="stn-s '+(on?"on":done?"done":"")+'"><b>'+(done?CK:n+1)+'</b><span>'+p[1]+'</span></div>'}).join("")+'</div>'}catch(_){return _st.apply(this,arguments)}};
  var _rl2=renderLesson;renderLesson=function(){var h=_rl2.apply(this,arguments);try{var st=lesson.steps,i=lesson.i,s=st[i];
      if(s&&!lesson.warm&&!lesson.review&&phase(st,i)==="e"&&["scene","sceneq","listen","e9mp"].indexOf(s.k)<0&&!(s.k==="mc"&&s.type==="listen"))h=h.replace(/<p class="steplab([^"]*)">[^<]*<\/p>/,'<p class="steplab$1">Calentamiento · lo de la parte anterior</p>')}catch(_){window.__hc&&__hc(_)}return h}}
})();
