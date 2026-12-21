/* e12 · el cuarto de tu compañero: ciudad por idioma, cosas que se tocan y dicen su nombre,
   su día en 25 s, moneda local, tienda, postales por unidad y el tutor conectado a su día. */
(function(){
if(window.__e12)return;window.__e12=1;
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=(l,s)=>l==="ar"?`<bdi dir="rtl" lang="ar">${E(s)}</bdi>`:l==="zh"?`<span lang="zh">${E(s)}</span>`:E(s);
const LG=()=>S.lang||"tr";
const dayKey=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const dayN=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
let NM0="";try{NM0=localStorage.getItem("harf-e12nm")||""}catch(_){window.__hc&&__hc(_)}
function nm(){let n="";try{if(window.HMZ&&HMZ.room&&HMZ.room.sp&&HMZ.room.sp.name)n=HMZ.room.sp.name}catch(_){window.__hc&&__hc(_)}
  if(!n){const b=document.querySelector(".h60-bub>b");if(b)n=(b.childNodes[0]&&b.childNodes[0].textContent||"").trim()}
  if(n&&n!==NM0){NM0=n;try{localStorage.setItem("harf-e12nm",n)}catch(_){window.__hc&&__hc(_)}}
  return n||NM0||"tu compañero"}
function talk(t){try{speak(t)}catch(_){window.__hc&&__hc(_)}}
function ui(n){try{window.H70&&H70.ui(n)}catch(_){window.__hc&&__hc(_)}}

/* ---------- ciudad, moneda y lugares ---------- */
const CITY={tr:"Estambul",fr:"París",ar:"El Cairo",zh:"Pekín",en:"Londres"};
const CUR={tr:["₺","",["lira","liras"]],fr:[""," €",["euro","euros"]],ar:["E£","",["libra","libras"]],zh:["¥","",["yuan","yuanes"]],en:["£","",["libra","libras"]]};
const money=(l,n)=>{const c=CUR[l]||CUR.tr;return c[0]+n+c[1]};
const moneyW=(l,n)=>{const c=CUR[l]||CUR.tr;return n+" "+c[2][n===1?0:1]};
/* [lugar, carta en el idioma, pronunciación, español] */
const DAY={
 tr:[["Kadıköy çarşısı","Bugün Kadıköy çarşısındayım.","bu-gún ka-dı-kóy char-shı-sın-dá-yım","Hoy estoy en el mercado de Kadıköy."],
     ["Galata Köprüsü","Bugün Galata Köprüsü'ndeyim.","bu-gún ga-la-tá kop-rü-sün-dé-yim","Hoy estoy en el puente de Gálata."],
     ["vapur","Bugün vapurdayım.","bu-gún va-pur-dá-yım","Hoy voy en el ferry."],
     ["çay bahçesi","Bugün çay bahçesindeyim.","bu-gún chai baj-che-sin-dé-yim","Hoy estoy en un jardín de té."],
     ["Kapalıçarşı","Bugün Kapalıçarşı'dayım.","bu-gún ka-pa-lı-char-shı́-da-yım","Hoy estoy en el Gran Bazar."],
     ["simitçi","Bugün simitçideyim.","bu-gún si-mit-chi-dé-yim","Hoy estoy en el puesto de simit."],
     ["park","Bugün parktayım.","bu-gún park-tá-yım","Hoy estoy en el parque."]],
 fr:[["le marché","Aujourd'hui, je suis au marché.","o-zhur-düí, zhe süi o mar-shé","Hoy estoy en el mercado."],
     ["la boulangerie","Aujourd'hui, je suis à la boulangerie.","o-zhur-düí, zhe süi a la bu-lan-zhrí","Hoy estoy en la panadería."],
     ["le métro","Aujourd'hui, je suis dans le métro.","o-zhur-düí, zhe süi dan le me-tró","Hoy voy en el metro."],
     ["le café","Aujourd'hui, je suis au café.","o-zhur-düí, zhe süi o ka-fé","Hoy estoy en el café."],
     ["les quais de Seine","Aujourd'hui, je suis sur les quais de Seine.","o-zhur-düí, zhe süi sür le ke de sen","Hoy estoy en la orilla del Sena."],
     ["le parc","Aujourd'hui, je suis au parc.","o-zhur-düí, zhe süi o park","Hoy estoy en el parque."],
     ["la librairie","Aujourd'hui, je suis à la librairie.","o-zhur-düí, zhe süi a la li-bre-rí","Hoy estoy en la librería."]],
 en:[["the market","Today I'm at the market.","tu-déi áim at de már-kit","Hoy estoy en el mercado."],
     ["the café","Today I'm at the café.","tu-déi áim at de ka-féi","Hoy estoy en el café."],
     ["the Tube","Today I'm on the Tube.","tu-déi áim on de tiub","Hoy voy en el metro."],
     ["the park","Today I'm in the park.","tu-déi áim in de park","Hoy estoy en el parque."],
     ["the bookshop","Today I'm at the bookshop.","tu-déi áim at de búk-shop","Hoy estoy en la librería."],
     ["the bus","Today I'm on the bus.","tu-déi áim on de bas","Hoy voy en el autobús."],
     ["the river","Today I'm by the river.","tu-déi áim bai de rí-ver","Hoy estoy junto al río."]],
 ar:[["السوق","أنا اليوم في السوق.","ana l-yawm fi s-sūq","Hoy estoy en el mercado."],
     ["المقهى","أنا اليوم في المقهى.","ana l-yawm fi l-maqhā","Hoy estoy en el café."],
     ["النيل","أنا اليوم على النيل.","ana l-yawm ʿalā n-nīl","Hoy estoy junto al Nilo."],
     ["خان الخليلي","أنا اليوم في خان الخليلي.","ana l-yawm fi khān al-khalīlī","Hoy estoy en Jan el-Jalili."],
     ["المترو","أنا اليوم في المترو.","ana l-yawm fi l-mitrū","Hoy voy en el metro."],
     ["الحديقة","أنا اليوم في الحديقة.","ana l-yawm fi l-ḥadīqa","Hoy estoy en el parque."],
     ["المكتبة","أنا اليوم في المكتبة.","ana l-yawm fi l-maktaba","Hoy estoy en la biblioteca."]],
 zh:[["菜市场","我今天在菜市场。","wǒ jīntiān zài càishìchǎng","Hoy estoy en el mercado."],
     ["茶馆","我今天在茶馆。","wǒ jīntiān zài cháguǎn","Hoy estoy en la casa de té."],
     ["地铁","我今天在地铁上。","wǒ jīntiān zài dìtiě shang","Hoy voy en el metro."],
     ["胡同","我今天在胡同里。","wǒ jīntiān zài hútòng li","Hoy estoy en un hutong."],
     ["公园","我今天在公园。","wǒ jīntiān zài gōngyuán","Hoy estoy en el parque."],
     ["饺子馆","我今天在饺子馆。","wǒ jīntiān zài jiǎoziguǎn","Hoy estoy en la casa de jiaozi."],
     ["书店","我今天在书店。","wǒ jīntiān zài shūdiàn","Hoy estoy en la librería."]]};
const today=l=>{const L=DAY[l]||DAY.tr;return L[dayN()%L.length]};

/* ---------- cosas del cuarto: dicen su nombre ---------- */
const OBJ={
 tr:{door:["kapı","ka-pı́","la puerta"],win:["pencere","pen-ye-ré","la ventana"],bed:["yatak","ya-ták","la cama"],lamp:["lamba","lam-bá","la lámpara"],rug:["halı","ha-lı́","el tapete"],cup:["bir bardak çay","bir bar-dák chai","un vaso de té"],book:["kitap","ki-táp","el libro"]},
 fr:{door:["la porte","la port","la puerta"],win:["la fenêtre","la fe-nétr","la ventana"],bed:["le lit","le li","la cama"],lamp:["la lampe","la lamp","la lámpara"],rug:["le tapis","le ta-pí","el tapete"],cup:["une tasse de café","ün tas de ka-fé","una taza de café"],book:["le livre","le livr","el libro"]},
 en:{door:["the door","de dor","la puerta"],win:["the window","de uín-dou","la ventana"],bed:["the bed","de bed","la cama"],lamp:["the lamp","de lamp","la lámpara"],rug:["the rug","de rag","el tapete"],cup:["a cup of tea","a kap ov ti","una taza de té"],book:["the book","de buk","el libro"]},
 ar:{door:["الباب","al-bāb","la puerta"],win:["النافذة","an-nāfidha","la ventana"],bed:["السرير","as-sarīr","la cama"],lamp:["المصباح","al-miṣbāḥ","la lámpara"],rug:["السجادة","as-sajjāda","el tapete"],cup:["كوب شاي","kūb shāy","un vaso de té"],book:["الكتاب","al-kitāb","el libro"]},
 zh:{door:["门","mén","la puerta"],win:["窗户","chuānghu","la ventana"],bed:["床","chuáng","la cama"],lamp:["灯","dēng","la lámpara"],rug:["地毯","dìtǎn","el tapete"],cup:["一杯茶","yì bēi chá","una taza de té"],book:["书","shū","el libro"]}};
const SEL={door:".v74-door,.v74-knob",win:".h60-win",bed:".v74-bed,.v74-pillow",lamp:".v74-pend,.v73-lamp",rug:".h60-rug",cup:".h60-shelf .cup"};

/* ---------- tienda: comida típica, ropa y cosas para el cuarto ---------- */
const IC={
 glass:'<path d="M20 10h16l-2 8c3 3 3 7 0 10l2 18H20l2-18c-3-3-3-7 0-10z" fill="#FDECEC" stroke="#1C2033" stroke-width="2"/><path d="M23 22c3 2 7 2 10 0l-1 22H24z" fill="#B4532A"/><ellipse cx="28" cy="49" rx="12" ry="3" fill="#C9A227" stroke="#1C2033" stroke-width="2"/>',
 cup:'<path d="M12 20h28v12a14 14 0 0 1-28 0z" fill="#FFFDF8" stroke="#1C2033" stroke-width="2"/><path d="M40 24h4a5 5 0 0 1 0 10h-5" fill="none" stroke="#1C2033" stroke-width="2"/><path d="M15 23h22" stroke="#9A5B2E" stroke-width="4"/><ellipse cx="26" cy="47" rx="17" ry="3" fill="#E5E7EB" stroke="#1C2033" stroke-width="2"/>',
 simit:'<circle cx="28" cy="30" r="17" fill="#C47A2C" stroke="#1C2033" stroke-width="2"/><circle cx="28" cy="30" r="7" fill="#F7F3EA" stroke="#1C2033" stroke-width="2"/><g fill="#F6E7C1"><circle cx="20" cy="20" r="1.4"/><circle cx="34" cy="18" r="1.4"/><circle cx="40" cy="28" r="1.4"/><circle cx="37" cy="40" r="1.4"/><circle cx="24" cy="42" r="1.4"/><circle cx="15" cy="32" r="1.4"/></g>',
 lokum:'<g stroke="#1C2033" stroke-width="2"><rect x="10" y="28" width="14" height="14" rx="3" fill="#F9A8D4"/><rect x="26" y="28" width="14" height="14" rx="3" fill="#FBCFE8"/><rect x="18" y="15" width="14" height="14" rx="3" fill="#F472B6"/></g><g fill="#FFFDF8"><circle cx="14" cy="32" r="1"/><circle cx="33" cy="35" r="1"/><circle cx="24" cy="20" r="1"/></g>',
 baklava:'<path d="M28 12l16 18-16 18-16-18z" fill="#E8B04B" stroke="#1C2033" stroke-width="2"/><path d="M14 30h28M20 22h16M20 38h16" stroke="#B7791F" stroke-width="1.6"/><circle cx="28" cy="30" r="3" fill="#65A30D"/>',
 croissant:'<path d="M8 36c2-12 12-20 20-20s18 8 20 20c-6-2-9-1-11 3-3-5-6-6-9-6s-6 1-9 6c-2-4-5-5-11-3z" fill="#E1A54B" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/><path d="M20 22l3 12M28 17v15M36 22l-3 12" stroke="#B7791F" stroke-width="1.6"/>',
 cheese:'<path d="M8 38l30-20 10 8v16H8z" fill="#FCD34D" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/><path d="M8 38h40" stroke="#1C2033" stroke-width="2"/><circle cx="20" cy="38" r="0" /><circle cx="30" cy="34" r="3" fill="#F59E0B"/><circle cx="40" cy="38" r="2" fill="#F59E0B"/>',
 macaron:'<ellipse cx="28" cy="22" rx="16" ry="7" fill="#F9A8D4" stroke="#1C2033" stroke-width="2"/><rect x="13" y="26" width="30" height="5" rx="2" fill="#FFF7ED" stroke="#1C2033" stroke-width="2"/><ellipse cx="28" cy="37" rx="16" ry="7" fill="#F9A8D4" stroke="#1C2033" stroke-width="2"/>',
 scone:'<path d="M12 40c0-14 7-22 16-22s16 8 16 22z" fill="#E4B36B" stroke="#1C2033" stroke-width="2"/><path d="M12 32h32" stroke="#1C2033" stroke-width="2"/><path d="M16 32c4-4 8 0 12-3s8 1 12 3" fill="#DC2626" stroke="#1C2033" stroke-width="1.6"/>',
 fish:'<path d="M8 22h40l-4 24H12z" fill="#F7F3EA" stroke="#1C2033" stroke-width="2"/><ellipse cx="22" cy="20" rx="10" ry="6" fill="#E3A548" stroke="#1C2033" stroke-width="2"/><g fill="#FCD34D" stroke="#1C2033" stroke-width="1.6"><rect x="30" y="10" width="4" height="14"/><rect x="36" y="12" width="4" height="12"/><rect x="41" y="9" width="4" height="15"/></g>',
 pie:'<path d="M8 32h40l-4 12H12z" fill="#C2410C" stroke="#1C2033" stroke-width="2"/><path d="M8 32c4-12 36-12 40 0z" fill="#E7B66B" stroke="#1C2033" stroke-width="2"/><path d="M18 26l4 4M28 24v5M38 26l-4 4" stroke="#B7791F" stroke-width="1.8"/>',
 dates:'<g stroke="#1C2033" stroke-width="2"><ellipse cx="18" cy="34" rx="7" ry="11" fill="#7C2D12" transform="rotate(-20 18 34)"/><ellipse cx="30" cy="30" rx="7" ry="11" fill="#92400E"/><ellipse cx="41" cy="35" rx="7" ry="11" fill="#7C2D12" transform="rotate(20 41 35)"/></g>',
 bowl:'<path d="M8 28h40c-1 11-9 17-20 17S9 39 8 28z" fill="#3B82F6" stroke="#1C2033" stroke-width="2"/><path d="M8 28c4-8 36-8 40 0z" fill="#A16207" stroke="#1C2033" stroke-width="2"/><g fill="#FDE68A"><circle cx="20" cy="25" r="2"/><circle cx="30" cy="23" r="2"/><circle cx="38" cy="26" r="2"/></g>',
 kunafa:'<ellipse cx="28" cy="34" rx="20" ry="9" fill="#B45309" stroke="#1C2033" stroke-width="2"/><ellipse cx="28" cy="30" rx="20" ry="9" fill="#F59E0B" stroke="#1C2033" stroke-width="2"/><path d="M14 29c4 2 8-2 12 0s8-2 12 0" stroke="#FDE68A" stroke-width="2" fill="none"/><g fill="#65A30D"><circle cx="24" cy="31" r="1.6"/><circle cx="33" cy="28" r="1.6"/></g>',
 jiaozi:'<path d="M8 36c4-14 36-14 40 0z" fill="#F8FAFC" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/><path d="M14 28l2 4M20 25l2 4M28 24v4M36 25l-2 4M42 28l-2 4" stroke="#1C2033" stroke-width="1.6"/><path d="M8 36h40" stroke="#1C2033" stroke-width="2"/>',
 baozi:'<path d="M10 40c0-14 8-22 18-22s18 8 18 22z" fill="#FFFBEB" stroke="#1C2033" stroke-width="2"/><path d="M28 18c-2 4-1 7 0 9M28 18c3 3 4 6 2 9M28 18c-4 2-6 5-4 8" stroke="#1C2033" stroke-width="1.6" fill="none"/>',
 tanghulu:'<path d="M28 6v46" stroke="#92400E" stroke-width="2.4"/><g fill="#DC2626" stroke="#1C2033" stroke-width="2"><circle cx="28" cy="12" r="6"/><circle cx="28" cy="24" r="6"/><circle cx="28" cy="36" r="6"/></g><g fill="#FFFDF8" opacity=".7"><circle cx="25" cy="10" r="1.4"/><circle cx="25" cy="22" r="1.4"/><circle cx="25" cy="34" r="1.4"/></g>',
 fez:'<path d="M16 42l3-24h18l3 24z" fill="#DC2626" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/><ellipse cx="28" cy="18" rx="9" ry="2.5" fill="#B91C1C" stroke="#1C2033" stroke-width="2"/><path d="M28 18c6 2 8 8 8 14" stroke="#1C2033" stroke-width="2" fill="none"/><circle cx="36" cy="34" r="2.6" fill="#1C2033"/>',
 beret:'<ellipse cx="28" cy="32" rx="20" ry="9" fill="#1F2937" stroke="#1C2033" stroke-width="2"/><path d="M10 34c6 4 30 4 36 0" stroke="#4B5563" stroke-width="2" fill="none"/><path d="M28 23v-5" stroke="#1C2033" stroke-width="3" stroke-linecap="round"/>',
 bowler:'<path d="M16 36c0-14 5-20 12-20s12 6 12 20z" fill="#374151" stroke="#1C2033" stroke-width="2"/><ellipse cx="28" cy="37" rx="19" ry="4" fill="#1F2937" stroke="#1C2033" stroke-width="2"/><path d="M16 32h24" stroke="#B91C1C" stroke-width="3"/>',
 taqiya:'<path d="M12 38c0-14 7-20 16-20s16 6 16 20z" fill="#F8FAFC" stroke="#1C2033" stroke-width="2"/><path d="M12 38h32" stroke="#1C2033" stroke-width="2"/><g stroke="#94A3B8" stroke-width="1.4"><path d="M18 30h20M16 34h24M22 24h12"/></g>',
 beanie:'<path d="M12 38c0-14 7-22 16-22s16 8 16 22z" fill="#DC2626" stroke="#1C2033" stroke-width="2"/><rect x="11" y="34" width="34" height="8" rx="3" fill="#FBBF24" stroke="#1C2033" stroke-width="2"/><circle cx="28" cy="14" r="4" fill="#FBBF24" stroke="#1C2033" stroke-width="2"/>',
 scarf:'<path d="M10 22c10 6 26 6 36 0l-2 8c-10 5-22 5-32 0z" fill="currentColor" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/><path d="M34 28l2 18 6-2-3-16" fill="currentColor" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/>',
 nazar:'<circle cx="28" cy="28" r="17" fill="#1D4ED8" stroke="#1C2033" stroke-width="2"/><circle cx="28" cy="28" r="11" fill="#FFFDF8"/><circle cx="28" cy="28" r="7" fill="#60A5FA"/><circle cx="28" cy="28" r="3.4" fill="#1C2033"/><path d="M28 6v5" stroke="#1C2033" stroke-width="2"/>',
 tulip:'<path d="M22 46h12l2-12H20z" fill="#2563EB" stroke="#1C2033" stroke-width="2"/><path d="M28 34V18" stroke="#16A34A" stroke-width="2.4"/><path d="M21 10c0 8 3 11 7 11s7-3 7-11l-4 4-3-6-3 6z" fill="#DC2626" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/><path d="M28 28c-4-1-7-4-8-8 4 1 7 3 8 8z" fill="#16A34A"/>',
 frame:'<rect x="9" y="12" width="38" height="30" rx="2" fill="#B7791F" stroke="#1C2033" stroke-width="2"/><rect x="14" y="17" width="28" height="20" fill="#BFDBFE"/><path d="M14 37l9-10 6 6 5-4 8 8z" fill="#65A30D"/><circle cx="36" cy="22" r="3" fill="#FDE68A"/>',
 eiffel:'<path d="M28 6l-3 14-6 26h6l3-8 3 8h6l-6-26z" fill="#9A6B3C" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/><path d="M22 30h12M24 20h8" stroke="#1C2033" stroke-width="2"/>',
 fanous:'<path d="M28 4v6" stroke="#1C2033" stroke-width="2"/><path d="M20 12h16l-2 6H22z" fill="#B45309" stroke="#1C2033" stroke-width="2"/><path d="M20 18h16l4 12-4 12H20l-4-12z" fill="#FBBF24" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/><path d="M28 18v24M18 30h20" stroke="#B45309" stroke-width="1.6"/><path d="M22 42h12l-2 5h-8z" fill="#B45309" stroke="#1C2033" stroke-width="2"/>',
 palm:'<path d="M20 46h16l2-10H18z" fill="#C2410C" stroke="#1C2033" stroke-width="2"/><path d="M28 36V20" stroke="#92400E" stroke-width="3"/><g fill="#16A34A" stroke="#1C2033" stroke-width="1.6"><path d="M28 20c-6-6-14-5-16 0 6-2 10-1 16 0z"/><path d="M28 20c6-6 14-5 16 0-6-2-10-1-16 0z"/><path d="M28 20c-2-8 2-13 6-14-2 5-3 9-6 14z"/></g>',
 lantern:'<path d="M28 4v6" stroke="#1C2033" stroke-width="2"/><rect x="22" y="9" width="12" height="4" rx="1" fill="#B45309" stroke="#1C2033" stroke-width="2"/><ellipse cx="28" cy="28" rx="15" ry="14" fill="#DC2626" stroke="#1C2033" stroke-width="2"/><path d="M28 14v28M20 16c-3 8-3 16 0 24M36 16c3 8 3 16 0 24" stroke="#FCD34D" stroke-width="1.4" fill="none"/><rect x="22" y="41" width="12" height="4" rx="1" fill="#B45309" stroke="#1C2033" stroke-width="2"/><path d="M28 45v7" stroke="#FCD34D" stroke-width="2"/>',
 bonsai:'<path d="M18 46h20l2-8H16z" fill="#3B82F6" stroke="#1C2033" stroke-width="2"/><path d="M28 38c0-6-4-8-2-14" stroke="#78350F" stroke-width="3" fill="none"/><g fill="#22C55E" stroke="#1C2033" stroke-width="1.6"><ellipse cx="22" cy="22" rx="9" ry="5"/><ellipse cx="34" cy="18" rx="9" ry="5"/></g>',
 clock:'<circle cx="28" cy="28" r="18" fill="#FFFDF8" stroke="#1C2033" stroke-width="2.4"/><path d="M28 16v12l8 5" stroke="#1C2033" stroke-width="2.4" stroke-linecap="round" fill="none"/><g fill="#1C2033"><circle cx="28" cy="13" r="1.2"/><circle cx="43" cy="28" r="1.2"/><circle cx="28" cy="43" r="1.2"/><circle cx="13" cy="28" r="1.2"/></g>',
 umbrella:'<path d="M8 28c2-12 12-18 20-18s18 6 20 18c-3-2-6-2-8 0-3-2-6-2-8 0-3-2-6-2-8 0-3-2-6-2-8 0-3-2-6-2-8 0z" fill="#1F2937" stroke="#1C2033" stroke-width="2" stroke-linejoin="round"/><path d="M28 28v16c0 4-6 4-6 0" stroke="#1C2033" stroke-width="2.4" fill="none" stroke-linecap="round"/>'};
const svg=(k,c)=>`<svg viewBox="0 0 56 56" aria-hidden="true"${c?` style="color:${c}"`:""}>${IC[k]||""}</svg>`;
/* id, tipo (f comida, w ropa, d cuarto), icono, nombre, pronunciación, español, precio, [color], [lugar: w pared / f piso / h cabeza / n cuello] */
const SHOP={
 tr:[["cay","f","glass","çay","chai","té",3],["simit","f","simit","simit","si-mít","simit (pan con ajonjolí)",4],["lokum","f","lokum","lokum","lo-kúm","delicias turcas",5],["baklava","f","baklava","baklava","bak-la-vá","baklava",6],
     ["fes","w","fez","fes","fes","fez",18,"","h"],["atki","w","scarf","atkı","at-kı́","bufanda",15,"#2563EB","n"],
     ["nazar","d","nazar","nazar boncuğu","na-zár bon-yu-ú","ojo turco",20,"","w"],["lale","d","tulip","lale","la-lé","tulipán",25,"","f"]],
 fr:[["cafe","f","cup","un café crème","an ka-fé krem","un café con leche",3],["croissant","f","croissant","un croissant","an krua-sán","un cuernito",4],["fromage","f","cheese","du fromage","dü fro-mázh","queso",5],["macaron","f","macaron","un macaron","an ma-ka-rón","un macaron",6],
     ["beret","w","beret","un béret","an be-ré","una boina",18,"","h"],["echarpe","w","scarf","une écharpe","ün e-shárp","una bufanda",15,"#DC2626","n"],
     ["tableau","d","frame","un tableau","an ta-bló","un cuadro",20,"","w"],["tour","d","eiffel","la tour Eiffel","la tur e-fél","la torre Eiffel",25,"","f"]],
 en:[["tea","f","cup","a cup of tea","a kap ov ti","una taza de té",3],["scone","f","scone","a scone","a skon","un scone",4],["pie","f","pie","a pie","a pai","un pay",5],["fish","f","fish","fish and chips","fish an chips","pescado con papas",6],
     ["bowler","w","bowler","a bowler hat","a bóu-ler jat","un bombín",18,"","h"],["scarf","w","scarf","a scarf","a skarf","una bufanda",15,"#16A34A","n"],
     ["clock","d","clock","a clock","a klok","un reloj",20,"","w"],["umbrella","d","umbrella","an umbrella","an am-bré-la","un paraguas",25,"","f"]],
 ar:[["shay","f","glass","شاي","shāy","té",3],["tamr","f","dates","تمر","tamr","dátiles",4],["ful","f","bowl","فول","fūl","frijoles fūl",5],["kunafa","f","kunafa","كنافة","kunāfa","kunafa",6],
     ["taqiya","w","taqiya","طاقية","ṭāqiyya","gorrito",18,"","h"],["wishah","w","scarf","وشاح","wishāḥ","bufanda",15,"#0D9488","n"],
     ["fanous","d","fanous","فانوس","fānūs","farol",20,"","w"],["nakhla","d","palm","نخلة","nakhla","palmera",25,"","f"]],
 zh:[["cha","f","cup","茶","chá","té",3],["baozi","f","baozi","包子","bāozi","bollo al vapor",4],["jiaozi","f","jiaozi","饺子","jiǎozi","empanaditas jiaozi",5],["tanghulu","f","tanghulu","糖葫芦","tánghúlu","frutas con caramelo",6],
     ["maozi","w","beanie","帽子","màozi","gorro",18,"","h"],["weijin","w","scarf","围巾","wéijīn","bufanda",15,"#DC2626","n"],
     ["denglong","d","lantern","灯笼","dēnglong","farol",20,"","w"],["penjing","d","bonsai","盆景","pénjǐng","bonsái",25,"","f"]]};

/* ---------- monedero: lo que ganas estudiando en cada idioma ---------- */
function st(){if(!S.e12){S.e12={w:{},sp:{},own:{},wear:{},deco:{},ep:{},pc:{},lx:S.xp|0};
    for(const l of Object.keys(HARF||{})){let n=0;try{const p=prog(l)||{};n=Object.values(p).filter(x=>x&&x.done).length}catch(_){window.__hc&&__hc(_)}S.e12.w[l]=n*75+60}}
  const s=S.e12;["w","sp","own","wear","deco","ep","pc"].forEach(k=>{if(!s[k])s[k]={}});return s}
function earn(){const s=st(),x=S.xp|0;if(x>s.lx){const l=LG();s.w[l]=(s.w[l]||0)+(x-s.lx)}s.lx=x}
const coins=l=>{const s=st();return Math.max(0,Math.floor((s.w[l]||0)/5)-(s.sp[l]||0))};
function persist(){try{save()}catch(_){window.__hc&&__hc(_)}}

/* ---------- unidades, diálogos y el episodio del día ---------- */
function units(l){try{return HARF[l].units||[]}catch(_){return[]}}
function doneIdx(l){try{const p=prog(l)||{};return Object.keys(p).filter(k=>p[k]&&p[k].done).map(Number).sort((a,b)=>a-b)}catch(_){return[]}}
const NOTREAL=/^(Tono|Palabra|Letra|Sonido|Sílaba)\b/i;
function realLines(u){return u&&u.d&&Array.isArray(u.d.l)?u.d.l.filter(x=>Array.isArray(x)&&x[1]&&x[3]&&!NOTREAL.test(String(x[0]||""))):[]}
function episode(l){const U=units(l);if(!U.length)return null;const dn=doneIdx(l);let cur=U.findIndex((u,k)=>!dn.includes(k));if(cur<0)cur=U.length-1;
  let pool=[];for(let k=0;k<=cur;k++)if(realLines(U[k]).length>=3)pool.push(k);
  if(!pool.length){const k=U.findIndex(u=>realLines(u).length>=3);if(k<0)return null;pool=[k]}
  const d=dayN(),ui=pool[d%pool.length],L=realLines(U[ui]),n=Math.min(4,L.length),s0=(d*3)%Math.max(1,L.length-n+1);
  return {ui,set:U[ui].d.set||"",lines:L.slice(s0,s0+n),pl:today(l)}}

/* ---------- burbuja: una carta corta en el idioma, sin regaños ---------- */
function bubble(){const b=document.querySelector(".h60-bub");if(!b)return;const l=LG(),t=today(l),key=l+"|"+dayKey();
  if(b.dataset.e12===key&&b.querySelector(".e12-let"))return;
  const head=b.querySelector(":scope>b");b.innerHTML=(head?head.outerHTML:"")+`<span class="e12-let"><button type="button" class="e12-say" data-e12say="${E(t[1])}">${T(l,t[1])}</button><span class="e12-r2"><small>${E(t[3])}</small><button type="button" class="e12-lnk" data-e12="ep">Ver mi día ›</button></span></span>`;
  b.dataset.e12=key;const m=b.querySelector(".v75-meter");if(m)m.remove()}

/* ---------- ventana con la ciudad ---------- */
const SKY={
 tr:'<path d="M0 34h120v30H0z" fill="#5B8DB8"/><path d="M6 34V22h4v12M14 34c0-7 4-11 8-11s8 4 8 11z" fill="#6B7A99"/><path d="M8 22l2-6 2 6" fill="#6B7A99"/><path d="M34 34V20h-2l3-8 3 8h-2v14z" fill="#8A7FA0"/><path d="M48 34c0-9 6-14 13-14s13 5 13 14z" fill="#7C8BAA"/><path d="M58 20c0-4 3-6 3-6s3 2 3 6" fill="#7C8BAA"/><path d="M76 34V18h3v16M86 34V18h3v16" fill="#7C8BAA"/><path d="M77.5 18l0-5M87.5 18l0-5" stroke="#7C8BAA" stroke-width="2"/><path d="M96 34c0-6 4-9 8-9s8 3 8 9z" fill="#6B7A99"/>',
 fr:'<path d="M0 36h120v28H0z" fill="#8EA3BF"/><path d="M60 6l-4 14-6 16h5l5-9 5 9h5l-6-16z" fill="#6B5B73"/><path d="M54 22h12" stroke="#6B5B73" stroke-width="2"/><path d="M4 36V26l8-6 8 6v10zM24 36V24h14v12zM82 36V22l10-6 10 6v14zM104 36V26h14v10z" fill="#A3AFC4"/>',
 ar:'<path d="M0 36h120v28H0z" fill="#D9B77A"/><path d="M10 36l22-24 22 24z" fill="#C9A15E"/><path d="M44 36l16-17 16 17z" fill="#B88D4D"/><path d="M92 36V16h4v20zM90 16h8l-4-6z" fill="#B88D4D"/><circle cx="94" cy="9" r="1.4" fill="#B88D4D"/><path d="M100 36c0-6 4-9 8-9s8 3 8 9z" fill="#C9A15E"/>',
 zh:'<path d="M0 36h120v28H0z" fill="#9CA3AF"/><path d="M38 36V26h44v10z" fill="#B91C1C"/><path d="M30 27c10-3 50-3 60 0l-4-5H34z" fill="#7F1D1D"/><path d="M44 22V16h32v6z" fill="#B91C1C"/><path d="M36 17c10-3 38-3 48 0l-4-5H40z" fill="#7F1D1D"/><path d="M6 36V24h18v12zM96 36V22h18v14z" fill="#A8A29E"/>',
 en:'<path d="M0 36h120v28H0z" fill="#7E8FA8"/><path d="M52 36V14h10v22z" fill="#8B7B6B"/><path d="M50 14h14l-7-10z" fill="#6B5B4B"/><circle cx="57" cy="20" r="3" fill="#F5E6C8"/><path d="M8 36V24h12v12zM70 36V26h8v-6h10v6h8v10zM100 36V22h14v14z" fill="#9AA5B8"/><rect x="24" y="28" width="16" height="8" rx="2" fill="#DC2626"/>'};
function city(){const w=document.querySelector(".h60-win");if(!w)return;const l=LG();let s=w.querySelector(".e12-sky");
  if(!s){s=document.createElement("span");s.className="e12-sky";s.setAttribute("aria-hidden","true");w.appendChild(s)}
  if(s.dataset.l!==l){s.dataset.l=l;s.innerHTML=`<svg viewBox="0 0 120 64" preserveAspectRatio="xMidYMax slice">${SKY[l]||""}</svg>`}}

/* ---------- lo que compraste en el cuarto y en tu compañero ---------- */
function dress(){const room=document.querySelector(".h60-room");if(!room)return;const l=LG(),s=st(),items=SHOP[l]||[];
  let wear=(s.wear[l]||[]).slice(),deco=(s.deco[l]||[]).slice();const TRY=window.E31&&E31.trying(l);if(TRY){if(TRY[1]==="w"){wear=wear.filter(x=>{const o=items.find(y=>y[0]===x);return !o||o[8]!==TRY[8]});wear.push(TRY[0])}else if(!deco.includes(TRY[0]))deco.push(TRY[0])}const sig=l+"|"+wear.join(",")+"|"+deco.join(",")+"|"+(TRY?TRY[0]:"");
  if(room.dataset.e12d===sig&&room.querySelector(".e12-deco,.e12-chips"))return;room.dataset.e12d=sig;
  room.querySelectorAll(".e12-deco,.e12-wear").forEach(x=>x.remove());
  for(const id of deco){const it=items.find(x=>x[0]===id);if(!it)continue;const b=document.createElement("button");b.type="button";b.className="e12-deco e12-"+(it[8]||"f");b.dataset.e12obj="shop:"+id;b.setAttribute("aria-label",it[5]);b.innerHTML=svg(it[2],it[7]);room.appendChild(b)}
  const mz=room.querySelector(".h60-mz");if(mz)for(const id of wear){const it=items.find(x=>x[0]===id);if(!it)continue;const w=document.createElement("span");w.className="e12-wear e12-"+(it[8]||"h");w.dataset.e12id=id;w.innerHTML=svg(it[2],it[7]);mz.appendChild(w)}}
function chips(){const room=document.querySelector(".h60-room");if(!room)return;const l=LG(),n=coins(l),pc=doneIdx(l).length,s=st(),seen=s.pc[l]|0;
  let c=room.querySelector(".e12-chips");if(!c){c=document.createElement("div");c.className="e12-chips";room.appendChild(c)}
  const h=`<button type="button" data-e12="ep" class="${s.ep[l]===dayKey()?"":"e12-new"}">Mi día</button><button type="button" data-e12="shop" aria-label="Tienda: ${E(moneyW(l,n))}">${E(money(l,n))}</button><button type="button" data-e12="pc" class="${pc>seen?"e12-new":""}">Postales ${pc}</button>`;
  if(c.innerHTML!==h)c.innerHTML=h}
function tagObjs(){const room=document.querySelector(".h60-room");if(!room)return;for(const k in SEL)room.querySelectorAll(SEL[k]).forEach(el=>{if(!el.dataset.e12obj){el.dataset.e12obj=k;el.classList.add("e12-tap")}})}
function home(){if(typeof tab!=="undefined"&&tab!=="path")return;if(typeof lesson!=="undefined"&&lesson)return;if(!document.querySelector(".h60-room"))return;
  earn();city();bubble();tagObjs();dress();chips()}

/* ---------- decir el nombre de lo que tocas ---------- */
function show(l,w,p,es){const b=document.querySelector(".h60-bub");if(!b)return;const head=b.querySelector(":scope>b");
  b.innerHTML=(head?head.outerHTML:"")+`<span class="e12-let e12-word"><button type="button" class="e12-say" data-e12say="${E(w)}">${T(l,w)}</button><small>${E(p)} · ${E(es)}</small></span>`;
  b.dataset.e12="";b.classList.remove("v73-pop");void b.offsetWidth;b.classList.add("v73-pop")}
function touch(k){const l=LG();if(k.startsWith("shop:")){const it=(SHOP[l]||[]).find(x=>x[0]===k.slice(5));if(it){show(l,it[3],it[4],it[5]);talk(it[3])}return}
  const o=(OBJ[l]||OBJ.tr)[k];if(!o)return;show(l,o[0],o[1],o[2]);talk(o[0])}

/* ---------- hojas: su día, tienda, postales ---------- */
let ov=null,timers=[];
function close(){timers.forEach(clearTimeout);timers=[];try{speechSynthesis.cancel()}catch(_){window.__hc&&__hc(_)}if(ov){ov.remove();ov=null}document.documentElement.classList.remove("e12-lock")}
function sheet(title,body,cls){close();ov=document.createElement("div");ov.className="e12-ov "+(cls||"");ov.setAttribute("role","dialog");ov.setAttribute("aria-label",title);
  ov.innerHTML=`<div class="e12-pan"><div class="e12-top"><b>${E(title)}</b><button type="button" class="e12-x" data-e12="x" aria-label="Cerrar"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg></button></div><div class="e12-body">${body}</div></div>`;
  document.body.appendChild(ov);document.documentElement.classList.add("e12-lock");return ov}

function openEp(){const l=LG(),ep=episode(l);const name=nm();
  if(!ep){sheet(`El día de ${name}`,`<p class="e12-mut">Todavía no hay escenas para este idioma.</p>`);return}
  const s=st();const first=s.ep[l]!==dayKey();s.ep[l]=dayKey();persist();
  const lines=ep.lines.map((x,i)=>`<li class="e12-ln" data-i="${i}"><span class="e12-spk">${E(x[0])}</span><button type="button" class="e12-say" data-e12say="${E(x[1])}">${T(l,x[1])}</button><small class="e12-pr">${E(x[2]||"")}</small><small class="e12-es">${E(x[3])}</small></li>`).join("");
  const pl=ep.pl;
  const o=sheet(`El día de ${name}`,`<div class="e12-scene e12-c-${l}"><span class="e12-skyw"><svg viewBox="0 8 120 34" preserveAspectRatio="xMidYMid slice"><rect y="0" width="120" height="64" fill="#CFE3F5"/>${SKY[l]||""}</svg></span></div><div class="e12-pl"><button type="button" class="e12-say" data-e12say="${E(pl[1])}">${T(l,pl[1])}</button><small>${E(pl[3])}</small></div>
    <p class="e12-set">Lo que escuchó hoy${ep.set?`: ${E(ep.set.replace(/[.。]\s*$/,""))}.`:"."}</p><ol class="e12-lns">${lines}</ol><div class="e12-q" hidden></div><div class="e12-row"><button type="button" class="e12-btn" data-e12="replay">Escuchar otra vez</button></div>`,"e12-ep");
  play(o,ep,first)}
function play(o,ep,first){timers.forEach(clearTimeout);timers=[];const L=o.querySelectorAll(".e12-ln");L.forEach(x=>x.classList.remove("on","said"));o.querySelector(".e12-q").hidden=true;
  let t=500;const pl=ep.pl;timers.push(setTimeout(()=>talk(pl[1]),t));t+=Math.min(4200,1400+pl[1].length*70);
  ep.lines.forEach((x,i)=>{timers.push(setTimeout(()=>{L.forEach(y=>y.classList.remove("on"));const li=L[i];if(li){li.classList.add("on","said");try{li.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(_){window.__hc&&__hc(_)}}talk(x[1])},t));
    t+=Math.max(4200,Math.min(7000,1500+String(x[1]).length*(LG()==="zh"?260:75)))});
  timers.push(setTimeout(()=>{L.forEach(y=>y.classList.remove("on"));quiz(o,ep,first)},t))}
function quiz(o,ep,first){const q=o.querySelector(".e12-q");if(!q||ep.lines.length<2)return;const d=dayN(),k=d%ep.lines.length,x=ep.lines[k];
  const others=ep.lines.filter((_,i)=>i!==k).map(y=>y[3]).filter(y=>y!==x[3]);const ops=[x[3]].concat(others.slice(0,2));
  for(let i=ops.length-1;i>0;i--){const j=(d+i*7)%(i+1);[ops[i],ops[j]]=[ops[j],ops[i]]}
  q.hidden=false;q.innerHTML=`<p>¿Qué quiere decir esta frase?</p><button type="button" class="e12-say e12-qt" data-e12say="${E(x[1])}">${T(LG(),x[1])}</button>${ops.map(y=>`<button type="button" class="e12-op" data-e12a="${y===x[3]?1:0}">${E(y)}</button>`).join("")}`;q.dataset.first=first?1:0;try{q.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(_){window.__hc&&__hc(_)}}
function answer(b){const q=b.closest(".e12-q");if(!q||q.dataset.done)return;q.dataset.done=1;const ok=b.dataset.e12a==="1";
  q.querySelectorAll(".e12-op").forEach(x=>{x.disabled=true;if(x.dataset.e12a==="1")x.classList.add("ok")});if(!ok)b.classList.add("no");
  const l=LG();if(ok&&q.dataset.first==="1"){const s=st();s.w[l]=(s.w[l]||0)+10;persist()}
  q.insertAdjacentHTML("beforeend",`<p class="e12-fb">${ok?(q.dataset.first==="1"?`Bien. Ganaste ${E(moneyW(l,2))} para su tienda.`:"Bien."):"Era la que quedó marcada. Escucha la escena otra vez."}</p>`);ui(ok?"correct":"wrong")}

function openShop(tabk){window.__e31tab=tabk||"f";const l=LG(),s=st(),items=SHOP[l]||[],k=tabk||"f",n=coins(l),name=nm();
  const own=s.own[l]||[],wear=s.wear[l]||[],deco=s.deco[l]||[];
  const tabs=[["f","Comida"],["w","Ropa"],["d","Cuarto"],["r","Tu ropero"]].map(([t,lab])=>`<button type="button" class="e12-tab${t===k?" on":""}" data-e12tab="${t}">${lab}</button>`).join("");
  const rows=k==="r"&&window.E31?E31.closet(l,s,items):items.filter(x=>x[1]===k).map(it=>{const has=own.includes(it[0]),on=(it[1]==="w"?wear:deco).includes(it[0]);
    const act=it[1]==="f"?`<button type="button" class="e12-buy" data-e12buy="${it[0]}" ${n<it[6]?"disabled":""}>Darle · ${E(money(l,it[6]))}</button>`:
      has?`<button type="button" class="e12-buy e12-alt" data-e12use="${it[0]}">${on?"Quitar":it[1]==="w"?"Ponérselo":"Ponerlo"}</button>`:`<span class="e31-act"><button type="button" class="e12-buy e12-alt e31-try" data-e31try="${it[0]}">Probar</button><button type="button" class="e12-buy" data-e12buy="${it[0]}" ${n<it[6]?"disabled":""}>Comprar · ${E(money(l,it[6]))}</button></span>`;
    return `<li class="e12-it"><span class="e12-ic">${svg(it[2],it[7])}</span><span class="e12-nm"><button type="button" class="e12-say" data-e12say="${E(it[3])}">${T(l,it[3])}</button><small>${E(it[4])} · ${E(it[5])}</small></span>${act}</li>`}).join("");
  sheet(`Tienda de ${CITY[l]||""}`,`<p class="e12-wal">Tienes <b>${E(moneyW(l,n))}</b>. Ganas al estudiar ${E(({tr:"turco",fr:"francés",en:"inglés",ar:"árabe",zh:"chino"})[l]||"")}: cada clase, repaso o juego suma.</p><div class="e12-tabs">${tabs}</div><ul class="e12-its">${rows}</ul>`,"e12-shop")}
function buy(id){const l=LG(),s=st(),it=(SHOP[l]||[]).find(x=>x[0]===id);if(!it)return;const n=coins(l);if(n<it[6]){ui("wrong");return}
  s.sp[l]=(s.sp[l]||0)+it[6];talk(it[3]);ui("coin");
  if(it[1]==="f"){persist();close();feed(it,l);return}
  (s.own[l]=s.own[l]||[]).push(id);const arr=it[1]==="w"?(s.wear[l]=s.wear[l]||[]):(s.deco[l]=s.deco[l]||[]);
  if(it[1]==="w"){const same=(SHOP[l]||[]).filter(x=>x[1]==="w"&&x[8]===it[8]).map(x=>x[0]);s.wear[l]=arr.filter(x=>!same.includes(x));s.wear[l].push(id)}else if(!arr.includes(id))arr.push(id);
  persist();openShop(it[1]);home()}
function use(id){const l=LG(),s=st(),it=(SHOP[l]||[]).find(x=>x[0]===id);if(!it)return;const key=it[1]==="w"?"wear":"deco";let arr=s[key][l]||[];
  if(arr.includes(id))arr=arr.filter(x=>x!==id);else{if(it[1]==="w"){const same=(SHOP[l]||[]).filter(x=>x[1]==="w"&&x[8]===it[8]).map(x=>x[0]);arr=arr.filter(x=>!same.includes(x))}arr.push(id);talk(it[3])}
  s[key][l]=arr;persist();openShop(window.__e31tab==="r"?"r":it[1]);home()}
function feed(it,l){const room=document.querySelector(".h60-room");if(!room)return;show(l,it[3],it[4],it[5]);
  const f=document.createElement("span");f.className="e12-food";f.innerHTML=svg(it[2],it[7]);room.appendChild(f);
  room.classList.add("v75-eating");const sv=room.querySelector(".h60-mz svg.mz");if(sv){sv.dataset.rx="happy";sv.dataset.rxt=performance.now()}
  for(let i=0;i<3;i++){const h=document.createElement("span");h.className="v75-heart";h.style.left=(44+Math.random()*14)+"%";h.style.animationDelay=(i*140)+"ms";h.innerHTML='<svg viewBox="0 0 20 18"><path d="M10 17C4 12 1 9 1 5.5A4.5 4.5 0 0 1 10 3a4.5 4.5 0 0 1 9 2.5C19 9 16 12 10 17z" fill="#F472B6" stroke="#1C2033" stroke-width="1.6"/></svg>';room.appendChild(h);setTimeout(()=>h.remove(),1900)}
  setTimeout(()=>{room.classList.remove("v75-eating");f.remove();home()},1700)}

function openPc(){const l=LG(),U=units(l),dn=doneIdx(l),s=st();s.pc[l]=dn.length;persist();chips();
  const cards=dn.map(i=>{const u=U[i];if(!u)return"";const ph=(u.s&&u.s.find(x=>x&&x[0]&&!/ · /.test(x[2]||"")))||null;
    return `<li class="e12-pc"><span class="e12-pcart"><svg viewBox="0 0 120 44" preserveAspectRatio="xMidYMid slice"><rect width="120" height="64" fill="${["#CFE3F5","#FDE7C8","#E3F0D9","#F5D9E3"][i%4]}"/>${SKY[l]||""}</svg><em>${E(CITY[l]||"")} · ${i+1}</em></span><span class="e12-pctx"><b>${E(u.t)}</b>${ph?`<button type="button" class="e12-say" data-e12say="${E(ph[0])}">${T(l,ph[0])}</button><small>${E(ph[2]||"")}</small>`:""}</span></li>`}).join("");
  const next=U.findIndex((u,k)=>!dn.includes(k));
  sheet(`Postales de ${CITY[l]||""}`,`${dn.length?`<ul class="e12-pcs">${cards}</ul>`:(window.E31?E31.pcLocked(l,U):"")}${next>=0?`<p class="e12-mut">${dn.length?"La siguiente":"La primera"} llega al terminar «${E(U[next].t)}».</p>`:""}`,"e12-pcv")}

/* ---------- tutor: empieza por su día, con toques, sin hablar ---------- */
function tutor(){if(typeof tab==="undefined"||tab!=="tutor")return;if(typeof lesson!=="undefined"&&lesson)return;const v=document.getElementById("view");if(!v||v.querySelector(".e12-tut"))return;
  const l=LG(),ep=episode(l),pl=today(l),name=nm();const d=document.createElement("section");d.className="e12-tut";
  d.innerHTML=`<div class="e12-tuth"><span class="e12-skyw"><svg viewBox="0 0 120 48" preserveAspectRatio="xMidYMid slice"><rect width="120" height="64" fill="#CFE3F5"/>${SKY[l]||""}</svg></span><div><small>Hoy ${E(name)} escribe desde ${E(CITY[l]||"")}</small><button type="button" class="e12-say" data-e12say="${E(pl[1])}">${T(l,pl[1])}</button><small>${E(pl[3])}</small></div></div>${ep?`<button type="button" class="e12-btn" data-e12="ep">Ver su día · 25 s</button>`:""}`;
  v.prepend(d)}

/* ---------- toques ---------- */
window.addEventListener("click",e=>{const t=e.target;if(!t||!t.closest)return;
  const sy=t.closest("[data-e12say]");if(sy&&!t.closest(".e12-op")){e.preventDefault();e.stopPropagation();talk(sy.dataset.e12say);return}
  const a=t.closest("[data-e12]");if(a){e.preventDefault();e.stopPropagation();const k=a.dataset.e12;ui("select");
    if(k==="x")close();else if(k==="ep")openEp();else if(k==="shop")openShop();else if(k==="pc")openPc();
    else if(k==="replay"&&ov){const ep=episode(LG());if(ep)play(ov,ep,false)}return}
  const tb=t.closest("[data-e12tab]");if(tb){e.preventDefault();openShop(tb.dataset.e12tab);return}
  const bu=t.closest("[data-e12buy]");if(bu){e.preventDefault();buy(bu.dataset.e12buy);return}
  const us=t.closest("[data-e12use]");if(us){e.preventDefault();use(us.dataset.e12use);return}
  const op=t.closest(".e12-op");if(op){e.preventDefault();answer(op);return}
  if(ov&&t===ov){close();return}
  const ob=t.closest("[data-e12obj]");if(ob&&ob.closest(".h60-room")){const k=ob.dataset.e12obj;
    if(k==="lamp"){setTimeout(()=>touch(k),30);return}
    if(k.startsWith("shop:")||!/^(cup)$/.test(k)){e.preventDefault();e.stopPropagation()}setTimeout(()=>touch(k),30)}},true);
window.addEventListener("keydown",e=>{if(ov&&e.key==="Escape")close()});

if(typeof render==="function"){const _r=render;render=function(){const x=_r.apply(this,arguments);try{home();tutor()}catch(err){console.warn("e12",err)}setTimeout(()=>{try{tutor()}catch(_){window.__hc&&__hc(_)}},60);return x}}
if(typeof save==="function"){const _s=save;save=function(){try{earn()}catch(_){window.__hc&&__hc(_)}return _s.apply(this,arguments)}}
setInterval(()=>{try{home()}catch(_){window.__hc&&__hc(_)}},30000);
window.E12={IC,svg,SKY,CITY,money,coins,dress,chips,tutor,episode,coins,today,SHOP,OBJ,openEp,openShop,openPc,close,buy,use,home,st};
})();
