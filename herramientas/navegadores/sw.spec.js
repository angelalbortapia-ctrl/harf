// C2 + C8 · el service worker se instala con una sola página (app.html guardada como index.html) y guarda todo lo de CORE_FILES
const {test,expect}=require('@playwright/test');
test.use({serviceWorkers:'allow'});
test('el service worker guarda app.html como la página y todos sus archivos',async({page,browserName})=>{test.skip(browserName!=='chromium','se revisa en Chrome');test.setTimeout(180000);
  await page.route(/supabase\.co|r2\.dev/,r=>r.abort());
  await page.goto('index.html');
  const r=await page.evaluate(async()=>{/* la app solo lo registra en https o localhost; aquí se sirve en 127.0.0.1 */if(!navigator.serviceWorker.controller)await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});const reg=await navigator.serviceWorker.ready;const t0=Date.now();
    while(!reg.active&&Date.now()-t0<120000)await new Promise(ok=>setTimeout(ok,500));
    const src=await (await fetch('sw.js',{cache:'no-store'})).text();const V=src.match(/const V="([^"]+)"/)[1];
    const files=JSON.parse(src.match(/const CORE_FILES=(\[[^\]]*\]);/)[1]);
    const c=await caches.open('harf-core-'+V);const page=await c.match('index.html');const txt=page?await page.text():'';
    let falta=[];for(const u of files){if(u==='./')continue;if(!(await c.match(u,{ignoreSearch:true})))falta.push(u)}
    return {V,activo:!!reg.active,app:txt.includes('data-app="1"'),falta,n:files.length}});
  console.log(JSON.stringify(r).slice(0,400));
  expect(r.activo).toBeTruthy();expect(r.app,'la página guardada es app.html').toBeTruthy();expect(r.falta).toEqual([]);});
