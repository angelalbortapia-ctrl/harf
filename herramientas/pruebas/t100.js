// v361 · e96: el mapa de turco es una calle de locales. Estados, repaso adentro, mapa de antes, otros idiomas y caída a lo de siempre
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const at=Date.now()-2*3600e3,prog={};for(let i=0;i<6;i++)prog[i]={done:true,best:1,parts:[true,true,true],at};prog[0].at=Date.now()-9*864e5;prog[6]={parts:[true],best:.86,at};
const n0=Date.now(),st={onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:3},comp48:1,prog:{tr:prog,ar:{},en:{}},xp:50,mode:'normal',streak:3,srs:{tr:{anne:{box:3,due:n0-1000},baba:{box:2,due:n0-1000},su:{box:2,due:n0+9e8}}}};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify(st)});const W=b.dom.window;
const mudo=process.env.SIN_CALLE==='1';W.Image=function(){const i={};Object.defineProperty(i,'src',{set(){setTimeout(()=>{(mudo?i.onerror:i.onload)&&(mudo?i.onerror:i.onload)()},5)}});return i};
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 const D=W.document,clic=el=>el.dispatchEvent(new W.MouseEvent('click',{bubbles:true,composed:true,cancelable:true}));
 try{await E('HCL.load("tr")');W.eval('S.prog.tr='+JSON.stringify(prog));E('lesson=null;tab="path";render()');await sl(1500);
  const antes=E('JSON.stringify(prog("tr"))'),host=()=>D.querySelector('.m55-map'),sh=()=>[...host().querySelectorAll('div')].map(x=>x.shadowRoot).find(Boolean);
  if(mudo){ok(!sh()&&!!host().querySelector('.nm-path'),'sin dibujos sale el mapa de antes');throw 0}
  const r=sh();ok(!!r,'Inicio trae la calle');ok(!host().querySelector('.nm-path'),'  y no el mapa de antes');
  const g=E('(function(){var G=HCALLE.datos();return JSON.stringify({e:G.L.slice(0,9).map(function(u){return u.e}),l:G.L.slice(0,9).map(function(u){return u.luz}),n:G.N.map(function(x){return x.lv+x.u.length}),cur:G.cur})})()');
  const G=JSON.parse(g);ok(G.e.join('')==='333333100','completos, en obra y cerrados: '+G.e.join(''));ok(G.cur===6,'vas en la unidad 7');
  ok(G.l[4]===2&&G.l[0]===-1&&G.l[1]===0,'luz donde toca: '+G.l.join(' '));ok(G.n.join(' ')==='A119 A225 B114 B212 C16 C24','calles '+G.n.join(' '));
  ok(E('HCALLE.D.length')===E('HARF.tr.units.length'),'hay un local por unidad: '+E('HCALLE.D.length'));
  /* cada edificio de los niveles listos, en cualquier estado, tiene todas sus piezas */
  const pz=JSON.parse(E('(function(){var o={},G=HCALLE.datos();G.L.forEach(function(u){if(HCALLE.LISTOS.indexOf(u.lv)<0)return;[[0,0,0],[1,0,0],[1,1,0],[1,1,1]].forEach(function(h,j){[0,1].forEach(function(z){var n=h.filter(Boolean).length;HCALLE.piezas({i:u.i,h:h.map(Boolean),pz:h.map(function(){return z}),d:n===3,e:n===3?3:1}).concat(HCALLE.piezas({i:u.i,h:h,pz:h,e:0})).forEach(function(p){o[p[0]]=1})})})});return JSON.stringify(Object.keys(o))})()')).concat(['tramo','pie','cima'],E('HCALLE.datos().L.filter(function(u){return HCALLE.LISTOS.indexOf(u.lv)>=0}).map(function(u){return "d-"+(u.i+1)})'));
  const falta=pz.filter(n=>!fs.existsSync(process.argv[2]+'/img/calle/'+n+'.webp'));ok(!falta.length||!fs.existsSync(process.argv[2]+'/img/calle'),'dibujos de A1: '+pz.length+', faltan '+falta.length+' '+falta.slice(0,8).join(','));
  ok(r.querySelectorAll('.loc').length===4,'en Inicio se ven 4 locales');
  /* la calle completa */
  clic(r.querySelector('[data-c=toda]'));await sl(200);const T=()=>[...D.body.children].map(x=>x.shadowRoot).filter(Boolean).find(x=>x.querySelector('.toda')),R=()=>[...D.body.children].map(x=>x.shadowRoot).filter(Boolean).find(x=>x.querySelector('.den'));
  ok(!!T()&&T().querySelectorAll('.loc').length===19,'la calle A1 trae sus 19 locales');ok(/La ciudad/.test(T().querySelector('.pie').textContent)&&/parte 2 de 3/.test(T().querySelector('.pie').textContent),'botón fijo: '+T().querySelector('.pie').textContent);
  clic(T().querySelector('.niv [data-lv=B1]'));await sl(200);ok(!T()&&!!D.querySelector('.nm-ov .nm-lv[data-lv=B1]'),'un nivel sin dibujos abre el mapa de antes en ese nivel');E('H54.close()');await sl(80);E('H54.open()');await sl(200);ok(!!T(),'  y la calle vuelve a abrir');
  ok(T().querySelectorAll('[data-ed="0"] img').length===3&&T().querySelectorAll('[data-ed="6"] img').length===2&&T().querySelectorAll('[data-ed="9"] img').length===1,'completo: 3 pisos; en obra: hecho + obra; cerrado: 1');
  ok(/-0\.webp/.test(T().querySelector('[data-ed="0"]').innerHTML)&&T().querySelectorAll('[data-ed="4"] img.ap,[data-ed="4"] img[src$="-0.webp"]').length>0&&!T().querySelector('[data-ed="1"] img.ap,[data-ed="1"] img[src$="-0.webp"]'),'ventanas apagadas solo donde toca');
  const vi=[...T().querySelectorAll('.vid')].map(x=>x.dataset.i).join();ok(vi==='0,1','videos en la calle: '+vi);clic(T().querySelector('.vid[data-i="1"]'));await sl(80);ok(/u02\.mp4/.test((D.querySelector('.e27full video')||{getAttribute(){return ''}}).getAttribute('src')),'  y abre el de la unidad 2');D.querySelector('.e27full')&&D.querySelector('.e27full').remove();
  clic(T().querySelector('.loc[data-i="12"]'));await sl(100);ok(!!D.querySelector('.nm-sh')&&/Se abre cuando/.test(D.querySelector('.nm-sh').textContent),'un local cerrado explica cuándo abre');clic(D.querySelector('.nm-sh [data-nm=shx]'));
  clic(T().querySelector('.zo[data-i="6"][data-c=u]'));await sl(100);ok(!!D.querySelector('.nm-sh'),'la obra lleva a la unidad');E('H54.close()');await sl(80);E('H54.open()');await sl(150);
  /* repaso adentro de cada local abierto, con aciertos y un fallo */
  for(const [u,pt] of [[0],[1],[2],[4,0],[4,1],[4,2],[6,0],[4],[0,0],[0,1],[0,2]]){clic(T().querySelector(pt==null?'.loc[data-i="'+u+'"]':'.zo[data-c=p][data-i="'+u+'"][data-p="'+pt+'"]'));await sl(80);ok(!!R(),'entra al local '+(u+1)+(pt==null?'':', piso '+(pt+1)));if(pt!=null)ok(E('(function(){var r=HCALLE._r(),v=HARF.tr.units[r.ui].v,per=Math.ceil(v.length/npOf(HARF.tr.units[r.ui]));return r.st.filter(function(s){return s.w}).every(function(s){var i=v.indexOf(s.w);return i>=r.pt*per&&i<(r.pt+1)*per})})()'),'  solo palabras de esa parte');let k=0,fallo=0,tipos=new Set();
   while(R()&&!R().querySelector('.fin')&&k++<40){const s=E('(function(){var r=HCALLE._r(),s=r.st[r.i];return {k:s.k,w:s.w&&s.w[0],o:s.o&&s.o.map(function(x){return x===s.w}),f:s.f,m:s.m,j:s.j,n:r.st.length}})()');tipos.add(s.k);
    if(s.k==='mis'){if(E('HCALLE._bien()')!==true)ok(false,'  la misión no acepta su respuesta')}
    else if(s.o){const bt=[...R().querySelectorAll('.op button')];if(bt.length<4||new Set(bt.map(x=>x.textContent)).size!==bt.length)ok(false,'  opciones repetidas en '+s.k+': '+bt.map(x=>x.textContent).join('|'));const j=[...s.o].indexOf(true);clic(bt[!fallo&&k>=2?(fallo=1,(j+1)%bt.length):j])}
    else{const p=s.j===' '?s.m[0].replace(/[.,!?]/g,'').split(/\s+/):[...s.m[0]];for(const q of p){const x=[...R().querySelectorAll('.ban .fi')].find(z=>!z.disabled&&z.textContent===q);if(!x){ok(false,'  falta ficha '+q+' en '+s.m[0]);break}clic(x)}clic(R().querySelector('[data-r=rev]'))}
    const sg=R().querySelector('[data-r=sig]');if(!sg){ok(false,'  sin botón Seguir en '+s.k);break}clic(sg)}
   ok(R()&&!!R().querySelector('.fin'),'  termina en '+k+' pasos ('+[...tipos].join(' ')+')');clic(R().querySelector('[data-r=fuera]'));await sl(30)}
  /* la misión de cada local, completa, con su estrella */
  ok(E('HMIS.length')===70&&E('HMIS.every(function(m){return m.p.length===3&&m.r.length>2&&!!m.t&&!!m.ic})'),'70 locales con misión y tres pisos con nombre');
  {const falta=JSON.parse(E('(function(){var f=[];HMIS.forEach(function(m,i){m.r.concat([{ic:m.ic}]).forEach(function(r){[].concat(r.ic||[],"ecr".indexOf(r.k||"-")>=0?r.o:[],(r.f||[]).map(function(x){return x[0]})).forEach(function(o){o.split("|")[0].split("+").forEach(function(z){f.push(z.split(":")[0])})})})});return JSON.stringify(f)})()')).filter(z=>!fs.existsSync(process.argv[2]+'/img/loc/'+z+'.webp'));ok(!falta.length,'dibujos de las misiones, faltan '+falta.length+' '+falta.slice(0,5))}
  for(let u=0;u<70;u++){E('HCALLE.mision('+u+')');let k=0,mala=0;while(R()&&!R().querySelector('.fin')&&k++<12){if(E('HCALLE._bien()')!==true)mala++;const sg=R().querySelector('[data-r=sig]');if(!sg)break;clic(sg)}const f=R()&&R().querySelector('.fin h2');if(mala||!f||!/cumplida/.test(f.textContent)||!(E('S.calle['+u+'].mis.n')>=1))ok(false,'misión '+(u+1)+' no termina bien');R()&&clic(R().querySelector('[data-r=fuera]'));await sl(5)}ok(E('Object.keys(S.calle).filter(function(i){return S.calle[i].mis}).length')===70,'las 70 misiones se terminan y dan su estrella');
  /* mapa, pasaporte, recuerdos y los dos viajes */
  const M=()=>E('HCALLE._m()')&&E('HCALLE._m()').W.q,ta=(q,s)=>clic(q.querySelector(s));
  E('S.kf={d:2,m:300,nv:1};S.viaje=null;S.cert.tr={A1:{score:.9,date:"2026-12-20"}};HCALLE.mapa("A2")');await sl(30);
  ok(!!M()&&M().querySelectorAll('.pn').length===6&&M().querySelectorAll('.sel.si').length===1&&/20 dic 2026/.test(M().querySelector('.sel.si').textContent),'el mapa tiene las seis ciudades y el sello del examen A1');
  ta(M(),'[data-m=rec][data-id=demlik]');ok(E('S.kf.m')===240&&!!E('S.viaje.r.demlik')&&!M().querySelector('[data-m=rec][data-id=demlik]'),'el recuerdo se paga con las liras del café y queda en la repisa');
  for(const v of ['A2','B1','B2']){E('HCALLE.viaje("'+v+'")');let k=0,mala=0;while(R()&&!R().querySelector('.fin')&&k++<40){const s=E('HCALLE._r().st[HCALLE._r().i].k');if(s==='mis'&&E('HCALLE._bien()')!==true)mala++;const sg=R().querySelector('[data-r=sig]');if(!sg)break;clic(sg)}ok(!mala&&!!R()&&!!R().querySelector('.fin')&&/^Llegaste/.test(R().querySelector('.fin h2').textContent)&&!!E('S.viaje.v.'+v),'el viaje a '+v+' llega a su ciudad');clic(R().querySelector('[data-r=x]'));await sl(5)}
  ok(E('S.kf.m')===240,'si no te alcanza para el boleto, te lo invitan');
  {const x=E('snapshot()');ok(!!x.data.viaje.v.A2&&!!x.data.calle,'el viaje y las misiones van en el respaldo');E('S.viaje={v:{},r:{}}');E('window.__x='+JSON.stringify({data:{viaje:x.data.viaje}}));const z=E('(function(){try{mergeRemote(Object.assign(snapshot(),{data:Object.assign(snapshot().data,__x.data)}));return !!S.viaje.v.A2&&!!S.viaje.r.demlik}catch(e){return String(e)}})()');ok(z===true,'y regresan del otro aparato '+z)}
  E('HCALLE.close()');ok(!M(),'el mapa se cierra');E('S.prog.tr='+antes+';S.cert.tr={};S.viaje=null');E('H54.open()');await sl(150);
  ok(E('HCALLE.datos().L.slice(0,6).every(function(u){return u.luz===0||u.luz===1})'),'las ventanas se prenden al repasar: '+E('HCALLE.datos().L.slice(0,6).map(function(u){return u.luz}).join(" ")'));
  ok(E('srs("tr").su.due')>=n0+864e5*.4,'  y lo que no tocaba no se movió de más');ok(E('JSON.stringify(prog("tr"))')===antes,'el avance de las unidades queda igual');
  /* mapa de antes y regreso */
  clic(T().querySelector('[data-c=mas]'));clic(T().querySelector('[data-c=antes]'));await sl(300);ok(!!host().querySelector('.nm-path')&&!sh(),'vuelve el mapa de antes');
  E('render()');await sl(300);ok(!!D.querySelector('[data-e96=calle]'),'  con botón para regresar a la calle');clic(D.querySelector('[data-e96=calle]'));await sl(200);ok(!!sh(),'  y la calle regresa');
  /* seguir la lección desde la calle */
  E('H54.open()');await sl(200);clic(T().querySelector('.pie .big'));await sl(400);ok(!T(),'el botón fijo cierra la calle');ok(E('!!lesson&&lesson.u===6')||!!D.querySelector('.e23-ov'),'  y abre la unidad 7');
  E('lesson=null;tab="path";document.querySelectorAll(".e23-ov").forEach(function(n){n.remove()});S.cur={};S.lang="ar";render()');await sl(2500);E('render()');await sl(400);ok(!sh()&&!!host().querySelector('.nm-path'),'árabe sin 3D conserva su mapa');ok(!D.querySelector('[data-e96]'),'  sin botón de calle');
 }catch(e){if(e)out.push('FAIL EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
