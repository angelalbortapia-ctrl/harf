from PIL import Image;import glob,os;import numpy as np
O='/home/claude/harf/img/loc/';os.makedirs(O,exist_ok=True);t=0
for u in open('/home/claude/w/usa.txt').read().split():
  a=f'/home/claude/taller/out/{u}.png';b=glob.glob(f'/home/claude/harf/cafe/o-{u}-*.webp');f=b[0] if b and not (u in('biber','limon','kiraz')) else a
  m=Image.open(f).convert('RGBA').resize((240,240),Image.LANCZOS)
  # la sombra se desvanece antes de llegar a la orilla (el objeto no se toca)
  A=np.asarray(m).astype(np.float32);y,x=np.mgrid[0:240,0:240];d=np.minimum(np.minimum(x,239-x),np.minimum(y,239-y)+(y<120)*99)/46.;k=np.clip(d,0,1);k=k*k*(3-2*k);so=np.clip((205-A[...,3])/40,0,1)*(A[...,:3].max(2)<120);A[...,3]*=1-so*(1-k);m=Image.fromarray(A.astype(np.uint8));m.save(O+u+'.webp',quality=80,method=6,alpha_quality=85);t+=os.path.getsize(O+u+'.webp')
print(len(os.listdir(O)),t//1024,'KB')
