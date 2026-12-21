/* ===== v39 · Fábrica de palabras (turco), más verbos (árabe), clasificadores (chino), irregulares (inglés) ===== */
(function(){
  const H={};window.H39=H;let F=null,st=null;
  const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  const pick=a=>a[Math.random()*a.length|0];
  function data(){if(F)return Promise.resolve(F);return (window.H38?H38.load(S.lang):Promise.resolve(null)).then(()=>{F=window.H38&&H38.raw?H38.raw._fab:null;return F}).catch(()=>null)}
  /* en cuanto haya datos, el árabe usa la lista grande de verbos */
  function upgradeAr(){try{if(!F||!window.H25||!H25.prac)return;const vs=H25.prac.ar.verbs;if(vs.length>=F.ar.length)return;
    const have=new Set(vs.map(v=>v.v.replace(/[ً-ْ]/g,"")));F.ar.forEach(v=>{if(!have.has(v.v.replace(/[ً-ْ]/g,"")))vs.push({v:v.v,pres3:v.pres3,es:v.es,past:v.past,pres:v.pres,imp:v.imp})});
    vs.forEach(v=>{if(!v.imp){const f=F.ar.find(x=>x.v.replace(/[ً-ْ]/g,"")===v.v.replace(/[ً-ْ]/g,""));if(f)v.imp=f.imp}})}catch(e){window.__hc&&__hc(e)}}

  const CASE={nom:["",""],acc:["Objeto definido","-(y)ı / -(y)i / -(y)u / -(y)ü"],dat:["Dirección: a, hacia","-(y)a / -(y)e"],loc:["Lugar: en","-da / -de / -ta / -te"],abl:["Origen: desde","-dan / -den / -tan / -ten"],gen:["De quién: de","-(n)ın / -(n)in / -(n)un / -(n)ün"]};
  const POSS=["mi","tu","su (de él/ella)","nuestro","su (de ustedes)","su (de ellos)"];
  const PERS=["yo","tú","él/ella","nosotros","ustedes","ellos"],PTR=["ben","sen","o","biz","siz","onlar"];
  const TEN={pres:"presente (ahora, -iyor)",past:"pasado (-di)",fut:"futuro (-ecek)"};
  const BACK="aıou",FRONT="eiöü";
  function variants(b){const out=new Set();
    const sw={a:"e",e:"a",ı:"i",i:"ı",u:"ü",ü:"u",o:"ö",ö:"o"},four={ı:["i","u","ü"],i:["ı","u","ü"],u:["ü","ı","i"],ü:["u","i","ı"]};
    let x=[...b].map(c=>sw[c]||c).join("");if(x!==b)out.add(x);
    const fv=[...b].findIndex(c=>four[c]);if(fv>=0)four[b[fv]].forEach(r=>out.add(b.slice(0,fv)+r+b.slice(fv+1)));
    if(/^d/.test(b))out.add("t"+b.slice(1));if(/^t/.test(b))out.add("d"+b.slice(1));
    out.delete(b);return [...out]}
  function trWhy(q){
    const parts=q.b.map((b,k)=>`<span class="fw-b">-${esc(b)}</span>`).join(" + ");
    const last=(w)=>{for(let i=w.length-1;i>=0;i--){if(BACK.includes(w[i]))return "vocal de atrás ("+w[i]+")";if(FRONT.includes(w[i]))return "vocal de adelante ("+w[i]+")"}return""};
    let tip=`La última vocal de <b>${esc(q.rr)}</b> es ${last(q.rr)}: por eso las terminaciones van con ${BACK.includes([...q.rr].reverse().find(c=>(BACK+FRONT).includes(c))||"e")?"a / ı / u":"e / i / ü"}.`;
    if(q.rr!==q.r)tip+=` Además <b>${esc(q.r)}</b> cambia a <b>${esc(q.rr)}</b> antes de vocal (p→b, ç→c, t→d, k→ğ).`;
    return `<div class="fw-why"><div>${esc(q.rr)} + ${parts}</div><p>${tip}</p></div>`}

  /* ---------- crear rondas ---------- */
  function round(mode){
    const qs=[];
    if(mode==="trn"){const pool=F.tr.n;for(let k=0;k<10;k++){const [r,rr,bs,pl,po,c,es]=pick(pool),b=bs.split("|");
      const dis=shuf(b.flatMap(variants)).filter(x=>!b.includes(x)).slice(0,Math.max(2,5-b.length));
      qs.push({t:"build",r,rr,b,f:rr+b.join(""),es,tiles:shuf([...b,...dis]),meta:[pl?"plural":"",po>=0?POSS[po]:"",CASE[c][0]].filter(Boolean).join(" · ")})}}
    else if(mode==="trv"){const pool=F.tr.v;for(let k=0;k<10;k++){const [v,t,n,p,rr,bs]=pick(pool),b=bs.split("|");
      const dis=shuf(b.flatMap(variants)).filter(x=>!b.includes(x)).slice(0,Math.max(2,5-b.length));
      qs.push({t:"build",r:v,rr,b,f:rr+b.join(""),es:`${F.tr.ves[v]} · ${PERS[p]} (${PTR[p]})${n?" · negativo":""}`,tiles:shuf([...b,...dis]),meta:TEN[t]})}}
    else if(mode==="zh"){const pool=F.zh,cls=[...new Set(pool.map(x=>x[1]))];for(let k=0;k<10;k++){const [w,c,es]=pick(pool);
      qs.push({t:"mc",q:`一 ＿ ${w}`,qs:es,ok:c,opts:shuf([c,...shuf(cls.filter(x=>x!==c)).slice(0,3)]),say:`一${c}${w}`,w})}}
    else if(mode==="en"){const pool=F.en;for(let k=0;k<10;k++){const [b,p,pp,es]=pick(pool),part=Math.random()<.5,ok=part?pp:p;
      const others=shuf(pool.filter(x=>x[0]!==b)).slice(0,2).map(x=>part?x[2]:x[1]),fake=b+"ed";
      qs.push({t:"mc",q:b,qs:`${es} · ${part?"participio (have …)":"pasado"}`,ok,opts:shuf([...new Set([ok,fake,part?p:pp,...others])]).slice(0,4).concat([]).filter((x,i,a)=>a.indexOf(x)===i),say:ok,row:[b,p,pp,es]});
      const q=qs[qs.length-1];if(!q.opts.includes(ok))q.opts[0]=ok;q.opts=shuf(q.opts)}}
    st={mode,qs,i:0,built:[],pick:null,score:0};
  }
  H.on=()=>!!(st&&st.lang===S.lang);H.reset=()=>{st=null};
  /* ---------- pantallas ---------- */
  function card(mode,title,txt,cta){return `<div class="phc fw-card"><b>${title}</b><span>${txt}</span><button class="btn wide" data-f39="start" data-m="${mode}">${cta}</button></div>`}
  H.cards=()=>{if(S.lang==="tr")return card("trn","Fábrica de palabras","Pega bloques a una palabra para decir cosas como «desde nuestras casas» (evlerimizden). La app revisa la armonía de vocales.","Armar 10 palabras")+card("trv","Fábrica de verbos","Arma verbos completos: «no fuimos» = git + me + di + k. Presente, pasado y futuro, afirmativo y negativo.","Armar 10 verbos");
    return ""};
  H.home=()=>{
    if(S.lang==="zh")return `<div class="phome">${card("zh","Clasificadores","En chino no se dice «un libro», se dice «un <b>本</b> libro». Cada tipo de cosa lleva su palabra: 本 para libros, 张 para cosas planas, 只 para animales pequeños…","Practicar 10")}</div>`;
    if(S.lang==="en")return `<div class="phome">${card("en","Verbos irregulares","Los verbos más usados del inglés no siguen la regla de -ed: go → went → gone. Practica el pasado y el participio de 80 verbos.","Practicar 10")}<p class="sgh">Tabla</p><div class="fw-tbl">${F?F.en.map(r=>`<button data-say="${esc(r[0])}, ${esc(r[1])}, ${esc(r[2])}"><b lang="en">${esc(r[0])}</b><span lang="en">${esc(r[1])} · ${esc(r[2])}</span><small>${esc(r[3])}</small></button>`).join(""):""}</div></div>`;
    if(S.lang==="fr"&&window.H68)return H68.frHome();
    return ""};
  H.render=()=>{
    if(!F){data().then(()=>render());return `<p class="sgh">Cargando…</p>`}
    const q=st.qs[st.i];if(!q)return end();
    const bar=`<div class="rdtop"><button class="btn text" data-f39="home">‹ Salir</button></div><div class="pqbar"><i style="width:${st.i/st.qs.length*100}%"></i></div><small class="pqn">${st.i+1} de ${st.qs.length}</small>`;
    const ans=st.pick!=null;
    if(q.t==="build"){
      const cur=q.rr+st.built.map(i=>q.tiles[i]).join(""),ok=ans&&st.pick===q.f;
      return `<div class="pq fw">${bar}<div class="pqh"><small>${esc(q.meta)}</small><p class="fw-q">Arma: <b>«${esc(q.es)}»</b></p></div>
        <div class="fw-line" lang="tr"><span class="fw-root">${esc(q.rr)}</span>${st.built.map((i,k)=>`<button class="fw-tile in" data-f39="un" data-k="${k}" ${ans?"disabled":""}>-${esc(q.tiles[i])}</button>`).join("")}<span class="fw-eq">= <b>${esc(cur)}</b></span></div>
        <div class="fw-bank">${q.tiles.map((t,i)=>`<button class="fw-tile" data-f39="add" data-i="${i}" ${st.built.includes(i)||ans?"disabled":""} lang="tr">-${esc(t)}</button>`).join("")}</div>
        ${ans?`<div class="pfb ${ok?"ok":"no"}"><b>${ok?"¡Bien armada!":"Era <span lang='tr'>"+esc(q.f)+"</span>"}</b>${trWhy(q)}
          <div class="pfbb"><button class="abtn round sm" data-say="${esc(q.f)}" aria-label="Escuchar">${SPK}</button><button class="btn" data-f39="next">${st.i===st.qs.length-1?"Ver resultado":"Siguiente"}</button></div></div>`
        :`<div class="fw-act"><button class="btn sec" data-f39="clr" ${st.built.length?"":"disabled"}>Borrar</button><button class="btn" data-f39="chk" ${st.built.length?"":"disabled"}>Revisar</button></div>`}</div>`}
    const L=S.lang,ok=ans&&st.pick===q.ok;
    const opts=q.opts.map(o=>{const c=ans?(o===q.ok?"right":o===st.pick?"wrong":"dim"):"";return `<button class="popt ${c} ${L==="zh"?"zh":""}" lang="${L}" data-f39="pick" data-o="${esc(o)}" ${ans?"disabled":""}>${esc(o)}</button>`}).join("");
    const why=L==="zh"?`<span>${esc(CLX[q.ok]||"")}</span>`:q.row?`<span lang="en"><b>${esc(q.row[0])}</b> → ${esc(q.row[1])} → ${esc(q.row[2])}</span>`:"";
    return `<div class="pq">${bar}<div class="pqh"><small>${esc(q.qs)}</small><div class="pqw ${L}" lang="${L}">${esc(q.q)}</div><p>${L==="zh"?"¿Qué clasificador va?":"Elige la forma correcta"}</p></div><div class="popts">${opts}</div>
      ${ans?`<div class="pfb ${ok?"ok":"no"}"><b>${ok?"¡Bien!":"Era "+esc(q.ok)}</b>${why}<div class="pfbb"><button class="abtn round sm" data-say="${esc(q.say)}" aria-label="Escuchar">${SPK}</button><button class="btn" data-f39="next">${st.i===st.qs.length-1?"Ver resultado":"Siguiente"}</button></div></div>`:""}</div>`};
  const CLX={"本":"本 (běn): cosas encuadernadas, como libros y revistas.","张":"张 (zhāng): cosas planas: mesas, camas, fotos, boletos.","只":"只 (zhī): animales pequeños y una de un par (una mano).","条":"条 (tiáo): cosas largas y flexibles: ríos, caminos, peces, pantalones.","件":"件 (jiàn): prendas de ropa de arriba y asuntos.","辆":"辆 (liàng): vehículos.","杯":"杯 (bēi): una taza o un vaso de algo.","瓶":"瓶 (píng): una botella de algo.","双":"双 (shuāng): un par.","把":"把 (bǎ): cosas que se agarran por un mango: sillas, paraguas, llaves.","台":"台 (tái): aparatos y máquinas.","座":"座 (zuò): cosas grandes y fijas: montañas, puentes, ciudades.","家":"家 (jiā): negocios y lugares: tiendas, restaurantes, empresas.","位":"位 (wèi): personas, con respeto.","个":"个 (gè): el general; sirve para personas y muchas cosas.","节":"节 (jié): clases y secciones.","首":"首 (shǒu): canciones y poemas.","封":"封 (fēng): cartas.","部":"部 (bù): películas y teléfonos.","棵":"棵 (kē): árboles y plantas.","朵":"朵 (duǒ): flores y nubes.","头":"头 (tóu): animales grandes como vacas.","匹":"匹 (pǐ): caballos.","块":"块 (kuài): pedazos y relojes; también dinero.","支":"支 (zhī): cosas delgadas como plumas.","碗":"碗 (wǎn): un tazón de algo.","份":"份 (fèn): porciones, periódicos y trabajos.","间":"间 (jiān): cuartos.","扇":"扇 (shàn): puertas y ventanas."};
  function end(){const s=st.score,n=st.qs.length;
    return `<div class="rdend"><div class="rdendc">${typeof charSVG==="function"&&S.profile?`<span class="wchr ${s>=7?"cheer":""}">${charSVG(S.profile.av)}</span>`:""}<b>${s} de ${n} correctas</b><span>${s===n?"Todas bien.":s>=7?"Bien. Otra ronda y queda.":"Se aprende equivocándose: haz otra ronda."}</span></div>
      <div class="rdbtns"><button class="btn" data-f39="start" data-m="${st.mode}">Otra ronda</button><button class="btn text" data-f39="home">Volver</button></div></div>`}

  function fbScroll(){setTimeout(()=>{const f=document.querySelector('.pfb');if(f)f.scrollIntoView({block:'end',behavior:'smooth'})},60)}
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-f39]");if(!b)return;e.preventDefault();e.stopPropagation();
    const a=b.dataset.f39;
    if(a==="start"){data().then(()=>{if(!F)return;round(b.dataset.m);st.lang=S.lang;render();window.scrollTo(0,0)});return}
    if(a==="home"){st=null;render();window.scrollTo(0,0);return}
    if(!st)return;const q=st.qs[st.i];
    if(a==="add"){st.built.push(+b.dataset.i);try{sfx("tile")}catch(_){window.__hc&&__hc(_)}render();return}
    if(a==="un"){st.built.splice(+b.dataset.k,1);try{sfx("undo")}catch(_){window.__hc&&__hc(_)}render();return}
    if(a==="clr"){st.built=[];render();return}
    if(a==="chk"){st.pick=q.rr+st.built.map(i=>q.tiles[i]).join("");const ok=st.pick===q.f;if(ok){st.score++;try{addXP(1)}catch(_){window.__hc&&__hc(_)}}try{blip(ok)}catch(_){window.__hc&&__hc(_)}render();fbScroll();setTimeout(()=>{try{speak(q.f)}catch(_){window.__hc&&__hc(_)}},300);return}
    if(a==="pick"){st.pick=b.dataset.o;const ok=st.pick===q.ok;if(ok){st.score++;try{addXP(1)}catch(_){window.__hc&&__hc(_)}}try{blip(ok)}catch(_){window.__hc&&__hc(_)}render();fbScroll();setTimeout(()=>{try{speak(q.say)}catch(_){window.__hc&&__hc(_)}},300);return}
    if(a==="next"){st.i++;st.pick=null;st.built=[];render();window.scrollTo(0,0);return}
  },true);
  /* tablas árabes: agregar el imperativo */
  const _r=render;render=function(){_r();try{
    if(S.lang==="ar"&&F)upgradeAr();
    const vt=document.querySelector(".vt");if(vt&&S.lang==="ar"&&window.H25&&H25.pq&&H25.pq.table!=null&&!vt.querySelector(".fw-imp")){
      const v=H25.prac.ar.verbs[H25.pq.table];if(v&&v.imp&&v.imp[0]){const P=[["أنتَ","tú (hombre)"],["أنتِ","tú (mujer)"],["أنتم","ustedes"]];
        const h=`<p class="sgh fw-imp">Imperativo (órdenes)</p><div class="vtb">${P.map((p,i)=>`<div class="vtr"><span class="ar" dir="rtl">${p[0]}</span><small>${p[1]}</small><button class="vf ar" dir="rtl" lang="ar" data-say="${esc(v.imp[i])}">${esc(v.imp[i])}</button></div>`).join("")}</div>`;
        const foot=vt.querySelector(".foot");foot?foot.insertAdjacentHTML("beforebegin",h):vt.insertAdjacentHTML("beforeend",h)}}
  }catch(err){window.__hc&&__hc(err)}};
  setTimeout(()=>{data().then(()=>{if(S.lang==="ar"){upgradeAr();try{if(tab==="lib")render()}catch(e){window.__hc&&__hc(e)}}})},2500);
})();
