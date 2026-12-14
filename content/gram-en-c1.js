/* gram-plus · inglés C1: Descúbrelo (3 frases y una pregunta) y la trampa típica en cada tema. Solo toca HARF.en (lvl C1), por título. */
(function(){try{var U=HARF&&HARF.en&&HARF.en.units;if(!U)return;
var P={
"Inversión para dar énfasis":{d:[["{Never have I seen} such a mess.","Nunca había visto semejante desastre."],["{Not only did she win}, but she also broke the record.","No solo ganó, sino que además rompió el récord."],["{Under no circumstances should you} open this door.","Bajo ninguna circunstancia debes abrir esta puerta."]],
 q:"¿Qué pasa con el orden después de Never al inicio?",o:["va auxiliar + sujeto, como en una pregunta","no cambia nada","el verbo va al final"],
 r:"Expresión negativa o restrictiva al inicio (<b>Never, Rarely, Seldom, Not only, Hardly, Under no circumstances</b>) + <b>auxiliar + sujeto + verbo</b>: Never have I seen. Sin auxiliar, se agrega <b>do / does / did</b>.",
 tip:"No olvides el auxiliar: <b>Not only did she win</b>, no «Not only she won». Y es de registro formal: en la plática, <b>I've never seen</b>."},
"Conectores formales":{d:[["{Furthermore}, the costs are lower.","Además, los costos son menores."],["{Nevertheless}, the results were positive.","No obstante, los resultados fueron positivos."],["{Consequently}, the plan was approved.","En consecuencia, se aprobó el plan."]],
 q:"¿Cuál marca un contraste?",o:["Nevertheless","Furthermore","Consequently"],
 r:"Añadir: <b>Furthermore, In addition, What is more</b>. Contrastar: <b>Nevertheless, Nonetheless, On the other hand</b>. Consecuencia: <b>Consequently, Thus, Hence</b>. Van al inicio con coma.",
 tip:"<b>Hence</b> y <b>Thus</b> son formales: no los uses en un mensaje a un amigo. Y <b>On the contrary</b> no es «por otro lado»: corrige algo que se dijo antes."},
"Modismos: cómo usarlos":{d:[["The exam was {a piece of cake}.","El examen estuvo facilísimo."],["I'll {keep an eye on} your bag.","Le echo un ojo a tu bolsa."],["She {broke the ice} with a joke.","Rompió el hielo con un chiste."]],
 q:"¿Qué se puede cambiar en un modismo?",o:["el tiempo del verbo y el posesivo","las palabras, si significan lo mismo","el orden de las palabras"],
 r:"Un <b>idiom</b> no se entiende palabra por palabra. Se conjuga el verbo (break → <b>broke</b> the ice) y se adapta el posesivo (<b>my / her</b>), pero no se cambian las palabras.",
 tip:"No lo traduzcas al español: «a piece of pie» o «break the glass» ya no son modismos. Y úsalos con medida: uno por mensaje basta."},
"Cleft sentences":{d:[["{What I need is} more time.","Lo que necesito es más tiempo."],["{It was Tom who} called you.","Fue Tom quien te llamó."],["{It's the price that} worries me.","Es el precio lo que me preocupa."]],
 q:"¿Para qué sirve partir la frase así?",o:["para destacar una parte","para hacer una pregunta","para hablar del futuro"],
 r:"<b>What + sujeto + verbo + is / was</b> + lo importante: What I need is time. <b>It is / was + lo importante + who / that</b> + el resto: It was Tom who called.",
 tip:"Con <b>What</b> el verbo to be va en singular aunque siga un plural: <b>What we need is more workers</b>."},
"Nominalización: del verbo":{d:[["They {decided} quickly → {Their decision} was quick.","Decidieron rápido → Su decisión fue rápida."],["Prices {increased} → {An increase in} prices.","Subieron los precios → Un aumento de los precios."],["The plan {failed} → {The failure of} the plan.","El plan fracasó → El fracaso del plan."]],
 q:"¿Qué preposición va después de an increase?",o:["in: an increase in prices","of: an increase of prices","on: an increase on prices"],
 r:"El inglés académico cambia verbos por sustantivos: decide → <b>decision</b>, analyze → <b>analysis</b>, fail → <b>failure</b>. Cada sustantivo trae su preposición: <b>increase in</b>, <b>effect on</b>, <b>reason for</b>.",
 tip:"Cuida la preposición: <b>an effect on</b> (no «of»), <b>a demand for</b> (no «of»), <b>an increase in</b> (no «of»), salvo para cifras: an increase <b>of</b> 10%."},
"Hedging":{d:[["The results {suggest that} the method works.","Los resultados sugieren que el método funciona."],["This {may} explain the difference.","Esto podría explicar la diferencia."],["It {appears to be} a common problem.","Parece ser un problema común."]],
 q:"¿Por qué el texto dice suggest y no prove?",o:["para afirmar con prudencia, sin decir que es 100% seguro","porque es más corto","porque es pasado"],
 r:"Hedging: verbos (<b>suggest, appear, seem, tend to</b>), modales (<b>may, might, could</b>), adverbios (<b>possibly, likely</b>) y frases (<b>to some extent</b>). Muestran que la conclusión es probable.",
 tip:"No apiles todo: «It might possibly perhaps suggest» suena inseguro. Con un hedge por idea basta."},
"Se dice que":{d:[["{It is reported that} the minister will resign.","Se informa que el ministro renunciará."],["The minister {is said to be} ill.","Se dice que el ministro está enfermo."],["The company {is believed to have lost} millions.","Se cree que la empresa perdió millones."]],
 q:"¿Qué forma va después de is believed to cuando hablas del pasado?",o:["have + participio: to have lost","el pasado: to lost","-ing: to losing"],
 r:"<b>It is said / believed / reported that</b> + frase. O con la persona de sujeto: <b>He is said to be</b> (presente), <b>He is said to have done</b> (pasado).",
 tip:"Si lo que se dice ya pasó, usa <b>to have + participio</b>: <b>is thought to have left</b>, no «is thought to left»."},
"Adverbios de postura":{d:[["{Arguably}, it's the best film of the year.","Se podría decir que es la mejor película del año."],["He {allegedly} stole the money.","Presuntamente robó el dinero."],["{Admittedly}, the plan has some risks.","Hay que reconocer que el plan tiene algunos riesgos."]],
 q:"¿Qué deja ver allegedly?",o:["que la acusación no está probada","que el autor está seguro","que fue hace mucho"],
 r:"Un adverbio de postura dice lo que el autor piensa de lo que afirma: <b>arguably</b> (se podría defender que), <b>allegedly</b> (presuntamente), <b>admittedly</b> (hay que reconocer), <b>undoubtedly</b> (sin duda), <b>surprisingly</b>.",
 tip:"<b>Actually</b> no es «actualmente», es «en realidad». «Actualmente» es <b>currently</b>."},
"Suavizar: I was wondering":{d:[["{I was wondering if} you could lower the price.","Me preguntaba si podría bajar el precio."],["{Would it be possible to} extend the deadline?","¿Sería posible ampliar el plazo?"],["{We were hoping} you could deliver by May.","Esperábamos que pudieran entregar en mayo."]],
 q:"¿Por qué usa was wondering si habla del presente?",o:["el pasado suaviza la petición","porque ya no lo quiere","por error"],
 r:"Para no sonar brusco: pasado (<b>I was wondering if</b>, <b>We were hoping</b>), condicional (<b>Would it be possible…?</b>) y modales (<b>could, might</b>).",
 tip:"Después de <b>I was wondering if</b> no va interrogativa: <b>if you could help</b>, no «if could you help»."},
"Condiciones: provided that":{d:[["We'll sign {provided that} the price is fixed.","Firmamos siempre y cuando el precio sea fijo."],["You can borrow it {as long as} you return it.","Puedes llevártelo con tal de que lo devuelvas."],["We won't agree {unless} you lower the price.","No aceptaremos a menos que bajen el precio."]],
 q:"¿Qué significa unless?",o:["a menos que, es decir, if not","siempre que","aunque"],
 r:"<b>provided (that) / providing</b> = siempre y cuando (formal). <b>as long as</b> = con tal de que. <b>unless</b> = a menos que (= if… not). <b>in case</b> = por si acaso.",
 tip:"Después de estas palabras, presente aunque hables del futuro: <b>as long as you return it</b>, no «will return». Y nunca «unless you don't»: unless ya es negativo."},
"Registro formal e informal":{d:[["Could you {let me know} by Friday?","¿Me avisas el viernes? (informal)"],["Please {inform me} by Friday.","Le ruego me informe a más tardar el viernes. (formal)"],["I {got} your email. / I {received} your email.","Recibí tu correo (informal / formal)."]],
 q:"¿Cuál es más formal: get o receive?",o:["receive, de origen latino","get","son iguales"],
 r:"Formal: palabras latinas (<b>receive, inform, require</b>), frases completas, sin contracciones. Informal: phrasal verbs (<b>get, let know, find out</b>) y contracciones. Británico vs americano: <b>flat / apartment</b>, <b>lift / elevator</b>, <b>colour / color</b>.",
 tip:"No mezcles: «Dear Sir, I wanna ask…» suena raro. Y elige una ortografía para todo el texto: <b>color</b> y <b>organize</b>, o <b>colour</b> y <b>organise</b>."},
"El subjuntivo formal":{d:[["I suggest that he {be} present.","Sugiero que él esté presente."],["It's essential that she {arrive} on time.","Es esencial que ella llegue a tiempo."],["They insisted that he {not leave}.","Insistieron en que él no se fuera."]],
 q:"¿Por qué dice that she arrive y no arrives?",o:["tras exigencia o recomendación va el verbo base, sin -s","por error","porque es pasado"],
 r:"Tras <b>suggest, recommend, insist, demand, request, it's essential / important that</b> va el <b>verbo base</b> para todas las personas: that he <b>be</b>, that she <b>arrive</b>. El negativo: <b>that he not leave</b>.",
 tip:"Sin -s y sin do: <b>that he not leave</b>, no «that he doesn't leave». En inglés británico también se oye <b>should</b>: that he should be."}
};
var keys=Object.keys(P),n=0;
for(var i=0;i<U.length;i++){var u=U[i];if(!u||u.lvl!=="C1"||!u.g)continue;
  u.g.forEach(function(g){if(!g||g.dis)return;var h=String(g.h||"");
    for(var k=0;k<keys.length;k++){if(h.indexOf(keys[k])<0)continue;var p=P[keys[k]];
      g.dis={d:p.d,q:p.q,o:p.o,r:p.r};if(!g.tip&&p.tip)g.tip=p.tip;g._gp=1;n++;break}})}
window.__gpEnC1=n}catch(e){}})();
