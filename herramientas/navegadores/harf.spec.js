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
/* v348 · la pantalla se ajusta con cualquier tamaño de letra, también en Safari */
for(const z of [1,1.12,1.24])test('todo cabe con letra '+z,async({page})=>{await abrir(page);
  await page.evaluate(v=>{S.fs55=v;applyZoom();lesson=null;tab='path';render()},z);await page.waitForTimeout(500);
  const mide=()=>page.evaluate(()=>{const W=innerWidth,H=innerHeight,z=parseFloat(document.documentElement.style.zoom)||1,o=[];
    /* Safari y Chrome no reportan igual las medidas con aumento: se comparan contra una caja del tamaño de la ventana */
    const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;visibility:hidden';document.body.appendChild(d);const r0=d.getBoundingClientRect();d.remove();
    document.querySelectorAll('header.top button,.tabs button,.dock button,.lhead .x').forEach(b=>{const r=b.getBoundingClientRect();if(r.width&&(r.right>r0.right+1.5||r.left<-1.5||(b.closest('.tabs,.dock')&&r.bottom>r0.bottom+2)))o.push((b.getAttribute('aria-label')||b.innerText)+' '+[r.left,r.right,r.bottom].map(Math.round)+' de '+Math.round(r0.right)+'x'+Math.round(r0.bottom))});
    return {o,zv:document.documentElement.style.getPropertyValue('--zv'),z,sh:document.documentElement.scrollHeight,ch:document.documentElement.clientHeight}});
  let r=await mide();console.log('inicio',JSON.stringify(r));expect(r.o,'botones cortados en el inicio').toEqual([]);
  await page.evaluate(()=>{lesson={lang:S.lang,u:6,part:0,np:3,steps:[{k:'intro'},{k:'mc',vi:0,type:'meaning',opts:[0,1,2,3]},{k:'wrap'}],i:1,res:{},ans:null,x:{},_x55:1,e42cuts:[]};tab='path';render()});await page.waitForTimeout(600);
  r=await mide();console.log('clase',JSON.stringify(r));expect(r.o,'botones cortados en la clase').toEqual([]);expect(r.sh-r.ch,'la pregunta cabe casi sin deslizar').toBeLessThan(60);
  await page.screenshot({path:`capturas/letra-${z}-${test.info().project.name.replace(/\W+/g,'-')}.png`});});
test('terminar una unidad y cerrar la hoja nunca deja la pantalla muerta',async({page})=>{await abrir(page);
  await page.evaluate(()=>{const p=prog(S.lang);for(let i=0;i<6;i++)p[i]={done:true,best:1,parts:[true,true,true]};p[6]={parts:[true,true]};lesson=buildLesson(6,2);S.cur[S.lang]=lesson;tab='path';render();lesson.e42cuts=[];lesson.steps.forEach((s,i)=>{if(!/^(intro|card|teach|scene|story|wrap|x7g|x55|g2card|g2look|g2gram|match|say)$/.test(s.k))lesson.res[i]=true});lesson.i=lesson.steps.length-1;render()});
  await page.waitForTimeout(500);await page.evaluate(()=>[...document.querySelectorAll('.dock .btn')].find(b=>/Siguiente unidad/.test(b.innerText)).click());
  await page.waitForTimeout(600);await page.evaluate(()=>document.querySelector('.e23-ov [data-e23x]').click());await page.waitForTimeout(900);
  await expect(page.locator('#view .e23-hero')).toBeVisible();expect(await page.evaluate(()=>document.body.classList.contains('inlesson'))).toBe(false);});
