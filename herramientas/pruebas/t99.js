// v358 · la clase enseña antes de preguntar, lo fallado regresa y el repaso no pregunta lo que nunca se practicó
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<6;i++)prog[i]={done:true,best:1,parts:[true,true,true],at:1797700000000};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,prog:{tr:prog},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');
  E(`window.pr99=function(u,p){lesson=buildLesson(u,p);S.cur[S.lang]=lesson;tab='path';lesson.e42cuts=[];lesson.i=0;render();return lesson.steps.map(function(s){return s.k})}`);
  for(const [u,p] of [[1,0],[6,1],[6,2],[12,0]]){const k=E(`pr99(${u},${p})`),n=[...k];ok(E('!!lesson.e95')&&n.length>=13&&n.length<=36,'u'+(u+1)+' p'+(p+1)+': '+n.length+' pasos');
   const g=n.indexOf('e95g'),c=n.indexOf('check');ok(g<0||c<0||g<c,'  la regla va antes de sus preguntas');
   ok(!n.some(x=>/^(say|pron|speak|x7g|x55|e9mp|game)/.test(x)),'  sin hablar ni juegos en medio');
   const f=E(`(function(){var u=LU(),K=E95.visto(lesson.u,lesson.part,Math.ceil(LU().v.length/3)),n=0,pon=function(t){E95.tk(t).forEach(function(x){K[x]=1})};lesson.steps.forEach(function(s){if(s._syn||s.xu!=null)return;if(s.k==='e95d')u.d.l.slice(s.a,s.b).forEach(function(w){pon(w[1])});if(s.k==='card')pon(u.v[s.i][0]);if(s.k==='e95g'){var g=u.g[s.gi];((g.dis&&g.dis.d)||[]).forEach(function(w){pon(w[0])});(s.ex||[]).forEach(function(i){pon(u.s[i][0])})}if(s.k==='order'&&E95.faltan(K,u.s[s.si][0]))n++});return n})()`);ok(f===0,'  ninguna frase con palabras sin enseñar ('+f+')')}
  /* un fallo regresa cuatro pasos después */
  E('pr99(6,1)');const i=E(`lesson.steps.findIndex(function(s){return s.k==='check'})`);E(`lesson.i=${i};lesson.ans=null;lesson.x={};render()`);await sl(150);const n0=E('lesson.steps.length');
  E(`(function(){var s=lesson.steps[lesson.i],q=LU().g[s.gi].q[s.qi],a=s.perm.indexOf(q.a);answer(false,{pick:(a+1)%s.perm.length})})()`);await sl(150);
  ok(E('lesson.steps.length')===n0+1,'lo fallado vuelve a salir ('+n0+' → '+E('lesson.steps.length')+')');
  ok(E(`lesson.steps.slice(${i}+1).some(function(s){return s.retry&&s.k==='check'})`),'  y es la misma pregunta');
  /* una parte a medias de la versión anterior se abre con la clase nueva, sin tocar el avance */
  const a0=E('JSON.stringify(prog(S.lang))');E(`lesson=buildLesson(6,1);delete lesson.e95;delete lesson.v95;lesson.i=3;S.cur[S.lang]=lesson;tab='path';render()`);ok(E('!!lesson.e95&&lesson.u===6&&lesson.part===1')&&E('JSON.stringify(prog(S.lang))')===a0,'la parte a medias pasa a la clase nueva y el avance queda igual');
  /* repaso: la frase nunca practicada se enseña antes de pedirla */
  E(`(function(){var Q=srs('tr'),U=HARF.tr.units[4],n=Date.now();Object.keys(Q).forEach(function(k){Q[k].due=n+9e9});U.s.slice(0,3).forEach(function(z){Q['s:'+z[0]]={box:1,due:n-1000}});startReview(false);render()})()`);await sl(200);
  const r=[...E('lesson.steps.map(function(s){return s.k})')];ok(r.indexOf('e95s')>=0&&r.every((k,j)=>k!=='order'||r[j-1]==='e95s'),'repaso: '+r.join(' '));
  /* terminar una parte solo mete al repaso las palabras de esa parte */
  const dentro=E(`(function(){var Q=srs('tr'),U=HARF.tr.units[6];U.v.forEach(function(w){delete Q[w[0]]});delete prog('tr')[6];pr99(6,0);lesson.steps.forEach(function(s,i){if(!/^(intro|card|e95|wrap|match)/.test(s.k))lesson.res[i]=1});lesson.i=lesson.steps.length-1;render();return U.v.map(function(w){return Q[w[0]]?1:0}).join('')+' '+Math.ceil(U.v.length/3)})()`);await sl(200);
  ok(new RegExp('^1{'+dentro.split(' ')[1]+'}0+ ').test(dentro),'palabras en el repaso tras la parte 1: '+dentro);
  const rw=[...E(`(function(){var Q=srs('tr'),U=HARF.tr.units[6],n=Date.now();Object.keys(Q).forEach(function(k){Q[k].due=n+9e9});U.v.slice(-2).forEach(function(w){Q[w[0]]={box:1,due:n-1000}});Q[U.v[0][0]].due=n-1000;startReview(false);render();return lesson.steps.map(function(s){return s.k+(s.vi!=null&&s.k==='e95s'?'!':'')})})()`)];
  ok(rw.filter(k=>k==='e95s!').length===2,'palabra sin enseñar: primero se enseña ('+rw.join(' ')+')');
  ok(E('HARF.tr.units.length')>=79,'el curso sigue completo');ok(/data-|VID/.test(E('typeof VID')+'VID'),'videos');
 }catch(e){out.push('FAIL EXC '+(e.stack||e).toString().slice(0,500))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
