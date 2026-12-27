/* Harf · 3d/capadocia.js · Capadocia (B1): tres alturas. El valle con chimeneas de hada y globos, la ciudad subterránea que se ve en corte al frente (inspirada en Derinkuyu) y la subida al castillo de Uçhisar, donde está el examen.
   Los locales (planta baja) son los de siempre metidos en la roca; pisos, puntas y lo demás vienen de capadocia.bin (herramientas/taller/capadocia.py). */
import {VR,siembra,paseo} from './comun.js';
/* valle 1-5 · ciudad subterránea 6-10 · subida al castillo 11-14 */
const G=Math.PI/180,FR=2.35,N1=-2.02,N2=-4.02,U=[[-3.35,-3.35,1.05,10],[-1.15,-3.5,1.1,3],[1.0,-.75,.12,-4],[-2.75,-.15,.0,8],[3.1,-.55,.1,-12],[2.75,FR-.42,N1,0],[.55,FR-.42,N1,0],[-1.75,FR-.42,N1,0],[-1.55,FR-.42,N2,0],[1.55,FR-.42,N2,0],[4.0,-4.9,2.2,-20],[1.75,-6.2,3.05,-8],[-.75,-6.9,3.85,2],[-3.3,-7.7,4.65,14]],CAS=[.9,-11.0,5.1],X0=5.75,ZF=2.35,ZB=-13.4,BA=-5.05,SUBT=u=>u>5&&u<11;
const VUELTA={2:[[.2,-2.6,.7]],5:[[4.75,.35,.05]],10:[[4.95,-2.6,.9],[4.9,-3.9,1.75]],14:[[-1.6,-8.9,4.95],[.4,-9.1,5.1]]};
export const PARADAS=[['Göreme',.10],['Paşabağ',.40],['Güvercinlik Vadisi',.68],['Uçhisar',.90]];
export const mar=null,gaviotas=[0,10.5,-7,0,8.5,-3],petalos=[-5.5,5.5,-12,2.5],arriba=true,examen=V=>V(CAS[0],CAS[2]+3.6,CAS[1]+.4);
/* [local, tipo de roca, giro de color] */
export const piezas=[[7,0,0,0],[3,1,.5,0],[0,0,0,0],[13,0,-2.2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[15,2,2.2,0],[17,0,0,0],[0,0,0,0]];
export const lugares={3:['fogata',.9],5:['dolmus',.95],6:['lectura',1.2],7:['perdidos',1.2],8:['pozo2',1.2],9:['iglesia',1.25],10:['prensa',1.2],11:['boda',1.2],14:['fiesta',1.15]};
export const gente={3:[['joven',-.40,-.02,60],['zeynep',.40,-.06,-60]],5:[['mert',.45,.02,-20]],6:[['kemal',-.10,.12,10]],7:[['elif_',-.45,.05,25]],8:[['ayse',.42,-.10,-25]],9:[['boti',.36,.12,-15]],10:[['defne',-.02,.12,10]],11:[['tendera',-.52,.02,40]],14:[['selin',-.30,.12,10],['kemal',.36,.05,-15]]};
export const puestos=({mesa,cubo,caja,saco,libros})=>{const pal=(x,z,h,c=0x6B4024)=>['c',[.012,h],c,x,h/2,z],taza=(x,y,z,c)=>['c',[.016,.04],c,x,y,z];return {
0:[['b',[.30,.02,.16],0x8A5630,0,.18,0],pal(-.13,-.06,.18),pal(.13,-.06,.18),pal(-.13,.06,.18),pal(.13,.06,.18),['b',[.13,.09,.012],0x20242C,.02,.245,-.03,-.2],['b',[.13,.008,.08],0x9FA6AE,.02,.194,.04],['b',[.06,.03,.08],0xF6F1E6,-.10,.205,.01]],
1:[pal(0,0,.40,0x9AA0A6),['c',[.085,.012],0xD9302B,0,.38,.012,1.57],['c',[.06,.014],0xFFFFFF,0,.38,.014,1.57],['k',[.05,.12],0xE2703A,-.15,.06,.04],['k',[.05,.12],0xE2703A,.15,.06,.02]],
2:[...mesa(0,0,0x3B2114),['c',[.012,.42],0x3A2A20,-.02,.21,-.05],['k',[.23,.10],0x2F7F86,-.02,.45,-.05]],
3:[['b',[.20,.16,.15],0xC69A62,-.08,.08,0],['b',[.15,.12,.13],0xB98A52,-.07,.22,0],['b',[.14,.13,.13],0xC69A62,.12,.065,.02],['b',[.20,.008,.03],0xEADCBE,-.08,.163,0],['e',[.05],0x4E8F4A,.12,.17,.02]],
4:[['b',[.16,.20,.09],0x24507E,-.09,.10,0],['b',[.13,.16,.08],0xC7302B,.08,.08,.02],['b',[.11,.05,.08],0xE2A03A,.08,.185,.02],['t',[.03,.008],0x222222,-.09,.21,0],pal(.20,-.03,.42,0x9AA0A6),['b',[.13,.09,.01],0x2F5FA8,.20,.38,-.02]],
5:[...mesa(-.02,0,0xB4351F),...libros(.17,.02,[0x7A2230,0x1F5A46,0xE2A03A,0x24507E])],
6:[['b',[.24,.14,.16],0x8A5A33,0,.07,0],['k',[.05,.30],0x24507E,-.06,.24,0,0,0,.25],['e',[.045],0xE2A03A,.06,.17,.02],['b',[.07,.10,.03],0xC7302B,.07,.17,-.05,0,0,-.2],['t',[.03,.008],0xC9CED4,0,.20,.05]],
7:[['b',[.28,.20,.04],0xD9302B,0,.24,0,-.15],['b',[.24,.16,.006],0xFFF3DF,0,.243,.022,-.15],...[0,1,2,3,4,5].map(i=>['b',[.055,.055,.004],[0xE2A03A,0x2F7F86,0x9A6BC9][i%3],-.075+(i%3)*.075,.21+(i>2?.07:0),.027,-.15]),pal(-.11,-.02,.15),pal(.11,-.02,.15)],
8:[['c',[.05,.02],0xB9583B,-.09,.01,0],['e',[.075],0xB9583B,-.09,.10,0,0,0,0,1,1.15,1],['c',[.03,.07],0xB9583B,-.09,.20,0],['t',[.04,.010],0xB9583B,-.02,.16,0],['c',[.07,.14],0xE9D6B4,.10,.07,0],['e',[.05],0x8A7466,.10,.19,0,0,0,0,1,1.3,1]],
9:[['b',[.30,.20,.10],0x2F7F86,0,.12,0],...[-1,0,1].map(i=>['b',[.075,.10,.01],0xF6F1E6,i*.09,.15,.055,-.1]),...[-1,0,1].map(i=>['b',[.06,.018,.012],0x2A2A2A,i*.09,.18,.060,-.1]),...libros(0,0,[0xF6F1E6]).map(q=>[q[0],q[1],q[2],0,.235,0])],
10:[['c',[.05,.02],0xB8893A,0,.01,0],pal(0,0,.18,0xB8893A),['k',[.15,.26],0xFFFFFF,0,.18,0],['c',[.045,.12],0xFFFFFF,0,.34,0],['e',[.03],0xF08BB0,.10,.30,.05],['e',[.028],0xF08BB0,.13,.28,.03]],
11:[pal(-.10,0,.34),['b',[.20,.14,.012],0xF6F1E6,.01,.27,0],['k',[.055,.05],0xD9302B,.01,.315,.012],['b',[.07,.05,.014],0xD9302B,.01,.265,.008],['b',[.10,.012,.03],0xE2A03A,.13,.02,.06,0,.5],['t',[.022,.007],0xE2A03A,.18,.02,.04,1.57]],
12:[pal(-.14,0,.62,0xC9CED4),['b',[.20,.12,.008],0xD9302B,-.03,.55,0],['c',[.024,.010],0xFFFFFF,-.04,.55,.004,1.57],...cubo(.10,0,[0xE2574A,0xF6D34A,0xFFFFFF])],
13:[['b',[.32,.04,.16],0xF6E6C8,0,.17,0],pal(-.13,0,.15),pal(.13,0,.15),...[...Array(8)].map((_,i)=>['b',[.045,.035,.045],[0xF08BB0,0x7DB04A,0xF6D34A,0xFFF6E8][i%4],-.105+(i%4)*.07,.208,-.03+(i>>2)*.065]),['c',[.035,.09],0xD9302B,-.19,.045,.05]]}};
const peso=(x,z,L,p=1.7)=>{let a=0,b=0;for(const [u,v,y,k=1] of L){const w=k/(((u-x)**2+(v-z)**2+.06)**p);a+=w*y;b+=w}return a/b};
const ANC=[...U.flatMap(([x,z,y],i)=>SUBT(i+1)?[]:[[x,z+.4,y,1.5],[x,z-.7,y,1.5]]),...Object.values(VUELTA).flat(),[...CAS,3],[CAS[0]-1.6,CAS[1],CAS[2]],[CAS[0]+1.7,CAS[1],CAS[2]],...[-5.6,-4,-2,0,2,4,5.6].flatMap(x=>[[x,2.4,0,1.6],[x,1.4,0]]),[-5.6,-1,.3],[5.6,-1.2,.4],[-5.6,-3.4,1.2],[-1.8,-1.9,.45],[3.0,-2.3,.7],[5.6,-6.4,2.9],[-5.6,-5.6,2.5],[-1.2,-4.9,1.9],[1.4,-4.5,1.75],[-3.2,-5.6,2.6],[-5.6,-8.2,4.7],[4.6,-8.4,3.9],[5.6,-11.2,5.2],[-5.6,-11.4,5.6],[-5.4,-13.2,6],[0,-13.2,5.8],[5.4,-13.2,5.9],[2.6,-8.0,4.1]];
const alto=(x,z)=>peso(x,z,ANC)+(Math.sin(x*2.3+z*1.7)*.03+Math.sin(x*1.1-z*2.9)*.03)*Math.min(1,Math.max(0,(FR-z)*2));
const frente=u=>{const [x,z,y,g]=U[u-1],a=g*G;return [x+Math.sin(a)*.34,z+Math.cos(a)*.34,y]};
/* el pozo de escalones de la derecha baja al primer nivel y el de la izquierda al segundo; de ahí un pasadizo sale rumbo al castillo */
const ZT=FR-.16,XD=4.75,XI=-4.45;let CAMI=null;
export function traza({V,camino}){const cat=K=>{const P=[];for(let i=0;i<K.length-1;i++){const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],n=7;for(let j=0;j<n;j++){const t=j/n,f=m=>.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t*t+(3*b[m]-a[m]-3*c[m]+d[m])*t**3),x=f(0),z=f(1);P.push(V(x,alto(x,z)+.012,z))}}const u=K[K.length-1];P.push(V(u[0],alto(u[0],u[1])+.012,u[1]));return P};
  const A=[[-5.0,-2.5,.8]];for(let u=1;u<=5;u++){A.push(frente(u));(VUELTA[u]||[]).forEach(p=>A.push(p))}A.push([XD,1.35,0]);
  const S=[V(XD,.0,ZT-.3),V(XD,N1+.03,ZT),V(2.75,N1+.03,ZT),V(.55,N1+.03,ZT),V(-1.75,N1+.03,ZT),V(XI+.1,N1+.03,ZT),V(XI,N1+.03,ZT-.05),V(XI,N2+.03,ZT),V(-1.55,N2+.03,ZT),V(1.55,N2+.03,ZT),V(XD-.3,N2+.03,ZT)];
  const B=[...VUELTA[10]];for(let u=11;u<=14;u++){B.push(frente(u));(VUELTA[u]||[]).forEach(p=>B.push(p))}
  const a=cat(A),b=cat(B),P=[...a,...S,...b];CAMI=[...a,...b];const C=camino(P,U.map((_,i)=>{const [x,z,y]=frente(i+1);return SUBT(i+1)?V(x,y+.03,ZT):V(x,alto(x,z),z)})),k=a.length;
  return {N:14,lugar:u=>{const [x,z,y,g]=U[u-1];return [x,-z,SUBT(u)?y:alto(x,z+.05)+.012,SUBT(u)?4:u<6?0:2,g*G]},...C,oculto:[[C.LR[k],C.LR[k+1]],[C.LR[k+6],C.LR[k+7]],[C.LR[k+10],C.LR[k+S.length]]],sub:[C.LR[k-1],C.LR[k+10]]}}
export function vistas(V){const L=[V(-5.4,BA-.1,2.4),V(5.4,BA-.1,2.4),V(-5.4,7,-12.6),V(5.4,7,-12.6),V(CAS[0],CAS[2]+7,CAS[1])];return {todo:{pts:L,yaw:10,pit:24},chica:{pts:L,yaw:8,pit:24},giro:[-46,46],alto:[4,58],caja:[-5,5,-4.6,10,-12,2.6],sube:[0,1.3,-2]}}
export function monta(K){const {THREE,V,esc,cam,lim,sua,quieto,encuadra,tinte,noche,uT,nube1,ru,NUB,FIN,pieza,ED,modelo,varios,mCol,mi,sombra,placa,op,ciu,mo,TZ,SU,LT,en,enRuta}=K,q=V(0,0,0),q2=V(0,0,0);
  /* ---- las casas: roca siempre, y piso y punta que se van excavando ---- */
  const TT=[1.62,1.76,1.70],bas=[0,1,2].map(k=>modelo('base'+k)),pis=[0,1,2].map(k=>modelo('piso'+k)),pun=[0,1,2].map(k=>modelo('punta'+k)),cer=modelo('cerrada');
  ED.forEach(e=>{if(!e)return;e.inv=e.u>5&&e.u<9||e.u>10;if(e.lug){e.vy=e.r===4?-3:-6;e.vp=e.r===4?7:e.r?24:19;return}const k=piezas[e.u-1][1];e.alto=.74;e.tt=TT[k];e.vp=e.r?22:16;e.vy=-6;esc.remove(e.c.G);
    const g=(geo,ab)=>{const G=new THREE.Group(),lz={value:1},mt=mCol(lz),me=new THREE.Mesh(geo,mt);G.add(me);G.position.set(e.x,e.y+ab,e.z);G.rotation.y=e.g;esc.add(G);return {G,me,vi:me,a:null,lz,mt,mc:()=>mCol(lz)}};
    const b=g(bas[k],0);b.me.scale.x=e.u%2?1:-1;e.c=g(cer,0);e.F=g(pis[k],1.02);e.T=g(pun[k],1.02+.74);e.F.me.scale.x=e.T.me.scale.x=e.u%3?1:-1;const s=sombra(1.3,.62);en(e,0,.02,.12,s.position);s.rotation.y=e.g;esc.add(s)});
  /* ---- el valle ---- */
  const nx=74,nz=100,p=[],at=[],ix=[],cerca=(x,z)=>{let m=9;for(const c of CAMI){const d=Math.hypot(c.x-x,c.z-z);if(d<m)m=d}return m};
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=-X0+2*X0*i/nx,z=ZF+(ZB-ZF)*j/nz;p.push(x,alto(x,z),z);at.push(cerca(x,z),0)}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix.push(a,a+1,a+nx+2,a,a+nx+2,a+nx+1)}
  const orilla=(L)=>{const b=p.length/3;L.forEach(([x,z])=>{p.push(x,alto(x,z),z);at.push(0,1);p.push(x,BA,z);at.push(0,1)});for(let i=0;i<L.length-1;i++){const a=b+i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}};
  orilla([...Array(nz+1)].map((_,i)=>[X0,ZF+(ZB-ZF)*i/nz]));orilla([...Array(nz+1)].map((_,i)=>[-X0,ZF+(ZB-ZF)*i/nz]));orilla([...Array(nx+1)].map((_,i)=>[-X0+2*X0*i/nx,ZB]));
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('at',new THREE.Float32BufferAttribute(at,2));g.setIndex(ix);g.computeVertexNormals();
  const val=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{tinte,uT,ru,nub:nube1},side:THREE.DoubleSide,vertexShader:'attribute vec2 at;varying vec2 vA;varying vec3 vW;varying vec3 vN;void main(){vA=at;vN=normal;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 tinte;varying vec2 vA;varying vec3 vW;varying vec3 vN;'+NUB+VR+`void main(){if(vA.y>.5){vec3 r=mix(li(vec3(222.,176.,140.)),li(vec3(240.,214.,176.)),smoothstep(-.3,.3,sin(vW.y*11.+rn(vW.xz*2.+vW.y)*3.)));float b=smoothstep(-4.72,-4.66,vW.y);gl_FragColor=vec4(mix(madera(),r*(.55+.25*rn(vec2(vW.x+vW.z,vW.y)*7.)),b)*tinte,1.);}else{
vec3 n=normalize(vN);if(n.y<0.)n=-n;float l=.58+.55*max(0.,dot(n,normalize(vec3(-.55,.75,.5)))),f=rn(vW.xz*1.1),m=rn(vW.xz*12.)*.55+rn(vW.xz*36.)*.45;vec3 c=mix(li(vec3(236.,206.,162.)),li(vec3(222.,168.,132.)),smoothstep(.35,.75,f));c=mix(c,li(vec3(244.,226.,190.)),smoothstep(.0,.12,sin(vW.y*17.+f*4.)-.72)*.55);
float t=smoothstep(.0,.16,rn(vW.xz*1.7+7.)+.28*m-.76);c=mix(c,mix(li(vec3(150.,152.,76.)),li(vec3(190.,176.,96.)),m),t*.85*smoothstep(.75,.95,n.y));c*=(.80+.26*m)*l;
float ca=1.-smoothstep(.20,.31,vA.x+(m-.5)*.10);vec3 pc=li(vec3(248.,232.,200.))*(.80+.20*m);pc*=1.-.25*step(.965,h2(floor(vW.xz*26.)));c=mix(c,pc,ca);gl_FragColor=vec4(c*tinte*nb(),1.);}`+FIN}));val.frustumCulled=false;val.renderOrder=5;esc.add(val);
  /* ---- la ciudad subterránea: la pared del frente cortada, con cuartos y túneles huecos ---- */
  {const H=new THREE.Shape();[[-X0,BA],[X0,BA],[X0,.02],[-X0,.02]].forEach(([x,y],i)=>i?H.lineTo(x,y):H.moveTo(x,y));
    /* contorno: piso 1 de derecha a izquierda, baja por el pozo, piso 2 y regresa por las bóvedas */
    const Q=[[XD+.34,N1],[XI+.36,N1],[XI+.36,N2+.80]],bov=(x0,x1,y,a)=>{for(let i=0;i<=10;i++){const t=i/10;Q.push([x0+(x1-x0)*t,y+a*(.60+.40*Math.sin(Math.PI*t)**.55)])}},bovI=(x0,x1,y,a)=>bov(x0,x1,y,a);
    bov(-2.55,-.55,N2,1.52);Q.push([-.55,N2+.74],[.55,N2+.74]);bov(.55,2.55,N2,1.46);Q.push([2.55,N2+.76],[4.05,N2+.72],[4.55,N2+.55],[4.72,N2+.2],[4.72,N2],[XI-.36,N2],[XI-.36,N1+.62],[XI-.15,N1+.80],[-2.75,N1+.78]);bovI(-2.75,-.75,N1,1.48);Q.push([-.75,N1+.74],[-.45,N1+.74]);bovI(-.45,1.55,N1,1.48);Q.push([1.55,N1+.74],[1.75,N1+.74]);bovI(1.75,3.75,N1,1.48);Q.push([3.75,N1+.76],[XD-.34,N1+.78],[XD-.34,-.16],[XD+.34,-.16]);
    const pts=Q.map(([x,y])=>new THREE.Vector2(x,y));H.holes.push(new THREE.Path(pts));
    const roca=fs=>new THREE.ShaderMaterial({uniforms:{tinte,uT,ru,nub:nube1,noche},side:THREE.DoubleSide,vertexShader:'varying vec3 vW;varying vec3 vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'uniform vec3 tinte;uniform float noche;varying vec3 vW;varying vec3 vN;'+NUB+VR+fs+FIN});
    const capa=`vec3 capa(vec2 p){float o=p.y*2.6+rn(p*vec2(.7,1.4))*1.5,b=fract(o),i=floor(o);vec3 c=mix(li(vec3(214.,176.,138.)),li(vec3(196.,150.,118.)),h2(vec2(i,3.)));c=mix(c,li(vec3(230.,204.,166.)),step(.72,h2(vec2(i,9.)))*.8);c*=.80+.26*rn(p*vec2(5.,9.));c*=1.-.30*smoothstep(.90,1.,b);return c*(1.-.30*step(.93,rn(p*vec2(3.1,3.7)+4.)));}`;
    const m=new THREE.Mesh(new THREE.ExtrudeGeometry(H,{depth:.12,bevelEnabled:false}),roca(capa+`void main(){vec3 c;if(vW.y<-4.62)c=madera();else{c=capa(vW.xy);c=mix(c,li(vec3(120.,136.,70.))*(.7+.4*rn(vW.xy*20.)),smoothstep(-.16-.12*rn(vec2(vW.x*9.,2.)),-.03,vW.y)*.9);if(abs(vN.z)<.5)c*=.62;}gl_FragColor=vec4(c*tinte*nb(),1.);`));m.position.z=FR-.12;esc.add(m);
    /* el hueco: más oscuro mientras más adentro; la luz de cada cuarto se prende al abrirlo */
    const LU=[0,0,0,0,0],mt=roca(capa+`uniform float lu[5];void main(){if(vN.z>.5)discard;vec3 c=capa(vW.xy*vec2(1.,1.2)+vW.z);float d=(${FR.toFixed(2)}-vW.z)/1.5;c*=mix(.62,.32,d);float k=0.;vec2 P[5];P[0]=vec2(2.75,${(N1+.7).toFixed(2)});P[1]=vec2(.55,${(N1+.7).toFixed(2)});P[2]=vec2(-1.75,${(N1+.7).toFixed(2)});P[3]=vec2(-1.55,${(N2+.7).toFixed(2)});P[4]=vec2(1.55,${(N2+.7).toFixed(2)});for(int i=0;i<5;i++)k+=lu[i]*smoothstep(1.35,.15,length((vW.xy-P[i])*vec2(1.,1.15)));c*=1.+vec3(1.9,1.35,.78)*min(k,1.)*1.15;gl_FragColor=vec4(c*tinte,1.);`);mt.uniforms.lu={value:LU};
    const f=new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(pts),{depth:1.42,bevelEnabled:false}),mt);f.position.z=FR-1.54;esc.add(f);ciu.acomoda=e=>{if(SUBT(e.u))LU[e.u-6]=e.d?1:e.n?.8:e.cur?.4:.10};
    /* escalones de los dos pozos y antorchas */
    const L=[],caj=(x,y,z,a,b,c,co)=>L.push([x,y,z,a,b,c,co]);for(const [x,y0,y1] of [[XD,N1,-.16],[XI,N2,N1]]){const n=Math.round((y1-y0)/.17);for(let i=0;i<n;i++)caj(x,y0+.085+i*(y1-y0)/n,FR-.62-.28*Math.abs((i%6)-2.5)/2.5,.62,.05,.24,0xe0c39a);for(const l of [-1,1])caj(x+l*.29,(y0+y1)/2,FR-.52,.035,y1-y0,.05,0x7a4b2a)}
    for(const [x,y] of [[3.98,N1],[-3.05,N1],[-3.0,N2],[3.05,N2],[-.6,N1],[0,N2]]){caj(x,y+.50,FR-.40,.03,.16,.03,0x5a3820);caj(x,y+.60,FR-.40,.055,.07,.055,0xffd27a)}
    for(const [x,z,a,b] of [[XD,FR-.14,.84,.10],[XD,FR-1.24,.84,.10],[XD-.38,FR-.69,.10,1.1],[XD+.38,FR-.69,.10,1.1]])caj(x,.09,z,a,.16,b,0xd8b992);caj(XD,.10,FR-.69,.68,.02,1.0,0x33231a);
    const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial(),L.length),M=new THREE.Matrix4(),co=new THREE.Color();L.forEach(([x,y,z,a,b,c,k],i)=>{im.setMatrixAt(i,M.makeScale(a,b,c).setPosition(x,y,z));im.setColorAt(i,co.set(k))});im.frustumCulled=false;esc.add(im);
    /* la puerta redonda de piedra con que cerraban los túneles */
    const pm=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.13,26).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({color:0xcfae86})),ho=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.14,14).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({color:0x5a4030}));pm.position.set(-3.55,N1+.36,FR-.62);ho.position.copy(pm.position);ho.position.z+=.01;esc.add(pm,ho);
    placa('KAPADOKYA  B1',2.0,.19,'#C8901F','#3A2408',0,-4.84,FR+.012)}
  /* ---- naturaleza ---- */
  const S=siembra(K,(x,z)=>alto(x,z)-.01),{pon}=S;
  pon('hada0',[[-5.1,-.6,1,.9],[5.25,-2.4,2,.85],[-5.0,-6.6,0,1.05],[5.0,-9.6,2,1.0],[-2.2,-12.4,1,1.05],[-.2,-1.9,.6,.55]],.45);pon('hada1',[[-5.2,-3.9,.3,.95],[5.2,-7.2,2,1.1],[-4.9,-10.6,1,1.25],[4.0,-12.6,2.4,1.2]],.7);pon('hada2',[[-4.9,-8.9,.4,.95],[-4.4,-12.6,.2,1.1],[3.6,-9.2,.2,.85],[.4,-4.9,.2,.60]],.75);
  pon('risco',[[-2.9,-13.0,0,1.0],[4.6,-13.0,-.4,.9]],1.1);pon('uchisar',[[CAS[0],CAS[1],.12,1.5]],2.8,1);
  pon('alamo',[[-5.1,1.3,0,1],[-4.6,1.75,1,.85],[5.3,-.4,0,.9],[2.9,-3.5,0,.85],[3.4,-3.2,1,1.0],[-4.4,-5.4,2,.9],[5.1,-5.6,1,.8],[-.4,-5.3,0,.75],[2.9,-7.7,1,.7]],.24);
  pon('cantaros',[[-.9,1.0,0,1],[-5.0,-1.9,2,.85]],.34);pon('vid',[[-3.9,1.45,.05],[-3.0,1.45,.05],[-3.9,1.9,.05],[-3.0,1.9,.05],[-2.1,1.9,.05]],.30);pon('alfombras',[[1.9,1.25,-.2,1],[-2.2,-6.3,.2,.8]],.35);
  pon('roquita',[[.3,1.8,0,1.2],[3.5,1.6,1,1],[2.1,-2.1,2,1],[-3.9,-2.0,3,1.2],[3.2,-6.6,0,1],[-1.9,-4.6,2,1],[4.9,-3.1,1,1]],.24);pon('caballo',[[.35,.95,.5,1],[-.55,.35,2.6,.92]],.24);pon('pozo',[[2.9,1.35,.3,1.1]],.3);S.sombras();
  /* ---- globos: flotan sobre el valle; el rojo es el tuyo ---- */
  const GL=[[0,-1.2,8.2,-8.5,1.05],[1,3.6,7.4,-9.6,.95],[2,-4.4,6.4,-6.2,.82],[3,4.6,5.2,-3.0,.8],[1,-4.6,9.8,-11.5,.85],[2,1.6,9.9,-12.0,.9],[3,-1.9,11.0,-13.0,.7]].map(([k,x,y,z,s],i)=>{const m=new THREE.Mesh(modelo('globo'+k),mi);m.scale.setScalar(s);esc.add(m);return {m,x,y,z,f:i*1.9}});
  const pg=T=>GL.forEach((o,i)=>{const t=T*.09+o.f;o.m.position.set(o.x+Math.sin(t)*.7,o.y+Math.sin(T*.35+o.f)*.16+Math.sin(t*.7)*.35,o.z+Math.cos(t*.8)*.4);o.m.rotation.y=t*.5;o.m.rotation.z=Math.sin(T*.5+o.f)*.02});pg(0);
  /* ---- pasear: a nivel de calle con el dedo, o en globo por todo el valle ---- */
  const VUE=[[-3.4,1.6,-2.6,14],[-1.2,1.8,-2.8,4],[1.6,1.4,-.6,-14],[2.6,2.4,-3.6,-20],[2.4,4.4,-6.0,-6],[-1.0,5.6,-7.4,10],[-1.8,7.0,-9.6,16],[.8,8.0,-11,0]];
  const vuelo=t=>{const f=Math.min(VUE.length-1.001,t*(VUE.length-1)),i=Math.floor(f),u=sua(f-i),a=VUE[i],b=VUE[i+1];return a.map((x,j)=>x+(b[j]-x)*u)};
  const PA=paseo(K,{an:5.4,pit:p=>p.y<-1?8:p.y>1.6?25:19,sube:1.2,giro:-5,sigue(A,dt){A.t=(A.t||0)+dt/44;if(A.t>=1){A.t=1;A.tren=0;op.alModo?.('fin')}const k=PARADAS.reduce((a,x,i)=>A.t>=x[1]-.07?i:a,-1);if(k!==A.k){A.k=k;if(k>=0)op.alParada?.(PARADAS[k][0])}},tren:A=>{const [x,y,z,g]=vuelo(A.t||0);return {p:V(x*.8,y,z),yaw:g,pit:24,an:6.2}}});ciu.tira=PARADAS;
  const corte=()=>encuadra([V(-5,BA+.4,FR),V(5,BA+.4,FR),V(-5,1.2,FR),V(5,1.2,FR)],0,7,K.zona(),1);
  ciu.abajo=()=>PA.s>TZ.sub[0]+.2&&PA.s<TZ.sub[1];ciu.dentro=s=>TZ.oculto.some(([a,b])=>s>a+.12&&s<b-.12);
  ciu.hacer=id=>{if(id==='tren'){PA.tren=PA.tren?0:1;PA.t=0;PA.k=-1;PA.v=0;return PA.tren?'tren':'paseo'}if(id==='sube'){const ab=ciu.abajo();PA.tren=0;PA.v=0;K.esperar(corte(),1.5);PA.s=ab?SU[5]:SU[6];op.suena?.('persiana');return 'paseo'}};
  ciu.entre=(a,b)=>quieto||SUBT(a)===SUBT(b)?null:corte();ciu.durEntre=1.3;
  ciu.toca=pr=>{pr({torre:1},{x:CAS[0],y:CAS[2],z:CAS[1],cg:1,sg:0},[-2.6,2.6,0,6.6,-2.0,1.9]);GL.forEach(o=>{const c=o.m.position;pr({globo:1},{x:c.x,y:c.y,z:c.z,cg:1,sg:0},[-.55,.55,0,1.7,-.55,.55])})};
  const quita=(e,del)=>ED.forEach(o=>{if(!o||o===e||o.lug)return;const t=e&&e.r!==4&&del(e,o.x,o.z,1.75)?.0001:1;o.T.G.scale.setScalar(t);o.F.G.scale.setScalar(t)});
  ciu.paso=(dt,T)=>{S.libre(quita);pg(T)}}
