// t103 · Café de Estambul: tarjeta solo en turco, respaldo que no pierde nada, lo fallado entra al repaso y las respuestas válidas cuentan
const fs=require('fs');const R=process.argv[2]||'/home/claude/harf';eval(fs.readFileSync(__dirname+'/lzt.js','utf8').split('const strip=')[0]);
let f=0;const ok=(c,m)=>{console.log((c?'OK  ':'FAIL ')+m);if(!c)f++};
const prog={};for(let i=0;i<8;i++)prog[i]={done:true,best:1,parts:[true,true,true],at:1797700000000};
const b=lazyLoad(R,{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'moncho',profile:{name:'P',av:0},comp48:1,prog:{tr:prog},xp:50,mode:'normal',streak:3,kf:{v:1,m:'x',tot:null,com:{},loc:['mesa']}})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c);try{await W.eval('HCL.load("tr")');
  if(!E('!!window.CAFE'))W.eval(fs.readFileSync(R+'/content/cafe.js','utf8'));
  E('lesson=null;S.lang="tr";E62.ir("ej")');ok(E('document.querySelectorAll("#view .cafe").length')===1,'la tarjeta del café sale una vez en Practicar');
  const js=fs.readFileSync(R+'/content/cafe.js','utf8').match(/J="([^"]+)"/)[1];ok(fs.existsSync(R+'/'+js),'el juego existe: '+js);W.eval(fs.readFileSync(R+'/'+js,'utf8'));
  const g=E('CafeEstambul.guardado()');ok(g.m===0&&g.tot===0&&Array.isArray(g.com)&&g.loc[0]==='mesa','un guardado dañado se arregla sin perder lo bueno');
  const v=E('CafeEstambul.vistas()');ok(v.length>60,'palabras vistas: '+v.length);const s=E('(function(){var U=HARF.tr.units,m=0;CafeEstambul.vistas().forEach(function(p){if(p.u>7&&!srs("tr")[p.k])m++});return m})()');ok(s===0,'ninguna palabra sin enseñar');
  const j=E('JSON.stringify(CAFE.junta({m:5,tot:90,com:["bal"],loc:["mesa"],w:{su:[3,0,10]},g:{ayse:4},mejor:3},{m:80,tot:40,com:["pilav"],loc:["gato"],w:{su:[1,0,2],et:[2,0,5]},g:{ayse:9},mejor:7}))'),k=JSON.parse(j);ok(k.m===5&&k.com.length===2&&k.loc.length===2&&k.w.su[0]===3&&k.w.et[0]===2&&k.g.ayse===9&&k.mejor===7,'dos cafés se juntan sin duplicar monedas');
  E('S.kf.m=33;S.kf.tot=50');ok(E('snapshot().data.cafe.m')===33,'el respaldo lleva el café');E('S.kf=undefined;mergeRemote({data:{cafe:{v:1,m:33,tot:50,com:[],loc:["mesa"],w:{},g:{}}}})');ok(E('S.kf&&S.kf.m')===33,'el respaldo lo regresa');
  const M=E('CafeEstambul._.M'),D=E('CafeEstambul._.D'),c=D.CHARLAS[0];ok(M.calCharla(c,['Meksikalıyım']).ok&&M.calCharla(c,['ben','Meksikalıyım']).ok&&!M.calCharla(c,['Meksikalı']).ok,'«Meksikalıyım» y «Ben Meksikalıyım» valen');
  const p={q:[[2,'çay'],[1,'ekmek']],fin:'lütfen'};ok(['iki çay bir ekmek lütfen','lütfen iki çay ekmek','bir ekmek ve iki çay istiyorum'].every(x=>M.calFrase(p,x.split(' ')).ok)&&!M.calFrase(p,'çay iki bir ekmek lütfen'.split(' ')).ok,'el pedido vale en cualquier orden correcto');
  let raros=0,n=0;const sabe=E('(function(){var l=CafeEstambul.vistas();return {palabras:l,tiene:new Set(l.map(function(p){return CafeEstambul._.M.min(p.t)}))}})()');for(let q=0;q<30;q++){const T=new M.Turno({sabe,kf:Object.assign(M.nuevoCafe(),{n:q%10}),urge:new Set(),r:M.azar(q),reloj:true,nombre:'P'});for(let i=0;i<20;i++){const x=M.pedido(['ayse','mert','elif','selin'][i%4],T,T.n,T.r);n++;if(new Set(x.q.map(y=>y[1])).size!==x.q.length||x.q.some(y=>y[0]>6||!T.repisa.includes(y[1])))raros++}}ok(raros===0,n+' pedidos con sentido');
  E('S.lang="tr"');const an=E('Object.keys(srs("tr")).length');W.document.body.style.zoom='';W.matchMedia=W.matchMedia||(()=>({matches:false}));
  E('HCL.load("ar")');await new Promise(r=>setTimeout(r,600));E('S.lang="ar";lesson=null;E62.ir("ej")');ok(E('document.querySelectorAll("#view .cafe").length')===0,'en árabe no sale');
}catch(e){console.log('EXC',e.stack);f++}console.log('fails',f);console.log('errs '+JSON.stringify((b.errs||[]).slice(0,5)));process.exit(f?1:0)},6000);
