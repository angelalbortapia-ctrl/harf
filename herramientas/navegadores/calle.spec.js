// respaldo sin 3D · la calle de turco en Safari de iPhone y Chrome de Android: Inicio, calle completa, repaso adentro y «Esto no me gusta»; nada se sale ni se encima
const {test,expect}=require('@playwright/test');
const at=Date.now()-2*3600e3,P={};for(let i=0;i<6;i++)P[i]={done:true,best:1,parts:[true,true,true],at};P[2].at=at-6*864e5;P[6]={parts:[true],best:.9,at};
const PERFIL={onboarded:true,lang:'tr',mascot:'pamuk',xp:900,streak:4,mode:'normal',profile:{name:'Prueba',av:3},place48:{tr:'no'},comp48:1,prog:{tr:P},srs:{tr:{anne:{box:3,due:1},baba:{box:3,due:1}}}};
const nom=i=>i.project.name.replace(/\W+/g,'-');
async function abrir(page,pf=PERFIL){await page.addInitScript(()=>{window.HCALLE_SIN3D=1});const er=[];page.on('pageerror',e=>er.push(String(e.message||e)));await page.route(/supabase\.co/,r=>r.abort());
  await page.addInitScript(p=>{try{if(!localStorage.getItem('harf-v2'))localStorage.setItem('harf-v2',JSON.stringify(p))}catch(_){}},pf);
  await page.goto('app.html');await page.waitForSelector('#view .hm, #view .e23-hero',{timeout:60000});await page.waitForTimeout(1500);
  for(const s of ['[data-h48="pl0"]','[data-act="pfsave"]']){const b=page.locator(s).first();if(await b.isVisible().catch(()=>false))await b.click().catch(()=>{})}return er}
const listas=page=>page.waitForFunction(()=>{const r=[...document.querySelectorAll('div')].map(d=>d.shadowRoot).filter(Boolean),im=r.flatMap(x=>[...x.querySelectorAll('.esc img,.fte img')]).filter(i=>i.loading!=='lazy');return im.length>2&&im.every(i=>i.complete&&i.naturalWidth>0)},null,{timeout:30000});
test('la calle: Inicio, completa y repaso',async({page},info)=>{test.setTimeout(240000);const er=await abrir(page),n=nom(info),cap=k=>page.screenshot({path:`capturas/calle-${k}-${n}.png`});
  await page.waitForSelector('.via');await page.locator('.m55-map').scrollIntoViewIfNeeded();await listas(page);await cap('0-arriba');
  await page.evaluate(()=>{const h=document.querySelector('.m55-map').getBoundingClientRect();scrollBy(0,h.top-60)});await page.waitForTimeout(700);await cap('1-inicio');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
  await page.locator('[data-c="toda"]').click();await page.waitForSelector('.toda');await listas(page);await page.waitForTimeout(500);await cap('2-completa');
  const m=await page.evaluate(()=>{const q=[...document.body.children].map(x=>x.shadowRoot).filter(Boolean).find(x=>x.querySelector('.toda')),W=innerWidth,H=innerHeight,b=q.querySelector('.pie .big').getBoundingClientRect(),y=q.querySelector('.loc.ya').getBoundingClientRect(),sc=q.querySelector('.sc').getBoundingClientRect();
    return {pie:b.bottom<=H&&b.right<=W,ya:y.top>=sc.top&&y.bottom<=sc.bottom,chicos:[...q.querySelectorAll('.zo,.loc,.niv button,.re')].map(x=>x.getBoundingClientRect()).filter(r=>r.width<43||r.height<40).length,
      cortados:[...q.querySelectorAll('.pl')].filter(x=>{const r=x.getBoundingClientRect();return r.left<-1||r.right>W+1}).length,anchos:q.querySelector('.sc').scrollWidth-q.querySelector('.sc').clientWidth}});console.log(n,JSON.stringify(m));
  expect(m).toEqual({pie:true,ya:true,chicos:0,cortados:0,anchos:0});
  await page.evaluate(()=>{const q=[...document.body.children].map(x=>x.shadowRoot).filter(Boolean).find(x=>x.querySelector('.toda'));q.querySelector('.sc').scrollTop=1e6});await page.waitForTimeout(600);await listas(page);await cap('3-abajo');
  await page.evaluate(()=>{const q=[...document.body.children].map(x=>x.shadowRoot).filter(Boolean).find(x=>x.querySelector('.toda'));q.querySelector('.sc').scrollTop=0});await page.waitForTimeout(2500);await cap('4-cima');
  /* repaso del piso de abajo de La familia: cada paso cabe entero */
  await page.evaluate(()=>{const q=[...document.body.children].map(x=>x.shadowRoot).filter(Boolean).find(x=>x.querySelector('.toda'));q.querySelector('.loc[data-i="4"]').scrollIntoView({block:'end'})});
  await page.locator('.toda .zo[data-i="4"][data-p="0"]').click();await page.waitForSelector('.den');const vistos={};
  for(let i=0;i<30;i++){if(await page.locator('.den .fin').count())break;await page.waitForTimeout(350);
    const s=await page.evaluate(()=>{const r=HCALLE._r(),s=r.st[r.i],q=r.W.q,p=q.querySelector('.pan').getBoundingClientRect(),f=q.querySelector('.fte').getBoundingClientRect();return {k:s.k==='mis'?'mis-'+s.r.k:s.k,mis:s.k==='mis',cabe:p.bottom<=innerHeight+1&&p.top>=0&&q.querySelector('.den').scrollHeight<=innerHeight+1,foto:Math.round(f.height),lado:[...q.querySelectorAll('.op button,.fi')].every(b=>{const z=b.getBoundingClientRect();return z.right<=innerWidth+1&&z.left>=-1&&b.scrollWidth<=b.clientWidth+1}),j:s.o?s.o.indexOf(s.w):-1,m:s.f&&s.m?(s.j===' '?s.m[0].replace(/[.,!?]/g,'').split(/\s+/):[...s.m[0]]):null}});
    if(i===0)await page.waitForFunction(()=>{const f=HCALLE._r().W.q.querySelector('.fte img');return f&&f.complete&&f.naturalWidth>0},null,{timeout:15000});expect(s.cabe,'cabe '+s.k).toBe(true);expect(s.lado,'botones '+s.k).toBe(true);if(!vistos[s.k]){vistos[s.k]=1;await cap('5-'+s.k)}
    if(s.mis)expect(await page.evaluate(()=>HCALLE._bien())).toBe(true);else if(s.j>=0)await page.locator(`.den [data-r="op"][data-j="${s.j}"]`).click();else{for(const t of s.m)await page.evaluate(t=>{[...HCALLE._r().W.q.querySelectorAll('.ban .fi')].find(b=>!b.disabled&&b.textContent===t).click()},t);await page.locator('.den [data-r="rev"]').click()}
    const c2=await page.evaluate(()=>HCALLE._r().W.q.querySelector('[data-r=sig]').getBoundingClientRect().bottom<=innerHeight+1);expect(c2,'Seguir se ve en '+s.k).toBe(true);if(i===1)await cap('6-bien');await page.locator('.den [data-r="sig"]').click()}
  await page.waitForSelector('.den .fin');await cap('7-fin');await page.locator('.den [data-r="fuera"]').click();await page.waitForTimeout(1300);await cap('8-regreso');
  expect(er.filter(e=>!/ResizeObserver|AbortError|NotAllowedError|play\(\)/.test(e))).toEqual([])});
test('sin dibujos o en otro nivel sale el mapa de antes',async({page},info)=>{await page.route(/img\/calle\/tramo/,r=>r.abort());await abrir(page);await page.waitForSelector('.m55-map .nm-path',{timeout:20000});expect(await page.locator('.via').count()).toBe(0)});
test('«Esto no me gusta» solo con la huella del dueño',async({page},info)=>{await page.route(/supabase\.co/,r=>r.abort());await abrir(page);await page.waitForTimeout(800);expect(await page.locator('#e97').count()).toBe(0);
  await page.evaluate(async()=>{const id='prueba-1',b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id));window.__due=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');HSB.me=()=>({id})});await page.waitForTimeout(4600);
  await page.waitForSelector('#e97 .t',{state:'attached'});await page.screenshot({path:`capturas/queja-1-${nom(info)}.png`});await page.locator('#e97 .t').click();await page.waitForTimeout(400);await page.screenshot({path:`capturas/queja-2-${nom(info)}.png`});
  await page.locator('#e97 input').fill('prueba');await page.locator('#e97 [type=submit]').click();await expect(page.locator('#e97 [role=status]')).toContainText('Quedó guardada')});
