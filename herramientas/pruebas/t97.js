// Piezas (v350): la entrada sale en Ejercicios de turco y árabe, y una frase de la lista con dos fallos se arma por piezas antes de volver a preguntarla
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',profile:{name:'P',av:2},comp48:1,at62:1,libTab:'prac',prog:{tr:{0:{done:1},1:{done:1},2:{done:1},3:{done:1}},ar:{}},xp:50,mode:'normal',streak:3,e48:{tr:{'s:Çocuğum yok':{n:2,ok:0,t:1},'s:Kaç yaşındasın':{n:1,ok:0,t:1},'s:Bu ne kadar':{n:5,ok:0,t:1}}}})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);W.HTMLElement.prototype.scrollTo=()=>{};
 try{await E('HCL.load("tr")');await new Promise(r=>setTimeout(r,400));
  E('tab="lib";S.libTab="prac";render()');ok(E('document.querySelectorAll("#view .pz70").length')===1,'la entrada de Piezas sale una sola vez');
  E('render()');ok(E('document.querySelectorAll("#view .pz70").length')===1,'y no se repite al volver a pintar');
  const pasos=k=>E('(function(){var l=E28.buildSession(['+JSON.stringify(k)+'],"review");return l?l.steps.map(function(s){return s.k}).join(","):""})()');
  ok(/^e28z,order,/.test(pasos('s:Çocuğum yok')),'dos fallos: primero por piezas y luego entera ('+pasos('s:Çocuğum yok')+')');
  ok(!/e28z/.test(pasos('s:Kaç yaşındasın')),'con un fallo se pregunta normal');ok(!/e28z/.test(pasos('s:Bu ne kadar')),'una frase que no está en la lista sigue igual');
  ok(!/e28z/.test(E('(function(){S.e48.tr["s:Çocuğum yok"].ok=1;var l=E28.buildSession(["s:Çocuğum yok"],"review");S.e48.tr["s:Çocuğum yok"].ok=0;return l.steps.map(function(s){return s.k}).join(",")})()')),'después de acertarla ya no sale por piezas');
  E(fs.readFileSync(process.argv[2]+'/content/piezas.js','utf8'));
  // las frases del aviso y las del taller son las mismas
  const faltan=E('JSON.stringify(HPZ.RETOS.filter(function(r){var k="s:"+HPZ.plano(r);S.e48.tr[k]={n:2,ok:0,t:1};var p=HPZ.paso("tr",k,{});delete S.e48.tr[k];return !p||HPZ.RETOS[p.ix]!==r}).map(function(r){return r.es}))');ok(faltan==='[]','las diez frases coinciden con el aviso del repaso '+faltan);
  E('S.e48.tr["s:Çocuğum yok"]={n:2,ok:0,t:1};lesson=E28.buildSession(["s:Çocuğum yok"],"review");tab="path";render()');await new Promise(r=>setTimeout(r,300));
  const h='document.querySelector("#view .pz-caja").shadowRoot';ok(E('!!'+h+'&&'+h+'.querySelectorAll(".bandeja button").length')===5,'el paso se dibuja con sus cinco piezas');
  E(h+'.querySelector("[data-b=k]").click()');ok(/ablanda/.test(E(h+'.querySelector("#avz").textContent')),'una pieza equivocada explica por qué');
  ['ğ','um'].forEach(x=>E(h+'.querySelector("[data-b='+x+']").click()'));ok(E(h+'.querySelector("#avz").className')==='av bien'&&E(h+'.querySelector(".bandeja").hidden'),'las piezas correctas cierran la frase');
  E('lesson=null;tab="lib";S.libTab="prac";render();document.querySelector(".pz70").click()');await new Promise(r=>setTimeout(r,300));
  ok(E('document.querySelectorAll("#pz9").length')===1,'el taller abre');const malas=E('(function(){var n=0;HPZ.NOMBRES.forEach(function(r){[["PL"],["mi","en"],["PL","nos","desde"],["su","a"]].forEach(function(p){var w=HPZ.arma(r[0],p,r[4]).w;if(!w||/undefined|NaN/.test(w))n++})});return n})()');ok(malas===0,'todas las palabras se arman');
  ok(E('HPZ.arma("ev",["PL","mi","en"]).w')==='evlerimde'&&E('HPZ.arma("kitap",["mi"],{blanda:true}).w')==='kitabım'&&E('HPZ.arma("git",["PRES","yoV"],{blanda:"d"}).w')==='gidiyorum','evlerimde, kitabım y gidiyorum salen bien');
  E('HPZ.cierra()');ok(E('document.querySelectorAll("#pz9").length')===0,'y cierra');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify(b.errs||[]));process.exit(0)},6000);
