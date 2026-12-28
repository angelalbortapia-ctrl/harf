/* Harf · content/dibujos.js · Qué dibujo 3D (img/loc/) lleva cada palabra. Se busca por el español, así que sirve para todos los idiomas.
   dibujo: significados separados por «|», sin artículo. Lo que va entre paréntesis en el curso no cuenta, salvo lo que está en NO. */
(function(){
"use strict";
if(window.DIB)return;
const T={
acikkitap:"leer|clase|tarea|cuento|poema|poesía|historia|receta médica|tesis|bibliografía",akvaryum:"pez",anne:"madre|mamá|mujer|esposa|señora",araba:"coche|carro",araba_market:"supermercado|ir de compras|comprar",ari:"abeja",armut:"pera",asci:"cocinero|cocinera|cocinar",atki:"bufanda",ay:"luna|noche",ayna:"espejo|probarse",baba:"padre|papá|hombre|esposo|señor",
balik:"pescado",basket:"pelota|deporte|hacer deporte",bavul:"viaje|vacaciones|maleta",berber:"barbero",biber:"pimiento|pimiento, chile",bilet:"boleto",bisiklet:"bicicleta",camasir:"ropa|ropa, prenda",cami:"mezquita",cantas:"trabajo|trabajo, empleo|trabajar",carsi:"mercado|mercado / bazar|tienda",cay:"té",
"ceket-mavi":"chamarra",cicek:"flor",cilek:"fresa|fresas",corba:"sopa",dag:"montaña",defter:"cuaderno",domates:"jitomate|tomate",ekmek:"pan|panadería","elbise-kirmizi":"vestido",eldiven:"guantes",elma:"manzana|manzanas",et:"carne","etek-mavi":"falda",ev:"casa|casa, hogar|vivir",futbol:"fútbol|partido|juego",gazete:"periódico|noticia|noticias|periodista|artículo|titular|editorial|noticiero",
gemi:"barco","gomlek-mavi":"camisa",gozluk:"lentes",gunes:"sol|sol, día|soleado|día soleado|día",gunessemsiye:"jardín de té",havuc:"zanahoria",hemsire:"enfermera|enfermero|enfermero, enfermera",ilac:"medicina|medicamento",isci:"obrero|obrero, obrera",istasyon:"estación|estación de tren",kahve:"café|café turco",kalem:"lápiz|lápiz, pluma|escribir",
kamera:"cámara|foto",kanepe:"sofá|sala",kaplan:"tigre",kaplumbaga:"tortuga|lento|despacio",kar:"nieve|nieve, nevar|nevar|invierno",karpuz:"sandía",kedi:"gato|gato, gata",kiraz:"cereza",kitaplar:"libro|biblioteca|estudiar",kiz:"hija|niña|hermana menor|hermana",klaket:"película|cine",koli:"caja",kopek:"perro|mascota|animal",kosmak:"correr",kulaklik:"música|escuchar",
kurt:"lobo","kus-mavi":"pájaro","kutu-kirmizi":"regalo",limon:"limón",makas:"tijeras",mektup:"sobre|carta|correo electrónico",mesaj:"mensaje|mandar mensaje",mum:"vela",muz:"plátano|plátanos",muze:"museo|gobierno|ayuntamiento|municipio",ogretmen:"maestro|maestro, maestra|maestra",ogul:"hijo|niño|niño, hijo|hermano|chico|hermano menor|joven|estudiante",ot:"planta",otel:"hotel",otobus:"autobús|transporte público",
"pantolon-mavi":"pantalón|jeans",para:"dinero|efectivo|pagar|cambio|sueldo|sueldo, salario|salario mínimo|préstamo|ingresos","pas-es":"España","pas-gb":"inglés","pas-mx":"México","pas-tr":"Turquía","pas-us":"Estados Unidos",pasta:"postre|cumpleaños",patates:"papa|papas",peynir:"queso",pilav:"arroz|arroz cocido",pilbos:"batería",plaj:"playa|verano",polis:"policía",
portakal:"naranja|naranjas",saat:"hora|reloj|despertador",salata:"ensalada|lechuga",salatalik:"pepino","sapka-kirmizi":"sombrero",sarilma:"amor|amar|gustar mucho",sebze:"plato / verdura|platillo, verdura|verdura|verduras",semsiye:"paraguas",sirtcanta:"mochila",sogan:"cebolla",steteskop:"doctor|doctor, doctora|médico",su:"agua",sut:"leche",taksi:"taxi",tatli:"dulce",
tavuk:"pollo",telefon:"celular|teléfono|llamar por teléfono|aplicación|llamar",tenis:"tenis",tereyagi:"mantequilla",tilki:"zorro",tren:"tren",ucak:"avión|aeropuerto",uzum:"uva|uvas",yagmur:"lluvia|lluvia, llover|llover",yatak:"cama|recámara|dormir|cuarto|insomnio",yerlamba:"lámpara",yumurta:"huevo",yuzmek:"nadar",zeytin:"aceituna",
goz:"ojo|ojos|ver",kulak:"oreja|oído",agiz:"boca|hablar|hablar, decir",burun:"nariz",el:"mano",parmak:"dedo",ayak:"pie",kol:"brazo",bacak:"pierna",dis:"diente|diente, muela|muela",kalp:"corazón",gobek:"panza|estómago",sac:"pelo|cabello|peinarse",
ayakkabi:"zapato|zapatos",corap:"calcetines",palto:"abrigo",tisort:"camiseta|playera",kazak:"suéter",kemer:"cinturón",yuzuk:"anillo",pijama:"pijama",cizme:"botas",canta:"bolsa",cuzdan:"cartera",
at:"caballo",inek:"vaca|vaca, toro",koyun:"oveja|borrego|oveja, borrego",aslan:"león",fil:"elefante",maymun:"mono",tavsan:"conejo",ayi:"oso",panda:"panda",domuz:"cerdo",fare:"ratón",yilan:"serpiente",kelebek:"mariposa",tavukk:"gallina",kurbaga:"rana",deve:"camello",
masa:"mesa",sandalye:"silla|sentarse",kapi:"puerta",pencere:"ventana",dolap:"clóset|clóset, armario|armario",buzdolabi:"refrigerador",merdiven:"escalera|escaleras",dus:"regadera|bañarse",kuvet:"baño",ocak:"cocina",sabun:"jabón",havlu:"toalla",tarak:"peine",yastik:"almohada",cop:"basura",ampul:"foco|luz|idea|entender|saber|darse cuenta|invento|inventar",
bicak:"cuchillo",catal:"tenedor",kasik:"cuchara",tencere:"olla",tava:"sartén",fincan:"taza",bardak:"vaso",tabak:"plato",sise:"botella",kagit:"papel",dis_fircasi:"cepillo de dientes",
bulut:"nube|nublado|día nublado|cielo|aire",ruzgar:"viento|con viento|hacer viento|fresco",sicak:"caluroso|caluroso, calor|calor|caliente|caliente / calor",soguk:"frío",agac:"árbol",ilkbahar:"primavera",sonbahar:"otoño",yaprak:"hoja",cimen:"pasto",orman:"bosque|naturaleza",gol:"lago",nehir:"río",ada:"isla",deniz:"mar|ola",yildiz:"estrella|estrellas",tas:"piedra",col:"desierto",ates:"fuego|guerra",
hastane:"hospital",okul:"escuela|universidad|graduarse",eczane:"farmacia",banka:"banco",park:"parque",kilise:"iglesia",lokanta:"restaurante",apartman:"departamento",fabrika:"fábrica|contaminación|emisiones",sehir:"ciudad",kopru:"puente",ofis:"oficina|empresa|puesto|hacer cola",
bilgisayar:"computadora|internet",televizyon:"televisión|pantalla",radyo:"radio",anahtarr:"llave",harita:"mapa",motosiklet:"moto",metro:"metro",sarj:"cargador",klavye:"teclado|tecla",takvim:"mes|calendario|horario",hafta:"semana",wifi:"wifi|en línea",fis:"cuenta|la cuenta|recibo",kart:"tarjeta",menu:"menú",dolma_kalem:"pluma",cam:"vidrio",
seker:"azúcar",tuz:"sal",sarimsak:"ajo",misir:"maíz",seftali:"durazno",ananas:"piña",mantar:"champiñón",meyvesuyu:"jugo|jugo de naranja",bira:"cerveza",sarap:"vino",kruvasan:"croissant",makarna:"fideos",fasulye:"frijoles",
renk_kirmizi:"rojo",renk_mavi:"azul",renk_siyah:"negro",renk_beyaz:"blanco|blanco / blanca",renk_yesil:"verde",renk_sari:"amarillo",renk_turuncu:"anaranjado",renk_pembe:"rosa",renk_gri:"gris",renk_mor:"morado",renk_kahverengi:"café (color)",renk:"color",
mutlu:"feliz|contento|ponerse feliz",uzgun:"triste",kizgin:"enojado",saskin:"sorprendido",korkmus:"miedo|preocupado",yorgun:"cansado|sueño|tengo sueño|descansar",hasta:"enfermo|enfermarse|fiebre",lezzet:"rico (de comer)|rico (sabroso)|hambre|tengo hambre|hambriento",
bebek:"bebé",aile:"familia|familia / casa",dede:"abuelo|viejo|jubilado|jubilarse",nine:"abuela",satici:"vendedor|vendedor, vendedora|vender",muhendis:"ingeniero|ingeniero, ingeniera",avukat:"abogado|abogado, abogada",sofor:"chofer",sarkici:"cantar|canción",dansci:"bailar",yurumek:"caminar|ir|pasear",icmek:"beber|sed|tengo sed|sediento",uyanmak:"levantarse|despertarse",
ok_sag:"derecha|a la derecha",ok_sol:"izquierda|a la izquierda",ok_ileri:"derecho / recto|derecho, recto|todo derecho|derecho",ok_asagi:"abajo",evet:"sí",hayir:"no",soru:"pregunta|preguntar",buyuk:"grande",kucuk:"pequeño|pequeñito",
/* tanda 4: lo que comparten los cinco idiomas */
n0:"cero",n1:"uno",n2:"dos",n3:"tres",n4:"cuatro",n5:"cinco",
n6:"seis",n7:"siete",n8:"ocho",n9:"nueve",n10:"diez",n11:"once",
n12:"doce",n13:"trece",n14:"catorce",n15:"quince",n20:"veinte",n30:"treinta",
n40:"cuarenta",n50:"cincuenta",n60:"sesenta",n70:"setenta",n80:"ochenta",n90:"noventa",
n100:"cien",n1000:"mil",d_lun:"lunes",d_mar:"martes",d_mie:"miércoles",d_jue:"jueves",
d_vie:"viernes",d_sab:"sábado",d_dom:"domingo",hoy:"hoy",manana:"mañana",ayer:"ayer",
anio:"año",hola:"hola|saludar",gracias:"gracias|muchas gracias|agradecer",perdon:"perdón|disculpe|disculpa",claro:"claro|de acuerdo|estar de acuerdo|estar a favor",idioma:"idioma|traducción|dialecto|traducir",
yo:"yo",tu:"tú",gusto:"mucho gusto|conocer|conocer a alguien|acuerdo|tratado|negociar|reconciliarse",bueno:"bueno|bien|recomendar|ventaja",malo:"malo|desventaja|mal",tia:"tía",
tio:"tío",primo:"primo|prima",nieto:"nieto|nieta",amigo:"amigo|amiga|amigo cercano|compañero|compañero de clase|confianza",gente:"gente|persona|personas|todos|sociedad|público|lleno de gente|ciudadano",equipo:"equipo|participar|cooperar|juntos",
novios:"novio|novia|pareja|relación",boda:"boda|casarse|anillos",jefe:"jefe|director|gerente|empresario",cliente:"cliente|gastar",vecino:"vecino|barrio|colonia",cabeza:"cabeza|cara",
cuerpo:"cuerpo|piel",lengua:"lengua",rodilla:"rodilla",hombro:"hombro",espalda:"espalda",dolor:"dolor|herida",
fuerte:"fuerte",nervioso:"nervioso|ansiedad",aburrido:"aburrido",tranquilo:"tranquilo|paz|relajarse|bienestar",estres:"estrés|quejarse|queja",pensar:"pensar|creer|imaginar|recordar|creo que|quizás|tal vez|dudar",
risa:"reírse|chiste|juego de palabras",calle:"calle|banqueta",cerca:"cerca",lejos:"lejos",aqui:"aquí|lugar|ubicación",jardin:"jardín",
camino:"camino",plaza:"plaza|fuente",pared:"pared|muro",techo:"techo",subir:"subir",bajar:"bajar",
trafico:"tráfico|embotellamiento|semáforo",seguro:"seguro|proteger|defender",pais:"país",mexicano:"mexicano|mexicana|méxico",renta:"renta",mudarse:"mudarse",
accidente:"accidente",terremoto:"terremoto",inundacion:"inundación",querer:"querer|quiero|gustar|me gusta|desear",dar:"dar|premio",traer:"traer|llevar",
abierto:"abierto|abrir",cerrado:"cerrado|cerrar",esperar:"esperar|plazo|fecha límite",ayudar:"ayudar|apoyar",fiesta:"fiesta|celebrar|feliz cumpleaños",gimnasio:"gimnasio|hacer ejercicio",
ganar:"ganar|logro",video:"video",empezar:"empezar|comenzar",terminar:"terminar|al final|final",lavar:"lavar",limpiar:"limpiar",
importante:"importante",ruido:"ruido|anunciar",cobija:"cobija",almuerzo:"almuerzo|comer|alimentación|comida",cena:"cena|cenar",desayuno:"desayuno|desayunar",
fruta:"fruta|sano",mitad:"mitad",talla:"talla",kilo:"kilo|pesado",nuevo:"nuevo",examen:"examen|aprobar",
respuesta:"respuesta|responder|contestar",contrato:"contrato|firmar|redacción|solicitud|declaración",curriculum:"currículum|solicitar",presupuesto:"presupuesto|calcular|impuesto",oferta:"oferta|descuento|barato",costar:"costar|precio|precios",
jugar:"jugar|pasatiempo",dibujar:"dibujar",buscar:"buscar|pista",encontrar:"encontrar|descubrimiento|resolver",investigacion:"investigación|investigador|científico|experimento|hipótesis",rey:"rey|imperio|gobernar",
ecologia:"medio ambiente|sostenible|tierra|energía renovable",calentamiento:"calentamiento global|cambio climático",ahorrar:"ahorrar|ahorro",aumentar:"aumentar|inversión|invertir|aumento|mejorar|inflación|economía",reducir:"reducir|pobreza",votar:"votar|elección|elegir|opinión pública|encuesta",
arte:"arte|pintor",cuadro:"cuadro|exposición|obra maestra",teatro:"actor|escena|trama|personaje|guion",reciclar:"reciclar|reciclaje",ley:"ley|igualdad|razonable",redsocial:"red social|redes sociales",
descargar:"descargar|bajar algo",enviar:"enviar|mandar",tormenta:"tormenta",navidad:"navidad",cohetes:"fuegos artificiales",robot:"inteligencia artificial|robot",
debate:"debate|discutir|discusión|argumento",entrevista:"entrevista de trabajo|junta|contratar",perderse:"perderse",clima:"clima",rapido:"rápido|de repente",siempre:"siempre|todos los días|cada día",
primero:"primero",vacio:"vacío",lleno:"lleno",sucio:"sucio"
};
/* con ese paréntesis la palabra ya es otra cosa */
const NO=new Set(["mañana (parte del día)","mañana (temprano)","la mañana","por la mañana","en fin, bueno","bueno, en fin","derecho (que se tiene)","el sueño (deseo)","sueño (deseo y al dormir)","rico (con dinero)","caja (para pagar)","tierra (suelo)","si (condicional)","tomar (agarrar)","tarde (hora)","ciudad (centro)","señora (con el apellido)","señora (muy formal)","bajo (de estatura)","número","sobre"]);
const M=new Map();for(const k in T)T[k].split("|").forEach(e=>M.set(e,k));
const lim=s=>s.replace(/<[^>]*>/g,"").replace(/\s*·.*$/,"").replace(/\s*\([^)]*\)/g,"").trim(),art=s=>s.replace(/^(el|la|los|las|un|una)\s+/i,""),C=new Map();
function de(e){if(!e)return null;if(C.has(e))return C.get(e);let r=null;if(!NO.has(e)){const e0=String(e),a=art(lim(e0)),b=a.toLowerCase();r=M.get(e0)||M.get(a)||(/^(sí|no)$/.test(b)?M.get(b):null)||M.get(art(a.split(/\s*[\/;]\s*/)[0]))||M.get(a.split(/\s*,\s*/)[0])||null}C.set(e,r);return r}
const url=k=>`img/loc/${k}.webp`,VISTO=new Set();
/* se piden desde que abre la lección para que no aparezcan tarde */
function trae(L){L.forEach(e=>{const k=de(e);if(k&&!VISTO.has(k)){VISTO.add(k);const i=new Image();i.decoding="async";i.src=url(k)}})}
window.DIB={de,url,trae,T,M};
})();
