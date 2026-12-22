// los pares de sonidos («kır · kir») no son frases: ni en la clase ni en el repaso se piden ordenar, dictar ni buscar el intruso
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const hoy=Date.now();
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',profile:{name:'P',av:2},comp48:1,at62:1,curV:9,prog:{tr:{0:{done:true,best:1,parts:[true,true,true],at:hoy}}},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{await E('HCL.load("tr")');E('render()');await new Promise(r=>setTimeout(r,800));
  const malos=JSON.parse(E('(function(){var o={};["tr"].forEach(function(l){HARF[l].units.forEach(function(u,i){(u.s||[]).forEach(function(s){if(/\\s·\\s/.test(s[0]))o[i+" "+s[0]]=1})})});return JSON.stringify(Object.keys(o))})()'));
  ok(malos.length===0,'ninguna frase del curso es un par de sonidos ('+malos.slice(0,3).join(', ')+')');
  const cl=JSON.parse(E('(function(){var o=[];for(var r=0;r<4;r++)for(var p=0;p<3;p++){var L=buildLesson(0,p);L.steps.forEach(function(s){var u=HARF.tr.units[s.xu!=null?s.xu:0],f=s.si!=null&&u.s[s.si];if(f&&f[0].indexOf("·")>=0)o.push(s.k+" "+f[0])})}return JSON.stringify(o)})()'));
  ok(cl.length===0,'la clase de sonidos no pide ordenar pares ('+cl.slice(0,3).join(', ')+')');
  ok(E('buildLesson(0,2).steps.some(function(s){return s.k==="order"||s.k==="e63bor"||s.k==="e63imp"})'),'la clase sigue teniendo frases para armar');
  E('["kır · kir","kor · kör","su · şu","Merhaba Ben Elif"].forEach(function(k){srs("tr")["s:"+k]={box:1,due:Date.now()-1e6}})');
  ok(E('pedDue("tr").filter(function(k){return k.indexOf("·")>=0}).length')===0,'los pares que ya estaban en el repaso no salen ni cuentan como pendientes');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));process.exit(0)},6000);
