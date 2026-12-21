const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:{}},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{for(const l of ['fr','en','ar','zh']){await W.eval(`HCL.load("${l}")`);await sl(200);E(`S.lang="${l}";tab="path";lesson=null;render()`);
   out.push(l+' agregadas '+E(`HARF.${l}._e43`)+' glosas '+E(`HARF.${l}._e39g`));
   const bad=E(`(function(){let n=0;for(const u of [0,5,12,21,47]){for(let p=0;p<3;p++){try{const L=buildLesson(u,p);if(!L||!L.steps.length)n++}catch(e){n++}}}return n})()`);ok(bad===0,l+' lecciones se arman')}
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
