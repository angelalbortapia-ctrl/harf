// v343 · un motor de sonido, Practicar, Ajustes por carpetas y atajos
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<6;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,at62:1,prog:{tr:prog},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');await sl(300);
  const src=fs.readFileSync(process.argv[2]+'/index.html','utf8');ok((src.match(/sfx=function\(/g)||[]).length===1,'una sola definición de sfx');
  E('window.__n=[];["ok","err","tic","par","racha","abre","cierra","pest","si","no","parte","final","suave","sello","papel"].forEach(function(k){HarfSFX[k]=function(x){__n.push(k)}})');
  for(const [n,k] of [['ok','ok'],['no','err'],['match','par'],['combo','racha'],['win','final'],['part','parte'],['tab','pest']]){E('__n.length=0');await sl(95);E('sfx("'+n+'",1)');ok(E('__n.join()')===k,'sfx '+n+' → '+E('__n.join()'))}
  E('S.snd=false;__n.length=0');await sl(95);E('sfx("ok")');ok(E('__n.length')===0,'apagado no suena');E('S.snd=true');
  ok(['tr','ar','en','zh','fr'].every(l=>E('H62S.INST.'+l+'.win.concat(H62S.INST.'+l+'.part).every(function(i){return i>=0&&i<H62S.INST.'+l+'.e.length})')),'melodías dentro de su escala');
  ok(E('document.querySelector("#tb-review").textContent').includes('Practicar'),'pestaña Practicar');
  E('document.querySelector("#tb-review").click()');await sl(200);ok(E('tab')==='review'&&!!E('document.querySelector(".s62")'),'abre Repaso con selector');
  E('document.querySelector("[data-p62=ej]").click()');await sl(250);ok(E('tab+libTab()')==='libprac'&&E('document.querySelector("#tb-review").getAttribute("aria-current")')==='page'&&!!E('document.querySelector(".phome")'),'Ejercicios vive en Practicar');
  E('document.querySelector("#tb-lib").click()');await sl(200);ok(E('libTab()')==='words'&&E('document.querySelectorAll(".libhead [data-libt]").length')===4,'Biblioteca: 4 secciones');
  for(const t of ['path','review','tutor','lib']){E('E62.menu(document.querySelector("#tb-'+t+'"))');ok(E('document.querySelectorAll(".men62 button").length')>=3,'menú rápido de '+t);E('document.querySelector(".men62").click()')}
  E('E62.menu(document.querySelector("#tb-review"));document.querySelector(\'.men62 [data-m62="1"]\').click()');await sl(250);ok(!!E('document.querySelector(".e60ov")'),'menú → De oído');E('var x=document.querySelector(".e60ov [data-e60=x]");x&&x.click()');
  E('tab="path";render();document.querySelector("[data-act=settings]").click()');await sl(900);const tot=E('[].filter.call(document.querySelector("#sheet .shb").children,function(e){return !e.matches(".aj62,.v62,.v107-g,.v107-husk")&&!e.dataset.c62}).length');ok(tot===0,'todo ajuste tiene carpeta (sueltos: '+tot+')');
  ok(E('document.querySelectorAll(".aj62 button").length')===7,'7 carpetas');let vac=[];for(const k of ['est','son','pan','avi','cop','ata','ace'])if(!E('!!document.querySelector("#sheet .shb>[data-c62='+k+']")'))vac.push(k);ok(!vac.length,'ninguna vacía '+vac);
  for(const s of ['[data-v71]','[data-v58=bk]','[data-v58=restore]','[data-e17=ask]','[data-act=snd]','[data-v189]','[data-e1=tap]','[data-act=rom]','[data-e19t=amb]','[data-s55=rem]','[data-rva-av]','[data-gx=cred]'])ok(!!E('document.querySelector("#sheet '+s+'")'),'sigue '+s);
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,500))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
