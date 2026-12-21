/* ===== v72 · Riddle UI: marca, normalizador de estilos, sticky notes, stickers, barra inferior, objetos del cuarto ===== */
(function(){
const IC={
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="#FFFDF8"/><circle cx="12" cy="9.5" r="2.6"/></svg>',
 fire:'<svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.6 2.3-4.6.2 1.6 1 2.6 2 2.9C10.8 8.6 11.2 5.6 12 3z" fill="#FFFDF8"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z" fill="#FFFDF8"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#FFFDF8"/></svg>',
 go:'<svg viewBox="0 0 24 24" fill="none" stroke="#1C2033" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'};

/* ---------- 1 · normalizador: lleva al sistema nuevo lo que traía bordes gruesos, esquinas muy redondas o sombras grandes ---------- */
const DARK=c=>/rgb\(17, 17, 17\)|rgb\(0, 0, 0\)/.test(c);
function norm(el){if(!(el instanceof HTMLElement)||el.dataset.n72||el.closest("svg"))return;el.dataset.n72=1;
  const cs=getComputedStyle(el);const bw=parseFloat(cs.borderTopWidth)||0;
  if(bw>=2.4&&bw<=4&&DARK(cs.borderTopColor)&&cs.borderTopStyle!=="dashed")el.classList.add("b72");
  const r=parseFloat(cs.borderTopLeftRadius)||0;if(r>=12.5&&r<=30&&el.offsetHeight>34)el.classList.add("r72");
  const bs=cs.boxShadow;if(bs&&/(?:^|, )rgb\(17, 17, 17\) ([4-6])px \1px 0px/.test(bs)&&!el.classList.contains("v72-note"))el.classList.add("s72")}
function normAll(root){const r=root||document.getElementById("app")||document.body;if(r.nodeType!==1)return;norm(r);r.querySelectorAll("div,section,button,a,span,label,li,article,header,nav,p").forEach(norm)}
let pend=new Set(),nq=0;
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>{if(n.nodeType===1)pend.add(n)});if(!nq)nq=requestAnimationFrame(()=>{nq=0;const p=[...pend];pend.clear();try{p.forEach(n=>{if(n.isConnected)normAll(n)})}catch(_){window.__hc&&__hc(_)}})}).observe(document.documentElement,{childList:true,subtree:true});

/* ---------- 2 · marca en el encabezado ---------- */
function brand(){const h=document.querySelector("header.top");if(!h||h.querySelector(".v72-brand"))return;const b=document.createElement("span");b.className="v72-brand";b.setAttribute("aria-label","Harf");b.innerHTML="harf<i></i><i></i><i></i><i></i>";h.insertBefore(b,h.firstChild)}

/* ---------- 3 · inicio: notas, stickers, barra «siguiente» y objetos del cuarto ---------- */
const NOTE=[[".v58-week","n1"],[".wod","n2"],[".v58-story","n4"],[".h46-rem","n3"],[".v58-tip","n3"]];
function done(l){const p=prog(l);let n=0;for(const k in p)if(p[k]&&p[k].done)n++;return n}
function city(l){try{const LM=(window.H54&&H54.LM&&H54.LM[l])||[];if(!LM.length)return (window.TOWN&&TOWN[l])||HARF[l].name;const U=HARF[l].units.length,d=done(l);return LM[Math.min(LM.length-1,Math.floor(d/Math.max(1,U)*LM.length))][0]}catch(_){return HARF[l].name}}
function level(l){try{return typeof lvlNow==="function"?lvlNow(l):"A1"}catch(_){return "A1"}}
function stickers(hm){if(hm.querySelector(".v72-stks"))return;const room=hm.querySelector(".h60-room");if(!room)return;const l=S.lang,st=S.streak|0;
  const el=document.createElement("div");el.className="v72-stks";el.setAttribute("aria-label","Tus hitos");
  el.innerHTML=`<span class="v72-stk c">${IC.pin}${esc(city(l))}</span><span class="v72-stk s">${IC.fire}${st} ${st===1?"día":"días"}</span><span class="v72-stk l">${IC.star}Nivel ${esc(level(l))}</span>`;
  const note=hm.querySelector(".h60-note");(note||room).after(el)}
function nextBar(hm){if(hm.querySelector(".v72-next"))return;let T=[];try{T=window.H48T?H48T(S.lang):[]}catch(_){window.__hc&&__hc(_)}
  const U=HARF[S.lang].units,p=prog(S.lang);let c=U.findIndex((u,k)=>!(p[k]&&p[k].done));if(c<0)c=U.length-1;const k=Math.min(2,((p[c]&&p[c].parts)||[]).filter(Boolean).length);
  const now=T.find(t=>!t.done);let lab,txt,a;
  if(now&&now.k==="daily"){lab="Repaso pendiente";txt="Repaso de hoy · 5 min";a='data-h60="daily"'}
  else if(now&&now.k==="game"){lab="Te falta";txt="Una partida de "+String(now.t||"").toLowerCase();a=`data-gm="play" data-g="${now.g}"`}
  else{lab=now?"Siguiente lección":"Sigue aprendiendo";txt=`${U[c].t} · parte ${k+1}`;a='data-h60="unit"'}
  const el=document.createElement("div");el.className="v72-next";el.innerHTML=`<span><small>${lab}</small><b>${esc(txt)}</b></span><button ${a}>Ir ${IC.go}</button>`;hm.appendChild(el);
  /* aparece cuando el botón principal ya no se ve, para no duplicarlo */
  const go=hm.querySelector(".h60-go");if(go&&"IntersectionObserver" in window){el.classList.add("off");const io=new IntersectionObserver(es=>{es.forEach(x=>el.classList.toggle("off",x.isIntersecting||x.boundingClientRect.top>innerHeight))});io.observe(go)}}
const OBJ={
 tr:'<svg viewBox="0 0 40 40"><ellipse cx="20" cy="35" rx="13" ry="3.2" fill="#C9A227" stroke="#1C2033" stroke-width="1.5"/><path d="M13 8h14c0 6-3 8-3 13s3 7 3 11H13c0-4 3-6 3-11s-3-7-3-13z" fill="#FFFDF8" stroke="#1C2033" stroke-width="1.5" opacity=".9"/><path d="M14.5 14h11c-.6 2.5-1.8 4-1.8 7s1.6 5 2.3 9.5H14c.7-4.5 2.3-6.5 2.3-9.5s-1.2-4.5-1.8-7z" fill="#B3261E"/></svg>',
 ar:'<svg viewBox="0 0 40 40"><path d="M20 2v4" stroke="#1C2033" stroke-width="1.5"/><path d="M15 9l5-4 5 4z" fill="#C9A227" stroke="#1C2033" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 12h16l-2 16H14z" fill="#FDE68A" stroke="#1C2033" stroke-width="1.5" stroke-linejoin="round"/><path d="M20 12v16M16 12l1 16M24 12l-1 16" stroke="#B45309" stroke-width="1.2"/><path d="M13 28h14l-2 5H15z" fill="#C9A227" stroke="#1C2033" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="20" r="3" fill="#FB923C" opacity=".8"/></svg>',
 fr:'<svg viewBox="0 0 40 40"><path d="M5 26c2-9 8-14 15-14s13 5 15 14c-4 2-7 1-9-1-2 2-4 3-6 3s-4-1-6-3c-2 2-5 3-9 1z" fill="#F4B860" stroke="#1C2033" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 15c1 4 1 7 0 11M20 13v14M26 15c-1 4-1 7 0 11" stroke="#B4691F" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>',
 zh:'<svg viewBox="0 0 40 40"><path d="M20 2v5" stroke="#1C2033" stroke-width="1.5"/><rect x="15" y="6" width="10" height="3" fill="#C9A227" stroke="#1C2033" stroke-width="1.5"/><ellipse cx="20" cy="20" rx="12" ry="11" fill="#E0312A" stroke="#1C2033" stroke-width="1.5"/><path d="M20 9v22M14 10.5c-2.5 5-2.5 14 0 19M26 10.5c2.5 5 2.5 14 0 19" stroke="#8F1D17" stroke-width="1.2" fill="none"/><rect x="15" y="30" width="10" height="3" fill="#C9A227" stroke="#1C2033" stroke-width="1.5"/><path d="M18 33v4M20 33v5M22 33v4" stroke="#C9A227" stroke-width="1.5"/></svg>',
 en:'<svg viewBox="0 0 40 40"><ellipse cx="19" cy="33" rx="15" ry="3.5" fill="#FFFDF8" stroke="#1C2033" stroke-width="1.5"/><path d="M7 14h24v6a12 12 0 0 1-24 0z" fill="#FFFDF8" stroke="#1C2033" stroke-width="1.5"/><path d="M31 16h2a4 4 0 0 1 0 8h-3" fill="none" stroke="#1C2033" stroke-width="1.5"/><path d="M9 16h20" stroke="#8B5A2B" stroke-width="3"/><path d="M13 22q2 2 4 0t4 0" stroke="#4B3FB0" stroke-width="1.5" fill="none"/><path d="M15 8c-1 2 1 3 0 5M20 7c-1 2 1 3 0 5" stroke="#999" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>'};
const SPOT=[[4,74],[16,82],[80,74],[90,82],[28,88],[66,88],[6,90],[86,90]];
function objects(hm){const room=hm.querySelector(".h60-room");if(!room)return;const l=S.lang,n=done(l),key=l+":"+n;let box=room.querySelector(".v72-objs");
  if(box&&box.dataset.k===key)return;if(box)box.remove();if(!n)return;
  box=document.createElement("div");box.className="v72-objs";box.dataset.k=key;const svg=OBJ[l]||OBJ.en,show=Math.min(n,SPOT.length);
  let h="";for(let i=0;i<show;i++){const [x,y]=SPOT[i];h+=`<span class="v72-obj" style="left:${x}%;top:${y}%;transform:translate(-50%,-100%) rotate(${(i%2?4:-4)}deg);animation-delay:${i*60}ms">${svg}</span>`}
  if(n>show)h+=`<span class="v72-more" title="Objetos ganados">×${n}</span>`;
  box.innerHTML=h;box.setAttribute("aria-label",`${n} ${n===1?"objeto ganado":"objetos ganados"} por unidades terminadas`);room.appendChild(box)}
function home(){const hm=document.querySelector(".hm");if(!hm||lesson||tab!=="path")return;
  for(const [sel,c] of NOTE){const e=hm.querySelector(sel);if(e&&!e.classList.contains("v72-note"))e.classList.add("v72-note",c)}
  stickers(hm);objects(hm);nextBar(hm)}

/* ---------- 4 · indicador del slider en la barra de la lección ---------- */
function bar(){const is=[...document.querySelectorAll(".lhead .segbar i")];if(!is.length)return;let cur=null;is.forEach(i=>{i.classList.remove("v72-cur");const w=parseFloat(i.style.width)||0;if(w>0)cur=i});
  if(!cur)cur=is[0];if(cur)cur.classList.add("v72-cur")}

/* ---------- 5 · emojis de la interfaz → íconos ---------- */
function deEmoji(){document.querySelectorAll(".hm-fl").forEach(e=>{if(/🔥/.test(e.textContent))e.innerHTML=IC.fire});document.querySelectorAll(".murow .n").forEach(e=>{if(e.textContent.trim()==="★")e.innerHTML=IC.star})}

if(typeof render==="function"){const _r=render;render=function(){const r=_r.apply(this,arguments);try{brand();home();bar();deEmoji()}catch(_){window.__hc&&__hc(_)}return r}}
brand();
})();
