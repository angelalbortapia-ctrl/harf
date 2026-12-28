// v383 · la calle de árabe (El Cairo): 21 locales, tres pisos con nombre, misiones completas, avance propio y respaldo
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const at=Date.now()-2*3600e3,prog={};for(let i=0;i<6;i++)prog[i]={done:true,best:1,parts:[true,true,true],at};
const st={onboarded:true,lang:'ar',mascot:'pamuk',profile:{name:'P',av:3},comp48:1,place48:{ar:'no',tr:'no'},prog:{tr:{},ar:prog},xp:50,mode:'normal',streak:3,calle:{2:{n:1,t:5}},srs:{tr:{},ar:{}}};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify(st)});const W=b.dom.window;
W.Image=function(){const i={};Object.defineProperty(i,'src',{set(){setTimeout(()=>{i.onload&&i.onload()},5)}});return i};
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);const sl=ms=>new Promise(r=>setTimeout(r,ms));
 const D=W.document,clic=el=>el.dispatchEvent(new W.MouseEvent('click',{bubbles:true,composed:true,cancelable:true})),R=()=>[...D.body.children].map(x=>x.shadowRoot).filter(Boolean).find(x=>x.querySelector('.den'));
 try{await E('HCL.load("ar")');W.eval('S.lang="ar";S.prog.ar='+JSON.stringify(prog));E('lesson=null;tab="path";render()');await sl(1500);if(!E('window.HCALLE'))throw new Error('no cargó la calle');await E('HCALLE.lista()');
  ok(E('HCALLE._l()')==='ar'&&E('HCALLE.datos().N[0].u.length')===21,'la calle A1 de árabe tiene 21 locales');
  ok(E('HMIS_AR.length')===21&&E('HMIS_AR.every(function(m){return m.p.length===3&&m.r.length>=5&&!!m.t&&!!m.ic&&!!m.s})'),'21 misiones de cinco rondas y pisos con nombre');
  const falta=JSON.parse(E('(function(){var f=[];HMIS_AR.forEach(function(m){m.r.concat([{ic:m.ic}]).forEach(function(r){[].concat(r.ic||[],"ecr".indexOf(r.k||"-")>=0?r.o:[]).forEach(function(o){o.split("|")[0].split("+").forEach(function(z){f.push(z.split(":")[0])})})})});return JSON.stringify(f)})()')).filter(z=>!fs.existsSync(process.argv[2]+'/img/loc/'+z+'.webp'));ok(!falta.length,'dibujos, faltan '+falta.join());
  /* en cada ronda la buena existe y no se repite */
  ok(E('HMIS_AR.every(function(m){return m.r.every(function(r){return r.k!=="e"||new Set(r.o).size===r.o.length&&r.a>=0&&r.a<r.o.length})})'),'opciones sin repetir y con respuesta');
  for(let u=0;u<21;u++){E('HCALLE.mision('+u+')');let k=0,mala=0;while(R()&&!R().querySelector('.fin')&&k++<12){if(E('HCALLE._bien()')!==true)mala++;const sg=R().querySelector('[data-r=sig]');if(!sg)break;clic(sg)}const f=R()&&R().querySelector('.fin h2');if(mala||!f||!/cumplida/.test(f.textContent))ok(false,'misión '+(u+1)+' no termina bien');R()&&clic(R().querySelector('[data-r=fuera]'));await sl(5)}
  ok(E('Object.keys(S.calleAr).filter(function(i){return S.calleAr[i].mis}).length')===21,'las 21 dan su estrella en el avance de árabe');ok(E('JSON.stringify(S.calle)')==='{"2":{"n":1,"t":5}}','  y no tocan el de turco');
  /* repaso de un piso */
  E('HCALLE.entra(5,1)');await sl(50);ok(!!R()&&!!R().querySelector('.op button'),'se repasa un piso');R()&&clic(R().querySelector('[data-r=x]'));await sl(20);
  /* respaldo entre aparatos */
  const x=E('snapshot()');ok(!!x.data.calleAr&&!!x.data.calle,'las dos calles van en el respaldo');
  /* cada foto de fondo existe */
  ok([...Array(21).keys()].every(i=>fs.existsSync(process.argv[2]+'/img/esc/ar-'+i+'.webp')),'21 fotos de local para las lecciones');
 }catch(e){if(e)out.push('FAIL EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
