// C11 · fotos de referencia de cada pantalla. Si una publicación cambia algo que no debía, la prueba falla y deja la diferencia en el reporte.
// Las fotos viven en herramientas/navegadores/fotos/. Para aceptar un cambio a propósito: commit con «[fotos]» en el mensaje, o correr la acción a mano con «actualizar fotos».
const {test,expect}=require('@playwright/test');
const PERFIL={onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:{}},xp:0,mode:'normal',profile:{name:'Prueba',av:0},place48:{tr:'no'}};
async function abrir(page){
  /* solo lo que sirve la propia página: sin Supabase, videos ni nada de fuera */
  await page.route(u=>!/^http:\/\/127\.0\.0\.1:8123\//.test(String(u)),r=>r.abort());
  await page.clock.setFixedTime(new Date('2026-12-21T12:00:00-06:00'));
  await page.addInitScript(p=>{let s=42;Math.random=function(){s=(s*16807)%2147483647;return (s-1)/2147483646};
    try{if(!localStorage.getItem('harf-v2'))localStorage.setItem('harf-v2',JSON.stringify(p))}catch(_){}},PERFIL);
  await page.goto('index.html');await page.waitForSelector('#view .hm, #view .e23-hero',{timeout:60000});
  for(const sel of ['[data-h48="pl0"]','[data-act="pfsave"]','[data-e45="msok"]']){const b=page.locator(sel).first();if(await b.isVisible().catch(()=>false))await b.click().catch(()=>{})}
  await page.waitForTimeout(1500)}
const foto={maxDiffPixelRatio:0.02,animations:'disabled',caret:'hide'};
test('foto: Inicio',async({page})=>{await abrir(page);await expect(page).toHaveScreenshot('inicio.png',foto)});
test('foto: primer paso de la lección',async({page})=>{await abrir(page);await page.locator('[data-e23h="go"]').first().click();
  await expect(page.locator('.lhead')).toBeVisible();await page.waitForTimeout(3000);/* el paisaje del fondo entra despacio */await expect(page).toHaveScreenshot('leccion.png',foto)});
for(const [nom,tab] of [['repaso','Practicar'],['tutor','Tutor'],['biblioteca','Biblioteca']])
  test('foto: '+tab,async({page})=>{await abrir(page);await page.getByRole('navigation',{name:'Secciones'}).getByRole('button',{name:tab}).click();
    await page.waitForTimeout(1000);await expect(page).toHaveScreenshot(nom+'.png',foto)});
