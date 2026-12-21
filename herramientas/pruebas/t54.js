const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:{}},xp:0,mode:'normal'}),'harf-sb':JSON.stringify({id:'11111111-1111-4111-8111-111111111111',key:'ABCDEFGHJKMN23',dev:'x'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  E('E46.set({ok:true,pareja:false})');ok(E('!!document.querySelector(".e46c [data-e46=\\"crear\\"]")'),'sin pareja: crear código');
  E('E46.set({ok:true,pareja:true,codigo:"G3DTR3",espera:true})');ok(/G3DTR3/.test(E('document.querySelector(".e46c").textContent')),'código en espera');
  const w0=E('(S.e12&&S.e12.w.tr)|0');
  E('E46.set({ok:true,pareja:true,codigo:"G3DTR3",otro:"Lilly",yo_hoy:true,otro_hoy:false,racha:4,semana_yo:180,semana_otro:140,meta:300})');
  out.push(E('document.querySelector(".e46c").textContent'));ok(E('((S.e12&&S.e12.w.tr)|0)')-w0===75,'meta cumplida da 15 liras una vez');
  E('render()');ok(E('((S.e12&&S.e12.w.tr)|0)')-w0===75,'no paga dos veces');
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext|clearRect|fetch/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
