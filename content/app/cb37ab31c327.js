/* 12 personajes de Harf, todos con el mismo esqueleto (cabeza, cuerpo, brazos, patas, cola de 3 piezas) */
const MZ_SPECIES=(()=>{
const S=[
 {k:"gato",name:"Michi",word:"¡Miau!",col:{fur:"#F6A55C",furD:"#E07B39",furL:"#FFC285",cream:"#FFE6C9",inner:"#FFB7A8",out:"#5A3418",nose:"#E0566F"},ears:"cat",nose:"cat",whisk:1,tail:"cat",arms:"limb",feet:"paw",stripes:1,fluff:1,cheeks:1},
 {k:"zorro",name:"Canelo",word:"¡Yip!",col:{fur:"#EE7A36",furD:"#C95A1E",furL:"#FFA463",cream:"#FFF4EA",inner:"#FFE3D2",out:"#5A2A10",nose:"#2A1A12",tip:"#3A2A22"},ears:"fox",nose:"oval",whisk:1,tail:"fox",tj:[[136,230],[164,226],[184,202]],arms:"limb",feet:"paw",limbD:1,face:"fox",cheeks:1},
 {k:"panda",name:"Bambú",word:"¡Mmm!",col:{fur:"#FFFDF8",furD:"#E2DCD6",furL:"#FFFDF8",cream:"#FFFDF8",inner:"#2E2A2B",out:"#2E2A2B",nose:"#2E2A2B",dark:"#2E2A2B"},ears:"round",earDark:1,nose:"oval",tail:"stub",arms:"limb",feet:"paw",limbDark:1,face:"panda",eye:"patch"},
 {k:"buho",name:"Tecolín",word:"¡Uh-uh!",col:{fur:"#A87449",furD:"#8C5E3C",furL:"#C79A6E",cream:"#EBD5B8",inner:"#8C5E3C",out:"#4A2E18",nose:"#F2A33A"},ears:"owl",nose:"beak",tail:"feather",arms:"wing",feet:"bird",face:"owl",eye:"owl",bellyV:1},
 {k:"conejo",name:"Pelusa",word:"¡Hop!",col:{fur:"#F6F1F2",furD:"#DDD0D5",furL:"#FFFDF8",cream:"#FFFDF8",inner:"#FFB3C4",out:"#6B5560",nose:"#F27A97"},ears:"bunny",nose:"cat",whisk:1,tail:"cotton",arms:"limb",feet:"paw",teeth:1,cheeks:1},
 {k:"oso",name:"Tamal",word:"¡Grrr… de gusto!",col:{fur:"#A9774F",furD:"#87593A",furL:"#C79469",cream:"#EBCDA9",inner:"#EBCDA9",out:"#4A2E1C",nose:"#2A1A12"},ears:"round",nose:"oval",tail:"stub",arms:"limb",feet:"paw"},
 {k:"pinguino",name:"Pingo",word:"¡Cuá!",col:{fur:"#2F3D50",furD:"#1F2935",furL:"#46576E",cream:"#FFFDF8",inner:"#2F3D50",out:"#16202C",nose:"#F59A23"},ears:"none",nose:"beak",tail:"feather",arms:"flipper",feet:"bird",face:"penguin",bellyBig:1},
 {k:"rana",name:"Pepa",word:"¡Croac!",col:{fur:"#6CC24A",furD:"#4E9A33",furL:"#9BE07A",cream:"#DDF6C8",inner:"#6CC24A",out:"#2F5A1E",nose:"#2F5A1E"},ears:"frog",nose:"dots",tail:"none",arms:"limb",feet:"frog",head:{rx:60,ry:42,cy:106},eyeDy:-8,mouthDy:4},
 {k:"koala",name:"Kiki",word:"¡Ñam!",col:{fur:"#A3AAB7",furD:"#858C99",furL:"#C3C9D3",cream:"#EEF0F4",inner:"#F7E9EF",out:"#454A57",nose:"#3A3540"},ears:"koala",nose:"koala",tail:"stub",arms:"limb",feet:"paw",mouthDy:12},
 {k:"erizo",name:"Chispas",word:"¡Fff!",col:{fur:"#F2D3A8",furD:"#D9B37F",furL:"#FFE6C2",cream:"#FFF0D9",inner:"#C99A6E",out:"#4A2E18",nose:"#2A1A12",spine:"#7A5236",spineD:"#5E3D27"},ears:"hedge",nose:"ball",tail:"none",arms:"limb",feet:"paw",spines:1},
 {k:"ajolote",name:"Axo",word:"¡Glu glu!",col:{fur:"#FFB7C9",furD:"#F28AA8",furL:"#FFD6E1",cream:"#FFE6EC",inner:"#E0577F",out:"#8A3352",nose:"#8A3352"},ears:"gills",nose:"dots",tail:"axo",tj:[[136,234],[162,240],[186,238]],arms:"limb",feet:"paw",eye:"small",cheeks:1,head:{rx:58,ry:44,cy:102}},
 {k:"pollito",name:"Pío",word:"¡Pío pío!",col:{fur:"#FFD23F",furD:"#F2B705",furL:"#FFE88A",cream:"#FFF2BD",inner:"#FFD23F",out:"#8A5A00",nose:"#F28C28"},ears:"tuft",nose:"beak",tail:"feather",arms:"wing",feet:"bird",cheeks:1}
];
function O(c,w=2.4){return `stroke="${c.out}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`}
function limb(d,w,c,fill){return `<path d="${d}" stroke="${c.out}" stroke-width="${w+5}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${fill}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`}
function spikes(cx,cy,r1,r2,a0,a1,n){let p="";for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180,r=i%2?r2:r1;p+=(i?"L":"M")+(cx+Math.cos(a)*r).toFixed(1)+" "+(cy+Math.sin(a)*r).toFixed(1)}return p+"Z"}
function build(sp,collar){
  const c=sp.col,o=O(c),H=Object.assign({rx:54,ry:47,cy:100},sp.head||{});
  const limbFill=sp.limbDark?c.dark:sp.limbD?c.furD:c.fur;
  /* cola */
  let t1="",t2="",t3="";
  if(sp.tail==="cat"){t1=limb("M138 228L162 226",15,c,c.fur);t2=limb("M162 226L178 206",14,c,c.fur);t3=limb("M178 206L176 180",13,c,c.fur)+`<path d="M177 192L176 180" stroke="${c.furD}" stroke-width="13" stroke-linecap="round"/>`}
  else if(sp.tail==="fox"){t1=limb("M136 230L164 226",24,c,c.fur);t2=limb("M164 226L184 202",27,c,c.fur);t3=limb("M184 202L183 174",24,c,c.fur)+`<path d="M183.6 186L183 174" stroke="${c.cream}" stroke-width="24" stroke-linecap="round"/>`}
  else if(sp.tail==="stub"){t1=`<circle cx="146" cy="232" r="10" fill="${sp.limbDark?c.dark:c.fur}" ${o}/>`}
  else if(sp.tail==="cotton"){t1=`<path d="${spikes(148,230,13,10,0,360,20)}" fill="#FFFDF8" ${o}/>`}
  else if(sp.tail==="feather"){t1=`<path d="M136 232L160 226L156 236L164 238L150 244Z" fill="${c.furD}" ${o}/>`}
  else if(sp.tail==="axo"){t1=`<path d="M140 222q16-10 26 6l-4 6z" fill="${c.furL}" ${O(c,2)}/>`+limb("M136 234L162 240",18,c,c.fur);t2=`<path d="M160 230q14-10 26 4l-4 6z" fill="${c.furL}" ${O(c,2)}/>`+limb("M162 240L186 238",13,c,c.fur);t3=limb("M186 238L200 232",8,c,c.fur)}
  /* orejas */
  let eL="",eR="";
  if(sp.ears==="cat"){eL=`<path d="M66 78L71 32L103 58Z" fill="${c.fur}" ${o}/><path d="M73 67L76 44L93 59Z" fill="${c.inner}"/>`;eR=`<path d="M154 78L149 32L117 58Z" fill="${c.fur}" ${o}/><path d="M147 67L144 44L127 59Z" fill="${c.inner}"/>`}
  else if(sp.ears==="fox"){eL=`<path d="M62 82L64 22L106 56Z" fill="${c.fur}" ${o}/><path d="M71 70L71 38L95 58Z" fill="${c.inner}"/><path d="M63.4 44L64 22L80 35Z" fill="${c.tip}"/>`;eR=`<path d="M158 82L156 22L114 56Z" fill="${c.fur}" ${o}/><path d="M149 70L149 38L125 58Z" fill="${c.inner}"/><path d="M156.6 44L156 22L140 35Z" fill="${c.tip}"/>`}
  else if(sp.ears==="round"){const ef=sp.earDark?c.dark:c.fur;eL=`<circle cx="70" cy="64" r="17" fill="${ef}" ${o}/>${sp.earDark?"":`<circle cx="70" cy="64" r="8.5" fill="${c.inner}"/>`}`;eR=`<circle cx="150" cy="64" r="17" fill="${ef}" ${o}/>${sp.earDark?"":`<circle cx="150" cy="64" r="8.5" fill="${c.inner}"/>`}`}
  else if(sp.ears==="koala"){eL=`<path d="${spikes(62,72,26,23,0,360,26)}" fill="${c.fur}" ${o}/><circle cx="62" cy="72" r="14" fill="${c.inner}"/>`;eR=`<path d="${spikes(158,72,26,23,0,360,26)}" fill="${c.fur}" ${o}/><circle cx="158" cy="72" r="14" fill="${c.inner}"/>`}
  else if(sp.ears==="bunny"){eL=`<g transform="rotate(-12 88 60)"><ellipse cx="88" cy="28" rx="13" ry="34" fill="${c.fur}" ${o}/><ellipse cx="88" cy="31" rx="6.5" ry="25" fill="${c.inner}"/></g>`;eR=`<g transform="rotate(12 132 60)"><ellipse cx="132" cy="28" rx="13" ry="34" fill="${c.fur}" ${o}/><ellipse cx="132" cy="31" rx="6.5" ry="25" fill="${c.inner}"/></g>`}
  else if(sp.ears==="owl"){eL=`<path d="M64 76L58 38L92 60Z" fill="${c.furD}" ${o}/>`;eR=`<path d="M156 76L162 38L128 60Z" fill="${c.furD}" ${o}/>`}
  else if(sp.ears==="hedge"){eL=`<circle cx="74" cy="72" r="10" fill="${c.fur}" ${o}/><circle cx="74" cy="72" r="5" fill="${c.inner}"/>`;eR=`<circle cx="146" cy="72" r="10" fill="${c.fur}" ${o}/><circle cx="146" cy="72" r="5" fill="${c.inner}"/>`}
  else if(sp.ears==="gills"){const fr=(s)=>[[`M${110-s*48} 86q${-s*26}-16 ${-s*32}-5q${s*14} 7 ${s*32} 11Z`],[`M${110-s*52} 100q${-s*32}-4 ${-s*34} 7q${s*16} 2 ${s*34} 0Z`],[`M${110-s*48} 114q${-s*26} 7 ${-s*24} 17q${s*14}-6 ${s*26}-11Z`]].map(d=>`<path d="${d}" fill="${c.inner}" ${O(c,2.2)}/>`).join("");eL=fr(1);eR=fr(-1)}
  else if(sp.ears==="tuft"){eL=`<path d="M110 58q-10-20-2-26q6 10 2 26ZM110 58q2-22 12-24q-2 12-12 24ZM110 58q-14-14-20-10q8 4 20 10Z" fill="${c.furD}" ${o}/>`}
  else if(sp.ears==="frog"){eL=`<circle cx="86" cy="80" r="21" fill="${c.fur}" ${o}/>`;eR=`<circle cx="134" cy="80" r="21" fill="${c.fur}" ${o}/>`}
  /* cara */
  let back="",face="",muzzle=`<ellipse cx="110" cy="${H.cy+19}" rx="22" ry="15.5" fill="${c.cream}"/>`;
  if(sp.spines){back=`<path d="${spikes(110,H.cy-4,H.rx+20,H.rx+4,160,380,26)}" fill="${c.spine}" ${o}/><path d="${spikes(110,H.cy-4,H.rx+10,H.rx-2,175,365,22)}" fill="${c.spineD}"/>`}
  if(sp.face==="fox"){face=`<path d="M58 106Q74 130 110 134Q146 130 162 106Q154 142 110 148Q66 142 58 106Z" fill="${c.cream}"/>`;muzzle=`<ellipse cx="110" cy="${H.cy+20}" rx="20" ry="14" fill="${c.cream}"/>`}
  if(sp.face==="panda"){face=`<ellipse cx="88" cy="101" rx="15" ry="19" transform="rotate(24 88 101)" fill="${c.dark}"/><ellipse cx="132" cy="101" rx="15" ry="19" transform="rotate(-24 132 101)" fill="${c.dark}"/>`}
  if(sp.face==="owl"){face=`<circle cx="88" cy="99" r="21" fill="#FFF3E2" ${O(c,1.8)}/><circle cx="132" cy="99" r="21" fill="#FFF3E2" ${O(c,1.8)}/>`;muzzle=""}
  if(sp.face==="penguin"){face=`<path d="M110 76C92 60 64 70 66 98C68 124 90 140 110 142C130 140 152 124 154 98C156 70 128 60 110 76Z" fill="${c.cream}"/>`;muzzle=""}
  if(sp.nose==="beak"&&!sp.face)muzzle="";
  if(sp.k==="pollito")muzzle="";
  /* nariz */
  let nose="";const ny=H.cy+12;
  if(sp.nose==="cat")nose=`<path d="M105.5 ${ny-.5}h9l-4.5 5z" fill="${c.nose}" stroke="${c.out}" stroke-width="1.3" stroke-linejoin="round"/>`;
  if(sp.nose==="oval")nose=`<ellipse cx="110" cy="${ny+1}" rx="7.5" ry="5.2" fill="${c.nose}"/><ellipse cx="108" cy="${ny-.6}" rx="2.4" ry="1.4" fill="#FFFDF8" opacity=".6"/>`;
  if(sp.nose==="koala")nose=`<ellipse cx="110" cy="${ny+2}" rx="11" ry="14" fill="${c.nose}"/><ellipse cx="106.5" cy="${ny-4}" rx="3" ry="4" fill="#FFFDF8" opacity=".35"/>`;
  if(sp.nose==="ball")nose=`<circle cx="110" cy="${ny}" r="5.5" fill="${c.nose}"/><circle cx="108.4" cy="${ny-1.6}" r="1.6" fill="#FFFDF8" opacity=".6"/>`;
  if(sp.nose==="dots")nose=`<circle cx="105" cy="${ny}" r="1.6" fill="${c.nose}"/><circle cx="115" cy="${ny}" r="1.6" fill="${c.nose}"/>`;
  /* boca: pico o boca */
  const my=H.cy+19+(sp.mouthDy||0);let mouth;
  if(sp.nose==="beak"){const b=c.nose;mouth=`<path class="mz-m-smile" d="M99 ${my-9}L121 ${my-9}L110 ${my+4}Z" fill="${b}" ${O(c,2)}/>
    <g class="mz-m-open" opacity="0"><path d="M100 ${my-4}L120 ${my-4}L110 ${my+7}Z" fill="${c.out}"/><path d="M99 ${my-11}L121 ${my-11}L110 ${my-2}Z" fill="${b}" ${O(c,2)}/><path d="M102 ${my+1}L118 ${my+1}L110 ${my+9}Z" fill="${b}" ${O(c,2)}/></g>
    <g class="mz-m-big" opacity="0"><path d="M99 ${my-2}L121 ${my-2}L110 ${my+11}Z" fill="${c.out}"/><path d="M98 ${my-13}L122 ${my-13}L110 ${my-3}Z" fill="${b}" ${O(c,2)}/><path d="M101 ${my+4}L119 ${my+4}L110 ${my+13}Z" fill="${b}" ${O(c,2)}/></g>
    <path class="mz-m-sad" d="M100 ${my-7}L120 ${my-7}L110 ${my+4}Z" fill="${b}" ${O(c,2)} opacity="0"/>
    <g class="mz-m-o" opacity="0"><path d="M100 ${my-10}L120 ${my-10}L110 ${my-1}Z" fill="${b}" ${O(c,2)}/><path d="M104 ${my+1}L116 ${my+1}L110 ${my+7}Z" fill="${b}" ${O(c,2)}/></g>
    <path class="mz-m-flat" d="M99 ${my-9}L121 ${my-9}L110 ${my+3}Z" fill="${b}" ${O(c,2)} opacity="0"/>`}
  else{const w=sp.nose==="dots"?1.5:1,x0=110-9.5*w;
    mouth=`<path class="mz-m-smile" d="M${x0} ${my}q${4.8*w} 5.5 ${9.5*w} 0q${4.8*w} 5.5 ${9.5*w} 0" fill="none" stroke="${c.out}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    ${sp.teeth?`<path class="mz-teeth" d="M106 ${my+2.5}h8v4.5h-8z" fill="#FFFDF8" ${O(c,1.3)}/>`:""}
    <g class="mz-m-open" opacity="0"><path d="M102 ${my-.5}q8 12 16 0z" fill="#7A2433" stroke="${c.out}" stroke-width="2" stroke-linejoin="round"/><path d="M105.5 ${my+4.5}q4.5 3.6 9 0" fill="#F28B9A"/></g>
    <g class="mz-m-big" opacity="0"><path d="M97.5 ${my-1.5}q12.5 19 25 0z" fill="#7A2433" stroke="${c.out}" stroke-width="2.1" stroke-linejoin="round"/><path d="M102 ${my+7}q8 6 16 0" fill="#F28B9A"/>${sp.k==="gato"||sp.k==="zorro"?`<path d="M101 ${my-1}l2 4.4l2-4.2zM115 ${my-1}l2 4.2l2-4.4z" fill="#FFFDF8"/>`:""}</g>
    <path class="mz-m-sad" d="M101.5 ${my+7}q8.5-8 17 0" fill="none" stroke="${c.out}" stroke-width="2.4" stroke-linecap="round" opacity="0"/>
    <ellipse class="mz-m-o" cx="110" cy="${my+3}" rx="4.4" ry="5.4" fill="#7A2433" stroke="${c.out}" stroke-width="1.6" opacity="0"/>
    <path class="mz-m-flat" d="M103 ${my+2}h14" stroke="${c.out}" stroke-width="2.4" stroke-linecap="round" opacity="0"/>`}
  /* ojos */
  const ey=99,ed=sp.eyeDy||0,arc=sp.eye==="patch"?"#FFFDF8":c.out==="#2E2A2B"?"#2A1A12":"#2A1A12";
  let eyeL,eyeR;
  if(sp.eye==="patch"){const e=(x)=>`<circle cx="${x}" cy="${ey}" r="7.6" fill="#FFFDF8"/><circle cx="${x+1}" cy="${ey+1}" r="4.8" fill="#1A1416"/><circle cx="${x-1.2}" cy="${ey-1.6}" r="1.9" fill="#FFFDF8"/>`;eyeL=e(88);eyeR=e(132)}
  else if(sp.eye==="owl"){const e=(x)=>`<circle cx="${x}" cy="${ey}" r="12.5" fill="#F7C948" ${O(c,1.8)}/><circle cx="${x}" cy="${ey+1}" r="7.5" fill="#1A1210"/><circle cx="${x-3}" cy="${ey-3}" r="2.8" fill="#FFFDF8"/><circle cx="${x+3}" cy="${ey+4}" r="1.2" fill="#FFFDF8"/>`;eyeL=e(88);eyeR=e(132)}
  else if(sp.eye==="small"){const e=(x)=>`<ellipse cx="${x}" cy="${ey}" rx="6.5" ry="7.5" fill="#2A1A12"/><circle cx="${x-2.2}" cy="${ey-2.6}" r="2.5" fill="#FFFDF8"/>`;eyeL=e(86);eyeR=e(134)}
  else{const e=(x)=>`<ellipse cx="${x}" cy="${ey}" rx="9.5" ry="11.5" fill="#2A1A12"/><circle cx="${x-3.4}" cy="${ey-4.4}" r="3.8" fill="#FFFDF8"/><circle cx="${x+3.4}" cy="${ey+5}" r="1.7" fill="#FFFDF8"/>`;eyeL=e(88);eyeR=e(132)}
  const big=sp.eye==="owl"?3:0;
  /* cuerpo */
  let belly=sp.bellyBig?`<path d="M80 206C80 178 94 158 110 158C126 158 140 178 140 206C140 228 127 238 110 238C93 238 80 228 80 206Z" fill="${c.cream}"/>`
    :`<path d="M91 211C91 187 99 172 110 172C121 172 129 187 129 211C129 227 121 235 110 235C99 235 91 227 91 211Z" fill="${c.cream}"/>`;
  if(sp.bellyV)belly+=`<path d="M100 190l4 4l4-4M112 190l4 4l4-4M106 204l4 4l4-4M100 216l4 4l4-4M112 216l4 4l4-4" stroke="${c.furD}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const fluff=sp.fluff?`<path d="M93 178L100 168L104 176L110 165L116 176L120 168L127 178Z" fill="${c.cream}"/>`:"";
  const stripes=sp.stripes?`<path d="M74 186q7 2 10-3M146 186q-7 2-10-3M73 204q7 2 10-3M147 204q-7 2-10-3" stroke="${c.furD}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`:"";
  const bodySpines=sp.spines?`<path d="${spikes(110,200,58,44,150,390,22)}" fill="${c.spine}" ${o}/>`:"";
  const bodyFill=sp.limbDark?c.fur:c.fur;
  /* brazos */
  let aL,aR;
  if(sp.arms==="wing"){aL=`<path d="M84 166C62 174 58 200 64 224C72 216 80 206 84 194Z" fill="${c.furD}" ${o}/><path d="M70 196l6-6M68 208l8-6" stroke="${c.out}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>`;aR=`<path d="M136 166C158 174 162 200 156 224C148 216 140 206 136 194Z" fill="${c.furD}" ${o}/><path d="M150 196l-6-6M152 208l-8-6" stroke="${c.out}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>`}
  else if(sp.arms==="flipper"){aL=`<path d="M84 168C64 180 58 204 60 226C72 216 82 198 88 182Z" fill="${c.fur}" ${o}/>`;aR=`<path d="M136 168C156 180 162 204 160 226C148 216 138 198 132 182Z" fill="${c.fur}" ${o}/>`}
  else{const pf=sp.limbDark?c.dark:c.cream;aL=limb("M82 172Q66 194 70 213",15,c,limbFill)+`<circle cx="70" cy="216" r="10.5" fill="${sp.limbDark?c.dark:sp.limbD?c.furD:c.cream}" ${o}/>`;aR=limb("M138 172Q154 194 150 213",15,c,limbFill)+`<circle cx="150" cy="216" r="10.5" fill="${sp.limbDark?c.dark:sp.limbD?c.furD:c.cream}" ${o}/>`}
  /* patas */
  let lL,lR;
  if(sp.feet==="bird"){const f=(x)=>`<rect x="${x-3}" y="230" width="6" height="22" rx="3" fill="${c.nose}" ${O(c,2)}/><path d="M${x-12} 258L${x} 250L${x+12} 258M${x} 250V260" stroke="${c.out}" stroke-width="7.5" stroke-linecap="round" fill="none"/><path d="M${x-12} 258L${x} 250L${x+12} 258M${x} 250V260" stroke="${c.nose}" stroke-width="4" stroke-linecap="round" fill="none"/>`;lL=f(92);lR=f(128)}
  else if(sp.feet==="frog"){const f=(x)=>`<rect x="${x-9}" y="220" width="18" height="30" rx="9" fill="${c.fur}" ${o}/><ellipse cx="${x}" cy="254" rx="19" ry="8" fill="${c.furL}" ${o}/><circle cx="${x-14}" cy="254" r="3.4" fill="${c.furL}" ${O(c,1.6)}/><circle cx="${x}" cy="258" r="3.4" fill="${c.furL}" ${O(c,1.6)}/><circle cx="${x+14}" cy="254" r="3.4" fill="${c.furL}" ${O(c,1.6)}/>`;lL=f(91);lR=f(129)}
  else{const lf=sp.limbDark?c.dark:sp.limbD?c.furD:c.fur,ff=sp.limbDark?c.dark:sp.limbD?c.furD:c.cream;const f=(x)=>`<rect x="${x-9.5}" y="220" width="19" height="34" rx="9.5" fill="${lf}" ${o}/><ellipse cx="${x}" cy="254" rx="16" ry="9" fill="${ff}" ${o}/><path d="M${x-6} 256v3M${x} 257v3M${x+6} 256v3" stroke="${sp.limbDark?"#FFFDF8":c.out}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>`;lL=f(91);lR=f(129)}
  const shadeBody=`<path d="M76 202C76 178 86 160 99 153C90 168 86 186 88 210C90 228 97 236 105 240C88 238 76 226 76 202Z" fill="${c.furD}" opacity=".32"/>`;
  const cheeks=sp.cheeks||sp.face==="fox"?`<path d="M${110-H.rx+10} ${H.cy+8}L${110-H.rx-10} ${H.cy+13}L${110-H.rx+7} ${H.cy+20}L${110-H.rx-6} ${H.cy+29}L${110-H.rx+19} ${H.cy+27}Z" fill="${sp.face==="fox"?c.cream:c.fur}" ${o}/><path d="M${110+H.rx-10} ${H.cy+8}L${110+H.rx+10} ${H.cy+13}L${110+H.rx-7} ${H.cy+20}L${110+H.rx+6} ${H.cy+29}L${110+H.rx-19} ${H.cy+27}Z" fill="${sp.face==="fox"?c.cream:c.fur}" ${o}/>`:"";
  const forehead=sp.k==="gato"?`<path d="M99 57q11 9 22 0M103 66q7 5 14 0" stroke="${c.furD}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`:sp.k==="buho"?`<path d="M96 68l14 10l14-10" stroke="${c.furD}" stroke-width="3" fill="none" stroke-linecap="round"/>`:"";
  const whisk=sp.whisk?`<g class="mz-whisk" stroke="${c.out}" stroke-width="1.4" stroke-linecap="round" opacity=".6"><path d="M77 ${H.cy+13}h-21M77 ${H.cy+18.5}l-19 5M143 ${H.cy+13}h21M143 ${H.cy+18.5}l19 5"/></g>`:`<g class="mz-whisk"></g>`;
  return `<svg class="mz" viewBox="0 0 220 280" aria-hidden="true" overflow="visible">
  <ellipse class="mz-shadow" cx="110" cy="263" rx="50" ry="8" fill="rgba(40,20,0,.14)"/>
  <g class="mz-all">
   <g class="mz-t1">${t1}<g class="mz-t2">${t2}<g class="mz-t3">${t3}</g></g></g>
   <g class="mz-legL">${lL}</g><g class="mz-legR">${lR}</g>
   <g class="mz-body">${bodySpines}
     <path d="M70 205C70 168 88 146 110 146C132 146 150 168 150 205C150 230 132 243 110 243C88 243 70 230 70 205Z" fill="${bodyFill}" ${o}/>
     ${shadeBody}${belly}${fluff}${stripes}</g>
   <g class="mz-armL">${aL}</g>
   <g class="mz-collar"><path d="M80 148q30 13 60 0" stroke="${c.out}" stroke-width="11" fill="none" stroke-linecap="round"/><path class="mz-collarc" d="M80 148q30 13 60 0" stroke="${collar}" stroke-width="7" fill="none" stroke-linecap="round"/>
     <g class="mz-bell"><circle cx="110" cy="161" r="7" fill="#F2B705" ${O({out:"#5A3418"})}/><path d="M106 162h8" stroke="#5A3418" stroke-width="1.6"/><circle cx="110" cy="165" r="1.4" fill="#5A3418"/></g></g>
   <g class="mz-head">${back}
     <g class="mz-earL">${eL}</g><g class="mz-earR">${eR}</g>
     ${cheeks}
     <ellipse cx="110" cy="${H.cy}" rx="${H.rx}" ry="${H.ry}" fill="${c.fur}" ${o}/>
     <ellipse cx="96" cy="${H.cy-26}" rx="26" ry="12" fill="${c.furL}" opacity=".45"/>
     ${forehead}${face}${muzzle}
     <g class="mz-blush" fill="#FF8FA3" opacity=".5"><ellipse cx="${110-H.rx+19}" cy="${H.cy+14}" rx="8.5" ry="5"/><ellipse cx="${110+H.rx-19}" cy="${H.cy+14}" rx="8.5" ry="5"/></g>
     <g transform="translate(0 ${ed})">
     <g class="mz-brows" stroke="${sp.eye==="patch"?"#2E2A2B":c.out}" stroke-width="2.8" stroke-linecap="round" fill="none" opacity=".9"><path class="mz-browL" d="M${80-big} ${81-big*2}l15-3"/><path class="mz-browR" d="M${140+big} ${81-big*2}l-15-3"/></g>
     <g class="mz-eyes ceye">
       <g class="mz-eyesO"><g class="mz-eyeL">${eyeL}</g><g class="mz-eyeR">${eyeR}</g></g>
       <path class="mz-eyesHappy" d="M78 102q10-13 20 0M122 102q10-13 20 0" stroke="${arc}" stroke-width="3.6" fill="none" stroke-linecap="round" opacity="0"/>
       <path class="mz-eyesShut" d="M78 99q10 8 20 0M122 99q10 8 20 0" stroke="${arc}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity="0"/>
       <g class="mz-eyesX" opacity="0" stroke="${arc}" stroke-width="3.2" stroke-linecap="round"><path d="M82 93l12 12M94 93l-12 12M126 93l12 12M138 93l-12 12"/></g>
     </g></g>
     ${nose}
     <g class="mz-mouth">${mouth}</g>
     ${whisk}
     <path class="mz-sweat" d="M163 62c3 4.6 5 7.6 5 10.2a5 5 0 0 1-10 0c0-2.6 2-5.6 5-10.2z" fill="#8FD2F7" stroke="#3D8FC4" stroke-width="1.4" opacity="0"/>
     <g class="mz-anger" opacity="0" stroke="#D93A2F" stroke-width="2.6" stroke-linecap="round"><path d="M152 52q4 4 0 8M160 50q-4 4 0 8"/></g>
   </g>
   <g class="mz-armR">${aR}</g>
  </g>
  <g class="mz-fx"></g>
  </svg>`;
}
return {list:S,build};
})();

/* Mascota animada de Harf (12 animales). Requiere GSAP y MZ_SPECIES. */
(function(){
const NS="http://www.w3.org/2000/svg";gsap.defaults({overwrite:"auto"});
const C={fur:"#F6A55C",furD:"#E07B39",furL:"#FFC285",cream:"#FFE6C9",ink:"#2A1A12",out:"#5A3418",pink:"#FFB7A8",nose:"#E0566F",mouth:"#7A2433",tongue:"#F28B9A",blush:"#FF8FA3"};
const O=`stroke="${C.out}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
function limb(d,w){return `<path d="${d}" stroke="${C.out}" stroke-width="${w+5}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${C.fur}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`}
const rnd=(a,b)=>a+Math.random()*(b-a);
class Mascot{
  constructor(host,opt={}){
    this.host=host;this.opt=opt;host.classList.add("mzhost");
    this.sp=MZ_SPECIES.list[((opt.species|0)%4+4)%4];
    host.innerHTML=`<div class="mzwrap">${MZ_SPECIES.build(this.sp,opt.collar||"#1E3FA6")}</div><div class="mzbub" role="status" aria-live="polite"><div class="mzname">${opt.name||this.sp.name}</div><div class="mzbt"></div><span class="mznext">toca ›</span></div>`;
    const q=s=>host.querySelector(s);
    this.$={wrap:q(".mzwrap"),all:q(".mz-all"),head:q(".mz-head"),body:q(".mz-body"),armL:q(".mz-armL"),armR:q(".mz-armR"),legL:q(".mz-legL"),legR:q(".mz-legR"),
      t1:q(".mz-t1"),t2:q(".mz-t2"),t3:q(".mz-t3"),earL:q(".mz-earL"),earR:q(".mz-earR"),eyesO:q(".mz-eyesO"),eyeL:q(".mz-eyeL"),eyeR:q(".mz-eyeR"),
      happy:q(".mz-eyesHappy"),shut:q(".mz-eyesShut"),ex:q(".mz-eyesX"),browL:q(".mz-browL"),browR:q(".mz-browR"),sweat:q(".mz-sweat"),anger:q(".mz-anger"),blush:q(".mz-blush"),
      bell:q(".mz-bell"),collar:q(".mz-collar"),fx:q(".mz-fx"),shadow:q(".mz-shadow"),bub:q(".mzbub"),bt:q(".mzbt"),svg:q("svg"),whisk:q(".mz-whisk")};
    this.mouths={smile:q(".mz-m-smile"),open:q(".mz-m-open"),big:q(".mz-m-big"),sad:q(".mz-m-sad"),o:q(".mz-m-o"),flat:q(".mz-m-flat")};
    const $=this.$;
    gsap.set($.armL,{svgOrigin:"82 172"});gsap.set($.armR,{svgOrigin:"138 172"});gsap.set($.head,{svgOrigin:"110 150"});
    const tj=this.sp.tj||[[138,228],[162,226],[178,206]];gsap.set($.t1,{svgOrigin:tj[0].join(" ")});gsap.set($.t2,{svgOrigin:tj[1].join(" ")});gsap.set($.t3,{svgOrigin:tj[2].join(" ")});
    gsap.set($.body,{svgOrigin:"110 243"});gsap.set($.all,{svgOrigin:"110 258"});gsap.set($.collar,{svgOrigin:"110 150"});gsap.set($.bell,{svgOrigin:"110 154"});
    gsap.set($.earL,{svgOrigin:"80 70"});gsap.set($.earR,{svgOrigin:"140 70"});gsap.set([$.browL,$.browR],{transformOrigin:"50% 50%"});
    gsap.set($.legL,{svgOrigin:"91 222"});gsap.set($.legR,{svgOrigin:"129 222"});
    this.q=[];this.state="idle";this.look={x:0,y:0};
    $.bub.addEventListener("click",e=>{e.stopPropagation();this._advance()});
    this._bindPointer();
    this._tail();this._idle();this._blinkLoop();this._fidgetLoop();
  }
  sfx(n){this.opt.sfx&&this.opt.sfx(n)}
  hap(p){this.opt.hap&&this.opt.hap(p)}
  mouth(n){Object.entries(this.mouths).forEach(([k,el])=>gsap.set(el,{opacity:k===n?1:0}))}
  eyes(n){const $=this.$;gsap.set($.eyesO,{opacity:n==="open"?1:0});gsap.set($.happy,{opacity:n==="happy"?1:0});gsap.set($.shut,{opacity:n==="shut"?1:0});gsap.set($.ex,{opacity:n==="x"?1:0})}
  brows(n){const $=this.$;const M={normal:[0,0,0],sad:[-16,16,-1.5],up:[0,0,-4],angry:[16,-16,1.5],think:[-12,4,-2.5]}[n]||[0,0,0];
    gsap.to($.browL,{rotation:M[0],y:M[2],duration:.25});gsap.to($.browR,{rotation:M[1],y:M[2],duration:.25})}
  /* cola de 3 segmentos: ondula sola */
  _tail(amp=1,speed=1){const $=this.$;if(this.tlTail)this.tlTail.kill();
    this.tlTail=gsap.timeline({repeat:-1,yoyo:true,defaults:{ease:"sine.inOut",duration:1.1/speed}});
    this.tlTail.fromTo($.t1,{rotation:-6*amp},{rotation:8*amp},0).fromTo($.t2,{rotation:-10*amp},{rotation:14*amp},.18/speed).fromTo($.t3,{rotation:-16*amp},{rotation:22*amp},.34/speed)}
  _jingle(){gsap.fromTo(this.$.bell,{rotation:-22},{rotation:0,duration:.7,ease:"elastic.out(1.2,.3)"})}
  _killMoves(){const $=this.$;if(this.tlIdle)this.tlIdle.kill();if(this.tlLoop){this.tlLoop.kill();this.tlLoop=null}if(this.tlAct){this.tlAct.kill();this.tlAct=null}
    gsap.killTweensOf([$.all,$.head,$.armL,$.armR,$.body,$.legL,$.legR,$.earL,$.earR,$.sweat]);gsap.set([$.sweat,$.anger],{opacity:0,y:0});if(this.state==="pet")this.sfx("purrStop")}
  _reset(d=.3){const $=this.$;gsap.to([$.all,$.head,$.armL,$.armR,$.body,$.legL,$.legR,$.earL,$.earR],{x:0,y:0,rotation:0,scaleX:1,scaleY:1,duration:d,ease:"power2.out"});gsap.to($.shadow,{attr:{rx:50},opacity:1,duration:d})}
  _idle(){
    const $=this.$;this.state="idle";this._reset(.4);this.mouth("smile");this.eyes("open");this.brows("normal");this._tail(1,1);
    this.tlIdle=gsap.timeline({repeat:-1,delay:.4,defaults:{ease:"sine.inOut",duration:1.5}});
    this.tlIdle.to($.body,{scaleY:1.03,scaleX:.985,yoyo:true,repeat:1},0).to($.head,{y:-2.2,yoyo:true,repeat:1},0)
      .to($.armL,{rotation:4,yoyo:true,repeat:1},0).to($.armR,{rotation:-4,yoyo:true,repeat:1},0);
  }
  _blinkLoop(){const go=()=>{if(this.dead)return;if(this.state!=="sleep"&&this.state!=="pet"&&this.$.eyesO.style.opacity!=="0"){const t=[this.$.eyeL,this.$.eyeR];gsap.fromTo(t,{scaleY:1,transformOrigin:"50% 50%"},{scaleY:.06,duration:.06,yoyo:true,repeat:Math.random()<.2?3:1,ease:"power1.in"})}this._bt=setTimeout(go,rnd(2200,5200))};this._bt=setTimeout(go,1600)}
  /* mira hacia el dedo o el mouse */
  _bindPointer(){
    const $=this.$;let petT=null,lastX=0,moved=0,down=false;
    const toLocal=e=>{const r=$.svg.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*220,y:(e.clientY-r.top)/r.height*280,r}};
    this._pm=e=>{
      if(this.state==="sleep")return;const p=toLocal(e);const dx=Math.max(-1,Math.min(1,(p.x-110)/160)),dy=Math.max(-1,Math.min(1,(p.y-100)/180));
      gsap.to([$.eyeL,$.eyeR],{x:dx*4,y:dy*3,duration:.25});
      if(this.state==="idle")gsap.to($.head,{rotation:dx*5,duration:.6});
      if(down&&p.y<150&&p.y>20&&Math.abs(p.x-110)<70){moved+=Math.abs(e.clientX-lastX);lastX=e.clientX;if(moved>60&&this.state!=="pet")this.petStart()}
    };window.addEventListener("pointermove",this._pm,{passive:true});
    $.wrap.addEventListener("pointerdown",e=>{down=true;moved=0;lastX=e.clientX});
    this._pu=()=>{down=false;if(this.state==="pet"){clearTimeout(petT);petT=setTimeout(()=>this.petStop(),500)}};window.addEventListener("pointerup",this._pu);
    $.wrap.addEventListener("click",e=>{if(moved>60)return;const p=toLocal(e);
      if(this.state==="sleep"){this.wake();this.opt.onWake&&setTimeout(()=>this.opt.onWake(this),800);return}
      if(this.talking)return;
      if(p.y<150)this.poke();else if(this.opt.onTap)this.opt.onTap(this)});
  }
  _fidgetLoop(){const go=()=>{if(this.dead)return;if(this.state==="idle"&&!this.talking){const f=["lookAround","earFlick","groom","stretch","tailFlick","earFlick"][Math.floor(Math.random()*6)];this[f]()}this._ft=setTimeout(go,rnd(5000,9000))};this._ft=setTimeout(go,6000)}
  /* ---- efectos ---- */
  _fx(type,n=8,ox=110,oy=110){
    const g=this.$.fx;
    for(let i=0;i<n;i++){
      let el;
      if(type==="star"){el=document.createElementNS(NS,"path");el.setAttribute("d","M0-8L2.3-2.4L8.2-2.4L3.5 1.2L5.2 7.4L0 3.9L-5.2 7.4L-3.5 1.2L-8.2-2.4L-2.3-2.4Z");el.setAttribute("fill",["#F2B705","#FFD54A","#FF9A2E"][i%3]);el.setAttribute("stroke","#B07800");el.setAttribute("stroke-width","1")}
      else if(type==="heart"){el=document.createElementNS(NS,"path");el.setAttribute("d","M0 6C-7 0-8-5-4.5-7.2C-2-8.6 0-7 0-4.6C0-7 2-8.6 4.5-7.2C8-5 7 0 0 6Z");el.setAttribute("fill","#FF5E8A");el.setAttribute("stroke","#C2335E");el.setAttribute("stroke-width","1")}
      else if(type==="conf"){el=document.createElementNS(NS,"rect");el.setAttribute("width","7");el.setAttribute("height","10");el.setAttribute("x","-3.5");el.setAttribute("y","-5");el.setAttribute("rx","1.6");el.setAttribute("fill",["#E0157A","#1E3FA6","#F2B705","#0B7480","#B3261E","#6B2DB3"][i%6])}
      else if(type==="puff"){el=document.createElementNS(NS,"circle");el.setAttribute("r","7");el.setAttribute("fill","#E6E1F0")}
      else if(type==="note"){el=document.createElementNS(NS,"text");el.textContent=i%2?"♪":"♫";el.setAttribute("font-size","22");el.setAttribute("fill",["#1E3FA6","#E0157A","#0B7480"][i%3])}
      else{el=document.createElementNS(NS,"text");el.textContent=type==="q"?"?":type==="ex"?"!":"z";el.setAttribute("font-size",type==="z"?"20":"28");el.setAttribute("font-weight","900");el.setAttribute("fill",type==="q"?"#1E3FA6":type==="ex"?"#D93A2F":"#6B779C");el.setAttribute("stroke","#FFFDF8");el.setAttribute("stroke-width","1.2");el.setAttribute("paint-order","stroke");el.setAttribute("font-family","HJakarta,system-ui,sans-serif");el.setAttribute("text-anchor","middle")}
      g.appendChild(el);
      if(type==="star"||type==="heart"){const a=-Math.PI/2+(Math.random()-.5)*2.8,d=rnd(60,115);
        gsap.fromTo(el,{x:ox,y:oy,scale:.2,opacity:1,rotation:0},{x:ox+Math.cos(a)*d,y:oy+Math.sin(a)*d,scale:rnd(.9,1.6),rotation:rnd(-180,180),duration:rnd(.7,1.1),ease:"power3.out",onComplete:()=>gsap.to(el,{opacity:0,y:"+=14",duration:.3,onComplete:()=>el.remove()})})}
      else if(type==="conf"){gsap.fromTo(el,{x:ox+rnd(-20,20),y:70,rotation:0,opacity:1},{x:ox+rnd(-150,150),y:rnd(-110,-40),rotation:rnd(-360,360),duration:.6,ease:"power2.out",onComplete:()=>gsap.to(el,{y:300,x:"+="+rnd(-40,40),rotation:"+=600",opacity:0,duration:rnd(1.5,2.6),ease:"power1.in",onComplete:()=>el.remove()})})}
      else if(type==="puff"){const s=i%2?1:-1;gsap.fromTo(el,{x:110+s*30,y:256,scale:.4,opacity:.9},{x:110+s*rnd(55,80),y:rnd(240,250),scale:rnd(1,1.8),opacity:0,duration:.55,ease:"power2.out",onComplete:()=>el.remove()})}
      else if(type==="note"){gsap.fromTo(el,{x:ox+rnd(-50,50),y:120,opacity:0},{y:rnd(-10,30),x:"+="+rnd(-20,20),opacity:1,duration:1.2,delay:i*.25,ease:"power1.out",onComplete:()=>gsap.to(el,{opacity:0,duration:.3,onComplete:()=>el.remove()})})}
      else if(type==="ex"){gsap.fromTo(el,{x:162,y:52,scale:0},{scale:1.2,duration:.25,ease:"back.out(3)",onComplete:()=>gsap.to(el,{opacity:0,delay:.5,duration:.25,onComplete:()=>el.remove()})})}
      else{gsap.fromTo(el,{x:150+i*14,y:52-i*6,opacity:0,scale:.5},{x:160+i*20,y:14-i*18,opacity:1,scale:1,duration:.9,delay:i*.45,ease:"power1.out",onComplete:()=>gsap.to(el,{opacity:0,y:"-=14",duration:.5,onComplete:()=>el.remove()})})}
    }
  }
  /* ---- gestos espontáneos ---- */
  lookAround(){const $=this.$;const tl=gsap.timeline();tl.to([$.eyeL,$.eyeR],{x:-4,duration:.25}).to($.head,{rotation:-7,duration:.4},"<").to({}, {duration:.6}).to([$.eyeL,$.eyeR],{x:4,duration:.25}).to($.head,{rotation:7,duration:.5},"<").to({}, {duration:.6}).to([$.eyeL,$.eyeR],{x:0,duration:.25}).to($.head,{rotation:0,duration:.4},"<")}
  earFlick(){const e=Math.random()<.5?this.$.earL:this.$.earR;gsap.timeline().to(e,{rotation:e===this.$.earL?-18:18,duration:.07}).to(e,{rotation:0,duration:.4,ease:"elastic.out(1,.35)"})}
  tailFlick(){this._tail(2.2,2.2);setTimeout(()=>this.state==="idle"&&this._tail(1,1),1600)}
  groom(){const $=this.$;if(this.state!=="idle")return;this.state="groom";this.tlIdle&&this.tlIdle.pause();
    const tl=gsap.timeline({onComplete:()=>{this.state="idle";this.mouth("smile");this.eyes("open");this.tlIdle&&this.tlIdle.resume()}});
    tl.to($.armL,{rotation:58,duration:.35,ease:"power2.out"}).to($.head,{rotation:8,duration:.3},"<").add(()=>{this.eyes("happy");this.mouth("open")})
      .to($.armL,{rotation:66,duration:.14,yoyo:true,repeat:5}).to($.head,{rotation:12,duration:.14,yoyo:true,repeat:5},"<")
      .to($.armL,{rotation:0,duration:.35}).to($.head,{rotation:0,duration:.35},"<")}
  stretch(){const $=this.$;if(this.state!=="idle")return;this.state="stretch";this.tlIdle&&this.tlIdle.pause();
    const tl=gsap.timeline({onComplete:()=>{this.state="idle";this.mouth("smile");this.eyes("open");this.tlIdle&&this.tlIdle.resume()}});
    tl.add(()=>{this.eyes("shut");this.mouth("big")}).to($.armL,{rotation:165,duration:.5,ease:"power2.out"}).to($.armR,{rotation:-165,duration:.5,ease:"power2.out"},"<")
      .to($.all,{scaleY:1.08,scaleX:.95,duration:.5},"<").to($.head,{y:-6,duration:.5},"<").to({}, {duration:.5})
      .to([$.armL,$.armR],{rotation:0,duration:.4,ease:"power2.inOut"}).to($.all,{scaleY:1,scaleX:1,duration:.4},"<").to($.head,{y:0,duration:.4},"<").add(()=>{this.mouth("smile")})}
  /* ---- reacciones ---- */
  poke(){const $=this.$;this._killMoves();this.state="poke";this.eyes("x");this.mouth("o");this.sfx("meow");this.hap(10);this._jingle();
    this.tlAct=gsap.timeline({onComplete:()=>this._done()});
    this.tlAct.to($.head,{rotation:-10,x:-3,duration:.08}).to($.head,{rotation:6,x:0,duration:.3,ease:"elastic.out(1,.4)"}).to([$.earL,$.earR],{rotation:(i)=>i?14:-14,duration:.08},0).to([$.earL,$.earR],{rotation:0,duration:.5,ease:"elastic.out(1,.3)"},.1)
      .add(()=>{this.eyes("happy");this.mouth("big")},.35).to({}, {duration:.7})}
  petStart(){const $=this.$;this._killMoves();this.state="pet";this.eyes("happy");this.mouth("smile");this.brows("up");gsap.to($.blush,{opacity:.85,duration:.3});
    this.sfx("purrStart");this.hap([6,40,6,40,6]);this._tail(.6,.6);
    this.tlLoop=gsap.timeline({repeat:-1});this.tlLoop.to($.head,{rotation:-6,y:2,duration:.5,ease:"sine.inOut",yoyo:true,repeat:1}).add(()=>this._fx("heart",1,110,70),.3);
    gsap.to([$.earL,$.earR],{rotation:(i)=>i?10:-10,duration:.3})}
  petStop(){if(this.state!=="pet")return;this.sfx("purrStop");gsap.to(this.$.blush,{opacity:.5,duration:.4});this._done()}
  wave(){const $=this.$;this._killMoves();this._reset(.2);this.state="wave";this.mouth("big");this.eyes("happy");this.brows("up");this.sfx("meowUp");this.hap(10);this._jingle();
    this.tlAct=gsap.timeline({onComplete:()=>this._done()});
    this.tlAct.to($.all,{y:4,scaleY:.95,duration:.12}).to($.all,{y:0,scaleY:1,duration:.3,ease:"back.out(3)"})
      .to($.armR,{rotation:-155,duration:.35,ease:"back.out(2)"},.05).to($.head,{rotation:-8,duration:.3},"<").to($.earR,{rotation:10,duration:.2},"<")
      .to($.armR,{rotation:-122,duration:.17,yoyo:true,repeat:5,ease:"sine.inOut"}).add(()=>{this._fx("heart",3,150,70)},"-=.6")
      .to($.armR,{rotation:0,duration:.35,ease:"power2.inOut"}).to([$.head,$.earR],{rotation:0,duration:.3},"<");
    return this.tlAct}
  happy(){const $=this.$;this._killMoves();this._reset(.08);this.state="happy";this.eyes("happy");this.mouth("big");this.brows("up");0;setTimeout(()=>0,180);this.hap([18]);this._tail(2,2.4);
    this.tlAct=gsap.timeline({onComplete:()=>this._done()});
    this.tlAct.to($.all,{scaleY:.84,scaleX:1.12,y:4,duration:.13,ease:"power2.in"})
      .to($.all,{y:-58,scaleY:1.12,scaleX:.92,duration:.3,ease:"power2.out"}).to($.shadow,{attr:{rx:30},opacity:.45,duration:.3},"<")
      .to($.armL,{rotation:150,duration:.22},"<").to($.armR,{rotation:-150,duration:.22},"<").to($.legL,{rotation:-14,duration:.2},"<").to($.legR,{rotation:14,duration:.2},"<")
      .add(()=>{this._fx("star",10);this._jingle()},"<.12").to($.all,{scaleX:-.92,duration:.14,ease:"power1.in"},"<.05").to($.all,{scaleX:.92,duration:.14,ease:"power1.out"})
      .to($.all,{y:0,scaleY:.9,scaleX:1.08,duration:.22,ease:"power2.in"}).add(()=>{this._fx("puff",4);0})
      .to($.all,{scaleY:1,scaleX:1,duration:.4,ease:"elastic.out(1,.4)"}).to($.shadow,{attr:{rx:50},opacity:1,duration:.3},"<")
      .to([$.armL,$.legL,$.legR],{rotation:0,duration:.3},"<").to($.armR,{rotation:-100,duration:.3,ease:"back.out(2)"},"<")
      .to($.head,{rotation:-6,duration:.25},"<").to({}, {duration:.45}).to($.armR,{rotation:0,duration:.3}).to($.head,{rotation:0,duration:.3},"<");
    return this.tlAct}
  sad(){const $=this.$;this._killMoves();this._reset(.08);this.state="sad";this.eyes("open");this.mouth("o");this.brows("sad");0;setTimeout(()=>0,250);this.hap([30,60,30]);this._tail(.4,.5);
    gsap.to($.sweat,{opacity:1,duration:.2});this._fx("ex",1);
    this.tlAct=gsap.timeline({onComplete:()=>{gsap.to($.sweat,{opacity:0,y:0,duration:.4});this._done()}});
    this.tlAct.to($.all,{x:-6,duration:.05,yoyo:true,repeat:5,ease:"none"})
      .to($.earL,{rotation:-40,duration:.3},"<").to($.earR,{rotation:40,duration:.3},"<")
      .to($.head,{rotation:9,y:5,duration:.35},"<").to([$.eyeL,$.eyeR],{y:2,duration:.3},"<").to($.all,{scaleY:.96,duration:.4},"<")
      .add(()=>this.mouth("sad")).to($.armL,{rotation:150,duration:.38,ease:"back.out(1.6)"})
      .to($.armL,{rotation:140,duration:.12,yoyo:true,repeat:5}).to($.sweat,{y:6,duration:.7,ease:"power1.in"},"<")
      .to($.armL,{rotation:0,duration:.35}).to([$.earL,$.earR,$.head],{rotation:0,y:0,duration:.45},"<").to([$.eyeL,$.eyeR],{y:0,duration:.3},"<").to($.all,{scaleY:1,duration:.3},"<");
    return this.tlAct}
  think(){const $=this.$;this._killMoves();this._reset(.15);this.state="think";this.eyes("open");this.mouth("flat");this.brows("think");0;this.hap(8);
    this.tlAct=gsap.timeline({onComplete:()=>this._done()});
    this.tlAct.to($.armR,{rotation:-128,duration:.38,ease:"power2.out"}).to($.head,{rotation:-9,duration:.4},"<").to([$.eyeL,$.eyeR],{x:3,y:-3.5,duration:.3},"<")
      .add(()=>{this._fx("q",3);this.mouth("o")})
      .to($.armR,{rotation:-124,duration:.25,yoyo:true,repeat:5}).to($.head,{rotation:-5,duration:.75,yoyo:true,repeat:1,ease:"sine.inOut"},"<")
      .add(()=>{this.eyes("happy");this.mouth("big");this.brows("up");this._fx("star",3,150,60);0})
      .to($.armR,{rotation:-170,duration:.25,ease:"back.out(3)"}).to({}, {duration:.4}).to($.armR,{rotation:0,duration:.35}).to([$.head,$.eyeL,$.eyeR],{rotation:0,x:0,y:0,duration:.35},"<");
    return this.tlAct}
  dance(sec=2.8){const $=this.$;this._killMoves();this._reset(.1);this.state="dance";this.eyes("happy");this.mouth("big");this.brows("up");0;setTimeout(()=>0,300);this.hap([16,40,16,40,28]);this._tail(2.4,2.6);
    this._fx("conf",30);this._fx("note",5);
    const b=.3,n=Math.round(sec/b/2);this.tlAct=gsap.timeline({onComplete:()=>this._done()});
    for(let i=0;i<n;i++){
      this.tlAct.to($.all,{rotation:8,x:7,y:-10,duration:b,ease:"sine.inOut"}).to($.armL,{rotation:160,duration:b},"<").to($.armR,{rotation:-30,duration:b},"<").to($.head,{rotation:-10,duration:b},"<").to($.legL,{rotation:-18,duration:b},"<").to($.legR,{rotation:0,duration:b},"<").add(()=>this._jingle(),"<")
        .to($.all,{rotation:-8,x:-7,y:0,duration:b,ease:"sine.inOut"}).to($.armL,{rotation:30,duration:b},"<").to($.armR,{rotation:-160,duration:b},"<").to($.head,{rotation:10,duration:b},"<").to($.legL,{rotation:0,duration:b},"<").to($.legR,{rotation:18,duration:b},"<");
      if(i===Math.floor(n/2))this.tlAct.add(()=>this._fx("star",8));
    }
    this.tlAct.to([$.all,$.armL,$.armR,$.head,$.legL,$.legR],{rotation:0,x:0,y:0,duration:.3});
    return this.tlAct}
  sleep(){const $=this.$;this._killMoves();this._reset(.5);this.state="sleep";this.eyes("shut");this.mouth("o");this.brows("normal");0;this._tail(.3,.4);
    gsap.to($.head,{rotation:12,y:8,duration:.9,ease:"power2.inOut"});gsap.to([$.earL,$.earR],{rotation:(i)=>i?16:-16,duration:.9});gsap.to([$.armL],{rotation:-10,duration:.9});gsap.to([$.armR],{rotation:10,duration:.9});
    this.tlLoop=gsap.timeline({repeat:-1});this.tlLoop.to($.body,{scaleY:1.06,scaleX:.985,duration:1.7,ease:"sine.inOut",yoyo:true,repeat:1}).add(()=>this._fx("z",3),0)}
  wake(){const $=this.$;if(this.tlLoop){this.tlLoop.kill();this.tlLoop=null}this._killMoves();this.state="wake";this.eyes("open");this.mouth("o");this.brows("up");0;setTimeout(()=>0,300);this.hap(12);this._fx("ex",1);this._jingle();
    this.tlAct=gsap.timeline({onComplete:()=>this._done()});
    this.tlAct.to([$.head,$.earL,$.earR,$.armL,$.armR],{rotation:0,y:0,duration:.12}).to($.all,{y:-22,scaleY:1.08,duration:.18,ease:"power2.out"}).to($.all,{y:0,scaleY:1,duration:.4,ease:"bounce.out"})
      .to([$.eyeL,$.eyeR],{x:-3,duration:.15}).to([$.eyeL,$.eyeR],{x:3,duration:.2}).to([$.eyeL,$.eyeR],{x:0,duration:.15}).add(()=>{this.mouth("smile");this.brows("normal")});
    return this.tlAct}
  _talkStart(){const $=this.$;if(this.tlTalk)return;let k=0;
    this.tlTalk=gsap.timeline({repeat:-1});
    this.tlTalk.add(()=>{this.mouth(["open","smile","big","open","o","smile"][k++%6])},0).to($.head,{rotation:2.5,y:-1.5,duration:.15,yoyo:true,repeat:1,ease:"sine.inOut"},0);
    this.tlGest=gsap.timeline({repeat:-1,repeatDelay:.5});
    this.tlGest.to($.armL,{rotation:62,duration:.35,ease:"power2.out"}).to($.armL,{rotation:50,duration:.22,yoyo:true,repeat:1}).to($.armL,{rotation:0,duration:.35}).to({}, {duration:.4})
      .to($.armR,{rotation:-55,duration:.35,ease:"power2.out"}).to($.armR,{rotation:-45,duration:.22,yoyo:true,repeat:1}).to($.armR,{rotation:0,duration:.35});
  }
  _talkStop(){if(this.tlTalk){this.tlTalk.kill();this.tlTalk=null}if(this.tlGest){this.tlGest.kill();this.tlGest=null}gsap.to([this.$.head,this.$.armL,this.$.armR],{rotation:0,y:0,duration:.25});this.mouth("smile")}
  /* ---- diálogo ---- */
  say(lines,opts={}){lines=Array.isArray(lines)?lines:[lines];lines.forEach((t,i)=>this.q.push({t,mood:i===0?opts.mood:null,then:i===lines.length-1?opts.then:null}));if(!this.talking)this._advance();return this}
  hush(){this.q=[];if(this._typing){clearInterval(this._typing);this._typing=null}this._talkStop();this.talking=false;gsap.set(this.$.bub,{opacity:0});this.$.bub.style.visibility="hidden"}
  _advance(){
    const $=this.$;
    if(this._typing){clearInterval(this._typing);this._typing=null;$.bt.innerHTML=this._full;this._talkStop();$.bub.classList.add("done");return}
    const it=this.q.shift();0;
    if(!it){this.talking=false;gsap.to($.bub,{opacity:0,y:8,scale:.96,duration:.2,onComplete:()=>$.bub.style.visibility="hidden"});if(this._then){const f=this._then;this._then=null;f()}return}
    this.talking=true;this._then=it.then;
    let delay=0;if(it.mood&&this[it.mood]){const tl=this[it.mood]();delay=tl&&tl.duration?Math.min(tl.duration()*1000,300):0}
    $.bub.style.visibility="visible";$.bub.classList.remove("done");
    gsap.fromTo($.bub,{opacity:0,y:12,scale:.9,rotation:-2},{opacity:1,y:0,scale:1,rotation:0,duration:.35,ease:"back.out(2.2)"});
    0;
    this._full=it.t;const plain=it.t.replace(/<[^>]+>/g,"");let n=0;$.bt.textContent="";
    setTimeout(()=>{
      if(!this.talking)return;this._talkStart();if(!it.mood)0;
      this._typing=setInterval(()=>{n+=1;
        $.bt.textContent=plain.slice(0,n);
        if(n%3===0)0;
        if(n>=plain.length){clearInterval(this._typing);this._typing=null;$.bt.innerHTML=this._full;this._talkStop();$.bub.classList.add("done");if(this.opt.autoHide){clearTimeout(this._ah);this._ah=setTimeout(()=>{if(!this._typing&&this.talking)this._advance()},this.opt.autoHide)}}
      },26)},delay);
  }
  _done(){if(this.dead||this.state==="sleep")return;this._idle()}
  destroy(){this.dead=true;clearTimeout(this._bt);clearTimeout(this._ft);clearTimeout(this._ah);this.hush();[this.tlIdle,this.tlLoop,this.tlAct,this.tlTail,this.tlTalk,this.tlGest].forEach(t=>t&&t.kill());
    window.removeEventListener("pointermove",this._pm);window.removeEventListener("pointerup",this._pu);try{gsap.killTweensOf(this.host.querySelectorAll("*"))}catch(e){window.__hc&&__hc(e)}if(this.state==="pet")this.sfx("purrStop")}
  headPNG(size=192){return new Promise(res=>{const s=new XMLSerializer().serializeToString(this.$.svg).replace('viewBox="0 0 220 280"','viewBox="40 22 140 140"');
    const img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=size;const x=c.getContext("2d");x.fillStyle="#FFF3E2";x.beginPath();x.arc(size/2,size/2,size/2,0,7);x.fill();x.drawImage(img,0,0,size,size);res(c.toDataURL("image/png"))};img.onerror=()=>res("");
    img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)})}
}
window.HarfMascot=Mascot;
})();

/* Voces de los animales: el gato usa maullidos grabados; los demás se generan en vivo con WebAudio */
const MZ_VOICE=(()=>{
  function env(c,g,t,a,peak,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d)}
  function tone(c,dest,{t,f0,f1,f2,d,type="sine",vol=.25,att=.01,bp=null,q=6,vib=0,vr=7}){
    const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);
    if(f2){o.frequency.linearRampToValueAtTime(f1,t+d*.45);o.frequency.linearRampToValueAtTime(f2,t+d)}else if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+d);
    if(vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=vr;lg.gain.value=vib;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d+.05)}
    let n=o;if(bp){const f=c.createBiquadFilter();f.type="bandpass";f.frequency.value=bp;f.Q.value=q;o.connect(f);n=f}
    n.connect(g);g.connect(dest);env(c,g,t,att,vol,d);o.start(t);o.stop(t+d+.05)}
  function noise(c,dest,{t,d,vol=.2,lp=1200,hp=200}){const n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
    const s=c.createBufferSource(),f1=c.createBiquadFilter(),f2=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f1.type="lowpass";f1.frequency.value=lp;f2.type="highpass";f2.frequency.value=hp;s.connect(f1);f1.connect(f2);f2.connect(g);g.connect(dest);env(c,g,t,.005,vol,d);s.start(t)}
  const V={
    zorro:{talk:640,call:(c,o,t,s)=>{[0,.16].forEach(dt=>tone(c,o,{t:t+dt,f0:700*s,f1:1500*s,d:.12,type:"sawtooth",bp:1300*s,q:4,vol:.32}))},sad:(c,o,t)=>tone(c,o,{t,f0:1100,f1:500,d:.45,type:"sawtooth",bp:900,q:4,vol:.28,vib:30})},
    panda:{talk:300,call:(c,o,t,s)=>tone(c,o,{t,f0:240*s,f1:330*s,f2:280*s,d:.5,type:"triangle",vol:.35,vib:8,vr:6}),sad:(c,o,t)=>tone(c,o,{t,f0:300,f1:200,d:.6,type:"triangle",vol:.33,vib:6})},
    buho:{talk:380,call:(c,o,t,s)=>{tone(c,o,{t,f0:440*s,f1:400*s,d:.26,vol:.42,att:.04});tone(c,o,{t:t+.34,f0:430*s,f1:360*s,d:.5,vol:.42,att:.05})},sad:(c,o,t)=>tone(c,o,{t,f0:420,f1:300,d:.7,vol:.4,att:.06})},
    conejo:{talk:760,call:(c,o,t,s)=>{tone(c,o,{t,f0:1100*s,f1:1700*s,d:.09,vol:.3});tone(c,o,{t:t+.12,f0:1200*s,f1:1900*s,d:.09,vol:.3});tone(c,o,{t:t+.28,f0:110,f1:60,d:.18,vol:.5})},sad:(c,o,t)=>tone(c,o,{t,f0:1400,f1:700,d:.35,vol:.28})},
    oso:{talk:170,call:(c,o,t,s)=>tone(c,o,{t,f0:120*s,f1:150*s,f2:110*s,d:.6,type:"sawtooth",bp:500,q:2,vol:.45,vib:12,vr:22}),sad:(c,o,t)=>tone(c,o,{t,f0:140,f1:90,d:.7,type:"sawtooth",bp:420,q:2,vol:.42,vib:10,vr:18})},
    pinguino:{talk:620,call:(c,o,t,s)=>{[0,.22].forEach(dt=>tone(c,o,{t:t+dt,f0:520*s,f1:760*s,f2:600*s,d:.18,type:"sawtooth",bp:1400,q:3,vol:.3,vib:40,vr:30}))},sad:(c,o,t)=>tone(c,o,{t,f0:700,f1:420,d:.45,type:"sawtooth",bp:1200,q:3,vol:.28,vib:30,vr:25})},
    rana:{talk:230,call:(c,o,t,s)=>{[0,.2].forEach((dt,i)=>tone(c,o,{t:t+dt,f0:(170+i*40)*s,f1:(220+i*40)*s,d:.14,type:"square",bp:650,q:3,vol:.32,vib:60,vr:32}))},sad:(c,o,t)=>tone(c,o,{t,f0:220,f1:140,d:.4,type:"square",bp:500,q:3,vol:.3,vib:50,vr:28})},
    koala:{talk:260,call:(c,o,t,s)=>tone(c,o,{t,f0:230*s,f1:180*s,f2:260*s,d:.5,type:"triangle",vol:.38,vib:5}),sad:(c,o,t)=>tone(c,o,{t,f0:260,f1:170,d:.6,type:"triangle",vol:.35})},
    erizo:{talk:860,call:(c,o,t,s)=>{[0,.09,.18].forEach(dt=>noise(c,o,{t:t+dt,d:.06,vol:.35,lp:2600,hp:900}));tone(c,o,{t:t+.3,f0:1500*s,f1:2100*s,d:.1,vol:.25})},sad:(c,o,t)=>{noise(c,o,{t,d:.25,vol:.3,lp:1600,hp:500});tone(c,o,{t:t+.25,f0:1300,f1:800,d:.25,vol:.22})}},
    ajolote:{talk:660,call:(c,o,t,s)=>{[0,.1,.2].forEach((dt,i)=>tone(c,o,{t:t+dt,f0:(320+i*90)*s,f1:(900+i*120)*s,d:.08,vol:.33}))},sad:(c,o,t)=>{[0,.18].forEach((dt,i)=>tone(c,o,{t:t+dt,f0:600-i*120,f1:300-i*60,d:.14,vol:.3}))}},
    pollito:{talk:1250,call:(c,o,t,s)=>{[0,.13,.26].forEach(dt=>tone(c,o,{t:t+dt,f0:2300*s,f1:2900*s,f2:2400*s,d:.09,vol:.26}))},sad:(c,o,t)=>tone(c,o,{t,f0:2600,f1:1600,d:.4,vol:.24})}
  };
  /* parloteo tipo videojuego mientras habla */
  function talk(c,o,k){const v=V[k];if(!v)return;const t=c.currentTime,f=v.talk*(.85+Math.random()*.4);
    tone(c,o,{t,f0:f,f1:f*(.9+Math.random()*.3),d:.06,type:k==="oso"||k==="rana"?"triangle":"sine",vol:.12,att:.005})}
  function play(c,o,k,kind){const v=V[k];if(!v)return false;const t=c.currentTime+.01;
    if(kind==="talk"){talk(c,o,k);return true}
    if(kind==="sad"){v.sad(c,o,t);return true}
    if(kind==="long"){v.call(c,o,t,1);v.call(c,o,t+.55,1.12);return true}
    if(kind==="soft"){const g=c.createGain();g.gain.value=.5;g.connect(o);v.call(c,g,t,.95);return true}
    v.call(c,o,t,kind==="up"?1.12:1);return true}
  return {play};
})();
