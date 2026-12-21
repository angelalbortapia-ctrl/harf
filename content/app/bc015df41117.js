try{const T={"0001": "Un homme très grand", "0002": "Regarde les animaux", "0003": "Les vêtements de l'école", "0004": "Chèvre, Chien et Vache", "0008": "Qu'est-ce que tu fais ?", "0009": "Où est mon chat ?", "0030": "Les sentiments", "0067": "On cuisine", "0087": "J'aime lire", "0112": "Mon corps", "0156": "Le crocodile qui avait très faim", "0231": "Le livre de la météo", "0027": "La décision", "0089": "Khalai parle aux plantes", "0095": "Zama est formidable !", "0111": "Pourquoi les hippopotames n'ont pas de poils", "0120": "Les cheveux", "0129": "Mon petit frère paresseux", "0210": "Tingi et les vaches", "0234": "Andiswa, star du foot", "0271": "Deux", "0296": "Tom, le vendeur de bananes", "0302": "Le feu", "0327": "Compter les animaux", "0337": "Les enfants de cire", "0342": "Punition"};(window.H25&&H25.ST||[]).forEach(s=>{if(T[s.id]){s.t=s.t||{};s.t.fr=T[s.id]}})}catch(e){window.__hc&&__hc(e)}
/* ===== v68 · arreglos del reporte ===== */
(function(){
/* 1 · las hojas (Ajustes, perfil…) conservan el scroll al cambiar una opción */
if(typeof renderSheet==="function"){let last=null;const _rs=renderSheet;renderSheet=function(){
  const b=document.querySelector("#sheet .shb"),same=last===sheet&&b,top=same?b.scrollTop:0;
  const r=_rs.apply(this,arguments);last=sheet;
  if(same&&top){const n=document.querySelector("#sheet .shb");if(n){n.scrollTop=top;requestAnimationFrame(()=>{n.scrollTop=top})}}
  return r}}
/* 2 · el compañero se elige al crear el perfil: la tarjeta «Elige a tu compañero» ya no estorba en el inicio */
if(typeof render==="function"){const _r=render;render=function(){try{if(!S.comp48&&S.profile&&S.profile.name){S.comp48=1;try{save()}catch(_){window.__hc&&__hc(_)}}}catch(_){window.__hc&&__hc(_)}return _r.apply(this,arguments)}}
/* 3 · plurales: «1 cosas» → «1 cosa» y árabe dentro de títulos en español con su fuente y dirección */
const SG={cosas:"cosa",palabras:"palabra",unidades:"unidad",estrellas:"estrella",partes:"parte",minutos:"minuto",errores:"error",frases:"frase",días:"día",veces:"vez",lecciones:"lección",páginas:"página"};
const RX=/(^|[^\d.,])1 (cosas|palabras|unidades|estrellas|partes|minutos|errores|frases|días|veces|lecciones|páginas)\b/g;
const AR=/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF][\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF\u064B-\u065F\u0640\s]*/g;
function fixText(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.tagName))return 2;return 1}});const ar=[];let n;
  while(n=w.nextNode()){const t=n.nodeValue;if(t.indexOf("1 ")>=0&&RX.test(t)){RX.lastIndex=0;n.nodeValue=t.replace(RX,(m,a,b)=>a+"1 "+SG[b])}RX.lastIndex=0;
    if(AR.test(n.nodeValue)){AR.lastIndex=0;const p=n.parentElement;if(/[A-Za-zÁÉÍÓÚáéíóúñ¿¡]/.test(n.nodeValue)&&!p.closest('[lang="ar"],.ar,.arin,[dir="rtl"]'))ar.push(n)}AR.lastIndex=0}
  for(const t of ar){const f=document.createDocumentFragment();let last=0;const s=t.nodeValue;s.replace(AR,(m,i)=>{const mm=m.replace(/\s+$/,"");if(i>last)f.appendChild(document.createTextNode(s.slice(last,i)));const sp=document.createElement("span");sp.className="arin";sp.lang="ar";sp.dir="rtl";sp.textContent=mm;f.appendChild(sp);last=i+mm.length;return m});if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t)}}
let fq=0;const fx=()=>{if(fq)return;fq=requestAnimationFrame(()=>{fq=0;try{fixText(document.getElementById("app")||document.body);const sh=document.getElementById("sheet");if(sh)fixText(sh);document.querySelectorAll(".gm-ov,.gm,.ov48,.mp").forEach(fixText)}catch(_){window.__hc&&__hc(_)}})};
if(typeof render==="function"){const _r2=render;render=function(){const r=_r2.apply(this,arguments);fx();return r}}
if(typeof renderSheet==="function"){const _s2=renderSheet;renderSheet=function(){const r=_s2.apply(this,arguments);fx();return r}}
/* 4 · práctica de francés: conjugar en presente */
const FV=[["être","ser / estar",["suis","es","est","sommes","êtes","sont"]],["avoir","tener",["ai","as","a","avons","avez","ont"]],["aller","ir",["vais","vas","va","allons","allez","vont"]],["faire","hacer",["fais","fais","fait","faisons","faites","font"]],["parler","hablar",["parle","parles","parle","parlons","parlez","parlent"]],["habiter","vivir",["habite","habites","habite","habitons","habitez","habitent"]],["aimer","gustar / amar",["aime","aimes","aime","aimons","aimez","aiment"]],["manger","comer",["mange","manges","mange","mangeons","mangez","mangent"]],["venir","venir",["viens","viens","vient","venons","venez","viennent"]],["prendre","tomar",["prends","prends","prend","prenons","prenez","prennent"]],["vouloir","querer",["veux","veux","veut","voulons","voulez","veulent"]],["pouvoir","poder",["peux","peux","peut","pouvons","pouvez","peuvent"]],["dormir","dormir",["dors","dors","dort","dormons","dormez","dorment"]],["boire","beber",["bois","bois","boit","buvons","buvez","boivent"]],["finir","terminar",["finis","finis","finit","finissons","finissez","finissent"]]];
const PRO=["je","tu","il / elle","nous","vous","ils / elles"],PES=["yo","tú","él / ella","nosotros","usted / ustedes","ellos / ellas"];
const sub=(i,f)=>i===0&&/^[aeiouhéèê]/.test(f)?"j'":PRO[i].split(" /")[0]+" ";
let fqz=null;
function frHome(){return `<div class="phome"><div class="phc"><b>Conjuga en presente</b><span>En francés el verbo cambia con la persona, aunque muchas formas suenan igual: <i>je parle, tu parles, ils parlent</i> se dicen «parl». Practica los 15 verbos más usados eligiendo la forma correcta.</span><button class="btn wide" data-f68="start">Empezar · 10 preguntas</button></div>
  <p class="sgh">Tabla de verbos</p><div class="fw-tbl">${FV.map(v=>`<button data-say="${esc(v[2].map((f,i)=>sub(i,f)+f).join(", "))}"><b lang="fr">${esc(v[0])}</b><span lang="fr">${esc(sub(0,v[2][0])+v[2][0])} · nous ${esc(v[2][3])}</span><small>${esc(v[1])}</small></button>`).join("")}</div></div>`}
function fqNext(){const v=FV[Math.random()*FV.length|0],i=Math.random()*6|0,ok=v[2][i];const opts=[...new Set([ok,...v[2].filter(x=>x!==ok).sort(()=>Math.random()-.5)])].slice(0,4).sort(()=>Math.random()-.5);return {v,i,ok,opts}}
function fqDraw(){let o=document.querySelector(".v68-fqz");if(!fqz){if(o)o.remove();return}if(!o){o=document.createElement("div");o.className="v67-ov v68-fqz";document.body.appendChild(o)}
  if(fqz.n>=10){o.innerHTML=`<div class="v67-box"><h3>${fqz.ok} de 10</h3><p>${fqz.ok>=8?"Bien. Ya dominas el presente.":"Repasa la tabla y vuelve a intentarlo."}</p><button class="opt" data-f68="start"><span><b>Otra ronda</b></span></button><button class="close" data-f68="x">Terminar</button></div>`;return}
  const q=fqz.q;o.innerHTML=`<div class="v67-box"><p style="margin:0 0 4px">${fqz.n+1} de 10 · ${esc(PES[q.i])} · ${esc(q.v[1])}</p><h3 lang="fr">${esc(sub(q.i,q.ok))}<u>&nbsp;&nbsp;?&nbsp;&nbsp;</u> <small style="font-size:16px;color:#555">(${esc(q.v[0])})</small></h3>
   ${q.opts.map(x=>`<button class="opt ${fqz.pick?x===q.ok?"v68-ok":x===fqz.pick?"v68-no":"":""}" data-f68="pick" data-x="${esc(x)}" lang="fr"><span><b>${esc(x)}</b></span></button>`).join("")}
   ${fqz.pick?`<button class="opt v68-nx" data-f68="next"><span><b>Siguiente</b></span></button>`:""}<button class="close" data-f68="x">Salir</button></div>`}
window.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-f68]");if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.f68;
  if(a==="start"){fqz={n:0,ok:0,q:fqNext(),pick:null};fqDraw();return}
  if(a==="x"){fqz=null;fqDraw();return}
  if(a==="pick"&&fqz&&!fqz.pick){fqz.pick=b.dataset.x;const good=fqz.pick===fqz.q.ok;if(good)fqz.ok++;try{sfx(good?"ok":"no")}catch(_){window.__hc&&__hc(_)}try{speak(sub(fqz.q.i,fqz.q.ok)+fqz.q.ok)}catch(_){window.__hc&&__hc(_)}fqDraw();return}
  if(a==="next"&&fqz){fqz.n++;fqz.pick=null;fqz.q=fqNext();if(fqz.n>=10){try{addXP(fqz.ok)}catch(_){window.__hc&&__hc(_)}try{sfx("win")}catch(_){window.__hc&&__hc(_)}}fqDraw()}},true);
window.H68={frHome};
/* 6 · tarjeta de la unidad en el mapa: tocar cualquier parte de la tarjeta abre la lección */
document.addEventListener("click",e=>{const c=e.target.closest&&e.target.closest(".m54-card");if(!c||e.target.closest("button"))return;const g=c.querySelector(".m54-go");if(g){e.preventDefault();g.click()}});
/* 5 · XP de la clase: una sola cuenta. La pantalla final muestra todo lo que sumó la clase (lo mismo que suma la meta semanal) */
if(typeof startLesson==="function"){const _sl=startLesson;startLesson=function(){const x0=S.xp|0;const r=_sl.apply(this,arguments);try{if(lesson&&lesson._xp0==null)lesson._xp0=x0}catch(_){window.__hc&&__hc(_)}return r}}
if(typeof render==="function"){const _r3=render;render=function(){const r=_r3.apply(this,arguments);try{if(lesson&&lesson._xp0!=null&&lesson.steps[lesson.i]&&lesson.steps[lesson.i].k==="wrap"){const b=document.querySelector(".wstats>div:nth-child(3)>b");const g=Math.max(0,(S.xp|0)-lesson._xp0);if(b&&g)b.textContent="+"+g}}catch(_){window.__hc&&__hc(_)}return r}}
})();
