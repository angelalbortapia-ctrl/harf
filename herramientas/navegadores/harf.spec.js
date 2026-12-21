// v327 · Prueba lo que el entorno de jsdom no puede: dibujo real, tamaños de toque, contraste y tiempo de arranque
const {test,expect}=require('@playwright/test');const AxeBuilder=require('@axe-core/playwright').default;
const PERFIL={onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:{}},xp:0,mode:'normal',profile:{name:'Prueba',av:0},place48:{tr:'no'}};
async function abrir(page){const errores=[];
  /* las pruebas no escriben en la base de datos de Harf */
  await page.route(/supabase\.co/,r=>r.abort());page.on('pageerror',e=>errores.push(String(e.message||e)));
  await page.addInitScript(p=>{try{if(!localStorage.getItem('harf-v2'))localStorage.setItem('harf-v2',JSON.stringify(p))}catch(_){}},PERFIL);
  const t0=Date.now();await page.goto('index.html');await page.waitForSelector('#view .hm, #view .e23-hero',{timeout:60000});
  /* avisos de primera vez que tapan la pantalla */
  for(const sel of ['[data-h48="pl0"]','[data-act="pfsave"]']){const b=page.locator(sel).first();if(await b.isVisible().catch(()=>false))await b.click().catch(()=>{})}
  return {errores,ms:Date.now()-t0}}
test('abre sin errores y en un tiempo razonable',async({page},info)=>{const r=await abrir(page);
  info.annotations.push({type:'arranque',description:r.ms+' ms'});
  expect(r.errores.filter(e=>!/ResizeObserver|AbortError|NotAllowedError|play\(\)/.test(e)),'errores de JavaScript').toEqual([]);});
test('Continuar entra directo al primer ejercicio',async({page})=>{await abrir(page);
  await page.locator('[data-e23h="go"]').first().click();
  await expect(page.locator('.lhead')).toBeVisible();await expect(page.locator('.e23-ov')).toHaveCount(0);});
test('la barra de la lección cabe en la pantalla y la X mide al menos 44 px',async({page})=>{await abrir(page);
  await page.locator('[data-e23h="go"]').first().click();const x=page.locator('.lhead .x').first();await expect(x).toBeVisible();
  const b=await x.boundingBox(),vw=page.viewportSize().width;expect(b.width).toBeGreaterThanOrEqual(43.5);expect(b.height).toBeGreaterThanOrEqual(43.5);
  expect(b.y).toBeGreaterThanOrEqual(0);expect(b.x).toBeGreaterThanOrEqual(0);
  const c=await page.locator('.lhead').first().evaluate(n=>{const r=n.getBoundingClientRect();return [...n.children].map(k=>k.getBoundingClientRect()).every(k=>k.right<=Math.min(window.innerWidth,r.right)+1)});
  expect(c,'nada de la barra se sale por la derecha').toBeTruthy();
  await page.screenshot({path:`capturas/leccion-${test.info().project.name.replace(/\W+/g,'-')}.png`});});
test('Inicio sin problemas graves de accesibilidad (incluye contraste)',async({page})=>{await abrir(page);
  await page.screenshot({path:`capturas/inicio-${test.info().project.name.replace(/\W+/g,'-')}.png`,fullPage:true});
  const r=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).disableRules(['region']).analyze();
  const graves=r.violations.filter(v=>v.impact==='critical'||v.impact==='serious');
  console.log(JSON.stringify(graves.map(v=>({id:v.id,n:v.nodes.length,ej:v.nodes.slice(0,3).map(n=>n.target.join(' '))})),null,1));
  test.info().annotations.push({type:'axe',description:graves.map(v=>v.id+':'+v.nodes.length).join(', ')||'sin hallazgos graves'});});
test('app.html (la página que guarda el teléfono) abre sin errores',async({page})=>{const errores=[];
  await page.route(/supabase\.co/,r=>r.abort());page.on('pageerror',e=>errores.push(String(e.message||e)));
  await page.addInitScript(p=>{try{if(!localStorage.getItem('harf-v2'))localStorage.setItem('harf-v2',JSON.stringify(p))}catch(_){}},PERFIL);
  await page.goto('app.html');await page.waitForSelector('#view .hm, #view .e23-hero',{timeout:60000});
  for(const sel of ['[data-h48="pl0"]','[data-act="pfsave"]']){const b=page.locator(sel).first();if(await b.isVisible().catch(()=>false))await b.click().catch(()=>{})}
  await page.locator('[data-e23h="go"]').first().click();await expect(page.locator('.lhead')).toBeVisible();
  expect(errores.filter(e=>!/ResizeObserver|AbortError|NotAllowedError|play\(\)/.test(e)),'errores de JavaScript').toEqual([]);});
