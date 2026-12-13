/* Harf · arreglos de contenido (v199). Corre después de todos los content/*.js y de los bloques de contenido de index.html.
   Pronunciación pareja en inglés (th, c→k), francés (s entre vocales = z, eu = ö, «heures», liaison «un euro»),
   turco (g ante e/i = gue/gui), chino (puntuación china, 看不到), árabe (sukún del artículo ante letra lunar)
   y líneas sueltas mal traducidas. Fuente: /mnt/project-files/harf/arreglos/arreglos.js (editar ahí). */
(function(){
if(typeof HARF!=="object")return;
const WRE=/[A-Za-zÀ-ÿœŒ']+/g;
function byWord(text,pron,fn){
  if(typeof pron!=="string"||typeof text!=="string")return pron;
  const W=text.match(WRE)||[],parts=pron.split(/(\s+)/),idx=[];
  parts.forEach((p,i)=>{if(p&&!/^\s+$/.test(p))idx.push(i)});
  if(W.length!==idx.length)return null;
  idx.forEach((pi,k)=>{const m=parts[pi].match(/^([^A-Za-zÀ-ÿœ]*)(.*?)([^A-Za-zÀ-ÿœ]*)$/);if(!m||!m[2])return;
    const r=fn(W[k].toLowerCase(),m[2]);if(r!=null&&r!==m[2])parts[pi]=m[1]+r+m[3]});
  return parts.join("")}
/* ---- inglés ---- */
const EN={brother:{"bró-der":"brá-der"},theater:{"zí-a-ter":"thí-a-ter"},think:{"zink":"think"},thirsty:{"zérs-ti":"thérs-ti"},thirty:{"zér-ti":"thér-ti"},
 thousand:{"záu-sand":"tháu-sand"},thursday:{"zérs-dei":"thérs-dei"},everything:{"é-vri-zing":"év-ri-thing"},nothing:{"ná-zing":"ná-thing"},month:{"manz":"manth"},
 toothbrush:{"túz-brash":"túth-brash"},with:{"uiz":"uid"},without:{"ui-záut":"ui-dáut"},clothes:{"clouds":"klóuz","klouds":"klóuz"},lose:{"lus":"luuz"},
 museum:{"miu-sí-am":"miu-zíi-um","miu-síi-am":"miu-zíi-um"},please:{"plis":"pliiz"},keys:{"kis":"kiiz","kiis":"kiiz"},school:{"skul":"skuul"},
 peux:{},saturday:{"sá-tur-dei":"sá-ter-dei"},fruit:{"frut":"fruut"},soup:{"sup":"suup"},moon:{"mun":"muun"},team:{"tim":"tiim"},tree:{"tri":"trii"},
 receipt:{"ri-sít":"ri-síit"},boots:{"buts":"buuts"},juice:{"yus":"yuus"},use:{"ius":"iuus"},roof:{"ruf":"ruuf"},spoon:{"spun":"spuun"},too:{"tu":"tuu"},two:{"tu":"tuu"}};
function en(t,p){const r=byWord(t,p,(w,c)=>{const m=EN[w];if(m&&m[c.toLowerCase()])return m[c.toLowerCase()];return null});
  return (r==null?p:r).replace(/c(?!h)/g,"k")}
/* ---- francés ---- */
const FV="aeiouyéèêëàâîïôûùüœ",FP="aeiouöüéèêáíóúày";
const FR={"peux":{"pe":"pö"},"veux":{"ve":"vö"},"pleuvoir":{"ple-vuár":"plö-vuár"},"pleuvait":{"ple-vé":"plö-vé"},"seulement":{"sel-mán":"söl-mán"},
 "professeur":{"pro-fe-sór":"pro-fe-sör","pro-fe-sö́r":"pro-fe-sör"},"professeure":{"pro-fe-sór":"pro-fe-sör"},"française":{"fran-sés":"fran-séz"},"besoin":{"be-suán":"be-zuán"}};
const FX=new Set(["contresens","contresens.","vraisemblable","parasol","tournesol","entresol"]);const reW=new RegExp("["+FV+"]s["+FV+"]","g"),reP=new RegExp("(["+FP+"]-?)s(?=-?["+FP+"])","g");
function fr(t,p){let r=byWord(t,p,(w,c)=>{const m=FR[w];if(m&&m[c])return m[c];
    if(/z/.test(c)||FX.has(w))return null;const n=(w.match(reW)||[]).length;if(!n)return null;const k=(c.match(reP)||[]).length;if(k!==n)return null;return c.replace(reP,"$1z")});
  if(r==null)r=p;
  if(/heure/i.test(t))r=r.replace(/([tzvn])ó(́)?r\b/g,"$1ör").replace(/([tzvn])ö́r\b/g,"$1ör");
  if(/\bun euro\b/i.test(t))r=r.replace(/\ban ö-ró/,"an-nö-ró");
  return r}
/* ---- turco ---- */
function tr(t,p){return typeof p==="string"?p.replace(/g(?=[eéèiíì])/g,"gu"):p}
/* ---- chino ---- */
function zhText(t){if(typeof t!=="string"||!/[一-鿿]/.test(t))return t;
  return t.replace(/([\u4e00-\u9fff]\s*)([?!,])/g,(m,a,b)=>a+({"?":"？","!":"！",",":"，"})[b]).replace(/([一-鿿])\.(\s|$)/g,"$1。$2")}
function zhPron(t,p){return typeof p==="string"?p.replace(/kàn bú dào/g,"kàn bu dào").replace(/kànbúdào/g,"kànbudào"):p}
/* ---- árabe ---- */
const HAR=/[ً-ْ]/;
function arText(t){if(typeof t!=="string"||!HAR.test(t))return t;
  return t.replace(/(^|[\s«"(]|[وفبكل][َِ]?)ال(?=[ءأإآبجحخعغفقكمهوي])/g,"$1الْ")}
/* ---- recorrido ---- */
function walk(l,u){
  const P=l==="en"?en:l==="fr"?fr:l==="tr"?tr:l==="zh"?zhPron:null,T=l==="zh"?zhText:l==="ar"?arText:null;
  const pair=(a,ti,pi)=>{if(!Array.isArray(a))return;if(T&&typeof a[ti]==="string")a[ti]=T(a[ti]);if(P&&typeof a[pi]==="string")a[pi]=P(a[ti],a[pi])};
  (u.v||[]).forEach(v=>pair(v,0,1));(u.s||[]).forEach(s=>pair(s,0,1));
  if(u.d&&Array.isArray(u.d.l))u.d.l.forEach(z=>pair(z,1,2));
  (u.g||[]).forEach(g=>{(g.ex||[]).forEach(e=>{if(Array.isArray(e)&&e.length>2)pair(e,0,1)})});
  if(u.hs&&Array.isArray(u.hs.p))u.hs.p.forEach(h=>pair(h,0,1))}
/* ---- líneas sueltas ---- */
const LINE={
 en:[["Sure. Here it is. And these gloves go well with it.",null,"Claro. Aquí está. Y estos guantes combinan muy bien con él."]],
 ar:[["لَا، الْفَهْدُ أَسْرَعُ مِنَ النَّمِرِ. هُوَ أَسْرَعُ الْحَيَوَانَاتِ.","لَا، الْفَهْدُ أَسْرَعُ مِنَ النَّمِرِ. هُوَ أَسْرَعُ حَيَوَانٍ عَلَى الْيَابِسَةِ.",
      "No, el guepardo es más rápido que el tigre. Es el animal terrestre más rápido.","lā, al-fahdu asraʿu mina n-namir. huwa asraʿu ḥayawānin ʿalā l-yābisa."],
     ["شَايٌ بِالنَّعْنَاعِ، مِنْ فَضْلِكَ. إِذَا شَرِبْتُ قَهْوَةً الْآنَ، سَأَتَوَتَّرُ!","شَايٌ بِالنَّعْنَاعِ، مِنْ فَضْلِكَ. إِذَا شَرِبْتُ قَهْوَةً الْآنَ، فَسَأَتَوَتَّرُ!",
      null,"shāyun bi-n-naʿnāʿ, min faḍlik. idhā sharibtu qahwatan al-ān, fa-saʾatawattar!"]]};
function lines(l,u){const L=LINE[l];if(!L||!u.d||!Array.isArray(u.d.l))return;
  u.d.l.forEach(z=>L.forEach(f=>{if(z[1]!==f[0]&&z[1]!==arText(f[0]))return;if(f[1])z[1]=f[1];if(f[2])z[3]=f[2];if(f[3])z[2]=f[3]}))}
function dupes(l,u){if(l!=="ar"||!Array.isArray(u.s))return;
  const k=x=>String(x).replace(/[ً-ْٰ]/g,"").replace(/[.،؟!?]/g,"").trim(),seen=new Set();
  u.s.forEach((s,i)=>{const q=k(s[0]);if(seen.has(q)&&q==="لا تنس المظلة"){u.s[i]=["لَا تَنْسَ الْمِفْتَاحَ","lā tansa l-miftāḥ","No olvides la llave."]}seen.add(q)})}
try{["en","fr","tr","zh","ar"].forEach(l=>{const H=HARF[l];if(!H||!Array.isArray(H.units))return;
  H.units.forEach(u=>{if(!u||u._fx199)return;try{walk(l,u);lines(l,u);dupes(l,u)}catch(e){}u._fx199=1})})}catch(e){console.warn("arreglos",e)}
})();
