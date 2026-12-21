(()=>{var Tt=Object.create;var ct=Object.defineProperty;var Bt=Object.getOwnPropertyDescriptor;var It=Object.getOwnPropertyNames;var xt=Object.getPrototypeOf,zt=Object.prototype.hasOwnProperty;var Rt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(s){throw t=0,s}};var Mt=(e,t,s,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of It(t))!zt.call(e,r)&&r!==s&&ct(e,r,{get:()=>t[r],enumerable:!(n=Bt(t,r))||n.enumerable});return e};var Ct=(e,t,s)=>(s=e!=null?Tt(xt(e)):{},Mt(t||!e||!e.__esModule?ct(s,"default",{value:e,enumerable:!0}):s,e));var lt=Rt((Nt,ft)=>{"use strict";function g(e){if(this.size=e|0,this.size<=1||(this.size&this.size-1)!==0)throw new Error("FFT size must be a power of two and bigger than 1");this._csize=e<<1;for(var t=new Array(this.size*2),s=0;s<t.length;s+=2){let c=Math.PI*s/this.size;t[s]=Math.cos(c),t[s+1]=-Math.sin(c)}this.table=t;for(var n=0,r=1;this.size>r;r<<=1)n++;this._width=n%2===0?n-1:n,this._bitrev=new Array(1<<this._width);for(var o=0;o<this._bitrev.length;o++){this._bitrev[o]=0;for(var i=0;i<this._width;i+=2){var a=this._width-i-2;this._bitrev[o]|=(o>>>i&3)<<a}}this._out=null,this._data=null,this._inv=0}ft.exports=g;g.prototype.fromComplexArray=function(t,s){for(var n=s||new Array(t.length>>>1),r=0;r<t.length;r+=2)n[r>>>1]=t[r];return n};g.prototype.createComplexArray=function(){let t=new Array(this._csize);for(var s=0;s<t.length;s++)t[s]=0;return t};g.prototype.toComplexArray=function(t,s){for(var n=s||this.createComplexArray(),r=0;r<n.length;r+=2)n[r]=t[r>>>1],n[r+1]=0;return n};g.prototype.completeSpectrum=function(t){for(var s=this._csize,n=s>>>1,r=2;r<n;r+=2)t[s-r]=t[r],t[s-r+1]=-t[r+1]};g.prototype.transform=function(t,s){if(t===s)throw new Error("Input and output buffers must be different");this._out=t,this._data=s,this._inv=0,this._transform4(),this._out=null,this._data=null};g.prototype.realTransform=function(t,s){if(t===s)throw new Error("Input and output buffers must be different");this._out=t,this._data=s,this._inv=0,this._realTransform4(),this._out=null,this._data=null};g.prototype.inverseTransform=function(t,s){if(t===s)throw new Error("Input and output buffers must be different");this._out=t,this._data=s,this._inv=1,this._transform4();for(var n=0;n<t.length;n++)t[n]/=this.size;this._out=null,this._data=null};g.prototype._transform4=function(){var t=this._out,s=this._csize,n=this._width,r=1<<n,o=s/r<<1,i,a,c=this._bitrev;if(o===4)for(i=0,a=0;i<s;i+=o,a++){let l=c[a];this._singleTransform2(i,l,r)}else for(i=0,a=0;i<s;i+=o,a++){let l=c[a];this._singleTransform4(i,l,r)}var h=this._inv?-1:1,f=this.table;for(r>>=2;r>=2;r>>=2){o=s/r<<1;var _=o>>>2;for(i=0;i<s;i+=o)for(var m=i+_,b=i,u=0;b<m;b+=2,u+=r){let l=b,v=l+_,d=v+_,p=d+_,y=t[l],F=t[l+1],A=t[v],w=t[v+1],T=t[d],B=t[d+1],I=t[p],x=t[p+1],z=y,R=F,M=f[u],C=h*f[u+1],D=A*M-w*C,V=A*C+w*M,$=f[2*u],K=h*f[2*u+1],G=T*$-B*K,H=T*K+B*$,J=f[3*u],Q=h*f[3*u+1],U=I*J-x*Q,W=I*Q+x*J,X=z+G,E=R+H,S=z-G,Y=R-H,Z=D+U,N=V+W,P=h*(D-U),j=h*(V-W),L=X+Z,k=E+N,O=X-Z,tt=E-N,rt=S+j,st=Y-P,nt=S-j,et=Y+P;t[l]=L,t[l+1]=k,t[v]=rt,t[v+1]=st,t[d]=O,t[d+1]=tt,t[p]=nt,t[p+1]=et}}};g.prototype._singleTransform2=function(t,s,n){let r=this._out,o=this._data,i=o[s],a=o[s+1],c=o[s+n],h=o[s+n+1],f=i+c,_=a+h,m=i-c,b=a-h;r[t]=f,r[t+1]=_,r[t+2]=m,r[t+3]=b};g.prototype._singleTransform4=function(t,s,n){let r=this._out,o=this._data,i=this._inv?-1:1,a=n*2,c=n*3,h=o[s],f=o[s+1],_=o[s+n],m=o[s+n+1],b=o[s+a],u=o[s+a+1],l=o[s+c],v=o[s+c+1],d=h+b,p=f+u,y=h-b,F=f-u,A=_+l,w=m+v,T=i*(_-l),B=i*(m-v),I=d+A,x=p+w,z=y+B,R=F-T,M=d-A,C=p-w,D=y-B,V=F+T;r[t]=I,r[t+1]=x,r[t+2]=z,r[t+3]=R,r[t+4]=M,r[t+5]=C,r[t+6]=D,r[t+7]=V};g.prototype._realTransform4=function(){var t=this._out,s=this._csize,n=this._width,r=1<<n,o=s/r<<1,i,a,c=this._bitrev;if(o===4)for(i=0,a=0;i<s;i+=o,a++){let ot=c[a];this._singleRealTransform2(i,ot>>>1,r>>>1)}else for(i=0,a=0;i<s;i+=o,a++){let ot=c[a];this._singleRealTransform4(i,ot>>>1,r>>>1)}var h=this._inv?-1:1,f=this.table;for(r>>=2;r>=2;r>>=2){o=s/r<<1;var _=o>>>1,m=_>>>1,b=m>>>1;for(i=0;i<s;i+=o)for(var u=0,l=0;u<=b;u+=2,l+=r){var v=i+u,d=v+m,p=d+m,y=p+m,F=t[v],A=t[v+1],w=t[d],T=t[d+1],B=t[p],I=t[p+1],x=t[y],z=t[y+1],R=F,M=A,C=f[l],D=h*f[l+1],V=w*C-T*D,$=w*D+T*C,K=f[2*l],G=h*f[2*l+1],H=B*K-I*G,J=B*G+I*K,Q=f[3*l],U=h*f[3*l+1],W=x*Q-z*U,X=x*U+z*Q,E=R+H,S=M+J,Y=R-H,Z=M-J,N=V+W,P=$+X,j=h*(V-W),L=h*($-X),k=E+N,O=S+P,tt=Y+L,rt=Z-j;if(t[v]=k,t[v+1]=O,t[d]=tt,t[d+1]=rt,u===0){var st=E-N,nt=S-P;t[p]=st,t[p+1]=nt;continue}if(u!==b){var et=Y,_t=-Z,mt=E,vt=-S,dt=-h*L,pt=-h*j,bt=-h*P,gt=-h*N,wt=et+dt,yt=_t+pt,At=mt+gt,Ft=vt-bt,at=i+m-u,ht=i+_-u;t[at]=wt,t[at+1]=yt,t[ht]=At,t[ht+1]=Ft}}}};g.prototype._singleRealTransform2=function(t,s,n){let r=this._out,o=this._data,i=o[s],a=o[s+n],c=i+a,h=i-a;r[t]=c,r[t+1]=0,r[t+2]=h,r[t+3]=0};g.prototype._singleRealTransform4=function(t,s,n){let r=this._out,o=this._data,i=this._inv?-1:1,a=n*2,c=n*3,h=o[s],f=o[s+n],_=o[s+a],m=o[s+c],b=h+_,u=h-_,l=f+m,v=i*(f-m),d=b+l,p=u,y=-v,F=b-l,A=u,w=v;r[t]=d,r[t+1]=0,r[t+2]=p,r[t+3]=y,r[t+4]=F,r[t+5]=0,r[t+6]=A,r[t+7]=w}});var ut=Ct(lt(),1),it=class e{_inputLength;_fft;_bufferSupplier;_paddedInputBuffer;_transformBuffer;_inverseBuffer;static forFloat32Array(t){return new e(t,s=>new Float32Array(s))}static forFloat64Array(t){return new e(t,s=>new Float64Array(s))}static forNumberArray(t){return new e(t,s=>Array(s))}constructor(t,s){if(t<1)throw new Error("Input length must be at least one");this._inputLength=t,this._fft=new ut.default(Et(2*t)),this._bufferSupplier=s,this._paddedInputBuffer=this._bufferSupplier(this._fft.size),this._transformBuffer=this._bufferSupplier(2*this._fft.size),this._inverseBuffer=this._bufferSupplier(2*this._fft.size)}get inputLength(){return this._inputLength}autocorrelate(t,s=this._bufferSupplier(t.length)){if(t.length!==this._inputLength)throw new Error(`Input must have length ${this._inputLength} but had length ${t.length}`);for(let r=0;r<t.length;r++)this._paddedInputBuffer[r]=t[r];for(let r=t.length;r<this._paddedInputBuffer.length;r++)this._paddedInputBuffer[r]=0;this._fft.realTransform(this._transformBuffer,this._paddedInputBuffer),this._fft.completeSpectrum(this._transformBuffer);let n=this._transformBuffer;for(let r=0;r<n.length;r+=2)n[r]=n[r]*n[r]+n[r+1]*n[r+1],n[r+1]=0;this._fft.inverseTransform(this._inverseBuffer,this._transformBuffer);for(let r=0;r<t.length;r++)s[r]=this._inverseBuffer[2*r];return s}};function Dt(e){let t=[],s=!1,n=-1/0,r=-1;for(let o=1;o<e.length-1;o++)e[o-1]<=0&&e[o]>0?(s=!0,r=o,n=e[o]):e[o-1]>0&&e[o]<=0?(s=!1,r!==-1&&t.push(r)):s&&e[o]>n&&(n=e[o],r=o);return t}function Vt(e,t){let[s,n,r]=[e-1,e,e+1],[o,i,a]=[t[s],t[n],t[r]],c=o/2-i+a/2,h=-(o/2)*(n+r)+i*(s+r)-a/2*(s+n),f=o*n*r/2-i*s*r+a*s*n/2,_=-h/(2*c),m=c*_*_+h*_+f;return[_,m]}var q=class e{_autocorrelator;_nsdfBuffer;_clarityThreshold=.9;_minVolumeAbsolute=0;_maxInputAmplitude=1;static forFloat32Array(t){return new e(t,s=>new Float32Array(s))}static forFloat64Array(t){return new e(t,s=>new Float64Array(s))}static forNumberArray(t){return new e(t,s=>Array(s))}constructor(t,s){this._autocorrelator=new it(t,s),this._nsdfBuffer=s(t)}get inputLength(){return this._autocorrelator.inputLength}set clarityThreshold(t){if(!Number.isFinite(t)||t<=0||t>1)throw new Error("clarityThreshold must be a number in the range (0, 1]");this._clarityThreshold=t}set minVolumeAbsolute(t){if(!Number.isFinite(t)||t<0||t>this._maxInputAmplitude)throw new Error(`minVolumeAbsolute must be a number in the range [0, ${this._maxInputAmplitude}]`);this._minVolumeAbsolute=t}set minVolumeDecibels(t){if(!Number.isFinite(t)||t>0)throw new Error("minVolumeDecibels must be a number <= 0");this._minVolumeAbsolute=this._maxInputAmplitude*10**(t/10)}set maxInputAmplitude(t){if(!Number.isFinite(t)||t<=0)throw new Error("maxInputAmplitude must be a number > 0");this._maxInputAmplitude=t}findPitch(t,s){if(this._belowMinimumVolume(t))return[0,0];this._nsdf(t);let n=Dt(this._nsdfBuffer);if(n.length===0)return[0,0];let r=Math.max(...n.map(c=>this._nsdfBuffer[c])),o=n.find(c=>this._nsdfBuffer[c]>=this._clarityThreshold*r),[i,a]=Vt(o,this._nsdfBuffer);return[s/i,Math.min(a,1)]}_belowMinimumVolume(t){if(this._minVolumeAbsolute===0)return!1;let s=0;for(let n=0;n<t.length;n++)s+=t[n]**2;return Math.sqrt(s/t.length)<this._minVolumeAbsolute}_nsdf(t){this._autocorrelator.autocorrelate(t,this._nsdfBuffer);let s=2*this._nsdfBuffer[0],n;for(n=0;n<this._nsdfBuffer.length&&s>0;n++)this._nsdfBuffer[n]=2*this._nsdfBuffer[n]/s,s-=t[n]**2+t[t.length-n-1]**2;for(;n<this._nsdfBuffer.length;n++)this._nsdfBuffer[n]=0}};function Et(e){return e--,e|=e>>1,e|=e>>2,e|=e>>4,e|=e>>8,e|=e>>16,e++,e}window.PitchDetector=q;})();

/* ===== v37 · la app te escucha (reconocimiento de voz) + curva de tonos en chino ===== */
(function(){
  const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
  const LOC={tr:"tr-TR",ar:"ar-SA",zh:"zh-CN",en:"en-US",fr:"fr-FR"};
  const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  const WAVE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4"/></svg>';
  const H={};window.H37=H;

  /* ---------- comparar lo que dijiste con la frase ---------- */
  function normAr(t){return t.replace(/[ً-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي")}
  function normTok(l,w){
    w=String(w||"");
    if(l==="tr")w=w.toLocaleLowerCase("tr-TR");else w=w.toLowerCase();
    if(l==="ar")w=normAr(w);
    return w.replace(/[^\p{L}\p{N}]+/gu,"")}
  function tokens(l,t){
    t=String(t||"").replace(/\{|\}/g,"");
    if(l==="zh")return [...t].filter(c=>/\p{L}|\p{N}/u.test(c)).map(c=>({raw:c,n:c}));
    return t.split(/\s+/).filter(Boolean).map(raw=>({raw,n:normTok(l,raw)})).filter(x=>x.n)}
  function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);
    for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
  const fold=w=>String(w).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
  const NUM={tr:"sıfır bir iki üç dört beş altı yedi sekiz dokuz on",en:"zero one two three four five six seven eight nine ten",fr:"zéro un deux trois quatre cinq six sept huit neuf dix",ar:"صفر واحد اثنان ثلاثة أربعة خمسة ستة سبعة ثمانية تسعة عشرة",zh:"零一二三四五六七八九十"};
  function numW(l,d){const a=l==="zh"?[...NUM.zh]:(NUM[l]||"").split(" ");return a[+d]!=null?normTok(l,a[+d]):d}
  function sim(a,b){if(a===b)return 1;if(fold(a)===fold(b))return .99;const d=lev(a,b);return 1-d/Math.max(a.length,b.length)}
  /* alineación tipo LCS con coincidencias aproximadas */
  function compare(l,target,heard){
    const T=tokens(l,target),R=tokens(l,heard).map(x=>/^\d{1,2}$/.test(x.n)&&+x.n<=10?{raw:x.raw,n:numW(l,x.n)}:x),m=T.length,n=R.length;
    const sc=(i,j)=>{const s=sim(T[i].n,R[j].n);return s>=.98?2:s>=.6?1:0};
    const D=Array.from({length:m+1},()=>new Array(n+1).fill(0));
    for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--){const s=sc(i,j);D[i][j]=Math.max(D[i+1][j],D[i][j+1],s?D[i+1][j+1]+s:0)}
    const res=T.map(t=>({raw:t.raw,st:"miss"}));let i=0,j=0;
    while(i<m&&j<n){const s=sc(i,j);if(s&&D[i][j]===D[i+1][j+1]+s){res[i].st=s===2?"ok":"near";i++;j++}else if(D[i+1][j]>=D[i][j+1])i++;else j++}
    const pts=res.reduce((a,r)=>a+(r.st==="ok"?1:r.st==="near"?.8:0),0);
    let score=m?pts/m:0;
    /* respaldo: frase completa sin espacios (el dictado a veces junta o separa palabras) */
    const J=x=>fold(x.map(t=>t.n).join(""));const js=T.length&&R.length?sim(J(T),J(R)):0;
    if(js>=.8&&js>score){score=js;res.forEach(r=>{if(r.st==="miss")r.st="near"})}
    return {res,score}}
  H.compare=compare;

  /* ---------- reconocimiento ---------- */
  let rec=null;
  let tmr=[];const clr=()=>{tmr.forEach(clearTimeout);tmr=[]};
  function stopRec(soft){clr();if(!soft)H.rec=false;if(soft&&rec){try{rec.stop();return}catch(e){window.__hc&&__hc(e)}}try{rec&&rec.abort()}catch(e){window.__hc&&__hc(e)}rec=null;try{window.H44&&H44.sess('playback')}catch(_){window.__hc&&__hc(_)};}
  function listen(l,target,cb){
    stopRec();
    if(!SRC){cb({err:"nosupport"});return}
    try{if(typeof stopAudio==="function")stopAudio();else if(typeof audStop==="function")audStop()}catch(e){window.__hc&&__hc(e)}
    H.rec=true;try{window.H44&&H44.sess('play-and-record')}catch(_){window.__hc&&__hc(_)}
    let tries=0;
    const begin=()=>{
    const r=new SRC();rec=r;r.lang=LOC[l]||"en-US";r.interimResults=true;r.maxAlternatives=5;r.continuous=false;
    let best=null,last="",done=false;const t0=Date.now();
    const end=()=>{H.rec=false;try{window.H44&&H44.sess('playback')}catch(_){window.__hc&&__hc(_)}};
    r.onresult=e=>{
      /* iPhone parte la frase en varios resultados: se juntan todos */
      const N=e.results.length,head=[];for(let k=0;k<N-1;k++)head.push(e.results[k][0].transcript);
      const res=e.results[N-1],pre=head.join(" ");
      last=(pre+" "+res[0].transcript).trim();
      const alts=[];for(let k=0;k<res.length;k++)alts.push((pre+" "+res[k].transcript).trim());
      cb({interim:last});
      for(const a of alts){const c=compare(l,target,a);if(!best||c.score>best.score||(res.isFinal&&c.score>=best.score))best={...c,heard:a}}
      /* corte automático: frase completa, o silencio tras hablar */
      clr();const soft=()=>{if(rec===r)try{r.stop()}catch(_){window.__hc&&__hc(_)}};
      if(best&&best.score>=.99)tmr.push(setTimeout(soft,500));
      else if(res.isFinal)tmr.push(setTimeout(soft,900));
      else tmr.push(setTimeout(soft,1800));
      tmr.push(setTimeout(soft,12000));
    };
    r.onerror=e=>{clr();if(done)return;
      /* el iPhone a veces falla al primer intento justo después de sonar audio: se reintenta solo */
      if(!last&&tries<1&&Date.now()-t0<1500&&/no-speech|aborted|audio-capture|network/.test(e.error||"")){done=true;tries++;setTimeout(begin,350);return}
      done=true;rec=null;end();cb({err:e.error||"error"})};
    r.onend=()=>{clr();if(done)return;
      if(!last&&tries<1&&Date.now()-t0<1200){done=true;tries++;setTimeout(begin,350);return}
      done=true;rec=null;end();
      if(!best&&last){const c=compare(l,target,last);best={...c,heard:last}}
      cb(best?{final:best}:{err:"no-speech"})};
    try{r.start();if(!tries)cb({start:true});tmr.push(setTimeout(()=>{if(rec===r&&!last)try{r.stop()}catch(_){window.__hc&&__hc(_)}},8000))}catch(e){done=true;end();cb({err:"start"})}
    };
    /* pausa corta: en iPhone el micrófono no capta bien si arranca justo cuando acaba de sonar algo */
    setTimeout(begin,250);
  }

  H.listen=listen;H.stopRec=stopRec;H.SRC=!!SRC;
  /* ---------- paso «Habla» ---------- */
  const ERR={"not-allowed":"Harf no tiene permiso para usar el micrófono. En iPhone: Ajustes → Safari → Micrófono → Permitir.","service-not-allowed":"El reconocimiento de voz está apagado. En iPhone: Ajustes → General → Teclado → Activar dictado.","no-speech":"No te oí. Toca el micrófono y habla cerca del teléfono.","audio-capture":"No encontré micrófono.","network":"El reconocimiento de voz necesita internet.","nosupport":"Este navegador no reconoce voz. Usa Safari o Chrome.","start":"No pude abrir el micrófono. Intenta otra vez.","aborted":"Se canceló. Toca el micrófono otra vez."};
  function sayStep(){try{const s=lesson&&tab==="path"&&lesson.steps[lesson.i];return s&&s.k==="say"?s:null}catch(e){return null}}
  function sayState(){lesson.x=lesson.x||{};return lesson.x.sr=lesson.x.sr||{}}
  function chips(r){return r.res.map(t=>`<span class="srw ${t.st}">${esc(t.raw)}</span>`).join(S.lang==="zh"?"":" ")}
  function verdict(sc){return sc>=.8?["¡Te entendí perfecto!","good"]:sc>=.45?["Casi. Revisa las palabras en amarillo y rojo.","meh"]:["No se entendió bien. Escucha y vuelve a intentar.","bad"]}
  function decorateSay(){
    const s=sayStep();if(!s||!SRC)return;
    const u=LU(),sen=u.s[s.si];if(!sen)return;
    const st=sayState(),stage=document.querySelector(".lesson .stage")||document.querySelector(".stage");if(!stage)return;
    const box=stage.querySelector(".saywait")||stage.querySelector(".sayans");if(!box)return;
    const dir=S.lang==="ar"?' dir="rtl"':"";
    let html="";
    if(st.res){
      const [v,c]=verdict(st.res.score),n=st.res.res.filter(x=>x.st==="ok").length;
      html=`<div class="srbox"><div class="srline ${S.lang}"${dir} lang="${S.lang}">${chips(st.res)}</div>
        ${S.rom||(typeof ROMHIDE!=="undefined"&&ROMHIDE)?`<div class="srrom">${esc(sen[1])}</div>`:""}
        <div class="srv ${c}"><b>${v}</b><span>${n} de ${st.res.res.length} ${S.lang==="zh"?"caracteres":"palabras"} · te entendí: «${esc(st.res.heard)}»</span></div>
        <div class="srbtns"><button class="srmic sm" data-sr="go" aria-label="Decirlo otra vez">${MIC}</button>${say(sen[0])}${say(sen[0],true,"Lento",true)}${S.lang==="zh"?`<button class="btn sec srtone" data-tlab="${esc(sen[0])}">${WAVE}Ver mi tono</button>`:""}</div></div>`;
    }else{
      const on=st.on;
      html=`<div class="srbox"><button class="srmic ${on?"on":""}" data-sr="go" aria-label="${on?"Escuchando":"Toca y habla"}">${MIC}</button>
        <p class="srhint">${on?(st.interim?`<span class="${S.lang}"${dir}>${esc(st.interim)}</span>`:"Te escucho… cuando termines, paro solo."):st.err?esc(ERR[st.err]||ERR.start):"Toca el micrófono y dilo completo. Cuando termines de hablar, yo paro y te califico."}</p></div>`;
    }
    box.outerHTML=html;
    const d=document.querySelector(".dock");
    if(d){
      if(st.res){const k=st.res.score>=.8?2:st.res.score>=.45?1:0;
        d.innerHTML=`<div class="row"><button class="btn sec" data-sr="go">Otra vez</button><button class="btn x2" data-sr="next" data-k="${k}">Continuar</button></div>`}
      else if(!st.on){const b=d.querySelector('[data-act="sayrev"]');if(b){b.classList.add("sec");b.innerHTML=`${SPK}Escuchar primero`}}
    }
  }
  function go_(){const s=sayStep();if(!s)return;const sen=LU().s[s.si],st=sayState();
    st.on=true;st.err=null;st.interim="";st.res=null;render();
    listen(S.lang,sen[0],ev=>{if(sayStep()!==s)return;
      if(ev.interim!=null){st.interim=ev.interim;const h=document.querySelector(".srhint");if(h)h.innerHTML=`<span class="${S.lang}" ${S.lang==="ar"?'dir="rtl"':""}>${esc(ev.interim)}</span>`;return}
      if(ev.start)return;
      st.on=false;
      if(ev.err){st.err=ev.err;render();return}
      if(ev.final){st.res=ev.final;try{sfx(ev.final.score>=.8?"ok":ev.final.score>=.45?"part":"no")}catch(e){window.__hc&&__hc(e)}render()}
    })}
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-sr]");if(!b)return;e.preventDefault();e.stopPropagation();
    const a=b.dataset.sr;
    if(a==="go"){const st=sayStep()&&sayState();if(st&&st.on){stopRec(true);return}go_()}
    else if(a==="next"){const s=sayStep();if(!s)return;stopRec();lesson.say=lesson.say||{};lesson.say[s.si]=+b.dataset.k;lesson.x.sr=null;go(1)}
  },true);

  /* ---------- laboratorio de tonos (chino) ---------- */
  function contour(buf,sr){
    if(!window.PitchDetector)return [];
    const N=2048,hop=Math.round(sr*.01),det=PitchDetector.forFloat32Array(N),out=[];
    for(let i=0;i+N<buf.length;i+=hop){const fr=buf.subarray(i,i+N);let e=0;for(let k=0;k<N;k+=4)e+=fr[k]*fr[k];
      if(e/(N/4)<2e-5){out.push(null);continue}
      const [f,c]=det.findPitch(fr,sr);out.push(c>.82&&f>70&&f<500?f:null)}
    return out}
  function shape(c){
    let a=c.findIndex(x=>x),b=c.length-1;while(b>=0&&!c[b])b--;if(a<0||b-a<4)return null;
    const seg=c.slice(a,b+1),st=seg.map(f=>f?12*Math.log2(f):null),v=st.filter(x=>x!=null).sort((p,q)=>p-q),med=v[v.length>>1];
    const P=40,res=[];for(let k=0;k<P;k++){const x=k/(P-1)*(st.length-1);let y=null,r=0;
      while(y==null&&r<st.length){for(const d of [0,-r,r]){const q=Math.round(x)+d;if(q>=0&&q<st.length&&st[q]!=null){y=st[q];break}}r++}
      res.push(y==null?0:y-med)}
    for(let pass=0;pass<3;pass++)for(let k=1;k<P-1;k++)res[k]=(res[k-1]+res[k]*2+res[k+1])/4;
    return res}
  function corr(a,b){const n=a.length,ma=a.reduce((s,x)=>s+x,0)/n,mb=b.reduce((s,x)=>s+x,0)/n;let p=0,qa=0,qb=0;
    for(let i=0;i<n;i++){p+=(a[i]-ma)*(b[i]-mb);qa+=(a[i]-ma)**2;qb+=(b[i]-mb)**2}return qa&&qb?p/Math.sqrt(qa*qb):0}
  let actx=null;function AC(){if(!actx){const C=window.AudioContext||window.webkitAudioContext;if(C)actx=new C()}return actx}
  async function modelShape(text){
    const hit=audHit(S.lang,text);if(!hit)return null;
    const j=await audBundle(S.lang,hit[0]);if(!j||!j[hit[1]])return null;
    const bin=atob(j[hit[1]]),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
    const ac=AC();if(!ac)return null;
    const ab=await new Promise((ok,ko)=>{const p=ac.decodeAudioData(u8.buffer,ok,ko);if(p&&p.then)p.then(ok,ko)});
    return shape(contour(ab.getChannelData(0),ab.sampleRate))}
  async function recordShape(sec){
    const ac=AC();if(!ac)throw new Error("noac");if(ac.state==="suspended")await ac.resume();
    try{window.H44&&H44.sess('play-and-record')}catch(_){window.__hc&&__hc(_)}
    const ms=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
    const src=ac.createMediaStreamSource(ms),pr=ac.createScriptProcessor(4096,1,1),chunks=[];
    pr.onaudioprocess=e=>chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));
    src.connect(pr);pr.connect(ac.destination);
    await new Promise(r=>setTimeout(r,sec*1000));
    pr.disconnect();src.disconnect();ms.getTracks().forEach(t=>t.stop());try{window.H44&&H44.sess('playback')}catch(_){window.__hc&&__hc(_)};
    const len=chunks.reduce((a,c)=>a+c.length,0),buf=new Float32Array(len);let o=0;for(const c of chunks){buf.set(c,o);o+=c.length}
    return shape(contour(buf,ac.sampleRate))}
  function draw(cv,model,mine){
    const g=cv.getContext("2d"),W=cv.width,Hh=cv.height,dpr=W/cv.clientWidth||2;g.clearRect(0,0,W,Hh);
    g.strokeStyle="rgba(17,17,17,.12)";g.lineWidth=1*dpr;for(let k=1;k<4;k++){const y=Hh*k/4;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
    const all=[...(model||[]),...(mine||[])],mx=Math.max(4,...all.map(Math.abs));
    const line=(c,col,w,dash)=>{if(!c)return;g.strokeStyle=col;g.lineWidth=w*dpr;g.setLineDash(dash?[6*dpr,5*dpr]:[]);g.lineJoin="round";g.lineCap="round";g.beginPath();
      c.forEach((y,i)=>{const X=12*dpr+(W-24*dpr)*i/(c.length-1),Y=Hh/2-y/mx*(Hh/2-14*dpr);i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke()};
    line(model,"#111",5,false);line(mine,"#FF4FA0",5,true);g.setLineDash([])}
  function openLab(text){
    closeLab();
    const py=(()=>{try{const w=(LU().v||[]).find(v=>v[0]===text)||(LU().s||[]).find(v=>v[0]===text);return w?w[1]:""}catch(e){return""}})();
    const el=document.createElement("div");el.className="tlab";el.innerHTML=`<div class="tlab-sc" data-tl="x"></div><div class="tlab-p" role="dialog" aria-label="Laboratorio de tonos">
      <div class="tlab-h"><div><b class="zh">${esc(text)}</b>${py?`<span>${esc(py)}</span>`:""}</div><button class="tlab-x" data-tl="x" aria-label="Cerrar">${XI}</button></div>
      <canvas width="680" height="300"></canvas>
      <div class="tlab-lg"><span><i class="m"></i>Nativo</span><span><i class="y"></i>Tú</span></div>
      <p class="tlab-v">Escucha la grabación y luego graba tu voz. Fíjate si tu línea sube y baja igual que la negra.</p>
      <div class="tlab-b"><button class="btn sec" data-tl="play">${SPK}Escuchar</button><button class="btn" data-tl="rec">${MIC}Grabar</button></div></div>`;
    document.body.appendChild(el);H.lab={el,text,model:null,mine:null};
    const cv=el.querySelector("canvas");draw(cv,null,null);
    modelShape(text).then(m=>{if(!H.lab||H.lab.el!==el)return;H.lab.model=m;draw(cv,m,H.lab.mine);if(!m)el.querySelector(".tlab-v").textContent="No tengo la curva de esta grabación, pero puedes grabarte y ver tu tono."}).catch(()=>{});
  }
  function closeLab(){if(H.lab){H.lab.el.remove();H.lab=null}}
  H.openLab=openLab;
  document.addEventListener("click",async e=>{
    const o=e.target.closest("[data-tlab]");if(o){e.preventDefault();e.stopPropagation();openLab(o.dataset.tlab);return}
    const b=e.target.closest("[data-tl]");if(!b||!H.lab)return;e.preventDefault();e.stopPropagation();
    const a=b.dataset.tl,L=H.lab,cv=L.el.querySelector("canvas"),v=L.el.querySelector(".tlab-v");
    if(a==="x")closeLab();
    else if(a==="play")speak(L.text);
    else if(a==="rec"){if(L.busy)return;L.busy=true;b.classList.add("on");
      const sec=Math.min(3.2,1.4+[...L.text].length*.45);let n=Math.ceil(sec);v.textContent=`Habla ahora… ${n}`;
      const iv=setInterval(()=>{n--;if(n>0)v.textContent=`Habla ahora… ${n}`},1000);
      try{const m=await recordShape(sec);clearInterval(iv);L.mine=m;draw(cv,L.model,m);
        if(!m)v.textContent="No te oí bien. Graba otra vez, más cerca del teléfono.";
        else if(L.model){const r=corr(L.model,m);v.innerHTML=r>.75?"<b>¡Muy parecido!</b> Tu tono sigue la forma del nativo.":r>.4?"<b>Más o menos.</b> La forma se parece, pero revisa dónde sube o baja.":"<b>Diferente.</b> Escucha otra vez y exagera la subida o la bajada."}
        else v.textContent="Listo. Esa es la forma de tu tono."}
      catch(err){clearInterval(iv);v.textContent=/NotAllowed|Permission/i.test(String(err&&err.name||err))?"Harf no tiene permiso para el micrófono. En iPhone: Ajustes → Safari → Micrófono → Permitir.":"No pude abrir el micrófono en este navegador."}
      L.busy=false;b.classList.remove("on")}
  },true);

  /* botón «Ver mi tono» en tarjetas y tonos (chino) */
  function decorateTone(){
    if(S.lang!=="zh"||!lesson||tab!=="path")return;const s=lesson.steps[lesson.i];if(!s)return;
    let txt=null;try{if((s.k==="card"||s.k==="tone")&&s.vi!=null)txt=LU().v[s.vi][0]}catch(e){window.__hc&&__hc(e)}
    if(!txt||document.querySelector(".srtone"))return;
    const host=document.querySelector(".stage .arow")||document.querySelector(".stage .lcenter");if(!host)return;
    const b=document.createElement("button");b.className="btn sec srtone";b.dataset.tlab=txt;b.innerHTML=`${WAVE}Ver mi tono`;host.appendChild(b)}

  const _r=render;render=function(){_r();try{decorateSay();decorateTone()}catch(e){console.warn(e)}};
  const _g=window.go;if(typeof _g==="function"){window.go=function(){stopRec();closeLab();return _g.apply(this,arguments)}}
})();
