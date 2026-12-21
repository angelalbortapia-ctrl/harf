/* ===== v38 · diccionario al tocar + palabras por frecuencia ===== */
(function(){
  const DICT={},LOAD={};const H={};window.H38=H;
  const POS={noun:"sustantivo",verb:"verbo",adj:"adjetivo",adv:"adverbio",pron:"pronombre",prep:"preposición",postp:"posposición",conj:"conjunción",intj:"interjección",num:"número",name:"nombre propio",particle:"partícula",phrase:"frase",character:"carácter",det:"determinante",suffix:"sufijo",prefix:"prefijo",article:"artículo",classifier:"clasificador",proverb:"refrán"};
  function load(l){if(DICT[l])return Promise.resolve(DICT[l]);if(!LOAD.all)LOAD.all=fetch("dict/all.json").then(r=>r.ok?r.json():null).then(j=>{if(j){Object.assign(DICT,j);H.raw=j}return j}).catch(()=>{delete LOAD.all;return null});return LOAD.all.then(()=>DICT[l]||null)}
  H.load=load;
  function stripAr(t){return t.replace(/[ً-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي")}
  function norm(l,w){w=String(w||"").trim();if(l==="tr")w=w.replace(/I/g,"ı").replace(/İ/g,"i").toLowerCase();else w=w.toLowerCase();if(l==="ar")w=stripAr(w);
    return w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,"")}
  function cands(l,n){
    const c=[n];
    if(l==="tr"){if(n.includes("'"))c.push(n.split("'")[0]);for(let k=n.length-1;k>=3;k--)c.push(n.slice(0,k))}
    else if(l==="ar"){let w=n;for(const p of ["وال","بال","فال","كال","لل","ال","و","ف","ب","ل","ك"])if(w.startsWith(p)&&w.length-p.length>=2){c.push(w.slice(p.length))}
      const base=c.slice();for(const b of base)for(const s of ["هما","كما","ها","هم","هن","كم","نا","ني","ه","ك","ي","ة","ات","ون","ين","ان"])if(b.endsWith(s)&&b.length-s.length>=2){c.push(b.slice(0,-s.length));if(s==="ة"||s==="ات")c.push(b.slice(0,-s.length)+"ة")}}
    else if(l==="en"){for(const [s,r] of [["'s",""],["ies","y"],["es",""],["s",""],["ied","y"],["ed",""],["ed","e"],["ing",""],["ing","e"],["er",""],["est",""],["ly",""]])if(n.endsWith(s)&&n.length-s.length>=2)c.push(n.slice(0,-s.length)+r);
      const dbl=c.filter(x=>/([bdglmnprt])\1$/.test(x)).map(x=>x.slice(0,-1));c.push(...dbl)}
    return c}
  function lookup(l,word){
    const d=DICT[l];if(!d)return null;const n=norm(l,word);if(!n)return null;
    const cs=cands(l,n);
    for(let k=0;k<cs.length;k++){const ids=d.f[cs[k]];if(ids&&ids.length)return {n,guess:k>0&&l==="tr"&&cs[k].length<n.length-1&&!n.includes("'"),ents:ids.map(i=>d.e[i])}}
    return null}
  H.lookup=lookup;
  function rank(l,word){const r=lookup(l,word);if(!r)return 0;const e=r.ents[0];return norm(l,e[0])===r.n?e[4]:0}
  H.rank=rank;
  function rankLabel(rk){return !rk?null:rk<=100?["Top 100","t1"]:rk<=500?["Top 500","t2"]:rk<=1000?["Top 1000","t3"]:rk<=3000?["Top 3000","t4"]:null}

  /* ---------- tarjeta del diccionario ---------- */
  function closeCard(){const c=document.querySelector(".dcard");if(c)c.remove();try{CSS.highlights&&CSS.highlights.delete("dword")}catch(e){window.__hc&&__hc(e)}}
  function show(word,r,range){
    closeCard();const l=S.lang,dir=l==="ar"?' dir="rtl"':"";
    const el=document.createElement("div");el.className="dcard";
    let body="";
    if(!r){body=`<p class="dc-none">No encontré «${esc(word)}» en el diccionario.</p>`}
    else{
      body=(r.ents[0][2]&&r.ents[0][2].length?r.ents.slice(0,1):r.ents.slice(0,2)).map((e,i)=>{
        const [lem,pos,es,en,rk,rom]=e,lab=rankLabel(rk),same=norm(l,lem)===r.n;
        return `<div class="dc-e">${!same?`<div class="dc-form">${r.guess?"Parece venir de":"Forma de"} <b class="${l}"${dir} lang="${l}">${esc(lem)}</b></div>`:""}
          ${rom&&(l==="ar"||l==="zh")?`<div class="dc-rom">${esc(rom)}</div>`:""}
          <div class="dc-row">${pos&&POS[pos]?`<span class="dc-pos">${POS[pos]}</span>`:""}${lab?`<span class="dc-top ${lab[1]}">${lab[0]}</span>`:""}</div>
          ${es&&es.length?`<p class="dc-es">${es.map(esc).join(" · ")}</p>`:`<p class="dc-en"><small>En inglés:</small> ${esc(en)}</p>`}</div>`}).join("");
    }
    el.innerHTML=`<div class="dc-sc" data-dc="x"></div><div class="dc-p" role="dialog" aria-label="Diccionario">
      <div class="dc-h"><b class="${l}"${dir} lang="${l}">${esc(word)}</b><button class="tlab-x" data-dc="x" aria-label="Cerrar">${XI}</button></div>
      ${body}<div class="dc-b"><button class="btn sec" data-dc="say">${SPK}Escuchar</button></div>
      <p class="dc-src">Diccionario: Wiktionary (CC BY-SA) · frecuencia: OpenSubtitles</p></div>`;
    el.dataset.w=word;document.body.appendChild(el);
    try{if(range&&window.Highlight&&CSS.highlights)CSS.highlights.set("dword",new Highlight(range))}catch(e){window.__hc&&__hc(e)}
  }
  /* ---------- dónde se puede tocar ---------- */
  const QUIZ=new Set(["mc","match","check","order","listen","type","typeS","spell","sceneq","tone","exam","gen","generr"]);
  function allowed(el){
    if(!el||el.closest("button,a,input,textarea,select,.opts,.opt,.bank,.answer,.sptiles,.typein,.dcard,.tlab,.sheet .seg,.gm,.mp"))return false;
    if(tab==="path"&&lesson&&!lesson.syn){const s=lesson.steps[lesson.i];if(s&&QUIZ.has(s.k)&&!document.querySelector(".dock.fb, .fb"))return false}
    return true}
  function wordAt(x,y){
    let rg=null;
    if(document.caretRangeFromPoint)rg=document.caretRangeFromPoint(x,y);
    else if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);if(p){rg=document.createRange();rg.setStart(p.offsetNode,p.offset)}}
    if(!rg)return null;const node=rg.startContainer;if(!node||node.nodeType!==3)return null;
    const t=node.textContent,i=Math.min(rg.startOffset,t.length-1),l=S.lang;
    if(i<0)return null;
    if(l==="zh"){
      const d=DICT.zh;if(!d||!/\p{Script=Han}/u.test(t[i]||""))return null;
      let best=null;for(let len=4;len>=1&&!best;len--)for(let s=Math.max(0,i-len+1);s<=i;s++){const w=t.slice(s,s+len);if(w.length===len&&d.f[w]){best=[s,s+len];break}}
      if(!best)best=[i,i+1];const r=document.createRange();r.setStart(node,best[0]);r.setEnd(node,best[1]);return {w:t.slice(best[0],best[1]),r}}
    const re=/[\p{L}\p{M}\p{N}'’]/u;if(!re.test(t[i]||"")){if(i>0&&re.test(t[i-1]))return wordAt2(node,i-1);return null}
    return wordAt2(node,i)}
  function wordAt2(node,i){const t=node.textContent,re=/[\p{L}\p{M}\p{N}'’]/u;let a=i,b=i+1;while(a>0&&re.test(t[a-1]))a--;while(b<t.length&&re.test(t[b]))b++;
    const w=t.slice(a,b).replace(/^['’]+|['’]+$/g,"");if(!w)return null;const r=document.createRange();r.setStart(node,a);r.setEnd(node,b);return {w,r}}
  document.addEventListener("click",e=>{
    const c=e.target.closest("[data-dc]");
    if(c){e.preventDefault();e.stopPropagation();const a=c.dataset.dc;if(a==="x")closeCard();else if(a==="say"){const w=document.querySelector(".dcard");if(w)speak(w.dataset.w)}return}
    const l=S.lang;const el=e.target.closest(`[lang="${l}"]`);if(!el||!allowed(e.target))return;
    if(!DICT[l]){load(l);return}
    const hit=wordAt(e.clientX,e.clientY);if(!hit)return;
    e.preventDefault();e.stopPropagation();
    show(hit.w,lookup(l,hit.w),hit.r);try{sfx("tap")}catch(_){window.__hc&&__hc(_)}
  },true);
  /* palabras clave de los cuentos: también abren la tarjeta completa */
  document.addEventListener("click",e=>{const g=e.target.closest(".gw[data-gw]");if(!g||!DICT[S.lang])return;
    const r=lookup(S.lang,g.dataset.gw);if(!r)return;e.preventDefault();e.stopPropagation();
    if(g.dataset.ges)r.ents=[[g.dataset.gw,r.ents[0][1],[g.dataset.ges],"",r.ents[0][4],r.ents[0][5]],...r.ents.slice(0,1).filter(x=>norm(S.lang,x[0])!==norm(S.lang,g.dataset.gw))];
    show(g.dataset.gw,r,null)},true);

  /* ---------- etiqueta de frecuencia en las tarjetas de palabra nueva ---------- */
  function badge(){
    try{if(tab!=="path"||!lesson)return;const s=lesson.steps[lesson.i];if(!s||s.k!=="card"||s.vi==null)return;
      const w=LU().v[s.vi][0],lab=rankLabel(rank(S.lang,w));if(!lab)return;
      const st=document.querySelector(".stage");if(!st||st.querySelector(".dc-top"))return;
      const big=[...st.querySelectorAll(`[lang="${S.lang}"]`)].sort((a,b)=>parseFloat(getComputedStyle(b).fontSize)-parseFloat(getComputedStyle(a).fontSize))[0];
      if(!big)return;const b=document.createElement("div");b.className="dc-badge";
      b.innerHTML=`<span class="dc-top ${lab[1]}">${lab[0]}</span><span>de las palabras más usadas</span>`;big.insertAdjacentElement("afterend",b)}catch(e){window.__hc&&__hc(e)}}
  const _r=render;render=function(){_r();if(!DICT[S.lang])load(S.lang).then(()=>{try{badge()}catch(e){window.__hc&&__hc(e)}});badge()};
  for(const fn of ["go","goTab","startLesson"]){const f=window[fn];if(typeof f==="function")window[fn]=function(){closeCard();return f.apply(this,arguments)}}
})();
