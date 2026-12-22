// celular nuevo: al traer tu avance con el código llegan completos los errores por repasar, las fechas, los cuentos, los logros, los protectores y la ropa; y de ahí a un tercero no se pierde ninguna unidad
const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const abre=st=>lazyLoad(process.argv[2],{'harf-v2':JSON.stringify(Object.assign({onboarded:true,lang:'tr',profile:{name:'P',av:2},comp48:1,at62:1},st||{}))}).dom.window;
const out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m),sl=ms=>new Promise(r=>setTimeout(r,ms));process.on('unhandledRejection',()=>{});
const at=Date.now()-3*864e5,ayer=new Date(Date.now()-864e5).toISOString().slice(0,10);
(async()=>{try{
 const A=abre({xp:900,streak:12,last:ayer});await sl(4000);const EA=c=>A.eval(c);await EA('HCL.load("tr")');await sl(600);
 EA('S.prog.tr={};for(let i=0;i<6;i++)S.prog.tr[i]={done:true,best:.9,parts:[true,true,true],at:'+at+',missed:[["su","agua"]]};S.storyDone={tr:{c1:1,c2:1}};S.ach58={l1:"2026-12-01"};S.frz=2;S.frz70=1;S.eq48=["bufanda"];save()');
 const a=EA('JSON.stringify(snapshot())');A.close();
 const B=abre();await sl(4000);const EB=c=>B.eval(c);await EB('HCL.load("tr")');await sl(600);EB('mergeRemote('+a+')');
 const p=JSON.parse(EB('JSON.stringify(S.prog.tr)'));
 ok(Object.keys(p).length===6&&Object.values(p).every(x=>x.done&&x.at===at),'las 6 unidades llegan con su fecha');
 ok(Object.values(p).every(x=>x.missed&&x.missed.length===1),'llegan los errores por repasar');
 ok(EB('Object.keys((S.storyDone||{}).tr||{}).length')===2,'llegan los cuentos leídos');ok(EB('(S.ach58||{}).l1')==='2026-12-01','llegan los logros');
 ok(EB('S.frz')===2,'llegan los protectores de racha');ok(EB('(S.eq48||[]).join()')==='bufanda','llega la ropa de la mascota');
 EB('S.frz=1;S.prog.tr[2].at='+(at+5000)+';S.prog.tr[2].missed=[]');EB('mergeRemote('+a+')');
 ok(EB('S.frz')===1,'un protector ya gastado no regresa al volver a conectar');ok(EB('S.prog.tr[2].missed.length')===0,'los errores ya corregidos no regresan');
 const b=EB('JSON.stringify(snapshot())');B.close();
 const C=abre();await sl(4000);const EC=c=>C.eval(c);await EC('HCL.load("tr")');await sl(600);EC('mergeRemote('+b+')');
 ok(EC('Object.keys(S.prog.tr).filter(k=>S.prog.tr[k].done).length')===6,'en el tercer celular siguen las 6 unidades');
 EC('mergeRemote({app:"harf",updatedAt:Date.now(),curV:9,data:{prog:{tr:{0:"x",3:null}},mas:{cuentos:{tr:3,xx:{a:1}},logros:[],prot:"9",ropa:[1,"gorro"]}}})');ok(EC('S.prog.tr[3].done')===true&&EC('(S.eq48||[]).join()')==='bufanda','un respaldo dañado no rompe nada');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,600))}
 console.log(out.join('\n'));process.exit(0)})();
