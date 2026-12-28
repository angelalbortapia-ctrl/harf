"""python3 sombra.py CARPETA : la sombra de cada dibujo se desvanece antes de la orilla, para que no se vea un cuadro cortado. No toca el objeto."""
import sys,os
import numpy as np
from PIL import Image
def arregla(im):
    a=np.array(im.convert('RGBA')).astype(np.float32);h,w=a.shape[:2];y,x=np.mgrid[0:h,0:w]
    b=np.minimum(np.minimum(x,w-1-x)/(w*.20),np.minimum(h-1-y,y)/(h*.10)).clip(0,1);b=b*b*(3-2*b)
    # sombra = casi negra y translúcida; de ahí al objeto se pasa poco a poco
    neg=(1-(a[...,:3].max(-1)-14)/22).clip(0,1)*(1-(a[...,3]-120)/60).clip(0,1)
    a[...,3]*=1-neg*(1-b*.85);return Image.fromarray(a.round().clip(0,255).astype(np.uint8))
if __name__=='__main__':
    d=sys.argv[1]
    for f in sorted(os.listdir(d)):
        if f.endswith('.webp'):arregla(Image.open(f'{d}/{f}')).save(f'{d}/{f}',quality=86,method=6)
