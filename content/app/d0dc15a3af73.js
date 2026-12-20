/* e21 · parte 13: motivación sin trampas. Sin cofre fijo: al terminar lo de hoy sale una frase de la calle (útil, al azar,
   nunca repetida hasta agotar las del idioma). Días de esta semana en vez de una racha que cae a 0. Pregunta antes de cada
   regla (no cuenta). Dificultad viva entre 80 y 85 %. Un acierto lento o con ayuda no sube la tarjeta. Siempre termina en
   acierto, y al final una línea de lo que sigue y lo que se abrió. */
(function(){if(window.__e21)return;window.__e21=1;
const FR={"tr": [["Kolay gelsin", "ko-lái guel-sín", "Que te sea leve", "Se le dice a alguien que está trabajando, al entrar a una tienda o al despedirte."], ["Hayırlı olsun", "ja-yır-lí ol-sún", "Que sea para bien", "Cuando alguien estrena algo: casa, coche, trabajo."], ["Geçmiş olsun", "guech-mísh ol-sún", "Que ya haya pasado", "Cuando alguien está enfermo o tuvo un mal rato."], ["Eline sağlık", "e-li-né sa-lık", "Salud a tu mano", "Para agradecer una comida o algo hecho a mano."], ["Boş ver", "bosh ver", "Olvídalo, no importa", "Para quitarle peso a algo."], ["Aynen", "ái-nen", "Exacto, tal cual", "Muy usado entre amigos para estar de acuerdo."], ["Hadi ya!", "ja-dí ya", "¡No inventes!", "Sorpresa o incredulidad."], ["Kafana takma", "ka-fa-ná tak-má", "No le des vueltas", "Para calmar a alguien preocupado."], ["Çok yaşa", "chok ya-shá", "Salud (al estornudar)", "Se contesta «Sen de gör»: y tú también."], ["Ellerine sağlık", "e-le-ri-né sa-lık", "Salud a tus manos", "Como «eline sağlık», más cariñoso, a quien cocinó."]], "ar": [["يا سلام", "yā salām", "¡Qué maravilla! / ¡Vaya!", "Para admirar algo, o con ironía."], ["ما شاء الله", "mā shāʾa llāh", "Lo que Dios quiso", "Para admirar algo bueno de alguien sin echarle mala suerte."], ["إن شاء الله", "in shāʾa llāh", "Si Dios quiere", "Para planes futuros; a veces significa «a ver si…»."], ["الحمد لله على السلامة", "al-ḥamdu lillāh ʿala s-salāma", "Qué bueno que llegaste bien", "A alguien que vuelve de un viaje."], ["على راسي", "ʿala rāsī", "Con todo gusto (lit. sobre mi cabeza)", "Para aceptar un favor con cariño."], ["معلش", "maʿlesh", "No pasa nada / perdón", "Muy usado en Egipto y el Levante."], ["يلا", "yalla", "¡Vámonos! / ¡Ándale!", "Para apurar o animar."], ["خلاص", "khalāṣ", "Ya, listo, basta", "Para cerrar un tema o decir que algo terminó."], ["صحتين", "ṣaḥtēn", "Buen provecho", "En el Levante, al servir o terminar de comer."], ["تسلم إيدك", "tislam īdak", "Que se conserve tu mano", "Gracias por la comida (en dialecto)."]], "zh": [["加油", "jiāyóu", "¡Ánimo! (lit. echar gasolina)", "Antes de un examen, un partido o una entrevista."], ["没门儿", "méi ménr", "¡Ni loco!", "Para negarte rotundamente, entre amigos."], ["随便", "suíbiàn", "Como quieras / lo que sea", "Cuando te da igual."], ["小意思", "xiǎo yìsi", "No es nada", "Al dar un regalo o cuando te agradecen."], ["慢走", "màn zǒu", "Que te vaya bien", "Al despedir a alguien que sale de tu casa o tienda."], ["辛苦了", "xīnkǔ le", "Gracias por tu esfuerzo", "A quien trabajó o te ayudó."], ["靠谱", "kàopǔ", "Confiable, que sí cumple", "Para hablar bien de alguien o de un plan."], ["不好意思", "bù hǎoyìsi", "Disculpa / qué pena", "Para pedir algo o disculparte con suavidad."], ["吃了吗", "chī le ma", "¿Ya comiste?", "Saludo casual, no siempre es invitación."], ["走着瞧", "zǒuzhe qiáo", "Ya veremos", "Cuando alguien duda de ti."]], "fr": [["Ça roule", "sa rul", "Todo bien / va", "Para decir que algo va bien o que aceptas."], ["Laisse tomber", "les tom-bé", "Olvídalo", "Para dejar un tema."], ["C'est pas grave", "se pa grav", "No pasa nada", "Para tranquilizar a alguien."], ["Bon courage", "bon ku-rázh", "Ánimo", "Ante un día pesado o un examen."], ["Ça marche", "sa marsh", "Va, de acuerdo", "Para aceptar un plan."], ["J'en ai marre", "zhan-né mar", "Ya me harté", "Cuando algo te cansó."], ["Avoir la flemme", "a-vuár la flem", "Tener flojera", "«J'ai la flemme» = me da flojera."], ["Bof", "bof", "Meh, así así", "Para algo que no te convence."], ["Grave", "grav", "Total, muchísimo", "Entre jóvenes: «c'est grave bien» = está buenísimo."], ["À plus", "a plüs", "Nos vemos", "Despedida casual; por escrito, «A+»."]], "en": [["No worries", "nou uó-ris", "No hay problema", "Al agradecerte o disculparse contigo."], ["Fair enough", "fer i-náf", "Es justo / tiene sentido", "Para aceptar el punto de alguien."], ["I'm down", "aim daun", "Me apunto", "Para aceptar un plan."], ["My bad", "mai bad", "Mi error", "Para disculparte por algo pequeño."], ["Hang in there", "jang in der", "Aguanta, ánimo", "A alguien que la está pasando mal."], ["Sounds good", "saunds gud", "Suena bien", "Para aceptar algo con gusto."], ["I'm beat", "aim bit", "Estoy molido", "Cuando estás muy cansado."], ["Let's call it a day", "lets kol it a dei", "Dejémoslo por hoy", "Para terminar el trabajo del día."], ["It's a deal", "its a dil", "Trato hecho", "Para cerrar un acuerdo."], ["Long time no see", "long taim nou si", "Cuánto tiempo sin verte", "Al encontrarte con alguien después de mucho."]]};
const esc_=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ds=d=>{try{return typeof dayStr==="function"?dayStr(d):d.toISOString().slice(0,10)}catch(_){return ""}};
/* ---- días de esta semana ---- */
window.E21W=function(){try{const H=S.hist||{};let n=0;for(let k=0;k<7;k++){const d=ds(new Date(Date.now()-k*864e5));if((H[d]|0)>0)n++}
  if(!n&&S.today&&S.today.d===ds(new Date())&&(S.today.xp|0)>0)n=1;return n}catch(_){return S.streak|0}};
/* ---- frase de la calle en lugar del cofre ---- */
function frase(){const l=S.lang,L=FR[l]||[];if(!L.length)return null;S.e21=S.e21||{};const seen=S.e21[l]||[];let pool=L.map((_,i)=>i).filter(i=>!seen.includes(i));
  if(!pool.length){pool=L.map((_,i)=>i);S.e21[l]=[]}const i=pool[Math.random()*pool.length|0];S.e21[l]=(S.e21[l]||[]).concat(i);return L[i]}
function showFrase(f){const old=document.querySelector(".e21-ov");if(old)old.remove();const d=document.createElement("div");d.className="e21-ov";d.setAttribute("role","dialog");d.setAttribute("aria-label","Frase de la calle");
  const lang=S.lang;d.innerHTML=`<div class="e21-card"><small>Frase de la calle</small><b lang="${lang}" dir="auto">${esc_(f[0])}</b><i>${esc_(f[1])}</i><p class="e21-m">${esc_(f[2])}</p><p class="e21-u">${esc_(f[3])}</p>
    <div class="e21-a"><button class="btn sec" data-say="${esc_(f[0])}">Escuchar</button><button class="btn" data-e21="ok">Guardar</button></div></div>`;
  document.body.appendChild(d);try{sfx("win")}catch(_){}}
window.E21G=function(){try{const l=S.lang;S.gift48=S.gift48||{};if(S.gift48[l]===(typeof today==="function"?today():ds(new Date()))){const L=S.e21&&S.e21[l]||[],f=FR[l]&&FR[l][L[L.length-1]];if(f)showFrase(f);return}
    const f=frase();S.gift48[l]=(typeof today==="function"?today():ds(new Date()));try{addXP(30)}catch(_){}save();if(f){showFrase(f);try{if(typeof logE==="function")logE("frase",{l,f:f[0]})}catch(_){}}render()}catch(_){}};
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-e21="ok"]');if(b){const o=document.querySelector(".e21-ov");if(o)o.remove()}
  else if(e.target&&e.target.classList&&e.target.classList.contains("e21-ov"))e.target.remove()});
/* ---- pregunta antes de cada regla (adivina; no cuenta) ---- */
if(typeof buildLesson==="function"){const _b=buildLesson;buildLesson=function(){const r=_b.apply(this,arguments);try{
  if(!r||!r.steps||r.exam||r.review||r.warm||r.place)return r;const U=HARF[r.lang||S.lang].units[r.u];if(!U||!U.g)return r;
  for(let i=r.steps.length-1;i>=0;i--){const s=r.steps[i];if(s.k!=="teach"||s.gi==null)continue;const g=U.g[s.gi];if(!g||!g.q||!g.q.length)continue;
    const qi=g.q.length>1?1:0,o=g.q[qi].o||[];const perm=o.map((_,k)=>k).sort(()=>Math.random()-.5);
    r.steps.splice(i,0,{k:"check",gi:s.gi,qi,perm,pre:true})}}catch(_){}return r}}
/* ---- respuestas: pretest no cuenta, acierto lento no sube, dificultad viva, terminar en acierto ---- */
let t0=0,ti=-1;
function mark(){try{if(lesson&&lesson.i!==ti){ti=lesson.i;t0=Date.now()}}catch(_){}}
const SLOW={mc:9000,check:14000,sceneq:12000,order:20000,listen:20000,type:20000,typeS:25000,spell:20000};
if(typeof answer==="function"){const _a=answer;answer=function(ok,extra){const les=lesson,i=les&&les.i,st=les&&les.steps[i],n=les&&les.steps.length;mark();
  const ms=Date.now()-t0;const r=_a.apply(this,arguments);
  try{if(!les||!st)return r;
    if(st.pre){delete les.res[i];if(les.steps.length>n){const j=les.steps.length-2;if(les.steps[j]&&les.steps[j].retry)les.steps.splice(j,1)}
      setTimeout(()=>{try{const fb=document.querySelector(".dock.fb .dockin");if(fb&&!fb.querySelector(".e21-pre"))fb.insertAdjacentHTML("afterbegin",'<p class="e21-pre">Era para adivinar: no cuenta. Ahora mira la regla.</p>')}catch(_){}},30);return r}
    if(ok&&SLOW[st.k]&&ms>SLOW[st.k])st.helped=true;
    les._acc=(les._acc||[]).concat(ok?1:0).slice(-8);const a=les._acc,acc=a.reduce((x,y)=>x+y,0)/a.length;
    const nx=les.steps[i+1];
    if(a.length>=6&&nx&&!nx.e21){const u=HARF[les.lang||S.lang].units[les.u];
      if(acc>=.95&&nx.k==="mc"&&nx.type==="meaning"&&typeof canTypeW==="function"&&(HARF[les.lang||S.lang]||{}).typing&&!u.read&&canTypeW(u.v[nx.vi])){les.steps[i+1]={k:"type",vi:nx.vi,e21:"up"}}
      else if(acc<.65&&(nx.k==="type"||nx.k==="spell")&&nx.vi!=null&&typeof vOpts==="function"){les.steps[i+1]={k:"mc",vi:nx.vi,type:"meaning",opts:vOpts(u.v,nx.vi,u.read),e21:"down"}}}
    if(!ok&&nx&&nx.k==="wrap"&&!les.exam){const j=Object.keys(les.res).map(Number).filter(k=>les.res[k]===true&&les.steps[k]&&/^(mc|check)$/.test(les.steps[k].k)&&!les.steps[k].pre).pop();
      if(j!=null){const c=JSON.parse(JSON.stringify(les.steps[j]));c.e21="fin";delete c.retry;les.steps.splice(les.steps.length-1,0,c)}}
  }catch(_){}return r}}
if(typeof render==="function"){const _r=render;render=function(){const x=_r.apply(this,arguments);try{mark();
  const st=lesson&&lesson.steps&&lesson.steps[lesson.i];
  if(st&&st.pre&&!lesson.ans){const sg=document.querySelector(".stage");if(sg&&!sg.querySelector(".e21-pq"))sg.insertAdjacentHTML("afterbegin",'<p class="e21-pq">Antes de ver la regla: ¿qué crees? No cuenta.</p>')}
  if(st&&st.k==="wrap"&&!lesson.exam){const w=document.querySelector(".v192h")||document.querySelector(".stage");if(w&&!document.querySelector(".e21-next"))w.insertAdjacentHTML("afterend",`<p class="e21-next">${esc_(nextLine())}</p>`)}
  weekChip()}catch(_){}return x}}
function nextLine(){try{const U=HARF[lesson.lang||S.lang].units,u=U[lesson.u],np=lesson.np||3,pt=lesson.part;
    if(pt!=null&&pt<np-1)return `Lo que sigue: la parte ${pt+2} de «${u.t}».`;const nu=U[lesson.u+1];return nu?`Se abrió «${nu.t}».`:"Terminaste el curso de este idioma."}catch(_){return ""}}
function weekChip(){const s=document.getElementById("streak");if(!s)return;const n=E21W();const b=s.querySelector("b");if(b&&b.textContent!==String(n))b.textContent=n;
  s.title="Días de práctica en los últimos 7";s.setAttribute("aria-label",`Días de práctica en los últimos 7: ${n}`);s.classList.toggle("off",!n)}
})();
