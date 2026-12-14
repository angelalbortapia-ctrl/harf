/* gram-plus · francés C2: Descúbrelo (3 frases y una pregunta) y la trampa típica en cada tema. Solo toca HARF.fr (lvl C2), por título. */
(function(){try{var U=HARF&&HARF.fr&&HARF.fr.units;if(!U)return;
var P={
"Las figuras de estilo":{d:[["{Paris} outragé ! {Paris} brisé ! {Paris} martyrisé !","¡París ultrajado! ¡París destrozado! ¡París martirizado!"],["Il faut manger pour {vivre} et non vivre pour {manger}.","Hay que comer para vivir y no vivir para comer."],["Va, cours, {vole}, et nous venge.","Ve, corre, vuela y véngamos."]],
 q:"¿Qué figura es Va, cours, vole?",o:["gradation: cada palabra sube de intensidad","anaphore","antithèse"],
 r:"<b>Anaphore</b>: repetir la palabra inicial (Paris… Paris… Paris…). <b>Antithèse</b>: enfrentar dos ideas opuestas (manger / vivre). <b>Gradation</b>: palabras cada vez más fuertes (va, cours, vole). También <b>litote</b>: decir menos para decir más (Va, je ne te hais point = te amo).",
 tip:"La litote dice lo contrario en negativo: «Ce n'est pas mauvais» suele significar <b>está muy bueno</b>."},
"subjonctif imparfait":{d:[["Il fallait qu'il {fût} là.","Era necesario que él estuviera ahí."],["Bien qu'il {eût} raison, on ne l'écouta pas.","Aunque tenía razón, no lo escucharon."],["Je voulais qu'elle {parlât}.","Quería que ella hablara."]],
 q:"¿De qué tiempo se forma el subjonctif imparfait?",o:["del passé simple: il fut → qu'il fût","del presente","del futuro"],
 r:"Solo en literatura y francés muy formal. Se forma del <b>passé simple</b> con acento circunflejo en la tercera persona: il fut → <b>qu'il fût</b>, il eut → <b>qu'il eût</b>, il parla → <b>qu'il parlât</b>. Basta con reconocerlo.",
 tip:"No lo confundas con el passé simple: <b>il fut</b> (fue) no lleva acento; <b>qu'il fût</b> (que fuera) sí. Al hablar usa el subjonctif présent: qu'il soit."},
"Falsos amigos avanzados":{d:[["Je {reste} à la maison ce soir.","Me quedo en casa esta noche."],["Elle l'a {embrassé} sur la joue.","Le dio un beso en la mejilla."],["Je suis {enrhumé} depuis lundi.","Tengo gripa desde el lunes."]],
 q:"¿Cómo se dice «tengo gripa» (resfriado)?",o:["je suis enrhumé","je suis constipé","je suis embarrassé"],
 r:"<b>rester</b> = quedarse (restar = soustraire). <b>embrasser</b> = besar (abrazar = serrer dans ses bras). <b>constipé</b> = estreñido (resfriado = <b>enrhumé</b>). <b>une lettre</b> = una carta; <b>une carte</b> = un mapa, una tarjeta o la carta del restaurante.",
 tip:"Nunca digas «je suis constipé» por un resfriado: dirías que estás estreñido."},
"Lo que no se traduce palabra por palabra":{d:[["{J'ai déjà mangé}.","Ya comí."],["{J'arrive} !","¡Ya voy!"],["{J'ai oublié}.","Se me olvidó."]],
 q:"¿Cómo se dice «ya no vivo aquí»?",o:["je n'habite plus ici","je n'habite déjà ici","j'habite déjà pas ici"],
 r:"«Ya» cambia según el sentido: ya comí → <b>j'ai déjà mangé</b>; ya voy → <b>j'arrive</b>; ¡ya está! → <b>ça y est !</b>; ya no → <b>ne… plus</b>. El «se» accidental no existe: se me cayó → <b>j'ai fait tomber</b>.",
 tip:"<b>déjà</b> solo sirve para «ya» de algo hecho. Para «ya no» usa <b>ne… plus</b>."},
"Versificación":{d:[["{Demain, dès l'aube, à l'heure où blanchit la campagne},","Mañana, al alba, a la hora en que blanquea el campo,"],["Je partirai. Vois-tu, je sais que tu m'{attends}.","partiré. ¿Ves?, sé que me esperas."],["Le poète est {semblable au prince des nuées}.","El poeta se parece al príncipe de las nubes."]],
 q:"¿Cuántas sílabas tiene un alexandrin?",o:["doce, en dos mitades de seis","ocho","catorce"],
 r:"El <b>alexandrin</b>: 12 sílabas, cortado en dos <b>hémistiches</b> de seis por la <b>césure</b>. La <b>e muda</b> cuenta delante de consonante, no delante de vocal ni al final del verso. Rimas: <b>plates</b> (AABB), <b>croisées</b> (ABAB), <b>embrassées</b> (ABBA).",
 tip:"Cuenta sílabas pronunciadas, no letras: en «blanchit la campagne» la e final de campagne no cuenta."},
"Passé simple y passé antérieur":{d:[["Il {parla} longtemps.","Habló mucho tiempo."],["Ils {arrivèrent} à minuit.","Llegaron a medianoche."],["Dès qu'il {eut fini}, il sortit.","En cuanto hubo terminado, salió."]],
 q:"¿Qué expresa eut fini en dès qu'il eut fini?",o:["una acción justo anterior a otra en passé simple","el futuro","una costumbre"],
 r:"<b>Passé simple</b>: el pretérito de la narración escrita (il parla, ils arrivèrent). Terminaciones en -er: -ai, -as, -a, -âmes, -âtes, -èrent. <b>Passé antérieur</b> = auxiliar en passé simple + participio (il eut fini), tras <b>dès que, quand, après que</b>.",
 tip:"Al hablar no uses el passé simple: di <b>il a parlé</b>. «Hier, je parlai à Marie» suena a novela del siglo XIX."},
"La estructura del exposé":{d:[["{Comme le disait} Camus, « il faut imaginer Sisyphe heureux ».","Como decía Camus, «hay que imaginar a Sísifo feliz»."],["{Dans un premier temps}, nous verrons les causes.","En primer lugar, veremos las causas."],["{Pour conclure}, on peut se demander si…","Para concluir, podemos preguntarnos si…"]],
 q:"¿Con qué termina un buen exposé?",o:["con una conclusion ouverte: una pregunta nueva","con un resumen de cada palabra","con un chiste"],
 r:"<b>Accroche</b> (cita, cifra o pregunta), <b>problématique</b>, <b>plan annoncé</b> (Dans un premier temps…, puis…, enfin…), transiciones (<b>Après avoir vu…, passons à…</b>) y <b>conclusion ouverte</b>: resume y abre una pregunta nueva.",
 tip:"Anuncia el plan y síguelo: si dices «trois parties», el público las cuenta."},
"Expresiones de maestría":{d:[["{Il n'en demeure pas moins que} le projet est utile.","Aun así, no deja de ser cierto que el proyecto es útil."],["{Quoi qu'il en soit}, la décision est prise.","Sea como sea, la decisión está tomada."],["Le résultat est loin d'être parfait, {tant s'en faut}.","El resultado está lejos de ser perfecto, ni mucho menos."]],
 q:"¿Qué modo va después de il n'en demeure pas moins que?",o:["indicativo","subjuntivo","infinitivo"],
 r:"<b>Il n'en demeure pas moins que</b> + indicativo: concede e insiste. <b>Quoi qu'il en soit</b>: sea como sea. <b>À plus forte raison</b>: con mayor razón. <b>Tant s'en faut</b>: ni mucho menos.",
 tip:"No confundas <b>quoi qu'il en soit</b> (sea como sea) con <b>quoique</b> (aunque, + subjuntivo)."}
};
var keys=Object.keys(P),n=0;
for(var i=0;i<U.length;i++){var u=U[i];if(!u||u.lvl!=="C2"||!u.g)continue;
  u.g.forEach(function(g){if(!g||g.dis)return;var h=String(g.h||"");
    for(var k=0;k<keys.length;k++){if(h.indexOf(keys[k])<0)continue;var p=P[keys[k]];
      g.dis={d:p.d,q:p.q,o:p.o,r:p.r};if(!g.tip&&p.tip)g.tip=p.tip;g._gp=1;n++;break}})}
window.__gpFrC2=n}catch(e){}})();
