const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mapaTr:'antes',mascot:'pamuk',prog:{tr:{}},xp:0,mode:'normal'})});const W=b.dom.window;

setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');await new Promise(r=>setTimeout(r,800));out.push("hero:"+E('!!document.querySelector(".e23-hero")')+" txt:"+E('(document.querySelector(".e23-hero")||{}).textContent').slice(0,80));E("try{window.dispatchEvent(new Event('x'))}catch(_){}");
  const hb=E('[...document.querySelectorAll(".e27hb")].map(x=>x.dataset.e27v+":"+x.textContent).join(" | ")');ok(/1:Adelanto/.test(hb),'Inicio: '+hb);
  E('document.querySelector(\'.e27nx\').click()');ok(/u02\.mp4/.test(E('document.querySelector(".e27full video").getAttribute("src")')),'el adelanto abre el video de la unidad 2: '+E('document.querySelector(".e27fn").textContent'));
  ok(/u02.jpg/.test(E('document.querySelector(".e27full video").getAttribute("poster")')),'portada de la unidad 2');E('E27.open&&document.querySelector("[data-e27x]").click()');
  const vb=E('[...document.querySelectorAll(".e27vb")].map(x=>x.dataset.e27v).join()');ok(/1/.test(vb),'ícono del mapa con video en unidades: '+vb);
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
