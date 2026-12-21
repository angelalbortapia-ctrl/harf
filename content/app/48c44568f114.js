/* v53 · portada «qué vas a aprender y para qué sirve» + paso «Aprende» explicado en piezas */
(function(){
const av=()=>(((S.profile&&S.profile.av)|0)%4+4)%4;
const SP=()=>MZ_SPECIES.list[av()];
const body=()=>MZ_SPECIES.build(SP(),"#2E2430").replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"');
const SPK='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>';
const T=t=>`<span class="${scr(t)}" lang="${S.lang}"${scr(t)==="ar"?' dir="rtl"':""}>${esc(t)}</span>`;
const cap=t=>t?t.charAt(0).toUpperCase()+t.slice(1):t;
function goals(g){g=String(g||"").replace(/[.。]\s*$/,"");
  const pc=g.split(/(,\s+y\s+|;\s+|,\s+|\s+y\s+)/),vb=/^[a-záéíóúñ]+(?:ar|er|ir|ír)(?:te|se|lo|la|le|las|los|me|nos)?$/i;let a=[pc[0]];
  for(let i=1;i<pc.length;i+=2){const d=pc[i],c=pc[i+1]||"",f=(c.trim().split(/\s+/)[0]||""),cur=a[a.length-1];
    if(vb.test(f)&&(cur.trim().split(/\s+/).length>=2||vb.test(cur.trim())&&!/^\s+y\s+$/.test(d)))a.push(c);else a[a.length-1]=cur+d+c}
  a=a.map(x=>x.trim()).filter(Boolean);if(a.length<2)a=[g];return a.slice(0,4).map(cap)}
function keyPhrases(u){const out=[],seen=new Set();for(const s of (u.s||[])){const k=String(s[0]).toLowerCase();if(seen.has(k))continue;seen.add(k);out.push(s);if(out.length===3)break}return out}
function why(u,part){const set=(u.d&&u.d.set)||"",V=(u.v||[]).slice(0,3).map(w=>`«${esc(w[0])}»`),G=(u.g||[]);
  const n=(u.v||[]).length,B=typeof blocksOf==="function"?blocksOf(n):[],n0=B.length?[].concat(...B.slice(0,Math.ceil(B.length/2))).length:n;
  if(part===0)return `Primero, las palabras: hoy son ${n0}${n0<n?` de las ${n} de la unidad`:""}, como ${V.slice(0,2).join(" y ")}.${set?" Las vas a usar en esta escena: "+esc(set.replace(/\.$/,""))+".":""}`;
  if(part===1)return G[0]?`Ya tienes las palabras. Ahora te enseño cómo se arman: <b>${esc(G[0].h)}</b>${G[1]?` y <b>${esc(G[1].h)}</b>`:""}. Con eso ya armas tus propias frases.`:`Ahora juntamos las palabras en frases completas, como las vas a decir en la calle.`;
  return set?`La escena: ${esc(set)} Primero la escuchas completa; al final, tú haces uno de los papeles.`:`Hora de usarlo todo: escuchas una plática y luego la actúas tú.`}
function cover(u,ui,stg){
  const idx=stg.querySelector(".cv-i"),foot=stg.querySelector(".foot"),part=lesson.part|0;
  const G=goals(u.goal),K=keyPhrases(u);
  const lv=typeof LV==="function"?LV():"A1";
  stg.className="stage b53";
  stg.innerHTML=`<p class="b53-e">Unidad ${ui+1} · ${lv} · Parte ${part+1} de 3</p><h1 class="b53-h">${esc(u.t)}</h1>
   <section class="b53-hero" style="--hc:${(typeof LCOL!=="undefined"&&LCOL[S.lang])||"#6FA8FF"}"><div class="b53-bub"><b>${esc(SP().name)}</b>${why(u,part)}</div><div class="b53-mz">${body()}</div></section>
   <div class="b53-c"><p class="b53-k">Al terminar vas a poder</p><ul class="b53-g">${G.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
   ${K.length?`<div class="b53-c"><p class="b53-k">Tus frases clave</p>${K.map(s=>`<div class="b53-p"><span><b>${T(s[0])}${/[?？]\s*$/.test(s[2]||"")&&!/[?？؟]\s*$/.test(s[0])?(S.lang==="ar"?"؟":S.lang==="zh"?"？":"?"):""}</b>${S.rom&&s[1]?`<i>${esc(s[1])}</i>`:""}<small>${esc(s[2]||"")}</small></span><button class="b53-sp" data-say="${esc(s[0])}" aria-label="Escuchar">${SPK}</button></div>`).join("")}</div>`:""}
   ${idx?`<div class="b53-c b53-i"><p class="b53-k">Así va la unidad</p>${idx.outerHTML}</div>`:""}`;
  if(foot){foot.classList.add("cv-f");stg.appendChild(foot)}
}
/* ---------- Aprende ---------- */
function tip(g){const t=String(g.b||"").replace(/<br\s*\/?>/g," ").replace(/<[^>]+>/g,"").replace(/\s+/g," ");
  const ss=t.replace(/([.!?])\s+/g,"$1\n").split("\n");const re=/(se usa|en la conversación|en la vida diaria|informal|formal|educad|ojo|cuidado|más común|normalmente|casi siempre|también puedes|se omite|se dice)/i;
  const hit=ss.find(x=>re.test(x));return hit&&hit.length<240?hit:null}
function teach(s,u,g,x,stg){const H=window.H34,n=u.g.length;
  const t=tip(g);
  stg.className="stage gxs b53t";
  stg.innerHTML=`<p class="steplab">Aprende · ${s.gi+1} de ${n}</p><div class="lh"><h2>${esc(g.h)}</h2></div>
   <div class="gxmz"><span class="b53-mm">${body()}</span><div class="gxbb">Te lo explico en piezas. Míralo y luego practicamos.</div></div>
   ${x.f&&x.f.length?`<p class="gxsh">Así se arma</p>${x.f.map(H.formula).join("")}`:""}
   <div class="gxr"><p class="gxrh">La regla</p><p>${x.r}</p></div>
   ${x.d&&x.d.length?`<p class="gxsh">Ejemplos</p><div class="gxex">${x.d.map(([tt,es])=>`<button class="gxe" data-say="${esc(H.plain(tt))}"><span class="gxet">${H.tg(tt,"t")}<small>${esc(es)}</small></span><span class="gxsp">${H.SPK}</span></button>`).join("")}</div>`:""}
   ${x.l&&x.l.length?`<p class="gxsh">Para tenerlo a la mano</p>${H.list(x.l)}`:""}
   ${t?`<div class="b53-tip"><span class="b53-mm sm">${body()}</span><p><b>¿Cuándo se usa?</b> ${esc(t)}</p></div>`:""}`;
  const d=document.querySelector(".lesson .dock");
  if(d){const nb=d.querySelector('[data-act="next"]');if(nb)nb.textContent="Ya entendí";else d.innerHTML=`<div class="row"><button class="btn sec" data-act="prev">Anterior</button><button class="btn x2" data-act="next">Ya entendí</button></div>`}
}

/* ---------- Aprende automático para gramática sin datos de piezas ---------- */
function autoTeach(s,u,g,stg){const n=u.g.length,b=String(g.b||"");
  const pairs=[],seen=new Set();const re=/<b>([^<]{1,40})<\/b>\s*=\s*«?([^«».;:()<]{1,32})»?/g;let m;
  while((m=re.exec(b))&&pairs.length<4){const k=m[1].trim();if(seen.has(k))continue;seen.add(k);pairs.push([k,m[2].trim().replace(/,$/,"")])}
  const re2=/<b>([^<]{1,30})<\/b>\s*\(([^)]{1,30})\)/g;while((m=re2.exec(b))&&pairs.length<4){const k=m[1].trim();if(seen.has(k))continue;seen.add(k);pairs.push([k,m[2].trim()])}
  const bold=[...b.matchAll(/<b>([^<]{1,30})<\/b>/g)].map(x=>x[1].replace(/^[-–]/,"").trim()).filter(x=>x&&!/\s/.test(x)&&x.length>1);
  const COL=["#FFD43B","#8EE3C8","#FFB3C7","#BFD3FF"];
  const hl=t=>{let h=esc(t);bold.forEach((w,i)=>{const e=esc(w).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");h=h.replace(new RegExp(`(${e})`,"g"),`<mark style="background:${COL[i%4]}">$1</mark>`)});return h};
  const ex=(g.ex||[]).slice(0,4),t=tip(g);
  stg.className="stage gxs b53t";
  stg.innerHTML=`<p class="steplab">Aprende · ${s.gi+1} de ${n}</p><div class="lh"><h2>${esc(g.h)}</h2></div>
   <div class="gxmz"><span class="b53-mm">${body()}</span><div class="gxbb">Te lo explico en piezas. Míralo y luego practicamos.</div></div>
   ${pairs.length?`<p class="gxsh">Las piezas</p><div class="b53-pc">${pairs.map((p,i)=>`<span style="background:${COL[i%4]}"><b>${esc(p[0])}</b><small>${esc(p[1])}</small></span>`).join("")}</div>`:""}
   <div class="gxr"><p class="gxrh">La regla</p><p>${b}</p></div>
   ${ex.length?`<p class="gxsh">Ejemplos</p><div class="gxex">${ex.map(e=>`<button class="gxe" data-say="${esc(e[0])}"><span class="gxet"><span class="${scr(e[0])}" lang="${S.lang}">${hl(e[0])}</span><small>${esc(e[2]||e[1]||"")}</small></span><span class="gxsp">${SPK}</span></button>`).join("")}</div>`:""}
   ${g.tb&&g.tb.length?`<p class="gxsh">Para tenerlo a la mano</p><div class="b53-tb">${g.tb.map(r=>`<div>${(Array.isArray(r)?r:[r]).map(c=>`<span>${esc(String(c))}</span>`).join("")}</div>`).join("")}</div>`:""}
   ${t?`<div class="b53-tip"><span class="b53-mm sm">${body()}</span><p><b>¿Cuándo se usa?</b> ${esc(t)}</p></div>`:""}`;
  const d=document.querySelector(".lesson .dock");if(d){const nb=d.querySelector('[data-act="next"]');if(nb)nb.textContent="Ya entendí";else d.innerHTML=`<div class="row"><button class="btn sec" data-act="prev">Anterior</button><button class="btn x2" data-act="next">Ya entendí</button></div>`}}
const _r=render;render=function(){
  try{const s=lesson&&tab==="path"&&lesson.steps[lesson.i];if(s&&s.k==="teach"&&window.H34&&H34.gxOf(lesson.u,s.gi)){s.ph=1;s.gok=true;s.b53=1}}catch(e){window.__hc&&__hc(e)}
  _r.apply(this,arguments);
  try{if(!lesson||tab!=="path")return;const s=lesson.steps[lesson.i];if(!s)return;const u=LU(),stg=document.querySelector(".lesson .stage");if(!u||!stg)return;
    if(s.k==="intro"&&lesson.part!=null&&!lesson.exam&&!u.read)cover(u,lesson.u,stg);
    else if(s.k==="teach"&&s.b53){const x=H34.gxOf(lesson.u,s.gi);if(x)teach(s,u,u.g[s.gi],x,stg)}
    else if(s.k==="teach"&&u.g&&u.g[s.gi]&&!(window.H34&&H34.gxOf(lesson.u,s.gi)))autoTeach(s,u,u.g[s.gi],stg)
  }catch(e){console.warn("v53",e)}};
})();
