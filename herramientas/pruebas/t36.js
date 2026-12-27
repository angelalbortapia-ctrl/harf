const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const now=Date.now(),D=864e5;
const prog={};for(let i=0;i<8;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:prog},xp:120,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c);const out=[];const ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{
 await W.eval(`HCL.load("tr")`);
 E(`S.lang="tr";tab="path"`);
 // armar tarjetas: palabras viejas en cajas, una frase terca, una gramática
 const info=JSON.parse(E(`(function(){const U=HARF.tr.units;let sk=null,su=-1;for(let i=0;i<12;i++){const s=U[i].s.find(x=>x[0]==="Kardeşin var mı");if(s){sk=s[0];su=i}}
   const w=[];for(let i=1;i<6;i++)U[i].v.slice(0,3).forEach(x=>w.push(x[0]));
   let g=null;for(let i=1;i<6&&!g;i++)if(U[i].g.length&&U[i].g[0].q.length){g="g:"+gKey(U[i].g[0].q[0])}
   return JSON.stringify({sk,su,w,g})})()`));
 out.push('info '+JSON.stringify(info).slice(0,300));
 E(`(function(){const Q=srs("tr");for(const k in Q)delete Q[k];const I=${JSON.stringify(info)};
   I.w.forEach((k,n)=>Q[k]={box:[1,2,4][n%3],due:n<3?${now}-${D}:${now}+5*${D}});
   if(I.sk)Q["s:"+I.sk]={box:1,due:${now}-1000,fx:3};
   if(I.g)Q[I.g]={box:2,due:${now}-1000};save()})()`);
 // 1 · sesión corta
 out.push("SK "+E(`JSON.stringify(srs("tr")["s:"+${JSON.stringify(info.sk)}])`));E(`E28.startShort(true)`);
 const kinds=JSON.parse(E(`JSON.stringify(lesson.steps.map(s=>s.k+(s.e28terca?"*":"")+(s.key?"":"")))`));
 out.push('sesion '+kinds.join(','));
 ok(kinds.filter(k=>!/^e28|^e95|wrap|\*$/.test(k)).length<=5,'sesion de 5 o menos (sin contar lo que se vuelve a enseñar ni lo fallado que regresa)');
 ok(E(`lesson.daily===true`),'marcada como repaso de hoy');
 // recorrer: fallar la gramática, acertar lo demás
 let g=0,errs=0,seenR=0,seenAgain=0,sawT=0;
 while(g++<60){const k=E('lesson.steps[lesson.i]&&lesson.steps[lesson.i].k');if(!k)break;
   try{E('render()')}catch(e){errs++;out.push('render err '+k+' '+e.message)}
   const html=E('document.getElementById("view").innerHTML');
   if(k==="e28r"){seenR++;ok(/e28rule|Otro ejemplo/.test(html),'regla pintada')}
   if(k==="e28t"){sawT++;ok(/no es/.test(html)&&/e28m/.test(html),'par lado a lado con marca: '+E('JSON.stringify(lesson.steps[lesson.i].b)'))}
   if(E('!!lesson.steps[lesson.i].e28again'))seenAgain++;
   if(k==="wrap")break;
   if(/^e28/.test(k)){E('go(1)');continue}
   const st=JSON.parse(E('JSON.stringify(lesson.steps[lesson.i])'));
   const good=!(k==="check"&&!st.retry);
   try{E(`answer(${good},{});render();go(1)`)}catch(e){errs++;out.push('ans err '+k+' '+e.message)}}
 ok(seenR>=1,'regla tras fallar gramática ('+seenR+')');ok(seenAgain>=1,'la pregunta volvió');ok(sawT>=1,'tarjeta terca');
 ok(errs===0,'sin errores al pintar');
 const Q=JSON.parse(E('JSON.stringify(srs("tr"))'));
 const withS=Object.keys(Q).filter(k=>Q[k].f);out.push('tarjetas con FSRS '+withS.length+' de '+Object.keys(Q).length);
 ok(withS.length>=4,'calificadas al momento');
 out.push('G '+JSON.stringify(Q[info.g]));if(info.g)ok(Q[info.g].fx===1&&Q[info.g].f&&Q[info.g].due<now+1.2*D,'gramática fallada vuelve pronto fx='+Q[info.g].fx);
 if(info.sk)ok(Q["s:"+info.sk].fx===0,'terca acertada reinicia el contador');
 out.push('ej '+JSON.stringify(Q[info.w[2]]));
 // 2 · mezcla en la lección
 E(`lesson=null;render()`);
 E(`(function(){const Q=srs("tr");${JSON.stringify(info.w)}.forEach(k=>{Q[k].due=${now}-1000})})()`);
 E(`window.__les=buildLesson(9,0);lesson=window.__les;S.cur[S.lang]=lesson;lesson.i=0;lesson.ans=null;lesson.x={}`);
 const mk=JSON.parse(E(`JSON.stringify(lesson.steps.map(s=>s._syn?"["+s.k+"]":s.k))`));out.push('leccion '+mk.join(','));
 ok(mk.filter(k=>k[0]==='[').length>=1&&mk.filter(k=>k[0]==='[').length<=6,'tarjetas metidas en la lección');
 const before=JSON.parse(E('JSON.stringify(srs("tr"))'));
 g=0;errs=0;while(g++<300){const k=E('lesson&&lesson.steps[lesson.i]&&lesson.steps[lesson.i].k');if(!k)break;
   try{E('render()')}catch(e){errs++;out.push('render err '+k+' '+e.message)}
   if(E('!!lesson.steps[lesson.i]._syn')){ok(E('lesson.syn===lesson.steps[lesson.i]._syn'),'usa los datos de la tarjeta')}
   if(k==='wrap')break;
   try{if(['intro','card','teach','scene','story','x7g'].includes(k)||/^g2|^e28/.test(k))E('go(1)');else E('answer(true,{});render();go(1)')}catch(e){errs++;out.push('step err '+k+' '+e.message);try{E('go(1)')}catch(_){break}}}
 ok(errs===0,'lección mezclada sin errores');
 ok(E('!lesson.syn'),'al final la lección vuelve a su unidad');
 const P=JSON.parse(E('JSON.stringify(prog("tr")[9]||{})'));out.push('prog u10 '+JSON.stringify(P));
 const after=JSON.parse(E('JSON.stringify(srs("tr"))'));const mixK=info.w.filter(k=>after[k]&&before[k]&&JSON.stringify(after[k])!==JSON.stringify(before[k]));
 ok(mixK.length>=1,'las tarjetas mezcladas se calificaron ('+mixK.length+')');
 ok(E('Object.values(lesson.res).length>0'),'res de la unidad');
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|fonts.google|nofetch|getContext/.test(x)).slice(0,6)));
 }catch(e){out.push('EXC '+e.stack)}
 console.log(out.join('\n'));process.exit(0)},9000);
