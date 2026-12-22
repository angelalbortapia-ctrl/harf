// sonidos: los dos lados de cada par suenan con la misma voz; sin voz del idioma no se pregunta un par sin grabar; İstanbul lleva la fuerza en «tán»
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);const path=require('path');
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',profile:{name:'P',av:2},comp48:1,at62:1,prog:{tr:{}},xp:50,mode:'normal',streak:3})});const W=b.dom.window;
/* voz de cada paquete grabado, medida por el tono: 1 = grave (≈100 Hz), 2 = aguda (≈170 Hz) */
const VOZ=k=>!k?0:/^(g|p|m\d+)$/.test(String(k[0]))?2:1;
W.fetch=async u=>{const f=path.join(process.argv[2],String(u).replace(/^https:\/\/example\.org\/harf\//,'').split('?')[0]);if(!fs.existsSync(f))throw new Error('nofetch');return {ok:true,status:200,json:async()=>W.JSON.parse(fs.readFileSync(f,'utf8')),text:async()=>fs.readFileSync(f,'utf8')}};
setTimeout(async()=>{const E=c=>W.eval(c),out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m),sl=ms=>new Promise(r=>setTimeout(r,ms));
 const hit=t=>JSON.parse(E('JSON.stringify(audHit("tr",'+JSON.stringify(t)+')||null)'));
 try{
  E('S.lang="tr"');await E('HCL.load("tr")');E('render()');await sl(1500);
  const voces=l=>{W.speechSynthesis.getVoices=()=>l.map(x=>({lang:x,name:x}))};
  const pares=()=>JSON.parse(E('JSON.stringify([0,1,2].reduce(function(o,p){buildLesson(0,p).steps.forEach(function(s){if(s.k==="g2ab")o.push(s.pair||[s.say])});return o},[]))'));
  voces(['es-MX','tr-TR']);const P=pares();const mal=P.filter(x=>x.length>1&&hit(x[0])&&hit(x[1])&&VOZ(hit(x[0]))!==VOZ(hit(x[1])));ok(P.length>=26&&!mal.length,'clase de sonidos: '+P.length+' preguntas, pares con dos voces: '+(mal.map(x=>x.join('/')).join(' ')||'ninguno'));
  const mez=P.filter(x=>x.length>1&&!hit(x[0])!==!hit(x[1]));let mm=[];
  for(const [a,c] of mez){E('tab="path";lesson=buildLesson(0,1);S.cur.tr=lesson;lesson.steps=[lesson.steps[0],{k:"g2ab",ph:"solo",opts:[{t:'+JSON.stringify(a)+',m:""},{t:'+JSON.stringify(c)+',m:""}],ord:[0,1],a:0,say:'+JSON.stringify(a)+',hl:[],pair:'+JSON.stringify([a,c])+'},{k:"wrap"}];lesson.i=1;lesson.ans=null;render()');await sl(40);if(hit(a)||hit(c))mm.push(a+'/'+c)}
  ok(!mm.length,'si solo una está grabada, las dos van con la voz del celular ('+mez.length+' pares) '+mm.join(' '));
  E('lesson=null;render()');await sl(40);ok(!!hit('dağ'),'al salir, la palabra grabada vuelve a sonar grabada');
  voces(['es-MX','en-US']);const Q=pares().filter(x=>x.some(t=>!hit(t)));ok(!Q.length,'sin voz turca en el aparato no se preguntan palabras mudas '+Q.map(x=>x.join('/')).join(' '));
  const M=JSON.parse(E('JSON.stringify(H42.MP.tr.map(function(p){return [p[1][0],p[2][0]]}))')).filter(x=>VOZ(hit(x[0]))!==VOZ(hit(x[1])));ok(!M.length,'Entrena el oído en turco: pares con dos voces: '+(M.map(x=>x.join('/')).join(' ')||'ninguno'));
  const ro=JSON.parse(E('JSON.stringify(HARF.tr.units.reduce(function(o,u){(u.v||[]).concat(u.s||[],((u.d&&u.d.l)||[]).map(function(d){return [d[1],d[2]]})).forEach(function(w){if(/İstanbul(?!lu)/.test(w[0])&&w[1]&&!/is-t[áa]n-b[uú]l-?kart/.test(w[1])&&!/is-tán/.test(w[1]))o.push(w[0]+" = "+w[1])});return o},[]))'));ok(!ro.length,'İstanbul se lee is-tán-bul en todo el curso '+ro.join(' · '));
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));console.log('errs '+JSON.stringify((b.errs||[]).filter(x=>!/HTMLMediaElement|getContext/.test(x))));process.exit(0)},6000);
