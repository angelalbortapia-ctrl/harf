/* v89 · las escenas de tr 16-23 y ar 21-28 usan el vocabulario y la gramática de su unidad */
(function(){
const OLD={tr:{16:"Mehmet invita a Ana a desayunar en su casa.",17:"Ana y Mehmet preparan una ensalada.",18:"Hace frío y Ana se prepara para salir con Mehmet.",19:"Mehmet busca su teléfono por toda la casa.",20:"Después del partido, a Mehmet le duele todo.",21:"Ana y Mehmet visitan el zoológico.",22:"Ana y Mehmet buscan la biblioteca.",23:"Ana planea un viaje a Capadocia con Mehmet."},
ar:{21:"Karim invita a Ana a desayunar en Ammán.",22:"Ana y Karim preparan una ensalada.",23:"Hace frío y Ana se prepara para salir con Karim.",24:"Karim busca su teléfono por toda la casa.",25:"Después del partido, a Karim le duele todo.",26:"Ana y Karim visitan el zoológico de Ammán.",27:"Ana y Karim buscan la biblioteca.",28:"Ana planea un viaje a Petra con Karim."}};
const D={tr:{
16:["Ana y Mehmet deciden cómo viajar a İzmir.",[
 ["Mehmet","Tatilde İzmir'e gidelim mi?","ta-til-dé íz-mi-ré gi-de-lím mi","¿Vamos a İzmir en las vacaciones?"],
 ["Ana","Olur! Otobüsle mi, trenle mi?","o-lúr! o-to-büs-lé mi, tren-lé mi","¡Va! ¿En autobús o en tren?"],
 ["Mehmet","Uçak daha hızlı, ama tren daha ucuz.","u-chák da-já jız-lı́, a-má tren da-já u-yúz","El avión es más rápido, pero el tren es más barato."],
 ["Ana","Trenle gidelim. Yolculuk güzel olur.","tren-lé gi-de-lím. yol-yu-lúk gü-zél o-lúr","Vamos en tren. El viaje va a estar bonito."],
 ["Mehmet","Tamam. İstasyona taksiyle gideriz.","ta-mám. is-tas-yo-ná tak-siy-lé gi-de-ríz","Va. A la estación nos vamos en taxi."],
 ["Ana","Haritayı da alalım!","ja-ri-ta-yı́ da a-la-lím","¡Llevemos también el mapa!"]]],
17:["Mehmet tiene examen y Ana se va a trabajar.",[
 ["Ana","Yarın sınavın var mı?","ya-rı́n sı-na-vı́n var mı","¿Mañana tienes examen?"],
 ["Mehmet","Evet, Türkçe dersinden sınav var.","é-vet, türk-ché der-sin-dén sı-náv var","Sí, hay examen de la clase de turco."],
 ["Ana","Ödevin çok mu?","ö-de-vín chok mu","¿Tienes mucha tarea?"],
 ["Mehmet","Çok! Bu kitabı okuyorum, defterime de yazıyorum.","chok! bu ki-ta-bı́ o-ku-yo-rúm, def-te-ri-mé de ya-zı-yo-rúm","¡Mucha! Estoy leyendo este libro y escribo en mi cuaderno."],
 ["Ana","Ben de işe gidiyorum. Patronumla toplantım var.","ben de i-shé gi-di-yo-rúm. pat-ro-núm-la top-lan-tı́m var","Yo me voy al trabajo. Tengo junta con mi jefe."],
 ["Mehmet","Kolay gelsin! Kalemini unutma.","ko-lái gel-sín! ka-le-mi-ní u-nút-ma","¡Que te vaya bien! No olvides tu lápiz."]]],
18:["Ana paga en la caja del supermercado.",[
 ["Satıcı","Hoş geldiniz! Poşet ister misiniz?","josh gel-di-níz! po-shét is-tér mi-si-niz","¡Bienvenida! ¿Quiere bolsa?"],
 ["Ana","Evet, bir poşet lütfen. Hepsi ne kadar tutuyor?","é-vet, bir po-shét lüt-fén. jep-sí ne ka-dár tu-tu-yór","Sí, una bolsa, por favor. ¿Cuánto cuesta todo?"],
 ["Satıcı","Yüz yirmi lira. Bugün sütte kampanya var.","yüz yir-mí li-rá. bu-gün süt-té kam-pan-yá var","Ciento veinte liras. Hoy hay oferta en la leche."],
 ["Ana","Kart geçiyor mu?","kart ge-chi-yór mu","¿Aceptan tarjeta?"],
 ["Satıcı","Tabii. Fişiniz burada.","ta-bií. fi-shi-níz bu-ra-dá","Claro. Aquí está su recibo."],
 ["Ana","Teşekkürler. Bu çikolata Mehmet'e hediye.","te-shek-kür-lér. bu chi-ko-la-tá meh-me-té je-di-yé","Gracias. Este chocolate es un regalo para Mehmet."]]],
19:["Mehmet invita a Ana al gimnasio y al partido.",[
 ["Ana","Bu akşam ne yapıyorsun?","bu ak-shám ne ya-pı-yor-sún","¿Qué haces hoy en la tarde?"],
 ["Mehmet","Spor salonuna gidiyorum. Sen de gel!","spor sa-lo-nu-ná gi-di-yo-rúm. sen de gel","Voy al gimnasio. ¡Ven tú también!"],
 ["Ana","Sporu sevmiyorum. Müzik ve oyun daha eğlenceli.","spo-rú sév-mi-yo-rum. mü-zík ve o-yún da-já e-len-ye-lí","No me gusta el deporte. La música y los juegos son más divertidos."],
 ["Mehmet","Cumartesi takımım oynuyor. Maça gelir misin?","yu-már-te-si ta-kı-mı́m oy-nu-yór. ma-chá ge-lír mi-sin","El sábado juega mi equipo. ¿Vienes al partido?"],
 ["Ana","Gelirim! Sonra parkta gezelim.","ge-li-rím! son-rá park-tá ge-ze-lím","¡Sí voy! Luego paseamos por el parque."],
 ["Mehmet","Anlaştık! Topu da getiririm.","an-lash-tı́k! to-pú da ge-ti-ri-rím","¡Trato hecho! También llevo la pelota."]]],
20:["A Ana se le acaba la batería del celular.",[
 ["Ana","Telefonumun pili bitiyor.","te-le-fo-nu-mún pi-lí bi-ti-yór","Se le acaba la batería a mi celular."],
 ["Mehmet","Şarj aletim burada. Al!","sharzh a-le-tím bu-ra-dá. al","Aquí está mi cargador. ¡Tómalo!"],
 ["Ana","Sağ ol. Kablosuz internetin şifresi ne?","sa ol. kab-lo-súz in-ter-ne-tín shif-re-sí ne","Gracias. ¿Cuál es la contraseña del wifi?"],
 ["Mehmet","Çok kolay: bir, iki, üç, dört.","chok ko-lái: bir, i-kí, üch, dört","Muy fácil: uno, dos, tres, cuatro."],
 ["Ana","Anneme resim ve video gönderiyorum.","an-ne-mé re-sím ve vi-de-ó gön-de-ri-yo-rúm","Le estoy mandando fotos y un video a mi mamá."],
 ["Mehmet","Bana da gönder! Numaram sende var mı?","ba-ná da gön-dér! nu-ma-rám sen-dé var mı","¡Mándamelos también! ¿Tienes mi número?"]]],
21:["Mehmet no se siente bien y Ana lo cuida.",[
 ["Ana","Mehmet, neyin var? Üzgün görünüyorsun.","meh-mét, ne-yín var? üz-gün gö-rü-nü-yor-sún","Mehmet, ¿qué tienes? Te ves triste."],
 ["Mehmet","Biraz hastayım. Başımda ağrı var.","bi-ráz jas-ta-yı́m. ba-shım-dá a-rı́ var","Estoy un poco enfermo. Me duele la cabeza."],
 ["Ana","Acıktın mı? Çorba yapayım.","a-yık-tı́n mı? chor-bá ya-pa-yı́m","¿Tienes hambre? Te hago una sopa."],
 ["Mehmet","Hayır, aç değilim. Sadece uykum var.","ja-yı́r, ach de-í-lim. sá-de-ye uy-kúm var","No, no tengo hambre. Solo tengo sueño."],
 ["Ana","O zaman dinlen. Endişelenme, ben buradayım.","o za-mán din-lén. en-di-shé-len-me, ben bu-ra-da-yı́m","Entonces descansa. No te preocupes, aquí estoy."],
 ["Mehmet","Sen çok iyi bir arkadaşsın.","sen chok i-yí bir ar-ka-dásh-sın","Eres muy buena amiga."]]],
22:["Ana y Mehmet se cuentan qué hicieron ayer.",[
 ["Ana","Dün ne yaptın?","dün ne yap-tı́n","¿Qué hiciste ayer?"],
 ["Mehmet","Sabah ders çalıştım, sonra müzik dinledim.","sa-báj ders cha-lısh-tı́m, son-rá mü-zík din-le-dím","En la mañana estudié y luego escuché música."],
 ["Ana","Ben de pazardan meyve aldım.","ben de pa-zar-dán mey-vé al-dı́m","Yo compré fruta en el mercado."],
 ["Mehmet","Annene yardım ettin mi?","an-ne-né yar-dı́m et-tín mi","¿Ayudaste a tu mamá?"],
 ["Ana","Evet, mutfakta yardım ettim. Sonra seni bekledim!","é-vet, mut-fak-tá yar-dı́m et-tím. son-rá se-ní bek-le-dím","Sí, le ayudé en la cocina. ¡Luego te esperé!"],
 ["Mehmet","Özür dilerim! Telefonumu kapattım.","ö-zür di-le-rím! te-le-fo-nu-mú ka-pat-tı́m","¡Perdón! Apagué mi teléfono."]]],
23:["Mehmet le pregunta a Ana por su fin de semana en la ciudad.",[
 ["Mehmet","Hafta sonu ne yaptın? Plaja gittin mi?","jaf-tá so-nú ne yap-tı́n? pla-zhá git-tín mi","¿Qué hiciste el fin de semana? ¿Fuiste a la playa?"],
 ["Ana","Hayır, plaja gitmedim. Şehirde kaldım.","ja-yı́r, pla-zhá gít-me-dim. she-jir-dé kal-dı́m","No, no fui a la playa. Me quedé en la ciudad."],
 ["Mehmet","Kütüphaneye gittin mi?","kü-tüp-ja-ne-yé git-tín mi","¿Fuiste a la biblioteca?"],
 ["Ana","Gittim, ama kitap almadım. Sonra parkta yürüdüm.","git-tím, a-má ki-táp ál-ma-dım. son-rá park-tá yü-rü-düm","Sí fui, pero no saqué libros. Luego caminé por el parque."],
 ["Mehmet","Köprünün yanındaki lokantada yemek yedin mi?","köp-rü-nün ya-nın-da-kí lo-kan-ta-dá ye-mék ye-dín mi","¿Comiste en el restaurante junto al puente?"],
 ["Ana","Hayır, orada yemedim. Meydanda dondurma yedim!","ja-yı́r, o-ra-dá yé-me-dim. mey-dan-dá don-dur-má ye-dím","No, ahí no comí. ¡Comí helado en la plaza!"]]]
},ar:{
21:["Ana y Karim deciden cómo viajar a Áqaba.",[
 ["Karim","فِي العُطْلَةِ نُسَافِرُ إِلَى العَقَبَة؟","fī l-ʿuṭlati nusāfiru ilā l-ʿaqaba?","¿En las vacaciones viajamos a Áqaba?"],
 ["Ana","فِكْرَةٌ جَمِيلَة! بِالسَّيَّارَةِ أَمْ بِالطَّائِرَة؟","fikratun jamīla! bis-sayyārati am biṭ-ṭāʾira?","¡Buena idea! ¿En coche o en avión?"],
 ["Karim","الطَّائِرَةُ سَرِيعَة، لٰكِنَّ السَّيَّارَةَ أَرْخَص.","aṭ-ṭāʾiratu sarīʿa, lākinna s-sayyārata arkhaṣ.","El avión es rápido, pero el coche es más barato."],
 ["Ana","نَذْهَبُ بِالسَّيَّارَة. الطَّرِيقُ جَمِيل.","nadhhabu bis-sayyāra. aṭ-ṭarīqu jamīl.","Vamos en coche. El camino es bonito."],
 ["Karim","حَسَنًا. أَيْنَ حَقِيبَةُ السَّفَر؟","ḥasanan. ayna ḥaqībatu s-safar?","Bueno. ¿Dónde está la maleta?"],
 ["Ana","هُنَا. وَخُذِ الخَرِيطَةَ أَيْضًا!","hunā. wa-khudhi l-kharīṭata ayḍan!","Aquí. ¡Y llévate también el mapa!"]]],
22:["Karim tiene examen y Ana se va a trabajar.",[
 ["Ana","هَلْ عِنْدَكَ امْتِحَانٌ غَدًا؟","hal ʿindaka mtiḥānun ghadan?","¿Tienes examen mañana?"],
 ["Karim","نَعَم، فِي دَرْسِ اللُّغَةِ الإِسْبَانِيَّة.","naʿam, fī darsi l-lughati l-isbāniyya.","Sí, en la clase de español."],
 ["Ana","هَلْ عِنْدَكَ وَاجِبٌ كَثِير؟","hal ʿindaka wājibun kathīr?","¿Tienes mucha tarea?"],
 ["Karim","كَثِيرٌ جِدًّا! أَكْتُبُ فِي دَفْتَرِي كُلَّ يَوْم.","kathīrun jiddan! aktubu fī daftarī kulla yawm.","¡Muchísima! Escribo en mi cuaderno todos los días."],
 ["Ana","أَنَا ذَاهِبَةٌ إِلَى العَمَل. عِنْدِي اجْتِمَاعٌ مَعَ المُدِير.","anā dhāhibatun ilā l-ʿamal. ʿindī jtimāʿun maʿa l-mudīr.","Yo me voy al trabajo. Tengo junta con el jefe."],
 ["Karim","بِالتَّوْفِيق! لَا تَنْسَيْ قَلَمَكِ.","bit-tawfīq! lā tansay qalamaki.","¡Suerte! No olvides tu lápiz."]]],
23:["Ana paga en la caja del supermercado.",[
 ["Vendedor","أَهْلًا وَسَهْلًا! هَلْ تُرِيدِينَ كِيسًا؟","ahlan wa-sahlan! hal turīdīna kīsan?","¡Bienvenida! ¿Quiere una bolsa?"],
 ["Ana","نَعَم، مِنْ فَضْلِكَ. بِكَمْ كُلُّ هٰذَا؟","naʿam, min faḍlika. bikam kullu hādhā?","Sí, por favor. ¿Cuánto es todo esto?"],
 ["Vendedor","عِشْرُونَ دِرْهَمًا. اليَوْمَ عِنْدَنَا تَخْفِيضٌ عَلَى الحَلِيب.","ʿishrūna dirhaman. al-yawma ʿindanā takhfīḍun ʿalā l-ḥalīb.","Veinte dírhams. Hoy hay descuento en la leche."],
 ["Ana","هَلْ أَدْفَعُ بِالبِطَاقَة؟","hal adfaʿu bil-biṭāqa?","¿Puedo pagar con tarjeta?"],
 ["Vendedor","طَبْعًا. تَفَضَّلِي الإِيصَال.","ṭabʿan. tafaḍḍalī l-īṣāl.","Claro. Aquí tiene el recibo."],
 ["Ana","شُكْرًا. هٰذِهِ الشُّوكُولَاتَةُ هَدِيَّةٌ لِكَرِيم.","shukran. hādhihi sh-shūkūlātatu hadiyyatun li-karīm.","Gracias. Este chocolate es un regalo para Karim."]]],
24:["Karim invita a Ana al gimnasio y al partido.",[
 ["Ana","مَاذَا تَفْعَلُ هٰذَا المَسَاء؟","mādhā tafʿalu hādhā l-masāʾ?","¿Qué haces esta tarde?"],
 ["Karim","أَذْهَبُ إِلَى النَّادِي الرِّيَاضِيّ. تَعَالَيْ مَعِي!","adhhabu ilā n-nādī r-riyāḍī. taʿālay maʿī!","Voy al gimnasio. ¡Ven conmigo!"],
 ["Ana","لَا أُحِبُّ الرِّيَاضَة. أُحِبُّ المُوسِيقَى وَالرَّسْم.","lā uḥibbu r-riyāḍa. uḥibbu l-mūsīqā war-rasm.","No me gusta el deporte. Me gustan la música y el dibujo."],
 ["Karim","يَوْمَ السَّبْتِ يَلْعَبُ فَرِيقِي. هَلْ تَأْتِينَ إِلَى المُبَارَاة؟","yawma s-sabti yalʿabu farīqī. hal taʾtīna ilā l-mubārāh?","El sábado juega mi equipo. ¿Vienes al partido?"],
 ["Ana","نَعَم! وَبَعْدَهَا نَتَنَزَّهُ فِي الحَدِيقَة.","naʿam! wa-baʿdahā natanazzahu fī l-ḥadīqa.","¡Sí! Y después paseamos por el parque."],
 ["Karim","اتَّفَقْنَا! أُحْضِرُ الكُرَةَ أَيْضًا.","ittafaqnā! uḥḍiru l-kurata ayḍan.","¡Trato hecho! También llevo la pelota."]]],
25:["A Ana se le acaba la batería del celular.",[
 ["Ana","بَطَّارِيَّةُ جَوَّالِي تَنْتَهِي.","baṭṭāriyyatu jawwālī tantahī.","Se le acaba la batería a mi celular."],
 ["Karim","شَاحِنِي هُنَا. خُذِيه!","shāḥinī hunā. khudhīh!","Aquí está mi cargador. ¡Tómalo!"],
 ["Ana","شُكْرًا. مَا كَلِمَةُ سِرِّ الوَايْ فَايْ؟","shukran. mā kalimatu sirri l-wāy fāy?","Gracias. ¿Cuál es la contraseña del wifi?"],
 ["Karim","سَهْلَةٌ جِدًّا: وَاحِد، اثْنَان، ثَلَاثَة، أَرْبَعَة.","sahlatun jiddan: wāḥid, ithnān, thalātha, arbaʿa.","Muy fácil: uno, dos, tres, cuatro."],
 ["Ana","أُرْسِلُ صُوَرًا وَفِيدْيُو لِأُمِّي.","ursilu ṣuwaran wa-fīdyū li-ummī.","Le mando fotos y un video a mi mamá."],
 ["Karim","أَرْسِلِيهَا لِي أَيْضًا! هَلْ عِنْدَكِ رَقْمِي؟","arsilīhā lī ayḍan! hal ʿindaki raqmī?","¡Mándamelas también! ¿Tienes mi número?"]]],
26:["Karim no se siente bien y Ana lo cuida.",[
 ["Ana","مَا بِكَ يَا كَرِيم؟ تَبْدُو حَزِينًا.","mā bika yā karīm? tabdū ḥazīnan.","¿Qué tienes, Karim? Te ves triste."],
 ["Karim","أَنَا تَعْبَان، وَعِنْدِي أَلَمٌ فِي رَأْسِي.","anā taʿbān, wa-ʿindī alamun fī raʾsī.","Estoy cansado y me duele la cabeza."],
 ["Ana","هَلْ أَنْتَ جَوْعَان؟ أُحَضِّرُ لَكَ شُورْبَة.","hal anta jawʿān? uḥaḍḍiru laka shūrba.","¿Tienes hambre? Te preparo una sopa."],
 ["Karim","لَا، لَسْتُ جَوْعَانَ. عِنْدِي نُعَاسٌ فَقَط.","lā, lastu jawʿāna. ʿindī nuʿāsun faqaṭ.","No, no tengo hambre. Solo tengo sueño."],
 ["Ana","اسْتَرِحْ إِذَنْ. لَا تَقْلَقْ، أَنَا هُنَا.","istariḥ idhan. lā taqlaq, anā hunā.","Entonces descansa. No te preocupes, aquí estoy."],
 ["Karim","أَنْتِ صَدِيقَةٌ رَائِعَة.","anti ṣadīqatun rāʾiʿa.","Eres una amiga maravillosa."]]],
27:["Ana y Karim se cuentan qué hicieron ayer.",[
 ["Ana","مَاذَا فَعَلْتَ أَمْسِ؟","mādhā faʿalta ams?","¿Qué hiciste ayer?"],
 ["Karim","قَرَأْتُ فِي الصَّبَاح، ثُمَّ سَمِعْتُ مُوسِيقَى.","qaraʾtu fī ṣ-ṣabāḥ, thumma samiʿtu mūsīqā.","En la mañana leí y luego escuché música."],
 ["Ana","أَنَا ذَهَبْتُ إِلَى السُّوقِ وَاشْتَرَيْتُ فَاكِهَة.","anā dhahabtu ilā s-sūqi washtaraytu fākiha.","Yo fui al mercado y compré fruta."],
 ["Karim","هَلْ أَكَلْتِ الغَدَاءَ مَعَ أُمِّكِ؟","hal akalti l-ghadāʾa maʿa ummiki?","¿Comiste con tu mamá?"],
 ["Ana","نَعَم، ثُمَّ انْتَظَرْتُكَ سَاعَة!","naʿam, thumma ntaẓartuka sāʿa!","Sí, ¡y luego te esperé una hora!"],
 ["Karim","آسِف! أَغْلَقْتُ جَوَّالِي.","āsif! aghlaqtu jawwālī.","¡Perdón! Apagué mi celular."]]],
28:["Karim le pregunta a Ana por su fin de semana en la ciudad.",[
 ["Karim","مَاذَا فَعَلْتِ فِي نِهَايَةِ الأُسْبُوع؟ هَلْ ذَهَبْتِ إِلَى الشَّاطِئ؟","mādhā faʿalti fī nihāyati l-usbūʿ? hal dhahabti ilā sh-shāṭiʾ?","¿Qué hiciste el fin de semana? ¿Fuiste a la playa?"],
 ["Ana","لَا، لَمْ أَذْهَبْ إِلَى الشَّاطِئ. بَقِيتُ فِي المَدِينَة.","lā, lam adhhab ilā sh-shāṭiʾ. baqītu fī l-madīna.","No, no fui a la playa. Me quedé en la ciudad."],
 ["Karim","هَلْ ذَهَبْتِ إِلَى المَكْتَبَة؟","hal dhahabti ilā l-maktaba?","¿Fuiste a la biblioteca?"],
 ["Ana","نَعَم، لٰكِنِّي مَا أَخَذْتُ كُتُبًا. ثُمَّ مَشَيْتُ فِي الحَدِيقَة.","naʿam, lākinnī mā akhadhtu kutuban. thumma mashaytu fī l-ḥadīqa.","Sí, pero no saqué libros. Luego caminé por el parque."],
 ["Karim","هَلْ أَكَلْتِ فِي المَطْعَمِ قُرْبَ الجِسْر؟","hal akalti fī l-maṭʿami qurba l-jisr?","¿Comiste en el restaurante junto al puente?"],
 ["Ana","لَمْ آكُلْ هُنَاكَ. أَكَلْتُ بُوظَةً فِي المَيْدَان!","lam ākul hunāka. akaltu būẓatan fī l-maydān!","No comí ahí. ¡Comí helado en la plaza!"]]]
}};
try{if(typeof HARF==="object")for(const l in D){const U=HARF[l]&&HARF[l].units;if(!U)continue;
  for(const k in D[l]){const u=U[+k];if(!u||!u.d)continue;
    if(u.d.set!==OLD[l][k])continue; /* solo cambia la escena que puso v84; respeta cualquier otra */
    u.d={set:D[l][k][0],l:D[l][k][1].map(z=>z.slice())}}}}catch(e){window.__hc&&__hc(e)}
})();
