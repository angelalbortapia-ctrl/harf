const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<3;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:prog},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  ok(E('!!document.querySelector(".e47tf")'),'récord relámpago en Inicio');
  E('tab="lib";render()');ok(E('!!document.querySelector(".e47lib")'),'álbum en Biblioteca: '+E('(document.querySelector(".e47lib small")||{}).textContent'));
  E('const Q=srs("tr");HARF.tr.units[1].v.forEach(w=>{Q[w[0]]={box:4,due:Date.now()+9e9}});');const w0=E('(S.e12&&S.e12.w.tr)|0');
  E('document.querySelector(".e47lib").click()');ok(E('!!document.querySelector(".e47ov .e47pg.full")'),'página llena');ok(E('((S.e12&&S.e12.w.tr)|0)')-w0===50,'10 liras por página llena');
  E('document.querySelector(\'.e47ov [data-e47="x"]\').click()');
  // ya me la sé
  E('tab="path";render()');
  E(`(function(){lesson=buildLesson(20,0);S.cur.tr=lesson;render();const i=lesson.steps.findIndex(s=>s.k==="card"&&!srs("tr")[LU().v[s.i][0]]);lesson.i=i;lesson.ans=null;lesson.x={};render();return i})()`);
  out.push('i '+E('lesson.i')+' k '+E('lesson.steps[lesson.i]&&lesson.steps[lesson.i].k')+' wcard '+E('!!document.querySelector(".stage .wcard")')+' srs '+E('Object.keys(srs("tr")).length'));const vi=E('lesson.steps[lesson.i].i'),n0=E(`lesson.steps.filter((s,k)=>k>lesson.i&&s.vi===${vi}).length`);
  out.push('dbg '+E('JSON.stringify({w:LU().v[lesson.steps[lesson.i].i][0],inSrs:!!srs("tr")[LU().v[lesson.steps[lesson.i].i][0]],wc:!!document.querySelector(".stage .wcard"),e43:lesson.e43,ans:lesson.ans,hid:!!document.querySelector(".wcard.e42hid"),c:srs("tr")[LU().v[lesson.steps[lesson.i].i][0]]})'));ok(E('!!document.querySelector(".e47know")'),'botón Ya me la sé');E('document.querySelector(".e47know").click()');
  out.push('pasos de esa palabra '+n0+' → '+E(`lesson.steps.filter(s=>s.vi===${vi}&&/^(mc|type|spell)$/.test(s.k)&&!s.retry).length`)+' box '+E(`srs("tr")[LU().v[${vi}][0]].box`));
  // F17
  /* F17: busca un paso de escribir y lo contesta bien; si la respuesta no se acepta (la palabra trae variantes), prueba con el siguiente */
  let xpOk=false;for(let t=0;t<6&&!xpOk;t++){
  E(`(function(){let n=${t};for(let u=1;u<10;u++){for(let p=0;p<3;p++){try{const L=buildLesson(u,p);const i=L.steps.findIndex(s=>s.k==="type");if(i>0&&n--<=0){lesson=L;lesson.i=i;lesson.e34i=1;lesson.e42d=[i];S.cur.tr=lesson;render();return 1}}catch(e){}}}return 0})()`);
  const x0=E('S.xp');E(`document.getElementById("ans").value=LU().v[lesson.steps[lesson.i].vi][0];document.querySelector("form[data-form=type]").dispatchEvent(new window.Event("submit",{cancelable:true,bubbles:true}))`);await sl(60);
  out.push('xp '+x0+'→'+E('S.xp')+' ok '+E('lesson.ans&&lesson.ans.ok'));if(E('!!(lesson.ans&&lesson.ans.ok)'))xpOk=!!E('!!document.querySelector(".e47xp")')}
  ok(xpOk,'+2 XP sin pista');
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext|clearRect|fetch/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
