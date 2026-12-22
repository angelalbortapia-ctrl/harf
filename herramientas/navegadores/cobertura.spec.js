// C16 · mide en Chrome qué parte de cada script corre de verdad al usar la app. Es la base para quitar código sin uso (C1) con datos.
// Deja cobertura.json y el resumen en el reporte; no falla por el resultado.
const {test}=require('@playwright/test');const fs=require('fs');
const PERFIL={onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:{}},xp:0,mode:'normal',profile:{name:'Prueba',av:0},place48:{tr:'no'}};
test('cobertura del código en un recorrido',async({page,browserName})=>{test.skip(browserName!=='chromium','solo Chrome mide cobertura');test.setTimeout(240000);
  await page.route(/supabase\.co|r2\.dev/,r=>r.abort());
  await page.addInitScript(p=>{try{if(!localStorage.getItem('harf-v2'))localStorage.setItem('harf-v2',JSON.stringify(p))}catch(_){}},PERFIL);
  await page.coverage.startJSCoverage({resetOnNavigation:false,reportAnonymousScripts:false});
  await page.goto('index.html');await page.waitForSelector('#view .hm, #view .e23-hero',{timeout:60000});
  for(const sel of ['[data-h48="pl0"]','[data-act="pfsave"]']){const b=page.locator(sel).first();if(await b.isVisible().catch(()=>false))await b.click().catch(()=>{})}
  const nav=n=>page.getByRole('navigation',{name:'Secciones'}).getByRole('button',{name:n}).click().catch(()=>{});
  /* lección: 25 toques en lo que haya (opciones, Revisar, Continuar) */
  await page.locator('[data-e23h="go"]').first().click().catch(()=>{});
  for(let i=0;i<25;i++){const b=page.locator('.stage .opt:not(.gone), .dock [data-act], .dock .btn').first();if(!await b.isVisible().catch(()=>false))break;await b.click({timeout:3000}).catch(()=>{});await page.waitForTimeout(250)}
  await page.locator('[data-act="quit"]').first().click().catch(()=>{});await page.waitForTimeout(500);
  for(const n of ['Practicar','Tutor','Biblioteca','Aprender']){await nav(n);await page.waitForTimeout(1200)}
  await page.locator('[data-e23h="map"], button:has-text("Ver mapa")').first().click().catch(()=>{});await page.waitForTimeout(1200);
  const cov=await page.coverage.stopJSCoverage();
  const res=[];let tot=0,used=0;
  for(const e of cov){const src=e.source||'';if(!src)continue;const n=src.length;const unused=new Uint8Array(n);
    // rangos con count 0 = no se ejecutó
    for(const f of e.functions)for(const r of f.ranges)if(r.count===0)unused.fill(1,r.startOffset,r.endOffset);
    let u=0;for(let i=0;i<n;i++)if(!unused[i])u++;tot+=n;used+=u;
    const nunca=e.functions.filter(f=>f.functionName&&f.ranges[0]&&f.ranges[0].count===0).map(f=>f.functionName);
    res.push({script:(src.slice(0,80).split('\n')[0]).replace(/\s+/g,' '),url:e.url.replace(/^https?:\/\/[^/]+\//,''),kb:Math.round(n/1024),usado:Math.round(100*u/Math.max(1,n)),sinUso:Math.round((n-u)/1024),nunca:nunca.slice(0,40)})}
  res.sort((a,b)=>b.sinUso-a.sinUso);
  fs.writeFileSync('cobertura.json',JSON.stringify({total_kb:Math.round(tot/1024),usado_pct:Math.round(100*used/Math.max(1,tot)),scripts:res},null,1));
  test.info().annotations.push({type:'cobertura',description:Math.round(100*used/Math.max(1,tot))+'% del código corrió ('+Math.round(tot/1024)+' KB)'});
  console.log('cobertura',Math.round(100*used/Math.max(1,tot))+'%',res.slice(0,15).map(r=>r.sinUso+' KB sin uso · '+r.script).join('\n'));});
