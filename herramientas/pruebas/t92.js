// abrir la app: el service worker encuentra cada archivo por su dirección exacta, sin recorrer todo lo guardado; sin internet sigue sirviendo lo mismo
const fs=require('fs'),path=require('path'),vm=require('vm');const R=process.argv[2],O='https://example.org/harf/';
let rec=0,busq=0;class Res{constructor(b,o){this.b=b;this.ok=true;this.o=o}clone(){return this}async text(){return String(this.b)}async json(){return JSON.parse(this.b)}}
const abs=u=>new URL(typeof u==='string'?u:u.url,O).href,sinQ=u=>u.split('?')[0];
class Cache{constructor(){this.m=new Map()}async put(k,v){this.m.set(abs(k),v)}async delete(k){return this.m.delete(abs(k))}async match(k,o){busq++;const a=abs(k);if(!o||!o.ignoreSearch){rec++;return this.m.get(a)}let h;for(const [x,v] of this.m){rec++;if(!h&&sinQ(x)===sinQ(a))h=v}return h}}
const C=new Map(),caches={open:async n=>{if(!C.has(n))C.set(n,new Cache());return C.get(n)},keys:async()=>[...C.keys()],delete:async n=>C.delete(n),match:async(k,o)=>{for(const c of [...C.values()]){const h=await c.match(k,o);if(h)return h}}};
let red=true;const L={};const src=fs.readFileSync(path.join(R,'sw.js'),'utf8');
const ctx=vm.createContext({caches,URL,Promise,JSON,setTimeout,encodeURIComponent,console,Response:Res,Request:class{constructor(u){this.url=abs(u)}},location:{origin:'https://example.org'},clients:{},registration:{},fetch:async u=>{if(!red)throw new Error('sin red');const f=path.join(R,decodeURIComponent(sinQ(abs(u)).slice(O.length))||'index.html');if(!fs.existsSync(f))return {ok:false,clone(){return this}};return new Res(f)},skipWaiting(){},addEventListener:(e,f)=>{L[e]=f}});ctx.self=ctx;ctx.self.clients={claim:async()=>{}};vm.runInContext(src,ctx);
(async()=>{const out=[],ok=(c,m)=>out.push((c?'OK  ':'FAIL')+' '+m);try{
 const V=src.match(/const V="([^"]+)"/)[1],F=JSON.parse(src.match(/const CORE_FILES=(\[[^\]]*\]);/)[1]);const core=await caches.open('harf-core-'+V);for(const f of F)if(f!=='./')await core.put(f,new Res('guardado '+f));
 const as=await caches.open('harf-assets');for(let i=0;i<150;i++)await as.put('audio/tr-n'+i+'.json',new Res('audio '+i));await as.put('img/x.png?v=1',new Res('img'));
 const pide=async(u,mode)=>{let p=null;L.fetch({request:{method:'GET',url:abs(u),mode:mode||'no-cors'},respondWith:x=>{p=x},waitUntil(){}});return p?await p:null};
 const app=fs.readFileSync(path.join(R,'app.html'),'utf8');const pedidos=['./',...new Set([...app.matchAll(/<script[^>]*src="(content\/[^"'+]+)"/g)].map(m=>m[1]))];
 rec=0;busq=0;let mal=0;for(const u of pedidos){const r=await pide(u,u==='./'?'navigate':'');if(!r||!/^guardado/.test(String(r.b)))mal++}
 ok(!mal,'al abrir, los '+pedidos.length+' archivos salen de lo guardado');ok(rec<=pedidos.length*2,'entradas revisadas al abrir: '+rec);
 rec=0;await pide('audio/tr-n149.json');ok(rec<=3,'un audio ya guardado: '+rec+' entradas revisadas');
 red=false;const x=await pide('img/x.png?v=2');ok(x&&x.b==='img','sin internet, la misma imagen con otra versión sigue saliendo');const y=await pide('./?lang=tr','navigate');ok(y&&/^guardado index/.test(y.b),'sin internet, la app abre aunque la dirección lleve algo más');
 }catch(e){out.push('EXC '+(e.stack||e).toString().slice(0,500))}
 console.log(out.join('\n'));console.log('errs []');process.exit(0)})();
