const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const now=Date.now(),D=864e5;const prog={};for(let i=0;i<20;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:prog},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path"');
  E('startExam("A1")');const ks=JSON.parse(E('JSON.stringify(lesson.steps.map(s=>s.k))'));const np=ks.filter(k=>/^(type|typeS|spell|order)$/.test(k)).length;
  out.push('examen '+ks.length+' pasos, escritura '+np);ok(np>=6,'examen con 6+ de escritura');
  E('render()');ok(/Se califica por separado/.test(E('document.getElementById("view").innerHTML')),'intro explica las dos partes');
  // contestar: comprensión bien, escritura mal
  let g=0;while(g++<80){const k=E('lesson.steps[lesson.i].k');if(k==='wrap')break;if(k==='intro'){E('go(1)');continue}
    const pr=/^(type|typeS|spell|order)$/.test(k);E(`answer(${!pr},{});go(1)`)}
  E('render()');const h=E('document.getElementById("view").innerHTML');ok(/Escritura sin opciones/.test(h),'resultado con dos notas');ok(/Te falta la parte escrita/.test(h),'no aprueba sin escritura');
  ok(E('!(S.cert&&S.cert.tr&&S.cert.tr.A1)'),'sin insignia');
  E('lesson=null;tab="review";render()');
  E(`(function(){const Q=srs("tr");Q["Merhaba"]={box:4,due:${now}+5*${D},f:{stability:20,elapsed_days:9,reps:3,lapses:0,scheduled_days:20,state:2,due:${now}+5*${D}},lok:true}})()`);E('render()');
  ok(/firmes/.test(E('document.getElementById("view").innerHTML')),'Repaso muestra lo firme: '+E('JSON.stringify(E29.firm())'));
  E('tab="path";render()');{const hh=E('document.getElementById("view").innerHTML');ok(/firmes de/.test(hh),'Inicio muestra lo firme '+/Meta de la semana/.test(hh)+' stks='+/v72-stks/.test(hh));}
  E(`(function(){const Q=srs("tr");Q["Günaydın"]={box:1,due:${now},fx:2}})()`);
  let cs='';try{cs=E('window.E29sys("BASE",{u:1})')}catch(e){cs='ERR '+e.message}
  ok(/keeps getting these wrong/.test(cs)&&/Günaydın/.test(cs),'Tutor recibe tus fallos');out.push(cs.slice(-260));
  await W.eval('HCL.load("zh")');E('S.lang="zh"');const zk=JSON.parse(E('JSON.stringify(buildLesson(3,0).steps.map(s=>s.k))'));ok(zk.includes('type'),'chino parte 1 con escritura: '+zk.join(','));
  E('lesson=buildLesson(3,0);lesson.i=lesson.steps.findIndex(s=>s.k==="type");render()');ok(/pinyin/.test(E('document.getElementById("view").innerHTML')),'pide pinyin');
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
