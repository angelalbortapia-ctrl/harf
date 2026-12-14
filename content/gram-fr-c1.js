/* gram-plus · francés C1: Descúbrelo (3 frases y una pregunta) y la trampa típica en cada tema. Solo toca HARF.fr (lvl C1), por título. */
(function(){try{var U=HARF&&HARF.fr&&HARF.fr.units;if(!U)return;
var P={
"La dissertation":{d:[["{Certes}, le télétravail fait gagner du temps.","Es cierto que el teletrabajo ahorra tiempo."],["{Toutefois}, il isole les salariés.","Sin embargo, aísla a los empleados."],["{En définitive}, tout dépend du métier.","En definitiva, todo depende del oficio."]],
 q:"¿Qué hace Certes al inicio de un argumento?",o:["concede un punto antes de matizarlo","saca la conclusión","presenta el plan"],
 r:"La dissertation: introduction (enganche, problématique, plan), développement (thèse, antithèse, synthèse) y conclusion. Conectores: <b>Certes… toutefois / cependant</b> (concesión), <b>En outre</b> (además), <b>En définitive / Pour conclure</b>.",
 tip:"<b>Certes</b> casi siempre espera un «pero»: si escribes Certes, sigue con <b>mais, toutefois o cependant</b>."},
"subjonctif passé":{d:[["Bien qu'{il soit parti} tôt, il est arrivé en retard.","Aunque salió temprano, llegó tarde."],["Je suis contente que {tu aies réussi}.","Me alegra que hayas aprobado."],["Il faut que {vous ayez fini} avant midi.","Tienen que haber terminado antes del mediodía."]],
 q:"¿Qué marca el subjonctif passé frente al presente?",o:["una acción ya terminada antes de la principal","una acción futura lejana","una orden"],
 r:"<b>que + avoir / être en subjuntivo + participio</b>: que j'aie fini, qu'elle soit partie. Se usa en los mismos casos que el subjuntivo, cuando la acción ya está terminada.",
 tip:"El auxiliar en subjuntivo es <b>aie / aies / ait</b> (avoir) y <b>sois / soit</b> (être). «Que tu as réussi» está mal: <b>que tu aies réussi</b>."},
"Modismos que no se traducen":{d:[["Il m'a {posé un lapin}.","Me dejó plantado."],["Elle {a le cafard} depuis lundi.","Anda deprimida desde el lunes."],["Arrête de {tourner autour du pot}.","Deja de andarte por las ramas."]],
 q:"¿Qué se puede adaptar en un modismo francés?",o:["el tiempo del verbo y el posesivo","las palabras por sinónimos","el orden de las palabras"],
 r:"Una <b>expression idiomatique</b> es un bloque fijo: se conjuga el verbo (<b>il m'a posé</b> un lapin) y se adapta el posesivo, pero no se cambian las palabras.",
 tip:"No la traduzcas al pie de la letra: «poser un lapin» no tiene nada de conejos. Aprende su sentido en bloque."},
"mise en relief":{d:[["{C'est Léa qui} a raconté la blague.","Fue Léa quien contó el chiste."],["{C'est à toi que} je parle.","Es a ti a quien le hablo."],["{Ce qui} me plaît, {c'est} le calme.","Lo que me gusta es la calma."]],
 q:"¿Cuándo va qui y cuándo que?",o:["qui si resaltas el sujeto; que para lo demás","qui para cosas, que para personas","son iguales"],
 r:"<b>C'est… qui</b> resalta el sujeto. <b>C'est… que</b> resalta lo demás. <b>Ce qui… c'est</b> / <b>Ce que… c'est</b> anuncian lo importante al final.",
 tip:"Con c'est… qui el verbo concuerda con lo resaltado: <b>C'est moi qui ai raison</b>, no «qui a raison»."},
"Modalizar":{d:[["{Selon} l'Insee, le chômage baisse.","Según el Insee, el desempleo baja."],["{Il semblerait que} les prix se stabilisent.","Parecería que los precios se estabilizan."],["{Il est probable que} la réforme sera votée.","Es probable que la reforma se apruebe."]],
 q:"¿Qué modo va después de il est probable que?",o:["indicativo: sera votée","subjuntivo: soit votée","infinitivo"],
 r:"Citar: <b>selon / d'après</b> + fuente. Matizar: <b>il semblerait que</b> (+ subjuntivo o indicativo), <b>il est possible que</b> (+ subjuntivo), <b>il est probable que</b> (+ indicativo), <b>sans doute</b>.",
 tip:"<b>Sans doute</b> no es «sin duda»: significa «probablemente». «Sin duda» es <b>sans aucun doute</b>."},
"Participe présent":{d:[["Les étudiants {ayant réussi} l'examen…","Los estudiantes que aprobaron el examen…"],["Un travail {fatigant}.","Un trabajo cansado (agotador)."],["En {fatiguant} ses élèves, ce prof les démotive.","Cansando a sus alumnos, este profe los desmotiva."]],
 q:"¿Por qué fatigant se escribe sin u?",o:["es adjetivo; el participio verbal es fatiguant","es plural","es femenino"],
 r:"El <b>participe présent</b> es verbo: no cambia y puede llevar complemento (<b>ayant réussi l'examen</b>). El <b>adjectif verbal</b> es adjetivo, concuerda, y a veces cambia la ortografía: fatiguant / <b>fatigant</b>, convainquant / <b>convaincant</b>, différant / <b>différent</b>.",
 tip:"Si puedes ponerle «très», es adjetivo: <b>très fatigant</b>. Si lleva complemento, es participio: <b>fatiguant ses élèves</b>."},
"conditionnel journalistique":{d:[["Le ministre {serait} malade.","El ministro estaría enfermo (no confirmado)."],["Le ministre {aurait démissionné} hier.","El ministro habría renunciado ayer."],["L'incendie {aurait fait} trois victimes.","El incendio habría dejado tres víctimas."]],
 q:"¿Qué dice el periódico con aurait démissionné?",o:["que no está confirmado","que es seguro","que pasará mañana"],
 r:"La prensa usa el <b>condicional</b> para dar información no confirmada: presente para ahora (<b>serait</b>), pasado para lo ocurrido (<b>aurait démissionné</b>).",
 tip:"Al traducir no pongas «renunció»: di <b>habría renunciado</b> o «según versiones, renunció»."},
"Verbos introductores":{d:[["Le ministre {affirme} que tout va bien.","El ministro afirma que todo va bien."],["Il {prétend} avoir été malade.","Asegura que estuvo enfermo (y no se le cree)."],["Elle {reconnaît} une erreur.","Reconoce un error."]],
 q:"¿Qué significa prétendre?",o:["afirmar algo dudoso","pretender, tener la intención","negar"],
 r:"El verbo revela la postura: <b>affirmer</b> (neutro y firme), <b>prétendre</b> (afirmar algo que se duda), <b>reconnaître</b> (admitir), <b>déplorer</b> (lamentar), <b>nier</b> (negar), <b>souligner</b> (subrayar).",
 tip:"<b>prétendre</b> es falso amigo: «pretender» es <b>avoir l'intention de</b> o <b>viser à</b>."},
"Hipótesis matizada":{d:[["{Au cas où} vous {changeriez} d'avis, appelez-moi.","Por si cambian de opinión, llámenme."],["Nous signerons, {à moins que} le prix {ne change}.","Firmaremos, a menos que cambie el precio."],["{Pourvu qu'}il {fasse} beau !","¡Ojalá haga buen tiempo!"]],
 q:"¿Qué modo va después de au cas où?",o:["condicional: changeriez","subjuntivo: changiez","indicativo presente: changez"],
 r:"<b>au cas où</b> + condicional. <b>à moins que</b> + subjuntivo (a menos que). <b>pourvu que</b> + subjuntivo (con tal de que; ojalá). <b>quitte à</b> + infinitivo (aun a riesgo de).",
 tip:"Al hispanohablante le sale «au cas où vous changiez»: es <b>changeriez</b>, condicional."},
"Cortesía formal":{d:[["{Je souhaiterais} un rendez-vous.","Desearía una cita."],["{Auriez-vous l'amabilité de} m'envoyer le contrat ?","¿Tendría la amabilidad de enviarme el contrato?"],["{Je vous serais reconnaissant de} bien vouloir répondre.","Le agradecería que tuviera a bien responder."]],
 q:"¿Qué va después de Auriez-vous l'amabilité de?",o:["infinitivo: m'envoyer","subjuntivo","un sustantivo"],
 r:"Para suavizar: <b>je souhaiterais</b> (más elegante que je voudrais), <b>Auriez-vous l'amabilité de</b> + infinitivo, <b>Je vous serais reconnaissant(e) de</b> + infinitivo, <b>Pourriez-vous…?</b>",
 tip:"<b>reconnaissant</b> concuerda con quien escribe: una mujer escribe <b>reconnaissante</b>."},
"Soutenu, courant, familier":{d:[["{Je ne sais pas}.","No sé. (courant)"],["{Chais pas}.","Ni idea. (familier)"],["{Je l'ignore}.","Lo desconozco. (soutenu)"]],
 q:"¿Qué desaparece casi siempre en el francés coloquial?",o:["el ne de la negación","el pas","el sujeto"],
 r:"<b>Soutenu</b>: discursos y literatura. <b>Courant</b>: el neutro diario. <b>Familier</b>: se cae el ne (<b>je sais pas</b>), on por nous, palabras como <b>bagnole</b> (coche), <b>boulot</b> (trabajo), <b>truc</b> (cosa).",
 tip:"En un correo formal nunca quites el ne: <b>je ne sais pas</b>. Y no escribas «chais pas»: así se dice, no se escribe."},
"Inversión interrogativa":{d:[["{Tu viens} ?","¿Vienes? (coloquial)"],["{Est-ce que tu viens} ?","¿Vienes? (neutro)"],["{A-t-il} fini son travail ?","¿Terminó su trabajo? (formal)"]],
 q:"¿Por qué se escribe a-t-il y no a-il?",o:["se mete una t entre dos vocales para que suene bien","es plural","es pasado"],
 r:"Tres formas: entonación (<b>Tu viens ?</b>), <b>Est-ce que</b> (neutra) e inversión (<b>Viens-tu ?</b>, formal). Si el verbo acaba en vocal y sigue il / elle / on, se mete <b>-t-</b>: <b>A-t-il</b>, <b>Parle-t-elle</b>.",
 tip:"Con sustantivo de sujeto se repite el pronombre: <b>Marie vient-elle ?</b>, no «Vient Marie ?»."}
};
var keys=Object.keys(P),n=0;
for(var i=0;i<U.length;i++){var u=U[i];if(!u||u.lvl!=="C1"||!u.g)continue;
  u.g.forEach(function(g){if(!g||g.dis)return;var h=String(g.h||"");
    for(var k=0;k<keys.length;k++){if(h.indexOf(keys[k])<0)continue;var p=P[keys[k]];
      g.dis={d:p.d,q:p.q,o:p.o,r:p.r};if(!g.tip&&p.tip)g.tip=p.tip;g._gp=1;n++;break}})}
window.__gpFrC1=n}catch(e){}})();
