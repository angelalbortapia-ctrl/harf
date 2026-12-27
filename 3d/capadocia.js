/* Harf · 3d/capadocia.js · Capadocia (B1): un valle de roca con el camino en curva, casas excavadas, chimeneas de hada y globos. El examen está en el castillo de Uçhisar.
   Los locales (planta baja) son los de siempre metidos en la roca; pisos, puntas y lo demás vienen de capadocia.bin (herramientas/taller/capadocia.py). */
const G=Math.PI/180,U=[[-3.0,.2,0,16],[-.9,-.25,.05,5],[1.25,-.2,.1,-4],[3.4,-.9,.45,-20],[2.7,-3.9,1.6,-12],[.55,-3.6,1.6,0],[-1.6,-3.75,1.65,8],[-3.6,-4.6,1.95,20],[-2.9,-7.4,3.1,12],[-.7,-7.1,3.15,2],[1.5,-7.2,3.2,-6],[3.6,-8.0,3.5,-20],[2.6,-10.6,4.5,-10],[.4,-10.4,4.55,0]],CAS=[-2.45,-11.5,4.7],X0=5.75,ZF=2.7,ZB=-13.4;
const VUELTA={4:[[4.95,-1.3,.8],[4.85,-2.6,1.35],[4.1,-3.35,1.6]],8:[[-5.05,-4.9,2.2],[-5.0,-6.2,2.8],[-4.3,-6.85,3.08]],12:[[5.05,-8.3,3.7],[4.95,-9.5,4.25],[4.0,-10.05,4.5]],14:[[-.9,-9.85,4.6],[-2.3,-9.75,4.7]]};
export const PARADAS=[['Göreme',.10],['Paşabağ',.36],['Güvercinlik Vadisi',.62],['Uçhisar',.93]];
export const mar=null,gaviotas=[0,9.5,-7,0,8,-3],petalos=[-5.5,5.5,-12,2.5],arriba=true,examen=V=>V(CAS[0],CAS[2]+2.9,CAS[1]+.4);
/* [local, tipo de roca, giro de color] */
export const piezas=[[7,0,0,0],[3,1,.5,0],[11,2,2.6,0],[13,0,-2.2,0],[19,1,2.4,0],[6,2,-1.6,0],[2,0,1.2,0],[1,1,2.8,0],[4,2,0,0],[3,0,-2.4,0],[12,1,-.6,0],[15,2,2.2,0],[17,0,0,0],[8,1,1.5,0]];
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
const ANC=[...U.flatMap(([x,z,y])=>[[x,z+.4,y,1.4],[x,z-.6,y,1.4]]),...Object.values(VUELTA).flat(),[...CAS,3],[CAS[0]-1.4,CAS[1],CAS[2]],[CAS[0]+1.3,CAS[1],CAS[2]],...[-5.6,-3,0,3,5.6].flatMap(x=>[[x,2.6,-.05],[x,1.4,0]]),[-5.6,-1,.5],[5.6,.3,.35],[-5.6,-2.6,1.3],[5.7,-4.4,2.3],[5.7,-6.4,3.2],[-5.7,-8.6,3.9],[-5.6,-11.2,5.3],[5.6,-11.6,5.3],[-5.4,-13.2,5.9],[0,-13.2,5.7],[5.4,-13.2,5.9],[3,-13.0,5.5],[0,-2.3,.85],[-3.4,-1.9,.65],[2.6,-2.45,.95],[0,-5.7,2.35],[-2.2,-5.8,2.4],[2.4,-5.8,2.45],[0,-9,3.9],[-2.6,-9.1,3.9],[2.4,-9.2,3.95]];
const alto=(x,z)=>peso(x,z,ANC)+(Math.sin(x*2.3+z*1.7)*.03+Math.sin(x*1.1-z*2.9)*.03);
const frente=u=>{const [x,z,y,g]=U[u-1],a=g*G;return [x+Math.sin(a)*.34,z+Math.cos(a)*.34,y]};
let CAMI=null;
export function traza({V,camino}){const K=[[-5.0,.75,0],[-4.2,.75,0]];for(let u=1;u<=14;u++){K.push(frente(u));(VUELTA[u]||[]).forEach(p=>K.push(p))}
  const P=[];for(let i=0;i<K.length-1;i++){const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],n=7;for(let j=0;j<n;j++){const t=j/n,f=m=>.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t*t+(3*b[m]-a[m]-3*c[m]+d[m])*t**3),x=f(0),z=f(1);P.push(V(x,alto(x,z)+.012,z))}}
  CAMI=P;return {N:14,lugar:u=>{const [x,z,,g]=U[u-1];return [x,-z,alto(x,z+.05)+.012,Math.min(3,(u-1)>>2),g*G]},...camino(P,U.map((_,i)=>{const [x,z]=frente(i+1);return V(x,alto(x,z),z)}))}}
export function vistas(V){const L=[V(-5.4,-.9,2.4),V(5.4,-.9,2.4),V(-5.4,6.6,-12.6),V(5.4,6.6,-12.6),V(CAS[0],9.9,CAS[1]),V(4,9.2,-10)];return {todo:{pts:L,yaw:11,pit:33},chica:{pts:L,yaw:9,pit:32},giro:[-46,46],alto:[12,58],caja:[-5,5,-.3,8,-12,2.6],sube:[0,1.1,-2.5]}}
const VR=`float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}vec3 li(vec3 c){return pow(c/255.,vec3(2.2));}vec3 madera(){vec2 p=vec2(vW.z+vW.x,vW.y);float o=sin(p.y*46.+sin(p.x*3.1)*1.6+sin(p.x*9.)*.3)*.5+.5;return mix(vec3(.235,.105,.045),vec3(.40,.20,.095),o)*.5;}`;
export function monta(K){const {THREE,V,esc,cam,lim,sua,tinte,noche,uT,nube1,NUB,FIN,pieza,ED,modelo,varios,mCol,mi,sombra,placa,op,ciu,mo,TZ,SU,LT,en,enRuta}=K,q=V(0,0,0),q2=V(0,0,0);
  /* ---- las casas: roca siempre, y piso y punta que se van excavando ---- */
  const TT=[1.62,1.76,1.70],bas=[0,1,2].map(k=>modelo('base'+k)),pis=[0,1,2].map(k=>modelo('piso'+k)),pun=[0,1,2].map(k=>modelo('punta'+k)),cer=modelo('cerrada');
  ED.forEach(e=>{if(!e)return;const k=piezas[e.u-1][1];e.alto=.74;e.tt=TT[k];e.vp=e.r?22:16;e.vy=-6;esc.remove(e.c.G);
    const g=(geo,ab)=>{const G=new THREE.Group(),lz={value:1},mt=mCol(lz),me=new THREE.Mesh(geo,mt);G.add(me);G.position.set(e.x,e.y+ab,e.z);G.rotation.y=e.g;esc.add(G);return {G,me,vi:me,a:null,lz,mt,mc:()=>mCol(lz)}};
    const b=g(bas[k],0);b.me.scale.x=e.u%2?1:-1;e.c=g(cer,0);e.F=g(pis[k],1.02);e.T=g(pun[k],1.02+.74);e.F.me.scale.x=e.T.me.scale.x=e.u%3?1:-1;const s=sombra(1.3,.62);en(e,0,.02,.12,s.position);s.rotation.y=e.g;esc.add(s)});
  /* ---- el valle ---- */
  const nx=74,nz=100,p=[],at=[],ix=[],cerca=(x,z)=>{let m=9;for(const c of CAMI){const d=Math.hypot(c.x-x,c.z-z);if(d<m)m=d}return m};
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=-X0+2*X0*i/nx,z=ZF+(ZB-ZF)*j/nz;p.push(x,alto(x,z),z);at.push(cerca(x,z),0)}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix.push(a,a+1,a+nx+2,a,a+nx+2,a+nx+1)}
  const orilla=(L)=>{const b=p.length/3;L.forEach(([x,z])=>{p.push(x,alto(x,z),z);at.push(0,1);p.push(x,-.95,z);at.push(0,1)});for(let i=0;i<L.length-1;i++){const a=b+i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}};
  orilla([...Array(nx+1)].map((_,i)=>[-X0+2*X0*i/nx,ZF]));orilla([...Array(nz+1)].map((_,i)=>[X0,ZF+(ZB-ZF)*i/nz]));orilla([...Array(nz+1)].map((_,i)=>[-X0,ZF+(ZB-ZF)*i/nz]));orilla([...Array(nx+1)].map((_,i)=>[-X0+2*X0*i/nx,ZB]));
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('at',new THREE.Float32BufferAttribute(at,2));g.setIndex(ix);g.computeVertexNormals();
  const val=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{tinte,uT,nub:nube1},side:THREE.DoubleSide,vertexShader:'attribute vec2 at;varying vec2 vA;varying vec3 vW;varying vec3 vN;void main(){vA=at;vN=normal;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 tinte;varying vec2 vA;varying vec3 vW;varying vec3 vN;'+NUB+VR+`void main(){if(vA.y>.5){vec3 r=mix(li(vec3(222.,176.,140.)),li(vec3(240.,214.,176.)),smoothstep(-.3,.3,sin(vW.y*11.+rn(vW.xz*2.+vW.y)*3.)));float b=smoothstep(-.42,-.36,vW.y);gl_FragColor=vec4(mix(madera(),r*(.55+.25*rn(vec2(vW.x+vW.z,vW.y)*7.)),b)*tinte,1.);}else{
vec3 n=normalize(vN);if(n.y<0.)n=-n;float l=.58+.55*max(0.,dot(n,normalize(vec3(-.55,.75,.5)))),f=rn(vW.xz*1.1),m=rn(vW.xz*12.)*.55+rn(vW.xz*36.)*.45;vec3 c=mix(li(vec3(236.,206.,162.)),li(vec3(222.,168.,132.)),smoothstep(.35,.75,f));c=mix(c,li(vec3(244.,226.,190.)),smoothstep(.0,.12,sin(vW.y*17.+f*4.)-.72)*.55);
float t=smoothstep(.0,.16,rn(vW.xz*1.7+7.)+.28*m-.76);c=mix(c,mix(li(vec3(150.,152.,76.)),li(vec3(190.,176.,96.)),m),t*.85*smoothstep(.75,.95,n.y));c*=(.80+.26*m)*l;
float ca=1.-smoothstep(.20,.31,vA.x+(m-.5)*.10);vec3 pc=li(vec3(248.,232.,200.))*(.80+.20*m);pc*=1.-.25*step(.965,h2(floor(vW.xz*26.)));c=mix(c,pc,ca);gl_FragColor=vec4(c*tinte*nb(),1.);}`+FIN}));val.frustumCulled=false;esc.add(val);
  /* ---- naturaleza ---- */
  const SO=[],estorba=[],pon=(k,L,so=.3)=>{const m=varios(k,L.map(([x,z,g=0,t=1])=>{if(so)SO.push([x,z,so*t]);return [x,alto(x,z)-.01,z,g,t]}));if(k!=='uchisar')L.forEach(([x,z],i)=>{const b=new THREE.Matrix4();m.getMatrixAt(i,b);estorba.push({m,i,x,z,b})});return m};
  pon('hada0',[[-5.1,-.9,1,.95],[5.3,-3.6,2,1.05],[-4.9,-9.6,0,1.1],[4.9,-11.9,2,1.0],[1.6,-12.6,1,1.05],[-.9,-2.1,.6,.62]],.45);pon('hada1',[[-5.15,-2.9,.3,1],[5.2,-6.2,2,1.1],[-4.9,-12.4,1,1.25],[3.4,-12.7,2.4,1.2],[2.0,-2.35,1,.60]],.7);pon('hada2',[[-5.0,-8.2,.4,1.05],[5.15,1.3,-.5,.85],[.1,-12.6,.2,1.15],[-2.4,-6.05,.2,.62],[5.0,-10.9,.5,.9]],.75);
  pon('risco',[[-4.7,-3.2,.75,.62],[-.2,-13.0,0,1.05],[4.6,-13.0,-.4,.9]].slice(1),1.1);pon('uchisar',[[CAS[0],CAS[1],.12,1.02]],1.9);
  pon('alamo',[[-4.75,1.55,0,1],[-5.2,.9,1,.85],[4.7,1.9,0,.95],[4.65,-5.25,0,.9],[5.2,-4.9,1,1.05],[-4.7,-7.55,2,.9],[3.6,-5.9,1,.75],[4.2,-9.1,0,.9],[-.55,-5.55,1,.62],[1.65,-9.35,1,.62]],.24);
  pon('cantaros',[[-2.05,1.55,0,1],[2.55,1.35,2,.9]],.34);pon('vid',[[.0,1.75,.05],[.9,1.75,.05],[.0,2.2,.05],[.9,2.2,.05],[1.8,2.2,.05],[-.9,2.2,.05]],.30);pon('alfombras',[[3.6,1.0,-.35,1],[-4.35,-5.55,.7,.8],[-.1,-8.95,.1,.8]],.35);
  pon('roquita',[[-3.9,1.9,0,1.2],[4.0,2.2,1,1],[2.1,-1.75,2,1],[-2.3,-2.0,3,1.2],[3.9,-6.9,0,1],[1.2,-5.3,2,1],[-1.4,-9.2,1,1],[-5.2,2.1,2,1.3],[5.2,-1.2,2,1.2],[.6,-2.0,1,.9]],.24);pon('caballo',[[-1.15,1.5,.5,1],[-3.3,1.35,2.6,.92]],.24);pon('pozo',[[-2.55,2.05,.3,1.1],[1.85,1.15,.7,1]],.3);
  {const c=new THREE.CircleGeometry(1,18);c.rotateX(-Math.PI/2);const m=new THREE.InstancedMesh(c,new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){float r=1.-smoothstep(.15,1.,length(v));gl_FragColor=vec4(.16,.07,.03,r*.42);}'}),SO.length),t=new THREE.Matrix4();SO.forEach(([x,z,a],i)=>m.setMatrixAt(i,t.makeScale(a,1,a*.8).setPosition(x,alto(x,z)+.03,z)));m.renderOrder=2;m.frustumCulled=false;esc.add(m)}
  {const c=placa('KAPADOKYA  B1',2.0,.19,'#C8901F','#3A2408',0,-.68,ZF+.012)}
  /* ---- globos: flotan sobre el valle; el rojo es el tuyo ---- */
  const GL=[[0,-1.2,8.2,-8.5,1.05],[1,3.6,7.4,-9.6,.95],[2,-4.4,6.4,-6.2,.82],[3,4.6,5.2,-3.0,.8],[1,-4.6,9.8,-11.5,.85],[2,1.6,9.9,-12.0,.9],[3,-1.9,11.0,-13.0,.7]].map(([k,x,y,z,s],i)=>{const m=new THREE.Mesh(modelo('globo'+k),mi);m.scale.setScalar(s);esc.add(m);return {m,x,y,z,f:i*1.9}});
  const pg=T=>GL.forEach((o,i)=>{const t=T*.09+o.f;o.m.position.set(o.x+Math.sin(t)*.7,o.y+Math.sin(T*.35+o.f)*.16+Math.sin(t*.7)*.35,o.z+Math.cos(t*.8)*.4);o.m.rotation.y=t*.5;o.m.rotation.z=Math.sin(T*.5+o.f)*.02});pg(0);
  /* ---- pasear en globo: recorre el valle siguiendo el camino ---- */
  const PA={s:0,v:0,p:0,tren:0,k:-1};
  ciu.tira=PARADAS;ciu.paseo={entra(u){PA.s=u===K.casa()&&!K.foco()?0:SU[u]||0;PA.v=0;PA.tren=1;PA.k=-1},mueve(dx,dy,u){PA.tren=0;PA.s=lim(PA.s+(-dx*.7+dy*1.1)*u*1.6,0,LT);PA.v=0},
    paso(dt){if(PA.tren){PA.s+=dt*LT/46;if(PA.s>=LT){PA.s=LT;PA.tren=0;op.alModo?.('fin')}}const k=PARADAS.reduce((a,x,i)=>PA.s/LT>=x[1]-.06?i:a,-1);if(k!==PA.k){PA.k=k;if(k>=0)op.alParada?.(PARADAS[k][0])}},
    S(){const z=K.zona(),k=Math.tan(cam.fov*Math.PI/360),asp=K.W()/K.H(),f=PA.s/LT,d=lim(5.2/2/k/asp,12,34);enRuta(PA.s,q);q.x*=.62;q.y+=1.15+.5*f;q.y+=((z.y0+z.y1)/2-.5)*2*k*d;return {yaw:Math.sin(f*Math.PI*3+.4)*20,pit:23+4*Math.sin(f*Math.PI*2),d,tgt:q2.copy(q)}},get e(){return PA}};
  ciu.hacer=id=>'paseo';
  ciu.toca=pr=>{pr({torre:1},{x:CAS[0],y:CAS[2],z:CAS[1],cg:1,sg:0},[-1.9,1.9,0,4.4,-1.4,1.3]);GL.forEach(o=>{const c=o.m.position;pr({globo:1},{x:c.x,y:c.y,z:c.z,cg:1,sg:0},[-.55,.55,0,1.7,-.55,.55])})};
  /* al ver una casa de cerca se quitan las puntas de enfrente que la taparían */
  let tapa=-1;const cero=new THREE.Matrix4().makeScale(0,0,0),libre=()=>{const v=K.modo()==='uno'?K.foco():0;if(v===tapa)return;tapa=v;const e=v&&ED[v],del=(x,z)=>{if(!e)return false;const a=(e.g*180/Math.PI+e.vy)*G,dx=x-e.x,dz=z-e.z,f=dx*Math.sin(a)+dz*Math.cos(a),l=dx*Math.cos(a)-dz*Math.sin(a);return f>.45&&f<9&&Math.abs(l)<1.75};
    estorba.forEach(o=>{o.m.setMatrixAt(o.i,del(o.x,o.z)?cero:o.b);o.m.instanceMatrix.needsUpdate=true});ED.forEach(o=>{if(!o||o===e)return;const t=del(o.x,o.z)?.0001:1;o.T.G.scale.setScalar(t);o.F.G.scale.setScalar(t)})};
  ciu.paso=(dt,T)=>{libre();pg(T)}}
