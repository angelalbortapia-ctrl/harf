// v341 · la ciudad de cada idioma: escenas, cartel, cabeceras y lo que se toca del cuarto
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<6;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,prog:{tr:prog},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');await sl(300);
  ok(E('["tr","ar","en","zh","fr"].every(function(l){var d=new DOMParser().parseFromString(E61.ESC[l],"image/svg+xml");return d.documentElement.tagName==="svg"&&!d.querySelector("parsererror")})'),'las 5 escenas son SVG válido');
  ok(/data:image/.test(E('document.documentElement.style.getPropertyValue("--esc61")')),'fondo puesto');
  ok(E('!!document.querySelector(".e23-go").dataset.v61')&&/Unidad|Hoy, paso/.test(E('document.querySelector(".e23-go span").textContent')),'cartel: '+E('document.querySelector(".e23-go").dataset.v61+" / "+document.querySelector(".e23-go span").textContent'));
  ok(E('document.querySelectorAll(".e12-chips button").length')===3,'los tres botones del cuarto siguen');
  const a=E('document.documentElement.style.getPropertyValue("--esc61")');E('S.lang="fr";render()');ok(a!==E('document.documentElement.style.getPropertyValue("--esc61")'),'cambia con el idioma');E('S.lang="tr"');
  for(const t of ['review','lib']){E('tab="'+t+'";render()');await sl(200);ok(E('document.querySelectorAll(".cab61 h1").length')===1,'cabecera en '+t)}
  E('tab="path";render();document.querySelector(".e23-go").click()');await sl(400);ok(E('!!lesson'),'el cartel abre la clase');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,500))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
