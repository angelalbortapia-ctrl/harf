#!/usr/bin/env python3
"""python3 release.py vNNN REPO : sube VER, la V de sw.js y files.json (index.html, sw.js)."""
import sys,re,json,hashlib
ver,R=sys.argv[1],sys.argv[2];sha=lambda p:hashlib.sha1(open(p,'rb').read()).hexdigest()[:10]
# v315 · el validador de contenido corre primero: con un solo error, no se publica (SIN_VALIDAR=1 lo salta solo en emergencias)
import os,subprocess
if os.environ.get('SIN_VALIDAR')!='1':
    vj=os.path.join(R,'herramientas','validar','validar.js')
    if os.path.exists(vj):
        env=dict(os.environ);env['NODE_PATH']=(env.get('NODE_PATH','')+':/home/user/tools/node_modules').strip(':')
        r=subprocess.run(['node',vj,R],env=env)
        if r.returncode!=0:print('NO SE PUBLICA: el validador encontró errores (ver arriba y herramientas/tablero.json)');sys.exit(1)
# C9 + C12 · errores atrapados y límite de tamaño (ver seguro.py)
_sg=subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'seguro.py'),R])
if _sg.returncode!=0:sys.exit(1)
ip=f'{R}/index.html';s=open(ip,encoding='utf-8').read();s,k=re.subn(r'VER="v\d+"',f'VER="{ver}"',s);assert k==1,k;open(ip,'w',encoding='utf-8').write(s)
sp=f'{R}/sw.js';w=open(sp,encoding='utf-8').read();w,k=re.subn(r'const V="v\d+-[0-9a-f]+"','const V="%s-%s"'%(ver,sha(ip)+sha(f'{R}/content/video.js')[:4]),w);assert k==1;open(sp,'w',encoding='utf-8').write(w)
fj=json.load(open(f'{R}/files.json'))
import os
for k in ['index.html','sw.js']:
    if k in fj or k=='index.html':fj[k]=[os.path.getsize(f'{R}/{k}'),sha(f'{R}/{k}')]
json.dump(fj,open(f'{R}/files.json','w'),ensure_ascii=False,separators=(',',':'))
try:
    tp=os.path.join(R,'herramientas','tablero.json');T=json.load(open(tp));T['v']=ver;json.dump(T,open(tp,'w'),ensure_ascii=False,indent=1)
except Exception:pass
print('ok',ver)
# v281 · arma app.html (la página con los scripts grandes en archivos content/app/) y su lista en sw.js
import subprocess,os
# v380 · los estilos nuevos entran solos al sistema único (letra, esquinas, sombras, tiempos y colores)
subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','estilo','sistema.py'),os.path.join(R,'index.html')],check=True)
subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'build_app.py'),R],check=True)
# C8 (v333) · files.json con la huella de cada archivo que guarda el service worker y "_core" = su versión:
# así el teléfono copia de lo ya guardado lo que no cambió y solo baja lo nuevo.
_sw=open(f'{R}/sw.js',encoding='utf-8').read();_V=re.search(r'const V="([^"]+)"',_sw).group(1)
_cf=json.loads(re.search(r'const CORE_FILES=(\[[^\]]*\]);',_sw).group(1))
fj=json.load(open(f'{R}/files.json'))
for k in [x for x in _cf if x not in ('./',) and not x.startswith('content/app/')]+['sw.js','app.html']:
    if os.path.exists(f'{R}/{k}'):fj[k]=[os.path.getsize(f'{R}/{k}'),sha(f'{R}/{k}')]
fj['_core']=_V
json.dump(fj,open(f'{R}/files.json','w'),ensure_ascii=False,separators=(',',':'))
print('files.json: huellas de',len(_cf),'archivos del service worker, _core',_V)
