// La lección aprovecha la pantalla: en ningún paso queda un hueco grande sin nada, nada se sale y los dibujos cargan. En los cinco idiomas
const {test,expect}=require('@playwright/test');
const PERFIL={onboarded:true,lang:'tr',mascot:'moncho',xp:900,streak:4,mode:'normal',profile:{name:'Prueba',av:3},comp48:1,place48:{tr:'no',ar:'no',en:'no',fr:'no',zh:'no'},prog:{tr:{},ar:{},en:{},fr:{},zh:{}}};
for(const [l,u,p] of [['tr',18,0],['tr',24,2],['ar',15,0],['en',10,1],['fr',12,1],['zh',15,1]])test(`la lección sin huecos · ${l} ${u+1}.${p+1}`,async({page},info)=>{test.setTimeout(200000);const er=[],rotas=[];page.on('pageerror',e=>er.push(String(e.message||e)));page.on('response',r=>{if(/img\/loc\//.test(r.url())&&r.status()>399)rotas.push(r.url())});
  await page.route(/supabase\.co/,r=>r.abort());await page.addInitScript(p=>{try{if(!localStorage.getItem('harf-v2'))localStorage.setItem('harf-v2',JSON.stringify(p))}catch(_){}},PERFIL);
  await page.setViewportSize({width:402,height:874});await page.goto('app.html');await page.waitForFunction(()=>window.LEC&&window.H60&&document.querySelector('#view .hm, #view .e23-hero'),null,{timeout:60000});await page.waitForTimeout(1000);
  const n=await page.evaluate(([l,u,p])=>{S.lang=l;tab='path';lesson=buildLesson(u,p);lesson.u=u;lesson.i=0;lesson.res=lesson.res||{};render();return lesson.steps.length},[l,u,p]);const mal=[];
  for(let i=1;i<n;i++){const k=await page.evaluate(i=>{lesson.i=i;lesson.ans=null;render();return lesson.steps[i].k},i);if(k==='wrap')break;
    let m;for(let v=0;v<12;v++){await page.waitForTimeout(200);m=await page.evaluate(()=>{const V=document.querySelector('#view'),L=V.querySelector('.lesson'),R=[];if(!V.querySelector('.stage.lec3'))return {h:0,s:0};
      for(const e of L.querySelectorAll('.steplab,.lh,.esc3,.wcard,.r95,.g95,.opt,.tok,.answer,.spans,input,.key,.linkbtn,.ctx,.u95,.dock,details')){const r=e.getBoundingClientRect();if(r.width>3&&r.height>3)R.push([r.top,r.bottom])}
      R.sort((a,b)=>a[0]-b[0]);let y=56,h=0;for(const [a,b] of R){h=Math.max(h,a-y);y=Math.max(y,b)}if(V.classList.contains('aire61'))h=0;
      const a=L.querySelector('.esc3'),g=a&&a.querySelector('.h60-abub').getBoundingClientRect(),q=a&&a.getBoundingClientRect();
      return {h:Math.round(h),s:document.documentElement.scrollHeight-innerHeight>3?1:0,g:a&&(g.top<q.top-1||g.bottom>q.bottom+1||g.right>q.right+1)?1:0}});if(m.h<150&&!m.s&&!m.g)break}
    if(m.h>=150||m.s||m.g)mal.push(`${i} ${k} ${JSON.stringify(m)}`);if([2,6,10].includes(i))await page.screenshot({path:`capturas/leccion-${l}-${i}-${info.project.name.replace(/\W+/g,'-')}.png`})}
  expect(mal).toEqual([]);expect(rotas).toEqual([]);expect(er.filter(e=>!/ResizeObserver|AbortError|NotAllowedError|play\(\)/.test(e))).toEqual([])});
