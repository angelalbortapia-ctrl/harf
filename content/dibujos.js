/* Harf · content/dibujos.js · Qué dibujo 3D (img/loc/) lleva cada palabra. Se busca por el español, así que sirve para todos los idiomas.
   dibujo: significados separados por «|», sin artículo. Lo que va entre paréntesis en el curso no cuenta, salvo lo que está en NO. */
(function(){
"use strict";
if(window.DIB)return;
const T={
acikkitap:"leer|clase|tarea",akvaryum:"pez",anne:"madre|mamá|mujer|esposa|señora",araba:"coche|carro",araba_market:"supermercado|ir de compras|comprar",ari:"abeja",armut:"pera",asci:"cocinero|cocinera|cocinar",atki:"bufanda",ay:"luna|noche",ayna:"espejo|probarse",baba:"padre|papá|hombre|esposo|señor",
balik:"pescado",basket:"pelota|deporte|hacer deporte",bavul:"viaje|vacaciones|maleta",berber:"barbero",biber:"pimiento|pimiento, chile",bilet:"boleto",bisiklet:"bicicleta",camasir:"ropa|ropa, prenda",cami:"mezquita",cantas:"trabajo|trabajo, empleo|trabajar",carsi:"mercado|mercado / bazar|tienda",cay:"té",
"ceket-mavi":"chamarra",cicek:"flor",cilek:"fresa|fresas",corba:"sopa",dag:"montaña",defter:"cuaderno",domates:"jitomate|tomate",ekmek:"pan","elbise-kirmizi":"vestido",eldiven:"guantes",elma:"manzana|manzanas",et:"carne","etek-mavi":"falda",ev:"casa|casa, hogar|vivir",futbol:"fútbol|partido|juego",gazete:"periódico|noticia|noticias",
gemi:"barco","gomlek-mavi":"camisa",gozluk:"lentes",gunes:"sol|sol, día|soleado|día soleado|día",gunessemsiye:"jardín de té",havuc:"zanahoria",hemsire:"enfermera|enfermero|enfermero, enfermera",ilac:"medicina|medicamento",isci:"obrero|obrero, obrera",istasyon:"estación|estación de tren",kahve:"café|café turco",kalem:"lápiz|lápiz, pluma|escribir",
kamera:"cámara|foto",kanepe:"sofá|sala",kaplan:"tigre",kaplumbaga:"tortuga",kar:"nieve|nieve, nevar|nevar",karpuz:"sandía",kedi:"gato|gato, gata",kiraz:"cereza",kitaplar:"libro|biblioteca|estudiar",kiz:"hija|niña|hermana menor|hermana",klaket:"película|cine",koli:"caja",kopek:"perro",kosmak:"correr",kulaklik:"música|escuchar",
kurt:"lobo","kus-mavi":"pájaro","kutu-kirmizi":"regalo",limon:"limón",makas:"tijeras",mektup:"sobre|carta|correo electrónico",mesaj:"mensaje",mum:"vela",muz:"plátano|plátanos",muze:"museo",ogretmen:"maestro|maestro, maestra|maestra",ogul:"hijo|niño|niño, hijo|hermano|chico|hermano menor",ot:"planta",otel:"hotel",otobus:"autobús",
"pantolon-mavi":"pantalón|jeans",para:"dinero|efectivo|pagar|cambio|sueldo|sueldo, salario","pas-es":"España","pas-gb":"inglés","pas-mx":"México","pas-tr":"Turquía","pas-us":"Estados Unidos",pasta:"postre|cumpleaños",patates:"papa|papas",peynir:"queso",pilav:"arroz|arroz cocido",pilbos:"batería",plaj:"playa|verano",polis:"policía",
portakal:"naranja|naranjas",saat:"hora|reloj|despertador",salata:"ensalada|lechuga",salatalik:"pepino","sapka-kirmizi":"sombrero",sarilma:"amor|amar|gustar mucho",sebze:"verdura|verduras",semsiye:"paraguas",sirtcanta:"mochila",sogan:"cebolla",steteskop:"doctor|doctor, doctora|médico",su:"agua",sut:"leche",taksi:"taxi",tatli:"dulce",
tavuk:"pollo",telefon:"celular|teléfono|llamar por teléfono|aplicación",tenis:"tenis",tereyagi:"mantequilla",tilki:"zorro",tren:"tren",ucak:"avión|aeropuerto",uzum:"uva|uvas",yagmur:"lluvia|lluvia, llover|llover",yatak:"cama|recámara|dormir",yerlamba:"lámpara",yumurta:"huevo",yuzmek:"nadar",zeytin:"aceituna"
};
/* con ese paréntesis la palabra ya es otra cosa */
const NO=new Set(["café (color)","caja (para pagar)","tierra (suelo)","si (condicional)","tomar (agarrar)","tarde (hora)","ciudad (centro)","sueño (tener sueño)","señora (con el apellido)","señora (muy formal)","bajo (de estatura)","número","sobre"]);
const M=new Map();for(const k in T)T[k].split("|").forEach(e=>{if(!M.has(e))M.set(e,k)});
const lim=s=>s.replace(/<[^>]*>/g,"").replace(/\s*·.*$/,"").replace(/\s*\([^)]*\)/g,"").trim(),art=s=>s.replace(/^(el|la|los|las|un|una)\s+/i,""),C=new Map();
function de(e){if(!e)return null;if(C.has(e))return C.get(e);let r=null;if(!NO.has(e)){const a=art(lim(String(e)));r=M.get(a)||M.get(art(a.split(/\s*[\/;]\s*/)[0]))||M.get(a.split(/\s*,\s*/)[0])||null}C.set(e,r);return r}
const url=k=>`img/loc/${k}.webp`,VISTO=new Set();
/* se piden desde que abre la lección para que no aparezcan tarde */
function trae(L){L.forEach(e=>{const k=de(e);if(k&&!VISTO.has(k)){VISTO.add(k);const i=new Image();i.decoding="async";i.src=url(k)}})}
window.DIB={de,url,trae,T,M};
})();
