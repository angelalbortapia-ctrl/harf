const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const prog={};for(let i=0;i<2;i++)prog[i]={done:true,best:1,parts:[true,true,true]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:prog},xp:0,mode:'normal'})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);
 try{await W.eval('HCL.load("tr")');E('S.lang="tr";tab="path";lesson=null;render()');
  ok(E('E38.charDiff("kahwe","kahve")')==='kah<b class="c">w</b>e','diferencia de letras');
  let f=E(`(function(){for(let u=0;u<6;u++){for(let p=0;p<3;p++){try{const L=buildLesson(u,p);const i=L.steps.findIndex(s=>s.k==="order");if(i>0){lesson=L;lesson.i=i;lesson.e34i=1;lesson.e42d=[i];S.cur[S.lang]=lesson;render();return u+"/"+p+"/"+i}}catch(e){}}}return ""})()`);
  out.push('order '+f);
  E(`(function(){const s=lesson.steps[lesson.i];const w=toks(LU().s[s.si][0]).map(nt);const pk=[],used={};w.forEach(t=>{const j=s.bank.findIndex((b,k)=>!used[k]&&nt(b)===t);used[j]=1;pk.push(j)});pk.reverse();lesson.x.p=pk;lesson.x.e34n=1;render();document.querySelector('[data-act="checkorder"]').click()})()`);
  out.push('ans '+E('JSON.stringify(lesson.ans)'));
  ok(E('!!document.querySelector(".dock.fb .e38you")'),'Tú pusiste aparece');out.push(E('(document.querySelector(".e38you")||{}).outerHTML'));
  ok(E('!!document.querySelector(".e38you .m")'),'marca palabras fuera de lugar');
  // type
  E('lesson=null;render()');
  f=E(`(function(){for(let u=0;u<8;u++){for(let p=0;p<3;p++){try{const L=buildLesson(u,p);const i=L.steps.findIndex(s=>s.k==="type");if(i>0){lesson=L;lesson.i=i;lesson.e34i=1;lesson.e42d=[i];S.cur[S.lang]=lesson;render();return u+"/"+p+"/"+i}}catch(e){}}}return ""})()`);
  out.push('type '+f);
  if(f){E(`document.getElementById("ans").value=LU().v[lesson.steps[lesson.i].vi][0]+"x";document.querySelector("form[data-form=type]").dispatchEvent(new window.Event("submit",{cancelable:true,bubbles:true}))`);
   out.push('ans '+E('JSON.stringify(lesson.ans)'));out.push(E('(document.querySelector(".e38you")||{}).outerHTML'));
   ok(E('lesson.ans&&lesson.ans.ok')||E('!!document.querySelector(".e38you .c")'),'escribir: marca la letra de más o lo aceptó');}
 }catch(e){out.push('EXC '+e.stack)}
 out.push('errs '+JSON.stringify(b.errs.filter(x=>!/HTMLMediaElement|nofetch|getContext/.test(x)).slice(0,5)));console.log(out.join('\n'));process.exit(0)},9000);
