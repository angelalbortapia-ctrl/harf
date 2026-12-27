// v361 · e97: «Esto no me gusta» sale solo en el perfil del dueño, dice dónde estaba y se guarda sin red. La red va simulada: no escribe en la tabla real
const fs=require('fs'),cr=require('crypto');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const ID='00000000-0000-4000-8000-000000000001',mio=cr.createHash('sha256').update(ID).digest('hex');
const n0=Date.now(),st={onboarded:true,lang:'tr',profile:{name:'P',av:3},comp48:1,prog:{tr:{0:{done:true,best:1,parts:[true,true,true],at:n0}},ar:{},en:{}},xp:50,mode:'normal'};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify(st),'harf-sb':JSON.stringify({id:ID,key:'ABCDEFGHJKMNPQRS',dev:'x'})});const W=b.dom.window,D=W.document;
W.Image=function(){const i={};Object.defineProperty(i,'src',{set(){setTimeout(()=>i.onload&&i.onload(),5)}});return i};
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m),sl=ms=>new Promise(r=>setTimeout(r,ms));
 try{ok(!!W.E96,'e96 está');ok(!W.E97&&!D.getElementById('e97'),'otro perfil no lo ve, ni se baja');
  if(!W.crypto||!W.crypto.subtle)Object.defineProperty(W,'crypto',{value:cr.webcrypto,configurable:true});if(!W.TextEncoder)W.TextEncoder=TextEncoder;
  const van=[];let red=false;W.eval('window.__van=[]');W.__rpc=(f,a)=>{if(!red)return Promise.reject(new Error('sin red'));van.push([f,a]);return Promise.resolve({ok:true})};
  W.eval('HSB.on=true;HSB.rpc=function(f,a){return f==="queja"?window.__rpc(f,a):Promise.reject(new Error("x"))}');
  /* la huella del dueño en esta prueba es la de otro perfil inventado; al abrirlo aparece y al cambiar se quita */
  W.__due=cr.createHash('sha256').update(ID+'b').digest('hex');W.eval('HSB.me=function(){return {id:window.__id}}');W.__id=ID;await sl(4300);ok(!D.getElementById('e97'),'  con otra huella sigue sin salir');W.__id=ID+'b';await sl(4500);
  const q=()=>D.getElementById('e97')&&D.getElementById('e97').shadowRoot;ok(!!q()&&!!q().querySelector('.t'),'en el perfil del dueño sale la pestaña');
  E('lesson=null;tab="path";render()');ok(E('E97.donde()')==='inicio tr','dónde: '+E('E97.donde()'));
  const manda=async t=>{q().querySelector('.t').click();const i=q().querySelector('input');i.value=t;q().querySelector('form').dispatchEvent(new W.Event('submit',{bubbles:true,cancelable:true}));await sl(120);return q().querySelector('[role=status]').textContent};
  ok(/Quedó guardada/.test(await manda('prueba sin red')),'sin red avisa que quedó guardada');ok(JSON.parse(W.localStorage.getItem('harf-quejas')).length===1,'  y queda en el celular');
  await sl(1800);ok(!q().querySelector('.h'),'  y se cierra sola');red=true;W.E97.manda();await sl(150);ok(van.length===1&&JSON.parse(W.localStorage.getItem('harf-quejas')).length===0,'al volver la red se manda una vez');
  E('tab="review";render()');ok(/Lo recibió Albor/.test(await manda('  la palabra se tapa ')),'con red avisa que llegó');const a=van[1][1];ok(a.p_app==='harf'&&a.p_pantalla==='practicar tr'&&a.p_texto==='la palabra se tapa'&&a.p_version===E('HSB.VER'),'manda '+JSON.stringify(a));
  ok(Object.keys(a).sort().join()==='p_app,p_pantalla,p_texto,p_version'&&!JSON.stringify(van).includes(ID),'  sin id ni datos personales');
  E('lesson=buildLesson(1,0);S.cur.tr=lesson;tab="path";render()');await sl(300);const dn=E('E97.donde()');ok(/^clase tr u2 parte 1 paso \d+ \w+/.test(dn),'en clase: '+dn);
  q().querySelector('.t').click();q().querySelector('form').dispatchEvent(new W.Event('submit',{bubbles:true,cancelable:true}));await sl(60);ok(van.length===2,'vacío no manda nada');q().querySelector('.x').click();ok(!q().querySelector('.h'),'la equis cierra');
 W.__id=ID;await sl(4300);ok(!D.getElementById('e97'),'al abrir otro perfil se quita');
 }catch(e){out.push('FAIL EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
