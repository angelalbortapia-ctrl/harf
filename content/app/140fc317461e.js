HARF.tr = {
name:"Turco", nat:"Türkçe", tts:"tr-TR", cls:"", typing:true, keys:["ç","ğ","ı","İ","ö","ş","ü"],
proper:["Meksika","Türkiye","İspanya","İstanbul","Ankara","İzmir","Ayasofya","Ana","Mehmet","Carlos","Elif","Ayşe","Türk","Türkçe","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi","Pazar"],
units:[
{t:"Saludos y presentarte", goal:"Saludar, decir tu nombre, preguntar el de otra persona y decir quién eres.",
 v:[["Merhaba","mer-ja-bá","Hola"],["Günaydın","gün-ai-dı́n","Buenos días","La ı (sin punto) es una «u» dicha con los labios estirados, sin redondearlos."],["İyi akşamlar","i-yí ak-sham-lár","Buenas tardes / noches"],["Teşekkür ederim","te-shek-kǘr e-dé-rim","Gracias","Informal: Sağ ol."],["Lütfen","lǘt-fen","Por favor"],["Evet","é-vet","Sí"],["Hayır","já-yır","No"],["ben","ben","yo"],["sen","sen","tú"],["öğrenci","öö-ren-yí","estudiante","La ğ no suena: alarga la ö. La c se pronuncia como «y» firme."],["öğretmen","öö-ret-mén","maestro/a"],["Memnun oldum","mem-nún ol-dúm","Mucho gusto"]],
 g:[
  {h:"«Me llamo…»: Benim adım…", b:"En esta frase no hay verbo. <b>Benim adım Ana</b> es literalmente «mi nombre Ana». <b>ad</b> = nombre y el sufijo <b>-ım</b> = «mi». Para preguntar: <b>Senin adın ne?</b> = «¿tu nombre qué?» (<b>-ın</b> = tu). En la conversación diaria se omiten benim y senin: <b>Adım Ana. Adın ne?</b>",
   ex:[["Benim adım Carlos.","bé-nim a-dı́m kar-lós","Me llamo Carlos."],["Senin adın ne?","sé-nin a-dı́n ne","¿Cómo te llamas?"],["Adım Elif.","a-dı́m e-líf","Me llamo Elif."]],
   q:[{q:"¿Cómo preguntas «¿cómo te llamas?»?",o:["Adın ne?","Adım ne?","Ad ne?"],a:0,why:"-ın = tu. «Adım» sería «mi nombre»."},{q:"«adım» significa…",o:["mi nombre","tu nombre","nombre"],a:0,why:"ad (nombre) + -ım (mi)."}]},
  {h:"«Soy…»: el sufijo personal y la armonía vocálica", b:"«Yo soy X» se dice pegando un sufijo a X: <b>öğretmen</b> → <b>öğretmenim</b> (soy maestro). La vocal del sufijo copia la última vocal de la palabra. A esto se le llama <b>armonía vocálica</b> y es la regla más importante del turco:<br>· tras <b>a, ı</b> → -ım<br>· tras <b>e, i</b> → -im<br>· tras <b>o, u</b> → -um<br>· tras <b>ö, ü</b> → -üm<br>Si la palabra termina en vocal se mete una <b>y</b>: öğrenci → öğrenci<b>y</b>im.",
   tb:[["Persona","Sufijo","Ejemplo"],["ben (yo)","-(y)ım / im / um / üm","öğrenciyim · soy estudiante"],["sen (tú)","-sın / sin / sun / sün","öğrencisin · eres estudiante"],["o (él, ella)","sin sufijo","öğrenci · es estudiante"]],
   ex:[["Ben öğrenciyim.","ben öö-ren-yí-yim","Soy estudiante."],["Sen doktorsun.","sen dok-tór-sun","Eres doctor."],["Ben Ana'yım.","ben a-ná-yım","Soy Ana."]],
   q:[{q:"«Soy maestro» (öğretmen):",o:["Öğretmenim","Öğretmenım","Öğretmensin"],a:0,why:"La última vocal es e → -im."},{q:"«Eres doctor» (doktor):",o:["Doktorsun","Doktorsin","Doktorum"],a:0,why:"La última vocal es o → -sun. «Doktorum» sería «soy doctor»."}]}
 ],
 d:{set:"En una reunión, Ana conoce a Mehmet.", l:[
  ["Mehmet","Merhaba!","mer-ja-bá","¡Hola!"],
  ["Ana","Merhaba! Benim adım Ana.","mer-ja-bá bé-nim a-dı́m a-ná","¡Hola! Me llamo Ana."],
  ["Mehmet","Memnun oldum Ana. Ben Mehmet.","mem-nún ol-dúm a-ná. ben meh-mét","Mucho gusto, Ana. Yo soy Mehmet."],
  ["Ana","Ben de memnun oldum.","ben de mem-nún ol-dúm","Igualmente (yo también encantada)."],
  ["Mehmet","Sen öğrenci misin?","sen öö-ren-yí mi-sin","¿Eres estudiante?"],
  ["Ana","Hayır, ben öğretmenim.","já-yır ben öö-ret-mé-nim","No, soy maestra."]]},
 s:[["Benim adım Ana","bé-nim a-dı́m a-ná","Me llamo Ana."],["Senin adın ne","sé-nin a-dı́n ne","¿Cómo te llamas?"],["Ben öğrenciyim","ben öö-ren-yí-yim","Soy estudiante."],["Sen öğretmensin","sen öö-ret-mén-sin","Eres maestro."],["Ben de memnun oldum","ben de mem-nún ol-dúm","Igualmente."],["Ben Mehmet","ben meh-mét","Yo soy Mehmet."]],
 c:"«Hoşça kal» (adiós) lo dice quien se va. Quien se queda responde «Güle güle», que significa literalmente «ve sonriendo». Al entrar a una tienda o pasar junto a alguien que trabaja, se dice «Kolay gelsin»: «que tu trabajo sea leve»."},

{t:"¿De dónde eres?", goal:"Decir de dónde eres, preguntar el origen de alguien, hacer preguntas de sí/no y negar.",
 v:[["Türkiye","tür-ki-yé","Turquía"],["Meksika","mék-si-ka","México"],["İspanya","is-pán-ya","España"],["Türk","türk","turco/a"],["Meksikalı","mek-si-ka-lı́","mexicano/a"],["Nerelisin?","ne-re-lí-sin","¿De dónde eres?"],["şehir","she-jír","ciudad"],["ülke","ül-ké","país"],["değil","de-íl","no (es)","Niega «ser»: Türk değil = no es turco."],["ama","a-má","pero"],["çok","chok","muy / mucho"],["güzel","gü-zél","bonito/a"]],
 g:[
  {h:"Preguntas de sí o no: la partícula mi", b:"Para preguntar sí/no se añade <b>mi</b> (escrito separado) después de la palabra que preguntas. El sufijo personal se pega a mi, no a la palabra: <b>Türk müsün?</b> = ¿eres turco? La vocal de mi también sigue la armonía:<br>· <b>mı</b> tras a, ı<br>· <b>mi</b> tras e, i<br>· <b>mu</b> tras o, u<br>· <b>mü</b> tras ö, ü",
   tb:[["Afirmación","Pregunta"],["Türksün · eres turco","Türk müsün? · ¿eres turco?"],["Öğrencisin · eres estudiante","Öğrenci misin? · ¿eres estudiante?"],["Güzel · es bonito","Güzel mi? · ¿es bonito?"]],
   ex:[["Meksikalı mısın?","mek-si-ka-lı́ mı-sın","¿Eres mexicano?"],["İstanbul güzel mi?","is-tan-búl gü-zél mi","¿Estambul es bonito?"]],
   q:[{q:"«¿Eres mexicano?» (Meksikalı):",o:["Meksikalı mısın?","Meksikalı misin?","Meksikalısın mı?"],a:0,why:"La última vocal es ı → mı, y el sufijo personal va pegado: mısın."},{q:"«¿Es bonito?»:",o:["Güzel mi?","Güzel mı?","Mi güzel?"],a:0,why:"güzel termina en e → mi, colocado después."}]},
  {h:"Negar con değil y decir el origen con -lı", b:"Para negar «ser» se usa <b>değil</b> + el sufijo personal: <b>Türk değilim</b> = no soy turco. El origen se forma con el sufijo <b>-lı / -li / -lu / -lü</b> (de, procedente de): Meksika<b>lı</b> = de México, İstanbul<b>lu</b> = de Estambul, İzmir<b>li</b> = de Esmirna. Por eso <b>Nerelisin?</b> es «¿de-dónde-eres?» (nere = dónde + li + sin).",
   tb:[["","Afirmativo","Negativo"],["yo","Türküm","Türk değilim"],["tú","Türksün","Türk değilsin"],["él / ella","Türk","Türk değil"]],
   ex:[["Ben Türk değilim, Meksikalıyım.","ben türk de-í-lim mek-si-ka-lı́-yım","No soy turco, soy mexicano."],["Bu şehir çok güzel.","bu she-jír chok gü-zél","Esta ciudad es muy bonita."]],
   q:[{q:"«No soy estudiante»:",o:["Öğrenci değilim","Öğrenci değil","Değil öğrenciyim"],a:0,why:"değil + -im (yo)."},{q:"«Soy de Estambul»:",o:["İstanbulluyum","İstanbulum","İstanbul değilim"],a:0,why:"İstanbul + -lu (de) + -yum (soy)."}]}
 ],
 d:{set:"Carlos toma un taxi en Estambul.", l:[
  ["Taxista","Nerelisin?","ne-re-lí-sin","¿De dónde eres?"],
  ["Carlos","Meksikalıyım.","mek-si-ka-lı́-yım","Soy mexicano."],
  ["Taxista","İspanyol değil misin?","is-pan-yól de-íl mi-sin","¿No eres español?"],
  ["Carlos","Hayır, İspanyol değilim. Meksikalıyım.","já-yır is-pan-yól de-í-lim. mek-si-ka-lı́-yım","No, no soy español. Soy mexicano."],
  ["Taxista","Meksika çok güzel!","mék-si-ka chok gü-zél","¡México es muy bonito!"],
  ["Carlos","İstanbul da çok güzel.","is-tan-búl da chok gü-zél","Estambul también es muy bonito."]]},
 s:[["Ben Meksikalıyım","ben mek-si-ka-lı́-yım","Soy mexicano."],["Sen Türk müsün","sen türk mü-sün","¿Eres turco?"],["Ben Türk değilim","ben türk de-í-lim","No soy turco."],["Meksika çok güzel","mék-si-ka chok gü-zél","México es muy bonito."],["Bu şehir güzel mi","bu she-jír gü-zél mi","¿Esta ciudad es bonita?"],["İstanbul büyük bir şehir","is-tan-búl bü-yǘk bir she-jír","Estambul es una ciudad grande."]],
 c:"Entre turcos, la pregunta clave no es solo el país sino el «memleket», la tierra natal de la familia. «Memleket neresi?» (¿de dónde es tu tierra?) es una pregunta habitual incluso entre personas que viven en la misma ciudad."},

{t:"Números, edad y precios", goal:"Contar hasta 100, decir tu edad, preguntar precios y regatear en un bazar.",
 v:[["bir","bir","uno · 1"],["iki","i-kí","dos · 2"],["üç","üch","tres · 3"],["dört","dört","cuatro · 4","La ö es una «e» dicha con los labios en forma de «o»."],["beş","besh","cinco · 5"],["altı","al-tı́","seis · 6"],["yedi","ye-dí","siete · 7"],["sekiz","se-kíz","ocho · 8"],["dokuz","do-kúz","nueve · 9"],["on","on","diez · 10"],["yirmi","yir-mí","veinte · 20"],["yüz","yüz","cien · 100"]],
 g:[
  {h:"Formar números", b:"Los números se suman en orden, sin «y»: <b>on bir</b> (11), <b>yirmi beş</b> (25), <b>yüz on</b> (110), <b>bin</b> (1000). Solo hay que memorizar las decenas.",
   tb:[["10","20","30","40","50"],["on","yirmi","otuz","kırk","elli"],["60","70","80","90","100"],["altmış","yetmiş","seksen","doksan","yüz"]],
   ex:[["otuz beş","o-túz besh","35"],["kırk iki","kırk i-kí","42"],["yüz elli","yüz el-lí","150"]],
   q:[{q:"35 se dice…",o:["otuz beş","beş otuz","otuz ve beş"],a:0,why:"Decena + unidad, sin «y»."},{q:"«kırk iki» =",o:["42","24","52"],a:0,why:"kırk = 40, iki = 2."}]},
  {h:"Edad y precio: kaç y ne kadar", b:"<b>Kaç yaşındasın?</b> = ¿cuántos años tienes? (yaş = edad). Respuesta: <b>Yirmi beş yaşındayım.</b> Precio: <b>Ne kadar?</b> o <b>Kaç lira?</b><br>Regla clave: tras un número, el sustantivo va en <b>singular</b>: <b>iki çay</b> (dos té), nunca «iki çaylar».",
   ex:[["Kaç yaşındasın?","kach ya-shın-dá-sın","¿Cuántos años tienes?"],["Otuz yaşındayım.","o-túz ya-shın-dá-yım","Tengo treinta años."],["Bu ne kadar?","bu ne ka-dár","¿Cuánto cuesta esto?"],["İki çay, lütfen.","i-kí chai lǘt-fen","Dos tés, por favor."]],
   q:[{q:"«Tres tés» =",o:["üç çay","üç çaylar","çay üç"],a:0,why:"Con número, sin plural -lar."},{q:"¿Cómo preguntas el precio?",o:["Ne kadar?","Kaç yaşındasın?","Nerelisin?"],a:0,why:"Ne kadar = ¿cuánto?"}]}
 ],
 d:{set:"Ana compra una lámpara en el Gran Bazar.", l:[
  ["Ana","Merhaba, bu ne kadar?","mer-ja-bá bu ne ka-dár","Hola, ¿cuánto cuesta esto?"],
  ["Vendedor","Yüz lira.","yüz li-rá","Cien liras."],
  ["Ana","Çok pahalı! Seksen lira?","chok pa-ja-lı́. sek-sén li-rá","¡Muy caro! ¿Ochenta liras?"],
  ["Vendedor","Doksan lira, son fiyat.","dok-sán li-rá son fi-yát","Noventa liras, es mi última oferta."],
  ["Ana","Tamam, teşekkürler.","ta-mám te-shek-kür-lér","Está bien, gracias."],
  ["Vendedor","Ben teşekkür ederim.","ben te-shek-kǘr e-dé-rim","Gracias a ti."]]},
 s:[["Bu ne kadar","bu ne ka-dár","¿Cuánto cuesta esto?"],["İki çay lütfen","i-kí chai lǘt-fen","Dos tés, por favor."],["Otuz yaşındayım","o-túz ya-shın-dá-yım","Tengo treinta años."],["Kaç yaşındasın","kach ya-shın-dá-sın","¿Cuántos años tienes?"],["Yüz lira çok pahalı","yüz li-rá chok pa-ja-lı́","Cien liras es muy caro."],["Üç elma ve bir ekmek","üch el-má ve bir ek-mék","Tres manzanas y un pan.",["Bir ekmek ve üç elma"]]],
 c:"En el Gran Bazar (Kapalıçarşı) y en mercados regatear es lo normal; en supermercados y tiendas con precio marcado, no. Es común que el vendedor te ofrezca un çay mientras negocian: aceptarlo no te obliga a comprar."},

{t:"Familia y posesivos", goal:"Hablar de tu familia, decir «mi / tu / su» y expresar que tienes o no tienes algo.",
 v:[["anne","an-né","madre"],["baba","ba-bá","padre"],["kardeş","kar-désh","hermano/a"],["abla","ab-lá","hermana mayor"],["abi","a-bí","hermano mayor"],["eş","esh","esposo/a"],["çocuk","cho-yúk","niño / hijo (en general)"],["oğul","o-úl","hijo (varón)"],["kız","kız","hija / chica"],["aile","a-i-lé","familia"],["var","var","hay / existe"],["yok","yok","no hay / no existe"]],
 g:[
  {h:"Posesivos: se pegan al sustantivo", b:"No hay palabras sueltas para «mi» o «tu»: se añade un sufijo. Tras vocal: anne<b>m</b> (mi madre), anne<b>n</b> (tu madre), anne<b>si</b> (su madre). Tras consonante se mete una vocal armónica: kardeş<b>im</b>, kardeş<b>in</b>, kardeş<b>i</b>.<br>Dos cambios frecuentes:<br>· La <b>k</b> entre vocales se vuelve <b>ğ</b>: çocuk → çocu<b>ğ</b>um.<br>· oğul pierde la u: oğ<b>lum</b> (mi hijo).",
   tb:[["","tras vocal (anne)","tras consonante (kardeş)"],["mi","annem","kardeşim"],["tu","annen","kardeşin"],["su (de él/ella)","annesi","kardeşi"]],
   ex:[["Bu benim babam.","bu bé-nim ba-bám","Este es mi padre."],["Ablanın adı ne?","ab-la-nı́n a-dı́ ne","¿Cómo se llama tu hermana mayor?"]],
   q:[{q:"«mi padre» =",o:["babam","baban","babası"],a:0,why:"baba termina en vocal → -m."},{q:"«tu hermano» (kardeş) =",o:["kardeşin","kardeşim","kardeşsin"],a:0,why:"«kardeşsin» sería «eres hermano»."}]},
  {h:"Tener: var y yok", b:"El turco no tiene verbo «tener». Se dice «existe mi X»: <b>Kardeşim var</b> = tengo un hermano (literalmente, «mi hermano existe»). Con <b>yok</b>: <b>Çocuğum yok</b> = no tengo hijos. Para preguntar se añade mı: <b>Kardeşin var mı?</b> = ¿tienes hermanos?",
   ex:[["İki kardeşim var.","i-kí kar-de-shím var","Tengo dos hermanos."],["Kardeşin var mı?","kar-de-shín var mı","¿Tienes hermanos?"],["Çocuğum yok.","cho-yú-um yok","No tengo hijos."]],
   q:[{q:"«Tengo un hijo»:",o:["Bir oğlum var","Bir oğlum yok","Bir oğul var"],a:0,why:"oğlum (mi hijo) + var (existe)."},{q:"«¿Tienes hijos?»:",o:["Çocuğun var mı?","Çocuğum var mı?","Çocuk var mısın?"],a:0,why:"çocuğun = tu hijo."}]}
 ],
 d:{set:"Carlos le enseña fotos a su amiga Elif.", l:[
  ["Elif","Bu kim?","bu kim","¿Quién es?"],
  ["Carlos","Bu annem, bu da babam.","bu an-ném bu da ba-bám","Esta es mi madre y este es mi padre."],
  ["Elif","Kardeşin var mı?","kar-de-shín var mı","¿Tienes hermanos?"],
  ["Carlos","Evet, bir ablam var. Ya sen?","é-vet bir ab-lám var. ya sen","Sí, tengo una hermana mayor. ¿Y tú?"],
  ["Elif","Benim iki erkek kardeşim var.","bé-nim i-kí er-kék kar-de-shím var","Yo tengo dos hermanos varones."],
  ["Carlos","Çok güzel bir aile!","chok gü-zél bir a-i-lé","¡Qué bonita familia!"]]},
 s:[["Bu benim annem","bu bé-nim an-ném","Esta es mi madre."],["Kardeşin var mı","kar-de-shín var mı","¿Tienes hermanos?"],["İki kardeşim var","i-kí kar-de-shím var","Tengo dos hermanos."],["Çocuğum yok","cho-yú-um yok","No tengo hijos."],["Babam öğretmen","ba-bám öö-ret-mén","Mi padre es maestro."],["Ablamın adı Ayşe","ab-la-mı́n a-dı́ ai-shé","Mi hermana mayor se llama Ayşe."]],
 c:"«Abla» y «abi» se usan también con desconocidos un poco mayores que tú: al mesero joven se le puede decir «abi». En las fiestas (Bayram), los jóvenes besan la mano de los mayores y la llevan a su frente en señal de respeto."},

{t:"En el restaurante", goal:"Pedir comida y bebida con cortesía, preguntar qué hay y pedir la cuenta.",
 v:[["su","su","agua"],["ekmek","ek-mék","pan"],["çay","chai","té"],["kahve","kaj-vé","café"],["et","et","carne"],["tavuk","ta-vúk","pollo"],["balık","ba-lı́k","pescado"],["sebze","seb-zé","verdura"],["çorba","chor-bá","sopa"],["tatlı","tat-lı́","postre"],["hesap","je-sáp","cuenta"],["istiyorum","is-ti-yó-rum","quiero"]],
 g:[
  {h:"Pedir: istiyorum y alabilir miyim", b:"<b>…istiyorum</b> = quiero… El objeto va <b>antes</b> del verbo: <b>Çay istiyorum</b> (té quiero). Más cortés: <b>…alabilir miyim?</b> = ¿puedo tomar…? / ¿me da…?: <b>Bir çay alabilir miyim?</b> Negativo: <b>istemiyorum</b> (no quiero).",
   ex:[["Çorba istiyorum.","chor-bá is-ti-yó-rum","Quiero sopa."],["Bir kahve alabilir miyim?","bir kaj-vé a-la-bi-lír mi-yim","¿Me puede dar un café?"],["Et istemiyorum.","et is-té-mi-yo-rum","No quiero carne."]],
   q:[{q:"«Quiero sopa» =",o:["Çorba istiyorum","İstiyorum çorba","Çorba istemiyorum"],a:0,why:"El verbo va al final."},{q:"La forma más cortés de pedir un té:",o:["Bir çay alabilir miyim?","Çay!","Çay istemiyorum"],a:0,why:"alabilir miyim = ¿podría tomar?"}]},
  {h:"Plural -ler / -lar y «¿hay…?»", b:"El plural se forma con <b>-ler</b> tras e, i, ö, ü y con <b>-lar</b> tras a, ı, o, u: sebze<b>ler</b>, balık<b>lar</b>. Pero tras un número o tras çok nunca se pone plural: <b>çok balık</b> (mucho pescado), <b>iki kahve</b>. Para preguntar por el menú: <b>Balık var mı?</b> = ¿hay pescado?",
   ex:[["Tatlılar çok güzel.","tat-lı-lár chok gü-zél","Los postres están muy buenos."],["Tavuk var mı?","ta-vúk var mı","¿Hay pollo?"]],
   q:[{q:"Plural de «tatlı»:",o:["tatlılar","tatlıler","tatlıs"],a:0,why:"La última vocal es ı → -lar."},{q:"«Dos sopas»:",o:["iki çorba","iki çorbalar","çorbalar iki"],a:0,why:"Tras número, singular."}]}
 ],
 d:{set:"Ana come en una lokanta, el restaurante de comida casera.", l:[
  ["Mesero","Hoş geldiniz! Ne istersiniz?","josh guel-dí-niz. ne is-tér-si-niz","¡Bienvenida! ¿Qué desea?"],
  ["Ana","Bir mercimek çorbası, lütfen.","bir mer-yi-mék chor-ba-sı́ lǘt-fen","Una sopa de lentejas, por favor."],
  ["Mesero","İçecek?","i-che-yék","¿Para beber?"],
  ["Ana","Bir çay alabilir miyim?","bir chai a-la-bi-lír mi-yim","¿Me puede dar un té?"],
  ["Mesero","Tabii. Tatlı ister misiniz?","ta-bi-í. tat-lı́ is-tér mi-si-niz","Claro. ¿Quiere postre?"],
  ["Ana","Hayır, teşekkürler. Hesap, lütfen.","já-yır te-shek-kür-lér. je-sáp lǘt-fen","No, gracias. La cuenta, por favor."]]},
 s:[["Çay istiyorum","chai is-ti-yó-rum","Quiero té."],["Bir kahve alabilir miyim","bir kaj-vé a-la-bi-lír mi-yim","¿Me puede dar un café?"],["Balık var mı","ba-lı́k var mı","¿Hay pescado?"],["Hesap lütfen","je-sáp lǘt-fen","La cuenta, por favor."],["Et istemiyorum","et is-té-mi-yo-rum","No quiero carne."],["İki çorba ve bir ekmek","i-kí chor-bá ve bir ek-mék","Dos sopas y un pan.",["Bir ekmek ve iki çorba"]]],
 c:"Antes de comer se dice «Afiyet olsun» (buen provecho). Al terminar, a quien cocinó se le dice «Elinize sağlık», «salud a sus manos». La mercimek çorbası (sopa de lentejas) es el plato más típico de las lokantas y se acompaña con limón."},

{t:"La ciudad: ¿dónde está?", goal:"Preguntar dónde está un lugar, entender direcciones básicas y decir dónde estás.",
 v:[["otel","o-tél","hotel"],["istasyon","is-tas-yón","estación"],["havalimanı","ja-va-li-ma-nı́","aeropuerto"],["müze","mü-zé","museo"],["cami","ya-mí","mezquita"],["çarşı","char-shı́","mercado / bazar"],["tuvalet","tu-va-lét","baño"],["sol","sol","izquierda"],["sağ","saa","derecha"],["düz","düz","derecho / recto"],["yakın","ya-kı́n","cerca"],["uzak","u-zák","lejos"]],
 g:[
  {h:"«En»: el sufijo -de / -da", b:"Para decir dónde está algo se añade <b>-de</b> (tras e, i, ö, ü) o <b>-da</b> (tras a, ı, o, u): otel<b>de</b> = en el hotel, müze<b>de</b> = en el museo. Tras las consonantes ç, f, h, k, p, s, ş, t la d se vuelve <b>t</b>: market<b>te</b>. Con nombres propios se usa apóstrofo: İstanbul<b>'da</b>. <b>Nerede?</b> = ¿dónde? (nere + de).",
   ex:[["Ben oteldeyim.","ben o-tel-dé-yim","Estoy en el hotel."],["Ana İstanbul'da.","a-ná is-tan-bul-dá","Ana está en Estambul."]],
   q:[{q:"«en el museo» (müze):",o:["müzede","müzeda","müzete"],a:0,why:"La última vocal es e → -de."},{q:"«en Ankara»:",o:["Ankara'da","Ankara'de","Ankarada'"],a:0,why:"Nombre propio con apóstrofo; la última vocal es a → -da."}]},
  {h:"¿Dónde está? y cómo entender la respuesta", b:"<b>Müze nerede?</b> = ¿dónde está el museo? Para empezar con cortesía: <b>Affedersiniz</b> (disculpe).<br>Respuestas típicas:<br>· <b>sağda</b> = a la derecha<br>· <b>solda</b> = a la izquierda<br>· <b>Düz gidin</b> = siga derecho<br>· <b>sağa / sola dönün</b> = gire a la derecha / a la izquierda<br>· <b>Yakın</b> = cerca<br>· <b>Uzak değil</b> = no está lejos",
   ex:[["Affedersiniz, tuvalet nerede?","af-fe-dér-si-niz tu-va-lét né-re-de","Disculpe, ¿dónde está el baño?"],["Düz gidin, sonra sağa dönün.","düz gui-dín son-rá sa-á dö-nǘn","Siga derecho, luego gire a la derecha."]],
   q:[{q:"«Está a la derecha»:",o:["Sağda","Solda","Düz"],a:0,why:"sağ (derecha) + -da (en)."},{q:"«Disculpe, ¿dónde está el baño?»",o:["Affedersiniz, tuvalet nerede?","Tuvalet affedersiniz?","Affedersiniz, tuvalet ne?"],a:0,why:"nerede = ¿dónde?; ne = ¿qué? La palabra interrogativa va al final."}]}
 ],
 d:{set:"Carlos busca Santa Sofía (Ayasofya).", l:[
  ["Carlos","Affedersiniz, Ayasofya nerede?","af-fe-dér-si-niz a-ya-só-fia né-re-de","Disculpe, ¿dónde está Santa Sofía?"],
  ["Señora","Düz gidin, sonra sola dönün.","düz gui-dín son-rá so-lá dö-nǘn","Siga derecho, luego gire a la izquierda."],
  ["Carlos","Uzak mı?","u-zák mı","¿Está lejos?"],
  ["Señora","Hayır, çok yakın. Beş dakika.","já-yır chok ya-kı́n. besh da-ki-ká","No, muy cerca. Cinco minutos."],
  ["Carlos","Çok teşekkür ederim!","chok te-shek-kǘr e-dé-rim","¡Muchas gracias!"],
  ["Señora","Rica ederim.","ri-yá e-dé-rim","De nada."]]},
 s:[["Otel nerede","o-tél né-re-de","¿Dónde está el hotel?"],["Müze çok yakın","mü-zé chok ya-kı́n","El museo está muy cerca."],["Tuvalet solda","tu-va-lét sol-dá","El baño está a la izquierda."],["Ben İstanbul'dayım","ben is-tan-bul-dá-yım","Estoy en Estambul."],["Havalimanı uzak mı","ja-va-li-ma-nı́ u-zák mı","¿El aeropuerto está lejos?"],["Düz gidin sonra sağa dönün","düz gui-dín son-rá sa-á dö-nǘn","Siga derecho, luego gire a la derecha."]],
 c:"Para entrar a una mezquita hay que quitarse los zapatos, y las mujeres cubren el cabello (en las grandes mezquitas suelen prestar pañuelos en la entrada). Conviene evitar la visita durante las cinco oraciones del día, que anuncia el ezan desde los minaretes."},

{t:"La hora y los días", goal:"Preguntar y decir la hora, hablar de hoy, mañana y ayer, y nombrar los días de la semana.",
 v:[["bugün","bu-gǘn","hoy"],["yarın","ya-rı́n","mañana (día)"],["dün","dün","ayer"],["sabah","sa-báj","mañana (parte del día)"],["akşam","ak-shám","tarde-noche"],["saat","sa-át","hora / reloj"],["gün","gün","día"],["hafta","jaf-tá","semana"],["Pazartesi","pa-zar-te-sí","lunes"],["Cuma","yu-má","viernes"],["Cumartesi","yu-mar-te-sí","sábado"],["Pazar","pa-zár","domingo"]],
 g:[
  {h:"La hora", b:"<b>Saat kaç?</b> = ¿qué hora es? Respuesta: <b>Saat üç.</b> = son las tres. La media hora se dice con <b>buçuk</b>: üç buçuk = 3:30. Para decir «a las…» se añade -de/-da (o -te/-ta) al número: <b>saat beşte</b> = a las cinco, <b>saat dokuzda</b> = a las nueve. <b>Saat kaçta?</b> = ¿a qué hora?",
   ex:[["Saat kaç?","sa-át kach","¿Qué hora es?"],["Saat dört buçuk.","sa-át dört bu-chúk","Son las cuatro y media."],["Saat sekizde.","sa-át se-kiz-dé","A las ocho."]],
   q:[{q:"«Son las cuatro y media»:",o:["Saat dört buçuk","Saat dörtte","Dört saat"],a:0,why:"buçuk = y media. «dörtte» = a las cuatro."},{q:"«a las diez» (on):",o:["saat onda","saat on","saat onde"],a:0,why:"on tiene o → -da."}]},
  {h:"Los días de la semana", b:"Para decir «el lunes» no hace falta preposición: <b>Pazartesi geliyorum</b> = vengo el lunes. Cuma significa «día de reunión», por la oración comunitaria del viernes. Desde 1935 el día de descanso oficial en Turquía es el domingo.",
   tb:[["lunes","martes","miércoles","jueves"],["Pazartesi","Salı","Çarşamba","Perşembe"],["viernes","sábado","domingo",""],["Cuma","Cumartesi","Pazar",""]],
   ex:[["Bugün Cuma.","bu-gǘn yu-má","Hoy es viernes."],["Yarın Pazar.","ya-rı́n pa-zár","Mañana es domingo."]],
   q:[{q:"«sábado» =",o:["Cumartesi","Cuma","Pazar"],a:0,why:"Cumartesi viene de Cuma + ertesi: «el día después del viernes»."},{q:"«miércoles» =",o:["Çarşamba","Perşembe","Salı"],a:0,why:"Perşembe es jueves; Salı es martes."}]}
 ],
 d:{set:"Elif invita a Ana a un museo.", l:[
  ["Elif","Yarın müzeye gidiyorum. Sen de gel!","ya-rı́n mü-ze-yé gui-di-yó-rum. sen de guel","Mañana voy al museo. ¡Ven tú también!"],
  ["Ana","Saat kaçta?","sa-át kach-tá","¿A qué hora?"],
  ["Elif","Sabah onda.","sa-báj on-dá","A las diez de la mañana."],
  ["Ana","Yarın hangi gün?","ya-rı́n jan-guí gün","¿Qué día es mañana?"],
  ["Elif","Yarın Salı.","ya-rı́n sa-lı́","Mañana es martes."],
  ["Ana","Harika, yarın görüşürüz!","ja-ri-ká ya-rı́n gö-rü-shǘ-rüz","¡Genial, nos vemos mañana!"]]},
 s:[["Saat kaç","sa-át kach","¿Qué hora es?"],["Saat üç buçuk","sa-át üch bu-chúk","Son las tres y media."],["Bugün Cuma","bu-gǘn yu-má","Hoy es viernes."],["Yarın Pazar","ya-rı́n pa-zár","Mañana es domingo."],["Saat sekizde","sa-át se-kiz-dé","A las ocho."],["Yarın görüşürüz","ya-rı́n gö-rü-shǘ-rüz","Nos vemos mañana."]],
 c:"«Görüşürüz» (nos vemos) es la despedida casual más común. Si alguien dice que algo pasará en el futuro, es muy normal responder «İnşallah» (si Dios quiere), aunque no se sea religioso: funciona como «ojalá»."},

{t:"Mi día: verbos en presente", goal:"Decir lo que haces, preguntar lo que hace otra persona y hablar de tus gustos y tu rutina.",
 v:[["gitmek","guit-mék","ir"],["gelmek","guel-mék","venir"],["yemek","ye-mék","comer / comida"],["içmek","ich-mék","beber"],["çalışmak","cha-lısh-mák","trabajar / estudiar","Sirve para trabajar y para estudiar o practicar."],["okumak","o-ku-mák","leer"],["konuşmak","ko-nush-mák","hablar"],["sevmek","sev-mék","amar / gustar mucho"],["ev","ev","casa"],["iş","ish","trabajo"],["Türkçe","türk-ché","turco (idioma)"],["her gün","jer gün","todos los días"]],
 g:[
  {h:"Presente con -iyor", b:"Es el presente más usado (sirve para «hago» y para «estoy haciendo»). Se quita <b>-mak / -mek</b> del infinitivo y se añade <b>-ıyor / -iyor / -uyor / -üyor</b>, siguiendo la armonía, y luego la persona: gel<b>iyor</b>um (vengo), çalış<b>ıyor</b>um (trabajo). Si la raíz acaba en vocal, solo -yor: oku → oku<b>yor</b>um.<br>Irregulares frecuentes: gitmek → <b>gidiyorum</b>, yemek → <b>yiyorum</b>, etmek → <b>ediyorum</b>.",
   tb:[["","gelmek · venir","çalışmak · trabajar"],["ben (yo)","geliyorum","çalışıyorum"],["sen (tú)","geliyorsun","çalışıyorsun"],["o (él/ella)","geliyor","çalışıyor"]],
   ex:[["Ne yapıyorsun?","ne ya-pı-yór-sun","¿Qué haces?"],["Kahve içiyorum.","kaj-vé i-chi-yó-rum","Tomo café."],["Türkçe konuşuyor musun?","türk-ché ko-nu-shu-yór mu-sun","¿Hablas turco?"]],
   q:[{q:"«Bebo» (içmek):",o:["içiyorum","içmekim","içiyorsun"],a:0,why:"iç + iyor + um."},{q:"«Hablas turco»:",o:["Türkçe konuşuyorsun","Türkçe konuşuyorum","Konuşmak Türkçe"],a:0,why:"-sun = tú."}]},
  {h:"Hacia dónde y qué te gusta: -e / -a y -ı / -i", b:"Para la dirección («a») se usa <b>-e / -a</b>: ev<b>e</b> gidiyorum = voy a casa, iş<b>e</b> = al trabajo, İstanbul<b>'a</b> = a Estambul. Cuidado: -de = estar en un lugar; -e = ir hacia un lugar.<br>Con sevmek, el objeto concreto lleva <b>-ı / -i / -u / -ü</b>: <b>Çayı seviyorum</b> = me gusta (mucho) el té, <b>Türkçeyi seviyorum</b>.",
   ex:[["Eve gidiyorum.","e-vé gui-di-yó-rum","Voy a casa."],["Kahveyi çok seviyorum.","kaj-ve-yí chok se-vi-yó-rum","Me encanta el café."]],
   q:[{q:"«Voy a casa»:",o:["Eve gidiyorum","Evde gidiyorum","Ev gidiyorum"],a:0,why:"-e = hacia; -de = en."},{q:"«Como pan» (yemek es irregular):",o:["Ekmek yiyorum","Ekmek yemekiyorum","Ekmek yediyorum"],a:0,why:"yemek → yiyor-."}]}
 ],
 d:{set:"Mehmet le escribe a Ana por la tarde.", l:[
  ["Mehmet","Ne yapıyorsun?","ne ya-pı-yór-sun","¿Qué haces?"],
  ["Ana","Türkçe çalışıyorum.","türk-ché cha-lı-shı-yó-rum","Estoy estudiando turco."],
  ["Mehmet","Harika! Her gün çalışıyor musun?","ja-ri-ká. jer gün cha-lı-shı-yór mu-sun","¡Genial! ¿Estudias todos los días?"],
  ["Ana","Evet, sabah okuyorum, akşam konuşuyorum.","é-vet sa-báj o-ku-yó-rum ak-shám ko-nu-shu-yó-rum","Sí, en la mañana leo y en la noche hablo."],
  ["Mehmet","Türkçeyi seviyor musun?","türk-che-yí se-vi-yór mu-sun","¿Te gusta el turco?"],
  ["Ana","Çok seviyorum!","chok se-vi-yó-rum","¡Me encanta!"]]},
 s:[["Ben eve gidiyorum","ben e-vé gui-di-yó-rum","Voy a casa."],["Türkçe konuşuyorum","türk-ché ko-nu-shu-yó-rum","Hablo turco."],["Çay içiyor musun","chai i-chi-yór mu-sun","¿Tomas té?"],["Kahveyi çok seviyorum","kaj-ve-yí chok se-vi-yó-rum","Me encanta el café."],["Ana işe gidiyor","a-ná i-shé gui-di-yór","Ana va al trabajo."],["Her gün okuyorum","jer gün o-ku-yó-rum","Leo todos los días."]],
 c:"El turco tiene muchas palabras compartidas con el español por vía del árabe y el persa: «kahve» (café), «şeker» (azúcar), «limon». Y la palabra española «chacal» viene del turco «çakal»."}
],
script:{title:"Alfabeto y armonía vocálica", intro:["El turco usa alfabeto latino desde 1928 y se lee exactamente como se escribe: cada letra tiene un solo sonido.","Estas ocho letras son las que cambian respecto al español. Toca cada tarjeta para oír la palabra de ejemplo."],
 items:[["C c","«y» firme, como en «yo»","cami · mezquita","cami"],["Ç ç","«ch» de chocolate","çay · té","çay"],["Ğ ğ","muda: alarga la vocal","dağ · montaña","dağ"],["I ı","«u» con labios estirados","kız · chica","kız"],["İ i","«i» normal (con punto también en mayúscula)","İstanbul","İstanbul"],["Ö ö","«e» con labios de «o»","göz · ojo","göz"],["Ş ş","«sh» inglesa","şeker · azúcar","şeker"],["Ü ü","«i» con labios de «u»","üç · tres","üç"]],
 extra:{h:"Armonía vocálica: la clave de todos los sufijos",b:"Los sufijos cambian su vocal para parecerse a la última vocal de la palabra. Hay dos patrones. El de dos formas (e/a) se usa en el plural, en «en» (-de/-da) y en «hacia» (-e/-a). El de cuatro formas (i/ı/u/ü) se usa en «soy», «mi», «tu» y en la pregunta mi.",tb:[["Última vocal","2 formas","4 formas","Ejemplo"],["a, ı","a","ı","kız → kızlar, kızım"],["o, u","a","u","okul → okullar, okulum"],["e, i","e","i","ev → evler, evim"],["ö, ü","e","ü","göz → gözler, gözüm"]]}}
};

HARF.ar = {
name:"Árabe", nat:"العربية", tts:"ar-SA", cls:"ar", typing:true, keys:[],
units:[
{t:"Saludos y presentarte", goal:"Saludar en árabe estándar, decir tu nombre, preguntar el de otra persona y usar «tú» en masculino y femenino.",
 v:[["السَّلَامُ عَلَيْكُم","as-salāmu ʿalaykum","La paz sea contigo (saludo)"],["وَعَلَيْكُمُ السَّلَام","wa-ʿalaykumu s-salām","Y contigo la paz (respuesta)"],["مَرْحَبًا","marḥaban","Hola"],["أَهْلًا وَسَهْلًا","ahlan wa-sahlan","Bienvenido"],["صَبَاحُ الْخَيْر","ṣabāḥu l-khayr","Buenos días","Respuesta: صَبَاحُ النُّور ṣabāḥu n-nūr, «mañana de luz»."],["مَسَاءُ الْخَيْر","masāʾu l-khayr","Buenas tardes / noches"],["شُكْرًا","shukran","Gracias"],["عَفْوًا","ʿafwan","De nada / Perdón","La ع (ʿayn) se articula apretando la garganta."],["أَنَا","anā","yo"],["أَنْتَ","anta","tú (a un hombre)","A una mujer: أَنْتِ anti."],["اِسْمِي","ismī","mi nombre"],["تَشَرَّفْنَا","tasharrafnā","Mucho gusto"]],
 g:[
  {h:"Sin verbo «ser» en presente", b:"En presente el árabe no usa verbo «ser» ni «estar». <b>أَنَا آنَا</b> (anā Ānā) es literalmente «yo Ana» y significa «soy Ana». <b>اِسْمِي كَارْلُوس</b> (ismī Kārlūs) es «mi nombre Carlos». Para preguntar el nombre:<br>· <b>مَا اسْمُكَ؟</b> (mā smuka) a un hombre<br>· <b>مَا اسْمُكِ؟</b> (mā smuki) a una mujer",
   ex:[["اِسْمِي آنَا","ismī Ānā","Me llamo Ana."],["مَا اسْمُكَ؟","mā smuka?","¿Cómo te llamas? (a un hombre)"],["أَنَا طَالِب","anā ṭālib","Soy estudiante (hombre)."]],
   q:[{q:"«Me llamo Ana»:",o:["اِسْمِي آنَا","اِسْمُكَ آنَا","أَنْتَ آنَا"],a:0,why:"-ī = mi; -ka = tu."},{q:"Le preguntas el nombre a una mujer:",o:["مَا اسْمُكِ؟","مَا اسْمُكَ؟","مَا اسْمِي؟"],a:0,why:"-ki para mujer, -ka para hombre."}]},
  {h:"Masculino y femenino, hasta en «tú»", b:"El árabe distingue el género incluso en «tú»: <b>أَنْتَ</b> anta (a un hombre), <b>أَنْتِ</b> anti (a una mujer). Las profesiones y adjetivos también cambian: <b>طَالِب</b> ṭālib (estudiante) → <b>طَالِبَة</b> ṭāliba. La terminación <b>ـة</b> (tāʾ marbūṭa) marca femenino casi siempre y suena «a» al final de frase.",
   tb:[["","masculino","femenino"],["tú","أَنْتَ · anta","أَنْتِ · anti"],["estudiante","طَالِب · ṭālib","طَالِبَة · ṭāliba"],["maestro/a","مُعَلِّم · muʿallim","مُعَلِّمَة · muʿallima"]],
   ex:[["أَنْتِ طَالِبَة","anti ṭāliba","Tú eres estudiante (a una mujer)."],["أَنَا مُعَلِّم","anā muʿallim","Soy maestro."]],
   q:[{q:"Una mujer dice «soy maestra»:",o:["أَنَا مُعَلِّمَة","أَنَا مُعَلِّم","أَنْتِ مُعَلِّمَة"],a:0,why:"ـة marca femenino; أَنْتِ sería «tú»."},{q:"«tú», hablando con un hombre:",o:["أَنْتَ","أَنْتِ","أَنَا"],a:0,why:"anta (a) para hombre, anti (i) para mujer."}]}
 ],
 d:{set:"Sami conoce a Lina en una cafetería de Ammán.", l:[
  ["Sami","السَّلَامُ عَلَيْكُم","as-salāmu ʿalaykum","La paz sea contigo."],
  ["Lina","وَعَلَيْكُمُ السَّلَام","wa-ʿalaykumu s-salām","Y contigo la paz."],
  ["Sami","أَنَا سَامِي. مَا اسْمُكِ؟","anā Sāmī. mā smuki?","Soy Sami. ¿Cómo te llamas?"],
  ["Lina","اِسْمِي لِينَا. تَشَرَّفْنَا","ismī Līnā. tasharrafnā","Me llamo Lina. Mucho gusto."],
  ["Sami","هَلْ أَنْتِ طَالِبَة؟","hal anti ṭāliba?","¿Eres estudiante?"],
  ["Lina","لَا، أَنَا مُعَلِّمَة","lā, anā muʿallima","No, soy maestra."]]},
 s:[["اِسْمِي لِينَا","ismī Līnā","Me llamo Lina."],["مَا اسْمُكَ","mā smuka","¿Cómo te llamas? (a un hombre)"],["أَنَا طَالِب","anā ṭālib","Soy estudiante."],["أَنْتِ مُعَلِّمَة","anti muʿallima","Tú eres maestra."],["أَنَا سَامِي","anā Sāmī","Soy Sami."],["صَبَاحُ الْخَيْر يَا لِينَا","ṣabāḥu l-khayr yā Līnā","Buenos días, Lina."]],
 c:"«As-salāmu ʿalaykum» es el saludo más extendido de todo el mundo árabe y musulmán. Se responde siempre «wa-ʿalaykumu s-salām». La partícula يَا (yā) se pone antes de un nombre para dirigirse a alguien: «yā Līnā»."},

{t:"¿De dónde eres?", goal:"Decir de dónde eres, formar nacionalidades, hacer preguntas de sí/no y negar.",
 v:[["مِنْ","min","de, desde"],["أَيْنَ","ayna","¿dónde?"],["الْمَكْسِيك","al-Maksīk","México"],["إِسْبَانِيَا","Isbāniyā","España"],["مِصْر","Miṣr","Egipto"],["مَكْسِيكِيّ","maksīkiyy","mexicano"],["عَرَبِيّ","ʿarabiyy","árabe (persona)"],["مَدِينَة","madīna","ciudad"],["بَلَد","balad","país"],["هَلْ","hal","partícula de pregunta sí/no"],["لَا","lā","no"],["جَمِيل","jamīl","bonito"]],
 g:[
  {h:"¿De dónde eres? y las nacionalidades (nisba)", b:"<b>مِنْ أَيْنَ أَنْتَ؟</b> (min ayna anta) = ¿de dónde eres? Respuesta: <b>أَنَا مِنَ الْمَكْسِيك</b> (anā mina l-Maksīk). La nacionalidad se forma añadiendo <b>ـِيّ</b> -iyy al país. En femenino es <b>ـِيَّة</b> -iyya: مِصْر → <b>مِصْرِيّ</b> miṣriyy (egipcio) / <b>مِصْرِيَّة</b> miṣriyya (egipcia).",
   tb:[["país","masculino","femenino"],["مِصْر Egipto","مِصْرِيّ miṣriyy","مِصْرِيَّة miṣriyya"],["الْمَكْسِيك México","مَكْسِيكِيّ maksīkiyy","مَكْسِيكِيَّة maksīkiyya"],["لُبْنَان Líbano","لُبْنَانِيّ lubnāniyy","لُبْنَانِيَّة lubnāniyya"]],
   ex:[["أَنَا مِنَ الْمَكْسِيك","anā mina l-Maksīk","Soy de México."],["هِيَ لُبْنَانِيَّة","hiya lubnāniyya","Ella es libanesa."]],
   q:[{q:"Una mujer mexicana dice «soy mexicana»:",o:["أَنَا مَكْسِيكِيَّة","أَنَا مَكْسِيكِيّ","أَنْتِ مَكْسِيكِيَّة"],a:0,why:"Femenino: -iyya."},{q:"«¿De dónde eres?» (a un hombre):",o:["مِنْ أَيْنَ أَنْتَ؟","أَيْنَ اسْمُكَ؟","مِنْ أَنْتَ أَيْنَ؟"],a:0,why:"min (de) + ayna (dónde) + anta (tú)."}]},
  {h:"Preguntar con هَلْ y negar con لَيْسَ", b:"Para preguntar sí/no se pone <b>هَلْ</b> (hal) al principio: <b>هَلْ أَنْتَ مِصْرِيّ؟</b> = ¿eres egipcio? Para negar «ser» en presente se usa <b>لَيْسَ</b> conjugado. Detrás de él, el adjetivo o sustantivo toma la terminación <b>-an</b> (ـًا): <b>لَسْتُ مِصْرِيًّا</b> lastu miṣriyyan = no soy egipcio.",
   tb:[["persona","«no ser»","ejemplo"],["yo","لَسْتُ lastu","لَسْتُ طَالِبًا"],["tú (m)","لَسْتَ lasta","لَسْتَ مِصْرِيًّا"],["él","لَيْسَ laysa","لَيْسَ عَرَبِيًّا"]],
   ex:[["هَلْ أَنْتِ طَالِبَة؟","hal anti ṭāliba?","¿Eres estudiante? (a una mujer)"],["لَسْتُ إِسْبَانِيًّا","lastu isbāniyyan","No soy español."]],
   q:[{q:"«No soy egipcio»:",o:["لَسْتُ مِصْرِيًّا","لَا أَنَا مِصْرِيّ","لَيْسَ أَنَا مِصْرِيّ"],a:0,why:"لَسْتُ = no soy, y el predicado toma -an."},{q:"«¿Eres estudiante?» (a un hombre):",o:["هَلْ أَنْتَ طَالِب؟","أَنْتَ هَلْ طَالِب؟","لَسْتَ طَالِب؟"],a:0,why:"هَلْ va al inicio."}]}
 ],
 d:{set:"Carlos toma un taxi en El Cairo.", l:[
  ["Taxista","مِنْ أَيْنَ أَنْتَ؟","min ayna anta?","¿De dónde eres?"],
  ["Carlos","أَنَا مِنَ الْمَكْسِيك","anā mina l-Maksīk","Soy de México."],
  ["Taxista","هَلْ أَنْتَ إِسْبَانِيّ؟","hal anta isbāniyy?","¿Eres español?"],
  ["Carlos","لَا، لَسْتُ إِسْبَانِيًّا. أَنَا مَكْسِيكِيّ","lā, lastu isbāniyyan. anā maksīkiyy","No, no soy español. Soy mexicano."],
  ["Taxista","أَهْلًا وَسَهْلًا فِي مِصْر!","ahlan wa-sahlan fī Miṣr!","¡Bienvenido a Egipto!"],
  ["Carlos","شُكْرًا، الْقَاهِرَة مَدِينَة جَمِيلَة","shukran, al-Qāhira madīna jamīla","Gracias, El Cairo es una ciudad bonita."]]},
 s:[["أَنَا مِنَ الْمَكْسِيك","anā mina l-Maksīk","Soy de México."],["مِنْ أَيْنَ أَنْتَ","min ayna anta","¿De dónde eres?"],["هَلْ أَنْتَ مِصْرِيّ","hal anta miṣriyy","¿Eres egipcio?"],["لَسْتُ طَالِبًا","lastu ṭāliban","No soy estudiante."],["الْقَاهِرَة مَدِينَة جَمِيلَة","al-Qāhira madīna jamīla","El Cairo es una ciudad bonita."],["أَنَا مَكْسِيكِيَّة","anā maksīkiyya","Soy mexicana."]],
 c:"Aquí aprendes árabe estándar (fuṣḥā), el de las noticias, los libros y los letreros, que se entiende en los 22 países árabes. En la calle cada país tiene su dialecto: en Egipto «¿de dónde eres?» se dice «inta minēn?». Con el estándar te entienden en todas partes."},

{t:"Números, edad y precios", goal:"Contar, leer cifras arábigo-orientales, preguntar precios y decir tu edad.",
 v:[["وَاحِد","wāḥid","uno · ١"],["اِثْنَان","ithnān","dos · ٢"],["ثَلَاثَة","thalātha","tres · ٣","ث suena como la «th» de «think»: la lengua entre los dientes."],["أَرْبَعَة","arbaʿa","cuatro · ٤"],["خَمْسَة","khamsa","cinco · ٥","خ suena como la «j» española."],["سِتَّة","sitta","seis · ٦"],["سَبْعَة","sabʿa","siete · ٧"],["ثَمَانِيَة","thamāniya","ocho · ٨"],["تِسْعَة","tisʿa","nueve · ٩"],["عَشَرَة","ʿashara","diez · ١٠"],["عِشْرُون","ʿishrūn","veinte · ٢٠"],["مِئَة","miʾa","cien · ١٠٠"]],
 g:[
  {h:"Cifras y números compuestos", b:"En Oriente Medio se usan las cifras arábigo-orientales. Aunque el texto va de derecha a izquierda, <b>los números se escriben de izquierda a derecha</b>: ٢٥ = 25. Del 21 al 99 se dice primero la unidad y luego la decena: <b>خَمْسَة وَعِشْرُون</b> khamsa wa-ʿishrūn = «cinco y veinte» = 25.",
   tb:[["0","1","2","3","4","5","6","7","8","9"],["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"]],
   ex:[["ثَلَاثُون","thalāthūn","30"],["أَرْبَعُون","arbaʿūn","40"],["وَاحِد وَعِشْرُون","wāḥid wa-ʿishrūn","21"]],
   q:[{q:"٣٧ =",o:["37","73","27"],a:0,why:"Se lee de izquierda a derecha: ٣ = 3, ٧ = 7."},{q:"«wāḥid wa-ʿishrūn» =",o:["21","12","20"],a:0,why:"Primero la unidad (1), luego la decena (20)."}]},
  {h:"¿Cuánto cuesta? y la edad", b:"<b>بِكَمْ هٰذَا؟</b> (bikam hādhā) = ¿cuánto cuesta esto? (lit. «¿por cuánto esto?»). La edad: <b>كَمْ عُمْرُكَ؟</b> (kam ʿumruka) = ¿cuántos años tienes? (lit. «¿cuánta es tu edad?»). Respuesta: <b>عُمْرِي ثَلَاثُونَ عَامًا</b> (ʿumrī thalāthūna ʿāman). Monedas: جُنَيْه junayh (Egipto), دِرْهَم dirham (Marruecos, EAU), رِيَال riyāl (Arabia Saudita).",
   ex:[["بِكَمْ هٰذَا؟","bikam hādhā?","¿Cuánto cuesta esto?"],["هٰذَا غَالٍ جِدًّا","hādhā ghālin jiddan","Esto es muy caro."],["كَمْ عُمْرُكِ؟","kam ʿumruki?","¿Cuántos años tienes? (a una mujer)"]],
   q:[{q:"«¿Cuánto cuesta esto?»",o:["بِكَمْ هٰذَا؟","كَمْ عُمْرُكَ؟","أَيْنَ هٰذَا؟"],a:0,why:"bikam = ¿por cuánto?"},{q:"«عُمْرِي» significa…",o:["mi edad","tu edad","mi nombre"],a:0,why:"ʿumr (edad) + -ī (mi)."}]}
 ],
 d:{set:"Ana compra una lámpara en el mercado de Jan el-Jalili.", l:[
  ["Ana","بِكَمْ هٰذَا؟","bikam hādhā?","¿Cuánto cuesta esto?"],
  ["Vendedor","مِئَة جُنَيْه","miʾat junayh","Cien libras."],
  ["Ana","غَالٍ جِدًّا! خَمْسُون؟","ghālin jiddan! khamsūn?","¡Muy caro! ¿Cincuenta?"],
  ["Vendedor","سَبْعُون، آخِر سِعْر","sabʿūn, ākhir siʿr","Setenta, es mi última oferta."],
  ["Ana","سِتُّون؟","sittūn?","¿Sesenta?"],
  ["Vendedor","طَيِّب، سِتُّون","ṭayyib, sittūn","Está bien, sesenta."]]},
 s:[["بِكَمْ هٰذَا","bikam hādhā","¿Cuánto cuesta esto?"],["كَمْ عُمْرُكَ","kam ʿumruka","¿Cuántos años tienes?"],["هٰذَا غَالٍ جِدًّا","hādhā ghālin jiddan","Esto es muy caro."],["مِئَة جُنَيْه","miʾat junayh","Cien libras."],["خَمْسَة وَعِشْرُون","khamsa wa-ʿishrūn","Veinticinco."],["عُمْرِي عِشْرُونَ عَامًا","ʿumrī ʿishrūna ʿāman","Tengo veinte años."]],
 c:"Los números que usamos en español se llaman «arábigos» porque llegaron a Europa a través del mundo árabe, aunque su origen es indio. En los mercados el regateo es parte del trato: el primer precio casi nunca es el final, y suele haber té de por medio."},

{t:"Familia y posesivos", goal:"Presentar a tu familia, usar los posesivos «mi, tu, su» y decir lo que tienes con عِنْدَ.",
 v:[["أُمّ","umm","madre"],["أَب","ab","padre"],["أَخ","akh","hermano"],["أُخْت","ukht","hermana"],["اِبْن","ibn","hijo"],["اِبْنَة","ibna","hija"],["زَوْج","zawj","esposo"],["زَوْجَة","zawja","esposa"],["عَائِلَة","ʿāʾila","familia"],["جَدّ","jadd","abuelo"],["جَدَّة","jadda","abuela"],["عِنْدِي","ʿindī","tengo"]],
 g:[
  {h:"Posesivos: sufijos pegados", b:"«Mi, tu, su» se pegan al final del sustantivo:<br>· <b>ـِي</b> -ī = mi<br>· <b>ـكَ</b> -ka = tu, de hombre<br>· <b>ـكِ</b> -ki = tu, de mujer<br>· <b>ـهُ</b> -hu = su, de él<br>· <b>ـهَا</b> -hā = su, de ella<br>Si la palabra termina en ـة, la t se pronuncia y se escribe ت: عَائِلَة → <b>عَائِلَتِي</b> ʿāʾilatī (mi familia). Ojo: أَب y أَخ alargan la vocal: <b>أَبِي</b> abī (mi padre), <b>أَخُوكَ</b> akhūka (tu hermano).",
   tb:[["","كِتَاب · libro","عَائِلَة · familia"],["mi","كِتَابِي kitābī","عَائِلَتِي ʿāʾilatī"],["tu (m)","كِتَابُكَ kitābuka","عَائِلَتُكَ ʿāʾilatuka"],["su (de ella)","كِتَابُهَا kitābuhā","عَائِلَتُهَا ʿāʾilatuhā"]],
   ex:[["هٰذِهِ أُمِّي","hādhihi ummī","Esta es mi madre."],["مَا اسْمُهَا؟","mā smuhā?","¿Cómo se llama (ella)?"]],
   q:[{q:"«mi madre»:",o:["أُمِّي","أُمُّكَ","أُمُّهَا"],a:0,why:"-ī = mi."},{q:"«su hermana» (de él):",o:["أُخْتُهُ","أُخْتُهَا","أُخْتِي"],a:0,why:"-hu = de él; -hā = de ella."}]},
  {h:"«Tener» con عِنْدَ", b:"No existe un verbo «tener» de uso diario. Se usa la preposición <b>عِنْدَ</b> ʿinda (junto a) + posesivo: <b>عِنْدِي أَخ</b> (ʿindī akh) = «junto a mí, un hermano» = tengo un hermano. <b>عِنْدَكَ</b> ʿindaka (tienes, m), <b>عِنْدَكِ</b> ʿindaki (tienes, f). Negación: <b>لَيْسَ عِنْدِي</b> laysa ʿindī = no tengo.",
   ex:[["عِنْدِي أُخْت وَاحِدَة","ʿindī ukht wāḥida","Tengo una hermana."],["هَلْ عِنْدَكَ أَوْلَاد؟","hal ʿindaka awlād?","¿Tienes hijos?"],["لَيْسَ عِنْدِي سَيَّارَة","laysa ʿindī sayyāra","No tengo coche."]],
   q:[{q:"«Tengo una hermana»:",o:["عِنْدِي أُخْت","أُخْتِي عِنْدَكَ","أَنَا أُخْت"],a:0,why:"ʿindī = tengo."},{q:"«No tengo hijos»:",o:["لَيْسَ عِنْدِي أَوْلَاد","لَا أَوْلَاد أَنَا","عِنْدِي لَيْسَ أَوْلَاد"],a:0,why:"laysa va antes de ʿindī."}]}
 ],
 d:{set:"Carlos le enseña fotos a Lina.", l:[
  ["Lina","مَنْ هٰذَا؟","man hādhā?","¿Quién es este?"],
  ["Carlos","هٰذَا أَبِي، وَهٰذِهِ أُمِّي","hādhā abī, wa-hādhihi ummī","Este es mi padre y esta es mi madre."],
  ["Lina","هَلْ عِنْدَكَ إِخْوَة؟","hal ʿindaka ikhwa?","¿Tienes hermanos?"],
  ["Carlos","نَعَم، عِنْدِي أُخْت وَاحِدَة","naʿam, ʿindī ukht wāḥida","Sí, tengo una hermana."],
  ["Lina","مَا اسْمُهَا؟","mā smuhā?","¿Cómo se llama?"],
  ["Carlos","اِسْمُهَا صُوفِيَا","ismuhā Ṣūfiyā","Se llama Sofía."]]},
 s:[["هٰذَا أَبِي","hādhā abī","Este es mi padre."],["عِنْدِي أُخْت","ʿindī ukht","Tengo una hermana."],["هَلْ عِنْدَكَ إِخْوَة","hal ʿindaka ikhwa","¿Tienes hermanos?"],["اِسْمُهَا صُوفِيَا","ismuhā Ṣūfiyā","Se llama Sofía."],["لَيْسَ عِنْدِي أَوْلَاد","laysa ʿindī awlād","No tengo hijos."],["عَائِلَتِي كَبِيرَة","ʿāʾilatī kabīra","Mi familia es grande."]],
 c:"Es muy común llamar a los padres por el nombre de su primer hijo: el padre de Aḥmad es «Abū Aḥmad» y su madre, «Umm Aḥmad». Es una forma cariñosa y respetuosa, a veces más usada que el nombre propio."},

{t:"En el restaurante", goal:"Pedir comida y bebida, rechazar con cortesía, pedir la cuenta y pronunciar bien el artículo الـ.",
 v:[["مَاء","māʾ","agua"],["خُبْز","khubz","pan"],["شَاي","shāy","té"],["قَهْوَة","qahwa","café","ق es una «k» desde el fondo de la garganta."],["لَحْم","laḥm","carne"],["دَجَاج","dajāj","pollo"],["سَمَك","samak","pescado"],["أَرُزّ","aruzz","arroz"],["سَلَطَة","salaṭa","ensalada"],["حَلْوَى","ḥalwā","postre / dulce"],["الْحِسَاب","al-ḥisāb","la cuenta"],["أُرِيدُ","urīdu","quiero"]],
 g:[
  {h:"Pedir: أُرِيدُ y مِنْ فَضْلِكَ", b:"<b>أُرِيدُ…</b> urīdu = quiero… Se suaviza con <b>مِنْ فَضْلِكَ</b> min faḍlika (por favor, a un hombre) o <b>مِنْ فَضْلِكِ</b> min faḍliki (a una mujer). El presente se niega con <b>لَا</b> delante: <b>لَا أُرِيدُ</b> lā urīdu = no quiero. El objeto indefinido lleva -an (ـًا): <b>أُرِيدُ شَايًا</b> urīdu shāyan. En el habla esta terminación suele relajarse.",
   ex:[["أُرِيدُ شَايًا مِنْ فَضْلِكَ","urīdu shāyan min faḍlika","Quiero un té, por favor."],["لَا أُرِيدُ لَحْمًا","lā urīdu laḥman","No quiero carne."],["الْحِسَاب مِنْ فَضْلِكَ","al-ḥisāb min faḍlika","La cuenta, por favor."]],
   q:[{q:"«No quiero carne»:",o:["لَا أُرِيدُ لَحْمًا","أُرِيدُ لَا لَحْم","لَيْسَ أُرِيدُ لَحْم"],a:0,why:"لَا va antes del verbo en presente."},{q:"Le dices «por favor» a una mesera:",o:["مِنْ فَضْلِكِ","مِنْ فَضْلِكَ","مِنْ فَضْلِي"],a:0,why:"-ki para mujer."}]},
  {h:"El artículo الـ y las letras solares", b:"<b>الـ</b> al- = el, la, los, las (no cambia). Ante 14 letras llamadas «solares» la l no se pronuncia y la consonante siguiente se duplica: <b>الشَّاي</b> ash-shāy (el té), <b>السَّمَك</b> as-samak (el pescado). Ante las «lunares» la l sí suena: <b>الْخُبْز</b> al-khubz, <b>الْقَهْوَة</b> al-qahwa.",
   tb:[["solares (la l se asimila)","ت ث د ذ ر ز س ش ص ض ط ظ ل ن"],["lunares (la l suena)","ا ب ج ح خ ع غ ف ق ك م ه و ي"]],
   ex:[["الشَّاي","ash-shāy","el té"],["الدَّجَاج","ad-dajāj","el pollo"],["الْمَاء","al-māʾ","el agua"]],
   q:[{q:"¿Cómo se pronuncia الشَّاي?",o:["ash-shāy","al-shāy","a-lshāy"],a:0,why:"ش es solar: la l se asimila."},{q:"¿Cómo se pronuncia الْقَهْوَة?",o:["al-qahwa","aq-qahwa","a-qahwa"],a:0,why:"ق es lunar: la l suena."}]}
 ],
 d:{set:"Carlos cena en un restaurante de Beirut.", l:[
  ["Mesero","أَهْلًا وَسَهْلًا! مَاذَا تُرِيدُ؟","ahlan wa-sahlan! mādhā turīdu?","¡Bienvenido! ¿Qué desea?"],
  ["Carlos","أُرِيدُ دَجَاجًا وَأَرُزًّا مِنْ فَضْلِكَ","urīdu dajājan wa-aruzzan min faḍlika","Quiero pollo y arroz, por favor."],
  ["Mesero","وَمَاذَا تَشْرَبُ؟","wa-mādhā tashrabu?","¿Y qué va a beber?"],
  ["Carlos","أُرِيدُ شَايًا","urīdu shāyan","Quiero un té."],
  ["Mesero","هَلْ تُرِيدُ حَلْوَى؟","hal turīdu ḥalwā?","¿Quiere postre?"],
  ["Carlos","لَا، شُكْرًا. الْحِسَاب مِنْ فَضْلِكَ","lā, shukran. al-ḥisāb min faḍlika","No, gracias. La cuenta, por favor."]]},
 s:[["أُرِيدُ شَايًا","urīdu shāyan","Quiero un té."],["لَا أُرِيدُ لَحْمًا","lā urīdu laḥman","No quiero carne."],["الْحِسَاب مِنْ فَضْلِكَ","al-ḥisāb min faḍlika","La cuenta, por favor."],["هَلْ عِنْدَكُمْ سَمَك","hal ʿindakum samak","¿Tienen pescado?"],["الشَّاي لَذِيذ","ash-shāy ladhīdh","El té está rico."],["مَاذَا تُرِيدُ","mādhā turīdu","¿Qué quieres?"]],
 c:"Se come y se pasa la comida con la mano derecha. El pan suele hacer de cubierto para tomar hummus o salsas. Antes de comer se oye «bismillāh» (en el nombre de Dios) y al terminar «al-ḥamdu lillāh». Para desear buen provecho: «bi-l-hanāʾ wa-sh-shifāʾ» (en el Levante, «ṣaḥtēn»)."},

{t:"La ciudad: ¿dónde está?", goal:"Preguntar por lugares, entender direcciones, usar «este / esta» y decir que algo «hay».",
 v:[["فُنْدُق","funduq","hotel"],["مَحَطَّة","maḥaṭṭa","estación"],["مَطَار","maṭār","aeropuerto"],["مَتْحَف","matḥaf","museo"],["مَسْجِد","masjid","mezquita","De aquí viene «mezquita»."],["سُوق","sūq","mercado","De aquí viene «zoco»."],["حَمَّام","ḥammām","baño"],["يَمِين","yamīn","derecha"],["يَسَار","yasār","izquierda"],["قَرِيب","qarīb","cerca"],["بَعِيد","baʿīd","lejos"],["هُنَا","hunā","aquí"]],
 g:[
  {h:"¿Dónde? y las direcciones", b:"<b>أَيْنَ الْفُنْدُق؟</b> (ayna l-funduq) = ¿dónde está el hotel? Recuerda que no hace falta «está».<br>Preposiciones útiles:<br>· <b>فِي</b> fī = en<br>· <b>بِجَانِبِ</b> bi-jānibi = al lado de<br>· <b>أَمَامَ</b> amāma = frente a<br>Direcciones:<br>· <b>عَلَى الْيَمِين</b> ʿalā l-yamīn = a la derecha<br>· <b>عَلَى الْيَسَار</b> ʿalā l-yasār = a la izquierda<br>· <b>إِلَى الْأَمَام</b> ilā l-amām = todo recto",
   ex:[["عَفْوًا، أَيْنَ الْحَمَّام؟","ʿafwan, ayna l-ḥammām?","Disculpe, ¿dónde está el baño?"],["الْمَتْحَف عَلَى الْيَسَار","al-matḥaf ʿalā l-yasār","El museo está a la izquierda."]],
   q:[{q:"«Está a la derecha»:",o:["عَلَى الْيَمِين","عَلَى الْيَسَار","إِلَى الْأَمَام"],a:0,why:"yamīn = derecha."},{q:"«¿Dónde está el hotel?»",o:["أَيْنَ الْفُنْدُق؟","مِنْ أَيْنَ الْفُنْدُق؟","هَلْ الْفُنْدُق؟"],a:0,why:"ayna = dónde; min ayna = de dónde."}]},
  {h:"Este / esta y «hay»", b:"<b>هٰذَا</b> hādhā = este (masculino), <b>هٰذِهِ</b> hādhihi = esta (femenino). Cuidado:<br>· <b>هٰذَا فُنْدُق</b> = esto es un hotel<br>· <b>هٰذَا الْفُنْدُق</b> = este hotel (con artículo)<br>Para decir «hay» se usa <b>هُنَاكَ</b> hunāka: <b>هُنَاكَ سُوق قَرِيب</b> = hay un mercado cerca. En pregunta: <b>هَلْ هُنَاكَ…؟</b>",
   ex:[["هٰذِهِ الْمَدِينَة جَمِيلَة","hādhihi l-madīna jamīla","Esta ciudad es bonita."],["هَلْ هُنَاكَ حَمَّام هُنَا؟","hal hunāka ḥammām hunā?","¿Hay un baño aquí?"]],
   q:[{q:"«esta ciudad» (madīna es femenino):",o:["هٰذِهِ الْمَدِينَة","هٰذَا الْمَدِينَة","هٰذِهِ مَدِينَة"],a:0,why:"هٰذِهِ مَدِينَة sería «esta es una ciudad»."},{q:"«Hay un mercado cerca»:",o:["هُنَاكَ سُوق قَرِيب","هُنَا سُوق قَرِيب","هٰذَا سُوق قَرِيب"],a:0,why:"hunāka = hay; hunā = aquí."}]}
 ],
 d:{set:"Carlos busca el Museo Egipcio.", l:[
  ["Carlos","عَفْوًا، أَيْنَ الْمَتْحَف؟","ʿafwan, ayna l-matḥaf?","Disculpe, ¿dónde está el museo?"],
  ["Señor","إِلَى الْأَمَام، ثُمَّ عَلَى الْيَسَار","ilā l-amām, thumma ʿalā l-yasār","Todo recto, luego a la izquierda."],
  ["Carlos","هَلْ هُوَ بَعِيد؟","hal huwa baʿīd?","¿Está lejos?"],
  ["Señor","لَا، قَرِيب جِدًّا. خَمْس دَقَائِق","lā, qarīb jiddan. khams daqāʾiq","No, muy cerca. Cinco minutos."],
  ["Carlos","شُكْرًا جَزِيلًا!","shukran jazīlan!","¡Muchas gracias!"],
  ["Señor","عَفْوًا","ʿafwan","De nada."]]},
 s:[["أَيْنَ الْفُنْدُق","ayna l-funduq","¿Dónde está el hotel?"],["الْمَطَار بَعِيد","al-maṭār baʿīd","El aeropuerto está lejos."],["الْحَمَّام عَلَى الْيَمِين","al-ḥammām ʿalā l-yamīn","El baño está a la derecha."],["هُنَاكَ سُوق قَرِيب","hunāka sūq qarīb","Hay un mercado cerca."],["هٰذِهِ الْمَدِينَة جَمِيلَة","hādhihi l-madīna jamīla","Esta ciudad es bonita."],["هَلِ الْمَتْحَف قَرِيب","hali l-matḥaf qarīb","¿El museo está cerca?"]],
 c:"Muchas palabras del español vienen de esta unidad: zoco (sūq), mezquita (masjid) y aldea (aḍ-ḍayʿa). En la calle es normal que te respondan «inshāʾ Allāh» si preguntas si un lugar abre hoy: expresa esperanza, no un sí garantizado."},

{t:"La hora y los días", goal:"Preguntar y decir la hora, hablar de hoy, mañana y ayer y nombrar los días de la semana.",
 v:[["الْيَوْم","al-yawm","hoy"],["غَدًا","ghadan","mañana (día)"],["أَمْس","ams","ayer"],["صَبَاحًا","ṣabāḥan","por la mañana"],["مَسَاءً","masāʾan","por la tarde / noche"],["السَّاعَة","as-sāʿa","la hora / el reloj"],["يَوْم","yawm","día"],["أُسْبُوع","usbūʿ","semana"],["الِاثْنَيْن","al-ithnayn","lunes"],["الْجُمُعَة","al-jumuʿa","viernes"],["السَّبْت","as-sabt","sábado"],["الْأَحَد","al-aḥad","domingo"]],
 g:[
  {h:"La hora", b:"<b>كَمِ السَّاعَة؟</b> (kami s-sāʿa) = ¿qué hora es? Se responde con ordinales en femenino, porque sāʿa es femenino: <b>السَّاعَة الثَّالِثَة</b> (as-sāʿa th-thālitha) = son las tres (lit. «la hora tercera»).<br>· y media: <b>وَالنِّصْف</b> wa-n-niṣf<br>· y cuarto: <b>وَالرُّبْع</b> wa-r-rubʿ<br>· «a las…»: <b>فِي السَّاعَة…</b> fī s-sāʿa…",
   tb:[["1","2","3","4","5","6"],["الْوَاحِدَة","الثَّانِيَة","الثَّالِثَة","الرَّابِعَة","الْخَامِسَة","السَّادِسَة"],["7","8","9","10","11","12"],["السَّابِعَة","الثَّامِنَة","التَّاسِعَة","الْعَاشِرَة","الْحَادِيَة عَشْرَة","الثَّانِيَة عَشْرَة"]],
   ex:[["السَّاعَة الْخَامِسَة وَالنِّصْف","as-sāʿa l-khāmisa wa-n-niṣf","Son las cinco y media."],["فِي السَّاعَة الْعَاشِرَة صَبَاحًا","fī s-sāʿa l-ʿāshira ṣabāḥan","A las diez de la mañana."]],
   q:[{q:"«Son las tres y media»:",o:["السَّاعَة الثَّالِثَة وَالنِّصْف","السَّاعَة الثَّالِثَة وَالرُّبْع","ثَلَاثَة سَاعَة"],a:0,why:"niṣf = mitad; rubʿ = cuarto."},{q:"«وَالرُّبْع» significa…",o:["y cuarto","y media","en punto"],a:0,why:"rubʿ = cuarto."}]},
  {h:"Los días de la semana", b:"Casi todos los días son números: الْأَحَد (domingo) viene de «uno» y الِاثْنَيْن (lunes) de «dos». Siguen الثُّلَاثَاء (martes, «tres»), الْأَرْبِعَاء (miércoles, «cuatro») y الْخَمِيس (jueves, «cinco»). الْجُمُعَة (viernes) viene de «reunir», por la oración comunitaria. السَّبْت (sábado) comparte origen con «sabbat». En la mayoría de los países árabes el fin de semana es viernes y sábado.",
   tb:[["domingo","lunes","martes","miércoles"],["الْأَحَد","الِاثْنَيْن","الثُّلَاثَاء","الْأَرْبِعَاء"],["jueves","viernes","sábado",""],["الْخَمِيس","الْجُمُعَة","السَّبْت",""]],
   ex:[["الْيَوْم الْجُمُعَة","al-yawm al-jumuʿa","Hoy es viernes."],["غَدًا السَّبْت","ghadan as-sabt","Mañana es sábado."]],
   q:[{q:"«domingo» =",o:["الْأَحَد","السَّبْت","الْجُمُعَة"],a:0,why:"al-aḥad viene de «uno»: primer día de la semana."},{q:"«jueves» =",o:["الْخَمِيس","الِاثْنَيْن","الْأَرْبِعَاء"],a:0,why:"al-khamīs viene de «cinco»."}]}
 ],
 d:{set:"Lina y Carlos hacen planes.", l:[
  ["Lina","مَاذَا تَفْعَلُ غَدًا؟","mādhā tafʿalu ghadan?","¿Qué haces mañana?"],
  ["Carlos","غَدًا السَّبْت، أَذْهَبُ إِلَى السُّوق","ghadan as-sabt, adhhabu ilā s-sūq","Mañana es sábado, voy al mercado."],
  ["Lina","فِي أَيِّ سَاعَة؟","fī ayyi sāʿa?","¿A qué hora?"],
  ["Carlos","فِي السَّاعَة الْعَاشِرَة صَبَاحًا","fī s-sāʿa l-ʿāshira ṣabāḥan","A las diez de la mañana."],
  ["Lina","أَنَا أَيْضًا! نَذْهَبُ مَعًا؟","anā ayḍan! nadhhabu maʿan?","¡Yo también! ¿Vamos juntos?"],
  ["Carlos","طَبْعًا، إِلَى اللِّقَاء غَدًا","ṭabʿan, ilā l-liqāʾ ghadan","Claro, hasta mañana."]]},
 s:[["كَمِ السَّاعَة","kami s-sāʿa","¿Qué hora es?"],["الْيَوْم الْجُمُعَة","al-yawm al-jumuʿa","Hoy es viernes."],["غَدًا السَّبْت","ghadan as-sabt","Mañana es sábado."],["السَّاعَة الْخَامِسَة","as-sāʿa l-khāmisa","Son las cinco."],["أَذْهَبُ إِلَى السُّوق","adhhabu ilā s-sūq","Voy al mercado."],["إِلَى اللِّقَاء غَدًا","ilā l-liqāʾ ghadan","Hasta mañana."]],
 c:"Además del calendario gregoriano se usa el calendario islámico (hijri), que es lunar. Por eso el Ramadán se adelanta unos 11 días cada año: puede caer en invierno o en pleno verano."},

{t:"Mi día: verbos en presente", goal:"Conjugar verbos en presente, decir lo que haces y entender cómo funcionan las raíces de tres letras.",
 v:[["يَذْهَبُ","yadhhabu","va"],["يَأْكُلُ","yaʾkulu","come"],["يَشْرَبُ","yashrabu","bebe"],["يَعْمَلُ","yaʿmalu","trabaja"],["يَدْرُسُ","yadrusu","estudia"],["يَتَكَلَّمُ","yatakallamu","habla"],["يُحِبُّ","yuḥibbu","ama / le gusta"],["يَسْكُنُ","yaskunu","vive"],["بَيْت","bayt","casa"],["عَمَل","ʿamal","trabajo"],["الْعَرَبِيَّة","al-ʿarabiyya","el árabe (idioma)"],["كُلَّ يَوْم","kulla yawm","cada día"]],
 g:[
  {h:"El presente: cambia el prefijo", b:"Los verbos se aprenden en 3.ª persona: <b>يَدْرُسُ</b> yadrusu = él estudia. Para conjugar se cambia el prefijo:<br>· <b>أَـ</b> a- = yo: أَدْرُسُ adrusu<br>· <b>تَـ</b> ta- = tú (m): تَدْرُسُ tadrusu<br>· tú (f) añade -īna: تَدْرُسِينَ tadrusīna<br>· <b>يَـ</b> ya- = él: يَدْرُسُ<br>· <b>تَـ</b> ta- = ella: تَدْرُسُ<br>· <b>نَـ</b> na- = nosotros: نَدْرُسُ nadrusu",
   tb:[["","estudiar","beber"],["yo","أَدْرُسُ adrusu","أَشْرَبُ ashrabu"],["tú (m)","تَدْرُسُ tadrusu","تَشْرَبُ tashrabu"],["tú (f)","تَدْرُسِينَ tadrusīna","تَشْرَبِينَ tashrabīna"],["él","يَدْرُسُ yadrusu","يَشْرَبُ yashrabu"],["nosotros","نَدْرُسُ nadrusu","نَشْرَبُ nashrabu"]],
   ex:[["أَدْرُسُ الْعَرَبِيَّة","adrusu l-ʿarabiyya","Estudio árabe."],["هَلْ تَتَكَلَّمُ الْإِسْبَانِيَّة؟","hal tatakallamu l-isbāniyya?","¿Hablas español?"]],
   q:[{q:"«Yo como» (يَأْكُلُ):",o:["آكُلُ","يَأْكُلُ","تَأْكُلُ"],a:0,why:"أَ + أْكُلُ se escribe آكُلُ ākulu."},{q:"«Hablas árabe» (a un hombre):",o:["تَتَكَلَّمُ الْعَرَبِيَّة","أَتَكَلَّمُ الْعَرَبِيَّة","يَتَكَلَّمُ الْعَرَبِيَّة"],a:0,why:"ta- = tú."}]},
  {h:"Raíces de tres letras", b:"Casi todas las palabras salen de una raíz de 3 consonantes que lleva la idea. Los patrones de vocales y prefijos dan el matiz. Raíz <b>د-ر-س</b> (estudiar): دَرَسَ darasa (estudió), يَدْرُسُ (estudia), دَرْس dars (lección), مُدَرِّس mudarris (profesor), <b>مَدْرَسَة</b> madrasa (escuela = «lugar de estudiar»). El prefijo <b>مَـ</b> ma- suele indicar lugar: مَكْتَب maktab (oficina, de ك-ت-ب escribir), مَطْعَم maṭʿam (restaurante, de ط-ع-م comer).",
   tb:[["raíz","idea","palabras"],["ك-ت-ب","escribir","كِتَاب libro · كَاتِب escritor · مَكْتَبَة biblioteca"],["د-ر-س","estudiar","دَرْس lección · مَدْرَسَة escuela"],["ع-م-ل","trabajar","عَمَل trabajo · عَامِل obrero"]],
   ex:[["كِتَاب","kitāb","libro"],["مَكْتَبَة","maktaba","biblioteca / librería"]],
   q:[{q:"¿Qué raíz comparten كِتَاب y مَكْتَبَة?",o:["ك-ت-ب","م-ك-ت","ت-ب-ة"],a:0,why:"Las tres consonantes de la idea «escribir»."},{q:"مَدْرَسَة probablemente significa…",o:["escuela","libro","comida"],a:0,why:"ma- + raíz de estudiar = lugar donde se estudia."}]}
 ],
 d:{set:"Sami le escribe a Ana.", l:[
  ["Sami","مَاذَا تَفْعَلِينَ؟","mādhā tafʿalīna?","¿Qué haces? (a una mujer)"],
  ["Ana","أَدْرُسُ اللُّغَة الْعَرَبِيَّة","adrusu l-lugha l-ʿarabiyya","Estudio la lengua árabe."],
  ["Sami","هَلْ تَدْرُسِينَ كُلَّ يَوْم؟","hal tadrusīna kulla yawm?","¿Estudias cada día?"],
  ["Ana","نَعَم، أَدْرُسُ صَبَاحًا وَأَعْمَلُ مَسَاءً","naʿam, adrusu ṣabāḥan wa-aʿmalu masāʾan","Sí, estudio en la mañana y trabajo en la tarde."],
  ["Sami","هَلْ تُحِبِّينَ الْعَرَبِيَّة؟","hal tuḥibbīna l-ʿarabiyya?","¿Te gusta el árabe?"],
  ["Ana","نَعَم، أُحِبُّهَا كَثِيرًا!","naʿam, uḥibbuhā kathīran!","¡Sí, me encanta!"]]},
 s:[["أَدْرُسُ الْعَرَبِيَّة","adrusu l-ʿarabiyya","Estudio árabe."],["أَذْهَبُ إِلَى الْبَيْت","adhhabu ilā l-bayt","Voy a casa."],["هَلْ تَشْرَبُ الْقَهْوَة","hal tashrabu l-qahwa","¿Tomas café?"],["أُحِبُّ الشَّاي","uḥibbu sh-shāy","Me gusta el té."],["نَسْكُنُ فِي الْقَاهِرَة","naskunu fī l-Qāhira","Vivimos en El Cairo."],["أَعْمَلُ كُلَّ يَوْم","aʿmalu kulla yawm","Trabajo cada día.",["كُلَّ يَوْم أَعْمَلُ"]]],
 c:"El español tiene unas 4,000 palabras de origen árabe: aceite (az-zayt), azúcar (as-sukkar), almohada, alcalde, ojalá (law shāʾ Allāh). Fíjate en cuántas empiezan por «a-» o «al-»: es el artículo الـ pegado."}
],
script:{title:"Alifato: 28 letras", intro:["Se escribe de derecha a izquierda y las letras se unen entre sí. Cada letra cambia de forma según vaya sola, al inicio, en medio o al final de la palabra.","Seis letras (ا د ذ ر ز و) nunca se unen a la siguiente. Toca una letra para oír su nombre y ver sus cuatro formas."],
 items:[["ا","alif","ā larga"],["ب","bāʾ","b"],["ت","tāʾ","t"],["ث","thāʾ","th de «think»"],["ج","jīm","y fuerte / dj"],["ح","ḥāʾ","h áspera de garganta"],["خ","khāʾ","j española"],["د","dāl","d"],["ذ","dhāl","th de «this»"],["ر","rāʾ","r vibrante"],["ز","zāy","z sonora"],["س","sīn","s"],["ش","shīn","sh"],["ص","ṣād","s enfática"],["ض","ḍād","d enfática"],["ط","ṭāʾ","t enfática"],["ظ","ẓāʾ","dh enfática"],["ع","ʿayn","golpe de garganta"],["غ","ghayn","r francesa"],["ف","fāʾ","f"],["ق","qāf","k profunda"],["ك","kāf","k"],["ل","lām","l"],["م","mīm","m"],["ن","nūn","n"],["ه","hāʾ","h aspirada suave"],["و","wāw","w / ū"],["ي","yāʾ","y / ī"]],
 extra:{h:"Las vocales cortas (ḥarakāt)",b:"El árabe escribe las consonantes y las vocales largas. Las vocales cortas son signos encima o debajo de la letra que en la vida real casi nunca se escriben. En este curso aparecen siempre para que aprendas a pronunciar.",tb:[["signo","nombre","sonido","ejemplo"],["بَ","fatḥa","a","ba"],["بِ","kasra","i","bi"],["بُ","ḍamma","u","bu"],["بْ","sukūn","sin vocal","b"],["بّ","shadda","consonante doble","bb"],["بًا","tanwīn","-an final","ban"]]}}
};

HARF.en = {
name:"Inglés", nat:"English", tts:"en-US", cls:"", typing:true, keys:[],
proper:["I","I'm","I'd","Mexico","Spain","America","American","Mexican","Spanish","English","Guadalajara","London","Chicago","Washington","Ana","Mike","Carlos","Emma","Sofia","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","City"],
units:[
{t:"Saludos y presentarte", goal:"Saludar, presentarte, preguntar el nombre de alguien y usar el verbo «to be».",
 v:[["Hello","je-lóu","Hola (general)"],["Hi","jái","Hola (informal)"],["Good morning","gud mór-ning","Buenos días"],["Good evening","gud íiv-ning","Buenas noches (al llegar)","«Good night» solo se usa al despedirse o irse a dormir."],["Thank you","thénk iu","Gracias","th: saca la punta de la lengua entre los dientes y sopla. En la pronunciación de este curso se escribe «th»; no es «s» ni «z»."],["You're welcome","iur uél-kam","De nada"],["Please","pliiz","Por favor"],["Sorry","só-ri","Perdón / Lo siento"],["I","ái","yo","Siempre va con mayúscula."],["you","iu","tú / usted"],["name","néim","nombre"],["Nice to meet you","náis tu miit iu","Mucho gusto"]],
 g:[
  {h:"El verbo «to be»: ser y estar", b:"En inglés «ser» y «estar» son el mismo verbo, <b>to be</b>, y siempre hay que decir el sujeto: «soy Ana» es <b>I am Ana</b> (o <b>I'm Ana</b>), nunca «Am Ana». Las contracciones (I'm, you're, she's) son lo normal al hablar.",
   tb:[["sujeto","forma completa","contracción"],["I (yo)","I am","I'm"],["you (tú)","you are","you're"],["he / she (él / ella)","he is / she is","he's / she's"],["we / they (nosotros / ellos)","we are / they are","we're / they're"]],
   ex:[["I'm a student.","áim a stiú-dent","Soy estudiante."],["She is tired.","shi is táierd","Ella está cansada."],["We are friends.","ui ar frends","Somos amigos."]],
   q:[{q:"«Eres maestro»:",o:["You are a teacher","You is a teacher","Are teacher"],a:0,why:"you → are, y el sujeto es obligatorio."},{q:"«Ella es doctora»:",o:["She is a doctor","She are a doctor","Is a doctor"],a:0,why:"she → is."}]},
  {h:"Tu nombre y el artículo a / an", b:"Para presentarte: <b>My name is Ana</b> o simplemente <b>I'm Ana</b>. Para preguntar: <b>What's your name?</b> Con profesiones siempre va artículo, a diferencia del español: «soy maestro» = <b>I'm a teacher</b>. Se usa <b>an</b> antes de sonido de vocal: <b>an engineer</b>, <b>an artist</b>.",
   ex:[["What's your name?","uats iur néim","¿Cómo te llamas?"],["My name is Carlos.","mai néim is kár-los","Me llamo Carlos."],["I'm an engineer.","áim an en-yi-níir","Soy ingeniero."]],
   q:[{q:"«Soy ingeniero»:",o:["I'm an engineer","I'm engineer","I'm a engineer"],a:0,why:"engineer empieza con sonido vocal → an."},{q:"«¿Cómo te llamas?»",o:["What's your name?","How you call?","What is you name?"],a:0,why:"«How do you call?» es un calco del español que no funciona."}]}
 ],
 d:{set:"Ana conoce a Mike en una clase.", l:[
  ["Mike","Hi! I'm Mike.","jái. áim máik","¡Hola! Soy Mike."],
  ["Ana","Hi, Mike. I'm Ana. Nice to meet you.","jái máik, áim á-na. náis tu miit iu","Hola, Mike. Soy Ana. Mucho gusto."],
  ["Mike","Nice to meet you too.","náis tu miit iu tuu","Igualmente."],
  ["Mike","Are you a student?","ar iu a stiú-dent","¿Eres estudiante?"],
  ["Ana","No, I'm a teacher. And you?","nóu, áim a tíi-cher. and iu","No, soy maestra. ¿Y tú?"],
  ["Mike","I'm a student.","áim a stiú-dent","Yo soy estudiante."]]},
 s:[["My name is Ana","mai néim is á-na","Me llamo Ana."],["What is your name","uat is iur néim","¿Cómo te llamas?"],["I am a student","ái am a stiú-dent","Soy estudiante."],["She is a teacher","shi is a tíi-cher","Ella es maestra."],["Nice to meet you","náis tu miit iu","Mucho gusto."],["You are my friend","iu ar mai frend","Eres mi amigo."]],
 c:"En países de habla inglesa se pasa rápido al nombre de pila, incluso con jefes. Al conocer a alguien se da la mano; el beso en la mejilla no es habitual. «How are you?» funciona casi como un saludo: se responde «Good, thanks. And you?»."},

{t:"¿De dónde eres?", goal:"Decir de dónde eres, hacer preguntas con «to be», negar y describir lugares con adjetivos.",
 v:[["Mexico","mék-si-kou","México"],["Spain","spéin","España"],["the United States","de iu-nái-ted stéits","Estados Unidos"],["Mexican","mék-si-kan","mexicano/a","Nacionalidades e idiomas van con mayúscula."],["American","a-mé-ri-kan","estadounidense"],["where","uér","dónde"],["from","from","de, desde"],["city","sí-ti","ciudad"],["country","kán-tri","país"],["not","not","no"],["beautiful","biú-ti-ful","bonito/a"],["big","big","grande"]],
 g:[
  {h:"Preguntas con «to be»", b:"Para preguntar con to be se invierte el orden: el verbo va antes del sujeto. <b>You are Mexican</b> → <b>Are you Mexican?</b> Con una palabra interrogativa, esta va al principio: <b>Where are you from?</b> = ¿de dónde eres? La preposición <b>from</b> queda al final.",
   tb:[["afirmación","pregunta"],["You are from Mexico.","Are you from Mexico?"],["She is American.","Is she American?"],["It is big.","Is it big?"]],
   ex:[["Where are you from?","uér ar iu from","¿De dónde eres?"],["Is he from Spain?","is ji from spéin","¿Él es de España?"]],
   q:[{q:"«¿Eres estadounidense?»",o:["Are you American?","You are American?","Do you American?"],a:0,why:"Se invierte: Are you…?"},{q:"«¿De dónde es ella?»",o:["Where is she from?","From where she is?","Where she is from?"],a:0,why:"Wh- + verbo + sujeto + from."}]},
  {h:"Negación y adjetivos", b:"Para negar se añade <b>not</b> después del verbo: <b>I'm not</b>, <b>you aren't</b>, <b>she isn't</b>. Los adjetivos van <b>antes</b> del sustantivo y no tienen plural: <b>a big city</b>, <b>beautiful cities</b> (nunca «beautifuls»).",
   ex:[["I'm not American.","áim not a-mé-ri-kan","No soy estadounidense."],["It's a beautiful country.","its a biú-ti-ful kán-tri","Es un país bonito."]],
   q:[{q:"«una ciudad bonita»:",o:["a beautiful city","a city beautiful","a beautifuls city"],a:0,why:"El adjetivo va antes."},{q:"«No soy estadounidense»:",o:["I'm not American","I amn't American","I no am American"],a:0,why:"I'm not."}]}
 ],
 d:{set:"Carlos toma un taxi en Nueva York.", l:[
  ["Taxista","Where are you from?","uér ar iu from","¿De dónde eres?"],
  ["Carlos","I'm from Mexico.","áim from mék-si-kou","Soy de México."],
  ["Taxista","Are you from Mexico City?","ar iu from mék-si-kou sí-ti","¿Eres de la Ciudad de México?"],
  ["Carlos","No, I'm not. I'm from Guadalajara.","nóu, áim not. áim from gua-da-la-já-ra","No. Soy de Guadalajara."],
  ["Taxista","Is it a big city?","is it a big sí-ti","¿Es una ciudad grande?"],
  ["Carlos","Yes, it's big and very beautiful.","ies, its big and vé-ri biú-ti-ful","Sí, es grande y muy bonita."]]},
 s:[["I am from Mexico","ái am from mék-si-kou","Soy de México."],["Where are you from","uér ar iu from","¿De dónde eres?"],["Are you American","ar iu a-mé-ri-kan","¿Eres estadounidense?"],["I am not from Spain","ái am not from spéin","No soy de España."],["It is a big city","it is a big sí-ti","Es una ciudad grande."],["Mexico is very beautiful","mék-si-kou is vé-ri biú-ti-ful","México es muy bonito."]],
 c:"En inglés los nombres de nacionalidades, idiomas, días y meses van siempre con mayúscula: Mexican, Spanish, Monday, July. En Estados Unidos «America» suele referirse solo a su país; para el continente se dice «the Americas»."},

{t:"Números, edad y precios", goal:"Contar hasta 100, decir tu edad correctamente y preguntar precios.",
 v:[["one","uan","uno · 1"],["two","tuu","dos · 2"],["three","thrii","tres · 3"],["four","foor","cuatro · 4"],["five","fáiv","cinco · 5","La v se hace con el labio de abajo contra los dientes, no como «b»."],["six","siks","seis · 6"],["seven","sé-ven","siete · 7"],["eight","éit","ocho · 8"],["nine","náin","nueve · 9"],["ten","ten","diez · 10"],["twenty","tuén-ti","veinte · 20"],["one hundred","uan jún-dred","cien · 100"]],
 g:[
  {h:"Formar números", b:"Del 13 al 19 terminan en <b>-teen</b>, con el acento al final: thir-TEEN. Las decenas terminan en <b>-ty</b>, con el acento al principio: THIR-ty. Del 21 al 99 se unen con guion: <b>twenty-one</b>, <b>forty-five</b>. Ojo: forty se escribe sin u.",
   tb:[["13","14","15","20","30","40","50"],["thirteen","fourteen","fifteen","twenty","thirty","forty","fifty"]],
   ex:[["thirty-five","thér-ti fáiv","35"],["sixteen","siks-tíin","16"],["sixty","síks-ti","60"]],
   q:[{q:"«thirteen» =",o:["13","30","3"],a:0,why:"-teen = 13 a 19."},{q:"45 =",o:["forty-five","fourty-five","four-five"],a:0,why:"forty se escribe sin u."}]},
  {h:"Precio y edad", b:"Precio: <b>How much is it?</b> = ¿cuánto cuesta? Respuesta: <b>It's ten dollars.</b> Edad: en inglés la edad se dice con <b>to be</b>, no con «tener»: <b>I'm thirty</b> o <b>I'm thirty years old</b>. «I have thirty years» es el error más típico. Pregunta: <b>How old are you?</b>",
   ex:[["How much is it?","jáu mach is it","¿Cuánto cuesta?"],["How old are you?","jáu óuld ar iu","¿Cuántos años tienes?"],["I'm twenty-five years old.","áim tuén-ti fáiv íiers óuld","Tengo veinticinco años."]],
   q:[{q:"«Tengo 25 años»:",o:["I'm twenty-five","I have twenty-five years","I'm twenty-five years"],a:0,why:"Con to be. Si dices «years», añade «old»."},{q:"«¿Cuánto cuesta?»",o:["How much is it?","How many is it?","How is it cost?"],a:0,why:"How much para dinero."}]}
 ],
 d:{set:"Ana compra café en Londres.", l:[
  ["Ana","Hi, two coffees, please.","jái, tuu kó-fis, pliiz","Hola, dos cafés, por favor."],
  ["Barista","Sure. Anything else?","shur. é-ni-thing els","Claro. ¿Algo más?"],
  ["Ana","No, thanks. How much is it?","nóu, thenks. jáu mach is it","No, gracias. ¿Cuánto es?"],
  ["Barista","That's seven pounds.","dats sé-ven páunds","Son siete libras."],
  ["Ana","Here you go.","jíir iu góu","Aquí tiene."],
  ["Barista","Thank you! Have a nice day.","thénk iu. jav a náis déi","¡Gracias! Que tenga buen día."]]},
 s:[["How much is it","jáu mach is it","¿Cuánto cuesta?"],["It is ten dollars","it is ten dó-lars","Son diez dólares."],["How old are you","jáu óuld ar iu","¿Cuántos años tienes?"],["I am thirty years old","ái am thér-ti íiers óuld","Tengo treinta años."],["Two coffees please","tuu kó-fis pliiz","Dos cafés, por favor."],["That is very expensive","dat is vé-ri iks-pén-siv","Eso es muy caro."]],
 c:"En Estados Unidos los precios de las tiendas casi nunca incluyen el impuesto (sales tax): se suma al pagar y varía por estado. En Reino Unido el precio marcado ya lo incluye."},

{t:"Familia y posesivos", goal:"Hablar de tu familia, usar los posesivos y el verbo «have».",
 v:[["mother","má-der","madre"],["father","fá-der","padre"],["brother","bró-der","hermano"],["sister","sís-ter","hermana"],["son","san","hijo"],["daughter","dó-ter","hija"],["husband","jás-band","esposo"],["wife","uáif","esposa"],["family","fá-mi-li","familia"],["grandmother","gránd-ma-der","abuela"],["grandfather","gránd-fa-der","abuelo"],["children","chíl-dren","hijos / niños","Plural irregular de child."]],
 g:[
  {h:"Posesivos y el 's", b:"Los posesivos no cambian con el plural (my brothers, no «mys»).<br>· <b>my</b> = mi<br>· <b>your</b> = tu<br>· <b>his</b> = su, de él<br>· <b>her</b> = su, de ella<br>· <b>our</b> = nuestro<br>· <b>their</b> = su, de ellos<br>Para «el hermano de Ana» se usa <b>'s</b>: <b>Ana's brother</b>.",
   tb:[["persona","posesivo","ejemplo"],["I","my","my mother"],["you","your","your father"],["he","his","his sister"],["she","her","her brother"],["we","our","our family"],["they","their","their children"]],
   ex:[["This is my mother.","dis is mai má-der","Esta es mi madre."],["Her name is Sofia.","jer néim is so-fí-a","Ella se llama Sofía."],["Carlos's sister is a doctor.","kár-lo-sis sís-ter is a dók-tor","La hermana de Carlos es doctora."]],
   q:[{q:"«su hermano» (de ella):",o:["her brother","his brother","she brother"],a:0,why:"her = de ella; his = de él."},{q:"«el padre de Ana»:",o:["Ana's father","the father of Ana's","Ana father"],a:0,why:"Posesivo con 's."}]},
  {h:"Tener: have / has", b:"<b>I have</b>, <b>you have</b>, <b>we have</b>, pero <b>he / she has</b>. Para preguntar y negar se usa <b>do / does</b>: <b>Do you have brothers or sisters?</b> · <b>I don't have children.</b> · <b>Does she have a car?</b> Con does el verbo vuelve a «have»: «Does she has» es incorrecto.",
   ex:[["I have two sisters.","ái jav tuu sís-ters","Tengo dos hermanas."],["Do you have brothers or sisters?","du iu jav bró-ders or sís-ters","¿Tienes hermanos o hermanas?"],["She has a son.","shi jas a san","Ella tiene un hijo."]],
   q:[{q:"«Ella tiene una hija»:",o:["She has a daughter","She have a daughter","She haves a daughter"],a:0,why:"he / she → has."},{q:"«No tengo hijos»:",o:["I don't have children","I no have children","I haven't children"],a:0,why:"don't + have."}]}
 ],
 d:{set:"Carlos le enseña fotos a su amiga Emma.", l:[
  ["Emma","Who is this?","ju is dis","¿Quién es?"],
  ["Carlos","This is my father, and this is my mother.","dis is mai fá-der, and dis is mai má-der","Este es mi padre y esta es mi madre."],
  ["Emma","Do you have brothers or sisters?","du iu jav bró-ders or sís-ters","¿Tienes hermanos o hermanas?"],
  ["Carlos","Yes, I have one sister.","ies, ái jav uan sís-ter","Sí, tengo una hermana."],
  ["Emma","What's her name?","uats jer néim","¿Cómo se llama?"],
  ["Carlos","Her name is Sofia.","jer néim is so-fí-a","Se llama Sofía."]]},
 s:[["This is my mother","dis is mai má-der","Esta es mi madre."],["Do you have brothers or sisters","du iu jav bró-ders or sís-ters","¿Tienes hermanos o hermanas?"],["I have two sisters","ái jav tuu sís-ters","Tengo dos hermanas."],["Her name is Sofia","jer néim is so-fí-a","Ella se llama Sofía."],["I don't have children","ái dount jav chíl-dren","No tengo hijos."],["My father is a teacher","mai fá-der is a tíi-cher","Mi padre es maestro."]],
 c:"Para «hermanos» sin especificar género el inglés usa «siblings». Los parientes políticos se forman con «-in-law»: mother-in-law (suegra), brother-in-law (cuñado)."},

{t:"En el restaurante", goal:"Pedir con cortesía, preguntar qué hay y pedir la cuenta.",
 v:[["water","uó-ter","agua","En Estados Unidos la t entre vocales suena casi como «r»: uó-rer."],["bread","bred","pan"],["tea","tii","té"],["coffee","kó-fi","café"],["meat","miit","carne"],["chicken","chí-ken","pollo"],["fish","fish","pescado"],["rice","ráis","arroz"],["salad","sá-lad","ensalada"],["dessert","di-sért","postre","Con una s: «desert» es desierto."],["the check","de chek","la cuenta (EE. UU.)","En Reino Unido: the bill."],["I'd like","áid láik","me gustaría / quisiera"]],
 g:[
  {h:"Pedir con cortesía", b:"«I want» suena brusco al pedir. Lo natural es:<br>· <b>I'd like…</b> (quisiera…): <b>I'd like a coffee, please.</b><br>· <b>Can I have…?</b> (¿me da…?): <b>Can I have the check, please?</b><br>Para no querer algo: <b>No, thank you.</b> o <b>I don't want…</b>",
   ex:[["I'd like the chicken, please.","áid láik de chí-ken, pliiz","Quisiera el pollo, por favor."],["Can I have some water?","ken ái jav sam uó-ter","¿Me da un poco de agua?"]],
   q:[{q:"La forma más natural de pedir un café:",o:["I'd like a coffee, please","I want coffee","Give me coffee"],a:0,why:"I'd like + please."},{q:"«¿Me trae la cuenta, por favor?»",o:["Can I have the check, please?","Can you the check?","I have the check?"],a:0,why:"Can I have…?"}]},
  {h:"Contables, incontables y some / any", b:"Lo que se cuenta lleva <b>a / an</b> o plural en <b>-s</b>: a salad, two coffees. Lo que no se cuenta no lleva a ni plural: water, rice, bread. Con eso se usa <b>some</b> (algo de): <b>some water</b>. En preguntas y negaciones: <b>any</b>: <b>Do you have any fish?</b>",
   ex:[["Some bread, please.","sam bred, pliiz","Un poco de pan, por favor."],["Do you have any chicken?","du iu jav é-ni chí-ken","¿Tienen pollo?"]],
   q:[{q:"«un poco de agua»:",o:["some water","a water","waters"],a:0,why:"water es incontable."},{q:"«¿Tienen pescado?»",o:["Do you have any fish?","Do you have some fishes?","Have you fish?"],a:0,why:"Pregunta → any."}]}
 ],
 d:{set:"Ana cena en un restaurante de Chicago.", l:[
  ["Mesero","Hi, are you ready to order?","jái, ar iu ré-di tu ór-der","Hola, ¿lista para ordenar?"],
  ["Ana","Yes. I'd like the chicken salad, please.","ies. áid láik de chí-ken sá-lad, pliiz","Sí. Quisiera la ensalada de pollo, por favor."],
  ["Mesero","Anything to drink?","é-ni-thing tu drink","¿Algo de tomar?"],
  ["Ana","Can I have some water?","ken ái jav sam uó-ter","¿Me da agua?"],
  ["Mesero","Sure. Any dessert?","shur. é-ni di-sért","Claro. ¿Algún postre?"],
  ["Ana","No, thank you. Can I have the check, please?","nóu, thénk iu. ken ái jav de chek, pliiz","No, gracias. ¿Me trae la cuenta, por favor?"]]},
 s:[["I'd like a coffee","áid láik a kó-fi","Quisiera un café."],["Can I have the check please","ken ái jav de chek pliiz","¿Me trae la cuenta, por favor?"],["Do you have any fish","du iu jav é-ni fish","¿Tienen pescado?"],["I don't want meat","ái dount uant miit","No quiero carne."],["Some water please","sam uó-ter pliiz","Agua, por favor."],["The chicken is delicious","de chí-ken is di-lí-shus","El pollo está delicioso."]],
 c:"En restaurantes de Estados Unidos la propina esperada ronda el 18 a 20 % y no viene incluida. Los refrescos y el café suelen tener «refill» gratis. En Reino Unido la propina es menor (10 a 12.5 %) y a veces ya viene como «service charge»."},

{t:"La ciudad: ¿dónde está?", goal:"Preguntar por lugares, entender indicaciones y usar «there is / there are».",
 v:[["hotel","jo-tél","hotel"],["station","stéi-shon","estación"],["airport","ér-port","aeropuerto"],["museum","miu-zíi-um","museo"],["bank","benk","banco"],["restroom","rést-ruum","baño (EE. UU.)","En Reino Unido: toilet."],["left","left","izquierda"],["right","ráit","derecha"],["straight","stréit","derecho, recto"],["near","níir","cerca"],["far","far","lejos"],["Excuse me","eks-kiús mi","Disculpe"]],
 g:[
  {h:"¿Dónde está? y las indicaciones", b:"<b>Where is the museum?</b> (o <b>Where's</b>) = ¿dónde está el museo? Abre siempre con <b>Excuse me</b>.<br>Respuestas típicas:<br>· <b>Go straight</b> = siga derecho<br>· <b>Turn left / right</b> = gire a la izquierda / derecha<br>· <b>It's on the left</b> = está a la izquierda<br>· <b>next to</b> = al lado de<br>· <b>across from</b> = enfrente de",
   ex:[["Excuse me, where is the station?","eks-kiús mi, uér is de stéi-shon","Disculpe, ¿dónde está la estación?"],["Go straight and turn right.","góu stréit and tern ráit","Siga derecho y gire a la derecha."],["The bank is next to the hotel.","de benk is nekst tu de jo-tél","El banco está al lado del hotel."]],
   q:[{q:"«Gire a la izquierda»:",o:["Turn left","Turn right","Go left straight"],a:0,why:"left = izquierda."},{q:"«Está enfrente del hotel»:",o:["It's across from the hotel","It's next to the hotel","It's front the hotel"],a:0,why:"across from = enfrente de."}]},
  {h:"There is / there are y this / that", b:"«Hay» se dice <b>there is</b> en singular y <b>there are</b> en plural: <b>There is a bank near here.</b> · <b>There are two museums.</b> Pregunta: <b>Is there a restroom here?</b><br>Demostrativos: <b>this</b> (este, cerca), <b>that</b> (ese/aquel, lejos), y en plural <b>these / those</b>.",
   ex:[["Is there a restroom here?","is der a rést-ruum jíir","¿Hay un baño aquí?"],["That museum is far.","dat miu-zíi-um is far","Ese museo está lejos."]],
   q:[{q:"«Hay dos hoteles»:",o:["There are two hotels","There is two hotels","Have two hotels"],a:0,why:"Plural → there are."},{q:"«¿Hay un banco aquí?»",o:["Is there a bank here?","There is a bank here?","Have a bank here?"],a:0,why:"Se invierte: Is there…?"}]}
 ],
 d:{set:"Carlos busca el museo en Washington.", l:[
  ["Carlos","Excuse me, where is the museum?","eks-kiús mi, uér is de miu-zíi-um","Disculpe, ¿dónde está el museo?"],
  ["Señora","Go straight and turn left.","góu stréit and tern left","Siga derecho y gire a la izquierda."],
  ["Carlos","Is it far?","is it far","¿Está lejos?"],
  ["Señora","No, it's very near. Five minutes.","nóu, its vé-ri níir. fáiv mí-nits","No, está muy cerca. Cinco minutos."],
  ["Carlos","Thank you so much!","thénk iu sóu mach","¡Muchas gracias!"],
  ["Señora","You're welcome.","iur uél-kam","De nada."]]},
 s:[["Where is the hotel","uér is de jo-tél","¿Dónde está el hotel?"],["The museum is very near","de miu-zíi-um is vé-ri níir","El museo está muy cerca."],["The restroom is on the left","de rést-ruum is on de left","El baño está a la izquierda."],["Is there a bank here","is der a benk jíir","¿Hay un banco aquí?"],["Is the airport far","is di ér-port far","¿El aeropuerto está lejos?"],["Go straight and turn right","góu stréit and tern ráit","Siga derecho y gire a la derecha."]],
 c:"En Estados Unidos las distancias se dan en «blocks» (cuadras) y en millas (1 milla ≈ 1.6 km). Pedir «the bathroom» en un lugar público se entiende, pero «restroom» es lo más común en letreros."},

{t:"La hora y los días", goal:"Decir la hora, usar «am / pm», hablar de hoy, mañana y ayer y usar on / at / in.",
 v:[["today","tu-déi","hoy"],["tomorrow","tu-mó-rou","mañana (día)"],["yesterday","iés-ter-dei","ayer"],["morning","mór-ning","mañana (parte del día)"],["afternoon","af-ter-núun","tarde"],["evening","íiv-ning","noche (temprano)"],["Monday","mán-dei","lunes"],["Friday","frái-dei","viernes"],["Saturday","sá-ter-dei","sábado"],["Sunday","sán-dei","domingo"],["week","uiik","semana"],["o'clock","o-klók","en punto"]],
 g:[
  {h:"La hora", b:"<b>What time is it?</b> = ¿qué hora es?<br>Formas de decir la hora:<br>· <b>It's three o'clock</b> = son las tres en punto<br>· <b>half past three</b> = tres y media<br>· <b>quarter past three</b> = tres y cuarto<br>· <b>quarter to four</b> = cuarto para las cuatro<br>· Lo más fácil, decir los números: <b>three thirty</b>, <b>four fifteen</b><br>Se usa el reloj de 12 horas: <b>am</b> es antes del mediodía y <b>pm</b> después.",
   ex:[["What time is it?","uat táim is it","¿Qué hora es?"],["It's half past five.","its jaf past fáiv","Son las cinco y media."],["The class is at 9 am.","de klas is at náin ei-ém","La clase es a las 9 de la mañana."]],
   q:[{q:"«quarter to four» =",o:["3:45","4:15","4:45"],a:0,why:"«to» = falta un cuarto para las 4."},{q:"«Son las tres en punto»:",o:["It's three o'clock","It's three hours","Is three o'clock"],a:0,why:"o'clock = en punto, y It's es obligatorio."}]},
  {h:"On, at, in con el tiempo", b:"<b>at</b> para horas: at 5 o'clock. <b>on</b> para días: on Monday, on Friday. <b>in</b> para partes del día, meses y años: in the morning, in July, in 2026. Excepción: <b>at night</b>. Los días van siempre con mayúscula.",
   tb:[["at","on","in"],["at 7 pm","on Saturday","in the afternoon"],["at night","on July 4th","in May"]],
   ex:[["See you on Monday.","sii iu on mán-dei","Nos vemos el lunes."],["I work in the morning.","ái uork in de mór-ning","Trabajo en la mañana."]],
   q:[{q:"«el sábado»:",o:["on Saturday","in Saturday","at Saturday"],a:0,why:"Días → on."},{q:"«a las 8»:",o:["at 8","on 8","in 8"],a:0,why:"Horas → at."}]}
 ],
 d:{set:"Emma invita a Ana al museo.", l:[
  ["Emma","What are you doing tomorrow?","uat ar iu dú-ing tu-mó-rou","¿Qué vas a hacer mañana?"],
  ["Ana","Nothing. Tomorrow is Saturday.","nó-thing. tu-mó-rou is sá-ter-dei","Nada. Mañana es sábado."],
  ["Emma","Let's go to the museum!","lets góu tu de miu-zíi-um","¡Vamos al museo!"],
  ["Ana","Great! What time?","gréit. uat táim","¡Genial! ¿A qué hora?"],
  ["Emma","At ten in the morning.","at ten in de mór-ning","A las diez de la mañana."],
  ["Ana","Perfect, see you tomorrow!","pér-fekt, sii iu tu-mó-rou","Perfecto, ¡nos vemos mañana!"]]},
 s:[["What time is it","uat táim is it","¿Qué hora es?"],["It is half past three","it is jaf past thrii","Son las tres y media."],["Today is Friday","tu-déi is frái-dei","Hoy es viernes."],["See you on Monday","sii iu on mán-dei","Nos vemos el lunes."],["I work in the morning","ái uork in de mór-ning","Trabajo en la mañana.",["In the morning I work"]],["See you tomorrow","sii iu tu-mó-rou","Nos vemos mañana."]],
 c:"En Estados Unidos los calendarios empiezan la semana en domingo y las fechas se escriben mes/día/año: 7/4 es 4 de julio. En Reino Unido se escribe día/mes como en español."},

{t:"Mi día: verbos en presente", goal:"Hablar de tu rutina con el presente simple, usar do / does y decir lo que haces ahora.",
 v:[["go","góu","ir"],["come","kam","venir"],["eat","iit","comer"],["drink","drink","beber"],["work","uork","trabajar"],["study","stá-di","estudiar"],["speak","spiik","hablar (un idioma)"],["like","láik","gustar"],["live","liv","vivir"],["home","jóum","casa, hogar"],["English","ín-glish","inglés"],["every day","é-vri déi","todos los días"]],
 g:[
  {h:"Presente simple: la -s de he / she", b:"Para rutinas y hechos el verbo no cambia, excepto con <b>he / she / it</b>, que añade <b>-s</b>: I work → she work<b>s</b>, I study → he stud<b>ies</b>, I go → she go<b>es</b>. Preguntas y negaciones con <b>do / does</b>: <b>Do you speak English?</b> · <b>She doesn't eat meat.</b> Con does, el verbo pierde la -s.",
   tb:[["","afirmativo","negativo","pregunta"],["I / you / we / they","work","don't work","Do you work?"],["he / she / it","works","doesn't work","Does she work?"]],
   ex:[["I live in Mexico City.","ái liv in mék-si-kou sí-ti","Vivo en la Ciudad de México."],["She works every day.","shi uorks é-vri déi","Ella trabaja todos los días."],["Do you like coffee?","du iu láik kó-fi","¿Te gusta el café?"]],
   q:[{q:"«Él estudia inglés»:",o:["He studies English","He study English","He studys English"],a:0,why:"study → studies."},{q:"«¿Ella habla español?»",o:["Does she speak Spanish?","Does she speaks Spanish?","Do she speak Spanish?"],a:0,why:"Does + verbo sin -s."}]},
  {h:"Lo que haces ahora: presente continuo", b:"Para algo que pasa en este momento se usa <b>to be + -ing</b>: <b>I'm studying</b> = estoy estudiando. <b>What are you doing?</b> = ¿qué haces ahora? Compara:<br>· <b>I work every day</b> = rutina<br>· <b>I'm working now</b> = en este momento",
   ex:[["What are you doing?","uat ar iu dú-ing","¿Qué estás haciendo?"],["I'm studying English.","áim stá-di-ing ín-glish","Estoy estudiando inglés."]],
   q:[{q:"«Estoy comiendo»:",o:["I'm eating","I eating","I eat now"],a:0,why:"to be + -ing."},{q:"Rutina: «Bebo café todos los días»:",o:["I drink coffee every day","I'm drinking coffee every day","I drinks coffee every day"],a:0,why:"Rutina → presente simple."}]}
 ],
 d:{set:"Mike le escribe a Ana.", l:[
  ["Mike","What are you doing?","uat ar iu dú-ing","¿Qué estás haciendo?"],
  ["Ana","I'm studying English.","áim stá-di-ing ín-glish","Estoy estudiando inglés."],
  ["Mike","Cool! Do you study every day?","kuul. du iu stá-di é-vri déi","¡Qué bien! ¿Estudias todos los días?"],
  ["Ana","Yes, I study in the morning and I work in the afternoon.","ies, ái stá-di in de mór-ning and ái uork in di af-ter-núun","Sí, estudio en la mañana y trabajo en la tarde."],
  ["Mike","Do you like English?","du iu láik ín-glish","¿Te gusta el inglés?"],
  ["Ana","I love it!","ái lav it","¡Me encanta!"]]},
 s:[["I study English every day","ái stá-di ín-glish é-vri déi","Estudio inglés todos los días.",["Every day I study English"]],["She works in a bank","shi uorks in a benk","Ella trabaja en un banco."],["Do you like coffee","du iu láik kó-fi","¿Te gusta el café?"],["He doesn't eat meat","ji dá-sent iit miit","Él no come carne."],["What are you doing","uat ar iu dú-ing","¿Qué estás haciendo?"],["I live in Mexico","ái liv in mék-si-kou","Vivo en México."]],
 c:"Cuidado con los falsos amigos: «actually» es en realidad (no «actualmente»), «embarrassed» es avergonzado (no embarazada, que es «pregnant»), «library» es biblioteca y «carpet» es alfombra."}
],
script:{title:"Sonidos difíciles", intro:["El inglés no se lee como se escribe: la misma letra puede sonar de varias formas.","Estos son los ocho contrastes que más cuestan a hispanohablantes. Toca cada tarjeta para oír el ejemplo."],
 items:[["th","lengua entre dientes, sin voz","think · three","think, three"],["th","lengua entre dientes, con voz","this · mother","this, mother"],["i / ee","corta frente a larga","ship · sheep","ship, sheep"],["v / b","labio-diente frente a labios","very · berry","very, berry"],["h","aspirada, nunca muda","house · hello","house, hello"],["ə","vocal neutra «schwa»","about · banana","about, banana"],["-ed","t, d o id según el verbo","walked · played · wanted","walked, played, wanted"],["w","«u» rápida","water · window","water, window"]],
 extra:{h:"Reglas de lectura que sí funcionan",b:"Aunque el inglés tiene muchas excepciones, estos patrones aciertan la mayoría de las veces.",tb:[["patrón","sonido","ejemplos"],["vocal + consonante + e final","la vocal «dice su nombre»","cake, time, home, cute"],["ee / ea","i larga","see, meat, tea"],["oo","u larga","food, moon, school"],["-tion","shon","station, nation"],["igh","ai","night, right, light"],["k / w muda al inicio","no suena","know, write, knife"]]}}
};

HARF.zh = {
name:"Chino", nat:"中文", tts:"zh-CN", cls:"zh", typing:true, keys:[],
units:[
{t:"Saludos y presentarte", goal:"Saludar, decir tu nombre, preguntar el de otra persona y usar 是 y 很.",
 v:[["你好","nǐ hǎo","Hola (de tú)","Dos terceros tonos seguidos: el primero se dice en segundo tono, «ní hǎo»."],["您好","nín hǎo","Hola (formal, de usted)"],["早上好","zǎoshang hǎo","Buenos días"],["谢谢","xièxie","Gracias","x suena entre «s» y «sh», con la lengua abajo."],["不客气","bú kèqi","De nada"],["对不起","duìbuqǐ","Perdón / Lo siento"],["我","wǒ","yo"],["你","nǐ","tú"],["他 / 她","tā","él / ella","Se pronuncian igual; solo cambia el carácter."],["叫","jiào","llamarse"],["名字","míngzi","nombre"],["认识你很高兴","rènshi nǐ hěn gāoxìng","Mucho gusto"]],
 g:[
  {h:"«Me llamo…»: 我叫…", b:"<b>我叫安娜</b> (wǒ jiào Ānnà) = me llamo Ana. Para preguntar: <b>你叫什么名字？</b> (nǐ jiào shénme míngzi) = «tú te llamas qué nombre». En chino la palabra interrogativa (<b>什么</b> shénme = qué) va <b>en el mismo lugar que la respuesta</b>, no al principio. Pregunta y respuesta tienen el mismo orden.",
   tb:[["pregunta","respuesta"],["你叫什么名字？","我叫安娜。"],["nǐ jiào shénme míngzi?","wǒ jiào Ānnà."]],
   ex:[["我叫卡洛斯。","wǒ jiào Kǎluòsī.","Me llamo Carlos."],["你叫什么名字？","nǐ jiào shénme míngzi?","¿Cómo te llamas?"]],
   q:[{q:"«Me llamo Ana»:",o:["我叫安娜","叫我安娜","我安娜叫"],a:0,why:"Sujeto + verbo + nombre."},{q:"«¿Cómo te llamas?»",o:["你叫什么名字？","什么你叫名字？","什么名字你叫？"],a:0,why:"什么 va donde iría la respuesta."}]},
  {h:"Sin conjugación: 是 y 很", b:"Los verbos no cambian nunca: 我是, 你是, 她是 (soy, eres, es). <b>是</b> shì une sustantivos: <b>我是学生</b> = soy estudiante. Con adjetivos <b>no se usa 是</b> sino <b>很</b> hěn: <b>我很好</b> = estoy bien, <b>她很高</b> = ella es alta. Aquí 很 casi no significa «muy»: solo une el sujeto con el adjetivo.",
   tb:[["pronombre","pinyin","significado"],["我 / 我们","wǒ / wǒmen","yo / nosotros"],["你 / 你们","nǐ / nǐmen","tú / ustedes"],["他 · 她 / 他们","tā / tāmen","él · ella / ellos"]],
   ex:[["我是学生。","wǒ shì xuésheng.","Soy estudiante."],["她是老师。","tā shì lǎoshī.","Ella es maestra."],["我很好。","wǒ hěn hǎo.","Estoy bien."]],
   q:[{q:"«Ella es maestra» (老师):",o:["她是老师","她很老师","她是很老师"],a:0,why:"Sustantivo → 是."},{q:"«Estoy bien»:",o:["我很好","我是好","好我很"],a:0,why:"Adjetivo → 很, no 是."}]}
 ],
 d:{set:"Ana conoce a Wang Ming en la universidad.", l:[
  ["Wang Ming","你好！","nǐ hǎo!","¡Hola!"],
  ["Ana","你好！我叫安娜。你叫什么名字？","nǐ hǎo! wǒ jiào Ānnà. nǐ jiào shénme míngzi?","¡Hola! Me llamo Ana. ¿Cómo te llamas?"],
  ["Wang Ming","我叫王明。认识你很高兴。","wǒ jiào Wáng Míng. rènshi nǐ hěn gāoxìng.","Me llamo Wang Ming. Mucho gusto."],
  ["Ana","我也很高兴。你是学生吗？","wǒ yě hěn gāoxìng. nǐ shì xuésheng ma?","Igualmente. ¿Eres estudiante?"],
  ["Wang Ming","不是，我是老师。你呢？","bú shì, wǒ shì lǎoshī. nǐ ne?","No, soy maestro. ¿Y tú?"],
  ["Ana","我是学生。","wǒ shì xuésheng.","Yo soy estudiante."]]},
 s:[["我 叫 安娜","wǒ jiào Ānnà","Me llamo Ana."],["你 叫 什么 名字","nǐ jiào shénme míngzi","¿Cómo te llamas?"],["我 是 学生","wǒ shì xuésheng","Soy estudiante."],["她 是 老师","tā shì lǎoshī","Ella es maestra."],["我 很 好","wǒ hěn hǎo","Estoy bien."],["认识 你 很 高兴","rènshi nǐ hěn gāoxìng","Mucho gusto."]],
 c:"En chino el apellido va primero: en 王明, Wáng es el apellido y Míng el nombre. A un maestro se le llama por apellido + título: 王老师 (Wáng lǎoshī, «maestro Wang»). Usar solo el nombre de pila es muy íntimo."},

{t:"¿De dónde eres?", goal:"Decir tu nacionalidad, hacer preguntas de sí/no con 吗, negar con 不 y usar 也 y 呢.",
 v:[["中国","Zhōngguó","China","Literalmente «país del centro»."],["墨西哥","Mòxīgē","México"],["西班牙","Xībānyá","España"],["人","rén","persona"],["哪国人","nǎ guó rén","¿de qué país?"],["吗","ma","partícula de pregunta sí/no"],["不","bù","no"],["也","yě","también"],["呢","ne","¿y…? (devuelve la pregunta)"],["北京","Běijīng","Pekín"],["城市","chéngshì","ciudad"],["漂亮","piàoliang","bonito/a"]],
 g:[
  {h:"Nacionalidad = país + 人 y preguntas con 吗", b:"La nacionalidad se forma con país + <b>人</b> rén (persona): 中国人 = chino, 墨西哥人 = mexicano. <b>你是哪国人？</b> = ¿de qué país eres? Para cualquier pregunta de sí/no basta con añadir <b>吗</b> ma al final de una afirmación: 你是中国人 → <b>你是中国人吗？</b>",
   tb:[["afirmación","pregunta con 吗"],["你是中国人。","你是中国人吗？"],["她是老师。","她是老师吗？"],["北京很漂亮。","北京漂亮吗？"]],
   ex:[["我是墨西哥人。","wǒ shì Mòxīgē rén.","Soy mexicano/a."],["你是西班牙人吗？","nǐ shì Xībānyá rén ma?","¿Eres español?"]],
   q:[{q:"«Soy mexicano»:",o:["我是墨西哥人","我是墨西哥","墨西哥人是我"],a:0,why:"País + 人."},{q:"«¿Eres chino?»",o:["你是中国人吗？","吗你是中国人？","你吗是中国人？"],a:0,why:"吗 va al final."}]},
  {h:"Negar con 不, «también» con 也 y «¿y tú?» con 呢", b:"<b>不</b> bù va justo antes del verbo: <b>我不是中国人</b>. Ante un 4.º tono, 不 cambia a 2.º tono: <b>不是</b> bú shì. <b>也</b> yě (también) va antes del verbo, nunca al final: <b>我也是学生</b>. <b>呢</b> ne devuelve la pregunta: <b>你呢？</b> = ¿y tú?",
   ex:[["我不是学生。","wǒ bú shì xuésheng.","No soy estudiante."],["我也是墨西哥人。","wǒ yě shì Mòxīgē rén.","Yo también soy mexicano."],["我很好，你呢？","wǒ hěn hǎo, nǐ ne?","Estoy bien, ¿y tú?"]],
   q:[{q:"«No soy chino»:",o:["我不是中国人","我是不中国人","不我是中国人"],a:0,why:"不 va antes del verbo."},{q:"«Yo también soy mexicano»:",o:["我也是墨西哥人","也我是墨西哥人","我是也墨西哥人"],a:0,why:"也 va antes del verbo."}]}
 ],
 d:{set:"Carlos toma un taxi en Pekín.", l:[
  ["Taxista","你是哪国人？","nǐ shì nǎ guó rén?","¿De qué país eres?"],
  ["Carlos","我是墨西哥人。你呢？","wǒ shì Mòxīgē rén. nǐ ne?","Soy mexicano. ¿Y tú?"],
  ["Taxista","我是北京人。","wǒ shì Běijīng rén.","Soy de Pekín."],
  ["Carlos","北京很漂亮！","Běijīng hěn piàoliang!","¡Pekín es muy bonito!"],
  ["Taxista","谢谢！你会说中文吗？","xièxie! nǐ huì shuō Zhōngwén ma?","¡Gracias! ¿Sabes hablar chino?"],
  ["Carlos","会一点儿。","huì yìdiǎnr.","Un poquito."]]},
 s:[["我 是 墨西哥 人","wǒ shì Mòxīgē rén","Soy mexicano."],["你 是 哪 国 人","nǐ shì nǎ guó rén","¿De qué país eres?"],["你 是 中国 人 吗","nǐ shì Zhōngguó rén ma","¿Eres chino?"],["我 不 是 学生","wǒ bú shì xuésheng","No soy estudiante."],["我 也 是 老师","wǒ yě shì lǎoshī","Yo también soy maestro."],["北京 很 漂亮","Běijīng hěn piàoliang","Pekín es muy bonito."]],
 c:"Si dices dos palabras en chino, es muy probable que te digan «你中文很好！» (¡hablas muy bien chino!). La respuesta modesta tradicional es «哪里哪里» (nǎli nǎli, «¿dónde, dónde?»), que equivale a «no es para tanto»."},

{t:"Números, precios y edad", goal:"Contar hasta 100, usar clasificadores, preguntar precios y decir tu edad.",
 v:[["一","yī","uno · 1"],["二","èr","dos · 2"],["三","sān","tres · 3"],["四","sì","cuatro · 4"],["五","wǔ","cinco · 5"],["六","liù","seis · 6"],["七","qī","siete · 7"],["八","bā","ocho · 8"],["九","jiǔ","nueve · 9"],["十","shí","diez · 10"],["百","bǎi","cien"],["块","kuài","yuan (coloquial)","Escrito y formal: 元 yuán."]],
 g:[
  {h:"Números totalmente regulares", b:"Se construyen como una suma lógica: <b>十一</b> = 10+1 = 11, <b>二十</b> = 2×10 = 20, <b>二十五</b> = 25, <b>一百</b> = 100. Para «dos» delante de un clasificador se usa <b>两</b> liǎng, no 二: <b>两个人</b> (dos personas).",
   tb:[["11","20","38","99","100"],["十一 shíyī","二十 èrshí","三十八 sānshíbā","九十九 jiǔshíjiǔ","一百 yìbǎi"]],
   ex:[["三十八","sānshíbā","38"],["两个人","liǎng ge rén","dos personas"]],
   q:[{q:"38 =",o:["三十八","八十三","三八十"],a:0,why:"3 × 10 + 8."},{q:"«dos personas»:",o:["两个人","二个人","两人个"],a:0,why:"Delante de clasificador: 两."}]},
  {h:"Clasificadores, precio y edad", b:"Entre el número y el sustantivo siempre va un <b>clasificador</b>: <b>一个人</b> (una persona), <b>三杯茶</b> (tres tazas de té), <b>两本书</b> (dos libros). <b>个</b> gè es el comodín cuando no sabes cuál usar.<br>Precio: <b>多少钱？</b> duōshao qián = ¿cuánto cuesta?<br>Edad: <b>你多大？</b> (a adultos) o <b>你几岁？</b> (a niños). Respuesta: <b>我三十岁</b>, sin verbo.",
   tb:[["clasificador","se usa con","ejemplo"],["个 gè","personas y casi todo","一个人"],["杯 bēi","tazas, vasos","两杯咖啡"],["本 běn","libros","三本书"],["张 zhāng","cosas planas","一张票 (un boleto)"]],
   ex:[["这个多少钱？","zhège duōshao qián?","¿Cuánto cuesta esto?"],["我三十岁。","wǒ sānshí suì.","Tengo treinta años."]],
   q:[{q:"«¿Cuánto cuesta?»",o:["多少钱？","几岁？","哪国人？"],a:0,why:"钱 = dinero."},{q:"«Tengo 30 años»:",o:["我三十岁","我有三十岁","我是三十年"],a:0,why:"No hace falta verbo: «yo 30 años»."}]}
 ],
 d:{set:"Ana regatea en un mercado de Shanghái.", l:[
  ["Ana","这个多少钱？","zhège duōshao qián?","¿Cuánto cuesta esto?"],
  ["Vendedor","一百块。","yìbǎi kuài.","Cien yuanes."],
  ["Ana","太贵了！五十块，可以吗？","tài guì le! wǔshí kuài, kěyǐ ma?","¡Muy caro! Cincuenta, ¿se puede?"],
  ["Vendedor","八十块。","bāshí kuài.","Ochenta."],
  ["Ana","六十块吧。","liùshí kuài ba.","Mejor sesenta."],
  ["Vendedor","好，六十块。","hǎo, liùshí kuài.","Está bien, sesenta."]]},
 s:[["这 个 多少 钱","zhège duōshao qián","¿Cuánto cuesta esto?"],["一百 块","yìbǎi kuài","Cien yuanes."],["太 贵 了","tài guì le","¡Demasiado caro!"],["我 三十 岁","wǒ sānshí suì","Tengo treinta años."],["两 杯 茶","liǎng bēi chá","Dos tazas de té."],["我 要 三 个","wǒ yào sān ge","Quiero tres."]],
 c:"El 4 (四 sì) suena parecido a 死 sǐ (muerte), así que muchos edificios se saltan el piso 4. El 8 (八 bā) es de buena suerte porque recuerda a 发 fā (prosperar). En China casi todo se paga con el celular, mediante WeChat Pay o Alipay."},

{t:"Familia y posesivos", goal:"Presentar a tu familia, usar 的 para posesión y decir lo que tienes con 有 / 没有.",
 v:[["妈妈","māma","mamá"],["爸爸","bàba","papá"],["哥哥","gēge","hermano mayor"],["弟弟","dìdi","hermano menor"],["姐姐","jiějie","hermana mayor"],["妹妹","mèimei","hermana menor"],["儿子","érzi","hijo"],["女儿","nǚ'ér","hija","ü: di «i» con labios de «u»."],["孩子","háizi","niño / hijos (en general)"],["家","jiā","familia / casa","Es un cerdo (豕) bajo un techo (宀)."],["有","yǒu","tener / haber"],["没有","méiyǒu","no tener / no haber"]],
 g:[
  {h:"Posesión con 的", b:"<b>的</b> de marca posesión, como el «'s» del inglés: <b>我的书</b> = mi libro, <b>安娜的哥哥</b> = el hermano mayor de Ana. Con familia y personas cercanas se suele omitir: <b>我妈妈</b> = mi mamá, <b>我朋友</b> = mi amigo.",
   ex:[["这是我妈妈。","zhè shì wǒ māma.","Esta es mi mamá."],["她是我的朋友。","tā shì wǒ de péngyou.","Ella es mi amiga."],["王明的女儿","Wáng Míng de nǚ'ér","la hija de Wang Ming"]],
   q:[{q:"«el libro de Ana» (书 shū):",o:["安娜的书","书的安娜","安娜书的"],a:0,why:"Poseedor + 的 + cosa."},{q:"«mi papá» (forma natural):",o:["我爸爸","爸爸我","的我爸爸"],a:0,why:"Con familia se omite 的."}]},
  {h:"Tener: 有 y 没有", b:"<b>有</b> yǒu = tener / haber: <b>我有一个哥哥</b> = tengo un hermano mayor. Su negación es siempre <b>没有</b> méiyǒu, <b>nunca 不有</b>. Para contar la familia se usa el clasificador <b>口</b> kǒu (boca): <b>你家有几口人？</b> = ¿cuántas personas hay en tu familia?",
   ex:[["你有兄弟姐妹吗？","nǐ yǒu xiōngdì jiěmèi ma?","¿Tienes hermanos?"],["我没有孩子。","wǒ méiyǒu háizi.","No tengo hijos."],["我家有四口人。","wǒ jiā yǒu sì kǒu rén.","En mi familia somos cuatro."]],
   q:[{q:"«No tengo hijos»:",o:["我没有孩子","我不有孩子","我有没孩子"],a:0,why:"有 se niega con 没."},{q:"«Tengo dos hermanas menores»:",o:["我有两个妹妹","我有二个妹妹","我两个有妹妹"],a:0,why:"两 + 个 + sustantivo."}]}
 ],
 d:{set:"Carlos le enseña fotos a Wang Ming.", l:[
  ["Wang Ming","这是谁？","zhè shì shéi?","¿Quién es?"],
  ["Carlos","这是我爸爸，这是我妈妈。","zhè shì wǒ bàba, zhè shì wǒ māma.","Este es mi papá y esta es mi mamá."],
  ["Wang Ming","你有兄弟姐妹吗？","nǐ yǒu xiōngdì jiěmèi ma?","¿Tienes hermanos?"],
  ["Carlos","有，我有一个妹妹。","yǒu, wǒ yǒu yí ge mèimei.","Sí, tengo una hermana menor."],
  ["Wang Ming","她叫什么名字？","tā jiào shénme míngzi?","¿Cómo se llama?"],
  ["Carlos","她叫索菲亚。","tā jiào Suǒfēiyà.","Se llama Sofía."]]},
 s:[["这 是 我 妈妈","zhè shì wǒ māma","Esta es mi mamá."],["你 有 哥哥 吗","nǐ yǒu gēge ma","¿Tienes un hermano mayor?"],["我 有 两 个 妹妹","wǒ yǒu liǎng ge mèimei","Tengo dos hermanas menores."],["我 没有 孩子","wǒ méiyǒu háizi","No tengo hijos."],["我 家 有 四 口 人","wǒ jiā yǒu sì kǒu rén","En mi familia somos cuatro."],["她 是 我 的 朋友","tā shì wǒ de péngyou","Ella es mi amiga."]],
 c:"El chino distingue la edad de los hermanos y también si un pariente es por parte de padre o de madre. El abuelo paterno es 爷爷 (yéye) y el materno es 外公 (wàigōng); 外 significa «de fuera», porque tradicionalmente la familia de la madre era la «externa»."},

{t:"En el restaurante", goal:"Pedir comida y bebida, rechazar algo, opinar sobre la comida y pedir la cuenta.",
 v:[["水","shuǐ","agua"],["米饭","mǐfàn","arroz cocido"],["茶","chá","té"],["咖啡","kāfēi","café"],["肉","ròu","carne","La r es una «r» suave con la lengua hacia atrás, sin vibrar."],["鸡肉","jīròu","pollo"],["鱼","yú","pescado"],["面条","miàntiáo","fideos"],["菜","cài","plato / verdura"],["好吃","hǎochī","rico (de comer)"],["要","yào","querer, pedir"],["买单","mǎidān","la cuenta (pagar)"]],
 g:[
  {h:"Pedir con 要 y 请给我", b:"<b>我要…</b> wǒ yào = quiero… Es lo normal al pedir, no suena brusco. Más suave: <b>请给我…</b> (qǐng gěi wǒ, «por favor, deme…»). Para rechazar: <b>不要</b> bú yào. Recuerda el clasificador: <b>一杯咖啡</b> (una taza de café), <b>一碗面条</b> (un tazón de fideos).",
   ex:[["我要一杯咖啡。","wǒ yào yì bēi kāfēi.","Quiero un café."],["请给我米饭。","qǐng gěi wǒ mǐfàn.","Por favor, deme arroz."],["我不要肉。","wǒ bú yào ròu.","No quiero carne."]],
   q:[{q:"«Quiero un té»:",o:["我要一杯茶","我一杯要茶","要我一杯茶"],a:0,why:"Sujeto + 要 + número + clasificador + cosa."},{q:"«No quiero pescado»:",o:["我不要鱼","我没要鱼","我要不鱼"],a:0,why:"不 antes de 要."}]},
  {h:"Opinar: 很, 太…了 y 不要辣", b:"<b>很好吃</b> = muy rico. <b>太…了</b> tài… le = demasiado…: <b>太辣了</b> (¡demasiado picante!), <b>太贵了</b> (¡demasiado caro!). Muy útil al pedir: <b>不要辣</b> bú yào là = sin picante. Para llamar al mesero: <b>服务员！</b> fúwùyuán.",
   ex:[["这个菜很好吃。","zhège cài hěn hǎochī.","Este plato está muy rico."],["太辣了！","tài là le!","¡Está demasiado picante!"]],
   q:[{q:"«¡Demasiado caro!»",o:["太贵了！","很贵了！","贵太了！"],a:0,why:"太 + adjetivo + 了."},{q:"«Sin picante»:",o:["不要辣","没辣","辣不要"],a:0,why:"不要 = no quiero."}]}
 ],
 d:{set:"Ana come fideos en Xi'an.", l:[
  ["Mesero","欢迎光临！您吃什么？","huānyíng guānglín! nín chī shénme?","¡Bienvenida! ¿Qué va a comer?"],
  ["Ana","我要一碗牛肉面。","wǒ yào yì wǎn niúròu miàn.","Quiero un tazón de fideos con res."],
  ["Mesero","要辣的吗？","yào là de ma?","¿Lo quiere picante?"],
  ["Ana","不要辣，谢谢。","bú yào là, xièxie.","Sin picante, gracias."],
  ["Mesero","喝什么？","hē shénme?","¿Qué va a tomar?"],
  ["Ana","一杯茶。……很好吃！服务员，买单！","yì bēi chá. …… hěn hǎochī! fúwùyuán, mǎidān!","Un té. … ¡Muy rico! ¡Mesero, la cuenta!"]]},
 s:[["我 要 一 杯 咖啡","wǒ yào yì bēi kāfēi","Quiero un café."],["请 给 我 米饭","qǐng gěi wǒ mǐfàn","Por favor, deme arroz."],["我 不 要 肉","wǒ bú yào ròu","No quiero carne."],["这 个 菜 很 好吃","zhège cài hěn hǎochī","Este plato está muy rico."],["太 辣 了","tài là le","¡Demasiado picante!"],["服务员 买单","fúwùyuán mǎidān","¡Mesero, la cuenta!"]],
 c:"En China los platos se comparten en el centro de la mesa y llamar al mesero en voz alta es lo normal. No se deja propina. Nunca claves los palillos de pie en el arroz: recuerda al incienso de los funerales."},

{t:"La ciudad: ¿dónde está?", goal:"Preguntar dónde está algo con 在, entender direcciones y preguntar distancias.",
 v:[["酒店","jiǔdiàn","hotel"],["车站","chēzhàn","estación"],["机场","jīchǎng","aeropuerto"],["博物馆","bówùguǎn","museo"],["银行","yínháng","banco"],["洗手间","xǐshǒujiān","baño","Literalmente «cuarto de lavarse las manos»."],["左边","zuǒbian","izquierda"],["右边","yòubian","derecha"],["前面","qiánmiàn","adelante"],["远","yuǎn","lejos"],["近","jìn","cerca"],["在","zài","estar en"]],
 g:[
  {h:"¿Dónde está? con 在", b:"El orden es: lo que buscas + <b>在</b> zài + lugar. <b>酒店在哪儿？</b> (jiǔdiàn zài nǎr) = ¿dónde está el hotel? Respuesta: <b>酒店在左边</b> = el hotel está a la izquierda. Para empezar con cortesía: <b>请问</b> qǐngwèn (disculpe, una pregunta).",
   ex:[["请问，洗手间在哪儿？","qǐngwèn, xǐshǒujiān zài nǎr?","Disculpe, ¿dónde está el baño?"],["银行在右边。","yínháng zài yòubian.","El banco está a la derecha."]],
   q:[{q:"«¿Dónde está el museo?»",o:["博物馆在哪儿？","在哪儿博物馆？","哪儿博物馆在？"],a:0,why:"Cosa + 在 + 哪儿."},{q:"«El baño está a la izquierda»:",o:["洗手间在左边","洗手间是左边","左边在洗手间"],a:0,why:"Ubicación con 在, no con 是."}]},
  {h:"Direcciones y distancia", b:"Indicaciones útiles:<br>· <b>一直走</b> yìzhí zǒu = siga recto<br>· <b>往左拐</b> wǎng zuǒ guǎi = gire a la izquierda<br>· <b>往右拐</b> wǎng yòu guǎi = gire a la derecha<br>Distancia con <b>离</b> lí (distancia desde): <b>机场离这儿远吗？</b> = ¿el aeropuerto está lejos de aquí? Respuesta: <b>很远</b> / <b>不远</b>.",
   ex:[["一直走，然后往右拐。","yìzhí zǒu, ránhòu wǎng yòu guǎi.","Siga recto y luego gire a la derecha."],["车站离这儿很近。","chēzhàn lí zhèr hěn jìn.","La estación está muy cerca de aquí."]],
   q:[{q:"«Gire a la derecha»:",o:["往右拐","往左拐","一直走"],a:0,why:"右 = derecha."},{q:"«¿Está lejos de aquí?»",o:["离这儿远吗？","这儿远离吗？","远离这儿吗？"],a:0,why:"离 + lugar + adjetivo."}]}
 ],
 d:{set:"Carlos busca el museo en Pekín.", l:[
  ["Carlos","请问，博物馆在哪儿？","qǐngwèn, bówùguǎn zài nǎr?","Disculpe, ¿dónde está el museo?"],
  ["Señora","一直走，然后往左拐。","yìzhí zǒu, ránhòu wǎng zuǒ guǎi.","Siga recto y luego gire a la izquierda."],
  ["Carlos","远吗？","yuǎn ma?","¿Está lejos?"],
  ["Señora","不远，很近。走五分钟。","bù yuǎn, hěn jìn. zǒu wǔ fēnzhōng.","No, está muy cerca. Cinco minutos caminando."],
  ["Carlos","谢谢您！","xièxie nín!","¡Muchas gracias!"],
  ["Señora","不客气。","bú kèqi.","De nada."]]},
 s:[["酒店 在 哪儿","jiǔdiàn zài nǎr","¿Dónde está el hotel?"],["银行 在 左边","yínháng zài zuǒbian","El banco está a la izquierda."],["洗手间 在 右边","xǐshǒujiān zài yòubian","El baño está a la derecha."],["机场 很 远","jīchǎng hěn yuǎn","El aeropuerto está muy lejos."],["一直 走","yìzhí zǒu","Siga recto."],["车站 离 这儿 远 吗","chēzhàn lí zhèr yuǎn ma","¿La estación está lejos de aquí?"]],
 c:"Las direcciones en China van de lo grande a lo pequeño: país, provincia, ciudad, calle, número y nombre. Es el orden inverso al de México. 在哪儿 (zài nǎr) es la forma del norte; en el sur oirás 在哪里 (zài nǎlǐ)."},

{t:"La hora y los días", goal:"Preguntar y decir la hora, nombrar los días y poner el tiempo en el lugar correcto de la frase.",
 v:[["今天","jīntiān","hoy"],["明天","míngtiān","mañana (día)"],["昨天","zuótiān","ayer"],["上午","shàngwǔ","mañana (antes del mediodía)"],["下午","xiàwǔ","tarde"],["晚上","wǎnshang","noche"],["点","diǎn","hora (en punto)"],["半","bàn","media"],["星期","xīngqī","semana"],["星期一","xīngqīyī","lunes"],["星期五","xīngqīwǔ","viernes"],["星期天","xīngqītiān","domingo"]],
 g:[
  {h:"La hora", b:"<b>现在几点？</b> (xiànzài jǐ diǎn) = ¿qué hora es? Respuesta: <b>三点</b> = las tres, <b>三点半</b> = las tres y media, <b>三点一刻</b> = las tres y cuarto. Las dos son <b>两点</b>, no 二点. Para precisar se pone la parte del día antes: <b>下午三点</b> = las 3 de la tarde.",
   ex:[["现在几点？","xiànzài jǐ diǎn?","¿Qué hora es?"],["现在下午四点半。","xiànzài xiàwǔ sì diǎn bàn.","Son las cuatro y media de la tarde."]],
   q:[{q:"«las dos»:",o:["两点","二点","二时"],a:0,why:"Con 点 se usa 两."},{q:"«las tres y media»:",o:["三点半","半三点","三半点"],a:0,why:"Hora + 点 + 半."}]},
  {h:"Días de la semana y el orden del tiempo", b:"Los días son <b>星期</b> + número: 星期一 (lunes) … 星期六 (sábado). El domingo es <b>星期天</b> o 星期日. Regla clave: el tiempo va <b>antes del verbo</b>, nunca al final: <b>我明天去</b> = mañana voy (lit. «yo mañana voy»), <b>我八点上班</b> = entro a trabajar a las 8.",
   tb:[["lunes","martes","miércoles","jueves"],["星期一","星期二","星期三","星期四"],["viernes","sábado","domingo",""],["星期五","星期六","星期天","" ]],
   ex:[["今天星期五。","jīntiān xīngqīwǔ.","Hoy es viernes."],["我星期六去博物馆。","wǒ xīngqīliù qù bówùguǎn.","El sábado voy al museo."]],
   q:[{q:"«miércoles» =",o:["星期三","星期四","星期二"],a:0,why:"Día 3 de la semana."},{q:"«Mañana voy»:",o:["我明天去","我去明天","明天去我"],a:0,why:"El tiempo va antes del verbo."}]}
 ],
 d:{set:"Wang Ming y Ana hacen planes.", l:[
  ["Wang Ming","明天你做什么？","míngtiān nǐ zuò shénme?","¿Qué haces mañana?"],
  ["Ana","明天星期六，我去博物馆。","míngtiān xīngqīliù, wǒ qù bówùguǎn.","Mañana es sábado, voy al museo."],
  ["Wang Ming","几点去？","jǐ diǎn qù?","¿A qué hora vas?"],
  ["Ana","上午十点。你也去吗？","shàngwǔ shí diǎn. nǐ yě qù ma?","A las diez de la mañana. ¿Vienes tú también?"],
  ["Wang Ming","好啊！我们一起去。","hǎo a! wǒmen yìqǐ qù.","¡Va! Vamos juntos."],
  ["Ana","太好了，明天见！","tài hǎo le, míngtiān jiàn!","¡Genial, nos vemos mañana!"]]},
 s:[["现在 几 点","xiànzài jǐ diǎn","¿Qué hora es?"],["现在 三 点 半","xiànzài sān diǎn bàn","Son las tres y media."],["今天 星期五","jīntiān xīngqīwǔ","Hoy es viernes."],["明天 星期天","míngtiān xīngqītiān","Mañana es domingo."],["我 明天 去","wǒ míngtiān qù","Mañana voy.",["明天 我 去"]],["明天 见","míngtiān jiàn","Nos vemos mañana."]],
 c:"El Año Nuevo Chino (春节, Fiesta de la Primavera) sigue el calendario lunar y cae entre finales de enero y febrero. Es la migración humana más grande del mundo: cientos de millones de personas viajan para volver a casa con su familia."},

{t:"Mi día: verbos y orden de la frase", goal:"Describir tu rutina con el orden correcto de la frase, decir lo que haces ahora y hablar de gustos.",
 v:[["去","qù","ir"],["来","lái","venir"],["吃","chī","comer"],["喝","hē","beber"],["工作","gōngzuò","trabajar / trabajo"],["学习","xuéxí","estudiar"],["说","shuō","hablar, decir"],["喜欢","xǐhuan","gustar"],["住","zhù","vivir (residir)"],["中文","Zhōngwén","chino (idioma)"],["每天","měitiān","cada día"],["现在","xiànzài","ahora"]],
 g:[
  {h:"El orden fijo de la frase", b:"El chino no conjuga: todo depende del orden. La plantilla es: <b>sujeto + cuándo + dónde + verbo + objeto</b>. <b>我每天在家学习中文</b> = yo + cada día + en casa + estudio + chino. En español puedes mover las piezas; en chino no.",
   tb:[["sujeto","cuándo","dónde","verbo","objeto"],["我","每天","在家","学习","中文"],["她","晚上","在饭馆","吃","面条"]],
   ex:[["我每天学习中文。","wǒ měitiān xuéxí Zhōngwén.","Estudio chino cada día."],["她住在北京。","tā zhù zài Běijīng.","Ella vive en Pekín."]],
   q:[{q:"«Estudio chino en casa cada día»:",o:["我每天在家学习中文","我学习中文每天在家","我在家学习每天中文"],a:0,why:"Sujeto + tiempo + lugar + verbo + objeto."},{q:"«Ella trabaja en Shanghái»:",o:["她在上海工作","她工作在上海","在上海她工作"],a:0,why:"El lugar va antes del verbo."}]},
  {h:"Ahora mismo (在) y gustos (喜欢)", b:"Para algo que pasa ahora, pon <b>在</b> zài antes del verbo: <b>我在学习</b> = estoy estudiando. <b>你在做什么？</b> = ¿qué estás haciendo? Para gustos: <b>喜欢</b> + cosa o actividad: <b>我喜欢茶</b> (me gusta el té), <b>我喜欢喝茶</b> (me gusta tomar té). Negativo: <b>不喜欢</b>.",
   ex:[["你在做什么？","nǐ zài zuò shénme?","¿Qué estás haciendo?"],["我喜欢喝咖啡。","wǒ xǐhuan hē kāfēi.","Me gusta tomar café."],["他不喜欢吃肉。","tā bù xǐhuan chī ròu.","No le gusta comer carne."]],
   q:[{q:"«Estoy comiendo»:",o:["我在吃饭","我吃在饭","在我吃饭"],a:0,why:"在 + verbo."},{q:"«No me gusta el café»:",o:["我不喜欢咖啡","我没喜欢咖啡","我喜欢不咖啡"],a:0,why:"不 antes de 喜欢."}]}
 ],
 d:{set:"Wang Ming le escribe a Ana.", l:[
  ["Wang Ming","你在做什么？","nǐ zài zuò shénme?","¿Qué estás haciendo?"],
  ["Ana","我在学习中文。","wǒ zài xuéxí Zhōngwén.","Estoy estudiando chino."],
  ["Wang Ming","你每天学习吗？","nǐ měitiān xuéxí ma?","¿Estudias cada día?"],
  ["Ana","对，我每天早上学习一个小时。","duì, wǒ měitiān zǎoshang xuéxí yí ge xiǎoshí.","Sí, estudio una hora cada mañana."],
  ["Wang Ming","你喜欢中文吗？","nǐ xǐhuan Zhōngwén ma?","¿Te gusta el chino?"],
  ["Ana","很喜欢！中文很有意思。","hěn xǐhuan! Zhōngwén hěn yǒu yìsi.","¡Me encanta! El chino es muy interesante."]]},
 s:[["我 每天 学习 中文","wǒ měitiān xuéxí Zhōngwén","Estudio chino cada día.",["每天 我 学习 中文"]],["我 喜欢 喝 茶","wǒ xǐhuan hē chá","Me gusta tomar té."],["你 在 做 什么","nǐ zài zuò shénme","¿Qué estás haciendo?"],["她 住 在 北京","tā zhù zài Běijīng","Ella vive en Pekín."],["他 在 上海 工作","tā zài Shànghǎi gōngzuò","Él trabaja en Shanghái."],["你 会 说 中文 吗","nǐ huì shuō Zhōngwén ma","¿Sabes hablar chino?"]],
 c:"No necesitas 50,000 caracteres: con unos 3,500 cubres alrededor del 99 % de cualquier texto cotidiano. Y como muchos caracteres combinan un radical de significado con uno de sonido, cada carácter aprendido facilita el siguiente."}
],
script:{title:"Tonos, pinyin y radicales", intro:["Cada sílaba tiene un tono, y el tono cambia el significado. Toca cada tono para oír mā, má, mǎ, mà, ma.","Los radicales son las piezas que forman los caracteres: si reconoces 氵 (agua), ya sabes que 河 (río) y 海 (mar) tienen que ver con agua."],
 tones:[["妈","mā","tono 1 · alto y plano","M4 6 L40 6"],["麻","má","tono 2 · sube","M4 22 L40 4"],["马","mǎ","tono 3 · bajo; sube solo al final","M4 10 Q20 30 40 6"],["骂","mà","tono 4 · cae fuerte","M4 4 L40 22"],["吗","ma","neutro, corto","M20 14 L24 14"]],
 drill:[["八","bā"],["拔","bá"],["把","bǎ"],["爸","bà"],["汤","tāng"],["糖","táng"],["躺","tǎng"],["烫","tàng"],["衣","yī"],["姨","yí"],["椅","yǐ"],["意","yì"],["诗","shī"],["十","shí"],["使","shǐ"],["是","shì"]],
 items:[["人","rén","persona","人"],["口","kǒu","boca · 吃 comer","口"],["木","mù","árbol · 林 bosque","木"],["氵","shuǐ","agua · 河 río","水"],["火","huǒ","fuego","火"],["女","nǚ","mujer · 好 bueno","女"],["日","rì","sol, día · 明 brillante","日"],["心","xīn","corazón","心"]],
 extra:{h:"Las consonantes del pinyin que engañan",b:"El pinyin usa letras latinas, pero varias no suenan como en español.",tb:[["pinyin","suena parecido a","ejemplo"],["x","«s» con la lengua abajo, casi «sh»","谢谢 xièxie"],["q","«ch» con aire","七 qī"],["j","«ch» suave, sin aire","九 jiǔ"],["zh","«ch» con la lengua atrás","中 zhōng"],["c","«ts» con aire","菜 cài"],["z","«ds»","在 zài"],["r","«r» suave con la lengua hacia atrás, sin vibrar","人 rén"],["h","«j» suave","好 hǎo"]]}}
};

/* Unidades de lectura: van ANTES de las unidades de conversación */
HARF.ar.units.unshift(
{read:true,t:"Cómo se lee el árabe",goal:"Entender hacia dónde se lee, conocer las vocales cortas y leer tus primeras sílabas y palabras con 5 letras que solo cambian por sus puntos.",
 v:[["ب","bāʾ","suena «b»","Tiene un punto abajo. Es la base de varias letras: lo que cambia son los puntos."],["ت","tāʾ","suena «t»","Misma forma que ب, pero con dos puntos arriba."],["ث","thāʾ","suena como la «th» de «think»","Misma forma, con tres puntos arriba. La lengua va entre los dientes."],["ن","nūn","suena «n»","Un punto arriba. Sola o al final de palabra baja más que las demás."],["ي","yāʾ","suena «y» (o «ī» larga)","Dos puntos abajo. Sola o al final de palabra tiene cola."],["بَ","ba","se lee «ba»","La rayita encima de la letra (fatḥa) es una «a» corta."],["بِ","bi","se lee «bi»","La rayita debajo (kasra) es una «i» corta."],["بُ","bu","se lee «bu»","El ganchito encima (ḍamma) es una «u» corta."],["تَ","ta","se lee «ta»"],["نِ","ni","se lee «ni»"],["بِنْت","bint","niña / hija","Tu primera palabra: b + i + n + t. El circulito sobre la ن (sukūn) indica que va sin vocal."],["بَيْت","bayt","casa","b + a + y + t. La ي sin vocal después de «a» suena «ai»."]],
 g:[
  {h:"De derecha a izquierda, y las letras se unen",b:"El árabe se lee <b>de derecha a izquierda</b>: la primera letra de la palabra es la que está más a la derecha. Las letras van <b>unidas</b> como en la letra cursiva, por eso cada una cambia un poco de forma según vaya <b>sola</b>, al <b>inicio</b>, en <b>medio</b> o al <b>final</b>. La buena noticia: casi siempre la forma básica se reconoce. En بَيْت (casa) lees ب, luego ي y al final ت.",
   tb:[["sola","inicio","medio","final"],["ب","بـ","ـبـ","ـب"],["ت","تـ","ـتـ","ـت"],["ن","نـ","ـنـ","ـن"],["ي","يـ","ـيـ","ـي"]],
   ex:[["بِنْت","bint","niña"],["بَيْت","bayt","casa"],["نَبْت","nabt","brote, planta"]],
   q:[{q:"¿Hacia dónde se lee el árabe?",o:["De derecha a izquierda","De izquierda a derecha","De arriba hacia abajo"],a:0,why:"La primera letra de cada palabra es la que está más a la derecha."},{q:"ب, ت, ث, ن e ي se distinguen sobre todo por…",o:["Sus puntos","Su tamaño","Su color"],a:0,why:"Comparten casi la misma forma; el número y la posición de los puntos cambian el sonido."}]},
  {h:"Las vocales cortas: rayitas y ganchos",b:"El árabe escribe las consonantes. Las vocales cortas son <b>signos pequeños</b> encima o debajo de la letra:<br>· <b>fatḥa</b> ـَ = «a»<br>· <b>kasra</b> ـِ = «i»<br>· <b>ḍamma</b> ـُ = «u»<br>· <b>sukūn</b> ـْ = sin vocal<br>· <b>shadda</b> ـّ = la consonante se pronuncia doble<br>En libros para aprender y en el Corán siempre aparecen. En letreros y periódicos casi nunca: el lector las adivina por el contexto. En Harf siempre las verás hasta que tu ojo se acostumbre.",
   tb:[["signo","nombre","suena","ejemplo"],["بَ","fatḥa","a","ba"],["بِ","kasra","i","bi"],["بُ","ḍamma","u","bu"],["بْ","sukūn","sin vocal","b"],["بّ","shadda","doble","bb"]],
   ex:[["تَ تِ تُ","ta ti tu","la t con las tres vocales"],["نَ نِ نُ","na ni nu","la n con las tres vocales"]],
   q:[{q:"¿Cómo se lee بُ?",o:["bu","ba","bi"],a:0,why:"El ganchito encima (ḍamma) es una «u»."},{q:"¿Qué indica el circulito ـْ (sukūn)?",o:["Que la letra va sin vocal","Que suena «o»","Que la letra se repite"],a:0,why:"Por eso en بِنْت la ن se pronuncia sola: bint."}]}
 ],
 d:{set:"Práctica de lectura: intenta leer cada palabra antes de mirar la pronunciación. Luego escúchala.",l:[["Palabra 1","بِنْت","bint","niña"],["Palabra 2","بَيْت","bayt","casa"],["Palabra 3","تِبْن","tibn","paja"],["Palabra 4","نَبْت","nabt","brote"],["Palabra 5","بَنَتْ","banat","ella construyó"],["Palabra 6","ثَبَتَ","thabata","se mantuvo firme"]]},
 s:[["بَ بِ بُ","ba bi bu","ba · bi · bu"],["تَ تِ تُ","ta ti tu","ta · ti · tu"],["نُ نَ نِ","nu na ni","nu · na · ni"],["ثَ بِ تُ","tha bi tu","tha · bi · tu"],["يَ نِ بُ","ya ni bu","ya · ni · bu"],["بِنْت بَيْت","bint bayt","bint (niña) · bayt (casa)"]],
 c:"La caligrafía árabe es un arte mayor. Como la tradición islámica evita las imágenes en lo religioso, la escritura misma se convirtió en decoración: mezquitas, palacios y libros están cubiertos de letras. La Alhambra de Granada tiene versos escritos en sus muros."},

{read:true,t:"Letras que no se unen y vocales largas",goal:"Leer las 6 letras que nunca se unen a la siguiente y distinguir vocales cortas de largas para leer palabras reales.",
 v:[["ا","alif","«ā» larga (o soporte de una vocal)","Es una línea vertical. Nunca se une con la letra que sigue."],["و","wāw","suena «w» (o «ū» larga)","Tampoco se une con la siguiente."],["د","dāl","suena «d»","No se une con la siguiente."],["ذ","dhāl","suena «th» de this, una «d» suave","Como د con un punto arriba."],["ر","rāʾ","«r» vibrante, como en «pero»","Baja por debajo de la línea. No se une con la siguiente."],["ز","zāy","«z» sonora, como un zumbido","Como ر con un punto arriba."],["بَا","bā","«ba» con la a larga","fatḥa + alif = ā larga."],["بُو","bū","«bu» con la u larga","ḍamma + wāw = ū larga."],["بِي","bī","«bi» con la i larga","kasra + yāʾ = ī larga."],["بَاب","bāb","puerta"],["نُور","nūr","luz"],["دَار","dār","casa, hogar"]],
 g:[
  {h:"Seis letras que no se unen a la siguiente",b:"Casi todas las letras se unen por los dos lados, pero <b>ا د ذ ر ز و</b> solo se unen con la letra <b>anterior</b>. Después de ellas se deja un pequeño espacio y la siguiente letra empieza de nuevo, aunque sea la misma palabra. Por eso en وَرْد (rosa) las tres letras se ven separadas: las tres son de este grupo. No es un espacio entre palabras.",
   tb:[["letra","¿se une a la anterior?","¿se une a la siguiente?"],["ا","sí","no"],["د · ذ","sí","no"],["ر · ز","sí","no"],["و","sí","no"]],
   ex:[["وَرْد","ward","rosa"],["زَيْت","zayt","aceite"],["بَرِيد","barīd","correo"]],
   q:[{q:"¿Cuál de estas letras NO se une a la siguiente?",o:["ر","ب","ن"],a:0,why:"ا د ذ ر ز و nunca se conectan hacia la izquierda."},{q:"En وَرْد las letras se ven separadas porque…",o:["Las tres son letras que no se unen","Son tres palabras","Está mal escrita"],a:0,why:"و, ر y د pertenecen al grupo que no se une a la siguiente."}]},
  {h:"Vocales largas con ا, و, ي",b:"Para alargar una vocal se agrega una letra: <b>fatḥa + ا = ā</b>, <b>ḍamma + و = ū</b>, <b>kasra + ي = ī</b>. La duración importa: puede cambiar el significado de la palabra. Las letras و e ي tienen dos trabajos: con vocal propia son consonantes (w, y); detrás de su vocal corta alargan el sonido.",
   tb:[["corta","larga"],["بَ ba","بَا bā"],["بُ bu","بُو bū"],["بِ bi","بِي bī"]],
   ex:[["بَاب","bāb","puerta"],["نُور","nūr","luz"],["دِين","dīn","religión"]],
   q:[{q:"¿Cómo se lee نُور?",o:["nūr","nar","nir"],a:0,why:"ḍamma + و = ū larga."},{q:"¿Qué hace la ا después de una fatḥa?",o:["Alarga la «a»","La vuelve «o»","No suena"],a:0,why:"fatḥa + alif = ā larga, como en بَاب (bāb)."}]}
 ],
 d:{set:"Práctica de lectura: palabras hechas solo con las letras que ya conoces.",l:[["Palabra 1","بَاب","bāb","puerta"],["Palabra 2","دَار","dār","casa, hogar"],["Palabra 3","نُور","nūr","luz"],["Palabra 4","وَرْد","ward","rosa"],["Palabra 5","زَيْت","zayt","aceite"],["Palabra 6","بَرِيد","barīd","correo"]]},
 s:[["بَا بُو بِي","bā bū bī","bā · bū · bī"],["دَا دُو دِي","dā dū dī","dā · dū · dī"],["رَا زُو ذِي","rā zū dhī","rā · zū · dhī"],["بَاب دَار","bāb dār","bāb (puerta) · dār (casa)"],["نُور وَرْد","nūr ward","nūr (luz) · ward (rosa)"],["زَيْت بَرِيد","zayt barīd","zayt (aceite) · barīd (correo)"]],
 c:"El español tiene miles de palabras de origen árabe. Acabas de leer زَيْت (zayt): con el artículo, az-zayt, se convirtió en «aceite». Lo mismo pasó con azúcar (as-sukkar), alcalde (al-qāḍī) y ojalá (law shāʾ Allāh, «si Dios quiere»)."},

{read:true,t:"Letras de garganta y enfáticas",goal:"Leer las letras de garganta (ج ح خ), la s y la sh (س ش) y las cuatro enfáticas (ص ض ط ظ), y pronunciar los sonidos que no existen en español.",
 v:[["ج","jīm","suena «y» fuerte o «dj»","Punto abajo, dentro de la curva."],["ح","ḥāʾ","«h» áspera, desde la garganta","Misma forma que ج, sin punto. Como si empañaras un vidrio con fuerza."],["خ","khāʾ","suena como la «j» española","Misma forma, con el punto arriba."],["س","sīn","suena «s»","Tres dientitos."],["ش","shīn","suena «sh»","Como س con tres puntos arriba."],["ص","ṣād","«s» enfática, más grave","Se dice con la lengua hacia atrás; oscurece la vocal."],["ض","ḍād","«d» enfática","Como ص con un punto."],["ط","ṭāʾ","«t» enfática","Tiene un palito vertical."],["ظ","ẓāʾ","«dh» enfática","Como ط con un punto."],["خُبْز","khubz","pan"],["حُبّ","ḥubb","amor","La shadda ـّ hace que la ب suene doble."],["صَبْر","ṣabr","paciencia"]],
 g:[
  {h:"Familias de forma: los puntos cambian la letra",b:"Muchas letras comparten el mismo dibujo y solo cambian por los puntos. Si aprendes la forma base, aprendes la familia completa: <b>ح</b> sin punto, <b>ج</b> con punto abajo y <b>خ</b> con punto arriba; <b>س</b> y <b>ش</b> (tres puntos); <b>ص</b> y <b>ض</b>; <b>ط</b> y <b>ظ</b>.",
   tb:[["forma base","sin punto","con punto"],["ح","ح ḥ","ج j (abajo) · خ kh (arriba)"],["س","س s","ش sh (tres puntos)"],["ص","ص ṣ","ض ḍ"],["ط","ط ṭ","ظ ẓ"]],
   ex:[["خُبْز","khubz","pan"],["شَجَر","shajar","árboles"],["جَدِيد","jadīd","nuevo"]],
   q:[{q:"¿Qué letra suena como la «j» española?",o:["خ","ح","ج"],a:0,why:"خ (khāʾ) es la de punto arriba."},{q:"س y ش se distinguen por…",o:["Los tres puntos de ش","Su tamaño","Hacia dónde se escriben"],a:0,why:"ش es س con tres puntos: suena «sh»."}]},
  {h:"Sonidos que no existen en español",b:"<b>ح</b> es un soplo fuerte que sale apretando la garganta, sin el raspado de la «j» (esa es خ). Las <b>enfáticas</b> ص ض ط ظ se pronuncian con la lengua más atrás y la boca más cerrada. Suenan más graves y vuelven más oscura la vocal de al lado: la «a» suena casi como «o». No es un detalle: cambia palabras completas.",
   tb:[["normal","enfática"],["سَيْف · sayf · espada","صَيْف · ṣayf · verano"],["تِين · tīn · higo","طِين · ṭīn · barro"]],
   ex:[["صَيْف","ṣayf","verano"],["سَيْف","sayf","espada"]],
   q:[{q:"صَيْف (verano) y سَيْف (espada) se distinguen por…",o:["La s enfática ص","La vocal final","El acento"],a:0,why:"ص se pronuncia más grave, con la lengua hacia atrás."},{q:"¿Cómo se pronuncia ح?",o:["Una «h» áspera desde la garganta","Como la «j» española","No suena"],a:0,why:"La «j» española es خ, que raspa; ح no raspa: es un soplo fuerte con la garganta apretada."}]}
 ],
 d:{set:"Práctica de lectura: palabras con las letras nuevas.",l:[["Palabra 1","خُبْز","khubz","pan"],["Palabra 2","حُبّ","ḥubb","amor"],["Palabra 3","صَبْر","ṣabr","paciencia"],["Palabra 4","شَجَر","shajar","árboles"],["Palabra 5","جَدِيد","jadīd","nuevo"],["Palabra 6","سَرِير","sarīr","cama"]]},
 s:[["جَ حَ خَ","ja ḥa kha","ja · ḥa · kha"],["سَ شَ صَ","sa sha ṣa","sa · sha · ṣa"],["ضَ طَ ظَ","ḍa ṭa ẓa","ḍa · ṭa · ẓa"],["خُبْز جَدِيد","khubz jadīd","pan nuevo"],["سَرِير جَدِيد","sarīr jadīd","cama nueva"],["صَبْر وَحُبّ","ṣabr wa-ḥubb","paciencia y amor"]],
 c:"Al árabe se le llama a veces «la lengua de la ḍād» (لُغَةُ الضَّاد), porque los gramáticos antiguos consideraban la ض un sonido propio del árabe que no existía en otras lenguas."},

{read:true,t:"Las últimas letras, la ة y el artículo",goal:"Completar el alfabeto con ع غ ف ق ك ل م ه, reconocer la ة del femenino y leer el artículo الـ.",
 v:[["ع","ʿayn","golpe de garganta","Aprieta la garganta como al levantar algo pesado. No tiene equivalente en español."],["غ","ghayn","«r» francesa","Como hacer gárgaras. Es ع con un punto."],["ف","fāʾ","suena «f»","Un punto arriba."],["ق","qāf","«k» desde el fondo de la garganta","Dos puntos arriba; baja más que ف."],["ك","kāf","«k» normal, como en «casa»"],["ل","lām","suena «l»","Alta, con curva abajo."],["م","mīm","suena «m»","Un circulito con cola."],["ه","hāʾ","«h» suave, como en hello","Cambia mucho de forma: هـ ـهـ ـه."],["ة","tāʾ marbūṭa","«-a» final (femenino)","Solo aparece al final de la palabra. Es ه con dos puntos."],["كِتَاب","kitāb","libro"],["قَلَم","qalam","lápiz, pluma"],["سَلَام","salām","paz"]],
 g:[
  {h:"Parejas difíciles: ع/غ, ق/ك, ه/ح",b:"Estas parejas son las que más confunden al principio. <b>ق</b> y <b>ك</b> son dos «k» distintas: una sale del fondo de la garganta y la otra es la normal. Si las confundes, cambias la palabra: <b>قَلْب</b> (qalb) es «corazón» y <b>كَلْب</b> (kalb) es «perro». <b>ه</b> es una h suave, como la de hello, y <b>ح</b> la áspera.",
   tb:[["letra","sonido","truco"],["ع","golpe de garganta","como al levantar algo pesado"],["غ","«r» francesa","como hacer gárgaras"],["ق","k profunda","más atrás que la k normal"],["ك","k normal","como en «casa»"],["ه","h suave","como la h de hello"],["ح","h áspera","empañar un vidrio con fuerza"]],
   ex:[["قَلْب","qalb","corazón"],["كَلْب","kalb","perro"],["عَرَب","ʿarab","árabes"]],
   q:[{q:"قَلْب es «corazón» y كَلْب es…",o:["perro","casa","pan"],a:0,why:"Solo cambia ق por ك. Por eso la ق debe sonar desde el fondo."},{q:"¿Cuál suena como la «r» francesa?",o:["غ","ع","ر"],a:0,why:"غ (ghayn) se pronuncia como hacer gárgaras."}]},
  {h:"La ة final y el artículo الـ",b:"<b>ة</b> aparece solo al final de una palabra y casi siempre marca el <b>femenino</b>. Al final de una frase se pronuncia «a»: مَدْرَسَة = madrasa. El artículo <b>الـ</b> (al-) significa «el, la, los, las» y se pega a la palabra. Ante 14 letras llamadas <b>solares</b> (t, th, d, dh, r, z, s, sh, ṣ, ḍ, ṭ, ẓ, l, n) la l no suena y la letra siguiente se dobla: الشَّمْس = ash-shams. Ante las <b>lunares</b> la l sí suena: الْقَمَر = al-qamar.",
   tb:[["tipo","escrito","se lee"],["lunar","الْكِتَاب","al-kitāb · el libro"],["lunar","الْقَمَر","al-qamar · la luna"],["solar","الشَّمْس","ash-shams · el sol"],["solar","النُّور","an-nūr · la luz"]],
   ex:[["مَدْرَسَة","madrasa","escuela"],["الشَّمْس","ash-shams","el sol"],["الْقَمَر","al-qamar","la luna"]],
   q:[{q:"¿Cómo se lee الشَّمْس?",o:["ash-shams","al-shams","a-lshams"],a:0,why:"ش es solar: la l no suena y la ش se dobla."},{q:"La ة al final de مَدْرَسَة suena…",o:["«a»","«t» fuerte","«h» áspera"],a:0,why:"Al final de la frase, la tāʾ marbūṭa suena «a»."}]}
 ],
 d:{set:"Práctica de lectura: ya conoces las 28 letras. Lee estas palabras completas.",l:[["Palabra 1","كِتَاب","kitāb","libro"],["Palabra 2","قَلَم","qalam","lápiz"],["Palabra 3","مَدْرَسَة","madrasa","escuela"],["Palabra 4","الشَّمْس","ash-shams","el sol"],["Palabra 5","الْقَمَر","al-qamar","la luna"],["Palabra 6","سَلَام","salām","paz"]]},
 s:[["عَ غَ","ʿa gha","ʿa · gha"],["قَ كَ","qa ka","qa · ka"],["هَ حَ","ha ḥa","ha · ḥa"],["الْكِتَاب جَدِيد","al-kitāb jadīd","el libro es nuevo"],["الشَّمْس وَالْقَمَر","ash-shams wa-l-qamar","el sol y la luna"],["قَلْب كَبِير","qalb kabīr","un gran corazón"]],
 c:"Ya puedes leer las 28 letras. En la vida real casi nunca vas a ver las vocales cortas: letreros, menús y periódicos solo escriben consonantes y vocales largas. Leer árabe es reconocer palabras, igual que lees «xq» o «tmb» en un mensaje. Con práctica, tu ojo hará lo mismo."},

{read:true,t:"Hamza, madda, tanwīn y ى",goal:"Leer los signos que faltan para entender cualquier palabra del curso: la hamza y sus soportes, la madda, la alif maqṣūra, el tanwīn, la alif pequeña y la ة en contexto.",
 v:[["ء","hamza","corte breve de la voz","Es el corte que haces entre las dos «o» de «cooperar». Puede ir sola o sobre un soporte: ا, و o ي."],["أَ","ʾa","«a» con corte de voz","Cuando la vocal es a o u, la hamza va arriba de la alif: أَ ʾa, أُ ʾu."],["إِ","ʾi","«i» con corte de voz","Con kasra, la hamza baja: va debajo de la alif."],["ؤ","hamza sobre wāw","corte de voz junto a una «u»","Aquí la و no suena «w»: solo sostiene la hamza."],["ئ","hamza sobre yāʾ","corte de voz junto a una «i»","Es una ي sin puntos con la hamza encima."],["آ","madda","«ʾā»: corte de voz y «a» larga","La rayita ondulada sobre la alif equivale a أَا."],["ى","alif maqṣūra","«ā» larga al final","Parece una ي sin puntos y solo va al final de la palabra."],["ـً","tanwīn -an","«-an» al final","Dos rayitas arriba. Casi siempre lleva una alif de apoyo que no suena: شُكْرًا."],["ـٌ","tanwīn -un","«-un» al final","Dos ganchitos arriba."],["ـٍ","tanwīn -in","«-in» al final","Dos rayitas abajo."],["سُؤَال","suʾāl","pregunta","La hamza va sobre و porque la vocal anterior es «u»."],["شُكْرًا","shukran","gracias","Tanwīn -an con su alif de apoyo."]],
 g:[
  {h:"La hamza y sus soportes",b:"La <b>hamza</b> (ء) es una consonante: un corte breve de la voz, como entre las dos «o» de «cooperar». Se escribe de varias formas, pero <b>siempre suena igual</b>. Lo que cambia es el soporte:<br>· al inicio de palabra va sobre alif: arriba con a o u (<b>أَنَا</b>, <b>أُمّ</b>), abajo con i (<b>إِسْبَانِيَا</b>)<br>· sola (<b>ء</b>), casi siempre al final después de una vocal larga: <b>مَاء</b><br>· sobre <b>و</b> cuando hay una «u» cerca: <b>سُؤَال</b><br>· sobre <b>ئ</b> (ي sin puntos) cuando hay una «i» cerca: <b>عَائِلَة</b>, <b>مِئَة</b><br>Para leer no necesitas saber qué soporte toca: pronuncia el corte y la vocal que lleva. En la transliteración se escribe <b>ʾ</b>, salvo al inicio de palabra: أَنَا = anā.",
   tb:[["escritura","dónde va","ejemplo"],["أ","sobre alif, con a o u","أَنَا · anā · yo"],["إ","bajo alif, con i","إِسْبَانِيَا · Isbāniyā · España"],["ء","sola, casi siempre al final","مَاء · māʾ · agua"],["ؤ","sobre wāw, junto a u","سُؤَال · suʾāl · pregunta"],["ئ","sobre yāʾ sin puntos, junto a i","عَائِلَة · ʿāʾila · familia"]],
   ex:[["أُمّ","umm","madre"],["مَسَاء","masāʾ","tarde"],["مِئَة","miʾa","cien"]],
   q:[{q:"¿Cómo se lee إِ?",o:["ʾi","ʾa","ʾu"],a:0,why:"La hamza va debajo de la alif porque lleva kasra: «i»."},{q:"En سُؤَال, la و…",o:["Solo sostiene la hamza","Suena «w»","Es una «ū» larga"],a:0,why:"Sobre و, lo que suena es la hamza; la و solo es su soporte."}]},
  {h:"Madda, ى, tanwīn y la ة en contexto",b:"<b>آ</b> (madda) es hamza + «a» larga: <b>آكُلُ</b> ākulu (como). <b>ى</b> (alif maqṣūra) es una «ā» larga al final, sin puntos: <b>عَلَى</b> ʿalā (sobre), <b>حَلْوَى</b> ḥalwā (postre).<br>El <b>tanwīn</b> es la vocal final doblada y añade una «n»: <b>ـً</b> -an, <b>ـٍ</b> -in, <b>ـٌ</b> -un. Marca lo indefinido: <b>كِتَابٌ</b> kitābun = un libro. La de -an casi siempre lleva una alif de apoyo <b>que no suena</b>: <b>شُكْرًا</b> shukran, <b>أَهْلًا</b> ahlan. Después de ة o de ء no se pone esa alif: <b>مَسَاءً</b> masāʾan.<br>La rayita vertical pequeña <b>ـٰ</b> es una «ā» que no se escribe como letra completa: <b>هٰذَا</b> hādhā (este).<br>Repaso de la <b>ة</b>: al final de frase suena «a» (<b>مَدِينَة</b> madīna); si se le pega algo, suena «t» (<b>مَدِينَتِي</b> madīnatī, mi ciudad).",
   tb:[["signo","se lee","ejemplo"],["آ","ʾā","آكُلُ · ākulu · como (yo)"],["ى","ā al final","عَلَى · ʿalā · sobre"],["ـً","-an","شُكْرًا · shukran · gracias"],["ـٍ","-in","غَالٍ · ghālin · caro"],["ـٌ","-un","كِتَابٌ · kitābun · un libro"],["ـٰ","ā pequeña arriba","هٰذَا · hādhā · este"],["ة","-a / -at-","مَدِينَة · madīna → مَدِينَتِي · madīnatī"]],
   ex:[["آكُلُ","ākulu","como (yo)"],["حَلْوَى","ḥalwā","postre"],["مَسَاءً","masāʾan","por la tarde"]],
   q:[{q:"¿Cómo se lee شُكْرًا?",o:["shukran","shukrā","shukrun"],a:0,why:"ـً es tanwīn -an; la alif del final solo lo sostiene y no suena aparte."},{q:"La ى de عَلَى suena…",o:["«ā» larga","«y»","«ī» larga"],a:0,why:"Es alif maqṣūra: una «ā» al final de palabra, sin puntos."}]}
 ],
 d:{set:"Práctica de lectura: lee cada palabra antes de ver la pronunciación. Todas aparecen después en el curso.",l:[["Palabra 1","أَنَا","anā","yo"],["Palabra 2","إِسْبَانِيَا","Isbāniyā","España"],["Palabra 3","مَاء","māʾ","agua"],["Palabra 4","عَائِلَة","ʿāʾila","familia"],["Palabra 5","آكُلُ","ākulu","como (yo)"],["Palabra 6","أَهْلًا","ahlan","hola, bienvenido"]]},
 s:[["أَ إِ أُ","ʾa ʾi ʾu","ʾa · ʾi · ʾu"],["بًا بٍ بٌ","ban bin bun","ban · bin · bun"],["آ أَ","ʾā ʾa","ʾā · ʾa"],["مَاء سُؤَال","māʾ suʾāl","māʾ (agua) · suʾāl (pregunta)"],["عَلَى حَلْوَى","ʿalā ḥalwā","ʿalā (sobre) · ḥalwā (postre)"],["شُكْرًا مِئَة","shukran miʾa","shukran (gracias) · miʾa (cien)"]],
 c:"En los manuscritos antiguos la hamza se marcaba con un punto de color. El signo que usamos hoy, como una ع pequeña, se atribuye al gramático al-Khalīl ibn Aḥmad, del siglo VIII. Su nombre viene de la raíz h-m-z, «apretar», porque la voz se aprieta un instante en la garganta."}
);

HARF.zh.units.unshift(
{read:true,t:"Tonos y pinyin",goal:"Escuchar y distinguir los 4 tonos, leer el pinyin y pronunciar las consonantes que engañan, antes de tu primera conversación.",
 v:[["妈","mā","mamá · tono 1","Alto y plano, como sostener una nota al cantar."],["麻","má","cáñamo · tono 2","Sube, como cuando preguntas «¿eh?»."],["马","mǎ","caballo · tono 3","Baja y vuelve a subir."],["骂","mà","regañar · tono 4","Cae fuerte y rápido, como una orden: «¡ya!»."],["吗","ma","¿…? · tono neutro","Corto y suave, sin marca. Convierte una frase en pregunta."],["书","shū","libro","sh suena como en inglés show."],["去","qù","ir","q suena como una «ch» con mucho aire."],["小","xiǎo","pequeño","x suena entre «s» y «sh», con la lengua abajo."],["日","rì","sol, día","r: una «r» suave con la lengua hacia atrás, sin vibrar."],["字","zì","carácter, letra","z suena «ds»."],["菜","cài","platillo, verdura","c suena «ts» con aire."],["好","hǎo","bueno, bien","h suena como una «j» suave: «jao»."]],
 g:[
  {h:"Los 4 tonos cambian el significado",b:"En chino cada sílaba tiene un <b>tono</b>, es decir, una forma de mover la voz. La marca sobre la vocal dibuja ese movimiento: <b>ā</b> plano, <b>á</b> sube, <b>ǎ</b> bajo; sube solo al final, <b>à</b> cae. Sin marca es el tono <b>neutro</b>, corto. Cambiar el tono cambia la palabra: mā (mamá), mǎ (caballo) y mà (regañar) son palabras distintas. Al principio exagera los tonos; con la práctica salen solos.",
   tb:[["tono","marca","cómo suena","ejemplo"],["tono 1","ā","alto y plano","妈 mā · mamá"],["tono 2","á","sube","麻 má · cáñamo"],["tono 3","ǎ","bajo; sube solo al final","马 mǎ · caballo"],["tono 4","à","cae fuerte","骂 mà · regañar"],["neutro","a","corto, sin marca","吗 ma · ¿…?"]],
   ex:[["妈妈骂马吗？","māma mà mǎ ma?","¿Mamá regaña al caballo?"],["你好","nǐ hǎo","hola (se dice «ní hǎo»: dos terceros tonos seguidos, el primero sube)"]],
   q:[{q:"¿Qué tono tiene mǎ?",o:["Tono 3: bajo; sube solo al final","Tono 1: plano","Tono 4: cae"],a:0,why:"La marca ˇ dibuja el movimiento de la voz: bajo; sube solo al final."},{q:"mā y mà son…",o:["Palabras distintas","La misma palabra","Errores de escritura"],a:0,why:"El tono cambia el significado: mamá frente a regañar."}]},
  {h:"El pinyin: letras latinas con otro sonido",b:"El <b>pinyin</b> es la forma de escribir el chino con letras latinas. Sirve para saber cómo se pronuncia cada carácter y para escribir en el celular. Ojo: varias letras <b>no</b> suenan como en español. Las que más engañan son <b>x</b>, <b>q</b>, <b>j</b>, <b>zh</b>, <b>c</b>, <b>z</b>, <b>r</b> y <b>h</b>.",
   tb:[["pinyin","suena parecido a","ejemplo"],["x","entre «s» y «sh»","小 xiǎo"],["q","«ch» con aire","去 qù"],["j","«ch» suave, sin aire","九 jiǔ"],["zh","«ch» con la lengua atrás","中 zhōng"],["c","«ts» con aire","菜 cài"],["z","«ds»","字 zì"],["r","«r» suave con la lengua hacia atrás, sin vibrar","日 rì"],["h","«j» suave","好 hǎo"]],
   ex:[["谢谢","xièxie","gracias"],["去","qù","ir"],["日","rì","sol, día"]],
   q:[{q:"¿Cómo suena la x de 谢谢 (xièxie)?",o:["Entre «s» y «sh»","Como «ks»","Como la «j»"],a:0,why:"En pinyin la x nunca suena «ks»."},{q:"En pinyin, la h de hǎo suena…",o:["Como una «j» suave","Muda","Como «ch»"],a:0,why:"Por eso 好 hǎo suena parecido a «jao»."}]},
  {h:"Tres trampas del pinyin: zhi/shi/ri, la e y -ian",b:"Después de <b>zh, ch, sh, r, z, c, s</b> la letra <b>i</b> no suena como nuestra «i»: casi no suena y solo alarga la consonante. <b>shì</b> se dice «shr», sin i; <b>zì</b> suena «dzz»; <b>rì</b> es como una r inglesa larga. La <b>e</b> sola tampoco es nuestra e: se dice con la boca relajada, entre «e» y «o» (<b>hē</b>, <b>è</b>). Y <b>-ian</b> se lee «ien»: <b>tiān</b> ≈ «tien», <b>diàn</b> ≈ «dien».",
   tb:[["Se escribe","No digas","Suena parecido a"],["shì 是","shi","shr, sin i"],["zì 字","si","dzz"],["rì 日","ri","r inglesa larga"],["hē 喝","je","entre e y o"],["tiān 天","tian","tien"]],
   ex:[["是","shì","ser"],["日","rì","día, sol"],["天","tiān","cielo, día"]],
   q:[{q:"¿Cómo suena la i de shì?",o:["Casi no suena: solo alarga la sh","Como la i de «sí»","Como una e"],a:0,why:"Después de zh, ch, sh, r, z, c, s la i solo alarga la consonante."},{q:"tiān se lee más o menos…",o:["tien","tian","tan"],a:0,why:"-ian se pronuncia «ien»."}]}
 ],
 d:{set:"Práctica de tonos: escucha cada línea y repítela en voz alta exagerando el movimiento de la voz.",l:[["Tono 1","妈","mā","mamá"],["Tono 2","麻","má","cáñamo"],["Tono 3","马","mǎ","caballo"],["Tono 4","骂","mà","regañar"],["Frase","妈妈骂马吗？","māma mà mǎ ma?","¿Mamá regaña al caballo?"],["Saludo","你好","nǐ hǎo","hola"]]},
 s:[["妈 麻 马 骂","mā má mǎ mà","mā · má · mǎ · mà"],["妈妈 骂 马","māma mà mǎ","mamá regaña al caballo"],["你 好","nǐ hǎo","hola"],["小 书","xiǎo shū","libro pequeño"],["好 菜","hǎo cài","buen platillo"],["小 字","xiǎo zì","letra pequeña"]],
 c:"El mandarín tiene solo unas 400 sílabas distintas, y los tonos multiplican las combinaciones. Por eso un mismo «ma» puede ser mamá, caballo o regañar. Dato: el pinyin se creó en China en los años cincuenta y hoy es como todo el país escribe en el celular."}
);
/* ===== Unidades A1 nuevas (9 a 12): compras y ropa, la casa, el clima, el cuerpo y la salud ===== */
HARF.tr.units.push(
{t:"De compras y ropa", goal:"Pedir ropa por color y talla, preguntar si la tienen y decir que te la llevas.",
 v:[["gömlek","göm-lék","camisa"],["pantolon","pan-to-lón","pantalón"],["ayakkabı","a-yak-ka-bı́","zapatos","Se usa en singular: «ayakkabı» puede ser un zapato o el par."],["elbise","el-bi-sé","vestido"],["kırmızı","kır-mı-zı́","rojo"],["mavi","ma-ví","azul"],["siyah","si-yáj","negro"],["beyaz","be-yáz","blanco"],["büyük","bü-yǘk","grande"],["küçük","kü-chǘk","pequeño"],["beden","be-dén","talla"],["Bunu alıyorum","bu-nú a-lı́-yo-rum","Me lo llevo"]],
 g:[
  {h:"El color va antes de la cosa", b:"En turco el adjetivo va antes del sustantivo: <b>kırmızı elbise</b> = vestido rojo. No cambia con el plural y no hay masculino ni femenino. El plural se hace con <b>-ler</b> o <b>-lar</b> según la última vocal: <b>gömlekler</b> (camisas), <b>pantolonlar</b> (pantalones).",
   tb:[["Turco","Español"],["mavi gömlek","camisa azul"],["siyah ayakkabı","zapatos negros"],["büyük beden","talla grande"]],
   ex:[["Kırmızı elbise çok güzel.","kır-mı-zı́ el-bi-sé chok gü-zél","El vestido rojo es muy bonito."],["Beyaz gömlek var mı?","be-yáz göm-lék var mı","¿Hay camisa blanca?"]],
   q:[{q:"«Pantalón negro» se dice…",o:["siyah pantolon","pantolon siyah","siyahlar pantolon"],a:0,why:"El adjetivo va antes del sustantivo y no cambia."},{q:"El plural de «gömlek» es…",o:["gömlekler","gömleklar","gömlekim"],a:0,why:"La última vocal es e: -ler."}]},
  {h:"¿Lo tiene? var mı / yok", b:"En una tienda se pregunta con <b>… var mı?</b> (¿hay…?, ¿lo tiene?). Si hay: <b>Var.</b> Si no: <b>Yok.</b> Para otra talla: <b>Daha büyük var mı?</b> (¿hay más grande?). <b>daha</b> = más.",
   ex:[["Daha küçük beden var mı?","da-já kü-chǘk be-dén var mı","¿Hay una talla más chica?"],["Maalesef yok.","ma-a-le-séf yok","Lo siento, no hay."]],
   q:[{q:"«¿Hay zapatos negros?»",o:["Siyah ayakkabı var mı?","Siyah ayakkabı yok mu?","Siyah var ayakkabı?"],a:0,why:"… var mı? = ¿hay…?"},{q:"«daha büyük» significa…",o:["más grande","muy grande","grande"],a:0,why:"daha = más."}]}
 ],
 d:{set:"Ana compra una camisa en una tienda de Estambul.", l:[
  ["Vendedor","Hoş geldiniz! Yardım edebilir miyim?","josh gel-di-níz. yar-dım e-de-bi-lír mi-yim","¡Bienvenida! ¿Le puedo ayudar?"],
  ["Ana","Mavi gömlek var mı?","ma-ví göm-lék var mı","¿Tiene camisa azul?"],
  ["Vendedor","Var. Hangi beden?","var. jan-guí be-dén","Sí. ¿Qué talla?"],
  ["Ana","Orta beden, lütfen. Ne kadar?","or-tá be-dén, lǘt-fen. ne ka-dár","Mediana, por favor. ¿Cuánto cuesta?"],
  ["Vendedor","Beş yüz lira.","besh yüz li-rá","Quinientas liras."],
  ["Ana","Tamam, bunu alıyorum.","ta-mám, bu-nú a-lı́-yo-rum","Está bien, me la llevo."]]},
 s:[["Mavi gömlek var mı","ma-ví göm-lék var mı","¿Hay camisa azul?"],["Bu elbise çok güzel","bu el-bi-sé chok gü-zél","Este vestido es muy bonito."],["Daha küçük beden var mı","da-já kü-chǘk be-dén var mı","¿Hay una talla más chica?"],["Siyah ayakkabı istiyorum","si-yáj a-yak-ka-bı́ is-tí-yo-rum","Quiero zapatos negros."],["Bu pantolon ne kadar","bu pan-to-lón ne ka-dár","¿Cuánto cuesta este pantalón?"],["Beyaz gömlek yok","be-yáz göm-lék yok","No hay camisa blanca."],["Bunu alıyorum","bu-nú a-lı́-yo-rum","Me lo llevo."]],
 c:"En Turquía los precios se escriben con «TL» o «₺» (lira turca). En los bazares se regatea, pero en las tiendas de ropa de los centros comerciales el precio es fijo. Al entrar o salir de una tienda se le dice al vendedor «Kolay gelsin»: que tu trabajo sea leve."},
{t:"Mi casa", goal:"Describir tu casa: qué cuartos tiene, qué hay en cada uno y dónde está cada cosa.",
 v:[["dolap","do-láp","clóset, armario"],["oda","o-dá","cuarto"],["mutfak","mut-fák","cocina"],["banyo","ban-yó","baño"],["yatak odası","ya-ták o-da-sı́","recámara"],["salon","sa-lón","sala"],["masa","ma-sá","mesa"],["sandalye","san-dal-yé","silla"],["kapı","ka-pı́","puerta"],["pencere","pen-ye-ré","ventana"],["yatak","ya-ták","cama"],["kanepe","ka-ne-pé","sofá"]],
 g:[
  {h:"Hay y no hay: var / yok, con «en» -de", b:"<b>Evde üç oda var.</b> = En la casa hay tres cuartos. <b>var</b> = hay y <b>yok</b> = no hay. El lugar va primero con el sufijo <b>-de / -da</b> (en): <b>evde</b> (en la casa), <b>odada</b> (en el cuarto). Después de p, ç, t, k, f, h, s o ş la d se vuelve t: <b>mutfakta</b> (en la cocina).",
   tb:[["Palabra","+ en","Significa"],["ev","evde","en la casa"],["oda","odada","en el cuarto"],["mutfak","mutfakta","en la cocina"]],
   ex:[["Evde iki banyo var.","ev-dé i-kí ban-yó var","En la casa hay dos baños."],["Mutfakta masa yok.","mut-fak-tá ma-sá yok","En la cocina no hay mesa."]],
   q:[{q:"«En el cuarto» se dice…",o:["odada","odade","odata"],a:0,why:"oda termina en a: -da."},{q:"«En la cocina» se dice…",o:["mutfakta","mutfakda","mutfakte"],a:0,why:"Después de k la d se vuelve t: -ta."}]},
  {h:"Mi casa, tu casa: -(i)m y -(i)n", b:"Como en «adım» (mi nombre), lo tuyo y lo mío se marcan con un sufijo: <b>evim</b> (mi casa), <b>evin</b> (tu casa), <b>odam</b> (mi cuarto), <b>odan</b> (tu cuarto). Si la palabra termina en vocal, solo se pone -m o -n.",
   ex:[["Benim evim küçük.","be-ním e-vím kü-chǘk","Mi casa es pequeña."],["Senin odan çok güzel.","se-nín o-dán chok gü-zél","Tu cuarto es muy bonito."]],
   q:[{q:"«Mi cuarto» se dice…",o:["odam","odım","odanım"],a:0,why:"oda termina en vocal: solo -m."},{q:"«evin» significa…",o:["tu casa","mi casa","la casa"],a:0,why:"-in = tu."}]}
 ],
 d:{set:"Mehmet le enseña su departamento a Ana.", l:[
  ["Mehmet","Hoş geldin! Bu benim evim.","josh gel-dín. bu be-ním e-vím","¡Bienvenida! Esta es mi casa."],
  ["Ana","Çok güzel! Kaç oda var?","chok gü-zél. kach o-dá var","¡Qué bonita! ¿Cuántos cuartos hay?"],
  ["Mehmet","İki oda, bir salon ve bir mutfak var.","i-kí o-dá, bir sa-lón ve bir mut-fák var","Hay dos cuartos, una sala y una cocina."],
  ["Ana","Banyo nerede?","ban-yó ne-re-dé","¿Dónde está el baño?"],
  ["Mehmet","Banyo kapının yanında.","ban-yó ka-pı-nın ya-nın-dá","El baño está junto a la puerta."],
  ["Ana","Salondaki kanepe çok güzel.","sa-lon-da-kí ka-ne-pé chok gü-zél","El sofá de la sala está muy bonito."]]},
 s:[["Evde üç oda var","ev-dé üch o-dá var","En la casa hay tres cuartos."],["Mutfakta masa var","mut-fak-tá ma-sá var","En la cocina hay una mesa."],["Banyo nerede","ban-yó ne-re-dé","¿Dónde está el baño?"],["Benim odam küçük","be-ním o-dám kü-chǘk","Mi cuarto es pequeño."],["Salonda kanepe yok","sa-lon-dá ka-ne-pé yok","En la sala no hay sofá."],["Senin evin çok güzel","se-nín e-vín chok gü-zél","Tu casa es muy bonita."],["Odada iki pencere var","o-da-dá i-kí pen-ye-ré var","En el cuarto hay dos ventanas."]],
 c:"En casi todas las casas turcas uno se quita los zapatos al entrar, y a las visitas les dan pantuflas (terlik). A quien estrena casa se le dice «Güle güle oturun»: que vivan aquí sonriendo."},
{t:"El clima y las estaciones", goal:"Decir qué tiempo hace hoy y mañana, y hablar de las estaciones del año.",
 v:[["hava","ja-vá","el clima, el tiempo"],["sıcak","sı-yák","caluroso, calor"],["soğuk","so-úk","frío"],["yağmur","yaa-múr","lluvia","La ğ no suena: alarga la a."],["kar","kar","nieve"],["güneş","gü-nésh","sol"],["rüzgar","rüz-gár","viento"],["bulutlu","bu-lut-lú","nublado"],["ilkbahar","ilk-ba-jár","primavera"],["yaz","yaz","verano"],["sonbahar","son-ba-jár","otoño"],["kış","kısh","invierno"]],
 g:[
  {h:"¿Qué tiempo hace? Hava nasıl?", b:"<b>Hava nasıl?</b> = ¿cómo está el clima? Se responde sin verbo: <b>Hava sıcak</b> (hace calor), <b>Hava soğuk</b> (hace frío), <b>Hava güneşli</b> (está soleado). Para la lluvia y la nieve se usa el verbo «caer»: <b>Yağmur yağıyor</b> (está lloviendo), <b>Kar yağıyor</b> (está nevando).",
   ex:[["Bugün hava çok sıcak.","bu-gǘn ja-vá chok sı-yák","Hoy hace mucho calor."],["Yağmur yağıyor.","yaa-múr yaa-ı́-yor","Está lloviendo."]],
   q:[{q:"«Está nevando» se dice…",o:["Kar yağıyor","Kar var","Hava kar"],a:0,why:"La lluvia y la nieve usan «yağıyor»."},{q:"«Hava soğuk» significa…",o:["Hace frío","Hace calor","Hace viento"],a:0,why:"soğuk = frío."}]},
  {h:"Hoy, mañana y las estaciones", b:"<b>bugün</b> = hoy, <b>yarın</b> = mañana, <b>dün</b> = ayer. Van al principio: <b>Yarın hava soğuk.</b> (mañana hace frío). Con las estaciones: <b>yazın</b> = en verano y <b>kışın</b> = en invierno (forma especial), pero <b>ilkbaharda</b> = en primavera y <b>sonbaharda</b> = en otoño.",
   ex:[["Yarın hava güneşli.","yá-rın ja-vá gü-nesh-lí","Mañana va a estar soleado."],["Kışın çok kar yağar.","kı́-shın chok kar ya-ár","En invierno nieva mucho."]],
   q:[{q:"«Mañana» se dice…",o:["yarın","bugün","dün"],a:0,why:"bugün = hoy, dün = ayer."},{q:"«En verano» se dice…",o:["yazın","yazda","yaz"],a:0,why:"Con verano e invierno se usa la forma especial: yazın, kışın."}]}
 ],
 d:{set:"Ana y Mehmet quieren pasear por el Bósforo.", l:[
  ["Mehmet","Bugün hava çok güzel!","bu-gǘn ja-vá chok gü-zél","¡Hoy el clima está precioso!"],
  ["Ana","Evet, güneşli ve sıcak.","é-vet, gü-nesh-lí ve sı-yák","Sí, soleado y caluroso."],
  ["Mehmet","Boğaz'a gidelim mi?","bo-á-za gi-de-lím mi","¿Vamos al Bósforo?"],
  ["Ana","Olur! Yarın hava nasıl?","o-lúr. yá-rın ja-vá na-sıl","¡Va! ¿Y mañana cómo va a estar?"],
  ["Mehmet","Yarın yağmur var.","yá-rın yaa-múr var","Mañana va a llover."],
  ["Ana","O zaman bugün gidelim.","o za-mán bu-gǘn gi-de-lím","Entonces vamos hoy."]]},
 s:[["Hava nasıl","ja-vá na-sıl","¿Cómo está el clima?"],["Bugün hava çok sıcak","bu-gǘn ja-vá chok sı-yák","Hoy hace mucho calor."],["Yağmur yağıyor","yaa-múr yaa-ı́-yor","Está lloviendo."],["Yarın hava soğuk","yá-rın ja-vá so-úk","Mañana hace frío."],["Kışın kar yağar","kı́-shın kar ya-ár","En invierno nieva."],["Hava bulutlu","ja-vá bu-lut-lú","Está nublado."],["Yazın hava sıcak","yá-zın ja-vá sı-yák","En verano hace calor."]],
 c:"Estambul tiene inviernos fríos y húmedos, y a veces nieva; en verano pasa de los 30 °C. El viento frío del norte que llega del mar Negro se llama «poyraz» y en invierno se siente en toda la ciudad."},
{t:"El cuerpo y la salud", goal:"Decir qué te duele, que estás enfermo o cansado, y pedir ayuda en la farmacia.",
 v:[["baş","bash","cabeza"],["göz","göz","ojo"],["kulak","ku-lák","oreja"],["ağız","aa-ı́z","boca"],["diş","dish","diente, muela"],["kol","kol","brazo"],["bacak","ba-yák","pierna"],["el","el","mano"],["karın","ka-rın","panza"],["doktor","dok-tór","doctor, doctora"],["eczane","edy-za-né","farmacia"],["ilaç","i-lách","medicina"]],
 g:[
  {h:"Me duele: … ağrıyor", b:"<b>Başım ağrıyor</b> = me duele la cabeza (literal: «mi cabeza duele»). La parte del cuerpo lleva el sufijo de «mi» (<b>-ım, -im, -um, -üm</b>) y después <b>ağrıyor</b>. Algunas palabras pierden una vocal: karın → <b>karnım</b> (mi panza). Para preguntar: <b>Neren ağrıyor?</b> (¿qué te duele?).",
   tb:[["Parte","Mi…","Me duele…"],["baş","başım","Başım ağrıyor."],["diş","dişim","Dişim ağrıyor."],["karın","karnım","Karnım ağrıyor."]],
   ex:[["Başım çok ağrıyor.","ba-shım chok aa-rı́-yor","Me duele mucho la cabeza."],["Karnım ağrıyor.","kar-nım aa-rı́-yor","Me duele la panza."]],
   q:[{q:"«Me duele la muela» se dice…",o:["Dişim ağrıyor","Diş ağrıyorum","Dişin ağrıyor"],a:0,why:"diş + im (mi) + ağrıyor."},{q:"«karnım» significa…",o:["mi panza","tu panza","la panza"],a:0,why:"karın pierde la ı: karnım."}]},
  {h:"Estoy enfermo: hastayım", b:"Igual que «öğrenciyim» (soy estudiante): <b>Hastayım</b> = estoy enfermo/a, <b>Yorgunum</b> = estoy cansado/a, <b>İyiyim</b> = estoy bien. A otra persona: <b>Hasta mısın?</b> (¿estás enfermo?). Cuando alguien está enfermo se le dice <b>Geçmiş olsun</b>: que se te pase.",
   ex:[["Bugün hastayım.","bu-gǘn jas-tá-yım","Hoy estoy enfermo."],["Geçmiş olsun!","gech-mísh ol-sún","¡Que te mejores!"]],
   q:[{q:"«Estoy cansado» se dice…",o:["Yorgunum","Yorgun","Yorgunsun"],a:0,why:"yorgun + um (estoy)."},{q:"A alguien enfermo le dices…",o:["Geçmiş olsun","Afiyet olsun","Kolay gelsin"],a:0,why:"Afiyet olsun es «buen provecho» y Kolay gelsin se le dice a quien trabaja."}]}
 ],
 d:{set:"Ana entra a una farmacia.", l:[
  ["Farmacéutico","Merhaba, buyurun.","mer-ja-bá, bu-yú-run","Hola, dígame."],
  ["Ana","Merhaba. Başım çok ağrıyor.","mer-ja-bá. ba-shım chok aa-rı́-yor","Hola. Me duele mucho la cabeza."],
  ["Farmacéutico","Ateşiniz var mı?","a-te-shi-níz var mı","¿Tiene fiebre?"],
  ["Ana","Hayır, yok. Sadece yorgunum.","já-yır, yok. sá-de-ye yor-gu-núm","No. Solo estoy cansada."],
  ["Farmacéutico","Bu ilacı alın. Günde iki kere.","bu i-la-yı́ a-lın. gün-dé i-kí ke-ré","Tome esta medicina. Dos veces al día."],
  ["Farmacéutico","Geçmiş olsun!","gech-mísh ol-sún","¡Que se mejore!"]]},
 s:[["Başım ağrıyor","ba-shım aa-rı́-yor","Me duele la cabeza."],["Dişim çok ağrıyor","di-shím chok aa-rı́-yor","Me duele mucho la muela."],["Bugün hastayım","bu-gǘn jas-tá-yım","Hoy estoy enfermo."],["Eczane nerede","edy-za-né ne-re-dé","¿Dónde está la farmacia?"],["Doktor lazım","dok-tór la-zım","Necesito un doctor."],["Çok yorgunum","chok yor-gu-núm","Estoy muy cansado."],["Geçmiş olsun","gech-mísh ol-sún","Que te mejores."]],
 c:"Las farmacias turcas (eczane) tienen una «E» roja en el letrero. De noche siempre hay una de guardia, la «nöbetçi eczane», y en la puerta de las demás se anuncia cuál es."}
);
HARF.en.units.push(
{t:"De compras y ropa", goal:"Pedir ropa por color y talla, preguntar si la tienen en otro color y decir que te la llevas.",
 v:[["shirt","shert","camisa"],["pants","pants","pantalón","En Reino Unido: trousers."],["shoes","shuus","zapatos"],["dress","dres","vestido"],["red","red","rojo"],["blue","bluu","azul"],["black","blak","negro"],["white","uáit","blanco"],["size","sáis","talla"],["small","smol","chico"],["large","larch","grande"],["I'll take it","áil téik it","Me lo llevo"]],
 g:[
  {h:"El color va antes y no cambia", b:"En inglés el adjetivo va antes del sustantivo y nunca cambia: <b>a red dress</b> (un vestido rojo), <b>black shoes</b> (zapatos negros). No se dice «a dress red» ni «reds shoes».",
   ex:[["I want a blue shirt.","ái uant a bluu shert","Quiero una camisa azul."],["These black shoes are nice.","diis blak shuus ar náis","Estos zapatos negros están bonitos."]],
   q:[{q:"«Zapatos blancos» se dice…",o:["white shoes","shoes white","whites shoes"],a:0,why:"Adjetivo antes y sin plural."},{q:"«a red dress» significa…",o:["un vestido rojo","vestidos rojos","un vestido y rojo"],a:0,why:"red = rojo y va antes."}]},
  {h:"¿Lo tiene en…? Do you have…?", b:"En una tienda: <b>Do you have this in blue?</b> (¿lo tiene en azul?) o <b>Do you have a smaller size?</b> (¿tiene una talla más chica?). Para comparar adjetivos cortos se añade <b>-er</b>: small → <b>smaller</b>, large → <b>larger</b>, cheap → <b>cheaper</b>.",
   ex:[["Do you have this in black?","du iu jav dis in blak","¿Lo tiene en negro?"],["Do you have a larger size?","du iu jav a lár-cher sáis","¿Tiene una talla más grande?"]],
   q:[{q:"«Más chico» se dice…",o:["smaller","more small","smallest"],a:0,why:"Adjetivo corto + -er."},{q:"«¿Lo tiene en rojo?»",o:["Do you have this in red?","Have you this red?","Do you this in red?"],a:0,why:"Do you have this + in + color."}]}
 ],
 d:{set:"Ana compra ropa en una tienda de Nueva York.", l:[
  ["Vendedor","Hi! Can I help you?","jái. ken ái jelp iu","¡Hola! ¿Le ayudo?"],
  ["Ana","Yes. Do you have this shirt in blue?","iés. du iu jav dis shert in bluu","Sí. ¿Tiene esta camisa en azul?"],
  ["Vendedor","Sure. What size?","shur. uát sáis","Claro. ¿Qué talla?"],
  ["Ana","Medium, please. How much is it?","mí-di-um, pliis. jáu mach is it","Mediana, por favor. ¿Cuánto cuesta?"],
  ["Vendedor","It's twenty-five dollars.","its tuén-ti fáiv dá-lars","Cuesta veinticinco dólares."],
  ["Ana","Great, I'll take it.","greit, áil téik it","Perfecto, me la llevo."]]},
 s:[["I want a blue shirt","ái uant a bluu shert","Quiero una camisa azul."],["Do you have this in black","du iu jav dis in blak","¿Lo tiene en negro?"],["Do you have a smaller size","du iu jav a smó-ler sáis","¿Tiene una talla más chica?"],["How much are these shoes","jáu mach ar diis shuus","¿Cuánto cuestan estos zapatos?"],["This dress is very nice","dis dres is vé-ri náis","Este vestido está muy bonito."],["It is too big","it is tuu big","Está demasiado grande."],["I'll take it","áil téik it","Me lo llevo."]],
 c:"En Estados Unidos el precio de la etiqueta casi nunca incluye el impuesto (sales tax): se suma en la caja y cambia según el estado. También es normal devolver ropa con el ticket, por lo general dentro de 30 días."},
{t:"Mi casa", goal:"Describir tu casa: qué cuartos tiene, qué hay en cada uno y dónde está cada cosa.",
 v:[["house","jáus","casa"],["room","ruum","cuarto"],["kitchen","kí-chen","cocina"],["bathroom","báth-ruum","baño"],["bedroom","béd-ruum","recámara"],["living room","lí-ving ruum","sala"],["table","téi-bol","mesa"],["chair","cher","silla"],["door","dor","puerta"],["window","uín-dou","ventana"],["bed","bed","cama"],["sofa","sóu-fa","sofá"]],
 g:[
  {h:"Hay: there is / there are", b:"<b>There is</b> (singular) y <b>there are</b> (plural) = hay. <b>There is a bed in my room.</b> <b>There are two bathrooms.</b> Negativo: <b>there isn't</b> / <b>there aren't</b>. Pregunta: <b>Is there…?</b> / <b>Are there…?</b>",
   tb:[["","Singular","Plural"],["Hay","there is","there are"],["No hay","there isn't","there aren't"],["¿Hay…?","Is there…?","Are there…?"]],
   ex:[["There is a sofa in the living room.","der is a sóu-fa in de lí-ving ruum","Hay un sofá en la sala."],["There are three bedrooms.","der ar thrii béd-ruums","Hay tres recámaras."]],
   q:[{q:"«Hay dos ventanas»",o:["There are two windows","There is two windows","It has two windows"],a:0,why:"Plural: there are."},{q:"«¿Hay una mesa?»",o:["Is there a table?","Are there a table?","There is a table?"],a:0,why:"Singular: Is there…?"}]},
  {h:"¿Dónde está? in, on, next to, under", b:"<b>in</b> = dentro de, <b>on</b> = sobre, <b>next to</b> = junto a, <b>under</b> = debajo de. <b>The keys are on the table.</b> (las llaves están en la mesa). <b>The bathroom is next to the kitchen.</b> (el baño está junto a la cocina).",
   ex:[["The bathroom is next to the bedroom.","de báth-ruum is nekst tu de béd-ruum","El baño está junto a la recámara."],["The cat is under the bed.","de kat is án-der de bed","El gato está debajo de la cama."]],
   q:[{q:"«Sobre la mesa»",o:["on the table","in the table","under the table"],a:0,why:"on = sobre."},{q:"«next to» significa…",o:["junto a","debajo de","dentro de"],a:0,why:"next to = al lado de."}]}
 ],
 d:{set:"Mike le enseña su departamento a Ana.", l:[
  ["Mike","Welcome! This is my apartment.","uél-kam. dis is mai a-párt-ment","¡Bienvenida! Este es mi departamento."],
  ["Ana","It's really nice! How many rooms are there?","its rí-li náis. jáu mé-ni ruums ar der","¡Está muy bonito! ¿Cuántos cuartos hay?"],
  ["Mike","There are two bedrooms and a living room.","der ar tuu béd-ruums end a lí-ving ruum","Hay dos recámaras y una sala."],
  ["Ana","Where is the bathroom?","uér is de báth-ruum","¿Dónde está el baño?"],
  ["Mike","It's next to the kitchen.","its nekst tu de kí-chen","Está junto a la cocina."],
  ["Ana","I love your sofa!","ái lav ior sóu-fa","¡Me encanta tu sofá!"]]},
 s:[["There is a bed in my room","der is a bed in mai ruum","Hay una cama en mi cuarto."],["There are two bathrooms","der ar tuu báth-ruums","Hay dos baños."],["Where is the kitchen","uér is de kí-chen","¿Dónde está la cocina?"],["The keys are on the table","de kiis ar on de téi-bol","Las llaves están en la mesa."],["The bathroom is next to the bedroom","de báth-ruum is nekst tu de béd-ruum","El baño está junto a la recámara."],["Is there a window","is der a uín-dou","¿Hay una ventana?"],["My house is small","mai jáus is smol","Mi casa es pequeña."]],
 c:"En Estados Unidos los departamentos se describen por número de recámaras: un «studio» es un solo espacio y un «one-bedroom» tiene una recámara. El piso que da a la calle se llama «first floor», no planta baja."},
{t:"El clima y las estaciones", goal:"Decir qué tiempo hace hoy y mañana, y hablar de las estaciones que te gustan.",
 v:[["weather","ué-der","el clima, el tiempo"],["hot","jot","caluroso"],["cold","kould","frío"],["rain","rein","lluvia, llover"],["snow","snou","nieve, nevar"],["sunny","sá-ni","soleado"],["windy","uín-di","con viento"],["cloudy","kláu-di","nublado"],["spring","spring","primavera"],["summer","sá-mer","verano"],["fall","fol","otoño","En Reino Unido: autumn."],["winter","uín-ter","invierno"]],
 g:[
  {h:"¿Qué tiempo hace? It's…", b:"Para el clima se usa <b>it</b> como sujeto: <b>It's hot</b> (hace calor), <b>It's cold</b> (hace frío), <b>It's sunny</b> (está soleado). La lluvia y la nieve van en presente continuo: <b>It's raining</b> (está lloviendo), <b>It's snowing</b> (está nevando). Pregunta: <b>What's the weather like?</b>",
   ex:[["It's very cold today.","its vé-ri kould tu-déi","Hoy hace mucho frío."],["It's raining.","its réi-ning","Está lloviendo."]],
   q:[{q:"«Hace calor»",o:["It's hot","It has hot","Is hot"],a:0,why:"Con el clima: It's…"},{q:"«Está nevando»",o:["It's snowing","It snows now","It's snow"],a:0,why:"Lo que pasa ahora: is + -ing."}]},
  {h:"Me gusta: I like + estación", b:"<b>I like summer.</b> = me gusta el verano. Con las estaciones no se pone «the». Para decir «en»: <b>in summer</b> (en verano), <b>in winter</b> (en invierno). <b>today</b> = hoy, <b>tomorrow</b> = mañana, <b>yesterday</b> = ayer.",
   ex:[["I like spring.","ái láik spring","Me gusta la primavera."],["In winter it snows a lot.","in uín-ter it snous a lot","En invierno nieva mucho."]],
   q:[{q:"«Me gusta el verano»",o:["I like summer","I like the summer's","Me like summer"],a:0,why:"Sin «the» y con I."},{q:"«En otoño» (Estados Unidos)",o:["in fall","on fall","at fall"],a:0,why:"in + estación."}]}
 ],
 d:{set:"Emma y Ana quieren hacer un picnic.", l:[
  ["Emma","What's the weather like today?","uáts de ué-der láik tu-déi","¿Qué tal el clima hoy?"],
  ["Ana","It's sunny and warm.","its sá-ni end uorm","Está soleado y templado."],
  ["Emma","Let's have a picnic in the park!","lets jav a pík-nik in de park","¡Hagamos un picnic en el parque!"],
  ["Ana","Good idea. What about tomorrow?","gud ai-día. uát a-báut tu-mó-rou","Buena idea. ¿Y mañana?"],
  ["Emma","Tomorrow it's going to rain.","tu-mó-rou its góu-ing tu rein","Mañana va a llover."],
  ["Ana","Then let's go today.","den lets gou tu-déi","Entonces vamos hoy."]]},
 s:[["What's the weather like","uáts de ué-der láik","¿Qué tal el clima?"],["It is very hot today","it is vé-ri jot tu-déi","Hoy hace mucho calor."],["It is raining","it is réi-ning","Está lloviendo."],["It is cold in winter","it is kould in uín-ter","En invierno hace frío."],["I like summer","ái láik sá-mer","Me gusta el verano."],["Tomorrow it will be cloudy","tu-mó-rou it uil bi kláu-di","Mañana va a estar nublado."],["It is windy","it is uín-di","Hace viento."]],
 c:"En Estados Unidos la temperatura se da en grados Fahrenheit: 32 °F son 0 °C y 86 °F son 30 °C. Para calcular rápido: resta 30 y divide entre 2."},
{t:"El cuerpo y la salud", goal:"Decir qué te duele, que estás enfermo o cansado, y pedir ayuda en la farmacia.",
 v:[["head","jed","cabeza"],["eye","ái","ojo"],["ear","íir","oreja"],["mouth","mauth","boca"],["tooth","tuuth","diente, muela","Plural: teeth."],["arm","arm","brazo"],["leg","leg","pierna"],["hand","jend","mano"],["stomach","stá-mak","estómago"],["doctor","dák-ter","doctor, doctora"],["pharmacy","fár-ma-si","farmacia"],["medicine","mé-di-sin","medicina"]],
 g:[
  {h:"Me duele: My … hurts / I have a …ache", b:"Hay dos formas. <b>My head hurts</b> = me duele la cabeza. Con <b>-ache</b>: <b>I have a headache</b>, <b>a stomachache</b>, <b>a toothache</b>. Con el cuerpo se usa <b>my</b> (mi), no «the».",
   ex:[["My leg hurts.","mai leg jerts","Me duele la pierna."],["I have a headache.","ái jav a jé-deik","Me duele la cabeza."]],
   q:[{q:"«Me duele el brazo»",o:["My arm hurts","The arm hurts me","I hurt arm"],a:0,why:"My + parte + hurts."},{q:"«I have a toothache» significa…",o:["Me duele una muela","Tengo un diente","Me lavé los dientes"],a:0,why:"tooth + ache = dolor de muela."}]},
  {h:"Estoy enfermo: I'm sick / I feel…", b:"<b>I'm sick</b> = estoy enfermo/a. <b>I feel tired</b> = me siento cansado/a. <b>I feel better</b> = me siento mejor. A alguien enfermo se le dice <b>Get well soon!</b>: que te mejores.",
   ex:[["I'm sick today.","áim sik tu-déi","Hoy estoy enfermo."],["Get well soon!","get uel suun","¡Que te mejores!"]],
   q:[{q:"«Me siento cansado»",o:["I feel tired","I'm feel tired","I feel tire"],a:0,why:"I feel + adjetivo."},{q:"A alguien enfermo le dices…",o:["Get well soon!","Enjoy your meal!","Have a nice trip!"],a:0,why:"Get well soon = que te mejores."}]}
 ],
 d:{set:"Ana entra a una farmacia.", l:[
  ["Farmacéutico","Hi, how can I help you?","jái, jáu ken ái jelp iu","Hola, ¿en qué le ayudo?"],
  ["Ana","I have a headache and I feel tired.","ái jav a jé-deik end ái fiil táierd","Me duele la cabeza y me siento cansada."],
  ["Farmacéutico","Do you have a fever?","du iu jav a fí-ver","¿Tiene fiebre?"],
  ["Ana","No, I don't.","nou, ái dount","No."],
  ["Farmacéutico","Take this medicine twice a day.","teik dis mé-di-sin tuáis a dei","Tome esta medicina dos veces al día."],
  ["Farmacéutico","Get well soon!","get uel suun","¡Que se mejore!"]]},
 s:[["My head hurts","mai jed jerts","Me duele la cabeza."],["I have a stomachache","ái jav a stá-ma-keik","Me duele el estómago."],["I am sick today","ái am sik tu-déi","Hoy estoy enfermo."],["Where is the pharmacy","uér is de fár-ma-si","¿Dónde está la farmacia?"],["I need a doctor","ái niid a dák-ter","Necesito un doctor."],["I feel better","ái fiil bé-ter","Me siento mejor."],["Get well soon","get uel suun","Que te mejores."]],
 c:"En Estados Unidos muchas medicinas que en México se compran sin receta, como varios antibióticos, necesitan receta médica (prescription). Las farmacias de cadena también venden comida, cosméticos y cosas para la casa."}
);

HARF.zh.units.push(
{t:"De compras y ropa", goal:"Pedir ropa por color y talla, preguntar si la tienen, probártela y regatear un poco.",
 v:[["买","mǎi","comprar"],["衣服","yīfu","ropa, prenda"],["裤子","kùzi","pantalón"],["鞋","xié","zapato"],["红色","hóngsè","rojo"],["蓝色","lánsè","azul"],["黑色","hēisè","negro"],["白色","báisè","blanco"],["大","dà","grande"],["号","hào","talla, número"],["便宜","piányi","barato"],["试试","shìshi","probar (se)"]],
 g:[
  {h:"Color + 的 + cosa", b:"El color va antes de la cosa, casi siempre con <b>的</b>: <b>红色的衣服</b> (ropa roja), <b>黑色的鞋</b> (zapatos negros). Con palabras cortas se puede quitar 的 y 色: <b>红衣服</b>, <b>白鞋</b>.",
   ex:[["我要红色的衣服。","wǒ yào hóngsè de yīfu.","Quiero la prenda roja."],["这双黑鞋很好看。","zhè shuāng hēi xié hěn hǎokàn.","Estos zapatos negros se ven muy bien."]],
   q:[{q:"«Pantalón azul» se dice…",o:["蓝色的裤子","裤子蓝色的","蓝裤子色"],a:0,why:"Color + 的 + cosa."},{q:"«白鞋» significa…",o:["zapatos blancos","zapatos negros","ropa blanca"],a:0,why:"白 = blanco y 鞋 = zapato."}]},
  {h:"¿Lo tiene? 有没有…？", b:"Para preguntar si tienen algo: <b>有没有…？</b> (¿tiene o no tiene…?) o <b>有…吗？</b>. Se responde <b>有</b> (sí hay) o <b>没有</b> (no hay). Para pedir otra talla: <b>有大一点的吗？</b> (¿hay uno un poco más grande?). <b>可以试试吗？</b> = ¿me lo puedo probar?",
   ex:[["有没有蓝色的？","yǒu méiyǒu lánsè de?","¿Lo tiene en azul?"],["有大一点的吗？","yǒu dà yìdiǎn de ma?","¿Hay uno un poco más grande?"]],
   q:[{q:"«No hay» se dice…",o:["没有","不有","没是"],a:0,why:"La negación de 有 siempre es 没有."},{q:"«可以试试吗？» significa…",o:["¿Me lo puedo probar?","¿Cuánto cuesta?","¿Lo tiene en rojo?"],a:0,why:"试试 = probar."}]}
 ],
 d:{set:"Ana compra ropa en una tienda de Pekín.", l:[
  ["Vendedor","你好！你想买什么？","nǐ hǎo! nǐ xiǎng mǎi shénme?","¡Hola! ¿Qué quieres comprar?"],
  ["Ana","我想买这件衣服。有没有蓝色的？","wǒ xiǎng mǎi zhè jiàn yīfu. yǒu méiyǒu lánsè de?","Quiero comprar esta prenda. ¿La tiene en azul?"],
  ["Vendedor","有。你穿几号？","yǒu. nǐ chuān jǐ hào?","Sí. ¿Qué talla usas?"],
  ["Ana","中号。可以试试吗？","zhōng hào. kěyǐ shìshi ma?","Mediana. ¿Me la puedo probar?"],
  ["Vendedor","可以。一百二十块。","kěyǐ. yìbǎi èrshí kuài.","Sí. Son ciento veinte yuanes."],
  ["Ana","有点儿贵。便宜一点吧！","yǒudiǎnr guì. piányi yìdiǎn ba!","Está un poco cara. ¡Déjemela más barata!"]]},
 s:[["我 想 买 衣服","wǒ xiǎng mǎi yīfu","Quiero comprar ropa."],["有 没有 蓝色 的","yǒu méiyǒu lánsè de","¿Lo tiene en azul?"],["我 要 红色 的","wǒ yào hóngsè de","Quiero el rojo."],["可以 试试 吗","kěyǐ shìshi ma","¿Me lo puedo probar?"],["这 个 太 大 了","zhè ge tài dà le","Este está demasiado grande."],["有 小 一点 的 吗","yǒu xiǎo yìdiǎn de ma","¿Hay uno un poco más chico?"],["便宜 一点 吧","piányi yìdiǎn ba","Déjemelo más barato."]],
 c:"En China casi todo se paga con el celular (WeChat Pay o Alipay). En los mercados se regatea; en los centros comerciales no. En la calle el yuan se dice «块» (kuài) y en los precios escritos «元» (yuán)."},
{t:"Mi casa", goal:"Describir tu casa: qué cuartos tiene, qué hay en cada uno y dónde está cada cosa.",
 v:[["房子","fángzi","casa (el edificio)"],["房间","fángjiān","cuarto"],["厨房","chúfáng","cocina"],["阳台","yángtái","balcón"],["卧室","wòshì","recámara"],["客厅","kètīng","sala"],["桌子","zhuōzi","mesa"],["椅子","yǐzi","silla"],["门","mén","puerta"],["窗户","chuānghu","ventana"],["床","chuáng","cama"],["沙发","shāfā","sofá"]],
 g:[
  {h:"Hay: lugar + 有 + cosa", b:"Para decir qué hay en un lugar, el lugar va primero: <b>我家有三个房间</b> (en mi casa hay tres cuartos). <b>客厅里有沙发</b> (en la sala hay un sofá). <b>里</b> (lǐ) = dentro. Negativo con <b>没有</b>: <b>厨房里没有桌子</b> (en la cocina no hay mesa).",
   ex:[["我家有两个洗手间。","wǒ jiā yǒu liǎng ge xǐshǒujiān.","En mi casa hay dos baños."],["房间里没有椅子。","fángjiān lǐ méiyǒu yǐzi.","En el cuarto no hay sillas."]],
   q:[{q:"«En la sala hay un sofá»",o:["客厅里有沙发","沙发有客厅里","有沙发客厅"],a:0,why:"Lugar + 有 + cosa."},{q:"«No hay mesa» se dice…",o:["没有桌子","不有桌子","桌子不"],a:0,why:"La negación de 有 es 没有."}]},
  {h:"¿Dónde está? cosa + 在 + lugar", b:"Para ubicar algo: <b>cosa + 在 + lugar</b>. <b>洗手间在哪儿？</b> (¿dónde está el baño?). <b>洗手间在厨房旁边</b> (el baño está junto a la cocina). <b>旁边</b> = al lado, <b>上</b> = encima, <b>下</b> = debajo.",
   ex:[["洗手间在哪儿？","xǐshǒujiān zài nǎr?","¿Dónde está el baño?"],["猫在床下。","māo zài chuáng xià.","El gato está debajo de la cama."]],
   q:[{q:"«¿Dónde está la cocina?»",o:["厨房在哪儿？","厨房有哪儿？","哪儿厨房在？"],a:0,why:"cosa + 在 + 哪儿."},{q:"«旁边» significa…",o:["al lado","debajo","dentro"],a:0,why:"旁边 = junto a."}]}
 ],
 d:{set:"Wang Ming le enseña su departamento a Ana.", l:[
  ["Wang Ming","欢迎！这是我家。","huānyíng! zhè shì wǒ jiā.","¡Bienvenida! Esta es mi casa."],
  ["Ana","真漂亮！有几个房间？","zhēn piàoliang! yǒu jǐ ge fángjiān?","¡Qué bonita! ¿Cuántos cuartos hay?"],
  ["Wang Ming","有两个卧室，一个客厅。","yǒu liǎng ge wòshì, yí ge kètīng.","Hay dos recámaras y una sala."],
  ["Ana","洗手间在哪儿？","xǐshǒujiān zài nǎr?","¿Dónde está el baño?"],
  ["Wang Ming","在厨房旁边。","zài chúfáng pángbiān.","Junto a la cocina."],
  ["Ana","你的沙发很舒服！","nǐ de shāfā hěn shūfu!","¡Tu sofá es muy cómodo!"]]},
 s:[["我 家 有 三 个 房间","wǒ jiā yǒu sān ge fángjiān","En mi casa hay tres cuartos."],["洗手间 在 哪儿","xǐshǒujiān zài nǎr","¿Dónde está el baño?"],["客厅 里 有 沙发","kètīng lǐ yǒu shāfā","En la sala hay un sofá."],["厨房 在 客厅 旁边","chúfáng zài kètīng pángbiān","La cocina está junto a la sala."],["房间 里 没有 桌子","fángjiān lǐ méiyǒu zhuōzi","En el cuarto no hay mesa."],["我 的 房间 很 小","wǒ de fángjiān hěn xiǎo","Mi cuarto es muy pequeño."],["你 的 房子 很 漂亮","nǐ de fángzi hěn piàoliang","Tu casa es muy bonita."]],
 c:"En las ciudades chinas mucha gente vive en edificios altos dentro de conjuntos cerrados (小区, xiǎoqū), con vigilancia y jardines. Al entrar a una casa es costumbre quitarse los zapatos y llevar un regalo pequeño, como fruta."},
{t:"El clima y las estaciones", goal:"Decir qué tiempo hace hoy y mañana, y hablar de las estaciones que te gustan.",
 v:[["天气","tiānqì","el clima, el tiempo"],["热","rè","caluroso"],["冷","lěng","frío"],["下雨","xià yǔ","llover"],["下雪","xià xuě","nevar"],["晴天","qíngtiān","día soleado"],["刮风","guā fēng","hacer viento"],["阴天","yīntiān","día nublado"],["春天","chūntiān","primavera"],["夏天","xiàtiān","verano"],["秋天","qiūtiān","otoño"],["冬天","dōngtiān","invierno"]],
 g:[
  {h:"¿Qué tiempo hace? 天气怎么样？", b:"<b>今天天气怎么样？</b> = ¿cómo está el clima hoy? Los adjetivos van con <b>很</b>, como en «我很好»: <b>今天很热</b> (hoy hace calor), <b>很冷</b> (hace frío). Llover y nevar son verbos: <b>下雨了</b> (está lloviendo), <b>下雪了</b> (está nevando). El <b>了</b> marca que ya empezó.",
   ex:[["今天很冷。","jīntiān hěn lěng.","Hoy hace frío."],["下雨了。","xià yǔ le.","Está lloviendo."]],
   q:[{q:"«Hoy hace calor»",o:["今天很热","今天是热","今天有热"],a:0,why:"El adjetivo va con 很, sin 是."},{q:"«下雪了» significa…",o:["Está nevando","Hace frío","Está nublado"],a:0,why:"下雪 = nevar."}]},
  {h:"Me gusta: 我喜欢; hoy y mañana", b:"<b>我喜欢夏天</b> = me gusta el verano; <b>我不喜欢冬天</b> = no me gusta el invierno. El tiempo va al principio: <b>明天会下雨</b> (mañana va a llover), <b>冬天很冷</b> (en invierno hace frío). <b>今天</b> = hoy, <b>明天</b> = mañana, <b>昨天</b> = ayer.",
   ex:[["我喜欢春天。","wǒ xǐhuan chūntiān.","Me gusta la primavera."],["明天会下雨。","míngtiān huì xià yǔ.","Mañana va a llover."]],
   q:[{q:"«No me gusta el invierno»",o:["我不喜欢冬天","我没喜欢冬天","我喜欢不冬天"],a:0,why:"不 va antes del verbo."},{q:"«明天» significa…",o:["mañana","hoy","ayer"],a:0,why:"今天 hoy, 明天 mañana, 昨天 ayer."}]}
 ],
 d:{set:"Ana y Wang Ming quieren ir al parque.", l:[
  ["Wang Ming","今天天气怎么样？","jīntiān tiānqì zěnmeyàng?","¿Cómo está el clima hoy?"],
  ["Ana","今天是晴天，不太热。","jīntiān shì qíngtiān, bú tài rè.","Hoy está soleado y no hace mucho calor."],
  ["Wang Ming","我们去公园吧！","wǒmen qù gōngyuán ba!","¡Vamos al parque!"],
  ["Ana","好啊。明天呢？","hǎo a. míngtiān ne?","Va. ¿Y mañana?"],
  ["Wang Ming","明天会下雨。","míngtiān huì xià yǔ.","Mañana va a llover."],
  ["Ana","那我们今天去吧。","nà wǒmen jīntiān qù ba.","Entonces vamos hoy."]]},
 s:[["今天 天气 怎么样","jīntiān tiānqì zěnmeyàng","¿Cómo está el clima hoy?"],["今天 很 热","jīntiān hěn rè","Hoy hace calor."],["下 雨 了","xià yǔ le","Está lloviendo."],["冬天 很 冷","dōngtiān hěn lěng","En invierno hace frío."],["我 喜欢 夏天","wǒ xǐhuan xiàtiān","Me gusta el verano."],["明天 会 下 雨","míngtiān huì xià yǔ","Mañana va a llover."],["今天 是 阴天","jīntiān shì yīntiān","Hoy está nublado."]],
 c:"Pekín tiene inviernos secos y helados y veranos calurosos y húmedos; en primavera llegan tormentas de arena del norte. En el sur, como en Cantón, casi nunca hace frío y llueve mucho."},
{t:"El cuerpo y la salud", goal:"Decir qué te duele, que no te sientes bien, y entender al doctor.",
 v:[["头","tóu","cabeza"],["眼睛","yǎnjing","ojo"],["耳朵","ěrduo","oreja"],["嘴","zuǐ","boca"],["牙","yá","diente, muela"],["手","shǒu","mano"],["腿","tuǐ","pierna"],["肚子","dùzi","panza"],["疼","téng","doler"],["药","yào","medicina"],["医院","yīyuàn","hospital"],["舒服","shūfu","cómodo, sentirse bien"]],
 g:[
  {h:"Me duele: parte + 疼", b:"<b>我头疼</b> = me duele la cabeza (literal: «yo, cabeza, duele»). <b>我肚子疼</b> = me duele la panza. Para decir «mucho»: <b>很疼</b>. Pregunta: <b>你哪儿疼？</b> (¿qué te duele?).",
   ex:[["我头很疼。","wǒ tóu hěn téng.","Me duele mucho la cabeza."],["你哪儿疼？","nǐ nǎr téng?","¿Qué te duele?"]],
   q:[{q:"«Me duele la pierna»",o:["我腿疼","我疼腿","我是腿疼"],a:0,why:"yo + parte + 疼."},{q:"«你哪儿疼？» significa…",o:["¿Qué te duele?","¿Dónde estás?","¿Estás bien?"],a:0,why:"哪儿 = dónde y 疼 = doler."}]},
  {h:"No me siento bien: 我不舒服 / 我病了", b:"<b>我不舒服</b> = no me siento bien. <b>我病了</b> = me enfermé, estoy enfermo/a. El doctor puede decir <b>你要多休息</b> (tienes que descansar más) o <b>多喝水</b> (toma mucha agua).",
   ex:[["我今天不舒服。","wǒ jīntiān bù shūfu.","Hoy no me siento bien."],["你要去医院。","nǐ yào qù yīyuàn.","Tienes que ir al hospital."]],
   q:[{q:"«No me siento bien»",o:["我不舒服","我没舒服","我舒服不"],a:0,why:"不 va antes del adjetivo."},{q:"«我病了» significa…",o:["Estoy enfermo","Estoy cansado","Estoy bien"],a:0,why:"病 = enfermedad; 了 marca el cambio."}]}
 ],
 d:{set:"Ana va al doctor.", l:[
  ["Doctor","你好，你哪儿不舒服？","nǐ hǎo, nǐ nǎr bù shūfu?","Hola, ¿qué tienes?"],
  ["Ana","我头疼，肚子也疼。","wǒ tóu téng, dùzi yě téng.","Me duele la cabeza y también la panza."],
  ["Doctor","发烧吗？","fā shāo ma?","¿Tienes fiebre?"],
  ["Ana","不发烧。","bù fā shāo.","No tengo fiebre."],
  ["Doctor","吃这个药，一天两次。","chī zhè ge yào, yì tiān liǎng cì.","Toma esta medicina, dos veces al día."],
  ["Ana","谢谢医生！","xièxie yīshēng!","¡Gracias, doctor!"]]},
 s:[["我 头 疼","wǒ tóu téng","Me duele la cabeza."],["我 肚子 很 疼","wǒ dùzi hěn téng","Me duele mucho la panza."],["你 哪儿 疼","nǐ nǎr téng","¿Qué te duele?"],["我 今天 不 舒服","wǒ jīntiān bù shūfu","Hoy no me siento bien."],["医院 在 哪儿","yīyuàn zài nǎr","¿Dónde está el hospital?"],["我 要 看 医生","wǒ yào kàn yīshēng","Necesito ver al doctor."],["你 要 多 休息","nǐ yào duō xiūxi","Tienes que descansar más."]],
 c:"En China mucha gente combina la medicina occidental con la medicina tradicional china (中医, zhōngyī). Es muy común que te recomienden beber agua caliente para casi cualquier malestar."}
);
HARF.ar.units.push(
{t:"De compras y ropa", goal:"Pedir ropa por color y talla, preguntar si la tienen y decir que te la llevas.",
 v:[["قَمِيص","qamīṣ","camisa"],["بِنْطَال","binṭāl","pantalón"],["حِذَاء","ḥiḏāʾ","zapatos"],["فُسْتَان","fustān","vestido"],["أَحْمَر","aḥmar","rojo","Femenino: حَمْرَاء (ḥamrāʾ)."],["أَزْرَق","azraq","azul","Femenino: زَرْقَاء (zarqāʾ)."],["أَسْوَد","aswad","negro","Femenino: سَوْدَاء (sawdāʾ)."],["أَبْيَض","abyaḍ","blanco","Femenino: بَيْضَاء (bayḍāʾ)."],["كَبِير","kabīr","grande"],["صَغِير","ṣaġīr","pequeño"],["مَقَاس","maqās","talla"],["بِكَمْ","bikam","¿a cuánto?, ¿cuánto cuesta?"]],
 g:[
  {h:"El adjetivo va después", b:"En árabe el adjetivo va <b>después</b> del sustantivo: <b>قَمِيص أَزْرَق</b> (camisa azul). Si el sustantivo lleva <b>الـ</b>, el adjetivo también: <b>الْقَمِيصُ الْأَزْرَق</b> (la camisa azul). Los colores tienen forma femenina: أَحْمَر → <b>حَمْرَاء</b>; con un sustantivo femenino como سَيَّارَة (coche): <b>سَيَّارَة حَمْرَاء</b>.",
   tb:[["Masculino","Femenino","Español"],["أَحْمَر","حَمْرَاء","rojo, roja"],["أَزْرَق","زَرْقَاء","azul"],["أَبْيَض","بَيْضَاء","blanco, blanca"]],
   ex:[["أُرِيدُ قَمِيصًا أَبْيَض.","urīdu qamīṣan abyaḍ.","Quiero una camisa blanca."],["الْفُسْتَانُ الْأَحْمَرُ جَمِيل.","al-fustānu al-aḥmaru jamīl.","El vestido rojo es bonito."]],
   q:[{q:"«Pantalón negro» se dice…",o:["بِنْطَال أَسْوَد","أَسْوَد بِنْطَال","بِنْطَال سَوْدَاء"],a:0,why:"El adjetivo va después y concuerda: بِنْطَال es masculino."},{q:"El femenino de أَحْمَر es…",o:["حَمْرَاء","أَحْمَرَة","حُمْر"],a:0,why:"Los colores hacen el femenino con el patrón فَعْلَاء."}]},
  {h:"¿Tienen…? هَلْ عِنْدَكُمْ…؟", b:"En una tienda: <b>هَلْ عِنْدَكُمْ…؟</b> = ¿tienen…? Se responde <b>نَعَم، عِنْدَنَا</b> (sí, tenemos) o <b>لَيْسَ عِنْدَنَا</b> (no tenemos). Más grande: <b>أَكْبَر</b>; más chico: <b>أَصْغَر</b>. <b>بِكَمْ؟</b> = ¿a cuánto?",
   ex:[["هَلْ عِنْدَكُمْ مَقَاس أَكْبَر؟","hal ʿindakum maqās akbar?","¿Tienen una talla más grande?"],["بِكَمْ هٰذَا الْحِذَاء؟","bikam hāḏā al-ḥiḏāʾ?","¿A cuánto están estos zapatos?"]],
   q:[{q:"«¿Tienen…?» se dice…",o:["هَلْ عِنْدَكُمْ…؟","هَلْ أَنْتَ…؟","مَا هٰذَا؟"],a:0,why:"عِنْدَ = tener; ـكُمْ = ustedes."},{q:"«أَصْغَر» significa…",o:["más chico","muy chico","chico"],a:0,why:"El patrón أَفْعَل forma el comparativo."}]}
 ],
 d:{set:"Ana compra una camisa en un centro comercial de Dubái.", l:[
  ["Vendedor","أَهْلًا وَسَهْلًا! كَيْفَ أُسَاعِدُكِ؟","ahlan wa-sahlan! kayfa usāʿiduki?","¡Bienvenida! ¿En qué le ayudo?"],
  ["Ana","هَلْ عِنْدَكُمْ هٰذَا الْقَمِيصُ بِاللَّوْنِ الْأَزْرَق؟","hal ʿindakum hāḏā al-qamīṣu bil-lawni al-azraq?","¿Tienen esta camisa en azul?"],
  ["Vendedor","نَعَم. مَا مَقَاسُكِ؟","naʿam. mā maqāsuki?","Sí. ¿Qué talla usa?"],
  ["Ana","مُتَوَسِّط. بِكَمْ هُوَ؟","mutawassiṭ. bikam huwa?","Mediana. ¿Cuánto cuesta?"],
  ["Vendedor","مِئَةُ دِرْهَم.","miʾatu dirham.","Cien dírhams."],
  ["Ana","حَسَنًا، سَآخُذُهُ.","ḥasanan, saʾāḫuḏuhu.","Muy bien, me la llevo."]]},
 s:[["أُرِيدُ قَمِيصًا أَزْرَق","urīdu qamīṣan azraq","Quiero una camisa azul."],["هَلْ عِنْدَكُمْ مَقَاس أَصْغَر","hal ʿindakum maqās aṣġar","¿Tienen una talla más chica?"],["بِكَمْ هٰذَا الْفُسْتَان","bikam hāḏā al-fustān","¿A cuánto está este vestido?"],["هٰذَا الْحِذَاءُ كَبِير","hāḏā al-ḥiḏāʾu kabīr","Estos zapatos están grandes."],["الْقَمِيصُ الْأَبْيَضُ جَمِيل","al-qamīṣu al-abyaḍu jamīl","La camisa blanca es bonita."],["سَآخُذُ هٰذَا الْقَمِيص","saʾāḫuḏu hāḏā al-qamīṣ","Me llevo esta camisa."],["لَيْسَ عِنْدَنَا بِنْطَال أَسْوَد","laysa ʿindanā binṭāl aswad","No tenemos pantalón negro."]],
 c:"En Dubái los centros comerciales son enormes y tienen aire acondicionado todo el año; en los zocos tradicionales (sūq) se regatea. En muchos países árabes las tiendas cierran un rato el viernes al mediodía, durante la oración."},
{t:"Mi casa", goal:"Describir tu casa: qué cuartos tiene, qué hay en cada uno y dónde está cada cosa.",
 v:[["شَقَّة","šaqqa","departamento"],["غُرْفَة","ġurfa","cuarto"],["مَطْبَخ","maṭbaḫ","cocina"],["خِزَانَة","ḫizāna","clóset"],["غُرْفَةُ النَّوْم","ġurfatu an-nawm","recámara"],["صَالَة","ṣāla","sala"],["طَاوِلَة","ṭāwila","mesa"],["كُرْسِيّ","kursiyy","silla"],["دَرَج","daraj","escaleras"],["نَافِذَة","nāfiḏa","ventana"],["سَرِير","sarīr","cama"],["كَنَبَة","kanaba","sofá"]],
 g:[
  {h:"Hay: فِي + lugar + cosa", b:"Para decir «hay» se pone <b>فِي</b> + lugar + cosa: <b>فِي الْبَيْتِ ثَلَاثُ غُرَف</b> (en la casa hay tres cuartos). También se usa <b>يُوجَد</b>: <b>يُوجَدُ سَرِيرٌ فِي الْغُرْفَة</b> (hay una cama en el cuarto). Negativo: <b>لَا يُوجَد</b>.",
   ex:[["فِي الْمَطْبَخِ طَاوِلَة.","fī al-maṭbaḫi ṭāwila.","En la cocina hay una mesa."],["لَا يُوجَدُ حَمَّامٌ هُنَا.","lā yūjadu ḥammāmun hunā.","Aquí no hay baño."]],
   q:[{q:"«En el cuarto hay una cama»",o:["فِي الْغُرْفَةِ سَرِير","الْغُرْفَةُ فِي سَرِير","سَرِيرٌ الْغُرْفَة"],a:0,why:"فِي + lugar + cosa."},{q:"«لَا يُوجَد» significa…",o:["no hay","hay","¿hay?"],a:0,why:"لَا niega a يُوجَد."}]},
  {h:"Mi casa, tu casa: ـِي, ـُكَ, ـُكِ", b:"Lo mío y lo tuyo se pegan al final: <b>بَيْتِي</b> (mi casa), <b>بَيْتُكَ</b> (tu casa, a un hombre), <b>بَيْتُكِ</b> (tu casa, a una mujer). Si la palabra termina en ة, esta se vuelve ت: غُرْفَة → <b>غُرْفَتِي</b> (mi cuarto).",
   ex:[["بَيْتِي صَغِير.","baytī ṣaġīr.","Mi casa es pequeña."],["غُرْفَتُكِ جَمِيلَة.","ġurfatuki jamīla.","Tu cuarto es bonito (a una mujer)."]],
   q:[{q:"«Mi cuarto» se dice…",o:["غُرْفَتِي","غُرْفَةِي","غُرْفِي"],a:0,why:"La ة se vuelve ت antes del sufijo."},{q:"«بَيْتُكَ» significa…",o:["tu casa (a un hombre)","mi casa","su casa (de ella)"],a:0,why:"ـكَ = tu, a un hombre."}]}
 ],
 d:{set:"Sami le enseña su departamento a Ana.", l:[
  ["Sami","أَهْلًا! هٰذِهِ شَقَّتِي.","ahlan! hāḏihi šaqqatī.","¡Hola! Este es mi departamento."],
  ["Ana","جَمِيلَة جِدًّا! كَمْ غُرْفَةً فِيهَا؟","jamīla jiddan! kam ġurfatan fīhā?","¡Muy bonito! ¿Cuántos cuartos tiene?"],
  ["Sami","فِيهَا غُرْفَتَا نَوْم وَصَالَة.","fīhā ġurfatā nawm wa-ṣāla.","Tiene dos recámaras y una sala."],
  ["Ana","أَيْنَ الْحَمَّام؟","ayna al-ḥammām?","¿Dónde está el baño?"],
  ["Sami","بِجَانِبِ الْمَطْبَخ.","bi-jānibi al-maṭbaḫ.","Junto a la cocina."],
  ["Ana","الْكَنَبَةُ مُرِيحَةٌ جِدًّا!","al-kanabatu murīḥatun jiddan!","¡El sofá es muy cómodo!"]]},
 s:[["فِي الشَّقَّةِ ثَلَاثُ غُرَف","fī aš-šaqqati ṯalāṯu ġuraf","En el departamento hay tres cuartos."],["أَيْنَ الْحَمَّام","ayna al-ḥammām","¿Dónde está el baño?"],["فِي الْمَطْبَخِ طَاوِلَة","fī al-maṭbaḫi ṭāwila","En la cocina hay una mesa."],["الْحَمَّامُ بِجَانِبِ الْمَطْبَخ","al-ḥammāmu bi-jānibi al-maṭbaḫ","El baño está junto a la cocina."],["غُرْفَتِي صَغِيرَة","ġurfatī ṣaġīra","Mi cuarto es pequeño."],["لَا يُوجَدُ سَرِير","lā yūjadu sarīr","No hay cama."],["بَيْتُكَ جَمِيل","baytuka jamīl","Tu casa es bonita."]],
 c:"En muchas casas árabes hay una sala para recibir visitas, el «majlis», con cojines o sillones a lo largo de las paredes. Al invitado se le ofrece café árabe con cardamomo y dátiles."},
{t:"El clima y las estaciones", goal:"Decir qué tiempo hace hoy y mañana, y hablar de las estaciones que te gustan.",
 v:[["طَقْس","ṭaqs","el clima, el tiempo"],["حَارّ","ḥārr","caluroso"],["بَارِد","bārid","frío"],["مَطَر","maṭar","lluvia"],["ثَلْج","ṯalj","nieve"],["شَمْس","šams","sol"],["رِيَاح","riyāḥ","viento"],["غَائِم","ġāʾim","nublado"],["الرَّبِيع","ar-rabīʿ","la primavera"],["الصَّيْف","aṣ-ṣayf","el verano"],["الْخَرِيف","al-ḫarīf","el otoño"],["الشِّتَاء","aš-šitāʾ","el invierno"]],
 g:[
  {h:"¿Qué tiempo hace? كَيْفَ الطَّقْس؟", b:"<b>كَيْفَ الطَّقْسُ الْيَوْم؟</b> = ¿cómo está el clima hoy? Se responde sin verbo «ser»: <b>الطَّقْسُ حَارّ</b> (hace calor), <b>الطَّقْسُ بَارِد</b> (hace frío). Para la lluvia hay un verbo: <b>السَّمَاءُ تُمْطِر</b> (está lloviendo, literal: «el cielo llueve»).",
   ex:[["الطَّقْسُ حَارٌّ جِدًّا الْيَوْم.","aṭ-ṭaqsu ḥārrun jiddan al-yawm.","Hoy hace mucho calor."],["السَّمَاءُ تُمْطِر.","as-samāʾu tumṭir.","Está lloviendo."]],
   q:[{q:"«Hace frío» se dice…",o:["الطَّقْسُ بَارِد","الطَّقْسُ حَارّ","الطَّقْسُ غَائِم"],a:0,why:"بَارِد = frío."},{q:"«تُمْطِر» significa…",o:["está lloviendo","está nevando","hace sol"],a:0,why:"Viene de مَطَر, lluvia."}]},
  {h:"Me gusta: أُحِبُّ; hoy y mañana", b:"<b>أُحِبُّ الصَّيْف</b> = me gusta (amo) el verano; <b>لَا أُحِبُّ الشِّتَاء</b> = no me gusta el invierno. Las estaciones llevan الـ, y «en» es <b>فِي</b>: <b>فِي الصَّيْف</b>. <b>الْيَوْم</b> = hoy, <b>غَدًا</b> = mañana, <b>أَمْس</b> = ayer.",
   ex:[["أُحِبُّ الرَّبِيع.","uḥibbu ar-rabīʿ.","Me gusta la primavera."],["غَدًا سَيَكُونُ الطَّقْسُ بَارِدًا.","ġadan sayakūnu aṭ-ṭaqsu bāridan.","Mañana va a hacer frío."]],
   q:[{q:"«No me gusta el verano»",o:["لَا أُحِبُّ الصَّيْف","لَيْسَ أُحِبُّ الصَّيْف","أُحِبُّ لَا الصَّيْف"],a:0,why:"لَا va antes del verbo en presente."},{q:"«غَدًا» significa…",o:["mañana","hoy","ayer"],a:0,why:"الْيَوْم hoy, غَدًا mañana, أَمْس ayer."}]}
 ],
 d:{set:"Lina y Ana quieren ir a la playa.", l:[
  ["Lina","كَيْفَ الطَّقْسُ الْيَوْم؟","kayfa aṭ-ṭaqsu al-yawm?","¿Cómo está el clima hoy?"],
  ["Ana","مُشْمِسٌ وَحَارّ.","mušmisun wa-ḥārr.","Soleado y caluroso."],
  ["Lina","هَيَّا نَذْهَبْ إِلَى الْبَحْر!","hayyā naḏhab ilā al-baḥr!","¡Vamos a la playa!"],
  ["Ana","فِكْرَةٌ جَمِيلَة. وَغَدًا؟","fikratun jamīla. wa-ġadan?","Buena idea. ¿Y mañana?"],
  ["Lina","غَدًا سَتُمْطِر.","ġadan satumṭir.","Mañana va a llover."],
  ["Ana","إِذَنْ نَذْهَبُ الْيَوْم.","iḏan naḏhabu al-yawm.","Entonces vamos hoy."]]},
 s:[["كَيْفَ الطَّقْسُ الْيَوْم","kayfa aṭ-ṭaqsu al-yawm","¿Cómo está el clima hoy?"],["الطَّقْسُ حَارّ","aṭ-ṭaqsu ḥārr","Hace calor."],["السَّمَاءُ تُمْطِر","as-samāʾu tumṭir","Está lloviendo."],["الشِّتَاءُ بَارِد","aš-šitāʾu bārid","El invierno es frío."],["أُحِبُّ الصَّيْف","uḥibbu aṣ-ṣayf","Me gusta el verano."],["غَدًا سَتُمْطِر","ġadan satumṭir","Mañana va a llover."],["الطَّقْسُ غَائِمٌ الْيَوْم","aṭ-ṭaqsu ġāʾimun al-yawm","Hoy está nublado."]],
 c:"En el Golfo, de junio a septiembre se pasa de los 45 °C y mucha vida se hace de noche. En el Levante (Líbano, Siria, Jordania) sí hay invierno, y en las montañas nieva."},
{t:"El cuerpo y la salud", goal:"Decir qué te duele, que estás enfermo o cansado, y pedir ayuda en la farmacia.",
 v:[["رَأْس","raʾs","cabeza"],["عَيْن","ʿayn","ojo"],["أُذُن","uḏun","oreja"],["فَم","fam","boca"],["سِنّ","sinn","diente, muela"],["يَد","yad","mano"],["رِجْل","rijl","pierna"],["بَطْن","baṭn","panza"],["طَبِيب","ṭabīb","doctor"],["صَيْدَلِيَّة","ṣaydaliyya","farmacia"],["دَوَاء","dawāʾ","medicina"],["مَرِيض","marīḍ","enfermo","Femenino: مَرِيضَة (marīḍa)."]],
 g:[
  {h:"Me duele: عِنْدِي أَلَمٌ فِي…", b:"<b>عِنْدِي أَلَمٌ فِي رَأْسِي</b> = me duele la cabeza (literal: «tengo dolor en mi cabeza»). La fórmula es <b>عِنْدِي أَلَمٌ فِي</b> + parte + <b>ـِي</b>. Más corto: <b>رَأْسِي يُؤْلِمُنِي</b> (mi cabeza me duele).",
   ex:[["عِنْدِي أَلَمٌ فِي بَطْنِي.","ʿindī alamun fī baṭnī.","Me duele la panza."],["سِنِّي يُؤْلِمُنِي.","sinnī yuʾlimunī.","Me duele la muela."]],
   q:[{q:"«Me duele la mano»",o:["عِنْدِي أَلَمٌ فِي يَدِي","عِنْدِي يَدِي أَلَم","يَدٌ أَلَمِي"],a:0,why:"عِنْدِي أَلَمٌ فِي + parte + ـِي."},{q:"«أَلَم» significa…",o:["dolor","mano","medicina"],a:0,why:"أَلَم = dolor."}]},
  {h:"Estoy enfermo: أَنَا مَرِيض / مَرِيضَة", b:"<b>أَنَا مَرِيض</b> (hombre) o <b>أَنَا مَرِيضَة</b> (mujer) = estoy enfermo/a. <b>أَنَا مُتْعَب</b> / <b>مُتْعَبَة</b> = estoy cansado/a. A alguien enfermo se le dice <b>سَلَامَتُكَ</b> (a un hombre) o <b>سَلَامَتُكِ</b> (a una mujer): que te mejores.",
   ex:[["أَنَا مَرِيضَةٌ الْيَوْم.","anā marīḍatun al-yawm.","Hoy estoy enferma."],["سَلَامَتُكَ!","salāmatuka!","¡Que te mejores!"]],
   q:[{q:"Una mujer dice «estoy cansada»:",o:["أَنَا مُتْعَبَة","أَنَا مُتْعَب","أَنْتِ مُتْعَبَة"],a:0,why:"El femenino lleva ة."},{q:"A un amigo enfermo le dices…",o:["سَلَامَتُكَ","شُكْرًا","مَعَ السَّلَامَة"],a:0,why:"سَلَامَتُكَ = que te mejores."}]}
 ],
 d:{set:"Ana entra a una farmacia.", l:[
  ["Farmacéutico","مَسَاءُ الْخَيْر، تَفَضَّلِي.","masāʾu al-ḫayr, tafaḍḍalī.","Buenas tardes, dígame."],
  ["Ana","عِنْدِي أَلَمٌ فِي رَأْسِي.","ʿindī alamun fī raʾsī.","Me duele la cabeza."],
  ["Farmacéutico","هَلْ عِنْدَكِ حَرَارَة؟","hal ʿindaki ḥarāra?","¿Tiene fiebre?"],
  ["Ana","لَا، لٰكِنِّي مُتْعَبَة.","lā, lākinnī mutʿaba.","No, pero estoy cansada."],
  ["Farmacéutico","خُذِي هٰذَا الدَّوَاءَ مَرَّتَيْنِ فِي الْيَوْم.","ḫuḏī hāḏā ad-dawāʾa marratayni fī al-yawm.","Tome esta medicina dos veces al día."],
  ["Ana","شُكْرًا جَزِيلًا.","šukran jazīlan.","Muchas gracias."]]},
 s:[["عِنْدِي أَلَمٌ فِي رَأْسِي","ʿindī alamun fī raʾsī","Me duele la cabeza."],["أَنَا مَرِيضٌ الْيَوْم","anā marīḍun al-yawm","Hoy estoy enfermo."],["أَيْنَ الصَّيْدَلِيَّة","ayna aṣ-ṣaydaliyya","¿Dónde está la farmacia?"],["أُرِيدُ طَبِيبًا","urīdu ṭabīban","Quiero un doctor."],["أَنَا مُتْعَبٌ جِدًّا","anā mutʿabun jiddan","Estoy muy cansado."],["خُذْ هٰذَا الدَّوَاء","ḫuḏ hāḏā ad-dawāʾ","Toma esta medicina."],["سِنِّي يُؤْلِمُنِي","sinnī yuʾlimunī","Me duele la muela."]],
 c:"En los países árabes, al saber que alguien está enfermo se le dice «سَلَامَتُكَ», y la respuesta es «اللّٰهُ يُسَلِّمُكَ» (que Dios te proteja). Visitar a un enfermo (ʿiyādat al-marīḍ) se considera una obligación social importante."}
);

