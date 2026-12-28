/* Harf · content/moncho3d.js · Las mascotas en 3D. El títere SVG sigue siendo el mismo (mismas medidas, gestos, ropa y movimiento);
   aquí solo se cambia cada pieza plana por su foto en 3D (img/mz/<n>.json, hechas en herramientas/taller/mascota.py).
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
function carga(i){if(pide[i])return pide[i];return pide[i]=fetch(`img/mz/${i}.json`).then(r=>{if(!r.ok)throw new Error("mz "+i);return r.json()}).then(async J=>{
    const u={};for(const k in J){const [x,y,w,h,b]=J[k],a=Uint8Array.from(atob(b),c=>c.charCodeAt(0));u[k]=[x,y,w,h,URL.createObjectURL(new Blob([a],{type:"image/webp"}))]}
    await Promise.all(Object.values(u).map(v=>{const m=new Image();m.src=v[4];return m.decode().catch(()=>{})}));P[i]=u;cambia(i)}).catch(e=>{delete pide[i];hc(e)})}
/* las que ya estaban en pantalla se cambian ahí mismo, con su ropa puesta */
function cambia(i){const c=MZ_SPECIES.list[i].col.fur;document.querySelectorAll("svg.mz,svg.chr").forEach(v=>{try{if(v.querySelector("image")||!v.querySelector(`.mz-body [fill="${c}"]`))return;const t=document.createElement("div");t.innerHTML=viste(v.outerHTML,P[i]);const n=t.firstElementChild;if(n&&n.querySelector("image"))v.replaceWith(n)}catch(e){hc(e)}})}
window.MZ3={carga,P};
const av=()=>{const p=window.S&&S.profile||typeof S!=="undefined"&&S.profile;return (((p&&p.av)|0)%4+4)%4};carga(av());
})();
