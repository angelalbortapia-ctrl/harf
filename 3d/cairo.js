/* Harf · 3d/cairo.js · El Cairo (árabe A1): el Nilo con falucas al frente, la cornisa, el Cairo viejo con arcos de bazar y Bab Zuweila, y arriba el desierto con las pirámides, la Esfinge y la Ciudadela.
   Los locales (planta baja) son los de siempre bajo un arco de piedra listada; pisos, techos y monumentos vienen de cairo.bin (herramientas/taller/cairo.py). */
import {suelo,terraza,siembra,paseo} from './comun.js';
const G=Math.PI/180,Y0=.05,Y1=.75,Y2=1.65,NIV=-.32;
/* [x, z, alto, giro, fila] · 1-7 el Cairo viejo, 8-14 la cornisa de regreso, 15-21 la calle alta */
const fila=(n,z,y,r,iz,cu)=>Array.from({length:n},(_,i)=>{const k=iz?i:n-1-i,x=-4.68+k*1.56;return [x,z-cu*x*x*.030,y,x*cu*2.6,r]});
const U=[...fila(7,.55,Y0,1,true,1),...fila(7,4.75,Y0,0,false,-.35),...fila(7,-3.35,Y1,2,true,1)];
const PIR=[[-4.35,-9.6,1.55],[-1.75,-11.6,1.35],[.45,-12.9,.85]],CIU=[3.75,-8.6];
export const PARADAS=[['النيل',0],['القاهرة',1]];
export const mar=(x,y,z,o)=>{o.set(x-1.4,y,z+4.6);return 0},marX=[-3,.6],gaviotas=[-1,6.5,-3,-2,1.3,7.6],petalos=[-6,6,-11,8],arriba=true,examen=V=>V(PIR[0][0],Y1+2.1,PIR[0][1]+.6);
/* [local, estilo, giro de color] */
export const piezas=[[1,1,.4,0],[7,0,0,0],[13,2,-2.0,0],[17,1,0,0],[3,0,2.2,0],[2,2,.3,0],[3,1,-.8,0],[0,0,0,0],[0,0,0,0],[6,0,.3,0],[0,0,0,0],[9,2,0,0],[10,1,0,0],[12,0,-1.9,0],[0,0,0,0],[0,0,0,0],[15,1,2.2,0],[0,0,0,0],[0,0,0,0],[4,2,1.1,0],[0,0,0,0]];
export const lugares={8:['zoco',1.45],9:['patio',1.0],11:['muelle',1.15],15:['ev',2.4],16:['lluvia',1.85],18:['faroles',1.12],19:['camellos',1.35],21:['pazar',1.1]};
export const gente={8:[['kemal',.12,.02,15],['mert',-.62,-.28,30]],9:[['ayse',-.10,-.20,20],['joven',.42,.05,-40]],11:[['defne',-.10,.50,180],['baba',.10,.46,170]],15:[['selin',.02,.05,10]],16:[['elif_',-.42,-.05,20]],18:[['zeynep',.30,.18,-10]],19:[['tendera',.66,-.10,-30],['mert',-.66,.10,60]],21:[['tendera',.42,-.08,-10],['selin',-.36,-.22,10]]};
export const puestos=()=>({});
const pie=(u,d=.33)=>{const [x,z,y,g]=U[u-1];return [x+Math.sin(g*G)*d,z+Math.cos(g*G)*d,y]};
export function traza({V,camino}){const v=(x,z,y)=>V(x,y,z),f=u=>v(...pie(u)),P=[v(-5.55,.1,Y0)];
  for(let u=1;u<=7;u++)P.push(f(u));P.push(v(5.7,.6,Y0),v(5.85,2.0,Y0),v(5.8,4.0,Y0),v(5.55,5.2,Y0));for(let u=8;u<=14;u++)P.push(f(u));P.push(v(-5.6,5.2,Y0),v(-5.9,4.0,Y0),v(-5.95,1.6,Y0),v(-5.95,-.95,Y0),v(-5.95,-2.0,Y1),v(-5.85,-3.4,Y1));
  for(let u=15;u<=21;u++)P.push(f(u));P.push(v(5.6,-3.7,Y1),v(5.8,-4.6,Y1));
  return {N:21,lugar:u=>{const [x,z,y,g,r]=U[u-1];return [x,-z,y,r,g*G]},...camino(P,U.map((_,i)=>f(i+1)))}}
export function vistas(V){const L=[V(-6.2,-.9,8.4),V(6.2,-.9,8.4),V(-6.2,2.6,-13),V(6.2,3.0,-12),V(CIU[0],Y2+3.4,CIU[1])];return {todo:{pts:L,yaw:10,pit:33},chica:{pts:L,yaw:8,pit:32},giro:[-46,56],alto:[10,58],caja:[-5.5,5.5,-.4,8,-12.5,7.5],sube:[0,.9,-2.4],cerca:.5}}
export function monta(K){const {THREE,V,esc,lim,uT,ED,modelo,varios,mCol,mi,sombra,placa,quieto,op,ciu,encuadra,en,SU}=K,q=V(0,0,0);
  /* ---- las casas ---- */
  const TT=[1.05,1.70,1.02],bas=[0,1,2].map(k=>modelo('base'+k)),pis=[0,1,2].map(k=>modelo('piso'+k)),pun=[0,1,2].map(k=>modelo('punta'+k)),cer=modelo('cerrada');
  ED.forEach(e=>{if(!e)return;e.inv=e.r===0;e.vy=e.r===0?10:-8;e.vp=e.lug?(e.r?23:18):e.r?24:14;if(e.lug)return;const k=piezas[e.u-1][1];e.alto=.74;e.tt=TT[k];esc.remove(e.c.G);
    const g=(geo,ab)=>{const Gr=new THREE.Group(),lz={value:1},mt=mCol(lz),me=new THREE.Mesh(geo,mt);Gr.add(me);Gr.position.set(e.x,e.y+ab,e.z);Gr.rotation.y=e.g;esc.add(Gr);return {G:Gr,me,vi:me,a:null,lz,mt,mc:()=>mCol(lz)}};
    const b=g(bas[k],0);b.me.scale.x=e.u%2?1:-1;b.me.scale.x*=.93;e.c=g(cer,0);e.F=g(pis[k],1.34);e.T=g(pun[k],1.34+.76);e.F.me.scale.x=e.T.me.scale.x=(e.u%3?1:-1)*.93;const s=sombra(1.25,.62);en(e,0,.02,.12,s.position);s.rotation.y=e.g;esc.add(s)});
  /* ---- suelos: piedra arenisca, arena y el Nilo ---- */
  const canto=`if(vA.x>.5){g=losa(vec2(vA.z,vW.y),vec2(.36,.15),.5,.009,id);c=mix(li(vec3(226.,196.,146.)),li(vec3(206.,172.,122.)),id)*(.70+.14*rn(vec2(vA.z*2.,vW.y*3.)))*(1.-.40*g);c=mix(c,li(vec3(236.,214.,170.))*.92,step(vA.y,.075));c*=mix(.55,1.,smoothstep(-.42,.10,vW.y));if(vW.y<-.62)c=madera();}`;
  const calle=suelo(K,`void main(){float id=0.,g;vec3 c;${canto}else{g=losa(vW.xz,vec2(.24,.15),.5,.007,id);c=mix(li(vec3(226.,200.,156.)),li(vec3(204.,174.,128.)),id)*(.82+.12*rn(vW.xz*1.6))*(1.-.34*g);float a=smoothstep(.55,.8,rn(vW.xz*.9+4.));c=mix(c,li(vec3(236.,208.,158.))*(.86+.12*rn(vW.xz*14.)),a*.7);}gl_FragColor=vec4(c*tinte*nb(),1.);`);
  const arena=suelo(K,`void main(){float id=0.,g;vec3 c;${canto}else{float f=rn(vW.xz*.8),m=rn(vW.xz*16.)*.5+rn(vW.xz*40.)*.5,o=sin(vW.z*9.+vW.x*2.2+f*7.)*.5+.5;c=mix(li(vec3(238.,204.,146.)),li(vec3(222.,180.,120.)),smoothstep(.3,.75,f));c*=(.84+.14*m)*(.93+.10*o);}gl_FragColor=vec4(c*tinte*nb(),1.);`);
  terraza(K,[[-6.45,5.75],[-3,5.62],[0,5.58],[3,5.62],[6.45,5.75],[6.45,-13.4],[-6.45,-13.4]],Y0,-.95,calle);
  terraza(K,[[-5.35,-1.55],[6.45,-1.55],[6.45,-13.4],[-6.45,-13.4],[-6.45,-2.05],[-5.35,-2.05]],Y1,0,calle);
  terraza(K,[[-6.45,-5.35],[-2,-5.6],[1.2,-5.45],[6.45,-5.6],[6.45,-13.4],[-6.45,-13.4]],Y1+.06,.7,arena);
  terraza(K,[[1.55,-7.0],[2.4,-6.45],[5.6,-6.4],[6.45,-6.9],[6.45,-11.6],[2.0,-11.4],[1.35,-9.4]],Y2,Y1,arena);
  const rio=suelo(K,`void main(){vec3 c;if(vA.x>.5){c=vW.y>-.62?mix(vec3(.01,.13,.13),vec3(.02,.22,.20),smoothstep(-.62,-.3,vW.y)):madera();}else{c=mar(vW.xz*vec2(.7,1.2),uT);c=mix(c,vec3(.03,.27,.24),.35);}gl_FragColor=vec4(c*tinte,1.);`);terraza(K,[[-6.5,8.6],[6.5,8.6],[6.5,5.4],[-6.5,5.4]],NIV,-.96,rio);
  const alto=(x,z)=>z>-1.55?Y0:z>-5.5?Y1:(x>1.6&&z<-6.6&&z>-11.4)?Y2:Y1+.06,S=siembra(K,alto),{pon}=S;
  /* escalones del barrio viejo a la calle alta, junto a Bab Zuweila */
  {const n=5,m=new THREE.InstancedMesh(new THREE.BoxGeometry(1.05,1,.24),new THREE.MeshLambertMaterial({color:0xd9b987}),n),M=new THREE.Matrix4();for(let i=0;i<n;i++){const h=.14*(i+1);m.setMatrixAt(i,M.makeScale(1,h,1).setPosition(-5.92,Y0+h/2,-1.0-i*.22))}m.frustumCulled=false;esc.add(m)}
  pon('zuweila',[[-5.92,.02,0,.92,Y0]],0,1);pon('arcokhan',[[5.88,1.55,0,.62],[5.72,-4.15,0,.60]],0,1);
  pon('piramide',PIR.map(([x,z,s])=>[x,z,.25,s,Y1+.02]),0,1);pon('esfinge',[[-3.6,-6.75,-1.15,.95]],.7,1);pon('ciudadela',[[CIU[0],CIU[1],-.12,1.22]],0,1);
  pon('duna',[[-5.6,-6.2,.3,.9],[-.9,-8.0,1.2,1.3],[1.0,-10.6,.4,1.2],[5.2,-12.4,.2,1.3],[-5.6,-12.6,1,1.1]],0,1);
  pon('palma',[[-5.55,6.0-.55,0,.95],[-3.1,5.42,1,.85],[3.15,5.42,2,.9],[5.75,5.4,.6,1],[-1.05,-5.05,0,.9],[1.7,-5.0,1.4,1],[3.0,2.2,0,.85],[-3.0,2.15,1,.9],[-2.2,-7.6,2,.9],[.9,-6.7,.5,1.05],[6.0,-6.0,1,.95],[-6.05,-4.9,2,.95],[6.0,-1.0,.4,.8]],.26);
  pon('farol',[[-3.9,5.38,0,.95],[-.95,5.33,0,.95],[.95,5.33,0,.95],[3.9,5.38,0,.95],[-1.5,2.3,0,.9],[1.5,2.3,0,.9],[-2.5,-1.9,0,.85],[2.5,-1.9,0,.85]],.07);
  pon('banca',[[-2.1,5.32,Math.PI,1],[2.1,5.32,Math.PI,1],[0,2.35,Math.PI,1]],.2);pon('mesa1',[[-.7,2.0,.4,1],[4.4,2.1,1,1]],.28);pon('mesa2',[[.8,1.95,1.4,1],[-4.4,2.1,.2,1]],.28);
  pon('arbusto',[[5.9,-2.4,0,1.1],[-6.1,3.0,1,1],[6.1,3.0,0,1.1],[0,-5.1,0,1]],.22);pon('bugam',[[-3.2,-1.62,0,1.1,Y1-.36],[3.4,-1.62,2,1.1,Y1-.36],[.3,-1.62,1,1.0,Y1-.36]],0);
  pon('camello',[[-2.3,-6.35,.4,1.05],[-1.55,-6.75,.55,.95],[-.75,-7.1,.6,1.0],[-4.9,-7.8,-2.2,.9]],.24);
  S.sombras();
  /* ---- falucas: van y vienen por el Nilo; la primera es la tuya ---- */
  const FA=[[7.15,.105,0,1.35],[6.45,-.075,2.2,1.05],[7.95,.06,4.1,1.15]].map(([z,v,f,s])=>{const m=new THREE.Mesh(modelo('faluca'),mi);m.scale.setScalar(s);esc.add(m);return {m,z,v,f}});
  const pf=T=>FA.forEach(o=>{const a=T*o.v+o.f,x=5.0*Math.sin(a),d=Math.cos(a)*o.v>0?1:-1;o.x=x;o.m.position.set(x,NIV+.03+Math.sin(T*1.3+o.f)*.012,o.z);o.gi=(o.gi??(d>0?0:Math.PI))+((d>0?0:Math.PI)-(o.gi??0))*.03;o.m.rotation.y=o.gi;o.m.rotation.x=Math.sin(T*.9+o.f)*.04;/* no tapar el local que ves */const e=K.modo()==='uno'&&ED[K.foco()];o.m.visible=!(e&&e.r===0&&Math.abs(x-e.x)<2.4)});pf(0);
  placa('القاهرة  A1',2.0,.19,'#C8901F','#3A2408',0,-.78,8.615);
  /* el pizarrón de la fonda viene en turco: encima va el menú de aquí */
  {const G=new THREE.Group();placa('كشري',.215,.135,'#2B2A28','#FFF6E2',0,.068,0,G);placa('فول',.215,.135,'#2B2A28','#FFD27A',0,-.067,0,G);G.position.set(2.203,.232,5.105);G.rotation.set(-.13,-.20,0,'YXZ');esc.add(G)}
  const PA=paseo(K,{an:6.0,pit:p=>p.y>.5?22:p.z<3?23:14,sube:1.35,giro:-9,sigue(){},tren:()=>({p:V(FA[0].x*.72,1.25,5.4),yaw:-10+FA[0].x*2.4,pit:14,an:7.2})});ciu.tira=PARADAS;
  const todo=()=>encuadra([V(-5.4,0,3),V(5.4,0,3),V(-5.4,2.4,-4),V(5.4,2.4,-4)],8,27,K.zona(),1);
  ciu.hacer=id=>{if(id==='tren'){PA.tren=PA.tren?0:1;PA.v=0;return PA.tren?'tren':'paseo'}if(id==='sube'){const ar=PA.s>SU[14]+.4;PA.tren=0;PA.v=0;K.esperar(todo(),1.6);PA.s=ar?SU[14]:SU[15];op.suena?.('metal');return 'paseo'}};ciu.arribaE=()=>PA.s>SU[14]+.4;
  ciu.entre=(a,b)=>{const x=ED[a],y=ED[b];return quieto||!x||!y||x.r===y.r?null:todo()};ciu.durEntre=1.3;
  ciu.toca=pr=>{pr({torre:1},{x:PIR[0][0],y:Y1,z:PIR[0][1],cg:1,sg:0},[-1.5,1.5,0,2.0,-1.5,1.5]);FA.forEach(o=>pr({barco:1},{x:o.x,y:NIV,z:o.z,cg:1,sg:0},[-.9,.9,0,2.0,-.3,.3]))};
  const quita=(e,del)=>ED.forEach(o=>{if(!o||o===e||o.lug)return;const t=e&&del(e,o.x,o.z,1.75)?.0001:1;o.T.G.scale.setScalar(t);o.F.G.scale.setScalar(t)});
  ciu.humo=(t,h,o)=>o.set(0,-60,0);ciu.paso=(dt,T)=>{S.libre(quita);pf(T)}}
