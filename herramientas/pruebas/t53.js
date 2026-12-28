const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<5;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const d=n=>{const z=new Date(Date.now()-n*864e5);return new Date(z.getTime()-z.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:prog},xp:0,mode:'normal',streak:8,last:d(1)})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  /* v336: al abrir, la racha espera en una línea de Inicio; la ventana sale solo al terminar una lección */
  ok(!E('!!document.querySelector(".e45ms")')&&/7 días seguidos/.test(E('(document.querySelector(".e60n")||{}).textContent||""')),'al abrir no tapa: '+E('(document.querySelector(".e60n")||{}).textContent'));
  E('S.e45ms=[];window.__fin60=Date.now();E45.milestone()');
  ok(E('!!document.querySelector(".e45ms")'),'celebra la racha: '+E('(document.querySelector(".e45ms h2")||{}).textContent'));
  E('document.querySelector("[data-e45rest=\\"3\\"]").click()');ok(E('S.restDay===3'),'día libre elegido');E('document.querySelector("[data-e45=\\"msok\\"]").click()');
  // rest day logic
  const yd=new Date(Date.now()-864e5).getDay();E(`S.restDay=${yd};S.last="${d(2)}";S.streak=8;render()`);ok(E('S.streak')===8&&E(`S.last==="${d(1)}"`),'día libre no rompe la racha');
  // tramo pause chest
  E(`(function(){lesson=buildLesson(4,0);S.cur.tr=lesson;render();lesson.i=E42.cutOf(lesson);lesson.x={};render()})()`);
  ok(/^\+\d+ liras$/.test(E('(document.querySelector(".e42cp .e45got")||{}).textContent||""')),'liras en la pausa, sin cofre');ok(E('(S.e12&&S.e12.w.tr)|0')>0,'se guardaron');
  ok(E('!!document.querySelector(".e45g")'),'botón de juego en la pausa');
  // wrap
  E(`(function(){lesson=buildLesson(4,2);S.cur.tr=lesson;render();lesson.steps.forEach((s,i)=>{if(!["wrap","intro"].includes(s.k))lesson.res[i]=true});lesson.i=lesson.steps.findIndex(s=>s.k==="wrap");lesson.ans=null;render()})()`);
  ok(E('document.querySelectorAll(".e45can .e45s").length')>0,'final: ya puedes decir '+E('document.querySelectorAll(".e45can .e45s").length'));
  ok(E('!!document.querySelector(".e45can ~ .e45got")')&&!E('document.querySelector(".e45ch")'),'liras al final de la parte');
  ok(E('!!document.querySelector(".e45g")'),'juegos y jefe al cerrar la unidad');
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext|clearRect/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
