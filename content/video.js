/* v212 · guiones de los videos de clase (window.HVD[idioma][unidad]). Se editan aquí y se arma content/video.js con build.py. */
window.HVD={
tr:{0:{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola! Soy {mz}. En este video te enseño a saludar en turco y a decir cómo te llamas.","Son tres cosas: saludar, decir tu nombre y decir quién eres."]},
 {k:"words",v:[0,1,2,3],e:["👋","🌅","🌙","🙏"],say:"Primero, cuatro palabras que vas a usar todos los días. Escucha cada una y repítela en voz alta."},
 {k:"chat",l:[0,1,2,3],say:"Ahora mira: Ana conoce a Mehmet en una reunión. Fíjate cómo se saludan."},
 {k:"build",say:"Para decir tu nombre, en turco dices «mi nombre es». Nombre es ad, y para decir «mi» se pega -ım al final.",
  rows:[{x:"Benim ad{ım} Carlos.",r:"bé-nim a-dı́m kar-lós",es:"Me llamo Carlos."},{x:"Senin ad{ın} ne?",r:"sé-nin a-dı́n ne",es:"¿Cómo te llamas?",n:"Y para preguntar «tu nombre», cambias la terminación por -ın."}]},
 {k:"build",say:"Para decir «soy», el turco no usa una palabra aparte: pega un final al sustantivo.",
  rows:[{x:"Ben öğretmen{im}.",r:"ben öö-ret-mé-nim",es:"Soy maestra."},{x:"Ben öğrenci{yim}.",r:"ben öö-ren-yí-yim",es:"Soy estudiante.",n:"Si la palabra termina en vocal, se mete una y para que suene bonito."},{x:"Sen doktor{sun}.",r:"sen dok-tór-sun",es:"Eres doctor.",n:"Y para decir «eres», el final es -sun."}]},
 {k:"pick",say:"Tu turno. ¿Cómo dices «Soy estudiante»?",q:"¿Cómo dices «Soy estudiante»?",o:["Ben öğrenciyim.","Benim adım öğrenci."],a:0,why:"La segunda diría «mi nombre es estudiante»."},
 {k:"end",pts:["Saludar: Merhaba, Günaydın, İyi akşamlar","Tu nombre: Benim adım…","Quién eres: Ben öğretmenim"],say:"¡Listo! Ya sabes lo básico. Ahora vamos a practicarlo en la clase."}]}},
en:{0:{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola! Soy {mz}. Hoy aprendes a saludar en inglés, a presentarte y a usar el verbo to be.","To be es un solo verbo que en español vale por dos: ser y estar."]},
 {k:"words",v:[0,2,4,11],e:["👋","🌅","🙏","🤝"],say:"Primero, cuatro frases que vas a usar todo el tiempo. Escucha y repite."},
 {k:"chat",l:[0,1,2,3,4,5],say:"Ahora mira: Ana conoce a Mike en una clase. Fíjate cómo se presentan."},
 {k:"build",say:"To be cambia según quién habla: I am, she is, we are.",
  rows:[{x:"She {is} tired.",r:"shi is táierd",es:"Ella está cansada."},{x:"We {are} friends.",r:"ui ar frends",es:"Somos amigos."},{x:"I{'m} a student.",r:"áim a stiú-dent",es:"Soy estudiante.",n:"Y al hablar se juntan: I am se dice I'm."}]},
 {k:"build",say:"Cuando dices qué eres, en inglés va un artículo antes de la profesión: a, o an si la palabra empieza con vocal.",
  rows:[{x:"I'm {a} student.",r:"áim a stiú-dent",es:"Soy estudiante."},{x:"I'm {an} engineer.",r:"áim an en-yi-níir",es:"Soy ingeniero."}],after:"En español no lo ponemos, por eso es fácil olvidarlo."},
 {k:"pick",say:"Tu turno. ¿Cómo dices «Soy ingeniero»?",q:"¿Cómo dices «Soy ingeniero»?",o:["I'm engineer.","I'm an engineer.","I am a engineer."],a:1,why:"Engineer empieza con vocal, por eso va an."},
 {k:"end",pts:["Saludar: Hello, Good morning","Presentarte: I'm Ana · Nice to meet you","To be: I am, she is, we are"],say:"¡Muy bien! Ya tienes la base. Vamos a practicarlo en la clase."}]}},
fr:{0:{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola! Soy {mz}. Hoy aprendes a saludar en francés, a decir tu nombre y a usar el verbo être.","Être, igual que en inglés, sirve para ser y para estar."]},
 {k:"words",v:[0,2,4,11],e:["👋","🌙","🙏","🤝"],say:"Primero, cuatro palabras para cualquier saludo. Escucha y repite."},
 {k:"chat",l:[0,1,2,3,4,5],say:"Ahora mira: Ana conoce a Léa en una clase. Fíjate cómo se presentan."},
 {k:"build",say:"Para decir tu nombre, en francés dices literalmente «yo me llamo».",
  rows:[{x:"Je {m'appelle} Carlos.",r:"zhe ma-pél kar-lós",es:"Me llamo Carlos."},{x:"Tu {t'appelles} comment ?",r:"tü ta-pél ko-mán",es:"¿Cómo te llamas?",n:"Y para preguntarle a alguien, cambias m' por t'."}]},
 {k:"build",say:"Ahora el verbo être: cambia según la persona.",
  rows:[{x:"Je {suis} étudiant.",r:"zhe süi-ze-tü-dián",es:"Soy estudiante."},{x:"Elle {est} fatiguée.",r:"el e fa-ti-gué",es:"Ella está cansada."},{x:"Nous {sommes} amis.",r:"nu som-za-mí",es:"Somos amigos."}],after:"Ojo: la s final casi nunca suena, pero se une con la vocal que sigue."},
 {k:"pick",say:"Tu turno. ¿Cómo dices «Soy estudiante»?",q:"¿Cómo dices «Soy estudiante»?",o:["Je suis étudiant.","Je m'appelle étudiant."],a:0,why:"Je m'appelle es solo para tu nombre."},
 {k:"end",pts:["Saludar: Bonjour, Bonsoir, Salut","Tu nombre: Je m'appelle…","Être: je suis, elle est, nous sommes"],say:"¡Bravo! Ya tienes lo básico. Vamos a practicarlo en la clase."}]}},
zh:{0:{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola! Soy {mz}. Antes de hablar chino tienes que conocer su secreto: los tonos.","La misma sílaba, dicha con otra melodía, es otra palabra. Mira."]},
 {k:"tones",v:[0,1,2,3],say:"Estas son las cuatro formas de decir ma. Fíjate cómo se mueve la línea.",
  n:["Primer tono: la voz va alta y plana.","Segundo tono: sube, como cuando preguntas ¿qué?","Tercer tono: baja y luego sube un poco.","Cuarto tono: cae fuerte, como cuando das una orden."]},
 {k:"pick",say:"Tu turno. Escucha y elige qué tono es.",play:"马",q:"¿Qué escuchaste?",o:["mā","mǎ","mà"],a:1,sa:"马",t:9000,why:"Es mǎ, caballo: la voz baja y sube."},
 {k:"build",say:"Ahora una frase famosa para practicar: casi todo es ma, y solo cambian los tonos.",
  rows:[{x:"妈妈骂马吗？",r:"māma mà mǎ ma?",es:"¿Mamá regaña al caballo?"},{x:"你好",r:"nǐ hǎo",es:"Hola",n:"Y un truco: cuando van dos terceros tonos seguidos, el primero sube. Por eso nǐ hǎo se dice ní hǎo."}]},
 {k:"words",v:[6,7,8],e:["🚶","🐭","☀️"],rep:0,say:"Ojo con el pinyin: la q suena parecido a «ch», la x es una «sh» suave y la r se parece a la r del inglés."},
 {k:"end",pts:["4 tonos: plano, sube, baja y sube, cae","Mismo sonido con otro tono = otra palabra","Pinyin: q, x y r no suenan como en español"],say:"¡Excelente! Ya conoces el secreto. Ahora practícalo en la clase."}]}},
ar:{0:{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola! Soy {mz}. El árabe parece difícil, pero tiene tres reglas que lo hacen fácil.","Se lee de derecha a izquierda, las letras se unen, y las vocales cortas son rayitas."]},
 {k:"rtl",w:11,L:[["ب","b"],["ي","y"],["ت","t"]],say:"Mira esta palabra. Empieza a leer por la derecha.",after:"Las tres letras se juntan en una sola palabra: bayt, casa."},
 {k:"letters",v:[0,1,2,3,4],say:"Ahora fíjate: estas cinco letras tienen la misma forma. Solo cambian los puntos.",
  n:["Un punto abajo: b.","Dos puntos arriba: t.","Tres puntos arriba: th, como en inglés think.","Un punto arriba: n.","Dos puntos abajo: y."]},
 {k:"letters",v:[5,6,7],say:"Las vocales cortas son rayitas sobre o bajo la letra.",n:["Una rayita arriba es a: ba.","Una rayita abajo es i: bi.","Un ganchito arriba es u: bu."]},
 {k:"words",v:[10,11],e:["👧","🏠"],say:"Con esto ya lees tus primeras palabras. Escucha y repite."},
 {k:"end",pts:["Se lee de derecha a izquierda","Los puntos cambian la letra: ب ت ث ن ي","Vocales cortas: rayita arriba a, abajo i, gancho u"],say:"¡Muy bien! Ya sabes leer tus primeras palabras. Vamos a la clase."}]}}
};

/* v213 · guiones de las unidades 2 y 3 de cada idioma (se suman a window.HVD) */
(function(D){const add=(l,u,o)=>{(D[l]=D[l]||{})[u]=o};
add("tr",1,{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola otra vez! Hoy aprendes a decir de dónde eres en turco, a preguntar y a decir que no.","Vas a ver que el turco pega pedacitos a las palabras, como piezas de Lego."]},
 {k:"words",v:[5,4,8,11],e:["🌎","🇲🇽","🙅","✨"],say:"Primero, cuatro palabras clave. Escucha y repite."},
 {k:"chat",l:[0,1,2,3],say:"Mira: Carlos toma un taxi en Estambul y el taxista le pregunta de dónde es."},
 {k:"build",say:"Para preguntar sí o no, el turco agrega una palabrita: mi.",
  rows:[{x:"Meksikalı {mısın}?",r:"mek-si-ka-lı́ mı-sın",es:"¿Eres mexicano?"},{x:"İstanbul güzel {mi}?",r:"is-tán-bul gü-zél mi",es:"¿Estambul es bonito?",n:"Su vocal cambia para combinar con la palabra de antes: mi, mı, mu o mü."}]},
 {k:"build",say:"Para decir que no eres algo, usas değil.",
  rows:[{x:"Ben Türk {değilim}, Meksikalıyım.",r:"ben türk de-í-lim mek-si-ka-lı́-yım",es:"No soy turco, soy mexicano."},{x:"Ben Guadalajara{lı}yım.",r:"ben gua-da-la-ja-ra-lı́-yım",es:"Soy de Guadalajara.",n:"Y para decir de qué ciudad eres, pegas -lı al nombre del lugar."}]},
 {k:"pick",say:"Tu turno. ¿Cómo dices «No soy turista»?",q:"¿Cómo dices «No soy turista»?",o:["Turist değilim.","Turist mi değil."],a:0,why:"Değilim es «no soy». Mi solo sirve para preguntar."},
 {k:"end",pts:["Preguntar sí o no: … mi?","Negar: değilim","De dónde eres: Meksikalıyım, Guadalajaralıyım"],say:"¡Muy bien! Ahora vamos a practicarlo en la clase."}]});
add("tr",2,{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola! Hoy aprendes los números en turco, a decir tu edad y a regatear en un bazar.","Los números turcos son súper lógicos. Te va a gustar."]},
 {k:"words",v:[0,1,2,3,4],e:["1️⃣","2️⃣","3️⃣","4️⃣","5️⃣"],rep:0,say:"Primero, del uno al cinco. Escucha y repite."},
 {k:"words",v:[9,10,11],e:["🔟","2️⃣0️⃣","💯"],say:"Ahora diez, veinte y cien."},
 {k:"build",say:"Los números grandes se arman como bloques: primero las decenas y luego las unidades, sin «y» en medio.",
  rows:[{x:"{otuz} {beş}",r:"o-túz besh",es:"30 + 5 = 35"},{x:"{kırk} {iki}",r:"kırk i-kí",es:"40 + 2 = 42"},{x:"{yüz} {elli}",r:"yüz el-lí",es:"100 + 50 = 150"}]},
 {k:"chat",l:[0,1,2,3],say:"Mira: Ana compra una lámpara en el Gran Bazar. Fíjate cómo regatea."},
 {k:"build",say:"Dos preguntas que vas a usar mucho.",
  rows:[{x:"Bu {ne kadar}?",r:"bu ne ka-dár",es:"¿Cuánto cuesta esto?"},{x:"{Kaç} yaşındasın?",r:"kach ya-shın-dá-sın",es:"¿Cuántos años tienes?",n:"Para contar cosas o años, se usa kaç."}]},
 {k:"pick",say:"Tu turno. ¿Cómo preguntas el precio?",q:"¿Cómo dices «¿Cuánto cuesta esto?»?",o:["Bu ne kadar?","Kaç yaşındasın?"],a:0,why:"La otra pregunta tu edad."},
 {k:"end",pts:["Números: bir, iki, üç… on, yirmi, yüz","Se arman en bloques: otuz beş = 35","Precio: Bu ne kadar? · Edad: Kaç yaşındasın?"],say:"¡Listo para el bazar! Vamos a practicarlo en la clase."}]});
add("en",1,{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola otra vez! Hoy aprendes a decir de dónde eres en inglés, a hacer preguntas y a negar.","Y un truco con los adjetivos que confunde a casi todos."]},
 {k:"words",v:[0,3,10,11],e:["🇲🇽","🌮","✨","🏙️"],say:"Primero, cuatro palabras. Escucha y repite."},
 {k:"chat",l:[0,1,2,3,4,5],say:"Mira: Carlos toma un taxi en Nueva York y platica con el taxista."},
 {k:"build",say:"Para preguntar con to be, el verbo se pasa al principio.",
  rows:[{x:"Where {are} you from?",r:"uér ar iu from",es:"¿De dónde eres?"},{x:"{Is} he from Spain?",r:"is ji from spéin",es:"¿Él es de España?"}]},
 {k:"build",say:"Para negar, agregas not después del verbo.",
  rows:[{x:"I'm {not} American.",r:"áim not a-mé-ri-kan",es:"No soy estadounidense."},{x:"She {isn't} from Spain.",r:"shi í-sent from spéin",es:"Ella no es de España.",n:"Is not se junta y queda isn't."},{x:"It's a {beautiful} country.",r:"its a biú-ti-ful kán-tri",es:"Es un país bonito.",n:"Y ojo: el adjetivo va antes del sustantivo, al revés que en español."}]},
 {k:"pick",say:"Tu turno. ¿Cómo dices «Es una ciudad grande»?",q:"¿Cómo dices «Es una ciudad grande»?",o:["It's a big city.","It's a city big."],a:0,why:"Big va antes de city."},
 {k:"end",pts:["Preguntar: Where are you from? · Is he…?","Negar: I'm not · she isn't","Adjetivo antes: a big city"],say:"¡Excelente! Vamos a practicarlo en la clase."}]});
add("en",2,{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola! Hoy aprendes los números en inglés, a decir tu edad y a preguntar precios.","Hay una trampa con la edad que vas a evitar desde hoy."]},
 {k:"words",v:[0,1,2,3,4],e:["1️⃣","2️⃣","3️⃣","4️⃣","5️⃣"],rep:0,say:"Primero, del uno al cinco. Escucha y repite."},
 {k:"words",v:[9,10,11],e:["🔟","2️⃣0️⃣","💯"],say:"Ahora diez, veinte y cien."},
 {k:"build",say:"Los números se arman con piezas. Fíjate en teen y ty.",
  rows:[{x:"{thirty}-{five}",r:"thér-ti fáiv",es:"30 + 5 = 35"},{x:"six{teen}",r:"siks-tíin",es:"16",n:"Teen es del trece al diecinueve, y se acentúa al final."},{x:"six{ty}",r:"síks-ti",es:"60",n:"Ty son las decenas, y se acentúan al principio."}]},
 {k:"chat",l:[0,1,2,3],say:"Mira: Ana compra café en Londres."},
 {k:"build",say:"En inglés la edad no se tiene: se es.",
  rows:[{x:"How {old} are you?",r:"jáu óuld ar iu",es:"¿Cuántos años tienes?"},{x:"I'm twenty-five {years old}.",r:"áim tuén-ti fáiv íiers óuld",es:"Tengo veinticinco años."}],after:"Nunca digas I have twenty-five years: suena muy raro."},
 {k:"pick",say:"Tu turno. ¿Cómo dices «Tengo veinte años»?",q:"¿Cómo dices «Tengo veinte años»?",o:["I'm twenty years old.","I have twenty years."],a:0,why:"La edad va con to be: I'm."},
 {k:"end",pts:["Números: one… ten, twenty, one hundred","-teen (16) y -ty (60) suenan distinto","Edad: I'm twenty years old · Precio: How much is it?"],say:"¡Muy bien! Vamos a practicarlo en la clase."}]});
add("fr",1,{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola otra vez! Hoy aprendes a decir de dónde eres en francés, qué idiomas hablas y dónde vives.","Y conoces los verbos en -er, los más comunes del francés."]},
 {k:"words",v:[0,1,7,8],e:["🇲🇽","🇫🇷","🗣️","🏠"],say:"Primero, cuatro palabras. Escucha y repite."},
 {k:"chat",l:[0,1,2,3],say:"Mira: Ana platica con Hugo en un café de Lyon."},
 {k:"build",say:"Los verbos en -er cambian el final según la persona. Lo bueno: casi todas las formas suenan igual.",
  rows:[{x:"Je {parle} espagnol.",r:"zhe parl es-pa-ñól",es:"Hablo español."},{x:"Vous {parlez} anglais ?",r:"vu par-lé an-glé",es:"¿Habla usted inglés?"},{x:"Nous {habitons} à Paris.",r:"nu-za-bi-tón a pa-rí",es:"Vivimos en París."}]},
 {k:"build",say:"Para decir de dónde eres y dónde vives:",
  rows:[{x:"Tu {viens d'où} ?",r:"tü vián du",es:"¿De dónde eres?"},{x:"J'habite {au} Mexique.",r:"zha-bít o mek-sík",es:"Vivo en México.",n:"Con países masculinos se dice au."},{x:"Elle habite {en} France.",r:"el a-bít an frans",es:"Ella vive en Francia.",n:"Y con países femeninos, en."}]},
 {k:"pick",say:"Tu turno. ¿Cómo preguntas «¿Hablas español?»?",q:"¿Cómo dices «¿Hablas español?»?",o:["Tu parles espagnol ?","Tu es espagnol ?"],a:0,why:"Tu es espagnol significa «¿eres español?»."},
 {k:"end",pts:["Verbos en -er: je parle, vous parlez","De dónde: Tu viens d'où ?","Países: au Mexique, en France"],say:"¡Bravo! Vamos a practicarlo en la clase."}]});
add("fr",2,{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola! Hoy aprendes los números en francés, a decir tu edad y a comprar en una panadería.","Prepárate para pedir tus croissants."]},
 {k:"words",v:[0,1,2,3,4],e:["1️⃣","2️⃣","3️⃣","4️⃣","5️⃣"],rep:0,say:"Primero, del uno al cinco. Escucha y repite."},
 {k:"words",v:[9,11],e:["🔟","💶"],say:"Ahora diez, y combien, que significa cuánto."},
 {k:"chat",l:[0,1,2,3,4],say:"Mira: Ana compra en una panadería de París."},
 {k:"build",say:"En francés, igual que en español, la edad se tiene. Se usa el verbo avoir.",
  rows:[{x:"J'{ai} vingt ans.",r:"zhe van-tán",es:"Tengo veinte años."},{x:"Tu {as} quel âge ?",r:"tü a kel azh",es:"¿Cuántos años tienes?"},{x:"Il {a} dix ans.",r:"il a di-zán",es:"Él tiene diez años."}]},
 {k:"build",say:"Y para preguntar el precio:",
  rows:[{x:"C'est {combien} ?",r:"se kom-bián",es:"¿Cuánto es?"},{x:"Ça fait {douze} euros.",r:"sa fe du-zö-ró",es:"Son doce euros."}]},
 {k:"pick",say:"Tu turno. ¿Cómo dices «Tengo veinte años»?",q:"¿Cómo dices «Tengo veinte años»?",o:["J'ai vingt ans.","Je suis vingt ans."],a:0,why:"La edad va con avoir: j'ai."},
 {k:"end",pts:["Números: un, deux, trois… dix","Edad: J'ai vingt ans","Precio: C'est combien ?"],say:"¡Muy bien! Vamos a practicarlo en la clase."}]});
add("zh",1,{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola otra vez! Ya conoces los tonos. Hoy saludas en chino y dices cómo te llamas.","Buena noticia: los verbos chinos no se conjugan. Nunca."]},
 {k:"words",v:[0,3,4],e:["👋","🙏","😊"],say:"Primero, tres palabras de todos los días. Escucha y repite."},
 {k:"chat",l:[0,1,2,3,4,5],say:"Mira: Ana conoce a Wang Ming en la universidad."},
 {k:"build",say:"Para decir tu nombre, usas 叫, jiào, que significa llamarse.",
  rows:[{x:"我{叫}卡洛斯。",r:"wǒ jiào Kǎluòsī.",es:"Me llamo Carlos."},{x:"你叫{什么}名字？",r:"nǐ jiào shénme míngzi?",es:"¿Cómo te llamas?",n:"Para preguntar, pones 什么, shénme, que es «qué», justo donde iría la respuesta."}]},
 {k:"build",say:"Para decir «soy» usas 是, shì. Es igual para todos: yo, tú, ella.",
  rows:[{x:"我{是}学生。",r:"wǒ shì xuésheng.",es:"Soy estudiante."},{x:"她{是}老师。",r:"tā shì lǎoshī.",es:"Ella es maestra."},{x:"我{很}好。",r:"wǒ hěn hǎo.",es:"Estoy bien.",n:"Pero con adjetivos como bien o contento no se usa 是, se usa 很."}]},
 {k:"pick",say:"Tu turno. ¿Cómo dices «Soy estudiante»?",q:"¿Cómo dices «Soy estudiante»?",o:["我是学生。","我很学生。"],a:0,why:"Estudiante es un sustantivo, por eso va 是."},
 {k:"end",pts:["Saludar: 你好, 您好","Tu nombre: 我叫…","Ser: 是 con sustantivos, 很 con adjetivos"],say:"¡Excelente! Vamos a practicarlo en la clase."}]});
add("zh",2,{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola! Hoy dices de dónde eres en chino y aprendes a preguntar sí o no.","Vas a ver que es más fácil que en español."]},
 {k:"words",v:[0,1,3],e:["🇨🇳","🇲🇽","🧑"],say:"Primero, tres palabras. Escucha y repite."},
 {k:"build",say:"La nacionalidad es el país más 人, rén, que significa persona.",
  rows:[{x:"我是墨西哥{人}。",r:"wǒ shì Mòxīgē rén.",es:"Soy mexicano."},{x:"你是西班牙人{吗}？",r:"nǐ shì Xībānyá rén ma?",es:"¿Eres español?",n:"Para preguntar sí o no, solo agregas 吗 al final."},{x:"我{不}是学生。",r:"wǒ bú shì xuésheng.",es:"No soy estudiante.",n:"Y para negar, pones 不 antes del verbo."}]},
 {k:"build",say:"Dos palabritas muy útiles: 也, también, y 呢, para devolver la pregunta.",
  rows:[{x:"我{也}是墨西哥人。",r:"wǒ yě shì Mòxīgē rén.",es:"Yo también soy mexicano."},{x:"我很好，你{呢}？",r:"wǒ hěn hǎo, nǐ ne?",es:"Estoy bien, ¿y tú?"}]},
 {k:"chat",l:[0,1,2,3],say:"Mira: Carlos toma un taxi en Pekín."},
 {k:"pick",say:"Tu turno. ¿Cómo preguntas «¿Eres chino?»?",q:"¿Cómo dices «¿Eres chino?»?",o:["你是中国人吗？","你是吗中国人？"],a:0,why:"吗 siempre va al final."},
 {k:"end",pts:["Nacionalidad: país + 人","Pregunta sí o no: … 吗？ · Negar: 不","También: 也 · ¿Y tú?: 你呢"],say:"¡Muy bien! Vamos a practicarlo en la clase."}]});
add("ar",1,{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola otra vez! Hoy conoces seis letras rebeldes que nunca se unen a la siguiente.","Y aprendes a alargar las vocales."]},
 {k:"letters",v:[0,1,2,3,4,5],say:"Estas seis letras se unen con la de antes, pero nunca con la de después.",
  n:["Alif: una a larga.","Wāw: suena w, o u larga.","Dāl: suena d.","Dhāl: la misma forma con un punto, suena como la th de this.","Rāʾ: una r como la de pero.","Zāy: la misma forma con un punto, una z que zumba."]},
 {k:"rtl",w:9,L:[["ب","b"],["ا","ā"],["ب","b"]],say:"Mira esta palabra. Lee de derecha a izquierda.",after:"Después de la alif hay un hueco, porque la alif no se une. Bāb: puerta."},
 {k:"letters",v:[6,7,8],say:"Para alargar una vocal, se agrega una letra después.",n:["Con alif, la a se alarga: bā.","Con wāw, la u se alarga: bū.","Con yāʾ, la i se alarga: bī."]},
 {k:"words",v:[10,11],e:["💡","🏡"],say:"Ya puedes leer estas palabras. Escucha y repite."},
 {k:"end",pts:["6 letras que no se unen: ا و د ذ ر ز","Vocales largas: بَا · بُو · بِي","Palabras: بَاب puerta, نُور luz"],say:"¡Muy bien! Vamos a practicarlo en la clase."}]});
add("ar",2,{d:"2 minutos",s:[
 {k:"hook",say:["¡Hola! Hoy conoces los sonidos del árabe que no existen en español.","Unos salen de la garganta y otros son más graves. Vamos poco a poco."]},
 {k:"letters",v:[0,1,2],say:"Primero, tres letras con la misma forma. Solo cambian los puntos.",n:["Con punto abajo: jīm, una y fuerte.","Sin punto: ḥāʾ, una h áspera desde la garganta.","Con punto arriba: khāʾ, como nuestra j."]},
 {k:"letters",v:[3,4],say:"Ahora s y sh: la sh tiene tres puntos.",n:["Sīn: s.","Shīn: sh."]},
 {k:"letters",v:[5,6,7,8],say:"Y las cuatro enfáticas: se dicen con la lengua hacia atrás y suenan más graves.",n:["Ṣād: una s grave.","Ḍād: una d grave.","Ṭāʾ: una t grave.","Ẓāʾ: una dh grave."]},
 {k:"words",v:[9,10,11],e:["🍞","❤️","⏳"],say:"Con estas letras ya lees palabras reales. Escucha y repite."},
 {k:"end",pts:["Garganta: ج ح خ (solo cambian los puntos)","S y sh: س ش","Enfáticas, más graves: ص ض ط ظ"],say:"¡Excelente! Vamos a practicarlo en la clase."}]});
})(window.HVD);

/* v212 · videos animados de la clase: cada una de las primeras unidades abre con un video corto hecho en la app.
   La mascota narra en español (voz de Google de harf-voz si ya está lista, si no la voz del celular), los personajes
   dibujados platican con el audio grabado de cada frase, y las palabras y la gramática se arman en pantalla.
   Es animación en código (sin archivos de video): pesa poco y funciona sin internet con la voz del celular.
   Guiones en window.HVD (abajo). No toca el avance guardado: lo visto se anota en localStorage «harf-vid». */
(function(){if(window.__v212)return;window.__v212=1;
const D=window.HVD||{};
const has=(l,u)=>!!(D[l]&&D[l][u]);
window.HV={has};
const CSS=`
#hv{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;background:linear-gradient(180deg,#F7F4EE,#FFFDF8);color:var(--ink,#1C2033);
  padding:calc(env(safe-area-inset-top,0px) + 8px) 12px calc(env(safe-area-inset-bottom,0px) + 10px);font-family:inherit;-webkit-user-select:none;user-select:none;animation:hvIn .28s ease both}
@keyframes hvIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
#hv .hv-top{display:flex;align-items:center;gap:10px;height:40px;flex:none}
#hv .hv-bars{flex:1;display:flex;gap:4px}
#hv .hv-bars i{flex:1;height:5px;border-radius:9px;background:#E6E2DA;overflow:hidden;position:relative}
#hv .hv-bars i b{position:absolute;inset:0;width:0;background:var(--hvc,#3B5BDB);border-radius:9px;transition:width .5s ease}
#hv .hv-bars i.ok b{width:100%}
#hv .hv-x{width:38px;height:38px;border-radius:50%;border:0;background:#fff;box-shadow:0 1px 6px rgba(20,30,60,.12);font-size:22px;line-height:38px;color:#5E6478;padding:0;flex:none}
#hv .hv-ttl{font-size:12.5px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;color:#7A7F8F;margin:4px 2px 8px;flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hv .hv-st{position:relative;flex:1;min-height:0;border-radius:28px;overflow:hidden;background:var(--hvbg,linear-gradient(180deg,#EAF2FF,#FFF7EC));box-shadow:0 2px 14px rgba(20,30,60,.08),inset 0 0 0 1px rgba(20,30,60,.04)}
#hv .hv-sc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px 16px 92px;animation:hvSc .45s cubic-bezier(.2,.9,.3,1.1) both}
@keyframes hvSc{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
#hv .hv-nz{position:absolute;left:10px;bottom:6px;width:86px;height:100px;z-index:5;transition:transform .5s cubic-bezier(.3,1.4,.6,1),opacity .3s}
#hv .hv-nz{transform-origin:0 100%}#hv .hv-nz.big{transform:scale(1.3)}
#hv .hv-nz.off{opacity:0;transform:translateY(30px)}
#hv .hv-nz svg{width:100%;height:100%}
#hv .hv-mz{animation:hvBob 2.6s ease-in-out infinite;transform-origin:50% 100%}
@keyframes hvBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(-1.5deg)}}
#hv .hv-hop{animation:hvHop .6s cubic-bezier(.3,1.6,.5,1) both}
@keyframes hvHop{0%{transform:translateY(0)}40%{transform:translateY(-22px) scale(1.04,.96)}100%{transform:none}}
#hv .hv-talk .mz-m-smile,#hv .hv-talk .pm0{animation:hvA .28s steps(1) infinite}
#hv .hv-talk .mz-m-open,#hv .hv-talk .pm1{animation:hvB .28s steps(1) infinite}
@keyframes hvA{0%{opacity:1}50%{opacity:0}}
@keyframes hvB{0%{opacity:0}50%{opacity:1}}
#hv .pe{animation:hvBl 4.2s infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes hvBl{0%,46%,50%,100%{transform:scaleY(1)}48%{transform:scaleY(.1)}}
#hv .hv-cap{flex:none;min-height:88px;margin:10px 4px 4px;display:flex;flex-direction:column;justify-content:center}
#hv .hv-cap b{font-size:12px;letter-spacing:.5px;text-transform:uppercase;color:var(--hvc,#3B5BDB)}
#hv .hv-cap p{margin:2px 0 0;font-size:18px;line-height:1.35;font-weight:700;color:var(--ink,#1C2033)}
#hv .hv-ctl{flex:none;display:flex;align-items:center;justify-content:center;gap:14px;padding-top:6px}
#hv .hv-ctl button{border:0;background:#fff;border-radius:50%;width:48px;height:48px;box-shadow:0 1px 6px rgba(20,30,60,.12);color:#3C4152;display:grid;place-items:center;padding:0}
#hv .hv-ctl button svg{width:22px;height:22px}
#hv .hv-ctl .hv-pp{width:66px;height:66px;background:var(--hvc,#3B5BDB);color:#fff;box-shadow:0 6px 18px -6px var(--hvc,#3B5BDB)}
#hv .hv-ctl .hv-pp svg{width:30px;height:30px}
#hv .hv-ctl .hv-vz[aria-pressed="false"]{color:#B0B4C0}
#hv .hv-cv{position:absolute;inset:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:24px;background:linear-gradient(180deg,rgba(255,253,248,.55),rgba(255,253,248,.92))}
#hv .hv-cv h2{margin:0;font-size:26px;line-height:1.15}
#hv .hv-cv p{margin:0;color:#5E6478;font-size:15px}
#hv .hv-cv .hv-cvmz{width:130px;height:150px}
#hv .hv-big{border:0;margin-top:6px;background:var(--hvc,#3B5BDB);color:#fff;font-weight:800;font-size:18px;border-radius:999px;padding:16px 26px;display:inline-flex;align-items:center;gap:10px;box-shadow:0 10px 24px -10px var(--hvc,#3B5BDB);animation:hvPulse 1.8s ease-in-out infinite}
#hv .hv-big svg{width:22px;height:22px}
@keyframes hvPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
#hv .hv-skip{border:0;background:transparent;color:#7A7F8F;font-size:15px;font-weight:700;padding:10px}
/* escenas */
#hv .hv-stamp{width:96px;height:96px;border-radius:30px;display:grid;place-items:center;font-size:52px;font-weight:800;color:#fff;background:var(--hvc);box-shadow:0 14px 30px -14px var(--hvc);animation:hvPop .6s cubic-bezier(.3,1.5,.5,1) both}
#hv .hv-stamp.ar{font-family:var(--f-ar,inherit)}#hv .hv-stamp.zh{font-family:var(--f-zh,inherit);font-size:46px}
@keyframes hvPop{from{opacity:0;transform:scale(.4) rotate(-10deg)}to{opacity:1;transform:none}}
#hv .hv-h1{font-size:28px;line-height:1.15;font-weight:800;text-align:center;margin:16px 0 4px;animation:hvUp .5s .15s both}
#hv .hv-sub{font-size:14px;font-weight:700;color:#7A7F8F;letter-spacing:.4px;text-transform:uppercase;animation:hvUp .5s .05s both}
#hv .hv-goals{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column;gap:8px;width:100%;max-width:330px}
#hv .hv-goals li{background:#fff;border-radius:16px;padding:10px 14px;font-weight:700;font-size:15px;box-shadow:0 2px 8px rgba(20,30,60,.06);display:flex;gap:10px;align-items:center;opacity:0;transform:translateY(10px);transition:all .45s cubic-bezier(.3,1.4,.6,1)}
#hv .hv-goals li.on{opacity:1;transform:none}
#hv .hv-goals li i{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:13px;color:#fff;background:var(--hvc)}
#hv .hv-goals li.ok i{background:#2FB36B}
@keyframes hvUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
#hv .hv-wc{background:#fff;border-radius:26px;padding:18px 20px 16px;min-width:220px;max-width:92%;text-align:center;box-shadow:0 10px 30px -12px rgba(20,30,60,.25);animation:hvCard .5s cubic-bezier(.3,1.4,.6,1) both;position:relative}
@keyframes hvCard{from{opacity:0;transform:translateX(60px) rotate(6deg)}to{opacity:1;transform:none}}
#hv .hv-wc .em{font-size:54px;line-height:1;display:block;margin-bottom:6px;animation:hvHop .7s .25s both}
#hv .hv-wc .w{font-size:34px;font-weight:800;line-height:1.2;display:block}
#hv .hv-wc .w.ar{font-family:var(--f-ar,inherit);font-size:44px;font-weight:700}
#hv .hv-wc .w.zh{font-family:var(--f-zh,inherit);font-size:48px;font-weight:700}
#hv .hv-wc .r{display:block;color:#7A7F8F;font-size:15px;margin-top:2px}
#hv .hv-wc .m{display:inline-block;margin-top:10px;background:#F2F4FA;border-radius:999px;padding:6px 14px;font-weight:800;font-size:16px;color:#3C4152}
#hv .hv-rep{position:absolute;right:-8px;top:-12px;background:#FFE08A;color:#7A3E00;font-size:12.5px;font-weight:800;border-radius:999px;padding:5px 10px;opacity:0;transform:scale(.6);transition:all .3s cubic-bezier(.3,1.6,.5,1)}
#hv .hv-rep.on{opacity:1;transform:none}
#hv .hv-strip{position:absolute;left:104px;right:12px;bottom:18px;display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}
#hv .hv-strip span{background:#fff;border-radius:999px;padding:5px 11px;font-weight:800;font-size:14px;box-shadow:0 1px 4px rgba(20,30,60,.08);animation:hvPop .4s both}
#hv .hv-strip span.ar{font-family:var(--f-ar,inherit);font-size:17px}#hv .hv-strip span.zh{font-family:var(--f-zh,inherit)}
/* plática */
#hv .hv-set{position:absolute;top:14px;left:14px;right:14px;text-align:center;font-size:13.5px;font-weight:800;color:#5E6478;background:rgba(255,255,255,.75);border-radius:999px;padding:7px 12px}
#hv .hv-ppl{position:absolute;left:0;right:0;bottom:0;height:46%;display:flex;justify-content:space-between;align-items:flex-end;padding:0 6% 0}
#hv .hv-pp2{width:40%;max-width:170px;aspect-ratio:1;border-radius:50% 50% 24px 24px;display:flex;align-items:flex-end;justify-content:center;transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
#hv .hv-pp2 svg{width:100%;height:100%}
#hv .hv-pp2.r svg{transform:scaleX(-1)}
#hv .hv-pp2.on{transform:translateY(-8px) scale(1.04)}
#hv .hv-floor{position:absolute;left:0;right:0;bottom:0;height:16%;background:rgba(255,255,255,.55)}
#hv .hv-bub{position:absolute;top:58px;max-width:78%;background:#fff;border-radius:22px;padding:12px 16px;box-shadow:0 8px 24px -10px rgba(20,30,60,.3);animation:hvBub .42s cubic-bezier(.3,1.5,.5,1) both}
#hv .hv-bub.l{left:14px;border-bottom-left-radius:6px}#hv .hv-bub.r{right:14px;border-bottom-right-radius:6px;text-align:right}
#hv .hv-bub .t{display:block;font-size:22px;font-weight:800;line-height:1.3}
#hv .hv-bub .t.ar{font-family:var(--f-ar,inherit);font-size:26px;font-weight:700}#hv .hv-bub .t.zh{font-family:var(--f-zh,inherit);font-size:25px}
#hv .hv-bub .rr{display:block;font-size:13.5px;color:#7A7F8F;margin-top:2px}
#hv .hv-bub .e{display:block;font-size:14.5px;color:#5E6478;margin-top:4px;font-weight:600}
#hv .hv-bub small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;color:var(--hvc);margin-bottom:2px}
@keyframes hvBub{from{opacity:0;transform:translateY(12px) scale(.9)}to{opacity:1;transform:none}}
/* armar frases */
#hv .hv-rows{display:flex;flex-direction:column;gap:12px;width:100%;max-width:400px}
#hv .hv-row{background:#fff;border-radius:22px;padding:14px 16px;box-shadow:0 6px 18px -10px rgba(20,30,60,.25);animation:hvUp .45s both}
#hv .hv-row .t{font-size:25px;font-weight:800;line-height:1.3;display:block}
#hv .hv-row .t.zh{font-family:var(--f-zh,inherit)}#hv .hv-row .t.ar{font-family:var(--f-ar,inherit)}
#hv .hv-row .t mark{background:none;color:var(--hvk,#E8590C);display:inline-block;border-radius:8px;transition:all .5s cubic-bezier(.3,1.6,.5,1);transform:translateY(-34px) scale(1.3);opacity:0}
#hv .hv-row .t mark.in{transform:none;opacity:1;background:#FFF1D6;box-shadow:0 0 0 3px #FFF1D6}
#hv .hv-row .rr{display:block;color:#7A7F8F;font-size:14px;margin-top:2px}
#hv .hv-row .e{display:block;color:#5E6478;font-size:15px;font-weight:600;margin-top:4px;opacity:0;transition:opacity .4s}
#hv .hv-row .e.on{opacity:1}
#hv .hv-row.say{box-shadow:0 0 0 3px var(--hvc),0 6px 18px -10px rgba(20,30,60,.25)}
/* elegir */
#hv .hv-q{font-size:22px;font-weight:800;text-align:center;margin:0 0 14px;line-height:1.25}
#hv .hv-os{display:flex;flex-direction:column;gap:10px;width:100%;max-width:380px}
#hv .hv-os button{border:0;background:#fff;border-radius:18px;padding:14px 16px;font-size:19px;font-weight:800;text-align:left;box-shadow:0 3px 0 #DDE2EE,0 6px 14px -8px rgba(20,30,60,.2);color:var(--ink,#1C2033);font-family:inherit;transition:all .25s}
#hv .hv-os button.zh{font-family:var(--f-zh,inherit)}
#hv .hv-os button.sel{box-shadow:0 0 0 3px var(--hvc),0 3px 0 #DDE2EE}
#hv .hv-os button.ok{background:#E7F8EE;box-shadow:0 0 0 3px #2FB36B;animation:hvHop .5s both}
#hv .hv-os button.no{opacity:.45}
#hv .hv-tm{width:100%;max-width:380px;height:6px;border-radius:9px;background:#E6E2DA;margin-top:14px;overflow:hidden}
#hv .hv-tm b{display:block;height:100%;width:100%;background:var(--hvc);transform-origin:left;transition:transform linear}
#hv .hv-lis{border:0;background:#fff;border-radius:999px;padding:10px 18px;font-weight:800;font-size:16px;box-shadow:0 3px 0 #DDE2EE;margin-bottom:12px;display:inline-flex;gap:8px;align-items:center;color:var(--ink,#1C2033)}
/* tonos */
#hv .hv-tn{width:100%;max-width:400px}
#hv .hv-tn svg{width:100%;height:auto;overflow:visible}
#hv .hv-tn path.c{fill:none;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;transition:stroke-dashoffset 1.1s ease}
#hv .hv-tn text{font-weight:800}
#hv .hv-tnr{display:flex;justify-content:space-around;margin-top:6px}
#hv .hv-tnr div{text-align:center;opacity:.25;transition:all .4s;transform:scale(.9)}
#hv .hv-tnr div.on{opacity:1;transform:none}
#hv .hv-tnr .z{font-family:var(--f-zh,inherit);font-size:34px;display:block;line-height:1.2}
#hv .hv-tnr .p{font-size:18px;font-weight:800;display:block}
#hv .hv-tnr .m{font-size:12.5px;color:#5E6478;display:block}
/* árabe */
#hv .hv-arw{font-family:var(--f-ar,inherit);font-size:84px;line-height:1.3;direction:rtl;animation:hvPop .6s both}
#hv .hv-arl{display:flex;flex-direction:row-reverse;gap:14px;margin-top:8px;position:relative}
#hv .hv-arl div{background:#fff;border-radius:18px;width:68px;padding:8px 0 6px;text-align:center;box-shadow:0 3px 0 #E6E2DA;opacity:.35;transform:scale(.92);transition:all .35s cubic-bezier(.3,1.5,.5,1)}
#hv .hv-arl div.on{opacity:1;transform:translateY(-6px) scale(1.05);box-shadow:0 0 0 3px var(--hvc),0 3px 0 #E6E2DA}
#hv .hv-arl b{font-family:var(--f-ar,inherit);font-size:38px;display:block;line-height:1.25;font-weight:700}
#hv .hv-arl small{font-weight:800;color:#5E6478;font-size:14px}
#hv .hv-arr{font-size:15px;font-weight:800;color:var(--hvc);margin-top:14px;display:flex;align-items:center;gap:8px}
#hv .hv-arr svg{width:120px;height:24px}
#hv .hv-arr path{stroke-dasharray:140;stroke-dashoffset:140;transition:stroke-dashoffset 1.4s ease}
#hv .hv-arr.on path{stroke-dashoffset:0}
#hv .hv-lg{display:flex;flex-direction:row-reverse;flex-wrap:wrap;justify-content:center;gap:10px;max-width:400px}
#hv .hv-lg div{background:#fff;border-radius:20px;width:84px;padding:8px 0;text-align:center;box-shadow:0 3px 0 #E6E2DA;opacity:0;transform:translateY(16px) scale(.8);transition:all .45s cubic-bezier(.3,1.5,.5,1)}
#hv .hv-lg div.in{opacity:1;transform:none}
#hv .hv-lg div.on{box-shadow:0 0 0 3px var(--hvc),0 3px 0 #E6E2DA;transform:translateY(-6px) scale(1.06)}
#hv .hv-lg b{font-family:var(--f-ar,inherit);font-size:46px;line-height:1.3;display:block;font-weight:700}
#hv .hv-lg small{display:block;font-weight:800;font-size:13px;color:#5E6478;line-height:1.2;padding:0 4px}
@media (prefers-reduced-motion:reduce){#hv *{animation-duration:.01s!important;transition-duration:.01s!important}}
/* póster en la portada de la clase */
.hv-post{display:flex;align-items:center;gap:12px;width:100%;border:0;text-align:left;margin:4px 0 14px;padding:12px 14px;border-radius:22px;font-family:inherit;color:var(--ink,#1C2033);
  background:linear-gradient(135deg,var(--hvbg1,#EAF2FF),#FFF7EC);box-shadow:0 2px 12px rgba(20,30,60,.08),inset 0 0 0 1px rgba(20,30,60,.04);cursor:pointer}
.hv-post .hv-pmz{width:62px;height:72px;flex:none;position:relative}
.hv-post .hv-pmz svg{width:100%;height:100%}
.hv-post .hv-pt{flex:1;min-width:0}
.hv-post .hv-pt b{display:block;font-size:17px;line-height:1.2}
.hv-post .hv-pt small{display:block;font-size:13.5px;color:#5E6478;margin-top:2px}
.hv-post .hv-pb{width:48px;height:48px;border-radius:50%;flex:none;display:grid;place-items:center;background:var(--hvc,#3B5BDB);color:#fff;box-shadow:0 8px 18px -8px var(--hvc,#3B5BDB)}
.hv-post .hv-pb svg{width:22px;height:22px;margin-left:3px}
.hv-post.sm{padding:8px 12px;margin:2px 0 10px}.hv-post.sm .hv-pmz{width:40px;height:46px}.hv-post.sm .hv-pb{width:38px;height:38px}.hv-post.sm .hv-pt b{font-size:15px}
`;
const IC={
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4.2" height="15" rx="1.4"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4"/></svg>',
 prev:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 5v14l-9.5-7z"/><rect x="5" y="5" width="2.6" height="14" rx="1"/></svg>',
 next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5v14l9.5-7z"/><rect x="16.4" y="5" width="2.6" height="14" rx="1"/></svg>',
 again:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/></svg>',
 voz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>',
 spk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>'
};
const COL={tr:["#E8505B","#FFE9EA","#FFF7EC"],ar:["#0F8A6B","#E3F6EF","#FFF8E8"],en:["#2F6CC4","#E6F0FF","#FFF7EC"],fr:["#5B5BD6","#ECEBFF","#FFF5F2"],zh:["#D9472B","#FFEDE6","#FFF9E8"]};
const col=()=>COL[S.lang]||COL.en;
const e_=s=>{try{return esc(String(s==null?"":s))}catch(x){return String(s)}};
const sc_=t=>{try{return scr(t)}catch(e){return ""}};
const av=()=>(((S.profile&&S.profile.av)|0)%4+4)%4;
const mzName=()=>{try{return MZ_SPECIES.list[av()].name}catch(e){return "Tu mascota"}};
const mzSVG=()=>{try{return MZ_SPECIES.build(MZ_SPECIES.list[av()],"#2E2430").replace('<svg class="mz"','<svg class="mz" width="100%" height="100%"')}catch(e){return ""}};
const person=n=>{try{return window.V84.person(n)}catch(e){return ""}};
const pbg=n=>{try{return window.V84.bg(n)}catch(e){return "#EEF2FA"}};
const fill=t=>String(t).replace(/\{mz\}/g,mzName());
const plain=t=>String(t).replace(/[{}]/g,"");
const hvF=()=>window.__hvF||1;/* solo para pruebas */
const sleep=ms=>new Promise(r=>setTimeout(r,ms/hvF()));
const now=()=>Date.now()*hvF();
const LSK="harf-vid";
const seen=()=>{try{return JSON.parse(localStorage.getItem(LSK)||"{}")}catch(e){return {}}};
const markSeen=(l,u,v)=>{try{const o=seen();o[l+":"+u]=Math.max(o[l+":"+u]|0,v);localStorage.setItem(LSK,JSON.stringify(o))}catch(e){}};
const log=(k,o)=>{try{window.H82&&H82.log("video",Object.assign({k},o||{}))}catch(e){}};

/* ---------- estado ---------- */
const P={el:null,l:"",u:0,sc:[],si:0,bi:0,gen:0,playing:false,started:false,voz:true,cl:new Map(),au:null,mzEl:null,pick:null,t0:0};
try{const v=localStorage.getItem("harf-vid-voz");if(v==="0")P.voz=false}catch(e){}
const live=g=>g===P.gen&&P.playing&&P.el&&P.el.isConnected;

/* ---------- audio ---------- */
function busy(){try{if(speechSynthesis.speaking||speechSynthesis.pending)return true}catch(e){}
  try{if(typeof AUD!=="undefined"&&AUD&&AUD.playing)return true}catch(e){}
  try{if(window.H118&&H118.V&&H118.V.playing)return true}catch(e){}return false}
function hush(){try{P.au&&P.au.pause()}catch(e){}try{typeof audStop==="function"?audStop():speechSynthesis.cancel()}catch(e){try{speechSynthesis.cancel()}catch(x){}}}
const estN=t=>1000+String(t).length*62;
const estT=t=>{const s=String(t),n=/[㐀-鿿]/.test(s)?s.length*260:s.length*85;return 700+n};
function auEl(){if(!P.au){P.au=new Audio();P.au.preload="auto"}return P.au}
/* nube: se piden las frases de la narración una por una (la función no quiere pedidos al mismo tiempo) */
function prefetch(lines){
  if(!P.voz||!window.H118||typeof H118.getAudio!=="function"||navigator.onLine===false)return;
  let chain=Promise.resolve();
  lines.forEach(t=>{if(P.cl.has(t))return;let res;const p=new Promise(r=>res=r);P.cl.set(t,p);
    chain=chain.then(()=>Promise.race([H118.getAudio("es",t),sleep(20000).then(()=>null)])).then(u=>res(u||null),()=>res(null))})}
function esVoice(){try{if(typeof voiceFor==="function"){const v=voiceFor("es-MX")||voiceFor("es-US")||voiceFor("es-ES");if(v)return v}}catch(e){}
  try{const vs=speechSynthesis.getVoices();return vs.find(v=>/^es[-_]MX/i.test(v.lang))||vs.find(v=>/^es/i.test(v.lang))||null}catch(e){return null}}
async function narr(g,text){
  text=fill(text);cap(mzName(),text);talk(P.mzEl,true);
  try{
    if(!P.voz){await waitG(g,estN(text));return}
    let url=null;const p=P.cl.get(text);
    if(p)url=await Promise.race([p,sleep(2600).then(()=>null)]);
    if(!live(g))return;
    if(url){const a=auEl();let done=false;const t0=now();
      const fin=new Promise(r=>{a.onended=()=>{done=true;r()};a.onerror=()=>{done=true;r("err")}});
      a.src=url;try{a.playbackRate=1}catch(e){}
      try{await a.play()}catch(e){url=null}
      if(url){const cap_=estN(text)*2.2+4000;while(!done&&live(g)&&now()-t0<cap_)await Promise.race([fin,sleep(120)]);if(!live(g))try{a.pause()}catch(e){}return}}
    /* voz del celular en español */
    if(typeof SpeechSynthesisUtterance!=="function"||!window.speechSynthesis){await waitG(g,estN(text));return}
    const u=new SpeechSynthesisUtterance(text);u.lang="es-MX";const v=esVoice();if(v){u.voice=v;u.lang=v.lang}u.rate=1;
    let done=false;u.onend=u.onerror=()=>{done=true};const t0=now();
    try{speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){done=true}
    const mx=estN(text)*2.4+3000,mn=Math.min(estN(text)*.55,2500);
    while(live(g)&&now()-t0<mx){if(done&&now()-t0>350)break;if(!done&&now()-t0>mn&&now()-t0>900&&!busy())break;await sleep(110)}
    if(now()-t0<mn)await waitG(g,mn-(now()-t0));
  }finally{talk(P.mzEl,false)}}
/* frase en el idioma: audio grabado de la app (speak) o voz del celular */
async function say(g,text,who){
  text=plain(text);talk(who,true);const t0=now(),est=estT(text);
  try{
    if(!P.voz){await waitG(g,est);return}
    try{speak(text)}catch(e){}
    const mn=Math.max(900,est*.55),mx=est*3+5000;let idle=0;
    while(live(g)&&now()-t0<mx){await sleep(120);if(busy()){idle=0;continue}idle+=120;if(now()-t0>mn&&idle>=360)break}
  }finally{talk(who,false)}
  if(live(g))await waitG(g,300)}
async function waitG(g,ms){const t0=now();while(live(g)&&now()-t0<ms)await sleep(Math.min(120,ms))}
function talk(el,on){try{if(el)el.classList.toggle("hv-talk",!!on)}catch(e){}}
function hop(el){if(!el)return;el.classList.remove("hv-hop");void el.offsetWidth;el.classList.add("hv-hop")}
function cap(who,txt){const c=P.el&&P.el.querySelector(".hv-cap");if(!c)return;c.innerHTML=`<b>${e_(who)}</b><p>${e_(txt)}</p>`}
function capT(who,es){cap(who,es)}

/* ---------- escenas ---------- */
const U=()=>HARF[P.l].units[P.u];
function scHook(s){const u=U(),gl=(typeof GL!=="undefined"&&GL[P.l])||"";
  return{bg:`linear-gradient(180deg,${col()[1]},${col()[2]})`,big:1,
   html:`<div class="hv-stamp ${sc_(gl)}">${e_(gl)}</div><p class="hv-h1">${e_(u.t)}</p><p class="hv-sub">Unidad ${P.u+1} · ${e_((HARF[P.l].name||""))}</p>`,
   beats:[].concat(s.say).map(t=>g=>narr(g,t))}}
function wordCard(w,em){const t=w[0],c=sc_(t);
  return `<div class="hv-wc">${em?`<span class="em">${e_(em)}</span>`:""}<span class="w ${c}" lang="${P.l}"${c==="ar"?' dir="rtl"':""}>${e_(t)}</span>${w[1]?`<span class="r">${e_(w[1])}</span>`:""}<span class="m">${e_(w[2]||"")}</span><span class="hv-rep">Dilo tú</span></div>`}
function scWords(s){const u=U();const V=s.v.map(i=>u.v[i]).filter(Boolean);
  const beats=[g=>narr(g,s.say)];
  V.forEach((w,k)=>beats.push(async g=>{
    const box=P.el.querySelector(".hv-sc .hv-wslot");if(!box)return;box.innerHTML=wordCard(w,s.e&&s.e[k]);
    capT(mzName(),`${plain(w[0])}: ${w[2]||""}`);
    await say(g,w[0]);if(!live(g))return;
    const r=box.querySelector(".hv-rep");if(r)r.classList.add("on");hop(P.mzEl);await waitG(g,s.rep===0?400:1500);
    const st=P.el.querySelector(".hv-strip");if(st&&!st.querySelector(`[data-k="${k}"]`)){const c=sc_(w[0]);st.insertAdjacentHTML("beforeend",`<span class="${c}" data-k="${k}">${e_(w[0])}</span>`)}}));
  if(s.after)[].concat(s.after).forEach(t=>beats.push(g=>narr(g,t)));
  return{html:`<div class="hv-wslot"></div><div class="hv-strip"></div>`,beats}}
function scChat(s){const u=U(),Ls=s.l.map(i=>u.d.l[i]).filter(Boolean);
  const who=[];Ls.forEach(x=>{if(!who.includes(x[0]))who.push(x[0])});const A=who[0],B=who[1]||who[0];
  const pp=(n,side)=>`<div class="hv-pp2 ${side}" data-who="${e_(n)}" style="background:${pbg(n)}">${person(n)}</div>`;
  const beats=[g=>narr(g,s.say||u.d.set)];
  Ls.forEach(x=>beats.push(async g=>{
    const side=x[0]===A?"l":"r",st=P.el.querySelector(".hv-sc");if(!st)return;
    st.querySelectorAll(".hv-bub").forEach(b=>b.remove());st.querySelectorAll(".hv-pp2").forEach(p=>p.classList.remove("on"));
    const pe=st.querySelector(`.hv-pp2.${side}`);if(pe)pe.classList.add("on");
    const c=sc_(x[1]);
    st.insertAdjacentHTML("beforeend",`<div class="hv-bub ${side}"><small>${e_(x[0])}</small><span class="t ${c}" lang="${P.l}"${c==="ar"?' dir="rtl"':""}>${e_(x[1])}</span>${x[2]&&(P.l==="zh"||P.l==="ar")?`<span class="rr">${e_(x[2])}</span>`:""}<span class="e">${e_(x[3]||"")}</span></div>`);
    capT(x[0],x[3]||"");
    await say(g,x[1],pe);await waitG(g,250)}));
  if(s.after)[].concat(s.after).forEach(t=>beats.push(g=>narr(g,t)));
  return{bg:`linear-gradient(180deg,${col()[1]} 0%,#FFFFFF 70%)`,
   html:`<div class="hv-set">${e_(s.set||u.d.set||"")}</div><div class="hv-floor"></div><div class="hv-ppl">${pp(A,"l")}${pp(B,"r")}</div>`,nz:"off",beats}}
function rowHTML(r,k){const c=sc_(r.x);const t=e_(r.x).replace(/\{(.*?)\}/g,'<mark>$1</mark>');
  return `<div class="hv-row" data-r="${k}"><span class="t ${c}" lang="${P.l}"${c==="ar"?' dir="rtl"':""}>${t}</span>${r.r?`<span class="rr">${e_(r.r)}</span>`:""}<span class="e">${e_(r.es||"")}</span></div>`}
function scBuild(s){const beats=[g=>narr(g,s.say)];
  s.rows.forEach((r,k)=>beats.push(async g=>{
    const box=P.el.querySelector(".hv-sc .hv-rows");if(!box)return;
    if(!box.querySelector(`[data-r="${k}"]`))box.insertAdjacentHTML("beforeend",rowHTML(r,k));
    const row=box.querySelector(`[data-r="${k}"]`);box.querySelectorAll(".hv-row").forEach(x=>x.classList.toggle("say",x===row));
    if(r.n){await narr(g,r.n);if(!live(g))return}
    await waitG(g,350);row.querySelectorAll("mark").forEach((m,i)=>setTimeout(()=>m.classList.add("in"),i*180));await waitG(g,650);
    const e=row.querySelector(".e");if(e)e.classList.add("on");capT(mzName(),r.es||"");
    await say(g,r.x)}));
  if(s.after)[].concat(s.after).forEach(t=>beats.push(g=>narr(g,t)));
  return{html:`<div class="hv-rows"></div>`,beats}}
function scPick(s){
  const beats=[g=>narr(g,s.say||"Tu turno. ¿Cuál es?")];
  if(s.play)beats.push(g=>say(g,s.play));
  beats.push(async g=>{P.pick=null;const st=P.el.querySelector(".hv-sc");if(!st)return;
    st.querySelectorAll(".hv-os button").forEach(b=>{b.disabled=false;b.className=sc_(b.textContent)});
    cap(mzName(),"Toca la respuesta.");const tm=st.querySelector(".hv-tm b"),T=s.t||8000;
    if(tm){tm.style.transition="none";tm.style.transform="scaleX(1)";void tm.offsetWidth;tm.style.transition=`transform ${T}ms linear`;tm.style.transform="scaleX(0)"}
    const t0=now();while(live(g)&&P.pick==null&&now()-t0<T)await sleep(100)});
  beats.push(async g=>{const st=P.el.querySelector(".hv-sc");if(!st)return;const bs=[...st.querySelectorAll(".hv-os button")];
    const pk=P.pick;bs.forEach((b,i)=>{b.disabled=true;b.classList.add(i===s.a?"ok":"no")});
    const tm=st.querySelector(".hv-tm");if(tm)tm.style.visibility="hidden";hop(P.mzEl);
    log("pick",{ok:pk===s.a?1:pk==null?-1:0});
    await narr(g,pk===s.a?"¡Eso! Muy bien.":pk==null?"Es esta:":"Casi. La correcta es esta:");if(!live(g))return;
    await say(g,s.sa||s.o[s.a]);if(s.why&&live(g))await narr(g,s.why)});
  return{html:`<p class="hv-q">${e_(s.q)}</p>${s.play?`<button class="hv-lis" data-hv="lis">${IC.spk}Escuchar</button>`:""}<div class="hv-os">${s.o.map((o,i)=>`<button data-hvo="${i}" class="${sc_(o)}" disabled>${e_(o)}</button>`).join("")}</div><div class="hv-tm"><b></b></div>`,beats,
   onClick(t){if(t.dataset.hv==="lis"&&s.play){try{speak(plain(s.play))}catch(e){}return true}
     if(t.dataset.hvo!=null&&P.pick==null&&!t.disabled){P.pick=+t.dataset.hvo;t.classList.add("sel");return true}}}}
function scTones(s){const u=U(),V=s.v.map(i=>u.v[i]);
  const C=["#2F6CC4","#2FB36B","#E8590C","#D9472B"];
  const D_=["M40 40 L220 40","M40 150 L220 50","M40 110 L120 170 L220 80","M40 40 L220 175"];
  const y=k=>[20,60,100,140,180][k];
  const svg=`<svg viewBox="0 0 260 210">${[0,1,2,3,4].map(k=>`<line x1="30" x2="240" y1="${y(k)}" y2="${y(k)}" stroke="#E6E2DA" stroke-width="2" stroke-dasharray="4 6"/><text x="12" y="${y(k)+5}" font-size="13" fill="#9AA0AE">${5-k}</text>`).join("")}${D_.map((d,k)=>`<path class="c" data-tn="${k}" d="${d}" stroke="${C[k]}" stroke-dasharray="400" stroke-dashoffset="400"/>`).join("")}</svg>`;
  const beats=[g=>narr(g,s.say)];
  V.forEach((w,k)=>beats.push(async g=>{const st=P.el.querySelector(".hv-sc");if(!st)return;
    const p=st.querySelector(`[data-tn="${k}"]`);if(p)p.style.strokeDashoffset="0";
    const r=st.querySelector(`.hv-tnr [data-k="${k}"]`);if(r)r.classList.add("on");
    if(s.n&&s.n[k]){await narr(g,s.n[k]);if(!live(g))return}
    capT(mzName(),`${w[1]}: ${w[2]}`);await say(g,w[0]);await waitG(g,350)}));
  if(s.after)[].concat(s.after).forEach(t=>beats.push(g=>narr(g,t)));
  return{html:`<div class="hv-tn">${svg}<div class="hv-tnr">${V.map((w,k)=>`<div data-k="${k}"><span class="z" style="color:${C[k]}">${e_(w[0])}</span><span class="p">${e_(w[1])}</span><span class="m">${e_(String(w[2]).split("·")[0])}</span></div>`).join("")}</div></div>`,beats}}
function scRtl(s){const u=U(),w=u.v[s.w];
  const beats=[g=>narr(g,s.say)];
  beats.push(async g=>{const a=P.el.querySelector(".hv-arr");if(a)a.classList.add("on");await waitG(g,900)});
  s.L.forEach((x,k)=>beats.push(async g=>{const st=P.el.querySelector(".hv-sc");if(!st)return;
    st.querySelectorAll(".hv-arl div").forEach((d,i)=>d.classList.toggle("on",i===k));capT(mzName(),`${k+1}. ${x[1]}`);await waitG(g,1100)}));
  beats.push(async g=>{P.el.querySelectorAll(".hv-arl div").forEach(d=>d.classList.add("on"));capT(mzName(),`${w[1]}: ${w[2]}`);await say(g,w[0])});
  if(s.after)[].concat(s.after).forEach(t=>beats.push(g=>narr(g,t)));
  return{html:`<div class="hv-arw" lang="ar" dir="rtl">${e_(w[0])}</div><div class="hv-arl">${s.L.map(x=>`<div><b lang="ar">${e_(x[0])}</b><small>${e_(x[1])}</small></div>`).join("")}</div><div class="hv-arr"><svg viewBox="0 0 130 24"><path d="M124 12H10M18 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>se lee así</div>`,beats}}
function scLetters(s){const u=U(),V=s.v.map(i=>u.v[i]);
  const beats=[g=>narr(g,s.say)];
  V.forEach((w,k)=>beats.push(async g=>{const st=P.el.querySelector(".hv-sc");if(!st)return;
    const ds=st.querySelectorAll(".hv-lg div");ds.forEach((d,i)=>{if(i<=k)d.classList.add("in");d.classList.toggle("on",i===k)});
    capT(mzName(),`${w[1]}: ${w[2]}`);if(s.n&&s.n[k]){await narr(g,s.n[k]);if(!live(g))return}await say(g,w[0]);await waitG(g,250)}));
  if(s.after)[].concat(s.after).forEach(t=>beats.push(g=>narr(g,t)));
  return{html:`<div class="hv-lg">${V.map(w=>`<div><b lang="ar">${e_(w[0])}</b><small>${e_(s.lab?s.lab(w):w[1])}</small></div>`).join("")}</div>`,beats}}
function scEnd(s){
  const beats=[];s.pts.forEach((p,k)=>beats.push(async g=>{const li=P.el.querySelectorAll(".hv-goals li")[k];if(li)li.classList.add("on");await waitG(g,520)}));
  beats.push(async g=>{P.el.querySelectorAll(".hv-goals li").forEach(li=>{li.classList.add("ok");const i=li.querySelector("i");if(i)i.textContent="✓"});hop(P.mzEl);
    try{if(typeof confetti==="function")confetti({particleCount:90,spread:80,origin:{y:.35},zIndex:2100,colors:[col()[0],"#FFC53D","#2FB36B","#7C6CF2"]})}catch(e){}
    try{window.HDOG&&HDOG.play&&HDOG.play("fiesta")}catch(e){}
    await narr(g,s.say)});
  return{bg:`linear-gradient(180deg,${col()[1]},${col()[2]})`,big:1,
   html:`<p class="hv-sub">Lo que vas a aprender</p><ul class="hv-goals">${s.pts.map((p,k)=>`<li><i>${k+1}</i><span>${e_(p)}</span></li>`).join("")}</ul>`,beats}}
const MK={hook:scHook,words:scWords,chat:scChat,build:scBuild,pick:scPick,tones:scTones,rtl:scRtl,letters:scLetters,end:scEnd};

/* ---------- reproductor ---------- */
function bars(){const b=P.el.querySelector(".hv-bars");if(!b)return;
  b.innerHTML=P.sc.map((x,i)=>`<i class="${i<P.si?"ok":""}"><b style="width:${i<P.si?100:i===P.si?Math.round(100*P.bi/Math.max(1,x.beats.length)):0}%"></b></i>`).join("")}
function mount(){const s=P.sc[P.si];if(!s)return;const st=P.el.querySelector(".hv-st");
  st.style.setProperty("--hvbg",s.bg||`linear-gradient(180deg,${col()[1]},${col()[2]})`);
  const old=st.querySelector(".hv-sc");if(old)old.remove();
  st.insertAdjacentHTML("beforeend",`<div class="hv-sc">${s.html}</div>`);
  const nz=P.el.querySelector(".hv-nz");if(nz){nz.classList.toggle("big",!!s.big);nz.classList.toggle("off",s.nz==="off")}
  bars()}
async function run(){const g=++P.gen;P.playing=true;ui();
  while(live(g)&&P.si<P.sc.length){const s=P.sc[P.si];
    if(P.bi===0||!P.el.querySelector(".hv-sc"))mount();
    while(live(g)&&P.bi<s.beats.length){try{await s.beats[P.bi](g)}catch(e){console.warn("v212",e)}if(!live(g))return;P.bi++;bars()}
    if(!live(g))return;await waitG(g,500);if(!live(g))return;P.si++;P.bi=0}
  if(live(g)){P.playing=false;P.si=P.sc.length-1;P.bi=P.sc[P.si].beats.length;bars();markSeen(P.l,P.u,2);log("fin",{u:P.u,s:Math.round((now()-P.t0)/1000)});ui(true)}}
function stop(){P.gen++;P.playing=false;hush();talk(P.mzEl,false);P.el&&P.el.querySelectorAll(".hv-talk").forEach(x=>x.classList.remove("hv-talk"));ui()}
function go(si){stop();P.si=Math.max(0,Math.min(P.sc.length-1,si));P.bi=0;mount();run()}
function ui(end){if(!P.el)return;const pp=P.el.querySelector(".hv-pp");if(pp){pp.innerHTML=P.playing?IC.pause:end?IC.again:IC.play;pp.setAttribute("aria-label",P.playing?"Pausa":end?"Ver otra vez":"Reproducir")}
  const v=P.el.querySelector(".hv-vz");if(v)v.setAttribute("aria-pressed",P.voz?"true":"false");
  const st=P.el.querySelector(".hv-start");if(st)st.hidden=!end;}
function unlockAudio(){try{const a=auEl();a.muted=true;a.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";const p=a.play();
  const un=()=>{a.muted=false};if(p&&p.then)p.then(()=>{a.pause();un()},un);else un()}catch(e){}
  try{const u=new SpeechSynthesisUtterance(" ");u.volume=0;speechSynthesis.speak(u)}catch(e){}}
function open(l,u,o){o=o||{};if(!has(l,u)||P.el)return;
  if(!document.getElementById("v212-css")){const st=document.createElement("style");st.id="v212-css";st.textContent=CSS;document.head.appendChild(st)}
  P.l=l;P.u=u;P.si=0;P.bi=0;P.started=false;P.pick=null;
  const data=D[l][u];
  P.sc=data.s.map(s=>{try{const r=MK[s.k](s);r.k=s.k;r.src=s;return r}catch(e){console.warn("v212 escena",s.k,e);return null}}).filter(Boolean);
  const c=col();const el=document.createElement("div");el.id="hv";el.setAttribute("role","dialog");el.setAttribute("aria-label","Video de la clase");
  el.style.setProperty("--hvc",c[0]);
  const ut=HARF[l].units[u];
  el.innerHTML=`<div class="hv-top"><div class="hv-bars"></div><button class="hv-x" data-hv="x" aria-label="Cerrar">×</button></div>
   <p class="hv-ttl">Video · ${e_(ut.t)}</p>
   <div class="hv-st"><div class="hv-nz"><span class="hv-mz" style="display:block;width:100%;height:100%">${mzSVG()}</span></div>
     <div class="hv-cv"><div class="hv-cvmz hv-mz">${mzSVG()}</div><h2>${e_(ut.t)}</h2><p>${e_(mzName())} te lo explica en un video de ${e_(data.d||"1 minuto")}</p>
       <button class="hv-big" data-hv="go">${IC.play}Ver el video</button>${o.auto?`<button class="hv-skip" data-hv="x">Ahora no</button>`:""}</div></div>
   <div class="hv-cap"><b>${e_(mzName())}</b><p>${e_(ut.goal||"")}</p></div>
   <div class="hv-ctl"><button data-hv="again" aria-label="Desde el principio">${IC.again}</button><button data-hv="prev" aria-label="Escena anterior">${IC.prev}</button><button class="hv-pp" data-hv="pp" aria-label="Reproducir">${IC.play}</button><button data-hv="next" aria-label="Escena siguiente">${IC.next}</button><button class="hv-vz" data-hv="vz" aria-pressed="${P.voz}" aria-label="Voz">${IC.voz}</button></div>`;
  document.body.appendChild(el);P.el=el;P.mzEl=el.querySelector(".hv-nz .hv-mz");
  el.addEventListener("click",onClick);
  try{document.documentElement.style.overflow="hidden"}catch(e){}
  bars();ui();markSeen(l,u,1);P.t0=now();log("abre",{u,auto:o.auto?1:0});
  prefetch([].concat(...data.s.map(s=>[].concat(s.say||[],s.after||[],(s.rows||[]).map(r=>r.n).filter(Boolean),s.n||[],s.why||[]))).map(fill).filter(Boolean))}
function close(){if(!P.el)return;stop();log("cierra",{u:P.u,s:P.si,n:P.sc.length,seg:Math.round((now()-P.t0)/1000)});
  try{P.el.remove()}catch(e){}P.el=null;P.mzEl=null;try{document.documentElement.style.overflow=""}catch(e){}
  try{if(typeof render==="function")render()}catch(e){}}
function begin(){const cv=P.el.querySelector(".hv-cv");if(cv)cv.remove();P.started=true;unlockAudio();log("play",{u:P.u});run()}
function onClick(e){const t=e.target.closest("button");if(!t||!P.el)return;e.stopPropagation();
  const s=P.sc[P.si];if(s&&s.onClick&&s.onClick(t))return;
  const a=t.dataset.hv;
  if(a==="x"){close();return}
  if(a==="go"){begin();return}
  if(a==="pp"){if(!P.started){begin();return}if(P.playing){stop();return}
    if(P.si>=P.sc.length-1&&P.bi>=P.sc[P.si].beats.length){P.si=0;P.bi=0;unlockAudio();mount();run();return}unlockAudio();run();return}
  if(a==="again"){if(!P.started){begin();return}unlockAudio();go(0);return}
  if(a==="prev"){if(!P.started)return;unlockAudio();go(P.bi>1?P.si:P.si-1);return}
  if(a==="next"){if(!P.started)return;unlockAudio();go(P.si+1);return}
  if(a==="vz"){P.voz=!P.voz;try{localStorage.setItem("harf-vid-voz",P.voz?"1":"0")}catch(_){}if(!P.voz)hush();ui();return}}
window.HV.open=open;window.HV.close=close;window.HV.P=P;

/* ---------- el póster en la portada de cada parte ---------- */
const okLes=()=>{try{return typeof lesson!=="undefined"&&lesson&&tab==="path"&&!lesson.exam&&!lesson.syn&&!lesson.review&&!lesson.warm&&(lesson.lang||S.lang)===S.lang}catch(e){return false}};
const autoDone={};
const _r=render;
render=function(){_r.apply(this,arguments);
  try{if(!okLes())return;const s=lesson.steps[lesson.i];if(!s||s.k!=="intro"||!has(S.lang,lesson.u))return;
    const stg=document.querySelector(".lesson .stage");if(!stg||stg.querySelector(".hv-post"))return;
    if(!document.getElementById("v212-css")){const st=document.createElement("style");st.id="v212-css";st.textContent=CSS;document.head.appendChild(st)}
    const part=lesson.part|0,sn=seen()[S.lang+":"+lesson.u]|0,c=col(),d=D[S.lang][lesson.u];
    const sm=part>0||sn>=2;
    const h=`<button class="hv-post${sm?" sm":""}" data-hvpost="1" style="--hvc:${c[0]};--hvbg1:${c[1]}"><span class="hv-pmz">${mzSVG()}</span><span class="hv-pt"><b>${sm?"Ver el video otra vez":"Mira el video de la clase"}</b><small>${e_(mzName())} te lo explica · ${e_(d.d||"1 minuto")}</small></span><span class="hv-pb">${IC.play}</span></button>`;
    const h1=stg.querySelector("h1");
    if(h1&&h1.parentElement===stg)h1.insertAdjacentHTML("afterend",h);
    else if(h1&&h1.closest(".lh"))h1.closest(".lh").insertAdjacentHTML("afterend",h);
    else stg.insertAdjacentHTML("afterbegin",h);
    const k=S.lang+":"+lesson.u;
    if(part===0&&!sn&&!autoDone[k]){autoDone[k]=1;setTimeout(()=>{try{if(okLes()&&lesson.steps[lesson.i].k==="intro")open(S.lang,lesson.u,{auto:true})}catch(e){}},450)}
  }catch(e){console.warn("v212 póster",e)}};
document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-hvpost]");if(!b)return;e.stopPropagation();e.preventDefault();
  try{open(S.lang,lesson.u,{})}catch(x){}},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&P.el)close()});
})();
