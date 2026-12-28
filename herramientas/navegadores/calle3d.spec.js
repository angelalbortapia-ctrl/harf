// El barrio de turco en 3D (3d/barrio6.js y 3d/estambul.js) en Safari de iPhone y Chrome de Android: Inicio, completa, de cerca, repaso adentro y el albañil. Aquí se dibuja por software: los cuadros por segundo no son los del teléfono
const {test,expect}=require('@playwright/test');
const at=Date.now()-2*3600e3,P={};for(let i=0;i<7;i++)P[i]={done:true,best:1,parts:[true,true,true],at};P[2].at=at-6*864e5;P[7]={parts:[true],best:.9,at};
const PERFIL={onboarded:true,lang:'tr',mascot:'pamuk',xp:900,streak:4,mode:'normal',profile:{name:'Prueba',av:3},place48:{tr:'no'},comp48:1,prog:{tr:P},calle3:{0:3,1:3,2:3,3:3,4:3,5:3,6:3,7:1},srs:{tr:{anne:{box:3,due:1},baba:{box:3,due:1}}}};
const nom=i=>i.project.name.replace(/\W+/g,'-');
async function abrir(page,pf=PERFIL){const er=[];page.on('pageerror',e=>er.push(String(e.message||e)));page.on('console',m=>{if(/error|warn/.test(m.type()))console.log('consola',m.text().slice(0,300))});await page.route(/supabase\.co/,r=>r.abort());
  await page.addInitScript(p=>{try{if(!localStorage.getItem('harf-v2'))localStorage.setItem('harf-v2',JSON.stringify(p))}catch(_){}
    const D=Date,h0=new D();h0.setHours(window.__hora||12,0,0,0);const dif=h0-new D();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+dif)}static now(){return D.now()+dif}}},pf);
  await page.goto('app.html');await page.waitForSelector('#view .hm, #view .e23-hero',{timeout:60000});await page.waitForTimeout(1500);
  for(const s of ['[data-h48="pl0"]','[data-act="pfsave"]']){const b=page.locator(s).first();if(await b.isVisible().catch(()=>false))await b.click().catch(()=>{})}return er}
const lista=page=>page.waitForFunction(()=>window.HCALLE&&(HCALLE._3.st===2||HCALLE._3.st<0),null,{timeout:120000});
const Q="[...document.body.children].map(x=>x.shadowRoot).filter(Boolean).find(x=>x.querySelector('.toda'))";
test('el barrio en 3D',async({page},info)=>{test.setTimeout(420000);const er=await abrir(page),n=nom(info),cap=(k,m=700)=>page.waitForTimeout(m).then(()=>page.screenshot({path:`capturas/tres-${k}-${n}.png`,timeout:60000}));
  await page.waitForFunction(()=>window.HCALLE);await page.evaluate(([p,v])=>{S.prog.tr=p;S.calle3=v;save();render()},[P,PERFIL.calle3]);await page.waitForSelector('.via3');/* se baja cuando llegas a ella */await page.evaluate(()=>{const h=document.querySelector('.m55-map').getBoundingClientRect();scrollBy(0,h.top-60)});await lista(page);expect(await page.evaluate(()=>HCALLE._3.st),'WebGL').toBe(2);
  await page.evaluate(()=>{const h=document.querySelector('.m55-map').getBoundingClientRect();scrollBy(0,h.top-60)});await cap('1-inicio',2500);
  await page.locator('.via3 .cub').click();await page.waitForSelector('.t3.ok');await cap('2-todo',3500);
  console.log(n,JSON.stringify(await page.evaluate(()=>({...HCALLE._3.B.mide(),ancho:document.documentElement.scrollWidth-innerWidth}))));
  const m=await page.evaluate(q=>{const r=eval(q),b=r.querySelector('.pie').getBoundingClientRect();return {pie:b.bottom<=innerHeight+1,chicos:[...r.querySelectorAll('.top button,.pie button,.nivw button')].map(x=>x.getBoundingClientRect()).filter(r=>r.width<43||r.height<40).length}},Q);expect(m).toEqual({pie:true,chicos:0});
  /* tocar un edificio en la maqueta lo elige */
  /* si Moncho va pasando enfrente, el toque es para él: se vuelve a tocar cuando se quita */
  for(let v=0;v<5;v++){const pt=await page.evaluate(()=>{const B=HCALLE._3.B;for(let j=0;j<60;j++)B.paso(1/30,8e3+j/30);const p=B.punto(8);return {x:p.x,y:p.y+24}});await page.mouse.click(pt.x,pt.y);if(await page.waitForFunction(()=>HCALLE._t().sel===7,null,{timeout:5000}).then(()=>1,()=>0))break}expect(await page.evaluate(()=>HCALLE._t().sel)).toBe(7);
  for(const [u,k] of [[4,'3-local5'],[7,'4-obra8'],[14,'5-local15']]){await page.evaluate(i=>{const B=HCALLE._3.B,t=HCALLE._t();t.sel=i;const r=t.W.q;const b=document.createElement('button');b.dataset.c='sel';b.dataset.i=i;r.appendChild(b);b.click();b.remove();for(let j=0;j<90;j++)B.paso(1/30,9e3+j/30)},u);await cap(k,900)}
  await page.evaluate(()=>{const r=HCALLE._t().W.q;r.querySelector('.pie [data-c=fuera]').click();for(let j=0;j<90;j++)HCALLE._3.B.paso(1/30,9e3+j/30)});await page.waitForTimeout(700);
  for(const [h,k] of [[7,'6-manana'],[19,'7-tarde'],[22,'8-noche']]){await page.evaluate(h=>HCALLE._3.B.ponHora(h),h);await cap(k,900)}await page.evaluate(()=>HCALLE._3.B.ponHora(12));
  /* termina otra parte: el albañil levanta el piso */
  await page.evaluate(()=>{S.prog.tr[7].parts=[true,true];const T=HCALLE._t();HCALLE.close();HCALLE.open()});for(const [k,t] of [['a',2600],['b',1500],['c',1500],['d',2500]])await cap('9-albanil-'+k,t);await page.evaluate(()=>{const B=HCALLE._3.B;for(let i=0;i<3000&&B.obra;i++)B.paso(1/30,1e4+i/30)});await page.waitForFunction(()=>!HCALLE._3.B.obra,null,{timeout:60000});
  /* repaso adentro del local */
  await page.evaluate(()=>{const r=HCALLE._t().W.q,b=document.createElement('button');b.dataset.c='sel';b.dataset.i=4;r.appendChild(b);b.click();b.remove()});await page.waitForTimeout(1500);await page.evaluate(()=>HCALLE._t().W.q.querySelector('.pie [data-c=p]').click());await page.waitForFunction(()=>HCALLE._r());await cap('10-repaso',3500);
  const s=await page.evaluate(()=>{const q=HCALLE._r().W.q,p=q.querySelector('.pan').getBoundingClientRect();return {cabe:p.bottom<=innerHeight+1&&q.querySelector('.den').scrollHeight<=innerHeight+1,viva:!!q.querySelector('.fte.viva canvas')}});expect(s).toEqual({cabe:true,viva:true});
  await page.evaluate(()=>HCALLE._r().W.q.querySelector('[data-r=x]').click());
  /* la misión de la relojería */
  await page.evaluate(()=>HCALLE.mision(8));await cap('12-mision',2500);expect(await page.evaluate(()=>HCALLE._bien())).toBe(true);await page.evaluate(()=>HCALLE._r().W.q.querySelector('[data-r=x]').click());
  await page.evaluate(()=>HCALLE.close());await cap('11-otra-vez-inicio',2500);expect(await page.evaluate(()=>!!document.querySelector('.m55-map'))).toBe(true);
  expect(er.filter(e=>!/ResizeObserver|AbortError|NotAllowedError|play\(\)/.test(e))).toEqual([])});
/* las otras ciudades, aparte: dibujadas por software no caben en el mismo tiempo */
const hasta=(page,n,l='tr')=>page.evaluate(([n,l])=>{S.place48[l]='no';S.lang=l;const p={},v={};for(let i=0;i<n;i++){p[i]={done:true,best:1,parts:[true,true,true],at:Date.now()};v[i]=3}S.prog[l]=p;S[l==='ar'?'calleAr3':'calle3']=v;save();render()},[n,l]);
const btn=(page,c)=>page.evaluate(c=>HCALLE._t().W.q.querySelector(`.mue [data-c=${c}]`).click(),c);
for(const [ci,lv,n,N,u,l] of [['Esmirna','A2',30,25,22],['Capadocia','B1',50,14,46],['Ankara','B2',64,12,60],['El Cairo','A1',15,21,7,'ar']])test(`${ci}, la calle de ${lv}`,async({page},info)=>{test.setTimeout(300000);const er=await abrir(page),k=nom(info);await page.waitForFunction(()=>window.HCALLE);await hasta(page,n,l);await page.waitForTimeout(l?4000:800);await page.evaluate(l=>HCALLE.open(l),lv);
  await page.waitForFunction(l=>HCALLE._3.k===l&&(HCALLE._3.st===2||HCALLE._3.st<0),lv,{timeout:150000});expect(await page.evaluate(()=>[HCALLE._3.st,HCALLE._3.B.N,HCALLE.isOpen()])).toEqual([2,N,true]);await page.waitForTimeout(3500);await page.screenshot({path:`capturas/${l||''}${lv}-calle-${k}.png`,timeout:60000});
  await btn(page,'tran');expect(await page.evaluate(()=>[HCALLE._3.B.modo,!!HCALLE._3.B.ciu.paseo.e.tren])).toEqual(['paseo',true]);await page.evaluate(()=>{const B=HCALLE._3.B;for(let j=0;j<200;j++)B.paso(1/30,9e3+j/30)});await page.waitForTimeout(500);await page.screenshot({path:`capturas/${l||''}${lv}-paseo-${k}.png`,timeout:60000});
  await btn(page,'asc');await page.evaluate(()=>{const B=HCALLE._3.B;for(let j=0;j<150;j++)B.paso(1/30,9.5e3+j/30)});expect(await page.evaluate(()=>[HCALLE._3.B.modo,!!HCALLE._3.B.ciu.paseo.e.tren])).toEqual(['paseo',false]);
  const ch=await page.evaluate(()=>[...HCALLE._t().W.q.querySelectorAll('.mue button')].map(x=>x.getBoundingClientRect()).filter(r=>r.height<43||r.right>innerWidth||r.left<0).length);expect(ch).toBe(0);
  await page.evaluate(u=>HCALLE.mision(u),u);await page.waitForTimeout(800);expect(await page.evaluate(()=>HCALLE._bien())).toBe(true);
  expect(er.filter(e=>!/ResizeObserver|AbortError|NotAllowedError|play\(\)/.test(e))).toEqual([])});
/* el mapa de Turquía y el viaje en ferry y tren, sin maqueta de por medio */
test('mapa de Turquía y viaje a Esmirna',async({page},info)=>{test.setTimeout(240000);const er=await abrir(page),k=nom(info);await page.waitForFunction(()=>window.HCALLE&&window.HVIAJE);await hasta(page,19);await page.waitForTimeout(600);await page.evaluate(()=>HCALLE.mapa('A2'));await page.waitForTimeout(1200);await page.screenshot({path:`capturas/mapa-tr-${k}.png`,timeout:60000});
  expect(await page.evaluate(()=>[HCALLE._m().W.q.querySelectorAll('.pn').length,HCALLE._m().W.q.querySelector('.map').scrollWidth<=innerWidth])).toEqual([6,true]);await page.evaluate(()=>HCALLE._m().W.q.querySelector('[data-m=via]').click());
  for(let i=0;i<40;i++){const f=await page.evaluate(()=>{const q=HCALLE._r().W.q;if(q.querySelector('.fin'))return 'fin';const mide=()=>{const p=q.querySelector('.pan').getBoundingClientRect();return p.bottom<=innerHeight+1&&q.querySelector('.den').scrollHeight<=innerHeight+1},a=mide(),s=HCALLE._r().st[HCALLE._r().i],b=s.k==='mis'?HCALLE._bien():true;return a&&mide()&&b===true?'':`paso ${HCALLE._r().i} ${a} ${b}`});if(f==='fin')break;expect(f).toBe('');if([0,5,9].includes(i)){await page.waitForTimeout(700);await page.screenshot({path:`capturas/viaje-${i}-${k}.png`,timeout:60000})}await page.evaluate(()=>HCALLE._r().W.q.querySelector('[data-r=sig]').click())}
  expect(await page.evaluate(()=>!!S.viaje.v.A2)).toBe(true);await page.waitForTimeout(800);await page.screenshot({path:`capturas/viaje-fin-${k}.png`,timeout:60000});
  expect(er.filter(e=>!/ResizeObserver|AbortError|NotAllowedError|play\(\)/.test(e))).toEqual([])});
