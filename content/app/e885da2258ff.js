/* ===== v43 · personajes estilo caricatura: uno por idioma ===== */
(function(){
if(typeof MZ_SPECIES!=="object")return;
const L=[
 {k:"gato",name:"Pamuk",word:"¡Miau!",col:{fur:"#F7A24A",dk:"#DD7F2C",lt:"#FFC27A",belly:"#FFF0D8",inner:"#FF9EAD",nose:"#F2607A",ink:"#2A1A12",brow:"#B9611C"},tj:[[138,228],[160,224],[176,204]]},
 {k:"oso",name:"Moka",word:"¡Grrr!",col:{fur:"#A86B3C",dk:"#83512B",lt:"#C98C58",belly:"#F4DDBB",inner:"#E9B98C",nose:"#2A1A12",ink:"#2A1A12",brow:"#6A3F1F"}},
 {k:"pug",name:"Lady",word:"¡Guau!",fem:1,col:{fur:"#F2D2AA",dk:"#DDB383",lt:"#FCE6C8",belly:"#FBEBD6",mask:"#4A3A33",maskL:"#6A564B",inner:"#4A3A33",nose:"#2A1D18",ink:"#2A1A12",brow:"#8A6A55",collar:"#F9A8D4",tag:"#F472B6",bow:"#F472B6",bowL:"#FBCFE8"}},
 {k:"pug",name:"Moncho",word:"¡Guau!",col:{fur:"#E9C594",dk:"#D2A86F",lt:"#F7DFB8",belly:"#F8E8CF",mask:"#4A3A33",maskL:"#6A564B",inner:"#4A3A33",nose:"#2A1D18",ink:"#2A1A12",brow:"#8A6A55",collar:"#A78BFA",tag:"#FACC15"}}
];
const st=(d,c,w)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

function build(sp){
  const c=sp.col,k=sp.k,owl=k==="buho",cam=k==="camello",pan=k==="panda",cat=k==="gato",bear=k==="oso",bun=k==="conejo",pug=k==="pug";
  const H=cam?{rx:52,ry:48,cy:94}:{rx:62,ry:54,cy:100};
  const ex=owl?[88,132]:[90,130],ey=cam?90:owl?98:100,er=owl?[17,18]:pan?[11,12.5]:pug?[15,17]:[14,16];
  /* cola */
  let t1="",t2="",t3="";
  if(cat){t1=st("M138 228L160 224",c.fur,15);t2=st("M160 224L176 204",c.fur,14);t3=st("M176 204L174 180",c.fur,13)+st("M175 190L174 180",c.dk,13)}
  else if(cam){t1=st("M140 226L146 240",c.fur,7);t2=st("M146 240L150 252",c.fur,6);t3=`<ellipse cx="151" cy="256" rx="6" ry="8" fill="${c.dk}"/>`}
  else if(bun){t1=`<circle cx="148" cy="232" r="12" fill="#FFFDF8"/>`}
  else if(pug){t1=st("M138 224q16 0 20-12q3-10-5-12q-7-1-7 6q0 5 6 5",c.fur,10)+st("M147 214q5-2 6-7",c.lt,3)}
  else if(bear){t1=`<circle cx="146" cy="232" r="10" fill="${c.dk}"/>`}
  else if(pan){t1=`<circle cx="146" cy="232" r="10" fill="${c.blk}"/>`}
  else{t1=`<path d="M134 230q14-4 26 2q-4 6-2 12q-12-2-24-14z" fill="${c.dk}"/>`}
  /* patas */
  const leg=x=>{
    if(owl)return `<rect x="${x-4}" y="232" width="8" height="18" rx="4" fill="${c.nose}"/><path d="M${x-13} 258q2-10 13-10q11 0 13 10q-4 3-7 0q-2 4-6 4q-4 0-6-4q-3 3-7 0z" fill="${c.nose}"/><path d="M${x-13} 258q6 3 13 3q7 0 13-3" stroke="${c.noseD}" stroke-width="2" fill="none" opacity=".6"/>`;
    if(cam)return `<rect x="${x-8}" y="214" width="16" height="38" rx="8" fill="${c.fur}"/><rect x="${x-8}" y="214" width="6" height="34" rx="3" fill="${c.lt}" opacity=".6"/><path d="M${x-11} 258v-6q0-6 11-6q11 0 11 6v6z" fill="${c.dk}"/><path d="M${x} 247v11" stroke="${c.fur}" stroke-width="2"/>`;
    const f=pan?c.blk:c.fur,p=pan?c.blkL:c.belly;
    return `<rect x="${x-10}" y="216" width="20" height="34" rx="10" fill="${f}"/><ellipse cx="${x}" cy="252" rx="15" ry="9" fill="${f}"/><ellipse cx="${x}" cy="254" rx="10" ry="5" fill="${p}"/>`};
  /* brazos */
  let aL,aR;
  if(owl){const w=s=>{const x=110-s*28;return `<path d="M${x} 166q${-s*30} 10 ${-s*30} 44q0 18 ${s*6} 24q${s*14}-14 ${s*22}-34z" fill="${c.dk}"/><path d="M${x-s*22} 196q${s*6}-6 ${s*14}-6M${x-s*22} 208q${s*6}-6 ${s*14}-6" stroke="${c.lt}" stroke-width="3" stroke-linecap="round" fill="none"/>`};aL=w(1);aR=w(-1)}
  else{const f=pan?c.blk:c.fur,pw=pan?c.blk:cam?c.dk:c.belly,sh=pan?c.blkL:c.dk;
    aL=st("M82 172Q68 194 72 212",f,16)+`<circle cx="72" cy="215" r="10.5" fill="${pw}"/>`;
    aR=st("M138 172Q152 194 148 212",f,16)+`<circle cx="148" cy="215" r="10.5" fill="${pw}"/>`}
  /* cuerpo */
  const bodyP="M70 205C70 168 88 146 110 146C132 146 150 168 150 205C150 230 132 243 110 243C88 243 70 230 70 205Z";
  let body=`<path d="${bodyP}" fill="${c.fur}"/><path d="M150 205C150 230 132 243 110 243C130 236 142 222 143 200C144 182 139 165 131 154C143 164 150 182 150 205Z" fill="${c.dk}" class="sh"/>`;
  if(pan)body=`<path d="${bodyP}" fill="${c.fur}"/><path d="M150 205C150 230 132 243 110 243C130 236 142 222 143 200C144 182 139 165 131 154C143 164 150 182 150 205Z" fill="${c.dk}" class="sh"/><path d="M74 176C82 156 96 147 110 147C124 147 138 156 146 176C134 168 122 165 110 165C98 165 86 168 74 176Z" fill="${c.blk}"/>`;
  else if(owl)body+=`<path d="M86 206C86 182 96 166 110 166C124 166 134 182 134 206C134 226 124 236 110 236C96 236 86 226 86 206Z" fill="${c.belly}"/><path d="M98 188q4 5 8 0M114 188q4 5 8 0M106 200q4 5 8 0M98 212q4 5 8 0M114 212q4 5 8 0M106 224q4 5 8 0" stroke="${c.bellyD}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  else body+=`<ellipse cx="110" cy="208" rx="26" ry="29" fill="${c.belly}"/>`;
  if(cam)body=`<path d="M118 160C118 132 140 124 152 140C162 152 158 170 146 176Z" fill="${c.dk}"/><path d="M122 156C124 138 138 132 147 142" stroke="${c.lt}" stroke-width="5" fill="none" stroke-linecap="round"/>`+body;
  /* orejas */
  let eL="",eR="";
  if(bun){const e=s=>{const x=110-s*26;return `<g transform="rotate(${-s*10} ${x} 60)"><ellipse cx="${x}" cy="22" rx="15" ry="40" fill="${c.fur}"/><ellipse class="in" cx="${x}" cy="26" rx="7.5" ry="30" fill="${c.inner}"/></g>`};eL=e(1);eR=e(-1)}
  else if(pug){const e=s=>{const X=v=>110-s*v;let g=`<path d="M${X(26)} 54C${X(48)} 44 ${X(68)} 50 ${X(72)} 66C${X(75)} 80 ${X(68)} 92 ${X(60)} 92C${X(53)} 92 ${X(51)} 82 ${X(46)} 75C${X(41)} 68 ${X(32)} 64 ${X(26)} 54Z" fill="${c.mask}"/><path d="M${X(40)} 58C${X(54)} 56 ${X(62)} 62 ${X(64)} 72" stroke="${c.maskL}" stroke-width="3" fill="none" stroke-linecap="round" class="in"/>`;
    if(sp.fem)g+=`<g transform="translate(${X(52)} 50) rotate(${-s*14})"><path d="M0 0L-13 -8Q-16 0 -13 8Z" fill="${c.bow}"/><path d="M0 0L13 -8Q16 0 13 8Z" fill="${c.bow}"/><path d="M-11 -5Q-9 0 -11 5M11 -5Q9 0 11 5" stroke="${c.bowL}" stroke-width="2" fill="none" stroke-linecap="round"/><circle r="4" fill="${c.bow}"/><circle cx="-1.2" cy="-1.2" r="1.4" fill="${c.bowL}"/></g>`;
    return g};eL=e(1);eR=e(-1)}
  else if(bear){eL=`<circle cx="66" cy="60" r="19" fill="${c.fur}"/><circle class="in" cx="66" cy="60" r="10" fill="${c.inner}"/>`;eR=`<circle cx="154" cy="60" r="19" fill="${c.fur}"/><circle class="in" cx="154" cy="60" r="10" fill="${c.inner}"/>`}
  else if(cat){const e=s=>{const x=110-s*44;return `<path d="M${x-s*4} 82Q${x-s*10} 42 ${x+s*0} 34Q${x+s*16} 40 ${x+s*34} 60Z" fill="${c.fur}"/><path d="M${x+s*2} 70Q${x-s*2} 50 ${x+s*5} 45Q${x+s*14} 50 ${x+s*24} 61Z" fill="${c.inner}" class="in"/>`};eL=e(1);eR=e(-1)}
  else if(cam){eL=`<g transform="rotate(-28 64 70)"><ellipse cx="64" cy="70" rx="15" ry="8.5" fill="${c.fur}"/><ellipse cx="62" cy="70" rx="9" ry="4.5" fill="${c.dk}"/></g>`;eR=`<g transform="rotate(28 156 70)"><ellipse cx="156" cy="70" rx="15" ry="8.5" fill="${c.fur}"/><ellipse cx="158" cy="70" rx="9" ry="4.5" fill="${c.dk}"/></g>`}
  else if(pan){eL=`<circle cx="66" cy="60" r="19" fill="${c.blk}"/><circle class="in" cx="66" cy="60" r="9" fill="${c.blkL}"/>`;eR=`<circle cx="154" cy="60" r="19" fill="${c.blk}"/><circle class="in" cx="154" cy="60" r="9" fill="${c.blkL}"/>`}
  else{eL=`<path d="M66 80Q52 46 60 32Q80 46 98 62Z" fill="${c.dk}"/>`;eR=`<path d="M154 80Q168 46 160 32Q140 46 122 62Z" fill="${c.dk}"/>`}
  /* cabeza */
  const head=`<ellipse cx="110" cy="${H.cy}" rx="${H.rx}" ry="${H.ry}" fill="${c.fur}"/>
    <path d="M${110+H.rx} ${H.cy}A${H.rx} ${H.ry} 0 0 1 110 ${H.cy+H.ry}C${110+H.rx*.55} ${H.cy+H.ry*.84} ${110+H.rx*.86} ${H.cy+H.ry*.5} ${110+H.rx*.9} ${H.cy-H.ry*.12}Z" fill="${c.dk}" class="sh"/>
    <ellipse cx="${110-H.rx*.42}" cy="${H.cy-H.ry*.66}" rx="17" ry="7" transform="rotate(-18 ${110-H.rx*.42} ${H.cy-H.ry*.66})" fill="${c.lt}" class="hl"/>`;
  let face="",nose="",whisk="";
  if(cat){face=st("M104 52v9M110 50v11M116 52v9",c.dk,4.5)+`<ellipse cx="100" cy="123" rx="12" ry="9.5" fill="${c.belly}"/><ellipse cx="120" cy="123" rx="12" ry="9.5" fill="${c.belly}"/>`;
    nose=`<path d="M104 113.5q6-3 12 0q-2 6-6 7q-4-1-6-7z" fill="${c.nose}"/>`;
    whisk=st("M70 118h-16M71 125l-15 5M150 118h16M149 125l15 5",c.dk,2.4)}
  else if(cam){face=`<path d="M96 52q2-16 12-12q6-12 14 0q12-4 8 12q-16-6-34 0z" fill="${c.dk}"/><ellipse cx="110" cy="126" rx="34" ry="25" fill="${c.belly}"/><path d="M80 120A34 25 0 0 0 140 136C126 146 98 146 82 132Z" fill="${c.lt}" opacity=".7"/>`;
    nose=st("M97 117q3 4 7 3M123 117q-3 4-7 3",c.nose,3.4)}
  else if(bun){face=`<ellipse cx="100" cy="123" rx="12" ry="9.5" fill="${c.belly}"/><ellipse cx="120" cy="123" rx="12" ry="9.5" fill="${c.belly}"/>`;nose=`<path d="M105 114.5q5-3 10 0q-2 5-5 6q-3-1-5-6z" fill="${c.nose}"/>`;whisk=st("M72 118h-14M73 125l-13 4M148 118h14M147 125l13 4",c.dk,2.2)}
  else if(pug){face=st("M101 70q9-5 18 0",c.dk,3)+`<ellipse cx="110" cy="124" rx="24" ry="17" fill="${c.mask}"/><ellipse cx="103" cy="117" rx="9" ry="3.2" fill="#FFFDF8" opacity=".07"/><circle cx="97" cy="127" r="1.5" fill="${c.maskL}"/><circle cx="102" cy="132" r="1.5" fill="${c.maskL}"/><circle cx="123" cy="127" r="1.5" fill="${c.maskL}"/><circle cx="118" cy="132" r="1.5" fill="${c.maskL}"/>`;
    nose=`<ellipse cx="110" cy="115" rx="7" ry="5" fill="${c.nose}"/><ellipse cx="107.6" cy="113.4" rx="2.4" ry="1.3" fill="#FFFDF8" opacity=".55"/>`}
  else if(bear){face=`<ellipse cx="110" cy="123" rx="24" ry="17" fill="${c.belly}"/>`;nose=`<ellipse cx="110" cy="114" rx="8" ry="5.6" fill="${c.nose}"/><ellipse cx="107.6" cy="112.4" rx="2.4" ry="1.3" fill="#FFFDF8" opacity=".6"/>`}
  else if(pan){face=`<ellipse cx="90" cy="101" rx="17" ry="21" transform="rotate(28 90 101)" fill="${c.blk}"/><ellipse cx="130" cy="101" rx="17" ry="21" transform="rotate(-28 130 101)" fill="${c.blk}"/><ellipse cx="110" cy="124" rx="20" ry="14" fill="#F6F7FA"/>`;
    nose=`<ellipse cx="110" cy="117" rx="7.5" ry="5.2" fill="${c.nose}"/><ellipse cx="108" cy="115.6" rx="2.4" ry="1.3" fill="#FFFDF8" opacity=".5"/>`}
  else{face=`<circle cx="88" cy="98" r="26" fill="${c.disc}"/><circle cx="132" cy="98" r="26" fill="${c.disc}"/>`+st("M94 66l16 10l16-10",c.dk,4)}
  /* ojos */
  const eye=x=>{const [rx,ry]=er,pr=Math.min(rx,ry)*.6;
    let s=(sp.fem?st(x<110?`M${x-rx+1} ${ey-ry+6}l-6 -4M${x-rx+5} ${ey-ry+1}l-4 -6`:`M${x+rx-1} ${ey-ry+6}l6 -4M${x+rx-5} ${ey-ry+1}l4 -6`,c.ink,2.6):"")+`<ellipse cx="${x}" cy="${ey}" rx="${rx}" ry="${ry}" fill="#FFFDF8"/><circle cx="${x+(x<110?2:-2)}" cy="${ey+2}" r="${pr}" fill="${c.ink}"/><circle cx="${x+(x<110?-1:-5)}" cy="${ey-2.5}" r="${pr*.38}" fill="#FFFDF8"/><circle cx="${x+(x<110?4.5:.5)}" cy="${ey+5}" r="${pr*.16}" fill="#FFFDF8"/>`;
    if(cam){const o=x<110?-1:1;s+=`<path d="M${x-rx-1} ${ey-2}A${rx+1} ${ry+1} 0 0 1 ${x+rx+1} ${ey-2}Z" fill="${c.fur}"/>`+st(`M${x-rx} ${ey-2}H${x+rx}`,c.dk,3)+st(`M${x+o*rx} ${ey-2}l${o*5} -4M${x+o*(rx-6)} ${ey-2}l${o*3} -5`,c.ink,2.2)}
    return s};
  const ac=pan?"#FFFDF8":c.ink,arcs=(f)=>ex.map(f).join("");
  const eyes=`<g class="mz-eyes ceye">
    <g class="mz-eyesO"><g class="mz-eyeL">${eye(ex[0])}</g><g class="mz-eyeR">${eye(ex[1])}</g></g>
    <path class="mz-eyesHappy" d="${arcs(x=>`M${x-11} ${ey+4}q11-15 22 0`)}" stroke="${ac}" stroke-width="4.6" fill="none" stroke-linecap="round" opacity="0"/>
    <path class="mz-eyesShut" d="${arcs(x=>`M${x-11} ${ey}q11 9 22 0`)}" stroke="${ac}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0"/>
    <g class="mz-eyesX" opacity="0" stroke="${ac}" stroke-width="4" stroke-linecap="round"><path d="${arcs(x=>`M${x-6} ${ey-6}l12 12M${x+6} ${ey-6}l-12 12`)}"/></g></g>`;
  const by=ey-er[1]-7;
  const brows=`<g class="mz-brows" stroke="${c.brow}" stroke-width="3.6" stroke-linecap="round" fill="none" opacity=".75"><path class="mz-browL" d="M${ex[0]-6} ${by}l12-2.5"/><path class="mz-browR" d="M${ex[1]+6} ${by}l-12-2.5"/></g>`;
  /* boca */
  const my=cam?136:owl?120:126,MD="#5A1F2B",TG="#FF7C8C";let mouth;
  if(owl){const b=c.nose,d=c.noseD;mouth=`<path class="mz-m-smile" d="M99 ${my-10}Q110 ${my-14} 121 ${my-10}Q116 ${my+4} 110 ${my+6}Q104 ${my+4} 99 ${my-10}Z" fill="${b}"/>
    <g class="mz-m-open" opacity="0"><path d="M101 ${my-4}H119L110 ${my+8}Z" fill="${MD}"/><path d="M99 ${my-12}Q110 ${my-16} 121 ${my-12}Q114 ${my-2} 110 ${my-1}Q106 ${my-2} 99 ${my-12}Z" fill="${b}"/><path d="M103 ${my+3}H117L110 ${my+10}Z" fill="${d}"/></g>
    <g class="mz-m-big" opacity="0"><path d="M100 ${my-3}H120L110 ${my+12}Z" fill="${MD}"/><path d="M98 ${my-14}Q110 ${my-18} 122 ${my-14}Q114 ${my-3} 110 ${my-2}Q106 ${my-3} 98 ${my-14}Z" fill="${b}"/><path d="M102 ${my+6}H118L110 ${my+14}Z" fill="${d}"/></g>
    <path class="mz-m-sad" d="M100 ${my-8}Q110 ${my-11} 120 ${my-8}Q115 ${my+5} 110 ${my+6}Q105 ${my+5} 100 ${my-8}Z" fill="${d}" opacity="0"/>
    <g class="mz-m-o" opacity="0"><path d="M100 ${my-11}Q110 ${my-15} 120 ${my-11}L110 ${my-1}Z" fill="${b}"/><path d="M104 ${my+1}H116L110 ${my+7}Z" fill="${d}"/></g>
    <path class="mz-m-flat" d="M99 ${my-10}Q110 ${my-13} 121 ${my-10}L110 ${my+4}Z" fill="${b}" opacity="0"/>`}
  else{const w=cam?1.35:1,x0=110-9.5*w,sc=cam?c.nose:pug?"#F6E3C6":c.ink;
    mouth=`<path class="mz-m-smile" d="M${x0} ${my}q${4.8*w} 6 ${9.5*w} 0q${4.8*w} 6 ${9.5*w} 0" fill="none" stroke="${sc}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="mz-m-open" opacity="0"><path d="M101 ${my-1}q9 14 18 0z" fill="${MD}"/><path d="M105 ${my+5}q5 4 10 0" fill="${TG}"/></g>
    <g class="mz-m-big" opacity="0"><path d="M96 ${my-2}q14 22 28 0z" fill="${MD}"/><path d="M101 ${my+8}q9 7 18 0" fill="${TG}"/>${cat?`<path d="M100 ${my-2}l2.4 5l2.4-5zM115 ${my-2}l2.4 5l2.4-5z" fill="#FFFDF8"/>`:""}</g>
    <path class="mz-m-sad" d="M101 ${my+8}q9-9 18 0" fill="none" stroke="${sc}" stroke-width="3.6" stroke-linecap="round" opacity="0"/>
    <ellipse class="mz-m-o" cx="110" cy="${my+3}" rx="5" ry="6.2" fill="${MD}" opacity="0"/>
    <path class="mz-m-flat" d="M102 ${my+3}h16" stroke="${sc}" stroke-width="3.6" stroke-linecap="round" opacity="0"/>`}
  const bl=cam?[72,148,112]:[66,154,116];
  return `<svg class="mz" viewBox="0 0 220 280" aria-hidden="true" overflow="visible">
  <ellipse class="mz-shadow" cx="110" cy="263" rx="50" ry="8" fill="rgba(40,20,0,.13)"/>
  <g class="mz-all">
   <g class="mz-t1">${t1}<g class="mz-t2">${t2}<g class="mz-t3">${t3}</g></g></g>
   <g class="mz-legL">${leg(91)}</g><g class="mz-legR">${leg(129)}</g>
   <g class="mz-body">${body}</g>
   <g class="mz-armL">${aL}</g>
   <g class="mz-collar">${pug?`<path d="M82 151Q110 166 138 151" stroke="${c.collar}" stroke-width="9" fill="none" stroke-linecap="round"/><g class="mz-bell">${sp.fem?`<path d="M110 170c-6-4-8-7-8-10a4 4 0 0 1 8-1a4 4 0 0 1 8 1c0 3-2 6-8 10z" fill="${c.tag}"/>`:`<circle cx="110" cy="163" r="6" fill="${c.tag}"/><circle cx="108.4" cy="161.4" r="1.6" fill="#FFFDF8" opacity=".7"/>`}</g>`:`<g class="mz-bell"></g>`}</g>
   <g class="mz-head">
     <g class="mz-earL">${eL}</g><g class="mz-earR">${eR}</g>
     ${head}${face}
     <g class="mz-blush" fill="#FF8FA3" opacity=".55"><ellipse cx="${bl[0]+6}" cy="${bl[2]}" rx="9" ry="5.5"/><ellipse cx="${bl[1]-6}" cy="${bl[2]}" rx="9" ry="5.5"/></g>
     ${brows}${eyes}${nose}
     <g class="mz-mouth">${mouth}</g>
     <g class="mz-whisk">${whisk}</g>
     <path class="mz-sweat" d="M163 62c3 4.6 5 7.6 5 10.2a5 5 0 0 1-10 0c0-2.6 2-5.6 5-10.2z" fill="#8FD2F7" opacity="0"/>
     <g class="mz-anger" opacity="0" stroke="#E5483D" stroke-width="3" stroke-linecap="round"><path d="M152 52q4 4 0 8M160 50q-4 4 0 8"/></g>
   </g>
   <g class="mz-armR">${aR}</g>
  </g>
  <g class="mz-fx"></g>
  </svg>`;
}
MZ_SPECIES.list.length=0;L.forEach(x=>MZ_SPECIES.list.push(x));MZ_SPECIES.build=build;
const BG=["#FFE6C7","#F3E3CF","#E4F1E6","#F1E4D6"];
if(typeof CHARS!=="undefined"){CHARS.length=4;L.forEach((x,i)=>CHARS[i]=[x.name,BG[i]])}
if(typeof AVATARS!=="undefined")AVATARS.length=4;
if(typeof charSVG==="function")charSVG=function(i){i=((i|0)%4+4)%4;const bg=BG[i],id="avc"+i;
  return build(L[i]).replace('<svg class="mz" viewBox="0 0 220 280" aria-hidden="true" overflow="visible">',`<svg class="chr" viewBox="34 18 152 152" aria-hidden="true" focusable="false"><defs><clipPath id="${id}"><circle cx="110" cy="94" r="76"/></clipPath></defs><circle cx="110" cy="94" r="76" fill="${bg}"/><g clip-path="url(#${id})">`).replace(/<ellipse class="mz-shadow"[^>]*\/>/,"").replace(/<\/svg>$/,"</g></svg>")};
window.H43={L,build};
})();
