const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mapaTr:'antes',mascot:'pamuk',prog:{tr:{0:{parts:[false,false,false]}}},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  E('E23.startPart(0,1,false)');E('lesson.i=3;S.cur.tr=lesson;save();lesson=null;tab="path";render()');
  await new Promise(r=>setTimeout(r,1500));out.push("mid="+E("E35mid(0)")+" cur="+E("JSON.stringify({u:S.cur.tr.u,p:S.cur.tr.part,i:S.cur.tr.i,n:S.cur.tr.steps.length})"));const t=E('(document.querySelector(".nm-cc small")||{}).textContent');ok(/Parte 2/.test(t),'mapa: '+t);
  const go=E('(document.querySelector(".hm .e23-go small, .e23-go small")||{}).textContent');ok(/Parte 2/.test(go),'Continuar: '+go);
  E('document.querySelector(".nm-go").click()');ok(E('!!lesson&&lesson.part===1&&lesson.i===3'),'el botón del mapa sigue en la parte 2 paso '+E('lesson&&lesson.i'));
  ok(!E('document.querySelector(".e23-ov")'),'sin hoja de partes');
 }catch(e){out.push('EXC '+e.stack.slice(0,300))}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
