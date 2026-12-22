// v348 · al terminar siempre hay salida: corregir lo fallado, prueba, bloque y hoja de partes
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<6;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,at62:1,prog:{tr:prog},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m),sl=ms=>new Promise(r=>setTimeout(r,ms));
 const btns=()=>E('[].map.call(document.querySelectorAll("#view .dock button"),function(b){return b.textContent}).join("|")');
 const fin=k=>E('(function(){render();lesson.e42cuts=[];var c=0;lesson.steps.forEach(function(s,i){if(!/^(intro|card|teach|scene|story|wrap|x7g|x55|g2card|g2look|g2gram|match|say)$/.test(s.k))lesson.res[i]=(c++%10)<'+k+'});lesson.i=lesson.steps.length-1;lesson.ans=null;render()})()');
 try{await W.eval('HCL.load("tr")');
  E('S.lang="tr";tab="path";prog("tr")[6]={parts:[true,true]};lesson=buildLesson(6,2);S.cur.tr=lesson');fin(5);
  ok(/Corregir los \d+ que fallé/.test(btns()),'reprobar ofrece corregir: '+btns());ok(E('E64.pend(6,2)')>0,'lo pendiente queda guardado');
  E('document.querySelector("[data-j64=corrige]").click()');await sl(100);ok(E('!!lesson.fix64'),'abre solo lo fallado');
  const a=E('E64.pend(6,2)');E('lesson.i=lesson.steps.findIndex(function(s){return s.k!=="story"});answer(true,{})');ok(E('E64.pend(6,2)')===a-1,'cada acierto descuenta');
  fin(10);ok(E('prog("tr")[6].done')===true,'corregir termina la unidad');ok(/Ir a la unidad 8/.test(btns()),'manda a la siguiente: '+btns());
  E('document.querySelector("#view .dock .btn").click()');await sl(300);ok(E('!!document.querySelector(".e23-ov")&&!document.body.classList.contains("inlesson")'),'detrás de la hoja está el inicio');
  E('document.querySelector(".e23-ov").remove();H41.startTestOut(7)');fin(10);ok(/Ir a la unidad 9/.test(btns()),'prueba pasada: '+btns());
  E('lesson=null;H41.startTestOut(8)');fin(7);ok(/Hacer la unidad 9/.test(btns()),'prueba no pasada: '+btns());
  E('lesson=null;E30.startM(0,5)');fin(10);ok(/Seguir con la unidad 9/.test(btns()),'repaso de bloque: '+btns());
  E('lesson=null;E64.vivo()');await sl(100);ok(!E('document.body.classList.contains("inlesson")'),'el vigilante revive la pantalla');
 ok(E('harfSig([1,2,3,4,5],{1:{done:1},2:{done:1}})')===3&&E('harfSig([1,2],{1:{done:1}})')===0&&E('harfSig([1],{0:{done:1}})')===-1,'un hueco atrás no bloquea lo que sigue');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
