const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:{}},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  ok(E('!!window.E32'),'e32 cargado');
  const h=E('document.documentElement.outerHTML');ok(!/\["kız", "chica"\], \["biz"/.test(h)&&!/\["biz", "nosotros"\], \["kız"/.test(h),'sin el par kız/biz');ok(!/\["su", "agua"\], \["süt"/.test(h),'sin el par su/süt');
  ok(E('!!document.querySelector(".sbrand .e32-wm")'),'marca harf. en la barra lateral: '+E('(document.querySelector(".sbrand")||{}).textContent'));
  E('E27.open("tr",0)');ok(E('!!document.querySelector(".e27full .e27bar")'),'reproductor con controles propios');ok(E('!document.querySelector(".e27full video").hasAttribute("controls")'),'sin controles nativos');
  ok(/tr-a1-u01.jpg/.test(E('document.querySelector(".e27full video").getAttribute("poster")')),'miniatura real como portada');
  E('document.querySelector(\'.e27full [data-e27c="sp"]\').click()');ok(E('document.querySelector(".e27sp").textContent')==='1,25×','velocidad 1,25×');
  E('document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}))');ok(E('!document.querySelector(".e27full")'),'Esc cierra el video');
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
