#!/usr/bin/env python3
"""python3 muertos.py [--ver] index.html : quita de los <style> lo que nunca se aplica.
Una declaración está muerta si más adelante el MISMO selector vuelve a poner la MISMA propiedad con igual o mayor fuerza (!important)
en el mismo @media o fuera de todo @media. No adivina entre selectores distintos. Respeta los valores de respaldo (dvh, color-mix, -webkit-…)."""
import re,sys
RARO=re.compile(r'\b[dsl]v[hw]\b|color-mix|env\(|oklch|-webkit-|clamp\(|min\(|max\(|image-set|linear\(',re.I)
def partes(t,sep=','):
    o=[];n=0;q=None;a=0
    for i,c in enumerate(t):
        if q:
            if c==q and t[i-1]!='\\':q=None
        elif c in '"\'':q=c
        elif c in '([':n+=1
        elif c in ')]':n-=1
        elif c==sep and n==0:o.append(t[a:i]);a=i+1
    o.append(t[a:]);return o
def leer(css,ctx=(),i=0):
    """devuelve lista de nodos: ('r',sel,decl,ctx) | ('t',texto) | ('m',cab,hijos)"""
    L=[];n=len(css);a=i
    while i<n:
        c=css[i]
        if css.startswith('/*',i):
            j=css.find('*/',i);j=n if j<0 else j+2;L.append(('t',css[a:j]) if not css[a:i].strip() else ('c',css[a:j]));
            if L[-1][0]=='c':L.pop();css=css[:i]+css[j:];n=len(css);continue
            i=a=j;continue
        if c in '"\'':
            j=i+1
            while j<n and css[j]!=c:j+=2 if css[j]=='\\' else 1
            i=j+1;continue
        if c==';' and css[a:i].strip().startswith('@'):L.append(('t',css[a:i+1]));i=a=i+1;continue
        if c=='}':return L,i
        if c=='{':
            cab=css[a:i];h=cab.strip()
            if h.startswith('@') and re.match(r'@(media|supports|layer|container)',h):
                K,j=leer(css,ctx+(re.sub(r'\s+',' ',h),),i+1);
                if isinstance(j,tuple):raise SystemExit('raro')
                L.append(('m',cab,K));i=a=j+1;continue
            j=i+1;d=0;q=None
            while j<n:
                k=css[j]
                if q:
                    if k=='\\':j+=1
                    elif k==q:q=None
                elif k in '"\'':q=k
                elif k=='{':d+=1
                elif k=='}':
                    if d==0:break
                    d-=1
                j+=1
            L.append(('t',css[a:j+1]) if h.startswith('@') else ('r',cab,css[i+1:j],ctx));i=a=j+1;continue
        i+=1
    L.append(('t',css[a:]));return L,n
def norm(s):return re.sub(r'\s*([>+~,])\s*',r'\1',re.sub(r'\s+',' ',s.strip()))
def espec(t):
    """(ids, clases, etiquetas)"""
    a=b=c=0;t=re.sub(r'"[^"]*"|\'[^\']*\'','',t)
    while 1:
        m=re.search(r':(is|not|has|where|nth-child|nth-last-child|nth-of-type|lang|dir)\(',t)
        if not m:break
        i=m.end();d=1
        while d and i<len(t):d+={'(':1,')':-1}.get(t[i],0);i+=1
        if m[1] in('is','not','has'):e=max(espec(x) for x in partes(t[m.end():i-1]));a+=e[0];b+=e[1];c+=e[2]
        elif m[1]!='where':b+=1
        t=t[:m.start()]+t[i:]
    a+=len(re.findall(r'#[\w-]+',t));c+=len(re.findall(r'::[\w-]+',t));t=re.sub(r'::[\w-]+|#[\w-]+','',t)
    b+=len(re.findall(r'\.[\w-]+|\[[^\]]*\]|:[\w-]+',t));t=re.sub(r'\.[\w-]+|\[[^\]]*\]|:[\w-]+','',t);c+=len(re.findall(r'[A-Za-z][\w-]*',t));return(a,b,c)
def corto(s):
    """el selector sin los padres que siempre están (html.th-brut, :root, body) y su fuerza"""
    e=espec(s);return re.sub(r'^(?:(?:html)?(?:\.th-brut|:root)*(?:html)? )?(?:body )?','',s),e
def corre(hojas):
    vistos={};q=0;n=[0]
    def anota(L):
        for k in L:
            if k[0]=='m':anota(k[2])
            elif k[0]=='r':
                S=[norm(x) for x in partes(re.sub(r'/\*.*?\*/','',k[1],flags=re.S))];n[0]+=1
                if any('::' in x and '::before' not in x and '::after' not in x for x in S):continue
                for d in partes(re.sub(r'/\*.*?\*/','',k[2],flags=re.S),';'):
                    if ':' not in d or RARO.search(d):continue
                    p,v=d.split(':',1);f=(1 if '!important' in v.replace(' ','') else 0,)
                    for x in S:
                        c,e=corto(x);z=(c,p.strip().lower(),k[3]);w=f+e+(n[0],)
                        if w>vistos.get(z,((-1,),))[0]:vistos[z]=(w,)
    def baja(L):
        nonlocal q
        for x in range(len(L)-1,-1,-1):
            k=L[x]
            if k[0]=='m':
                baja(k[2])
                if not any(h[0]!='t' or h[1].strip() for h in k[2]):L[x]=('t','')
            elif k[0]=='r':
                S=[norm(p) for p in partes(re.sub(r'/\*.*?\*/','',k[1],flags=re.S))];D=partes(re.sub(r'/\*.*?\*/','',k[2],flags=re.S),';');N=[];ctx=k[3]
                for d in reversed(D):
                    if ':' not in d:
                        continue
                    p,v=d.split(':',1);p=p.strip().lower();imp='!important' in v.replace(' ','')
                    def muerta(s):
                        c,e=corto(s);w=(1 if imp else 0,)+e+(orden[id(k)],)
                        return any(z and z[0]>w for z in(vistos.get((c,p,())),vistos.get((c,p,ctx))))
                    if not p.startswith('--') and all(muerta(s) for s in S):q+=len(d)+1;continue
                    N.append(d)
                if N:L[x]=('r',k[1],';'.join(reversed(N)),ctx) if len(N)<len([d for d in D if ':' in d]) else k
                else:q+=len(k[1])+2;L[x]=('t','')
    A=[leer(h)[0] for h in hojas]
    orden={};o=[0]
    def num(L):
        for k in L:
            if k[0]=='m':num(k[2])
            elif k[0]=='r':o[0]+=1;orden[id(k)]=o[0]
    for L in A:num(L);anota(L)
    for L in reversed(A):baja(L)
    def esc(L):return ''.join(k[1] if k[0]=='t' else k[1]+'{'+(esc(k[2]) if k[0]=='m' else k[2])+'}' for k in L)
    return [esc(L) for L in A],q
if __name__=='__main__':
    f=[a for a in sys.argv[1:] if a[0]!='-'][0];s=open(f,encoding='utf-8').read();P=re.compile(r'(<style[^>]*>)(.*?)(</style>)',re.S)
    M=list(P.finditer(s));H,q=corre([m[2] for m in M]);it=iter(H);r=P.sub(lambda m:m[1]+next(it)+m[3],s);print('hojas',len(M),'quitado',q,'dif',len(s)-len(r))
    if '--ver' not in sys.argv:open(f,'w',encoding='utf-8').write(r)
