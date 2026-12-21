const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<3;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:prog},xp:400,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');await sl(100);
  ok(E('MZ_SPECIES.list.length===4&&MZ_SPECIES.list.map(x=>x.k).join(",")==="gato,oso,pug,pug"'),'M1 siguen los 4 personajes: '+E('MZ_SPECIES.list.map(x=>x.name).join(", ")'));
  ok(E('!!document.querySelector(".h60-room .h60-mz svg.mz")'),'M1 la mascota del cuarto se dibuja');
  ok(E('typeof HSPR==="object"&&HSPR.keys.length===15'),'M9 sonidos en un solo archivo: '+E('HSPR.keys.join(",")'));
  ok(E('typeof Mascota==="object"&&Mascota.react("festeja")==="dance"'),'M18 window.Mascota responde');
  ok(E('typeof H75==="object"&&typeof H75.voice==="function"'),'M9 la voz sigue conectada');
  E('lesson=buildLesson(1,0);S.cur.tr=lesson;render()');await sl(50);
  ok(E('!!document.querySelector(".lesson")'),'lección abre');
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext|clearRect|fetch/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
