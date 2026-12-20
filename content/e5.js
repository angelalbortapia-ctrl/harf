/* Harf · etapa 5 · práctica de la vida real (se carga solo cuando lo abres)
   1 Situaciones reales · 2 Examen de ubicación y de nivel · 3 Lectura a tu medida · 4 Sombra
   5 Escribir a mano (árabe y chino) · 6 Tus propias frases · 9 Turco de verdad */
(function(){'use strict';if(window.E5&&window.E5.ok)return;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LG=()=>S.lang,LN={tr:'turco',ar:'árabe',en:'inglés',fr:'francés',zh:'chino'},LNE={tr:'Turkish',ar:'Arabic (Modern Standard)',en:'English',fr:'French',zh:'Mandarin Chinese (simplified characters)'};
const U=()=>HARF[LG()].units,P=()=>prog(LG());
const doneIdx=()=>U().map((u,i)=>i).filter(i=>P()[i]&&P()[i].done);
const curIdx=()=>{const i=U().findIndex((u,k)=>!(P()[k]&&P()[k].done));return i<0?U().length-1:i};
const lg=(k,o)=>{try{window.H82&&H82.log('e5',Object.assign({k},o||{}))}catch(e){}};
const rnd=a=>a[Math.random()*a.length|0];
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cleanEs=s=>String(s||'').replace(/\([^)]*\)/g,'').split(/[;/]/)[0].replace(/\s+/g,' ').trim();
const nrm=s=>String(s||'').toLocaleLowerCase(LG()==='tr'?'tr':'en').normalize('NFC').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[¿?¡!.,…'’"«»:;؟،。，！？、]/g,'').replace(/\s+/g,' ').trim();
const fold=s=>nrm(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
function spk(t){try{speak(t)}catch(e){}}
function saveS(){try{save()}catch(e){}}

/* ---------- capa de pantalla completa ---------- */
let OV=null,BACK=null;
function css(){if(document.getElementById('e5css'))return;const st=document.createElement('style');st.id='e5css';st.textContent=`
.e5ov{position:fixed;inset:0;z-index:9000;background:#f7f4ee;color:#1c2033;display:flex;flex-direction:column;font-family:var(--f,-apple-system,sans-serif);-webkit-font-smoothing:antialiased}
.e5top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 10px) 14px 10px;border-bottom:1px solid #e8e2d6;background:#f7f4ee}
.e5top h2{flex:1;margin:0;font:700 19px/24px var(--fh,inherit)}
.e5x{width:44px;height:44px;border-radius:50%;border:0;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.08);font-size:22px;color:#1c2033}
.e5body{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:16px 16px calc(env(safe-area-inset-bottom) + 28px);max-width:640px;width:100%;margin:0 auto;box-sizing:border-box}
.e5card{background:#fff;border-radius:18px;padding:16px;box-shadow:0 1px 2px rgba(28,32,51,.06),0 4px 14px rgba(28,32,51,.05);margin-bottom:12px}
.e5card h3{margin:0 0 6px;font:700 18px/24px var(--fh,inherit)}
.e5p{margin:0 0 10px;font-size:15.5px;line-height:22px;color:#3b4157}
.e5s{font-size:13.5px;line-height:19px;color:#6b7086}
.e5btn{display:block;width:100%;min-height:50px;border:0;border-radius:14px;background:#2457d6;color:#fff;font:700 16.5px/20px var(--fh,inherit);margin-top:10px;box-shadow:0 3px 0 #1a43a8}
.e5btn.alt{background:#eef1fb;color:#2457d6;box-shadow:none}
.e5btn:disabled{opacity:.45}
.e5row{display:flex;gap:10px}.e5row>*{flex:1}
.e5li{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border:0;border-radius:16px;padding:14px;margin-bottom:10px;box-shadow:0 1px 2px rgba(28,32,51,.06),0 4px 14px rgba(28,32,51,.05);color:#1c2033}
.e5li b{display:block;font:700 16px/21px var(--fh,inherit)}.e5li small{display:block;color:#6b7086;font-size:13.5px;line-height:18px;margin-top:2px}
.e5li .e5ic{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-size:21px;flex:none;background:#eef1fb}
.e5li.lock{opacity:.55}
.e5tag{display:inline-block;font:700 11.5px/16px var(--fh,inherit);letter-spacing:.04em;text-transform:uppercase;color:#2457d6;background:#eef1fb;border-radius:8px;padding:3px 8px;margin-bottom:8px}
.e5goal{display:flex;gap:8px;align-items:flex-start;font-size:15px;line-height:21px;margin:4px 0}.e5goal i{font-style:normal;width:22px;flex:none;text-align:center}
.e5chat{display:flex;flex-direction:column;gap:8px;margin:8px 0 12px}
.e5m{max-width:86%;padding:10px 13px;border-radius:16px;font-size:16px;line-height:22px}
.e5m.them{align-self:flex-start;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.06)}.e5m.me{align-self:flex-end;background:#2457d6;color:#fff}
.e5m small{display:block;opacity:.7;font-size:13px;line-height:18px;margin-top:3px}
.e5fix{align-self:flex-end;max-width:86%;font-size:13.5px;line-height:19px;color:#8a5a00;background:#fff6dd;border-radius:12px;padding:7px 10px}
.e5in{display:flex;gap:8px;align-items:flex-end}.e5in textarea{flex:1;min-height:48px;max-height:120px;border:1.5px solid #dcd6c8;border-radius:14px;padding:12px;font:16px/22px inherit;background:#fff;resize:none}
.e5mic,.e5send{width:48px;height:48px;border-radius:50%;border:0;flex:none;font-size:20px}.e5mic{background:#eef1fb;color:#2457d6}.e5mic.on{background:#e8674a;color:#fff}.e5send{background:#2457d6;color:#fff}
.e5opt{display:block;width:100%;text-align:left;border:1.5px solid #dcd6c8;background:#fff;border-radius:14px;padding:13px 14px;font-size:16.5px;line-height:22px;margin-top:8px;color:#1c2033}
.e5opt.ok{border-color:#2a9d8f;background:#e6f6f2}.e5opt.bad{border-color:#d8473a;background:#fdeceb}
.e5big{font:700 30px/38px var(--fh,inherit);margin:6px 0}
.e5bar{height:8px;border-radius:8px;background:#ece7dc;overflow:hidden;margin:6px 0 12px}.e5bar i{display:block;height:100%;background:#2457d6;border-radius:8px}
.e5txt{font-size:21px;line-height:34px}.e5w{border-radius:6px;padding:1px 1px;cursor:pointer}.e5w.nw{background:#fff2c9}.e5w.on{background:#2457d6;color:#fff}
.e5pop{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 14px);z-index:9100;background:#fff;border-radius:18px;padding:14px;box-shadow:0 8px 30px rgba(0,0,0,.18);max-width:600px;margin:0 auto}
.e5sw{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.e5sw button{border:0;background:#eef1fb;color:#2457d6;border-radius:10px;padding:8px 10px;font:600 14px/18px inherit}
canvas.e5cv{width:100%;border-radius:14px;background:#fbfaf6;display:block;touch-action:none}
.e5skill{display:flex;justify-content:space-between;font-size:15px;padding:6px 0;border-bottom:1px solid #f0ebe1}
.e5ar{font-family:var(--f-ar,serif);direction:rtl}
.e5empty{text-align:center;padding:30px 10px;color:#6b7086}
`;document.head.appendChild(st)}
function open(title,html,back){css();close(true);OV=document.createElement('div');OV.className='e5ov';OV.setAttribute('role','dialog');OV.setAttribute('aria-label',title);
  OV.innerHTML=`<div class="e5top"><button class="e5x" data-e5="x" aria-label="${back?'Atrás':'Cerrar'}">${back?'‹':'×'}</button><h2>${E(title)}</h2></div><div class="e5body">${html}</div>`;
  BACK=back||null;document.body.appendChild(OV);document.body.style.overflow='hidden';return OV.querySelector('.e5body')}
function close(keep){try{stopRec()}catch(e){}if(OV){OV.remove();OV=null}if(!keep){document.body.style.overflow='';try{render()}catch(e){}}}
function body(){return OV&&OV.querySelector('.e5body')}
function setBody(h){const b=body();if(b){b.innerHTML=h;b.scrollTop=0}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5]');if(!b||!OV||!OV.contains(b))return;const k=b.dataset.e5;
  if(k==='x'){e.preventDefault();if(BACK){const f=BACK;BACK=null;f()}else close()}},true);

/* ---------- IA ---------- */
async function aiReady(){const V=window.V89;if(!V)return false;try{if(V.C&&V.C.st!=='on'&&V.cloudPing)await V.cloudPing(true)}catch(e){}return !!(V.brain&&V.brain())}
async function ai(prompt,keys,max,sys){const V=window.V89;if(!V||!V.ask)throw new Error('sin ia');return V.ask(prompt,keys,max||300,sys||'')}

/* ---------- palabras que ya conoces ---------- */
function known(){const l=LG(),W=new Map(),dn=doneIdx(),cur=curIdx();const idx=dn.concat(dn.indexOf(cur)<0?[cur]:[]);
  idx.forEach(i=>{const u=U()[i];if(!u)return;(u.v||[]).forEach(w=>{String(w[0]).split('/').forEach(x=>{x=x.trim();if(x)W.set(nrm(x),{t:x,es:cleanEs(w[2]),u:i,key:w[0]})})})});
  Object.keys(srs(l)).forEach(k=>{if(!W.has(nrm(k)))W.set(nrm(k),{t:k,es:'',u:-1,key:k})});
  (S.e5my&&S.e5my[l]||[]).forEach(f=>{if(!W.has(nrm(f.t)))W.set(nrm(f.t),{t:f.t,es:f.es,u:-2,key:f.t})});
  return W}
function allVocab(){const M=new Map();U().forEach((u,i)=>(u.v||[]).forEach(w=>String(w[0]).split('/').forEach(x=>{x=x.trim();if(x&&!M.has(nrm(x)))M.set(nrm(x),{t:x,es:cleanEs(w[2]),u:i,key:w[0]})})));return M}
/* palabras sueltas: espacios; en chino, la coincidencia más larga con lo que existe */
function tokens(t){const l=LG();if(l!=='zh')return String(t).split(/(\s+)/);
  const V=allVocab(),out=[];let i=0;const s=String(t);while(i<s.length){let k=Math.min(4,s.length-i),hit=null;for(;k>0;k--){const c=s.substr(i,k);if(V.has(nrm(c))){hit=c;break}}if(!hit)hit=s[i];out.push(hit);i+=hit.length}return out}
function isKnown(tok,W){const n=nrm(tok);if(!n||/^[\d\s.,!?;:¿¡'"«»()\-–—…]+$/.test(n))return true;if(W.has(n))return true;
  if(LG()==='tr'||LG()==='fr'||LG()==='en'){for(let k=n.length-1;k>=3;k--){if(W.has(n.slice(0,k)))return true}}
  if(LG()==='ar'){const b=n.replace(/^(وَ?|فَ?|بِ?|لِ?|ال|و|ف|ب|ل|ك)+/,'');if(W.has(b)||W.has('ال'+b))return true}
  return false}

/* ================= menú ================= */
const ITEMS=[
 ['sit','💬','Situaciones reales','Pide un taxi, ordena en un restaurante, ve a la farmacia. El tutor te dice si lo lograste.'],
 ['exam','🎯','Examen de ubicación y de nivel','Salta lo que ya sabes, o cierra un nivel con escuchar, leer, escribir y hablar.'],
 ['read','📖','Lectura a tu medida','Textos con palabras que ya conoces. Tocas una palabra y se va a tu repaso.'],
 ['shad','🎙️','Sombra','Repite encima del audio y mira tu entonación junto a la del nativo.'],
 ['hand','✍️','Escribir a mano','Traza con el dedo; la app revisa el orden y la dirección.',['ar','zh']],
 ['my','⭐','Tus propias frases','Lo que tú quieres poder decir, en tarjetas y en el tutor.'],
 ['real','🎧','Turco de verdad','Canciones y videos reales de cada unidad, con guía de escucha.',['tr']]];
function menu(){const l=LG();const h=ITEMS.filter(x=>!x[4]||x[4].includes(l)).map(x=>`<button class="e5li" data-e5go="${x[0]}"><span class="e5ic">${x[1]}</span><span><b>${x[2]}</b><small>${x[3]}</small></span></button>`).join('');
  open('Práctica de la vida real',`<p class="e5p">Para usar el ${LN[l]} fuera de la app. Elige una.</p>${h}`)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5go]');if(!b)return;e.preventDefault();e.stopPropagation();go(b.dataset.e5go)},true);
function go(k){lg('abrir',{f:k});({menu,sit:sitList,exam:examMenu,read:readStart,shad:shadList,hand:handList,my:myList,real:realList}[k]||menu)()}

/* ================= 1 · situaciones reales ================= */
const SIT=[
 {id:'presenta',u:0,t:'Preséntate en una reunión',es:'Estás en una reunión y alguien se acerca a saludarte.',who:'a friendly person at a social gathering',goals:['Saludar','Decir tu nombre','Preguntar el nombre de la otra persona','Decir de dónde eres o a qué te dedicas']},
 {id:'taxi',u:2,t:'Pide un taxi',es:'Subes a un taxi. Tienes que decir a dónde vas y preguntar cuánto cuesta.',who:'a taxi driver',goals:['Saludar al chofer','Decir a dónde vas','Preguntar el precio','Dar las gracias al bajar']},
 {id:'resto',u:4,t:'Ordena en un restaurante',es:'Te sientas en una fonda. El mesero llega a tomar tu orden.',who:'a waiter in a small family restaurant',goals:['Pedir algo de comer','Pedir algo de tomar','Pedir la cuenta','Ser amable (por favor, gracias)']},
 {id:'calle',u:5,t:'Pregunta cómo llegar',es:'Estás perdido en la ciudad y le preguntas a alguien en la calle.',who:'a local person on the street',goals:['Llamar la atención con cortesía','Preguntar dónde está un lugar','Entender si está cerca o lejos','Dar las gracias']},
 {id:'ropa',u:8,t:'Compra ropa',es:'Entras a una tienda de ropa y buscas una camisa.',who:'a shop assistant in a clothing store',goals:['Decir qué buscas','Pedir otra talla o color','Preguntar el precio','Decir si te lo llevas']},
 {id:'farma',u:11,t:'En la farmacia',es:'Te duele la cabeza y entras a una farmacia.',who:'a pharmacist',goals:['Decir qué te duele','Contestar desde cuándo','Pedir algo para el dolor','Preguntar cómo tomarlo']},
 {id:'mercado',u:15,t:'En el mercado',es:'Compras fruta y verdura en un puesto del mercado.',who:'a market vendor selling fruit and vegetables',goals:['Pedir una cantidad (un kilo, medio kilo)','Preguntar el precio','Pedir algo más','Pagar y despedirte']},
 {id:'hotel',u:16,t:'Llega a tu hotel',es:'Llegas a la recepción de un hotel con una reservación.',who:'a hotel receptionist',goals:['Decir que tienes reservación y tu nombre','Preguntar a qué hora es el desayuno','Pedir la contraseña del wifi','Despedirte']}];
let sit=null;
function sitList(){const c=curIdx();const h=SIT.map(s=>{const lock=s.u>c+1;return `<button class="e5li${lock?' lock':''}" data-e5sit="${s.id}"><span class="e5ic">💬</span><span><b>${E(s.t)}</b><small>${lock?`Mejor después de la unidad ${s.u+1}`:E(s.es)}</small></span></button>`}).join('');
  open('Situaciones reales',`<p class="e5p">No hay opciones para elegir: escribes o dices lo que dirías de verdad. Al final ves qué lograste y qué faltó.</p>${h}`,menu)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5sit]');if(!b)return;e.preventDefault();sitStart(b.dataset.e5sit)},true);
function sysSit(s){const l=LG();return `You are role-playing as ${s.who} in ${l==='tr'?'Turkey':l==='ar'?'an Arabic-speaking city':l==='zh'?'China':l==='fr'?'France':'an English-speaking city'}. The learner is a Spanish speaker at level ${typeof lvlNow==='function'?lvlNow(l):'A1'}. Speak ONLY ${LNE[l]}, with very short, simple sentences (max 12 words) using basic vocabulary. Stay in the scene. Be warm and natural.`}
async function sitStart(id){const s=SIT.find(x=>x.id===id);if(!s)return;sit={s,turns:[],done:false,goals:s.goals.map(()=>false)};
  const b=open(s.t,`<div class="e5card"><span class="e5tag">La situación</span><p class="e5p">${E(s.es)}</p><b style="font-size:14px">Lo que tienes que lograr</b><div id="e5g">${goalsH()}</div></div><div class="e5chat" id="e5chat"></div><div id="e5inp"></div>`,sitList);
  if(!await aiReady()){document.getElementById('e5inp').innerHTML=`<div class="e5card"><p class="e5p">Las situaciones necesitan internet: el tutor tiene que contestarte.</p><p class="e5s">Conéctate y vuelve a abrirla.</p></div>`;return}
  thinking(true);
  try{const r=await ai(`Start the scene with your first line to the learner (greet them and ask what they need, as ${s.who}). Also give the Spanish translation.`,'"reply","reply_es"',160,sysSit(s));
    sit.turns.push({who:'them',t:r.reply||'',es:r.reply_es||''});}
  catch(e){sit.turns.push({who:'them',t:'…',es:'No pude conectar con el tutor. Intenta otra vez.'})}
  thinking(false);drawChat();inputBox()}
function goalsH(){return sit.s.goals.map((g,i)=>`<div class="e5goal"><i>${sit.goals[i]?'✅':'⬜️'}</i><span>${E(g)}</span></div>`).join('')}
function thinking(on){const c=document.getElementById('e5chat');if(!c)return;const t=c.querySelector('.e5think');if(on&&!t)c.insertAdjacentHTML('beforeend','<div class="e5m them e5think">…</div>');if(!on&&t)t.remove()}
function drawChat(){const c=document.getElementById('e5chat');if(!c)return;c.innerHTML=sit.turns.map(m=>m.who==='fix'?`<div class="e5fix">✏️ ${E(m.t)}</div>`:`<div class="e5m ${m.who}">${E(m.t)}${m.es?`<small>${E(m.es)}</small>`:''}${m.who==='them'&&m.t&&m.t!=='…'?` <button class="e5say" data-e5say="${E(m.t)}" aria-label="Escuchar" style="border:0;background:none;font-size:16px">🔊</button>`:''}</div>`).join('');
  const g=document.getElementById('e5g');if(g)g.innerHTML=goalsH();const b=body();if(b)b.scrollTop=b.scrollHeight;
  const last=sit.turns.filter(m=>m.who==='them').pop();if(last&&last.t&&!last.spoken){last.spoken=1;spk(last.t)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5say]');if(!b)return;e.preventDefault();spk(b.dataset.e5say)},true);
function inputBox(){const box=document.getElementById('e5inp');if(!box)return;
  if(sit.done){box.innerHTML=verdictH();return}
  box.innerHTML=`<div class="e5in"><textarea id="e5t" rows="1" placeholder="Escribe en ${LN[LG()]}…" ${LG()==='ar'?'dir="rtl"':''}></textarea>${SR?'<button class="e5mic" data-e5mic="1" aria-label="Dictar">🎤</button>':''}<button class="e5send" data-e5send="1" aria-label="Enviar">➤</button></div>
   <p class="e5s" style="margin-top:8px">${sit.turns.filter(m=>m.who==='me').length>=2?'<button class="e5btn alt" data-e5end="1">Terminar y ver cómo me fue</button>':'Contesta como en la vida real. Si no sabes una palabra, dila en español y el tutor te ayuda.'}</p>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5send],[data-e5end],[data-e5mic]');if(!b||!OV)return;e.preventDefault();
  if(b.dataset.e5mic){dictate(b);return}
  if(b.dataset.e5end){sitEnd();return}
  const ta=document.getElementById('e5t');const v=(ta&&ta.value||'').trim();if(!v)return;sitTurn(v)},true);
async function sitTurn(v){sit.turns.push({who:'me',t:v});drawChat();thinking(true);const box=document.getElementById('e5inp');if(box)box.innerHTML='';
  const hist=sit.turns.filter(m=>m.who!=='fix').map(m=>(m.who==='me'?'Learner: ':'You: ')+m.t).join('\n');
  try{const r=await ai(`Conversation so far:\n${hist}\n\nGoals the learner must reach: ${sit.s.goals.map((g,i)=>i+': '+g).join('; ')}.\nReply in character to the learner's last message (short, simple ${LNE[LG()]}). If the learner wrote Spanish words, gently give the ${LNE[LG()]} word inside your reply.\nAlso: "fix" = if the learner's last message has a real mistake, the corrected sentence in ${LNE[LG()]} followed by a very short explanation in Spanish; else empty. "goals_done" = list of goal numbers the learner has achieved so far in the whole conversation. "finished" = true if all goals are achieved or the scene ended naturally.`,'"reply","reply_es","fix","goals_done","finished"',260,sysSit(sit.s));
    if(r.fix&&String(r.fix).trim())sit.turns.push({who:'fix',t:String(r.fix).trim()});
    sit.turns.push({who:'them',t:r.reply||'',es:r.reply_es||''});
    (Array.isArray(r.goals_done)?r.goals_done:[]).forEach(n=>{n=+n;if(sit.goals[n]!=null)sit.goals[n]=true});
    if(r.finished===true||r.finished==='true'||sit.goals.every(x=>x)||sit.turns.filter(m=>m.who==='me').length>=8){thinking(false);drawChat();return sitEnd()}}
  catch(e){sit.turns.push({who:'them',t:'…',es:'No pude conectar con el tutor. Intenta otra vez.'})}
  thinking(false);drawChat();inputBox();const ta=document.getElementById('e5t');if(ta)ta.focus()}
async function sitEnd(){sit.done=true;const box=document.getElementById('e5inp');if(box)box.innerHTML='<div class="e5card e5s">Revisando cómo te fue…</div>';
  const mine=sit.turns.filter(m=>m.who==='me').map(m=>m.t).join(' | ');
  try{const r=await ai(`The learner's messages in a role-play (${sit.s.es}): ${mine}\nGoals: ${sit.s.goals.map((g,i)=>i+': '+g).join('; ')}.\nIn Spanish (Mexico), give: "goals_done" = list of goal numbers achieved; "missing" = one short sentence about what was missing (empty if nothing); "phrase" = one useful ${LNE[LG()]} sentence they could have used for a missing goal, with its Spanish translation in parentheses; "praise" = one short honest sentence about what they did well.`,'"goals_done","missing","phrase","praise"',260,'');
    (Array.isArray(r.goals_done)?r.goals_done:[]).forEach(n=>{n=+n;if(sit.goals[n]!=null)sit.goals[n]=true});sit.v=r}catch(e){sit.v=null}
  const n=sit.goals.filter(x=>x).length;lg('sit_fin',{s:sit.s.id,ok:n,of:sit.goals.length});
  S.e5sit=S.e5sit||{};S.e5sit[LG()+':'+sit.s.id]=Math.max(S.e5sit[LG()+':'+sit.s.id]|0,n);saveS();
  if(n===sit.goals.length)try{addXP(15)}catch(e){}
  drawChat();inputBox()}
function verdictH(){const n=sit.goals.filter(x=>x).length,v=sit.v||{};
  return `<div class="e5card"><span class="e5tag">Cómo te fue</span><div class="e5big">${n} de ${sit.goals.length}</div><div>${goalsH()}</div>
   ${v.praise?`<p class="e5p" style="margin-top:10px">${E(v.praise)}</p>`:''}${v.missing?`<p class="e5p"><b>Qué faltó:</b> ${E(v.missing)}</p>`:''}${v.phrase?`<p class="e5p"><b>Te sirve:</b> ${E(v.phrase)}</p>`:''}
   <div class="e5row"><button class="e5btn alt" data-e5sit="${sit.s.id}">Otra vez</button><button class="e5btn" data-e5go="sit">Otra situación</button></div></div>`}

/* dictado con el micrófono */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
function dictate(btn){if(!SR)return;if(rec){try{rec.stop()}catch(e){}return}
  rec=new SR();rec.lang=(L().tts||'tr-TR');rec.interimResults=false;rec.maxAlternatives=1;btn.classList.add('on');
  rec.onresult=e=>{const t=e.results[0][0].transcript;const ta=document.getElementById('e5t');if(ta)ta.value=(ta.value?ta.value+' ':'')+t};
  rec.onend=()=>{btn.classList.remove('on');rec=null};rec.onerror=()=>{btn.classList.remove('on');rec=null};try{rec.start()}catch(e){rec=null;btn.classList.remove('on')}}
function listenOnce(lang){return new Promise(res=>{if(!SR)return res(null);const r=new SR();r.lang=lang;r.interimResults=false;r.maxAlternatives=3;let got=null;
  r.onresult=e=>{got=[...e.results[0]].map(a=>a.transcript)};r.onend=()=>res(got);r.onerror=()=>res(got);try{r.start()}catch(e){res(null)}})}

/* ================= 2 · examen de ubicación y de nivel ================= */
function lvlsOf(l){const out=[];U().forEach((u,i)=>{const v=typeof lvlOf==='function'?lvlOf(l,i):'A1';if(!out.includes(v))out.push(v)});return out}
function unitsOf(l,lv){return typeof lvlUnits==='function'?lvlUnits(l,lv):U().map((u,i)=>i)}
function examMenu(){const l=LG(),lv=lvlsOf(l),p=P(),cert=(S.e5cert&&S.e5cert[l])||{};
  const rows=lv.map(v=>{const us=unitsOf(l,v),dn=us.filter(i=>p[i]&&p[i].done).length,ready=us.length&&dn/us.length>=.8,c=cert[v];
    return `<button class="e5li${us.length?'':' lock'}" data-e5lvl="${v}"><span class="e5ic">${c?'🏅':'🎯'}</span><span><b>Examen ${v}</b><small>${c?`Aprobado el ${new Date(c.at).toLocaleDateString('es-MX')} · ${Math.round(c.tot*100)} %`:ready?'Listo para presentarlo':`Llevas ${dn} de ${us.length} unidades. Puedes presentarlo para practicar.`}</small></span></button>`}).join('');
  open('Exámenes',`<div class="e5card"><h3>Examen de ubicación</h3><p class="e5p">Si ya sabes algo de ${LN[l]}, contesta unas preguntas y te digo desde qué unidad empezar. No borra tu avance.</p><button class="e5btn" data-e5place="1">Empezar ubicación</button></div>
   <h3 style="font:700 18px var(--fh);margin:18px 4px 8px">Exámenes de nivel</h3><p class="e5p" style="margin:0 4px 10px">Escuchar, leer, escribir y hablar. Si apruebas, te llevas una constancia.</p>${rows}`,menu)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5place],[data-e5lvl]');if(!b)return;e.preventDefault();if(b.dataset.e5place)placeStart();else lvlStart(b.dataset.e5lvl)},true);
function qMeaning(i,used){const u=U()[i];const vs=(u&&u.v||[]).filter(w=>w&&w[0]&&w[2]&&!used.has(w[0]));if(!vs.length)return null;const w=rnd(vs);used.add(w[0]);
  const pool=[];U().forEach(x=>(x.v||[]).forEach(y=>{if(y[2]&&cleanEs(y[2])!==cleanEs(w[2]))pool.push(cleanEs(y[2]))}));
  const opts=mix([cleanEs(w[2])].concat(mix([...new Set(pool)]).slice(0,3)));return {k:'read',q:w[0],ans:cleanEs(w[2]),opts}}
/* ubicación: tramos de 4 unidades; 3 preguntas por tramo; con 2 bien pasas al siguiente */
let pl=null;
function placeStart(){const n=U().length,tr=[];for(let i=0;i<n;i+=4)tr.push([i,Math.min(n,i+4)]);pl={tr,ti:0,qs:[],qi:0,ok:0,used:new Set(),reach:0};placeNext()}
function placeNext(){if(pl.ti>=pl.tr.length)return placeEnd();const [a,b]=pl.tr[pl.ti];const qs=[];for(let k=0;k<3;k++){const q=qMeaning(a+(Math.random()*(b-a)|0),pl.used);if(q)qs.push(q)}pl.qs=qs;pl.qi=0;pl.ok=0;placeQ()}
function placeQ(){const q=pl.qs[pl.qi];if(!q){return placeTram()}const tot=pl.tr.length;
  open('Examen de ubicación',`<div class="e5bar"><i style="width:${Math.round(pl.ti/tot*100)}%"></i></div><p class="e5s">Tramo ${pl.ti+1} de ${tot} · unidades ${pl.tr[pl.ti][0]+1} a ${pl.tr[pl.ti][1]}</p>
   <div class="e5card"><p class="e5s">¿Qué significa?</p><div class="e5big ${LG()==='ar'?'e5ar':''}">${E(q.q)}</div>${q.opts.map((o,j)=>`<button class="e5opt" data-e5pa="${j}">${E(o)}</button>`).join('')}<button class="e5btn alt" data-e5pa="-1">No la sé</button></div>`,examMenu)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5pa]');if(!b||!pl)return;e.preventDefault();const q=pl.qs[pl.qi],j=+b.dataset.e5pa;if(j>=0&&q.opts[j]===q.ans)pl.ok++;pl.qi++;placeQ()},true);
function placeTram(){if(pl.ok>=2){pl.reach=pl.tr[pl.ti][1];pl.ti++;placeNext()}else placeEnd()}
function placeEnd(){const n=pl.reach,l=LG(),done=doneIdx();lg('ubicacion',{u:n});
  if(n<=0){open('Examen de ubicación',`<div class="e5card"><h3>Empieza desde la unidad 1</h3><p class="e5p">Así no te saltas lo básico. Tu avance sigue igual.</p><button class="e5btn" data-e5go="exam">Listo</button></div>`,examMenu);return}
  const extra=[...Array(n).keys()].filter(i=>!done.includes(i)).length;
  open('Examen de ubicación',`<div class="e5card"><span class="e5tag">Resultado</span><h3>Puedes empezar en la unidad ${Math.min(n+1,U().length)}</h3><p class="e5p">${extra?`Si quieres, marco las unidades 1 a ${n} como vistas (${extra} nuevas) y sus palabras entran a tu repaso. Lo que ya llevas no se borra.`:'Ya tenías esas unidades terminadas.'}</p>
   ${extra?`<button class="e5btn" data-e5skip="${n}">Saltar hasta la unidad ${Math.min(n+1,U().length)}</button>`:''}<button class="e5btn alt" data-e5go="exam">Mejor sigo en orden</button></div>`,examMenu)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5skip]');if(!b)return;e.preventDefault();const n=+b.dataset.e5skip,p=P(),s=srs(LG()),now=Date.now();
  for(let i=0;i<n;i++){if(!(p[i]&&p[i].done)){p[i]=Object.assign({},p[i]||{},{done:true,best:Math.max((p[i]&&p[i].best)||0,.8),at:now,place:1});(U()[i].v||[]).forEach((w,k)=>{if(!s[w[0]])s[w[0]]={box:2,due:now+(1+k%5)*864e5}})}}
  saveS();lg('ubicacion_salto',{u:n});close();try{toast('Listo: empiezas en la unidad '+Math.min(n+1,U().length))}catch(x){}},true);
/* examen de nivel: 4 habilidades × 4 preguntas */
let ex=null;
function phrasesOf(us){const out=[];us.forEach(i=>{const u=U()[i];if(!u)return;(u.s||[]).forEach(s=>{if(s[0]&&s[2])out.push({t:s[0],es:cleanEs(s[2]),u:i})});((u.d&&u.d.l)||[]).forEach(d=>{if(d[1]&&d[3]&&String(d[1]).length<60)out.push({t:d[1],es:cleanEs(d[3]),u:i})})});return out}
function lvlStart(lv){const l=LG(),us=unitsOf(l,lv);const dn=us.filter(i=>P()[i]&&P()[i].done);const pool=dn.length>=2?dn:us.slice(0,Math.max(2,dn.length+2));
  const ph=mix(phrasesOf(pool)),used=new Set(),qs=[];
  const esPool=[...new Set(ph.map(x=>x.es))];
  const mc=(x)=>mix([x.es].concat(mix(esPool.filter(e=>e!==x.es)).slice(0,3)));
  ph.slice(0,4).forEach(x=>qs.push({sk:'Escuchar',k:'listen',t:x.t,ans:x.es,opts:mc(x)}));
  ph.slice(4,8).forEach(x=>qs.push({sk:'Leer',k:'read',t:x.t,ans:x.es,opts:mc(x)}));
  ph.slice(8,12).forEach(x=>qs.push({sk:'Escribir',k:(l==='ar'||l==='zh')?'order':'write',t:x.t,es:x.es,bank:mix(tokens(x.t).filter(w=>w.trim()))}));
  ph.slice(12,16).forEach(x=>qs.push({sk:'Hablar',k:'speak',t:x.t,es:x.es}));
  if(qs.length<12){open('Examen '+lv,`<div class="e5empty">Todavía no hay suficientes frases vistas en ${lv}. Termina un par de unidades más.</div>`,examMenu);return}
  ex={lv,qs,i:0,sc:{},n:{}};exQ()}
function exQ(){const q=ex.qs[ex.i];if(!q)return exEnd();const pct=Math.round(ex.i/ex.qs.length*100);let h='';
  if(q.k==='listen')h=`<p class="e5s">Escucha y elige qué significa.</p><button class="e5btn alt" data-e5play="1">🔊 Escuchar</button>${q.opts.map((o,j)=>`<button class="e5opt" data-e5xa="${j}">${E(o)}</button>`).join('')}`;
  if(q.k==='read')h=`<p class="e5s">Lee y elige qué significa.</p><div class="e5big ${LG()==='ar'?'e5ar':''}" style="font-size:24px;line-height:32px">${E(q.t)}</div>${q.opts.map((o,j)=>`<button class="e5opt" data-e5xa="${j}">${E(o)}</button>`).join('')}`;
  if(q.k==='write')h=`<p class="e5s">Escríbelo en ${LN[LG()]}.</p><div class="e5big" style="font-size:22px;line-height:30px">${E(q.es)}</div><textarea id="e5w" style="width:100%;min-height:60px;border:1.5px solid #dcd6c8;border-radius:14px;padding:12px;font:18px/24px inherit;box-sizing:border-box"></textarea><button class="e5btn" data-e5xw="1">Revisar</button>`;
  if(q.k==='order'){q.pick=q.pick||[];h=`<p class="e5s">Arma la frase en ${LN[LG()]}.</p><div class="e5big" style="font-size:22px;line-height:30px">${E(q.es)}</div><div class="e5card ${LG()==='ar'?'e5ar':''}" style="min-height:54px;font-size:22px">${q.pick.map(i=>E(q.bank[i])).join(LG()==='zh'?'':' ')}</div><div class="e5sw">${q.bank.map((w,i)=>q.pick.includes(i)?'':`<button data-e5xo="${i}">${E(w)}</button>`).join('')}</div><div class="e5row"><button class="e5btn alt" data-e5xo="-1">Borrar</button><button class="e5btn" data-e5xw="1" ${q.pick.length?'':'disabled'}>Revisar</button></div>`}
  if(q.k==='speak')h=`<p class="e5s">Dilo en voz alta en ${LN[LG()]}.</p><div class="e5big" style="font-size:22px;line-height:30px">${E(q.es)}</div>${SR?`<button class="e5btn" data-e5xs="1">🎤 Hablar</button>`:`<p class="e5p">Dilo en voz alta y luego escucha cómo se dice.</p><button class="e5btn alt" data-e5play="1">🔊 Escuchar</button><div class="e5row"><button class="e5btn alt" data-e5xself="0">No me salió</button><button class="e5btn" data-e5xself="1">Me salió igual</button></div>`}`;
  open('Examen '+ex.lv,`<div class="e5bar"><i style="width:${pct}%"></i></div><span class="e5tag">${q.sk}</span><div class="e5card">${h}</div>`,examMenu);
  if(q.k==='listen')setTimeout(()=>spk(q.t),350)}
function exMark(ok,show){const q=ex.qs[ex.i];ex.sc[q.sk]=(ex.sc[q.sk]||0)+(ok?1:0);ex.n[q.sk]=(ex.n[q.sk]||0)+1;
  const b=body();if(b)b.insertAdjacentHTML('beforeend',`<div class="e5card" style="border:2px solid ${ok?'#2a9d8f':'#d8473a'}"><b>${ok?'¡Bien!':'Casi.'}</b> ${show?`<p class="e5p">${E(show)}</p>`:''}<button class="e5btn" data-e5xn="1">Siguiente</button></div>`);
  if(b)b.scrollTop=b.scrollHeight;b&&b.querySelectorAll('[data-e5xa],[data-e5xw],[data-e5xs],[data-e5xself]').forEach(x=>x.disabled=true)}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-e5play],[data-e5xa],[data-e5xw],[data-e5xo],[data-e5xs],[data-e5xself],[data-e5xn]');if(!b||!ex||!OV)return;e.preventDefault();const q=ex.qs[ex.i];
  if(b.dataset.e5play){spk(q.t);return}
  if(b.dataset.e5xn){ex.i++;exQ();return}
  if(b.dataset.e5xa!=null){const j=+b.dataset.e5xa,ok=q.opts[j]===q.ans;b.classList.add(ok?'ok':'bad');exMark(ok,ok?'':'Era: '+q.ans);return}
  if(b.dataset.e5xo!=null){const j=+b.dataset.e5xo;if(j<0)q.pick=[];else q.pick.push(j);exQ();return}
  if(b.dataset.e5xw){let v=q.k==='order'?q.pick.map(i=>q.bank[i]).join(LG()==='zh'?'':' '):((document.getElementById('e5w')||{}).value||'');const ok=close2(v,q.t);exMark(ok,ok?'':'Se dice: '+q.t);return}
  if(b.dataset.e5xself!=null){exMark(b.dataset.e5xself==='1',q.t);return}
  if(b.dataset.e5xs){b.textContent='Escuchando…';const r=await listenOnce(L().tts);const ok=!!(r&&r.some(t=>close2(t,q.t,.72)));exMark(ok,(r&&r[0]?'Oí: «'+r[0]+'». ':'No te oí. ')+'Se dice: '+q.t);spk(q.t)}},true);
function close2(a,b,th){a=fold(a);b=fold(b);if(!a)return false;if(a===b)return true;const d=lev(a,b);return 1-d/Math.max(a.length,b.length)>=(th||.86)}
function lev(a,b){const m=a.length,n=b.length,D=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)D[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return D[m][n]}
function exEnd(){const sk=['Escuchar','Leer','Escribir','Hablar'],r={};let ok=0,n=0;sk.forEach(k=>{r[k]=(ex.sc[k]||0)/(ex.n[k]||1);ok+=ex.sc[k]||0;n+=ex.n[k]||0});const tot=ok/n,pass=tot>=.7&&sk.every(k=>r[k]>=.5);
  lg('examen',{lv:ex.lv,tot:Math.round(tot*100),pass:pass?1:0});
  if(pass){S.e5cert=S.e5cert||{};S.e5cert[LG()]=S.e5cert[LG()]||{};S.e5cert[LG()][ex.lv]={at:Date.now(),tot,r};saveS();try{addXP(30)}catch(e){}}
  open('Examen '+ex.lv,`<div class="e5card"><span class="e5tag">${pass?'Aprobado':'Todavía no'}</span><div class="e5big">${Math.round(tot*100)} %</div>${sk.map(k=>`<div class="e5skill"><span>${k}</span><b>${Math.round(r[k]*100)} %</b></div>`).join('')}
   <p class="e5p" style="margin-top:12px">${pass?'Ya tienes tu constancia de este nivel.':'Para aprobar necesitas 70 % en total y al menos la mitad en cada habilidad. Repasa lo que falló y vuelve a intentarlo.'}</p>
   ${pass?'<button class="e5btn" data-e5cert="1">Ver mi constancia</button>':''}<button class="e5btn alt" data-e5go="exam">Volver</button></div>`,examMenu)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5cert]');if(!b)return;e.preventDefault();certShow(ex?ex.lv:b.dataset.e5cert)},true);
function certShow(lv){const l=LG(),c=S.e5cert&&S.e5cert[l]&&S.e5cert[l][lv];if(!c)return;const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  g.fillStyle='#fbf8f1';g.fillRect(0,0,W,H);g.strokeStyle='#2457d6';g.lineWidth=6;g.strokeRect(50,50,W-100,H-100);g.lineWidth=1.5;g.strokeRect(68,68,W-136,H-136);
  const F='BRIC,-apple-system,Helvetica,Arial,sans-serif';g.textAlign='center';g.fillStyle='#2457d6';g.font='800 46px '+F;g.fillText('harf',W/2,170);
  g.fillStyle='#1c2033';g.font='700 34px '+F;g.fillText('CONSTANCIA DE NIVEL',W/2,250);
  let nm='';try{nm=(typeof HSB!=='undefined'&&HSB.me&&HSB.me()&&HSB.me().name)||S.name||''}catch(e){}
  g.font='600 30px '+F;g.fillStyle='#6b7086';g.fillText(nm?'Se entrega a':'Esta constancia dice que',W/2,330);if(nm){g.font='800 60px '+F;g.fillStyle='#1c2033';g.fillText(nm,W/2,410)}
  g.font='800 120px '+F;g.fillStyle='#2457d6';g.fillText(LN[l][0].toUpperCase()+LN[l].slice(1)+' '+lv,W/2,nm?560:500);
  g.font='600 30px '+F;g.fillStyle='#1c2033';g.fillText('Puede:',W/2,nm?640:590);
  const us=unitsOf(l,lv).slice(0,40),goals=[];us.forEach(i=>{const gl=U()[i]&&U()[i].goal;if(gl&&goals.length<6)goals.push(gl)});
  g.textAlign='left';g.font='500 27px '+F;let y=nm?700:650;goals.forEach(t=>{const words=String(t).split(' ');let line='• ';words.forEach(w=>{if(g.measureText(line+w).width>W-260){g.fillText(line,130,y);y+=38;line='   '}line+=w+' '});g.fillText(line,130,y);y+=48});
  g.textAlign='center';g.font='700 30px '+F;g.fillStyle='#1c2033';const r=c.r||{};g.fillText(['Escuchar','Leer','Escribir','Hablar'].map(k=>k+' '+Math.round((r[k]||0)*100)+'%').join('   ·   '),W/2,H-250);
  g.font='600 26px '+F;g.fillStyle='#6b7086';g.fillText('Resultado total '+Math.round(c.tot*100)+' % · '+new Date(c.at).toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'}),W/2,H-195);
  g.font='500 22px '+F;g.fillText('Examen presentado en la app Harf. No es un certificado oficial.',W/2,H-130);
  const url=cv.toDataURL('image/png');
  open('Constancia',`<img src="${url}" alt="Constancia ${E(lv)}" style="width:100%;border-radius:12px;box-shadow:0 4px 18px rgba(0,0,0,.12)"><button class="e5btn" data-e5share="1">Guardar o compartir</button>`,examMenu);
  OV.querySelector('[data-e5share]').onclick=async()=>{try{const bl=await (await fetch(url)).blob(),f=new File([bl],`harf-${l}-${lv}.png`,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Constancia Harf'});return}}catch(e){}
    const a=document.createElement('a');a.href=url;a.download=`harf-${l}-${lv}.png`;document.body.appendChild(a);a.click();a.remove()}}

/* ================= 3 · lectura a tu medida ================= */
let rd=null;
async function readStart(){const W=known();if(W.size<15){open('Lectura a tu medida',`<div class="e5empty">Termina tu primera unidad y aquí aparecen textos hechos con tus palabras.</div>`,menu);return}
  open('Lectura a tu medida',`<div class="e5card e5s">Armando un texto con las palabras que ya conoces…</div>`,menu);
  let txt=null;if(await aiReady()){const words=[...W.values()].map(x=>x.t).slice(-260);const topics=doneIdx().slice(-6).map(i=>U()[i].t).join(', ')||U()[curIdx()].t;
    for(let k=0;k<2&&!txt;k++){try{const r=await ai(`Write a short, natural story (7 to 9 sentences) in ${LNE[LG()]} for a learner. Use ONLY these words (and their inflected forms) plus very basic grammar words: ${words.join(', ')}.\nTopic ideas: ${topics}. Sentences under 12 words.\nReturn "title" (${LNE[LG()]}), "title_es" (Spanish), "sents" = list of objects {"t": sentence, "es": Spanish (Mexico) translation}.`,'"title","title_es","sents"',900,'');
      if(r&&Array.isArray(r.sents)&&r.sents.length>=4){const c=cover(r.sents.map(s=>s.t).join(' '),W);if(c>=.9||k===1)txt={title:r.title,es:r.title_es,sents:r.sents.filter(s=>s&&s.t),cov:c,ai:1}}}catch(e){}}}
  if(!txt)txt=localText();if(!txt){setBody(`<div class="e5empty">No pude armar un texto ahora. Intenta con internet.</div>`);return}
  if(txt.cov==null)txt.cov=cover(txt.sents.map(s=>s.t).join(' '),W);rd={txt,W,showEs:{}};lg('lectura',{cov:Math.round(txt.cov*100),ai:txt.ai|0});drawRead()}
function localText(){const ds=doneIdx().slice(-3);if(!ds.length)return null;const u=U()[ds[ds.length-1]];if(!u||!u.d||!u.d.l)return null;return {title:u.t,es:u.d.set||'',sents:u.d.l.map(d=>({t:d[1],es:d[3],who:d[0]}))}}
function cover(t,W){const tk=tokens(t).filter(x=>x.trim());if(!tk.length)return 1;return tk.filter(x=>isKnown(x,W)).length/tk.length}
function drawRead(){const {txt,W}=rd;const ar=LG()==='ar';
  const sents=txt.sents.map((s,i)=>`<p class="e5txt ${ar?'e5ar':''}" style="margin:0 0 6px">${s.who?`<b style="font-size:15px;color:#6b7086">${E(s.who)}: </b>`:''}${tokens(s.t).map(w=>w.trim()?`<span class="e5w${isKnown(w,W)?'':' nw'}" data-e5word="${E(w)}" data-e5s="${i}">${E(w)}</span>`:E(w)).join('')} <button data-e5ss="${i}" aria-label="Escuchar" style="border:0;background:none;font-size:17px">🔊</button></p>${rd.showEs[i]?`<p class="e5s" style="margin:-2px 0 12px">${E(s.es)}</p>`:`<button data-e5es="${i}" class="e5s" style="border:0;background:none;padding:0 0 12px;color:#2457d6">Ver traducción</button>`}`).join('');
  setBody(`${txt.ai?'':'<p class="e5s"><b>Sin conexión con el tutor:</b> te pongo el diálogo de tu última unidad.</p>'}<p class="e5s">Conoces el ${Math.round(txt.cov*100)} % de las palabras. Las de fondo amarillo son nuevas: tócalas.</p><div class="e5card"><h3 class="${ar?'e5ar':''}">${E(txt.title||'')}</h3>${txt.es?`<p class="e5s">${E(txt.es)}</p>`:''}${sents}</div><button class="e5btn" data-e5go="read">Otro texto</button>`)}
document.addEventListener('click',async e=>{if(!rd||!OV)return;const w=e.target.closest&&e.target.closest('[data-e5word],[data-e5ss],[data-e5es],[data-e5addw]');if(!w)return;e.preventDefault();
  if(w.dataset.e5ss!=null){spk(rd.txt.sents[+w.dataset.e5ss].t);return}
  if(w.dataset.e5es!=null){rd.showEs[+w.dataset.e5es]=1;const y=body().scrollTop;drawRead();body().scrollTop=y;return}
  if(w.dataset.e5addw!=null){addWord(w.dataset.e5addw,w.dataset.e5wes||'');popClose();return}
  const word=w.dataset.e5word,s=rd.txt.sents[+w.dataset.e5s];OV.querySelectorAll('.e5w.on').forEach(x=>x.classList.remove('on'));w.classList.add('on');spk(word);
  const V=allVocab(),n=nrm(word);let hit=V.get(n);if(!hit&&LG()!=='zh'){for(let k=n.length-1;k>=3&&!hit;k--)hit=V.get(n.slice(0,k))}
  pop(word,hit?hit.es:'…',hit);if(!hit&&await aiReady()){try{const r=await ai(`In the ${LNE[LG()]} sentence "${s.t}", what does the word "${word}" mean? Give "es" = short Spanish (Mexico) meaning in this context, and "base" = its dictionary form.`,'"es","base"',80,'');pop(word,(r.es||'')+(r.base&&r.base!==word?` (de «${r.base}»)`:''),null,r.es)}catch(e){pop(word,'No encontré la traducción.',null)}}},true);
function pop(w,es,hit,aiEs){popClose();const p=document.createElement('div');p.className='e5pop';p.id='e5pop';
  p.innerHTML=`<div style="display:flex;align-items:center;gap:10px"><b class="${LG()==='ar'?'e5ar':''}" style="font:700 24px var(--fh);flex:1">${E(w)}</b><button class="e5x" onclick="document.getElementById('e5pop').remove()" aria-label="Cerrar">×</button></div><p class="e5p" style="margin:6px 0">${E(es)}</p>
   <button class="e5btn" data-e5addw="${E(hit?hit.key:w)}" data-e5wes="${E(hit?hit.es:(aiEs||''))}">Agregar a mi repaso</button>`;document.body.appendChild(p)}
function popClose(){const p=document.getElementById('e5pop');if(p)p.remove()}
function addWord(key,es){const l=LG(),s=srs(l),now=Date.now();const inUnits=U().some(u=>(u.v||[]).some(w=>w[0]===key));
  if(inUnits){s[key]={box:1,due:now};saveS();try{toast('Agregada a tu repaso')}catch(e){};lg('lect_add',{u:1});return}
  myAdd({t:key,es:es||'',pr:'',src:'lectura'});try{toast('Agregada a tus frases')}catch(e){};lg('lect_add',{u:0})}

/* ================= 4 · sombra ================= */
let sh=null,mr=null,chunks=[],stream=null;
function shadPool(){const out=[],ix=doneIdx().concat([curIdx()]),A=window.AUD&&AUD.idx&&AUD.idx[LG()];
  ix.forEach(i=>{const u=U()[i];if(!u)return;(u.s||[]).forEach(s=>out.push({t:s[0],pr:s[1],es:cleanEs(s[2]),u:i}));((u.d&&u.d.l)||[]).forEach(d=>out.push({t:d[1],pr:d[2],es:cleanEs(d[3]),u:i}))});
  const seen=new Set();return out.filter(x=>{const k=x.t;if(!k||seen.has(k)||String(k).length>70)return false;seen.add(k);return !A||A[k]||A[String(k).replace(/[.!?。！？]$/,'')]})}
function shadList(){const ps=shadPool();if(!ps.length){open('Sombra',`<div class="e5empty">Aquí aparecen las frases de tus unidades con audio grabado.</div>`,menu);return}
  const pick=mix(ps).slice(0,12);
  open('Sombra',`<p class="e5p">Escucha la frase, grábate diciéndola igual (mismo ritmo y melodía) y compara tu curva con la del nativo.</p>${pick.map((p,i)=>`<button class="e5li" data-e5sh="${i}"><span class="e5ic">🎙️</span><span><b class="${LG()==='ar'?'e5ar':''}">${E(p.t)}</b><small>${E(p.es)}</small></span></button>`).join('')}`,menu);sh={list:pick}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5sh]');if(!b||!sh)return;e.preventDefault();shadOne(sh.list[+b.dataset.e5sh])},true);
let ACtx=null;function actx(){if(!ACtx){const C=window.AudioContext||window.webkitAudioContext;ACtx=new C()}return ACtx}
async function nativeBuf(t){const l=LG(),A=AUD.idx&&AUD.idx[l];const e=A&&(A[t]||A[String(t).replace(/[.!?。！？]$/,'')]);if(!e)return null;
  try{const bd=await audBundle(l,e[0]);const b64=bd&&bd[e[1]];if(!b64)return null;const bin=atob(String(b64).replace(/^data:[^,]*,/,''));const u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
    return await new Promise((ok,no)=>actx().decodeAudioData(u8.buffer,ok,no))}catch(e){return null}}
function play(buf){try{const s=actx().createBufferSource();s.buffer=buf;s.connect(actx().destination);s.start();return s}catch(e){}}
function pitch(buf){const sr=buf.sampleRate,x=buf.getChannelData(0),hop=Math.round(sr*.01),win=Math.round(sr*.04),out=[];let mx=0;for(let i=0;i<x.length;i+=hop*4)mx=Math.max(mx,Math.abs(x[i]));
  const minL=Math.floor(sr/420),maxL=Math.floor(sr/70);
  for(let s=0;s+win<x.length;s+=hop){let e=0;for(let i=s;i<s+win;i+=2)e+=x[i]*x[i];e=Math.sqrt(e/(win/2));if(e<mx*.06){out.push(null);continue}
    let best=0,bl=0;for(let L2=minL;L2<=maxL;L2+=1){let c=0,n1=0,n2=0;for(let i=s;i<s+win-L2;i+=3){c+=x[i]*x[i+L2];n1+=x[i]*x[i];n2+=x[i+L2]*x[i+L2]}const r=c/Math.sqrt(n1*n2+1e-9);if(r>best){best=r;bl=L2}}
    out.push(best>.6?12*Math.log2(sr/bl/100):null)}
  let a=out.findIndex(v=>v!=null),b=out.length-1;while(b>0&&out[b]==null)b--;if(a<0)return [];const seg=out.slice(a,b+1);
  const vs=seg.filter(v=>v!=null).sort((p,q)=>p-q),med=vs[vs.length>>1]||0;return seg.map(v=>v==null?null:v-med)}
function resample(c,n){const o=[];for(let i=0;i<n;i++){const v=c[Math.floor(i/n*c.length)];o.push(v)}return o}
function sim(a,b){const n=60,A=resample(a,n),B=resample(b,n);let s=0,k=0;for(let i=0;i<n;i++){if(A[i]==null||B[i]==null)continue;s+=Math.abs(A[i]-B[i]);k++}if(k<8)return 0;const d=s/k;return Math.max(0,Math.min(1,1-(d-1)/7))}
function drawCurves(cv,a,b,zh){const g=cv.getContext('2d'),W=cv.width,H=cv.height;g.clearRect(0,0,W,H);g.fillStyle='#fbfaf6';g.fillRect(0,0,W,H);
  g.strokeStyle='#ece7dc';g.lineWidth=1;for(let y=1;y<4;y++){g.beginPath();g.moveTo(0,H*y/4);g.lineTo(W,H*y/4);g.stroke()}
  const line=(c,col,w)=>{if(!c||!c.length)return;g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();let pen=false;c.forEach((v,i)=>{const x=i/(c.length-1||1)*(W-30)+15;if(v==null){pen=false;return}const y=H/2-v/12*(H/2-14);if(!pen){g.moveTo(x,y);pen=true}else g.lineTo(x,y)});g.stroke()};
  line(a,'#9aa0b4',6);line(b,'#2457d6',5);g.font='600 22px -apple-system,sans-serif';g.fillStyle='#9aa0b4';g.fillText('nativo',14,28);if(b){g.fillStyle='#2457d6';g.fillText('tú',110,28)}}
function toneRow(pr){const ss=String(pr||'').split(/[\s-]+/).filter(Boolean);const T=s=>/[āēīōūǖ]/.test(s)?1:/[áéíóúǘ]/.test(s)?2:/[ǎěǐǒǔǚ]/.test(s)?3:/[àèìòùǜ]/.test(s)?4:0;
  const P2={1:'M4 8 L36 8',2:'M4 30 L36 6',3:'M4 18 L18 32 L36 10',4:'M4 6 L36 32',0:'M14 20 L26 20'};
  return `<div style="display:flex;gap:10px;flex-wrap:wrap;margin:8px 0">${ss.map(s=>`<div style="text-align:center"><svg width="40" height="38" viewBox="0 0 40 38"><path d="${P2[T(s)]}" stroke="#2457d6" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="e5s">${E(s)}</div></div>`).join('')}</div>`}
async function shadOne(p){const zh=LG()==='zh';sh.cur=p;sh.nat=null;sh.me=null;sh.meBuf=null;
  open('Sombra',`<div class="e5card"><div class="e5big ${LG()==='ar'?'e5ar':''}" style="font-size:26px;line-height:34px">${E(p.t)}</div><p class="e5s">${E(p.pr||'')} · ${E(p.es)}</p>${zh?toneRow(p.pr):''}
   <canvas class="e5cv" id="e5cv" width="900" height="360"></canvas><p class="e5s" id="e5shs" style="margin-top:8px">Escucha primero.</p>
   <div class="e5row"><button class="e5btn alt" data-e5shp="1">🔊 Escuchar</button><button class="e5btn" data-e5shr="1">🎙️ Grabar</button></div>
   <button class="e5btn alt" data-e5shm="1" disabled>▶︎ Oírme</button></div>`,shadList);
  const buf=await nativeBuf(p.t);sh.nat=buf;const cv=document.getElementById('e5cv');if(buf&&cv){sh.natC=pitch(buf);drawCurves(cv,sh.natC,null,zh)}else{const s=document.getElementById('e5shs');if(s)s.textContent='Esta frase no tiene audio grabado; usa la voz del celular para oírla.'}}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-e5shp],[data-e5shr],[data-e5shm]');if(!b||!sh||!OV)return;e.preventDefault();
  if(b.dataset.e5shp){if(sh.nat)play(sh.nat);else spk(sh.cur.t);return}
  if(b.dataset.e5shm){if(sh.meBuf)play(sh.meBuf);return}
  if(mr){stopRec();return}
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(x){const s=document.getElementById('e5shs');if(s)s.textContent='Necesito permiso del micrófono para grabarte.';return}
  chunks=[];mr=new MediaRecorder(stream);mr.ondataavailable=ev=>{if(ev.data&&ev.data.size)chunks.push(ev.data)};
  mr.onstop=async()=>{try{stream.getTracks().forEach(t=>t.stop())}catch(x){}const bl=new Blob(chunks,{type:mr&&mr.mimeType||'audio/mp4'});mr=null;b.textContent='🎙️ Grabar otra vez';
    try{const ab=await bl.arrayBuffer();const buf=await new Promise((ok,no)=>actx().decodeAudioData(ab,ok,no));sh.meBuf=buf;sh.me=pitch(buf);const cv=document.getElementById('e5cv');drawCurves(cv,sh.natC||[],sh.me,LG()==='zh');
      const m=OV.querySelector('[data-e5shm]');if(m)m.disabled=false;const s=document.getElementById('e5shs');
      if(sh.natC&&sh.natC.length){const sc=Math.round(sim(sh.natC,sh.me)*100);lg('sombra',{sc});s.textContent=sc>=75?`Tu melodía se parece ${sc} %. ¡Muy bien!`:sc>=50?`Se parece ${sc} %. Fíjate dónde sube y baja la línea gris.`:`Se parece ${sc} %. Escucha otra vez y copia la subida y la bajada.`}else s.textContent='Grabado. Escúchate y compara con la voz.'}catch(x){const s=document.getElementById('e5shs');if(s)s.textContent='No pude leer la grabación. Intenta otra vez.'}};
  mr.start();b.textContent='⏹ Parar';if(sh.nat)play(sh.nat);setTimeout(()=>{if(mr)stopRec()},Math.max(3500,((sh.nat&&sh.nat.duration)||2.5)*1000+2200))},true);
function stopRec(){try{if(mr&&mr.state!=='inactive')mr.stop()}catch(e){}}

/* ================= 5 · escribir a mano ================= */
/* árabe: forma aislada; el cuerpo va primero y en su dirección, luego los puntos donde van */
const ARL=[['ا','alif','tb',0,''],['ب','ba','rl',1,'down'],['ت','ta','rl',2,'up'],['ث','tha','rl',3,'up'],['ج','yim','rl',1,'in'],['ح','ḥa','rl',0,''],['خ','ja','rl',1,'up'],['د','dal','tb',0,''],['ذ','dhal','tb',1,'up'],['ر','ra','tb',0,''],['ز','zay','tb',1,'up'],
 ['س','sin','rl',0,''],['ش','shin','rl',3,'up'],['ص','ṣad','rl',0,''],['ض','ḍad','rl',1,'up'],['ط','ṭa','rl',0,''],['ظ','ẓa','rl',1,'up'],['ع','ʿayn','rl',0,''],['غ','ghayn','rl',1,'up'],['ف','fa','rl',1,'up'],['ق','qaf','rl',2,'up'],['ك','kaf','rl',0,''],['ل','lam','tb',0,''],['م','mim','rl',0,''],['ن','nun','rl',1,'up'],['ه','ha','rl',0,''],['و','waw','rl',0,''],['ي','ya','rl',2,'down']];
let hw=null;
function handList(){const l=LG();if(l==='ar'){open('Escribir a mano',`<p class="e5p">Elige una letra. Primero el trazo largo, en su dirección; luego los puntos.</p><div class="e5sw" style="gap:10px">${ARL.map((x,i)=>`<button data-e5ha="${i}" class="e5ar" style="font-size:30px;min-width:56px;min-height:56px">${x[0]}</button>`).join('')}</div>`,menu);return}
  const W=known(),ch=[];W.forEach(v=>{for(const c of String(v.t))if(/[\u3400-\u9fff]/.test(c)&&!ch.includes(c))ch.push(c)});
  if(!ch.length)ch.push(...'你好我是不人大中');
  open('Escribir a mano',`<p class="e5p">Caracteres de tus unidades. Traza cada trazo en orden; si te equivocas, la app te dice cuál sigue.</p><div class="e5sw" style="gap:10px">${ch.slice(0,80).map(c=>`<button data-e5hz="${c}" style="font-size:30px;min-width:56px;min-height:56px">${c}</button>`).join('')}</div>`,menu)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5ha],[data-e5hz]');if(!b)return;e.preventDefault();if(b.dataset.e5ha!=null)arTrace(+b.dataset.e5ha);else zhTrace(b.dataset.e5hz)},true);
function arTrace(i){const x=ARL[i];hw={i,st:0,dots:0,strokes:[]};
  open('Escribir a mano',`<div class="e5card"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font:700 18px var(--fh)">${E(x[1])}</b><button class="e5btn alt" style="width:auto;margin:0;padding:0 14px" data-e5hs="1">🔊</button></div>
   <canvas class="e5cv" id="e5hc" width="600" height="600" style="max-width:420px;margin:10px auto"></canvas><p class="e5p" id="e5hm"></p><div class="e5row"><button class="e5btn alt" data-e5hr="1">Borrar</button><button class="e5btn" data-e5hn="1">Siguiente letra</button></div></div>`,handList);
  const cv=document.getElementById('e5hc');arDraw();arMsg();strokesOn(cv,arCheck)}
function arDraw(){const cv=document.getElementById('e5hc');if(!cv)return;const g=cv.getContext('2d'),x=ARL[hw.i];g.clearRect(0,0,600,600);g.fillStyle='#fbfaf6';g.fillRect(0,0,600,600);
  g.strokeStyle='#ece7dc';g.lineWidth=2;g.beginPath();g.moveTo(40,390);g.lineTo(560,390);g.stroke();
  g.fillStyle='rgba(36,87,214,.13)';g.font='360px "Noto Naskh Arabic","Geeza Pro",serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillText(x[0],300,420);
  g.strokeStyle='#1c2033';g.lineWidth=14;g.lineCap='round';g.lineJoin='round';hw.strokes.forEach(s=>{g.beginPath();s.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(s.length===1)g.lineTo(s[0][0]+.1,s[0][1]);g.stroke()})}
function arMsg(t){const m=document.getElementById('e5hm');if(!m)return;const x=ARL[hw.i];
  m.textContent=t||(hw.st===0?(x[2]==='tb'?'Traza el cuerpo de arriba hacia abajo.':'Traza el cuerpo de derecha a izquierda, como se escribe el árabe.'):hw.dots<x[3]?`Ahora ${x[3]===1?'el punto':`los ${x[3]} puntos`} ${x[4]==='up'?'arriba':x[4]==='down'?'abajo':'adentro'}.`:'¡Lista! Así se escribe.')}
function arCheck(s){const x=ARL[hw.i];const xs=s.map(p=>p[0]),ys=s.map(p=>p[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys),a=s[0],b=s[s.length-1];
  if(hw.st===0){const ok=x[2]==='tb'?(b[1]-a[1]>60&&h>90):(a[0]-b[0]>60&&w>110);if(!ok){arMsg(x[2]==='tb'?'Ese trazo va de arriba hacia abajo. Intenta otra vez.':'Al revés: el árabe va de derecha a izquierda. Empieza a la derecha.');return false}
    hw.st=1;hw.body={cy:(Math.min(...ys)+Math.max(...ys))/2,top:Math.min(...ys),bot:Math.max(...ys)};hw.strokes.push(s);arDraw();arMsg();if(!x[3])done2();return true}
  if(hw.dots>=x[3]){arMsg('Ya está completa. Toca «Siguiente letra» o borra para repetir.');return false}
  if(w>60||h>60){arMsg('Los puntos son toques cortos, no líneas.');return false}
  const cy=(a[1]+b[1])/2,pos=x[4];const ok=pos==='up'?cy<hw.body.cy:pos==='down'?cy>hw.body.cy:true;if(!ok){arMsg(`Ese punto va ${pos==='up'?'arriba':'abajo'} de la letra.`);return false}
  hw.dots++;hw.strokes.push(s);arDraw();arMsg();if(hw.dots>=x[3])done2();return true}
function done2(){lg('mano',{l:LG()});try{addXP(2)}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5hr],[data-e5hn],[data-e5hs]');if(!b||!hw)return;e.preventDefault();
  if(b.dataset.e5hs){spk(ARL[hw.i]?ARL[hw.i][0]:'');return}
  if(b.dataset.e5hr){if(hw.zh&&hw.writer){hw.writer.quiz({onComplete:()=>done2()});return}hw.st=0;hw.dots=0;hw.strokes=[];arDraw();arMsg();return}
  if(b.dataset.e5hn){if(hw.zh){handList();return}arTrace((hw.i+1)%ARL.length)}},true);
function strokesOn(cv,cb){let cur=null;const pt=e=>{const r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return [(t.clientX-r.left)/r.width*cv.width,(t.clientY-r.top)/r.height*cv.height]};
  const down=e=>{e.preventDefault();cur=[pt(e)]},move=e=>{if(!cur)return;e.preventDefault();cur.push(pt(e));const g=cv.getContext('2d');g.strokeStyle='#2457d6';g.lineWidth=14;g.lineCap='round';const n=cur.length;g.beginPath();g.moveTo(cur[n-2][0],cur[n-2][1]);g.lineTo(cur[n-1][0],cur[n-1][1]);g.stroke()},
  up=e=>{if(!cur)return;const s=cur;cur=null;if(!cb(s))arDraw()};
  cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
/* chino: Hanzi Writer (MIT) con los trazos de Make Me a Hanzi; se baja solo al usarlo */
function loadHW(){return window.HanziWriter?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/hanzi-writer@3.7/dist/hanzi-writer.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
async function zhTrace(c){hw={zh:1,c};open('Escribir a mano',`<div class="e5card"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font:700 26px var(--fh)">${E(c)}</b><button class="e5btn alt" style="width:auto;margin:0;padding:0 14px" data-e5zs="1">Ver cómo se escribe</button></div>
   <div id="e5hzw" style="width:300px;height:300px;margin:10px auto;background:#fbfaf6;border-radius:14px"></div><p class="e5p" id="e5hm">Cargando los trazos…</p><div class="e5row"><button class="e5btn alt" data-e5hr="1">Otra vez</button><button class="e5btn" data-e5hn="1">Otro carácter</button></div></div>`,handList);
  try{await loadHW();const m=document.getElementById('e5hm');hw.writer=HanziWriter.create('e5hzw',c,{width:300,height:300,padding:18,showCharacter:false,showOutline:true,strokeColor:'#1c2033',outlineColor:'#e6e1d6',drawingColor:'#2457d6',drawingWidth:22,highlightColor:'#e8674a',showHintAfterMisses:2,
    charDataLoader:(ch,onLoad,onErr)=>{fetch('https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/'+encodeURIComponent(ch)+'.json').then(r=>r.json()).then(onLoad).catch(onErr)}});
    hw.writer.quiz({onMistake:d=>{if(m)m.textContent=`Ese no es el trazo ${d.strokeNum+1}. ${d.mistakesOnStroke>=2?'Mira la pista en naranja.':'Intenta otra vez: fíjate en el orden y la dirección.'}`},onCorrectStroke:d=>{if(m)m.textContent=`Bien: trazo ${d.strokeNum+1} de ${d.strokeNum+1+d.strokesRemaining}.`},onComplete:d=>{if(m)m.textContent=d.totalMistakes?`Listo, con ${d.totalMistakes} ${d.totalMistakes===1?'error':'errores'}. Repítelo para que salga sin errores.`:'¡Perfecto, sin errores!';done2()}});
    if(m)m.textContent='Traza el primer trazo. Arriba a la izquierda casi siempre va primero.'}
  catch(e){const m=document.getElementById('e5hm');if(m)m.textContent='No pude cargar los trazos. Revisa tu conexión.'}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5zs]');if(!b||!hw||!hw.writer)return;e.preventDefault();hw.writer.cancelQuiz();hw.writer.animateCharacter({onComplete:()=>hw.writer.quiz({onComplete:()=>done2()})})},true);

/* ================= 6 · tus propias frases ================= */
function myD(){S.e5my=S.e5my||{};return S.e5my[LG()]=S.e5my[LG()]||[]}
function myAdd(o){const d=myD();if(d.some(x=>nrm(x.t)===nrm(o.t)))return;d.push(Object.assign({box:1,due:Date.now(),at:Date.now()},o));saveS()}
function myList(){const d=myD(),now=Date.now(),due=d.filter(x=>x.due<=now).length;
  open('Tus propias frases',`<div class="e5card"><h3>¿Qué quieres poder decir?</h3><p class="e5s">Escríbelo en español, como lo dirías tú. Por ejemplo: «Trabajo en logística», «Quiero ser piloto».</p>
   <textarea id="e5my" style="width:100%;min-height:56px;border:1.5px solid #dcd6c8;border-radius:14px;padding:12px;font:17px/23px inherit;box-sizing:border-box;margin-top:6px"></textarea><button class="e5btn" data-e5mya="1">Traducir y guardar</button><p class="e5s" id="e5mym"></p></div>
   ${d.length?`<button class="e5btn" data-e5myr="1" ${due?'':'disabled'}>${due?`Practicar ${due} ${due===1?'frase':'frases'}`:'Todo al día'}</button><p class="e5s" style="margin:8px 4px 14px">El tutor también las usa cuando platica contigo.</p>`:''}
   ${d.slice().reverse().map((x,k)=>`<div class="e5card" style="padding:12px 14px"><div style="display:flex;gap:8px;align-items:center"><b class="${LG()==='ar'?'e5ar':''}" style="flex:1;font-size:19px">${E(x.t)}</b><button data-e5say="${E(x.t)}" style="border:0;background:none;font-size:18px" aria-label="Escuchar">🔊</button><button data-e5myd="${d.length-1-k}" style="border:0;background:none;font-size:15px;color:#9aa0b4" aria-label="Quitar">✕</button></div>${x.pr?`<div class="e5s">${E(x.pr)}</div>`:''}<div class="e5p" style="margin:2px 0 0">${E(x.es)}</div>${x.note?`<div class="e5s" style="margin-top:4px">${E(x.note)}</div>`:''}</div>`).join('')}`,menu)}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-e5mya],[data-e5myd],[data-e5myr]');if(!b||!OV)return;e.preventDefault();
  if(b.dataset.e5myd!=null){const d=myD();d.splice(+b.dataset.e5myd,1);saveS();myList();return}
  if(b.dataset.e5myr){myReview();return}
  const v=((document.getElementById('e5my')||{}).value||'').trim(),m=document.getElementById('e5mym');if(!v)return;
  if(!await aiReady()){if(m)m.textContent='Necesito internet para traducirla.';return}
  b.disabled=true;if(m)m.textContent='Traduciendo…';
  try{const r=await ai(`Translate this Spanish (Mexico) sentence into natural, everyday ${LNE[LG()]}: "${v}". Return "t" = the translation; "pr" = ${LG()==='zh'?'pinyin with tone marks':LG()==='ar'?'a simple transliteration for Spanish speakers':'a pronunciation guide written for Spanish speakers (syllables with a hyphen, stressed syllable with an accent)'}; "note" = one very short note in Spanish if there is something important (formal/informal, gender), else empty.`,'"t","pr","note"',200,'');
    if(!r||!r.t)throw 0;myAdd({t:String(r.t).trim(),pr:r.pr||'',es:v,note:r.note||'',src:'yo'});lg('mis_frases',{});myList()}catch(x){b.disabled=false;if(m)m.textContent='No pude traducirla. Intenta otra vez.'}},true);
let mv=null;function myReview(){const now=Date.now();mv={list:mix(myD().filter(x=>x.due<=now)),i:0,flip:false};myCard()}
function myCard(){const x=mv.list[mv.i];if(!x){open('Tus propias frases',`<div class="e5empty">¡Listo por hoy!</div><button class="e5btn" data-e5go="my">Volver</button>`,myList);return}
  open('Tus propias frases',`<div class="e5bar"><i style="width:${Math.round(mv.i/mv.list.length*100)}%"></i></div><div class="e5card" style="text-align:center;padding:26px 16px"><p class="e5s">¿Cómo dices?</p><div class="e5big" style="font-size:24px">${E(x.es)}</div>
   ${mv.flip?`<div class="e5big ${LG()==='ar'?'e5ar':''}" style="color:#2457d6;margin-top:14px">${E(x.t)}</div><div class="e5s">${E(x.pr||'')}</div><div class="e5row" style="margin-top:12px"><button class="e5btn alt" data-e5mg="0">No me salió</button><button class="e5btn" data-e5mg="1">Me salió</button></div>`:'<p class="e5p" style="margin-top:14px">Dilo en voz alta y luego voltea la tarjeta.</p><button class="e5btn" data-e5mf="1">Voltear</button>'}</div>`,myList);if(mv.flip)spk(x.t)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-e5mf],[data-e5mg]');if(!b||!mv)return;e.preventDefault();if(b.dataset.e5mf){mv.flip=true;myCard();return}
  const x=mv.list[mv.i],ok=b.dataset.e5mg==='1',GAP=[0,1,2,4,8,16,32];x.box=ok?Math.min((x.box||1)+1,6):1;x.due=Date.now()+GAP[x.box]*864e5;if(ok)try{addXP(2)}catch(z){}saveS();mv.i++;mv.flip=false;myCard()},true);

/* ================= 9 · turco de verdad ================= */
/* fragmentos reales por unidad: el enlace abre la búsqueda en YouTube (siempre lleva al original, aunque cambie el video) */
const YT=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const REAL=[
 {u:0,k:'Calle',t:'Entrevistas en la calle (sokak röportajı)',q:'sokak röportajı İstanbul',g:['Cuenta cuántas veces oyes «Merhaba» o «Selam».','Fíjate cómo se despiden: ¿«Teşekkürler», «Sağ ol» o «İyi günler»?','No busques entender todo: solo los saludos.']},
 {u:1,k:'Video',t:'Turistas preguntan «Nerelisin?»',q:'nerelisin yabancılara sorduk',g:['Escucha la pregunta «Nerelisin?» o «Nerelisiniz?».','Atrapa los nombres de países con -lı / -li: Meksikalı, Amerikalı…','Fíjate si dicen «Türkiye» con la ü bien redonda.']},
 {u:2,k:'Mercado',t:'Vendedores del mercado anunciando precios',q:'pazar esnafı fiyat bağırıyor',g:['Busca números: bir, iki, beş, on, yirmi…','Fíjate en «lira» y en «kilo».','¿Oyes «Buyrun»? Así te invitan a pasar.']},
 {u:3,k:'Canción',t:'Canciones infantiles de la familia («anne baba»)',q:'anne baba kardeş çocuk şarkısı',g:['Atrapa anne (mamá), baba (papá), kardeş (hermano).','Fíjate en «benim annem»: mi mamá.','Repite el coro aunque no entiendas todo.']},
 {u:4,k:'Video',t:'Pedir en una lokanta (vlog)',q:'lokanta sipariş vlog türkçe',g:['Escucha cómo piden: «… alabilir miyim?» o «… lütfen».','Atrapa platillos: çorba, pilav, köfte, çay.','Fíjate cómo piden la cuenta: «Hesap lütfen».']},
 {u:5,k:'Video',t:'Preguntar direcciones en Estambul',q:'yol tarifi sokak röportajı',g:['Busca «nerede?» (¿dónde?).','Atrapa «sağ» (derecha), «sol» (izquierda), «düz» (derecho).','¿Oyes «yakın» (cerca) o «uzak» (lejos)?']},
 {u:6,k:'Canción',t:'La canción de los días de la semana',q:'haftanın günleri şarkısı',g:['Atrapa los días en orden: pazartesi, salı, çarşamba…','Fíjate en «hafta» (semana) y «gün» (día).','Cántala dos veces: los días se quedan.']},
 {u:7,k:'Vlog',t:'«Bir günüm»: un día en la vida',q:'bir günüm vlog türkçe',g:['Busca verbos en presente con -iyor: kalkıyorum, gidiyorum.','Atrapa horas: «saat yedide», «saat sekizde».','Fíjate cuando dicen «sonra» (después).']},
 {u:8,k:'Video',t:'Comprando ropa (alışveriş vlog)',q:'alışveriş vlog kıyafet türkçe',g:['Atrapa prendas: gömlek, elbise, pantolon.','Escucha colores: kırmızı, mavi, siyah, beyaz.','¿Preguntan «Kaç para?» o «Ne kadar?»?']},
 {u:9,k:'Video',t:'Recorrido por una casa (ev turu)',q:'ev turu türkçe',g:['Atrapa cuartos: salon, mutfak, yatak odası, banyo.','Fíjate en «burası» (aquí es).','Escucha «büyük» y «küçük».']},
 {u:10,k:'Canción',t:'Teoman · İstanbul\'da Sonbahar',q:'Teoman İstanbul\'da Sonbahar',g:['Atrapa «sonbahar» (otoño) y «İstanbul\'da» (en Estambul).','Fíjate cómo el -da dice «en».','Es una de las canciones más conocidas de Teoman.']},
 {u:11,k:'Canción',t:'«Başım, omuzlarım, dizlerim»',q:'başım omuzlarım dizlerim ayaklarım şarkı',g:['Toca cada parte cuando la oigas: baş, omuz, diz, ayak.','Fíjate en -ım: başım = mi cabeza.','Es la versión turca de «cabeza, hombros, rodillas y pies».']},
 {u:12,k:'Canción',t:'Sezen Aksu · Firuze',q:'Sezen Aksu Firuze',g:['«Firuze» es turquesa, el color y la piedra.','Escucha a Sezen Aksu, a quien en Turquía llaman «Minik Serçe» (gorrioncito).','Atrapa «gözlerin»: tus ojos.']},
 {u:13,k:'Canción',t:'Barış Manço · Arkadaşım Eşek',q:'Barış Manço Arkadaşım Eşek',g:['«Eşek» es burro y «arkadaşım» es mi amigo.','Barış Manço hizo canciones y un programa de tele para niños.','Busca más animales que aparezcan en la letra.']},
 {u:14,k:'Video',t:'«Ne iş yapıyorsun?»: profesiones en la calle',q:'ne iş yapıyorsunuz sokak röportajı',g:['Escucha la pregunta «Ne iş yapıyorsun?».','Atrapa profesiones: öğretmen, doktor, mühendis, öğrenci.','Fíjate en -im al final: öğretmenim.']},
 {u:15,k:'Canción',t:'Barış Manço · Domates, Biber, Patlıcan',q:'Barış Manço Domates Biber Patlıcan',g:['El título ya es una lista del mercado: tomate, chile, berenjena.','Atrapa más verduras en la letra.','Fíjate en el ritmo: es para cantarla con todos.']}];
function realList(){const c=curIdx();open('Turco de verdad',`<p class="e5p">Lo que oyen los turcos todos los días. Cada enlace abre YouTube: no entiendas todo, busca solo lo que dice la guía.</p>
  ${REAL.map(r=>{const lock=r.u>c+1;return `<div class="e5card${lock?' lock':''}" style="${lock?'opacity:.55':''}"><span class="e5tag">Unidad ${r.u+1} · ${E(r.k)}</span><h3>${E(r.t)}</h3>${lock?`<p class="e5s">Se abre cuando llegues a la unidad ${r.u+1}.</p>`:`<div>${r.g.map(x=>`<div class="e5goal"><i>👂</i><span>${E(x)}</span></div>`).join('')}</div><a class="e5btn alt" style="text-align:center;line-height:50px;text-decoration:none" href="${YT(r.q)}" target="_blank" rel="noopener" data-e5yt="${r.u}">Abrir en YouTube</a>`}</div>`}).join('')}`,menu)}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-e5yt]');if(a)lg('real',{u:+a.dataset.e5yt})},true);

window.E5={ok:1,go,menu,close,known,cover,tokens,SIT,REAL};
})();
