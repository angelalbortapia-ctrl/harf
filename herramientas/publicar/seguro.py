#!/usr/bin/env python3
"""C9 + C12 · se corre desde release.py antes de publicar.
C9: cada catch vacío de los scripts de index.html pasa a avisar con window.__hc (definida en el head),
    así los errores atrapados llegan a Supabase como «err_atrapado» (uno por mensaje, 10 al día).
    Antes y después revisa con acorn que todos los scripts se sigan leyendo igual; si algo cambia, no toca nada.
C12: no deja publicar si index.html crece más de LIMITE_KB contra el último commit (TAMANO_OK=1 lo salta)."""
import sys,re,os,subprocess,json,tempfile
R=sys.argv[1];ip=os.path.join(R,'index.html')
LIMITE_KB=int(os.environ.get('LIMITE_KB','80'))
s=open(ip,encoding='utf-8').read()
SC=re.compile(r'(<script(?![^>]*\bsrc=)[^>]*>)(.*?)(</script>)',re.S)
P1=re.compile(r'catch\s*\(\s*([A-Za-z_$][\w$]*)\s*\)\s*\{\s*\}')
P2=re.compile(r'catch\s*\{\s*\}')
def fix(js):
    js,a=P1.subn(lambda m:'catch(%s){window.__hc&&__hc(%s)}'%(m.group(1),m.group(1)),js)
    js,b=P2.subn('catch(__x){window.__hc&&__hc(__x)}',js)
    return js,a+b
blocks=[];out=[];last=0;n=0
for m in SC.finditer(s):
    js=m.group(2);nj,k=fix(js) if 'application/json' not in m.group(1) and 'type="text/' not in m.group(1) else (js,0)
    n+=k;blocks.append((js,nj));out.append(s[last:m.start(2)]);out.append(nj);last=m.end(2)
out.append(s[last:]);ns=''.join(out)
if n:
    # acorn: lo que se leía antes se tiene que leer igual después
    chk=r'''const fs=require('fs');let acorn;try{acorn=require('acorn')}catch(e){console.log('SIN_ACORN');process.exit(0)}
const B=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));let bad=0;
B.forEach(([a,b],i)=>{let pa=true,pb=true;try{acorn.parse(a,{ecmaVersion:'latest',sourceType:'script'})}catch(e){pa=false}
 try{acorn.parse(b,{ecmaVersion:'latest',sourceType:'script'})}catch(e){pb=false;if(pa){bad++;console.log('rompe el bloque',i,e.message)}}});
console.log('ok',B.length);process.exit(bad?1:0)'''
    with tempfile.NamedTemporaryFile('w',suffix='.json',delete=False) as f:json.dump([b for b in blocks if b[0]!=b[1]],f)
    with tempfile.NamedTemporaryFile('w',suffix='.js',delete=False) as g:g.write(chk)
    env=dict(os.environ);env['NODE_PATH']=(env.get('NODE_PATH','')+':/home/user/tools/node_modules').strip(':')
    r=subprocess.run(['node',g.name,f.name],env=env,capture_output=True,text=True);print(r.stdout.strip()[-1500:]);print(r.stderr.strip()[-800:])
    if r.returncode!=0:print('C9: el cambio de catch rompería un script; no se toca index.html');ns=s;n=0
    elif 'SIN_ACORN' in r.stdout:print('C9: sin acorn para revisar; no se toca index.html');ns=s;n=0
if n:open(ip,'w',encoding='utf-8').write(ns);print('C9: %d catch vacíos ahora avisan'%n)
# C12
try:
    prev=int(subprocess.run(['git','-C',R,'cat-file','-s','HEAD:index.html'],capture_output=True,text=True).stdout.strip() or 0)
except Exception:prev=0
now=os.path.getsize(ip);d=(now-prev)/1024
print('C12: index.html %.0f KB (%+.0f KB contra el último commit, límite +%d KB)'%(now/1024,d,LIMITE_KB))
if prev and d>LIMITE_KB and os.environ.get('TAMANO_OK')!='1':
    print('NO SE PUBLICA: la página creció %.0f KB. Saca el contenido a un archivo aparte o corre con TAMANO_OK=1 si es a propósito.'%d);sys.exit(1)
