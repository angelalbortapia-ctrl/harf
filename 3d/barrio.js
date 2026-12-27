/* Harf · 3d/barrio.js · El barrio de A1 en maqueta viva. La forma y la luz vienen hechas de Blender (a1.bin y luz-*.webp);
   aquí solo se muestran, se mueven y se tocan. Lo usa content/calle.js. three 0.162 (MIT) va aparte en three.js. */
import * as THREE from './three.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),lim=(v,a,b)=>Math.min(b,Math.max(a,v)),sua=t=>{t=lim(t,0,1);return t*t*(3-2*t)},az=(a,b)=>a+Math.random()*(b-a);
const ATLAS=['suelo','b1','b2','b3','b4','b5','b6','b7','vida','comun'],HH=1,FH=.66;
/* mismo acomodo que barrio.py; aquí z = -y de Blender */
const F=[0,2.45,4.9,7.35],Z=[.05,1.62,3.19,4.76],PW=1.53,ALTO=[0,.64,.84,.62,.72,.9,.64,.86,.66,.74,.92,.8,.62,.9,.68,.78,.92,.68,.8,.64];
export const N=19;
function lugar(u){if(u<=5)return [-4.2+PW*(u-.5),F[0],Z[0],0];if(u<=10)return [4.2-PW*(u-5.5),F[1],Z[1],1];if(u<=15)return [-4.2+PW*(u-10.5),F[2],Z[2],2];return [{16:3.43,17:1.9,18:-1.9,19:-3.43}[u],F[3],Z[3],3]}
const RUTA=[[-4,.05,.27],[3.4,.05,.27],[3.8,.05,.36],[3.86,.05,.44],[3.86,1.62,-1.37],[3.8,1.62,-1.85],[3.4,1.62,-2.09],[-3.3,1.62,-2.09],[-3.8,1.62,-2.04],[-3.86,1.62,-2.01],[-3.86,3.19,-3.82],[-3.8,3.19,-4.3],[-3.4,3.19,-4.54],[3.4,3.19,-4.54],[3.8,3.19,-4.5],[3.86,3.19,-4.46],[3.86,4.76,-6.27],[3.8,4.76,-6.75],[3.4,4.76,-6.98],[-3.7,4.76,-6.98]].map(p=>V(...p));
const LR=[0];for(let i=1;i<RUTA.length;i++)LR.push(LR[i-1]+RUTA[i].distanceTo(RUTA[i-1]));const LT=LR[LR.length-1];
const enRuta=(s,o)=>{s=lim(s,0,LT);let i=1;while(i<LR.length-1&&LR[i]<s)i++;return o.copy(RUTA[i-1]).lerp(RUTA[i],(s-LR[i-1])/(LR[i]-LR[i-1]))};
/* qué tan adelante en el camino queda la puerta de cada unidad */
const SU=[0];for(let u=1;u<=N;u++){const [x,,,r]=lugar(u),i=[1,7,13,19][r],a=RUTA[i-1],b=RUTA[i];SU.push(LR[i-1]+lim((x-a.x)/(b.x-a.x),0,1)*(LR[i]-LR[i-1]))}

/* ---------- bajar y abrir ---------- */
async function baja(n,tipo,base,av){const r=await fetch(base+n);if(!r.ok)throw new Error('3d '+n+' '+r.status);const b=await r.blob();av&&av(b.size);
  if(tipo==='img')return b;const s=b.stream().pipeThrough(new DecompressionStream('gzip')),a=await new Response(s).arrayBuffer();return tipo==='json'?JSON.parse(new TextDecoder().decode(a)):a}
const foto=async(b,chico)=>{try{const o={imageOrientation:'none',premultiplyAlpha:'none',colorSpaceConversion:'none'};let i=await createImageBitmap(b,o);if(chico){const m=await createImageBitmap(i,{resizeWidth:i.width>>1,resizeHeight:i.height>>1,resizeQuality:'high'});i.close();i=m}return i}
  catch(_){const i=new Image();i.src=URL.createObjectURL(b);await i.decode();return i}};
export async function cargar(base,{avance,chico}={}){if(typeof DecompressionStream==='undefined')throw new Error('sin DecompressionStream');
  const P=[['a1.bin','bin',15e5],['vivos.bin','json',33e4],['moncho.glb','glb',53e4],...[...ATLAS,'vacio'].map(a=>['luz-'+a+'.webp','img',45e4])],tot=P.reduce((s,p)=>s+p[2],0);let va=0;const R={chico};
  await Promise.all(P.map(async([n,t,p])=>{let x;if(t==='glb'){const r=await fetch(base+n);if(!r.ok)throw new Error('3d '+n);x=await r.arrayBuffer();if(new Uint8Array(x,0,2)[0]===31)x=await new Response(new Blob([x]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}else x=await baja(n,t,base);if(t==='img')x=await foto(x,chico);R[n]=x;va+=p;avance&&avance(va/tot)}));return R}
function leer(buf){const d=new DataView(buf),n=d.getUint32(0,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),o=4+n,u8=new Uint8Array(buf);
  const col=(off,v,k,T)=>{const N=v*k,out=new Uint16Array(v*T);for(let c=0;c<k;c++){let a=0;for(let i=0;i<v;i++){const j=off+o+c*v+i,z=u8[j]|u8[j+N]<<8;a=(a+(z&1?-((z+1)>>1):z>>1))&65535;out[i*T+c]=a}}return out};
  return {lo:J.lo,es:J.es,p:J.p.map(q=>{const t=col(q.o,q.v,5,5),pos=new Uint16Array(q.v*4),uv=new Uint16Array(q.v*2);for(let i=0;i<q.v;i++){pos[i*4]=t[i*5];pos[i*4+1]=t[i*5+1];pos[i*4+2]=t[i*5+2];uv[i*2]=t[i*5+3];uv[i*2+1]=t[i*5+4]}return {n:q.n,a:q.a,pos,uv,idx:col(q.x,q.i,1,1),c:q.c,m:q.m,M:q.M}})}}

/* ---------- Moncho: lector chico de GLB con esqueleto ---------- */
function leerMoncho(buf){const d=new DataView(buf),n=d.getUint32(12,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,n))),o=28+n,K={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},T={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
  const at=i=>{const a=J.accessors[i],v=J.bufferViews[a.bufferView],A=T[a.componentType],k=K[a.type],b=o+(v.byteOffset||0)+(a.byteOffset||0);return new THREE.BufferAttribute(new A(buf.slice(b,b+k*a.count*A.BYTES_PER_ELEMENT)),k,!!a.normalized)};
  const nd=J.nodes.map(x=>{const b=new THREE.Bone();b.name=x.name||'';if(x.translation)b.position.fromArray(x.translation);if(x.rotation)b.quaternion.fromArray(x.rotation);if(x.scale)b.scale.fromArray(x.scale);return b});J.nodes.forEach((x,i)=>(x.children||[]).forEach(c=>nd[i].add(nd[c])));
  const sk=J.skins[0],hu=sk.joints.map(i=>nd[i]),im=at(sk.inverseBindMatrices).array,esq=new THREE.Skeleton(hu,hu.map((_,i)=>new THREE.Matrix4().fromArray(im,i*16))),G=new THREE.Group();J.scenes[J.scene||0].nodes.forEach(i=>G.add(nd[i]));
  const mt=[new THREE.MeshLambertMaterial({vertexColors:true}),new THREE.MeshPhongMaterial({vertexColors:true,shininess:90,specular:0x666666}),new THREE.MeshBasicMaterial({color:0xffffff})];
  J.meshes[0].primitives.forEach((p,i)=>{const g=new THREE.BufferGeometry(),a=p.attributes;g.setAttribute('position',at(a.POSITION));g.setAttribute('normal',at(a.NORMAL));g.setAttribute('color',at(a.COLOR_0));g.setAttribute('skinIndex',at(a.JOINTS_0));g.setAttribute('skinWeight',at(a.WEIGHTS_0));g.setIndex(at(p.indices));const m=new THREE.SkinnedMesh(g,mt[p.material]||mt[i]);m.frustumCulled=false;m.bind(esq,new THREE.Matrix4());G.add(m)});
  const cl={};J.animations.forEach(a=>{cl[a.name]=new THREE.AnimationClip(a.name,-1,a.channels.map(c=>{const s=a.samplers[c.sampler],q=c.target.path,TT=q==='rotation'?THREE.QuaternionKeyframeTrack:THREE.VectorKeyframeTrack,h=nd[c.target.node];return new TT(h.uuid+'.'+{translation:'position',rotation:'quaternion',scale:'scale'}[q],at(s.input).array,at(s.output).array,s.interpolation==='STEP'?THREE.InterpolateDiscrete:THREE.InterpolateLinear)}))});return {G,cl}}

export function crear(R,op={}){
  const cv=document.createElement('canvas');cv.style.cssText='display:block;width:100%;height:100%;touch-action:none;outline:0';
  const ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});ren.outputColorSpace=THREE.SRGBColorSpace;ren.toneMapping=THREE.NoToneMapping;ren.setClearColor(0,0);
  const quieto=!!op.quieto,esc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(21.5,1,2,140),maxA=Math.min(8,ren.capabilities.getMaxAnisotropy()||1);esc.matrixWorldAutoUpdate=true;
  const TX={};for(const a of [...ATLAS,'vacio']){const t=new THREE.Texture(R['luz-'+a+'.webp']);t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=maxA;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;TX[a]=t}
  /* ---- materiales: la luz ya viene pintada ---- */
  const tinte={value:new THREE.Color(1,1,1)},noche={value:0},uT={value:0},VS='varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',FIN='\n#include <colorspace_fragment>\n}';
  const sh=(u,fs,mas)=>new THREE.ShaderMaterial({uniforms:{tinte,...u},vertexShader:VS,fragmentShader:'uniform vec3 tinte;varying vec2 vU;varying vec3 vW;'+fs+FIN,side:THREE.DoubleSide,...mas});
  const MT={},MC={},MV={};for(const a of ATLAS){const map={value:TX[a]};MT[a]=sh({map},'uniform sampler2D map;void main(){gl_FragColor=vec4(texture2D(map,vU).rgb*tinte,1.);');
    MC[a]=()=>sh({map,corte:{value:99}},'uniform sampler2D map;uniform float corte;void main(){if(vW.y>corte)discard;float q=smoothstep(corte-.07,corte,vW.y);gl_FragColor=vec4(mix(texture2D(map,vU).rgb*tinte,vec3(1.,.86,.55),q*.55),1.);');
    MV[a]=()=>sh({map,noche,l:{value:1},corte:{value:99}},'uniform sampler2D map;uniform float l,noche,corte;void main(){if(vW.y>corte)discard;vec3 t=texture2D(map,vU).rgb;vec3 ap=t*vec3(.13,.19,.24)+vec3(.006,.012,.018),pr=mix(t,vec3(1.,.60,.17),.50+noche*.18)*(1.+max(l-1.,0.));gl_FragColor=vec4(mix(ap*tinte,pr,clamp(l,0.,1.)),1.);')}
  /* el piso cambia según haya casa baja o edificio en cada lugar */
  const LW=64,ll=new Uint8Array(LW*4*4).fill(255),lt=new THREE.DataTexture(ll,LW,4);lt.magFilter=lt.minFilter=THREE.LinearFilter;lt.needsUpdate=true;
  MT.suelo=sh({map:{value:TX.suelo},vacio:{value:TX.vacio},ll:{value:lt}},'uniform sampler2D map,vacio,ll;void main(){float y=-vW.z,r=step(1.36,y)+step(3.81,y)+step(6.26,y);float k=texture2D(ll,vec2((vW.x+4.3)/8.6,(r+.5)/4.)).r;gl_FragColor=vec4(mix(texture2D(vacio,vU).rgb,texture2D(map,vU).rgb,k)*tinte,1.);');
  const agua=sh({uT},`uniform float uT;float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){float arr=step(-.305,vW.y);vec2 q=vW.xz*vec2(3.,6.);float a1=rn(q+vec2(uT*.35,uT*.18)),a2=rn(q*2.1-vec2(uT*.28,-uT*.4)),o=a1*.6+a2*.4;vec3 b=mix(vec3(.004,.105,.135),vec3(.018,.27,.28),smoothstep(.3,.75,o));b=mix(b,vec3(.05,.42,.40),smoothstep(3.1,1.95,vW.z)*.38);
float br=smoothstep(.7,.92,o)*.10+pow(rn(q*vec2(3.,5.)+uT*.9),22.)*1.5;gl_FragColor=vec4(mix(mix(vec3(.004,.13,.15),vec3(.01,.2,.22),smoothstep(-.72,-.3,vW.y)),b+br*vec3(1.,.86,.66),arr)*tinte,1.);`);
  /* ---- piezas ---- */
  const D=leer(R['a1.bin']),P={},LO=V(...D.lo),ES=D.es,base=lugar(8);
  for(const m of D.p){const pos=new THREE.BufferAttribute(m.pos,4,true),uv=new THREE.BufferAttribute(m.uv,2,true),mn=V(...m.m).multiplyScalar(ES/65535).add(LO),mx=V(...m.M).multiplyScalar(ES/65535).add(LO),caja=new THREE.Box3(mn,mx),bs=new THREE.Box3(V(...m.m).divideScalar(65535),V(...m.M).divideScalar(65535)).getBoundingSphere(new THREE.Sphere());
    const geo=(a,b)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',pos);g.setAttribute('uv',uv);g.setIndex(new THREE.BufferAttribute(m.idx.subarray(a,b),1));g.boundingSphere=bs;return g};P[m.n]={n:m.n,a:m.a,caja,g:geo(0,m.c),v:m.c<m.idx.length?geo(m.c,m.idx.length):null}}
  R['a1.bin']=null;
  function pieza(n,dx=0,dy=0,dz=0){const p=P[n],G=new THREE.Group(),me=new THREE.Mesh(p.g,n==='agua'?agua:MT[p.a]);me.position.copy(LO);me.scale.setScalar(ES);G.add(me);let vi=null;if(p.v){vi=new THREE.Mesh(p.v,MV[p.a]());vi.position.copy(LO);vi.scale.setScalar(ES);G.add(vi)}G.position.set(dx,dy,dz);esc.add(G);[me,vi].forEach(x=>{if(x){x.matrixAutoUpdate=false;x.updateMatrix()}});return {G,me,vi,a:p.a,caja:p.caja,mt:me.material}}
  const FIJO={};['terreno','agua','torre_0','torre_1','torre_2','vida_0','vida_1','vida_2','vida_3','tranvia','bote','vapur'].forEach(n=>{FIJO[n]=pieza(n)});
  /* ---- edificios: L planta baja, F piso, T remate; casa cerrada, local vacío y andamio se comparten ---- */
  const ED=[null];for(let u=1;u<=N;u++){const [x,y,z,r]=lugar(u),d=[x-base[0],z-base[2],-(y-base[1])],e={u,x,y:z,z:-y,r,s:SU[u],alto:ALTO[u],L:pieza('L'+u),F:pieza('F'+u),T:pieza('T'+u),c:pieza('c'+u%4,...d),oo:pieza('oo',...d),ob:pieza('ob',...d),luz:[1,1,1],lu:[1,1,1],n:0,d:0,cur:0};ED.push(e)}
  const obY=(e,alt,k)=>{/* el andamio nace en HH sobre el piso: lo subo y lo estiro al alto de ese piso */const y0=base[2]+HH;e.ob.G.scale.y=k;e.ob.G.position.y=(e.y+HH+alt)-y0*k};
  const ve=(p,si)=>{p.G.visible=si};
  function acomoda(e){const n=e.n,d=e.d;ve(e.c,!d&&!n&&!e.cur);ve(e.oo,!d&&!n&&e.cur);ve(e.L,d||n>0);ve(e.F,d||n>1);ve(e.T,d);ve(e.ob,!d&&(n>0||e.cur));if(n>1)obY(e,e.alto,1);else obY(e,0,e.alto/FH);const v=d||n||e.cur?255:0,x0=Math.round((e.x-PW/2+4.3)/8.6*LW),x1=Math.round((e.x+PW/2+4.3)/8.6*LW);for(let i=Math.max(0,x0);i<Math.min(LW,x1);i++)for(let c=0;c<4;c++)ll[(e.r*LW+i)*4+c]=v;lt.needsUpdate=true}
  function pon(L){L.forEach((q,i)=>{const e=ED[i+1];if(!e||e.sube)return;Object.assign(e,{n:q.d?3:Math.min(2,q.n),d:!!q.d,cur:!!q.cur});e.luz=q.luz.slice(0,3);if(!e.lista){e.lu=e.luz.slice();e.lista=1}acomoda(e);if(q.cur)casa=e.u});hayGente()}
  let casa=1;
  /* ---- figuras con color por vértice ---- */
  const dl=new THREE.DirectionalLight(0xffd6a6,2.7),hl=new THREE.HemisphereLight(0xdfe6f5,0x9c8468,1.75);dl.position.set(-12,12,12);esc.add(dl,hl);
  const mv=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),GV={},b64=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)},lin=Array.from({length:256},(_,i)=>{const v=i/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}),VI=R['vivos.bin'];
  for(const k in VI){if(k==='_due')continue;const d=VI[k],g=new THREE.BufferGeometry(),f=s=>{const p=b64(s,Int16Array),q=new Float32Array(p.length);for(let i=0;i<p.length;i++)q[i]=p[i]/20000;return new THREE.BufferAttribute(q,3)},c=b64(d.c,Uint8Array),cf=new Float32Array(c.length);for(let i=0;i<c.length;i++)cf[i]=lin[c[i]];g.setAttribute('position',f(d.p));g.setAttribute('normal',new THREE.BufferAttribute(b64(d.n,Int8Array),3,true));g.setAttribute('color',new THREE.BufferAttribute(cf,3));g.setIndex(new THREE.BufferAttribute(b64(d.i,Uint16Array),1));if(d.q)g.morphAttributes.position=[f(d.q)];GV[k]=g}
  const mm=k=>new THREE.Mesh(GV[k],mv);
  const sg=new THREE.CircleGeometry(1,20);sg.rotateX(-Math.PI/2);const sm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){float r=1.-smoothstep(.15,1.,length(v));gl_FragColor=vec4(.10,.06,.03,r*.5);}',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const sombra=(a,b)=>{const s=new THREE.Mesh(sg,sm);s.scale.set(a,1,b);s.renderOrder=2;s.position.y=.012;return s};
  function muneco(v){const G=new THREE.Group(),cu=new THREE.Group(),pt=['d','i'].map(l=>mm(`g${v}_p${l}`)),br=['d','i'].map(l=>mm(`g${v}_b${l}`));pt.forEach((m,j)=>m.position.set(j?-.026:.026,.17,0));br.forEach((m,j)=>m.position.set(j?-.052:.052,.275,0));cu.add(mm(`g${v}_c`),...pt,...br);G.add(cu,sombra(.085,.085));esc.add(G);return {G,cu,pt,br,fase:v,osc:0,rot:0}}
  const paso2=(h,dt,w,v)=>{h.fase+=dt*(w?v*46:0);h.osc+=((w?1:0)-h.osc)*Math.min(1,dt*8);const a=Math.sin(h.fase)*.55*h.osc;h.pt[0].rotation.x=a;h.pt[1].rotation.x=-a;h.br[0].rotation.x=-a*.8;h.br[1].rotation.x=a*.8;h.cu.position.y=Math.abs(Math.cos(h.fase))*.008*h.osc};
  const gira=(h,r,k)=>{let d=r-h.rot;d=Math.atan2(Math.sin(d),Math.cos(d));h.rot+=d*k;h.G.rotation.y=h.rot};
  const gente=[];for(let i=0;i<10;i++){const h=muneco(i%6);Object.assign(h,{s:LT*(i+.4)/10,dir:i%2?1:-1,vel:.17+(i*37%10)/130,lado:((i*53)%7-3)*.018,pausa:0,m:'anda',t:0});gente.push(h)}
  /* dueños: saludan desde la puerta */
  const DU=VI._due.map(([u,q,x,y,z,r],i)=>{const m=new THREE.Mesh(GV['d_'+q],mv),G=new THREE.Group();if(GV['d_'+q].morphAttributes.position){m.updateMorphTargets();m.morphTargetInfluences[0]=0}G.add(m,sombra(.09,.09));G.position.set(x,y,z);G.rotation.y=r;esc.add(G);return {u,m,G,r,f:i*1.7,sal:0,y}});
  const AL=muneco(6);AL.G.visible=false;const LA=Array.from({length:7},()=>{const m=mm('ladrillo');m.visible=false;esc.add(m);return {m,t:1}});
  const gav=Array.from({length:6},(_,i)=>{const G=new THREE.Group(),a=mm('gav_a'),b=mm('gav_a');b.scale.x=-1;G.add(mm('gav_c'),a,b);G.scale.setScalar(1.3);esc.add(G);return {G,a,b,r:1.9+i*.5,h:i<4?7.9+(i*1.7%2):1.5+i*.12,v:.32-i*.025,f:i*1.9,c:i<4?V(0,0,-8.4):V(-.6,0,2.4)}});
  /* reloj de la relojería: la hora de Estambul */
  const mh=mm('man_h'),mn=mm('man_m'),L9=lugar(9);mh.position.set(L9[0],L9[2]+HH+.40,-L9[1]+.053);mn.position.copy(mh.position).add(V(0,0,.006));esc.add(mh,mn);
  const hc=(()=>{const n=64,d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=Math.hypot(x-31.5,y-31.5)/31.5,i=(y*n+x)*4;d[i]=d[i+1]=d[i+2]=255;d[i+3]=255*Math.max(0,1-r)**1.6}const t=new THREE.DataTexture(d,n,n);t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t})(),nube=c=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:hc,transparent:true,depthWrite:false,color:c}));esc.add(s);return s};
  const chi=[2,6,10,14,16].map(u=>{const [x,y,z]=lugar(u),i=u%2;return [x+(i?.57:.55),z+HH+ALTO[u]+.56,-(y+.83),u]}),humo=[...chi.flatMap(([x,y,z,u],j)=>Array.from({length:5},(_,i)=>({s:nube(0xfff6ea),o:V(x,y,z),f:i/5+j*.17,u}))),...Array.from({length:7},(_,i)=>({s:nube(0xeef0f0),o:V(-.12,.62,3.55),f:i/7,bar:1}))];
  const polvo=Array.from({length:30},()=>({s:nube(0xe9d9bf),t:1,v:V(0,0,0)}));polvo.forEach(p=>p.s.visible=false);let ip=0;
  const echaPolvo=(x,y,z,n,w=.75)=>{for(let i=0;i<n;i++){const p=polvo[ip=(ip+1)%polvo.length];p.t=0;p.s.visible=true;p.s.position.set(x+az(-w,w),y+az(0,.08),z+az(-.05,.15));p.v.set(az(-.25,.25),az(.1,.34),az(.2,.5))}};
  const brillos=Array.from({length:26},()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:hc,transparent:true,depthWrite:false}));s.visible=false;esc.add(s);return {s,t:1,v:V(0,0,0)}});let ib=0;
  const fiesta=(x,y,z)=>{const c=[0xffc94a,0xe2563b,0x2fa39b,0xf08bb0,0x5b8fd6];for(let i=0;i<24;i++){const p=brillos[ib=(ib+1)%brillos.length];p.t=0;p.s.visible=true;p.s.material.color.set(c[i%5]);p.s.position.set(x+az(-.5,.5),y,z);p.v.set(az(-.7,.7),az(.9,1.9),az(.1,.8))}};
  /* ---- Moncho ---- */
  const MO=leerMoncho(R['moncho.glb']),mo={G:new THREE.Group(),s:SU[1],lado:-.10,rot:0,m:'mira',t:2,sig:[],x:0,z:0},mix=new THREE.AnimationMixer(MO.G),AC={};for(const k in MO.cl){const a=AC[k]=mix.clipAction(MO.cl[k]);if(['sienta','echa','salta'].includes(k)){a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=true}}
  mo.G.add(MO.G,sombra(.15,.24));mo.G.scale.setScalar(.34);mo.G.children[1].scale.set(.30,1,.46);mo.G.children[1].position.y=.03;esc.add(mo.G);let acA=null;
  const accion=(n,f=.2)=>{const a=AC[n];if(!a||a===acA)return;a.reset().setEffectiveWeight(1).setEffectiveTimeScale(1).play();if(acA)acA.crossFadeTo(a,f,false);acA=a};accion('mira');
  /* ---- cámara ---- */
  const C={yaw:8,pit:31,d:46,tgt:V(0,3,-2.9)},M={...C,tgt:C.tgt.clone()};let W=1,H=1,zona={x0:0,y0:0,x1:1,y1:1},vy=0,vp=0,dTodo=46,modo='todo',foco=0,libre=0,lento=4.2;
  const TODO=[V(-4.6,-1.08,4.6),V(4.6,-1.08,4.6),V(-4.3,Z[3]+2.5,-7.6),V(4.3,Z[3]+2.5,-7.6),V(0,Z[3]+4.9,-8.53)],CHICA=[V(-4.35,-.72,3.6),V(4.35,-.72,3.6),V(-4.2,Z[3]+2.3,-7.6),V(4.2,Z[3]+2.3,-7.6),V(0,Z[3]+4.85,-8.53)];
  const dirC=(y,p,o)=>{y*=Math.PI/180;p*=Math.PI/180;return o.set(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p))},tmp=V(0,0,0),cT=new THREE.PerspectiveCamera();
  function poneC(c,S){dirC(S.yaw,S.pit,tmp);c.position.copy(S.tgt).addScaledVector(tmp,S.d);c.up.set(0,1,0);c.lookAt(S.tgt);c.updateMatrixWorld()}
  function encuadra(pts,yaw,pit,z=zona,mar=1){const S={yaw,pit,d:40,tgt:pts.reduce((a,p)=>a.add(p),V(0,0,0)).multiplyScalar(1/pts.length)};cT.fov=cam.fov;cT.aspect=W/H;cT.near=.5;cT.far=300;cT.updateProjectionMatrix();const cx=z.x0+z.x1-1,cy=1-z.y0-z.y1,w=(z.x1-z.x0)*2*mar,h=(z.y1-z.y0)*2*mar,r=V(0,0,0),u=V(0,0,0);
    for(let i=0;i<14;i++){poneC(cT,S);let x0=9,x1=-9,y0=9,y1=-9;for(const p of pts){r.copy(p).project(cT);x0=Math.min(x0,r.x);x1=Math.max(x1,r.x);y0=Math.min(y0,r.y);y1=Math.max(y1,r.y)}const a=Math.tan(cam.fov*Math.PI/360)*S.d;r.setFromMatrixColumn(cT.matrixWorld,0);u.setFromMatrixColumn(cT.matrixWorld,1);S.tgt.addScaledVector(r,((x0+x1)/2-cx)*a*cT.aspect).addScaledVector(u,((y0+y1)/2-cy)*a);S.d*=lim(Math.max((x1-x0)/w,(y1-y0)/h),.5,2)}return S}
  const irA=(S,ya)=>{M.yaw=S.yaw;M.pit=S.pit;M.d=S.d;M.tgt.copy(S.tgt);vy=vp=0;if(ya){Object.assign(C,{yaw:S.yaw,pit:S.pit,d:S.d});C.tgt.copy(S.tgt)}};
  function vista(v,ya,loc){libre=0;if(typeof v==='number'){modo='uno';foco=v;const e=ED[v],h=loc?HH+.12:e.d?HH+e.alto+.62:e.n||e.cur?HH+(e.n>1?e.alto:0)+.75:1.4,z=e.z,q=[V(e.x-.84,e.y-.02,z+.5),V(e.x+.84,e.y-.02,z+.5),V(e.x-.80,e.y+h,z-.3),V(e.x+.80,e.y+h,z-.3)];irA(encuadra(q,e.x>2.5?-9:e.x<-2.5?9:-7,loc?13:19,zona,.94),ya)}
    else{modo=v;foco=0;const S=encuadra(v==='chica'?CHICA:TODO,v==='chica'?8:13,v==='chica'?29:31);if(v!=='chica')dTodo=S.d;irA(S,ya)}}
  /* ---- dedo ---- */
  const dd=new Map();let mov=0,t0=0,ang=0;const ray=new THREE.Raycaster(),v2=new THREE.Vector2(),cerca=()=>C.d<dTodo*.52;
  const pan=(dx,dy)=>{const k=Math.tan(cam.fov*Math.PI/360)*C.d*2/H,r=V(0,0,0).setFromMatrixColumn(cam.matrixWorld,0),p=C.pit*Math.PI/180,sl=V(0,1.57,-2.45).normalize(),up=sl.y*Math.cos(p)+(-sl.z)*Math.sin(p);M.tgt.addScaledVector(r,-dx*k).addScaledVector(sl,dy*k/up);M.tgt.set(lim(M.tgt.x,-4,4),lim(M.tgt.y,-.5,8.5),lim(M.tgt.z,-9,3.6));C.tgt.copy(M.tgt)};
  cv.addEventListener('pointerdown',e=>{if(modo==='chica'||op.fijo?.())return;try{cv.setPointerCapture(e.pointerId)}catch(_){}dd.set(e.pointerId,[e.clientX,e.clientY]);if(dd.size===1){mov=0;t0=performance.now();vy=vp=0}});
  cv.addEventListener('pointermove',e=>{const a=dd.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];
    if(dd.size===1){mov+=Math.abs(dx)+Math.abs(dy);if(mov>7){libre=1;if(cerca())pan(dx,dy);else{vy=-dx*.17;vp=dy*.11;M.yaw=lim(M.yaw+vy,-44,44);M.pit=lim(M.pit+vp,11,52);C.yaw+=(M.yaw-C.yaw)*.6;C.pit+=(M.pit-C.pit)*.6}op.alMover?.()}a[0]=e.clientX;a[1]=e.clientY}
    else{mov=99;libre=1;const o=[...dd].find(([k])=>k!==e.pointerId)[1],an=Math.hypot(a[0]-o[0],a[1]-o[1]),g0=Math.atan2(a[1]-o[1],a[0]-o[0]);a[0]=e.clientX;a[1]=e.clientY;const d=Math.hypot(a[0]-o[0],a[1]-o[1]);let g=Math.atan2(a[1]-o[1],a[0]-o[0])-g0;g=Math.atan2(Math.sin(g),Math.cos(g));if(an>10){M.d=lim(M.d*an/d,5.5,dTodo*1.12);C.d=M.d;M.yaw=lim(M.yaw+g*57,-44,44);C.yaw=M.yaw}pan(dx/2,dy/2);op.alMover?.()}});
  const fin=e=>{if(dd.delete(e.pointerId)&&!dd.size&&mov<8&&performance.now()-t0<600&&e.type==='pointerup'){const q=tocado(e.clientX,e.clientY);if(q){if(q.moncho)saluda();op.alTocar?.(q)}}};cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
  cv.addEventListener('wheel',e=>{if(modo==='chica')return;e.preventDefault();libre=1;M.d=lim(M.d*(1+e.deltaY*.0012),5.5,dTodo*1.12);op.alMover?.()},{passive:false});
  function tocado(x,y){const r=cv.getBoundingClientRect(),q=V(0,0,0);v2.set((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2);ray.setFromCamera(v2,cam);if(ray.ray.distanceToPoint(q.copy(mo.G.position).add(V(0,.14,0)))<.10+.010*C.d)return {moncho:1};
    let me=null,dm=1e9;const b=new THREE.Box3();const prueba=(o,x0,x1,y0,y1,z0,z1)=>{b.min.set(x0,y0,z0);b.max.set(x1,y1,z1);const h=ray.ray.intersectBox(b,q);if(h){const d=h.distanceTo(ray.ray.origin);if(d<dm){dm=d;me={...o,y:h.y}}}};
    for(let u=1;u<=N;u++){const e=ED[u],h=e.d?HH+e.alto+.5:e.n>1?HH+e.alto+.8:e.n||e.cur?HH+e.alto:1.35;prueba({u},e.x-.765,e.x+.765,e.y,e.y+h,e.z-1.08,e.z+.18)}
    prueba({torre:1},-1.05,1.05,Z[3],Z[3]+4.7,-9.6,-7.5);const tx=FIJO.tranvia.G.position.x;prueba({tranvia:1},tx-.72,tx+.72,0,.65,.72,1.14);const bx=FIJO.vapur.G.position.x;prueba({barco:1},bx-1.25,bx+1.25,-.3,.6,3.3,3.8);prueba({suelo:1},-4.3,4.3,-1,.05,-1.3,1.95);prueba({suelo:1},-4.3,4.3,-1,Z[1],-3.8,-1.36);prueba({suelo:1},-4.3,4.3,-1,Z[2],-6.25,-3.81);prueba({suelo:1},-4.3,4.3,-1,Z[3],-9.9,-6.26);
    if(!me||me.suelo)return null;if(me.u){const e=ED[me.u],y=me.y-e.y;me.p=y<HH?0:y<HH+e.alto?1:2}return me}
  /* ---- la hora: siempre claro, cambia el tono ---- */
  const TON=[[0,.90,.89,.98,1],[5.5,.93,.90,.97,.8],[7,1,.94,.89,.2],[9.5,1,.985,.96,0],[15.5,1,1,.99,0],[17.8,1,.94,.85,.25],[19.2,.98,.88,.83,.7],[20.5,.91,.89,.97,1],[24,.90,.89,.98,1]];let hora=null;
  function ponHora(h){const d=new Date();if(h==null)h=hora==null?d.getHours()+d.getMinutes()/60:hora;else hora=h;let i=1;while(TON[i][0]<h)i++;const a=TON[i-1],b=TON[i],k=(h-a[0])/(b[0]-a[0]||1),m=j=>a[j]+(b[j]-a[j])*k;tinte.value.setRGB(m(1)**1.6,m(2)**1.6,m(3)**1.6);noche.value=m(4);dl.color.setRGB(1,.84,.62).multiply(tinte.value);hl.intensity=1.75;
    const f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hour12:false}).format(d).split(':').map(Number);mn.rotation.z=-f[1]*Math.PI/30;mh.rotation.z=-((f[0]%12)+f[1]/60)*Math.PI/6;return m(4)}
  ponHora();
  /* ---- gente ---- */
  let hasta=LT;function hayGente(){DU.forEach(d=>{const e=ED[d.u];d.G.visible=e.d||e.n>0})}
  const q0=V(0,0,0),q1=V(0,0,0),abiertos=()=>ED.filter(e=>e&&(e.d||e.n>0));
  function anda(h,dt,v,dir){h.s+=dir*v*dt;enRuta(h.s,q0);enRuta(h.s+dir*.12,q1);const dx=q1.x-q0.x,dz=q1.z-q0.z,L=Math.hypot(dx,dz)||1;h.G.position.set(q0.x+dz/L*h.lado*dir,q0.y,q0.z-dx/L*h.lado*dir);if(L>.02)gira(h,Math.atan2(dx,dz),.16)}
  function hacia(h,dt,x,z,v){const p=h.G.position,dx=x-p.x,dz=z-p.z,L=Math.hypot(dx,dz);if(L<.02)return true;const k=Math.min(1,v*dt/L);p.x+=dx*k;p.z+=dz*k;gira(h,Math.atan2(dx,dz),.2);return false}
  function gentePaso(dt){for(const h of gente){
      if(h.m==='anda'){if(h.pausa>0){h.pausa-=dt;paso2(h,dt,0,h.vel);if(h.pausa<=0&&h.pide){const e=h.pide;h.pide=null;entraA(h,e)}continue}if(h.meta!=null){h.dir=Math.sign(h.meta-h.s)||1;if(Math.abs(h.meta-h.s)<.05){h.m='va';h.meta=null;continue}}anda(h,dt,h.prisa||h.vel,h.dir);paso2(h,dt,1,h.prisa||h.vel);if(h.s>=LT||h.s<=0){h.s=lim(h.s,0,LT);h.dir*=-1;h.pausa=.8}else if(h.meta==null&&Math.random()<dt*.035)h.pausa=az(1.5,4);else if(h.meta==null&&Math.random()<dt*.028){const A=abiertos().filter(e=>Math.abs(e.s-h.s)<4);if(A.length)entraA(h,A[Math.random()*A.length|0])}}
      else if(h.m==='va'){const e=h.e;if(hacia(h,dt,e.x+h.dx,e.z-.05,.22)){h.m='dentro';h.t=az(4,8);op.alEntrar?.(e.u)}paso2(h,dt,1,.22)}
      else if(h.m==='dentro'){h.t-=dt;gira(h,Math.PI,.1);paso2(h,dt,0,.2);h.cu.rotation.y=Math.sin(h.t*1.3)*.25;if(h.t<=0){h.cu.rotation.y=0;h.m='sale'}}
      else if(h.m==='sale'){enRuta(h.s,q0);if(hacia(h,dt,q0.x,q0.z,.22)){h.m='anda';h.prisa=0;h.dir=Math.random()<.5?1:-1}paso2(h,dt,1,.22)}}}
  function entraA(h,e){h.e=e;h.dx=az(-.1,.45);h.meta=e.s+h.dx*(e.r%2?-1:1);h.pausa=0}
  function entra(u){const e=ED[u];if(!e)return;const L=gente.filter(h=>h.m==='anda').sort((a,b)=>Math.abs(a.s-e.s)-Math.abs(b.s-e.s)).slice(0,2);L.forEach((h,i)=>{if(Math.abs(h.s-e.s)>2.2)h.s=lim(e.s+(i?1.5:-1.5),0,LT);h.prisa=.42;entraA(h,e);h.dx=i?.42:.05});DU.forEach(d=>{if(d.u===u)d.sal=5})}
  /* ---- Moncho: anda solo, juega, huele, se sienta y se echa cerca del local que sigue ---- */
  function piensa(){const c=SU[casa]+.0,lej=Math.abs(mo.s-c);if(quieto)return {m:'sentado',t:1e9};if(lej>5)return {m:'corre',a:c+az(-.5,.5)};const x=Math.random();
    if(lej>1.6)return {m:'camina',a:c+az(-.6,.6)};if(x<.30)return {m:'camina',a:lim(c+az(-1.5,1.5),0,LT)};if(x<.40)return {m:'corre',a:lim(c+az(-1.6,1.6),0,LT)};if(x<.52)return {m:'huele',t:az(2,4)};if(x<.62)return {m:'juega',t:2.6};if(x<.80)return {m:'sienta',t:.7,s:{m:'sentado',t:az(4,8)}};if(x<.90)return {m:'echa',t:.9,s:{m:'echado',t:az(5,9),s:noche.value>.6||Math.random()<.3?{m:'duerme',t:az(6,12)}:null}};return {m:'jadea',t:az(2,4)}}
  function hazM(o){mo.m=o.m;mo.a=o.a;mo.t=o.t==null?1e9:o.t;mo.sg=o.s||null;mo.dir=o.a!=null?Math.sign(o.a-mo.s)||1:mo.dir||1;accion(o.m==='salta'?'salta':o.m)}
  function monchoPaso(dt){const v={camina:.39*.34*1.25,corre:1.7*.34*.95}[mo.m];if(v){anda(mo,dt,v,mo.dir);acA&&acA.setEffectiveTimeScale(mo.m==='camina'?1.25:.95);if((mo.a-mo.s)*mo.dir<=0){mo.t=0}}
    else{mo.t-=dt;if(['sentado','echado','duerme','mira','jadea','ladra','sienta','echa','rasca'].includes(mo.m))gira(mo,C.yaw*Math.PI/180*.6,.06)}
    if(mo.t<=0)hazM(mo.sg||(Math.random()<.5&&mo.m!=='mira'?{m:'mira',t:az(1.5,3.5)}:piensa()));mix.update(quieto?0:dt)}
  function saluda(){hazM({m:'ladra',t:1,s:{m:'salta',t:.7,s:{m:'juega',t:2.6}}});op.suena?.('ladra')}
  function festeja(){hazM({m:'salta',t:.7,s:{m:'juega',t:2.6,s:{m:'jadea',t:3}}})}
  function traeMoncho(u,junto){casa=u;const c=SU[u];if(junto&&Math.abs(mo.s-c)>1.2)mo.s=lim(c-.9,0,LT);hazM({m:Math.abs(mo.s-c)>2?'corre':'camina',a:c+(ED[u].r%2?.34:-.34)*-1,s:{m:'sienta',t:.7,s:{m:'sentado',t:9}}})}
  /* ---- se levanta un piso ---- */
  let OBRA=null;
  function construye(u,j,listo){const e=ED[u];if(!e||quieto){listo?.();return}if(OBRA)acaba();const q=j===0?e.L:j===1?e.F:e.T;if(!q){listo?.();return}
    e.sube=1;const y0=j===0?e.y:j===1?e.y+HH-.03:e.y+HH+e.alto-.03,y1=j===0?e.y+HH+.02:j===1?e.y+HH+e.alto:e.y+HH+e.alto+.75,mc=MC[q.a]();ve(e.c,false);ve(e.L,j>0);ve(e.F,j>1);ve(e.T,false);ve(q,true);q.me.material=mc;if(q.vi)q.vi.material.uniforms.l.value=0;ve(e.oo,j===0);ve(e.ob,true);if(j===0)obY(e,0,e.alto/FH);else obY(e,j===1?0:e.alto,j===1?e.alto/FH:1);
    OBRA={e,j,q,mc,y0,y1,t:0,dur:j===0?3.4:4.2,listo,g:0,l:0};AL.G.visible=true;AL.G.position.set(e.x-.3,(j===2?e.y+HH+e.alto:e.y+HH)+.02,e.z+.16);AL.rot=AL.G.rotation.y=Math.PI}
  function acaba(){const o=OBRA;if(!o)return;OBRA=null;const e=o.e;o.q.me.material=o.q.mt;o.mc.dispose();if(o.q.vi)o.q.vi.material.uniforms.corte.value=99;AL.G.visible=false;e.sube=0;e.n=Math.max(e.n,o.j+1);if(o.j===2){e.d=true;e.n=3}acomoda(e);hayGente();o.listo?.()}
  function obraPaso(dt,T){const o=OBRA;if(!o)return;o.t+=dt;const k=lim((o.t-.7)/o.dur,0,1),h=o.y0+(o.y1-o.y0)*k;o.mc.uniforms.corte.value=h;if(o.q.vi)o.q.vi.material.uniforms.corte.value=h;
    AL.G.position.x=o.e.x-.38+.76*(.5-.5*Math.cos(o.t*1.5));const vx=Math.sin(o.t*1.5);AL.G.rotation.y=Math.abs(vx)>.5?Math.sign(vx)*Math.PI*.5+Math.PI*.0:Math.PI*.8;const g=Math.sin(o.t*13);AL.br[0].rotation.x=-1.5+g*.7;AL.pt[0].rotation.x=vx*.4*Math.sin(o.t*9);AL.pt[1].rotation.x=-AL.pt[0].rotation.x;
    const golpe=Math.floor(o.t*13/(2*Math.PI));if(golpe!==o.g&&k<1){o.g=golpe;if(golpe%2)op.suena?.('martillo');echaPolvo(AL.G.position.x,h,o.e.z+.08,1,.1)}
    if(k<1&&o.t-o.l>.42){o.l=o.t;const l=LA.find(x=>x.t>=1);if(l){l.t=0;l.a=V(o.e.x+az(.4,.7),o.e.y+.1,o.e.z+.45);l.b=V(o.e.x+az(-.6,.6),h,o.e.z+.02);l.m.visible=true}}
    if(k>=1&&!o.f){o.f=1;echaPolvo(o.e.x,o.y1,o.e.z+.1,12);fiesta(o.e.x,o.y1,o.e.z+.2);op.suena?.('listo');ve(o.e.ob,false);AL.G.position.y=o.e.y;AL.G.position.z=o.e.z+.42;AL.G.position.x=o.e.x+.5;festeja()}
    if(o.f){AL.G.rotation.y=.3;AL.br[0].rotation.x=-2.6+Math.sin(T*9)*.35;AL.pt[0].rotation.x=AL.pt[1].rotation.x=0;AL.cu.position.y=Math.abs(Math.sin(T*6))*.03;if(o.q.vi)o.q.vi.material.uniforms.l.value=sua((o.t-.7-o.dur-.2)/.8)*1.0;if(o.t>o.dur+2.6)acaba()}}
  /* se prende la luz de un piso (o de todos) con un destello */
  function prende(u,ps){const e=ED[u];if(!e)return;(ps||[0,1,2]).forEach((j,i)=>{e.lu[j]=0;e.luz[j]=1;e['b'+j]=-.35*i;e.anim=1});DU.forEach(d=>{if(d.u===u)d.sal=5});op.suena?.('luz')}
  /* ---- cada cuadro ---- */
  const TR={x:0,dir:1,pausa:2,v:0},st=sombra(.86,.34);esc.add(st);const VP={x:-2.2,dir:1,p:0};
  function paso(dt,T){dt=Math.min(dt,.05);uT.value=quieto?0:T;const suave2=1-Math.exp(-dt*(dd.size?14:lento));
    if(!dd.size&&(Math.abs(vy)>.01||Math.abs(vp)>.01)){M.yaw=lim(M.yaw+vy,-44,44);M.pit=lim(M.pit+vp,11,52);vy*=Math.exp(-dt*5);vp*=Math.exp(-dt*6)}
    const va=quieto||libre?0:modo==='chica'?Math.sin(T*.23)*13:modo==='todo'?Math.sin(T*.19)*5:Math.sin(T*.35)*2.2;C.yaw+=(M.yaw+va-C.yaw)*suave2;C.pit+=(M.pit-C.pit)*suave2;C.d+=(M.d-C.d)*suave2;C.tgt.lerp(M.tgt,suave2);poneC(cam,C);
    for(let u=1;u<=N;u++){const e=ED[u],ps=[e.L,e.F,e.T];if(e.sube)continue;for(let j=0;j<3;j++){const p=ps[j];if(!p.vi||!p.G.visible)continue;let l=e.lu[j];if(e.anim&&e['b'+j]!=null){e['b'+j]+=dt;const b=e['b'+j];l=b<0?0:b<.12?1.5:b<.2?.15:b<.3?1.5:1+.7*Math.max(0,1-(b-.3)/1.2);if(b>1.6){e['b'+j]=null;l=1}e.lu[j]=b>1.6?1:0;}else if(l!==e.luz[j])l=e.lu[j]+=(e.luz[j]-l)*Math.min(1,dt*3);p.vi.material.uniforms.l.value=l}}
    if(quieto){monchoPaso(dt);return}
    const tr=FIJO.tranvia.G;if(TR.pausa>0){TR.pausa-=dt;TR.v=0}else{const q=TR.dir>0?3.45-TR.x:TR.x+3.45;TR.v+=(Math.min(.62,.06+q*.8,.06+(6.9-q)*.8)-TR.v)*Math.min(1,dt*3);TR.x+=TR.v*TR.dir*dt;if(q<=.012){TR.dir*=-1;TR.pausa=5}}tr.position.x=TR.x;st.position.set(TR.x,.009,.93);
    const bo=FIJO.bote.G;bo.position.set(Math.sin(T*.13)*.5-1.4,Math.sin(T*1.1)*.012,0);bo.rotation.z=Math.sin(T*.9)*.022;
    VP.p-=dt;if(VP.p<=0){VP.x+=VP.dir*.26*sua(Math.min(1,(3.0-Math.abs(VP.x))/.5+.12))*dt;if(Math.abs(VP.x)>2.98){VP.x=Math.sign(VP.x)*2.98;VP.dir*=-1;VP.p=6}}const vb=FIJO.vapur.G;vb.position.set(VP.x,Math.sin(T*.9)*.010,0);vb.scale.x+=(VP.dir-vb.scale.x)*Math.min(1,dt*1.2);if(Math.abs(vb.scale.x)<.05)vb.scale.x=.05*VP.dir;
    gentePaso(dt);monchoPaso(dt);obraPaso(dt,T);
    for(const d of DU){if(!d.G.visible)continue;if(d.sal>0)d.sal-=dt;const s=d.sal>0?1:sua((Math.sin(T*.33+d.f*2.1)-.45)*4),i=d.m.morphTargetInfluences;if(i)i[0]=s*(.86+.14*Math.sin(T*9+d.f));d.G.rotation.y=d.r+Math.sin(T*.7+d.f)*.18;d.G.position.y=d.y+(d.sal>0?Math.abs(Math.sin(T*7))*.03:0)}
    for(const g of gav){const a=T*g.v+g.f;g.G.position.set(g.c.x+Math.cos(a)*g.r,g.h+Math.sin(a*2.3)*.16,g.c.z+Math.sin(a)*g.r*.7);g.G.rotation.set(0,-a,-.28);const w=Math.sin(T*7+g.f)*(Math.sin(T*.7+g.f)>.1?.55:.12);g.a.rotation.z=w;g.b.rotation.z=-w}
    for(const h of humo){const t=(T*.13+h.f)%1,on=h.bar||ED[h.u].d&&!ED[h.u].sube;h.s.visible=on;if(!on)continue;const bx=h.bar?VP.x-.12*VP.dir:h.o.x;h.s.position.set(bx+(h.bar?-VP.dir*t*.7:t*.32)+Math.sin(T*.6+h.f*9)*.04,h.o.y+t*(h.bar?.5:.85),h.o.z);h.s.scale.setScalar(.09+t*.34);h.s.material.opacity=Math.min(t*6,1)*(1-t)*.42}
    for(const p of polvo)if(p.t<1){p.t+=dt*1.5;p.s.position.addScaledVector(p.v,dt*(1-p.t*.6));p.s.scale.setScalar(.12+p.t*.34);p.s.material.opacity=(1-p.t)*.5;if(p.t>=1)p.s.visible=false}
    for(const p of brillos)if(p.t<1){p.t+=dt*.75;p.v.y-=dt*2.6;p.s.position.addScaledVector(p.v,dt);p.s.scale.setScalar(.10*(1-p.t*.5));p.s.material.opacity=Math.min(1,(1-p.t)*2);if(p.t>=1)p.s.visible=false}
    for(const l of LA)if(l.t<1){l.t+=dt*1.9;const k=Math.min(1,l.t);l.m.position.lerpVectors(l.a,l.b,k);l.m.position.y+=Math.sin(k*Math.PI)*.5;l.m.rotation.set(k*6,k*4,0);if(l.t>=1)l.m.visible=false}
    const rv=ED[9].F.G.visible&&!ED[9].sube;mh.visible=mn.visible=rv}
  /* ---- correr y pausar ---- */
  let corre=false,ult=0,prom=16,dpr=1,nm=0,reloj=0,sin=0,tope=0,cont=0,dibuja=0;const ventana=[];
  function medida(w,h,z){if(z)zona=z;const m=op.dprMax||2.5,mx=modo==='chica'?2:m;if(!dibuja)dpr=Math.min(globalThis.devicePixelRatio||1,mx);W=Math.max(1,w);H=Math.max(1,h);cam.aspect=W/H;cam.updateProjectionMatrix();ren.setPixelRatio(Math.min(dpr,mx));ren.setSize(W,H,false)}
  function cuadro(now){if(!corre)return;requestAnimationFrame(cuadro);if(tope&&now-ult<tope-3)return;const dt=(now-ult)/1000;ult=now;if(dt<=0)return;paso(Math.min(dt,.05),now/1000);ren.render(esc,cam);dibuja++;op.alCuadro?.(API);
    if(dt<.25){prom+=(dt*1000-prom)*.04;ventana.push(dt*1000);if(ventana.length>240)ventana.shift()}if(++nm>90){nm=0;if(!tope&&prom>21&&dpr>1.25){dpr=Math.max(1.25,dpr-.35);ren.setPixelRatio(dpr);ren.setSize(W,H,false);prom=16}}if((reloj+=dt)>30){reloj=0;ponHora()}}
  const anima=si=>{if(si&&!corre){corre=true;ult=performance.now();requestAnimationFrame(cuadro)}else if(!si)corre=false};
  let quiereCorrer=false;const ajusta=()=>anima(quiereCorrer&&document.visibilityState==='visible');document.addEventListener('visibilitychange',ajusta);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();anima(false);op.alPerder?.()});
  const enP=(p,o)=>{q1.copy(p).project(cam);return {x:(q1.x+1)/2*W,y:(1-q1.y)/2*H,z:q1.z}};
  const API={cv,ED,pon,vista,medida,construye,prende,entra,traeMoncho,saluda,festeja,ponHora,tocado,TODO,
    corre(si,fps){quiereCorrer=si;tope=fps?1000/fps:0;ajusta()},pinta(){poneC(cam,C);ren.render(esc,cam)},
    /* las texturas suben una por cuadro para no congelar la app al abrir */
    async sube(){for(const a of [...ATLAS,'vacio']){ren.initTexture(TX[a]);const im=TX[a].image;if(im&&im.close)TX[a].onUpdate=null;await new Promise(r=>setTimeout(r,16))}ren.compile(esc,cam)},
    punto(u,q){const e=ED[u];return enP(q==='pie'?V(e.x,e.y+.0,e.z+.42):q==='torre'?V(0,Z[3]+3,-7.6):V(e.x,e.y+(e.d?HH+e.alto+.62:e.n||e.cur?HH+(e.n>1?e.alto:0)+.78:1.42),e.z-.1))},
    torre(){return enP(V(0,Z[3]+.62,-7.45))},get cerca(){return cerca()},get modo(){return modo},get foco(){return foco},get libre(){return libre},set libre(v){libre=v},
    mide(){const v=ventana.slice().sort((a,b)=>a-b);return {ms:prom,p50:v[v.length>>1],p95:v[v.length*.95|0],dpr,...ren.info.render,tex:ren.info.memory.textures,geo:ren.info.memory.geometries,cuadros:dibuja}},ren,esc,cam,C,M,mo,gente,THREE,paso,get obra(){return OBRA},set lento(v){lento=v}};
  return API}
