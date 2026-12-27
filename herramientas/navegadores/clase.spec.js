// v358 · en iPhone (motor de Safari) cada paso de la clase y del repaso cabe entero: pregunta, opciones y botón, sin deslizar
const {test,expect}=require('@playwright/test');
const PERFIL={onboarded:true,lang:'tr',mascot:'pamuk',prog:{tr:{}},xp:0,mode:'normal',profile:{name:'Prueba',av:0},place48:{tr:'no'}};
async function abrir(page){const errores=[];await page.route(/supabase\.co/,r=>r.abort());page.on('pageerror',e=>errores.push(String(e.message||e)));
  await page.addInitScript(p=>{try{if(!localStorage.getItem('harf-v2'))localStorage.setItem('harf-v2',JSON.stringify(p))}catch(_){}},PERFIL);
  await page.goto('app.html');await page.waitForSelector('#view .hm, #view .e23-hero',{timeout:60000});await page.waitForTimeout(1500);
  for(const sel of ['[data-h48="pl0"]','[data-act="pfsave"]']){const b=page.locator(sel).first();if(await b.isVisible().catch(()=>false))await b.click().catch(()=>{})}
  return errores}
/* recorre una parte y devuelve los pasos que se pasan de la pantalla */
const recorre=([l,u,p])=>new Promise(async res=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),mal=[];S.lang=l;try{await HCL.load(l)}catch(_){}
  lesson=buildLesson(u,p);S.cur[l]=lesson;lesson.e42cuts=[];tab='path';render();await w(300);const n=lesson.steps.length;
  for(let i=0;i<n;i++){const k=lesson.steps[i].k;if(k==='intro')continue;lesson.i=i;lesson.ans=null;lesson.x={};render();scrollTo(0,0);await w(330);
    const d=document.documentElement,x=d.scrollHeight-d.clientHeight,s=d.scrollWidth-d.clientWidth;if(x>8||s>2)mal.push(i+' '+k+' '+x+'/'+s)}res({n,e95:!!lesson.e95,mal})});
for(const [l,us] of [['tr',[1,6]],['ar',[0,8]],['en',[1]]])test('la clase cabe sin deslizar · '+l,async({page},info)=>{test.setTimeout(240000);const er=await abrir(page);
  for(const u of us)for(let p=0;p<(u===0&&l==='ar'?2:3);p++){const r=await page.evaluate(recorre,[l,u,p]);console.log(info.project.name,l,u,p,JSON.stringify(r));expect(r.mal,l+' unidad '+(u+1)+' parte '+(p+1)).toEqual([]);
    if(p===0&&u>0){for(const k of ['e95g','order','mc']){await page.evaluate(k=>{const i=lesson.steps.findIndex(s=>s.k===k);if(i<0)return;lesson.i=i;lesson.ans=null;lesson.x={};render()},k);await page.waitForTimeout(500);await page.screenshot({path:`capturas/clase-${l}-${k}-${info.project.name.replace(/\W+/g,'-')}.png`})}}}
  expect(er.filter(e=>!/ResizeObserver|AbortError|NotAllowedError|play\(\)/.test(e))).toEqual([])});
test('Inicio: el botón principal se ve completo al abrir',async({page},info)=>{await abrir(page);await page.evaluate(()=>{lesson=null;tab='path';render();scrollTo(0,0)});await page.waitForTimeout(900);
  const m=await page.evaluate(()=>{const b=document.querySelector('.e23-go').getBoundingClientRect(),t=document.querySelector('.tabs').getBoundingClientRect();return {b:b.bottom,t:t.top}});
  await page.screenshot({path:`capturas/inicio-arriba-${info.project.name.replace(/\W+/g,'-')}.png`});expect(m.b).toBeLessThanOrEqual(m.t)});
