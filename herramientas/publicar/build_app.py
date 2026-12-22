#!/usr/bin/env python3
"""python3 build_app.py REPO : arma app.html (la misma página que index.html, pero los scripts grandes van en archivos
content/app/<huella>.js) para que el teléfono los compile en segundo plano y guarde lo compilado entre aperturas.
index.html sigue siendo la fuente: se edita index.html y release.py vuelve a armar app.html. No editar app.html a mano.
El service worker guarda app.html como la página (clave index.html)."""
import sys,re,os,hashlib,glob,json
R=sys.argv[1];MIN=int(os.environ.get('MIN','8000'))
s=open(f'{R}/index.html',encoding='utf-8').read()
D=f'{R}/content/app';os.makedirs(D,exist_ok=True)
# C18 (v333) · si hay esbuild, cada script se achica (solo espacios y sintaxis: no cambia nombres ni lo que hace)
import subprocess,shutil
EB=next((x for x in [os.path.join(R,'herramientas','publicar','node_modules','.bin','esbuild'),'/tmp/esb/node_modules/.bin/esbuild',shutil.which('esbuild') or ''] if x and os.path.exists(x)),None)
nmin=[0]
def mini(b):
    if not EB or os.environ.get('SIN_MIN')=='1':return b
    r=subprocess.run([EB,'--minify-whitespace','--minify-syntax','--charset=utf8','--log-level=error','--loader=js'],input=b.encode('utf-8'),capture_output=True)
    if r.returncode!=0:return b
    nmin[0]+=1;return r.stdout.decode('utf-8')
keep=set();out=[];pos=0;n=0;nb=0
for m in re.finditer(r'<script([^>]*)>(.*?)</script>',s,re.S):
    attrs,body=m.group(1),m.group(2)
    if 'src=' in attrs or 'type=' in attrs or len(body.encode('utf-8'))<MIN or 'document.write' in body: continue
    body=mini(body)
    h=hashlib.sha1(body.encode('utf-8')).hexdigest()[:12];fn=f'content/app/{h}.js';keep.add(fn)
    p=f'{R}/{fn}'
    if not os.path.exists(p): open(p,'w',encoding='utf-8').write(body)
    out.append(s[pos:m.start()]);out.append(f'<script{attrs} src="{fn}"></script>');pos=m.end();n+=1;nb+=len(body.encode('utf-8'))
out.append(s[pos:]);a=''.join(out)
a=a.replace('<html','<html data-app="1"',1)
# v344 · los estilos van sin comentarios ni saltos (solo en app.html; index.html, la fuente, no cambia)
def css_chico(m):
    c=re.sub(r"""("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|url\([^)"']*\))|/\*.*?\*/""",lambda k:k.group(1) or '',m.group(2),flags=re.S)
    return m.group(1)+re.sub(r'\s*\n\s*',lambda k:'' if c[k.start()-1:k.start()] in ('{','}',';',',','') else ' ',c)+'</style>'
a=re.sub(r'(<style[^>]*>)(.*?)</style>',css_chico,a,flags=re.S)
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
print('app.html',len(a),'scripts fuera',n,'bytes',nb,'archivos',len(keep),'achicados',nmin[0],'con',EB or 'nada')
