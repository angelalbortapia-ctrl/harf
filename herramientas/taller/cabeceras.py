"""python3 cabeceras.py [practicar tutor biblioteca] [px] : los tres encabezados en 3D (img/cab/*.webp, 1170x600).
A la izquierda la pared queda limpia para el título; a la derecha va el lugar."""
import sys
from kit import *
from uno import MO
from PIL import Image
CRM='#F6E7CC'
def m(n,x,y,z,s,giro=0):grupo(MO[n],(x,y,z),(0,0,giro),s)
def cuarto(zoc,friso):
  caja((16,.2,9),(0,2.2,3),CRM,bev=0);caja((16,.12,1.5),(0,2.06,-.27),zoc,bev=.02);caja((16,.2,.12),(0,2.02,.53),friso,bev=.03)
  for i in range(17):caja((.05,.05,1.2),(-8+i,1.98,-.22),friso,bev=.01)
def barra(c,top,z=0):caja((16,1.9,.16),(0,.4,z-.08),top,bev=.05);caja((16,1.6,2),(0,.45,z-1.2),c,bev=.02)
def foco(x,z,c):
  recto((x,.9,6),(x,.9,z+.35),.018,NEG);torno([(.05,.38),(.16,.34),(.42,.02),(.40,0)],c,(x,.9,z));esf(.13,(x,.9,z+.02),mat('#FFE3A0',em=5))
def marco(x,z,w,h,c,f):caja((w+.16,.08,h+.16),(x,2.05,z),f,bev=.03);caja((w,.1,h),(x,2.03,z),c,bev=0)
def practicar():
  cuarto('#2C7F7B','#1F6361');barra('#1F6361','#A9683C')
  m('demlik',2.05,.45,0,.95,-15);m('fincan',.35,-.05,0,.5,10);m('gevrek',3.72,.25,0,.5,0)
  for i,(c,r) in enumerate((('#D9A32E',-26),('#C8506A',-8),('#FFFDF6',10))):caja((.8,.05,1.12),(4.42+i*.17,.0-i*.09,.58),c,(-8,r*.6,0),bev=.06)
  letra('Ş',.55,(4.76,-.27,.52),'#B8402A',(82,6,0))
  foco(1.4,2.55,'#C2452D');foco(3.6,2.75,'#C2452D')
def tutor():
  cuarto('#B8492F','#93371F')
  W=3.75;caja((2.75,.1,2.7),(W,2.06,2.35),'#FFFDF6',bev=.05);caja((2.45,.1,2.4),(W,2.02,2.35),mat('#BFE4EC',em=.35),bev=0)
  for x,r,c in((-.85,.30,'#7FB59A'),(-.25,.40,'#93C4A6'),(.4,.34,'#7FB59A'),(.88,.27,'#93C4A6')):esf(r,(W+x,1.99,1.6),c,(1,.05,1))
  esf(.25,(W+.62,1.99,3.05),mat('#FFD27A',em=.5),(1,.1,1));caja((.09,.12,2.5),(W,1.98,2.35),'#FFFDF6',bev=.02);caja((2.5,.12,.09),(W,1.98,2.35),'#FFFDF6',bev=.02)
  barra('#93371F','#A9683C');m('fincan',1.35,-.05,0,.5,10);m('fincan',3.25,.0,0,.5,165);m('cicek',4.45,.4,0,.68);m('gevrek',2.3,.35,0,.42)

def biblioteca():
  cuarto('#4B6B45','#38532F');barra('#38532F','#A9683C');import random;R=random.Random(4);K=['#C2452D','#2C7F7B','#E0A93B','#7B4FA0','#2F6FB8','#E58AA6','#F3E6CB','#4B6B45']
  for z in(1.55,2.85):
    caja((4.7,.6,.12),(2.85,1.7,z),MAD,bev=.03);x=.65
    while x<4.9:
      w=R.uniform(.14,.27);h=R.uniform(.66,.98)
      if R.random()<.10:x+=.34;continue
      caja((w,.42,h),(x+w/2,1.62,z+.06+h/2),R.choice(K),(0,0,0),bev=.025);
      if R.random()<.5:caja((w+.01,.43,.05),(x+w/2,1.615,z+.06+h*.72),'#F3E6CB',bev=0)
      x+=w+.015
  m('lamba' if 0 else 'fincan',.55,-.05,0,.48,10)
  for i,(c,w) in enumerate((('#2F6FB8',1.25),('#E0A93B',1.12),('#C2452D',1.0))):caja((w*1.25,.8,.21),(2.2,.25,.11+i*.22),c,(0,0,(-6,5,-3)[i]),bev=.03);caja((w*1.25-.03,.78,.14),(2.22,.23,.11+i*.22),'#F7EFDD',(0,0,(-6,5,-3)[i]),bev=0)
  m('acikkitap',4.1,-.1,0,.62,-8);foco(-.1,2.75,'#C2452D')
def toma(n,px):
  s=bpy.context.scene;s.render.film_transparent=False;s.render.resolution_x=px;s.render.resolution_y=px*600//1170
  cd=bpy.data.cameras.new('c');cd.lens=60;cam=bpy.data.objects.new('c',cd);bpy.context.collection.objects.link(cam);s.camera=cam;cam.location=(.25,-15.6,2.5);cam.rotation_euler=(R(86.6),0,0)
  def luz(pos,en,tam,c):
    l=bpy.data.lights.new('l','AREA');l.energy=en;l.size=tam;l.color=c;o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector((1,1,1))-Vector(pos)).to_track_quat('-Z','Y').to_euler()
  luz((-7,-8,8),760,5,(1,.94,.86));luz((8,-7,4),300,5,(.9,.95,1))
  s.render.filepath=f'/home/claude/taller/out/cab_{n}.png';bpy.ops.render.render(write_still=True)
  im=Image.open(s.render.filepath).convert('RGB');import os;os.makedirs('../harf/img/cab',exist_ok=True);im.save(f'../harf/img/cab/{n}.webp',quality=80,method=6)
if __name__=='__main__':
  px=int(sys.argv[-1]) if sys.argv[-1].isdigit() else 1170;L=[a for a in sys.argv[1:] if not a.isdigit()] or ['practicar','tutor','biblioteca'];escena(px,24 if px<800 else 48)
  for n in L:limpia();globals()[n]();toma(n,px);print(n,flush=True)
