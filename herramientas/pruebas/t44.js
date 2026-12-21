const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<2;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:prog},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  const al=E('JSON.stringify(E34.trAlts("bir kahve alabilir miyim".split(" ")).concat(E34.trAlts("bugün balık var mı".split(" "))).concat(E34.trAlts("bu benim babam".split(" "))).concat(E34.trAlts("ben meksikalıyım".split(" "))).concat(E34.trAlts("çocuğum yok".split(" "))).concat(E34.trAlts("ben de memnun oldum".split(" "))).concat(E34.trAlts("bir şey değil".split(" "))))');
  out.push('alts '+al);
  ok(/kahve alabilir miyim/.test(al)&&/balık bugün var mı/.test(al)&&/bu babam/.test(al)&&/"meksikalıyım"/.test(al),'alternativas válidas');
  ok(!/yok çocuğum/.test(al)&&!/"de memnun/.test(al)&&!/"şey değil"/.test(al),'no acepta las inválidas');
  // Continuar entra directo
  E('document.querySelector(\'[data-e23h="go"]\').click()');
  ok(!E('document.querySelector(".e23-ov")'),'Continuar no abre la hoja de partes');
  ok(E('!!lesson'),'Continuar abre la lección');
  out.push('i='+E('lesson.i')+' k0='+E('lesson.steps[0].k')+' k='+E('lesson.steps[lesson.i].k'));
  ok(E('lesson.i')===1,'salta la portada');ok(E('!!document.querySelector(".e34pl")'),'enlace Ver el plan');
  E('document.querySelector(".e34pl").click()');ok(E('lesson.i')===0,'el plan vuelve a la portada');
  // order: find a unit with order step
  E('lesson=null;tab="path";render()');
  let found=E(`(function(){for(let u=0;u<6;u++){for(let p=0;p<3;p++){try{const L=buildLesson(u,p);const i=L.steps.findIndex(s=>s.k==="order");if(i>0){lesson=L;lesson.i=i;lesson.e34i=1;lesson.e42d=[i];S.cur[S.lang]=lesson;render();return u+"/"+p+"/"+i}}catch(e){}}}return ""})()`);
  out.push('order en '+found);
  if(found){const need=E('toks(LU().s[lesson.steps[lesson.i].si][0]).length');
   E('lesson.x.p=[0];render();document.querySelector(\'[data-act="checkorder"]\').click()');
   ok(E('lesson.ans')==null,'faltan palabras: no califica');ok(/Te falta/.test(E('document.getElementById("toast").textContent')),'aviso: '+E('document.getElementById("toast").textContent'));
   await new Promise(r=>setTimeout(r,900));E('document.querySelector(\'[data-act="checkorder"]\').click()');ok(E('!!lesson.ans&&!lesson.ans.ok'),'segunda vez sí califica');
   ok(E('!!document.querySelector(".e34ok [data-v82why]")'),'botón Mi respuesta era correcta');
   E('document.querySelector(".e34ok [data-v82why]").click()');ok(E('!!document.querySelector(".v82-thx")'),'gracias tras avisar');
   ok(E('!!document.querySelector(\'.dock [data-act="cont"]\')'),'el botón Continuar sigue ahí');
   // correct answer with canonical order
   await new Promise(r=>setTimeout(r,900));E(`(function(){const s=lesson.steps[lesson.i];lesson.ans=null;lesson.x={};const w=toks(LU().s[s.si][0]).map(nt);const pk=[],used={};w.forEach(t=>{const j=s.bank.findIndex((b,k)=>!used[k]&&nt(b)===t);used[j]=1;pk.push(j)});lesson.x.p=pk;render();document.querySelector('[data-act="checkorder"]').click()})()`);
   ok(E('!!lesson.ans&&lesson.ans.ok'),'orden correcto aceptado');}
  E(`(function(){const L={steps:[{k:"g2ab",pair:["kır","kir"],say:"kır"}],i:0};return 1})()`);
  // item g2ab
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
