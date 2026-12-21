const fs=require('fs');eval(fs.readFileSync('lzt.js','utf8').split('const strip=')[0]);
const plan=process.env.PLAN?JSON.parse(process.env.PLAN):{tr:[0,3,12],ar:[2,30],en:[1,20],fr:[4],zh:[2,40]};
const b=lazyLoad(process.argv[2],{'harf-v2':JSON.stringify({onboarded:true,lang:'tr',mascot:'pamuk',prog:{},xp:120})});const W=b.dom.window;
setTimeout(async()=>{const E=c=>W.eval(c);let fails=0,steps=0;
 for(const l in plan){await W.eval(`HCL.load("${l}")`);for(const ui of plan[l])for(const part of [0,1,2]){
  try{E(`S.lang="${l}";tab="path";window.__les=buildLesson(${ui},${part});lesson=window.__les;S.cur[S.lang]=lesson;lesson.i=0;lesson.ans=null;lesson.x={}`)}catch(e){console.log('build',l,ui,part,e.message);fails++;continue}
  let g=0;while(g++<300){let k;try{k=E('lesson&&lesson.steps[lesson.i]&&lesson.steps[lesson.i].k')}catch(e){break}
   if(!k)break;try{E('render()')}catch(e){console.log('render',l,ui,part,k,e.message);fails++}
   steps++;if(k==='wrap')break;
   try{if(['intro','card','teach','scene','story','x7g'].includes(k))E('go(1)');else{E('answer(true,{});render();go(1)')}}catch(e){console.log('step',l,ui,part,k,e.message);fails++;try{E('go(1)')}catch(_){break}}}}}
 console.log('steps',steps,'fails',fails,'errs',b.errs.filter(x=>!/HTMLMediaElement|fonts.google|nofetch/.test(x)).slice(0,8));process.exit(0)},9000);
