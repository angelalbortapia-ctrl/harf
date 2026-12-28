#!/usr/bin/env python3
"""python3 sistema.py [--ver] archivo... : pasa los estilos al sistema único de Harf.
Letra: 13, 15, 17, 20, 26, 36. Esquinas: 12, 18, 28 (más el círculo). Sombras: --e1, --e2, --e3. Tiempos: .12, .2, .35 s.
Colores de interfaz: los 14 de abajo (lo que esté muy cerca de uno se vuelve ese). No toca dibujos ni escenas."""
import re,sys,math
LET=[(11.4,None),(13.6,13),(15.6,15),(18.6,17),(22.1,20),(30.1,26),(40.1,36)]
COL={'tinta':'#1C1915','tinta2':'#5A4F43','papel':'#FFFDF8','crema':'#F7F3EB','arena':'#EFE6D6','linea':'#E4DED2','terra':'#B44123','terra-d':'#8F3219','terra-l':'#F6E3DB','verde':'#13774A','verde-l':'#DDF0E2','oro':'#E0A93B','oro-l':'#FBF0D6','mar':'#1B6B7D'}
DIB=re.compile(r'mz|chr|svg|path|circle|h60-(win|shelf|rug|room)|v7[1-6]|scene|escena|stamp|es90|sello|confet|e12-|postal|caf|\.sv|flag|fla|cielo|agua|sol\b|luna|nube|moon|star|book|cup|e27|vid|qr|kbd|::|keyframes|from|to\b|^\s*\d+%|dark|noche',re.I)
def ok(h):
    h=h.lstrip('#');h=''.join(x*2 for x in h) if len(h)==3 else h
    r,g,b=[(lambda v:v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(0,2,4)]
    l=(.4122214708*r+.5363325363*g+.0514459929*b)**(1/3);m=(.2119034982*r+.6806995451*g+.1073969566*b)**(1/3);s=(.0883024619*r+.2817188376*g+.6299787005*b)**(1/3)
    return(.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s)
T={k:ok(v) for k,v in COL.items()}
LIM={'tinta':.13,'tinta2':.10,'papel':.022,'crema':.022,'arena':.03,'linea':.028,'terra':.06,'terra-d':.05,'terra-l':.035,'verde':.08,'verde-l':.045,'oro':.05,'oro-l':.032,'mar':.06}
def color(h):
    a=ok(h);d,k=min((math.dist(a,t)/LIM[k],k) for k,t in T.items());return COL[k] if d<=1 else h
n={}
def cu(k):n[k]=n.get(k,0)+1
def letra(v):
    x=float(v)
    for t,q in LET:
        if x<=t:
            if q is None:return v
            if q!=x:cu('letra')
            return str(q)
    return v
def esq(v):
    x=float(v)
    if x<7 or x>60:return v
    q=12 if x<=14.5 else 18 if x<=22 else 28
    if q!=x:cu('esquina')
    return str(q)
def seg(v):
    x=float(v)
    if x<=0 or x>.46:return v
    q='.12' if x<.17 else '.2' if x<.29 else '.35'
    if float(q)!=x:cu('tiempo')
    return q
def sombra(v):
    if 'inset' in v or 'var(' in v or v.strip()=='none':return v
    b=[]
    for c in re.split(r',(?![^(]*\))',v):
        p=re.findall(r'(?<![\w#.])-?\d*\.?\d+(?:px)?(?![\w%])',re.sub(r'rgba?\([^)]*\)|#[0-9A-Fa-f]+','',c));p=[float(x.replace('px','')) for x in p]
        if len(p)<3 or p[2]==0 or 'rgba' not in c:return v
        k=[float(x) for x in re.search(r'rgba\(([^)]*)\)',c).group(1).split(',')[:3]]
        if max(k)-min(k)>75 or max(k)>120:return v
        b.append(p[2])
    m=max(b);q='var(--e1)' if m<=26 else 'var(--e2)' if m<=46 else 'var(--e3)';cu('sombra');return q
def regla(m):
    sel,d=m.group(1),m.group(2);o=d
    dib=bool(DIB.search(re.sub(r'/\*.*?\*/','',sel,flags=re.S)))
    if not dib:
        d=re.sub(r'(font-size:)(\d+(?:\.\d+)?)(px)',lambda k:k[1]+letra(k[2])+k[3],d)
        d=re.sub(r'((?<![-\w])font:[^;}]*?)(\d+(?:\.\d+)?)(px)',lambda k:k[1]+letra(k[2])+k[3],d)
        d=re.sub(r'(border(?:-(?:top|bottom)-(?:left|right))?-radius:)([^;}!]+)',lambda k:k[1]+re.sub(r'(\d+(?:\.\d+)?)px',lambda z:esq(z[1])+'px',k[2]),d)
        d=re.sub(r'(box-shadow:)([^;}!]+)',lambda k:k[1]+sombra(k[2]),d)
        def cc(k):
            q=color(k[2])
            if q.lower()!=k[2].lower():cu('color')
            return k[1]+q
        d=re.sub(r'((?<![-\w])(?:color|background|background-color|border-color|border(?:-(?:top|bottom|left|right))?:[^;}#]*?|border-(?:top|bottom)-color)(?::|(?<=\s)))(#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3})(?![0-9A-Fa-f])',cc,d)
    d=re.sub(r'(transition:)([^;}!]+)',lambda k:k[1]+re.sub(r'(?<![\w.(,-])(\d*\.\d+)s\b',lambda z:seg(z[1])+'s',k[2]),d)
    return sel+'{'+d+'}'
def css(t):return re.sub(r'([^{}]*)\{([^{}]*)\}',regla,t)
if __name__=='__main__':
    for f in [a for a in sys.argv[1:] if a[0]!='-']:
        s=open(f,encoding='utf-8').read();n.clear()
        if f.endswith('.html'):r=re.sub(r'(<style[^>]*>)(.*?)(</style>)',lambda m:m[1]+css(m[2])+m[3],s,flags=re.S)
        else:r=re.sub(r'(textContent=`)(.*?)(`)',lambda m:m[1]+(css(m[2]) if '${' not in re.sub(r'\$\{[A-Z]\}','',m[2]) else m[2])+m[3],s,flags=re.S)
        print(f,n,len(r)-len(s))
        if '--ver' not in sys.argv:open(f,'w',encoding='utf-8').write(r)
