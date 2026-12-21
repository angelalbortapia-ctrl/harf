const {JSDOM,VirtualConsole}=require('jsdom');
const fs=require('fs');
module.exports=function load(file,opts={}){
  const path=require('path');let html=fs.readFileSync(file,'utf8');
  html=html.replace(/<script src="(content\/[^"]+)"><\/script>/g,(m,f)=>{const q=path.join(path.dirname(file),f);return fs.existsSync(q)?'<script>'+fs.readFileSync(q,'utf8').replace(/<\/script/g,'<\\/script')+'</script>':m});
  const errs=[];
  const vc=new VirtualConsole();
  vc.on('jsdomError',e=>errs.push(String(e.message||e).slice(0,300)));
  vc.on('error',e=>errs.push('console.error '+String(e).slice(0,300)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.org/harf/',virtualConsole:vc,
    beforeParse(w){
      w.speechSynthesis={getVoices:()=>[],speak(){},cancel(){},addEventListener(){},onvoiceschanged:null};
      w.SpeechSynthesisUtterance=function(){};
      w.matchMedia=()=>({matches:false,addEventListener(){},addListener(){},removeEventListener(){}});
      w.HTMLCanvasElement.prototype.getContext=()=>null;
      w.AudioContext=undefined;w.fetch=()=>Promise.reject(new Error('nofetch'));
      w.scrollTo=()=>{};const _gcs=w.getComputedStyle;w.getComputedStyle=function(el){return new Proxy({},{get:(t,k)=>k==='getPropertyValue'?()=>'':k==='display'?'block':''})};w.HTMLElement.prototype.scrollIntoView=function(){};
      w.IntersectionObserver=function(){return{observe(){},disconnect(){},unobserve(){}}};
      w.ResizeObserver=function(){return{observe(){},disconnect(){},unobserve(){}}};
      if(opts.ls)for(const k in opts.ls)w.localStorage.setItem(k,opts.ls[k]);
    }});
  return {dom,errs};
}
