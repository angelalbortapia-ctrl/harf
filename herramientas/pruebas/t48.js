const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<3;i++)prog[i]={done:true,best:1,parts:[true,true,true]};prog[3]={parts:[true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mapaTr:'antes',mascot:'pamuk',prog:{tr:prog},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  let f=E(`(function(){for(let u=1;u<8;u++){for(let p=0;p<3;p++){try{const L=buildLesson(u,p);const i=L.steps.findIndex(s=>s.k==="order");if(i>0){lesson=L;L.e42cuts=[];lesson.i=i;lesson.e34i=1;S.cur[S.lang]=lesson;render();return u+"/"+p+"/"+i}}catch(e){}}}return ""})()`);
  const w=E('toks(LU().s[lesson.steps[lesson.i].si][0]).length');
  ok(E('document.querySelectorAll(".answer .e41slot").length')===w,'huecos = palabras ('+w+')');
  E('document.querySelector(".bank .tok").click()');ok(E('document.querySelectorAll(".answer .e41slot").length')===w-1,'un hueco menos al poner una');
  // match gone order css present
  ok(/\.opt\.gone\{order:2/.test(E('document.getElementById("e41-css").textContent')),'parejas hechas bajan');
  // U6
  E('lesson=null;render()');await sl(100);
  const opened=E(`(function(){const b=document.querySelector('[data-e23h="map"],.nm-sh-open,[data-nm="u"]');return b?b.outerHTML.slice(0,80):""})()`);out.push('mapa '+opened);
  E('document.querySelector(\'[data-e23h="map"]\').click()');await sl(200);out.push('ov '+E('!!document.querySelector(".nm-ov,.nm-on")')+' nodos '+E('document.querySelectorAll(\'[data-nm="u"]\').length'));E(`(function(){const P=prog("tr");P[0]=Object.assign(P[0]||{},{done:true,parts:[true,true,true]})})()`);const ids=E(`[...document.querySelectorAll('[data-nm="u"]')].map(n=>n.dataset.i).join(",")`);out.push('ids '+ids);const I=ids.split(",")[0];
  E(`[...document.querySelectorAll('[data-nm="u"][data-i="${I}"]')].pop().click()`);await sl(150);
  out.push('hoja '+E('!!document.querySelector(".nm-sh")')+' partes '+E('document.querySelectorAll(".e41parts button").length')+' activas '+E('document.querySelectorAll(".e41parts button:not([disabled])").length'));
  if(E(`!!document.querySelector('[data-e41p="${I}:1"]:not([disabled])')`)){E(`document.querySelector('[data-e41p="${I}:1"]').click()`);await sl(300);out.push('lesson u/part '+E('lesson&&lesson.u')+'/'+E('lesson&&lesson.part'));ok(E(`lesson&&lesson.u===${I}&&lesson.part===1`),'la parte 2 abre en 2 toques')}
  // U10
  E('Object.defineProperty(navigator,"onLine",{get:()=>false,configurable:true});window.dispatchEvent(new Event("offline"))');ok(/Sin internet/.test(E('(document.querySelector(".e41off")||{}).textContent||""')),'aviso sin internet');
  E('Object.defineProperty(navigator,"onLine",{get:()=>true,configurable:true});window.dispatchEvent(new Event("online"))');ok(!E('document.querySelector(".e41off")'),'se quita al volver');
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
