/* Harf · 3d/ankara.js · Ankara (B2): la capital en redondo. Al centro la plaza del Disco del Sol con su glorieta; alrededor, dos filas en curva; el metro da la vuelta por la orilla y arriba quedan el castillo, el mausoleo y Atakule.
   Todo viene de ankara.bin: los doce edificios traen su propio interior (herramientas/taller/ankara.py). */
import {suelo,terraza,siembra,paseo} from './comun.js';
const G=Math.PI/180,Y0=.05,Y1=.95,Y2=1.75,PZ=2.7,DZ=-1.25,RD=7.75,ZM=.7;   /* PZ: centro de la plaza · DZ, RD: centro y radio del disco */
/* [x, z, alto, giro, fila] · 1-5 alrededor de la plaza, 6-12 la avenida de arriba, de regreso */
const arco=(n,r,paso,y,f,iv,k)=>Array.from({length:n},(_,i)=>{const a=((iv?n-1-i:i)-(n-1)/2)*paso;return [r*Math.sin(a*G),PZ-r*Math.cos(a*G),y,-a*k,f]});
const U=[...arco(5,4.15,31.5,Y0,0,false,.72),...arco(7,7.0,18.6,Y1,1,true,.72)];
const CAS=[.1,-7.15],KUL=[-3.75,-6.75],ANI=[4.1,-6.35];
export const PARADAS=[['Kızılay',0],['Ulus',1]];
export const mar=null,gaviotas=[0,8.2,-4,0,7.4,-1.5],petalos=[-6,6,-7,5.5],arriba=true,examen=V=>V(CAS[0],Y2+2.5,CAS[1]+.3);
export const piezas=Array.from({length:12},()=>[0,0,0,0]);   /* aquí no hay locales prestados: cada edificio trae su propio interior */
export const lugares={1:['club',2.55,1],2:['labo',1.35],3:['dedektif',2.55,2],4:['museo',1.45],5:['doviz',2.55,0],6:['sigorta',2.55,2],7:['recicla',1.25],8:['noter',2.55,1],9:['cine',1.55],10:['gym',1.2],11:['postane',2.55,0],12:['meclis',1.25]};
export const gente={1:[['kemal',.42,-.22,-25]],2:[['defne',-.02,-.02,20]],3:[['mert',.52,-.30,-20]],4:[['kemal',-.20,.10,15],['selin',.18,.14,-20]],5:[['ayse',.30,-.30,170]],6:[['joven',.34,-.26,-10]],7:[['joven',-.06,.16,20]],8:[['selin',.10,-.28,15]],9:[['ayse',.12,.02,10],['mert',.40,.10,-15]],10:[['elif_',-.46,.02,15],['boti',.50,.20,-30]],11:[['tendera',.02,-.30,10]],12:[['zeynep',-.62,-.36,20],['baba',.30,-.42,-10]]};
export const puestos=()=>({});
const pie=(u,d=.36)=>{const [x,z,y,g]=U[u-1];return [x+Math.sin(g*G)*d,z+Math.cos(g*G)*d,y]};
export function traza({V,camino}){const v=(x,z,y)=>V(x,y,z),f=u=>v(...pie(u)),P=[v(-4.7,3.2,Y0)];
  for(let u=1;u<=5;u++)P.push(f(u));P.push(v(4.9,2.6,Y0),v(5.55,2.35,Y0),v(6.35,1.5,Y0),v(6.75,.35,Y1),v(6.55,-.35,Y1));
  for(let u=6;u<=12;u++)P.push(f(u));P.push(v(-6.6,-.2,Y1));
  return {N:12,lugar:u=>{const [x,z,y,g,r]=U[u-1];return [x,-z,y,r,g*G]},...camino(P,U.map((_,i)=>f(i+1)))}}
export function vistas(V){const L=[V(-7.75,-.7,1.2),V(7.75,-.7,1.2),V(0,-.7,6.4),V(KUL[0],Y2+3.9,KUL[1]),V(CAS[0],Y2+2.4,CAS[1])];return {todo:{pts:L,yaw:9,pit:40},chica:{pts:L,yaw:7,pit:40},giro:[-46,46],alto:[10,60],caja:[-6,6,-.4,8,-8.5,6.2],sube:[0,1.2,-1.6],cerca:.5}}
export function monta(K){const {THREE,V,esc,uT,ED,modelo,mi,placa,quieto,op,ciu,encuadra,SU}=K;
  ED.forEach(e=>{if(!e)return;e.inv=e.r===1;e.vy=e.r?-6:6;e.vp=e.r?20:16});
  /* ---- suelos: losas claras, asfalto con sus rayas, pasto y la vía del metro ---- */
  const aro=(r,r2,x=0,z=0,a=0,b=360,n=72)=>{const q=[],m=Math.max(2,Math.round(n*(b-a)/360));for(let i=0;i<=(b-a<360?m:m-1);i++){const t=(a+(b-a)*i/m)*G;q.push([x+r*Math.sin(t),z+r*Math.cos(t)])}if(r2)for(let i=m;i>=0;i--){const t=(a+(b-a)*i/m)*G;q.push([x+r2*Math.sin(t),z+r2*Math.cos(t)])}return q};
  const canto=`if(vA.x>.5){float id2=0.;g=losa(vec2(vA.z,vW.y),vec2(.42,.16),.5,.008,id2);c=mix(li(vec3(214.,206.,190.)),li(vec3(186.,178.,164.)),id2)*(.72+.12*rn(vec2(vA.z*2.,vW.y*3.)))*(1.-.38*g);c=mix(c,li(vec3(240.,236.,226.))*.92,step(vA.y,.07));c*=mix(.6,1.,smoothstep(-.42,.10,vW.y));if(vW.y<-.42)c=madera();}`;
  const piso=(r0,r1,extra)=>suelo(K,`void main(){float id=0.,g=0.;vec3 c;${canto}else{float R=length(vW.xz-vec2(0.,${PZ.toFixed(2)})),A=atan(vW.x,vW.z-${PZ.toFixed(2)});g=losa(vec2(A*R,R),vec2(.30,.19),.5,.006,id);c=mix(li(vec3(232.,226.,212.)),li(vec3(212.,204.,188.)),id)*(.84+.10*rn(vW.xz*1.6))*(1.-.28*g);
    float w=fwidth(R)*1.2,k=smoothstep(${r0.toFixed(2)}-w,${r0.toFixed(2)}+w,R)*(1.-smoothstep(${r1.toFixed(2)}-w,${r1.toFixed(2)}+w,R));vec3 as=li(vec3(104.,110.,118.))*(.80+.16*rn(vW.xz*7.)+.08*rn(vW.xz*30.));float mid=(${r0.toFixed(2)}+${r1.toFixed(2)})*.5,ln=(1.-smoothstep(.012,.012+w,abs(R-mid)))*step(.45,fract(A*R*1.6));as=mix(as,vec3(.88),ln*.85);float bo=1.-smoothstep(.03,.03+w,min(abs(R-${r0.toFixed(2)}),abs(R-${r1.toFixed(2)})));c=mix(c,as,k);c=mix(c,vec3(.78,.76,.70),bo*.7);${extra||''}}gl_FragColor=vec4(c*tinte*nb(),1.);`);
  const D='('+DZ.toFixed(2)+')',pasto=`float pz=smoothstep(.50,.62,rn(vW.xz*.55+8.));vec3 ve=mix(li(vec3(146.,184.,104.)),li(vec3(112.,156.,82.)),rn(vW.xz*2.4))*(.80+.18*rn(vW.xz*18.));`;
  const via=`float Q=length(vW.xz-vec2(0.,${D})),w2=fwidth(Q);float ba=smoothstep(6.86,6.86+w2*2.,Q)*(1.-smoothstep(7.52-w2*2.,7.52,Q))*step(${(ZM).toFixed(2)},vW.z);float B=atan(vW.x,vW.z-${D})*7.2;vec3 gr=li(vec3(150.,140.,128.))*(.66+.34*rn(vW.xz*26.));gr=mix(gr,li(vec3(120.,84.,58.)),step(.55,fract(B*5.))*step(abs(Q-7.19),.24)*.9);gr=mix(gr,vec3(.80,.82,.84),1.-smoothstep(.014,.014+w2,abs(abs(Q-7.19)-.13)));c=mix(c,gr,ba);`;
  terraza(K,aro(RD,0,0,DZ),Y0,-.75,piso(1.55,2.55,via));
  /* la avenida de arriba: media luna, con el pasto del cerro atrás */
  {const L=aro(5.72,0,0,PZ,118,242),F=[];for(const [x,z] of L)F.push([x,z]);const b=aro(RD-.02,0,0,DZ,0,360,120).filter(([x,z])=>z<-.42||Math.abs(x)>6.9&&z<.35).sort((p,q)=>Math.atan2(p[0],p[1]-DZ)-Math.atan2(q[0],q[1]-DZ));
    const bi=b.filter(p=>p[0]>=0).sort((p,q)=>q[1]-p[1]),bj=b.filter(p=>p[0]<0).sort((p,q)=>p[1]-q[1]);terraza(K,[...L.slice().reverse(),...bi,...bj],Y1,Y0-.02,piso(5.86,6.36,pasto+`c=mix(c,ve,smoothstep(8.05,8.20,R));`))}
  {const cer2=suelo(K,`void main(){float id=0.,g=0.;vec3 c;${canto}else{${pasto}c=mix(ve,li(vec3(206.,186.,146.))*(.84+.12*rn(vW.xz*9.)),pz*.75);}gl_FragColor=vec4(c*tinte*nb(),1.);`),e=aro(RD-.03,0,0,DZ,122,238,90),f=[[-5.6,-5.15],[-3.4,-5.62],[-1.6,-5.78],[0,-5.82],[1.6,-5.78],[3.2,-5.40],[5.6,-4.9]];terraza(K,[...f,...e.filter(p=>p[1]<-5.2)],Y2,Y1,cer2)}
  const alto=(x,z)=>{const r=Math.hypot(x,z-PZ);return z<-5.6?Y2:r>5.72&&z<.2?Y1:Y0},S=siembra(K,alto),{pon}=S;
  /* escalinatas de la plaza a la avenida */
  for(const s of [1,-1]){const n=6,m=new THREE.InstancedMesh(new THREE.BoxGeometry(.95,1,.22),new THREE.MeshLambertMaterial({color:0xe2d9c4}),n),M=new THREE.Matrix4();for(let i=0;i<n;i++){const h=.15*(i+1);m.setMatrixAt(i,M.makeScale(1,h,1).setPosition(s*6.55,Y0+h/2,1.5-i*.2))}m.frustumCulled=false;esc.add(m)}
  pon('disco',[[0,PZ,0,1.02]]);pon('castillo',[[CAS[0],CAS[1],0,1.0,Y2-.02]],0,1);pon('kule',[[KUL[0],KUL[1],0,.92,Y2-.02]],.5,1);pon('anit',[[ANI[0],ANI[1],-.42,.80,Y2-.02]],0,1);
  pon('casa1',[[-2.1,-7.9,.3,.8,Y2]],0,1);
  pon('entrada',[[-3.35,3.55,.5,.85],[3.45,3.5,-.5,.85]],0,1);
  pon('seto',Array.from({length:8},(_,i)=>{const a=(i*45+22.5)*G;return [1.34*Math.sin(a),PZ+1.34*Math.cos(a),a,.78]}),0,1);
  pon('farol',Array.from({length:7},(_,i)=>{const a=(180+(i-3)*31.5+0)*G;return [2.85*Math.sin(a+.27*(i<3?1:i>3?-1:0)),PZ+2.85*Math.cos(a+.27*(i<3?1:i>3?-1:0)),0,.9]}).filter((_,i)=>i!==3).concat([[-5.0,-2.0,0,.85],[5.0,-2.0,0,.85],[-1.0,-3.2,0,.85],[1.0,-3.2,0,.85]]),.07);
  pon('pino',[[-6.9,-1.9,0,.95],[6.9,-1.9,1,.95],[-5.6,-5.4,1,1],[5.75,-5.0,2,1],[-1.75,-6.35,0,.8],[2.1,-6.5,1,.85],[-5.0,-6.4,2,.9],[2.7,-7.7,2,.9]],.3);
  pon('cipres',[[3.0,-5.75,0,.8],[5.25,-6.05,0,.75],[-2.75,-5.95,0,.85]],.2);
  pon('arbusto',[[-5.35,1.6,0,1],[5.35,1.3,1,1],[-4.2,3.2,0,1.1],[4.2,3.2,1,1.1],[-2.0,-2.55,0,1],[2.0,-2.55,1,1]],.22);
  pon('banca',[[-1.6,5.35,Math.PI,1],[1.6,5.35,Math.PI,1]],.2);pon('mesa1',[[-3.0,4.55,.4,1]],.28);pon('mesa2',[[3.0,4.55,1.4,1]],.28);pon('bici',[[-2.45,5.0,.8,.9]],.15);
  S.sombras();
  /* ---- lo que da vueltas: taxis y coches en la glorieta, el autobús arriba y el metro por la orilla ---- */
  const nu=(k,s)=>{const m=new THREE.Mesh(modelo(k),mi);m.scale.setScalar(s);esc.add(m);return m};
  const CO=[['taxi',1.0,2.30,.34,0],['coche',.95,1.80,-.40,1.4],['coche2',.95,2.30,.34,2.6],['taxi',1.0,1.80,-.40,4.2],['autobus',.80,2.30,.34,4.6]].map(([k,s,r,v,f])=>({m:nu(k,s),r,v,f})),
    BU=[['autobus',.72,6.0,.05,.2],['coche',.85,6.24,-.06,1.7]].map(([k,s,r,v,f])=>({m:nu(k,s),r,v,f})),ME={m:nu('metro',.86),x:0};
  const pone=(m,r,a,y,cz,dir)=>{m.position.set(r*Math.sin(a),y,cz+r*Math.cos(a));m.rotation.y=a+(dir<0?Math.PI:0)};
  const pf=T=>{CO.forEach(o=>pone(o.m,o.r,o.f+T*o.v,Y0+.005,PZ,o.v));
    BU.forEach(o=>{const s=Math.sin(o.f+T*o.v*3),a=Math.PI+s*.80,d=Math.cos(o.f+T*o.v*3)*o.v;pone(o.m,o.r,a,Y1+.005,PZ,d);const e=K.modo()==='uno'&&ED[K.foco()];o.m.visible=!(e&&e.r===1)});
    const c=T*.16,s=Math.sin(c),p=Math.sign(s)*Math.min(1,Math.abs(s)*1.25);ME.a=p*1.02;pone(ME.m,7.19,ME.a,Y0+.01,DZ,1);ME.x=Math.sin(ME.a)*7.19;
    const e=K.modo()==='uno'&&ED[K.foco()];CO.forEach(o=>{o.m.visible=!(e&&e.r===0&&Math.hypot(o.m.position.x-e.x,o.m.position.z-e.z)<1.9)})};pf(0);
  placa('ANKARA  B2',2.0,.19,'#C8901F','#3A2408',0,-.55,DZ+RD+.012);
  const PA=paseo(K,{an:6.2,pit:p=>p.y>.6?22:16,sube:1.35,giro:-8,sigue(){},tren:()=>({p:V(ME.x*.62,1.5,2.2),yaw:ME.a*26,pit:17,an:8.6})});ciu.tira=PARADAS;
  const todo=()=>encuadra([V(-6,0,3),V(6,0,3),V(-6,2.6,-4.5),V(6,2.6,-4.5)],6,30,K.zona(),1),lim2=(SU[5]+SU[6])/2;
  ciu.hacer=id=>{if(id==='tren'){PA.tren=PA.tren?0:1;PA.v=0;return PA.tren?'tren':'paseo'}if(id==='sube'){const ar=PA.s>lim2;PA.tren=0;PA.v=0;K.esperar(todo(),1.6);PA.s=ar?SU[5]:SU[6];op.suena?.('metal');return 'paseo'}};ciu.arribaE=()=>PA.s>lim2;
  ciu.entre=(a,b)=>{const x=ED[a],y=ED[b];return quieto||!x||!y||x.r===y.r?null:todo()};ciu.durEntre=1.3;
  ciu.toca=pr=>{pr({torre:1},{x:CAS[0],y:Y2,z:CAS[1],cg:1,sg:0},[-1.9,1.5,0,2.3,-1,1]);pr({barco:1},{x:ME.m.position.x,y:Y0,z:ME.m.position.z,cg:Math.cos(ME.a),sg:Math.sin(ME.a)},[-1.1,1.1,0,.5,-.25,.25])};
  /* desde la avenida de arriba se quita lo que quede enfrente */
  let ta=-1;const tapa=()=>{const v=K.modo()==='uno'?K.foco():0;if(v===ta)return;ta=v;const e=v&&ED[v];ED.forEach(o=>{if(!o)return;const dx=e?o.x-e.x:0,dz=e?o.z-e.z:0,a=e?e.g+e.vy*G:0,f=dx*Math.sin(a)+dz*Math.cos(a),t=e&&o!==e&&f>.6&&Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<2.3?.0001:1;for(const q of [o.c,o.L,o.F,o.T])q.G.scale.setScalar(t);K.gente.forEach(d=>{if(d.u===o.u)d.G.scale.setScalar(t)})})};
  ciu.humo=(t,h,o)=>o.set(0,-60,0);ciu.paso=(dt,T)=>{S.libre();tapa();pf(T)}}
