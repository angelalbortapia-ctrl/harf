// cada personaje de los diálogos tiene cara, pelo y color (antes 19 salían sin dibujo porque el número de su nombre daba negativo)
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'fr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,at62:1,prog:{fr:{}},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m),sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{for(const l of ['tr','ar','en','fr','zh'])await E('HCL.load("'+l+'")');
  const r=JSON.parse(E('(function(){var o={},T=0;["tr","ar","en","fr","zh"].forEach(function(l){HARF[l].units.forEach(function(u){((u.d&&u.d.l)||[]).forEach(function(d){T++;var n=d[0],s=V84.spec(n);if(!s.t||!s.h||!s.hc)o[l+": "+n]=(o[l+": "+n]||0)+1})})});return JSON.stringify([T,o])})()'));
  const k=Object.keys(r[1]);ok(r[0]>2500&&!k.length,r[0]+' líneas de diálogo, personajes sin dibujo: '+k.length+' ('+k.reduce((a,x)=>a+r[1][x],0)+' líneas) '+k.slice(0,6).join(', '));
  E('S.lang="fr"');const u=E('HARF.fr.units.findIndex(function(u){return u.d&&u.d.l&&u.d.l.some(function(d){return d[0]==="Madame Martin"})})');
  E('tab="path";lesson=buildLesson('+u+',0);S.cur.fr=lesson;lesson.i=lesson.steps.findIndex(function(s){return s.k==="scene"});if(lesson.i<0){lesson.steps.splice(1,0,{k:"scene"});lesson.i=1}lesson.ans=null;render()');await sl(300);
  const f=[...W.document.querySelectorAll('.v84p')].filter(x=>x.dataset.v84==='Madame Martin');ok(f.length>0&&f.every(x=>x.querySelector('svg')),'Madame Martin sale dibujada en su escena ('+f.length+')');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
