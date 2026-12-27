// e98 · al tocar una palabra turca la tarjeta la separa en partes; las dudosas no; no cambia avance; otros idiomas igual
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<9;i++)prog[i]={done:true,best:1,parts:[true,true,true],at:1797700000000};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,prog:{tr:prog},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
W.fetch=u=>{const f=process.argv[2]+'/'+String(u).split('?')[0];return /dict\/all\.json/.test(u)&&fs.existsSync(f)?Promise.resolve({ok:true,json:()=>Promise.resolve(JSON.parse(fs.readFileSync(f,'utf8')))}):Promise.reject(new Error('nofetch'))};
setTimeout(async()=>{const E=c=>W.eval(c),D=W.document,out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{await E('HCL.load("tr")');await E('H38.load("tr")');await E('E98.carga()');ok(!!W.HPT,'los datos se cargan solos');
  const F=W.HPT.F,ks=Object.keys(F);ok(ks.length>4000,ks.length+' palabras con partes');
  let mal=0,sinq=0;for(const w of ks)for(const s of F[w]){const c=s.split('@')[1],a=W.HPT.busca(w,c&&c.slice(0,3));if(!a){mal++;continue}const f=W.HPT.filas(a,w);if(f[f.length-1].pre+f[f.length-1].t!==w)mal++;if(f.some(x=>!x.que))sinq++}
  ok(mal===0,'los pedazos juntos dan la palabra ('+mal+')');ok(sinq===0,'cada pedazo dice qué agrega ('+sinq+')');
  const p=(w,t)=>{const c=t&&W.HPT.vecinas(t,t.toLowerCase().indexOf(w)+1),a=W.HPT.busca(w,c);return a&&a.lem+' '+a.p.map(x=>x[0]+'='+x[1]).join(' ')};
  ok(p('okulda')==='okul da=Loc','okulda: '+p('okulda'));ok(p('gidiyorum')==='gitmek iyor=Prog1 um=A1sg','gidiyorum: '+p('gidiyorum'));
  ok(p('evi','Evi seviyorum')==='ev i=Acc','evi en «Evi seviyorum»: '+p('evi','Evi seviyorum'));ok(p('evi','Onun evi')===null,'una frase que no se revisó no se muestra');
  /* tocar en la clase */
  const u=E('(function(){for(var u=9;u<20;u++){lesson=buildLesson(u,0);var i=lesson.steps.findIndex(function(s){return s.k==="e95d"});if(i>=0){lesson.i=i;S.cur.tr=lesson;lesson.e42cuts=[];tab="path";render();var n=[].slice.call(document.querySelectorAll(".l95 [lang=tr]")).filter(function(e){return !e.closest("button")});if(n.length)return u}}return -1})()');
  ok(u>0,'hay plática en la unidad '+(u+1));const foto=()=>E('JSON.stringify([lesson.i,lesson.ans,S.xp,S.prog,S.srs])'),a0=foto();
  const toca=(n,i,t)=>{D.caretRangeFromPoint=()=>{const r=D.createRange();r.setStart(n,i);r.setEnd(n,i);return r};(t||n.parentElement).dispatchEvent(new W.MouseEvent('click',{bubbles:true,cancelable:true,clientX:5,clientY:5}))};
  let con=0,sin=0;for(const e of D.querySelectorAll('.l95 [lang=tr]')){const w=D.createTreeWalker(e,4);let n;while((n=w.nextNode())){for(const m of n.textContent.matchAll(/[\p{L}'’]+/gu)){toca(n,m.index+1);await sl(15);const c=D.querySelector('.dcard');if(c){c.querySelector('.p98')?con++:sin++;const s=c.querySelector('.p98');if(s&&con===1){ok(c.querySelectorAll('.p98f').length>1&&!c.querySelector('.dc-e'),'la tarjeta trae la raíz y sus pedazos: '+s.textContent.slice(0,60));ok(/Zemberek/.test(c.textContent),'con crédito a Zemberek');ok(!!c.querySelector('[data-dc=say]'),'con el botón de escuchar')}c.querySelector('[data-dc=x]').click()}}}}
  ok(con>1,'en la plática '+con+' palabras se separan y '+sin+' quedan con su significado');ok(foto()===a0,'tocar no cambia paso, puntos, avance ni repaso');ok(!D.querySelector('.dcard'),'se cierra y sigues donde ibas');
  /* antes de contestar no se puede */
  const q=E('(function(){var i=lesson.steps.findIndex(function(s){return s.k==="order"||s.k==="mc"});lesson.i=i;lesson.ans=null;lesson.x={};render();return lesson.steps[i].k})()');const t=[...D.querySelectorAll('.stage [lang=tr]')].find(e=>e.firstChild&&e.firstChild.nodeType===3);
  if(t){toca(t.firstChild,0);await sl(15)}ok(!D.querySelector('.dcard'),'antes de contestar ('+q+') la tarjeta no sale');
  /* otros idiomas */
  await E('HCL.load("en")');E('S.lang="en";lesson=null;tab="path";render()');const x=D.createElement('p');x.lang='en';x.textContent='okulda';D.querySelector('#view').appendChild(x);await E('H38.load("en")');toca(x.firstChild,1);await sl(20);ok(!D.querySelector('.p98'),'en inglés la tarjeta es la de siempre');
 }catch(e){out.push('EXC '+(e.stack||e).slice(0,500))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify(b.errs.filter(e=>!/nofetch|Not implemented|no https/.test(e)).slice(0,5)));process.exit(0)},9000);
