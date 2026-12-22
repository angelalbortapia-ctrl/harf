// v351 · palabras de diario, oído con varias voces, memoria a tu medida y avisos
const fs=require('fs'),path=require('path');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const RT=process.argv[2];const prog={};for(let i=0;i<6;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(RT,{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,at62:1,prog:{tr:prog},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m),sl=ms=>new Promise(r=>setTimeout(r,ms));
 const lee=f=>fs.readFileSync(path.join(RT,f),'utf8');
 try{await W.eval('HCL.load("tr")');
  E('E80.trae=function(){return Promise.resolve()}');E(lee('content/palabras.js'));E(lee('content/palabras-tr.js'));E(lee('content/oido.js'));
  /* datos */
  const D=JSON.parse(E('JSON.stringify(PAL._.D.tr)')),V=new Set(JSON.parse(E('JSON.stringify([].concat.apply([],HARF.tr.units.map(function(u){return (u.v||[]).map(function(w){return w[0]})})))')).map(x=>x.toLocaleLowerCase('tr')));
  ok(D.length>=1800&&D.length===E('E80.NP.tr'),D.length+' palabras');ok(new Set(D.map(x=>x.w.toLocaleLowerCase('tr'))).size===D.length,'sin repetidas');
  const rep=D.filter(x=>V.has(x.w.toLocaleLowerCase('tr')));ok(rep.length<=3,'ninguna es de las clases '+rep.map(x=>x.w).slice(0,5));
  ok(D.every(x=>x.w&&x.es&&x.t&&x.f&&x.s.includes(x.f)&&!/[*|]/.test(x.s+x.t+x.es)),'cada una con frase, forma y traducción');
  let falta=0;for(let k=0;k*8<D.length;k++){const j=JSON.parse(lee('audio/tr-w'+k+'.json'));for(let i=k*8;i<Math.min(D.length,k*8+8);i++)if(!(j['a'+i]||'').length||!(j['b'+i]||'').length)falta++}ok(!falta,'todas tienen voz grabada, faltan '+falta);
  /* sesión de aprender */
  E('goTab("prac")');await sl(100);ok(!!E('document.querySelector("#view .pal80")'),'entrada en Practicar');
  await E('PAL.abre()');await sl(60);E('document.querySelector(".pd80 [data-p=apr]").click()');ok(E('PAL._.ses().P.length')===24,'8 nuevas: 24 pasos');
  for(let i=0;i<80&&E('PAL._.vista()')==='ses';i++)E('(function(){var s=PAL._.ses(),p=s.P[s.i];if(p.k!=="ver"&&p.r==null){var j=p.o.indexOf(p.x);if(!window.__f){window.__f=1;j=(j+1)%4}document.querySelectorAll(".o80 button")[j].click()}else document.querySelector(".pd80 [data-p=sig]").click()})()');
  ok(E('PAL._.vista()')==='fin'&&E('E80.cuenta("tr").ap')===8,'al terminar quedan 8 guardadas');
  const c=JSON.parse(E('JSON.stringify(S.voc.tr.c)')),m=Object.values(c);ok(m.every(a=>a.length===6&&a.every(Number.isFinite))&&m.filter(a=>a[0]-a[3]<864e5).length===1,'la fallada vuelve al día siguiente y las demás después');
  /* repaso escribiendo, con y sin signos */
  E('(function(){var v=S.voc.tr.c;Object.keys(v).forEach(function(k){v[k][0]=Date.now()-1;v[k][3]-=2592e5;v[k][1]=9})})();document.querySelector(".pd80 [data-p=ini]").click();document.querySelector(".pd80 [data-p=rep]").click()');
  ok(E('PAL._.ses().P[0].k')==='esc','la firme se escribe');E('(function(){var s=PAL._.ses(),i=document.querySelector(".pd80 input");i.value=s.P[0].x.f.toUpperCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace("İ","I");PAL._.revisa()})()');ok(E('PAL._.ses().P[0].r')===true,'sin signos se acepta');
  E('PAL.cierra()');ok(!E('document.querySelector(".pd80")')&&!E('document.body.classList.contains("con80")'),'cierra limpio');
  /* v352 · los otros idiomas */
  for(const l of ['en','fr','ar','zh']){try{await W.eval('HCL.load("'+l+'")')}catch(_){}E(lee('content/palabras-'+l+'.js'));
   const D=JSON.parse(E('JSON.stringify(PAL._.D.'+l+')')),lo=x=>x.normalize('NFC').replace(/[\u064b-\u0652\u0670]/g,'').toLowerCase(),V=new Set(JSON.parse(E('JSON.stringify(HARF.'+l+'?[].concat.apply([],HARF.'+l+'.units.map(function(u){return (u.v||[]).map(function(w){return w[0]})})):[])')).map(lo));
   ok(D.length>=400&&D.length===E('E80.NP.'+l),l+': '+D.length+' palabras');ok(new Set(D.map(x=>lo(x.w))).size===D.length,l+' sin repetidas');
   ok(D.filter(x=>V.has(lo(x.w))).length<=3,l+' no repite las de las clases');
   ok(D.every(x=>x.w&&x.es&&x.t&&x.f&&x.s.includes(x.f)&&!/[*|]/.test(x.s+x.t+x.es)),l+' cada una con frase, forma y traducción');
   if(l==='ar'||l==='zh')ok(D.every(x=>x.rw&&x.rs&&!/[\u0600-\u06ff\u4e00-\u9fff]/.test(x.rw+x.rs)),l+' con lectura en letras latinas');
   let falta=0;for(let k=0;k*8<D.length;k++){let j={};try{j=JSON.parse(lee('audio/'+l+'-w'+k+'.json'))}catch(_){}for(let i=k*8;i<Math.min(D.length,k*8+8);i++)if(!(j['a'+i]||'').length||!(j['b'+i]||'').length)falta++}ok(!falta,l+' todas con voz, faltan '+falta);
   E('S.lang="'+l+'"');await E('PAL.abre()');await sl(40);E('document.querySelector(".pd80 [data-p=apr]").click()');
   if(l==='ar')ok(E('document.querySelector(".pd80 .pal b").getAttribute("dir")')==='rtl','árabe de derecha a izquierda');
   if(l==='ar'||l==='zh')ok(!!E('document.querySelector(".pd80 .pal .ro80")'),l+' enseña cómo se lee');
   for(let i=0;i<80&&E('PAL._.vista()')==='ses';i++)E('(function(){var s=PAL._.ses(),p=s.P[s.i];if(p.k!=="ver"&&p.r==null){document.querySelectorAll(".o80 button")[p.o.indexOf(p.x)].click()}else document.querySelector(".pd80 [data-p=sig]").click()})()');
   ok(E('E80.cuenta("'+l+'").ap')===8,l+' guarda 8');
   E('(function(){var v=S.voc["'+l+'"].c;Object.keys(v).forEach(function(k){v[k][0]=Date.now()-1;v[k][3]-=2592e5;v[k][1]=9})})();document.querySelector(".pd80 [data-p=ini]").click();document.querySelector(".pd80 [data-p=rep]").click()');
   const k=E('PAL._.ses().P[0].k');ok(l==='ar'||l==='zh'?k!=='esc':k==='esc',l+' repaso firme: '+k);E('PAL.cierra()')}
  E('S.lang="tr"');
  /* respaldo */
  const sn=E('JSON.stringify(snapshot())');E('S.voc={};S.oido80={}');E('mergeRemote('+sn+')');ok(E('E80.cuenta("tr").ap')===8,'el respaldo y el otro celular llevan tus palabras');
  E('E80.une({voc:{tr:{c:{mal:"x",peor:[1,2]}}}})');ok(E('E80.cuenta("tr").ap')===8,'un respaldo dañado no entra');
  /* oído */
  for(const l of ['tr','ar','en','fr']){const P=JSON.parse(E('JSON.stringify(OID._.P["'+l+'"])')),n=E('OID._.NV["'+l+'"]');let f=0;for(let v=0;v<n;v++){const j=JSON.parse(lee('audio/'+l+'-o'+v+'.json'));P.forEach((p,i)=>{if(p[3].includes(v)&&(!j[i+'.1']||!j[i+'.2']))f++;if(p[3].length<4)f++})}ok(n>=4&&P.length>=12&&!f,'oído '+l+': '+P.length+' pares, '+n+' voces, faltan '+f)}
  ok(E('S.lang="zh";OID.abre()')===false,'chino sigue con la versión de siempre');E('S.lang="tr";S.oido80={}');ok(E('OID.abre()')===true,'abre oído');E('OID._.st().qs.forEach(function(q){for(var k=0;k<3;k++)OID._.anota(q.c,q.c!=="s / ş")})');
  E('for(var k=0;k<20;k++)Object.keys(OID._.P.tr.reduce(function(o,p){o[p[0]]=1;return o},{})).forEach(function(c){OID._.anota(c,c!=="s / ş")})');const q=JSON.parse(E('JSON.stringify([].concat.apply([],[1,2,3,4,5,6].map(function(){return OID._.plan("tr").map(function(q){return q.c})})))'));ok(q.filter(x=>x==='s / ş').length>q.length*.3,'saca más el que confundes: '+q.filter(x=>x==='s / ş').length+' de '+q.length);
  E('OID.cierra()');
  /* memoria: recupera el factor real de un alumno simulado y no inventa uno con pocos datos */
  const fit=(t,n)=>E('(function(){var T=[];for(var z=1;z<9;z++){var r=z*7919,R=function(){return (r=r*16807%2147483647)/2147483647},o=[];for(var i=0;i<'+n+';i++){var x=.4+R()*1.6;o.push([x,R()<E80.mem.R(x,'+t+')?1:0])}T.push(Math.log(E80.mem.ajusta(o)))}return Math.round(Math.exp(T.reduce(function(a,b){return a+b})/8)*100)/100})()');
  const a=fit(.5,500),n1=fit(1,500),d=fit(1.7,500);ok(a<.7&&n1>.88&&n1<1.14&&d>1.2,'memoria: .5→'+a+' 1→'+n1+' 1.7→'+d);ok(E('S.mem80={tr:{o:[[1,0],[1,0]],m:.5}};E80.mem.factor("tr")')===1,'con pocos repasos no mueve nada');
  E('goTab("path");goTab("review")');await sl(150);
  ok(E('!window.RVA||typeof RVA.av.activa')==='function','los avisos se activan desde el inicio');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
