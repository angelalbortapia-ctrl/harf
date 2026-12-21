#!/usr/bin/env python3
"""python3 build_app.py REPO : arma app.html (la misma página que index.html, pero los scripts grandes van en archivos
content/app/<huella>.js) para que el teléfono los compile en segundo plano y guarde lo compilado entre aperturas.
index.html sigue siendo la fuente: se edita index.html y release.py vuelve a armar app.html. No editar app.html a mano.
El service worker guarda app.html como la página (clave index.html)."""
import sys,re,os,hashlib,glob,json
R=sys.argv[1];MIN=int(os.environ.get('MIN','8000'))
s=open(f'{R}/index.html',encoding='utf-8').read()
D=f'{R}/content/app';os.makedirs(D,exist_ok=True)
keep=set();out=[];pos=0;n=0;nb=0
for m in re.finditer(r'<script([^>]*)>(.*?)</script>',s,re.S):
    attrs,body=m.group(1),m.group(2)
    if 'src=' in attrs or 'type=' in attrs or len(body.encode('utf-8'))<MIN or 'document.write' in body: continue
    h=hashlib.sha1(body.encode('utf-8')).hexdigest()[:12];fn=f'content/app/{h}.js';keep.add(fn)
    p=f'{R}/{fn}'
    if not os.path.exists(p): open(p,'w',encoding='utf-8').write(body)
    out.append(s[pos:m.start()]);out.append(f'<script{attrs} src="{fn}"></script>');pos=m.end();n+=1;nb+=len(body.encode('utf-8'))
out.append(s[pos:]);a=''.join(out)
a=a.replace('<html','<html data-app="1"',1)
vm=re.search(r'VER="v\d+"',s);a=a.replace('<html',f'<!-- {vm.group(0)} -->\n<html',1)
open(f'{R}/app.html','w',encoding='utf-8').write(a)
for f in glob.glob(f'{D}/*.js'):
    if 'content/app/'+os.path.basename(f) not in keep: os.remove(f)
# lista para el service worker
sw=open(f'{R}/sw.js',encoding='utf-8').read()
m=re.search(r'const CORE_FILES=(\[[^\]]*\]);',sw);cur=json.loads(m.group(1))
cur=[x for x in cur if not x.startswith('content/app/') and x!='app.html']+sorted(keep)
sw=sw[:m.start()]+'const CORE_FILES='+json.dumps(cur,ensure_ascii=False,separators=(',',':'))+';'+sw[m.end():]
open(f'{R}/sw.js','w',encoding='utf-8').write(sw)
print('app.html',len(a),'scripts fuera',n,'bytes',nb,'archivos',len(keep))
