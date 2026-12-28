"""python3 copia3.py nombres.txt : pasa los PNG de cosas3.py (288 px) a img/loc/*.webp de 240, con la sombra desvanecida."""
import sys,os
from PIL import Image
from sombra import arregla
O='/home/claude/harf/img/loc/';t=0
for k in open(sys.argv[1]).read().split():
    m=arregla(Image.open(f'/home/claude/taller/out/{k}.png').convert('RGBA').resize((240,240),Image.LANCZOS));m.save(O+k+'.webp',quality=82,method=6,alpha_quality=85);t+=os.path.getsize(O+k+'.webp')
print('KB',t//1024)
