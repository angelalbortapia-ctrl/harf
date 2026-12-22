// registro de uso: los eventos de la clase guiada, el temario y la frase sí se anotan; el idioma va en 2 letras; el aviso de ResizeObserver no cuenta como falla
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,at62:1,prog:{tr:{}},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m),sl=ms=>new Promise(r=>setTimeout(r,ms));
 const cola=()=>JSON.parse(E('JSON.stringify(H82.loc().q)'));
 try{
  E('S.lang="tr";tab="path";lesson=buildLesson(0,0);S.cur.tr=lesson;lesson.i=lesson.steps.findIndex(function(s){return s.k==="g2ab"});lesson.ans=null;render()');await sl(150);
  W.document.querySelector('[data-g2a]').click();await sl(150);
  ok(cola().some(x=>x.e==='e22_ab'&&x.u===0),'la clase guiada anota qué par se contestó');
  E('E21G()');ok(cola().some(x=>x.e==='frase'),'la frase del día queda anotada');
  ok(!cola().some(x=>/lg is not defined|logE is not defined/.test(x.m||'')),'ningún «lg is not defined» atrapado');
  E('H82.log("aud",{k:"prueba",l:"tr-TR"})');ok(cola().pop().l==='tr','tr-TR se guarda como tr');
  const n=cola().length;W.dispatchEvent(new W.ErrorEvent('error',{message:'ResizeObserver loop completed with undelivered notifications.'}));ok(cola().length===n,'el aviso de ResizeObserver no se anota');
  W.dispatchEvent(new W.ErrorEvent('error',{message:'falla de prueba'}));ok(cola().some(x=>x.e==='err'&&x.m==='falla de prueba'),'una falla de verdad sí se anota');
  E('lesson=buildLesson(2,2);S.cur.tr=lesson;lesson.i=lesson.steps.length-1;lesson.steps.splice(lesson.i,0,{k:"x55",t:"lib"});lesson.ans=null;render()');await sl(80);const n2=cola().length;E('lesson={lang:"tr",u:2,syn:HARF.tr.units[2],review:true,steps:[{k:"mc",vi:0,type:"meaning",opts:[0,1,2]},{k:"wrap"}],i:0,res:{},ans:null,x:{}};render()');await sl(80);
  const z=cola().slice(n2);ok(z.some(x=>x.e==='lec_pausa'&&x.why==='libreta')&&!z.some(x=>x.e==='lec_sal'),'ir a la libreta a media clase es pausa, no salida ('+z.map(x=>x.e).join(',')+')');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
