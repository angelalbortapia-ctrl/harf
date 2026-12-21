/* e31 · tienda y cuarto: ropero, más cosas por idioma, probar antes de comprar, caricias, gestos de reposo,
   postales por venir y lo comprado guardado en tu respaldo de Supabase. */
(function(){
if(window.E31||!window.E12)return;
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const RM=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(_){return false}};
const LG=()=>S.lang||"tr";
const K='stroke="#1C2033"';
/* ---------- dibujos nuevos (56×56, mismo trazo que los de la tienda) ---------- */
const wedges=(cx,cy,r,cols)=>{let o="";const n=cols.length;for(let i=0;i<n;i++){const a0=i/n*Math.PI*2-Math.PI/2,a1=(i+1)/n*Math.PI*2-Math.PI/2;
  o+=`<path d="M${cx} ${cy}L${(cx+r*Math.cos(a0)).toFixed(1)} ${(cy+r*Math.sin(a0)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)}Z" fill="${cols[i]}" ${K} stroke-width="1"/>`}return o};
const ART={
 glasses:`<g fill="#FFFFFF" fill-opacity=".35" stroke="currentColor" stroke-width="3"><circle cx="16" cy="28" r="9.5"/><circle cx="40" cy="28" r="9.5"/></g><path d="M25.5 27q2.5-3 5 0" stroke="currentColor" stroke-width="2.6" fill="none"/><path d="M12 24l3-2" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>`,
 vest:`<g fill="currentColor" ${K} stroke-width="2" stroke-linejoin="round"><path d="M10 12l11-3 6 20-5 19H12l-3-14z"/><path d="M46 12l-11-3-6 20 5 19h10l3-14z"/></g><g fill="#FCD34D" ${K} stroke-width="1"><circle cx="24" cy="33" r="1.7"/><circle cx="23" cy="40" r="1.7"/></g><path d="M14 20l5 6M42 20l-5 6" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>`,
 rug:`<rect x="4" y="21" width="48" height="14" rx="2" fill="currentColor" ${K} stroke-width="1.6"/><path d="M4 24h48M4 32h48" stroke="#FFFDF8" stroke-opacity=".6" stroke-width="1"/><g fill="#FDE68A" ${K} stroke-width=".9"><path d="M10 28l5-3.5 5 3.5-5 3.5z"/><path d="M23 28l5-3.5 5 3.5-5 3.5z"/><path d="M36 28l5-3.5 5 3.5-5 3.5z"/></g><path d="M4 22v12M2 23h2M2 26h2M2 29h2M2 32h2M52 22v12M52 23h2M52 26h2M52 29h2M52 32h2" stroke="#1C2033" stroke-width=".9"/>`,
 mlamp:`<path d="M28 0v16" ${K} stroke-width="1.6"/><circle cx="28" cy="33" r="20" fill="#FBBF24" opacity=".22"/><path d="M23 16h10l-1 4h-8z" fill="#B45309" ${K} stroke-width="1.4"/>${wedges(28,33,13,["#DC2626","#2563EB","#16A34A","#FBBF24","#DC2626","#2563EB","#16A34A","#FBBF24"])}<circle cx="28" cy="33" r="13" fill="none" ${K} stroke-width="2"/><circle cx="24" cy="29" r="2.6" fill="#FFFDF8" opacity=".75"/><path d="M26 46h4l-2 4z" fill="#B45309" ${K} stroke-width="1.2"/>`,
 shade:`<path d="M28 0v18" ${K} stroke-width="1.6"/><circle cx="28" cy="38" r="16" fill="#FDE68A" opacity=".3"/><path d="M15 36l6-16h14l6 16z" fill="currentColor" ${K} stroke-width="2" stroke-linejoin="round"/><ellipse cx="28" cy="39" rx="5" ry="3.4" fill="#FDE68A" ${K} stroke-width="1.6"/><path d="M19 30l3-7" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/>`,
 cat:`<path d="M38 46c8 0 12-6 10-12" fill="none" ${K} stroke-width="5" stroke-linecap="round"/><path d="M38 46c8 0 12-6 10-12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M15 50c-3-11 2-21 12-21s15 10 12 21z" fill="currentColor" ${K} stroke-width="2"/><path d="M17 12l3 9M37 12l-3 9" ${K}/><path d="M16 11l6 9h12l6-9-2 13H18z" fill="currentColor" ${K} stroke-width="2" stroke-linejoin="round"/><circle cx="28" cy="24" r="11" fill="currentColor" ${K} stroke-width="2"/><g fill="#1C2033"><ellipse cx="24" cy="23" rx="1.6" ry="2.2"/><ellipse cx="32" cy="23" rx="1.6" ry="2.2"/></g><path d="M27 27h2l-1 1.4z" fill="#F472B6"/><path d="M28 28.4q-2 2-4 .6M28 28.4q2 2 4 .6M17 26h5M17 28.5l5-1M39 26h-5M39 28.5l-5-1" stroke="#1C2033" stroke-width=".9" fill="none"/><path d="M22 36q6 3 12 0" stroke="#FFFDF8" stroke-opacity=".5" stroke-width="2" fill="none"/>`,
 panda:`<circle cx="18" cy="13" r="5" fill="#1C2033"/><circle cx="38" cy="13" r="5" fill="#1C2033"/><ellipse cx="28" cy="40" rx="15" ry="13" fill="#FFFDF8" ${K} stroke-width="2"/><ellipse cx="15" cy="38" rx="5" ry="8" fill="#1C2033" transform="rotate(20 15 38)"/><ellipse cx="41" cy="38" rx="5" ry="8" fill="#1C2033" transform="rotate(-20 41 38)"/><ellipse cx="20" cy="51" rx="6" ry="4" fill="#1C2033"/><ellipse cx="36" cy="51" rx="6" ry="4" fill="#1C2033"/><circle cx="28" cy="23" r="12" fill="#FFFDF8" ${K} stroke-width="2"/><ellipse cx="23" cy="23" rx="3.6" ry="4.6" fill="#1C2033" transform="rotate(-20 23 23)"/><ellipse cx="33" cy="23" rx="3.6" ry="4.6" fill="#1C2033" transform="rotate(20 33 23)"/><circle cx="23.6" cy="22.4" r="1.2" fill="#FFFDF8"/><circle cx="32.4" cy="22.4" r="1.2" fill="#FFFDF8"/><ellipse cx="28" cy="28" rx="2" ry="1.4" fill="#1C2033"/><g fill="#F9A8D4" opacity=".7"><ellipse cx="20" cy="29" rx="2.4" ry="1.4"/><ellipse cx="36" cy="29" rx="2.4" ry="1.4"/></g>`,
 teapot:`<path d="M12 44h32v4H12z" fill="#A16207" ${K} stroke-width="2"/><path d="M15 48l-2 7M41 48l2 7" ${K} stroke-width="2.4" stroke-linecap="round"/><path d="M38 28c5-1 7 3 5 8" fill="none" ${K} stroke-width="2.4"/><path d="M18 31l-8-6 2 8z" fill="currentColor" ${K} stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="28" cy="35" rx="12" ry="9" fill="currentColor" ${K} stroke-width="2"/><path d="M20 27c3-3 13-3 16 0z" fill="currentColor" ${K} stroke-width="1.8"/><circle cx="28" cy="23.5" r="2.2" fill="#FCD34D" ${K} stroke-width="1.4"/><path d="M21 34q7 4 14 0" stroke="#FFFDF8" stroke-opacity=".6" stroke-width="1.6" fill="none"/>`,
 dalla:`<path d="M12 46h32v4H12z" fill="#A16207" ${K} stroke-width="2"/><path d="M15 50l-2 5M41 50l2 5" ${K} stroke-width="2.4" stroke-linecap="round"/><path d="M34 22c6 0 7 4 6 10" fill="none" ${K} stroke-width="2.2"/><path d="M22 30L8 14l3-1 13 12z" fill="currentColor" ${K} stroke-width="1.6" stroke-linejoin="round"/><path d="M22 46c-6 0-7-8-2-12l2-6c0-4 1-6 6-6s6 2 6 6l2 6c5 4 4 12-2 12z" fill="currentColor" ${K} stroke-width="2" stroke-linejoin="round"/><path d="M24 22l4-8 4 8z" fill="currentColor" ${K} stroke-width="1.6" stroke-linejoin="round"/><path d="M21 36h14" stroke="#7C2D12" stroke-width="1.4"/>`,
 bamboo:`<path d="M16 44h24l-3 10H19z" fill="#2563EB" ${K} stroke-width="2"/><g ${K} stroke-width="1.6" fill="#65A30D"><rect x="20" y="6" width="5" height="38" rx="2"/><rect x="28" y="12" width="5" height="32" rx="2"/><rect x="35" y="18" width="4.5" height="26" rx="2"/></g><path d="M20 16h5M20 28h5M28 22h5M28 34h5M35 30h4.5" stroke="#1C2033" stroke-width="1.4"/><g fill="#16A34A" ${K} stroke-width="1.2"><path d="M25 14c6-4 10-3 12-1-5 0-8 1-12 1z"/><path d="M20 22c-6-3-10-2-12 0 5 1 8 1 12 0z"/><path d="M33 20c5-3 9-2 11 0-5 1-8 1-11 0z"/></g>`,
 douli:`<path d="M4 36L28 14l24 22c-8 4-40 4-48 0z" fill="#E9C46A" ${K} stroke-width="2" stroke-linejoin="round"/><path d="M28 14L16 37M28 14L28 39M28 14l12 23M28 14L8 34M28 14l20 20" stroke="#B7791F" stroke-width="1.2"/><circle cx="28" cy="14" r="2" fill="#B7791F" ${K} stroke-width="1.2"/>`};
Object.assign(E12.IC,ART);
/* id, tipo, dibujo, palabra, pronunciación, español, precio, color, lugar (e ojos · v pecho · r piso · l techo · p junto a ti · k rincón) */
const ADD={
 tr:[["gozluk","w","glasses","gözlük","göz-lük","lentes",16,"#1C2033","e"],["yelek","w","vest","yelek","ye-lék","chaleco",20,"#B91C1C","v"],
     ["kilim","d","rug","kilim","ki-lím","tapete tejido (kilim)",28,"#B4532A","r"],["mozaik","d","mlamp","mozaik lamba","mo-za-ík lam-bá","lámpara de mosaico",30,"","l"],
     ["kedi","d","cat","sokak kedisi","so-kák ke-di-sí","gato callejero",35,"#9CA3AF","p"],["caydanlik","d","teapot","çaydanlık","chai-dan-lık","tetera para té turco",22,"#DC2626","k"]],
 fr:[["lunettes","w","glasses","des lunettes","de lü-nét","unos lentes",16,"#7C2D12","e"],["gilet","w","vest","un gilet","an zhi-lé","un chaleco",20,"#1E3A8A","v"],
     ["tapis","d","rug","un tapis","an ta-pí","un tapete",28,"#7C3AED","r"],["lampe","d","shade","une lampe","ün lamp","una lámpara",30,"#0D9488","l"],
     ["chat","d","cat","un chat","an sha","un gato",35,"#1F2937","p"],["cafetiere","d","teapot","une cafetière","ün kaf-tiér","una cafetera",22,"#9CA3AF","k"]],
 en:[["glasses","w","glasses","glasses","glá-ses","lentes",16,"#1C2033","e"],["waistcoat","w","vest","a waistcoat","a uéist-kout","un chaleco",20,"#374151","v"],
     ["rug","d","rug","a rug","a rag","un tapete",28,"#1E40AF","r"],["lamp","d","shade","a lamp","a lamp","una lámpara",30,"#B91C1C","l"],
     ["cat","d","cat","a cat","a kat","un gato",35,"#F59E0B","p"],["teapot","d","teapot","a teapot","a tí-pot","una tetera",22,"#E5E7EB","k"]],
 ar:[["nazzara","w","glasses","نظارة","naẓẓāra","lentes",16,"#1C2033","e"],["sadiri","w","vest","صديري","ṣadīrī","chaleco",20,"#065F46","v"],
     ["sajjada","d","rug","سجادة","sajjāda","tapete",28,"#9F1239","r"],["qindil","d","mlamp","قنديل","qindīl","lámpara colgante",30,"","l"],
     ["qitta","d","cat","قطة","qiṭṭa","gata",35,"#D6A15B","p"],["dalla","d","dalla","دلة","dalla","cafetera árabe",22,"#C9A227","k"]],
 zh:[["yanjing","w","glasses","眼镜","yǎnjìng","lentes",16,"#1C2033","e"],["douli","w","douli","斗笠","dǒulì","sombrero de bambú",18,"","h"],
     ["majia","w","vest","马甲","mǎjiǎ","chaleco",20,"#B91C1C","v"],["ditan","d","rug","地毯","dìtǎn","tapete",28,"#B91C1C","r"],
     ["xiongmao","d","panda","熊猫","xióngmāo","peluche de panda",35,"","p"],["zhuzi","d","bamboo","竹子","zhúzi","bambú",22,"","k"]]};
for(const l in ADD){const L=E12.SHOP[l];if(!L)continue;for(const it of ADD[l])if(!L.some(x=>x[0]===it[0]))L.push(it)}

/* ---------- probar antes de comprar ---------- */
let TRY=null,tryT=null;
function item(l,id){return (E12.SHOP[l]||[]).find(x=>x[0]===id)}
function trying(l){if(!TRY||TRY.l!==l||Date.now()>TRY.until)return null;return item(l,TRY.id)||null}
function room(){return document.querySelector(".h60-room")}
function mzSvg(){return document.querySelector(".h60-room .h60-mz svg.mz")}
function react(k,d){const s=mzSvg();if(!s)return;s.dataset.rx=k;s.dataset.rxt=performance.now();if(d)s.dataset.rxd=d}
function bar(){const r=room();if(!r)return;let b=r.querySelector(".e31-tbar");const l=LG(),it=trying(l);
  if(!it){if(b)b.remove();r.querySelectorAll(".e31-trying").forEach(x=>x.classList.remove("e31-trying"));return}
  const n=E12.coins(l),miss=it[6]-n;
  const h=`<span class="e31-tt"><b>Probando: ${l==="ar"?`<bdi dir="rtl" lang="ar">${E(it[3])}</bdi>`:E(it[3])}</b><small>${E(it[5])}${miss>0?` · te faltan ${E(E12.money(l,miss))}`:""}</small></span><button type="button" class="e31-tb" data-e31buy="${E(it[0])}" ${miss>0?"disabled":""}>Comprar · ${E(E12.money(l,it[6]))}</button><button type="button" class="e31-tb e31-tq" data-e31untry="1" aria-label="Quitar lo que estás probando"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg></button>`;
  if(!b){b=document.createElement("div");b.className="e31-tbar";b.setAttribute("role","status");r.appendChild(b)}
  if(b._h!==h){b._h=h;b.innerHTML=h}
  r.querySelectorAll(`[data-e12obj="shop:${it[0]}"],[data-e12id="${it[0]}"]`).forEach(x=>x.classList.add("e31-trying"))}
function tryOn(id){const l=LG(),it=item(l,id);if(!it)return;TRY={l,id,until:Date.now()+25000};E12.close();
  try{if(typeof tab!=="undefined"&&tab!=="path"&&typeof goTab==="function")goTab("path")}catch(_){window.__hc&&__hc(_)}
  refresh();react("pet");try{speak(it[3])}catch(_){window.__hc&&__hc(_)}
  clearTimeout(tryT);tryT=setTimeout(()=>{TRY=null;refresh()},25200);
  const r=room();if(r)try{r.scrollIntoView({block:"nearest",behavior:RM()?"auto":"smooth"})}catch(_){window.__hc&&__hc(_)}}
function untry(){TRY=null;clearTimeout(tryT);refresh()}
function refresh(){try{E12.dress()}catch(_){window.__hc&&__hc(_)}bar()}

/* ---------- ropero ---------- */
function closet(l,s,items){const own=(s.own[l]||[]).map(id=>items.find(x=>x[0]===id)).filter(x=>x&&x[1]!=="f");
  if(!own.length)return `<li class="e31-empty"><b>Tu ropero está vacío.</b><span>Lo que compres en Ropa y Cuarto se guarda aquí, y puedes ponerlo o quitarlo cuando quieras.</span></li>`;
  const wear=s.wear[l]||[],deco=s.deco[l]||[];
  return own.map(it=>{const on=(it[1]==="w"?wear:deco).includes(it[0]);
    return `<li class="e12-it${on?" e31-on":""}"><span class="e12-ic">${E12.svg(it[2],it[7])}</span><span class="e12-nm"><button type="button" class="e12-say" data-e12say="${E(it[3])}">${l==="ar"?`<bdi dir="rtl" lang="ar">${E(it[3])}</bdi>`:l==="zh"?`<span lang="zh">${E(it[3])}</span>`:E(it[3])}</button><small>${E(it[4])} · ${E(it[5])}${on?" · puesto":""}</small></span><button type="button" class="e12-buy${on?" e12-alt":""}" data-e12use="${E(it[0])}">${on?"Quitar":it[1]==="w"?"Ponérselo":"Ponerlo"}</button></li>`}).join("")}

/* ---------- postales por venir ---------- */
function pcLocked(l,U){const cols=["#CFE3F5","#FDE7C8","#E3F0D9"];const sky=(E12.SKY||{})[l]||"";
  const li=[0,1,2].filter(i=>U&&U[i]).map(i=>`<li class="e12-pc e31-pcl" aria-label="Postal bloqueada"><span class="e12-pcart"><svg viewBox="0 0 120 44" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="120" height="64" fill="${cols[i]}"/>${sky}</svg><i class="e31-lk" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><rect x="5" y="11" width="14" height="10" rx="2" fill="#FFFDF8" stroke="#1C2033" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#1C2033" stroke-width="2"/></svg></i></span><span class="e12-pctx"><b>Postal ${i+1}</b><small>Llega al terminar la unidad ${i+1}</small></span></li>`).join("");
  return li?`<ul class="e12-pcs">${li}</ul>`:""}

/* ---------- toques ---------- */
let taps=[];
window.addEventListener("click",e=>{const t=e.target;if(!t||!t.closest)return;
  const tr=t.closest("[data-e31try]");if(tr){e.preventDefault();e.stopPropagation();tryOn(tr.dataset.e31try);return}
  const ut=t.closest("[data-e31untry]");if(ut){e.preventDefault();e.stopPropagation();untry();try{H70.ui("select")}catch(_){window.__hc&&__hc(_)}return}
  const bb=t.closest("[data-e31buy]");if(bb){e.preventDefault();e.stopPropagation();const id=bb.dataset.e31buy;TRY=null;clearTimeout(tryT);try{E12.buy(id)}catch(_){window.__hc&&__hc(_)}try{E12.close()}catch(_){window.__hc&&__hc(_)}refresh();react("pet2");return}
  const mz=t.closest(".h60-room .h60-mz");if(mz&&!t.closest("[data-e12obj]")){const now=Date.now();taps=taps.filter(x=>now-x<1800);taps.push(now);react(taps.length>=3?"pet2":"pet");if(taps.length>=3)taps=[]}},true);
window.addEventListener("keydown",e=>{if(e.key==="Escape"&&TRY)untry()});

/* ---------- gestos de reposo cada 10 a 15 s (nunca con movimiento reducido) ---------- */
const IDLE=["iear","ilook","iyawn","iwave","ilook"];let ii=Math.floor(Math.random()*IDLE.length);
function idle(){setTimeout(idle,10000+Math.random()*5000);
  const s=mzSvg();if(!s)return;
  /* que una reacción vieja no deje al compañero sin moverse */
  if(s.dataset.rx&&performance.now()-(+s.dataset.rxt||0)>3200)delete s.dataset.rx;
  if(RM()||document.hidden)return;if(typeof tab!=="undefined"&&tab!=="path")return;if(typeof lesson!=="undefined"&&lesson)return;
  if(document.querySelector(".e12-ov"))return;if(s.dataset.rx)return;if(!s.getClientRects().length)return;
  const k=IDLE[ii++%IDLE.length];react(k,k==="ilook"?(Math.random()<.5?"l":"r"):"")}
setTimeout(idle,11000);
setInterval(()=>{const s=mzSvg();if(s&&s.dataset.rx&&performance.now()-(+s.dataset.rxt||0)>3200)delete s.dataset.rx;if(TRY&&!trying(TRY.l)){TRY=null;refresh()}else bar()},1500);

/* ---------- respaldo: lo comprado y lo puesto viaja con tu avance a Supabase ---------- */
if(typeof snapshot==="function"){const _s=snapshot;snapshot=function(){const x=_s.apply(this,arguments);try{if(x&&x.data&&S.e12)x.data.e12=JSON.parse(JSON.stringify(S.e12))}catch(_){window.__hc&&__hc(_)}return x}}
function mergeE12(r){const d=r&&r.data&&r.data.e12;if(!d||typeof d!=="object")return;
  const a=S.e12||(S.e12={w:{},sp:{},own:{},wear:{},deco:{},ep:{},pc:{},lx:S.xp|0});["w","sp","own","wear","deco","ep","pc"].forEach(k=>{if(!a[k]||typeof a[k]!=="object")a[k]={}});
  for(const k of ["w","sp","pc"])for(const l in d[k]||{}){const v=+d[k][l];if(Number.isFinite(v))a[k][l]=Math.max(+a[k][l]||0,v)}
  for(const l in d.own||{}){if(!Array.isArray(d.own[l]))continue;const s=new Set(a.own[l]||[]);d.own[l].forEach(x=>typeof x==="string"&&s.add(x));a.own[l]=[...s]}
  for(const k of ["wear","deco"])for(const l in d[k]||{}){if(Array.isArray(d[k][l])&&!(a[k][l]&&a[k][l].length))a[k][l]=d[k][l].filter(x=>(a.own[l]||[]).includes(x))}
  a.lx=Math.max(a.lx|0,d.lx|0)}
if(typeof mergeRemote==="function"){const _m=mergeRemote;mergeRemote=function(r){try{mergeE12(r)}catch(_){window.__hc&&__hc(_)}return _m.apply(this,arguments)}}

if(typeof render==="function"){const _r=render;render=function(){const x=_r.apply(this,arguments);try{bar()}catch(_){window.__hc&&__hc(_)}return x}}
window.E31={ADD,ART,trying,tryOn,untry,closet,pcLocked,mergeE12,react};
})();
