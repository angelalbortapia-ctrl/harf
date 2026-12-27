# pasa las escenas del viaje y el mapa a img/viaje
from PIL import Image
import os
O='/home/claude/harf/img/viaje/';I='/home/claude/taller/out/';t=0
def g(m,n,q):
  global t;m.save(O+n+'.webp',quality=q,method=6,alpha_quality=88);t+=os.path.getsize(O+n+'.webp')
for n in('muelle','cubierta','anden','tren','basmane','otogar','bus','goreme'):g(Image.open(I+f'v-{n}.png').convert('RGBA'),n,80)
for n in('costa','campo'):
  m=Image.open(I+f'v-{n}.png').convert('RGBA');g(m.resize((1800,m.height*1800//m.width),Image.LANCZOS),n,78)
m=Image.open(I+'v-kon.png').convert('RGBA');m=m.crop(m.getchannel('A').point(lambda a:255 if a>8 else 0).getbbox());g(m,'kon',82)
g(Image.open(I+'mapa.png').convert('RGB'),'mapa',82);print(t//1024,'KB')
