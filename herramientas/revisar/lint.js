// C17 · corre ESLint sobre los scripts que usa app.html y escribe un resumen (revision.json y el resumen del job)
const {execFileSync}=require('child_process');const fs=require('fs'),path=require('path');
const R=path.resolve(__dirname,'../..');const app=fs.readFileSync(path.join(R,'app.html'),'utf8');
const T=path.join(__dirname,'_scripts');fs.rmSync(T,{recursive:true,force:true});fs.mkdirSync(T);
/* ESLint solo revisa archivos debajo de su carpeta: se copian aquí */
const files=[...app.matchAll(/src="(content\/app\/[^"]+\.js)"/g)].map(m=>{const d=path.join(T,path.basename(m[1]));fs.copyFileSync(path.join(R,m[1]),d);return d});
let out;try{out=execFileSync('npx',['eslint','--config','eslint.config.mjs','--format','json','--no-warn-ignored','_scripts'],{cwd:__dirname,maxBuffer:1<<28}).toString()}catch(e){out=String(e.stdout||'')}
let res;try{res=JSON.parse(out)}catch(e){console.log('ESLint no corrió:',out.slice(0,500));process.exit(1)}if(!res.length){console.log('ESLint no revisó ningún archivo');process.exit(1)}let fatal=0;const by={},ej={};
for(const f of res){const head=(fs.readFileSync(f.filePath,'utf8').slice(0,90).split('\n')[0]).replace(/\s+/g,' ');
 for(const m of f.messages){if(m.fatal){fatal++;console.log('NO SE PUEDE LEER',path.basename(f.filePath),head,m.message);continue}
  by[m.ruleId]=(by[m.ruleId]||0)+1;(ej[m.ruleId]=ej[m.ruleId]||[]).length<15&&ej[m.ruleId].push(head.slice(0,60)+' · línea '+m.line+': '+m.message.slice(0,120))}}
fs.writeFileSync(path.join(__dirname,'revision.json'),JSON.stringify({archivos:files.length,avisos:by,ejemplos:ej},null,1));
let md='## Revisión del código (ESLint)\n\n'+files.length+' scripts revisados.\n\n| Regla | Avisos |\n|---|---|\n'+Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'| '+k+' | '+v+' |').join('\n')+'\n';
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,md);console.log(md);
process.exit(fatal?1:0);
