// v336 · avisos sin ventanas, buscador y De oído
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<6;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,prog:{tr:prog},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');await sl(300);
  ok(!E('!!document.querySelector(".m52-gift,.v89h-ov,.e45ms")'),'nada tapa Inicio al abrir');
  ok(E('document.querySelectorAll(".e60q button").length')===3,'accesos rápidos');ok(!!E('document.querySelector(".e60srch")'),'lupa arriba');
  E('E60.aviso("eq-hat","Lady se ganó: Gorro","Por algo.","Pónselo",["eq","hat"])');await sl(50);
  let n=0;while(E('!!document.querySelector(".e60n")')&&n++<8){E('document.querySelector(".e60n .x50").click()');await sl(20)}ok(n>=1&&n<8,'los avisos se quitan uno por uno: '+n);
  for(const [l,q,t] of [['tr','tesekkur','Teşekkür'],['tr','de dónde','erelisin'],['ar','gracias','شُكْر'],['zh','nihao','你好'],['fr','merci','erci'],['en','thank','hank']]){await W.eval('HCL.load("'+l+'")');const r=E('S.lang='+JSON.stringify(l)+';E60.results('+JSON.stringify(q)+','+JSON.stringify(l)+')');ok(r.includes(t),'busca «'+q+'» en '+l)}
  E('S.lang="tr"');ok(/data-a="settings"/.test(E('E60.results("ajustes","tr")')),'busca acciones');ok(/No está/.test(E('E60.results("zzqq<b>","tr")'))&&!/<b>»/.test(E('E60.results("zzqq<b>","tr")')),'sin resultados y sin inyectar HTML');
  ok(E('E60._pool("tr","unidad").length')>=10,'De oído: unidad');ok(E('E60._pool("tr","todo").length')>=40,'De oído: mezcla');ok(E('E60._pool("tr","todo").every(function(x){return x.t&&x.e&&!/<[a-z]/i.test(x.e)})'),'textos limpios');
  E('render();E60.oido()');ok(E('!!document.querySelector(".e60set [data-e60=play]")'),'abre De oído');E('document.querySelector(".e60ov [data-e60=x]").click()');ok(!E('!!document.querySelector(".e60ov")'),'cierra');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,500))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify(b.errs||[]));process.exit(0)},6000);
