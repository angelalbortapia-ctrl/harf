/* Harf · árabe estándar (MSA): A2 completo y niveles B1, B2 y C1 hechos a mano.
   Solo toca HARF.ar. Se carga antes del «arranque». El avance va por índice:
   las unidades nuevas entran después de las 22 de A2, en el lugar donde antes se generaban con IA. */
(function(){
if(typeof HARF!=="object"||!HARF.ar||typeof STATIC!=="object")return;
const AR={};

/* ================= A2 · las 22 unidades: escena con el vocabulario y la gramática de cada una, frases, cultura y la gramática que faltaba ================= */
AR.A2={
"Transporte y viaje":{
 d:{set:"Ana compra un boleto en la estación de autobuses de Ammán.",l:[
  ["Ana","مَرْحَبًا. أُرِيدُ تَذْكِرَةً إِلَى الْعَقَبَةِ، مِنْ فَضْلِكَ.","marḥaban. urīdu tadhkiratan ilā l-ʿaqaba, min faḍlik.","Hola. Quiero un boleto a Áqaba, por favor."],
  ["Empleado","ذَهَابٌ أَمْ ذَهَابٌ وَإِيَابٌ؟","dhahābun am dhahābun wa-iyāb?","¿Sencillo o de ida y vuelta?"],
  ["Ana","ذَهَابٌ وَإِيَابٌ. كَمْ سَاعَةً مِنْ عَمَّانَ إِلَى الْعَقَبَةِ؟","dhahābun wa-iyāb. kam sāʿatan min ʿammāna ilā l-ʿaqaba?","Ida y vuelta. ¿Cuántas horas son de Ammán a Áqaba?"],
  ["Empleado","أَرْبَعُ سَاعَاتٍ تَقْرِيبًا بِالْحَافِلَةِ.","arbaʿu sāʿātin taqrīban bi-l-ḥāfila.","Unas cuatro horas en autobús."],
  ["Ana","وَهَلِ الطَّائِرَةُ أَسْرَعُ؟","wa-hali ṭ-ṭāʾiratu asraʿ?","¿Y el avión es más rápido?"],
  ["Empleado","نَعَمْ، سَاعَةٌ وَاحِدَةٌ، لٰكِنَّهَا غَالِيَةٌ.","naʿam, sāʿatun wāḥida, lākinnahā ghāliya.","Sí, una hora, pero es cara."],
  ["Ana","لَا بَأْسَ، أُسَافِرُ بِالْحَافِلَةِ. أُحِبُّ الطَّرِيقَ.","lā baʾs, usāfiru bi-l-ḥāfila. uḥibbu ṭ-ṭarīq.","No pasa nada, viajo en autobús. Me gusta el camino."],
  ["Empleado","تَفَضَّلِي. الْحَافِلَةُ فِي السَّاعَةِ الثَّامِنَةِ. رِحْلَةً سَعِيدَةً!","tafaḍḍalī. al-ḥāfilatu fī s-sāʿati th-thāmina. riḥlatan saʿīda!","Aquí tiene. El autobús sale a las ocho. ¡Buen viaje!"]]},
 s:[["أُسَافِرُ بِالْقِطَارِ إِلَى الْقَاهِرَةِ","usāfiru bi-l-qiṭāri ilā l-qāhira","Viajo en tren a El Cairo."],["أَيْنَ مَوْقِفُ الْحَافِلَاتِ؟","ayna mawqifu l-ḥāfilāt","¿Dónde está la parada de autobuses?"],["أَيْنَ حَقِيبَةُ السَّفَرِ؟","ayna ḥaqībatu s-safar","¿Dónde está la maleta?"],["الْمَطَارُ بَعِيدٌ عَنِ الْمَدِينَةِ","al-maṭāru baʿīdun ʿani l-madīna","El aeropuerto está lejos de la ciudad."]],
 c:"En Jordania, Egipto y el Golfo mucha gente se mueve en «سرفيس» (servīs): taxis colectivos o microbuses con ruta fija que salen cuando se llenan. Se paga al subir y se dice «عَلَى جَنْب» (ʿalā janb, «aquí a un lado») para bajar."},

"Trabajo y escuela":{
 d:{set:"Lina conoce a Sami, el nuevo maestro de la escuela.",l:[
  ["Lina","أَهْلًا وَسَهْلًا! أَنْتَ الْمُعَلِّمُ الْجَدِيدُ؟","ahlan wa-sahlan! anta l-muʿallimu l-jadīd?","¡Bienvenido! ¿Tú eres el maestro nuevo?"],
  ["Sami","نَعَمْ، أَنَا مُدَرِّسُ اللُّغَةِ الْعَرَبِيَّةِ. وَأَنْتِ؟","naʿam, anā mudarrisu l-lughati l-ʿarabiyya. wa-anti?","Sí, soy maestro de lengua árabe. ¿Y tú?"],
  ["Lina","أَنَا مُعَلِّمَةُ الرِّيَاضِيَّاتِ. هٰذَا مَكْتَبُ الْمُدِيرِ.","anā muʿallimatu r-riyāḍiyyāt. hādhā maktabu l-mudīr.","Yo soy maestra de matemáticas. Esta es la oficina del director."],
  ["Sami","مَتَى يَبْدَأُ الدَّرْسُ الْأَوَّلُ؟","matā yabdaʾu d-darsu l-awwal?","¿A qué hora empieza la primera clase?"],
  ["Lina","فِي الثَّامِنَةِ. نَعْمَلُ مِنَ الثَّامِنَةِ حَتَّى الثَّانِيَةِ.","fī th-thāmina. naʿmalu mina th-thāminati ḥattā th-thāniya.","A las ocho. Trabajamos de ocho a dos."],
  ["Sami","وَمَتَى الِامْتِحَانُ؟ الطُّلَّابُ يَسْأَلُونَ.","wa-matā l-imtiḥān? aṭ-ṭullābu yasʾalūn.","¿Y cuándo es el examen? Los alumnos preguntan."],
  ["Lina","يَوْمَ الْخَمِيسِ. وَلَا تَنْسَ الْوَاجِبَ لِيَوْمِ الْأَحَدِ!","yawma l-khamīs. wa-lā tansa l-wājiba li-yawmi l-aḥad!","El jueves. ¡Y no olvides la tarea para el domingo!"]]},
 s:[["أَعْمَلُ مِنَ التَّاسِعَةِ حَتَّى الْخَامِسَةِ","aʿmalu mina t-tāsiʿati ḥattā l-khāmisa","Trabajo de nueve a cinco."],["أَدْرُسُ فِي الْجَامِعَةِ","adrusu fī l-jāmiʿa","Estudio en la universidad."],["هٰذَا دَفْتَرُ الطَّالِبِ","hādhā daftaru ṭ-ṭālib","Este es el cuaderno del alumno."],["الْجَوَابُ صَحِيحٌ","al-jawābu ṣaḥīḥ","La respuesta es correcta."]],
 c:"En casi todos los países árabes la semana laboral y escolar va de domingo a jueves, y el fin de semana es viernes y sábado. Marruecos, Túnez y Líbano descansan sábado y domingo, y Emiratos cambió en 2022 a una semana de lunes a viernes con medio día el viernes."},

"Compras y dinero":{
 d:{set:"Karim regatea en el zoco por una bolsa de cuero.",l:[
  ["Karim","بِكَمْ هٰذِهِ الْحَقِيبَةُ؟","bikam hādhihi l-ḥaqība?","¿Cuánto cuesta esta bolsa?"],
  ["Vendedor","بِخَمْسِينَ دِرْهَمًا فَقَطْ. جِلْدٌ طَبِيعِيٌّ!","bi-khamsīna dirhaman faqaṭ. jildun ṭabīʿiyy!","Solo cincuenta dírhams. ¡Piel natural!"],
  ["Karim","خَمْسُونَ؟ هٰذَا غَالٍ جِدًّا. ثَلَاثُونَ؟","khamsūn? hādhā ghālin jiddan. thalāthūn?","¿Cincuenta? Es muy caro. ¿Treinta?"],
  ["Vendedor","لَا، يَا صَدِيقِي. أَرْبَعُونَ، وَهٰذَا تَخْفِيضٌ كَبِيرٌ.","lā, yā ṣadīqī. arbaʿūn, wa-hādhā takhfīḍun kabīr.","No, amigo. Cuarenta, y ya es un gran descuento."],
  ["Karim","خَمْسَةٌ وَثَلَاثُونَ، وَآخُذُ حَقِيبَتَيْنِ.","khamsatun wa-thalāthūn, wa-ākhudhu ḥaqībatayn.","Treinta y cinco, y me llevo dos bolsas."],
  ["Vendedor","طَيِّبٌ، اِتَّفَقْنَا! سَبْعُونَ دِرْهَمًا.","ṭayyib, ittafaqnā! sabʿūna dirhaman.","¡Bueno, trato hecho! Setenta dírhams."],
  ["Karim","تَفَضَّلْ. هَلْ عِنْدَكَ فَكَّةٌ مِنْ مِئَةٍ؟","tafaḍḍal. hal ʿindaka fakkatun min miʾa?","Aquí tiene. ¿Tiene cambio de cien?"],
  ["Vendedor","نَعَمْ، وَهٰذَا كِيسٌ لِلْهَدِيَّةِ.","naʿam, wa-hādhā kīsun li-l-hadiyya.","Sí, y aquí tiene una bolsa para el regalo."]]},
 s:[["هَلْ عِنْدَكَ فَكَّةٌ؟","hal ʿindaka fakka","¿Tiene cambio?"],["أُرِيدُ الْإِيصَالَ مِنْ فَضْلِكَ","urīdu l-īṣāla min faḍlik","Quiero el recibo, por favor."],["صَرَفْتُ كُلَّ النُّقُودِ","ṣaraftu kulla n-nuqūd","Gasté todo el dinero."],["هٰذَا غَالٍ جِدًّا","hādhā ghālin jiddan","Esto es muy caro."]],
 c:"En los zocos (أَسْوَاق) de Marruecos, Egipto o Siria regatear es normal y hasta amable: el vendedor pide alto, tú ofreces la mitad o un poco más y se llega a un punto medio. En supermercados y tiendas con precio marcado no se regatea."},

"Tiempo libre y deportes":{
 d:{set:"Sami invita a Lina a jugar el viernes.",l:[
  ["Sami","مَاذَا تَفْعَلِينَ فِي وَقْتِ الْفَرَاغِ؟","mādhā tafʿalīna fī waqti l-farāgh?","¿Qué haces en tu tiempo libre?"],
  ["Lina","أُحِبُّ السِّبَاحَةَ وَالرَّسْمَ. وَأَنْتَ؟","uḥibbu s-sibāḥata wa-r-rasm. wa-anta?","Me gusta nadar y dibujar. ¿Y tú?"],
  ["Sami","أَنَا أُحِبُّ كُرَةَ الْقَدَمِ. أَلْعَبُ مَعَ فَرِيقٍ كُلَّ جُمُعَةٍ.","anā uḥibbu kurata l-qadam. alʿabu maʿa farīqin kulla jumuʿa.","A mí me gusta el futbol. Juego con un equipo cada viernes."],
  ["Lina","هَلْ فَازَ فَرِيقُكَ الْأُسْبُوعَ الْمَاضِيَ؟","hal fāza farīquka l-usbūʿa l-māḍī?","¿Ganó tu equipo la semana pasada?"],
  ["Sami","لَا، خَسِرْنَا! هَيَّا نَلْعَبْ مَعًا يَوْمَ الْجُمُعَةِ!","lā, khasirnā! hayyā nalʿab maʿan yawma l-jumuʿa!","¡No, perdimos! ¡Vamos a jugar juntos el viernes!"],
  ["Lina","فِكْرَةٌ جَمِيلَةٌ، لٰكِنْ مَا رَأْيُكَ فِي النَّادِي الرِّيَاضِيِّ؟ فِيهِ مَسْبَحٌ.","fikratun jamīla, lākin mā raʾyuka fī n-nādī r-riyāḍiyy? fīhi masbaḥ.","Buena idea, pero ¿qué te parece el gimnasio? Tiene alberca."],
  ["Sami","مُمْتَازٌ! أَسْبَحُ وَأَسْتَرِيحُ.","mumtāz! asbaḥu wa-astarīḥ.","¡Excelente! Nado y descanso."]]},
 s:[["أُحِبُّ الرَّقْصَ وَالْمُوسِيقَى","uḥibbu r-raqṣa wa-l-mūsīqā","Me gustan el baile y la música."],["هَيَّا نَتَنَزَّهْ فِي الْحَدِيقَةِ","hayyā natanazzah fī l-ḥadīqa","Vamos a pasear al parque."],["فَازَ فَرِيقُنَا أَمْسِ","fāza farīqunā ams","Nuestro equipo ganó ayer."],["مَا رَأْيُكَ فِي هٰذَا الْفِيلْمِ؟","mā raʾyuka fī hādhā l-fīlm","¿Qué te parece esta película?"]],
 c:"El futbol (كُرَةُ الْقَدَمِ) es el deporte rey del mundo árabe: los clásicos entre Al-Ahly y Zamalek en El Cairo, o entre Raja y Wydad en Casablanca, paralizan ciudades enteras. Marruecos llegó a semifinales del Mundial de 2022, algo que celebró todo el mundo árabe."},

"Tecnología y comunicación":{
 d:{set:"A Karim se le acabó la batería y le pide ayuda a Ana.",l:[
  ["Karim","يَا آنَا، هَلْ مَعَكِ شَاحِنٌ؟ بَطَّارِيَّةُ جَوَّالِي فَارِغَةٌ.","yā Ānā, hal maʿaki shāḥin? baṭṭāriyyatu jawwālī fārigha.","Ana, ¿traes cargador? La batería de mi celular está vacía."],
  ["Ana","نَعَمْ، مَعِي. تَفَضَّلْ.","naʿam, maʿī. tafaḍḍal.","Sí, aquí traigo. Toma."],
  ["Karim","شُكْرًا. أُرِيدُ أَنْ أُرْسِلَ بَرِيدًا إِلِكْتْرُونِيًّا لِلْمُدِيرِ.","shukran. urīdu an ursila barīdan iliktrūniyyan li-l-mudīr.","Gracias. Quiero mandarle un correo al jefe."],
  ["Ana","لٰكِنَّ الْإِنْتَرْنِتَ لَا يَعْمَلُ هُنَا.","lākinna l-intarnita lā yaʿmalu hunā.","Pero el internet no funciona aquí."],
  ["Karim","حَقًّا؟ وَلَا أَعْرِفُ رَقْمَ هَاتِفِهِ!","ḥaqqan? wa-lā aʿrifu raqma hātifih!","¿En serio? ¡Y no sé su número de teléfono!"],
  ["Ana","لَا مُشْكِلَةَ، أُرْسِلُ لَكَ الرَّقْمَ الْآنَ. اِتَّصِلْ بِهِ.","lā mushkila, ursilu laka r-raqma l-ān. ittaṣil bih.","No hay problema, te mando el número ahora. Llámale."],
  ["Karim","أَنْتِ رَائِعَةٌ! أُرْسِلُ لَكِ صُورَةً مِنَ الِاجْتِمَاعِ.","anti rāʾiʿa! ursilu laki ṣūratan mina l-ijtimāʿ.","¡Eres genial! Te mando una foto de la junta."]]},
 s:[["لَا يَعْمَلُ الْإِنْتَرْنِتُ","lā yaʿmalu l-intarnit","No funciona el internet."],["لَيْسَ عِنْدِي رَصِيدٌ","laysa ʿindī raṣīd","No tengo saldo."],["اِتَّصِلْ بِي مِنْ فَضْلِكَ","ittaṣil bī min faḍlik","Llámame, por favor."],["حَمَّلْتُ الْفِيدْيُو","ḥammaltu l-fīdyū","Descargué el video."]],
 c:"En chats y redes muchos árabes escriben en «arabizi»: árabe con letras latinas y números que parecen letras: 3 = ع, 7 = ح, 2 = ء, 5 = خ. Así «مَرْحَبًا» se ve «mar7aba». Es informal; en correos de trabajo se escribe con letra árabe."},

"Cómo te sientes":{
 g:[
  {h:"¿Cómo estás? El adjetivo cambia contigo",b:"Para decir cómo te sientes basta el pronombre + adjetivo, sin verbo: <b>أَنَا تَعْبَانُ</b> (anā taʿbān) = estoy cansado. El adjetivo concuerda con la persona: una mujer dice <b>أَنَا تَعْبَانَةٌ</b>, con <b>ـة</b>. Los que terminan en <b>ـَان</b> (tipo جَوْعَان، عَطْشَان، تَعْبَان) hacen el femenino así en el uso diario. Pregunta: <b>كَيْفَ حَالُكَ؟</b> (a un hombre) / <b>كَيْفَ حَالُكِ؟</b> (a una mujer). Para «muy», <b>جِدًّا</b> va después: <b>حَزِينٌ جِدًّا</b>.",
   tb:[["","hombre","mujer"],["cansado/a","تَعْبَان · taʿbān","تَعْبَانَة · taʿbāna"],["triste","حَزِين · ḥazīn","حَزِينَة · ḥazīna"],["enojado/a","غَاضِب · ghāḍib","غَاضِبَة · ghāḍiba"],["preocupado/a","قَلِق · qaliq","قَلِقَة · qaliqa"],["contento/a","مَسْرُور · masrūr","مَسْرُورَة · masrūra"]],
   ex:[["أَنَا حَزِينَةٌ الْيَوْمَ","anā ḥazīnatun al-yawm","Hoy estoy triste (mujer)."],["هُوَ غَاضِبٌ جِدًّا","huwa ghāḍibun jiddan","Él está muy enojado."],["كَيْفَ حَالُكِ؟","kayfa ḥāluki?","¿Cómo estás? (a una mujer)"]],
   q:[{q:"Una mujer dice «estoy preocupada»:",o:["أَنَا قَلِقَةٌ","أَنَا قَلِقٌ","أَنْتِ قَلِقَةٌ"],a:0,why:"Mujer → ـة: قَلِقَة. أَنْتِ es «tú»."},{q:"«Él está muy cansado»:",o:["هُوَ تَعْبَانٌ جِدًّا","هُوَ جِدًّا تَعْبَان","هِيَ تَعْبَانَةٌ جِدًّا"],a:0,why:"جِدًّا va después del adjetivo."},{q:"Le preguntas a un hombre cómo está:",o:["كَيْفَ حَالُكَ؟","كَيْفَ حَالُكِ؟","كَيْفَ حَالِي؟"],a:0,why:"-ka a un hombre, -ki a una mujer, -ī = mi."}]},
  {h:"Tengo hambre, tengo miedo: عِنْدِي y بِـ",b:"Algunas sensaciones se dicen con un sustantivo y <b>عِنْدِي</b> («tengo»): <b>عِنْدِي صُدَاعٌ</b> = tengo dolor de cabeza, <b>عِنْدِي حُمَّى</b> = tengo fiebre. Otras se dicen con el adjetivo: <b>أَنَا جَوْعَانُ</b> = tengo hambre, <b>أَنَا عَطْشَانُ</b> = tengo sed. Para el miedo: <b>أَخَافُ مِنْ…</b> (akhāfu min) = tengo miedo de…: <b>أَخَافُ مِنَ الْكِلَابِ</b>. Y para algo que duele: <b>… يُؤْلِمُنِي</b>: <b>بَطْنِي يُؤْلِمُنِي</b> = me duele el estómago.",
   tb:[["Español","Árabe","Pronunciación"],["tengo hambre","أَنَا جَوْعَان","anā jawʿān"],["tengo sed","أَنَا عَطْشَان","anā ʿaṭshān"],["tengo sueño","عِنْدِي نُعَاس","ʿindī nuʿās"],["tengo fiebre","عِنْدِي حُمَّى","ʿindī ḥummā"],["tengo miedo de…","أَخَافُ مِنْ…","akhāfu min…"]],
   ex:[["أَنَا جَوْعَانُ جِدًّا","anā jawʿānun jiddan","Tengo mucha hambre."],["عِنْدِي أَلَمٌ فِي ظَهْرِي","ʿindī alamun fī ẓahrī","Tengo un dolor en la espalda."],["أَخَافُ مِنَ الظَّلَامِ","akhāfu mina ẓ-ẓalām","Tengo miedo de la oscuridad."]],
   q:[{q:"«Tengo sed»:",o:["أَنَا عَطْشَانُ","عِنْدِي عَطْشَان","أَنَا جَوْعَانُ"],a:0,why:"Sed = عَطْشَان (adjetivo); جَوْعَان = hambre."},{q:"«Me duele el estómago»:",o:["بَطْنِي يُؤْلِمُنِي","أَنَا بَطْنٌ","عِنْدِي بَطْنِي"],a:0,why:"La parte que duele + يُؤْلِمُنِي (me duele)."}]}
 ],
 d:{set:"Ana ve preocupado a Karim antes de un examen.",l:[
  ["Ana","مَا بِكَ يَا كَرِيمُ؟ أَنْتَ قَلِقٌ؟","mā bika yā Karīm? anta qaliq?","¿Qué tienes, Karim? ¿Estás preocupado?"],
  ["Karim","نَعَمْ، عِنْدِي امْتِحَانٌ غَدًا، وَأَنَا مُتَوَتِّرٌ جِدًّا.","naʿam, ʿindī mtiḥānun ghadan, wa-anā mutawattirun jiddan.","Sí, mañana tengo examen y estoy muy nervioso."],
  ["Ana","هَلْ نِمْتَ جَيِّدًا؟ تَبْدُو تَعْبَانَ.","hal nimta jayyidan? tabdū taʿbān.","¿Dormiste bien? Te ves cansado."],
  ["Karim","لَا، وَعِنْدِي صُدَاعٌ. وَأَنَا جَوْعَانُ أَيْضًا!","lā, wa-ʿindī ṣudāʿ. wa-anā jawʿānun ayḍan!","No, y me duele la cabeza. ¡Y también tengo hambre!"],
  ["Ana","تَعَالَ، نَأْكُلُ شَيْئًا صِحِّيًّا وَنَشْرَبُ مَاءً.","taʿāla, naʾkulu shayʾan ṣiḥḥiyyan wa-nashrabu māʾan.","Ven, comemos algo sano y tomamos agua."],
  ["Karim","شُكْرًا، أَنْتِ صَدِيقَةٌ حَقِيقِيَّةٌ. الْآنَ أَنَا مَسْرُورٌ.","shukran, anti ṣadīqatun ḥaqīqiyya. al-āna anā masrūr.","Gracias, eres una verdadera amiga. Ahora estoy contento."],
  ["Ana","لَا تَخَفْ، أَنْتَ ذَكِيٌّ. بِالتَّوْفِيقِ!","lā takhaf, anta dhakiyy. bi-t-tawfīq!","No tengas miedo, eres listo. ¡Mucha suerte!"]]},
 s:[["أَنَا تَعْبَانَةٌ جِدًّا","anā taʿbānatun jiddan","Estoy muy cansada."],["عِنْدِي صُدَاعٌ","ʿindī ṣudāʿ","Me duele la cabeza."],["أَخَافُ مِنَ الْكِلَابِ","akhāfu mina l-kilāb","Tengo miedo de los perros."],["لِمَاذَا أَنْتَ غَاضِبٌ؟","limādhā anta ghāḍib","¿Por qué estás enojado?"]],
 v:[["صُدَاع","ṣudāʿ","dolor de cabeza"],["حُمَّى","ḥummā","fiebre"]],
 c:"Si preguntas «كَيْفَ حَالُكَ؟», lo normal es contestar «الْحَمْدُ لِلّٰه» (al-ḥamdu lillāh, «gracias a Dios»), aunque el día vaya mal. Las quejas se cuentan después, ya en confianza. A un enfermo se le dice «سَلَامَتُكَ» (salāmatuk, «que te recuperes»)."},

"Verbos de todos los días":{
 d:{set:"Lina le cuenta a Sami su sábado en la medina de Fez.",l:[
  ["Sami","مَاذَا فَعَلْتِ يَوْمَ السَّبْتِ؟","mādhā faʿalti yawma s-sabt?","¿Qué hiciste el sábado?"],
  ["Lina","ذَهَبْتُ إِلَى الْمَدِينَةِ الْقَدِيمَةِ مَعَ أُخْتِي.","dhahabtu ilā l-madīnati l-qadīma maʿa ukhtī.","Fui a la ciudad vieja con mi hermana."],
  ["Sami","جَمِيلٌ! وَمَاذَا رَأَيْتُمَا؟","jamīl! wa-mādhā raʾaytumā?","¡Qué bien! ¿Y qué vieron?"],
  ["Lina","رَأَيْنَا السُّوقَ، وَاشْتَرَتْ أُخْتِي حِذَاءً أَحْمَرَ.","raʾaynā s-sūq, wa-shtarat ukhtī ḥidhāʾan aḥmar.","Vimos el mercado, y mi hermana compró unos zapatos rojos."],
  ["Sami","وَأَيْنَ أَكَلْتُمَا؟","wa-ayna akaltumā?","¿Y dónde comieron?"],
  ["Lina","أَكَلْنَا فِي مَطْعَمٍ صَغِيرٍ، وَشَرِبْنَا شَايًا بِالنَّعْنَاعِ.","akalnā fī maṭʿamin ṣaghīr, wa-sharibnā shāyan bi-n-naʿnāʿ.","Comimos en un restaurante pequeño y tomamos té con hierbabuena."],
  ["Sami","وَأَنَا بَقِيتُ فِي الْبَيْتِ وَقَرَأْتُ كِتَابًا!","wa-anā baqītu fī l-bayti wa-qaraʾtu kitāban!","¡Y yo me quedé en casa y leí un libro!"]]},
 s:[["مَاذَا فَعَلْتَ أَمْسِ؟","mādhā faʿalta ams","¿Qué hiciste ayer?"],["كَتَبْتُ رِسَالَةً لِصَدِيقِي","katabtu risālatan li-ṣadīqī","Le escribí una carta a mi amigo."],["سَاعَدَتْنِي أُمِّي","sāʿadatnī ummī","Mi mamá me ayudó."],["فَتَحْنَا الْبَابَ وَدَخَلْنَا","fataḥnā l-bāba wa-dakhalnā","Abrimos la puerta y entramos."]],
 c:"El té con hierbabuena (أَتَاي o شَايٌ بِالنَّعْنَاعِ) es el símbolo de la hospitalidad en Marruecos: se sirve desde lo alto para que haga espuma, y es costumbre aceptar al menos un vaso cuando te lo ofrecen."},

"La ciudad":{
 g:[
  {h:"No fui: مَا + pasado",b:"La forma más fácil de negar el pasado es poner <b>مَا</b> (mā) antes del verbo en pasado, sin cambiar nada más: <b>ذَهَبْتُ</b> (fui) → <b>مَا ذَهَبْتُ</b> (no fui). <b>رَأَيْتُ الْمَتْحَفَ</b> → <b>مَا رَأَيْتُ الْمَتْحَفَ</b> (no vi el museo). Es correcta y muy común al hablar, en noticias y en textos sencillos.",
   tb:[["Sí","No","Español"],["ذَهَبْتُ","مَا ذَهَبْتُ","(no) fui"],["رَأَيْنَا","مَا رَأَيْنَا","(no) vimos"],["أَكَلَ","مَا أَكَلَ","(no) comió"],["عَرَفَتْ","مَا عَرَفَتْ","(no) supo (ella)"]],
   ex:[["مَا ذَهَبْتُ إِلَى الْبَنْكِ","mā dhahabtu ilā l-bank","No fui al banco."],["مَا رَأَيْنَا الْبَحْرَ","mā raʾaynā l-baḥr","No vimos el mar."],["مَا وَجَدَ الْمَطْعَمَ","mā wajada l-maṭʿam","No encontró el restaurante."]],
   q:[{q:"«No fui a la escuela»:",o:["مَا ذَهَبْتُ إِلَى الْمَدْرَسَةِ","لَا ذَهَبْتُ إِلَى الْمَدْرَسَةِ","لَيْسَ ذَهَبْتُ إِلَى الْمَدْرَسَةِ"],a:0,why:"Pasado se niega con مَا; لَا es para el presente y لَيْسَ para frases sin verbo."},{q:"مَا رَأَيْنَا الْجِسْرَ significa…",o:["No vimos el puente.","¿Qué vimos en el puente?","Vimos el puente."],a:0,why:"مَا + pasado = negación."}]},
  {h:"لَمْ + presente cortito: el «no» elegante",b:"En el árabe escrito el pasado se niega sobre todo con <b>لَمْ</b> (lam) + el verbo en <b>presente</b>, pero con la última vocal cortada (forma <b>yazm</b>, مَجْزُوم): <b>أَذْهَبُ</b> → <b>لَمْ أَذْهَبْ</b> = no fui. Ojo: el verbo va en presente, ¡pero el sentido es pasado! Las formas que terminan en <b>ـُونَ</b> pierden la <b>ن</b>: <b>يَذْهَبُونَ</b> → <b>لَمْ يَذْهَبُوا</b> (no fueron). Los verbos con vocal larga en medio la acortan: <b>أَزُورُ</b> → <b>لَمْ أَزُرْ</b> (no visité).",
   tb:[["Presente","Con لَمْ","Español"],["أَذْهَبُ","لَمْ أَذْهَبْ","no fui"],["تَفْهَمُ","لَمْ تَفْهَمْ","no entendiste"],["يَذْهَبُونَ","لَمْ يَذْهَبُوا","no fueron"],["أَزُورُ","لَمْ أَزُرْ","no visité"]],
   ex:[["لَمْ أَزُرِ الْمَتْحَفَ","lam azuri l-matḥaf","No visité el museo."],["لَمْ يَذْهَبُوا إِلَى الشَّاطِئِ","lam yadhhabū ilā sh-shāṭiʾ","No fueron a la playa."],["لِمَاذَا لَمْ تَأْتِ؟","limādhā lam taʾti?","¿Por qué no viniste?"]],
   q:[{q:"«No fui» con لَمْ:",o:["لَمْ أَذْهَبْ","لَمْ ذَهَبْتُ","لَمْ أَذْهَبُ"],a:0,why:"لَمْ + presente con la vocal final cortada (sukūn)."},{q:"«Ellos no fueron»:",o:["لَمْ يَذْهَبُوا","لَمْ يَذْهَبُونَ","مَا يَذْهَبُونَ"],a:0,why:"Con لَمْ, ـونَ pierde la ن: يَذْهَبُوا."},{q:"لَمْ أَزُرْ significa…",o:["no visité","no visito","no visitaré"],a:0,why:"لَمْ siempre da sentido de pasado."}]}
 ],
 d:{set:"Karim le enseña su barrio a Ana, que acaba de llegar.",l:[
  ["Karim","هَلْ زُرْتِ الْمَيْدَانَ الْكَبِيرَ؟","hal zurti l-maydāna l-kabīr?","¿Ya visitaste la plaza grande?"],
  ["Ana","لَا، لَمْ أَزُرْهُ. وَصَلْتُ أَمْسِ فَقَطْ.","lā, lam azurhu. waṣaltu amsi faqaṭ.","No, no la he visitado. Llegué apenas ayer."],
  ["Karim","وَالْمَكْتَبَةُ؟ هِيَ فِي هٰذَا الشَّارِعِ.","wa-l-maktaba? hiya fī hādhā sh-shāriʿ.","¿Y la biblioteca? Está en esta calle."],
  ["Ana","مَا رَأَيْتُهَا. أَيْنَ بِالضَّبْطِ؟","mā raʾaytuhā. ayna bi-ḍ-ḍabṭ?","No la vi. ¿Dónde exactamente?"],
  ["Karim","هُنَاكَ، بِجَانِبِ الْبَنْكِ وَأَمَامَ الْمَدْرَسَةِ.","hunāka, bijānibi l-banki wa-amāma l-madrasa.","Allá, junto al banco y enfrente de la escuela."],
  ["Ana","آه! وَهَلْ هُنَاكَ مَطْعَمٌ قَرِيبٌ؟ لَمْ آكُلْ شَيْئًا الْيَوْمَ!","āh! wa-hal hunāka maṭʿamun qarīb? lam ākul shayʾan al-yawm!","¡Ah! ¿Y hay algún restaurante cerca? ¡No he comido nada hoy!"],
  ["Karim","طَبْعًا، عِنْدَ الْجِسْرِ، وَمِنْهُ نَرَى النَّهْرَ.","ṭabʿan, ʿinda l-jisr, wa-minhu narā n-nahr.","Claro, junto al puente, y desde ahí vemos el río."]]},
 s:[["مَا ذَهَبْتُ إِلَى الْبَنْكِ","mā dhahabtu ilā l-bank","No fui al banco."],["لَمْ أَزُرِ الْمَتْحَفَ بَعْدُ","lam azuri l-matḥafa baʿdu","Todavía no visito el museo."],["لِمَاذَا لَمْ تَأْتِ إِلَى الْحَدِيقَةِ؟","limādhā lam taʾti ilā l-ḥadīqa","¿Por qué no viniste al parque?"],["لَمْ نَجِدِ الشَّارِعَ","lam najidi sh-shāriʿ","No encontramos la calle."],["الْمَطْعَمُ بِجَانِبِ الْجِسْرِ","al-maṭʿamu bijānibi l-jisr","El restaurante está junto al puente."],["مَا رَأَيْتُ الْبَحْرَ أَبَدًا","mā raʾaytu l-baḥra abadan","Nunca he visto el mar."]],
 c:"Muchas ciudades árabes tienen una «medina» (الْمَدِينَةُ الْقَدِيمَة): el centro histórico amurallado, con calles estrechas, zocos y mezquitas. La de Fez es una de las zonas peatonales urbanas más grandes del mundo; es fácil perderse y lo normal es preguntar a los comerciantes."},

"Más verbos útiles":{
 g:[
  {h:"Ya lo hice: قَدْ + pasado",b:"Para decir que algo <b>ya</b> pasó y sigue importando ahora, se pone <b>قَدْ</b> (qad) antes del pasado. Con <b>وَ</b> o <b>فَ</b> se pega: <b>وَقَدْ</b>, <b>فَقَدْ</b>. Con <b>لَـ</b> suena más enfático: <b>لَقَدْ</b>. Así: <b>قَدْ أَنْهَيْتُ الْوَاجِبَ</b> = ya terminé la tarea. Al hablar también se usa <b>خَلَاص</b> o simplemente el pasado con <b>الْآنَ</b>.",
   ex:[["قَدْ وَجَدْتُ الْمِفْتَاحَ","qad wajadtu l-miftāḥ","Ya encontré la llave."],["لَقَدْ فَهِمْتُ الدَّرْسَ","laqad fahimtu d-dars","Ya entendí la lección."],["قَدْ طَبَخَتْ أُمِّي الْعَشَاءَ","qad ṭabakhat ummī l-ʿashāʾ","Mi mamá ya cocinó la cena."]],
   q:[{q:"«Ya terminé»:",o:["قَدْ أَنْهَيْتُ","لَمْ أَنْهِ","سَأُنْهِي"],a:0,why:"قَدْ + pasado = ya. لَمْ niega; سَـ es futuro."},{q:"لَقَدْ فَهِمْتُ significa…",o:["Ya entendí.","Todavía no entiendo.","Voy a entender."],a:0,why:"لَقَدْ = قَدْ con énfasis: ya."}]},
  {h:"Todavía no: لَمْ… بَعْدُ y مَا زَالَ",b:"«Todavía no» = <b>لَمْ</b> + presente cortito + <b>بَعْدُ</b> (baʿdu) al final: <b>لَمْ أَنْتَهِ بَعْدُ</b> = todavía no termino. «Todavía» (algo que sigue) = <b>مَا زَالَ</b> (mā zāla) + presente, conjugado: <b>مَا زِلْتُ أَبْحَثُ</b> = todavía estoy buscando. Formas: <b>مَا زِلْتُ</b> (yo), <b>مَا زِلْتَ</b> (tú), <b>مَا زَالَ</b> (él), <b>مَا زَالَتْ</b> (ella), <b>مَا زِلْنَا</b> (nosotros).",
   tb:[["Árabe","Pronunciación","Español"],["قَدْ أَكَلْتُ","qad akaltu","ya comí"],["لَمْ آكُلْ بَعْدُ","lam ākul baʿdu","todavía no como"],["مَا زِلْتُ آكُلُ","mā ziltu ākulu","todavía estoy comiendo"],["مَا زَالَتْ تَعْمَلُ","mā zālat taʿmalu","ella todavía trabaja"]],
   ex:[["لَمْ أَجِدْ عَمَلًا بَعْدُ","lam ajid ʿamalan baʿdu","Todavía no encuentro trabajo."],["مَا زِلْتُ أُفَكِّرُ","mā ziltu ufakkiru","Todavía lo estoy pensando."],["هَلْ نَظَّفْتَ الْبَيْتَ؟ لَيْسَ بَعْدُ","hal naẓẓafta l-bayt? laysa baʿdu","¿Ya limpiaste la casa? Todavía no."]],
   q:[{q:"«Todavía no entiendo»:",o:["لَمْ أَفْهَمْ بَعْدُ","قَدْ فَهِمْتُ","مَا فَهِمْتُ أَبَدًا"],a:0,why:"لَمْ + presente cortito + بَعْدُ = todavía no."},{q:"«Todavía estoy buscando»:",o:["مَا زِلْتُ أَبْحَثُ","لَمْ أَبْحَثْ بَعْدُ","قَدْ بَحَثْتُ"],a:0,why:"مَا زِلْتُ + presente = sigo haciéndolo."},{q:"La respuesta corta «todavía no» es…",o:["لَيْسَ بَعْدُ","قَدْ","مَا زَالَ"],a:0,why:"لَيْسَ بَعْدُ = todavía no."}]}
 ],
 d:{set:"Ana y Karim preparan una cena para sus amigos.",l:[
  ["Ana","هَلْ طَبَخْتَ الْأَرُزَّ؟","hal ṭabakhta l-aruzz?","¿Ya cocinaste el arroz?"],
  ["Karim","نَعَمْ، قَدْ طَبَخْتُهُ. وَأَنْتِ، هَلْ غَسَلْتِ الْخُضَارَ؟","naʿam, qad ṭabakhtuh. wa-anti, hal ghasalti l-khuḍār?","Sí, ya lo cociné. ¿Y tú ya lavaste las verduras?"],
  ["Ana","لَيْسَ بَعْدُ. مَا زِلْتُ أَبْحَثُ عَنِ السِّكِّينِ!","laysa baʿdu. mā ziltu abḥathu ʿani s-sikkīn!","Todavía no. ¡Sigo buscando el cuchillo!"],
  ["Karim","وَضَعْتُهُ عَلَى الطَّاوِلَةِ. وَهَلْ نَظَّفْنَا غُرْفَةَ الْجُلُوسِ؟","waḍaʿtuhu ʿalā ṭ-ṭāwila. wa-hal naẓẓafnā ghurfata l-julūs?","Lo puse en la mesa. ¿Y ya limpiamos la sala?"],
  ["Ana","لَمْ نُنَظِّفْهَا بَعْدُ. أَحْتَاجُ مُسَاعَدَتَكَ.","lam nunaẓẓifhā baʿdu. aḥtāju musāʿadatak.","Todavía no la limpiamos. Necesito tu ayuda."],
  ["Karim","طَيِّبٌ. لَقَدْ وَصَلَتْ رِسَالَةٌ مِنْ سَامِي: هُمْ فِي الطَّرِيقِ!","ṭayyib. laqad waṣalat risālatun min Sāmī: hum fī ṭ-ṭarīq!","Bueno. Acaba de llegar un mensaje de Sami: ¡ya vienen en camino!"],
  ["Ana","يَا إِلٰهِي! بِسُرْعَةٍ إِذَنْ!","yā ilāhī! bi-surʿatin idhan!","¡Dios mío! ¡Rápido, entonces!"]]},
 s:[["قَدْ أَنْهَيْتُ الْعَمَلَ","qad anhaytu l-ʿamal","Ya terminé el trabajo."],["لَمْ أَجِدِ الْمِفْتَاحَ بَعْدُ","lam ajidi l-miftāḥa baʿdu","Todavía no encuentro la llave."],["مَا زِلْتُ أَسْكُنُ فِي عَمَّانَ","mā ziltu askunu fī ʿammān","Todavía vivo en Ammán."],["لَقَدْ فَهِمْتُ الْآنَ","laqad fahimtu l-ān","Ahora sí entendí."],["هَلْ سَأَلْتَ الْمُعَلِّمَ؟ لَيْسَ بَعْدُ","hal saʾalta l-muʿallim? laysa baʿdu","¿Ya le preguntaste al maestro? Todavía no."],["مَا زَالَتْ تَطْبُخُ","mā zālat taṭbukhu","Ella todavía está cocinando."]],
 c:"«خَلَاص» (khalāṣ) es una de las palabras más usadas en todos los dialectos: significa «ya», «listo», «se acabó» o «basta», según el tono. Si alguien te sirve más comida y ya no quieres, un «خَلَاص، شُكْرًا» lo deja claro con cortesía."},

"Personas":{
 g:[
  {h:"كَانَ: «era» y «estaba» en el pasado",b:"En presente no hay verbo «ser», pero en pasado sí: <b>كَانَ</b> (kāna). Se conjuga como cualquier pasado: <b>كُنْتُ</b> (yo era/estaba), <b>كُنْتَ</b> (tú), <b>كَانَ</b> (él), <b>كَانَتْ</b> (ella), <b>كُنَّا</b> (nosotros), <b>كَانُوا</b> (ellos). La palabra que describe va en acusativo, con <b>-an</b> (ـًا): <b>كَانَ الْجَوُّ جَمِيلًا</b> = el clima estaba bonito. <b>كُنْتُ طِفْلًا</b> = yo era un niño.",
   tb:[["persona","كَانَ","ejemplo"],["أَنَا","كُنْتُ · kuntu","كُنْتُ طَالِبًا"],["أَنْتَ / أَنْتِ","كُنْتَ / كُنْتِ · kunta / kunti","كُنْتِ صَغِيرَةً"],["هُوَ","كَانَ · kāna","كَانَ مُعَلِّمًا"],["هِيَ","كَانَتْ · kānat","كَانَتْ طَبِيبَةً"],["نَحْنُ","كُنَّا · kunnā","كُنَّا جِيرَانًا"],["هُمْ","كَانُوا · kānū","كَانُوا ضُيُوفًا"]],
   ex:[["كَانَ جَدِّي مُعَلِّمًا","kāna jaddī muʿalliman","Mi abuelo era maestro."],["كُنَّا زُمَلَاءَ فِي الْعَمَلِ","kunnā zumalāʾa fī l-ʿamal","Éramos compañeros de trabajo."],["كَانَتِ الْمَرْأَةُ لَطِيفَةً","kānati l-marʾatu laṭīfa","La mujer era amable."]],
   q:[{q:"«Yo era estudiante»:",o:["كُنْتُ طَالِبًا","كَانَ طَالِبًا","أَنَا طَالِبًا"],a:0,why:"كُنْتُ = yo era; la descripción va con -an."},{q:"«Ella era doctora»:",o:["كَانَتْ طَبِيبَةً","كَانَ طَبِيبَةً","كُنْتِ طَبِيبَةٌ"],a:0,why:"Ella → كَانَتْ + acusativo طَبِيبَةً."}]},
  {h:"Antes y ahora: كَانَ + presente",b:"Para lo que hacías <b>antes, por costumbre</b> («vivía, solía jugar»), se pone <b>كَانَ</b> conjugado + el verbo en <b>presente</b> con la misma persona: <b>كُنْتُ أَلْعَبُ</b> = jugaba / solía jugar. <b>كَانَ عَمِّي يَسْكُنُ فِي حَلَب</b> = mi tío vivía en Alepo. Para contrastar con hoy: <b>فِي الْمَاضِي… أَمَّا الْآنَ فَـ…</b> (antes… pero ahora…). Palabras útiles: <b>قَبْلَ سَنَوَاتٍ</b> (hace años), <b>عِنْدَمَا كُنْتُ صَغِيرًا</b> (cuando era pequeño).",
   ex:[["كُنْتُ أَلْعَبُ مَعَ أَوْلَادِ خَالَتِي","kuntu alʿabu maʿa awlādi khālatī","Jugaba con mis primos (hijos de mi tía materna)."],["كَانَ النَّاسُ يَكْتُبُونَ رَسَائِلَ","kāna n-nāsu yaktubūna rasāʾil","La gente escribía cartas."],["كُنَّا نَزُورُ جَدَّتِي كُلَّ جُمُعَةٍ","kunnā nazūru jaddatī kulla jumuʿa","Visitábamos a mi abuela cada viernes."]],
   q:[{q:"«Yo jugaba (de niño)»:",o:["كُنْتُ أَلْعَبُ","كَانَ أَلْعَبُ","لَعِبْتُ"],a:0,why:"كَانَ y el presente van en la misma persona: كُنْتُ أَلْعَبُ."},{q:"«Mi tío vivía en Alepo»:",o:["كَانَ عَمِّي يَسْكُنُ فِي حَلَب","كَانَ عَمِّي سَكَنَ فِي حَلَب","عَمِّي يَسْكُنُ فِي حَلَب"],a:0,why:"Costumbre del pasado = كَانَ + presente."},{q:"كُنَّا نَزُورُ significa…",o:["visitábamos","visitamos ayer","visitaremos"],a:0,why:"كَانَ + presente = costumbre en el pasado."}]}
 ],
 d:{set:"La señora Salma le enseña fotos viejas a Ana.",l:[
  ["Señora","اُنْظُرِي، هٰذِهِ صُورَتِي عِنْدَمَا كُنْتُ طِفْلَةً.","unẓurī, hādhihi ṣūratī ʿindamā kuntu ṭifla.","Mira, esta es mi foto cuando era niña."],
  ["Ana","مَا أَجْمَلَكِ! وَمَنْ هٰذَا الرَّجُلُ؟","mā ajmalaki! wa-man hādhā r-rajul?","¡Qué bonita! ¿Y quién es este señor?"],
  ["Señora","هٰذَا عَمِّي. كَانَ مُعَلِّمًا، وَكَانَ النَّاسُ يُحِبُّونَهُ.","hādhā ʿammī. kāna muʿalliman, wa-kāna n-nāsu yuḥibbūnah.","Es mi tío. Era maestro, y la gente lo quería."],
  ["Ana","وَأَيْنَ كُنْتُمْ تَسْكُنُونَ؟","wa-ayna kuntum taskunūn?","¿Y dónde vivían?"],
  ["Señora","كُنَّا نَسْكُنُ فِي قَرْيَةٍ صَغِيرَةٍ. كَانَ عِنْدَنَا ضُيُوفٌ كُلَّ يَوْمٍ!","kunnā naskunu fī qaryatin ṣaghīra. kāna ʿindanā ḍuyūfun kulla yawm!","Vivíamos en un pueblo pequeño. ¡Teníamos invitados todos los días!"],
  ["Ana","وَالْآنَ؟","wa-l-ān?","¿Y ahora?"],
  ["Señora","الْآنَ أَسْكُنُ فِي الْمَدِينَةِ، وَأَحْفَادِي يَزُورُونَنِي يَوْمَ الْجُمُعَةِ.","al-āna askunu fī l-madīna, wa-aḥfādī yazūrūnanī yawma l-jumuʿa.","Ahora vivo en la ciudad, y mis nietos me visitan los viernes."]]},
 s:[["كَانَ جَدِّي رَجُلًا طَيِّبًا","kāna jaddī rajulan ṭayyiban","Mi abuelo era un buen hombre."],["كُنْتُ أَسْكُنُ فِي قَرْيَةٍ","kuntu askunu fī qarya","Yo vivía en un pueblo."],["كَانَتْ خَالَتِي تَطْبُخُ لَنَا","kānat khālatī taṭbukhu lanā","Mi tía nos cocinaba."],["كُنَّا زُمَلَاءَ فِي الْجَامِعَةِ","kunnā zumalāʾa fī l-jāmiʿa","Éramos compañeros en la universidad."],["مَنْ هٰذَا الشَّخْصُ؟","man hādhā sh-shakhṣ","¿Quién es esta persona?"],["كَانَ عِنْدَنَا ضُيُوفٌ كَثِيرُونَ","kāna ʿindanā ḍuyūfun kathīrūn","Teníamos muchos invitados."]],
 c:"El árabe tiene palabras distintas para los tíos de cada lado: عَمّ y عَمَّة son los hermanos del papá; خَال y خَالَة, los de la mamá. Por eso «primo» se dice según quién es: ابْنُ عَمِّي (hijo de mi tío paterno), ابْنُ خَالِي (hijo de mi tío materno), etc."},

"Días, tiempo y clima":{
 g:[
  {h:"El futuro: سَـ y سَوْفَ + presente",b:"El futuro es muy fácil: se pega <b>سَـ</b> (sa-) al verbo en presente: <b>أَذْهَبُ</b> (voy) → <b>سَأَذْهَبُ</b> (iré, voy a ir). También existe <b>سَوْفَ</b> (sawfa), suelto, para un futuro más lejano o más formal: <b>سَوْفَ أُسَافِرُ</b>. Palabras de tiempo: <b>غَدًا</b> (mañana), <b>بَعْدَ غَدٍ</b> (pasado mañana), <b>الْأُسْبُوعَ الْقَادِمَ</b> (la próxima semana), <b>الشَّهْرَ الْقَادِمَ</b>, <b>السَّنَةَ الْقَادِمَةَ</b>.",
   tb:[["Presente","Futuro","Español"],["أَذْهَبُ","سَأَذْهَبُ","iré"],["تَعْمَلُ","سَتَعْمَلُ","trabajarás"],["يُسَافِرُ","سَيُسَافِرُ","viajará"],["نَزُورُ","سَنَزُورُ","visitaremos"]],
   ex:[["سَأَزُورُكَ يَوْمَ الْخَمِيسِ","saʾazūruka yawma l-khamīs","Te visitaré el jueves."],["سَيَكُونُ الْجَوُّ حَارًّا غَدًا","sayakūnu l-jawwu ḥārran ghadan","Mañana hará calor."],["سَوْفَ نُسَافِرُ السَّنَةَ الْقَادِمَةَ","sawfa nusāfiru s-sanata l-qādima","Viajaremos el próximo año."]],
   q:[{q:"«Iré»:",o:["سَأَذْهَبُ","ذَهَبْتُ","أَذْهَبُ"],a:0,why:"سَـ + presente = futuro."},{q:"«La próxima semana»:",o:["الْأُسْبُوعَ الْقَادِمَ","الْأُسْبُوعَ الْمَاضِيَ","هٰذَا الْأُسْبُوعَ"],a:0,why:"قَادِم = próximo; مَاضٍ = pasado."},{q:"سَيَكُونُ الْجَوُّ بَارِدًا significa…",o:["Hará frío.","Hacía frío.","Hace frío."],a:0,why:"سَيَكُونُ = será/estará (futuro de كَانَ)."}]},
  {h:"No lo haré: لَنْ + presente",b:"El futuro se niega con <b>لَنْ</b> (lan) + presente, y la última vocal cambia de <b>u</b> a <b>a</b> (forma <b>naṣb</b>, مَنْصُوب): <b>أَذْهَبُ</b> → <b>لَنْ أَذْهَبَ</b> = no iré. ¡Sin سَـ! Las formas en <b>ـُونَ</b> pierden la ن: <b>لَنْ يَأْتُوا</b> = no vendrán. Para el clima del futuro se usa <b>سَيَكُونُ</b>: <b>سَيَكُونُ الْجَوُّ مُمْطِرًا</b> = va a estar lluvioso. Y para predecir: <b>سَتُمْطِرُ</b> = va a llover.",
   ex:[["لَنْ أَعْمَلَ يَوْمَ الْجُمُعَةِ","lan aʿmala yawma l-jumuʿa","No trabajaré el viernes."],["لَنْ تُمْطِرَ الْيَوْمَ","lan tumṭira l-yawm","Hoy no va a llover."],["لَنْ يَأْتُوا هٰذَا الشَّهْرَ","lan yaʾtū hādhā sh-shahr","No vendrán este mes."]],
   q:[{q:"«No iré»:",o:["لَنْ أَذْهَبَ","لَنْ سَأَذْهَبُ","لَا سَأَذْهَبُ"],a:0,why:"لَنْ + presente con -a final; nunca junto con سَـ."},{q:"«Ellos no vendrán»:",o:["لَنْ يَأْتُوا","لَنْ يَأْتُونَ","لَمْ يَأْتُوا"],a:0,why:"Con لَنْ, ـونَ pierde la ن. لَمْ sería pasado."}]}
 ],
 d:{set:"Lina y Sami planean un paseo al desierto de Wadi Rum.",l:[
  ["Lina","مَاذَا سَتَفْعَلُ فِي نِهَايَةِ الْأُسْبُوعِ؟","mādhā satafʿalu fī nihāyati l-usbūʿ?","¿Qué vas a hacer el fin de semana?"],
  ["Sami","سَأَذْهَبُ إِلَى وَادِي رَم يَوْمَ الْخَمِيسِ. تَعَالَيْ مَعِي!","saʾadhhabu ilā Wādī Ram yawma l-khamīs. taʿālay maʿī!","Voy a ir a Wadi Rum el jueves. ¡Ven conmigo!"],
  ["Lina","وَكَيْفَ سَيَكُونُ الْجَوُّ؟","wa-kayfa sayakūnu l-jaww?","¿Y cómo va a estar el clima?"],
  ["Sami","سَيَكُونُ مُشْمِسًا فِي الصَّبَاحِ، وَبَارِدًا فِي اللَّيْلِ.","sayakūnu mushmisan fī ṣ-ṣabāḥ, wa-bāridan fī l-layl.","Va a estar soleado en la mañana y frío en la noche."],
  ["Lina","وَهَلْ سَتُمْطِرُ؟","wa-hal satumṭir?","¿Y va a llover?"],
  ["Sami","لَا، لَنْ تُمْطِرَ، لٰكِنْ سَتَكُونُ هُنَاكَ رِيحٌ قَوِيَّةٌ.","lā, lan tumṭir, lākin satakūnu hunāka rīḥun qawiyya.","No, no va a llover, pero va a haber viento fuerte."],
  ["Lina","طَيِّبٌ، سَآتِي! لٰكِنْ لَنْ أَنَامَ فِي خَيْمَةٍ!","ṭayyib, saʾātī! lākin lan anāma fī khayma!","¡Bueno, voy! ¡Pero no voy a dormir en una tienda de campaña!"]]},
 s:[["سَأُسَافِرُ الشَّهْرَ الْقَادِمَ","saʾusāfiru sh-shahra l-qādim","Voy a viajar el próximo mes."],["سَيَكُونُ الْجَوُّ بَارِدًا غَدًا","sayakūnu l-jawwu bāridan ghadan","Mañana hará frío."],["لَنْ أَعْمَلَ يَوْمَ الْجُمُعَةِ","lan aʿmala yawma l-jumuʿa","No voy a trabajar el viernes."],["سَوْفَ نَزُورُكُمْ فِي الصَّيْفِ","sawfa nazūrukum fī ṣ-ṣayf","Los visitaremos en el verano."],["هَلْ سَتُمْطِرُ الْيَوْمَ؟","hal satumṭiru l-yawm","¿Va a llover hoy?"],["الرِّيحُ قَوِيَّةٌ فِي اللَّيْلِ","ar-rīḥu qawiyyatun fī l-layl","El viento es fuerte en la noche."]],
 c:"Al hablar de planes, casi todos los árabes añaden «إِنْ شَاءَ اللّٰه» (in shāʾa llāh, «si Dios quiere»): «سَأَزُورُكَ غَدًا إِنْ شَاءَ اللّٰه». Es costumbre incluso entre no creyentes, y a veces, según el tono, significa «tal vez»."},

"Cómo son las cosas":{
 g:[
  {h:"Más grande que: أَفْعَلُ مِنْ",b:"El comparativo se forma metiendo la raíz de tres letras en el molde <b>أَفْعَل</b> (afʿal) + <b>مِنْ</b> (que): <b>كَبِير</b> → <b>أَكْبَرُ مِنْ</b> = más grande que; <b>سَهْل</b> → <b>أَسْهَلُ مِنْ</b>; <b>سَرِيع</b> → <b>أَسْرَعُ مِنْ</b>. ¡No cambia nunca! Ni con femenino ni con plural: <b>الْعَرَبِيَّةُ أَصْعَبُ مِنَ الْإِنْجِلِيزِيَّةِ</b>. Si la raíz tiene dos letras iguales, se juntan: <b>مُهِمّ</b> → <b>أَهَمُّ</b>; <b>جَدِيد</b> → <b>أَجَدُّ</b>. Si termina en ي/و: <b>غَالٍ</b> → <b>أَغْلَى</b>.",
   tb:[["Adjetivo","Comparativo","Español"],["كَبِير · kabīr","أَكْبَر · akbar","más grande"],["صَغِير · ṣaghīr","أَصْغَر · aṣghar","más pequeño"],["سَهْل · sahl","أَسْهَل · ashal","más fácil"],["قَوِيّ · qawiyy","أَقْوَى · aqwā","más fuerte"],["مُهِمّ · muhimm","أَهَمّ · ahamm","más importante"],["غَالٍ · ghālin","أَغْلَى · aghlā","más caro"]],
   ex:[["الْقِطَارُ أَسْرَعُ مِنَ الْحَافِلَةِ","al-qiṭāru asraʿu mina l-ḥāfila","El tren es más rápido que el autobús."],["أُخْتِي أَكْبَرُ مِنِّي","ukhtī akbaru minnī","Mi hermana es mayor que yo."],["هٰذَا الْمَطْعَمُ أَغْلَى مِنْ ذٰلِكَ","hādhā l-maṭʿamu aghlā min dhālik","Este restaurante es más caro que ese."]],
   q:[{q:"«Más fácil que»:",o:["أَسْهَلُ مِنْ","سَهْلٌ مِنْ","أَكْثَرُ سَهْلٌ"],a:0,why:"Molde أَفْعَل: س ه ل → أَسْهَل."},{q:"«Mi hermana es más alta (larga) que yo»:",o:["أُخْتِي أَطْوَلُ مِنِّي","أُخْتِي طُولَى مِنِّي","أُخْتِي أَطْوَلَةٌ مِنِّي"],a:0,why:"El comparativo no cambia para femenino: أَطْوَل."},{q:"«Más importante»:",o:["أَهَمُّ","أَمْهَمُ","أَكْثَرُ مُهِمّ"],a:0,why:"Raíz هـ م م: las dos م se juntan → أَهَمّ."}]},
  {h:"Cuando no cabe en el molde: أَكْثَرُ + sustantivo",b:"Los adjetivos largos (de más de tres letras de raíz o con forma especial, como <b>مُفِيد</b>, <b>مُمْتِع</b>, <b>مُتَوَتِّر</b>) no entran en el molde. Entonces se usa <b>أَكْثَرُ</b> (más) o <b>أَقَلُّ</b> (menos) + el sustantivo abstracto en acusativo (-an): <b>أَكْثَرُ إِفَادَةً</b> = más útil, <b>أَكْثَرُ إِزْعَاجًا</b> = más molesto. Para colores y defectos también: <b>أَكْثَرُ احْمِرَارًا</b>. Igualdad: <b>مِثْلُ</b> (como): <b>هُوَ طَوِيلٌ مِثْلَ أَبِيهِ</b> = es alto como su papá.",
   ex:[["هٰذَا الْكِتَابُ أَكْثَرُ فَائِدَةً","hādhā l-kitābu aktharu fāʾida","Este libro es más útil."],["الْمَدِينَةُ أَقَلُّ هُدُوءًا مِنَ الْقَرْيَةِ","al-madīnatu aqallu hudūʾan mina l-qarya","La ciudad es menos tranquila que el pueblo."],["أَخِي ذَكِيٌّ مِثْلَ أَبِي","akhī dhakiyyun mithla abī","Mi hermano es listo como mi papá."]],
   q:[{q:"«Más útil»:",o:["أَكْثَرُ فَائِدَةً","أَفْيَدُ مِنْ","مُفِيدٌ أَكْثَرُ"],a:0,why:"مُفِيد no cabe en أَفْعَل: أَكْثَرُ + sustantivo en -an."},{q:"«Como su papá»:",o:["مِثْلَ أَبِيهِ","مِنْ أَبِيهِ","أَكْثَرُ أَبِيهِ"],a:0,why:"مِثْلَ = como (igualdad)."}]}
 ],
 d:{set:"Karim y Ana eligen entre dos departamentos para rentar.",l:[
  ["Karim","أَيُّ شَقَّةٍ أَحْسَنُ فِي رَأْيِكِ؟","ayyu shaqqatin aḥsanu fī raʾyik?","¿Qué departamento es mejor, en tu opinión?"],
  ["Ana","الشَّقَّةُ الْأُولَى أَكْبَرُ وَأَنْظَفُ.","ash-shaqqatu l-ūlā akbaru wa-anẓaf.","El primero es más grande y más limpio."],
  ["Karim","صَحِيحٌ، لٰكِنَّهَا أَغْلَى مِنَ الثَّانِيَةِ.","ṣaḥīḥ, lākinnahā aghlā mina th-thāniya.","Es cierto, pero es más caro que el segundo."],
  ["Ana","وَالثَّانِيَةُ أَقْرَبُ مِنْ عَمَلِكَ، أَلَيْسَ كَذٰلِكَ؟","wa-th-thāniyatu aqrabu min ʿamalik, a-laysa kadhālik?","Y el segundo está más cerca de tu trabajo, ¿no?"],
  ["Karim","نَعَمْ، وَالطَّرِيقُ أَسْهَلُ وَأَسْرَعُ.","naʿam, wa-ṭ-ṭarīqu ashalu wa-asraʿ.","Sí, y el camino es más fácil y más rápido."],
  ["Ana","لٰكِنَّ الشَّارِعَ هُنَاكَ أَكْثَرُ ضَجِيجًا.","lākinna sh-shāriʿa hunāka aktharu ḍajījan.","Pero la calle de allá es más ruidosa."],
  ["Karim","الْوَقْتُ أَهَمُّ مِنَ الْهُدُوءِ. سَآخُذُ الثَّانِيَةَ!","al-waqtu ahammu mina l-hudūʾ. saʾākhudhu th-thāniya!","El tiempo es más importante que la tranquilidad. ¡Me quedo con el segundo!"]]},
 s:[["الْقِطَارُ أَسْرَعُ مِنَ الْحَافِلَةِ","al-qiṭāru asraʿu mina l-ḥāfila","El tren es más rápido que el autobús."],["أَخِي أَصْغَرُ مِنِّي","akhī aṣgharu minnī","Mi hermano es menor que yo."],["الصِّحَّةُ أَهَمُّ مِنَ الْمَالِ","aṣ-ṣiḥḥatu ahammu mina l-māl","La salud es más importante que el dinero."],["هٰذَا الْفُنْدُقُ أَغْلَى مِنْ ذٰلِكَ","hādhā l-funduqu aghlā min dhālik","Este hotel es más caro que ese."],["الْعَرَبِيَّةُ لَيْسَتْ أَصْعَبَ مِنَ الصِّينِيَّةِ","al-ʿarabiyyatu laysat aṣʿaba mina ṣ-ṣīniyya","El árabe no es más difícil que el chino."],["هِيَ ذَكِيَّةٌ مِثْلَ أُمِّهَا","hiya dhakiyyatun mithla ummihā","Ella es lista como su mamá."]],
 v:[["شَقَّة","shaqqa","departamento"],["ضَجِيج","ḍajīj","ruido"]],
 c:"El molde أَفْعَل aparece en una de las frases más oídas del mundo árabe: «اللّٰهُ أَكْبَر» (Allāhu akbar), «Dios es más grande», que abre la llamada a la oración cinco veces al día."},

"Animales":{
 g:[
  {h:"El más…: أَفْعَلُ + sustantivo",b:"El superlativo usa el mismo molde <b>أَفْعَل</b>, pero sin <b>مِنْ</b> y seguido de un sustantivo:<br>· con un sustantivo <b>singular indefinido</b>: <b>أَكْبَرُ حَيَوَانٍ</b> = el animal más grande<br>· con un <b>plural definido</b>: <b>أَكْبَرُ الْحَيَوَانَاتِ</b> = el más grande de los animales<br>Las dos significan lo mismo. Con pronombre: <b>أَحْسَنُهُمْ</b> = el mejor de ellos. «El mejor» se dice con <b>أَحْسَن</b> o <b>أَفْضَل</b>, «el peor» con <b>أَسْوَأ</b>.",
   tb:[["Forma","Árabe","Español"],["+ singular","أَسْرَعُ حَيَوَانٍ","el animal más rápido"],["+ plural con الـ","أَسْرَعُ الْحَيَوَانَاتِ","el más rápido de los animales"],["+ pronombre","أَسْرَعُهُمْ","el más rápido de ellos"],["mejor","أَفْضَلُ مَطْعَمٍ","el mejor restaurante"]],
   ex:[["الْفَهْدُ أَسْرَعُ حَيَوَانٍ فِي الْعَالَمِ","al-fahdu asraʿu ḥayawānin fī l-ʿālam","El guepardo es el animal más rápido del mundo."],["هٰذَا أَفْضَلُ مَطْعَمٍ فِي الْمَدِينَةِ","hādhā afḍalu maṭʿamin fī l-madīna","Este es el mejor restaurante de la ciudad."],["الْقَاهِرَةُ أَكْبَرُ الْمُدُنِ الْعَرَبِيَّةِ","al-qāhiratu akbaru l-muduni l-ʿarabiyya","El Cairo es la más grande de las ciudades árabes."]],
   q:[{q:"«El animal más grande»:",o:["أَكْبَرُ حَيَوَانٍ","الْحَيَوَانُ أَكْبَرُ","أَكْبَرُ مِنْ حَيَوَانٍ"],a:0,why:"أَفْعَل + singular indefinido = el más…"},{q:"«El mejor de los estudiantes»:",o:["أَفْضَلُ الطُّلَّابِ","أَفْضَلُ مِنَ الطُّلَّابِ","الطُّلَّابُ أَفْضَلُ"],a:0,why:"أَفْعَل + plural definido."},{q:"«La peor película»:",o:["أَسْوَأُ فِيلْمٍ","أَحْسَنُ فِيلْمٍ","أَكْبَرُ فِيلْمٍ"],a:0,why:"أَسْوَأ = peor; أَحْسَن = mejor."}]},
  {h:"الْأَكْبَرُ y الْكُبْرَى: el más… con artículo",b:"Cuando el superlativo va <b>después</b> del sustantivo, como adjetivo, lleva <b>الـ</b> y concuerda: masculino <b>الْأَكْبَرُ</b>, femenino <b>الْكُبْرَى</b>. <b>أَخِي الْأَكْبَرُ</b> = mi hermano mayor; <b>أُخْتِي الْكُبْرَى</b> = mi hermana mayor; <b>أُخْتِي الصُّغْرَى</b> = mi hermana menor. Aparece en nombres famosos: <b>الْحَرْبُ الْعَالَمِيَّةُ الْكُبْرَى</b>, <b>آسْيَا الصُّغْرَى</b> (Asia Menor).",
   tb:[["","masculino","femenino"],["el mayor / más grande","الْأَكْبَر · al-akbar","الْكُبْرَى · al-kubrā"],["el menor / más pequeño","الْأَصْغَر · al-aṣghar","الصُّغْرَى · aṣ-ṣughrā"],["el mejor","الْأَفْضَل · al-afḍal","الْفُضْلَى · al-fuḍlā"]],
   ex:[["أَخِي الْأَكْبَرُ طَبِيبٌ","akhī l-akbaru ṭabīb","Mi hermano mayor es doctor."],["بِنْتِي الصُّغْرَى تُحِبُّ الْقِطَطَ","bintī ṣ-ṣughrā tuḥibbu l-qiṭaṭ","Mi hija menor ama a los gatos."]],
   q:[{q:"«Mi hermana mayor»:",o:["أُخْتِي الْكُبْرَى","أُخْتِي الْأَكْبَرُ","أُخْتِي أَكْبَرُ"],a:0,why:"Femenino con الـ: الْكُبْرَى."},{q:"«Mi hermano menor»:",o:["أَخِي الْأَصْغَرُ","أَخِي الصُّغْرَى","أَخِي أَصْغَرُ مِنْ"],a:0,why:"Masculino con الـ: الْأَصْغَر."}]}
 ],
 d:{set:"Lina lleva a su sobrino Rami al zoológico.",l:[
  ["Rami","يَا خَالَتِي، مَا أَكْبَرُ حَيَوَانٍ هُنَا؟","yā khālatī, mā akbaru ḥayawānin hunā?","Tía, ¿cuál es el animal más grande de aquí?"],
  ["Lina","الْفِيلُ. هُوَ أَكْبَرُ حَيَوَانٍ عَلَى الْأَرْضِ.","al-fīl. huwa akbaru ḥayawānin ʿalā l-arḍ.","El elefante. Es el animal más grande sobre la tierra."],
  ["Rami","وَمَا أَسْرَعُ حَيَوَانٍ؟ النَّمِرُ؟","wa-mā asraʿu ḥayawān? an-namir?","¿Y cuál es el más rápido? ¿El tigre?"],
  ["Lina","لَا، الْفَهْدُ أَسْرَعُ مِنَ النَّمِرِ. هُوَ أَسْرَعُ الْحَيَوَانَاتِ.","lā, al-fahdu asraʿu mina n-namir. huwa asraʿu l-ḥayawānāt.","No, el guepardo es más rápido que el tigre. Es el más rápido de los animales."],
  ["Rami","وَأَنَا أُحِبُّ السُّلَحْفَاةَ! هِيَ أَبْطَأُ حَيَوَانٍ، لٰكِنَّهَا أَجْمَلُهُمْ.","wa-anā uḥibbu s-sulaḥfāh! hiya abṭaʾu ḥayawānin, lākinnahā ajmaluhum.","¡Y a mí me encanta la tortuga! Es el animal más lento, pero el más bonito de todos."],
  ["Lina","وَأَخُوكَ الْأَكْبَرُ يُحِبُّ الثَّعَابِينَ!","wa-akhūka l-akbaru yuḥibbu th-thaʿābīn!","¡Y a tu hermano mayor le gustan las serpientes!"],
  ["Rami","أَنَا أَخَافُ مِنْهَا. هِيَ أَسْوَأُ شَيْءٍ هُنَا!","anā akhāfu minhā. hiya aswaʾu shayʾin hunā!","Yo les tengo miedo. ¡Son lo peor de aquí!"]]},
 s:[["الْفِيلُ أَكْبَرُ حَيَوَانٍ","al-fīlu akbaru ḥayawān","El elefante es el animal más grande."],["هٰذَا أَفْضَلُ يَوْمٍ فِي حَيَاتِي","hādhā afḍalu yawmin fī ḥayātī","Este es el mejor día de mi vida."],["أُخْتِي الصُّغْرَى تُحِبُّ الْفَرَاشَاتِ","ukhtī ṣ-ṣughrā tuḥibbu l-farāshāt","A mi hermana menor le gustan las mariposas."],["أَخِي الْأَكْبَرُ يَسْكُنُ فِي دُبَيّ","akhī l-akbaru yaskunu fī dubayy","Mi hermano mayor vive en Dubái."],["السُّلَحْفَاةُ أَبْطَأُ الْحَيَوَانَاتِ","as-sulaḥfātu abṭaʾu l-ḥayawānāt","La tortuga es el más lento de los animales."],["الذِّئْبُ أَقْوَى مِنَ الثَّعْلَبِ","adh-dhiʾbu aqwā mina th-thaʿlab","El lobo es más fuerte que el zorro."]],
 v:[["فِيل","fīl","elefante"],["فَهْد","fahd","guepardo"]],
 c:"El camello (جَمَل) tiene en árabe decenas de palabras según su edad, color o carácter, y la palabra «نَاقَة» (camella) es símbolo de paciencia en la poesía antigua. El halcón (صَقْر) es emblema nacional en los Emiratos y Arabia Saudita."},

"La casa":{
 g:[
  {h:"Se puede: يُمْكِنُ أَنْ + presente con -a",b:"Para «poder» se usa la expresión fija <b>يُمْكِنُ</b> (yumkinu, «es posible») + <b>أَنْ</b> + verbo en presente con la vocal final <b>a</b> (forma <b>naṣb</b>): <b>يُمْكِنُ أَنْ أَدْخُلَ؟</b> = ¿puedo pasar? Para decir quién puede, se añade un pronombre: <b>يُمْكِنُنِي</b> (puedo), <b>يُمْكِنُكَ / يُمْكِنُكِ</b> (puedes). Negativo: <b>لَا يُمْكِنُ</b>. Después de <b>أَنْ</b>, las formas en <b>ـُونَ</b> y <b>ـِينَ</b> pierden la ن: <b>تَسْتَطِيعِينَ أَنْ تَجْلِسِي</b>. También existe <b>أَسْتَطِيعُ أَنْ</b> = soy capaz de.",
   tb:[["Árabe","Pronunciación","Español"],["يُمْكِنُ أَنْ…","yumkinu an…","se puede…"],["يُمْكِنُنِي أَنْ أَفْتَحَ","yumkinunī an aftaḥa","puedo abrir"],["هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي؟","hal yumkinuka an tusāʿidanī?","¿puedes ayudarme?"],["لَا يُمْكِنُ","lā yumkin","no se puede"],["أَسْتَطِيعُ أَنْ أَسْبَحَ","astaṭīʿu an asbaḥa","sé / puedo nadar"]],
   ex:[["هَلْ يُمْكِنُ أَنْ أَفْتَحَ النَّافِذَةَ؟","hal yumkinu an aftaḥa n-nāfidha?","¿Puedo abrir la ventana?"],["يُمْكِنُكَ أَنْ تَجْلِسَ هُنَا","yumkinuka an tajlisa hunā","Puedes sentarte aquí."],["لَا أَسْتَطِيعُ أَنْ أَنَامَ","lā astaṭīʿu an anāma","No puedo dormir."]],
   q:[{q:"«¿Puedo pasar?»:",o:["هَلْ يُمْكِنُ أَنْ أَدْخُلَ؟","هَلْ يُمْكِنُ أَنْ أَدْخُلُ؟","هَلْ يُمْكِنُ دَخَلْتُ؟"],a:0,why:"Después de أَنْ el presente termina en -a: أَدْخُلَ."},{q:"«¿Puedes ayudarme?» (a un hombre):",o:["هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي؟","هَلْ يُمْكِنُنِي أَنْ أُسَاعِدَكَ؟","هَلْ تُسَاعِدُنِي أَمْسِ؟"],a:0,why:"يُمْكِنُكَ = puedes; يُمْكِنُنِي = puedo."}]},
  {h:"Hay que: يَجِبُ أَنْ y لَازِم",b:"Obligación: <b>يَجِبُ أَنْ</b> (yajibu an, «es necesario que») + presente con -a: <b>يَجِبُ أَنْ أُنَظِّفَ الْمَطْبَخَ</b> = tengo que limpiar la cocina. Con persona: <b>يَجِبُ عَلَيْكَ أَنْ…</b> = tú tienes que… Prohibición: <b>لَا يَجِبُ أَنْ…</b> = no debes… y, más fuerte, <b>مَمْنُوعٌ</b> (prohibido). Al hablar, en casi todos los países se dice <b>لَازِم</b> (lāzim): <b>لَازِمْ أَرُوح</b> = tengo que irme (dialecto). En el árabe estándar escrito, mejor <b>يَجِبُ</b>.",
   ex:[["يَجِبُ أَنْ نُغْلِقَ الْبَابَ","yajibu an nughliqa l-bāb","Tenemos que cerrar la puerta."],["يَجِبُ عَلَيْكَ أَنْ تَسْتَرِيحَ","yajibu ʿalayka an tastarīḥa","Tienes que descansar."],["مَمْنُوعٌ التَّدْخِينُ فِي الْبَيْتِ","mamnūʿun at-tadkhīnu fī l-bayt","Prohibido fumar en la casa."]],
   q:[{q:"«Tengo que limpiar»:",o:["يَجِبُ أَنْ أُنَظِّفَ","يَجِبُ أُنَظِّفُ","يُمْكِنُ أَنْ أُنَظِّفَ"],a:0,why:"يَجِبُ أَنْ + presente con -a. يُمْكِنُ es «se puede»."},{q:"«Prohibido»:",o:["مَمْنُوع","لَازِم","مُمْكِن"],a:0,why:"مَمْنُوع = prohibido; لَازِم = necesario; مُمْكِن = posible."}]}
 ],
 d:{set:"Karim llega como inquilino nuevo y el dueño le explica las reglas.",l:[
  ["Señor","أَهْلًا بِكَ! هٰذَا الْمَطْبَخُ، وَهٰذِهِ الثَّلَّاجَةُ الْجَدِيدَةُ.","ahlan bik! hādhā l-maṭbakh, wa-hādhihi th-thallājatu l-jadīda.","¡Bienvenido! Esta es la cocina y este es el refrigerador nuevo."],
  ["Karim","شُكْرًا. هَلْ يُمْكِنُ أَنْ أَسْتَعْمِلَ الْحَدِيقَةَ؟","shukran. hal yumkinu an astaʿmila l-ḥadīqa?","Gracias. ¿Puedo usar el jardín?"],
  ["Señor","طَبْعًا، يُمْكِنُكَ أَنْ تَجْلِسَ فِيهَا كُلَّ مَسَاءٍ.","ṭabʿan, yumkinuka an tajlisa fīhā kulla masāʾ.","Claro, puedes sentarte ahí todas las tardes."],
  ["Karim","وَهَلْ هُنَاكَ قَوَاعِدُ؟","wa-hal hunāka qawāʿid?","¿Y hay reglas?"],
  ["Señor","يَجِبُ أَنْ تُطْفِئَ الْمِصْبَاحَ فِي الدَّرَجِ، وَمَمْنُوعٌ التَّدْخِينُ.","yajibu an tuṭfiʾa l-miṣbāḥa fī d-daraj, wa-mamnūʿun at-tadkhīn.","Tienes que apagar la lámpara de la escalera, y está prohibido fumar."],
  ["Karim","لَا مُشْكِلَةَ، أَنَا لَا أُدَخِّنُ. وَالدُّشُّ؟ لَا يَعْمَلُ جَيِّدًا.","lā mushkila, anā lā udakhkhin. wa-d-dush? lā yaʿmalu jayyidan.","No hay problema, no fumo. ¿Y la regadera? No funciona bien."],
  ["Señor","آسِفٌ! يَجِبُ عَلَيَّ أَنْ أُصْلِحَهُ. سَآتِي غَدًا.","āsif! yajibu ʿalayya an uṣliḥah. saʾātī ghadan.","¡Perdón! Tengo que arreglarla. Vengo mañana."]]},
 s:[["هَلْ يُمْكِنُ أَنْ أَفْتَحَ النَّافِذَةَ؟","hal yumkinu an aftaḥa n-nāfidha","¿Puedo abrir la ventana?"],["يَجِبُ أَنْ نُنَظِّفَ الْبَيْتَ","yajibu an nunaẓẓifa l-bayt","Tenemos que limpiar la casa."],["لَا أَسْتَطِيعُ أَنْ أَنَامَ","lā astaṭīʿu an anām","No puedo dormir."],["يُمْكِنُكَ أَنْ تَجْلِسَ هُنَا","yumkinuka an tajlisa hunā","Puedes sentarte aquí."],["مَمْنُوعٌ التَّدْخِينُ","mamnūʿun at-tadkhīn","Prohibido fumar."],["الْمِصْبَاحُ فَوْقَ الْمِرْآةِ","al-miṣbāḥu fawqa l-mirʾāh","La lámpara está arriba del espejo."]],
 c:"Al entrar a una casa árabe se suele decir «السَّلَامُ عَلَيْكُم» y muchas familias se quitan los zapatos en la entrada. El anfitrión responde «تَفَضَّلْ» (tafaḍḍal, «pasa, adelante») y casi siempre ofrece café o té de inmediato."},

"El cuerpo":{
 g:[
  {h:"¡Haz!: el imperativo",b:"El imperativo sale del presente de «tú»: se quita <b>تَـ</b> y se corta la vocal final. Si lo que queda empieza con dos consonantes, se pone delante <b>اِ</b> (i) o <b>اُ</b> (u si la vocal de en medio es u): <b>تَشْرَبُ</b> → <b>اِشْرَبْ</b> (¡bebe!), <b>تَكْتُبُ</b> → <b>اُكْتُبْ</b>, <b>تَغْسِلُ</b> → <b>اِغْسِلْ</b>. A una mujer se añade <b>ـِي</b>: <b>اِشْرَبِي</b>; a varios, <b>ـُوا</b>: <b>اِشْرَبُوا</b>. Los verbos que empiezan con <b>تُـ</b> (forma IV) usan <b>أَ</b>: <b>تُرْسِلُ</b> → <b>أَرْسِلْ</b>. Y los de vocal larga en medio la acortan: <b>تَقُولُ</b> → <b>قُلْ</b>, <b>تَنَامُ</b> → <b>نَمْ</b>.",
   tb:[["Presente (tú)","a un hombre","a una mujer","a varios"],["تَشْرَبُ","اِشْرَبْ","اِشْرَبِي","اِشْرَبُوا"],["تَكْتُبُ","اُكْتُبْ","اُكْتُبِي","اُكْتُبُوا"],["تَجْلِسُ","اِجْلِسْ","اِجْلِسِي","اِجْلِسُوا"],["تَنَامُ","نَمْ","نَامِي","نَامُوا"],["تُرْسِلُ","أَرْسِلْ","أَرْسِلِي","أَرْسِلُوا"]],
   ex:[["اِغْسِلْ يَدَيْكَ","ighsil yadayk","Lávate las manos."],["اِشْرَبِي مَاءً كَثِيرًا","ishrabī māʾan kathīran","Toma mucha agua (a una mujer)."],["اِفْتَحُوا الْكُتُبَ","iftaḥū l-kutub","Abran los libros."]],
   q:[{q:"«¡Siéntate!» (a un hombre):",o:["اِجْلِسْ","تَجْلِسُ","جَلَسَ"],a:0,why:"تَجْلِسُ sin تَـ y con la vocal cortada + اِ = اِجْلِسْ."},{q:"«¡Escribe!» (a una mujer):",o:["اُكْتُبِي","اُكْتُبْ","تَكْتُبِينَ"],a:0,why:"A una mujer se añade ـِي."},{q:"«¡Duerme!» (a un hombre):",o:["نَمْ","اِنَامْ","نَامُوا"],a:0,why:"تَنَامُ → نَمْ: la vocal larga se acorta. نَامُوا es para varios."}]},
  {h:"¡No hagas!: لَا + presente cortito",b:"El imperativo negativo no usa el imperativo: es <b>لَا</b> + el presente de «tú» con la vocal final cortada (<b>yazm</b>): <b>لَا تَشْرَبْ</b> = no bebas, <b>لَا تَأْكُلْ كَثِيرًا</b> = no comas mucho. A una mujer: <b>لَا تَشْرَبِي</b> (la ن de تَشْرَبِينَ se cae). A varios: <b>لَا تَشْرَبُوا</b>. Con vocal larga en medio se acorta: <b>لَا تَخَفْ</b> = no tengas miedo. Para pedir con cortesía añade <b>مِنْ فَضْلِكَ</b> o <b>لَوْ سَمَحْتَ</b>.",
   ex:[["لَا تَأْكُلْ كَثِيرًا","lā taʾkul kathīran","No comas mucho."],["لَا تَلْمِسِي عَيْنَيْكِ","lā talmisī ʿaynayki","No te toques los ojos (a una mujer)."],["لَا تَخَافُوا","lā takhāfū","No tengan miedo."]],
   q:[{q:"«No comas» (a un hombre):",o:["لَا تَأْكُلْ","لَا كُلْ","لَا تَأْكُلُ"],a:0,why:"لَا + presente con la vocal final cortada."},{q:"«No tengas miedo» (a una mujer):",o:["لَا تَخَافِي","لَا تَخَافِينَ","لَا خَافِي"],a:0,why:"La ن de تَخَافِينَ se cae: لَا تَخَافِي."}]}
 ],
 d:{set:"En la farmacia, Sami pide algo para el dolor de espalda.",l:[
  ["Sami","مَسَاءُ الْخَيْرِ. ظَهْرِي يُؤْلِمُنِي كَثِيرًا.","masāʾu l-khayr. ẓahrī yuʾlimunī kathīran.","Buenas tardes. Me duele mucho la espalda."],
  ["Farmacéutico","مُنْذُ مَتَى؟ هَلْ رَفَعْتَ شَيْئًا ثَقِيلًا؟","mundhu matā? hal rafaʿta shayʾan thaqīlan?","¿Desde cuándo? ¿Levantaste algo pesado?"],
  ["Sami","نَعَمْ، أَمْسِ. وَرُكْبَتِي تُؤْلِمُنِي أَيْضًا.","naʿam, ams. wa-rukbatī tuʾlimunī ayḍan.","Sí, ayer. Y también me duele la rodilla."],
  ["Farmacéutico","خُذْ هٰذَا الدَّوَاءَ بَعْدَ الْأَكْلِ، حَبَّةً كُلَّ ثَمَانِي سَاعَاتٍ.","khudh hādhā d-dawāʾa baʿda l-akl, ḥabbatan kulla thamānī sāʿāt.","Toma esta medicina después de comer, una pastilla cada ocho horas."],
  ["Sami","وَهَلْ أَذْهَبُ إِلَى النَّادِي الرِّيَاضِيِّ؟","wa-hal adhhabu ilā n-nādī r-riyāḍiyy?","¿Y voy al gimnasio?"],
  ["Farmacéutico","لَا، لَا تَرْفَعْ شَيْئًا ثَقِيلًا هٰذَا الْأُسْبُوعَ. اِسْتَرِحْ وَنَمْ جَيِّدًا.","lā, lā tarfaʿ shayʾan thaqīlan hādhā l-usbūʿ. istariḥ wa-nam jayyidan.","No, no levantes nada pesado esta semana. Descansa y duerme bien."],
  ["Sami","شُكْرًا جَزِيلًا.","shukran jazīlan.","Muchas gracias."],
  ["Farmacéutico","سَلَامَتُكَ!","salāmatuk!","¡Que te mejores!"]]},
 s:[["اِغْسِلْ يَدَيْكَ قَبْلَ الْأَكْلِ","ighsil yadayka qabla l-akl","Lávate las manos antes de comer."],["لَا تَأْكُلْ كَثِيرًا فِي اللَّيْلِ","lā taʾkul kathīran fī l-layl","No comas mucho en la noche."],["خُذْ هٰذَا الدَّوَاءَ","khudh hādhā d-dawāʾ","Toma esta medicina."],["اِشْرَبِي مَاءً كَثِيرًا","ishrabī māʾan kathīran","Toma mucha agua (a una mujer)."],["رُكْبَتِي تُؤْلِمُنِي","rukbatī tuʾlimunī","Me duele la rodilla."],["لَا تَخَفْ، هٰذَا سَهْلٌ","lā takhaf, hādhā sahl","No tengas miedo, esto es fácil."]],
 v:[["دَوَاء","dawāʾ","medicina"],["ثَقِيل","thaqīl","pesado"]],
 c:"Tres imperativos que vas a oír a diario son irregulares y muy cortos: «خُذْ» (khudh, ¡toma!), «كُلْ» (kul, ¡come!) y «تَعَالَ» (taʿāla, ¡ven!). Cuando te ofrecen algo, «تَفَضَّلْ» (tafaḍḍal) sirve para «pase», «tome» o «siéntese»."},

"Comida y bebida":{
 g:[
  {h:"Me gustaría…: أَوَدُّ أَنْ y أَتَمَنَّى",b:"Para pedir con cortesía: <b>أَوَدُّ</b> (awaddu, me gustaría) + <b>أَنْ</b> + presente con -a: <b>أَوَدُّ أَنْ أَطْلُبَ</b> = me gustaría pedir. También con sustantivo: <b>أُرِيدُ قَهْوَةً</b> = quiero un café. Más amable todavía: <b>مِنْ فَضْلِكَ</b> al final. Para desear algo: <b>أَتَمَنَّى أَنْ…</b> = ojalá / espero que…; <b>أَتَمَنَّى لَكَ…</b> = te deseo…: <b>أَتَمَنَّى لَكَ يَوْمًا سَعِيدًا</b>.",
   tb:[["Árabe","Pronunciación","Español"],["أَوَدُّ أَنْ أَطْلُبَ","awaddu an aṭluba","me gustaría pedir"],["هَلْ تَوَدُّ أَنْ تَشْرَبَ شَيْئًا؟","hal tawaddu an tashraba shayʾan?","¿te gustaría tomar algo?"],["أُرِيدُ كُوبَ مَاءٍ","urīdu kūba māʾ","quiero un vaso de agua"],["أَتَمَنَّى أَنْ تُعْجِبَكَ","atamannā an tuʿjibak","espero que te guste"],["بِالْهَنَاءِ وَالشِّفَاءِ","bi-l-hanāʾi wa-sh-shifāʾ","¡buen provecho!"]],
   ex:[["أَوَدُّ أَنْ أَطْلُبَ الشُّورْبَةَ","awaddu an aṭluba sh-shūrba","Me gustaría pedir la sopa."],["أُرِيدُ قَهْوَةً بِدُونِ سُكَّرٍ","urīdu qahwatan bidūni sukkar","Quiero un café sin azúcar."],["أَتَمَنَّى أَنْ يُعْجِبَكِ الطَّعَامُ","atamannā an yuʿjibaki ṭ-ṭaʿām","Espero que te guste la comida."]],
   q:[{q:"«Me gustaría pedir»:",o:["أَوَدُّ أَنْ أَطْلُبَ","أَوَدُّ أَطْلُبُ","أَوَدُّ طَلَبْتُ"],a:0,why:"أَوَدُّ أَنْ + presente con -a."},{q:"«Espero que te guste»:",o:["أَتَمَنَّى أَنْ يُعْجِبَكَ","أَتَمَنَّى يُعْجِبُكَ أَمْسِ","أَوَدُّ أُعْجِبُكَ"],a:0,why:"أَتَمَنَّى أَنْ + presente con -a."}]},
  {h:"Si…: إِذَا + pasado",b:"Para condiciones reales («si tienes hambre, come») se usa <b>إِذَا</b> + verbo en <b>pasado</b>, aunque hable del presente o del futuro: <b>إِذَا جُعْتَ، كُلْ</b> = si te da hambre, come. La segunda parte va en presente, futuro o imperativo, y muchas veces empieza con <b>فَـ</b>: <b>إِذَا كَانَ الْمَطْعَمُ مَفْتُوحًا، فَسَنَأْكُلُ هُنَاكَ</b>. Negativo dentro del «si»: <b>إِذَا لَمْ…</b> + presente cortito: <b>إِذَا لَمْ تَكُنْ جَائِعًا…</b> = si no tienes hambre…",
   ex:[["إِذَا جُعْتَ، فَكُلْ تُفَّاحَةً","idhā juʿta, fa-kul tuffāḥa","Si te da hambre, cómete una manzana."],["إِذَا شَرِبْتُ قَهْوَةً فِي اللَّيْلِ، لَا أَنَامُ","idhā sharibtu qahwatan fī l-layl, lā anām","Si tomo café en la noche, no duermo."],["إِذَا لَمْ تُحِبَّ السَّمَكَ، اُطْلُبِ الدَّجَاجَ","idhā lam tuḥibba s-samak, uṭlubi d-dajāj","Si no te gusta el pescado, pide el pollo."]],
   q:[{q:"«Si tomo café…» (en general):",o:["إِذَا شَرِبْتُ قَهْوَةً","إِذَا أَشْرَبُ قَهْوَةً","إِذَا سَأَشْرَبُ قَهْوَةً"],a:0,why:"Después de إِذَا va el pasado, aunque sea presente o futuro."},{q:"«Si no tienes hambre…»:",o:["إِذَا لَمْ تَكُنْ جَائِعًا","إِذَا لَا كُنْتَ جَائِعًا","إِذَا مَا تَكُونُ جَائِعٌ"],a:0,why:"Negativo con إِذَا: لَمْ + presente cortito (تَكُنْ)."}]}
 ],
 d:{set:"Ana y Karim desayunan en un café de Beirut.",l:[
  ["Mesero","صَبَاحَ الْخَيْرِ! مَاذَا تَوَدَّانِ أَنْ تَطْلُبَا؟","ṣabāḥa l-khayr! mādhā tawaddāni an taṭlubā?","¡Buenos días! ¿Qué les gustaría pedir?"],
  ["Ana","أَوَدُّ أَنْ أَطْلُبَ فُطُورًا عَرَبِيًّا: جُبْنًا وَزَيْتُونًا وَبَيْضًا.","awaddu an aṭluba fuṭūran ʿarabiyyan: jubnan wa-zaytūnan wa-bayḍan.","Me gustaría pedir un desayuno árabe: queso, aceitunas y huevos."],
  ["Karim","وَأَنَا أُرِيدُ كُوبَ عَصِيرِ بُرْتُقَالٍ وَخُبْزًا بِالزَّعْتَرِ.","wa-anā urīdu kūba ʿaṣīri burtuqālin wa-khubzan bi-z-zaʿtar.","Y yo quiero un vaso de jugo de naranja y pan con zaatar."],
  ["Mesero","هَلْ تَوَدَّانِ قَهْوَةً أَوْ شَايًا؟","hal tawaddāni qahwatan aw shāyan?","¿Les gustaría café o té?"],
  ["Ana","شَايٌ بِالنَّعْنَاعِ، مِنْ فَضْلِكَ. إِذَا شَرِبْتُ قَهْوَةً الْآنَ، سَأَتَوَتَّرُ!","shāyun bi-n-naʿnāʿ, min faḍlik. idhā sharibtu qahwatan al-ān, saʾatawattar!","Té de menta, por favor. ¡Si tomo café ahora, me voy a poner nerviosa!"],
  ["Karim","وَأَنَا قَهْوَةٌ بِدُونِ سُكَّرٍ.","wa-anā qahwatun bidūni sukkar.","Y para mí, café sin azúcar."],
  ["Mesero","تَفَضَّلَا. بِالْهَنَاءِ وَالشِّفَاءِ!","tafaḍḍalā. bi-l-hanāʾi wa-sh-shifāʾ!","Aquí tienen. ¡Buen provecho!"],
  ["Ana","أَتَمَنَّى أَنْ نَرْجِعَ إِلَى هُنَا غَدًا!","atamannā an narjiʿa ilā hunā ghadan!","¡Ojalá volvamos aquí mañana!"]]},
 s:[["أَوَدُّ أَنْ أَطْلُبَ الشُّورْبَةَ","awaddu an aṭluba sh-shūrba","Me gustaría pedir la sopa."],["أُرِيدُ قَهْوَةً بِدُونِ سُكَّرٍ","urīdu qahwatan bidūni sukkar","Quiero un café sin azúcar."],["إِذَا جُعْتَ فَكُلْ تُفَّاحَةً","idhā juʿta fa-kul tuffāḥa","Si te da hambre, cómete una manzana."],["أَتَمَنَّى لَكَ يَوْمًا سَعِيدًا","atamannā laka yawman saʿīdan","Te deseo un feliz día."],["هَلْ تَوَدُّ أَنْ تَشْرَبَ شَيْئًا؟","hal tawaddu an tashraba shayʾan","¿Te gustaría tomar algo?"],["الْفُطُورُ أَهَمُّ وَجْبَةٍ","al-fuṭūru ahammu wajba","El desayuno es la comida más importante."]],
 v:[["زَعْتَر","zaʿtar","zaatar (tomillo con sésamo)"],["نَعْنَاع","naʿnāʿ","menta, hierbabuena"]],
 c:"Antes de comer se dice «بِسْمِ اللّٰه» (bismi llāh) y al terminar «الْحَمْدُ لِلّٰه». Al cocinero se le agradece con «سَلِمَتْ يَدَاكَ» (salimat yadāk, «benditas tus manos»), y se responde «وَيَدَاكَ»."},

"La naturaleza":{
 g:[
  {h:"Porque: لِأَنَّ + sustantivo o pronombre",b:"<b>لِأَنَّ</b> (li-anna) significa «porque», pero es especial: lo que sigue va en <b>acusativo</b> (-a) o se pega como pronombre. <b>لِأَنَّ الطَّقْسَ جَمِيلٌ</b> = porque el clima está bonito. Con pronombres: <b>لِأَنِّي</b> (porque yo), <b>لِأَنَّكَ</b> (porque tú), <b>لِأَنَّهُ</b> (porque él), <b>لِأَنَّهَا</b> (porque ella), <b>لِأَنَّنَا</b> (porque nosotros). No se puede poner un verbo justo después: <b>لِأَنَّنِي أُحِبُّ الْبَحْرَ</b>, nunca *لِأَنَّ أُحِبُّ. Para preguntar «¿por qué?»: <b>لِمَاذَا؟</b>",
   tb:[["Pronombre","لِأَنَّ +","Español"],["أَنَا","لِأَنِّي / لِأَنَّنِي","porque yo"],["أَنْتَ / أَنْتِ","لِأَنَّكَ / لِأَنَّكِ","porque tú"],["هُوَ / هِيَ","لِأَنَّهُ / لِأَنَّهَا","porque él / ella"],["نَحْنُ","لِأَنَّنَا","porque nosotros"],["هُمْ","لِأَنَّهُمْ","porque ellos"]],
   ex:[["لِمَاذَا تُحِبُّ الْجِبَالَ؟ لِأَنَّ الْهَوَاءَ نَظِيفٌ","li-mādhā tuḥibbu l-jibāl? li-anna l-hawāʾa naẓīf","¿Por qué te gustan las montañas? Porque el aire es limpio."],["لَمْ أَخْرُجْ لِأَنَّنِي كُنْتُ مَرِيضًا","lam akhruj li-annanī kuntu marīḍan","No salí porque estaba enfermo."],["الصَّحْرَاءُ جَمِيلَةٌ لِأَنَّهَا هَادِئَةٌ","aṣ-ṣaḥrāʾu jamīlatun li-annahā hādiʾa","El desierto es bonito porque es tranquilo."]],
   q:[{q:"«Porque el clima está bonito»:",o:["لِأَنَّ الطَّقْسَ جَمِيلٌ","لِأَنَّ الطَّقْسُ جَمِيلٌ","لِأَنَّ جَمِيلٌ الطَّقْسَ"],a:0,why:"Después de لِأَنَّ el sujeto va en -a: الطَّقْسَ."},{q:"«Porque yo amo el mar»:",o:["لِأَنَّنِي أُحِبُّ الْبَحْرَ","لِأَنَّ أُحِبُّ الْبَحْرَ","لِأَنَّ أَنَا أُحِبُّ الْبَحْرَ"],a:0,why:"Un verbo no puede ir pegado a لِأَنَّ: se pone el pronombre ـنِي."}]},
  {h:"Por eso: لِذٰلِكَ y بِسَبَبِ",b:"<b>لِذٰلِكَ</b> (li-dhālika) = por eso, por lo tanto: <b>كَانَ الْجَوُّ حَارًّا، لِذٰلِكَ ذَهَبْنَا إِلَى الْبَحْرِ</b>. <b>بِسَبَبِ</b> (bi-sababi) = a causa de, + sustantivo en genitivo: <b>بِسَبَبِ الْمَطَرِ</b> = por la lluvia. Fíjate en la diferencia: <b>لِأَنَّ</b> + frase completa; <b>بِسَبَبِ</b> + solo un sustantivo.",
   ex:[["هَطَلَ الْمَطَرُ، لِذٰلِكَ بَقِينَا فِي الْبَيْتِ","haṭala l-maṭaru, li-dhālika baqīnā fī l-bayt","Llovió, por eso nos quedamos en casa."],["أُغْلِقَ الطَّرِيقُ بِسَبَبِ الثَّلْجِ","ughliqa ṭ-ṭarīqu bi-sababi th-thalj","Cerraron la carretera por la nieve."]],
   q:[{q:"«Por la lluvia»:",o:["بِسَبَبِ الْمَطَرِ","لِأَنَّ الْمَطَرِ","لِذٰلِكَ الْمَطَرُ"],a:0,why:"بِسَبَبِ + sustantivo en genitivo."},{q:"«Hacía calor, por eso nadamos»:",o:["كَانَ الْجَوُّ حَارًّا، لِذٰلِكَ سَبَحْنَا","كَانَ الْجَوُّ حَارًّا، بِسَبَبِ سَبَحْنَا","لِذٰلِكَ كَانَ الْجَوُّ حَارًّا، سَبَحْنَا"],a:0,why:"لِذٰلِكَ abre la consecuencia."}]}
 ],
 d:{set:"Sami y Lina planean un fin de semana fuera de la ciudad.",l:[
  ["Sami","أَيْنَ نَذْهَبُ فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ؟","ayna nadhhabu fī ʿuṭlati nihāyati l-usbūʿ?","¿A dónde vamos el fin de semana?"],
  ["Lina","إِلَى الْجَبَلِ! لِأَنَّ الْمَدِينَةَ حَارَّةٌ جِدًّا الْآنَ.","ilā l-jabal! li-anna l-madīnata ḥārratun jiddan al-ān.","¡A la montaña! Porque la ciudad está muy caliente ahora."],
  ["Sami","لٰكِنِّي أُفَضِّلُ الْبَحْرَ، لِأَنَّنِي أُحِبُّ السِّبَاحَةَ.","lākinnī ufaḍḍilu l-baḥr, li-annanī uḥibbu s-sibāḥa.","Pero yo prefiero el mar, porque me encanta nadar."],
  ["Lina","فِي الْجَبَلِ نَهْرٌ وَبُحَيْرَةٌ صَغِيرَةٌ. يُمْكِنُكَ أَنْ تَسْبَحَ هُنَاكَ.","fī l-jabali nahrun wa-buḥayratun ṣaghīra. yumkinuka an tasbaḥa hunāk.","En la montaña hay un río y un lago pequeño. Puedes nadar allí."],
  ["Sami","حَسَنًا. وَلِمَاذَا لَا نَنَامُ فِي خَيْمَةٍ تَحْتَ الْأَشْجَارِ؟","ḥasanan. wa-li-mādhā lā nanāmu fī khaymatin taḥta l-ashjār?","Está bien. ¿Y por qué no dormimos en una tienda bajo los árboles?"],
  ["Lina","فِكْرَةٌ رَائِعَةٌ! السَّمَاءُ هُنَاكَ صَافِيَةٌ، لِذٰلِكَ سَنَرَى النُّجُومَ.","fikratun rāʾiʿa! as-samāʾu hunāka ṣāfiya, li-dhālika sanarā n-nujūm.","¡Gran idea! El cielo allá está despejado, por eso vamos a ver las estrellas."],
  ["Sami","إِلَّا إِذَا أَمْطَرَتْ!","illā idhā amṭarat!","¡A menos que llueva!"]]},
 s:[["أُحِبُّ الْجَبَلَ لِأَنَّ الْهَوَاءَ نَظِيفٌ","uḥibbu l-jabala li-anna l-hawāʾa naẓīf","Me gusta la montaña porque el aire es limpio."],["لَمْ أَخْرُجْ لِأَنَّنِي كُنْتُ تَعْبَانَ","lam akhruj li-annanī kuntu taʿbān","No salí porque estaba cansado."],["أَمْطَرَتْ، لِذٰلِكَ بَقِينَا فِي الْبَيْتِ","amṭarat, li-dhālika baqīnā fī l-bayt","Llovió, por eso nos quedamos en casa."],["أُغْلِقَ الطَّرِيقُ بِسَبَبِ الثَّلْجِ","ughliqa ṭ-ṭarīqu bi-sababi th-thalj","Cerraron el camino por la nieve."],["لِمَاذَا تُحِبُّ الصَّحْرَاءَ؟","li-mādhā tuḥibbu ṣ-ṣaḥrāʾ","¿Por qué te gusta el desierto?"],["سَنَرَى النُّجُومَ فِي اللَّيْلِ","sanarā n-nujūma fī l-layl","Vamos a ver las estrellas en la noche."]],
 v:[["خَيْمَة","khayma","tienda de campaña"],["نُجُوم","nujūm","estrellas"]],
 c:"Muchos nombres de estrellas que usamos en español vienen del árabe: Aldebarán (الدَّبَرَان, «el que sigue»), Betelgeuse (يَد الْجَوْزَاء) o Altair (الطَّائِر, «el que vuela»). Los beduinos se guiaban por ellas para cruzar el desierto de noche."},

"Cosas de todos los días":{
 g:[
  {h:"Cuando: عِنْدَمَا y لَمَّا",b:"<b>عِنْدَمَا</b> (ʿindamā) = cuando, y va con cualquier tiempo: <b>عِنْدَمَا أَصِلُ، سَأَتَّصِلُ بِكَ</b> = cuando llegue, te llamo; <b>عِنْدَمَا كُنْتُ صَغِيرًا…</b> = cuando era chico… Para el pasado también se usa <b>لَمَّا</b> + pasado: <b>لَمَّا وَصَلْتُ، كَانَ الْبَابُ مُغْلَقًا</b>. ¡Ojo! <b>عِنْدَمَا</b> no es para preguntar: «¿cuándo?» es <b>مَتَى؟</b>",
   ex:[["عِنْدَمَا أَسْتَيْقِظُ، أَشْرَبُ قَهْوَةً","ʿindamā astayqiẓu, ashrabu qahwa","Cuando me despierto, tomo café."],["لَمَّا وَصَلْتُ، كَانَ الْجَمِيعُ نَائِمِينَ","lammā waṣaltu, kāna l-jamīʿu nāʾimīn","Cuando llegué, todos estaban dormidos."],["مَتَى تَخْرُجُ مِنَ الْعَمَلِ؟","matā takhruju mina l-ʿamal?","¿Cuándo sales del trabajo?"]],
   q:[{q:"«¿Cuándo llegas?»:",o:["مَتَى تَصِلُ؟","عِنْدَمَا تَصِلُ؟","لَمَّا تَصِلُ؟"],a:0,why:"Para preguntar se usa مَتَى."},{q:"«Cuando era niño…»:",o:["عِنْدَمَا كُنْتُ صَغِيرًا","مَتَى كُنْتُ صَغِيرًا","عِنْدَ كُنْتُ صَغِيرًا"],a:0,why:"عِنْدَمَا = cuando (no pregunta)."}]},
  {h:"Antes y después: قَبْلَ / بَعْدَ (+ أَنْ)",b:"Con un sustantivo: <b>قَبْلَ الْأَكْلِ</b> = antes de comer (lit. antes de la comida), <b>بَعْدَ الْعَمَلِ</b> = después del trabajo. Con un verbo:<br>· <b>قَبْلَ أَنْ</b> + presente con -a: <b>قَبْلَ أَنْ أَنَامَ</b> = antes de dormir<br>· <b>بَعْدَ أَنْ</b> + pasado (lo normal): <b>بَعْدَ أَنْ أَكَلْتُ</b> = después de comer<br>Y <b>أَثْنَاءَ</b> = durante: <b>أَثْنَاءَ الْفِيلْمِ</b>.",
   tb:[["Árabe","Pronunciación","Español"],["قَبْلَ النَّوْمِ","qabla n-nawm","antes de dormir (antes del sueño)"],["قَبْلَ أَنْ أَنَامَ","qabla an anāma","antes de (que yo) dormir"],["بَعْدَ الْأَكْلِ","baʿda l-akl","después de comer"],["بَعْدَ أَنْ أَكَلْتُ","baʿda an akaltu","después de que comí"],["أَثْنَاءَ الدَّرْسِ","athnāʾa d-dars","durante la clase"]],
   ex:[["أُفَرِّشُ أَسْنَانِي قَبْلَ أَنْ أَنَامَ","ufarrishu asnānī qabla an anāma","Me lavo los dientes antes de dormir."],["بَعْدَ أَنْ تَغَدَّيْتُ، نِمْتُ قَلِيلًا","baʿda an taghaddaytu, nimtu qalīlan","Después de comer, dormí un poco."]],
   q:[{q:"«Antes de dormir» (con verbo):",o:["قَبْلَ أَنْ أَنَامَ","قَبْلَ أَنْ نِمْتُ","قَبْلَ أَنَامُ"],a:0,why:"قَبْلَ أَنْ + presente con -a."},{q:"«Durante la película»:",o:["أَثْنَاءَ الْفِيلْمِ","عِنْدَمَا الْفِيلْمِ","بَعْدَ أَنْ الْفِيلْمِ"],a:0,why:"أَثْنَاءَ + sustantivo = durante."}]}
 ],
 d:{set:"Lina le cuenta a Ana cómo es su mañana.",l:[
  ["Ana","مَاذَا تَفْعَلِينَ كُلَّ صَبَاحٍ؟","mādhā tafʿalīna kulla ṣabāḥ?","¿Qué haces cada mañana?"],
  ["Lina","عِنْدَمَا أَسْتَيْقِظُ، أَشْرَبُ فِنْجَانَ قَهْوَةٍ قَبْلَ كُلِّ شَيْءٍ.","ʿindamā astayqiẓu, ashrabu finjāna qahwatin qabla kulli shayʾ.","Cuando me despierto, tomo una taza de café antes que nada."],
  ["Ana","وَبَعْدَ ذٰلِكَ؟","wa-baʿda dhālik?","¿Y después?"],
  ["Lina","أَسْتَحِمُّ بِالصَّابُونِ الْجَدِيدِ، ثُمَّ أُمَشِّطُ شَعْرِي.","astaḥimmu bi-ṣ-ṣābūni l-jadīd, thumma umashshiṭu shaʿrī.","Me baño con el jabón nuevo y luego me peino."],
  ["Ana","وَهَلْ تَقْرَئِينَ الْجَرِيدَةَ؟","wa-hal taqraʾīna l-jarīda?","¿Y lees el periódico?"],
  ["Lina","نَعَمْ، أَثْنَاءَ الْفُطُورِ. وَقَبْلَ أَنْ أَخْرُجَ، آخُذُ الْمِظَلَّةَ وَالْمِحْفَظَةَ.","naʿam, athnāʾa l-fuṭūr. wa-qabla an akhruja, ākhudhu l-miẓallata wa-l-miḥfaẓa.","Sí, durante el desayuno. Y antes de salir, tomo el paraguas y la cartera."],
  ["Ana","أَمَّا أَنَا فَأَنْسَى الْمِفْتَاحَ دَائِمًا!","ammā anā fa-ansā l-miftāḥa dāʾiman!","¡Pues yo siempre olvido la llave!"]]},
 s:[["عِنْدَمَا أَسْتَيْقِظُ أَشْرَبُ قَهْوَةً","ʿindamā astayqiẓu ashrabu qahwa","Cuando me despierto, tomo café."],["أَغْسِلُ يَدَيَّ قَبْلَ الْأَكْلِ","aghsilu yadayya qabla l-akl","Me lavo las manos antes de comer."],["قَبْلَ أَنْ أَنَامَ أَقْرَأُ قَلِيلًا","qabla an anāma aqraʾu qalīlan","Antes de dormir, leo un poco."],["بَعْدَ الْعَمَلِ أَذْهَبُ إِلَى النَّادِي","baʿda l-ʿamali adhhabu ilā n-nādī","Después del trabajo voy al gimnasio."],["أَثْنَاءَ الدَّرْسِ لَا نَتَكَلَّمُ","athnāʾa d-darsi lā natakallam","Durante la clase no hablamos."],["لَا تَنْسَ الْمِظَلَّةَ","lā tansa l-miẓalla","No olvides el paraguas."]],
 v:[["مِفْتَاح","miftāḥ","llave"]],
 c:"El «fenyán» (فِنْجَان) de café árabe es pequeñito y sin asa. En el Golfo el anfitrión sirve poquito y vuelve a llenar; para decir «ya no, gracias» se mueve suavemente la taza de lado a lado."},

"Números grandes y cantidades":{
 g:[
  {h:"Todo, algo, mucho, poco: كُلّ، بَعْض، كَثِير، قَلِيل",b:"<b>كُلُّ</b> + singular indefinido = cada: <b>كُلَّ يَوْمٍ</b> = cada día. <b>كُلُّ</b> + definido = todo/todos: <b>كُلُّ الطُّلَّابِ</b> = todos los estudiantes, <b>كُلُّ الْيَوْمِ</b> = todo el día. <b>بَعْضُ</b> + definido = algunos: <b>بَعْضُ النَّاسِ</b>. <b>كَثِير</b> y <b>قَلِيل</b> son adjetivos y van después y concuerdan: <b>أَصْدِقَاءُ كَثِيرُونَ</b>, <b>نُقُودٌ قَلِيلَةٌ</b>; o como adverbio en -an: <b>أَكَلْتُ كَثِيرًا</b> = comí mucho. «Nada» = <b>لَا شَيْءَ</b>.",
   tb:[["Árabe","Pronunciación","Español"],["كُلَّ يَوْمٍ","kulla yawm","cada día"],["كُلُّ النَّاسِ","kullu n-nās","toda la gente"],["بَعْضُ الطُّلَّابِ","baʿḍu ṭ-ṭullāb","algunos estudiantes"],["وَقْتٌ كَثِيرٌ","waqtun kathīr","mucho tiempo"],["قَلِيلًا","qalīlan","un poco"]],
   ex:[["أَدْرُسُ الْعَرَبِيَّةَ كُلَّ يَوْمٍ","adrusu l-ʿarabiyyata kulla yawm","Estudio árabe cada día."],["بَعْضُ الْمَحَلَّاتِ مُغْلَقَةٌ","baʿḍu l-maḥallāti mughlaqa","Algunas tiendas están cerradas."],["عِنْدِي أَصْدِقَاءُ كَثِيرُونَ","ʿindī aṣdiqāʾu kathīrūn","Tengo muchos amigos."]],
   q:[{q:"«Cada día»:",o:["كُلَّ يَوْمٍ","كُلُّ الْأَيَّامِ يَوْمٌ","بَعْضُ يَوْمٍ"],a:0,why:"كُلّ + singular indefinido = cada."},{q:"«Algunas personas»:",o:["بَعْضُ النَّاسِ","كُلُّ نَاسٍ","نَاسٌ بَعْضٌ"],a:0,why:"بَعْضُ + plural definido."}]},
  {h:"11 a 99: el sustantivo en singular y en -an",b:"Del 3 al 10, el sustantivo va en <b>plural</b>: <b>ثَلَاثَةُ كُتُبٍ</b>. ¡Pero del 11 al 99 va en <b>singular</b> con <b>-an</b> (acusativo)! <b>أَحَدَ عَشَرَ طَالِبًا</b> = 11 estudiantes, <b>عِشْرُونَ دِينَارًا</b> = 20 dinares, <b>خَمْسُونَ سَنَةً</b> = 50 años. Las decenas: عِشْرُونَ 20, ثَلَاثُونَ 30, أَرْبَعُونَ 40, خَمْسُونَ 50, سِتُّونَ 60, سَبْعُونَ 70, ثَمَانُونَ 80, تِسْعُونَ 90. Se dice primero la unidad: <b>خَمْسَةٌ وَعِشْرُونَ</b> = 25 (cinco y veinte). 100 y 1000 llevan singular en genitivo: <b>مِئَةُ دِرْهَمٍ</b>, <b>أَلْفُ سَنَةٍ</b>.",
   tb:[["Número","Ejemplo","Español"],["3–10 + plural","ثَلَاثَةُ أَيَّامٍ","3 días"],["11–99 + singular -an","عِشْرُونَ يَوْمًا","20 días"],["25","خَمْسَةٌ وَعِشْرُونَ طَالِبًا","25 estudiantes"],["100 / 1000 + singular","مِئَةُ دُولَارٍ · أَلْفُ لَيْلَةٍ","100 dólares · 1000 noches"]],
   ex:[["فِي الصَّفِّ عِشْرُونَ طَالِبًا","fī ṣ-ṣaffi ʿishrūna ṭāliban","En el salón hay 20 estudiantes."],["عُمْرُ جَدِّي ثَمَانُونَ سَنَةً","ʿumru jaddī thamānūna sana","Mi abuelo tiene 80 años."],["أَلْفُ لَيْلَةٍ وَلَيْلَةٌ","alfu laylatin wa-layla","Las mil y una noches."]],
   q:[{q:"«30 dinares»:",o:["ثَلَاثُونَ دِينَارًا","ثَلَاثُونَ دَنَانِيرَ","ثَلَاثُونَ دِينَارٌ"],a:0,why:"11–99: singular con -an."},{q:"«5 libros»:",o:["خَمْسَةُ كُتُبٍ","خَمْسَةُ كِتَابًا","خَمْسُونَ كِتَابًا"],a:0,why:"3–10: plural."},{q:"«25» se dice:",o:["خَمْسَةٌ وَعِشْرُونَ","عِشْرُونَ وَخَمْسَةٌ","خَمْسُونَ وَعِشْرُونَ"],a:0,why:"Primero la unidad y luego la decena: cinco y veinte."}]}
 ],
 d:{set:"Karim organiza la fiesta de la empresa con Sami.",l:[
  ["Karim","كَمْ شَخْصًا سَيَحْضُرُ الْحَفْلَةَ؟","kam shakhṣan sayaḥḍuru l-ḥafla?","¿Cuántas personas van a venir a la fiesta?"],
  ["Sami","حَوَالَيْ خَمْسِينَ شَخْصًا. كُلُّ الْمُوَظَّفِينَ وَبَعْضُ الزَّبَائِنِ.","ḥawālay khamsīna shakhṣan. kullu l-muwaẓẓafīna wa-baʿḍu z-zabāʾin.","Unas cincuenta personas. Todos los empleados y algunos clientes."],
  ["Karim","هٰذَا كَثِيرٌ! نَحْتَاجُ إِلَى طَعَامٍ كَثِيرٍ.","hādhā kathīr! naḥtāju ilā ṭaʿāmin kathīr.","¡Eso es mucho! Necesitamos mucha comida."],
  ["Sami","طَلَبْتُ سِتِّينَ قِطْعَةَ حَلْوَى وَعِشْرِينَ صَحْنَ تَبُّولَةٍ.","ṭalabtu sittīna qiṭʿata ḥalwā wa-ʿishrīna ṣaḥna tabbūla.","Pedí sesenta piezas de dulce y veinte platos de tabule."],
  ["Karim","وَكَمْ دَفَعْتَ؟","wa-kam dafaʿt?","¿Y cuánto pagaste?"],
  ["Sami","أَلْفَ دِرْهَمٍ تَقْرِيبًا. لَمْ يَبْقَ إِلَّا قَلِيلٌ مِنَ الْمِيزَانِيَّةِ.","alfa dirhamin taqrīban. lam yabqa illā qalīlun mina l-mīzāniyya.","Mil dirhams, más o menos. Solo queda un poco del presupuesto."],
  ["Karim","لَا بَأْسَ. الْمُهِمُّ أَنْ يَفْرَحَ الْجَمِيعُ.","lā baʾs. al-muhimmu an yafraḥa l-jamīʿ.","No pasa nada. Lo importante es que todos estén contentos."]]},
 s:[["أَدْرُسُ كُلَّ يَوْمٍ سَاعَةً","adrusu kulla yawmin sāʿa","Estudio una hora cada día."],["بَعْضُ النَّاسِ لَا يُحِبُّونَ الْقَهْوَةَ","baʿḍu n-nāsi lā yuḥibbūna l-qahwa","A algunas personas no les gusta el café."],["فِي الصَّفِّ عِشْرُونَ طَالِبًا","fī ṣ-ṣaffi ʿishrūna ṭāliban","En el salón hay veinte estudiantes."],["عُمْرُ جَدِّي ثَمَانُونَ سَنَةً","ʿumru jaddī thamānūna sana","Mi abuelo tiene ochenta años."],["عِنْدِي أَصْدِقَاءُ كَثِيرُونَ","ʿindī aṣdiqāʾu kathīrūn","Tengo muchos amigos."],["كَمْ شَخْصًا فِي الْحَفْلَةِ؟","kam shakhṣan fī l-ḥafla","¿Cuántas personas hay en la fiesta?"]],
 v:[["مِيزَانِيَّة","mīzāniyya","presupuesto"],["تَقْرِيبًا","taqrīban","más o menos"]],
 c:"Los números que usamos en español (0, 1, 2, 3…) se llaman «arábigos» porque llegaron a Europa desde el mundo árabe, aunque nacieron en la India. En Medio Oriente se usan otros dígitos: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩, y los números se escriben de izquierda a derecha aunque el texto vaya al revés."},

"La ropa":{
 g:[
  {h:"Lo, la, me: pronombres pegados al verbo",b:"El complemento («lo», «la», «me», «los») se pega al final del verbo, con las mismas terminaciones que ya conoces de «mi, tu, su», salvo «me», que es <b>ـنِي</b> (no ـي): <b>رَأَيْتُهُ</b> = lo vi, <b>اِشْتَرَيْتُهَا</b> = la compré, <b>سَاعِدْنِي</b> = ayúdame, <b>أُحِبُّكَ</b> = te quiero. Las cosas en plural (no personas) se tratan como «ella»: <b>الْجَوَارِبُ؟ غَسَلْتُهَا</b> = ¿los calcetines? los lavé. Si el verbo acaba en <b>ـتُمْ</b>, se añade و: <b>رَأَيْتُمُوهُ</b>; y <b>ـوا</b> pierde su alif: <b>اِشْتَرَوْهُ</b>.",
   tb:[["Pronombre","Sufijo","Ejemplo","Español"],["me","ـنِي","يَعْرِفُنِي","me conoce"],["te (m / f)","ـكَ / ـكِ","أُحِبُّكَ / أُحِبُّكِ","te quiero"],["lo","ـهُ","لَبِسْتُهُ","me lo puse"],["la / cosas en plural","ـهَا","اِشْتَرَيْتُهَا","la compré / los compré"],["nos","ـنَا","زَارَنَا","nos visitó"],["los / las (personas)","ـهُمْ / ـهُنَّ","سَأَلْتُهُمْ","les pregunté"]],
   ex:[["أَيْنَ الْقُبَّعَةُ؟ لَا أَجِدُهَا","ayna l-qubbaʿa? lā ajiduhā","¿Dónde está el sombrero? No lo encuentro."],["هٰذَا الْقَمِيصُ جَمِيلٌ، سَآخُذُهُ","hādhā l-qamīṣu jamīl, saʾākhudhuh","Esta camisa está bonita, me la llevo."],["الْبَائِعُ سَاعَدَنِي كَثِيرًا","al-bāʾiʿu sāʿadanī kathīran","El vendedor me ayudó mucho."]],
   q:[{q:"«La compré» (la chaqueta, f.):",o:["اِشْتَرَيْتُهَا","اِشْتَرَيْتُهُ","اِشْتَرَيْتُنِي"],a:0,why:"ـهَا = la."},{q:"«Ayúdame»:",o:["سَاعِدْنِي","سَاعِدِي","سَاعِدْهُ"],a:0,why:"«me» con verbo es ـنِي, no ـي."},{q:"«¿Los zapatos? Los lavé»:",o:["الْأَحْذِيَةُ؟ غَسَلْتُهَا","الْأَحْذِيَةُ؟ غَسَلْتُهُمْ","الْأَحْذِيَةُ؟ غَسَلْتُهُ"],a:0,why:"Las cosas en plural se tratan como «ella»: ـهَا."}]},
  {h:"Ropa y colores: el adjetivo después",b:"El color va después de la prenda y concuerda en género: <b>قَمِيصٌ أَبْيَضُ</b> (camisa blanca, m.), <b>تَنُّورَةٌ بَيْضَاءُ</b> (falda blanca, f.). Los colores básicos tienen un molde: masculino <b>أَفْعَل</b>, femenino <b>فَعْلَاء</b>: أَحْمَر/حَمْرَاء (rojo), أَزْرَق/زَرْقَاء (azul), أَخْضَر/خَضْرَاء (verde), أَسْوَد/سَوْدَاء (negro), أَصْفَر/صَفْرَاء (amarillo). Los demás terminan en <b>ـِيّ</b>: <b>بُنِّيّ</b> (café), <b>رَمَادِيّ</b> (gris), <b>وَرْدِيّ</b> (rosa).",
   tb:[["Color","Masculino","Femenino"],["rojo","أَحْمَر · aḥmar","حَمْرَاء · ḥamrāʾ"],["azul","أَزْرَق · azraq","زَرْقَاء · zarqāʾ"],["negro","أَسْوَد · aswad","سَوْدَاء · sawdāʾ"],["blanco","أَبْيَض · abyaḍ","بَيْضَاء · bayḍāʾ"],["gris","رَمَادِيّ · ramādiyy","رَمَادِيَّة · ramādiyya"]],
   ex:[["أُرِيدُ تَنُّورَةً زَرْقَاءَ","urīdu tannūratan zarqāʾ","Quiero una falda azul."],["لَبِسَ مِعْطَفًا أَسْوَدَ","labisa miʿṭafan aswad","Se puso un abrigo negro."]],
   q:[{q:"«Una falda roja»:",o:["تَنُّورَةٌ حَمْرَاءُ","تَنُّورَةٌ أَحْمَرُ","حَمْرَاءُ تَنُّورَةٌ"],a:0,why:"تَنُّورَة es femenino: حَمْرَاء, y va después."},{q:"«Un pantalón gris»:",o:["بَنْطَلُونٌ رَمَادِيٌّ","بَنْطَلُونٌ رَمَادِيَّةٌ","بَنْطَلُونٌ أَرْمَدُ"],a:0,why:"Masculino: رَمَادِيّ."}]}
 ],
 d:{set:"Ana busca un regalo para su papá en una tienda de ropa.",l:[
  ["Vendedor","أَهْلًا! هَلْ أُسَاعِدُكِ؟","ahlan! hal usāʿiduki?","¡Hola! ¿Le ayudo?"],
  ["Ana","نَعَمْ، أَبْحَثُ عَنْ هَدِيَّةٍ لِأَبِي. يُحِبُّ الْأَوْشِحَةَ.","naʿam, abḥathu ʿan hadiyyatin li-abī. yuḥibbu l-awshiḥa.","Sí, busco un regalo para mi papá. Le gustan las bufandas."],
  ["Vendedor","هٰذَا الْوِشَاحُ الرَّمَادِيُّ جَدِيدٌ. هَلْ تُحِبِّينَهُ؟","hādhā l-wishāḥu r-ramādiyyu jadīd. hal tuḥibbīnah?","Esta bufanda gris es nueva. ¿Le gusta?"],
  ["Ana","جَمِيلٌ! وَهٰذِهِ الْقُفَّازَاتُ السَّوْدَاءُ؟ بِكَمْ هِيَ؟","jamīl! wa-hādhihi l-quffāzātu s-sawdāʾ? bikam hiya?","¡Bonita! ¿Y estos guantes negros? ¿Cuánto cuestan?"],
  ["Vendedor","بِخَمْسِينَ دِرْهَمًا. إِذَا اشْتَرَيْتِهَا مَعَ الْوِشَاحِ، أُعْطِيكِ خَصْمًا.","bi-khamsīna dirhaman. idhā shtaraytihā maʿa l-wishāḥ, uʿṭīki khaṣman.","Cincuenta dirhams. Si los compra con la bufanda, le doy un descuento."],
  ["Ana","مُمْتَازٌ، سَآخُذُهُمَا. هَلْ يُمْكِنُ أَنْ تَلُفَّهُمَا كَهَدِيَّةٍ؟","mumtāz, saʾākhudhuhumā. hal yumkinu an taluffahumā ka-hadiyya?","Perfecto, me llevo los dos. ¿Puede envolverlos para regalo?"],
  ["Vendedor","طَبْعًا. أَتَمَنَّى أَنْ تُعْجِبَهُ!","ṭabʿan. atamannā an tuʿjibah!","Claro. ¡Ojalá le gusten!"]]},
 s:[["أَيْنَ الْقُبَّعَةُ؟ لَا أَجِدُهَا","ayna l-qubbaʿa? lā ajiduhā","¿Dónde está el sombrero? No lo encuentro."],["هٰذَا الْقَمِيصُ جَمِيلٌ سَآخُذُهُ","hādhā l-qamīṣu jamīlun saʾākhudhuh","Esta camisa está bonita, me la llevo."],["أُرِيدُ تَنُّورَةً زَرْقَاءَ","urīdu tannūratan zarqāʾ","Quiero una falda azul."],["الْبَائِعُ سَاعَدَنِي كَثِيرًا","al-bāʾiʿu sāʿadanī kathīran","El vendedor me ayudó mucho."],["لَبِسْتُ الْمِعْطَفَ لِأَنَّ الْجَوَّ بَارِدٌ","labistu l-miʿṭafa li-anna l-jawwa bārid","Me puse el abrigo porque hace frío."],["الْجَوَارِبُ؟ غَسَلْتُهَا أَمْسِ","al-jawārib? ghasaltuhā ams","¿Los calcetines? Los lavé ayer."]],
 v:[["خَصْم","khaṣm","descuento"],["هَدِيَّة","hadiyya","regalo"]],
 c:"Cuando alguien estrena ropa, se le dice «مَبْرُوك» (mabrūk, felicidades) o, en el Golfo, «تِلْبَسْهُ بِالْعَافِيَة» (que lo uses con salud). La respuesta es «اللّٰهُ يُبَارِكُ فِيكَ»."},

"Palabras para conversar":{
 g:[
  {h:"Contar en orden: أَوَّلًا، ثُمَّ، بَعْدَ ذٰلِكَ، أَخِيرًا",b:"Para contar una historia o explicar pasos, ordena con: <b>أَوَّلًا</b> (primero), <b>ثَانِيًا</b> (segundo), <b>ثُمَّ</b> (luego, después de un rato), <b>بَعْدَ ذٰلِكَ</b> (después de eso), <b>فِي النِّهَايَةِ</b> o <b>أَخِيرًا</b> (al final, por fin). Y el pequeño <b>فَـ</b>, pegado a la palabra, une acciones que pasan una tras otra enseguida o como resultado: <b>دَخَلْتُ فَرَأَيْتُهُ</b> = entré y (enseguida) lo vi. <b>وَ</b> solo suma; <b>فَـ</b> dice «y entonces»; <b>ثُمَّ</b> dice «y más tarde».",
   tb:[["Árabe","Pronunciación","Español"],["أَوَّلًا","awwalan","primero"],["ثُمَّ","thumma","luego (tras un rato)"],["فَـ","fa-","y entonces, así que"],["بَعْدَ ذٰلِكَ","baʿda dhālik","después de eso"],["أَخِيرًا / فِي النِّهَايَةِ","akhīran / fī n-nihāya","por fin / al final"]],
   ex:[["أَوَّلًا نَغْسِلُ الْأَرُزَّ، ثُمَّ نَطْبُخُهُ","awwalan naghsilu l-aruzz, thumma naṭbukhuh","Primero lavamos el arroz, luego lo cocinamos."],["رَنَّ الْهَاتِفُ فَأَجَبْتُ","ranna l-hātifu fa-ajabtu","Sonó el teléfono y contesté."],["وَأَخِيرًا وَصَلْنَا!","wa-akhīran waṣalnā!","¡Por fin llegamos!"]],
   q:[{q:"«Sonó el teléfono y (enseguida) contesté»:",o:["رَنَّ الْهَاتِفُ فَأَجَبْتُ","رَنَّ الْهَاتِفُ ثُمَّ بَعْدَ سَنَةٍ أَجَبْتُ","أَخِيرًا رَنَّ الْهَاتِفُ"],a:0,why:"فَـ = y entonces, sin pausa."},{q:"«¡Por fin!»:",o:["أَخِيرًا","أَوَّلًا","ثُمَّ"],a:0,why:"أَخِيرًا = por fin, al final."}]},
  {h:"Palabras que dan vida a la conversación",b:"Algunas palabras pequeñas hacen que hables más natural: <b>طَبْعًا</b> (claro), <b>يَعْنِي</b> (o sea, es decir — muy común al hablar), <b>عَلَى فِكْرَةٍ</b> (por cierto), <b>بِصَرَاحَةٍ</b> (sinceramente), <b>عَلَى كُلِّ حَالٍ</b> (de todos modos), <b>رُبَّمَا</b> (quizás). Para frecuencia: <b>دَائِمًا</b> (siempre), <b>أَحْيَانًا</b> (a veces), <b>أَبَدًا</b> (nunca, con negación: <b>لَا أُدَخِّنُ أَبَدًا</b>).",
   ex:[["بِصَرَاحَةٍ، الْفِيلْمُ كَانَ مُمِلًّا","bi-ṣarāḥa, al-fīlmu kāna mumillan","Sinceramente, la película estuvo aburrida."],["عَلَى فِكْرَةٍ، رَأَيْتُ سَامِي أَمْسِ","ʿalā fikra, raʾaytu sāmī ams","Por cierto, vi a Sami ayer."],["لَا أَشْرَبُ الْقَهْوَةَ أَبَدًا","lā ashrabu l-qahwata abadan","Nunca tomo café."]],
   q:[{q:"«Por cierto»:",o:["عَلَى فِكْرَةٍ","بِصَرَاحَةٍ","أَحْيَانًا"],a:0,why:"عَلَى فِكْرَةٍ = por cierto."},{q:"«Nunca voy» se dice:",o:["لَا أَذْهَبُ أَبَدًا","أَبَدًا أَذْهَبُ","أَذْهَبُ دَائِمًا"],a:0,why:"أَبَدًا con negación = nunca."}]}
 ],
 d:{set:"Sami le cuenta a Karim su viaje accidentado a Petra.",l:[
  ["Karim","كَيْفَ كَانَتْ رِحْلَتُكَ إِلَى الْبَتْرَاءِ؟","kayfa kānat riḥlatuka ilā l-batrāʾ?","¿Qué tal tu viaje a Petra?"],
  ["Sami","يَا لَيْتَكَ كُنْتَ مَعِي! أَوَّلًا، تَأَخَّرَتِ الْحَافِلَةُ سَاعَتَيْنِ.","yā laytaka kunta maʿī! awwalan, taʾakhkharati l-ḥāfilatu sāʿatayn.","¡Ojalá hubieras estado conmigo! Primero, el autobús se retrasó dos horas."],
  ["Karim","يَا سَلَامُ! وَبَعْدَ ذٰلِكَ؟","yā salām! wa-baʿda dhālik?","¡No me digas! ¿Y después?"],
  ["Sami","ثُمَّ نَسِيتُ الْكَامِيرَا فِي الْفُنْدُقِ، فَرَجَعْتُ إِلَيْهِ.","thumma nasītu l-kāmīrā fī l-funduq, fa-rajaʿtu ilayh.","Luego olvidé la cámara en el hotel, así que regresé por ella."],
  ["Karim","يَعْنِي ضَاعَ يَوْمٌ كَامِلٌ؟","yaʿnī ḍāʿa yawmun kāmil?","¿O sea que se perdió un día entero?"],
  ["Sami","تَقْرِيبًا. لٰكِنْ فِي النِّهَايَةِ رَأَيْتُ الْخَزْنَةَ عِنْدَ الْغُرُوبِ. بِصَرَاحَةٍ، كَانَ أَجْمَلَ مَنْظَرٍ فِي حَيَاتِي.","taqrīban. lākin fī n-nihāyati raʾaytu l-khazna ʿinda l-ghurūb. bi-ṣarāḥa, kāna ajmala manẓarin fī ḥayātī.","Casi. Pero al final vi el Tesoro al atardecer. Sinceramente, fue la vista más bonita de mi vida."],
  ["Karim","عَلَى فِكْرَةٍ، أَنَا أَيْضًا سَأَذْهَبُ فِي الرَّبِيعِ!","ʿalā fikra, anā ayḍan sa-adhhabu fī r-rabīʿ!","¡Por cierto, yo también voy a ir en primavera!"]]},
 s:[["أَوَّلًا نَغْسِلُ الْأَرُزَّ ثُمَّ نَطْبُخُهُ","awwalan naghsilu l-aruzza thumma naṭbukhuh","Primero lavamos el arroz y luego lo cocinamos."],["رَنَّ الْهَاتِفُ فَأَجَبْتُ","ranna l-hātifu fa-ajabtu","Sonó el teléfono y contesté."],["وَأَخِيرًا وَصَلْنَا إِلَى الْفُنْدُقِ","wa-akhīran waṣalnā ilā l-funduq","Por fin llegamos al hotel."],["بِصَرَاحَةٍ الْفِيلْمُ كَانَ مُمِلًّا","bi-ṣarāḥatin al-fīlmu kāna mumillan","Sinceramente, la película estuvo aburrida."],["عَلَى فِكْرَةٍ رَأَيْتُ سَامِي أَمْسِ","ʿalā fikratin raʾaytu sāmī ams","Por cierto, vi a Sami ayer."],["لَا أَشْرَبُ الْقَهْوَةَ أَبَدًا","lā ashrabu l-qahwata abadan","Nunca tomo café."]],
 v:[["بِصَرَاحَةٍ","bi-ṣarāḥa","sinceramente"],["عَلَى فِكْرَةٍ","ʿalā fikra","por cierto"]],
 c:"«يَعْنِي» (yaʿnī, «o sea») es probablemente la muletilla más oída del mundo árabe: sirve para pensar, explicar o suavizar. Y «يَا سَلَام!» expresa sorpresa, admiración o hasta ironía según el tono."},

"Frutas y verduras":{
 g:[
  {h:"Repaso A2 (1): los tiempos del verbo",b:"Con la raíz <b>ك ت ب</b> (escribir) ya sabes decir casi todo:<br>· pasado: <b>كَتَبْتُ</b> (escribí) · negativo <b>مَا كَتَبْتُ</b> o <b>لَمْ أَكْتُبْ</b><br>· presente: <b>أَكْتُبُ</b> · negativo <b>لَا أَكْتُبُ</b><br>· futuro: <b>سَأَكْتُبُ</b> · negativo <b>لَنْ أَكْتُبَ</b><br>· costumbre en pasado: <b>كُنْتُ أَكْتُبُ</b><br>· imperativo: <b>اُكْتُبْ</b> · negativo <b>لَا تَكْتُبْ</b><br>· después de أَنْ: <b>أُرِيدُ أَنْ أَكْتُبَ</b>",
   tb:[["Tiempo","Afirmativo","Negativo"],["pasado","أَكَلْتُ (comí)","لَمْ آكُلْ"],["presente","آكُلُ","لَا آكُلُ"],["futuro","سَآكُلُ","لَنْ آكُلَ"],["imperativo","كُلْ","لَا تَأْكُلْ"],["costumbre pasada","كُنْتُ آكُلُ","مَا كُنْتُ آكُلُ"]],
   ex:[["لَمْ آكُلِ الْمَوْزَ الْيَوْمَ","lam ākuli l-mawza l-yawm","Hoy no comí plátano."],["سَأَشْتَرِي الْخُضَارَ غَدًا","saʾashtarī l-khuḍāra ghadan","Mañana voy a comprar las verduras."],["كُنْتُ آكُلُ التَّمْرَ كُلَّ يَوْمٍ فِي رَمَضَانَ","kuntu ākulu t-tamra kulla yawmin fī ramaḍān","Comía dátiles todos los días en Ramadán."]],
   q:[{q:"«No voy a comer»:",o:["لَنْ آكُلَ","لَمْ آكُلْ","لَا تَأْكُلْ"],a:0,why:"لَنْ + presente con -a = negativo del futuro."},{q:"«No comí»:",o:["لَمْ آكُلْ","لَنْ آكُلَ","لَا آكُلُ"],a:0,why:"لَمْ + presente cortito = negativo del pasado."},{q:"«¡No comas!»:",o:["لَا تَأْكُلْ","لَمْ تَأْكُلْ","لَنْ تَأْكُلَ"],a:0,why:"لَا + presente cortito de «tú»."}]},
  {h:"Repaso A2 (2): comparar, conectar y pedir",b:"· comparar: <b>الْمَوْزُ أَحْلَى مِنَ اللَّيْمُونِ</b> · superlativo: <b>أَحْلَى فَاكِهَةٍ</b><br>· porque / por eso: <b>لِأَنَّهُ</b>, <b>لِذٰلِكَ</b><br>· cuando / antes / después: <b>عِنْدَمَا</b>, <b>قَبْلَ أَنْ</b>, <b>بَعْدَ</b><br>· poder y deber: <b>يُمْكِنُ أَنْ</b>, <b>يَجِبُ أَنْ</b><br>· pedir: <b>أَوَدُّ أَنْ</b>, <b>أُرِيدُ</b> · si: <b>إِذَا</b> + pasado<br>· números 11–99 + singular en -an: <b>عِشْرُونَ تُفَّاحَةً</b><br>· pronombres pegados: <b>اِشْتَرَيْتُهُ</b>, <b>سَاعِدْنِي</b>",
   ex:[["الْمَوْزُ أَحْلَى مِنَ اللَّيْمُونِ","al-mawzu aḥlā mina l-laymūn","El plátano es más dulce que el limón."],["أَوَدُّ أَنْ أَشْتَرِيَ كِيلُو طَمَاطِمَ","awaddu an ashtariya kīlū ṭamāṭim","Me gustaría comprar un kilo de jitomates."],["إِذَا وَجَدْتَ تَمْرًا طَازَجًا، اِشْتَرِهِ","idhā wajadta tamran ṭāzajan, ishtarih","Si encuentras dátiles frescos, cómpralos."]],
   q:[{q:"«El más dulce de las frutas»:",o:["أَحْلَى الْفَوَاكِهِ","أَحْلَى مِنَ الْفَوَاكِهِ","الْفَوَاكِهُ حُلْوَةٌ"],a:0,why:"أَفْعَل + plural definido = el más…"},{q:"«Me gustaría comprar»:",o:["أَوَدُّ أَنْ أَشْتَرِيَ","أَوَدُّ أَشْتَرِي","أَوَدُّ اِشْتَرَيْتُ"],a:0,why:"أَوَدُّ أَنْ + presente con -a: أَشْتَرِيَ."},{q:"«Veinte manzanas»:",o:["عِشْرُونَ تُفَّاحَةً","عِشْرُونَ تُفَّاحَاتٍ","عِشْرُونَ تُفَّاحَةٌ"],a:0,why:"11–99: singular con -an."}]}
 ],
 d:{set:"Ana y la señora del puesto en el mercado de verduras.",l:[
  ["Señora","صَبَاحَ النُّورِ يَا بِنْتِي! مَاذَا تُرِيدِينَ الْيَوْمَ؟","ṣabāḥa n-nūri yā bintī! mādhā turīdīna l-yawm?","¡Buenos días, hija! ¿Qué quieres hoy?"],
  ["Ana","أَوَدُّ أَنْ أَشْتَرِيَ خُضَارًا لِلسَّلَطَةِ: خِيَارًا وَطَمَاطِمَ وَفُلْفُلًا.","awaddu an ashtariya khuḍāran li-s-salaṭa: khiyāran wa-ṭamāṭima wa-fulfulan.","Me gustaría comprar verduras para la ensalada: pepino, jitomate y pimiento."],
  ["Señora","الطَّمَاطِمُ الْيَوْمَ أَحْلَى مِنْ أَمْسِ. وَصَلَتْ هٰذَا الصَّبَاحَ.","aṭ-ṭamāṭimu l-yawma aḥlā min ams. waṣalat hādhā ṣ-ṣabāḥ.","El jitomate de hoy está más dulce que el de ayer. Llegó esta mañana."],
  ["Ana","مُمْتَازٌ! وَأَعْطِينِي عِشْرِينَ حَبَّةَ زَيْتُونٍ، مِنْ فَضْلِكِ.","mumtāz! wa-aʿṭīnī ʿishrīna ḥabbata zaytūn, min faḍlik.","¡Excelente! Y deme veinte aceitunas, por favor."],
  ["Señora","هَلْ جَرَّبْتِ هٰذَا التَّمْرَ؟ إِنَّهُ أَطْيَبُ تَمْرٍ فِي السُّوقِ!","hal jarrabti hādhā t-tamr? innahu aṭyabu tamrin fī s-sūq!","¿Ya probaste estos dátiles? ¡Son los más ricos del mercado!"],
  ["Ana","لَا، لَمْ أُجَرِّبْهُ بَعْدُ. سَآخُذُ نِصْفَ كِيلُو.","lā, lam ujarribhu baʿd. saʾākhudhu niṣfa kīlū.","No, todavía no los he probado. Me llevo medio kilo."],
  ["Señora","تَفَضَّلِي. وَهٰذِهِ تُفَّاحَةٌ هَدِيَّةٌ مِنِّي!","tafaḍḍalī. wa-hādhihi tuffāḥatun hadiyyatun minnī!","Aquí tienes. ¡Y esta manzana es un regalo mío!"],
  ["Ana","شُكْرًا جَزِيلًا! أَنْتِ أَلْطَفُ بَائِعَةٍ فِي السُّوقِ.","shukran jazīlan! anti alṭafu bāʾiʿatin fī s-sūq.","¡Muchas gracias! Usted es la vendedora más amable del mercado."]]},
 s:[["الْمَوْزُ أَحْلَى مِنَ اللَّيْمُونِ","al-mawzu aḥlā mina l-laymūn","El plátano es más dulce que el limón."],["أَوَدُّ أَنْ أَشْتَرِيَ خُضَارًا","awaddu an ashtariya khuḍāran","Me gustaría comprar verduras."],["لَمْ أُجَرِّبْ هٰذَا التَّمْرَ بَعْدُ","lam ujarrib hādhā t-tamra baʿd","Todavía no he probado estos dátiles."],["سَآخُذُ نِصْفَ كِيلُو","saʾākhudhu niṣfa kīlū","Me llevo medio kilo."],["أَعْطِينِي عِشْرِينَ حَبَّةً","aʿṭīnī ʿishrīna ḥabba","Deme veinte piezas."],["الْفَاكِهَةُ مُفِيدَةٌ لِلصِّحَّةِ","al-fākihatu mufīdatun li-ṣ-ṣiḥḥa","La fruta es buena para la salud."]],
 v:[["طَمَاطِم","ṭamāṭim","jitomate"],["سَلَطَة","salaṭa","ensalada"],["خُضَار","khuḍār","verduras"]],
 c:"Muchas palabras de frutas y verduras del español vienen del árabe: naranja (نَارَنْج), limón (لَيْمُون), berenjena (بَاذِنْجَان), zanahoria (اِسْفَنَارِيَّة), aceituna (الزَّيْتُونَة), azúcar (السُّكَّر) y alcachofa (الْخُرْشُوفَة). ¡Ya sabías árabe sin saberlo!"}
};

/* ---------- aplicar ---------- */
try{
  const U=HARF.ar.units,gx=u=>{try{if(typeof ensureGx==="function")ensureGx(u,"ar")}catch(_){}};
  /* 1 · A2: gramática, escena, frases y cultura (se busca por el tema original de la unidad) */
  const A2P=AR.A2||{};
  U.forEach(u=>{if(!u||!u.x77)return;const p=A2P[u.src77];if(!p)return;
    const base=(u._ns!=null?u.s.slice(0,u._ns):u.s.slice());
    if(p.g)u.g=p.g;
    if(p.d)u.d=p.d;
    if(p.s){const have=new Set(base.map(x=>x[0]));p.s.forEach(x=>{if(!have.has(x[0])){base.push(x);have.add(x[0])}})}
    if(p.v){const hv=new Set(u.v.map(x=>x[0]));p.v.forEach(x=>{if(!hv.has(x[0]))u.v.push(x)})}
    if(p.c)u.c=p.c;
    u.s=base;delete u._gx;delete u._ns;gx(u)});
  /* 2 · B1, B2 y C1 */
  const LV=["B1","B2","C1"],NEW=[];
  LV.forEach(lv=>(AR[lv]||[]).forEach(u=>NEW.push(Object.assign(u,{lvl:lv,xar:1}))));
  const a2n=(typeof SYL==="object"&&SYL.A2)?SYL.A2.length:22,base=STATIC.ar+a2n;
  if(NEW.length&&U.length>=base){U.splice(base);NEW.forEach(u=>{U.push(u);gx(u)})}
  /* 3 · temario propio del árabe: los niveles B1–C1 tienen su número de unidades.
     SYL y SYLL se comparten con los demás idiomas; mientras se calcula algo del árabe se cambian por un momento y se regresan. */
  if(NEW.length&&typeof SYL==="object"&&Array.isArray(typeof SYLL!=="undefined"&&SYLL)){
    const mine={};LV.forEach(lv=>{mine[lv]=(AR[lv]||[]).map(u=>[u.t,u.goal])});
    let depth=0;
    const swap=()=>{const keep={syll:SYLL.slice()};LV.forEach(lv=>{if(!SYL[lv])SYL[lv]=[];keep[lv]=SYL[lv].slice();SYL[lv].length=0;mine[lv].forEach(x=>SYL[lv].push(x))});
      SYLL.length=0;Object.keys(SYL).forEach(k=>{if(k==="A1")return;SYL[k].forEach(x=>SYLL.push([k,...x]))});return keep};
    const back=keep=>{LV.forEach(lv=>{SYL[lv].length=0;keep[lv].forEach(x=>SYL[lv].push(x))});SYLL.length=0;keep.syll.forEach(x=>SYLL.push(x))};
    const G=(0,eval);
    const wrap=(name,isAr)=>{let f;try{f=G(name)}catch(_){return}if(typeof f!=="function")return;
      window.__harfAr=function(){if(depth||!isAr.apply(this,arguments))return f.apply(this,arguments);depth++;const k=swap();try{return f.apply(this,arguments)}finally{back(k);depth--}};
      try{G(name+"=window.__harfAr")}catch(_){}delete window.__harfAr};
    const byArg=l=>l==="ar",byCur=()=>{try{return S.lang==="ar"}catch(_){return false}};
    ["lvlDone","lvlOf","totalUnits","unitPct","genNext"].forEach(n=>wrap(n,byArg));
    ["unitOfLevel","schoolJourney","maybeGen","nowState","renderPath"].forEach(n=>wrap(n,byCur));
  }
}catch(e){console.warn("contenido árabe",e)}
})();

