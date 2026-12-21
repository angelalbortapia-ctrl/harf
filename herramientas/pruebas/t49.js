const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<3;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:prog},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  // sizes
  out.push('pasos por parte '+E(`(function(){const a=[];for(let u=3;u<9;u++)for(let p=0;p<3;p++){try{const L=buildLesson(u,p);a.push(L.steps.length+"→"+E42.cutsOf(L).join("|"))}catch(e){}}return a.join(" ")})()`));
  E(`(function(){lesson=buildLesson(4,0);S.cur[S.lang]=lesson;lesson.i=E42.cutOf(lesson);lesson.x={};render()})()`);
  ok(E('!!document.querySelector(".e42cp")'),'pausa a la mitad');out.push(E('document.querySelector(".e42st").textContent'));
  E('document.querySelector(\'[data-e42="hoy"]\').click()');await sl(50);
  ok(E('lesson===null'),'Dejarlo por hoy sale');ok(E('S.cur.tr&&S.cur.tr.e42d.length===1&&S.cur.tr.i===S.cur.tr.e42cuts[0]'),'se guarda en el segundo tramo');
  // resume
  E('lesson=S.cur.tr;render()');ok(!E('!!document.querySelector(".e42cp")'),'al volver no repite la pausa');
  // L3 card seen
  E(`(function(){lesson=buildLesson(4,0);const i=lesson.steps.findIndex(s=>s.k==="card");lesson.i=i;lesson.x={};const w=LU().v[lesson.steps[i].i];srs("tr")[w[0]]={box:2,due:Date.now()+9e9};render();return i})()`);
  ok(E('!!document.querySelector(".wcard.e42hid")'),'tarjeta vista antes: primero pregunta');
  E('document.querySelector(".dock .btn:not(.sec)").click()');ok(!E('document.querySelector(".wcard.e42hid")')&&E('lesson.x.e42r===1'),'Ver el significado muestra');
  // L11
  const w0=E('HARF.tr.units[5].v[2][0]');E(`delete srs("tr")["${w0}"]`);
  out.push('find '+E(`(E42.find("tr","${w0}")||[])[0]`));
  E(`(function(){const el=document.createElement("div");el.className="dcard";el.dataset.w="${w0}";el.innerHTML='<div class="dc-b"></div>';document.body.appendChild(el)})()`);await sl(50);
  ok(E('!!document.querySelector(\'[data-e42="rep"]\')'),'botón Mandar al repaso');E('document.querySelector(\'[data-e42="rep"]\').click()');ok(E(`!!srs("tr")["${w0}"]`),'entra al repaso');
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
