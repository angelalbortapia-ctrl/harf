const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<7;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mapaTr:'antes',mascot:'pamuk',prog:{tr:prog},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  const h=E('document.getElementById("view").innerHTML');ok(/nm-next/.test(h),'hito en el encabezado: '+E('(document.querySelector(".nm-next")||{}).textContent'));
  ok(/button class="nm-lc/.test(h),'A1–C2 son botones');ok(/e30i/.test(h),'íconos en el camino');ok(/3 partes · 21 min/.test(h),'partes y minutos en la etiqueta');
  E('document.querySelector(\'[data-nm="lv"][data-lv="B1"]\').click()');
  const ov=E('(document.querySelector(".nm-ov")||{}).innerHTML||""');ok(ov.length>0,'abre Ver todo');ok(/nm-rail/.test(ov),'rail de niveles');ok(/nm-m /.test(ov),'hitos: '+(ov.match(/Repaso de bloque · \d+–\d+/g)||[]).slice(0,4).join(', '));
  ok(/data-lv="B1"/.test(ov),'secciones con su nivel');
  E('document.querySelector(\'.nm-n.lock\').click()');const sh=E('(document.querySelector(".nm-sh")||{}).innerHTML||""');ok(/Vas a aprender/.test(sh),'vista previa del bloqueado');ok(/Sáltala con una prueba/.test(sh),'botón de prueba');
  out.push(sh.replace(/<svg[\s\S]*?<\/svg>/g,'').slice(0,400));
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
