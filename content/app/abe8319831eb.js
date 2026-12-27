(function(){"use strict";const GX=window.GX||(window.GX={}),nativeFetch=window.fetch;function stripAr(t){return t.replace(/[ً-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي")}function norm(l,w){return w=String(w||"").trim(),l==="tr"?w=w.replace(/I/g,"ı").replace(/İ/g,"i").toLowerCase():w=w.toLowerCase(),l==="ar"&&(w=stripAr(w)),w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,"")}const APO=["'","’"];let FREQ=null;function freqLoad(){return FREQ||(FREQ=nativeFetch.call(window,"dict/freq.json").then(r=>r&&r.ok?r.json():{}).then(j=>{const o={};for(const l in j){const m=new Map;String(j[l]).split(`
`).forEach((w,i)=>{const k=norm(l,w);k&&!m.has(k)&&m.set(k,i+1)}),o[l]=m}return o}).catch(()=>(FREQ=null,{}))),FREQ}const IRR={être:"suis es est sommes êtes sont étais était étions étiez étaient été serai seras sera serons serez seront serais serait serions seriez seraient sois soit soyons soyez soient fus fut furent étant",avoir:"ai as a avons avez ont avais avait avions aviez avaient eu eue eus eues aurai auras aura aurons aurez auront aurais aurait aurions auriez auraient aie aies ait ayons ayez aient eut eurent ayant",aller:"vais vas va allons allez vont allais allait allions alliez allaient allé allée allés allées irai iras ira irons irez iront irais irait irions iriez iraient aille ailles aillent allant",faire:"fais fait faisons faites font faisais faisait faisions faisiez faisaient faite faits ferai feras fera ferons ferez feront ferais ferait ferions feriez feraient fasse fasses fassions fassiez fassent fit firent faisant",pouvoir:"peux peut pouvons pouvez peuvent pouvais pouvait pouvions pouviez pouvaient pu pourrai pourras pourra pourrons pourrez pourront pourrais pourrait pourrions pourriez pourraient puisse puisses puissions puissiez puissent put pouvant",vouloir:"veux veut voulons voulez veulent voulais voulait voulions vouliez voulaient voulu voudrai voudras voudra voudrons voudrez voudront voudrais voudrait voudrions voudriez voudraient veuille veuilles veuillez veuillent voulant",savoir:"sais sait savons savez savent savais savait savions saviez savaient su sue saurai sauras saura saurons saurez sauront saurais saurait saurions sauriez sauraient sache saches sachions sachiez sachent sachant",devoir:"dois doit devons devez doivent devais devait devions deviez devaient dû due dus dues devrai devras devra devrons devrez devront devrais devrait devrions devriez devraient doive doives",venir:"viens vient venons venez viennent venais venait venions veniez venaient venu venue venus venues viendrai viendras viendra viendrons viendrez viendront viendrais viendrait viendrions viendriez viendraient vienne viennes vint venant",tenir:"tiens tient tenons tenez tiennent tenais tenait tenions teniez tenaient tenu tenue tenus tenues tiendrai tiendras tiendra tiendrons tiendrez tiendront tiendrais tiendrait tienne tiennes tenant",prendre:"prends prend prenons prenez prennent prenais prenait prenions preniez prenaient pris prise prises prendrai prendras prendra prendrons prendrez prendront prendrais prendrait prendrions prendriez prendraient prenne prennes prit prenant",dire:"dis dit disons dites disent disais disait disions disiez disaient dite dits dirai diras dira dirons direz diront dirais dirait dirions diriez diraient dise dises disant",voir:"vois voit voyons voyez voient voyais voyait voyions voyiez voyaient vu vue vus vues verrai verras verra verrons verrez verront verrais verrait verrions verriez verraient voie voies vit voyant",mettre:"mets met mettons mettez mettent mettais mettait mettions mettiez mettaient mis mise mises mettrai mettras mettra mettrons mettrez mettront mettrais mettrait mette mettes mettant",lire:"lis lit lisons lisez lisent lisais lisait lisions lisiez lisaient lu lue lus lues lirai liras lira lirons lirez liront lirais lirait lise lises lisant",écrire:"écris écrit écrivons écrivez écrivent écrivais écrivait écrivions écriviez écrivaient écrite écrits écrites écrirai écriras écrira écrirons écrirez écriront écrirais écrirait écrive écrives écrivant",boire:"bois boit buvons buvez boivent buvais buvait buvions buviez buvaient bu bue boirai boiras boira boirons boirez boiront boirais boirait boive buvant",connaître:"connais connaît connait connaissons connaissez connaissent connaissais connaissait connaissions connaissiez connaissaient connu connue connus connues connaîtrai connaîtra connaîtrais connaîtrait connaisse connaissant",partir:"pars part partons partez partent partais partait partions partiez partaient parti partie partis parties partirai partiras partira partirons partirez partiront partirais partirait parte partant",sortir:"sors sort sortons sortez sortent sortais sortait sorti sortie sortis sorties sortirai sortira sortirais sortirait sorte sortant",dormir:"dors dort dormons dormez dorment dormais dormait dormi dormirai dormira dormirais dormirait dorme dormant",sentir:"sens sent sentons sentez sentent sentais sentait senti sentie sentirai sentira sentirais sentirait sente sentant",servir:"sers sert servons servez servent servais servait servi servie servirai servira servirais serve servant",vivre:"vis vit vivons vivez vivent vivais vivait vécu vécue vivrai vivra vivrais vivrait vive vivant",suivre:"suis suit suivons suivez suivent suivais suivait suivi suivie suivrai suivra suivrais suivrait suive suivant",croire:"crois croit croyons croyez croient croyais croyait cru crue croirai croira croirais croirait croie croyant",ouvrir:"ouvre ouvres ouvrons ouvrez ouvrent ouvrais ouvrait ouvert ouverte ouverts ouvertes ouvrirai ouvrira ouvrirais ouvrirait ouvrant",offrir:"offre offres offrons offrez offrent offrais offrait offert offerte offrirai offrira offrirais offrirait offrant",recevoir:"reçois reçoit recevons recevez reçoivent recevais recevait reçu reçue reçus recevrai recevra recevrais recevrait reçoive recevant",falloir:"faut fallait fallu faudra faudrait faille",pleuvoir:"pleut pleuvait plu pleuvra pleuvrait",courir:"cours court courons courez courent courais courait couru courrai courra courrais courrait coure courant",mourir:"meurs meurt mourons mourez meurent mourais mourait mort morte mourrai mourra mourrais meure mourant",naître:"nais naît naissons naissez naissent naissais naissait né née nés nées naîtrai naîtra naisse naissant",envoyer:"envoie envoies envoyons envoyez envoient envoyais envoyait envoyé envoyée envoyés enverrai enverras enverra enverrons enverrez enverront enverrais enverrait envoyant",conduire:"conduis conduit conduisons conduisez conduisent conduisais conduisait conduite conduirai conduira conduirais conduise conduisant",plaire:"plais plaît plait plaisons plaisez plaisent plaisait plu plaira plairait plaise",rire:"ris rit rions riez rient riais riait ri rirai rira rirais rie riant",craindre:"crains craint craignons craignez craignent craignais craignait crainte craindrai craindra craindrais craigne craignant",peindre:"peins peint peignons peignez peignent peignais peignait peinte peindrai peindra peindrais peigne peignant","s'asseoir":"assieds assied asseyons asseyez asseyent assis assise assiérai assiéra assiérais asseyais asseyait asseye",asseoir:"assieds assied asseyons asseyez asseyent assis assise assiérai assiéra assiérais asseyais asseyait asseye"},PREF=["ap","com","sur","re","ré","dé","de","pré","sou","con","ob","main","en","per","pro","ad","inter","contre","par","dis","ad","r","trans","ac","dé"];function irrFor(v){if(IRR[v])return IRR[v];for(const k of Object.keys(IRR))if(v.length>k.length&&v.endsWith(k)){const p=v.slice(0,-k.length);if(PREF.includes(p))return IRR[k].split(" ").map(f=>p+f).join(" ")}return null}function frVerbForms(v){const irr=irrFor(v);if(irr)return irr.split(" ");const out=[];if(v.endsWith("er")){let st=v.slice(0,-2);if(["e","es","ons","ez","ent","é","ée","és","ées","ais","ait","ions","iez","aient","erai","eras","era","erons","erez","eront","erais","erait","erions","eriez","eraient","a","âmes","èrent","ant"].forEach(e=>out.push(st+e)),st.endsWith("g")&&["eons","eais","eait","eaient","eant","ea"].forEach(e=>out.push(st+e)),st.endsWith("c")){const s2=st.slice(0,-1)+"ç";["ons","ais","ait","aient","ant","a"].forEach(e=>out.push(s2+e))}if(st.endsWith("y")){const s2=st.slice(0,-1)+"i";["e","es","ent","erai","eras","era","erons","erez","eront","erais","erait"].forEach(e=>out.push(s2+e))}const m=st.match(/^(.*)([eé])([^aeiouéèêy]+)$/);if(m){const s2=m[1]+"è"+m[3];["e","es","ent","erai","eras","era","erons","erez","eront","erais","erait"].forEach(e=>out.push(s2+e))}if(/(el|et)$/.test(st)){const s2=st+st.slice(-1);["e","es","ent","erai","era","erais","erait"].forEach(e=>out.push(s2+e))}}else if(v.endsWith("ir")){const st=v.slice(0,-2);["is","it","issons","issez","issent","i","ie","is","ies","issais","issait","issions","issiez","issaient","irai","iras","ira","irons","irez","iront","irais","irait","irions","iriez","iraient","isse","isses","issant"].forEach(e=>out.push(st+e))}else if(v.endsWith("re")){const st=v.slice(0,-2);["s","","ons","ez","ent","u","ue","us","ues","ais","ait","ions","iez","aient","rai","ras","ra","rons","rez","ront","rais","rait","rions","riez","raient","e","es","ant","it"].forEach(e=>out.push(st+e))}return out.filter(Boolean)}function frNounForms(w,fem){const o=[];if(/[sxz]$/.test(w)||o.push(w+"s"),/al$/.test(w)&&o.push(w.slice(0,-2)+"aux"),/ail$/.test(w)&&o.push(w.slice(0,-3)+"aux"),/(eau|au|eu)$/.test(w)&&o.push(w+"x"),fem){const f=[];/eux$/.test(w)?f.push(w.slice(0,-1)+"se"):/if$/.test(w)?f.push(w.slice(0,-1)+"ve"):/er$/.test(w)?f.push(w.slice(0,-2)+"ère"):/(el|en|on|et)$/.test(w)?f.push(w+w.slice(-1)+"e"):/eur$/.test(w)?f.push(w.slice(0,-1)+"se",w.slice(0,-3)+"rice"):/e$/.test(w)||f.push(w+"e"),f.forEach(x=>{o.push(x,x+"s")})}return o}const FR_ART=/^(le|la|les|un|une|des|du|de la|de l['’]|l['’])\s*/i,EN_ART=/^(to|the|a|an)\s+/i,isVowel=c=>/^[aeiouyhàâäéèêëîïôöùûüœæ]/i.test(c),firstW=g=>String(g||"").trim().split(/[\s,;/(]/)[0]||"",esInf=g=>/(ar|er|ir|ír)(se)?$/i.test(firstW(g)),esMascAdj=g=>/(o|or|ón|án|és|ol)$/i.test(firstW(g)),FRCORE=`de|de
je|yo
pas|no (con ne)
le|el; lo
la|la; ella
les|los, las
un|un, uno
une|una
des|unos, unas; de los
du|del; algo de
que|que; qué
qui|quien, que; ¿quién?
quoi|qué
vous|usted, ustedes; ustedes (vosotros)
tu|tú
il|él
elle|ella
on|uno, se; nosotros (informal)
nous|nosotros
ils|ellos
elles|ellas
me|me
te|te
se|se
moi|yo, a mí
toi|tú, a ti
lui|él, le
eux|ellos
leur|su; les
ce|este, esto; eso
cette|esta
cet|este
ces|estos, estas
ça|eso
cela|eso
ceci|esto
celui|el que, aquel
mon|mi
ma|mi
mes|mis
ton|tu
ta|tu
tes|tus
son|su
sa|su
ses|sus
notre|nuestro, nuestra
nos|nuestros, nuestras
votre|su (de usted), vuestro
vos|sus (de ustedes), vuestros
et|y
ou|o
mais|pero
donc|entonces, así que
car|porque, pues
ni|ni
si|si; tan; sí (al contradecir)
comme|como
quand|cuando; ¿cuándo?
parce que|porque
à|a, en
en|en; de eso
dans|en, dentro de
sur|sobre, en
sous|bajo, debajo de
avec|con
sans|sin
pour|para, por
par|por
chez|en casa de
vers|hacia
entre|entre
contre|contra
pendant|durante
depuis|desde, desde hace
avant|antes
après|después
devant|delante de
derrière|detrás de
près|cerca
loin|lejos
ne|no (va con pas)
non|no
oui|sí
y|ahí, allí; en eso
bien|bien
mal|mal
très|muy
trop|demasiado
plus|más; ya no (con ne)
moins|menos
peu|poco
beaucoup|mucho
assez|bastante, suficiente
aussi|también
encore|todavía, otra vez
déjà|ya
toujours|siempre; todavía
jamais|nunca
souvent|seguido, a menudo
parfois|a veces
maintenant|ahora
aujourd'hui|hoy
demain|mañana
hier|ayer
ici|aquí
là|ahí, allí
là-bas|allá
alors|entonces
puis|luego
enfin|por fin
vite|rápido
ensemble|juntos
seulement|solamente
juste|justo; solo
vraiment|de verdad, realmente
peut-être|quizás, tal vez
tellement|tan, tanto
plutôt|más bien
tout|todo
tous|todos
toute|toda
toutes|todas
rien|nada
personne|nadie; persona
quelque|algún, alguna
quelqu'un|alguien
quelque chose|algo
chaque|cada
aucun|ningún, ninguno
autre|otro
même|mismo; incluso
seul|solo
pourquoi|¿por qué?
où|dónde, ¿dónde?
comment|cómo, ¿cómo?
combien|cuánto, ¿cuánto?
quel|qué, cuál
quelle|qué, cuál
voici|aquí está
voilà|ahí está; listo
merci|gracias
pardon|perdón
désolé|lo siento, apenado
salut|hola, adiós (informal)
bonjour|hola, buenos días
bonsoir|buenas noches
oh|oh
ah|ah
ok|okey
d'accord|de acuerdo
s'il vous plaît|por favor
c'est|es, eso es
deux|dos
trois|tres
premier|primero
dernier|último
#n
chose|cosa
temps|tiempo
vie|vida
fois|vez
monde|mundo; gente
jour|día
nuit|noche
soir|tarde, noche
matin|mañana
semaine|semana
mois|mes
an|año
année|año
heure|hora
minute|minuto
moment|momento
homme|hombre
femme|mujer, esposa
enfant|niño, hijo
fille|hija; chica
fils|hijo
garçon|niño, muchacho
père|padre
mère|madre
frère|hermano
sœur|hermana
famille|familia
ami|amigo
amie|amiga
gens|gente
monsieur|señor
madame|señora
maison|casa
argent|dinero
travail|trabajo
nom|nombre
raison|razón
problème|problema
idée|idea
question|pregunta
histoire|historia
place|lugar; plaza
endroit|lugar
ville|ciudad
pays|país
rue|calle
voiture|coche, carro
porte|puerta
tête|cabeza
main|mano
yeux|ojos
œil|ojo
corps|cuerpo
cœur|corazón
eau|agua
amour|amor
mort|muerte; muerto
peur|miedo
besoin|necesidad (avoir besoin: necesitar)
chance|suerte
part|parte
côté|lado
fin|fin, final
façon|manera
genre|tipo, género
coup|golpe
air|aire
point|punto
vérité|verdad
école|escuela
bureau|oficina
téléphone|teléfono
dieu|dios
bon|bueno
bonne|buena
mauvais|malo
grand|grande, alto
petit|pequeño, bajo
nouveau|nuevo
nouvelle|nueva; noticia
vieux|viejo
jeune|joven
beau|bonito, guapo
belle|bonita, guapa
vrai|verdadero, cierto
sûr|seguro
prêt|listo
possible|posible
important|importante
v:être|ser, estar
v:avoir|tener; haber
v:aller|ir
v:faire|hacer
v:pouvoir|poder
v:vouloir|querer
v:savoir|saber
v:devoir|deber, tener que
v:venir|venir
v:revenir|volver
v:devenir|llegar a ser, volverse
v:dire|decir
v:voir|ver
v:prendre|tomar
v:comprendre|entender
v:apprendre|aprender
v:mettre|poner
v:parler|hablar
v:aimer|amar, gustar
v:penser|pensar
v:croire|creer
v:falloir|hacer falta (il faut: hay que)
v:passer|pasar
v:trouver|encontrar
v:donner|dar
v:connaître|conocer
v:attendre|esperar
v:entendre|oír
v:partir|irse, salir
v:sortir|salir
v:rester|quedarse
v:arriver|llegar; pasar
v:regarder|mirar
v:aider|ayudar
v:appeler|llamar
v:chercher|buscar
v:laisser|dejar
v:tuer|matar
v:jouer|jugar; tocar (música)
v:demander|pedir, preguntar
v:écouter|escuchar
v:travailler|trabajar
v:manger|comer
v:boire|beber, tomar
v:dormir|dormir
v:vivre|vivir
v:mourir|morir
v:lire|leer
v:écrire|escribir
v:ouvrir|abrir
v:fermer|cerrar
v:acheter|comprar
v:payer|pagar
v:commencer|empezar
v:finir|terminar
v:perdre|perder
v:gagner|ganar
v:oublier|olvidar
v:essayer|intentar, probar
v:tomber|caer
v:porter|llevar, cargar
v:rentrer|regresar (a casa)
v:monter|subir
v:descendre|bajar
v:sentir|sentir; oler
v:tenir|sostener, tener
v:suivre|seguir
v:envoyer|enviar
v:répondre|responder
v:changer|cambiar
v:montrer|mostrar
v:marcher|caminar; funcionar
v:courir|correr
v:entrer|entrar
v:quitter|dejar, salir de
v:rencontrer|conocer (a alguien), encontrarse con
v:garder|guardar, cuidar
v:arrêter|parar, detener
v:vendre|vender
v:choisir|elegir
v:raconter|contar
v:expliquer|explicar
v:préférer|preferir
v:habiter|vivir (en un lugar)
v:sembler|parecer
v:plaire|gustar
v:rire|reír
v:pleurer|llorar
v:espérer|esperar (tener esperanza)
v:aimer mieux|preferir
v:recevoir|recibir
v:conduire|manejar, conducir
v:s'asseoir|sentarse
v:se lever|levantarse
v:se coucher|acostarse
v:s'appeler|llamarse
v:excuser|disculpar
v:importer|importar
v:compter|contar
v:jeter|tirar, aventar
v:sauver|salvar
v:inquiéter|preocupar
v:occuper|ocupar
v:visiter|visitar
v:voyager|viajar
v:nager|nadar
v:danser|bailar
v:chanter|cantar
v:cuisiner|cocinar
v:étudier|estudiar
v:préparer|preparar
v:utiliser|usar
v:offrir|regalar, ofrecer
v:servir|servir
`,ENIRR=`be was were been being am is are
have had has having
do did done does doing
go went gone goes going
get got gotten gets getting
make made makes making
say said says saying
see saw seen sees seeing
know knew known knows
take took taken takes taking
come came comes coming
give gave given gives giving
find found finds finding
think thought thinks thinking
tell told tells telling
become became becomes becoming
leave left leaves leaving
feel felt feels feeling
bring brought brings bringing
begin began begun begins beginning
keep kept keeps keeping
hold held holds holding
write wrote written writes writing
stand stood stands standing
hear heard hears hearing
let lets letting
mean meant means meaning
set sets setting
meet met meets meeting
run ran runs running
pay paid pays paying
sit sat sits sitting
speak spoke spoken speaks speaking
lie lay lain lies lying
lead led leads leading
read reads reading
grow grew grown grows growing
lose lost loses losing
fall fell fallen falls falling
send sent sends sending
build built builds building
understand understood understands
draw drew drawn draws drawing
break broke broken breaks breaking
spend spent spends spending
cut cuts cutting
rise rose risen rises rising
drive drove driven drives driving
buy bought buys buying
wear wore worn wears wearing
choose chose chosen chooses choosing
seek sought seeks
throw threw thrown throws throwing
catch caught catches catching
deal dealt deals dealing
win won wins winning
forget forgot forgotten forgets forgetting
lay laid lays laying
sell sold sells selling
fight fought fights fighting
eat ate eaten eats eating
sing sang sung sings singing
swim swam swum swims swimming
drink drank drunk drinks drinking
sleep slept sleeps sleeping
teach taught teaches teaching
fly flew flown flies flying
ride rode ridden rides riding
wake woke woken wakes waking
hide hid hidden hides hiding
shake shook shaken shakes
steal stole stolen steals
forgive forgave forgiven forgives
freeze froze frozen freezes
bite bit bitten bites
blow blew blown blows
feed fed feeds feeding
hang hung hangs hanging
hit hits hitting
hurt hurts hurting
put puts putting
quit quits quitting
shut shuts shutting
spread spreads
bet bets betting
cost costs costing
light lit lights lighting
shoot shot shoots shooting
shine shone shines
stick stuck sticks
strike struck strikes
swear swore sworn swears
tear tore torn tears
ring rang rung rings ringing
sink sank sunk sinks
fit fits fitting
dig dug digs digging
bend bent bends
lend lent lends
bleed bled bleeds
breed bred breeds
flee fled flees
creep crept creeps
sweep swept sweeps
weep wept weeps
kneel knelt kneels
dream dreamt dreamed dreams
learn learnt learned learns learning
burn burnt burned burns
smell smelt smelled smells
spell spelt spelled spells
spill spilt spilled spills
leap leapt leaped leaps
undertake undertook undertaken
overcome overcame overcomes
withdraw withdrew withdrawn
arise arose arisen
store stored stores storing
fall fell fallen
`;function addForm(d,k,id,front){if(!k)return;const a=d.f[k]||(d.f[k]=[]);a.indexOf(id)>=0||(front?a.unshift(id):a.push(id))}function addEntry(l,d,fq,mine,heads,es,rom,kind,hint){if(heads=heads.map(h=>String(h||"").trim()).filter(Boolean),!heads.length||!es)return;const bases=[];let refl="";for(const head of heads){let base=head;if(l==="fr"?base=head.replace(FR_ART,""):l==="en"&&(base=head.replace(EN_ART,"")),l==="fr"){const m=base.match(/^(se |s['’])(.+)$/i);m&&(refl=refl||base,base=m[2])}norm(l,base)||(base=head),bases.push([norm(l,base),norm(l,head),base])}const kb=bases[0][0];if(!kb)return;if(mine.has(kb)){const e=d.e[mine.get(kb)];kind==="c"&&e[2].length<3&&e[2].indexOf(es)<0&&e[2].push(es);return}let pos="",rk=fq.get(kb)||0;const old=(d.f[kb]||[]).map(i=>d.e[i]).find(e=>e&&!e[6]&&norm(l,e[0])===kb);old&&(pos=old[1]||"",old[4]&&(rk=old[4]));const isV=l==="fr"&&(hint==="v"||hint==null&&!/\s/.test(kb)&&/(er|ir|re|oir)$/.test(kb)&&esInf(es));isV&&(pos="verb");const id=d.e.push([refl||bases[0][2],pos,[es],"",rk,rom||"",kind])-1;for(const[k,kh]of bases)mine.set(k,id),addForm(d,k,id,!0),kh!==k&&addForm(d,kh,id,!0);if(refl&&addForm(d,norm(l,refl),id,!0),l==="fr")for(const[k]of bases){if(/\s/.test(k))continue;const forms=isV?frVerbForms(k):hint==="w"?[]:frNounForms(k,esMascAdj(es));for(const f of forms)addForm(d,norm(l,f),id,!1);for(const f of[k].concat(forms))if(isVowel(f)){const pre=isV?["j","m","t","s","n","l","d","qu"]:["l","d","qu","s"];for(const p of pre)for(const ap of APO)addForm(d,norm(l,p+ap+f),id,!1)}}}function augment(j,F){if((!j||typeof j!="object")&&(j={}),j._gx)return j;const HL=typeof HARF<"u"?HARF:{};for(const l of Object.keys(HL)){const d=j[l]&&j[l].f&&j[l].e?j[l]:j[l]={f:{},e:[]},fq=F[l]||new Map;for(const e of d.e)if(e&&!e[4]){const r=fq.get(norm(l,e[0]));r&&(e[4]=r)}const mine=new Map;if((HL[l].units||[]).forEach(u=>(u&&u.v||[]).forEach(v=>{if(!v||typeof v[0]!="string"||!v[2])return;const head=v[0].trim();let es=String(v[2]).trim();!head||!es||l==="ar"&&stripAr(head).replace(/[\s_ـ]/g,"").length<2||(l==="zh"&&(es=es.replace(/\s*·\s*tono\s*\d.*$/i,"")),addEntry(l,d,fq,mine,head.split(/\s+\/\s+/),es,l==="ar"||l==="zh"?String(v[1]||""):"","c",null))})),l==="fr"&&FRCORE){let sec="w";for(const line of FRCORE.split(`
`)){if(!line)continue;if(line==="#n"){sec=null;continue}let[w,g]=line.split("|"),hint=sec;/^v:/.test(w)?(w=w.slice(2),hint="v"):sec===null&&(hint="n"),addEntry(l,d,fq,mine,[w],g,"","b",hint==="n"?null:hint)}for(const v of["avoir","être","aller","faire","pouvoir","vouloir","savoir","devoir","dire","voir","prendre","venir"]){const id=mine.get(v);if(id!=null)for(const f of IRR[v].split(" ")){const a=d.f[norm(l,f)];if(a){const i=a.indexOf(id);i>0&&(a.splice(i,1),a.unshift(id))}}}}if(l==="en"&&ENIRR)for(const line of ENIRR.split(`
`)){const fs=line.trim().split(/\s+/),ids=d.f[fs[0]];if(!(!ids||!ids.length))for(const f of fs.slice(1))for(const id of ids)addForm(d,f,id,!1)}}return j._gx=1,j}GX.augment=augment,window.fetch=function(u,o){const s=typeof u=="string"?u:u&&u.url||"";return/(^|\/)dict\/all\.json(\?|$)/.test(s)&&!(o&&o._gxRaw)?Promise.all([nativeFetch.apply(window,arguments).then(r=>r&&r.ok?r.json():null).catch(()=>null),freqLoad()]).then(([j,F])=>{j=augment(j||{},F||{});const txt=JSON.stringify(j);if(typeof Response=="function")return new Response(txt,{status:200,headers:{"Content-Type":"application/json"}});const r={ok:!0,status:200,json:()=>Promise.resolve(JSON.parse(txt)),text:()=>Promise.resolve(txt)};return r.clone=()=>r,r}):nativeFetch.apply(window,arguments)};function fixSrc(card){try{const p=card.querySelector(".dc-src");if(!p||p.dataset.gx)return;p.dataset.gx="1";const l=typeof S<"u"?S.lang:"",r=window.H38&&H38.lookup?H38.lookup(l,card.dataset.w||""):null,c=r&&r.ents&&r.ents[0]&&r.ents[0][6];if(p.textContent=r?(c?"Significado: Harf":"Diccionario: Wiktionary (CC BY-SA)")+" · frecuencia: OpenSubtitles vía FrequencyWords (CC BY-SA 4.0)":"",!r&&l==="fr"){const n=card.querySelector(".dc-none");n&&(n.textContent="Esta palabra todavía no está en tus unidades de francés.")}}catch(_){window.__hc&&__hc(_)}}function hzCard(card){try{if(typeof S>"u"||S.lang!=="zh"||typeof HanziWriter>"u")return;const w=card.dataset.w||"",cs=Array.from(w).filter(c=>/[\u3400-\u9fff]/.test(c));if(!cs.length||cs.length>4)return;const b=card.querySelector(".dc-b");if(!b||card.querySelector("[data-gxhz]"))return;b.insertAdjacentHTML("beforeend",'<button class="btn sec" data-gxhz="anim">Ver trazos</button><button class="btn sec" data-gxhz="quiz">Practicar</button>'),b.insertAdjacentHTML("afterend",'<div class="gxhz" hidden></div>')}catch(_){window.__hc&&__hc(_)}}function hzPlay(card,mode){const box=card.querySelector(".gxhz");if(!box)return;const cs=Array.from(card.dataset.w||"").filter(c=>/[\u3400-\u9fff]/.test(c));box.hidden=!1;const size=Math.max(70,Math.min(120,Math.floor(((box.clientWidth||300)-12*cs.length)/cs.length)));box.innerHTML=`<div class="gxhz-r">${cs.map((c,i)=>`<div class="gxhz-c" style="width:${size}px;height:${size}px"></div>`).join("")}</div><p class="gxhz-m">${mode==="quiz"?"Dibuja cada trazo con el dedo, en orden.":"Así se escribe, trazo por trazo."}</p>`,GX.hzEnsure(card.dataset.w).then(D=>{if(!D||!box.isConnected)return;const els=box.querySelectorAll(".gxhz-c"),run=i=>{if(i>=cs.length){if(mode==="quiz"){const m=box.querySelector(".gxhz-m");m&&(m.textContent="Completo. Lo escribiste bien.");try{sfx("combo")}catch(_){window.__hc&&__hc(_)}}return}if(!D[cs[i]]||!els[i])return run(i+1);const wr=HanziWriter.create(els[i],cs[i],{width:size,height:size,padding:5,showOutline:!0,strokeAnimationSpeed:1.1,delayBetweenStrokes:180,strokeColor:"#1D1A17",radicalColor:"#C4322E",outlineColor:"#E7DED2",drawingColor:"#2F6CC4",highlightColor:"#22A06B",charDataLoader:(c,ok)=>ok(D[c]),showCharacter:mode!=="quiz"});mode==="quiz"?wr.quiz({onComplete:()=>{try{sfx("ok")}catch(_){window.__hc&&__hc(_)}run(i+1)},onMistake:()=>{try{sfx("undo")}catch(_){window.__hc&&__hc(_)}}}):wr.animateCharacter({onComplete:()=>setTimeout(()=>run(i+1),250)})};run(0)})}document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-gxhz]");if(!b)return;e.preventDefault(),e.stopPropagation();const c=b.closest(".dcard");c&&hzPlay(c,b.dataset.gxhz)},!0);try{new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)n.nodeType===1&&n.classList&&n.classList.contains("dcard")&&(fixSrc(n),hzCard(n))}).observe(document.body||document.documentElement,{childList:!0})}catch(_){window.__hc&&__hc(_)}const HX={idx:null,packs:{},last:""};function hxIdx(){return HX.idx||(HX.idx=nativeFetch.call(window,"hanzi/idx.json").then(r=>r&&r.ok?r.json():{}).then(j=>{const m={};for(const p in j)for(const c of Array.from(j[p]))m[c]=p;return m}).catch(()=>(HX.idx=null,{}))),HX.idx}function hxPack(p){return HX.packs[p]||(HX.packs[p]=nativeFetch.call(window,"hanzi/p"+p+".json").then(r=>r&&r.ok?r.json():{}).catch(()=>(delete HX.packs[p],{}))),HX.packs[p]}function hxNeed(D,text){const cs=Array.from(String(text||"")).filter(c=>/[㐀-鿿]/.test(c)&&!D[c]);return hxIdx().then(m=>{let ps=[...new Set(cs.map(c=>m[c]).filter(Boolean))];return text||(ps=[...new Set(Object.values(m))]),Promise.all(ps.map(hxPack)).then(a=>(a.forEach(p=>{for(const k in p)D[k]||(D[k]=p[k])}),D))})}if(GX.hzEnsure=t=>(typeof hzLoad=="function"?hzLoad():Promise.resolve(null)).then(D=>D&&hxNeed(D,t)),window.addEventListener("pointerdown",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-hzt]");b&&(HX.last=b.dataset.hzt||"")},!0),typeof hzLoad=="function"){const _hl=hzLoad;hzLoad=function(){return _hl.apply(this,arguments).then(D=>{if(!D)return D;const t=HX.last,cur=Array.from(String(t||"")).filter(c=>/[㐀-鿿]/.test(c));return t&&cur.every(c=>D[c])?D:hxNeed(D,t)})}}const CR=[["Letras","Fraunces, Plus Jakarta Sans, JetBrains Mono, IBM Plex Sans Arabic y Noto Sans SC (guardadas dentro de la app)","SIL Open Font License 1.1"],["Aprender","ts-fsrs (repaso con FSRS)","MIT"],["Aprender","Wiktionary (diccionario al tocar)","CC BY-SA"],["Aprender","Sonidos del Café de Estambul: game-sound-effects, @fastmotion/sfx y media-cut-workbench","CC0"],["Aprender","Zemberek NLP de Ahmet A. Akın y colaboradores, con zemberek-python de Loodos (partes de las palabras turcas)","Apache 2.0"],["Aprender","FrequencyWords de Hermit Dave, con datos de OpenSubtitles (palabras más usadas)","CC BY-SA 4.0"],["Aprender","complete-hsk-vocabulary (lista HSK)","MIT"],["Aprender","pinyin-pro (pinyin de los cuentos)","MIT"],["Escritura china","Hanzi Writer","MIT"],["Escritura china","Make Me a Hanzi y hanzi-writer-data (trazos de los 1,187 caracteres del curso)","Arphic Public License"],["Cuentos","African Storybook y Global Storybooks (créditos al final de cada cuento)","CC BY y CC BY-NC"],["Voces","Supertonic 3 (Supertone)","Código MIT, modelo OpenRAIL-M"],["Voces","MeloTTS (MyShell)","MIT"],["Voces","Kokoro (inglés del curso y diálogos en chino)","Apache 2.0"],["Voz en español de De oído","Piper, voz es_MX claude (HirCoir)","Apache 2.0"],["Voces","Voz de la mascota del tutor: Google Gemini (en la nube)","Términos de Google"],["Sonidos","Ladridos, jadeo y gemidos de Moncho: grabaciones reales de aunrea, haulaway, YUXUANZHAO, ivolipa, qubodup, Filmscore, nataliabm09, AustinXYZ, esperri y schots en Freesound, reunidas en dog-sounds-app-storage (andronasef)","CC0"],["Voces","audio-cmn, grabaciones de Chen Wang y Yue Tan (palabras en chino)","CC BY-SA"],["Tutor","WebLLM (MLC)","Apache 2.0"],["Tutor","Qwen2.5 (Alibaba)","Apache 2.0"],["Tutor","Gemma 3 (Google)","Términos de uso de Gemma"],["Diseño","Lucide (íconos)","ISC"],["Diseño","Fluent Emoji de Microsoft (dibujos)","MIT"],["Diseño","Twemoji (banderas)","CC BY 4.0"],["Diseño","Kenney (mapa y efectos)","CC0"],["Diseño","Plus Jakarta Sans, Inter y Vazirmatn (letras)","OFL"],["Animación","GSAP","Licencia gratuita de GSAP"],["Animación","anime.js y @formkit/auto-animate","MIT"],["Animación","canvas-confetti","ISC"],["Sonidos","Blip (sonidos de los compañeros)","Apache 2.0"],["Sonidos","ESC-50 / Freesound (maullidos)","Dominio público"]];function credHtml(){const g={};return CR.forEach(([a,b,c])=>(g[a]=g[a]||[]).push([b,c])),'<p class="gxc-i">Harf usa proyectos abiertos. Gracias a quienes los hacen y los comparten.</p>'+Object.entries(g).map(([a,items])=>`<p class="sgh">${a}</p><div class="sbox gxc">${items.map(([b,c])=>`<div class="gxc-r"><span>${b}</span><small>${c}</small></div>`).join("")}</div>`).join("")+'<p class="sfoot">Los textos con licencia CC BY-SA se comparten con la misma licencia. Cada cuento trae sus propios créditos.</p>'}if(GX.credHtml=credHtml,typeof sheetHtml=="function"){const _sh=sheetHtml;sheetHtml=function(){if(typeof sheet<"u"&&sheet==="gxcred")return`<div class="scrim" data-act="sheetclose"></div><section class="sheet tall" role="dialog" aria-modal="true" aria-label="Créditos y licencias" tabindex="-1"><div class="grab" aria-hidden="true"></div>
    <header class="shh"><div class="grow"><h2>Créditos y licencias</h2></div><button class="ib" data-act="sheetclose" aria-label="Cerrar">${typeof XI<"u"?XI:"×"}</button></header><div class="shb">${credHtml()}</div></section>`;let h=_sh.apply(this,arguments);if(typeof sheet<"u"&&sheet==="settings"&&h&&h.indexOf('data-gx="cred"')<0){const k=h.lastIndexOf("</div></section>");k>=0&&(h=h.slice(0,k)+'<p class="sgh">Acerca de Harf</p><div class="sbox"><button class="gxc-b" data-gx="cred"><span>Créditos y licencias</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>'+h.slice(k))}return h}}document.addEventListener("click",e=>{if(e.target&&e.target.closest&&e.target.closest('[data-gx="cred"]')){e.preventDefault(),e.stopPropagation();try{sheet="gxcred",renderSheet(),typeof sfx=="function"&&sfx("tap")}catch(_){window.__hc&&__hc(_)}}},!0)})();
