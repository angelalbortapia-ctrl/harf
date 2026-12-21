/* prueba de v279: clases por idioma. Compara el contenido con la versión que carga todo. */
const {JSDOM,VirtualConsole,ResourceLoader}=require('jsdom');const fs=require('fs'),path=require('path');
const load=require('./load.js');
function lazyLoad(dir,ls){const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.message||e).slice(0,200)));
 class RL extends ResourceLoader{fetch(url,o){const b='https://example.org/harf/';if(url.startsWith(b)){const f=path.join(dir,url.slice(b.length).split('?')[0]);if(fs.existsSync(f)){const p=Promise.resolve(fs.readFileSync(f));p.abort=()=>{};return p}}const p=Promise.reject(new Error('no '+url));p.abort=()=>{};return p}}
 const html=fs.readFileSync(dir+'/'+(process.env.PAGE||'index.html'),'utf8');
 const dom=new JSDOM(html,{runScripts:'dangerously',resources:new RL(),pretendToBeVisual:true,url:'https://example.org/harf/',virtualConsole:vc,beforeParse(w){
  w.speechSynthesis={getVoices:()=>[],speak(){},cancel(){},addEventListener(){},onvoiceschanged:null};w.SpeechSynthesisUtterance=function(){};
  w.matchMedia=()=>({matches:false,addEventListener(){},addListener(){},removeEventListener(){}});w.HTMLCanvasElement.prototype.getContext=()=>null;
  w.AudioContext=undefined;w.fetch=()=>Promise.reject(new Error('nofetch'));w.scrollTo=()=>{};w.getComputedStyle=function(){return new Proxy({},{get:(t,k)=>k==='getPropertyValue'?()=>'':k==='display'?'block':''})};
  w.HTMLElement.prototype.scrollIntoView=function(){};w.IntersectionObserver=function(){return{observe(){},disconnect(){},unobserve(){}}};w.ResizeObserver=w.IntersectionObserver;
  for(const k in ls)w.localStorage.setItem(k,ls[k])}});return {dom,errs}}
const strip=k=>(k==='_fx199'||k==='_fxw'||k==='_gx'||k==='gx')?undefined:undefined;
const J=U=>JSON.stringify(U,(k,v)=>(k==='_fx199'||k==='_fxw')?undefined:v);
const OLD=process.argv[2],NEW=process.argv[3],LANG0=process.env.L0||'tr';
const st={onboarded:true,lang:LANG0,mascot:'pamuk',prog:{},xp:120,cur:{}};
const a=load(OLD+'/index.html',{ls:{'harf-v2':JSON.stringify(st)}});
setTimeout(async()=>{const WA=a.dom.window;const ref={};for(const l of ['tr','ar','en','fr','zh'])ref[l]=J(WA.eval(`HARF.${l}.units`));
 /* lección guardada a media clase en cada idioma, armada con los datos completos */
 const cur={};for(const l of ['tr','ar','en','fr','zh']){const ui={tr:2,ar:7,en:3,fr:4,zh:5}[l];WA.eval(`S.lang="${l}";var __L=buildLesson(${ui},0);__L.i=Math.min(5,__L.steps.length-2);S.cur["${l}"]=__L`);cur[l]=JSON.parse(WA.eval(`JSON.stringify(S.cur["${l}"])`))}
 const st2=Object.assign({},st,{cur});
 const b=lazyLoad(NEW,{'harf-v2':JSON.stringify(st2)});const W=b.dom.window;
 await new Promise(r=>setTimeout(r,9000));
 const out=[];out.push('HCL '+JSON.stringify(W.eval('({ok:HCL.ok,pend:HCL.pend,cur:HCL.cur})')));
 out.push('cur guardadas al abrir: '+W.eval('Object.keys(S.cur).join(",")'));
 out.push(LANG0+' igual al abrir: '+(J(W.eval(`HARF.${LANG0}.units`))===ref[LANG0]));
 for(const l of ['tr','ar','en','fr','zh']){if(l===LANG0)continue;
   out.push(l+' sin clase al abrir: '+(J(W.eval(`HARF.${l}.units`))!==ref[l]));
   W.eval(`S.lang="${l}";render()`);await new Promise(r=>setTimeout(r,2500));
   const same=J(W.eval(`HARF.${l}.units`))===ref[l];
   out.push(l+' al cambiar: cargada '+W.eval(`HCL.ok.${l}`)+' igual '+same+' lección guardada '+(W.eval(`!!S.cur.${l}`))+' vista '+W.eval('document.querySelector("#view")?document.querySelector("#view").textContent.length:0'));
   if(!same){const A=JSON.parse(J(W.eval(`HARF.${l}.units`))),B=JSON.parse(ref[l]);for(let i=0;i<B.length;i++){if(JSON.stringify(A[i])!==JSON.stringify(B[i])){out.push('  difiere unidad '+i+' '+JSON.stringify(A[i]).length+' vs '+JSON.stringify(B[i]).length);break}}}}
 console.log(out.join('\n'));console.log('errs',b.errs.filter(x=>!/HTMLMediaElement|nofetch|navigation/.test(x)).slice(0,6));process.exit(0)},9000);
