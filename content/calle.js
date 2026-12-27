/* Harf · content/calle.js (e96) · El mapa de turco es una calle: cada unidad es un edificio con su local abajo.
   Cada parte de la unidad levanta un piso; la que sigue está en obra y las demás unidades siguen cerradas.
   Tocar un piso repasa solo esa parte y tocar el letrero, toda la unidad. Las ventanas se apagan cuando a ese piso ya le toca repaso.
   Se carga solo cuando se necesita (ver e96 en index.html). Va en un shadow root: ni sus estilos tocan la app ni los de la app lo tocan.
   Guarda en S.calle[unidad]={n:repasos,t:último}. Si algo falla, e96 deja el mapa de antes. */
(function(){
"use strict";
if(window.HCALLE)return;
const hc=window.__hc||function(){},IMG="img/calle/",PX=101,UP=2.182015*PX,FL=.420231*PX,DAY=864e5,LISTOS=["A1"];   /* niveles ya dibujados; los demás conservan su mapa de antes */
/* unidad: [nombre corto, letrero, qué local es, techo] · techo: 0 teja, 1 mirador, 2 azotea, 3 cúpulas */
const D=[["Sonidos","Plakçı","Tienda de discos",0],["Saludos","Pansiyon","Casa de huéspedes",1],["¿De dónde eres?","Seyahat","Agencia de viajes",2],["Números y precios","Çarşı","Bazar de lámparas",3],["La familia","Fotoğrafçı","Estudio de fotos",1],["Restaurante","Lokanta","Fonda",0],["La ciudad","Danışma","Módulo de información",2],["Sonidos que cambian","Fıstıkçı Şahap","Pistaches Şahap",0],["La hora y los días","Saatçi","Relojería",1],["Mi día","Fırın","Panadería",0],["Un té o el té","Çay evi","Casa de té",0],["Ropa y tallas","Butik","Tienda de ropa",2],["Mi casa","Mobilya","Mueblería",1],["El clima","Şemsiyeci","Tienda de paraguas",0],["En la farmacia","Eczane","Farmacia",2],["Colores y animales","Kuşçu","Tienda de pájaros",0],["Profesiones","İş giyim","Ropa de trabajo",1],["El mercado","Manav","Frutería",2],["Transporte","Bilet","Taquilla de boletos",3],
["Ayer","Kartpostal","Tienda de postales",2],["Fin de semana","Çay bahçesi","Jardín de té",1],["Planes","Kahve falı","Lectura del café",0],["Costumbres","Simitçi","Tienda de simit",2],["Trabajo y escuela","Kırtasiye","Papelería",0],["En la caja","Market","Súper",2],["Deportes","Spor","Tienda de deportes",0],["De quién y de qué","Kurukahveci","Tostador de café",1],["Hacer y ser","Tamirci","Taller de reparación",0],["Tecnología","Telefoncu","Tienda de celulares",2],["Cómo me siento","Aktar","Herbolaria",1],["Dicen que…","Berber","Peluquería",0],["Antes y ahora","Antikacı","Antigüedades",1],["Fui y compré","Kuru temizleme","Tintorería",2],["Comparar","Halıcı","Tienda de alfombras",3],["El mejor","Baklavacı","Tienda de baklava",1],["Poder y deber","Ev eşyası","Cosas para la casa",2],["Consejos","Klinik","Consultorio",0],["Me gustaría…","Kahvaltı","Desayunos",1],["Porque","Çiçekçi","Florería",2],["Cuando, antes, después","Hırdavat","Ferretería",0],["Cuánto","Kuruyemiş","Frutos secos",2],["El objeto concreto","Terzi","Sastrería",0],["Contar una historia","Masal evi","Casa de cuentos",1],["Repaso de A2","Pazar","Tianguis",3],
["El trabajo","Ofis","Oficina",2],["Pude y podré","Sürücü kursu","Escuela de manejo",0],["Una experiencia","Kafe","Café",1],["Desde que","Nakliyat","Mudanzas",2],["En cuanto","Otogar","Central de autobuses",3],["Mi opinión","Kıraathane","Café de lectura",0],["Lo que hiciste","Kayıp eşya","Objetos perdidos",0],["Si pasara…","Piyango","Lotería",2],["Se hizo","Müze","Museo",3],["Dijo que…","Gazeteci","Puesto de periódicos",0],["Entre nosotros","Gelinlik","Vestidos de novia",1],["La persona que…","Emlakçı","Inmobiliaria",2],["Problemas de la ciudad","Belediye","Ayuntamiento",3],["Fiestas","Şekerci","Dulcería",1],
["Debatir","Fikir kulübü","Club de debate",0],["Ciencia","Laboratuvar","Laboratorio",2],["Deducir","Dedektif","Detective",1],["Historia","Tarih müzesi","Museo de historia",3],["Economía","Döviz","Casa de cambio",2],["Lo que habría pasado","Sigorta","Seguros",0],["Medio ambiente","Geri dönüşüm","Centro de reciclaje",2],["Mientras","Noter","Notaría",0],["Arte y cine","Sinema","Cine",1],["Salud","Spor salonu","Gimnasio",2],["Correo formal","Postane","Oficina de correos",0],["Sociedad","Meclis","Parlamento",3],
["Escribir un ensayo","Yayınevi","Editorial",1],["Humor y refranes","Tiyatro","Teatro",3],["Lenguaje académico","Üniversite","Universidad",1],["Prensa","Matbaa","Imprenta",2],["Negociar","Kapalı Çarşı","Gran Bazar",3],["Formas de hablar","Kahvehane","Casa de café",0],
["Retórica","Radyo","Estación de radio",2],["Traducir matices","Tercüme","Oficina de traducción",0],["Literatura","Sahaf","Libros viejos",1],["Tu discurso","Konferans","Sala de conferencias",3]];
/* pieza de cada unidad: color de sus muros, forma de sus ventanas y remate (0 teja, 1 mirador, 2 azotea, 3 cúpulas) */
const MU=["verde","rosa","azul","ocre","menta","crema","salmon","blanco"],TE=["teja","mirador","azotea","cupula"],BM="01234560356142732512013452634051234621053416243056215013516403014523572156146432",BE="20302112030211203021120302112030211203021120302112030211203021120302112030211203";
const BAR={A1:"Karaköy",A2:"Balat",B1:"Kadıköy",B2:"Beşiktaş",C1:"Beyoğlu",C2:"Cağaloğlu"};
const X=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const fx=n=>{try{sfx(n)}catch(_){hc(_)}},di=t=>{try{speak(t)}catch(_){hc(_)}},log=(k,o)=>{try{window.H82&&H82.log(k,o)}catch(_){hc(_)}},guarda=()=>{try{save()}catch(_){hc(_)}};
const quieto=()=>{try{return matchMedia("(prefers-reduced-motion:reduce)").matches}catch(_){return false}};
const mezcla=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const IC={x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',voz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',mas:'<svg viewBox="0 0 24 24"><g fill="currentColor"><circle cx="5.500" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18.500" cy="12" r="2"/></g></svg>',foco:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3z" fill="#FFD36B" stroke="#5A3A12" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M7 4.500v15l12.500-7.500z" fill="currentColor"/></svg>',mudo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M16 9.500l5 5M21 9.500l-5 5"/></svg>',izq:'<svg viewBox="0 0 24 24"><path d="M14.500 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>',der:'<svg viewBox="0 0 24 24"><path d="M9.500 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'};

/* ---------- estado, siempre leído del avance de Harf ---------- */
const lv=i=>{try{return lvlOf("tr",i)}catch(_){return "A1"}};
const ESPERA=[1,3,7,15,30,60];   /* días que un local aguanta con la luz apagada según las veces repasado */
const deParte=(u,np,k)=>{const per=Math.ceil((u.v||[]).length/np);return (u.v||[]).slice(k*per,(k+1)*per)};
/* de un piso: cuántas de sus palabras ya vencieron, o -1 si nadie ha entrado en mucho tiempo */
function toca(i,k,np,p,Q,now){let n=0;deParte(HARF.tr.units[i],np,k).forEach(w=>{const c=Q[w[0]];if(c&&c.due<=now)n++});
  const c=S.calle&&S.calle[i],m=c&&c.p&&c.p[k]||c,t=Math.max(c?c.t||0:0,m?m.t||0:0,p.at||0);if(!n&&t&&now-t>ESPERA[Math.min(ESPERA.length-1,m?m.n||0:0)]*DAY)n=-1;return n}
function datos(){const U=HARF.tr.units,p=prog("tr"),Q=srs("tr"),now=Date.now();let cur=harfSig(U,p);const all=cur<0;if(all)cur=U.length-1;
  const L=U.map((u,i)=>{const q=p[i]||{},d=!!q.done,np=typeof npOf==="function"?npOf(u):3,k=(q.parts||[]).filter(Boolean).length;
    const h=[];for(let j=0;j<np;j++)h.push(d||!!(q.parts||[])[j]);const pz=h.map((x,j)=>x?toca(i,j,np,q,Q,now):0),v=pz.filter(x=>x>0).reduce((a,b)=>a+b,0),sec=pz.filter(Boolean).length,k0=h.indexOf(false);
    /* e: 0 cerrado, 1 en obra (aquí vas o ya empezaste), 3 completo · h: partes hechas · pz: lo que toca en cada piso */
    return {i,d,cur:!all&&i===cur,ab:d||i<=cur,lv:lv(i),np,k:Math.min(k,np-1),sig:k0<0?0:k0,h,pz,e:d?3:(i===cur&&!all)||k?1:0,luz:v||(sec?-1:0),sec}});
  const N=[];L.forEach(u=>{let g=N[N.length-1];if(!g||g.lv!==u.lv)N.push(g={lv:u.lv,u:[]});g.u.push(u)});
  return {L,N,cur,all,g:N.find(g=>g.u.some(u=>u.i===cur))||N[0]}}
const nom=i=>D[i]||[HARF.tr.units[i].t,"Dükkân","Local",i%4];

/* ---------- dibujo de la calle ---------- */
const CSS=`:host{all:initial;display:block;font-family:var(--f,-apple-system,sans-serif);color:#1C1915;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
*{box-sizing:border-box}button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;touch-action:manipulation}button:focus-visible{outline:3px solid #0F5C99;outline-offset:2px}
.via{position:relative;overflow:hidden;background:#CFE4EA}.esc{position:absolute;left:0;bottom:0;width:390px;transform-origin:0 100%}
.piso{position:absolute;left:0;width:390px;background:url(${IMG}tramo.webp) 0 100%/390px ${(2*UP).toFixed(3)}px repeat-y}
.esc img{position:absolute;display:block;pointer-events:none}
.ed{position:absolute;width:0;height:0}.ed.prende img{animation:prende .9s ease-out both}@keyframes prende{0%{filter:brightness(.55)}45%{filter:brightness(1.28)}100%{filter:none}}.ed img.ap{filter:brightness(.66) saturate(.8)}
.zo{position:absolute;width:176px}.zo:active{background:rgba(255,236,190,.28);border-radius:14px}
.loc{position:absolute;width:184px;height:46px;display:flex;align-items:center;justify-content:center;padding-top:9px}
.pl{display:flex;align-items:center;gap:5px;max-width:184px;height:26px;padding:0 9px;border-radius:7px;background:#FFFBF1;border:1.500px solid #C9AE84;box-shadow:0 2px 4px rgba(60,36,14,.28);font-size:13px;font-weight:700;line-height:1;white-space:nowrap}
.pl b{font-weight:800;color:#8F3219}.pl em{font-style:normal;overflow:hidden;text-overflow:ellipsis}
.no .pl{background:#EFE8DA;color:#5F5444;box-shadow:none}.no .pl b{color:#5F5444}.ya .pl{background:#B44123;border-color:#8F3219;color:#FFFDF8}.ya .pl b{color:#FFE3C2}
.pl i{flex:none;font-style:normal;display:flex;align-items:center;gap:1px;margin:0 -5px 0 1px;height:19px;padding:0 6px 0 3px;border-radius:99px;background:#FFE2A0;color:#5A3A12;font-size:12.500px;font-weight:800}.pl i svg{width:15px;height:15px}
.mz{position:absolute;width:62px;height:62px;border-radius:50%;background:#FFFBF1;border:3px solid #B44123;box-shadow:0 4px 10px rgba(60,36,14,.35);overflow:hidden;pointer-events:none}.mz svg{position:absolute;left:3px;top:4px;width:50px;height:64px}.mz::after{content:""}
.hito{position:absolute;left:50%;transform:translateX(-50%);height:30px;padding:0 12px;border-radius:99px;background:#FFFBF1;border:1.500px solid #C9AE84;font-size:12.500px;font-weight:800;white-space:nowrap;box-shadow:0 2px 5px rgba(60,36,14,.3)}.hito.no{color:#6B6050;background:#EFE8DA}
.vid{position:absolute;left:50%;transform:translateX(-50%);width:84px;height:46px;display:flex;align-items:center;justify-content:center}.vid i{font-style:normal;display:flex;align-items:center;gap:4px;height:30px;padding:0 10px 0 7px;border-radius:99px;background:#0F5C99;color:#FFFDF8;font-size:13px;font-weight:800;white-space:nowrap;box-shadow:0 2px 5px rgba(20,40,70,.35)}.vid svg{width:15px;height:15px}
.exa{position:absolute;left:50%;transform:translateX(-50%);min-height:44px;padding:0 18px;border-radius:14px;background:#FFFBF1;border:2px solid #C9AE84;font-size:15px;font-weight:800;box-shadow:0 3px 8px rgba(60,36,14,.3);white-space:nowrap}
.cab{display:flex;align-items:flex-start;gap:10px;padding:0 16px 10px}.cab h3{margin:0;font:600 21px/1.200 var(--f-disp,Georgia,serif);letter-spacing:-.01em}.cab small{display:block;margin-top:3px;font-size:14px;color:#5A4636}.cab>span{flex:1;min-width:0}
.ver{flex:none;height:44px;padding:0 14px;border-radius:12px;background:#F6E3DB;color:#8F3219;font-size:15px;font-weight:700}
.niv{display:flex;gap:6px;padding:0 16px 12px}.niv button{flex:1;min-width:0;height:44px;border-radius:12px;background:#F4ECDF;color:#5A4636;font-size:14.500px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px}.niv i{width:58%;height:4px;border-radius:9px;background:#DDCBB1;overflow:hidden}.niv u{display:block;height:100%;background:#1F7A4A}
.niv button[aria-pressed=true]{background:#B44123;color:#FFFDF8}.niv button[aria-pressed=true] i{background:rgba(255,255,255,.35)}.niv button[aria-pressed=true] u{background:#FFFDF8}
.toda{position:fixed;inset:0;z-index:9500;display:flex;flex-direction:column;background:#FBF3E6}.top{flex:none;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 8px) 12px 8px}.top b{display:block;font:600 19px/1.150 var(--f-disp,Georgia,serif)}.top small{font-size:13.500px;color:#5A4636}.top>span{flex:1;min-width:0}
.re{width:44px;height:44px;flex:none;border-radius:50%;background:#F1E6D4;display:grid;place-items:center}.re svg{width:21px;height:21px}
.sc{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:#4FA3A0}.toda .niv{padding:0 12px 8px;flex:none}
.pie{flex:none;padding:10px 14px calc(env(safe-area-inset-bottom) + 12px);background:#FBF3E6;box-shadow:0 -6px 16px rgba(60,36,14,.12)}
.big{display:block;width:100%;min-height:54px;padding:6px 16px;border-radius:16px;background:#B44123;color:#FFFDF8;font-size:17px;font-weight:700;box-shadow:0 4px 0 #8F3219;line-height:1.200}.big:active{transform:translateY(3px);box-shadow:0 1px 0 #8F3219}.big:disabled{background:#D8C9B2;color:#7A6C58;box-shadow:none}.big small{display:block;font-size:13px;font-weight:600;opacity:.92}.big.s{background:#F1E6D4;color:#3B2A1A;box-shadow:0 4px 0 #DDCBB1}
.menu{position:absolute;right:12px;top:calc(env(safe-area-inset-top) + 58px);z-index:5;background:#FFFDF8;border-radius:16px;box-shadow:0 10px 30px rgba(60,36,14,.3);padding:6px;width:min(290px,80vw)}.menu button{display:block;width:100%;min-height:48px;padding:8px 12px;border-radius:12px;text-align:left;font-size:16px;font-weight:600}.menu button small{display:block;font-size:13.500px;font-weight:500;color:#5A4636}
/* ---- el repaso adentro ---- */
.den{position:fixed;inset:0;z-index:9550;display:flex;flex-direction:column;background:#FBF3E6}.den .top{gap:12px}.bar{flex:1;height:9px;border-radius:9px;background:#EADCC6;overflow:hidden}.bar u{display:block;height:100%;background:#1F7A4A;border-radius:9px;transition:width .3s}
.lec{height:40px;padding:0 12px;border-radius:12px;background:#F1E6D4;font-size:14.500px;font-weight:700}
.fte{position:relative;flex:1 1 130px;min-height:104px;max-height:330px;overflow:hidden;background:linear-gradient(#E9D9BE,#DCC7A4)}.fte img{position:absolute;left:50%;bottom:0;transform:translateX(-49%);height:auto}
.fte::after{content:"";position:absolute;inset:auto 0 0;height:22px;background:linear-gradient(rgba(251,243,230,0),#FBF3E6)}
.pan{flex:none;padding:4px 16px calc(env(safe-area-inset-bottom) + 14px);display:flex;flex-direction:column;gap:10px;max-width:560px;width:100%;margin:0 auto}
.glo{position:relative;background:#FFFDF8;border-radius:18px;padding:12px 14px;box-shadow:0 2px 0 #E4D3B8;display:flex;align-items:center;gap:12px;min-height:66px}.glo::before{content:"";position:absolute;left:31%;top:-9px;border:10px solid transparent;border-top:0;border-bottom-color:#FFFDF8}
.glo p{margin:0;font-size:14px;color:#5A4636;line-height:1.300}.glo b{display:block;font-size:22px;font-weight:700;line-height:1.200;color:#1C1915;overflow-wrap:anywhere}.glo i{font-style:normal;font-size:14px;color:#5A4636}
.voz{width:54px;height:54px;flex:none;border-radius:50%;background:#0F5C99;color:#FFFDF8;display:grid;place-items:center;box-shadow:0 3px 0 #0B4675}.voz svg{width:27px;height:27px}.voz.ch{width:44px;height:44px}.voz.ch svg{width:22px;height:22px}
.op{display:grid;grid-template-columns:1fr 1fr;gap:10px}.op button{min-height:60px;padding:8px 10px;border-radius:15px;background:#FFFDF8;box-shadow:0 3px 0 #E4D3B8;font-size:16.500px;font-weight:700;line-height:1.200;display:flex;align-items:center;justify-content:center;gap:9px;text-align:center;overflow-wrap:anywhere}.op img{width:40px;height:40px;flex:none}
.op .si{background:#DDF0E3;box-shadow:0 3px 0 #1F7A4A}.op .mal{background:#F8DFD9;box-shadow:0 3px 0 #B3361F}.op button:disabled{color:inherit}
.arm{min-height:56px;border-radius:15px;background:#F4E8D3;box-shadow:inset 0 0 0 2px #DDCBB1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;padding:6px}.arm.si{background:#DDF0E3;box-shadow:inset 0 0 0 2px #1F7A4A}.arm.mal{background:#F8DFD9;box-shadow:inset 0 0 0 2px #B3361F}
.ban{display:flex;flex-wrap:wrap;gap:7px;justify-content:center}.fi{min-width:44px;height:44px;padding:0 12px;border-radius:12px;background:#FFFDF8;box-shadow:0 3px 0 #E4D3B8;font-size:18px;font-weight:700}.fi.us{opacity:.22}
.dic{border-radius:15px;padding:10px 14px;font-size:15.500px;line-height:1.350;background:#DDF0E3;color:#14532F}.dic.m{background:#F8DFD9;color:#7A2414}.dic b{font-weight:800}
.fin{flex:1;overflow:auto;padding:0 18px}.fin h2{margin:12px 0 4px;font:600 27px/1.150 var(--f-disp,Georgia,serif)}.fin p{margin:0 0 12px;font-size:16px;color:#5A4636;line-height:1.400}.fin ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}.fin li{display:flex;align-items:center;gap:12px;background:#FFFDF8;border-radius:14px;padding:8px 12px;font-size:16px}.fin li b{display:block;font-size:18px}
/* ---- la calle viva ---- */
.man{--c1:#FFF3E2;--c2:#F0D3B4}.dia{--c1:#FBF0DD;--c2:#E3C9A6}.tar{--c1:#FFEBD2;--c2:#EDB98F}.noc{--c1:#F3EAF1;--c2:#CDBFD6}
.via3{position:relative;height:min(460px,64vh);overflow:hidden;background:radial-gradient(120% 90% at 40% 25%,var(--c1),var(--c2));border-radius:0 0 20px 20px}.lz{position:absolute;inset:0;opacity:0;transition:opacity .5s}.ok .lz{opacity:1}.cub{position:absolute;inset:0;width:100%;height:100%}
.bub{position:absolute;left:12px;bottom:12px;max-width:calc(100% - 24px);height:34px;padding:0 14px;border-radius:99px;background:#B44123;color:#FFFDF8;font-size:14.500px;font-weight:700;display:flex;align-items:center;white-space:nowrap;overflow:hidden;box-shadow:0 3px 8px rgba(60,36,14,.3)}
.car{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);width:200px;text-align:center;font-size:15px;color:#5A4636;transition:opacity .3s}.car i{display:block;margin-top:10px;height:8px;border-radius:9px;background:rgba(90,70,54,.18);overflow:hidden}.car u{display:block;height:100%;background:#B44123;border-radius:9px;transition:width .2s}.ok>.car{opacity:0;pointer-events:none}
.t3{background:radial-gradient(120% 80% at 40% 25%,var(--c1),var(--c2))}.t3 .top,.t3 .nivw{position:relative;z-index:2}.t3 .top b{font-size:18px}.t3 .top span{background:rgba(255,253,248,.92);border-radius:22px;padding:3px 14px 4px;box-shadow:0 2px 6px rgba(60,36,14,.16);min-width:0;overflow:hidden}.t3 .top b,.t3 .top small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}.t3 .re{background:rgba(255,253,248,.92);box-shadow:0 2px 6px rgba(60,36,14,.16)}.t3 .re:disabled{opacity:.35}.t3 .niv button{background:rgba(255,253,248,.95);height:44px}.t3 .niv button[aria-pressed=true]{background:#B44123}
.t3 .pie{position:absolute;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom) + 10px);z-index:3;padding:12px;border-radius:22px;background:rgba(255,251,241,.96);box-shadow:0 8px 24px rgba(60,36,14,.25);display:grid;gap:10px;max-width:560px;margin:0 auto}.t3 .menu{z-index:6}
.tit{display:flex;align-items:center;gap:8px}.tit span{flex:1;min-width:0;text-align:center}.tit b{display:block;font:600 18px/1.200 var(--f-disp,Georgia,serif);overflow:hidden;text-overflow:ellipsis}.tit small{display:block;font-size:13.500px;color:#5A4636;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tit .re{background:#F1E6D4;box-shadow:none}
.pis{display:flex;gap:8px}.pis button{flex:1;min-height:52px;border-radius:14px;background:#FFEFC4;box-shadow:0 3px 0 #EAC873;font-size:15px}.pis small{display:block;font-size:12.500px;color:#6B4A12}.pis .ap{background:#E4E6EA;box-shadow:0 3px 0 #BCC1CA}.pis .ap small{color:#414A58}
.ext{display:flex;gap:8px}.ext button{flex:1;min-height:44px;border-radius:12px;background:#E3EEF7;color:#0B4675;font-size:14.500px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px}.ext svg{width:17px;height:17px}.av{margin:4px;text-align:center;font-size:16px}
.pins{position:absolute;inset:0;z-index:1;pointer-events:none}.pin{position:absolute;left:0;top:0;opacity:0;pointer-events:none;transition:opacity .2s;white-space:nowrap;font-weight:700;will-change:transform}.pin.ve{opacity:1;pointer-events:auto}.pin.ya{height:36px;padding:0 14px;border-radius:12px;background:#B44123;color:#FFFDF8;font-size:15px;box-shadow:0 4px 10px rgba(60,36,14,.35);z-index:2}.pin.ya::after{content:"";position:absolute;left:50%;top:100%;margin:-1px 0 0 -7px;border:7px solid transparent;border-bottom:0;border-top-color:#B44123}
.pin.luz{width:44px;height:44px;display:grid;place-items:end center}.pin.luz svg{width:26px;height:26px;padding:3px;border-radius:50%;background:#FFFBF1;box-shadow:0 2px 5px rgba(60,36,14,.35)}.pin.pla,.pin.ex{height:28px;padding:0 9px;border-radius:8px;background:rgba(255,251,241,.95);font-size:13px;box-shadow:0 2px 5px rgba(60,36,14,.28)}.pin.pla b{color:#8F3219;margin-right:5px}.pin.no{color:#5F5444}.pin.no b{color:#5F5444}.pin.ex{font-size:12.500px}
.fte.viva{background:radial-gradient(120% 90% at 40% 25%,#FBF0DD,#E3C9A6)}.fte.viva canvas{position:absolute;inset:0}
@media (max-height:600px){.op button{min-height:52px}.glo{min-height:58px;padding:8px 12px}.pan{gap:8px}}
@media (prefers-reduced-motion:reduce){.ed.prende img{animation:none}.bar u{transition:none}}`;
/* las piezas de un edificio, de abajo hacia arriba: [archivo, abajo, ancho, alto, clase] en px de la calle */
const PB=[-.22*PX,226.24,185.84],PP=[.74*PX,202,117.16],PT=[.80*PX,202,107.06],PO=[.74*PX,202,133.32];
function piezas(u){const l=u.i%2===0?1:2,mu=MU[+BM[u.i]],te=TE[nom(u.i)[3]],o=[];
  if(u.e===0)return [[(900+nom(u.i)[3]*10+l)+"-0",-22.2,226.24,202]];
  /* mientras falta algo, las partes hechas se apilan desde abajo y arriba queda la obra */
  const hechas=u.h.map((x,j)=>x?j:-1).filter(j=>j>=0);
  if(!hechas.length)return [["o-"+l,...PB],["ob-"+l,...PO]];
  hechas.forEach((j,n)=>{const on=u.pz[j]===0;if(n===0)o.push(["b-"+(u.i+1),...PB,on?"":"ap"]);else if(u.d&&n===hechas.length-1)o.push([`t-${te}-${mu}-${l}-${on?1:0}`,PT[0]+(n-1)*FL,PT[1],PT[2]]);else o.push([`p-${mu}-${BE[u.i]}-${l}-${on?1:0}`,PP[0]+(n-1)*FL,PP[1],PP[2]])});
  if(!u.d)o.push(["ob-"+l,PO[0]+(hechas.length-1)*FL,PO[1],PO[2]]);return o}
/* zonas para el dedo, una por piso: [parte, abajo, alto] */
function zonas(u){const n=u.h.filter(Boolean).length,z=[];if(u.e===0)return [[0,-4,150]];if(!n)return [[0,-4,140]];let k=0;u.h.forEach((x,j)=>{if(!x)return;z.push([j,k?88+(k-1)*46:0,k?46:88]);k++});if(u.d)z[z.length-1][2]=n>1?70:140;else z.push([u.sig,k>1?88+(k-1)*46:88,62]);return z}
const src=n=>IMG+n+".webp",NP=["la planta baja","el piso de en medio","el piso de arriba"];
/* lados: la foto de cada local mira a un lado según su número; en la calle va al lado de su paridad para que siempre mire a la escalera */
function calle(g,G,de,a){const n=g.u.length,impar=g.u[0].i%2,fil=(k)=>(k+impar)>>1,FI=fil(n-1)+1,abajo=139.38,arriba=367.6;   /* pie y cima */
  const y0=abajo+24.24,alto=abajo+FI*UP+arriba;let h=`<div class="piso" style="bottom:${abajo}px;height:${(FI*UP+1).toFixed(1)}px"></div><img src="${IMG}pie.webp" alt="" style="left:0;bottom:0;width:390px;height:139.8px"><img src="${IMG}cima.webp" alt="" loading="lazy" style="left:0;bottom:${(abajo+FI*UP-.5).toFixed(1)}px;width:390px">`;
  const vis=k=>de==null||(fil(k)>=de&&fil(k)<=a);let mz="",tx="";
  for(let k=n-1;k>=0;k--){if(!vis(k))continue;const u=g.u[k],iz=u.i%2===0,f=fil(k),cx=iz?92:298,b=y0+f*UP,w=nom(u.i);
    const lejos=de==null&&Math.abs(u.i-G.cur)>5,pz=piezas(u);
    h+=`<div class="ed" data-ed="${u.i}" style="left:${cx-101}px;bottom:${b.toFixed(1)}px">${pz.map(p=>`<img src="${src(p[0])}" alt="" decoding="async" ${p[4]?`class="${p[4]}"`:""} ${lejos?'loading="lazy"':""} style="left:0;bottom:${p[1].toFixed(1)}px;width:${p[2]}px;height:${p[3]}px">`).join("")}</div>`;
    const est=u.d?"abierto"+(u.luz?", toca repasar":""):u.cur?"aquí vas, parte "+(u.sig+1)+" de "+u.np:"cerrado";
    zonas(u).forEach(z=>{const he=u.h[z[0]];tx+=`<button class="zo" data-c="${he?"p":"u"}" data-i="${u.i}" data-p="${z[0]}" aria-label="${he?`${X(w[1])}, ${NP[z[0]]||"piso "+(z[0]+1)}: repasar la parte ${z[0]+1}${u.pz[z[0]]?", con las ventanas apagadas":""}`:u.ab?`${X(w[1])}, en obra: parte ${z[0]+1}`:`${X(w[1])}, cerrado`}" style="left:${cx-88}px;bottom:${(b+z[1]).toFixed(1)}px;height:${z[2]}px"></button>`});
    tx+=`<button class="loc ${u.cur?"ya":u.ab?"":"no"}" data-c="u" data-i="${u.i}" aria-label="Unidad ${u.i+1}, ${X(w[0])}. ${X(w[1])}: ${X(w[2])}, ${est}" style="left:${cx-92}px;bottom:${(b-46).toFixed(1)}px"><span class="pl"><b>${u.i+1}</b><em>${X(w[0])}</em>${u.luz?`<i>${IC.foco}${u.luz>0?u.luz:""}</i>`:""}</span></button>`;
    if(u.cur)mz=`<div class="mz" style="left:164px;bottom:${(b+22).toFixed(1)}px">${moncho()}</div>`}
  /* repasos de bloque, como en el mapa de antes: sobre la escalera, al terminar cada 6 unidades */
  if(de==null){try{(window.E30?E30.withM(g.u.map(u=>({i:u.i,done:u.d,cur:u.cur})),{lv:g.lv}):[]).forEach(x=>{if(!x.m)return;const k=g.u.findIndex(u=>u.i===x.m.b);tx+=`<button class="hito ${x.m.open?"":"no"}" data-c="m" data-a="${x.m.a}" data-b="${x.m.b}" style="bottom:${(y0+(fil(k)+1)*UP-90).toFixed(1)}px">Repaso ${x.m.a+1} a ${x.m.b+1}</button>`})}catch(_){hc(_)}
    const ex=!!(S.cert&&S.cert.tr&&S.cert.tr[g.lv]);tx+=`<button class="exa" data-c="x" data-lv="${g.lv}" style="bottom:${(y0+FI*UP+8).toFixed(1)}px">Examen ${g.lv}${ex?" ✓":""}</button>`}
  /* clases en video, sobre la escalera junto a su local */
  try{const V=window.E27&&E27.VID.tr||{},fv={};g.u.forEach((u,k)=>{if(!V[u.i]||!vis(k))return;const f=fil(k),n=fv[f]=(fv[f]||0)+1,mo=g.u.some((x,j)=>x.cur&&fil(j)===f);tx+=`<button class="vid" data-c="v" data-i="${u.i}" aria-label="Clase en video de la unidad ${u.i+1}, ${X(nom(u.i)[0])}" style="bottom:${(y0+f*UP+(mo?88:4)+(n-1)*46).toFixed(1)}px"><i>${IC.play}Video ${u.i+1}</i></button>`})}catch(_){hc(_)}
  return {h:h+mz+tx,alto,y:k=>y0+fil(k)*UP,fil,FI}}
function moncho(){try{const a=(((S.profile&&S.profile.av)|0)%4+4)%4;return MZ_SPECIES.build(MZ_SPECIES.list[a],"#2E2430")}catch(_){return ""}}
const nivs=(G,sel)=>`<div class="niv">${G.N.map(g=>{const d=g.u.filter(u=>u.d).length;return `<button data-c="lv" data-lv="${g.lv}" aria-pressed="${g.lv===sel}" aria-label="Calle ${g.lv}, ${d} de ${g.u.length} locales abiertos">${g.lv}<i><u style="width:${Math.round(d/g.u.length*100)}%"></u></i></button>`}).join("")}</div>`;
function sigue(G){const u=G.L[G.cur],m=window.E35mid?E35mid(u.i):0;return {i:u.i,p:m||u.k+1,t:nom(u.i)[0],np:u.np,ab:!!(m||u.k)}}
/* un botón escondido con data-nm: usa las hojas y arranques que Harf ya tiene */
function manda(o){const b=document.createElement("button");for(const k in o)b.dataset[k]=o[k];b.hidden=true;document.body.appendChild(b);b.click();b.remove()}
const sombra=()=>{const el=document.createElement("div"),r=el.attachShadow({mode:"open"});r.innerHTML=`<style>${CSS}</style><div></div>`;return {el,r,q:r.lastElementChild}};
function escala(box){const via=box.querySelector(".via"),e=box.querySelector(".esc");if(!via||!e)return 1;const k=via.clientWidth/390||1;e.style.transform=`scale(${k})`;return k}

/* ---------- la calle viva: el barrio en 3D (3d/barrio.js). Si el teléfono no puede o algo falla, queda la calle de dibujos ---------- */
const M3={st:0,av:0,B:null,p:null,chico:0};
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(_){return null}};
const puede3=()=>M3.st>=0&&!window.HCALLE_SIN3D&&typeof WebGL2RenderingContext!=="undefined"&&typeof DecompressionStream!=="undefined"&&typeof createImageBitmap!=="undefined";
function tres(){if(M3.p)return M3.p;M3.st=1;const t0=Date.now();return M3.p=import("../3d/barrio.js").then(async m=>{const R3=await m.cargar("3d/",{chico:ls("harf-3d")==="chico",avance:x=>{M3.av=x;document.querySelectorAll("body>div,.m55-map div").forEach(d=>{const u=d.shadowRoot&&d.shadowRoot.querySelector(".car u");if(u)u.style.width=Math.round(x*100)+"%"})}});
    const B=m.crear(R3,{quieto:quieto(),fijo:()=>!!R,alTocar:q=>toca3(q),alCuadro:cuadro3,suena:n=>son.toca(n),alPerder:()=>{ls("harf-3d","chico");falla3(new Error("webgl"))}});await B.sube();M3.B=B;M3.st=2;log("calle3",{ms:Date.now()-t0});return B}).catch(e=>{falla3(e);throw e})}
function falla3(e){if(M3.st<0)return;M3.st=-1;hc(e);log("calle3_no",{e:String(e&&e.message||e).slice(0,60)});if(M3.B){M3.B.corre(false);M3.B=null}if(R&&R.W.q.querySelector(".fte.viva"))R.W.q.querySelector(".fte").outerHTML=fotoV(R.ui);if(T&&T.tres){const l=T.lv;close(true);open(l)}else refresca()}
/* sonidos grabados (CC0): mar, gaviotas, tranvía, martillo. Se callan con el botón o si Harf está en silencio */
const son={on:()=>ls("harf-barrio-son")!=="0"&&S.snd!==false,J:null,b:{},
  abre(){if(!son.on())return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!son.c){try{son.c=new A()}catch(_){return}son.g=son.c.createGain();son.g.connect(son.c.destination)}try{const p=son.c.resume();p&&p.catch(()=>{})}catch(_){hc(_)}
    if(!son.J){son.J={};fetch("3d/sonidos.json").then(r=>r.json()).then(j=>{son.J=j;if(T&&T.tres)son.mar()}).catch(hc)}else son.mar()},
  async buf(k){if(son.b[k])return son.b[k];const j=son.J&&son.J[k];if(!j||!son.c)return null;const s=atob(j.b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return son.b[k]=await new Promise((a,b)=>{const p=son.c.decodeAudioData(u.buffer,a,b);p&&p.catch&&p.catch(b)})},
  async mar(){if(son.m||!son.on())return;son.m=1;try{const b=await son.buf("calle");if(!b||!T){son.m=0;return}const s=son.c.createBufferSource(),g=son.c.createGain();s.buffer=b;s.loop=true;[s.loopStart,s.loopEnd]=son.J.calle.l;g.gain.value=0;g.gain.setTargetAtTime(.22,son.c.currentTime,.6);s.connect(g);g.connect(son.g);s.start(0,s.loopStart);son.m={s,g};son.t=setInterval(()=>{if(T&&Math.random()<.35)son.toca(Math.random()<.5?"gav1":"gav2",.35)},9000)}catch(_){son.m=0;hc(_)}},
  calla(){clearInterval(son.t);if(son.m&&son.m.s){const m=son.m;try{m.g.gain.setTargetAtTime(0,son.c.currentTime,.15);m.s.stop(son.c.currentTime+.8)}catch(_){hc(_)}}son.m=0},
  toca(n,v){if(!son.on())return;if(n==="listo")return fx("part");if(n==="luz")return fx("open");if(n==="ladra")return fx("tile");const k={martillo:"metal"}[n]||n;if(!son.c||son.c.state!=="running")return;son.buf(k).then(b=>{if(!b)return;const s=son.c.createBufferSource(),g=son.c.createGain();s.buffer=b;if(n==="martillo")s.playbackRate.value=.8+Math.random()*.35;g.gain.value=v||{martillo:.3,tranvia:.7}[n]||.5;s.connect(g);g.connect(son.g);s.start()}).catch(hc)}};
/* avance de cada unidad en lenguaje de la maqueta: 0 cerrada, 1 local, 2 local y piso, 3 completa */
const etapa=u=>u.d?3:Math.min(2,u.h.filter(Boolean).length);
const para3=G=>G.N[0].u.slice(0,19).map(u=>{const p=u.pz,m=p.slice(1,-1);return {n:etapa(u),d:u.d,cur:u.cur,luz:[p[0]?0:1,(m.length?m.some(Boolean):p[1])?0:1,p[p.length-1]&&u.d?0:1]}});
/* lo que creció desde la última vez que la viste */
function novedad(G){const L=G.N[0].u.slice(0,19);let v=S.calle3;if(!v){v=S.calle3={};let ult=-1;L.forEach(u=>{const e=etapa(u);if(e){v[u.i]=e;ult=u.i}});if(ult<0)return null;v[ult]=etapa(G.L[ult])-1}
  for(let k=L.length-1;k>=0;k--){const u=L[k],e=etapa(u);if((v[u.i]||0)<e)return {i:u.i,j:e-1,e}}return null}
function crece(vuelta){const B=M3.B,G=datos(),n=B&&novedad(G);if(!n||B.obra||R)return false;const L=para3(G);L[n.i]={...L[n.i],n:n.j,d:false,cur:!n.j};B.pon(L);B.vista(n.i+1);if(T&&T.tres){T.sel=null;T.obra=n.i;pie3()}
  setTimeout(()=>{if(!M3.B)return;B.construye(n.i+1,n.j,()=>{S.calle3[n.i]=n.e;G.N[0].u.forEach(u=>{const e=etapa(u);if(e)S.calle3[u.i]=e});guarda();if(T)T.obra=null;B.pon(para3(datos()));B.entra(n.i+1);const s=datos();setTimeout(()=>{if(!M3.B||R)return;if(T&&T.tres&&T.sel!=null)return;B.traeMoncho(s.cur+1);vuelta()},2600);if(T&&T.tres)pie3()})},900);return true}
const HOY=()=>{const h=new Date().getHours();return h>=20||h<6?"noc":h>=18?"tar":h<9?"man":"dia"};
/* mete la maqueta en una caja y la acomoda */
function pone3(caja,z,v,fps,ya,loc){const B=M3.B;if(B.cv.parentNode!==caja)caja.appendChild(B.cv);const w=caja.clientWidth||358,h=caja.clientHeight||300;if(v==="chica"&&B.modo!=="chica")B.vista("chica");B.medida(w,h,z);B.vista(v,ya,loc);B.corre(true,fps||0)}
function cuadro3(B){if(!B.cv.isConnected){B.corre(false);return}if(!T||!T.tres||R)return;const P=T.W.q.querySelector(".pins");if(!P)return;const ce=B.cerca,un=B.modo==="uno",puestos=[];
  for(const b of P.children){const i=b.dataset.i;let p,ok=true;if(b.dataset.k==="ex"){p=B.torre();ok=!un}else{p=B.punto(+i+1);ok=b.dataset.k==="ya"?!(un&&B.foco===+i+1)&&!T.obra:b.dataset.k==="luz"?!un&&!ce:ce&&!un}
    ok=ok&&p.x>14&&p.x<innerWidth-14&&p.y>(b.dataset.k==="pla"?190:90)&&p.y<innerHeight-120;if(ok){const w=(b._w||(b._w=b.offsetWidth||90))/2+3,h=b.offsetHeight||34;if(b.dataset.k==="pla"&&(p.x-w<0||p.x+w>innerWidth||puestos.some(q=>Math.abs(q[0]-p.x)<q[2]+w&&p.y-h<q[1]&&q[1]-q[3]<p.y)))ok=false;else puestos.push([p.x,p.y,w,h])}b.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-100%)`;if(b._v!==ok){b._v=ok;b.classList.toggle("ve",ok)}}}
function toca3(q){if(!T||!T.tres||T.obra)return;if(q.moncho)return;if(q.u)return elige3(q.u-1);if(q.torre)return elige3("ex");if(q.tranvia){son.toca("tranvia");M3.B.vista("todo");return}if(q.barco)son.toca("gav1",.5)}
function elige3(i){if(!T||!T.tres)return;fx("tap");T.sel=i;pie3();if(!M3.B)return;zona3();if(i===null)M3.B.vista("todo");else if(i==="ex")M3.B.vista("todo");else M3.B.vista(i+1)}
/* el hueco libre entre los botones de arriba y la tarjeta de abajo */
function zona3(){const q=T.W.q,H=innerHeight,n=q.querySelector(".nivw").getBoundingClientRect(),p=q.querySelector(".pie").getBoundingClientRect(),z={x0:.01,x1:.99,y0:(n.bottom-(T.sel==null?8:0))/H,y1:(p.top-6)/H};M3.B.medida(q.querySelector(".lz").clientWidth,q.querySelector(".lz").clientHeight,z)}
function mount3(host){const G=datos(),g=G.g,W=sombra(),ab=G.L.filter(u=>u.d).length,luz=G.L.filter(u=>u.luz).length,s=sigue(G);
  W.q.innerHTML=`<div class="cab"><span><h3>Tu calle</h3><small>${ab} de ${G.L.length} edificios${luz?` · ${luz} por repasar`:""}</small></span><button class="ver" data-c="toda">Ver toda</button></div>${nivs(G,g.lv)}<div class="via3 ${HOY()}"><div class="lz"></div><div class="car"><b>Armando tu barrio</b><i><u style="width:${Math.round(M3.av*100)}%"></u></i></div><span class="bub">${G.all?"Barrio completo":`Sigue: ${X(s.t)}`}</span><button class="cub" data-c="toda" aria-label="Abrir tu calle: ${ab} de ${G.L.length} edificios terminados"></button></div>`;
  host.innerHTML='<div class="nm-inl" style="padding-bottom:0!important"></div>';host.firstElementChild.appendChild(W.el);W.r.addEventListener("click",ev=>toque(ev,null));
  const v=W.q.querySelector(".via3"),lz=v.querySelector(".lz");let ve=true;const pon=()=>{if(!W.el.isConnected||T||R||!M3.B)return;v.classList.add("ok");M3.B.pon(para3(datos()));pone3(lz,{x0:.02,y0:.02,x1:.98,y1:.985},"chica",30,!M3.vio);if(!M3.vio){M3.vio=1;M3.B.traeMoncho(datos().cur+1,true)}M3.B.corre(ve,30);if(ve)setTimeout(()=>{if(W.el.isConnected&&!T&&!R&&M3.B)crece(()=>{if(W.el.isConnected&&!T)M3.B.vista("chica")})},500)};
  if(window.IntersectionObserver){const io=new IntersectionObserver(e=>{ve=e[e.length-1].isIntersecting;if(!W.el.isConnected)return io.disconnect();if(!T&&!R&&M3.B&&lz.contains(M3.B.cv))M3.B.corre(ve,30)},{rootMargin:"60px"});io.observe(v)}
  if(M3.st===2)pon();else setTimeout(()=>{if(W.el.isConnected)tres().then(pon).catch(()=>{})},M3.st===1?0:1400);return W}
function open3(lvl){const G=datos(),W=sombra();T={W,G,lv:lvl||G.g.lv,tres:1,sel:null};document.body.appendChild(W.el);document.body.classList.add("nm-on");
  W.q.innerHTML=`<div class="toda t3 ${HOY()}" role="dialog" aria-modal="true" aria-label="Tu calle"><div class="lz"></div><div class="car"><b>Armando tu barrio</b><i><u style="width:${Math.round(M3.av*100)}%"></u></i></div><div class="pins"></div><div class="top"><button class="re" data-c="cierra" aria-label="Cerrar">${IC.x}</button><span><b></b><small></small></span><button class="re" data-c="son" aria-label="Sonidos"></button><button class="re" data-c="mas" aria-label="Más opciones">${IC.mas}</button></div><div class="nivw"></div><div class="pie"></div></div>`;
  W.r.addEventListener("click",ev=>toque(ev,T));pinta3();son.abre();log("calle",{lv:T.lv,ab:G.L.filter(u=>u.d).length,v:3});
  tres().then(B=>{if(!T||T.W!==W)return;W.q.querySelector(".t3").classList.add("ok");B.pon(para3(datos()));if(B.cv.parentNode!==W.q.querySelector(".lz"))W.q.querySelector(".lz").appendChild(B.cv);zona3();B.vista("todo",!M3.vio);if(!M3.vio){M3.vio=1;B.traeMoncho(T.G.cur+1,true)}B.corre(true);T.mide=()=>{if(T&&T.tres&&!R){zona3();B.vista(T.sel==null||T.sel==="ex"?"todo":T.sel+1)}};VIVOS.add(T.mide);setTimeout(()=>T&&T.W===W&&crece(()=>{if(T)B.vista("todo")}),700)}).catch(()=>{})}
function pinta3(){const G=T.G=datos(),g=G.N[0],q=T.W.q,d=g.u.filter(u=>u.d).length;q.querySelector(".top b").textContent=`${BAR[g.lv]} · Calle ${g.lv}`;q.querySelector(".top small").textContent=`${d} de ${g.u.length} edificios terminados`;q.querySelector(".nivw").innerHTML=nivs(G,g.lv);bot3();
  q.querySelector(".pins").innerHTML=g.u.map(u=>{const w=nom(u.i);return u.cur?`<button class="pin ya" data-k="ya" data-c="sel" data-i="${u.i}">${X(w[0])}</button>`:u.luz&&u.d?`<button class="pin luz" data-k="luz" data-c="sel" data-i="${u.i}" aria-label="Unidad ${u.i+1}, ${X(w[0])}: toca repasar">${IC.foco}</button>`:""}).join("")+g.u.map(u=>u.cur?"":`<button class="pin pla ${u.ab?"":"no"}" data-k="pla" data-c="sel" data-i="${u.i}"><b>${u.i+1}</b>${X(nom(u.i)[0])}</button>`).join("")+`<button class="pin ex" data-k="ex" data-c="sel" data-i="ex">Examen ${g.lv}${S.cert&&S.cert.tr&&S.cert.tr[g.lv]?" ✓":""}</button>`;pie3()}
function bot3(){const b=T.W.q.querySelector('[data-c="son"]');if(b){b.innerHTML=son.on()?IC.voz:IC.mudo;b.setAttribute("aria-pressed",son.on())}}
/* la tarjeta de abajo: la que sigue, o el edificio que tocaste */
function pie3(){const G=T.G,q=T.W.q.querySelector(".pie"),s=sigue(G),i=T.sel;let h="";
  if(T.obra!=null&&T.obra!==undefined&&T.obra!==null){q.innerHTML=`<p class="av">Tu piso nuevo en <b>${X(nom(T.obra)[1])}</b>, unidad ${T.obra+1}</p>`;return}
  if(i==null)h=G.all?'<button class="big" data-c="rep">Repasar lo que toca</button>':`<button class="big" data-c="go" data-i="${s.i}">${s.ab?"Seguir":"Empezar"}: ${X(s.t)}<small>Unidad ${s.i+1} · parte ${s.p} de ${s.np}</small></button>`;
  else if(i==="ex")h=`<div class="tit"><span><b>Torre de Gálata</b><small>Aquí está el examen de ${G.N[0].lv}</small></span><button class="re" data-c="fuera" aria-label="Ver todo el barrio">${IC.x}</button></div><button class="big" data-c="x" data-lv="${G.N[0].lv}">Examen ${G.N[0].lv}</button>`;
  else{const u=G.L[i],w=nom(i),V=window.E27&&E27.VID.tr&&E27.VID.tr[i];let m=null;try{m=(window.E30?E30.withM(G.N[0].u.map(x=>({i:x.i,done:x.d,cur:x.cur})),{lv:G.N[0].lv}):[]).map(x=>x.m).filter(x=>x&&x.b===i)[0]}catch(_){hc(_)}
    const hechas=u.h.map((x,j)=>x?j:-1).filter(j=>j>=0);
    h=`<div class="tit"><button class="re" data-c="sel" data-i="${Math.max(0,i-1)}" aria-label="El edificio de antes" ${i?"":"disabled"}>${IC.izq}</button><span><b>${i+1} · ${X(w[0])}</b><small>${X(w[1])}, ${X(w[2]).toLowerCase()}</small></span><button class="re" data-c="sel" data-i="${Math.min(18,i+1)}" aria-label="El edificio que sigue" ${i<18?"":"disabled"}>${IC.der}</button><button class="re" data-c="fuera" aria-label="Ver todo el barrio">${IC.x}</button></div>`;
    if(hechas.length)h+=`<div class="pis">${hechas.map(j=>`<button data-c="p" data-i="${i}" data-p="${j}" class="${u.pz[j]?"ap":""}"><b>Parte ${j+1}</b><small>${u.pz[j]?"Toca repasar":"Luz prendida"}</small></button>`).join("")}</div>`;
    h+=u.d?`<button class="big" data-c="u" data-i="${i}">Repasar toda la unidad</button>`:u.cur?`<button class="big" data-c="go" data-i="${i}">${s.ab?"Seguir":"Empezar"}: parte ${s.p} de ${s.np}</button>`:`<button class="big s" data-c="u" data-i="${i}">Ver la unidad<small>${u.ab?"Ya la empezaste":"Se levanta cuando llegues aquí"}</small></button>`;
    if(V||m)h+=`<div class="ext">${V?`<button data-c="v" data-i="${i}">${IC.play}Clase en video</button>`:""}${m?`<button data-c="m" data-a="${m.a}" data-b="${m.b}">Repaso ${m.a+1} a ${m.b+1}</button>`:""}</div>`}
  q.innerHTML=h}
/* adentro del local: la maqueta de cerca hace de foto */
function local3(){const B=M3.B,f=R&&R.W.q.querySelector(".fte.viva");if(!f||!B)return;const nue=R.en3!==1;pone3(f,{x0:.04,y0:.03,x1:.96,y1:.93},R.ui+1,0,nue&&B.modo!=="uno",f.clientHeight<250);if(nue){R.en3=1;B.traeMoncho(R.ui+1,true);B.entra(R.ui+1)}}
/* al salir: vuelve a su lugar y se prende la luz de lo que repasaste */
function regresa3(){const B=M3.B,l=HCALLE.luz,p=HCALLE.luzp;HCALLE.luz=null;if(!B)return false;if(T&&T.tres){T.G=datos();pinta3();B.pon(para3(T.G));const lz=T.W.q.querySelector(".lz");lz.appendChild(B.cv);zona3();B.vista(T.sel==null||T.sel==="ex"?"todo":T.sel+1);B.corre(true);if(l!=null)setTimeout(()=>{B.prende(l+1,p==null?null:[p===0?0:p>=2?2:1]);B.festeja()},700);return true}return false}

/* ---------- tarjeta de Inicio ---------- */
const VIVOS=new Set();
function mount(host){if(puede3())return mount3(host);const G=datos(),g=G.g,s=sigue(G),k=g.u.findIndex(u=>u.i===G.cur),W=sombra(),C0=calle(g,G,0,-1),f=C0.fil(k),de=Math.max(0,Math.min(f-1,C0.FI-2)),C=calle(g,G,de,de+1);
  const ab=G.L.filter(u=>u.d).length,luz=G.L.filter(u=>u.luz).length;
  W.q.innerHTML=`<div class="cab"><span><h3>Tu calle</h3><small>${ab} de ${G.L.length} edificios${luz?` · ${luz} por repasar`:""}</small></span><button class="ver" data-c="toda">Ver toda</button></div>${nivs(G,g.lv)}<div class="via"><div class="esc" style="height:${C.alto}px">${C.h}</div></div>`;
  host.innerHTML='<div class="nm-inl" style="padding-bottom:0!important"></div>';host.firstElementChild.appendChild(W.el);
  const pon=()=>{if(!W.el.isConnected)return VIVOS.delete(pon);const via=W.q.querySelector(".via"),e=W.q.querySelector(".esc"),kk=(via.clientWidth||host.clientWidth||358)/390,b=(24.24+139.38-26)+de*UP,alt=Math.round((2*UP+14)*kk);via.style.height=alt+"px";e.style.transform=`translateY(${(b*kk).toFixed(1)}px) scale(${kk})`};
  pon();requestAnimationFrame(pon);VIVOS.add(pon);W.r.addEventListener("click",ev=>toque(ev,null));luego(g);return W}
addEventListener("resize",()=>VIVOS.forEach(f=>f()));

/* ---------- la calle completa ---------- */
let T=null;
function open(lvl){close(true);if(puede3()&&(!lvl||lvl==="A1"))return open3(lvl);const G=datos(),W=sombra();T={W,G,lv:lvl||G.g.lv};document.body.appendChild(W.el);document.body.classList.add("nm-on");pinta(true);W.r.addEventListener("click",ev=>toque(ev,T));log("calle",{lv:T.lv,ab:G.L.filter(u=>u.d).length})}
function pinta(cen){if(T.tres)return pinta3();const G=T.G=datos(),g=G.N.find(x=>x.lv===T.lv)||G.g,C=calle(g,G),s=sigue(G),d=g.u.filter(u=>u.d).length;T.C=C;
  T.W.q.innerHTML=`<div class="toda" role="dialog" aria-modal="true" aria-label="Tu calle"><div class="top"><button class="re" data-c="cierra" aria-label="Cerrar">${IC.x}</button><span><b>Calle ${g.lv} · ${BAR[g.lv]||""}</b><small>${d} de ${g.u.length} edificios terminados</small></span><button class="re" data-c="mas" aria-label="Más opciones">${IC.mas}</button></div>${nivs(G,g.lv)}<div class="sc"><div class="via"><div class="esc" style="height:${C.alto}px">${C.h}</div></div></div><div class="pie">${G.all?'<button class="big" data-c="rep">Repasar lo que toca</button>':`<button class="big" data-c="go" data-i="${s.i}">${s.ab?"Seguir":"Empezar"}: ${X(s.t)}<small>Unidad ${s.i+1} · parte ${s.p} de ${s.np}</small></button>`}</div></div>`;
  const mide=()=>{if(!T||!T.W.el.isConnected)return;const via=T.W.q.querySelector(".via"),k=escala(T.W.q);via.style.height=Math.round(C.alto*k)+"px";return k};T.mide=mide;const k=mide();VIVOS.add(mide);
  if(cen){const sc=T.W.q.querySelector(".sc"),j=g.u.findIndex(u=>u.i===G.cur),y=j>=0?C.y(j):0;const va=()=>{sc.scrollTop=Math.max(0,(C.alto-y-110)*k-sc.clientHeight*.52)};va();requestAnimationFrame(va)}}
function close(x){if(!T)return;son.calla();if(T.tres&&M3.B)M3.B.corre(false);VIVOS.delete(T.mide);T.W.el.remove();T=null;document.body.classList.remove("nm-on");if(!x)refresca()}
function refresca(){try{document.querySelectorAll(".m55-map").forEach(h=>{if(S.lang==="tr"&&H54.mount)H54.mount(h)})}catch(_){hc(_)}}
function toque(ev,t){const b=ev.target.closest&&ev.target.closest("[data-c]"),m=t&&t.W.q.querySelector(".menu");if(m&&!(b&&m.contains(b))){m.remove();if(!b||b.dataset.c==="mas")return}if(!b)return;ev.stopPropagation();const c=b.dataset.c,i=+b.dataset.i;
  if(c==="toda"){fx("open");return open()}
  if(c==="cierra"){fx("close");return close()}
  if(c==="sel")return elige3(b.dataset.i==="ex"?"ex":i);
  if(c==="fuera"){fx("close");return elige3(null)}
  if(c==="son"){const o=son.on();ls("harf-barrio-son",o?"0":"1");if(o)son.calla();else{son.abre();fx("tap")}return bot3()}
  if(c==="lv"){fx("tap");if(!LISTOS.includes(b.dataset.lv)){close(true);return HCALLE.viejo&&HCALLE.viejo(b.dataset.lv)}if(!t)return open(b.dataset.lv);t.lv=b.dataset.lv;pinta(true);return}
  if(c==="mas"){const d=document.createElement("div");d.className="menu";d.innerHTML='<button data-c="antes">Volver al mapa de antes<small>Tu avance no cambia, y puedes regresar a la calle</small></button>';t.W.q.querySelector(".toda").appendChild(d);return}
  if(c==="antes"){S.mapaTr="antes";guarda();log("calle_antes",{});close();return}
  if(c==="go"){close(true);return manda({nm:"go",i})}
  if(c==="rep"){close(true);return manda({lr:"daily"})}
  if(c==="m"){close(true);return manda({nm:"m",a:b.dataset.a,b:b.dataset.b})}
  if(c==="x")return manda({nm:"x",lv:b.dataset.lv});
  if(c==="v"){fx("open");E27.open("tr",i);const d=document.querySelector(".e27full");if(d)d.style.zIndex=9600;return}
  if(c==="p")return entra(i,+b.dataset.p);
  if(c==="u"){const u=(t?t.G:datos()).L[i];if(u.d)return entra(i);return manda({nm:"u",i})}}
/* si una hoja de Harf arranca una clase o un examen, la calle se quita */
document.addEventListener("click",e=>{const b=T&&e.target&&e.target.closest&&e.target.closest("[data-nm],[data-e9p],[data-e23p]");if(b&&(b.dataset.e9p!=null||b.dataset.e23p!=null||/^(go|test|exam|m)$/.test(b.dataset.nm||"")))close(true)},true);

/* ---------- adentro: repaso con las palabras de esa unidad ---------- */
const GP=[0,1,2,4,8,16,32,64,120];
const es=w=>{const t=String(w[2]||"");return t.length<=30?t:t.split(/[;,(]/)[0].trim()};
const clave=t=>es(t).toLowerCase().replace(/\s*[·(].*$/,"").trim();
const dib=w=>{try{return window.H29&&H29.pic&&H29.pic(w)}catch(_){return null}};
const mayT=s=>{const c=[...s];return c.length?c[0].toLocaleUpperCase("tr")+c.slice(1).join(""):s};
const pl=t=>String(t).replace(/[.,!?¿¡…"“”]/g,"").replace(/\s+/g," ").trim().toLocaleLowerCase("tr");
/* un pronombre de sobra puede armar otra frase igual de buena («Bu benim babam»): nunca va como ficha de relleno */
const PRON=/^(ben|sen|o|biz|siz|onlar|benim|senin|onun|bizim|sizin|onların|bu|şu|bir|çok|de|da)$/;
let R=null;
function elige(ui,n,k){const U=HARF.tr.units[ui],Q=srs("tr"),now=Date.now(),v=new Set();
  const W=(k==null?U.v||[]:deParte(U,npOf(U),k)).filter(w=>{if(!w||!w[0]||!w[2]||v.has(clave(w)))return false;v.add(clave(w));return true}).map(w=>{const c=Q[w[0]];return {w,o:c?(c.due<=now?-100+c.box:c.box):.5}});
  return mezcla(W).sort((a,b)=>a.o-b.o).slice(0,Math.max(n,Math.min(12,W.filter(x=>x.o<-20).length))).map(x=>x.w)}
function otras(ui,w,n){const U=HARF.tr.units[ui].v,ya=new Set([clave(w)]),o=[];const ve=l=>mezcla(l).forEach(x=>{if(o.length<n&&x&&x[0]&&x[2]&&x[0]!==w[0]&&!ya.has(clave(x))){ya.add(clave(x));o.push(x)}});
  const largo=x=>Math.abs(x[0].length-w[0].length);ve(U.filter(x=>x[0]&&largo(x)<=3));ve(U);if(o.length<n&&ui>0)ve(HARF.tr.units[ui-1].v);if(o.length<n&&HARF.tr.units[ui+1])ve(HARF.tr.units[ui+1].v);return o}
function pasos(ui,pt){const W=elige(ui,7,pt),U=HARF.tr.units[ui],K=["oye","lee","dice","arma","oye","arma","dice"],st=W.map((w,j)=>{let k=K[j%K.length];if(k==="arma"&&(/\s/.test(w[0])&&w[0].length>16||w[0].length>22))k="dice";if(ui===0&&k==="oye")k="cual";return {k,w}});
  const gx=pt==null?null:new Set((U._gx||[]).filter(x=>x.gi===pt).map(x=>x.si)),F=mezcla((U.s||[]).filter((s,j)=>!gx||!gx.size||gx.has(j)).filter(s=>s&&s[0]&&s[2]&&s[0].split(" ").length>=2&&s[0].split(" ").length<=6)).slice(0,2);if(F[0])st.splice(Math.min(4,st.length-1),0,{k:"frase",s:F[0]});if(F[1])st.push({k:"frase",s:F[1]});return st}
function entra(ui,pt){const st=pasos(ui,pt);if(st.length<3)return manda({nm:"u",i:ui});fx("open");try{typeof stopAuto==="function"&&stopAuto()}catch(_){hc(_)}
  const W=sombra();R={W,ui,pt,st,i:0,n:st.length,ok:0,mal:[],t:Date.now(),done:0};document.body.appendChild(W.el);document.body.classList.add("nm-on");
  W.r.addEventListener("click",dentro);paso();log("calle_entra",{u:ui,p:pt==null?-1:pt})}
function sale(){if(!R)return;R.W.el.remove();R=null;document.body.classList.remove("nm-on");if(T&&T.tres){document.body.classList.add("nm-on");if(regresa3())return}if(T&&!T.tres){document.body.classList.add("nm-on");const sc=T.W.q.querySelector(".sc"),y=sc.scrollTop;pinta();T.W.q.querySelector(".sc").scrollTop=y}else refresca();if(HCALLE.luz!=null){const l=HCALLE.luz;HCALLE.luz=null;[...document.querySelectorAll("body>div,.m55-map div")].forEach(d=>{const e=d.shadowRoot&&d.shadowRoot.querySelector(`[data-ed="${l}"]`);if(e){e.classList.add("prende");fx("open")}})}}
const foto=ui=>M3.st===2&&M3.B?'<div class="fte viva"></div>':fotoV(ui);
const fotoV=ui=>`<div class="fte"><img src="${IMG}d-${ui+1}.webp" alt="${X(nom(ui)[1])}: ${X(nom(ui)[2])}" style="width:max(100%,min(140%,600px))"></div>`;
function marco(cuerpo){const q=R.W.q;if(!q.querySelector(".den"))q.innerHTML=`<div class="den" role="dialog" aria-modal="true" aria-label="Repaso en ${X(nom(R.ui)[1])}"><div class="top"><button class="re" data-r="x" aria-label="Salir del local">${IC.x}</button><div class="bar"><u></u></div><button class="lec" data-r="lec">Lección</button></div><div class="cue" style="display:contents"></div></div>`;
  q.querySelector(".bar u").style.width=Math.round(R.done/R.n*100)+"%";if(M3.B&&q.contains(M3.B.cv))M3.B.cv.remove();q.querySelector(".cue").innerHTML=cuerpo;local3()}
function paso(){const s=R.st[R.i];if(!s)return fin();R.a=[];R.resp=null;let g="",c="";const w=s.w,voz=(ch)=>`<button class="voz ${ch?"ch":""}" data-r="voz" aria-label="Oír">${IC.voz}</button>`;
  if(s.k==="oye"||s.k==="lee"){s.o=s.o||mezcla([w,...otras(R.ui,w,3)]);const P=s.o.map(dib),con=P.every(Boolean)&&new Set(P).size===P.length;
    g=s.k==="oye"?`${voz()}<p>¿Qué te dijo?</p>`:`${voz(1)}<p>¿Qué significa?<b lang="tr">${X(w[0])}</b></p>`;c=`<div class="op">${s.o.map((x,j)=>`<button data-r="op" data-j="${j}">${con?`<img src="img/om/${P[j]}.webp" alt="">`:""}${X(es(x))}</button>`).join("")}</div>`}
  if(s.k==="dice"||s.k==="cual"){s.o=s.o||mezcla([w,...otras(R.ui,w,3)]);g=s.k==="cual"?`${voz()}<p>¿Cuál palabra oíste?</p>`:`<p>¿Cómo se dice?<b>${X(es(w))}</b></p>`;c=`<div class="op">${s.o.map((x,j)=>`<button data-r="op" data-j="${j}" lang="tr">${X(x[0])}</button>`).join("")}</div>`}
  if(s.k==="arma"){const multi=/\s/.test(w[0]),p=multi?w[0].split(/\s+/):[...w[0]];if(!s.f){const ex=multi?mezcla(HARF.tr.units[R.ui].v.map(x=>x[0]).filter(x=>!/\s/.test(x)&&!p.includes(x))).slice(0,2):mezcla([..."aeıioöuüçşkmnrlst"].filter(x=>!p.map(y=>y.toLocaleLowerCase("tr")).includes(x))).slice(0,p.length>7?1:2);s.f=mezcla([...p,...ex])}s.j=multi?" ":"";s.m=[w[0]];
    g=`<p>Ármala en turco<b>${X(es(w))}</b></p>`}
  if(s.k==="frase"){const t=s.s[0].replace(/[.,!?]/g,"").split(/\s+/);if(!s.f){const otra=mezcla((HARF.tr.units[R.ui].s||[]).flatMap(x=>x[0].replace(/[.,!?]/g,"").split(/\s+/)).filter(x=>!t.map(pl).includes(pl(x))&&!PRON.test(pl(x))));s.f=mezcla([...t,...new Set(otra)].slice(0,t.length+(t.length>4?1:2))).map(x=>x)}s.j=" ";s.m=[s.s[0],...(Array.isArray(s.s[3])?s.s[3]:[])];g=`<p>Arma la frase<b style="font-size:19px">${X(s.s[2])}</b></p>`}
  if(s.f)c=`<div class="arm"></div><div class="ban"></div><button class="big" data-r="rev" disabled>Revisar</button>`;
  marco(foto(R.ui)+`<div class="pan"><div class="glo">${g}</div><div class="res" style="display:grid;gap:10px">${c}</div></div>`);if(s.f)fichas();R.t0=Date.now();
  if(s.k==="oye"||s.k==="cual"||s.k==="lee")setTimeout(()=>{if(R&&R.st[R.i]===s)di(w[0])},s.k==="lee"?250:350)}
function fichas(){const s=R.st[R.i],q=R.W.q,A=q.querySelector(".arm"),B=q.querySelector(".ban"),pri=s.k==="frase"||s.j===" ";A.innerHTML=R.a.map((j,n)=>`<button class="fi" data-r="qu" data-n="${n}">${X(pri&&n===0?mayT(s.f[j]):s.f[j])}</button>`).join("")||'<span style="color:#7A6A54;font-size:15px">Toca las fichas en orden</span>';
  B.innerHTML=s.f.map((t,j)=>`<button class="fi ${R.a.includes(j)?"us":""}" data-r="fi" data-j="${j}" ${R.a.includes(j)?"disabled":""}>${X(t)}</button>`).join("");const b=q.querySelector("[data-r=rev]");if(b)b.disabled=!R.a.length}
function califica(ok,s){const pr=!s.vuelta;if(pr){if(ok)R.ok++;else R.mal.push(s);if(s.w){const Q=srs("tr"),k=s.w[0],c=Q[k],now=Date.now(),box=ok?Math.min((c&&c.box||1)+1,8):Math.max(1,(c&&c.box||1)-2);
      /* contestar bien antes de tiempo no la manda más lejos de lo que ya estaba */
      if(!c||c.due<=now||!ok)try{srsPut(Q,k,box,ok?now+GP[box]*DAY:now+DAY/2)}catch(_){hc(_)}}
    else if(s.s&&!ok)try{srsPut(srs("tr"),"s:"+s.s[0],1,Date.now()+DAY/2)}catch(_){hc(_)}
    guarda()}
  if(ok)R.done++;else R.st.splice(Math.min(R.i+4,R.st.length),0,{...s,o:null,f:null,vuelta:1,k:s.k==="arma"||s.k==="frase"?s.k:s.k==="dice"?"lee":s.k==="cual"?"cual":"dice"});
  log("calle_paso",{u:R.ui,k:s.k,ok:ok?1:0,it:(s.w?s.w[0]:s.s[0]).slice(0,40),ms:Date.now()-R.t0,r:s.vuelta?1:0});fx(ok?"ok":"no");if(ok&&M3.B&&R.en3)M3.B.festeja();
  const tr=s.w?s.w[0]:s.s[0],e=s.w?es(s.w):s.s[2],res=R.W.q.querySelector(".res"),b=res.querySelector("[data-r=rev]");b&&b.remove();const ban=res.querySelector(".ban");ban&&ban.remove();
  res.insertAdjacentHTML("beforeend",`<div class="dic ${ok?"":"m"}" role="status">${ok?`<b>${X(tr)}</b> = ${X(e)}`:`Era <b lang="tr">${X(tr)}</b> = ${X(e)}. Regresa en un ratito.`}</div><button class="big" data-r="sig">Seguir</button>`);
  R.W.q.querySelector(".bar u").style.width=Math.round(R.done/R.n*100)+"%";if(!(ok&&(s.k==="oye"||s.k==="cual"||s.k==="lee")))setTimeout(()=>R&&di(tr),ok?260:420)}
function dentro(ev){const b=ev.target.closest&&ev.target.closest("[data-r]");if(!b||!R)return;ev.stopPropagation();const r=b.dataset.r,s=R.st[R.i];
  if(r==="x"){fx("close");if(R.done&&R.i<R.st.length)log("calle_sale",{u:R.ui,i:R.i});return sale()}
  if(r==="lec"){const ui=R.ui;sale();close(true);try{E23.openParts(ui)}catch(_){manda({nm:"u",i:ui})}return}
  if(r==="voz")return di(b.dataset.t||s.w[0]);
  if(r==="otra"){const ui=R.ui,pt=R.pt;R.W.el.remove();R=null;return entra(ui,pt)}
  if(r==="fuera"){fx("close");return sale()}
  if(r==="sig"){R.i++;return paso()}
  if(R.resp!=null)return;
  if(r==="fi"){fx("tile");R.a.push(+b.dataset.j);return fichas()}
  if(r==="qu"){fx("undo");R.a.splice(+b.dataset.n,1);return fichas()}
  if(r==="op"){const x=s.o[+b.dataset.j],ok=x===s.w;R.resp=ok;[...R.W.q.querySelectorAll(".op button")].forEach((q,j)=>{q.disabled=true;if(s.o[j]===s.w)q.classList.add("si");else if(q===b)q.classList.add("mal")});return califica(ok,s)}
  if(r==="rev"){const t=pl(R.a.map(j=>s.f[j]).join(s.j)),ok=s.m.some(m=>pl(m)===t);R.resp=ok;R.W.q.querySelector(".arm").classList.add(ok?"si":"mal");[...R.W.q.querySelectorAll(".arm button")].forEach(q=>q.disabled=true);return califica(ok,s)}}
function fin(){const n=R.n,ok=R.ok,ui=R.ui;S.calle=S.calle||{};const c=S.calle[ui]=S.calle[ui]||{n:0,t:0},bien=ok>=Math.ceil(n*.6),np=npOf(HARF.tr.units[ui]),P=c.p=c.p||{};let nv=0;(R.pt==null?[...Array(np).keys()]:[R.pt]).forEach(k=>{const m=P[k]||{n:c.n||0};nv=bien?Math.min((m.n||0)+1,9):Math.max(0,(m.n||0)-1);P[k]={n:nv,t:Date.now()}});if(R.pt==null){c.n=nv;c.t=Date.now()}HCALLE.luz=ui;HCALLE.luzp=R.pt;try{addXP(Math.max(4,ok*2))}catch(_){hc(_)}guarda();fx("finish");log("calle_fin",{u:ui,p:R.pt==null?-1:R.pt,n,ok,s:Math.round((Date.now()-R.t)/1000)});R.done=n;
  const m=R.mal.map(s=>s.w?[s.w[0],es(s.w)]:[s.s[0],s.s[2]]),d=ESPERA[Math.min(ESPERA.length-1,nv)],dn=R.pt==null?X(nom(ui)[1]):NP[R.pt]||"este piso";
  marco(foto(ui)+`<div class="fin"><h2>${ok===n?"Todas a la primera":ok+" de "+n+" a la primera"}</h2><p>${m.length?"Estas ya quedaron en tu repaso:":`Quedaron prendidas las ventanas de ${dn}. Se apagan en ${d===1?"un día":d+" días"}, cuando toque repasar otra vez.`}</p>${m.length?`<ul>${m.slice(0,6).map(x=>`<li><button class="voz ch" data-r="voz" data-t="${X(x[0])}" aria-label="Oír ${X(x[0])}">${IC.voz}</button><span><b lang="tr">${X(x[0])}</b>${X(x[1])}</span></li>`).join("")}</ul>`:""}</div><div class="pan" style="padding-top:12px"><button class="big" data-r="fuera">Volver a la calle</button><button class="big s" data-r="otra">Otra vuelta</button></div>`)}

/* deja bajados los locales de la calle en la que vas, sin estorbar */
let bajo={};function luego(g){if(bajo[g.lv])return;bajo[g.lv]=1;const L=[...new Set(g.u.flatMap(u=>piezas(u).map(p=>src(p[0]))))],va=()=>{const x=L.splice(0,2);if(!x.length)return;Promise.all(x.map(s=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=s}))).then(()=>setTimeout(va,250))};setTimeout(va,3500)}
/* lista: la primera imagen que importa tiene que llegar; si no, e96 deja el mapa de antes */
function lista(){return new Promise((si,no)=>{const i=new Image();i.onload=()=>si();i.onerror=()=>no(new Error("tramo"));i.src=IMG+"tramo.webp"})}
window.HCALLE={LISTOS,puede:()=>LISTOS.includes(datos().g.lv),piezas,mount,open,close:()=>{if(R)sale();close(true)},isOpen:()=>!!(T||R),lista,datos,D,entra,_r:()=>R,_3:M3,_t:()=>T,puede3};
})();
