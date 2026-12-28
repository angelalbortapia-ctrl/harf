/* Harf · content/moncho3d.js · Las mascotas en 3D. El títere SVG sigue siendo el mismo (mismas medidas, gestos, ropa y movimiento);
   aquí solo se cambia cada pieza plana por su foto en 3D (img/mz/<n>-<pieza>.webp, hechas en herramientas/taller/mascota.py).
   Mientras no hayan bajado, o si no hay red, se queda la versión plana. */
(function(){
"use strict";
if(window.MZ3||typeof MZ_SPECIES==="undefined"||!MZ_SPECIES.list.length)return;
const hc=window.__hc||function(){},P={},pide={},img=(p,k)=>p[k]?`<image href="${p[k][4]}" x="${p[k][0]}" y="${p[k][1]}" width="${p[k][2]}" height="${p[k][3]}"/>`:"";
function viste(s,p){const g=(c,k)=>{s=s.replace(new RegExp(`(<g class="${c}">)[\\s\\S]*?(</g>)`),(_,a,b)=>a+img(p,k)+b)};
  s=s.replace(/<g class="mz-t1">[\s\S]*?(?=<g class="mz-legL">)/,`<g class="mz-t1">${img(p,"tail")}<g class="mz-t2">${img(p,"tail2")}<g class="mz-t3">${img(p,"tail3")}</g></g></g>`);
  g("mz-legL","legL");g("mz-legR","legR");g("mz-body","body");g("mz-armL","armL");g("mz-armR","armR");g("mz-eyeL","eyeL");g("mz-eyeR","eyeR");
  if(p.collar){s=s.replace(/(<g class="mz-collar">)<path[^>]*>/,(_,a)=>a+img(p,"collar"));s=s.replace(/(<g class="mz-bell">)(?:<circle[^>]*>|<path d="M110 170[^>]*>)+/,(_,a)=>a+img(p,"bell"))}
  /* cabeza: todo lo que va de las orejas a las chapas; la nariz ya viene en la foto */
  s=s.replace(/<g class="mz-earL">[\s\S]*?(?=<g class="mz-blush")/,`<g class="mz-earL">${img(p,"earL")}</g><g class="mz-earR">${img(p,"earR")}</g>${img(p,"head")}`);
  s=s.replace(/(<g class="mz-eyesX"[\s\S]*?<\/g><\/g>)[\s\S]*?(?=<g class="mz-mouth">)/,"$1");
  return s.replace('class="mz-blush" fill="#FF8FA3" opacity=".55"','class="mz-blush" fill="#F2707F" opacity=".34"')}
const _b=MZ_SPECIES.build;MZ_SPECIES.build=function(sp){const s=_b.apply(this,arguments),i=MZ_SPECIES.list.indexOf(sp);if(i<0)return s;if(!P[i]){carga(i);return s}try{return viste(s,P[i])}catch(e){hc(e);return s}};
Object.assign(MZ_SPECIES.build,_b);
/* medidas de cada pieza: [x, y, ancho, alto] en el lienzo de 220 x 280. Van como archivos normales: en Safari un blob dentro de un svg puede salir roto */
const MED=[{"body":[69.0,145.0,82.0,99.0],"legL":[75.0,217.0,32.0,45.0],"armL":[60.0,166.67,30.0,60.33],"earL":[52.67,24.33,57.33,73.0],"eyeL":[75.0,83.0,30.0,34.0],"legR":[113.0,217.0,32.0,45.0],"armR":[130.33,166.33,29.67,60.67],"earR":[110.0,24.33,57.33,73.0],"eyeR":[115.0,83.0,30.0,34.0],"head":[47.0,45.0,126.0,110.0],"tail":[136.33,215.0,28.0,21.33],"tail2":[154.0,199.33,29.0,30.67],"tail3":[166.0,178.33,17.67,27.67]},{"body":[69.0,145.0,82.0,99.0],"legL":[75.0,217.0,32.0,45.0],"armL":[60.0,166.67,30.0,60.33],"earL":[46.0,40.0,40.0,40.0],"eyeL":[75.0,83.0,30.0,34.0],"legR":[113.0,217.0,32.0,45.0],"armR":[130.33,166.33,29.67,60.67],"earR":[134.0,40.0,40.0,40.0],"eyeR":[115.0,83.0,30.0,34.0],"head":[47.0,45.0,126.0,110.0],"tail":[135.0,221.0,22.0,22.0]},{"body":[69.0,145.0,82.0,99.0],"legL":[75.0,217.0,32.0,45.0],"armL":[60.0,166.67,30.0,60.33],"earL":[29.67,33.33,65.0,66.33],"eyeL":[74.0,82.0,32.0,36.0],"legR":[113.0,217.0,32.0,45.0],"armR":[130.33,166.33,29.67,60.67],"earR":[125.0,33.67,65.33,66.0],"eyeR":[114.0,82.0,32.0,36.0],"head":[47.0,45.0,126.0,110.0],"collar":[78.33,145.67,63.33,18.33],"bell":[98.33,150.67,23.33,23.67],"tail":[134.33,200.33,28.33,31.67]},{"body":[69.0,145.0,82.0,99.0],"legL":[75.0,217.0,32.0,45.0],"armL":[60.0,166.67,30.0,60.33],"earL":[29.67,41.67,65.0,58.0],"eyeL":[74.0,82.0,32.0,36.0],"legR":[113.0,217.0,32.0,45.0],"armR":[130.33,166.33,29.67,60.67],"earR":[125.0,41.67,65.33,58.0],"eyeR":[114.0,82.0,32.0,36.0],"head":[47.0,45.0,126.0,110.0],"collar":[78.33,145.67,63.33,18.33],"bell":[102.33,155.33,15.33,15.33],"tail":[134.33,200.33,28.33,31.67]}];
function carga(i){if(pide[i])return pide[i];const u={};for(const k in MED[i])u[k]=[...MED[i][k],`img/mz/${i}-${k}.webp`];
  return pide[i]=Promise.all(Object.values(u).map(v=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=()=>no(new Error(v[4]));m.src=v[4]}))).then(L=>{carga.ya=(carga.ya||[]).concat(L);P[i]=u;cambia(i)}).catch(e=>{delete pide[i];hc(e)})}
/* las que ya estaban en pantalla se cambian ahí mismo, con su ropa puesta */
function cambia(i){const c=MZ_SPECIES.list[i].col.fur;document.querySelectorAll("svg.mz,svg.chr").forEach(v=>{try{if(v.querySelector("image")||!v.querySelector(`.mz-body [fill="${c}"]`))return;const t=document.createElement("div");t.innerHTML=viste(v.outerHTML,P[i]);const n=t.firstElementChild;if(n&&n.querySelector("image"))v.replaceWith(n)}catch(e){hc(e)}})}
window.MZ3={carga,P};
const av=()=>{const p=window.S&&S.profile||typeof S!=="undefined"&&S.profile;return (((p&&p.av)|0)%4+4)%4};carga(av());
})();
