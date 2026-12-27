/* Harf · 3d/estambul.js · Estambul (A1) son dos orillas: Eminönü al frente, el Cuerno de Oro en medio con el puente de Gálata y los vapores, y Karaköy subiendo en terrazas hasta la torre, con la escalera Kamondo y el Tünel.
   Modelos: estambul.bin (herramientas/taller/lugares.py). Los locales, el tranvía, el vapor y la torre son los horneados de a2.bin. */
import {suelo,terraza,siembra,paseo} from './comun.js';
const G=Math.PI/180,EG=27.8*G,EC=Math.cos(EG),ES=-Math.sin(EG),Y0=.05,Y2=1.75,Y3=3.45,NIV=-.32;
/* Eminönü en diagonal; k = pasos a lo largo, d = hacia la calle */
const EM=(k,d)=>[-4.55+k*1.56*EC-d*ES,7.45+k*1.56*ES+d*EC];
const U=[...[0,1,2,3,4,5,6].map(k=>[...EM(k,0),Y0,27.8,0]),[3.95,-4.25,Y0,-7,1],[2.38,-4.12,Y0,-4,1],[.82,-4.05,Y0,-1.5,1],[-2.02,-4.05,Y0,3,1],[-3.58,-4.17,Y0,6,1],[-3.35,-7.0,Y2,5,2],[-1.80,-6.9,Y2,2,2],[.82,-6.9,Y2,-2,2],[2.38,-7.0,Y2,-5,2],[3.55,-9.75,Y3,-8,3],[1.95,-9.55,Y3,-5,3],[-.58,-9.55,Y3,0,3]];
const TO=[-3.35,-11.1],BX=5.45;
export const PARADAS=[['Eminönü',0],['Karaköy',1]];
export const mar=(x,y,z,o)=>{o.set(x-1.4,y,z-1.2);return 0},marX=[-3,.6],gaviotas=[-1,6.5,-3,-2,1.3,1.5],petalos=[-6,6,-11,8],arriba=false,examen=V=>V(TO[0],Y3+1.6,TO[1]+.6);
export const lugares={4:['bazar',1.4],5:['sofra',1.0],7:['plaza',1.15],13:['ev',2.4],14:['lluvia',1.85],16:['parque',1.35],17:['bomberos',2.0],18:['pazar',1.1],19:['tunel',1.6]};
/* quién está en cada lugar: [figura, x, z, giro] */
export const gente={4:[['kemal',.12,.10,15],['mert',-.62,.22,30]],5:[['ayse',-.52,-.25,40],['joven',.60,-.05,-30]],7:[['defne',-.30,.20,20],['baba',.30,.05,-15]],13:[['selin',.02,.05,10]],14:[['elif_',-.42,-.05,20]],16:[['zeynep',.18,-.35,-10]],17:[['joven',.12,.12,10]],18:[['tendera',.42,-.08,-10],['mert',-.36,-.22,10]],19:[['boti',-.40,.18,20],['ayse',.32,.22,-15]]};
export const piezas=Array.from({length:19},(_,i)=>[i+1,i+1,0,0,0]);
export const puestos=()=>({});
export function traza({V,camino}){const v=(x,z,y)=>V(x,y,z),P=[],f=(u,d=.31)=>{const [x,z,y,g]=U[u-1];return v(x+Math.sin(g*G)*d,z+Math.cos(g*G)*d,y)};
  P.push(v(...EM(-.7,.31),Y0));for(let u=1;u<=7;u++)P.push(f(u));P.push(v(...EM(6.75,.30),Y0),v(BX,2.6,Y0),v(BX,1.9,.09),v(BX,-2.6,.09),v(BX-.15,-3.2,Y0));for(let u=8;u<=12;u++)P.push(f(u));P.push(v(-4.55,-3.95,Y0),v(-5.15,-4.0,Y0));
  /* escalera Kamondo */P.push(v(-5.75,-4.55,.62),v(-5.2,-5.05,1.05),v(-5.2,-5.95,Y2),v(-4.6,-6.45,Y2));for(let u=13;u<=16;u++)P.push(f(u));P.push(v(3.6,-6.75,Y2),v(5.05,-6.75,Y2),v(5.05,-7.1,Y2),v(5.05,-8.55,Y3),v(4.7,-9.2,Y3));for(let u=17;u<=19;u++)P.push(f(u));P.push(v(-2.0,-9.4,Y3),v(-3.0,-9.7,Y3));
  return {N:19,lugar:u=>{const [x,z,y,g,r]=U[u-1];return [x,-z,y,r,g*G]},...camino(P,U.map((_,i)=>f(i+1)))}}
export function vistas(V){const L=[V(-6.2,-.9,9.6),V(6.2,-.9,7.4),V(-6.2,3.2,-12),V(6.2,4.6,-12),V(TO[0],Y3+5.1,TO[1])];return {todo:{pts:L,yaw:12,pit:35},chica:{pts:L,yaw:9,pit:33},giro:[-46,56],alto:[10,58],caja:[-5.5,5.5,-.4,8,-12,8],sube:[0,.9,-2.4],cerca:.5}}
export function monta(K){const {THREE,V,esc,cam,lim,sua,uT,pieza,P,FIJO,ED,modelo,varios,mi,sombra,placa,quieto,op,ciu,encuadra,en,az,SU}=K,q=V(0,0,0);
  ED.forEach(e=>{if(!e)return;e.inv=e.r===1||e.r===3;e.vy=e.r===0?-10:-7;e.vp=e.lug?(e.r?22:19):e.r?19:15});
  /* ---- suelos ---- */
  const adoquin=(c1,c2)=>suelo(K,`uniform vec3 x;void main(){float id=0.,g;vec3 c;if(vA.x>.5){/* muro de contención */g=losa(vec2(vA.z,vW.y),vec2(.34,.14),.5,.009,id);c=mix(li(vec3(204.,190.,164.)),li(vec3(176.,158.,130.)),id)*(.66+.14*rn(vec2(vA.z*2.,vW.y*3.)))*(1.-.42*g);c=mix(c,li(vec3(214.,202.,178.))*.9,step(vA.y,.075));c*=mix(.55,1.,smoothstep(-.42,.10,vW.y));if(vW.y<-.62)c=madera();float h=rn(vec2(vA.z*1.7,vW.y*1.6));c=mix(c,li(vec3(86.,128.,62.))*(.62+.5*rn(vec2(vA.z*22.,vW.y*22.))),step(.5,vA.y)*smoothstep(.0,.08,h-.72+.2*(rn(vec2(vA.z*11.,vW.y*11.))-.5)));}
else{vec2 p=vW.xz;p=vec2(p.x*${EC.toFixed(4)}+p.y*${ES.toFixed(4)},-p.x*${ES.toFixed(4)}+p.y*${EC.toFixed(4)})*step(2.,vW.z)+p*step(vW.z,2.);g=losa(p,vec2(.17,.105),.5,.006,id);c=mix(li(vec3(${c1})),li(vec3(${c2})),id)*(.80+.10*rn(p*1.6))*(1.-.42*g);}
gl_FragColor=vec4(c*tinte*nb(),1.);`);const mt=adoquin('198.,184.,160.','170.,156.,136.');delete mt.uniforms.x;
  const e=(k,d)=>EM(k,d);
  terraza(K,[e(-1.0,1.75),e(-1.15,.6),e(-1.0,-1.15),e(-.7,-1.42),e(5.7,-1.42),[4.35,2.05],[6.35,2.05],[6.35,4.6],e(6.6,1.78)],Y0,-.95,mt);
  terraza(K,[[-6.35,-2.5],[-1.6,-2.5],[-1.6,-2.25],[.3,-2.25],[.3,-2.5],[6.35,-2.5],[6.35,-12.6],[-6.35,-12.6]],Y0,-.95,mt);
  terraza(K,[[-4.75,-5.55],[6.35,-5.55],[6.35,-12.6],[-6.35,-12.6],[-6.35,-5.95],[-4.75,-5.95]],Y2,0,mt);
  terraza(K,[[-6.35,-8.25],[4.6,-8.25],[4.6,-8.55],[6.35,-8.55],[6.35,-12.6],[-6.35,-12.6]],Y3,1.6,mt);
  /* agua y base */
  const agua=suelo(K,`void main(){vec3 c;if(vA.x>.5){c=vW.y>-.62?mix(vec3(.004,.11,.14),vec3(.01,.19,.22),smoothstep(-.62,-.3,vW.y)):madera();}else c=mar(vW.xz,uT);gl_FragColor=vec4(c*tinte,1.);`);terraza(K,[[-6.4,9.75],[6.4,9.75],[6.4,-2.7],[-6.4,-2.7]],NIV,-.96,agua);
  terraza(K,[[-6.42,-2.6],[6.42,-2.6],[6.42,-12.65],[-6.42,-12.65]],-.6,-.97,agua);
  /* rieles del tranvía frente a Eminönü */
  {const L=[];for(let k=-.9;k<=6.5;k+=.64)L.push([...e(k,.98),EG,1.02,Y0+.004]);varios('rieles',L.map(([x,z,g,t,y])=>[x,y-.02,z,g,t]))}
  const altura=(x,z)=>z>-2.5?Y0:z>-5.55?Y0:z>-8.25?Y2:Y3,S=siembra(K,altura),{pon}=S;
  /* puente de Gálata, con sus pescadores */
  varios('puente',[0,1,2].map(i=>[BX,.09,1.17-i*1.6,Math.PI/2,1]));varios('pescan',[[BX-.56,.11,.9,-Math.PI/2,1],[BX-.56,.11,-1.1,-Math.PI/2,.95],[BX+.56,.11,-.2,Math.PI/2,1]]);
  /* escalera Kamondo y la de arriba */
  varios('kamondo',[[-5.2,Y0,-4.98,0,1],[5.05,Y2,-7.62,0,.98]]);
  /* Tünel: la vía sube de Karaköy a la estación */
  const TA=V(-.58,.10,-3.15),TB=V(-.58,Y3+.02,-8.35),dir=TB.clone().sub(TA),lar=dir.length(),inc=Math.atan2(dir.y,-dir.z);{const n=Math.round(lar/.98),m=new THREE.InstancedMesh(modelo('rieles'),mi,n),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Q2=new THREE.Quaternion();Q.setFromAxisAngle(V(1,0,0),inc).multiply(Q2.setFromAxisAngle(V(0,1,0),Math.PI/2));for(let i=0;i<n;i++)m.setMatrixAt(i,M.compose(TA.clone().addScaledVector(dir,(i+.5)/n),Q,V(lar/n*1.01,1,1)));m.frustumCulled=false;esc.add(m);
    /* pilares de la vía */const pg=new THREE.BoxGeometry(.42,1,.12),pm=new THREE.InstancedMesh(pg,mi.clone(),5);pm.material=new THREE.MeshLambertMaterial({color:0xcdbd9c});[[-3.9,Y0],[-4.5,Y0],[-5.1,Y0],[-6.5,Y2],[-7.4,Y2]].forEach(([z,y],i)=>{const h=TA.y+(TB.y-TA.y)*((z-TA.z)/(TB.z-TA.z))-y-.02;pm.setMatrixAt(i,M.compose(V(TA.x,y+h/2,z),Q.identity(),V(1,h,1)))});esc.add(pm)}
  const vag=new THREE.Mesh(modelo('funi'),mi),GV2=new THREE.Group();vag.rotation.y=Math.PI/2;vag.rotation.order='YXZ';GV2.add(vag);GV2.rotation.x=inc;esc.add(GV2);let fk=0,fv=0;const ponF=k=>{GV2.position.copy(TA).addScaledVector(dir,.04+.90*k);GV2.position.y+=.04};ponF(0);
  /* torre de Gálata */
  {const an=V(0,4.76,-8.53);['torre_0','torre_1','torre_2'].forEach(n=>{FIJO[n]=pieza(n,an,V(TO[0],Y3,TO[1]))})}
  /* lo demás */
  pon('mezquita',[[-3.0,4.35,EG*.55,1.12,Y0]],0,1);{terraza(K,[[-4.5,5.6],[-4.6,3.3],[-1.4,3.1],[-1.3,4.9]],Y0,-.95,mt)}
  pon('farol',[...[-.5,1.5,3.5,5.5].map(k=>[...e(k,1.42),EG,.95]),[4.72,-3.2,0,.95],[1.6,-2.95,0,.95],[-2.8,-2.95,0,.95],[3.2,-5.85,0,.85],[-2.55,-5.85,0,.85],[2.7,-8.55,0,.85],[-1.7,-8.55,0,.85]],.07);
  pon('banca',[...[.5,2.6,4.6].map(k=>[...e(k,1.45),EG+Math.PI,1]),[3.0,-2.85,Math.PI,1],[-3.6,-2.85,Math.PI,1],[1.4,-8.6,Math.PI,1]],.2);
  pon('mesa1',[[...e(5.1,.66+.0),.3,.92],[1.2,-3.1,.5,1]],.28);pon('mesa2',[[-2.3,-3.1,1.4,1]],.28);pon('bici',[[...e(3.1,1.36),EG,1],[4.4,-6.1,.2,1]],.12);
  pon('arbusto',[[-4.4,-7.4,0,1.2],[4.1,-7.6,0,1.3],[5.7,-6.2,1,1.2],[5.8,-9.4,2,1.3],[-5.7,-9.2,1,1.4],[-4.9,-12.0,0,1.5],[1.0,-12.0,2,1.5]],.25);pon('cipres',[[-5.6,-10.4,0,1.35],[-4.95,-9.6,0,1.05],[-1.55,-11.4,0,1.3],[5.9,-10.6,0,1.35],[5.35,-11.6,0,1.1],[-5.9,-7.3,0,1.1]],.16);
  pon('pino',[[4.75,-10.9,0,1.05],[.7,-11.7,1,1.0],[3.6,-11.8,2,1.15]],.34);pon('casa1',[[-5.5,-11.6,.2,1.2],[2.2,-11.9,-.1,1.25]],0);pon('casa3',[[5.6,-12.0,-.3,1.1]],0);pon('casa2',[[-.6,-12.0,0,1.15]],0);
  pon('bugam',[[4.05,-5.62,0,1.2,Y2-.38],[-4.3,-5.62,2,1.1,Y2-.36],[2.9,-8.32,1,1.2,Y3-.38],[-2.4,-8.32,3,1.2,Y3-.36],[-4.45,-3.55,1,1.1]],0);
  {const L=[];for(let x=-4.2;x<6.2;x+=.98)if(Math.abs(x+.58)>.75)L.push([x,-5.62,0,1.02,Y2]);for(let x=-5.8;x<4.4;x+=.98)if(Math.abs(x+.58)>.75)L.push([x,-8.32,0,1.02,Y3]);pon('baranda',L)}
  pon('velero',[[-5.0,1.9,.6,1.1,-.30],[-5.5,8.3,-.2,.9,-.30]],0,1);
  if(modelo&&K.tiene('gevrek'))pon('gevrek',[[...e(-.55,1.0),EG+.2,1.05]],.3);
  S.sombras();
  /* ---- lo que se mueve: tranvía rojo, vapores y barca ---- */
  const cen=n=>{const c=P[n].caja;return V((c.min.x+c.max.x)/2,0,(c.min.z+c.max.z)/2)};['tranvia','vapur','bote'].forEach(n=>{FIJO[n]=pieza(n,cen(n))});FIJO.v2=pieza('vapur',cen('vapur'));const TR={k:1,dir:1,p:2,v:0},str=sombra(.86,.34);str.rotation.y=EG;esc.add(str);
  const cv=cen('vapur');[['vapur','EMİNÖNÜ'],['v2','KADIKÖY']].forEach(([n,t])=>placa(t,.46,.085,'#DAD5CC','#1E2C3C',-.56-cv.x,-.187,3.812-cv.z,FIJO[n].G));
  placa('İSTANBUL  A1',2.0,.19,'#C8901F','#3A2408',0,-.78,9.765);
  /* el vapor va y viene entre las dos orillas en un óvalo */
  const VP={a:2.4,w:0};const ovalo=(a,o)=>o.set(-2.6+1.75*Math.cos(a),0,.35+1.75*Math.sin(a));
  const PA=paseo(K,{an:6.0,pit:p=>p.y>1?21:p.z<-2.7?25:15,sube:1.45,giro:-11,sigue(){},tren:()=>({p:V(FIJO.vapur.G.position.x*.8,1.3,FIJO.vapur.G.position.z*.7-.6),yaw:-58+Math.cos(VP.a)*12,pit:15,an:6.4})});ciu.tira=PARADAS;
  const frenteT=()=>encuadra([V(-2.4,0,-2.6),V(1.3,0,-2.6),V(-.6,Y3+1.5,-9.4)],0,24,K.zona(),.95);
  ciu.hacer=id=>{if(id==='tren'){PA.tren=PA.tren?0:1;PA.v=0;if(PA.tren)VP.dicho=-1;return PA.tren?'tren':'paseo'}if(id==='sube'){const ar=PA.s>SU[12];PA.tren=0;PA.v=0;fv=ar?-1:1;K.esperar(frenteT(),2.3);PA.s=ar?SU[10]:SU[18];op.suena?.('tranvia');return 'paseo'}};
  ciu.arribaE=()=>PA.s>SU[12];
  ciu.entre=(a,b)=>{const x=ED[a],y=ED[b];if(!x||!y||quieto)return null;const n=r=>r.y>3?2:r.y>1?1:r.r?0:-1;if(Math.abs(n(x)-n(y))<2)return null;if(n(x)<0||n(y)<0)return encuadra([V(-5,0,6),V(6,0,3),V(-5,3,-8),V(5,3,-8)],14,28,K.zona(),1);fv=n(y)>n(x)?1:-1;return frenteT()};ciu.durEntre=1.6;
  ciu.toca=pr=>{pr({torre:1},{x:TO[0],y:Y3,z:TO[1],cg:1,sg:0},[-.85,.85,0,4.9,-.8,.85]);const t=FIJO.tranvia.G.position;pr({tranvia:1},{x:t.x,y:0,z:t.z,cg:Math.cos(EG),sg:Math.sin(EG)},[-.72,.72,0,.7,-.24,.24]);const b=FIJO.vapur.G.position,g=FIJO.vapur.G.rotation.y;pr({barco:1},{x:b.x,y:-.3,z:b.z,cg:Math.cos(g),sg:Math.sin(g)},[-1.25,1.25,0,.95,-.3,.3]);const c=GV2.position;pr({tunel:1},{x:c.x,y:c.y,z:c.z,cg:1,sg:0},[-.25,.25,0,.6,-.4,.4])};
  ciu.humo=(t,h,o)=>{o.set(-.12-.7*t,.62+t*.5,3.55-cv.z).applyMatrix4(FIJO.vapur.G.matrixWorld);return o};
  const nave=(m,a,dx,dz,T)=>{ovalo(a,m.position);m.position.x+=dx;m.position.z+=dz;m.position.y=Math.sin(T*.9+dx)*.010;ovalo(a+.05,q);q.x+=dx;q.z+=dz;m.rotation.y=Math.atan2(-(q.z-m.position.z),q.x-m.position.x);m.updateMatrixWorld()};
  const posTr=()=>{const [x,z]=e(TR.k,.98);FIJO.tranvia.G.position.set(x,Y0,z);FIJO.tranvia.G.rotation.y=EG;str.position.set(x,Y0+.03,z)};
  ciu.paso=(dt,T)=>{S.libre();
    if(fv){fk=lim(fk+fv*dt*.48,0,1);if(fk===0||fk===1)fv=0;ponF(sua(fk))}else{const u=(T*.035)%1,k=u<.4?sua(u/.4):u<.5?1:u<.9?1-sua((u-.5)/.4):0;fk+=(k-fk)*Math.min(1,dt);ponF(fk)}
    if(TR.p>0){TR.p-=dt;TR.v=0}else{const m=TR.dir>0?6.1:-.4,f=(m-TR.k)*TR.dir;if(f<.02){TR.dir*=-1;const x=K.modo()==='uno'?ED[K.foco()]:null;TR.p=x&&x.r===0?.4:4}else{TR.v+=(Math.min(.5,.04+f*.6)-TR.v)*Math.min(1,dt*2);TR.k+=TR.v*TR.dir*dt}}posTr();FIJO.tranvia.G.visible=!(K.modo()==='uno'&&ED[K.foco()].r===0&&Math.abs(TR.k-(K.foco()-1))<1.15);str.visible=FIJO.tranvia.G.visible;
    /* se detiene un momento en cada muelle */
    const f=((VP.a%6.2832)+6.2832)%6.2832,ce=Math.min(Math.abs(f-1.571),Math.abs(f-4.712));VP.a+=dt*(.045+.20*sua(ce/.5));if(PA.tren&&ce<.12){const k=f<3?0:1;if(VP.dicho!==k){VP.dicho=k;op.alParada?.(PARADAS[k][0])}}
    nave(FIJO.vapur.G,VP.a,0,0,T);const v2=FIJO.v2.G;v2.position.set(3.7+Math.sin(T*.05)*.7,Math.sin(T*.8)*.01,8.35);v2.rotation.y=EG*.8;const bo=FIJO.bote.G;{const [x,z]=e(2.2+Math.sin(T*.11)*.3,2.45);bo.position.set(x,Math.sin(T*1.1)*.012,z);bo.rotation.set(0,EG,Math.sin(T*.9)*.022)}};
  posTr();ciu.paso(0,0)}
