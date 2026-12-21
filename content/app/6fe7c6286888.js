/* e29 · lo que Angel pidió el 21 dic (listas 1 y 2), sin quitar nada:
   · examen de nivel calificado por separado: comprensión (≥ 80 %) y escritura sin opciones (≥ 70 %), con al menos 6 preguntas de escritura;
   · dominio real aparte del XP: «firme» = acertada después de 7 días o más sin verla;
   · los fallos de los juegos entran al repaso como olvido (vuelven pronto);
   · el Tutor recibe tus fallos reales y se queda en tus palabras (lo nuevo lo glosa). */
(function(){
if(window.__e29)return;window.__e29=1;
function log(k,o){try{window.H82&&H82.log(k,o)}catch(_){window.__hc&&__hc(_)}}
function shf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
var PROD={type:1,typeS:1,spell:1,order:1},CMIN=.8,PMIN=.7,PN=6;

/* ---------- examen: comprensión y escritura por separado ---------- */
var _se=startExam;startExam=function(lv){var r=_se.apply(this,arguments);
  try{var les=lesson;if(!les||!les.exam||les._e29)return r;les._e29=1;var U=les.syn,st=les.steps,w=st.findIndex(function(s){return s.k==="wrap"}),have=st.filter(function(s){return PROD[s.k]}).length,add=[];
    try{PED_REVIEW=true}catch(_){window.__hc&&__hc(_)}
    try{var vs=shf(U.v.map(function(_,i){return i}));
      for(var k=0;k<vs.length&&have+add.length<PN+2;k++){var vi=vs[k],wd=U.v[vi];if(st.some(function(s){return s.vi===vi&&PROD[s.k]}))continue;
        if(canTypeW(wd))add.push({k:"type",vi:vi});else if(typeof spellOk==="function"&&spellOk(wd)){add.push(mkSpell(U,vi))}}
      if(S.lang!=="ar"&&S.lang!=="zh")shf(U.s.map(function(_,i){return i})).slice(0,2).forEach(function(si){add.push({k:"typeS",si:si})})}finally{try{PED_REVIEW=false}catch(_){window.__hc&&__hc(_)}}
    if(add.length){var body=st.slice(1,w).concat(add);st.splice(1,w-1);var sb=shf(body);st.splice.apply(st,[1,0].concat(sb))}
    log("e29_examen",{lv:lv,p:st.filter(function(s){return PROD[s.k]}).length,n:st.length})}catch(e){log("e29_err",{w:"exam",m:String(e&&e.message).slice(0,80)})}
  return r};
function split(les){var c=[0,0],p=[0,0];Object.keys(les.res||{}).forEach(function(k){var s=les.steps[k];if(!s)return;var b=PROD[s.k]?p:c;b[1]++;if(les.res[k])b[0]++});
  var cs=c[1]?c[0]/c[1]:0,ps=p[1]?p[0]/p[1]:0;return {c:cs,p:ps,cn:c[1],pn:p[1],pass:cs>=CMIN&&ps>=PMIN&&p[1]>=Math.min(PN,p[1]||PN)}}
var _cm=commit;commit=function(score,ok){var les=lesson,ex=les&&les.exam,prev=null;
  try{if(ex&&!les.certDone){S.cert=S.cert||{};prev=JSON.stringify((S.cert[S.lang]||{})[ex]||null)}}catch(_){window.__hc&&__hc(_)}
  var r=_cm.apply(this,arguments);
  try{if(ex&&!les._e29s){les._e29s=1;var sp=les.e29=split(les);
      if(!sp.pass){var C=S.cert[S.lang]=S.cert[S.lang]||{},now=JSON.stringify(C[ex]||null);if(now!==prev){var pv=JSON.parse(prev);if(pv)C[ex]=pv;else delete C[ex];save()}}
      log("e29_examen_fin",{lv:ex,c:Math.round(sp.c*100),p:Math.round(sp.p*100),ok:sp.pass?1:0})}}catch(_){window.__hc&&__hc(_)}
  return r};
function pct(x){return Math.round(x*100)+"\u00a0%"}

/* ---------- dominio firme: lo que recordaste después de 7 días o más ---------- */
function firm(l){var Q=srs(l||S.lang),n=0,m=0;for(var k in Q){var c=Q[k];if(!c)continue;m++;var f=c.f;
    if(f&&(f.elapsed_days||0)>=7&&(c.lok===true||(c.lok==null&&(f.lapses||0)===0&&(f.reps||0)>=2)))n++}return {n:n,m:m}}
window.E29={firm:firm,split:split};

var _rl=renderLesson;renderLesson=function(){var r=_rl.apply(this,arguments);
  try{var s=lesson&&lesson.steps[lesson.i];if(!lesson||!lesson.exam||typeof r!=="string")return r;
    if(s&&s.k==="intro"){var at=r.indexOf('<p class="body17">');if(at>=0)r=r.slice(0,at)+'<p class="e29n">Se califica por separado: <b>comprensión</b> (se pide 80\u00a0%) y <b>escritura sin opciones</b> (se pide 70\u00a0%). Necesitas las dos para la insignia.</p>'+r.slice(at)}
    else if(s&&s.k==="wrap"&&lesson.e29){var sp=lesson.e29;
      var blk='<div class="e29ex"><div><span>Comprensión</span><b class="'+(sp.c>=CMIN?"ok":"no")+'">'+pct(sp.c)+'</b><small>se pide 80\u00a0%</small></div><div><span>Escritura sin opciones</span><b class="'+(sp.p>=PMIN?"ok":"no")+'">'+pct(sp.p)+'</b><small>se pide 70\u00a0%</small></div></div>'+
        (sp.pass?"":'<p class="e29n">'+(sp.c>=CMIN?"Te falta la parte escrita":"Te falta comprensión")+'. Todavía no ganas la insignia de este nivel.</p>');
      if(!sp.pass)r=r.replace("<small>aprobado</small>","<small>falta "+(sp.c>=CMIN?"escritura":"comprensión")+"</small>");
      var at2=r.indexOf('<div class="stage');if(at2>=0){var e2=r.indexOf(">",at2)+1;r=r.slice(0,e2)+blk+r.slice(e2)}}}catch(_){window.__hc&&__hc(_)}
  return r};

/* Repaso e Inicio: lo firme, aparte del XP */
var _rn=render;render=function(){var r=_rn.apply(this,arguments);
  try{var v=document.getElementById("view");if(!v||lesson)return r;var F=firm();if(!F.m)return r;
    var line='<p class="e29f"><b>'+F.n+'</b> de '+F.m+' palabras y frases ya están <b>firmes</b>: las recordaste después de 7 días o más sin verlas. El XP mide lo que practicas; esto mide lo que se queda.</p>';
    if(tab==="review"){var h=v.querySelector(".phead");if(h&&!v.querySelector(".e29f"))h.insertAdjacentHTML("afterend",line)}
    else if(tab==="path"&&!v.querySelector(".e29f")){var gs=[].slice.call(v.querySelectorAll("div,span,p")).filter(function(n){return /^\s*Meta de la semana/.test(n.textContent||"")}),g=gs[gs.length-1],row=g&&g.parentNode;
      var ln='<p class="e29f sm"><b>'+F.n+'</b> firmes de '+F.m+' · recordadas tras 7+ días</p>';if(row)row.insertAdjacentHTML("afterend",ln);else{var sk=v.querySelector(".v72-stks");if(sk)sk.insertAdjacentHTML("beforeend",ln)}}}catch(_){window.__hc&&__hc(_)}
  return r};

/* ---------- fallos de los juegos → repaso ---------- */
function hookGames(){var J=window.HJG;if(!J||J.__e29||typeof J.res!=="function")return;J.__e29=1;var _r=J.res;
  J.res=function(g,score,missed){var r=_r.apply(this,arguments);
    try{if(Array.isArray(missed)&&missed.length&&window.E28){var l=S.lang,Q=srs(l),now=Date.now(),U=HARF[l].units,n=0;
        missed.forEach(function(w){var k=w.k;if(!k&&U[w.u]){var f=(U[w.u].v||[]).find(function(x){return x&&x[0]&&x[0].split("/")[0].trim()===w.t});k=f&&f[0]}
          if(!k||!pedResolve(l,k))return;Q[k]=E28.grade(Q[k],1,now);n++});if(n){save();log("e29_juego_repaso",{n:n})}}}catch(_){window.__hc&&__hc(_)}
    return r}}
setInterval(hookGames,2500);hookGames();


/* ---------- chino: cada parte obliga a escribir (pinyin), no solo a elegir ---------- */
var _bl=buildLesson;buildLesson=function(ui,part){var les=_bl.apply(this,arguments);
  try{if(!les||S.lang!=="zh"||les.exam||les.review||les.warm||les.syn||les.g2||!Array.isArray(les.steps))return les;var u=HARF.zh.units[ui];if(!u||u.read)return les;
    if(les.steps.some(function(s){return PROD[s.k]}))return les;var n=0;
    les.steps.forEach(function(s){if(n>=2||s.k!=="mc"||s.retry||s.type==="listen"||s.vi==null||!u.v[s.vi])return;var w=u.v[s.vi];if(!w[1]||String(w[1]).length>14)return;
      s.k="type";delete s.opts;delete s.type;s.e29zh=1;n++});}catch(_){window.__hc&&__hc(_)}
  return les};

/* ---------- Tutor: tus fallos reales y tus palabras ---------- */
function weak(l,n){var Q=srs(l),out=[];for(var k in Q){var c=Q[k],r=pedResolve(l,k);if(!r||!c)continue;var bad=(c.fx||0)+((c.f&&c.f.lapses)||0);if(c.lok===false)bad+=2;if(bad>0)out.push([bad,k,r])}
  try{var E=(S.e48||{})[l]||{};for(var k2 in E){var r2=pedResolve(l,k2);if(r2&&!out.some(function(x){return x[1]===k2}))out.push([E[k2].n||1,k2,r2])}}catch(_){window.__hc&&__hc(_)}
  out.sort(function(a,b){return b[0]-a[0]});return out.slice(0,n).map(function(x){var r=x[2],u=HARF[l].units[r.ui];
    if(r.t==="w")return u.v[r.vi][0]+" ("+u.v[r.vi][2]+")";if(r.t==="s")return u.s[r.si][0]+" ("+u.s[r.si][2]+")";if(r.t==="d")return u.d.l[r.li][1]+" ("+u.d.l[r.li][3]+")";
    if(r.t==="g")return "grammar: "+u.g[r.gi].h;return ""}).filter(Boolean)}
window.E29sys=function(s,t){
  try{var l=S.lang,w=weak(l,6);var add="\n\nKnown words: prefer words from this unit and earlier units. If you must use a word the student has not seen, put its Spanish meaning in parentheses right after it.";
    if(w.length)add+="\nThe student keeps getting these wrong in their practice: "+w.join("; ")+". Bring one or two of them into the conversation naturally, and if the student gets one wrong, first recast it correctly in your reply, then explain briefly in \"fix\".";
    return s+add}catch(_){return s}};
/* Esc cierra el selector de partes */
document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;var x=document.querySelector(".e23-ov [data-e23x]");if(x){e.preventDefault();x.click()}});
})();
