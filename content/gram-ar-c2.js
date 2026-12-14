/* gram-plus · árabe C2: Descúbrelo, la trampa típica y 2 ejemplos más por tema. Solo toca HARF.ar (lvl C2), por título. */
(function(){try{var U=HARF&&HARF.ar&&HARF.ar.units;if(!U)return;
var P={
"Como, igual que":{d:[["وَجْهُهَا {كَ}الْبَدْرِ.","Su rostro es como la luna llena."],["يَجْرِي {مِثْلَ} الرِّيحِ.","Corre como el viento."],["{كَأَنَّ} النُّجُومَ مَصَابِيحُ.","Como si las estrellas fueran lámparas."]],
 q:"¿En qué caso va el sujeto después de كَأَنَّ?",o:["en acusativo (-a), como tras إِنَّ","en nominativo (-u)","en genitivo (-i)"],
 r:"Tres formas de comparar (تَشْبِيه): <b>كَـ</b> pegada + genitivo (كَالْبَدْرِ), <b>مِثْلَ</b> + genitivo (مِثْلَ الرِّيحِ) y <b>كَأَنَّ</b> + sujeto en acusativo (كَأَنَّ النُّجُومَ). كَأَنَّ es de la familia de إِنَّ.",
 tip:"Con pronombre, كَأَنَّ lo lleva pegado: <b>كَأَنَّهُ</b> (como si él), <b>كَأَنَّنِي</b> (como si yo). Y كَـ no se pega a pronombres: di <b>مِثْلَهُ</b>, no «كَهُ».",
 ex:[["كَأَنَّهُ لَمْ يَسْمَعْ شَيْئًا.","ka-annahu lam yasmaʿ shayʾan.","Como si no hubiera oído nada."],["أَنْتَ مِثْلُ أَخِي.","anta mithlu akhī.","Eres como mi hermano."]]},
"Cómo se hace un verso":{d:[["{قِفَا} نَبْكِ مِنْ ذِكْرَى حَبِيبٍ وَمَنْزِلِ","Deténganse, lloremos el recuerdo de un amado y una morada."],["الْبَيْتُ لَهُ {شَطْرَانِ}.","El verso tiene dos mitades."],["كُلُّ الْأَبْيَاتِ لَهَا نَفْسُ {الْقَافِيَةِ}.","Todos los versos tienen la misma rima."]],
 q:"¿Qué comparten todos los versos de una قَصِيدَة?",o:["la misma rima y la misma métrica","el mismo número de palabras","el mismo tema en cada verso"],
 r:"La <b>قَصِيدَة</b> se hace de <b>أَبْيَات</b> (versos). Cada بَيْت tiene dos <b>شَطْرَانِ</b> con la misma <b>وَزْن</b> (métrica), y todos terminan con la misma <b>قَافِيَة</b> (rima). Temas: غَزَل, مَدْح, رِثَاء, فَخْر, حِكْمَة.",
 tip:"<b>بَيْت</b> es «casa» y también «verso». Su plural cambia: casas = <b>بُيُوت</b>, versos = <b>أَبْيَات</b>.",
 ex:[["هٰذِهِ قَصِيدَةُ رِثَاءٍ.","hādhihi qaṣīdatu rithāʾ.","Este es un poema de elegía."],["حَفِظْتُ عَشَرَةَ أَبْيَاتٍ.","ḥafiẓtu ʿasharata abyāt.","Me aprendí diez versos."]]},
"Lo haré sin falta":{d:[["{لَأَزُورَنَّكَ} غَدًا.","Te visitaré mañana sin falta."],["وَاللّٰهِ {لَأَنْجَحَنَّ}.","¡Por Dios que aprobaré!"],["لَا {تَتْرُكَنَّ} صَدِيقَكَ.","No abandones jamás a tu amigo."]],
 q:"¿Qué dos piezas lleva el verbo enfático?",o:["لَـ al inicio y ـَنَّ al final","سَـ al inicio y ـُونَ al final","قَدْ antes y ـَا al final"],
 r:"Para jurar o prometer con fuerza: <b>لَـ + presente + ـَنَّ</b> (نُونُ التَّوْكِيدِ): لَأَزُورَنَّكَ. Suele ir tras un juramento (وَاللّٰهِ). En prohibiciones: <b>لَا + verbo + ـَنَّ</b>: لَا تَتْرُكَنَّ.",
 tip:"Con ـَنَّ el verbo termina en <b>-a</b> antes de la nun: لَأَنْجَحَ<b>نَّ</b>, no «لَأَنْجَحُنَّ». Hoy suena literario o solemne.",
 ex:[["لَأَكْتُبَنَّ إِلَيْكَ كُلَّ يَوْمٍ.","la-aktubanna ilayka kulla yawm.","Te escribiré cada día sin falta."],["لَا تَنْسَيَنَّ وَعْدَكَ.","lā tansayanna waʿdak.","No olvides jamás tu promesa."]]},
"Contar como los clásicos":{d:[["{زَعَمُوا} أَنَّ أَسَدًا كَانَ يَسْكُنُ غَابَةً.","Cuentan que un león vivía en un bosque."],["{فَلَمَّا} رَأَى الْأَسَدَ هَرَبَ.","Y cuando vio al león, huyó."],["{فَإِذَا} بِالْأَسَدِ أَمَامَهُ.","Y de pronto, el león estaba frente a él."]],
 q:"¿Qué tiempo va después de فَلَمَّا?",o:["pasado, y la respuesta también en pasado","presente","imperativo"],
 r:"Giros de la prosa clásica (Kalila y Dimna): <b>زَعَمُوا أَنَّ</b> (cuentan que), <b>فَلَمَّا + pasado… pasado</b> (y cuando… entonces), <b>فَإِذَا بِـ</b> + sustantivo (y de pronto), <b>مَا لَبِثَ أَنْ</b> + pasado (no tardó en).",
 tip:"<b>لَمَّا</b> + pasado es «cuando». <b>لَمْ</b> + presente es negación del pasado. No los confundas: لَمَّا رَأَى = cuando vio; لَمْ يَرَ = no vio.",
 ex:[["مَا لَبِثَ أَنْ عَادَ.","mā labitha an ʿād.","No tardó en volver."],["فَلَمَّا وَصَلَ إِلَى الْبَيْتِ نَامَ.","fa-lammā waṣala ilā l-bayti nām.","Y cuando llegó a casa, se durmió."]]},
"Más rico en experiencia":{d:[["هُوَ أَكْثَرُ مِنِّي {خِبْرَةً}.","Tiene más experiencia que yo."],["{اِزْدَادَ} عِلْمًا.","Aumentó en saber."],["عِشْرُونَ {طَالِبًا}.","Veinte estudiantes."]],
 q:"¿Cómo va la palabra del تَمْيِيز?",o:["en acusativo indefinido: خِبْرَةً","en genitivo con ال","en nominativo"],
 r:"El <b>تَمْيِيز</b> aclara <b>en qué sentido</b>: un sustantivo en <b>acusativo indefinido</b>. Va tras comparativos (أَكْثَرُ خِبْرَةً), verbos de aumento (اِزْدَادَ عِلْمًا) y números del 11 al 99 (عِشْرُونَ طَالِبًا, en singular).",
 tip:"Del 11 al 99 lo contado va en <b>singular acusativo</b>: عِشْرُونَ طَالِبًا, no «عِشْرُونَ طُلَّابٌ».",
 ex:[["هِيَ أَحْسَنُ النَّاسِ خُلُقًا.","hiya aḥsanu n-nāsi khuluqan.","Es la persona de mejor carácter."],["قَرَأْتُ خَمْسَةَ عَشَرَ كِتَابًا.","qaraʾtu khamsata ʿashara kitāban.","Leí quince libros."]]},
"Verbo primero":{d:[["{حَضَرَ} الطُّلَّابُ.","Vinieron los alumnos."],["{حَضَرَتِ} الطَّالِبَاتُ.","Vinieron las alumnas."],["الطُّلَّابُ {حَضَرُوا}.","Los alumnos vinieron."]],
 q:"Si el verbo va antes del sujeto plural, ¿cómo va?",o:["en singular, concordando solo en género","en plural","siempre en masculino"],
 r:"En la prensa el orden normal es <b>verbo + sujeto + objeto</b> (VSO). Con el verbo delante, va en <b>singular</b> aunque el sujeto sea plural, y concuerda en género: حَضَرَ الطُّلَّابُ, حَضَرَتِ الطَّالِبَاتُ. Si el sujeto va primero, concuerda en todo: الطُّلَّابُ حَضَرُوا.",
 tip:"Al traducir no copies el orden: «Anunció el ministro» suena raro; di <b>El ministro anunció</b>.",
 ex:[["أَعْلَنَ الْوَزِيرُ خُطَّةً جَدِيدَةً.","aʿlana l-wazīru khuṭṭatan jadīda.","El ministro anunció un plan nuevo."],["وَصَلَتِ الْوُفُودُ إِلَى الْقَاهِرَةِ.","waṣalati l-wufūdu ilā l-qāhira.","Las delegaciones llegaron a El Cairo."]]},
"¡Cuántos":{d:[["{كَمْ} مِنْ كِتَابٍ قَرَأْتُ!","¡Cuántos libros he leído!"],["{كَمْ} مَرَّةٍ قُلْتُ لَكَ!","¡Cuántas veces te lo he dicho!"],["{رُبَّ} أَخٍ لَكَ لَمْ تَلِدْهُ أُمُّكَ.","Más de un hermano tuyo no nació de tu madre."]],
 q:"¿Qué caso lleva كَمْ cuando exclama?",o:["genitivo o مِنْ: كَمْ مَرَّةٍ","acusativo: كَمْ مَرَّةً","nominativo"],
 r:"<b>كَمْ</b> pregunta con acusativo (كَمْ كِتَابًا قَرَأْتَ؟) y exclama con genitivo o مِنْ (كَمْ مِنْ كِتَابٍ قَرَأْتُ!). <b>رُبَّ</b> + indefinido en genitivo = «más de un», «a veces».",
 tip:"Solo cambia la vocal: كَمْ كِتَاب<b>ًا</b>؟ pregunta; كَمْ كِتَاب<b>ٍ</b>! exclama.",
 ex:[["كَمْ أَنَا سَعِيدٌ!","kam anā saʿīd!","¡Qué feliz soy!"],["رُبَّ كَلِمَةٍ غَيَّرَتْ حَيَاةً.","rubba kalimatin ghayyarat ḥayāh.","Más de una palabra ha cambiado una vida."]]},
"Las palabras del cariño":{d:[["{سَلِمَتْ} يَدَاكِ!","¡Benditas tus manos! (a quien cocinó)"],["{حَمْدًا لِلّٰهِ} عَلَى السَّلَامَةِ.","¡Qué bien que llegaste con bien!"],["{كُلُّ عَامٍ} وَأَنْتُمْ بِخَيْرٍ.","¡Felicidades! (que cada año estén bien)"]],
 q:"¿Qué respondes a كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ?",o:["وَأَنْتُمْ بِخَيْرٍ","شُكْرًا جَزِيلًا فَقَطْ","مَعَ السَّلَامَةِ"],
 r:"Cada fórmula tiene su respuesta: <b>سَلِمَتْ يَدَاكَ</b> → وَيَدَاكَ; <b>حَمْدًا لِلّٰهِ عَلَى السَّلَامَةِ</b> → اللّٰهُ يُسَلِّمُكَ; <b>كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ</b> → وَأَنْتُمْ بِخَيْرٍ.",
 tip:"La fórmula cambia con la persona: a un hombre <b>سَلِمَتْ يَدَاكَ</b>, a una mujer <b>سَلِمَتْ يَدَاكِ</b>.",
 ex:[["اللّٰهُ يُسَلِّمُكَ.","allāhu yusallimuk.","Que Dios te guarde."],["وَيَدَاكَ.","wa-yadāk.","Y las tuyas."]]}
};
var keys=Object.keys(P),n=0;
for(var i=0;i<U.length;i++){var u=U[i];if(!u||u.lvl!=="C2"||!u.g)continue;
  u.g.forEach(function(g){if(!g||g.dis)return;var h=String(g.h||"");
    for(var k=0;k<keys.length;k++){if(h.indexOf(keys[k])<0)continue;var p=P[keys[k]];
      g.dis={d:p.d.map(function(x){return [String(x[0]).replace(/[^\s،.!?؟]*\{[^}]*\}[^\s،.!?؟]*/g,function(m){return "{"+m.replace(/[{}]/g,"")+"}"}),x[1]]}),q:p.q,o:p.o,r:p.r};if(!g.tip)g.tip=p.tip;
      if(Array.isArray(g.ex)){var have={};g.ex.forEach(function(e){have[e[0]]=1});p.ex.forEach(function(e){if(!have[e[0]])g.ex.push(e)})}
      g._gp=1;n++;break}})}
window.__gpArC2=n}catch(e){}})();
