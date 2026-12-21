function DL(){return S.drive=S.drive||{linked:!1,docs:{}},S.drive.lib=S.drive.lib||{},S.drive.lf=S.drive.lf||{},S.drive.sheet=S.drive.sheet||{},S.drive}DL();const ROMN={tr:"Pronunciación",ar:"Transliteración",en:"Pronunciación",zh:"Pinyin",fr:"Pronunciación"},mdc=c=>String(c??"").replace(/\|/g,"\\|").replace(/\n/g," ");function mdT(rows){if(!rows||!rows.length)return"";const n=rows[0].length;return`| ${rows[0].map(mdc).join(" | ")} |
| ${Array(n).fill("---").join(" | ")} |
`+rows.slice(1).map(r=>`| ${r.map(mdc).join(" | ")} |`).join(`
`)+`

`}const unb=h=>String(h).replace(/<br\s*\/?>/g,`
`).replace(/<b>(.*?)<\/b>/g,"**$1**").replace(/<[^>]+>/g,""),jt=(lang,s)=>lang==="zh"?s.split(" ").join(""):s;function seedR(n){let x=n||1;return()=>(x=x*16807%2147483647)/2147483647}function classTitle(lang,ui){const u=HARF[lang].units[ui];return`${HARF[lang].name} · Clase ${String(ui+1).padStart(2,"0")} · ${u.t}`}function classMarkdown(lang,ui,extra){const l=HARF[lang],u=l.units[ui],R=ROMN[lang],rnd=seedR(ui*97+lang.length*13+7),pick=(a,n2)=>a.map(x=>[rnd(),x]).sort((p,q2)=>p[0]-q2[0]).slice(0,n2).map(p=>p[1]);let m=`# ${l.name} · Clase ${ui+1}: ${u.t}

`;m+=`**Nivel:** A1 · **Duración sugerida:** 45 a 60 minutos · **Curso:** Harf

`,m+=`## Objetivo de la clase

${u.goal}

`,m+=`Al terminar esta clase podrás:

`+u.g.map(g=>`- Usar: ${g.h}`).join(`
`)+`
- Reconocer y pronunciar ${u.v.length} ${u.read?"letras, sílabas y palabras":"palabras y expresiones"} nuevas
- ${u.read?"Leer en voz alta palabras completas":"Entender y repetir un diálogo real"}: ${u.d.set.replace(/\.$/,"")}

`,m+=`## 1. ${u.read?"Letras y sílabas":"Vocabulario"}

`,m+=mdT([[u.read?"Escritura":"Palabra",R,u.read?"Sonido / significado":"Significado","Nota"],...u.v.map(w=>[w[0],w[1],w[2],w[3]||""])]),m+=`**Cómo estudiarlo:** lee cada fila en voz alta tres veces. Tapa la columna de significado y prueba recordarla. Luego tapa la palabra y trata de decirla en ${l.name.toLowerCase()}.

`,u.g.forEach((g,gi)=>{m+=`## ${gi+2}. ${u.read?"Cómo se lee":"Gramática"}: ${g.h}

${unb(g.b)}

`,g.tb&&(m+=mdT(g.tb)),g.ex&&g.ex.length&&(m+=`**Ejemplos**

`+mdT([["Frase",R,"Español"],...g.ex.map(e=>[e[0],e[1],e[2]])]));const errs=g.q.map(q2=>({mal:q2.o.filter((_,k)=>k!==q2.a),bien:q2.o[q2.a],why:q2.why}));m+=`**Ojo con estos errores**

`+errs.map(e=>`- Correcto: **${e.bien}**. No: ${e.mal.join(" / ")}. ${e.why||""}`).join(`
`)+`

`});const n=u.g.length+2;m+=`## ${n}. ${u.read?"Práctica de lectura":"Diálogo"}

*${u.d.set}*

`,m+=mdT([[u.read?"#":"Quién","Texto",R,"Español"],...u.d.l.map(x=>[x[0],x[1],x[2],x[3]])]),m+=`**Actividad:** ${u.read?"lee cada palabra en voz alta antes de mirar la transliteración. Repite hasta leerla sin dudar.":"lee el diálogo en voz alta dos veces, una por cada personaje. Después cambia los nombres y los datos por los tuyos."}

`,m+=`## ${n+1}. Frases clave para memorizar

`+mdT([["Frase",R,"Español"],...u.s.map(s=>[jt(lang,s[0]),s[1],s[2]])]);const ans=[];let q=0;return m+=`## ${n+2}. Ejercicios

### A. ¿Qué significa?

`,pick(u.v,6).forEach(w=>{q++,m+=`${q}. ${w[0]}  ________
`,ans.push(`${q}. ${w[2]}`)}),m+=`
### B. ${u.read?"Escribe en":"Traduce al"} ${l.name.toLowerCase()}

`,pick(u.s,4).forEach(s=>{q++,m+=`${q}. ${s[2]}  ________
`,ans.push(`${q}. ${jt(lang,s[0])} (${s[1]})`)}),m+=`
### C. Completa la frase

`,pick(u.s.filter(s=>s[0].split(" ").length>=2),3).forEach(s=>{q++;const t=s[0].split(" "),k=Math.floor(rnd()*t.length),gap=t.slice(),w=gap[k];gap[k]="______",m+=`${q}. ${jt(lang,gap.join(" "))}  (${s[2]})
`,ans.push(`${q}. ${w}`)}),m+=`
### D. Elige la opción correcta

`,u.g.forEach(g=>g.q.forEach(x=>{q++,m+=`${q}. ${x.q} — `+x.o.map((o,k)=>`**${"abc"[k]})** ${o}`).join("   ")+`
`,ans.push(`${q}. ${"abc"[x.a]}) ${x.o[x.a]}`)})),m+=`
### E. Producción libre

${u.read?"Copia a mano tres veces cada letra de esta clase y escribe dos palabras que puedas leer con ellas.":"Escribe cinco frases sobre ti usando lo que aprendiste en esta clase. Si usas Harf, pídele al tutor que las corrija."}

`,m+=`## ${n+3}. Cultura

${u.c}

`,extra&&(m+=`## ${n+4}. Profundiza

${extra.trim()}

`),m+=`## Respuestas

`+ans.join(`  
`)+`

---

*Clase generada por Harf. Practica esta unidad con audio en la app.*
`,m}function vocabCSV(lang){const l=HARF[lang],esc2=v=>`"${String(v??"").replace(/"/g,'""')}"`,rows=[["Unidad","Tema",ROMN[lang]==="Pinyin"?"Carácter":"Palabra",ROMN[lang],"Español","Nota"]];return l.units.forEach((u,i)=>u.v.forEach(w=>rows.push([i+1,u.t,w[0],w[1],w[2],w[3]||""]))),l.units.forEach((u,i)=>u.s.forEach(s=>rows.push([i+1,u.t+" · frase",jt(lang,s[0]),s[1],s[2],""]))),rows.map(r=>r.map(esc2).join(",")).join(`
`)}async function aiExtra(lang,ui){if(typeof SAMPLE>"u"||!SAMPLE)return"";const l=HARF[lang],u=l.units[ui],prompt=`Eres un profesor experto de ${l.name} para hispanohablantes de México. Escribe la sección «Profundiza» de una clase de nivel ${LV()} sobre «${u.t}».
Contenido que el alumno ya vio: vocabulario ${u.v.map(w=>w[0]+" = "+w[2]).join("; ")}. Temas: ${u.g.map(g=>g.h).join("; ")}.
Escribe en Markdown (sin título principal, empieza directo con ###), en español, con este orden:
### Lectura
${u.read?"Una lista de 10 palabras o sílabas nuevas que se puedan leer SOLO con las letras vistas hasta esta clase, en una tabla: Escritura | "+ROMN[lang]+" | Español.":"Un texto corto y natural de 8 a 10 líneas en "+l.name+", de nivel A1, sobre la situación de la clase. Ponlo en una tabla: "+l.name+" | "+ROMN[lang]+" | Español."}
### Más ejemplos
8 ejemplos nuevos de los temas de gramática, en tabla: Frase | ${ROMN[lang]} | Español | Qué muestra.
### Errores típicos de hispanohablantes
4 errores comunes con la versión correcta y la explicación en una frase.
### Ejercicios extra
10 ejercicios variados y numerados del 1 al 10 (traducción, completar, ordenar, elegir). Al final, una subsección «Respuestas de Profundiza».
Reglas: ${lang==="ar"?"árabe estándar con todas las vocales (tashkīl); ":""}${lang==="zh"?"caracteres simplificados con pinyin con tonos; ":""}nada fuera de nivel ${LV()}; sé preciso; no inventes reglas. Máximo 900 palabras.`;try{const r=await SAMPLE(prompt,{modelTier:"default",cache:!1});return(r&&r.text||"").slice(0,14e3)}catch{return""}}async function findIn(title,parent,mime){const q=`title = '${title.replace(/'/g,"\\'")}' and parentId = '${parent}'`+(mime?` and mimeType = '${mime}'`:""),r=await dcall("search_files",{query:q,excludeContentSnippets:!0,pageSize:5});return(r&&r.files||[])[0]||null}async function langFolder(lang){if(DL(),S.drive.lf[lang])return S.drive.lf[lang];const root=await ensureFolder(),name=HARF[lang].name;let f=await findIn(name,root,"application/vnd.google-apps.folder");if(!f){const c=await dcall("create_file",{title:name,parentId:root,contentMimeType:"application/vnd.google-apps.folder"});f={id:pickId(c),viewUrl:pickUrl(c)}}return S.drive.lf[lang]=f.id,save(),f.id}async function ensureSheet(lang){if(DL(),S.drive.sheet[lang])return;const fid=await langFolder(lang),title=`${HARF[lang].name} · Vocabulario completo`;let f=await findIn(title,fid);if(!f){const c=await dcall("create_file",{title,parentId:fid,textContent:vocabCSV(lang),contentMimeType:"text/csv"});f={id:pickId(c),viewUrl:pickUrl(c)}}S.drive.sheet[lang]={id:f.id,url:f.viewUrl||`https://docs.google.com/spreadsheets/d/${f.id}/edit`},save()}let libBusy=!1,libNow=null;async function ensureClass(lang,ui){DL();const key=lang+ui;if(S.drive.lib[key])return;const fid=await langFolder(lang),title=classTitle(lang,ui);let f=await findIn(title,fid);if(!f){libNow=key,render();const extra=await aiExtra(lang,ui),md=classMarkdown(lang,ui,extra);let c;try{c=await dcall("create_file",{title,parentId:fid,textContent:md,contentMimeType:"text/markdown"})}catch(e){if(e&&e.code==="tool_error")c=await dcall("create_file",{title,parentId:fid,textContent:md,contentMimeType:"text/plain"});else throw e}f={id:pickId(c),viewUrl:pickUrl(c)}}S.drive.lib[key]={id:f.id,url:f.viewUrl||`https://docs.google.com/document/d/${f.id}/edit`,at:Date.now()},libNow=null,save(),schedulePush(!0),render()}function wantedUnits(lang){const p=prog(lang),u=HARF[lang].units,out=[];u.forEach((x,i)=>{(i===0||p[i-1]?.done)&&out.push(i)});const nx=out[out.length-1]+1;return nx<u.length&&out.push(nx),out}async function syncLibrary(){if(!(libBusy||!MCP||!S.drive.linked)){libBusy=!0;try{await ensureSheet(S.lang);for(const ui of wantedUnits(S.lang))await ensureClass(S.lang,ui)}catch(e){e&&e.code&&e.code!=="tool_error"&&(driveMsg=driveErr(e))}libBusy=!1,libNow=null,render()}}saveUnitDoc=async function(){syncLibrary()},backfillDocs=async function(){syncLibrary()};
