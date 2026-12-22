/* ================= GOOGLE DRIVE ================= */
const GD="Google Drive", FOLDER="Harf · Idiomas", PFILE="harf-progreso.json";
let MCP, SAMPLE, driveBusy=false, driveMsg="", driveNote="", pushTimer=null;
S.drive=S.drive||{linked:false,docs:{}};S.drive.docs=S.drive.docs||{};
S.tutor=S.tutor||{};
const CL=window.claude;
if(CL&&CL.use){
  CL.use("mcp").then(async m=>{let own=true;try{const u=await CL.use("user");if(u)own=!!(await u.isOwner())}catch(e){window.__hc&&__hc(e)}MCP=own?m:null;render();if(MCP)drivePull(false)}).catch(()=>{MCP=null;render()});
  CL.use("sample").then(s=>{SAMPLE=s;render()}).catch(()=>{SAMPLE=null});
}else{MCP=null;SAMPLE=null}

const pickId=p=>p&&(p.id||p.file&&p.file.id||p.files&&p.files[0]&&p.files[0].id||(JSON.stringify(p).match(/"id"\s*:\s*"([^"]+)"/)||[])[1]);
const pickUrl=p=>p&&(p.viewUrl||p.webViewLink||p.file&&(p.file.viewUrl||p.file.webViewLink));
async function dcall(tool,input){const r=await MCP.callTool(GD,tool,input,{cache:false});return r.payload}
function driveErr(e){
  const c=e&&e.code;
  return c==="server_not_connected"?"Google Drive no está conectado. Agrégalo en claude.ai → Configuración → Conectores y vuelve a intentar."
   :c==="needs_reauth"?"Tu sesión de Google Drive venció. Vuelve a conectarlo en claude.ai → Configuración → Conectores."
   :c==="not_in_manifest"||c==="approval_required"||c==="consent_required"?"Harf necesita tu permiso para usar Drive. Toca el botón otra vez y elige Permitir."
   :c==="selection_required"?"Tienes más de una cuenta de Drive: elige cuál usar en el aviso de claude.ai."
   :c==="blocked_by_policy"?"Tu organización no permite usar Drive desde esta página."
   :c==="server_unavailable"||c==="upstream_error"||c==="rate_limited"?"Drive no respondió. Intenta de nuevo en un momento."
   :"No se pudo usar Drive"+(c?` (${c})`:"")+".";
}
async function ensureFolder(){
  if(S.drive.folderId)return S.drive.folderId;
  const r=await dcall("search_files",{query:`title = '${FOLDER}' and mimeType = 'application/vnd.google-apps.folder'`,excludeContentSnippets:true,pageSize:5});
  const f=(r&&r.files||[])[0];
  if(f){S.drive.folderId=f.id;S.drive.folderUrl=f.viewUrl}
  else{const c=await dcall("create_file",{title:FOLDER,contentMimeType:"application/vnd.google-apps.folder"});S.drive.folderId=pickId(c);S.drive.folderUrl=pickUrl(c)}
  if(!S.drive.folderUrl&&S.drive.folderId)S.drive.folderUrl="https://drive.google.com/drive/folders/"+S.drive.folderId;
  save();return S.drive.folderId;
}
function snapshot(){return {app:"harf",v:2,curV:S.curV||0,updatedAt:S.updatedAt||Date.now(),data:{lang:S.lang,xp:S.xp,streak:S.streak,last:S.last,today:S.today,rom:S.rom,prog:S.prog,srs:S.srs,cur:S.cur,tutor:S.tutor,docs:S.drive.docs,lib:S.drive.lib||{},sheet:S.drive.sheet||{},lf:S.drive.lf||{},gen:S.gen||{},cert:S.cert||{},hist:S.hist||{},goal:S.goal||null,onboarded:!!S.onboarded}}}
function b64text(p){
  if(p==null)return null;
  if(typeof p==="object"&&(p.app==="harf"))return JSON.stringify(p);
  if(typeof p==="string"&&p.trim().startsWith("{"))return p;
  let s=typeof p==="string"?p:(p.content||p.base64Content||p.data||p.contents||p.text||(p.file&&p.file.content));
  if(typeof s!=="string")return null;s=s.trim();
  if(s.startsWith("{"))return s;
  try{const bin=atob(s.replace(/\s/g,""));const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new TextDecoder().decode(u)}catch(e){return null}
}
function resText(res){
  if(!res)return null;
  for(const blk of res.content||[]){
    const r=blk&&blk.resource;
    if(r){if(typeof r.text==="string")return r.text;if(typeof r.blob==="string"){const t=b64text(r.blob);if(t)return t}}
    if(blk&&blk.type==="text"&&typeof blk.text==="string"){const t=blk.text.trim();if(t.startsWith("{"))return t;const d=b64text(t);if(d&&d.trim().startsWith("{"))return d}
    if(blk&&typeof blk.blob==="string"){const t=b64text(blk.blob);if(t)return t}
    if(blk&&typeof blk.data==="string"){const t=b64text(blk.data);if(t)return t}
  }
  return b64text(res.payload!==undefined?res.payload:res.structuredContent);
}
function mergeRemote(r){
  const d=isObj(r.data)?r.data:{};let changed=false;
  for(const k of ["prog","srs","cur","tutor","docs","gen","cert"])if(d[k]!=null&&!isObj(d[k]))delete d[k];
  if((r.curV||0)<3&&d.prog){const add={ar:HARF.ar.units.filter(u=>u.read).length,zh:HARF.zh.units.filter(u=>u.read).length};
    for(const l in add){const P=d.prog[l];if(P&&Object.keys(P).length){const n={};for(const k in P)n[+k+add[l]]=P[k];for(let i=0;i<add[l];i++)n[i]={done:true,best:1};d.prog[l]=n}if(d.cur)delete d.cur[l];if(d.tutor)delete d.tutor[l]}}
  S.xp=Math.max(S.xp||0,Number.isFinite(d.xp)?d.xp:0);
  if((d.streak||0)>(S.streak||0)){S.streak=d.streak;S.last=d.last}
  for(const l in d.prog||{}){if(!HARF[l]||!isObj(d.prog[l]))continue;const P=prog(l);for(const u in d.prog[l]){const a=P[u]||{},b=d.prog[l][u];if(!isObj(b))continue;const nw=(+b.at||0)>(+a.at||0),n=Object.assign({},nw?a:b,nw?b:a,{done:!!(a.done||b.done),best:Math.max(a.best||0,b.best||0)});{const pa=a.parts||[],pb=b.parts||[];if(pa.length||pb.length){n.parts=[0,1,2].map(i=>!!(pa[i]||pb[i]));if(String(n.parts)!==String(pa.map(Boolean)))changed=true}}if(n.done!==a.done||n.best!==a.best||nw){P[u]=n;changed=true}}}
  for(const l in d.srs||{}){if(!HARF[l]||!isObj(d.srs[l]))continue;const Q=srs(l);for(const k in d.srs[l]){const a=Q[k],b=d.srs[l][k];if(!isObj(b)||!Number.isFinite(b.box)||!Number.isFinite(b.due))continue;if(!a||b.box>a.box||(b.box===a.box&&b.due>a.due)){Q[k]=b;changed=true}}}
  for(const l in d.cur||{})if(!S.cur[l]&&d.cur[l]){S.cur[l]=d.cur[l];changed=true}
  for(const l in d.tutor||{})if(!S.tutor[l]&&d.tutor[l]){S.tutor[l]=d.tutor[l];changed=true}
  Object.assign(S.drive.docs,Object.assign({},d.docs||{},S.drive.docs));
  for(const k of ["lib","sheet","lf"]){S.drive[k]=Object.assign({},d[k]||{},S.drive[k]||{})}
  S.gen=S.gen||{};for(const l in d.gen||{}){if(!HARF[l]||!Array.isArray(d.gen[l]))continue;const a=S.gen[l]||[],b=d.gen[l];if(b.length>a.length){S.gen[l]=b.map((x,i)=>a[i]||x);if(typeof applyGen==="function")applyGen(l);changed=true}}
  S.cert=S.cert||{};for(const l in d.cert||{}){S.cert[l]=Object.assign({},d.cert[l],S.cert[l]||{})}
  if(isObj(d.today)&&S.today&&d.today.d===S.today.d&&Number.isFinite(d.today.xp))S.today.xp=Math.max(S.today.xp,d.today.xp);
  if(isObj(d.hist)){S.hist=S.hist||{};for(const k in d.hist)if(Number.isFinite(d.hist[k]))S.hist[k]=Math.max(S.hist[k]||0,d.hist[k])}
  if(d.goal&&!S.goal)S.goal=d.goal;if(d.onboarded)S.onboarded=true;
  sanitizeState();
  return changed;
}
async function drivePull(interactive){
  if(!MCP||driveBusy)return;driveBusy=true;driveMsg="";render();
  try{
    const fid=await ensureFolder();
    const r=await dcall("search_files",{query:`title = '${PFILE}' and parentId = '${fid}'`,excludeContentSnippets:true,pageSize:10});
    const files=(r&&r.files||[]).sort((a,b)=>String(b.modifiedTime||b.createdTime).localeCompare(String(a.modifiedTime||a.createdTime)));
    S.drive.linked=true;
    if(files[0]){
      const res=await MCP.callTool(GD,"download_file_content",{fileId:files[0].id},{cache:false});
      const txt=resText(res);let remote=null;try{remote=JSON.parse(txt)}catch(e){window.__hc&&__hc(e)}
      if(remote&&remote.app==="harf"){
        const before=JSON.stringify([S.prog,S.srs,S.xp]);
        mergeRemote(remote);S.drive.fileId=files[0].id;
        const after=JSON.stringify([S.prog,S.srs,S.xp]);
        if(before!==after)driveNote="Progreso recuperado de Drive.";
        save();driveBusy=false;
        if(after!==JSON.stringify([remote.data.prog,remote.data.srs,remote.data.xp]))await drivePush(true);
        else{S.drive.savedAt=Date.now();save()}
      }else{driveMsg="El archivo de progreso en Drive no se pudo leer. Se guardará uno nuevo.";driveBusy=false;await drivePush(true)}
      for(const f of files.slice(1))dcall("trash_file",{fileId:f.id}).catch(()=>{});
    }else{driveBusy=false;await drivePush(true)}
    if(!driveMsg){if(interactive)toast("Listo.");setTimeout(backfillDocs,300)}
  }catch(e){driveMsg=driveErr(e)}
  driveBusy=false;render();
}
async function drivePush(quiet){
  if(!MCP||driveBusy)return;driveBusy=true;if(!quiet){driveMsg="";render()}
  try{
    const fid=await ensureFolder();
    const c=await dcall("create_file",{title:PFILE,parentId:fid,textContent:JSON.stringify(snapshot()),contentMimeType:"application/json",disableConversionToGoogleType:true});
    const nid=pickId(c),old=S.drive.fileId;
    if(nid){S.drive.fileId=nid;if(old&&old!==nid)dcall("trash_file",{fileId:old}).catch(()=>{})}
    S.drive.linked=true;S.drive.savedAt=Date.now();driveMsg="";save();
    
  }catch(e){driveMsg=driveErr(e)}
  driveBusy=false;render();
}
let dirty=false;
function schedulePush(fast){if(!MCP||!S.drive.linked)return;dirty=true;clearTimeout(pushTimer);pushTimer=setTimeout(()=>{if(driveBusy){schedulePush(fast);return}dirty=false;drivePush(true)},fast?1500:8000)}
const _save=save;save=function(){_save();if(!driveBusy&&MCP&&S.drive.linked)schedulePush()};
function flushPush(){if(dirty&&!driveBusy){clearTimeout(pushTimer);dirty=false;drivePush(true)}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flushPush()});
if(window.addEventListener)window.addEventListener("pagehide",flushPush);
/* respalda en Drive las unidades terminadas que todavía no tienen documento */
let backfilling=false;

function ago(t){if(!t)return "";const m=Math.round((Date.now()-t)/6e4);return m<1?"hace un momento":m<60?`hace ${m} min`:m<1440?`hace ${Math.round(m/60)} h`:`hace ${Math.round(m/1440)} d`}

/* ---- documentos de lección ---- */
const unhtml=h=>String(h).replace(/<br\s*\/?>/g,"\n").replace(/<b>(.*?)<\/b>/g,"**$1**").replace(/<[^>]+>/g,"");
const mdCell=c=>String(c).replace(/\|/g,"\\|");
function mdTable(tb){if(!tb||!tb.length)return "";const n=tb[0].length;return `| ${tb[0].map(mdCell).join(" | ")} |\n| ${Array(n).fill("---").join(" | ")} |\n`+tb.slice(1).map(r=>`| ${r.map(mdCell).join(" | ")} |`).join("\n")+"\n"}
function unitMarkdown(lang,ui,res){
  const l=HARF[lang],u=l.units[ui];let m=`# Harf · ${l.name} · Unidad ${ui+1}: ${u.t}\n\n**Objetivo:** ${u.goal}\n\n`;
  if(res){m+=`## Mi resultado\n\n- Fecha: ${new Date().toLocaleDateString("es-MX",{day:"numeric",month:"long",year:"numeric"})}\n- Calificación: ${Math.round(res.score*100)} %${res.ok!=null?` (${res.ok} de ${res.graded} aciertos)`:" (mejor resultado)"}${res.score>=.7?" · aprobada":" · por repetir"}\n`;
    if(res.missed.length)m+=`- Para repasar:\n${res.missed.map(x=>`  - ${x[0]} — ${x[1]}`).join("\n")}\n`;m+="\n"}
  m+=`## Vocabulario\n\n`+mdTable([["Palabra","Pronunciación","Significado","Nota"],...u.v.map(w=>[w[0],w[1],w[2],w[3]||""])])+"\n";
  m+=`## Gramática\n\n`+u.g.map(g=>`### ${g.h}\n\n${unhtml(g.b)}\n\n${g.tb?mdTable(g.tb)+"\n":""}${g.ex?g.ex.map(e=>`- **${e[0]}** · *${e[1]}* · ${e[2]}`).join("\n")+"\n\n":""}${g.q.map(q=>`> ${q.q} **${q.o[q.a]}**. ${q.why||""}`).join("\n>\n")}\n`).join("\n")+"\n";
  m+=`## Diálogo\n\n*${u.d.set}*\n\n`+u.d.l.map(x=>`**${x[0]}:** ${x[1]}  \n*${x[2]}*  \n${x[3]}\n`).join("\n")+"\n";
  m+=`## Frases clave\n\n`+u.s.map(s=>`- **${joinFor(lang,s[0])}** · *${s[1]}* · ${s[2]}`).join("\n")+"\n\n";
  m+=`## Cultura\n\n${u.c}\n`;
  return m;
}
const joinFor=(lang,s)=>lang==="zh"?s.split(" ").join(""):s;

/* sin tarjetas de Drive en pantalla: un aviso breve una sola vez por sesión */
let driveToasted=false;
function driveAlert(){if(driveMsg&&typeof MCP!=="undefined"&&MCP&&!driveToasted){driveToasted=true;setTimeout(()=>toast(driveMsg),0)}return ""}

/* ================= TUTOR ================= */
let tutorBusy=false,tutorErr="";
function tState(){const t=S.tutor[S.lang];return t&&Number.isInteger(t.u)&&L().units[t.u]&&Array.isArray(t.msgs)?t:null}
function unlockedUnits(){const p=prog(S.lang);return L().units.map((u,i)=>i).filter(i=>!L().units[i].read&&(i===0||p[i-1]?.done))}
function tutorPrompt(t){
  const l=L(),u=l.units[t.u];
  const romHint=S.lang==="ar"?"transliteración latina":S.lang==="zh"?"pinyin con tonos":"pronunciación escrita como se lee en español de México (la th inglesa se escribe «th»)";
  const conv=t.msgs.map(m=>m.who==="me"?`Alumno: ${m.text}`:`Tutor: ${m.reply}`).join("\n")||"(todavía no hay mensajes: abre tú la conversación con un saludo y una primera pregunta)";
  return `Eres un tutor paciente de ${l.name} (${S.lang==="ar"?"árabe estándar moderno":l.name}) para un hispanohablante de México de nivel ${LV()}.
Escenario de práctica: «${u.t}». Situación: ${u.d.set}
Vocabulario que conoce: ${u.v.map(w=>`${w[0]} (${w[2]})`).join("; ")}.
Gramática que conoce: ${u.g.map(g=>g.h).join("; ")}.
Reglas:
- Responde SIEMPRE en ${l.name}, con frases muy cortas de nivel ${LV()} (máximo 2 frases), usando sobre todo ese vocabulario y terminando con una pregunta para que siga la conversación.
- ${S.lang==="ar"?"Escribe el árabe con todas las vocales cortas (tashkīl).":S.lang==="zh"?"Escribe en caracteres simplificados.":""}
- El alumno puede escribir en ${l.name}, en transliteración o en español. Si escribe en español o con errores, en "better" pon cómo se diría bien en ${l.name}, y en "fix" explica el error en una frase corta en español. Si su mensaje estuvo bien, deja "fix" y "better" vacíos.
- En "ideas" da 3 respuestas cortas que el alumno podría decir ahora, en ${l.name}, con su traducción.
Conversación:
${conv}
Devuelve SOLO un objeto JSON con esta forma exacta:
{"reply":"tu mensaje en ${l.name}","rom":"${romHint} de reply","es":"traducción de reply al español","fix":"","better":"","ideas":[{"t":"frase en ${l.name}","es":"traducción"}]}`;
}
async function tutorTurn(){
  const t=tState(),lang0=S.lang;if(!t||!SAMPLE||tutorBusy)return;tutorBusy=true;tutorErr="";render();
  try{
    const r=await SAMPLE.json(tutorPrompt(t),{modelTier:"default"});
    if(!r||typeof r.reply!=="string")throw {code:"invalid_json"};
    const last=t.msgs[t.msgs.length-1];if(last&&last.who==="me"){last.fix=r.fix||"";last.better=r.better||""}
    t.msgs.push({who:"t",reply:r.reply,rom:r.rom||"",es:r.es||"",ideas:Array.isArray(r.ideas)?r.ideas.slice(0,3):[]});
    if(t.msgs.length>40)t.msgs=t.msgs.slice(-40);
    save();if(S.lang===lang0&&tab==="tutor")speak(r.reply);
  }catch(e){tutorErr=e&&e.code==="not_granted"?"Para usar el tutor, permite que esta página consulte a Claude cuando aparezca el aviso.":e&&e.code==="rate_limited"?"Llegaste al límite de uso por ahora. Intenta más tarde.":"El tutor no pudo responder. Intenta de nuevo."}
  tutorBusy=false;render();const box=$("#chatend");if(box&&box.scrollIntoView)box.scrollIntoView({block:"end"});
}
const PEN='<svg class="pen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>';
const RESETI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>';
const CHATI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg>';


/* ================= EXPLICAR ERRORES ================= */
async function explainWhy(){
  if(!SAMPLE||!lesson||!lesson.ans)return;const s=lesson.steps[lesson.i],u=LU(),l=L();
  let ctx="";
  if(s.k==="check"){const q=u.g[s.gi].q[s.qi];ctx=`Pregunta: ${q.q}\nOpciones: ${q.o.join(" / ")}\nEl alumno eligió: ${q.o[lesson.ans.pick]}\nCorrecta: ${q.o[q.a]}\nTema: ${u.g[s.gi].h}`}
  else if(s.k==="mc"){const w=u.v[s.vi];ctx=`Ejercicio de vocabulario. Correcta: ${w[0]} (${w[1]}) = ${w[2]}. El alumno eligió: ${u.v[lesson.ans.pick][0]} = ${u.v[lesson.ans.pick][2]}`}
  else if(s.k==="order"||s.k==="listen"){const sen=u.s[s.si];ctx=`Ordenar frase. Correcta: ${joinT(toks(sen[0]))} (${sen[1]}) = ${sen[2]}. El alumno armó: ${lesson.x.p.map(b=>s.bank[b]).join(" ")}`}
  else if(s.k==="type"){const w=u.v[s.vi];ctx=`Escribir. Correcta: ${w[0]} = ${w[2]}. El alumno escribió: ${lesson.ans.val}`}
  else if(s.k==="sceneq"){const ln=u.d.l[s.li];ctx=`Comprensión. Frase: ${ln[1]} (${ln[2]}) = ${ln[3]}. El alumno eligió: ${u.d.l[lesson.ans.pick][3]}`}
  else return;
  const x=lesson.x;x.whyBusy=true;render();
  try{const r=await SAMPLE(`Eres profesor de ${l.name} para hispanohablantes de nivel ${LV()}. Explica en español, en 2 o 3 frases cortas y claras, por qué la respuesta del alumno está mal y cuál es la regla o el truco para recordarlo. Sin saludos ni rodeos.\n\n${ctx}`,{modelTier:"quick"});
    x.why=String(r&&r.text||"")}
  catch(e){x.why=e&&e.code==="not_granted"?"Para ver explicaciones, permite que esta página consulte a Claude.":"No se pudo obtener la explicación. Intenta de nuevo."}
  x.whyBusy=false;render();
}

/* ================= EVENTOS EXTRA ================= */
document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;const d=t.dataset;
  if(d.act==="dconnect"||d.act==="dpull")drivePull(true);
  else if(d.act==="dpush")drivePush(false);
  
  else if(d.act==="why")explainWhy();
  else if(d.tunit!==undefined){const i=+d.tunit;const cur=tState();if(!cur||cur.u!==i){S.tutor[S.lang]={u:i,msgs:[]};save();render();tutorTurn()}}
  else if(d.act==="treset"){const t=tState();if(t){S.tutor[S.lang]={u:t.u,msgs:[]};save();render();tutorTurn()}}
  else if(d.act==="tretry")tutorTurn();
  else if(d.idea!==undefined){const t=tState(),lastT=t&&[...t.msgs].reverse().find(m=>m.who==="t");const x=lastT&&lastT.ideas[+d.idea];const b=$("#chatbox");if(x&&b){b.value=x.t;b.focus()}}
});
document.addEventListener("submit",e=>{
  if(!e.target||!e.target.dataset||e.target.dataset.form!=="chat")return;
  e.preventDefault();e.stopImmediatePropagation();const b=$("#chatbox"),v=b&&b.value.trim();const t=tState();
  if(!v||!t||tutorBusy)return;t.msgs.push({who:"me",text:v});save();render();tutorTurn();
},true);

