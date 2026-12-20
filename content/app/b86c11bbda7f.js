/* ================= DISEÑO «POSTAL DE VIAJE» ================= */
const CITY={
 tr:{name:"Estambul",ink:"#3A1E12",sub:"#7A3E24",sky:"linear-gradient(180deg,#FFE9CF 0%,#FFD5B3 50%,#F6B9A1 100%)",pal:["#2F6CC4","#B84A34","#946506","#1A7A6A","#7B4FB8","#B0552D","#2B5C9E","#9C3E5A"]},
 ar:{name:"El Cairo",ink:"#3D2A0C",sub:"#7A5420",sky:"linear-gradient(180deg,#FFF0D2 0%,#FBD9A0 55%,#F0B877 100%)",pal:["#A8641F","#1A7A6A","#B84A34","#6E4FA0","#2F6CC4","#946506","#2E7D5B","#9C3E5A","#A0631F","#1F6F8C","#B84A34","#7A5420"]},
 en:{name:"Nueva York",ink:"#0F2A52",sub:"#33507E",sky:"linear-gradient(180deg,#E4F0FF 0%,#CBE0FA 55%,#F7D9C4 100%)",pal:["#1A7A6A","#2F6CC4","#B0552D","#B84A34","#4E5EC4","#946506","#2B5C9E","#9C3E5A"]},
 zh:{name:"Pekín",ink:"#4A1414",sub:"#8A3A32",sky:"linear-gradient(180deg,#FFEDE8 0%,#FBD2C8 55%,#F2AFA3 100%)",pal:["#C4322E","#946506","#1A7A6A","#9C3E5A","#2F6CC4","#B0552D","#7B4FB8","#2E7D5B","#B8322E"]}
,fr:{"name": "París", "ink": "#1B2550", "sub": "#3D4A80", "sky": "linear-gradient(180deg,#EDE9FF 0%,#D6D9F7 55%,#F7D6D0 100%)", "pal": ["#2F4FA8", "#C2384B", "#1A7A6A", "#946506", "#7B4FB8", "#B0552D", "#2B5C9E", "#9C3E5A"]}};
const SKY={
tr:`<svg class="sky" viewBox="0 0 720 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <circle cx="500" cy="40" r="22" fill="#FFF4E2"/>
 <path d="M0 118 Q90 92 200 108 T420 100 T720 106 V170 H0Z" fill="#E9A48C"/>
 <g fill="#C2654D"><rect x="96" y="70" width="4" height="50"/><path d="M94 70l4-14 4 14z"/><rect x="108" y="98" width="62" height="22"/><path d="M112 100a27 27 0 0 1 54 0z"/></g>
 <g fill="#B4553F"><rect x="302" y="40" width="5" height="80"/><path d="M300 40l4.5-18 4.5 18z"/><rect x="412" y="34" width="5" height="86"/><path d="M410 34l4.5-20 4.5 20z"/>
  <rect x="322" y="88" width="88" height="34"/><path d="M328 90a38 38 0 0 1 76 0z"/><path d="M318 104a14 14 0 0 1 28 0z"/><path d="M386 104a14 14 0 0 1 28 0z"/><rect x="364" y="46" width="2" height="8"/></g>
 <g fill="#8E3B2B"><rect x="486" y="62" width="4" height="60"/><path d="M484 62l4-16 4 16z"/><rect x="560" y="68" width="4" height="54"/><path d="M558 68l4-16 4 16z"/><rect x="498" y="98" width="56" height="24"/><path d="M502 100a24 24 0 0 1 48 0z"/></g>
 <g fill="#C2654D"><rect x="616" y="96" width="40" height="26"/><path d="M620 98a16 16 0 0 1 32 0z"/><rect x="666" y="80" width="3" height="42"/><path d="M664.5 80l3-12 3 12z"/></g>
 <path d="M0 132 Q180 120 360 134 T720 130 V170 H0Z" fill="#5B8FD6"/><path d="M0 146 Q180 138 360 148 T720 144 V170 H0Z" fill="#3E73C2"/>
 <path d="M220 140h40l-6 8h-28z" fill="#FFFDF8" opacity=".92"/><rect x="238" y="127" width="2" height="13" fill="#FFFDF8"/><path d="M240 127l12 8h-12z" fill="#FFFDF8"/>
 <path d="M600 150h26l-4 6h-18z" fill="#FFFDF8" opacity=".8"/></svg>`,
ar:`<svg class="sky" viewBox="0 0 720 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <circle cx="505" cy="42" r="22" fill="#FFF6E0"/>
 <path d="M0 122 Q120 108 260 118 T720 114 V170 H0Z" fill="#E7B57A"/>
 <path d="M250 124 L340 40 L430 124Z" fill="#D49A55"/><path d="M340 40 L430 124 L372 124Z" fill="#B97E3D"/>
 <path d="M410 124 L465 72 L520 124Z" fill="#D49A55"/><path d="M465 72 L520 124 L486 124Z" fill="#B97E3D"/>
 <path d="M510 124 L540 96 L570 124Z" fill="#C88C49"/>
 <g fill="#9A6A33"><rect x="150" y="64" width="8" height="60"/><rect x="146" y="80" width="16" height="4"/><path d="M148 64a6 6 0 0 1 12 0z"/><rect x="153" y="50" width="2" height="9"/><rect x="104" y="100" width="40" height="24"/><path d="M108 102a16 16 0 0 1 32 0z"/></g>
 <g stroke="#6E5A2A" stroke-width="3" fill="none" stroke-linecap="round"><path d="M620 126 Q624 100 618 78"/><path d="M660 126 Q664 106 668 90"/></g>
 <g fill="#2E7D5B"><path d="M618 78q-20 -2 -30 10q16 -6 30 -10z"/><path d="M618 78q18 -8 30 2q-16 -4 -30 -2z"/><path d="M618 78q-8 -16 -22 -16q14 6 22 16z"/><path d="M668 90q-18 -2 -26 8q14 -5 26 -8z"/><path d="M668 90q16 -6 26 4q-14 -4 -26 -4z"/></g>
 <path d="M0 134 Q180 124 360 136 T720 132 V170 H0Z" fill="#4FA9A0"/><path d="M0 148 Q180 140 360 150 T720 146 V170 H0Z" fill="#2F8C84"/>
 <path d="M230 142 q20 -22 34 0z" fill="#FFFDF8" opacity=".9"/><rect x="246" y="118" width="2" height="24" fill="#FFFDF8"/><path d="M226 142h44l-6 7h-32z" fill="#7A5420"/></svg>`,
en:`<svg class="sky" viewBox="0 0 720 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <circle cx="495" cy="36" r="20" fill="#FFF7DA"/>
 <g fill="#9DB8E2"><rect x="230" y="70" width="26" height="60"/><rect x="262" y="84" width="22" height="46"/><rect x="420" y="62" width="30" height="68"/><rect x="456" y="80" width="22" height="50"/><rect x="500" y="74" width="28" height="56"/><rect x="560" y="88" width="34" height="42"/></g>
 <g fill="#6F93CC"><rect x="290" y="56" width="30" height="74"/><rect x="346" y="62" width="28" height="12"/><rect x="340" y="74" width="40" height="56"/><rect x="352" y="48" width="16" height="14"/><rect x="358" y="18" width="4" height="30"/><rect x="386" y="70" width="28" height="60"/><rect x="530" y="58" width="22" height="72"/><path d="M530 58l11 -14 11 14z"/></g>
 <g fill="#4F74B3"><rect x="300" y="94" width="20" height="36"/><rect x="396" y="96" width="24" height="34"/><rect x="600" y="100" width="40" height="30"/></g>
 <g fill="#3D8C7E"><rect x="120" y="98" width="20" height="16"/><path d="M124 98l6-34 6 34z"/><rect x="128" y="56" width="4" height="10"/><path d="M134 66l10 -14 2 3-9 13z"/><circle cx="145" cy="51" r="3.5" fill="#F4C542"/><path d="M126 62l4-6 4 6z"/></g>
 <rect x="0" y="128" width="720" height="4" fill="#4F74B3"/>
 <path d="M0 134 Q180 126 360 136 T720 132 V170 H0Z" fill="#5B8FD6"/><path d="M0 148 Q180 140 360 150 T720 146 V170 H0Z" fill="#3E73C2"/>
 <path d="M440 144h56l-6 8h-44z" fill="#F4C542"/><rect x="456" y="136" width="20" height="8" fill="#FFFDF8"/></svg>`,
zh:`<svg class="sky" viewBox="0 0 720 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <circle cx="235" cy="42" r="22" fill="#FFF1EC"/>
 <path d="M0 112 Q80 70 170 96 T330 84 T520 92 T720 80 V170 H0Z" fill="#E7A39C"/>
 <path d="M0 112 Q80 70 170 96 T330 84 T520 92 T720 80" fill="none" stroke="#B5463E" stroke-width="3"/>
 <g fill="#B5463E"><rect x="60" y="86" width="12" height="12"/><rect x="160" y="88" width="12" height="12"/><rect x="250" y="80" width="12" height="12"/><rect x="560" y="82" width="12" height="12"/><rect x="660" y="74" width="12" height="12"/></g>
 <g><rect x="330" y="104" width="90" height="20" fill="#E9D7B9"/><rect x="340" y="92" width="70" height="12" fill="#8E2B25"/>
  <path d="M318 96 Q375 72 432 96 Z" fill="#2F6B7A"/><rect x="348" y="78" width="54" height="10" fill="#8E2B25"/>
  <path d="M330 82 Q375 62 420 82 Z" fill="#2F6B7A"/><rect x="358" y="66" width="34" height="9" fill="#8E2B25"/>
  <path d="M342 68 Q375 50 408 68 Z" fill="#2F6B7A"/><circle cx="375" cy="50" r="4" fill="#E0B23A"/></g>
 <g fill="#9C2E28"><rect x="520" y="70" width="16" height="54"/><path d="M506 74h44l-6 6h-32z"/><path d="M508 90h40l-6 6h-28z"/><path d="M510 106h36l-6 6h-24z"/><path d="M528 56l8 14h-16z"/></g>
 <path d="M0 132 Q180 122 360 134 T720 130 V170 H0Z" fill="#D9705F"/><path d="M0 146 Q180 138 360 148 T720 144 V170 H0Z" fill="#B8463A"/>
 <path d="M200 142 h34 l-5 7 h-24z" fill="#FFFDF8" opacity=".9"/><path d="M210 142 q7 -14 14 0z" fill="#E0B23A"/></svg>`
,fr:`<svg class="sky" viewBox="0 0 720 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <circle cx="560" cy="34" r="19" fill="#FFF7DA"/>
 <g fill="#B9BEE6"><rect x="200" y="86" width="40" height="44"/><path d="M196 86h48l-6-10h-36z"/><rect x="250" y="94" width="34" height="36"/><path d="M246 94h42l-5-9h-32z"/><rect x="470" y="88" width="44" height="42"/><path d="M466 88h52l-6-10h-40z"/><rect x="590" y="96" width="40" height="34"/></g>
 <g fill="#8C93D4"><rect x="300" y="100" width="56" height="30"/><path d="M300 100h56l-10-12h-36z"/><rect x="520" y="104" width="50" height="26"/><path d="M520 104h50l-8-10h-34z"/></g>
 <g fill="#4A55A8"><path d="M398 130 L414 70 L417 70 L433 130 L425 130 L420 104 L411 104 L406 130Z"/><path d="M412 70 L415 18 L418 70Z"/><rect x="407" y="88" width="17" height="4"/><rect x="403" y="104" width="25" height="5"/><rect x="414.5" y="10" width="2" height="9"/></g>
 <g fill="#6F79C4"><rect x="120" y="92" width="44" height="38"/><path d="M128 130v-22a14 14 0 0 1 28 0v22z" fill="#EDE9FF"/><rect x="116" y="86" width="52" height="7"/></g>
 <rect x="0" y="128" width="720" height="4" fill="#4A55A8"/>
 <path d="M0 134 Q180 126 360 136 T720 132 V170 H0Z" fill="#7C86D0"/><path d="M0 148 Q180 140 360 150 T720 146 V170 H0Z" fill="#2F4FA8"/>
 <path d="M300 144h60l-6 8h-48z" fill="#C2384B"/><rect x="316" y="136" width="22" height="8" fill="#FFFDF8"/></svg>`};
const UICON=(lang,i,u)=>(typeof u3dImg==="function"?u3dImg(lang,i,u):UICON0(lang,i,u));const UICON0=(lang,i,u)=>{
  if(u.read){const g={ar:["ب","ا","ج","ع","ء"],zh:["ā"]}[lang]||["A"];const k=HARF[lang].units.slice(0,i+1).filter(x=>x.read).length-1;return `<span class="ugl ${lang==="ar"?"ar":""}">${g[k]||g[0]}</span>`}
  const t=(u.t||"").toLowerCase();const ic=/salud/.test(t)?"smile":/dónde|donde/.test(t)&&!/ciudad/.test(t)?"globe":/númer|numer|precio/.test(t)?"coin":/famil/.test(t)?"fam":/restaur/.test(t)?"cup":/ciudad/.test(t)?"pin":/hora/.test(t)?"clock":"chat";
  const P={smile:'<circle cx="40" cy="40" r="26" fill="#FFFDF8" opacity=".22"/><path d="M28 46c4 6 20 6 24 0" stroke="#FFFDF8" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="31" cy="34" r="3.5" fill="#FFFDF8"/><circle cx="49" cy="34" r="3.5" fill="#FFFDF8"/>',
   globe:'<circle cx="40" cy="40" r="25" fill="none" stroke="#FFFDF8" stroke-width="4" opacity=".85"/><path d="M15 40h50M40 15c-10 10-10 40 0 50M40 15c10 10 10 40 0 50" stroke="#FFFDF8" stroke-width="3" fill="none" opacity=".85"/>',
   coin:'<rect x="14" y="24" width="52" height="34" rx="8" fill="#FFFDF8" opacity=".9"/><text x="40" y="48" font-size="17" font-weight="800" fill="currentColor" text-anchor="middle" font-family="-apple-system,Segoe UI,Arial,sans-serif">123</text>',
   fam:'<circle cx="28" cy="30" r="8" fill="#FFFDF8"/><circle cx="52" cy="30" r="8" fill="#FFFDF8"/><circle cx="40" cy="44" r="6" fill="#FFFDF8" opacity=".85"/><path d="M14 62c2-12 26-12 28 0M38 62c2-12 26-12 28 0" stroke="#FFFDF8" stroke-width="4" fill="none" stroke-linecap="round"/>',
   cup:'<path d="M20 34h34v8a17 17 0 0 1-34 0z" fill="#FFFDF8" opacity=".9"/><path d="M54 38h6a6 6 0 0 1 0 12h-8" stroke="#FFFDF8" stroke-width="4" fill="none"/><path d="M30 20c-3 4 3 6 0 10M40 18c-3 4 3 6 0 10" stroke="#FFFDF8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>',
   pin:'<path d="M40 64s-18-18-18-32a18 18 0 0 1 36 0c0 14-18 32-18 32z" fill="#FFFDF8" opacity=".9"/><circle cx="40" cy="32" r="7" fill="currentColor"/>',
   clock:'<circle cx="40" cy="40" r="24" fill="#FFFDF8" opacity=".9"/><path d="M40 26v15l10 6" stroke="currentColor" stroke-width="4.5" fill="none" stroke-linecap="round"/>',
   chat:'<path d="M16 22h40a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H32l-12 10v-10h-4a6 6 0 0 1-6-6V28a6 6 0 0 1 6-6z" fill="#FFFDF8" opacity=".9"/><circle cx="28" cy="38" r="3" fill="currentColor"/><circle cx="38" cy="38" r="3" fill="currentColor"/><circle cx="48" cy="38" r="3" fill="currentColor"/>'};
  return `<svg viewBox="0 0 80 80" class="uic" aria-hidden="true">${P[ic]}</svg>`;
};
/* ---------- estado de la tarjeta «Ahora» ---------- */
/* v217: por qué una unidad no quedó pasada, con lo que de verdad falta */
function retryWhy(pu){pu=pu||{};const M=typeof PED!=="undefined"&&PED.MASTERY?PED.MASTERY.first:.8,b=Math.round((pu.best||0)*100),m=Math.round(M*100),w=pu.why||{};
  if((pu.best||0)<M)return `Tu mejor resultado: ${b}&nbsp;%. Necesitas ${m}&nbsp;% a la primera para abrir la siguiente.`;
  const r=[];if(w.l)r.push(w.l===1?"corregir el ejercicio que fallaste en su segunda vuelta":`corregir ${w.l} ejercicios que fallaste en su segunda vuelta`);
  if(w.w&&w.w.length)r.push("reforzar el tema «"+w.w.map(esc).join("», «")+"»");
  return `Sacaste ${b}&nbsp;%, más que el ${m}&nbsp;% que se pide. Para abrir la siguiente ${r.length?"falta "+r.join(" y "):"faltó corregir un ejercicio fallado o reforzar un tema"}: repítela una vez.`}
function nowState(){
  const l=L(),p=prog(S.lang),cur=S.cur[S.lang];
  if(cur&&l.units[cur.u]){const P=typeof lessonProgress==="function"?lessonProgress(cur):null;return {k:"cur",u:cur.u,pct:Math.round((P?P.frac:cur.i/(cur.steps.length-1))*100)}}
  const nx=l.units.findIndex((u,i)=>!p[i]?.done&&(i===0||p[i-1]?.done));
  if(nx>=0)return {k:p[nx]&&p[nx].best!=null?"retry":"new",u:nx,best:p[nx]&&p[nx].best};
  const lv=typeof lvlNow==="function"?lvlNow(S.lang):"A1";
  if(typeof lvlDone==="function"&&lvlDone(S.lang,lv)&&!((S.cert||{})[S.lang]||{})[lv])return {k:"exam",lv};
  if(typeof genBusy!=="undefined"&&genBusy)return {k:"gen",n:l.units.length+1};
  if(typeof genErr!=="undefined"&&genErr&&typeof aiAvailable==="function"&&aiAvailable())return {k:"generr"};
  return {k:"done",lv};
}
function unitOfLevel(i){if(typeof lvlOf!=="function")return [i+1,L().units.length,"A1"];const lv=lvlOf(S.lang,i),us=lvlUnits(S.lang,lv),tot=lv==="A1"?STATIC[S.lang]:SYL[lv].length;return [us.indexOf(i)+1,tot,lv]}
renderPath=function(){
  const l=L(),C=CITY[S.lang],p=prog(S.lang),tx=S.today.d===dayStr()?S.today.xp:0,G0=GOAL();
  const due=typeof pedDue==="function"?pedDue(S.lang).length:dueList(S.lang).filter(k=>findWord(S.lang,k)).length;
  const h=new Date().getHours(),gk=h<5?2:h<12?0:h<19?1:2,G=GREET[S.lang][gk],es=["Buenos días","Buenas tardes","Buenas noches"][gk],gc=scr(G[0]);
  const date=new Date().toLocaleDateString("es-MX",{weekday:"long",day:"numeric",month:"long"});
  const N=nowState();let card;
  if(N.u!=null){const U=l.units[N.u],[k,tot,lv]=unitOfLevel(N.u);
    const btn=N.k==="cur"?`<button class="btn wide" data-resume="1">Seguir</button>`:N.k==="part"?`<button class="btn wide" data-start="${N.u}">Seguir con la parte ${N.pn+1}</button>`:N.k==="retry"?`<button class="btn wide" data-start="${N.u}">Intentar otra vez</button>`:`<button class="btn wide" data-start="${N.u}">Empezar</button>`;
    card=`<div class="ptop"><span class="ptag">${U.read?(S.lang==="zh"?"Tonos · ":"Lectura · "):""}Unidad ${k} de ${tot}</span><span class="plv">${lv}</span></div>
      <h2>${esc(U.t)}</h2><p class="pgoal">${fmt(esc(U.goal))}</p>
      <p class="pmeta">${U.v.length} ${U.read?"letras y sílabas":"palabras"} · ${U.g.length} ${U.g.length===1?"tema":"temas"} · ${U.read?"15 a 20 min":"3 partes de 5 a 7 min"}</p>
      ${N.k==="part"?`<div class="parts3" aria-label="Parte ${N.pn+1} de ${N.np||3}">${[...Array(N.np||3).keys()].map(k=>`<i class="${k<N.pn?"ok":""}"></i>`).join("")}</div>`:""}
      ${N.k==="cur"?`<div class="pbarw"><div class="pbar"><i style="width:${N.pct}%"></i></div><b>${N.pct}&nbsp;%</b></div>`:""}
      ${N.k==="retry"?`<p class="bad">${retryWhy(p[N.u])}</p>`:""}${btn}`}
  else{const n=typeof nextStep==="function"?nextStep():{t:"",d:"",cta:"Ir al repaso",act:'data-tab="review"'};
    const lv=N.lv||(typeof lvlNow==="function"?lvlNow(S.lang):"A1");
    card=`<div class="ptop"><span class="ptag">Nivel ${lv}</span><span class="plv">${lv}</span></div>
      ${N.k==="exam"?`<h2>Terminaste las unidades del ${lv}</h2><p class="pgoal">Presenta el examen y gana la Insignia de nivel ${lv}.</p><button class="btn wide" data-exam="${lv}">Presentar examen ${lv}</button>`
      :N.k==="gen"?`<h2>Siguiente unidad</h2><p class="pgoal">Se está preparando con tu avance.</p><button class="btn wide" disabled><span class="spin"></span>Preparando la unidad ${N.n}…</button>`
      :N.k==="generr"?`<h2>Siguiente unidad</h2><p class="bad">No se pudo preparar la unidad.</p><button class="btn wide" data-act="regen">Reintentar</button>`
      :`<h2>Nivel ${lv} completo</h2><p class="pgoal">${esc(n.d)}</p><button class="btn wide" ${n.act}>${esc(n.cta)}</button>`}`}
  const pool=[];l.units.forEach((u,i)=>{if((i===0||p[i-1]?.done)&&!u.read)u.v.forEach(w=>pool.push([w,i]))});
  const [W,wu]=pool.length?pool[hashStr(dayStr()+S.lang)%pool.length]:[null,0],wc=W?scr(W[0]):"";
  const anyCards=Object.keys(srs(S.lang)).length>0;
  return `<section class="phero" style="--sky:${C.sky}">${SKY[S.lang]}
     <div class="pht"><span class="pcity">${C.name} · ${date}</span>
       <button class="pgreet ${gc}" ${gc==="ar"?'dir="rtl"':""} lang="${S.lang}" data-say="${esc(G[0])}" aria-label="Escuchar: ${esc(G[0])}">${esc(G[0])}</button>
       <span class="pgs">${es}${S.rom?` · <i style="font-style:normal">${esc(G[1])}</i>`:""}${SPK}</span></div></section>
   <div class="pmain">
     <section class="pnow" aria-label="Ahora">${card}</section>
     <section class="ptoday" aria-label="Hoy">
       <div><span class="ringw">${ring(tx/G0)}</span><small><b style="font-size:13px;line-height:16px">${tx}/${G0}</b> XP hoy</small></div>
       <div>${S.streak||tx?`<b>${S.streak}</b><small>${S.streak===1?"día seguido":"días seguidos"}</small>`:`<b class="fire" style="width:26px;height:26px">${FIRE}</b><small>Empieza hoy</small>`}</div>
       <button class="rv ${due?"":anyCards?"zero":"none"}" data-tab="review"><b>${due||anyCards?due:"—"}</b><small>${due?"por repasar":anyCards?"al día":"sin tarjetas"}</small></button>
     </section>
     ${typeof schoolJourney==="function"?schoolJourney():""}
     ${W?`<section aria-label="Palabra del día"><div class="psh"><h2 class="secth">Palabra del día</h2></div>
       <div class="wod"><div class="grow"><span class="ww ${wc}" ${wc==="ar"?'dir="rtl"':""} lang="${S.lang}">${esc(W[0])}</span>${S.rom?`<span class="wr" style="display:block">${esc(W[1])}</span>`:""}</div>
       <div class="wm">${esc(W[2])}<span class="wk">Unidad ${wu+1}</span></div>${say(W[0])}</div></section>`:""}
   </div>`;
};
