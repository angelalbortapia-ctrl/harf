/* e22 · clase guiada v2 (Mira → Prueba → Solo → En vivo) para «Sonidos del turco» + reglas para todas las unidades:
   nada se evalúa sin mostrarlo antes en la misma parte, frase puente en cada cambio de tramo, rescate tras 2 fallos seguidos. */
(function(){
var G={"unidad": "Sonidos del turco", "nivel": "A1", "regla": "Mira → Prueba → Solo → En vivo. Nada se pregunta antes de mostrarlo y hacerlo oír. Frases puente de 12 palabras o menos. Tras 2 fallos seguidos: 10 s oyendo el par pegado y se repite el reactivo con el par resaltado.", "partes": [{"titulo": "Sonidos del turco · ı / i y u / ü", "goal_line": "En 5 minutos vas a oír la diferencia entre ı / i y u / ü sin adivinar.", "video": null, "tramos": [{"fase": "mira", "bridge": "Primero solo escucha. No hay pregunta todavía.", "h": "ı sin punto contra i con punto", "tip": "ı: di «i» con la lengua hacia atrás, sin sonreír. i: como en español.", "pair": [["kır", "kır", "campo"], ["kir", "kir", "mugre"]], "extra": [["kıl", "kıl", "pelo"], ["kil", "kil", "barro"]], "hl": [[1], [1]]}, {"fase": "prueba", "bridge": "Ahora tú, con pista. Puedes comparar los dos.", "items": [[["kır", "campo"], ["kir", "mugre"], [1]], [["sakın", "ni se te ocurra"], ["sakin", "tranquilo"], [3]], [["kıl", "pelo"], ["kil", "barro"], [1]]], "tip": "ı suena atrás, entre «i» y «u». i suena como en español."}, {"fase": "mira", "bridge": "Otro par: u y ü. Solo escucha.", "h": "u contra ü", "tip": "ü: di «i» con los labios redondos, como para decir «u».", "pair": [["kul", "kul", "siervo"], ["kül", "kül", "ceniza"]], "extra": [["su", "su", "agua"], ["süt", "süt", "leche"]], "hl": [[1], [1]]}, {"fase": "prueba", "bridge": "Con pista otra vez. Compara si dudas.", "items": [[["un", "harina"], ["ün", "fama"], [0]], [["kul", "siervo"], ["kül", "ceniza"], [1]]], "tip": "u: labios redondos y la lengua atrás. ü: labios redondos y la lengua adelante."}, {"fase": "solo", "bridge": "Ahora sin pistas. Confía solo en tu oído.", "items": [[["kır", "campo"], ["kir", "mugre"], [1]], [["ün", "fama"], ["un", "harina"], [0]], [["sakin", "tranquilo"], ["sakın", "ni se te ocurra"], [3]], [["kül", "ceniza"], ["kul", "siervo"], [1]], [["kil", "barro"], ["kıl", "pelo"], [1]]]}, {"fase": "vivo", "bridge": "En vivo: estás en un café de Estambul.", "set": "Un café en Karaköy, Estambul. Quieres leche.", "q": [{"who": "Mesero", "line": ["Su mu, süt mü?", "su mu, süt mü", "¿Agua o leche?"], "q": "Quieres leche. ¿Qué le contestas?", "o": [["Süt, lütfen.", "Leche, por favor."], ["Su, lütfen.", "Agua, por favor."]], "a": 0, "audio_opts": true}, {"who": "Mesero", "line": ["Buyurun, süt.", "bu-yu-rún, süt", "Aquí tiene, leche."], "q": "¿Te trajo lo que pediste?", "o": [["Sí, leche.", ""], ["No, me trajo agua.", ""]], "a": 0}]}], "cierre": "Ya distingues ı / i y u / ü de oído.", "next_cta": "Ir a la parte 2 (ö, ğ, ç, ş)"}, {"titulo": "Sonidos del turco · ö, ğ, ç, ş", "goal_line": "En 5 minutos vas a oír ö, ç, ş, c y la ğ muda sin adivinar.", "video": null, "tramos": [{"fase": "mira", "bridge": "Primero solo escucha. Hoy son ö, ç, ş y ğ.", "h": "o contra ö", "tip": "ö: di «e» con los labios redondos, como para decir «o».", "pair": [["ol", "ol", "sé (verbo ser)"], ["öl", "öl", "muere"]], "extra": [["kor", "kor", "brasa"], ["kör", "kör", "ciego"]], "hl": [[0], [0]]}, {"fase": "prueba", "bridge": "Ahora tú, con pista. Puedes comparar los dos.", "items": [[["ol", "sé (verbo ser)"], ["öl", "muere"], [0]], [["kor", "brasa"], ["kör", "ciego"], [1]]], "tip": "o: labios redondos, lengua atrás. ö: labios redondos, lengua adelante."}, {"fase": "mira", "bridge": "Tres letras nuevas: c, ç y ş. Solo escucha.", "h": "c, ç y ş", "tip": "c suena como una «y» fuerte. ç suena «ch». ş suena «sh».", "pair": [["cam", "yam", "vidrio"], ["çam", "cham", "pino"]], "extra": [["su", "su", "agua"], ["şu", "shu", "ese"]], "hl": [[0], [0]]}, {"fase": "prueba", "bridge": "Con pista otra vez. Compara si dudas.", "items": [[["cam", "vidrio"], ["çam", "pino"], [0]], [["can", "alma"], ["çan", "campana"], [0]], [["kas", "músculo"], ["kaş", "ceja"], [2]]], "tip": "c = «y» fuerte · ç = «ch» · ş = «sh»."}, {"fase": "mira", "bridge": "La ğ no suena. Escucha cómo alarga la vocal.", "h": "La ğ muda", "tip": "ğ no se dice como g: alarga la vocal de antes. dağ se dice «daa».", "pair": [["da", "da", "también"], ["dağ", "daa", "montaña"]], "extra": [["ağaç", "a-ách", "árbol"], ["yağ", "yaa", "aceite"]], "hl": [[], [2]]}, {"fase": "prueba", "bridge": "¿La vocal se alarga o no? Con pista.", "items": [[["da", "también"], ["dağ", "montaña"], [2]], [["ya", "o, pues"], ["yağ", "aceite"], [2]]], "tip": "Si la vocal dura el doble, ahí hay una ğ."}, {"fase": "solo", "bridge": "Ahora sin pistas. Confía solo en tu oído.", "items": [[["öl", "muere"], ["ol", "sé (verbo ser)"], [0]], [["çam", "pino"], ["cam", "vidrio"], [0]], [["kaş", "ceja"], ["kas", "músculo"], [2]], [["dağ", "montaña"], ["da", "también"], [2]], [["kör", "ciego"], ["kor", "brasa"], [1]]]}, {"fase": "vivo", "bridge": "En vivo: un jardín de té en Estambul.", "set": "Un jardín de té junto al Bósforo. Quieres tu té con azúcar.", "q": [{"who": "Mesero", "line": ["Çay, şekerli mi?", "chai, she-ker-lí mi", "¿El té, con azúcar?"], "q": "¿Qué te pregunta el mesero?", "o": [["¿El té, con azúcar?", ""], ["¿El té, con leche?", ""], ["¿Agua o té?", ""]], "a": 0}, {"who": "Mesero", "line": ["Buyurun, şekerli çay.", "bu-yu-rún, she-ker-lí chai", "Aquí tiene, té con azúcar."], "q": "¿Te trajo lo que pediste?", "o": [["Sí, té con azúcar.", ""], ["No, me trajo té sin azúcar.", ""]], "a": 0}]}], "cierre": "Ya oyes ö, ç, ş, c y la ğ muda.", "next_cta": "Ir a la parte 3 (leer y la fuerza de la voz)"}, {"titulo": "Sonidos del turco · leer y la fuerza de la voz", "goal_line": "En 5 minutos vas a leer en voz alta cualquier palabra turca.", "video": null, "tramos": [{"fase": "mira", "bridge": "Primero solo escucha. Se lee letra por letra.", "h": "Una letra, un sonido", "tip": "En turco no hay letras mudas: si sabes las letras, lees cualquier palabra.", "pair": [["şeker", "she-kér", "azúcar"], ["çiçek", "chi-chék", "flor"]], "extra": [["teşekkürler", "te-shek-kür-lér", "gracias"], ["Merhaba", "mér-ja-ba", "hola"]], "hl": [[0], [0, 2]]}, {"fase": "prueba", "bridge": "Ahora tú, con pista. ¿Cuál se escribe así?", "items": [[["şeker", "azúcar"], ["çeker", "jala"], [0]], [["sis", "niebla"], ["şiş", "brocheta"], [0, 2]], [["cam", "vidrio"], ["can", "alma"], [2]]], "tip": "Escucha la primera letra: ş = «sh», ç = «ch»."}, {"fase": "mira", "bridge": "Ahora la fuerza de la voz. Solo escucha.", "h": "La fuerza va casi siempre al final", "tip": "ki-TÁP, a-ra-BÁ. Los nombres de lugares la llevan antes: ÁN-ka-ra.", "pair": [["kitap", "ki-táp", "libro"], ["Ankara", "án-ka-ra", "Ankara"]], "extra": [["araba", "a-ra-bá", "coche"], ["İstanbul", "is-tán-bul", "Estambul"]], "hl": [[], []]}, {"fase": "prueba", "bridge": "¿Dónde cae la fuerza? Con pista.", "stress": true, "items": [["kitap", ["ki-TÁP", "KÍ-tap"], 0], ["Ankara", ["ÁN-ka-ra", "an-ka-RÁ"], 0], ["araba", ["a-ra-BÁ", "A-ra-ba"], 0]], "tip": "Casi siempre al final. En ciudades va antes: ÁN-ka-ra, is-TÁN-bul."}, {"fase": "solo", "bridge": "Ahora sin pistas. Confía solo en tu oído.", "items": [[["şeker", "azúcar"], ["çeker", "jala"], [0]], [["dağ", "montaña"], ["da", "también"], [2]], [["şiş", "brocheta"], ["sis", "niebla"], [0, 2]], [["kır", "campo"], ["kir", "mugre"], [1]]], "stress_items": [["öğretmen", ["öğ-ret-MÉN", "ÖĞ-ret-men"], 0]]}, {"fase": "vivo", "bridge": "En vivo: pides un té en un jardín de té.", "set": "Un jardín de té en Estambul. Pediste un té con dos de azúcar.", "q": [{"who": "Mesero", "line": ["Şeker?", "she-kér", "¿Azúcar?"], "q": "Quieres dos de azúcar. ¿Qué le contestas?", "o": [["Evet, iki şeker.", "Sí, dos de azúcar."], ["Hayır, teşekkürler.", "No, gracias."]], "a": 0, "audio_opts": true}, {"who": "Mesero", "line": ["Buyurun, çay. İki şeker.", "bu-yu-rún, chai. i-kí she-kér", "Aquí tiene, su té. Dos de azúcar."], "q": "¿Te trajo lo que pediste?", "o": [["Sí, té con dos de azúcar.", ""], ["No, me trajo agua.", ""]], "a": 0}]}], "cierre": "Ya lees en voz alta cualquier palabra turca.", "next_cta": "Ir a la unidad 2"}]};
window.G2GUION=G;
function e(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function hlw(w,idx){w=String(w);if(!idx||!idx.length)return e(w);return Array.from(w).map(function(c,i){return idx.indexOf(i)>=0?'<mark class="g2m">'+e(c)+'</mark>':e(c)}).join("")}
function diff(a,b){a=Array.from(String(a));b=Array.from(String(b));var r=[];for(var i=0;i<Math.max(a.length,b.length);i++)if(a[i]!==b[i])r.push(i);return r}
function cl(o){return JSON.parse(JSON.stringify(o))}
var PH={mira:"Mira",prueba:"Prueba",solo:"Solo",vivo:"En vivo"},PHK=["mira","prueba","solo","vivo"];
var SAYI='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>';
var T_=[];function later(f,ms){T_.push(setTimeout(f,ms))}function stopT(){T_.forEach(clearTimeout);T_=[]}
function sp(t,slow){try{speak(t,!!slow)}catch(_){window.__hc&&__hc(_)}}
/* pares de sonidos: las dos palabras tienen que sonar con la misma voz. Si solo una está grabada, las dos salen con la voz del celular;
   si el celular no tiene voz del idioma, ese par no se pregunta (antes se adivinaba por el cambio de voz o salía mudo) */
if(!window.parAud){var _ah=audHit,PAR=null;
  audHit=function(l,t){if(PAR&&PAR.l===l&&PAR.w.indexOf(audNorm(l,t))>=0)return null;return _ah.apply(this,arguments)};
  window.parAud={voz:function(l){try{var v=speechSynthesis.getVoices();return !v.length||v.some(function(x){return String(x.lang||"").toLowerCase().slice(0,2)===l})}catch(_){return false}},
    sirve:function(l,a,b){return !!(_ah(l,a)&&(b==null||_ah(l,b)))||this.voz(l)},
    pon:function(l,a,b){PAR=null;if(l&&a&&b&&!!_ah(l,a)!==!!_ah(l,b)&&this.voz(l))PAR={l:l,w:[audNorm(l,a),audNorm(l,b)]}}}}
function seq(list,gap){stopT();var t=0;list.forEach(function(w){later(function(){sp(w)},t);t+=gap||1100});return t}

/* ---------- armar la clase guiada desde el guion ---------- */
function g2steps(pi){var P=G.partes[pi],st=[{k:"intro"}];
  P.tramos.forEach(function(t){var first=1,br=function(){var b=first?t.bridge:null;first=0;return b};
    if(t.fase==="mira"){st.push({k:"g2look",ph:"mira",br:br(),h:t.h,tip:t.tip,pair:t.pair,extra:t.extra||[],hl:t.hl||[diff(t.pair[0][0],t.pair[1][0]),diff(t.pair[0][0],t.pair[1][0])]});return}
    if(t.fase==="prueba"||t.fase==="solo"){var cue=t.fase==="prueba"?1:0;
      var items=t.stress?[]:(t.items||[]),stress=t.stress?t.items:(t.stress_items||[]);
      items.forEach(function(it){var A=it[0],B=it[1];if(!parAud.sirve("tr",A[0],B[0]))return;var hl=it[2]||diff(A[0],B[0]),o=[{t:A[0],m:A[1]},{t:B[0],m:B[1]}],w=Math.random()<.5?0:1;
        st.push({k:"g2ab",ph:t.fase,br:br(),cue:cue,cmp:cue,tip:t.tip||"",opts:o,ord:sh([0,1]),a:w,say:o[w].t,hl:hl,pair:[A[0],B[0]]})});
      stress.forEach(function(it){if(!parAud.sirve("tr",it[0]))return;var o=it[1].map(function(x){return {t:x,m:""}});
        st.push({k:"g2ab",ph:t.fase,br:br(),cue:cue,cmp:0,stress:1,tip:t.tip||"",opts:o,ord:sh(o.map(function(_,i){return i})),a:it[2],say:it[0],hl:[]})});
      return}
    if(t.fase==="vivo"){t.q.forEach(function(q){st.push({k:"g2sq",ph:"vivo",br:br(),set:t.set,who:q.who,line:q.line,q:q.q,opts:q.o,ord:q.audio_opts?sh(q.o.map(function(_,i){return i})):q.o.map(function(_,i){return i}),a:q.a,ao:q.audio_opts?1:0})})}
  });
  st.push({k:"wrap"});return st}
function isG2(l,ui){return l==="tr"&&ui===0&&G&&G.partes}
var _bl=buildLesson;
buildLesson=function(ui,part){var les=_bl.apply(this,arguments);
  try{if(!les||!Array.isArray(les.steps)||les.exam||les.review||les.warm||les.syn)return les;
    if(isG2(les.lang||S.lang,les.u)&&les.part!=null&&G.partes[les.part]){les.steps=g2steps(les.part);les.g2=1;les._x55=1;les.np=3;les.i=0;les.res={};return les}
    contract(les)}catch(err){try{lg("e22_err",{w:"build",m:String(err&&err.message).slice(0,100)})}catch(_){window.__hc&&__hc(_)}}
  return les};

/* ---------- regla: nada evaluado sin guía antes en la misma parte ---------- */
function contract(les){var u=(HARF[les.lang||S.lang]||{}).units;u=u&&u[les.u];if(!u)return;var st=les.steps,out=[],card={},teach={},mp={},n=0,sufTip=0;
  st.forEach(function(s){if(!s)return;
    if(s.k==="card")card[s.i]=1;
    if(s.k==="teach")teach[s.gi]=1;
    if(s.k==="e9mp"){var key=s.p[0]+"|"+s.p[2];if(!mp[key]){mp[key]=1;n++;out.push({k:"g2look",ph:null,gen:1,h:"Escucha el par antes de elegir",tip:"Cambia una sola letra, y cambia el significado.",pair:[[s.p[0],"",s.p[1]],[s.p[2],"",s.p[3]]],extra:[],hl:[diff(s.p[0],s.p[2]),diff(s.p[0],s.p[2])]})}}
    if(["mc","spell","type","tone"].indexOf(s.k)>=0&&s.vi!=null&&u.v&&u.v[s.vi]&&!card[s.vi]&&!s.retry){card[s.vi]=1;n++;out.push({k:"g2card",vi:s.vi})}
    if(s.k==="e9suf"&&!sufTip){sufTip=1;n++;out.push({k:"g2gram",h:"Antes de elegir la terminación",tip:"La terminación sigue a la última vocal de la palabra: con a, ı, o, u va una vocal de atrás; con e, i, ö, ü, una de adelante."})}
    if(s.k==="check"&&!s.pre&&s.gi!=null&&!teach[s.gi]&&u.g&&u.g[s.gi]&&!s.retry){teach[s.gi]=1;n++;out.push({k:"g2gram",gi:s.gi})}
    out.push(s)});
  if(n){les.steps=out;les.g2n=n}}

/* ---------- rescate tras 2 fallos seguidos ---------- */
var EVAL=function(s){return s&&!s.pre&&["intro","wrap","card","teach","scene","story","g2look","g2card","g2gram","g2res","x7g","match"].indexOf(s.k)<0};
var _ans=answer;answer=function(ok){var s=lesson&&lesson.steps&&lesson.steps[lesson.i];
  if(s&&EVAL(s)&&!lesson.exam){if(s.__id==null)s.__id=(lesson.__n=(lesson.__n||0)+1);
    if(ok)lesson.g2f=0;else{lesson.g2f=(lesson.g2f||0)+1;if(lesson.g2f>=2&&canRescue(s)){lesson.g2need=lesson.i;lesson.g2f=0}}}
  return _ans.apply(this,arguments)};
function canRescue(s){return s.k==="g2ab"||s.k==="g2sq"||s.k==="e9mp"||(s.vi!=null&&s.k!=="match")||(s.k==="check"&&s.gi!=null)}
var _go=go;go=function(d){try{stopT();if(d>0&&lesson&&lesson.g2need===lesson.i){var i=lesson.i,s=lesson.steps[i];lesson.g2need=null;
    var c=cl(s);c.retry=true;c.g2r=1;if(c.ord)c.ord=sh(c.ord);if(c.opts&&!c.ord)c.opts=sh(c.opts);if(c.k==="g2ab")c.cue=1,c.rz=1;if(c.k==="e9mp")c.o=sh(c.o);c.br=null;
    for(var j=lesson.steps.length-1;j>i;j--){var z=lesson.steps[j];if(z.retry&&!z.g2r&&z.__id===s.__id){lesson.steps.splice(j,1);break}}
    lesson.steps.splice(i+1,0,{k:"g2res",ph:s.ph||null,src:cl(s)},c);lg&&lg("e22_rescate",{k:s.k,u:lesson.u,p:lesson.part})}}catch(_){window.__hc&&__hc(_)}
  return _go.apply(this,arguments)};

/* ---------- pintar ---------- */
function head(){return '<div class="lhead"><button class="x" data-act="quit" aria-label="Salir de la lección">'+XI+'</button>'+segBar()+lcount()+'</div>'+(lesson.g2?g2bar():"")}
function lab(t){var s=lesson.steps[lesson.i];return '<p class="steplab'+(s.retry?" rt":"")+'">'+(s.retry?"Otra vez, con el par resaltado":t)+'</p>'}
function brH(s){return s.br?'<p class="g2-br">'+e(s.br)+'</p>':""}
function fb(ok,sol,why){var t=ok?["Bien","Correcto","Exacto"][lesson.i%3]:["Casi","Uy, por poco","Casi lo tienes"][lesson.i%3];
  return '<div class="dock fb '+(ok?"ok":"no")+'" role="status"><div class="dockin"><div class="fbh"><span class="ico">'+(ok?OKI:NOI)+'</span><b>'+t+'</b></div>'+(sol?(ok?"":'<span class="fbk">La respuesta</span>')+'<div class="sol"><div>'+sol+'</div></div>':"")+(why?'<div class="why">'+why+'</div>':"")+'<button class="btn wide '+(ok?"ok":"no")+'" data-act="cont">Continuar</button></div></div>'}
function nextDock(t,dis){return '<div class="dock"><div class="dockin"><button class="btn wide" data-act="next"'+(dis?' disabled data-g2wait="1"':"")+'>'+e(t)+'</button></div></div>'}
function playB(w,big){return '<button class="abtn'+(big?" big":" round")+'" data-say="'+e(w)+'" aria-label="Escuchar '+e(w)+'">'+SAYI+'</button>'}
function slowB(w){try{return say(w,true,"Más lento",true)}catch(_){return ""}}
function wcard(w,hl){return '<div class="g2w"><div class="word tr" lang="tr">'+hlw(w[0],hl)+'</div>'+(S.rom&&w[1]&&w[1]!==w[0]?'<div class="rom">'+e(w[1])+'</div>':"")+'<div class="mean">'+e(w[2])+'</div>'+playB(w[0])+'</div>'}
function renderStep(s){var a=lesson.ans,u=LU(),b="";
  if(s.k==="g2look"){b='<div class="stage g2">'+lab(s.gen?"Antes de elegir · solo escucha":"Mira · solo escucha")+brH(s)+'<div class="lh"><h2>'+e(s.h)+'</h2></div>'+(s.tip?'<p class="g2-tip">'+e(s.tip)+'</p>':"")+
      '<div class="g2pair">'+wcard(s.pair[0],s.hl[0])+'<span class="g2vs">·</span>'+wcard(s.pair[1],s.hl[1])+'</div>'+
      '<div class="lcenter"><button class="abtn soft" data-g2pair="'+e(s.pair[0][0])+'|'+e(s.pair[1][0])+'">'+SAYI+' Oír los dos seguidos</button></div>'+
      (s.extra&&s.extra.length?'<p class="g2-k">Otro par para oír</p><div class="g2pair sm">'+wcard(s.extra[0],diff(s.extra[0][0],s.extra[1][0]))+'<span class="g2vs">·</span>'+wcard(s.extra[1],diff(s.extra[0][0],s.extra[1][0]))+'</div>':"")+'</div>'+nextDock("Siguiente");return head()+b}
  if(s.k==="g2card"){var w=u.v[s.vi];b='<div class="stage g2">'+lab("Antes de practicar · recuerda")+'<div class="lh"><h2>Esta palabra sale ahora</h2></div><div class="g2pair one">'+wcard(w,[])+'</div></div>'+nextDock("Siguiente");return head()+b}
  if(s.k==="g2gram"){var g=s.gi!=null?(u.g[s.gi]||{}):{h:s.h,tip:s.tip};var ex=(g.ex||[])[0];b='<div class="stage g2">'+lab("Antes de practicar · la regla")+'<div class="lh"><h2>'+e(g.h)+'</h2></div>'+(g.tip?'<p class="g2-tip">'+e(g.tip)+'</p>':"")+(ex?'<div class="g2pair one">'+wcard(ex,[])+'</div>':"")+'</div>'+nextDock("Siguiente");return head()+b}
  if(s.k==="g2ab"){var sel=s.ord.map(function(k,n){var o=s.opts[k],c=a?(k===s.a?"ok":a.pick===k?"no":""):"",show=s.cue||s.rz;
      return '<div class="g2o"><button class="opt '+c+'" data-g2a="'+k+'" '+(a?"disabled":"")+'><span class="lt">'+(n+1)+'</span><span class="grow"><span class="t" lang="tr">'+(show?hlw(o.t,s.hl):e(o.t))+'</span>'+((show||a)&&o.m?'<small>'+e(o.m)+'</small>':"")+'</span></button>'+(s.cmp&&!s.stress?'<button class="g2c" data-say="'+e(o.t)+'" aria-label="Oír '+e(o.t)+'">'+SAYI+'</button>':"")+'</div>'}).join("");
    var ok=s.opts[s.a];
    b='<div class="stage g2">'+lab(s.ph==="solo"?"Solo · sin pistas":"Prueba · con pista")+brH(s)+'<div class="lh"><h2>'+(s.stress?"¿Dónde cae la fuerza?":"¿Cuál oíste?")+'</h2>'+(s.stress?'<p class="big" lang="tr">'+e(s.say)+'</p>':"")+'</div>'+
      '<div class="lcenter">'+playB(s.say,1)+slowB(s.say)+'</div>'+((s.cue||s.rz)&&s.tip?'<p class="g2-tip">'+e(s.tip)+'</p>':"")+'<div class="opts g2opts">'+sel+'</div></div>'+
      (a?fb(a.ok,'<span class="t" lang="tr">'+(s.stress?e(s.say)+" · "+e(ok.t):hlw(ok.t,s.hl))+'</span>'+(ok.m?'<div class="e">'+e(ok.m)+'</div>':""),s.stress?"":(s.pair?"Oíste <b>"+e(s.say)+"</b>. "+e(s.pair[0])+" y "+e(s.pair[1])+" cambian en la letra resaltada.":"")):"");
    return head()+b}
  if(s.k==="g2sq"){var ln=s.line,opts=s.ord.map(function(k,n){var o=s.opts[k],c=a?(k===s.a?"ok":a.pick===k?"no":""):"";
      return '<div class="g2o"><button class="opt '+c+'" data-g2q="'+k+'" '+(a?"disabled":"")+'><span class="lt">'+(n+1)+'</span><span class="grow"><span class="t"'+(s.ao?' lang="tr"':"")+'>'+e(o[0])+'</span>'+((a||!s.ao)&&o[1]?'<small>'+e(o[1])+'</small>':"")+'</span></button>'+(s.ao?'<button class="g2c" data-say="'+e(o[0])+'" aria-label="Oír '+e(o[0])+'">'+SAYI+'</button>':"")+'</div>'}).join("");
    b='<div class="stage g2">'+lab("En vivo")+brH(s)+(s.set?'<p class="g2-set">'+e(s.set)+'</p>':"")+
      '<div class="g2bub"><b>'+e(s.who)+'</b><span class="t tr" lang="tr">'+e(ln[0])+'</span>'+(S.rom&&ln[1]?'<i>'+e(ln[1])+'</i>':"")+(a?'<small>'+e(ln[2])+'</small>':"")+playB(ln[0])+'</div>'+
      '<div class="lh"><h2>'+e(s.q)+'</h2></div><div class="opts g2opts">'+opts+'</div></div>'+
      (a?fb(a.ok,'<span class="t">'+e(s.opts[s.a][0])+'</span>'+(s.opts[s.a][1]?'<div class="e">'+e(s.opts[s.a][1])+'</div>':""),'El mesero dijo: «'+e(ln[0])+'», '+e(ln[2].charAt(0).toLowerCase()+ln[2].slice(1))):"");
    return head()+b}
  if(s.k==="g2res"){var r=rescueOf(s.src),secs=r.secs;
    b='<div class="stage g2 g2res">'+lab("Pausa · vamos a oírlo pegado")+'<p class="g2-br">'+e(r.br)+'</p>'+'<div class="g2pair'+(r.pair.length<2?" one":"")+'">'+r.pair.map(function(w,n){return (n?'<span class="g2vs">→</span>':"")+wcard(w,r.hl[n]||[])}).join("")+'</div>'+
      (r.tip?'<p class="g2-tip">'+r.tip+'</p>':"")+'<p class="g2-cd" aria-live="polite">Escucha <b data-g2cd>'+secs+'</b> s</p></div>'+nextDock("Intentarlo otra vez",1);
    return head()+b}
  return null}
function rescueOf(s){var u=LU();
  if(s.k==="g2ab"&&s.pair){var A=s.opts[0],B=s.opts[1];return {br:"Dos fallos seguidos. Escucha el par pegado, sin prisa.",pair:[[A.t,"",A.m],[B.t,"",B.m]],hl:[s.hl,s.hl],play:[A.t,B.t,A.t,B.t,A.t,B.t],gap:1500,secs:10,tip:s.tip?e(s.tip):""}}
  if(s.k==="g2ab"){return {br:"Dos fallos seguidos. Escucha dónde cae la fuerza.",pair:[[s.say,s.opts[s.a].t,""]],hl:[[]],play:[s.say,s.say,s.say],gap:2600,secs:10,tip:e(s.tip||"")}}
  if(s.k==="e9mp"){return {br:"Dos fallos seguidos. Escucha el par pegado, sin prisa.",pair:[[s.p[0],"",s.p[1]],[s.p[2],"",s.p[3]]],hl:[diff(s.p[0],s.p[2]),diff(s.p[0],s.p[2])],play:[s.p[0],s.p[2],s.p[0],s.p[2],s.p[0],s.p[2]],gap:1500,secs:10,tip:""}}
  if(s.k==="g2sq"){return {br:"Dos fallos seguidos. Escucha otra vez al mesero.",pair:[[s.line[0],s.line[1],s.line[2]]],hl:[[]],play:[s.line[0],s.line[0]],gap:3500,secs:8,tip:""}}
  if(s.k==="check"&&u.g&&u.g[s.gi]){var g=u.g[s.gi],q=g.q&&g.q[s.qi];return {br:"Dos fallos seguidos. Repasemos la regla un momento.",pair:q?[[q.o[q.a],"",""]]:[],hl:[[]],play:[],gap:0,secs:6,tip:q?e(q.why||""):e(g.tip||"")}}
  if(s.vi!=null&&u.v&&u.v[s.vi]){var w=u.v[s.vi];return {br:"Dos fallos seguidos. Escucha la palabra con calma.",pair:[w],hl:[[]],play:[w[0],w[0]],gap:2600,secs:6,tip:""}}
  return {br:"Dos fallos seguidos. Respira y vuelve a intentarlo.",pair:[],hl:[],play:[],gap:0,secs:4,tip:""}}

var _rl=renderLesson;renderLesson=function(){var s=lesson&&lesson.steps&&lesson.steps[lesson.i];
  if(s&&lesson.g2&&s.k==="intro"&&!s._x55)return introH();
  if(s&&/^g2/.test(s.k)){var h=renderStep(s);if(h!=null)return h}
  var r=_rl.apply(this,arguments);
  try{if(s&&s.k==="wrap"&&lesson.g2)r=wrapAdd(r);
    else if(s&&!lesson.g2&&!lesson.exam&&!lesson.review&&!lesson.warm){var br=genBridge();if(br&&typeof r==="string"){var at=r.indexOf('<div class="stage');if(at>=0)r=r.slice(0,at)+'<p class="g2-br">'+e(br)+'</p>'+r.slice(at)}}}catch(_){window.__hc&&__hc(_)}
  return r};

function introH(){var P=G.partes[lesson.part],n=lesson.part+1,TR={mira:"Oyes los sonidos nuevos. No hay preguntas.",prueba:"Eliges tú, con la letra resaltada y los dos para comparar.",solo:"Sin pistas: solo tu oído.",vivo:"Una escena corta en Estambul."};
  var seen={},ph=P.tramos.map(function(t){return t.fase}).filter(function(f){if(seen[f])return false;seen[f]=1;return true});
  return '<div class="lhead"><button class="x" data-act="quit" aria-label="Salir de la lección">'+XI+'</button><span class="grow"></span><span style="width:44px"></span></div>'+
   '<div class="stage b53 g2in"><p class="b53-e">Unidad 1 · A1 · Parte '+n+' de 3</p><h1 class="b53-h">'+e(P.titulo)+'</h1>'+
   '<p class="g2-goal">'+e(P.goal_line)+'</p>'+
   '<div class="b53-c"><p class="b53-k">Así va esta parte</p><ol class="g2-ph">'+ph.map(function(f){return '<li><b>'+PH[f]+'</b><span>'+TR[f]+'</span></li>'}).join("")+'</ol></div>'+
   '<p class="g2-br">Primero solo escucha. No hay pregunta todavía.</p></div>'+nextDock("Empezar")}
function wrapAdd(r){var P=G.partes[lesson.part],V=lesson.verdict;if(!P||typeof r!=="string")return r;
  var pass=V&&V.pass,last=lesson.part===2;
  var blk='<div class="g2-end"><p class="g2-sum">'+(pass?e(P.cierre):"Te faltó poco. Repite esta parte y vuelve a intentarlo.")+'</p>'+(pass?'<button class="btn wide" data-g2next="'+(last?"u":"p")+'">'+e(P.next_cta)+'</button>':"")+'</div>';
  var at=r.indexOf('<div class="stage');return at>=0?r.slice(0,at+r.slice(at).indexOf(">")+1)+blk+r.slice(at+r.slice(at).indexOf(">")+1):blk+r}

/* frase puente genérica al cambiar de tramo (todas las unidades) */
function phOf(s){if(!s||s.retry)return null;var k=s.k;if(k==="intro"||k==="wrap"||k==="g2res")return null;
  if(k==="scene"||k==="sceneq"||k==="listen"||k==="story"||k==="storyq"||(k==="mc"&&s.type==="listen"))return "e";
  if(k==="card"||k==="teach"||k==="match"||k==="g2look"||k==="g2card"||k==="g2gram")return "a";if(k==="say")return "h";return "p"}
var BR={e:"Primero escucha completo. No hay pregunta todavía.",a:"Ahora lo nuevo, una pieza a la vez.",p:"Ahora practica tú. Si fallas dos veces, lo repasamos.",h:"Ahora tú en voz alta. Puedes saltarlo."};
function genBridge(){var st=lesson.steps,i=lesson.i,s=st[i];if(s.retry||lesson.ans)return null;var p=phOf(s);if(!p)return null;
  for(var j=i-1;j>=0;j--){var q=phOf(st[j]);if(q)return q===p?null:BR[p];if(st[j].k==="intro")return BR[p]}return BR[p]}

/* fases propias de la clase guiada */
function g2bar(){try{if(!lesson||!lesson.g2)return "";var s=lesson.steps[lesson.i],cur=s&&(s.ph||(s.src&&s.src.ph));if(!cur)return "";
  var have=PHK.filter(function(p){return lesson.steps.some(function(z){return z.ph===p})}),ci=have.indexOf(cur);
  return '<div class="stn" aria-label="Fases de esta parte">'+have.map(function(p,n){var on=n===ci,done=n<ci;return (n?'<i class="stn-l'+(n<=ci?" v147f":"")+'"></i>':"")+'<div class="stn-s '+(on?"on":done?"done":"")+'"><b>'+(done?"✓":n+1)+'</b><span>'+PH[p]+'</span></div>'}).join("")+'</div>'}catch(_){return ""}}
/* clics */
document.addEventListener("click",function(ev){var b=ev.target&&ev.target.closest&&ev.target.closest("[data-g2a],[data-g2q],[data-g2pair],[data-g2next]");if(!b||!lesson)return;var s=lesson.steps[lesson.i];
  if(b.dataset.g2pair){ev.preventDefault();var p=b.dataset.g2pair.split("|");seq([p[0],p[1]],1200);return}
  if(b.dataset.g2next){ev.preventDefault();ev.stopPropagation();var u=lesson.u,pt=(lesson.part|0)+1,nx=b.dataset.g2next==="u"?u+1:u;lesson=null;try{if(nx<L().units.length){if(window.E23)E23.startPart(nx,b.dataset.g2next==="u"?0:pt);else startLesson(nx)}else{render()}}catch(_){render()}return}
  if(lesson.ans||!s)return;
  if(b.dataset.g2a!=null&&s.k==="g2ab"){ev.preventDefault();var k=+b.dataset.g2a;answer(k===s.a,{pick:k});try{lg("e22_ab",{u:lesson.u,p:lesson.part,ph:s.ph,ok:k===s.a?1:0,w:s.say})}catch(_){window.__hc&&__hc(_)}return}
  if(b.dataset.g2q!=null&&s.k==="g2sq"){ev.preventDefault();var q=+b.dataset.g2q;answer(q===s.a,{pick:q});try{lg("e22_vivo",{u:lesson.u,p:lesson.part,ok:q===s.a?1:0})}catch(_){window.__hc&&__hc(_)}return}},true);

/* audio al entrar a cada paso y cuenta del rescate */
var lastI=null,lastL=null;
function after(){try{if(typeof tab!=="undefined"&&tab!=="path")return;if(!lesson){stopT();if(lastL)parAud.pon();lastL=null;return}var s=lesson.steps[lesson.i];if(!s)return;
  if(lastL===lesson&&lastI===lesson.i)return;lastL=lesson;lastI=lesson.i;stopT();
  var pq=s.src||s;if(pq.k==="g2ab"&&pq.pair)parAud.pon("tr",pq.pair[0],pq.pair[1]);else if(pq.k==="g2look"&&S.lang==="tr")parAud.pon("tr",pq.pair[0][0],pq.pair[1][0]);else parAud.pon();
  if(lesson.g2){var v=document.querySelectorAll("[data-hv4post],[data-hv3post]");v.forEach(function(x){x.remove()})}
  if(s.k==="g2look")seq([s.pair[0][0],s.pair[1][0]],1300);
  else if(s.k==="g2ab"&&!lesson.ans)later(function(){sp(s.say)},350);
  else if(s.k==="g2sq"&&!lesson.ans)later(function(){sp(s.line[0])},350);
  else if(s.k==="g2card")later(function(){sp(LU().v[s.vi][0])},300);
  else if(s.k==="g2res"){var r=rescueOf(s.src),t=0;r.play.forEach(function(w){later(function(){sp(w)},300+t);t+=r.gap});
    for(var k=1;k<=r.secs;k++)(function(k){later(function(){var c=document.querySelector("[data-g2cd]");if(c)c.textContent=String(r.secs-k);if(k===r.secs){var bt=document.querySelector('[data-g2wait]');if(bt){bt.disabled=false;bt.removeAttribute("data-g2wait")}var p=document.querySelector(".g2-cd");if(p)p.textContent="Listo. Inténtalo otra vez."}},k*1000)})(k)}
 }catch(_){window.__hc&&__hc(_)}}
var _r=render;render=function(){var x=_r.apply(this,arguments);after();return x};
})();
