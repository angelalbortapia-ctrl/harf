const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<3;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const e12={w:{tr:500},sp:{tr:0},own:{tr:["yelek","fes","gozluk","atki","nazar","lale"]},wear:{tr:["yelek","fes","gozluk"]},deco:{tr:["nazar","lale"]},ep:{},pc:{},lx:400};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'moncho',prog:{tr:prog},xp:400,mode:'normal',e12})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');await sl(900);
  ok(E('typeof E51==="object"&&Object.keys(E51.P).length===10'),'ropero: 10 prendas dibujadas a la medida');
  ok(E('!!document.querySelector(".h60-room svg.mz .mz-body .e51-v")'),'el chaleco va dentro del cuerpo de la mascota');
  ok(E('!!document.querySelector(".h60-room svg.mz .mz-head .e51-h")'),'el fez va dentro de la cabeza (se mueve con ella)');
  ok(E('!!document.querySelector(".h60-room svg.mz .mz-head .e51-e")'),'los lentes van dentro de la cabeza');
  ok(E('document.querySelectorAll(".h60-room svg.mz .e51").length===3'),'tres prendas puestas, sin repetir: '+E('document.querySelectorAll(".h60-room svg.mz .e51").length'));
  ok(E('!/#1C2033/.test(document.querySelector(".h60-room svg.mz .e51").innerHTML)'),'la ropa no lleva contorno negro');
  ok(E('!/stroke="#1C2033"/.test(E12.IC.nazar+E12.IC.tulip+E12.IC.cat+E12.IC.teapot)'),'objetos del cuarto sin contorno negro');
  ok(E('JSON.stringify(S.e12.own.tr)')==='["yelek","fes","gozluk","atki","nazar","lale"]'&&E('S.e12.w.tr')===500,'compras y monedas intactas');
  E('S.e12.wear.tr=["atki"];E12.home()');await sl(800);
  ok(E('!!document.querySelector(".h60-room svg.mz .mz-collar .e51-n")&&!document.querySelector(".h60-room svg.mz .e51-v")'),'al cambiar de ropa se redibuja (bufanda en el cuello)');
  ok(E('document.querySelector(".h60-room svg.mz").classList.contains("e51-nocollar")'),'la bufanda tapa el collar');
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext|clearRect|fetch/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
