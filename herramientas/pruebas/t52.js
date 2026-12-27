const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<5;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mapaTr:'antes',mascot:'pamuk',prog:{tr:prog},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  E('E44.open(4)');ok(E('!!document.querySelector(".e44ov")'),'abre la lectura');out.push(E('document.querySelector(".e44p h2").textContent')+' · líneas '+E('document.querySelectorAll(".e44l").length'));
  E('document.querySelector("[data-e44es=\\"0\\"]").click()');ok(!E('document.querySelector(".e44es").hidden'),'Ver en español');
  E('document.querySelector("[data-e44o=\\"0\\"]").click()');ok(/Bien/.test(E('document.querySelector(".e44fb").textContent')),'pregunta: '+E('document.querySelector(".e44fb").textContent'));
  ok(E('S.e44.tr["4"]===2'),'se guarda');
  E('document.querySelector(".e44x").click()');ok(!E('document.querySelector(".e44ov")'),'cierra');
  // wrap hook
  E(`(function(){lesson=buildLesson(4,2);S.cur.tr=lesson;render();lesson.i=lesson.steps.findIndex(s=>s.k==="wrap");lesson.ans=null;render()})()`);
  out.push('np '+E('npOf(HARF.tr.units[4])')+' part '+E('lesson.part')+' i '+E('lesson.i')+'/'+E('lesson.steps.length')+' view '+E('document.getElementById("view").innerHTML.slice(0,200)')+' wrap k '+E('lesson.steps[lesson.i].k')+' btn '+E('!!document.querySelector(".e44w")'));
  // map sheet hook
  E('lesson=null;render()');E('prog("tr")[2]={done:true,parts:[true,true,true]};render()');
  E("H54.open()");await sl(400);E(`[...document.querySelectorAll('[data-nm="u"][data-i="2"]')].pop()?.click()`);await sl(150);ok(E('!!document.querySelector(".nm-sh .e44b")'),'botón en la hoja del mapa');
  // all units build with readings words check: every token known? skip
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
