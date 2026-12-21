// C10 · corre las pruebas de Harf en jsdom, cada una en su propio proceso, y falla si alguna marca FAIL, EXC o un error de la página.
// Uso: node correr.js RAIZ_DEL_REPO [grupo de 1 a N]/N   (ejemplo: node correr.js ../.. 2/3)
const {execFile}=require('child_process');const fs=require('fs'),path=require('path');
const R=path.resolve(process.argv[2]||'../..');const [g,G]=(process.argv[3]||'1/1').split('/').map(Number);
const RUIDO=/HTMLMediaElement|nofetch|getContext|clearRect|Not implemented/;
const pruebas=fs.readdirSync(__dirname).filter(f=>/^t\d+\.js$/.test(f)).sort((a,b)=>parseInt(a.slice(1))-parseInt(b.slice(1)))
  .map(f=>({n:f,env:{}})).concat(Object.entries({tr:[0,3,12],ar:[2,30],en:[1,20],fr:[4,40],zh:[2,40]}).flatMap(([l,us])=>us.map(u=>({n:'lzw.js',l:l+' '+u,env:{PLAN:JSON.stringify({[l]:[u]})}}))));
const mias=pruebas.filter(p=>!process.env.SOLO||new RegExp(process.env.SOLO).test(p.n)).filter((_,i)=>i%G===g-1);
function una(p){return new Promise(res=>{const t0=Date.now();
  execFile(process.execPath,['--max-old-space-size=6000',p.n,R],{cwd:__dirname,env:{...process.env,...p.env},timeout:300000,maxBuffer:1<<26},(err,so,se)=>{
    const out=String(so||'')+String(se||'');const lin=out.split('\n');
    const malas=lin.filter(l=>/^FAIL|^EXC/.test(l));
    let errs=[];const e=lin.find(l=>/^errs /.test(l))||lin.reverse().find(l=>/ errs \[/.test(l))||'';const m=e.match(/errs (\[.*\])/);
    try{errs=m?JSON.parse(m[1]):[]}catch(_){errs=[m?m[1]:'']}errs=errs.filter(x=>!RUIDO.test(x));
    const fw=(out.match(/fails (\d+)/)||[])[1];const ok=!err&&!malas.length&&!errs.length&&(fw===undefined||fw==='0')&&(lin.length>1);
    res({n:p.n+(p.l?' ('+p.l+')':''),ok,s:Math.round((Date.now()-t0)/1000),oks:(out.match(/^OK/mg)||[]).length,malas,errs,cod:err&&(err.code||err.signal),cola:ok?'':out.slice(-1500)})})})}
(async()=>{const r=[];const P=Number(process.env.A_LA_VEZ||2);let i=0;
  await Promise.all(Array.from({length:P},async()=>{while(i<mias.length){const p=mias[i++];const x=await una(p);r.push(x);
    console.log((x.ok?'bien ':'MAL  ')+x.n+' · '+x.oks+' revisiones · '+x.s+' s'+(x.ok?'':'\n'+[...x.malas,...x.errs.map(e=>'error: '+e),x.cod?'salida: '+x.cod:''].join('\n')+'\n--- final de la salida ---\n'+x.cola))}}));
  const mal=r.filter(x=>!x.ok);const md='## Pruebas en jsdom (grupo '+g+' de '+G+')\n\n'+(r.length-mal.length)+' de '+r.length+' bien'+(mal.length?'. Fallaron: '+mal.map(x=>x.n).join(', '):'')+'\n';
  if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,md);console.log(md);process.exit(mal.length?1:0)})();
