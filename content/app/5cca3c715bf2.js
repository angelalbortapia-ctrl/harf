/* v84 · personajes dibujados para las escenas, diálogos nuevos (tr 16-23, ar 21-28) */
(function(){
/* ---------- 1 · diálogos de escena ---------- */
const D={tr:{
16:["Mehmet invita a Ana a desayunar en su casa.",[
 ["Mehmet","Günaydın! Kahvaltı hazır.","gün-ai-dı́n. kaj-val-tı́ ja-zı́r","¡Buenos días! El desayuno está listo."],
 ["Ana","Harika! Peynir ve yumurta var mı?","ja-ri-ká. pey-nír ve yu-mur-tá var mı","¡Qué bien! ¿Hay queso y huevos?"],
 ["Mehmet","Evet. Çay mı, süt mü istersin?","é-vet. chai mı, süt mü is-ter-sín","Sí. ¿Quieres té o leche?"],
 ["Ana","Çay lütfen, şekersiz.","chai lüt-fén, she-ker-síz","Té, por favor, sin azúcar."],
 ["Mehmet","Meyve suyu da var.","mey-vé su-yú da var","También hay jugo."],
 ["Ana","Çok güzel! Tuzu verir misin?","chok gü-zél. tu-zú ve-rír mi-sin","¡Está muy bueno! ¿Me pasas la sal?"]]],
17:["Ana y Mehmet preparan una ensalada.",[
 ["Mehmet","Bugün salata yapalım mı?","bu-gǘn sa-la-tá ya-pa-lı́m mı","¿Hacemos una ensalada hoy?"],
 ["Ana","Evet! Salatalık ve biber var.","é-vet. sa-la-ta-lı́k ve bi-bér var","¡Sí! Hay pepino y pimiento."],
 ["Mehmet","Limon da lazım. Zeytin sever misin?","li-món da la-zı́m. zey-tín se-vér mi-sin","También hace falta limón. ¿Te gustan las aceitunas?"],
 ["Ana","Çok severim! Sarımsak koyalım mı?","chok se-ve-rím. sa-rım-sák ko-ya-lı́m mı","¡Me encantan! ¿Le ponemos ajo?"],
 ["Mehmet","Biraz. Tatlı olarak kiraz ve şeftali var.","bi-ráz. tat-lı́ o-la-rák ki-ráz ve shef-ta-lí var","Un poco. De postre hay cerezas y duraznos."],
 ["Ana","Ben armut istiyorum!","ben ar-mút is-ti-yo-rúm","¡Yo quiero pera!"]]],
18:["Hace frío y Ana se prepara para salir con Mehmet.",[
 ["Mehmet","Dışarısı çok soğuk. Montunu giy!","dı-sha-rı-sı́ chok so-úk. mon-tu-nú giy","Afuera hace mucho frío. ¡Ponte el abrigo!"],
 ["Ana","Tamam. Atkı ve eldiven de alıyorum.","ta-mám. at-kı́ ve el-di-vén de a-lı-yo-rúm","Está bien. También llevo bufanda y guantes."],
 ["Mehmet","Şapkan nerede?","shap-kán ne-re-dé","¿Dónde está tu sombrero?"],
 ["Ana","Şapkam yok, ama kalın bir kazak giyiyorum.","shap-kám yok, a-má ka-lı́n bir ka-zák gi-yi-yo-rúm","No tengo sombrero, pero me pongo un suéter grueso."],
 ["Mehmet","Güzel. Botların da çok şık.","gü-zél. bot-la-rı́n da chok shık","Bien. Tus botas también son muy elegantes."],
 ["Ana","Teşekkürler! Gözlüğümü de alayım.","te-shek-kür-lér. göz-lü-ü-mǘ de a-la-yı́m","¡Gracias! Voy a llevar también mis lentes."]]],
19:["Mehmet busca su teléfono por toda la casa.",[
 ["Mehmet","Telefonum nerede? Bulamıyorum!","te-le-fo-núm ne-re-dé. bu-la-mı-yo-rúm","¿Dónde está mi teléfono? ¡No lo encuentro!"],
 ["Ana","Buzdolabının üstünde mi?","buz-do-la-bı-nı́n üs-tün-dé mi","¿Está encima del refrigerador?"],
 ["Mehmet","Hayır. Aynanın önünde de yok.","já-yır. ai-na-nı́n ö-nün-dé de yok","No. Tampoco está frente al espejo."],
 ["Ana","Merdivende mi? Ya da bahçede?","mer-di-ven-dé mi. ya da baj-che-dé","¿En la escalera? ¿O en el jardín?"],
 ["Mehmet","Bir dakika... Lambanın yanında!","bir da-ki-ká... lam-ba-nı́n ya-nın-dá","Un momento... ¡Junto a la lámpara!"],
 ["Ana","Harika! Şimdi kahve içelim.","ja-ri-ká. shim-dí kaj-vé i-che-lím","¡Genial! Ahora tomemos un café."]]],
20:["Después del partido, a Mehmet le duele todo.",[
 ["Ana","Ne oldu? İyi misin?","ne ol-dú. i-yí mi-sin","¿Qué pasó? ¿Estás bien?"],
 ["Mehmet","Futbol oynadım. Ayağım ağrıyor.","fut-ból oy-na-dı́m. a-ya-ı́m a-rı-yór","Jugué futbol. Me duele el pie."],
 ["Ana","Sadece ayağın mı?","sa-de-yé a-ya-ı́n mı","¿Solo el pie?"],
 ["Mehmet","Dizim ve omzum da ağrıyor. Sırtım da!","di-zím ve om-zúm da a-rı-yór. sır-tı́m da","También me duelen la rodilla y el hombro. ¡Y la espalda!"],
 ["Ana","Çok yorgunsun. Biraz dinlen.","chok yor-gun-sún. bi-ráz din-lén","Estás muy cansado. Descansa un poco."],
 ["Mehmet","Haklısın. Yarın tekrar oynarım!","jak-lı-sı́n. ya-rı́n tek-rár oy-na-rı́m","Tienes razón. ¡Mañana juego otra vez!"]]],
21:["Ana y Mehmet visitan el zoológico.",[
 ["Ana","Bak, kaplan! Çok büyük.","bak, kap-lán. chok bü-yǘk","¡Mira, un tigre! Es muy grande."],
 ["Mehmet","Evet. Orada da bir kurt var.","é-vet. o-ra-dá da bir kurt var","Sí. Allá también hay un lobo."],
 ["Ana","Tilki nerede? Tilkileri çok severim.","til-kí ne-re-dé. til-ki-le-rí chok se-ve-rím","¿Dónde está el zorro? Me encantan los zorros."],
 ["Mehmet","Tilki yok, ama yılan var!","til-kí yok, a-má yı-lán var","No hay zorro, ¡pero hay una serpiente!"],
 ["Ana","Hayır, yılan istemiyorum! Kaplumbağa daha iyi.","já-yır, yı-lán is-te-mi-yo-rúm. kap-lum-ba-á da-já i-yí","¡No, no quiero serpientes! La tortuga es mejor."],
 ["Mehmet","Tamam. Bak, bir kelebek geliyor.","ta-mám. bak, bir ke-le-bék ge-li-yór","Está bien. Mira, viene una mariposa."]]],
22:["Ana y Mehmet buscan la biblioteca.",[
 ["Ana","Kütüphane nerede, biliyor musun?","kü-tüp-ja-né ne-re-dé, bi-li-yór mu-sun","¿Sabes dónde está la biblioteca?"],
 ["Mehmet","Evet, meydanın yanında.","é-vet, mey-da-nı́n ya-nın-dá","Sí, junto a la plaza."],
 ["Ana","Uzak mı? Köprüden geçiyor muyuz?","u-zák mı. köp-rü-dén ge-chi-yór mu-yuz","¿Está lejos? ¿Cruzamos el puente?"],
 ["Mehmet","Hayır, yakın. Bankanın karşısında.","já-yır, ya-kı́n. ban-ka-nı́n kar-shı-sın-dá","No, está cerca. Está frente al banco."],
 ["Ana","Sonra parka gidelim mi?","son-rá par-ká gi-de-lím mi","¿Después vamos al parque?"],
 ["Mehmet","Olur! Parkın yanında güzel bir lokanta da var.","o-lúr. par-kı́n ya-nın-dá gü-zél bir lo-kan-tá da var","¡Va! Junto al parque también hay un buen restaurante."]]],
23:["Ana planea un viaje a Capadocia con Mehmet.",[
 ["Ana","Tatilde Kapadokya'ya gitmek istiyorum.","ta-til-dé ka-pa-dók-ya-ya git-mék is-ti-yo-rúm","En las vacaciones quiero ir a Capadocia."],
 ["Mehmet","Harika! Uçakla mı, otobüsle mi?","ja-ri-ká. u-chak-lá mı, o-to-büs-lé mi","¡Genial! ¿En avión o en autobús?"],
 ["Ana","Otobüs ucuz ama yolculuk uzun.","o-to-büs u-yúz a-má yol-yu-lúk u-zún","El autobús es barato, pero el viaje es largo."],
 ["Mehmet","Uçak çok hızlı. Otobüs on saat!","u-chák chok jız-lı́. o-to-büs on sa-át","El avión es muy rápido. ¡En autobús son diez horas!"],
 ["Ana","O zaman uçak. Orada bisiklet kiralayalım mı?","o za-mán u-chák. o-ra-dá bi-sik-lét ki-ra-la-ya-lı́m mı","Entonces avión. ¿Rentamos bicicletas allá?"],
 ["Mehmet","Olur! Haritayı ben getiririm.","o-lúr. ja-ri-ta-yı́ ben ge-ti-ri-rím","¡Va! Yo llevo el mapa."]]]
},ar:{
21:["Karim invita a Ana a desayunar en Ammán.",[
 ["Karim","صَبَاحُ الخَيْر! الفُطُورُ جَاهِز.","ṣabāḥu l-khayr! al-fuṭūru jāhiz","¡Buenos días! El desayuno está listo."],
 ["Ana","صَبَاحُ النُّور! هَلْ عِنْدَكَ جُبْن؟","ṣabāḥu n-nūr! hal ʿindaka jubn?","¡Buenos días! ¿Tienes queso?"],
 ["Karim","نَعَم، وَبَيْضٌ أَيْضًا. شَايٌ أَمْ حَلِيب؟","naʿam, wa-bayḍun ayḍan. shāyun am ḥalīb?","Sí, y también huevos. ¿Té o leche?"],
 ["Ana","شَاي مِنْ فَضْلِكَ، بِدُونِ سُكَّر.","shāy min faḍlika, bidūni sukkar","Té, por favor, sin azúcar."],
 ["Karim","وَهٰذَا كُوبُ عَصِيرٍ لَكِ.","wa-hādhā kūbu ʿaṣīrin laki","Y este vaso de jugo es para ti."],
 ["Ana","شُكْرًا! أَعْطِنِي المِلْحَ مِنْ فَضْلِكَ.","shukran! aʿṭinī l-milḥa min faḍlika","¡Gracias! Pásame la sal, por favor."]]],
22:["Ana y Karim preparan una ensalada.",[
 ["Karim","هَيَّا نَعْمَلْ سَلَطَة!","hayyā naʿmal salaṭa!","¡Vamos a hacer una ensalada!"],
 ["Ana","عِنْدَنَا خِيَارٌ وَفُلْفُل.","ʿindanā khiyārun wa-fulful","Tenemos pepino y pimiento."],
 ["Karim","وَنَحْتَاجُ لَيْمُونًا وَثُومًا.","wa-naḥtāju laymūnan wa-thūman","Y necesitamos limón y ajo."],
 ["Ana","هَلْ تُحِبُّ الزَّيْتُون؟","hal tuḥibbu z-zaytūn?","¿Te gustan las aceitunas?"],
 ["Karim","طَبْعًا! وَبَعْدَ الأَكْلِ خَوْخٌ وَتَمْر.","ṭabʿan! wa-baʿda l-akli khawkhun wa-tamr","¡Claro! Y después de comer hay duraznos y dátiles."],
 ["Ana","أَنَا أُرِيدُ كُمَّثْرَى!","anā urīdu kummathrā!","¡Yo quiero pera!"]]],
23:["Hace frío y Ana se prepara para salir con Karim.",[
 ["Karim","الجَوُّ بَارِدٌ جِدًّا. اِلْبَسِي المِعْطَف!","al-jawwu bāridun jiddan. ilbasī l-miʿṭaf!","Hace mucho frío. ¡Ponte el abrigo!"],
 ["Ana","حَسَنًا. وَآخُذُ الوِشَاحَ وَالقُفَّازَات.","ḥasanan. wa-ākhudhu l-wishāḥa wa-l-quffāzāt","Está bien. Y llevo la bufanda y los guantes."],
 ["Karim","أَيْنَ قُبَّعَتُكِ؟","ayna qubbaʿatuki?","¿Dónde está tu sombrero?"],
 ["Ana","لَيْسَ عِنْدِي قُبَّعَة، لٰكِنْ عِنْدِي كَنْزَةٌ دَافِئَة.","laysa ʿindī qubbaʿa, lākin ʿindī kanzatun dāfiʾa","No tengo sombrero, pero tengo un suéter calientito."],
 ["Karim","جَمِيل. وَسَاعَتُكِ جَمِيلَةٌ أَيْضًا.","jamīl. wa-sāʿatuki jamīlatun ayḍan","Bien. Y tu reloj también es bonito."],
 ["Ana","شُكْرًا! سَآخُذُ نَظَّارَتِي أَيْضًا.","shukran! saʾākhudhu naẓẓāratī ayḍan","¡Gracias! También voy a llevar mis lentes."]]],
24:["Karim busca su teléfono por toda la casa.",[
 ["Karim","أَيْنَ هَاتِفِي؟ لَا أَجِدُهُ!","ayna hātifī? lā ajiduhu!","¿Dónde está mi teléfono? ¡No lo encuentro!"],
 ["Ana","هَلْ هُوَ عَلَى الثَّلَّاجَة؟","hal huwa ʿalā th-thallāja?","¿Está sobre el refrigerador?"],
 ["Karim","لَا. وَلَيْسَ أَمَامَ المِرْآة.","lā. wa-laysa amāma l-mirʾāh","No. Y no está frente al espejo."],
 ["Ana","عَلَى الأَرْض؟ أَوْ فِي الحَدِيقَة؟","ʿalā l-arḍ? aw fī l-ḥadīqa?","¿En el suelo? ¿O en el jardín?"],
 ["Karim","لَحْظَة... هُوَ بِجَانِبِ المِصْبَاح!","laḥẓa... huwa bijānibi l-miṣbāḥ!","Un momento... ¡Está junto a la lámpara!"],
 ["Ana","مُمْتَاز! الآنَ نَشْرَبُ القَهْوَة.","mumtāz! al-āna nashrabu l-qahwa","¡Excelente! Ahora tomamos café."]]],
25:["Después del partido, a Karim le duele todo.",[
 ["Ana","مَاذَا حَدَثَ؟ هَلْ أَنْتَ بِخَيْر؟","mādhā ḥadatha? hal anta bikhayr?","¿Qué pasó? ¿Estás bien?"],
 ["Karim","لَعِبْتُ كُرَةَ القَدَم. قَدَمِي تُؤْلِمُنِي.","laʿibtu kurata l-qadam. qadamī tuʾlimunī","Jugué futbol. Me duele el pie."],
 ["Ana","قَدَمُكَ فَقَط؟","qadamuka faqaṭ?","¿Solo el pie?"],
 ["Karim","وَرُكْبَتِي وَكَتِفِي أَيْضًا. وَظَهْرِي!","wa-rukbatī wa-katifī ayḍan. wa-ẓahrī!","También la rodilla y el hombro. ¡Y la espalda!"],
 ["Ana","أَنْتَ مُتْعَبٌ جِدًّا. اِرْتَحْ قَلِيلًا.","anta mutʿabun jiddan. irtaḥ qalīlan","Estás muy cansado. Descansa un poco."],
 ["Karim","مَعَكِ حَقّ. غَدًا أَلْعَبُ مَرَّةً أُخْرَى!","maʿaki ḥaqq. ghadan alʿabu marratan ukhrā!","Tienes razón. ¡Mañana juego otra vez!"]]],
26:["Ana y Karim visitan el zoológico de Ammán.",[
 ["Ana","اُنْظُرْ، نَمِر! كَبِيرٌ جِدًّا.","unẓur, namir! kabīrun jiddan","¡Mira, un tigre! Es muy grande."],
 ["Karim","نَعَم. وَهُنَاكَ دُبٌّ أَيْضًا.","naʿam. wa-hunāka dubbun ayḍan","Sí. Y allá también hay un oso."],
 ["Ana","أَيْنَ الثَّعْلَب؟ أُحِبُّ الثَّعَالِب.","ayna th-thaʿlab? uḥibbu th-thaʿālib","¿Dónde está el zorro? Me encantan los zorros."],
 ["Karim","لَا يُوجَدُ ثَعْلَب، لٰكِنْ يُوجَدُ ثُعْبَان!","lā yūjadu thaʿlab, lākin yūjadu thuʿbān!","No hay zorro, ¡pero hay una serpiente!"],
 ["Ana","لَا، لَا أُرِيدُ الثُّعْبَان! السُّلَحْفَاةُ أَحْسَن.","lā, lā urīdu th-thuʿbān! as-sulaḥfātu aḥsan","¡No, no quiero la serpiente! La tortuga es mejor."],
 ["Karim","طَيِّب. اُنْظُرِي، فَرَاشَة!","ṭayyib. unẓurī, farāsha!","Está bien. Mira, ¡una mariposa!"]]],
27:["Ana y Karim buscan la biblioteca.",[
 ["Ana","هَلْ تَعْرِفُ أَيْنَ المَكْتَبَة؟","hal taʿrifu ayna l-maktaba?","¿Sabes dónde está la biblioteca?"],
 ["Karim","نَعَم، بِجَانِبِ المَيْدَان.","naʿam, bijānibi l-maydān","Sí, junto a la plaza."],
 ["Ana","هَلْ هِيَ بَعِيدَة؟ هَلْ نَعْبُرُ الجِسْر؟","hal hiya baʿīda? hal naʿburu l-jisr?","¿Está lejos? ¿Cruzamos el puente?"],
 ["Karim","لَا، هِيَ قَرِيبَة، أَمَامَ البَنْك.","lā, hiya qarība, amāma l-bank","No, está cerca, frente al banco."],
 ["Ana","وَبَعْدَ ذٰلِكَ نَذْهَبُ إِلَى الحَدِيقَةِ العَامَّة؟","wa-baʿda dhālika nadhhabu ilā l-ḥadīqati l-ʿāmma?","¿Y después vamos al parque?"],
 ["Karim","طَبْعًا! وَبِجَانِبِهَا مَطْعَمٌ جَيِّد.","ṭabʿan! wa-bijānibihā maṭʿamun jayyid","¡Claro! Y junto al parque hay un buen restaurante."]]],
28:["Ana planea un viaje a Petra con Karim.",[
 ["Ana","فِي العُطْلَةِ أُرِيدُ أَنْ أَذْهَبَ إِلَى البَتْرَاء.","fī l-ʿuṭlati urīdu an adhhaba ilā l-batrāʾ","En las vacaciones quiero ir a Petra."],
 ["Karim","رَائِع! بِالسَّيَّارَةِ أَمْ بِالتَّاكْسِي؟","rāʾiʿ! bis-sayyārati am bit-tāksī?","¡Genial! ¿En coche o en taxi?"],
 ["Ana","بِالسَّيَّارَة. هَلِ الطَّرِيقُ طَوِيل؟","bis-sayyāra. hali ṭ-ṭarīqu ṭawīl?","En coche. ¿El camino es largo?"],
 ["Karim","ثَلَاثُ سَاعَاتٍ تَقْرِيبًا.","thalāthu sāʿātin taqrīban","Unas tres horas."],
 ["Ana","طَيِّب. هَلْ عِنْدَكَ خَرِيطَة؟","ṭayyib. hal ʿindaka kharīṭa?","Bien. ¿Tienes un mapa?"],
 ["Karim","نَعَم، وَسَآخُذُ حَقِيبَةَ السَّفَرِ الكَبِيرَة!","naʿam, wa-saʾākhudhu ḥaqībata s-safari l-kabīra!","Sí, ¡y voy a llevar la maleta grande!"]]]
}};
try{if(typeof HARF==="object")for(const l in D){const U=HARF[l]&&HARF[l].units;if(!U)continue;
  for(const k in D[l]){const u=U[+k];if(!u||!u.d||!Array.isArray(u.d.l))continue;
    /* solo reemplaza las escenas genéricas de 2 frases, para no pisar mejoras posteriores */
    if(u.d.l.length>2||!/^Frases útiles/.test(u.d.set||""))continue;
    u.d={set:D[l][k][0],l:D[l][k][1].map(z=>z.slice())}}}}catch(e){window.__hc&&__hc(e)}

/* ---------- 2 · elenco dibujado ---------- */
const SK=["#F3C9A6","#E8B48F","#D9A27A","#C98E62","#A9724C"];
const C={
 Ana:{s:1,h:"long",hc:"#3B2418",t:"#F0716B",x:["ear"]},
 Mehmet:{s:2,h:"short",hc:"#1E1A1A",t:"#2457D6",x:["stub"]},
 Karim:{s:3,h:"curly",hc:"#191414",t:"#1F9D63",x:["beard"]},
 Carlos:{s:1,h:"short",hc:"#5A3A22",t:"#F28C28",x:["glasses"]},
 Elif:{s:0,h:"long",hc:"#8A3B1E",t:"#7C6CF2",x:["ear"]},
 Lina:{s:2,h:"hijab",hc:"#0F7B63",t:"#0F7B63",x:[]},
 Sami:{s:3,h:"short",hc:"#1C1717",t:"#F2B705",x:["stub"]},
 Can:{s:1,h:"messy",hc:"#2B1E16",t:"#E5484D",x:[]},
 Emre:{s:2,h:"side",hc:"#231A15",t:"#14A3A3",x:["mous"]},
 Rami:{s:3,h:"side",hc:"#161212",t:"#8E2F4F",x:["stub"]},
 Taxista:{s:2,h:"cap",hc:"#2A2420",t:"#3D4A63",cap:"#FFC53D",x:["mous"]},
 Vendedor:{s:3,h:"short",hc:"#3A3A3A",t:"#B8572E",x:["mous","apron"]},
 "Satıcı":{s:2,h:"short",hc:"#3A3A3A",t:"#B8572E",x:["mous","apron"]},
 Mesero:{s:1,h:"side",hc:"#2B201A",t:"#FFFDF8",x:["bow"]},
 "Señora":{s:0,h:"bun",hc:"#B9B4AE",t:"#C2577A",x:["glasses"]},
 "Señor":{s:1,h:"short",hc:"#C9C5C0",t:"#5B6B4E",x:["mous"]},
 "Farmacéutico":{s:1,h:"side",hc:"#3B2A20",t:"#FFFDF8",x:["coat","glasses"]},
 "Görevli":{s:2,h:"cap",hc:"#1E1A1A",t:"#24407E",cap:"#24407E",x:[]},
 Empleado:{s:3,h:"cap",hc:"#1E1A1A",t:"#24407E",cap:"#24407E",x:[]},
 Taxi:{s:2,h:"cap",hc:"#2A2420",t:"#3D4A63",cap:"#FFC53D",x:[]}
};
function hash(s){let h=7;for(const c of String(s))h=(h*31+c.codePointAt(0))>>>0;return h}
function spec(n){if(C[n])return C[n];const h=hash(n),hs=["short","long","side","curly","messy"],tc=["#2457D6","#1F9D63","#F0716B","#7C6CF2","#F28C28","#14A3A3"];
  return {s:h%5,h:hs[(h>>>3)%hs.length],hc:["#1E1A1A","#3B2418","#5A3A22","#8A3B1E"][(h>>>6)%4],t:tc[(h>>>9)%tc.length],x:[]}}
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.round(r*f);g=Math.round(g*f);b=Math.round(b*f);return "#"+((1<<24)|(Math.min(255,r)<<16)|(Math.min(255,g)<<8)|Math.min(255,b)).toString(16).slice(1)}
function person(name,full){const p=spec(name),sk=SK[p.s]||SK[1],skd=shade(sk,.86),hc=p.hc,t=p.t,td=shade(t,.82),X=p.x||[];
  let back="",hair="",acc="",body="";
  /* cuerpo */
  body+=`<path d="M8 64c1.5-11 9-17.5 24-17.5S54.5 53 56 64z" fill="${t}"/>`;
  if(X.includes("coat"))body=`<path d="M8 64c1.5-11 9-17.5 24-17.5S54.5 53 56 64z" fill="#FFFDF8" stroke="#D9DCE3" stroke-width=".8"/><path d="M26 47l6 9 6-9" fill="#9EC5F0"/><path d="M26 47l3 17M38 47l-3 17" stroke="#D9DCE3" stroke-width="1"/>`;
  if(t.toUpperCase()==="#FFFDF8"&&!X.includes("coat"))body=`<path d="M8 64c1.5-11 9-17.5 24-17.5S54.5 53 56 64z" fill="#FFFDF8" stroke="#D9DCE3" stroke-width=".8"/>`;
  if(X.includes("apron"))body+=`<path d="M22 50h20v14H22z" fill="#F4E6CF"/><path d="M24 50q8-5 16 0" fill="none" stroke="#E2CDA8" stroke-width="1.4"/>`;
  if(X.includes("bow"))body+=`<path d="M27 49.5l5 2.5-5 2.5zM37 49.5l-5 2.5 5 2.5z" fill="#1C2033"/><circle cx="32" cy="52" r="1.3" fill="#1C2033"/>`;
  const neck=`<path d="M27 38h10v9.5q-5 3-10 0z" fill="${skd}"/>`;
  /* pelo de atrás */
  if(p.h==="long")back=`<path d="M17 31q-1-19 15-19.5Q48 12 47 31l1.5 17q-6-1.5-9-6H24.5q-3 4.5-9 6z" fill="${hc}"/>`;
  if(p.h==="hijab")back=`<path d="M15.5 34Q14 10.5 32 10.5T48.5 34q0 9 7 18V64H8.5V52q7-9 7-18z" fill="${hc}"/><path d="M15.5 34Q14 10.5 32 10.5T48.5 34" fill="none" stroke="${shade(hc,.8)}" stroke-width="1.2"/>`;
  if(p.h==="bun")back=`<circle cx="32" cy="10.5" r="6" fill="${hc}"/>`;
  /* cara */
  const fx=p.h==="hijab";
  const ears=fx?"":`<ellipse cx="18.8" cy="30" rx="2.6" ry="3.4" fill="${skd}"/><ellipse cx="45.2" cy="30" rx="2.6" ry="3.4" fill="${skd}"/>`;
  const face=`<ellipse cx="32" cy="28.5" rx="${fx?11.6:13.2}" ry="${fx?13.2:14.6}" fill="${sk}"/>`;
  const eyes=`<g class="pe"><g fill="#2B211C"><ellipse cx="27" cy="29.5" rx="1.7" ry="2"/><ellipse cx="37" cy="29.5" rx="1.7" ry="2"/></g><g fill="#FFFDF8"><circle cx="27.6" cy="28.8" r=".6"/><circle cx="37.6" cy="28.8" r=".6"/></g></g>`;
  const brows=`<path d="M24.5 25.2q2.5-1.6 5 0M34.5 25.2q2.5-1.6 5 0" fill="none" stroke="${p.h==="hijab"?"#3B2A20":shade(hc,.9)}" stroke-width="1.3" stroke-linecap="round"/>`;
  const mouth=`<g class="pm"><path class="pm0" d="M28.6 35.2q3.4 3 6.8 0" fill="none" stroke="#8C3B2E" stroke-width="1.5" stroke-linecap="round"/><path class="pm1" d="M29 34.6q3 -.8 6 0q-.4 3.6-3 3.6t-3-3.6z" fill="#8C3B2E" opacity="0"/></g>`;
  const blush=`<g fill="#F2867A" opacity=".35"><ellipse cx="23.5" cy="33.5" rx="2.6" ry="1.6"/><ellipse cx="40.5" cy="33.5" rx="2.6" ry="1.6"/></g>`;
  const nose=`<path d="M32 30.5v2.6" stroke="${skd}" stroke-width="1.4" stroke-linecap="round"/>`;
  /* pelo de arriba */
  if(p.h==="short"||p.h==="cap"||p.h==="bun")hair=`<path d="M18.6 27.5Q18 12.8 32 12.5t13.4 15q-1.6-8-6.6-9.6Q33 20.5 24 18.6q-4 2.6-5.4 8.9z" fill="${hc}"/>`;
  if(p.h==="side")hair=`<path d="M18.6 28Q17.5 12.5 32 12.3q14.6.2 13.4 15.7-1-6.8-4.6-9.4Q30 21.5 22.5 17.6q-3 3.6-3.9 10.4z" fill="${hc}"/>`;
  if(p.h==="messy")hair=`<path d="M18.4 28q-2.4-9 3-13.6 1.6-4.6 6.6-3.6 3.2-3 7.4-.6 5-1.4 7.4 3.4 5 3.2 3 14.4-2.4-7-5.8-8.6-6 3-12.4.6-4.6 1.8-6.2 8z" fill="${hc}"/>`;
  if(p.h==="curly")hair=`<g fill="${hc}"><circle cx="21" cy="21" r="5"/><circle cx="26.5" cy="15.8" r="5.4"/><circle cx="33" cy="14" r="5.6"/><circle cx="39.5" cy="16" r="5.4"/><circle cx="44" cy="21.5" r="4.8"/><circle cx="19.6" cy="26.4" r="3.4"/><circle cx="45.4" cy="26.6" r="3.4"/></g>`;
  if(p.h==="long")hair=`<path d="M18.6 28.5Q18 12.6 32 12.4t13.4 16.1Q43 20 36 17.6q-4 3.4-11 3.8-5 1.6-6.4 7.1z" fill="${hc}"/>`;
  if(p.h==="cap")hair+=`<path d="M18.6 22.4Q19.6 10.6 32 10.6t13.4 11.8z" fill="${p.cap||"#24407E"}"/><path d="M30 21.4h19.4q2 .4.2 2.6H30z" fill="${shade(p.cap||"#24407E",.8)}"/>`;
  /* accesorios */
  if(X.includes("glasses"))acc+=`<g fill="none" stroke="#2B2F3A" stroke-width="1.3"><circle cx="27" cy="29.5" r="3.6"/><circle cx="37" cy="29.5" r="3.6"/><path d="M30.6 29.3h2.8"/></g>`;
  if(X.includes("stub"))acc+=`<path d="M20.6 33q1.6 9.6 11.4 10.2Q41.8 42.6 43.4 33q-1.4 4.6-4.6 6.4H25.2q-3.2-1.8-4.6-6.4z" fill="${hc}" opacity=".22"/>`;
  if(X.includes("beard"))acc+=`<path d="M19.6 31q.6 11.6 12.4 12.6Q43.8 42.6 44.4 31q-1.4 5.4-4.4 6.2-3.6-2.6-8-2.6t-8 2.6q-3-.8-4.4-6.2z" fill="${hc}"/>`;
  if(X.includes("mous"))acc+=`<path d="M27.4 33.8q4.6-2.6 9.2 0-2.4 1.2-4.6.4-2.2.8-4.6-.4z" fill="${hc==="#C9C5C0"?"#9A958F":hc}"/>`;
  if(X.includes("ear"))acc+=`<circle cx="18.6" cy="34.2" r="1.3" fill="#FFC53D"/><circle cx="45.4" cy="34.2" r="1.3" fill="#FFC53D"/>`;
  return `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g class="pall"><g class="ph">${back}</g>${body}${neck}<g class="ph">${ears}${face}${hair}${blush}${eyes}${brows}${nose}${mouth}${acc}</g></g></svg>`;
}
const bg=n=>{const t=spec(n).t;return t.toUpperCase()==="#FFFDF8"?"#E9EEF7":`color-mix(in srgb, ${t} 18%, #FFFDF8)`};
window.V84={person,bg,spec};

/* ---------- 3 · poner caras en escenas y diálogos ---------- */
const NOPE=/^(Palabra|Word|Mot|字|كلمة)\s?\d*$/;
const norm=s=>String(s||"").replace(/[ً-ْٰ]/g,"").replace(/[.!?¿¡،؟。！？…,\s]+/g," ").trim().toLowerCase();
let IDX=null,IDXL=null;
function idx(){if(IDX&&IDXL===S.lang)return IDX;IDX=[];IDXL=S.lang;
  try{(HARF[S.lang].units||[]).forEach((u,ui)=>{if(!u||!u.d||!u.d.l)return;const sp=[...new Set(u.d.l.map(z=>z[0]))];u.d.l.forEach(z=>IDX.push([norm(z[1]),z[0],sp]))})}catch(e){window.__hc&&__hc(e)}
  return IDX}
function find(txt){const k=norm(String(txt).replace(/…$/,""));if(!k)return null;const I=idx();
  return I.find(x=>x[0]===k)||I.find(x=>x[0].startsWith(k))||null}
function curUnit(){try{return typeof lesson!=="undefined"&&lesson&&typeof LU==="function"?LU():null}catch(e){return null}}
window.E84={face:function(e,n){return face(e,n)}};
function face(el,name){if(!name||NOPE.test(name))return;if(el.dataset.v84===name)return;el.dataset.v84=name;el.classList.add("v84p");el.style.setProperty("--pc",bg(name));el.innerHTML=person(name);el.setAttribute("title",name)}
function pass(){const V=document.getElementById("view");if(!V)return;
  try{
    V.querySelectorAll(".sca").forEach(sc=>{
      const wl=sc.querySelector(".sca-w.l"),wr=sc.querySelector(".sca-w.r");
      const fl=wl&&find((wl.querySelector(".sca-b")||{}).textContent||""),fr=wr&&find((wr.querySelector(".sca-b")||{}).textContent||"");
      const sp=(fl&&fl[2])||(fr&&fr[2])||null;
      if(wl&&fl)face(wl.querySelector(".sca-av"),fl[1]);
      if(wr&&fr)face(wr.querySelector(".sca-av"),fr[1]);
      if(sp&&!sc.querySelector(".v84-fig")&&!NOPE.test(sp[0])){
        const a=sp[0],b=sp[1];
        sc.insertAdjacentHTML("beforeend",`<span class="v84-fig l" data-n="${esc(a)}" style="--pc:${bg(a)}">${person(a)}</span>`+(b?`<span class="v84-fig r" data-n="${esc(b)}" style="--pc:${bg(b)}">${person(b)}</span>`:""));
        sc.classList.add("v84s")}
    });
    const u=curUnit();
    if(u&&u.d&&u.d.l){
      V.querySelectorAll(".bub[data-li] .who .av").forEach(av=>{const b=av.closest(".bub"),z=u.d.l[+b.dataset.li];if(z)face(av,z[0])});
      V.querySelectorAll(".ctx.inscene .sca-av").forEach(av=>{const k=av.closest(".k"),m=k&&/·\s*(.+?)\s+dice/.exec(k.textContent||"");if(!m)return;
        const who=m[1].trim(),z=u.d.l.find(x=>x[0]===who)||u.d.l.find(x=>(typeof speakerRef==="function"?speakerRef(x[0]):"")===who);face(av,z?z[0]:who)});
    }
  }catch(e){window.__hc&&__hc(e)}
}
let q=0;function soon(){if(q)return;q=requestAnimationFrame(()=>{q=0;pass()})}
function start(){const V=document.getElementById("view");if(!V)return;new MutationObserver(soon).observe(V,{childList:true,subtree:true});soon()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
