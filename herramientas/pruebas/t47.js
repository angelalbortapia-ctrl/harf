const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<40;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:prog},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  ok(E('HARF.tr._e39g')>1,'glosas unificadas tr: '+E('HARF.tr._e39g'));
  out.push('yer u55: '+E('(HARF.tr.units[55].v.find(w=>w[0]==="yer")||[])[2]'));
  // L1: average similarity of distractors before vs after
  const r=JSON.parse(E(`(function(){let s1=0,s2=0,n=0,bad=0;for(let u=1;u<30;u++){const v=HARF.tr.units[u].v;if(!v||v.length<6)continue;for(let i=0;i<v.length;i++){const o=vOpts(v,i,false);if(!o.includes(i))bad++;if(new Set(o).size!==o.length)bad++;o.filter(k=>k!==i).forEach(k=>{s2+=E39.lev(v[k][0],v[i][0])/Math.max(v[k][0].length,v[i][0].length);n++;if(clash(v[k][2],v[i][2]))bad++})}}return JSON.stringify({sim:+(s2/n).toFixed(3),n,bad})})()`));
  out.push('L1 '+JSON.stringify(r));out.push('antes '+E(`(function(){let s2=0,n=0;for(let u=1;u<30;u++){const v=HARF.tr.units[u].v;if(!v||v.length<6)continue;for(let i=0;i<v.length;i++){const o=E39.vo0(v,i,false);o.filter(k=>k!==i).forEach(k=>{s2+=E39.lev(v[k][0],v[i][0])/Math.max(v[k][0].length,v[i][0].length);n++})}}return (s2/n).toFixed(3)})()`));ok(r.bad===0,'opciones válidas, sin significados repetidos');
  // L6 type hint
  let f=E(`(function(){for(let u=1;u<8;u++){for(let p=0;p<3;p++){try{const L=buildLesson(u,p);const i=L.steps.findIndex(s=>s.k==="type");if(i>0){L.e42cuts=[];lesson=L;lesson.i=i;lesson.e34i=1;S.cur[S.lang]=lesson;render();return u+"/"+p+"/"+i}}catch(e){}}}return ""})()`);
  ok(E('!!document.querySelector(".e39hb")'),'botón Pista en escribir');
  E('document.querySelector(".e39hb").click()');out.push('pista: '+E('(document.querySelector(".e39ht")||{}).textContent')+' / '+E('LU().v[lesson.steps[lesson.i].vi][0]'));
  ok(E('lesson.steps[lesson.i].helped===true'),'la pista cuenta como ayuda');
  E('document.querySelector(".e39hb").click()');ok(!E('document.querySelector(".e39hb")'),'máximo 2 pistas');out.push('pista2: '+E('document.querySelector(".e39ht").textContent'));
  // order hint
  E('lesson=null;render()');
  f=E(`(function(){for(let u=1;u<8;u++){for(let p=0;p<3;p++){try{const L=buildLesson(u,p);const i=L.steps.findIndex(s=>s.k==="order");if(i>0){L.e42cuts=[];lesson=L;lesson.i=i;lesson.e34i=1;S.cur[S.lang]=lesson;render();return u+"/"+p+"/"+i}}catch(e){}}}return ""})()`);
  E('document.querySelector(".e39hb").click()');
  ok(E('nt(lesson.steps[lesson.i].bank[lesson.x.p[0]])===nt(toks(LU().s[lesson.steps[lesson.i].si][0])[0])'),'ordenar: la pista pone la primera palabra');
  // L7
  E(`(function(){const Q=srs("tr"),ks=Object.keys(Q);return ks.length})()`);
  const nq=E(`(function(){const Q=srs("tr"),ks=Object.keys(Q);ks.forEach((k,n)=>{Q[k].box=4;Q[k].due=Date.now()+(n%4?5e9:-1000)});return ks.length+" ej "+JSON.stringify(Q[ks[0]])})()`);
  out.push('srs '+nq+' due '+E('pedDue("tr").length'));
  E('lesson=null;startReview(true)');out.push('todo pasos '+E('lesson&&lesson.steps.length'));E('lesson=null;startReview(false)');out.push('review '+E('lesson&&lesson.review')+' viejas '+E('lesson&&lesson.e39old')+' pasos '+E('lesson&&lesson.steps.length'));
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
