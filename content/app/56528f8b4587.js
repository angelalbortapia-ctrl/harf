/* ===== gh-extras (v108) · recursos abiertos de GitHub
   1) Diccionario al tocar: suma el vocabulario de todas las unidades del curso (francés incluido, que no tenía diccionario),
      formas conjugadas del francés y frecuencia de palabras de FrequencyWords (hermitdave, CC BY-SA 4.0, de OpenSubtitles).
   2) Trazos de chino para los 1,187 caracteres del curso: hanzi-writer-data (Make Me a Hanzi, Arphic Public License), en 4 paquetes que se bajan solo al usarlos.
   3) Ajustes → Créditos y licencias, siempre visible.
   No toca el avance guardado. Para cambiarlo, editar /mnt/project-files/harf/gh-extras/extras.js y volver a correr build.py. ===== */
(function(){
"use strict";
const GX=window.GX||(window.GX={});
const nativeFetch=window.fetch;

/* ---------- utilidades ---------- */
function stripAr(t){return t.replace(/[ً-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي")}
function norm(l,w){w=String(w||"").trim();if(l==="tr")w=w.replace(/I/g,"ı").replace(/İ/g,"i").toLowerCase();else w=w.toLowerCase();if(l==="ar")w=stripAr(w);
  return w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,"")}
const APO=["'","’"];

/* ---------- frecuencia (FrequencyWords, top 3000 por idioma) ---------- */
let FREQ=null;
function freqLoad(){if(!FREQ)FREQ=nativeFetch.call(window,"dict/freq.json").then(r=>r&&r.ok?r.json():{}).then(j=>{const o={};for(const l in j){const m=new Map();String(j[l]).split("\n").forEach((w,i)=>{const k=norm(l,w);if(k&&!m.has(k))m.set(k,i+1)});o[l]=m}return o}).catch(()=>{FREQ=null;return {}});return FREQ}

/* ---------- francés: formas a partir de la palabra del curso ---------- */
const IRR={
"être":"suis es est sommes êtes sont étais était étions étiez étaient été serai seras sera serons serez seront serais serait serions seriez seraient sois soit soyons soyez soient fus fut furent étant",
"avoir":"ai as a avons avez ont avais avait avions aviez avaient eu eue eus eues aurai auras aura aurons aurez auront aurais aurait aurions auriez auraient aie aies ait ayons ayez aient eut eurent ayant",
"aller":"vais vas va allons allez vont allais allait allions alliez allaient allé allée allés allées irai iras ira irons irez iront irais irait irions iriez iraient aille ailles aillent allant",
"faire":"fais fait faisons faites font faisais faisait faisions faisiez faisaient faite faits ferai feras fera ferons ferez feront ferais ferait ferions feriez feraient fasse fasses fassions fassiez fassent fit firent faisant",
"pouvoir":"peux peut pouvons pouvez peuvent pouvais pouvait pouvions pouviez pouvaient pu pourrai pourras pourra pourrons pourrez pourront pourrais pourrait pourrions pourriez pourraient puisse puisses puissions puissiez puissent put pouvant",
"vouloir":"veux veut voulons voulez veulent voulais voulait voulions vouliez voulaient voulu voudrai voudras voudra voudrons voudrez voudront voudrais voudrait voudrions voudriez voudraient veuille veuilles veuillez veuillent voulant",
"savoir":"sais sait savons savez savent savais savait savions saviez savaient su sue saurai sauras saura saurons saurez sauront saurais saurait saurions sauriez sauraient sache saches sachions sachiez sachent sachant",
"devoir":"dois doit devons devez doivent devais devait devions deviez devaient dû due dus dues devrai devras devra devrons devrez devront devrais devrait devrions devriez devraient doive doives",
"venir":"viens vient venons venez viennent venais venait venions veniez venaient venu venue venus venues viendrai viendras viendra viendrons viendrez viendront viendrais viendrait viendrions viendriez viendraient vienne viennes vint venant",
"tenir":"tiens tient tenons tenez tiennent tenais tenait tenions teniez tenaient tenu tenue tenus tenues tiendrai tiendras tiendra tiendrons tiendrez tiendront tiendrais tiendrait tienne tiennes tenant",
"prendre":"prends prend prenons prenez prennent prenais prenait prenions preniez prenaient pris prise prises prendrai prendras prendra prendrons prendrez prendront prendrais prendrait prendrions prendriez prendraient prenne prennes prit prenant",
"dire":"dis dit disons dites disent disais disait disions disiez disaient dite dits dirai diras dira dirons direz diront dirais dirait dirions diriez diraient dise dises disant",
"voir":"vois voit voyons voyez voient voyais voyait voyions voyiez voyaient vu vue vus vues verrai verras verra verrons verrez verront verrais verrait verrions verriez verraient voie voies vit voyant",
"mettre":"mets met mettons mettez mettent mettais mettait mettions mettiez mettaient mis mise mises mettrai mettras mettra mettrons mettrez mettront mettrais mettrait mette mettes mettant",
"lire":"lis lit lisons lisez lisent lisais lisait lisions lisiez lisaient lu lue lus lues lirai liras lira lirons lirez liront lirais lirait lise lises lisant",
"écrire":"écris écrit écrivons écrivez écrivent écrivais écrivait écrivions écriviez écrivaient écrite écrits écrites écrirai écriras écrira écrirons écrirez écriront écrirais écrirait écrive écrives écrivant",
"boire":"bois boit buvons buvez boivent buvais buvait buvions buviez buvaient bu bue boirai boiras boira boirons boirez boiront boirais boirait boive buvant",
"connaître":"connais connaît connait connaissons connaissez connaissent connaissais connaissait connaissions connaissiez connaissaient connu connue connus connues connaîtrai connaîtra connaîtrais connaîtrait connaisse connaissant",
"partir":"pars part partons partez partent partais partait partions partiez partaient parti partie partis parties partirai partiras partira partirons partirez partiront partirais partirait parte partant",
"sortir":"sors sort sortons sortez sortent sortais sortait sorti sortie sortis sorties sortirai sortira sortirais sortirait sorte sortant",
"dormir":"dors dort dormons dormez dorment dormais dormait dormi dormirai dormira dormirais dormirait dorme dormant",
"sentir":"sens sent sentons sentez sentent sentais sentait senti sentie sentirai sentira sentirais sentirait sente sentant",
"servir":"sers sert servons servez servent servais servait servi servie servirai servira servirais serve servant",
"vivre":"vis vit vivons vivez vivent vivais vivait vécu vécue vivrai vivra vivrais vivrait vive vivant",
"suivre":"suis suit suivons suivez suivent suivais suivait suivi suivie suivrai suivra suivrais suivrait suive suivant",
"croire":"crois croit croyons croyez croient croyais croyait cru crue croirai croira croirais croirait croie croyant",
"ouvrir":"ouvre ouvres ouvrons ouvrez ouvrent ouvrais ouvrait ouvert ouverte ouverts ouvertes ouvrirai ouvrira ouvrirais ouvrirait ouvrant",
"offrir":"offre offres offrons offrez offrent offrais offrait offert offerte offrirai offrira offrirais offrirait offrant",
"recevoir":"reçois reçoit recevons recevez reçoivent recevais recevait reçu reçue reçus recevrai recevra recevrais recevrait reçoive recevant",
"falloir":"faut fallait fallu faudra faudrait faille",
"pleuvoir":"pleut pleuvait plu pleuvra pleuvrait",
"courir":"cours court courons courez courent courais courait couru courrai courra courrais courrait coure courant",
"mourir":"meurs meurt mourons mourez meurent mourais mourait mort morte mourrai mourra mourrais meure mourant",
"naître":"nais naît naissons naissez naissent naissais naissait né née nés nées naîtrai naîtra naisse naissant",
"envoyer":"envoie envoies envoyons envoyez envoient envoyais envoyait envoyé envoyée envoyés enverrai enverras enverra enverrons enverrez enverront enverrais enverrait envoyant",
"conduire":"conduis conduit conduisons conduisez conduisent conduisais conduisait conduite conduirai conduira conduirais conduise conduisant",
"plaire":"plais plaît plait plaisons plaisez plaisent plaisait plu plaira plairait plaise",
"rire":"ris rit rions riez rient riais riait ri rirai rira rirais rie riant",
"craindre":"crains craint craignons craignez craignent craignais craignait crainte craindrai craindra craindrais craigne craignant",
"peindre":"peins peint peignons peignez peignent peignais peignait peinte peindrai peindra peindrais peigne peignant",
"s'asseoir":"assieds assied asseyons asseyez asseyent assis assise assiérai assiéra assiérais asseyais asseyait asseye",
"asseoir":"assieds assied asseyons asseyez asseyent assis assise assiérai assiéra assiérais asseyais asseyait asseye"};
const PREF=["ap","com","sur","re","ré","dé","de","pré","sou","con","ob","main","en","per","pro","ad","inter","contre","par","dis","ad","r","trans","ac","dé"];
function irrFor(v){if(IRR[v])return IRR[v];for(const k of Object.keys(IRR)){if(v.length>k.length&&v.endsWith(k)){const p=v.slice(0,-k.length);if(PREF.includes(p))return IRR[k].split(" ").map(f=>p+f).join(" ")}}return null}
function frVerbForms(v){
  const irr=irrFor(v);if(irr)return irr.split(" ");
  const out=[];
  if(v.endsWith("er")){let st=v.slice(0,-2);
    const E=["e","es","ons","ez","ent","é","ée","és","ées","ais","ait","ions","iez","aient","erai","eras","era","erons","erez","eront","erais","erait","erions","eriez","eraient","a","âmes","èrent","ant"];
    E.forEach(e=>out.push(st+e));
    if(st.endsWith("g"))["eons","eais","eait","eaient","eant","ea"].forEach(e=>out.push(st+e));
    if(st.endsWith("c")){const s2=st.slice(0,-1)+"ç";["ons","ais","ait","aient","ant","a"].forEach(e=>out.push(s2+e))}
    if(st.endsWith("y")){const s2=st.slice(0,-1)+"i";["e","es","ent","erai","eras","era","erons","erez","eront","erais","erait"].forEach(e=>out.push(s2+e))}
    const m=st.match(/^(.*)([eé])([^aeiouéèêy]+)$/);if(m){const s2=m[1]+"è"+m[3];["e","es","ent","erai","eras","era","erons","erez","eront","erais","erait"].forEach(e=>out.push(s2+e))}
    if(/(el|et)$/.test(st)){const s2=st+st.slice(-1);["e","es","ent","erai","era","erais","erait"].forEach(e=>out.push(s2+e))}
  }else if(v.endsWith("ir")){const st=v.slice(0,-2);
    ["is","it","issons","issez","issent","i","ie","is","ies","issais","issait","issions","issiez","issaient","irai","iras","ira","irons","irez","iront","irais","irait","irions","iriez","iraient","isse","isses","issant"].forEach(e=>out.push(st+e));
  }else if(v.endsWith("re")){const st=v.slice(0,-2);
    ["s","","ons","ez","ent","u","ue","us","ues","ais","ait","ions","iez","aient","rai","ras","ra","rons","rez","ront","rais","rait","rions","riez","raient","e","es","ant","it"].forEach(e=>out.push(st+e));
  }
  return out.filter(Boolean)}
function frNounForms(w,fem){const o=[];
  if(!/[sxz]$/.test(w))o.push(w+"s");
  if(/al$/.test(w))o.push(w.slice(0,-2)+"aux");if(/ail$/.test(w))o.push(w.slice(0,-3)+"aux");if(/(eau|au|eu)$/.test(w))o.push(w+"x");
  if(fem){const f=[];
    if(/eux$/.test(w))f.push(w.slice(0,-1)+"se");else if(/if$/.test(w))f.push(w.slice(0,-1)+"ve");else if(/er$/.test(w))f.push(w.slice(0,-2)+"ère");
    else if(/(el|en|on|et)$/.test(w))f.push(w+w.slice(-1)+"e");else if(/eur$/.test(w))f.push(w.slice(0,-1)+"se",w.slice(0,-3)+"rice");else if(!/e$/.test(w))f.push(w+"e");
    f.forEach(x=>{o.push(x,x+"s")})}
  return o}
const FR_ART=/^(le|la|les|un|une|des|du|de la|de l['’]|l['’])\s*/i;
const EN_ART=/^(to|the|a|an)\s+/i;
const isVowel=c=>/^[aeiouyhàâäéèêëîïôöùûüœæ]/i.test(c);
const firstW=g=>String(g||"").trim().split(/[\s,;/(]/)[0]||"";
const esInf=g=>/(ar|er|ir|ír)(se)?$/i.test(firstW(g));
const esMascAdj=g=>/(o|or|ón|án|és|ol)$/i.test(firstW(g));

/* ---------- se suma el curso al diccionario ---------- */
const FRCORE="de|de\nje|yo\npas|no (con ne)\nle|el; lo\nla|la; ella\nles|los, las\nun|un, uno\nune|una\ndes|unos, unas; de los\ndu|del; algo de\nque|que; qué\nqui|quien, que; ¿quién?\nquoi|qué\nvous|usted, ustedes; ustedes (vosotros)\ntu|tú\nil|él\nelle|ella\non|uno, se; nosotros (informal)\nnous|nosotros\nils|ellos\nelles|ellas\nme|me\nte|te\nse|se\nmoi|yo, a mí\ntoi|tú, a ti\nlui|él, le\neux|ellos\nleur|su; les\nce|este, esto; eso\ncette|esta\ncet|este\nces|estos, estas\nça|eso\ncela|eso\nceci|esto\ncelui|el que, aquel\nmon|mi\nma|mi\nmes|mis\nton|tu\nta|tu\ntes|tus\nson|su\nsa|su\nses|sus\nnotre|nuestro, nuestra\nnos|nuestros, nuestras\nvotre|su (de usted), vuestro\nvos|sus (de ustedes), vuestros\net|y\nou|o\nmais|pero\ndonc|entonces, así que\ncar|porque, pues\nni|ni\nsi|si; tan; sí (al contradecir)\ncomme|como\nquand|cuando; ¿cuándo?\nparce que|porque\nà|a, en\nen|en; de eso\ndans|en, dentro de\nsur|sobre, en\nsous|bajo, debajo de\navec|con\nsans|sin\npour|para, por\npar|por\nchez|en casa de\nvers|hacia\nentre|entre\ncontre|contra\npendant|durante\ndepuis|desde, desde hace\navant|antes\naprès|después\ndevant|delante de\nderrière|detrás de\nprès|cerca\nloin|lejos\nne|no (va con pas)\nnon|no\noui|sí\ny|ahí, allí; en eso\nbien|bien\nmal|mal\ntrès|muy\ntrop|demasiado\nplus|más; ya no (con ne)\nmoins|menos\npeu|poco\nbeaucoup|mucho\nassez|bastante, suficiente\naussi|también\nencore|todavía, otra vez\ndéjà|ya\ntoujours|siempre; todavía\njamais|nunca\nsouvent|seguido, a menudo\nparfois|a veces\nmaintenant|ahora\naujourd'hui|hoy\ndemain|mañana\nhier|ayer\nici|aquí\nlà|ahí, allí\nlà-bas|allá\nalors|entonces\npuis|luego\nenfin|por fin\nvite|rápido\nensemble|juntos\nseulement|solamente\njuste|justo; solo\nvraiment|de verdad, realmente\npeut-être|quizás, tal vez\ntellement|tan, tanto\nplutôt|más bien\ntout|todo\ntous|todos\ntoute|toda\ntoutes|todas\nrien|nada\npersonne|nadie; persona\nquelque|algún, alguna\nquelqu'un|alguien\nquelque chose|algo\nchaque|cada\naucun|ningún, ninguno\nautre|otro\nmême|mismo; incluso\nseul|solo\npourquoi|¿por qué?\noù|dónde, ¿dónde?\ncomment|cómo, ¿cómo?\ncombien|cuánto, ¿cuánto?\nquel|qué, cuál\nquelle|qué, cuál\nvoici|aquí está\nvoilà|ahí está; listo\nmerci|gracias\npardon|perdón\ndésolé|lo siento, apenado\nsalut|hola, adiós (informal)\nbonjour|hola, buenos días\nbonsoir|buenas noches\noh|oh\nah|ah\nok|okey\nd'accord|de acuerdo\ns'il vous plaît|por favor\nc'est|es, eso es\ndeux|dos\ntrois|tres\npremier|primero\ndernier|último\n#n\nchose|cosa\ntemps|tiempo\nvie|vida\nfois|vez\nmonde|mundo; gente\njour|día\nnuit|noche\nsoir|tarde, noche\nmatin|mañana\nsemaine|semana\nmois|mes\nan|año\nannée|año\nheure|hora\nminute|minuto\nmoment|momento\nhomme|hombre\nfemme|mujer, esposa\nenfant|niño, hijo\nfille|hija; chica\nfils|hijo\ngarçon|niño, muchacho\npère|padre\nmère|madre\nfrère|hermano\nsœur|hermana\nfamille|familia\nami|amigo\namie|amiga\ngens|gente\nmonsieur|señor\nmadame|señora\nmaison|casa\nargent|dinero\ntravail|trabajo\nnom|nombre\nraison|razón\nproblème|problema\nidée|idea\nquestion|pregunta\nhistoire|historia\nplace|lugar; plaza\nendroit|lugar\nville|ciudad\npays|país\nrue|calle\nvoiture|coche, carro\nporte|puerta\ntête|cabeza\nmain|mano\nyeux|ojos\nœil|ojo\ncorps|cuerpo\ncœur|corazón\neau|agua\namour|amor\nmort|muerte; muerto\npeur|miedo\nbesoin|necesidad (avoir besoin: necesitar)\nchance|suerte\npart|parte\ncôté|lado\nfin|fin, final\nfaçon|manera\ngenre|tipo, género\ncoup|golpe\nair|aire\npoint|punto\nvérité|verdad\nécole|escuela\nbureau|oficina\ntéléphone|teléfono\ndieu|dios\nbon|bueno\nbonne|buena\nmauvais|malo\ngrand|grande, alto\npetit|pequeño, bajo\nnouveau|nuevo\nnouvelle|nueva; noticia\nvieux|viejo\njeune|joven\nbeau|bonito, guapo\nbelle|bonita, guapa\nvrai|verdadero, cierto\nsûr|seguro\nprêt|listo\npossible|posible\nimportant|importante\nv:être|ser, estar\nv:avoir|tener; haber\nv:aller|ir\nv:faire|hacer\nv:pouvoir|poder\nv:vouloir|querer\nv:savoir|saber\nv:devoir|deber, tener que\nv:venir|venir\nv:revenir|volver\nv:devenir|llegar a ser, volverse\nv:dire|decir\nv:voir|ver\nv:prendre|tomar\nv:comprendre|entender\nv:apprendre|aprender\nv:mettre|poner\nv:parler|hablar\nv:aimer|amar, gustar\nv:penser|pensar\nv:croire|creer\nv:falloir|hacer falta (il faut: hay que)\nv:passer|pasar\nv:trouver|encontrar\nv:donner|dar\nv:connaître|conocer\nv:attendre|esperar\nv:entendre|oír\nv:partir|irse, salir\nv:sortir|salir\nv:rester|quedarse\nv:arriver|llegar; pasar\nv:regarder|mirar\nv:aider|ayudar\nv:appeler|llamar\nv:chercher|buscar\nv:laisser|dejar\nv:tuer|matar\nv:jouer|jugar; tocar (música)\nv:demander|pedir, preguntar\nv:écouter|escuchar\nv:travailler|trabajar\nv:manger|comer\nv:boire|beber, tomar\nv:dormir|dormir\nv:vivre|vivir\nv:mourir|morir\nv:lire|leer\nv:écrire|escribir\nv:ouvrir|abrir\nv:fermer|cerrar\nv:acheter|comprar\nv:payer|pagar\nv:commencer|empezar\nv:finir|terminar\nv:perdre|perder\nv:gagner|ganar\nv:oublier|olvidar\nv:essayer|intentar, probar\nv:tomber|caer\nv:porter|llevar, cargar\nv:rentrer|regresar (a casa)\nv:monter|subir\nv:descendre|bajar\nv:sentir|sentir; oler\nv:tenir|sostener, tener\nv:suivre|seguir\nv:envoyer|enviar\nv:répondre|responder\nv:changer|cambiar\nv:montrer|mostrar\nv:marcher|caminar; funcionar\nv:courir|correr\nv:entrer|entrar\nv:quitter|dejar, salir de\nv:rencontrer|conocer (a alguien), encontrarse con\nv:garder|guardar, cuidar\nv:arrêter|parar, detener\nv:vendre|vender\nv:choisir|elegir\nv:raconter|contar\nv:expliquer|explicar\nv:préférer|preferir\nv:habiter|vivir (en un lugar)\nv:sembler|parecer\nv:plaire|gustar\nv:rire|reír\nv:pleurer|llorar\nv:espérer|esperar (tener esperanza)\nv:aimer mieux|preferir\nv:recevoir|recibir\nv:conduire|manejar, conducir\nv:s'asseoir|sentarse\nv:se lever|levantarse\nv:se coucher|acostarse\nv:s'appeler|llamarse\nv:excuser|disculpar\nv:importer|importar\nv:compter|contar\nv:jeter|tirar, aventar\nv:sauver|salvar\nv:inquiéter|preocupar\nv:occuper|ocupar\nv:visiter|visitar\nv:voyager|viajar\nv:nager|nadar\nv:danser|bailar\nv:chanter|cantar\nv:cuisiner|cocinar\nv:étudier|estudiar\nv:préparer|preparar\nv:utiliser|usar\nv:offrir|regalar, ofrecer\nv:servir|servir\n";
const ENIRR="be was were been being am is are\nhave had has having\ndo did done does doing\ngo went gone goes going\nget got gotten gets getting\nmake made makes making\nsay said says saying\nsee saw seen sees seeing\nknow knew known knows\ntake took taken takes taking\ncome came comes coming\ngive gave given gives giving\nfind found finds finding\nthink thought thinks thinking\ntell told tells telling\nbecome became becomes becoming\nleave left leaves leaving\nfeel felt feels feeling\nbring brought brings bringing\nbegin began begun begins beginning\nkeep kept keeps keeping\nhold held holds holding\nwrite wrote written writes writing\nstand stood stands standing\nhear heard hears hearing\nlet lets letting\nmean meant means meaning\nset sets setting\nmeet met meets meeting\nrun ran runs running\npay paid pays paying\nsit sat sits sitting\nspeak spoke spoken speaks speaking\nlie lay lain lies lying\nlead led leads leading\nread reads reading\ngrow grew grown grows growing\nlose lost loses losing\nfall fell fallen falls falling\nsend sent sends sending\nbuild built builds building\nunderstand understood understands\ndraw drew drawn draws drawing\nbreak broke broken breaks breaking\nspend spent spends spending\ncut cuts cutting\nrise rose risen rises rising\ndrive drove driven drives driving\nbuy bought buys buying\nwear wore worn wears wearing\nchoose chose chosen chooses choosing\nseek sought seeks\nthrow threw thrown throws throwing\ncatch caught catches catching\ndeal dealt deals dealing\nwin won wins winning\nforget forgot forgotten forgets forgetting\nlay laid lays laying\nsell sold sells selling\nfight fought fights fighting\neat ate eaten eats eating\nsing sang sung sings singing\nswim swam swum swims swimming\ndrink drank drunk drinks drinking\nsleep slept sleeps sleeping\nteach taught teaches teaching\nfly flew flown flies flying\nride rode ridden rides riding\nwake woke woken wakes waking\nhide hid hidden hides hiding\nshake shook shaken shakes\nsteal stole stolen steals\nforgive forgave forgiven forgives\nfreeze froze frozen freezes\nbite bit bitten bites\nblow blew blown blows\nfeed fed feeds feeding\nhang hung hangs hanging\nhit hits hitting\nhurt hurts hurting\nput puts putting\nquit quits quitting\nshut shuts shutting\nspread spreads\nbet bets betting\ncost costs costing\nlight lit lights lighting\nshoot shot shoots shooting\nshine shone shines\nstick stuck sticks\nstrike struck strikes\nswear swore sworn swears\ntear tore torn tears\nring rang rung rings ringing\nsink sank sunk sinks\nfit fits fitting\ndig dug digs digging\nbend bent bends\nlend lent lends\nbleed bled bleeds\nbreed bred breeds\nflee fled flees\ncreep crept creeps\nsweep swept sweeps\nweep wept weeps\nkneel knelt kneels\ndream dreamt dreamed dreams\nlearn learnt learned learns learning\nburn burnt burned burns\nsmell smelt smelled smells\nspell spelt spelled spells\nspill spilt spilled spills\nleap leapt leaped leaps\nundertake undertook undertaken\novercome overcame overcomes\nwithdraw withdrew withdrawn\narise arose arisen\nstore stored stores storing\nfall fell fallen\n";
function addForm(d,k,id,front){if(!k)return;const a=d.f[k]||(d.f[k]=[]);if(a.indexOf(id)>=0)return;if(front)a.unshift(id);else a.push(id)}
function addEntry(l,d,fq,mine,heads,es,rom,kind,hint){
  heads=heads.map(h=>String(h||"").trim()).filter(Boolean);if(!heads.length||!es)return;
  const bases=[];let refl="";
  for(const head of heads){let base=head;
    if(l==="fr")base=head.replace(FR_ART,"");else if(l==="en")base=head.replace(EN_ART,"");
    if(l==="fr"){const m=base.match(/^(se |s['’])(.+)$/i);if(m){refl=refl||base;base=m[2]}}
    if(!norm(l,base))base=head;bases.push([norm(l,base),norm(l,head),base])}
  const kb=bases[0][0];if(!kb)return;
  if(mine.has(kb)){const e=d.e[mine.get(kb)];if(kind==="c"&&e[2].length<3&&e[2].indexOf(es)<0)e[2].push(es);return}
  let pos="",rk=fq.get(kb)||0;
  const old=(d.f[kb]||[]).map(i=>d.e[i]).find(e=>e&&!e[6]&&norm(l,e[0])===kb);
  if(old){pos=old[1]||"";if(old[4])rk=old[4]}
  const isV=l==="fr"&&(hint==="v"||(hint==null&&!/\s/.test(kb)&&/(er|ir|re|oir)$/.test(kb)&&esInf(es)));
  if(isV)pos="verb";
  const id=d.e.push([refl||bases[0][2],pos,[es],"",rk,rom||"",kind])-1;
  for(const [k,kh] of bases){mine.set(k,id);addForm(d,k,id,true);if(kh!==k)addForm(d,kh,id,true)}
  if(refl)addForm(d,norm(l,refl),id,true);
  if(l==="fr")for(const [k] of bases){if(/\s/.test(k))continue;
    const forms=isV?frVerbForms(k):(hint==="w"?[]:frNounForms(k,esMascAdj(es)));
    for(const f of forms)addForm(d,norm(l,f),id,false);
    for(const f of [k].concat(forms))if(isVowel(f)){const pre=isV?["j","m","t","s","n","l","d","qu"]:["l","d","qu","s"];for(const p of pre)for(const ap of APO)addForm(d,norm(l,p+ap+f),id,false)}}
}
function augment(j,F){
  if(!j||typeof j!=="object")j={};if(j._gx)return j;
  const HL=typeof HARF!=="undefined"?HARF:{};
  for(const l of Object.keys(HL)){
    const d=j[l]&&j[l].f&&j[l].e?j[l]:(j[l]={f:{},e:[]});const fq=F[l]||new Map();
    for(const e of d.e)if(e&&!e[4]){const r=fq.get(norm(l,e[0]));if(r)e[4]=r}
    const mine=new Map();
    (HL[l].units||[]).forEach(u=>(u&&u.v||[]).forEach(v=>{
      if(!v||typeof v[0]!=="string"||!v[2])return;
      const head=v[0].trim();let es=String(v[2]).trim();if(!head||!es)return;
      if(l==="ar"&&stripAr(head).replace(/[\s_ـ]/g,"").length<2)return;
      if(l==="zh")es=es.replace(/\s*·\s*tono\s*\d.*$/i,"");
      addEntry(l,d,fq,mine,head.split(/\s+\/\s+/),es,(l==="ar"||l==="zh")?String(v[1]||""):"","c",null)}));
    if(l==="fr"&&FRCORE){let sec="w";for(const line of FRCORE.split("\n")){if(!line)continue;if(line==="#n"){sec=null;continue}
      let [w,g]=line.split("|");let hint=sec;if(/^v:/.test(w)){w=w.slice(2);hint="v"}else if(sec===null)hint="n";
      addEntry(l,d,fq,mine,[w],g,"","b",hint==="n"?null:hint)}
      for(const v of ["avoir","être","aller","faire","pouvoir","vouloir","savoir","devoir","dire","voir","prendre","venir"]){const id=mine.get(v);if(id==null)continue;
        for(const f of IRR[v].split(" ")){const a=d.f[norm(l,f)];if(a){const i=a.indexOf(id);if(i>0){a.splice(i,1);a.unshift(id)}}}}}
    if(l==="en"&&ENIRR)for(const line of ENIRR.split("\n")){const fs=line.trim().split(/\s+/);const ids=d.f[fs[0]];if(!ids||!ids.length)continue;
      for(const f of fs.slice(1))for(const id of ids)addForm(d,f,id,false)}
  }
  j._gx=1;return j}
GX.augment=augment;

/* el diccionario (dict/all.json) llega ya con el curso sumado */
window.fetch=function(u,o){
  const s=typeof u==="string"?u:(u&&u.url)||"";
  if(/(^|\/)dict\/all\.json(\?|$)/.test(s)&&!(o&&o._gxRaw)){
    return Promise.all([nativeFetch.apply(window,arguments).then(r=>r&&r.ok?r.json():null).catch(()=>null),freqLoad()]).then(([j,F])=>{
      j=augment(j||{},F||{});const txt=JSON.stringify(j);
      if(typeof Response==="function")return new Response(txt,{status:200,headers:{"Content-Type":"application/json"}});
      const r={ok:true,status:200,json:()=>Promise.resolve(JSON.parse(txt)),text:()=>Promise.resolve(txt)};r.clone=()=>r;return r})}
  return nativeFetch.apply(window,arguments)};

/* fuente correcta en la tarjeta del diccionario */
function fixSrc(card){try{const p=card.querySelector(".dc-src");if(!p||p.dataset.gx)return;p.dataset.gx="1";const l=typeof S!=="undefined"?S.lang:"";
  const r=window.H38&&H38.lookup?H38.lookup(l,card.dataset.w||""):null;const c=r&&r.ents&&r.ents[0]&&r.ents[0][6];
  p.textContent=!r?"":(c?"Significado: Harf":"Diccionario: Wiktionary (CC BY-SA)")+" · frecuencia: OpenSubtitles vía FrequencyWords (CC BY-SA 4.0)";
  if(!r&&l==="fr"){const n=card.querySelector(".dc-none");if(n)n.textContent="Esta palabra todavía no está en tus unidades de francés."}}catch(_){window.__hc&&__hc(_)}}
/* chino: «Ver trazos» y «Practicar» también en la tarjeta del diccionario */
function hzCard(card){try{if(typeof S==="undefined"||S.lang!=="zh"||typeof HanziWriter==="undefined")return;const w=card.dataset.w||"";
  const cs=Array.from(w).filter(c=>/[\u3400-\u9fff]/.test(c));if(!cs.length||cs.length>4)return;const b=card.querySelector(".dc-b");if(!b||card.querySelector("[data-gxhz]"))return;
  b.insertAdjacentHTML("beforeend",`<button class="btn sec" data-gxhz="anim">Ver trazos</button><button class="btn sec" data-gxhz="quiz">Practicar</button>`);
  b.insertAdjacentHTML("afterend",`<div class="gxhz" hidden></div>`)}catch(_){window.__hc&&__hc(_)}}
function hzPlay(card,mode){const box=card.querySelector(".gxhz");if(!box)return;const cs=Array.from(card.dataset.w||"").filter(c=>/[\u3400-\u9fff]/.test(c));
  box.hidden=false;const size=Math.max(70,Math.min(120,Math.floor(((box.clientWidth||300)-12*cs.length)/cs.length)));
  box.innerHTML=`<div class="gxhz-r">${cs.map((c,i)=>`<div class="gxhz-c" style="width:${size}px;height:${size}px"></div>`).join("")}</div><p class="gxhz-m">${mode==="quiz"?"Dibuja cada trazo con el dedo, en orden.":"Así se escribe, trazo por trazo."}</p>`;
  GX.hzEnsure(card.dataset.w).then(D=>{if(!D||!box.isConnected)return;const els=box.querySelectorAll(".gxhz-c");
    const run=i=>{if(i>=cs.length){if(mode==="quiz"){const m=box.querySelector(".gxhz-m");if(m)m.textContent="Completo. Lo escribiste bien.";try{sfx("combo")}catch(_){window.__hc&&__hc(_)}}return}
      if(!D[cs[i]]||!els[i])return run(i+1);
      const wr=HanziWriter.create(els[i],cs[i],{width:size,height:size,padding:5,showOutline:true,strokeAnimationSpeed:1.1,delayBetweenStrokes:180,strokeColor:"#1D1A17",radicalColor:"#C4322E",outlineColor:"#E7DED2",drawingColor:"#2F6CC4",highlightColor:"#22A06B",charDataLoader:(c,ok)=>ok(D[c]),showCharacter:mode!=="quiz"});
      if(mode==="quiz")wr.quiz({onComplete:()=>{try{sfx("ok")}catch(_){window.__hc&&__hc(_)}run(i+1)},onMistake:()=>{try{sfx("undo")}catch(_){window.__hc&&__hc(_)}}});else wr.animateCharacter({onComplete:()=>setTimeout(()=>run(i+1),250)})};
    run(0)})}
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-gxhz]");if(!b)return;e.preventDefault();e.stopPropagation();const c=b.closest(".dcard");if(c)hzPlay(c,b.dataset.gxhz)},true);
try{new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.classList&&n.classList.contains("dcard")){fixSrc(n);hzCard(n)}}).observe(document.body||document.documentElement,{childList:true})}catch(_){window.__hc&&__hc(_)}

/* ---------- trazos chinos de todo el curso ---------- */
const HX={idx:null,packs:{},last:""};
function hxIdx(){if(!HX.idx)HX.idx=nativeFetch.call(window,"hanzi/idx.json").then(r=>r&&r.ok?r.json():{}).then(j=>{const m={};for(const p in j)for(const c of Array.from(j[p]))m[c]=p;return m}).catch(()=>{HX.idx=null;return {}});return HX.idx}
function hxPack(p){if(!HX.packs[p])HX.packs[p]=nativeFetch.call(window,"hanzi/p"+p+".json").then(r=>r&&r.ok?r.json():{}).catch(()=>{delete HX.packs[p];return {}});return HX.packs[p]}
function hxNeed(D,text){const cs=Array.from(String(text||"")).filter(c=>/[㐀-鿿]/.test(c)&&!D[c]);return hxIdx().then(m=>{
  let ps=[...new Set(cs.map(c=>m[c]).filter(Boolean))];if(!text)ps=[...new Set(Object.values(m))];
  return Promise.all(ps.map(hxPack)).then(a=>{a.forEach(p=>{for(const k in p)if(!D[k])D[k]=p[k]});return D})})}
GX.hzEnsure=t=>(typeof hzLoad==="function"?hzLoad():Promise.resolve(null)).then(D=>D?hxNeed(D,t):D);
window.addEventListener("pointerdown",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-hzt]");if(b)HX.last=b.dataset.hzt||""},true);
if(typeof hzLoad==="function"){const _hl=hzLoad;hzLoad=function(){return _hl.apply(this,arguments).then(D=>{if(!D)return D;const t=HX.last;
  const cur=Array.from(String(t||"")).filter(c=>/[㐀-鿿]/.test(c));if(t&&cur.every(c=>D[c]))return D;return hxNeed(D,t)})}}

/* ---------- Créditos y licencias ---------- */
const CR=[
["Letras","Fraunces, Plus Jakarta Sans, JetBrains Mono, IBM Plex Sans Arabic y Noto Sans SC (guardadas dentro de la app)","SIL Open Font License 1.1"],
["Aprender","ts-fsrs (repaso con FSRS)","MIT"],
["Aprender","Wiktionary (diccionario al tocar)","CC BY-SA"],
["Aprender","FrequencyWords de Hermit Dave, con datos de OpenSubtitles (palabras más usadas)","CC BY-SA 4.0"],
["Aprender","complete-hsk-vocabulary (lista HSK)","MIT"],
["Aprender","pinyin-pro (pinyin de los cuentos)","MIT"],
["Escritura china","Hanzi Writer","MIT"],
["Escritura china","Make Me a Hanzi y hanzi-writer-data (trazos de los 1,187 caracteres del curso)","Arphic Public License"],
["Cuentos","African Storybook y Global Storybooks (créditos al final de cada cuento)","CC BY y CC BY-NC"],
["Voces","Supertonic 3 (Supertone)","Código MIT, modelo OpenRAIL-M"],
["Voces","MeloTTS (MyShell)","MIT"],
["Voces","Kokoro (inglés del curso y diálogos en chino)","Apache 2.0"],
["Voces","Voz de la mascota del tutor: Google Gemini (en la nube)","Términos de Google"],
["Sonidos","Ladridos, jadeo y gemidos de Moncho: grabaciones reales de aunrea, haulaway, YUXUANZHAO, ivolipa, qubodup, Filmscore, nataliabm09, AustinXYZ, esperri y schots en Freesound, reunidas en dog-sounds-app-storage (andronasef)","CC0"],
["Voces","audio-cmn, grabaciones de Chen Wang y Yue Tan (palabras en chino)","CC BY-SA"],
["Tutor","WebLLM (MLC)","Apache 2.0"],
["Tutor","Qwen2.5 (Alibaba)","Apache 2.0"],
["Tutor","Gemma 3 (Google)","Términos de uso de Gemma"],
["Diseño","Lucide (íconos)","ISC"],
["Diseño","Fluent Emoji de Microsoft (dibujos)","MIT"],
["Diseño","Twemoji (banderas)","CC BY 4.0"],
["Diseño","Kenney (mapa y efectos)","CC0"],
["Diseño","Plus Jakarta Sans, Inter y Vazirmatn (letras)","OFL"],
["Animación","GSAP","Licencia gratuita de GSAP"],
["Animación","anime.js y @formkit/auto-animate","MIT"],
["Animación","canvas-confetti","ISC"],
["Sonidos","websfx","MIT"],
["Sonidos","Blip (sonidos de los compañeros)","Apache 2.0"],
["Sonidos","ESC-50 / Freesound (maullidos)","Dominio público"]];
function credHtml(){const g={};CR.forEach(([a,b,c])=>(g[a]=g[a]||[]).push([b,c]));
  return `<p class="gxc-i">Harf usa proyectos abiertos. Gracias a quienes los hacen y los comparten.</p>`+Object.entries(g).map(([a,items])=>`<p class="sgh">${a}</p><div class="sbox gxc">${items.map(([b,c])=>`<div class="gxc-r"><span>${b}</span><small>${c}</small></div>`).join("")}</div>`).join("")+
  `<p class="sfoot">Los textos con licencia CC BY-SA se comparten con la misma licencia. Cada cuento trae sus propios créditos.</p>`}
GX.credHtml=credHtml;
if(typeof sheetHtml==="function"){const _sh=sheetHtml;sheetHtml=function(){
  if(typeof sheet!=="undefined"&&sheet==="gxcred"){const X=typeof XI!=="undefined"?XI:"×";
    return `<div class="scrim" data-act="sheetclose"></div><section class="sheet tall" role="dialog" aria-modal="true" aria-label="Créditos y licencias" tabindex="-1"><div class="grab" aria-hidden="true"></div>
    <header class="shh"><div class="grow"><h2>Créditos y licencias</h2></div><button class="ib" data-act="sheetclose" aria-label="Cerrar">${X}</button></header><div class="shb">${credHtml()}</div></section>`}
  let h=_sh.apply(this,arguments);
  if(typeof sheet!=="undefined"&&sheet==="settings"&&h&&h.indexOf('data-gx="cred"')<0){const k=h.lastIndexOf("</div></section>");
    const b=`<p class="sgh">Acerca de Harf</p><div class="sbox"><button class="gxc-b" data-gx="cred"><span>Créditos y licencias</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>`;
    if(k>=0)h=h.slice(0,k)+b+h.slice(k)}
  return h}}
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-gx="cred"]');if(!b)return;e.preventDefault();e.stopPropagation();
  try{sheet="gxcred";renderSheet();if(typeof sfx==="function")sfx("tap")}catch(_){window.__hc&&__hc(_)}},true);
})();
