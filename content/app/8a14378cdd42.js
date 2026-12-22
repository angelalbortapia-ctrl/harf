/* ===== v48 · tu compañero en todo: inicio «Misión del día», 4 idiomas, explica errores, libreta, charla, historia y crece contigo ===== */
(function(){
const H={};window.H48=H;
const today=()=>dayStr();
const av=()=>(((S.profile&&S.profile.av)|0)%4+4)%4;
const SP=()=>MZ_SPECIES.list[av()]||MZ_SPECIES.list[0];
const NM=()=>SP().name;
const PERS=["Curioso y juguetón. Te reta con juegos.","Tranquilo y paciente. Nunca te apura.","Coqueta y constante. Celebra cada racha.","Bromista y leal. Te echa porras y nunca se rinde."];
const LCOL={tr:"#6EA8FF",ar:"#FFB347",zh:"#FF8A7A",en:"#5ED6B4",fr:"#9DB0FF"};
const XIc='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const IC={book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',rep:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',game:'<rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r="1"/><circle cx="18" cy="14" r="1"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',ear:'<path d="M6 9a6 6 0 1 1 12 0c0 4-4 5-4 9a3 3 0 0 1-6 0"/><path d="M9 9a3 3 0 0 1 6 0"/>',read:'<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z"/><path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',chk:'<path d="M5 12l5 5 9-10"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',spk:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/>',gift:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M12 8S10 3 7.5 4 9 8 12 8zM12 8s2-5 4.5-4S15 8 12 8z"/>',note:'<path d="M5 3h11l3 3v15H5z"/><path d="M9 8h6M9 12h6M9 16h4"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',story:'<path d="M5 4h10l4 4v12H5z"/><path d="M8 13l2.5-3 2.5 3 1.5-1.5L17 15H8z"/>',chev:'<path d="M9 6l6 6-6 6"/>'};
const ic=(n,s,f)=>`<svg width="${s||22}" height="${s||22}" viewBox="0 0 24 24" fill="${f?"currentColor":"none"}" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const SPKs=typeof SPK==="string"?SPK:ic("spk",18);
const dirA=l=>l==="ar"?' dir="rtl"':"";
const W=(t,l)=>`<span class="${l||S.lang}" lang="${l||S.lang}"${dirA(l||S.lang)}>${esc(t)}</span>`;
const doneUnits=l=>{const p=prog(l);return HARF[l].units.map((u,i)=>i).filter(i=>p[i]&&p[i].done)};
const curUnit=l=>{const U=HARF[l].units,p=prog(l);let i=harfSig(U,p);return i<0?U.length-1:i};
const romOn=()=>S.rom||(typeof ROMHIDE!=="undefined"&&ROMHIDE);
let ov=null;
function overlay(html){if(!ov){ov=document.createElement("div");ov.className="gm h48";document.body.appendChild(ov)}ov.innerHTML=`<div class="gm-p">${html}</div>`;ov.scrollTop=0;return ov}
function closeOv(){try{window.H37&&H37.stopRec&&H37.stopRec()}catch(e){window.__hc&&__hc(e)}if(ov){ov.remove();ov=null}H.ch=null;H.st=null;try{render()}catch(e){window.__hc&&__hc(e)}}
const head=t=>`<div class="gm-h"><b class="gm-tt">${t}</b><button class="gm-x" data-h48="x" aria-label="Cerrar">${XIc}</button></div>`;
function party(){try{if(typeof confetti==="function")confetti({particleCount:100,spread:75,origin:{y:.7},zIndex:99999})}catch(e){window.__hc&&__hc(e)}}

/* ---------- accesorios: se ganan aprendiendo, se ponen en el personaje ---------- */
const ACC=[
 {k:"gorro",n:"Gorro",r:"terminar 5 unidades",ok:()=>tot("done")>=5,at:"head",vb:"30 6 160 150",svg:'<path d="M50 76C48 20 172 20 170 76Z" fill="#F0625A"/><path d="M136 34C160 44 170 60 170 76H152C153 60 148 46 136 34Z" fill="#D9493F"/><ellipse cx="80" cy="46" rx="13" ry="6" fill="#FFFDF8" opacity=".35" transform="rotate(-28 80 46)"/><rect x="46" y="62" width="128" height="20" rx="10" fill="#FF8C82"/><path d="M58 65v14M70 64v16M82 64v16M94 64v16M106 64v16M118 64v16M130 64v16M142 64v16M154 64v16M164 65v14" stroke="#F0625A" stroke-width="3" stroke-linecap="round"/><path d="M50 76Q110 88 170 76V72Q110 84 50 72Z" fill="#E5574D" opacity=".6"/><circle cx="110" cy="27" r="13" fill="#FFFDF8"/><circle cx="114" cy="31" r="8.5" fill="#ECE4DC"/><circle cx="105" cy="22" r="3.5" fill="#FFFDF8"/>'},
 {k:"bufanda",n:"Bufanda",r:"llevar 7 días de racha",ok:()=>(S.streak|0)>=7,at:"neck",vb:"40 70 140 140",svg:'<path d="M74 142Q110 160 146 142L148 158Q110 176 72 158Z" fill="#2E9E6A"/><path d="M86 149l-2 15M100 153l-1 15M114 153l1 15M128 150l2 15" stroke="#5CC08E" stroke-width="5"/><path d="M72 154Q110 172 148 154L148 158Q110 176 72 158Z" fill="#23845A"/><path d="M122 158L130 194L114 196L110 162Z" fill="#2E9E6A"/><path d="M124 166L118 168M126 176L117 178" stroke="#5CC08E" stroke-width="4"/><path d="M116 194l1 7M121 193l1 7M126 192l1 7" stroke="#23845A" stroke-width="3" stroke-linecap="round"/>'},
 {k:"lentes",n:"Lentes",r:"dominar 10 cosas de tu libreta",ok:()=>(S.m48|0)>=10,at:"head",vb:"30 20 160 150",svg:'<g fill="#FFFDF8" fill-opacity=".18" stroke="#3B2A20" stroke-width="4.5"><circle cx="90" cy="100" r="19"/><circle cx="130" cy="100" r="19"/></g><path d="M108 97q2-4 4 0M71 96l-14-4M149 96l14-4" stroke="#3B2A20" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M78 92q4-6 10-7M118 92q4-6 10-7" stroke="#FFFDF8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>'},
 {k:"audifonos",n:"Audífonos",r:"jugar 20 partidas",ok:()=>(S.gp48|0)>=20,at:"head",vb:"26 14 168 150",svg:'<path d="M50 100Q50 30 110 30Q170 30 170 100" fill="none" stroke="#6A4FF0" stroke-width="10" stroke-linecap="round"/><path d="M58 76Q66 38 110 36" fill="none" stroke="#A694FF" stroke-width="3.5" stroke-linecap="round"/><rect x="36" y="84" width="24" height="38" rx="12" fill="#7B61FF"/><rect x="38" y="90" width="9" height="28" rx="4.5" fill="#5B42D8"/><rect x="160" y="84" width="24" height="38" rx="12" fill="#7B61FF"/><rect x="173" y="90" width="9" height="28" rx="4.5" fill="#5B42D8"/><ellipse cx="46" cy="92" rx="4" ry="2.5" fill="#FFFDF8" opacity=".5"/><ellipse cx="170" cy="92" rx="4" ry="2.5" fill="#FFFDF8" opacity=".5"/>'},
 {k:"medalla",n:"Medalla",r:"aprobar el A1 de un idioma",ok:()=>Object.keys(HARF).some(l=>{const p=prog(l);let d=0;for(let i=0;i<STATIC[l];i++)if(p[i]&&p[i].done)d++;return d>=STATIC[l]||(S.cert&&S.cert[l]&&S.cert[l].A1)}),at:"bell",vb:"50 100 120 110",svg:'<path d="M98 146l8 18h8l-8-18Z" fill="#3D7BFF"/><path d="M122 146l-8 18h-8l8-18Z" fill="#E8453C"/><circle cx="110" cy="174" r="13" fill="#FFC83D"/><circle cx="110" cy="174" r="9" fill="#F2A91E"/><path d="M110 168l1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6z" fill="#FFF3C4"/><ellipse cx="104" cy="168" rx="3" ry="2" fill="#FFFDF8" opacity=".6"/>'},
 {k:"corona",n:"Corona",r:"llevar 30 días de racha",ok:()=>(S.streak|0)>=30,at:"head",vb:"30 0 160 150",svg:'<g transform="rotate(-8 110 44)"><path d="M78 60L82 28L97 44L110 18L123 44L138 28L142 60Z" fill="#FFC83D"/><path d="M123 44L138 28L142 60H128Z" fill="#F2A91E"/><rect x="77" y="52" width="66" height="11" rx="5" fill="#F2A91E"/><circle cx="82" cy="27" r="4.5" fill="#FFC83D"/><circle cx="110" cy="17" r="5" fill="#FFC83D"/><circle cx="138" cy="27" r="4.5" fill="#FFC83D"/><circle cx="110" cy="57" r="4" fill="#E8453C"/><circle cx="92" cy="57" r="3" fill="#3D7BFF"/><circle cx="128" cy="57" r="3" fill="#3D7BFF"/><path d="M88 52L90 36" stroke="#FFFDF8" stroke-width="3" stroke-linecap="round" opacity=".55"/></g>'}];
function giftCheck(){try{if(lesson||document.querySelector(".m52-gift,.m48-ask,.gm-ov,.ov48")||!S.comp48)return;
  if(!S.acc48s){S.acc48s=ACC.filter(a=>a.ok()&&eq().includes(a.k)).map(a=>a.k)}
  const a=ACC.find(x=>x.ok()&&!S.acc48s.includes(x.k));if(!a)return;S.acc48s.push(a.k);save();if(window.E60){E60.aviso("eq-"+a.k,SP().name+" se ganó: "+a.n,"Por "+a.r+".","Pónselo",["eq",a.k]);return}
  const m=SP(),d=document.createElement("div");d.className="m52-gift";
  d.innerHTML=`<div class="m52-gc"><div class="m52-burst"><svg viewBox="0 0 300 70" width="100%"><text x="150" y="52" text-anchor="middle" font-family="BRIC,sans-serif" font-weight="800" font-size="44" fill="#FFD43B" stroke="#1C2033" stroke-width="7" paint-order="stroke">¡Felicidades!</text></svg></div>
   <div class="m52-gm">${MZ_SPECIES.build(m,"#2E2430",{eq:[a.k]}).replace('<svg class="mz"','<svg class="mz" data-rx="ok" width="100%" height="100%"')}</div>
   <h3>${esc(m.name)} se ganó: ${a.n}</h3><p>Por ${a.r}. ¿Se lo pones?</p>
   <div class="row"><button class="btn sec" data-h48="giftno" data-k="${a.k}">Ahora no</button><button class="btn" data-h48="gifton" data-k="${a.k}">Pónselo</button></div></div>`;
  document.body.appendChild(d);const sv=d.querySelector(".m52-gm svg");if(sv)sv.dataset.rxt=performance.now();try{(window.H50&&H50.play)?H50.play("combo"):sfx("ok")}catch(_){window.__hc&&__hc(_)}}catch(e){console.warn("gift",e)}}
function tot(k){let n=0;for(const l in HARF){const p=prog(l);for(const i in p)if(p[i]&&p[i].done)n++}return n}
const eq=()=>S.eq48=S.eq48||[];
function equip(k,force){const on=eq(),i=on.indexOf(k);if(i>=0){if(!force)on.splice(i,1)}else{const at=(ACC.find(x=>x.k===k)||{}).at;ACC.filter(x=>x.at===at&&at!=="head").forEach(x=>{const j=on.indexOf(x.k);if(j>=0)on.splice(j,1)});if(["gorro","corona","audifonos"].includes(k))["gorro","corona","audifonos"].forEach(x=>{const j=on.indexOf(x);if(j>=0)on.splice(j,1)});on.push(k)}save()}
const GIFT=`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="10" y="26" width="44" height="30" rx="5" fill="#FF8FB1"/><rect x="10" y="26" width="44" height="8" fill="#F06A90"/><rect x="7" y="19" width="50" height="12" rx="5" fill="#FFA8C4"/><rect x="28" y="19" width="8" height="37" fill="#FFD43B"/><path d="M32 19C24 6 12 12 20 19ZM32 19C40 6 52 12 44 19Z" fill="#FFD43B"/><path d="M32 19c-6-7-11-6-11-3" stroke="#F2A91E" stroke-width="2" fill="none"/><text x="32" y="50" text-anchor="middle" font-family="BRIC,sans-serif" font-weight="800" font-size="13" fill="#FFFDF8">?</text></svg>`;
function accThumb(a){return MZ_SPECIES.build(SP(),"#2E2430",{eq:[a.k]}).replace(/<svg class="mz"[^>]*viewBox="[^"]*"/,m=>m.replace(/viewBox="[^"]*"/,`viewBox="${a.vb}"`)).replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')}
if(MZ_SPECIES&&MZ_SPECIES.build&&!MZ_SPECIES._acc){const _b=MZ_SPECIES.build;MZ_SPECIES._acc=1;MZ_SPECIES.build=function(sp,c,opt){let s=_b.apply(this,arguments);try{
  const on=(opt&&opt.eq)||eq();if(!on.length)return s;const A=ACC.filter(a=>on.includes(a.k)&&a.ok());
  const hd=A.filter(a=>a.at==="head").map(a=>a.svg).join(""),nk=A.filter(a=>a.at==="neck").map(a=>a.svg).join(""),bl=A.filter(a=>a.at==="bell").map(a=>a.svg).join("");
  if(hd)s=s.replace('<path class="mz-sweat"',hd+'<path class="mz-sweat"');
  if(nk||bl)s=s.replace('<g class="mz-collar"><g class="mz-bell"></g></g>',`<g class="mz-collar">${nk}<g class="mz-bell">${bl}</g></g>`)}catch(e){window.__hc&&__hc(e)}return s}}
const lvl=()=>{const x=S.xp|0;let n=1,need=60,acc=0;while(x>=acc+need){acc+=need;n++;need=Math.round(need*1.25)}return {n,cur:x-acc,need}};
function body(extra){return MZ_SPECIES.build(SP(),"#2E2430",extra).replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')}

/* ---------- 1 · elegir compañero (una vez para todos los idiomas) ---------- */
function pickCard(){return `<div class="m48-pick"><b class="m48-k">Nuevo</b><h3>Elige a tu compañero para todo el curso</h3><p>Te acompaña en los 5 idiomas: te explica tus errores, guarda lo que te cuesta y crece contigo.</p>
  <div class="m48-pg">${MZ_SPECIES.list.map((m,i)=>`<button class="m48-po ${i===av()?"on":""}" data-h48="pick" data-i="${i}"><span class="m48-pb">${MZ_SPECIES.build(m,"#2E2430",{eq:[]}).replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')}</span><b>${m.name}</b><small>${PERS[i]}</small></button>`).join("")}</div></div>`}
function setPick(i){S.profile=S.profile||{};S.profile.av=i;S.comp48=1;save();try{if(typeof PROF!=="undefined"&&PROF.cloud&&typeof profPush==="function")profPush()}catch(e){window.__hc&&__hc(e)}try{sfx("ok")}catch(e){window.__hc&&__hc(e)}render()}
/* tarjetas del perfil: nombre y forma de ser */
function decorProfile(){const g=document.querySelector("#profov .avgrid");if(!g||g.dataset.m48)return;g.dataset.m48=1;g.classList.add("m48-avg");
  g.querySelectorAll(".avopt").forEach((b,i)=>{const m=MZ_SPECIES.list[i];if(!m)return;b.insertAdjacentHTML("beforeend",`<b>${m.name}</b><small>${PERS[i]}</small>`)});
  const ps=document.querySelectorAll("#profov .pfl");if(ps.length>1){ps[1].textContent="Elige a tu compañero (te acompaña en todos los idiomas)"}}

/* ---------- 2 · inicio «Misión del día» ---------- */
const GAMES=new Proxy([],{get(t,k){const a=S.lang==="tr"?[["rain","Lluvia de palabras"],["e11suf","Cadena de sufijos"],["rain","Lluvia de palabras"],["e11bomb","Bomba de respuesta rápida"]]:[["rain","Lluvia de palabras"],["e11bomb","Bomba de respuesta rápida"],["rain","Lluvia de palabras"],["e11tren","Ordena el tren"]];const v=a[k];return typeof v==="function"?v.bind(a):v}});
function tasks(l){const t=today(),du=doneUnits(l),U=HARF[l].units,ui=curUnit(l),u=U[ui],p=prog(l);
  const unitToday=Object.values(p).some(x=>x&&x.at&&dayStr(new Date(x.at))===t);
  const g=GAMES[(new Date().getDate()+ui)%GAMES.length];
  const T=[];
  if(du.length)T.push({k:"daily",ic:"rep",col:"var(--lime)",t:"Repaso de hoy",s:"Unos 12 ejercicios · 5 min",done:S.daily&&S.daily[l]===t,xp:20});
  let ut=u.t;if(unitToday){const k=Object.keys(p).filter(i=>p[i]&&p[i].at&&dayStr(new Date(p[i].at))===t).sort((a,b)=>p[b].at-p[a].at)[0];if(k!=null&&U[k])ut=U[k].t}
  T.push({k:"unit",ic:"book",col:"var(--pop)",t:ut,s:`Unidad ${ui+1} · ${u.lvd||u.lvl||((typeof lvlOf==="function")?lvlOf(l,ui):"A1")} · 7 min`,done:unitToday,xp:30,u,ui});
  T.push({k:"game",ic:"game",col:"var(--pink)",t:g[1],s:"Con las palabras que ya viste · 3 min",done:S.g48day&&S.g48day[l]===t,xp:10,g:g[0]});
  return T}
window.H48T=tasks;
function homeHTML(old){const l=S.lang,T=tasks(l),ui=curUnit(l),u=HARF[l].units[ui];
  const nDone=T.filter(x=>x.done).length,cur=T.findIndex(x=>!x.done),allDone=cur<0,gift=S.gift48&&S.gift48[l]===today();
  const lib=libItems(l).length;const lv=lvl();
  const greet=old.greet?old.greet.outerHTML:"";
  const ck=cur<0?"":T[cur].k;const line=allDone?(gift?`Listo por hoy. Si quieres más, seguimos con «${esc(u.t)}».`:"Listo por hoy. Te toca una frase de la calle."):ck==="daily"?`Primero repasamos lo de ayer y luego vamos por «${esc(u.t)}».`:ck==="unit"?`Ahora sí: «${esc(u.t)}». ${esc(u.goal||"")}`:`Último paso: una partida de ${T[cur].t.toLowerCase()} con lo que aprendiste.`;
  const words=(u.v||[]).filter(w=>w&&w[0]&&!/\s/.test(w[0])||u.read).slice(0,3);
  const task=(x,i)=>{const isCur=i===cur||i===-1;
    if(x.done)return `<div class="m48-t done"><span class="m48-ck">${ic("chk",16)}</span><b>${esc(x.t)}</b><small>+${x.xp} XP</small></div>`;
    if(isCur)return `<div class="m48-t now"><div class="m48-th"><span class="m48-ti" style="background:${x.col}">${ic(x.ic,24)}</span><span class="m48-tt"><small>${esc(x.s)}</small><b>${esc(x.t)}</b></span></div>
      ${x.k==="unit"&&words.length?`<div class="m48-w">${words.map(w=>`<button class="m48-wd" data-say="${esc(w[0])}"><b>${W(w[0])}</b><small>${esc(String(w[2]||"").split(/[;(]/)[0])}</small></button>`).join("")}</div>`:""}
      ${x.k==="unit"&&old.btn?old.btn.replace(/class="btn[^"]*"/,'class="btn wide m48-go"'):`<button class="btn wide m48-go" ${x.k==="daily"?'data-lr="daily"':x.k==="ear"?'data-mp="start"':`data-gm="play" data-g="${x.g}"`}>${x.k==="daily"?"Empezar el repaso":x.k==="ear"?"Entrenar":"Jugar"}</button>`}</div>`;
    return `<button class="m48-t next" ${x.k==="game"?`data-gm="play" data-g="${x.g}"`:x.k==="daily"?'data-lr="daily"':""}><span class="m48-ti sm" style="background:${x.col}">${ic(x.ic,20)}</span><span class="m48-tt"><b>${esc(x.t)}</b><small>${i>cur?"Después de lo anterior":esc(x.s)}</small></span>${ic("lock",18)}</button>`};
  return `<div class="m48">
   ${!S.comp48?pickCard():""}
   <section class="m48-hero" style="--hc:${LCOL[l]}"><div class="m48-pat" aria-hidden="true">${esc(((HARF[l].units[0].v||[]).map(w=>w[0]).join("")+"").replace(/\s/g,"").slice(0,80).repeat(3))}</div>
     ${greet}<h1 class="m48-h1">${allDone?"Misión cumplida":`<small>Hoy aprendes</small>${esc(u.t)}`}</h1>
     <div class="m48-bub"><b>${esc(NM())}</b>${line}</div>
     <button class="m48-mz" data-h48="comp" aria-label="Tu compañero">${body()}<span class="m48-lv">Nv ${lv.n}</span></button></section>
   <div class="m48-prog"><span><b class="m48-k">${allDone?"Misión del día lista":"Misión del día · "+T.filter(x=>!x.done).reduce((a,x)=>a+(x.k==="unit"?7:x.k==="daily"?5:3),0)+" min"}</b><span class="m48-seg">${T.map(x=>`<i class="${x.done?"ok":""}"></i>`).join("")}</span></span>
     <button class="m48-gift ${allDone&&!gift?"ready":""} ${gift?"open":""}" data-h48="gift" aria-label="Regalo">${ic(gift?"star":"gift",26,gift)}</button></div>
   ${allDone?`<div class="m48-sec"><h3>Sigue aprendiendo</h3></div><div class="m48-ts">${task({k:"unit",ic:"book",col:"var(--pop)",t:u.t,s:`Unidad ${ui+1} · 7 min`,xp:30},-1).replace('class="m48-t next"','class="m48-t now"')}</div>`:""}
   <div class="m48-ts">${T.map(task).join("")}</div>
   ${old.wod?`<div class="m48-sec"><h3>Palabra del día</h3></div>${old.wod}`:""}
   ${old.more?`<details class="m48-more"><summary>Más estadísticas</summary>${old.more}</details>`:""}
   <button class="h46-rem" data-h46="rem">${S.remind?`Recordatorio diario: ${esc(S.remind.t)} · cambiar`:"Ponte un recordatorio diario ›"}</button>
  </div>`}
function home(){const root=document.querySelector("#view .hm");if(!root||root.dataset.m48)return;
  const q=s=>root.querySelector(s);const hb=q(".hm-hero button.btn")||q(".hm-hero button");
  const old={greet:q(".hm-greet"),btn:hb?hb.outerHTML:"",wod:q(".wod")?q(".wod").outerHTML:"",place:(document.querySelector('.lr-cards [data-lr="place"]')||{}).outerHTML||"",
    more:[q(".hm-grid")].filter(Boolean).map(e=>e.outerHTML).join("")};
  const slot=q(".hm-mzslot");
  root.innerHTML=homeHTML(old);root.dataset.m48=1;root.classList.add("m48root");
  document.querySelectorAll(".lr-cards,.gm-entry").forEach(e=>{if(!root.contains(e))e.remove()});
  if(slot){slot.classList.add("m48-slot");root.querySelector(".m48-hero").appendChild(slot)}}

/* ---------- 3 · te explica tus errores ---------- */
const TIP={tr:"En turco el verbo va al final de la frase.",ar:"En árabe el adjetivo va después del sustantivo y la frase se lee de derecha a izquierda.",zh:"En chino el tiempo y el lugar van antes del verbo.",en:"En inglés el adjetivo va antes del sustantivo y casi siempre hay sujeto.",fr:"En francés el adjetivo casi siempre va después del sustantivo y concuerda en género y número."};
const deacc=s=>String(s||"").normalize("NFD").replace(/[̀-ًͯ-ْٰ]/g,"").replace(/ı/g,"i").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");
function coachTip(){const s=lesson.steps[lesson.i],a=lesson.ans,u=LU(),l=S.lang;if(!a||a.ok)return "";
  try{
   if(s.k==="check"){const q=u.g[s.gi].q[s.qi];return q.why?`${esc(q.why)} La correcta es <b>${esc(q.o[q.a])}</b>.`:`La correcta es <b>${esc(q.o[q.a])}</b>.`}
   if(s.k==="mc"&&a.pick!=null&&u.v[a.pick]&&u.v[s.vi]){const c=u.v[s.vi],w=u.v[a.pick];return `Elegiste <b>${W(w[0])}</b>, que es «${esc(w[2]||"")}». La buena es <b>${W(c[0])}</b> = «${esc(c[2]||"")}».`}
   if((s.k==="type"||s.k==="typeS"||s.k==="spell")&&a.val!=null){const want=s.k==="typeS"?u.s[s.si][0]:(u.v[s.vi]||[""])[0],got=a.val;
     if(deacc(got)===deacc(want)){if(l==="tr"&&/[ıİiI]/.test(want+got))return `Casi perfecto: fíjate en la <b>ı</b> (sin punto) y la <b>i</b> (con punto). Son letras distintas en turco.`;return `Casi perfecto: solo te faltó un acento o una letra especial. Compara: <b>${W(want)}</b>.`}
     return `Se escribe <b>${W(want)}</b>. Tip: dila en voz alta mientras la escribes; se queda mejor.`}
   if(s.k==="order"||s.k==="listen"){return `El orden es: <b>${W(u.s[s.si][0])}</b>. ${TIP[l]||""}`}
   if(s.k==="sceneq"){const z=u.d.l[s.li];return z?`En el diálogo, <b>${W(z[1])}</b> quiere decir «${esc(z[3]||"")}».`:""}
   if(s.k==="tone"){return "Escucha otra vez cómo sube o baja la voz: en chino el tono cambia el significado."}
  }catch(e){window.__hc&&__hc(e)}return ""}
function coach(){document.body.classList.toggle('m48-coaching',!!document.querySelector('.m48-co'));if(tab!=="path"||!lesson||!lesson.ans||lesson.ans.ok)return;const d=document.querySelector(".dock.fb.no .dockin");if(!d||d.querySelector(".m48-co"))return;
  const tip=coachTip();if(!tip)return;document.body.classList.add('m48-coaching');const why=d.querySelector(".why");if(why)why.remove();const fa=d.querySelector(".fbav");if(fa)fa.remove();
  const h=d.querySelector(".fbh");(h||d).insertAdjacentHTML("afterend",`<div class="m48-co"><span class="m48-cf">${charSVG(av())}</span><div class="m48-cb"><b>${esc(NM())}</b>${tip}</div></div>`)}

/* ---------- 4 · libreta: lo que te cuesta ---------- */
const E=()=>{S.e48=S.e48||{};return S.e48[S.lang]=S.e48[S.lang]||{}};
function keyOf(s,u){try{if(s.key)return s.key;if((s.k==="mc"||s.k==="type"||s.k==="spell")&&u.v[s.vi])return u.v[s.vi][0];if(s.k==="check")return "g:"+gKey(u.g[s.gi].q[s.qi]);if((s.k==="order"||s.k==="listen"||s.k==="typeS")&&u.s[s.si])return "s:"+u.s[s.si][0]}catch(e){window.__hc&&__hc(e)}return null}
if(typeof answer==="function"){const _a=answer;answer=function(ok,extra){let k=null;try{if(lesson&&!lesson.exam){const s=lesson.steps[lesson.i];k=keyOf(s,LU())}}catch(e){window.__hc&&__hc(e)}
  const r=_a.apply(this,arguments);
  try{if(k&&pedResolve(S.lang,k)){const e=E();if(!ok){const x=e[k]||{n:0,ok:0};x.n++;x.ok=0;x.t=Date.now();e[k]=x}
    else if(e[k]){e[k].ok++;if(e[k].ok>=3){delete e[k];S.m48=(S.m48|0)+1;try{toast(`${NM()}: ¡ya dominas algo de tu libreta!`)}catch(_){window.__hc&&__hc(_)}}}save()}}catch(e){window.__hc&&__hc(e)}return r}}
function libItems(l){const e=(S.e48||{})[l]||{};return Object.keys(e).filter(k=>pedResolve(l,k)).sort((a,b)=>e[b].n-e[a].n)}
function libLabel(l,k){const r=pedResolve(l,k),U=HARF[l].units,u=U[r.ui];if(r.t==="w"){const w=u.v[r.vi];return [w[0],w[2]]}if(r.t==="s"){const s=u.s[r.si];return [s[0],s[2]||s[1]]}if(r.t==="g"){const q=u.g[r.gi].q[r.qi];return [q.o[q.a],q.q]}if(r.t==="d"){const z=u.d.l[r.li];return [z[1],z[3]]}return [k,""]}
function libScreen(){const l=S.lang,K=libItems(l),e=E();
  overlay(head("Tu libreta")+`<div class="gm-b"><div class="m48-lh"><div><b class="m48-k">La libreta de ${esc(NM())}</b><h2>Lo que te está costando</h2><p>Cada error se anota aquí. Sale de la libreta cuando lo aciertas 3 veces seguidas.</p></div><span class="m48-lb">${body()}</span></div>
   ${K.length?`<div class="m48-ll">${K.slice(0,12).map(k=>{const [t,es]=libLabel(l,k),x=e[k];return `<div class="m48-li2"><button class="m48-sp" data-say="${esc(t)}" aria-label="Escuchar">${SPKs}</button><span><b>${W(t)}</b><small>${esc(es||"")}</small></span><em>${x.n} ${x.n===1?"error":"errores"}${x.ok?` · ${x.ok}/3`:""}</em></div>`}).join("")}</div>
     <button class="btn wide" data-h48="libgo">Practicar ${Math.min(8,K.length)} ahora</button>`
   :`<p class="gm-ok">Tu libreta está vacía. Cuando falles algo, ${esc(NM())} lo anota para repasarlo contigo.</p>`}
   <p class="gm-tip">Has dominado ${S.m48|0} ${(S.m48|0)===1?"cosa":"cosas"} de tu libreta.</p></div>`)}
H.libGo=()=>libGo();
function libGo(){const K=libItems(S.lang).slice(0,8);const les=pedSession(K,"review");if(!les){toast("No hay suficiente para practicar.");return}closeOv();stopAuto();lesson=les;tab="path";window.scrollTo(0,0);render();try{autoAudio()}catch(e){window.__hc&&__hc(e)}}

/* ---------- 5 · charla del día ---------- */
function chatUnits(){const l=S.lang,U=HARF[l].units,du=doneUnits(l);let c=du.filter(i=>!U[i].read&&U[i].d&&U[i].d.l&&U[i].d.l.length>=4);if(!c.length){const i=U.findIndex(u=>!u.read&&u.d&&u.d.l&&u.d.l.length>=4);if(i>=0)c=[i]}return c}
function chatStart(){const C=chatUnits();if(!C.length){toast("Termina una unidad para charlar.");return}const ui=C[Math.floor(Math.random()*C.length)],u=HARF[S.lang].units[ui],L=u.d.l.slice(0,8);
  const who=[...new Set(L.map(z=>z[0]))],me=L[1]?L[1][0]:who[1]||who[0];
  const pool=[];HARF[S.lang].units.forEach(x=>{if(x!==u&&x.d&&x.d.l)x.d.l.forEach(z=>pool.push(z))});
  H.ch={u,L,me,i:0,ok:0,tries:0,pool,log:[]};chatStep()}
function chatStep(){const C=H.ch;if(!C)return;
  while(C.i<C.L.length&&C.L[C.i][0]!==C.me){C.log.push({who:"it",z:C.L[C.i]});if(C.i===0||C.log.length===1)setTimeout(()=>{},0);C.i++}
  const z=C.L[C.i];const it=C.log.filter(x=>x.who==="it").slice(-1)[0];if(it&&!it.played){it.played=1;setTimeout(()=>speak(it.z[1]),250)}
  if(!z){const pct=C.tries?Math.round(C.ok/C.tries*100):100;try{addXP(8);sfx(pct>=70?"win":"part");if(pct===100)party()}catch(e){window.__hc&&__hc(e)}
    overlay(head("Charla con "+esc(NM()))+`<div class="gm-b"><div class="gm-res"><span class="m48-rb">${body()}</span><span class="gm-big">${C.ok}/${C.tries}</span><b>${pct===100?"¡Conversación perfecta!":pct>=60?"Bien platicado.":"Vamos de nuevo, sin prisa."}</b><span>Hablaste de: ${esc(C.u.t)}.</span></div>
     <div class="gm-rb"><button class="btn" data-h48="chat">Otra charla</button><button class="btn sec" data-h48="x">Terminar</button></div></div>`);return}
  if(!C.opts){const ds=[];const p=C.pool.filter(x=>x[1]!==z[1]);while(ds.length<2&&p.length){const r=p.splice(Math.floor(Math.random()*p.length),1)[0];if(!ds.some(d=>d[1]===r[1]))ds.push(r)}C.opts=shuffle([z,...ds])}
  const sr=window.H37&&H37.SRC;
  overlay(head("Charla con "+esc(NM()))+`<p class="rp-set">${esc(NM())} hace de <b>${esc(C.L.find(x=>x[0]!==C.me)[0])}</b>. ${esc(C.u.d.set||"")}</p>
   <div class="rp-chat">${C.log.map(x=>x.who==="it"?`<div class="m48-msg"><span class="m48-mf">${charSVG(av())}</span><div class="rp-b"><p class="${S.lang}" lang="${S.lang}"${dirA(S.lang)}>${esc(x.z[1])}</p>${romOn()&&x.z[2]?`<i>${esc(x.z[2])}</i>`:""}<em>${esc(x.z[3]||"")}</em><button class="rp-pl" data-say="${esc(x.z[1])}" aria-label="Escuchar">${SPKs}</button></div></div>`:`<div class="rp-b me"><p class="${S.lang}" lang="${S.lang}"${dirA(S.lang)}>${esc(x.z[1])}</p><em>${esc(x.z[3]||"")}</em></div>`).join("")}</div>
   <p class="m48-ask">Tú contestas: <b>«${esc(z[3]||"")}»</b></p>
   <div class="m48-opts">${C.opts.map((o,k)=>`<button class="m48-op ${C.bad===k?"bad":""}" data-h48="chop" data-k="${k}" ${C.bad===k?"disabled":""}><span class="${S.lang}" lang="${S.lang}"${dirA(S.lang)}>${esc(o[1])}</span></button>`).join("")}</div>
   ${sr?`<button class="btn sec wide m48-mic" data-h48="chmic">${ic("mic",20)} Decirlo en voz alta</button>`:""}`);
  const c=ov.querySelector(".rp-chat");if(c)c.scrollTop=c.scrollHeight}
function chatPick(k){const C=H.ch;if(!C||!C.opts||!C.opts[k])return;/* segundo toque mientras llega la siguiente línea: antes tronaba y bajaba la calificación */const z=C.L[C.i],o=C.opts[k];C.tries++;
  if(o[1]===z[1]){C.ok++;try{sfx("ok")}catch(e){window.__hc&&__hc(e)}C.log.push({who:"me",z});C.i++;C.opts=null;C.bad=null;speak(z[1]);setTimeout(chatStep,350)}
  else{try{sfx("no")}catch(e){window.__hc&&__hc(e)}C.bad=k;chatStep()}}
function chatMic(){const C=H.ch,z=C.L[C.i];const b=ov.querySelector(".m48-mic");if(b)b.textContent="Te escucho…";
  H37.listen(S.lang,z[1],ev=>{if(!H.ch)return;if(ev.interim!=null){if(b)b.textContent=ev.interim;return}if(ev.start)return;
    if(ev.final&&ev.final.score>=.6){C.tries++;C.ok++;try{sfx("ok")}catch(e){window.__hc&&__hc(e)}C.log.push({who:"me",z});C.i++;C.opts=null;C.bad=null;chatStep()}
    else{if(b)b.textContent=ev.err?"No te oí. Intenta otra vez.":"Casi. Intenta otra vez o toca la respuesta."}})}

/* ---------- 6 · historia de la unidad: tu compañero es el protagonista ---------- */
function stStart(want){const l=S.lang,U=HARF[l].units,ui=want!=null&&U[want]?want:curUnit(l);let i=ui;if(!(U[i].d&&U[i].d.l&&U[i].d.l.length>=4)){const du=doneUnits(l).filter(k=>U[k].d&&U[k].d.l&&U[k].d.l.length>=4);i=du.length?du[du.length-1]:U.findIndex(u=>u.d&&u.d.l&&u.d.l.length>=4)}
  const u=U[i];if(!u){toast("Aún no hay historia.");return}const L=u.d.l;const hero=L[1]?L[1][0]:L[0][0];
  H.st={u,ui:i,L,hero,p:0,show:!S.lf,q:null,qs:null};stPage()}
const nmOf=w=>w; /* cada quien con su nombre: el compañero narra, no actúa de Ana */
function stPage(){const T=H.st,L=T.L,u=T.u;
  if(T.p>=L.length){if(!T.qs){const idx=shuffle(L.map((z,i)=>i)).slice(0,2);T.qs=idx.map(i=>{const z=L[i],o=[z,...shuffle(L.filter((y,j)=>j!==i)).slice(0,2)];return {z,o:shuffle(o)}});T.qi=0;T.ok=0}
    const q=T.qs[T.qi];if(!q){try{addXP(10);sfx("win");if(T.ok===T.qs.length)party()}catch(e){window.__hc&&__hc(e)}
      overlay(head("Historia")+`<div class="gm-b"><div class="gm-res"><span class="m48-rb">${body()}</span><span class="gm-big">${T.ok}/${T.qs.length}</span><b>${T.ok===T.qs.length?"¡Entendiste toda la historia!":"Léela otra vez y verás que sale."}</b><span>${esc(NM())} en «${esc(u.t)}»</span></div><div class="gm-rb"><button class="btn" data-h48="story">Leer otra vez</button><button class="btn sec" data-h48="x">Terminar</button></div></div>`);return}
    overlay(head("¿Qué entendiste?")+`<div class="gm-b"><p class="m48-ask">¿Qué quiere decir esto?</p><div class="m48-qz"><b>${W(q.z[1])}</b><button class="rp-pl" data-say="${esc(q.z[1])}">${SPKs}</button></div>
      <div class="m48-opts">${q.o.map((o,k)=>`<button class="m48-op ${T.bad===k?"bad":""}" data-h48="stq" data-k="${k}">${esc(o[3]||"")}</button>`).join("")}</div></div>`);return}
  const z=L[T.p],me=z[0]!==L[0][0];
  overlay(`<div class="gm-h"><b class="gm-tt sm">${esc(NM())} · ${esc(u.t)}</b><button class="gm-x" data-h48="x" aria-label="Cerrar">${XIc}</button></div>
   <div class="m48-scene" style="--hc:${LCOL[S.lang]}"><img src="img/u/${typeof u3dName==="function"?u3dName(S.lang,T.ui,u):"star"}.webp" alt="" class="m48-sci">
    <span class="m48-scm ${me?"r":"l"}">${`<svg class="m48-other${me?" b":""}" viewBox="0 0 120 150"><path d="M14 150C14 104 34 88 60 88S106 104 106 150Z" fill="#FFFDF8" stroke="#1C2033" stroke-width="4"/><circle cx="60" cy="52" r="34" fill="#F2C9A0" stroke="#1C2033" stroke-width="4"/><path d="M26 50C26 22 94 18 94 50C84 34 40 34 26 50Z" fill="#3B2A20" stroke="#1C2033" stroke-width="4" stroke-linejoin="round"/><circle cx="48" cy="56" r="4" fill="#1C2033"/><circle cx="72" cy="56" r="4" fill="#1C2033"/><path d="M50 70q10 8 20 0" stroke="#1C2033" stroke-width="4" fill="none" stroke-linecap="round"/><text x="60" y="132" text-anchor="middle" font-family="var(--fh)" font-weight="800" font-size="26" fill="#1C2033">${esc((z[0]||"?").slice(0,1))}</text></svg>`}</span>
    <div class="m48-scb ${me?"r":"l"}"><small>${esc(nmOf(z[0]))}</small>${T.show?`<b>${W(z[1])}</b>${romOn()&&z[2]?`<i>${esc(z[2])}</i>`:""}`:`<button class="m48-rev" data-h48="strev">Escucha y toca para ver el texto</button>`}</div></div>
   <p class="m48-set">${T.p===0?esc(u.d.set||""):""}</p>
   ${T.show?`<p class="m48-es">${esc(z[3]||"")}</p>`:""}
   <div class="m48-dots">${L.map((x,i)=>`<i class="${i<=T.p?"on":""}"></i>`).join("")}</div>
   <div class="gm-rb"><button class="btn sec" data-say="${esc(z[1])}">${SPKs} Escuchar</button><button class="btn" data-h48="stnext">${T.p===L.length-1?"Preguntas":"Siguiente"}</button></div>`);
  setTimeout(()=>speak(z[1]),250)}

/* ---------- 7 · crece contigo ---------- */
function compScreen(){const lv=lvl(),on=eq();
  overlay(head(esc(NM()))+`<div class="gm-b"><div class="m48-cg"><span class="m48-cbig">${body()}</span></div>
   <div class="m48-xp"><span><b>Nivel ${lv.n}</b><small>${lv.cur} / ${lv.need} XP para el nivel ${lv.n+1}</small></span><i class="m48-bar"><i style="width:${Math.round(lv.cur/lv.need*100)}%;background:var(--yel)"></i></i></div>
   <div class="m48-sec"><h3>Lo que te ganaste aprendiendo</h3></div>
   <div class="m48-acc">${ACC.map(a=>{const ok=a.ok(),w=on.includes(a.k);return ok?`<button class="m48-ac ok ${w?"on":""}" data-h48="eq" data-k="${a.k}"><span class="m48-acs">${accThumb(a)}</span><b>${a.n}</b><small>${w?"Puesto · toca para quitar":"Toca para ponérselo"}</small></button>`:`<div class="m48-ac lock"><span class="m48-acs gift">${GIFT}</span><b>Sorpresa</b><small>Sigue aprendiendo</small></div>`}).join("")}</div>
   <div class="m48-sec"><h3>Cambiar de compañero</h3></div>
   <div class="m48-pg sm">${MZ_SPECIES.list.map((m,i)=>`<button class="m48-po ${i===av()?"on":""}" data-h48="pick" data-i="${i}"><span class="m48-pb">${MZ_SPECIES.build(m,"#2E2430",{eq:[]}).replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')}</span><b>${m.name}</b></button>`).join("")}</div></div>`)}

/* ---------- regalo del día ---------- */
function gift(){const l=S.lang,T=tasks(l);if(T.some(x=>!x.done)){toast(`${NM()}: termina las misiones de hoy y se abre el regalo.`);return}if(S.gift48&&S.gift48[l]===today()){toast("Ya abriste el regalo de hoy.");return}
  S.gift48=S.gift48||{};S.gift48[l]=today();try{addXP(30);sfx("win");party()}catch(e){window.__hc&&__hc(e)}save();render();toast("+30 XP · ¡misión cumplida!")}

/* ---------- registro de actividad para la misión ---------- */
window.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest('[data-gm="play"],[data-mp="start"]');if(!b)return;
  if(b.dataset.gm){S.g48day=S.g48day||{};S.g48day[S.lang]=today();S.gp48=(S.gp48|0)+1}else{S.e48day=S.e48day||{};S.e48day[S.lang]=today()}save()},true);

/* ---------- entre clases: la práctica llega sola al terminar cada parte ---------- */
function between(){if(tab!=="path"||!lesson||lesson.syn||lesson.exam||lesson.review||lesson.warm||lesson.place)return;const s=lesson.steps[lesson.i];if(!s||s.k!=="wrap"||document.querySelector(".m48-next")||(lesson.verdict&&lesson.verdict.pass===false))return;
  document.querySelectorAll(".gm-after").forEach(e=>e.remove());
  const ui=lesson.u,pt=lesson.part|0,u=HARF[S.lang].units[ui],nl=libItems(S.lang).length;const g=GAMES[(ui+pt)%GAMES.length];
  const A={game:{ic:"game",c:"var(--pink)",t:g[1],s:"Juega con las palabras que acabas de ver",a:`data-gm="play" data-g="${g[0]}"`},
   story:{ic:"story",c:"#C9B6FF",t:"Historia de la unidad",s:`${NM()} vive la conversación que acabas de aprender`,a:`data-h48="story" data-u="${ui}"`},
   chat:{ic:"chat",c:"var(--pink)",t:"Charla con "+NM(),s:"Contesta como en una conversación real",a:'data-h48="chat"'},
   rol:{ic:"mic",c:"var(--lime)",t:"Juego de rol",s:"Di en voz alta las frases de un personaje",a:'data-h46="rp"'},
   ear:{ic:"ear",c:"#BDE3FF",t:"Entrena el oído",s:"Sonidos que el español no tiene",a:'data-mp="start"'},
   lib:{ic:"note",c:"var(--yel)",t:"Tu libreta",s:`${nl} ${nl===1?"cosa que te ha costado":"cosas que te han costado"}`,a:'data-h48="lib"'}};
  const seq=u&&u.read?["ear","game","story"]:["game","story",ui%2?"rol":"chat"];let k=seq[Math.min(pt,seq.length-1)];if(nl>=4&&pt===1)k="lib";
  if(k==="story"&&!(u&&u.d&&u.d.l&&u.d.l.length>=4))k="game";const x=A[k];
  const box=document.querySelector(".lr-can")||document.querySelector(".stage");if(!box)return;
  box.insertAdjacentHTML(box.classList.contains("lr-can")?"afterend":"beforeend",`<div class="m48-next"><span class="m48-k">Entre clases · 3 min</span><div class="m48-nx"><span class="m48-cf">${charSVG(av())}</span><span class="m48-tt"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></div><button class="btn wide m48-go" ${x.a}>Seguir con ${esc(x.t.toLowerCase())}</button></div>`)}
function askPlace(){if(typeof needOnb==="function"&&needOnb())return;const l=S.lang;S.place48=S.place48||{};if(S.place48[l])return;if(doneUnits(l).length||Object.keys(prog(l)).length){S.place48[l]="auto";save();return}if(ov||document.getElementById("profov"))return;
  overlay(`<div class="gm-b m48-ask1"><span class="m48-rb" style="width:150px;margin:20px auto 0">${body()}</span><h2>¿Ya sabes algo de ${esc(HARF[l].name.toLowerCase())}?</h2><p>${esc(NM())} quiere saber desde dónde empezar.</p>
   <button class="btn wide" data-h48="pl0">No, empiezo desde cero</button><button class="btn sec wide" data-h48="pl1">Sí, quiero hacer el examen de ubicación</button><p class="gm-tip">Solo te lo pregunto una vez.</p></div>`)}
function mapBtn(){if(tab!=="lib"||document.querySelector(".m48-map"))return;const seg=document.querySelector("#view .seg");if(seg)seg.insertAdjacentHTML("beforebegin",`<button class="m48-map" data-h48="map">${ic("book",18)}<span><b>Mapa del curso</b><small>Todas las unidades de tu nivel</small></span>${ic("chev",18)}</button>`)}
function pracCards(){if(tab!=="lib"||typeof libTab!=="function"||libTab()!=="prac")return;const h=document.querySelector(".phome");if(!h||h.querySelector(".m48-pc"))return;
  h.insertAdjacentHTML("afterbegin",`<div class="m48-pc">${[["story","Historia de la unidad",`${NM()} te cuenta la conversación de tu unidad`,"#C9B6FF","story"],["chat","Charla con "+NM(),"Contesta como en una conversación real","var(--pink)","chat"],["note","Tu libreta",(n=>`${n} ${n===1?"cosa":"cosas"} por dominar`)(libItems(S.lang).length),"var(--yel)","lib"]].map(([i,t,d,c,a])=>`<button class="m48-c" data-h48="${a}" style="--c:${c}">${ic(i,20)}<span><b>${esc(t)}</b><small>${esc(d)}</small></span></button>`).join("")}</div>`)}

/* ---------- pintar ---------- */
const _r=render;render=function(){_r.apply(this,arguments);try{if(tab==="path"&&!lesson&&!(window.HM&&HM.map)){home();setTimeout(askPlace,300)}coach();between();decorProfile();mapBtn();pracCards();setTimeout(giftCheck,700)}catch(e){console.warn("v48",e)}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-h48]");if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.h48;
  if(a==="x")return closeOv();if(a==="pick"){setPick(+b.dataset.i);if(ov)compScreen();return}
  if(a==="pl0"){S.place48=S.place48||{};S.place48[S.lang]="no";save();return closeOv()}
  if(a==="pl1"){S.place48=S.place48||{};S.place48[S.lang]="exam";save();closeOv();try{H41.startPlacement()}catch(_){window.__hc&&__hc(_)}return}
  if(a==="map"){if(window.H54)return H54.open();goTab("path");if(window.HM){HM.map=true;render();window.scrollTo(0,0)}return}
  if(a==="gift")return (window.E21G?E21G():gift());if(a==="comp")return compScreen();
  if(a==="eq"){equip(b.dataset.k);try{sfx("tap")}catch(_){window.__hc&&__hc(_)}return compScreen()}
  if(a==="gifton"||a==="giftno"){const k=b.dataset.k;if(a==="gifton")equip(k,true);const g=document.querySelector(".m52-gift");if(g)g.remove();render();return}
  if(a==="lib")return libScreen();if(a==="libgo")return libGo();
  if(a==="chat")return chatStart();if(a==="chop"&&H.ch)return chatPick(+b.dataset.k);if(a==="chmic"&&H.ch)return chatMic();
  if(a==="story")return stStart(b.dataset.u!=null?+b.dataset.u:(H.st&&H.st.ui));if(a==="stnext"&&H.st){H.st.p++;H.st.show=!S.lf;return stPage()}if(a==="strev"&&H.st){H.st.show=true;return stPage()}
  if(a==="stq"&&H.st){const T=H.st,q=T.qs[T.qi];if(q.o[+b.dataset.k]===q.z){T.ok+=T.bad==null?1:0;T.qi++;T.bad=null;try{sfx("ok")}catch(_){window.__hc&&__hc(_)}}else{T.bad=+b.dataset.k;try{sfx("no")}catch(_){window.__hc&&__hc(_)}}return stPage()}
},true);
document.addEventListener("click",e=>{const b=e.target.closest(".m48 [data-say],.h48 [data-say]");if(!b)return;e.preventDefault();e.stopPropagation();speak(b.dataset.say)},true);
})();
