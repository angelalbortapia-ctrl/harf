/* v173 · mapa nuevo: camino claro por niveles */
(function(){
if(!window.H54)return;
const OLDCLOSE=H54.close;
const LN={A1:"Primeros pasos",A2:"Lo básico",B1:"Intermedio: primeros temas",B2:"Intermedio alto: primeros temas",C1:"Avanzado: una muestra",C2:"Dominio: una muestra"};
const LC={A1:["#B44123","#F6E3DB"],A2:["#0F5C99","#DDE8F3"],B1:["#1D7A74","#D8ECE9"],B2:["#8E6400","#F5E8C8"],C1:["#8A3A5A","#F3DFE7"],C2:["#5A4636","#ECE3D8"]};
const col=lv=>LC[lv]||LC.B1;
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const I={
 chk:'<svg viewBox="0 0 24 24" width="28" height="28"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 lock:'<svg viewBox="0 0 24 24" width="22" height="22"><rect x="5" y="10.5" width="14" height="10" rx="3" fill="currentColor"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
 medal:'<svg viewBox="0 0 24 24" width="20" height="20"><path d="M8 2h3l1.5 5L10 8zM16 2h-3l-1.5 5L14 8z" fill="currentColor" opacity=".55"/><circle cx="12" cy="14.5" r="6.5" fill="currentColor"/><path d="M12 11l1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z" fill="#FFFDF8"/></svg>',
 star:'<svg viewBox="0 0 24 24" width="12" height="12"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="currentColor"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="20" height="20"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'};
let ov=null,sh=null;
function lvOf(l,i){try{return typeof lvlOf==="function"?lvlOf(l,i):"A1"}catch(_){return "A1"}}
function data(l){const U=HARF[l].units,p=prog(l);let cur=U.findIndex((u,k)=>!(p[k]&&p[k].done));const all=cur<0;if(all)cur=U.length-1;
 const units=U.map((u,i)=>{const pi=p[i]||{},done=!!pi.done,b=pi.best;return {i,t:u.t||("Unidad "+(i+1)),done,cur:i===cur&&!done,open:done||i<=cur,lv:lvOf(l,i),np:(typeof npOf==="function"?npOf(u):3),parts:Math.min((typeof npOf==="function"?npOf(u):3)-1,(pi.parts||[]).filter(Boolean).length),stars:done?(b==null||b===0||b>=.9?3:b>=.7?2:1):0}});
 const groups=[];units.forEach(u=>{let g=groups[groups.length-1];if(!g||g.lv!==u.lv){g={lv:u.lv,units:[]};groups.push(g)}g.units.push(u)});
 groups.forEach(g=>{g.done=g.units.filter(u=>u.done).length;g.all=g.done===g.units.length;g.exam=!!(S.cert&&S.cert[l]&&S.cert[l][g.lv]);g.cur=g.units.some(u=>u.cur);g.open=g.units.some(u=>u.open)});
 return {units,groups,cur,all,done:units.filter(u=>u.done).length}}
function mascot(){try{const a=(((S.profile&&S.profile.av)|0)%4+4)%4;return MZ_SPECIES.build(MZ_SPECIES.list[a],"#2E2430").replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')}catch(_){return ""}}
function snd(k){try{H50.play(k)}catch(_){window.__hc&&__hc(_)}}
/* items: {u} o {x:grupo}; devuelve html del camino */
function path(items,o){o=o||{};const ST=o.step||96;let y=(o.top||52)+(items[0]&&items[0].u&&items[0].u.cur?46:0);const P=[];let k=0;
 items.forEach((it,j)=>{const isCur=it.u&&it.u.cur;if(isCur&&j>0)y+=34;let x;
  if(it.x||it.m)x=50;else{const s=Math.sin((k+(o.phase||0))*1.05);x=50+21*s;if(isCur)x=s>=0?67:33;k++}
  P.push({x,y,it});y+=ST;if(isCur)y+=34});
 const H=y-ST+(o.bottom||64);let svg="",html="";
 const seg=(a,b,cls,c)=>{const d=`M${a.x} ${a.y}C${a.x} ${(a.y+b.y)/2} ${b.x} ${(a.y+b.y)/2} ${b.x} ${b.y}`;return `<path d="${d}" class="${cls}"${c?` style="stroke:${c}"`:""} vector-effect="non-scaling-stroke"/><path d="${d}" class="e33s e33${cls}" vector-effect="non-scaling-stroke"/>`};
 if(o.lead&&P[0])svg+=seg({x:P[0].x,y:-10},P[0],P[0].it.u&&(P[0].it.u.done||P[0].it.u.cur)?"on":"off",P[0].it.u&&(P[0].it.u.done||P[0].it.u.cur)?col(P[0].it.u.lv)[0]:"");
 for(let j=1;j<P.length;j++){const b=P[j].it,g0=b.x||b.m,on=b.u?(b.u.done||b.u.cur):(g0.all||g0.done);svg+=seg(P[j-1],P[j],on?"on":"off",on?col(b.u?b.u.lv:g0.lv)[0]:"")}
 if(o.tail&&P.length){const a=P[P.length-1];svg+=seg(a,{x:a.x,y:H+10},"off")}
 P.forEach(({x,y,it})=>{
  if(it.m){html+=window.E30?E30.mNode(it.m,x,y,col):"";return}
  if(it.x){const g=it.x,[c,cl]=col(g.lv),st=g.exam?"done":g.all?"open":"lock";
   html+=`<button class="nm-x ${st}" data-nm="x" data-lv="${E(g.lv)}" style="left:${x}%;top:${y}px;--c:${c};--cl:${cl}"><i>${g.exam?I.chk:st==="lock"?I.lock:I.medal}</i>Examen ${E(g.lv)}</button>`;return}
  const u=it.u,[c,cl]=col(u.lv),st=u.cur?"cur":u.done?"done":u.open?"open":"lock",right=x<=50;
  const stars=u.done?`<span class="nm-st">${[0,1,2].map(n=>`<em class="${n<u.stars?"y":""}">${I.star}</em>`).join("")}</span>`:"";
  html+=`<button class="nm-n ${st}" data-nm="u" data-i="${u.i}" aria-label="Unidad ${u.i+1}: ${E(u.t)}${st==="lock"?" · bloqueada":""}" style="left:${x}%;top:${y}px;--c:${c};--cl:${cl};--pp:${(u.parts||0)/(u.np||3)}"><span>${u.done?I.chk:(window.E30?E30.ico(u):u.i+1)}${st==="lock"?`<i class="nm-lk">${I.lock}</i>`:""}</span>${stars}</button>`;
  const side=right?`left:calc(${x}% + ${u.cur?50:42}px);right:12px`:`right:calc(${100-x}% + ${u.cur?50:42}px);left:12px`;
  if(u.cur){html+=`<div class="nm-cc ${right?"":"r"}" style="top:${y}px;${side};--c:${c};--cl:${cl}"><small>Aquí vas · Parte ${(window.E35mid&&E35mid(u.i))||u.parts+1} de ${u.np||3}</small><b>${E(u.t)}</b><button class="nm-go" data-nm="go" data-i="${u.i}">${u.parts||(window.E35mid&&E35mid(u.i))?"Seguir":"Empezar"}</button></div>`;
   html+=`<div class="nm-mz" style="top:${y}px;left:calc(${x}% ${right?"-":"+"} 78px)">${mascot()}</div>`}
  else html+=`<div class="nm-lb e33l ${right?"":"r"} ${st}" style="top:${y}px;${side};--c:${c}"><span class="e33k"><b><span class="e33u">U${u.i+1}</span> · ${E(u.t)}</b><small>${u.np||3} partes · ${(u.np||3)*5} min</small></span></div>`});
 return `<div class="nm-path" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" style="height:${H}px" aria-hidden="true">${svg}</svg>${html}</div>`}
function lvChips(D){if(D.groups.length<2)return "";const cg=D.groups.find(g=>g.cur)||D.groups[D.groups.length-1];
 return `<div class="nm-lvs">${D.groups.map(g=>{const [c,cl]=col(g.lv),pct=Math.round(g.done/g.units.length*100);return `<button class="nm-lc ${g===cg?"on":""} ${g.all?"ok":""}" data-nm="lv" data-lv="${E(g.lv)}" aria-label="Ver el nivel ${E(g.lv)}" style="--c:${c};--cl:${cl}">${E(g.lv)}<i><u style="width:${pct}%"></u></i></button>`}).join("")}</div>`}
function inline(host){const l=S.lang,D=data(l),N=D.units.length,cu=D.units[D.cur],[c]=col(cu.lv);
 let body;
 if(D.all){body=`<div class="nm-fin"><div class="nm-mz0">${mascot()}</div><b>¡Terminaste todo el camino!</b><small>Puedes repasar cualquier unidad cuando quieras.</small></div>`}
 else{const a=Math.max(0,D.cur-1),b=Math.min(N,D.cur+3);body=path(D.units.slice(a,b).map(u=>({u})),{lead:a>0,tail:b<N,phase:a,top:a>0?58:48,bottom:b<N?70:40})}
 host.innerHTML=`<div class="nm-inl"><div class="nm-ih"><span><h3>Tu camino</h3><small>${E(cu.lv)} · ${E(LN[cu.lv]||"")} · unidad ${cu.i+1} de ${N}</small>${window.E30?`<small class="nm-next">${E(E30.nextHito(D))}</small>`:""}</span><button class="nm-all" data-nm="full">Ver todo</button></div>${lvChips(D)}${body}</div>`}
function open(){const l=S.lang,D=data(l);closeOv();
 ov=document.createElement("div");ov.className="nm-ov";
 const secs=D.groups.map(g=>{const [c,cl]=col(g.lv),pct=Math.round(g.done/g.units.length*100);
  return `<section class="nm-lv ${g.open?"":"lk"}" data-lv="${E(g.lv)}" style="--c:${c};--cl:${cl}"><div class="nm-lh"><span class="nm-bd">${E(g.lv)}</span><span class="nm-lt"><b>${E(LN[g.lv]||g.lv)}</b><small>${g.done} de ${g.units.length} unidades${g.exam?" · examen aprobado":""}</small><span class="nm-bar"><u style="width:${pct}%"></u></span></span></div>${path((window.E30?E30.withM(g.units,g):g.units.map(u=>({u}))).concat([{x:g}]),{top:62,bottom:52})}</section>`}).join("");
 ov.innerHTML=`<div class="nm-hd"><button class="nm-x0" data-nm="close" aria-label="Cerrar">${I.x}</button><span class="nm-ht"><b>Tu camino</b><small>${E(HARF[l].name)}</small></span><span class="nm-pc">${D.done} de ${D.units.length}</span></div>${window.E30?E30.rail(D,col):""}<div class="nm-sc">${secs}<p class="nm-end">Cada examen abre el siguiente nivel.</p></div>`;
 document.body.appendChild(ov);document.body.classList.add("nm-on");
 requestAnimationFrame(()=>{const n=ov&&ov.querySelector(".nm-n.cur")||ov&&ov.querySelector(".nm-n.open:last-of-type"),sc=ov&&ov.querySelector(".nm-sc");if(n&&sc){const r=n.getBoundingClientRect(),rs=sc.getBoundingClientRect();sc.scrollTop+=r.top-rs.top-sc.clientHeight*.42}})}
function closeOv(){closeSheet();if(ov){ov.remove();ov=null}document.body.classList.remove("nm-on")}
function closeSheet(){if(sh){sh.remove();sh=null}}
function sheet(c,cl,html){closeSheet();sh=document.createElement("div");sh.className="nm-shw";sh.innerHTML=`<div class="nm-bk" data-nm="shx"></div><div class="nm-sh" style="--c:${c};--cl:${cl}" role="dialog">${html}</div>`;document.body.appendChild(sh)}
function sheetU(i){const l=S.lang,D=data(l),u=D.units[i];if(!u)return;const [c,cl]=col(u.lv);
 if(!u.open){const cu=D.units[D.cur];snd("thud");return sheet("#9AA3B5","#EEF0F4",`<small>${E(u.lv)} · Unidad ${i+1}</small><h4>${E(u.t)}</h4>${window.E30?E30.preview(i):""}<p>Se abre cuando termines la unidad ${cu.i+1}, «${E(cu.t)}».</p>${window.E30?E30.testBtn(cu.i):""}<button class="nm-big g" data-nm="shx">Entendido</button>`)}
 snd("tick");
 const stars=u.done?`<span class="nm-sst">${[0,1,2].map(n=>`<em class="${n<u.stars?"y":""}">${I.star}</em>`).join("")}</span>`:"";
 sheet(c,cl,`<small>${E(u.lv)} · Unidad ${i+1}</small><h4>${E(u.t)}</h4>${stars}<p>${u.done?"Ya la terminaste. Repasarla te ayuda a no olvidarla.":`Parte ${u.parts+1} de ${u.np||3}. Te faltan ${(u.np||3)-u.parts} ${(u.np||3)-u.parts===1?"parte":"partes"}.`}</p><button class="nm-big" data-nm="go" data-i="${i}">${u.done?"Repasar":u.parts?"Seguir":"Empezar"}</button>`)}
function sheetX(lv){const D=data(S.lang),g=D.groups.find(x=>x.lv===lv);if(!g)return;const [c,cl]=col(lv);
 if(!g.all&&!g.exam){snd("thud");const f=g.units.length-g.done;return sheet("#9AA3B5","#EEF0F4",`<small>Examen ${E(lv)}</small><h4>${E(LN[lv]||lv)}</h4><p>Te ${f===1?"falta 1 unidad":`faltan ${f} unidades`} de ${E(lv)} para abrir el examen.</p><button class="nm-big g" data-nm="shx">Entendido</button>`)}
 snd("tick");sheet(c,cl,`<small>Examen ${E(lv)}</small><h4>${g.exam?"Ya lo aprobaste":"Demuestra lo que sabes"}</h4><p>${g.exam?"Puedes repetirlo cuando quieras.":`Aprueba el examen de ${E(lv)} para ganar tu certificado.`}</p><button class="nm-big" data-nm="exam" data-lv="${E(lv)}">${g.exam?"Repetir examen":"Hacer el examen"}</button>`)}
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-nm]");if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.nm;
 if(a==="lv"){if(!ov){snd("open");open()}const lv=b.dataset.lv;requestAnimationFrame(()=>{try{window.E30&&E30.goLv(lv,ov)}catch(_){window.__hc&&__hc(_)}});return}
 if(a==="m"){closeOv();try{window.E30&&E30.startM(+b.dataset.a,+b.dataset.b)}catch(_){window.__hc&&__hc(_)}return}
 if(a==="test"){const i=+b.dataset.i;closeOv();try{goTab("path")}catch(_){window.__hc&&__hc(_)}try{H41.startTestOut(i)}catch(_){window.__hc&&__hc(_)}return}
 if(a==="full"){snd("open");return open()}
 if(a==="close")return closeOv();
 if(a==="shx")return closeSheet();
 if(a==="u")return sheetU(+b.dataset.i);
 if(a==="x")return sheetX(b.dataset.lv);
 if(a==="go"){const i=+b.dataset.i;closeOv();try{goTab("path")}catch(_){window.__hc&&__hc(_)}try{if(!(window.E35go&&E35go(i)))startLesson(i)}catch(err){console.error(err)}try{render()}catch(_){window.__hc&&__hc(_)}window.scrollTo(0,0);return}
 if(a==="exam"){const lv=b.dataset.lv;closeOv();try{goTab("path")}catch(_){window.__hc&&__hc(_)}try{startExam(lv)}catch(err){console.error(err)}try{render()}catch(_){window.__hc&&__hc(_)}window.scrollTo(0,0)}
},true);
H54.mount=function(host){if(!host)return open();try{inline(host)}catch(err){console.error(err)}};
H54.open=open;
H54.close=function(){closeOv();try{OLDCLOSE()}catch(_){window.__hc&&__hc(_)}};
H54.isOpen=()=>!!ov;
H54.adopt=()=>{};
H54.recenter=()=>{};
})();
