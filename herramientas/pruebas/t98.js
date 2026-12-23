// v353 · ruta de hoy, Practicar por habilidad, Repaso con un botón, fondos por idioma
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<6;i++)prog[i]={done:true,best:1,parts:[true,true,true],at:1797700000000};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,prog:{tr:prog},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 const ir=async()=>{E('lesson=null;tab="path";render()');await sl(250)},go=()=>E('(function(){var g=document.querySelector(".e23-go");return g.dataset.v61+" | "+g.querySelector("b").textContent+" | "+Object.keys(g.dataset).filter(function(k){return /^(e23h|h60|e80|gm|h48)$/.test(k)}).join()})()');
 try{await W.eval('HCL.load("tr")');await ir();
  ok(E('["tr","ar","en","zh","fr"].every(function(l){return [E90.mesa(l),E90.librero(l)].every(function(s){var d=new DOMParser().parseFromString(s,"image/svg+xml");return d.documentElement.tagName==="svg"&&!d.querySelector("parsererror")})})'),'las 10 ilustraciones son SVG válido');
  ok(E('document.querySelectorAll(".ruta90 li").length')===5,'ruta: 4 pasos y el regalo');ok(/Repasar.*h60$/.test(go()),'1 '+go());
  E('S.daily=S.daily||{};S.daily.tr=dayStr()');await ir();ok(/\| e23h$/.test(go())&&/Unidad \d+/.test(E('document.querySelector(".e23-go span").textContent')),'2 '+go());
  ok(E('document.querySelectorAll(".ruta90 li.ok").length')===1,'el repaso queda sellado');
  E('S.prog.tr[5].at=Date.now()');await ir();ok(/Ocho palabras.*e80$/.test(go()),'3 '+go());
  E('E80.califica("tr","ev",true,false)');await ir();ok(/Jugar.*gm$/.test(go()),'4 '+go());
  E('window.__T=H48T;H48T=function(l){return __T(l).map(function(t){t.done=true;return t})}');await ir();ok(/Abrir mi frase.*h48$/.test(go()),'5 '+go());
  E('S.gift48=S.gift48||{};S.gift48.tr=dayStr()');await ir();ok(/Seguir con otra.*e23h$/.test(go()),'6 '+go());ok(E('document.querySelectorAll(".ruta90 li.ok").length')===5,'todo sellado');
  E('H48T=__T');
  for(const l of ['tr','ar','en','zh','fr']){try{await W.eval('HCL.load("'+l+'")')}catch(_){}E('S.lang="'+l+'";lesson=null;E62.ir("ej")');await sl(200);
   const n=E('document.querySelectorAll(".b90 .ca90 .re90").length'),d=E('[...document.querySelectorAll(".b90 .ca90 .re90 b")].map(function(x){return x.textContent})');
   ok(n>=9&&new Set(d).size===n,l+' '+n+' ejercicios sin repetir: '+[...d].join(', '));ok(E('document.querySelectorAll(".su90").length')===1&&!!E('document.querySelector(".su90 b").textContent'),l+' sugerencia: '+E('document.querySelector(".su90 b").textContent'));
   ok(E('[...document.querySelectorAll(".phome .phc")].filter(function(c){return c.querySelectorAll("button").length<=1&&!c.classList.contains("no90")}).length')===0,l+' sin tarjetas dobles');}
  /* cada renglón toca su botón de siempre */
  E('S.lang="tr";E62.ir("ej")');await sl(200);
  const r=E('(function(){var o=[],h=function(e){var b=e.target.closest("button");if(b&&!b.dataset.r90){o.push(Object.keys(b.dataset).filter(function(k){return /^(h46|e60|mp|e5open|pz70|f39|act|gm|h48)$/.test(k)})[0]||"?");e.stopImmediatePropagation();e.preventDefault()}};window.addEventListener("click",h,true);var B=[...document.querySelectorAll(".re90[data-r90],.su90")];B.forEach(function(b){b.click()});window.removeEventListener("click",h,true);return B.length+"|"+o.join()})()');
  const su=E('(document.querySelector(".su90 b")||{}).textContent||""');ok(+r.split('|')[0]-r.split('|')[1].split(',').length<=(/Entrena el oído/.test(su)?2:1)/* si la sugerencia del día también es «Entrena el oído», son dos;  «Entrena el oído» lo atiende antes la versión de varias voces */&&!r.includes('?'),'todos abren algo: '+r);
  E('E60.oido&&0;tab="review";render()');await sl(300);
  ok(E('document.querySelectorAll(".rva-main .btn.wide,.rva-main .btn").length')===1,'Repaso: un botón principal');
  E('S.lang="fr"');E('tab="lib";S.libTab="words";render()');await sl(200);ok(!!E('document.querySelector(".cab61.lib90")'),'Biblioteca con su librero');
 }catch(e){out.push('FAIL EXC '+(e.stack||e).toString().slice(0,500))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
