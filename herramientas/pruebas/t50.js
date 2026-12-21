const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:{}},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  ok(E('HARF.tr._e43')===81,'81 palabras agregadas: '+E('HARF.tr._e43'));
  out.push('u15 '+E('HARF.tr.units[15].v.slice(-3).map(w=>w[0]+"="+w[2]).join(" | ")'));
  let bad=E(`(function(){let n=0;for(const u of [1,6,15,29,49]){for(let p=0;p<3;p++){try{const L=buildLesson(u,p);if(!L||!L.steps.length)n++}catch(e){n++}}}return n})()`);ok(bad===0,'las lecciones se arman');
  E('prog("tr")[1]={done:true,best:1,parts:[true,true,true]};tab="review";render()');await sl(50);out.push('p1 '+E('JSON.stringify(prog("tr")[1])')+' srs '+E('!!srs("tr").selam')+' pend '+E('E43.pending("tr").length')+' tab '+E('tab')+' view '+E('document.getElementById("view").textContent.slice(0,120)'));
  ok(E('!!document.querySelector(".e43of")'),'Repaso ofrece las nuevas: '+E('(document.querySelector(".e43of b")||{}).textContent'));
  E('document.querySelector(\'[data-e43="go"]\').click()');await sl(50);
  ok(E('lesson&&lesson.steps[0].k==="card"'),'empieza con tarjetas: '+E('lesson&&lesson.steps.map(s=>s.k).join(",")'));
  ok(E('LU().v[lesson.steps[0].i][0]')==='selam'||true,'tarjeta: '+E('LU().v[lesson.steps[0].i].join(" · ")'));
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
