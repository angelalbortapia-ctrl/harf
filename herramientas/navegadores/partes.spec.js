// e98 · en iPhone (motor de Safari) tocar una palabra turca la separa en partes, cabe entera y no te saca de donde estás
const {test,expect}=require('@playwright/test');
const PERFIL={onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:{}},xp:0,mode:'normal',profile:{name:'Prueba',av:0},place48:{tr:'no'}};
test('una palabra en partes',async({page},info)=>{test.setTimeout(120000);const er=[];page.on('pageerror',e=>er.push(String(e.message||e)));await page.route(/supabase\.co/,r=>r.abort());
  await page.addInitScript(p=>{try{if(!localStorage.getItem('harf-v2'))localStorage.setItem('harf-v2',JSON.stringify(p))}catch(_){}},PERFIL);
  await page.goto('app.html');await page.waitForSelector('#view .hm, #view .e23-hero',{timeout:60000});await page.waitForTimeout(1500);
  for(const s of ['[data-h48="pl0"]','[data-act="pfsave"]']){const b=page.locator(s).first();if(await b.isVisible().catch(()=>false))await b.click().catch(()=>{})}
  await page.evaluate(async()=>{await HCL.load('tr');await H38.load('tr');await E98.carga();lesson=buildLesson(9,0);S.cur.tr=lesson;lesson.e42cuts=[];lesson.i=lesson.steps.findIndex(s=>s.k==='e95d');tab='path';render();scrollTo(0,0)});await page.waitForTimeout(500);
  const pts=await page.evaluate(()=>{const o=[];for(const e of document.querySelectorAll('.l95 [lang="tr"]')){const w=document.createTreeWalker(e,4);let n;while((n=w.nextNode()))for(const m of n.textContent.matchAll(/[\p{L}'’]+/gu)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const b=r.getBoundingClientRect();if(b.width>4&&b.bottom<innerHeight-80)o.push([b.left+b.width/2,b.top+b.height/2])}}return o});
  let con=0;const i0=await page.evaluate(()=>lesson.i);for(const [x,y] of pts){await page.mouse.click(x,y);await page.waitForTimeout(80);
    const m=await page.evaluate(()=>{const p=document.querySelector('.dcard .p98p');if(!p)return null;const b=p.getBoundingClientRect();return {baja:p.scrollHeight-p.clientHeight,ancho:p.scrollWidth-p.clientWidth,arriba:b.top,t:p.innerText.slice(0,80)}});
    if(m){con++;expect(m.baja,m.t).toBeLessThanOrEqual(1);expect(m.ancho,m.t).toBeLessThanOrEqual(1);expect(m.arriba,m.t).toBeGreaterThan(0);if(con===1)await page.screenshot({path:`capturas/partes-${info.project.name.replace(/\W+/g,'-')}.png`})}
    const c=page.locator('.dcard [data-dc="x"].tlab-x');if(await c.count())await c.click()}
  expect(con).toBeGreaterThan(1);expect(await page.evaluate(()=>lesson.i)).toBe(i0);expect(er.filter(e=>!/ResizeObserver|AbortError|NotAllowedError|play\(\)/.test(e))).toEqual([])});
