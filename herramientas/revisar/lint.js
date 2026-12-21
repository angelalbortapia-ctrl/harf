// C17 · corre ESLint sobre los scripts que usa app.html y escribe un resumen (revision.json y el resumen del job)
const {execFileSync}=require('child_process');const fs=require('fs'),path=require('path');
const R=path.resolve(__dirname,'../..');const app=fs.readFileSync(path.join(R,'app.html'),'utf8');
const files=[...app.matchAll(/src="(content\/app\/[^"]+\.js)"/g)].map(m=>path.join(R,m[1]));
let out;try{out=execFileSync('npx',['eslint','--format','json','--no-warn-ignored',...files],{cwd:__dirname,maxBuffer:1<<28}).toString()}catch(e){out=String(e.stdout||'')}
const res=JSON.parse(out||'[]');let fatal=0;const by={},ej={};
for(const f of res){const head=(fs.readFileSync(f.filePath,'utf8').slice(0,90).split('\n')[0]).replace(/\s+/g,' ');
 for(const m of f.messages){if(m.fatal){fatal++;console.log('NO SE PUEDE LEER',path.basename(f.filePath),head,m.message);continue}
  by[m.ruleId]=(by[m.ruleId]||0)+1;(ej[m.ruleId]=ej[m.ruleId]||[]).length<15&&ej[m.ruleId].push(head.slice(0,60)+' · línea '+m.line+': '+m.message.slice(0,120))}}
fs.writeFileSync(path.join(__dirname,'revision.json'),JSON.stringify({archivos:files.length,avisos:by,ejemplos:ej},null,1));
let md='## Revisión del código (ESLint)\n\n'+files.length+' scripts revisados.\n\n| Regla | Avisos |\n|---|---|\n'+Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'| '+k+' | '+v+' |').join('\n')+'\n';
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,md);console.log(md);
process.exit(fatal?1:0);
