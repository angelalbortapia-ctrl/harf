// al fallar varias seguidas la siguiente pregunta se hace más fácil; si una de las dos viene de otra unidad, las opciones salen de la unidad correcta
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',profile:{name:'P',av:2},comp48:1,at62:1,prog:{tr:{}},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);W.HTMLElement.prototype.scrollTo=()=>{};
 try{await E('HCL.load("tr")');E('render()');await new Promise(r=>setTimeout(r,900));
  // unidad con más y con menos palabras
  const [G,C]=JSON.parse(E('(function(){var U=HARF.tr.units,g=1,c=1;U.forEach(function(u,i){if(u.read||i<1)return;if(u.v.length>U[g].v.length)g=i;if(u.v.length<U[c].v.length)c=i});return JSON.stringify([g,c])})()'));
  // caso(actual, siguiente, aciertos): contesta la actual y regresa la siguiente ya ajustada
  const caso=(act,sig,acc,bien)=>JSON.parse(E('(function(){tab="path";lesson=buildLesson('+C+',1);S.cur.tr=lesson;var a='+JSON.stringify(act)+',s='+JSON.stringify(sig)+';lesson.steps=[lesson.steps[0],a,s,{k:"wrap"}];lesson.i=1;lesson.ans=null;lesson.res={};lesson.x={};lesson._acc='+JSON.stringify(acc)+';if(window.HMX)HMX.guard(lesson);answer('+bien+',{});var n=lesson.steps[2];lesson.i=2;lesson.ans=null;lesson.x={};var u=LU(),t="";try{render();t=document.querySelector("#view").textContent}catch(e){t="TRUENA "+e.message}return JSON.stringify({n:n,mal:!u.v[n.vi]||(n.opts||[]).some(function(k){return !u.v[k]}),pal:u.v[n.vi]&&u.v[n.vi][0],t:t.slice(0,300)})})()'));
  const mez={k:'check',gi:0,qi:0,perm:[0,1,2],xu:G,key:'g:x',mix:1},malas=[0,0,0,0,0,0,0];
  let mal=0,tr=0;for(let k=0;k<25;k++){const r=caso(mez,{k:'spell',vi:0,bank:['a']},malas,false);if(r.n.k==='mc'&&r.mal)mal++;if(/TRUENA/.test(r.t))tr++}
  ok(mal===0,'después de una mezclada, las opciones salen de esta unidad ('+mal+' de 25 mal)');ok(tr===0,'y la pregunta se dibuja ('+tr+' de 25 truenan)');
  const nG=E('HARF.tr.units['+G+'].v.length'),r2=caso({k:'mc',vi:0,type:'meaning',opts:[0,1,2]},{k:'spell',vi:nG-1,bank:['a'],xu:G,key:'w:x',mix:1},malas,false);
  ok(r2.n.k==='mc'&&r2.n.xu===G&&r2.n.key==='w:x'&&!r2.mal&&!/TRUENA/.test(r2.t),'una mezclada que se hace más fácil sigue siendo la misma palabra ('+r2.pal+')');
  const r3=caso({k:'mc',vi:0,type:'meaning',opts:[0,1,2]},{k:'mc',type:'meaning',vi:nG-1,opts:[nG-1,0,1],xu:G,key:'w:x',mix:1},[1,1,1,1,1,1,1],true);
  ok(!r3.mal&&!/TRUENA/.test(r3.t)&&(r3.n.k==='mc'||r3.n.xu===G),'y si se hace más difícil, también ('+r3.n.k+')');
  const r4=caso({k:'mc',vi:0,type:'meaning',opts:[0,1,2]},{k:'spell',vi:1,bank:['a']},malas,false);ok(r4.n.k==='mc'&&r4.n.xu==null&&!r4.mal,'entre preguntas de la misma unidad sigue igual');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));process.exit(0)},6000);
