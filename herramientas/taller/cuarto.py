"""python3 cuarto.py [px] : el cuarto de la mascota en 3D (img/cab/cuarto.webp, 358x261 a 3x). El vidrio de la ventana sale transparente:
detrás va el cielo de la app, que cambia con la hora y la ciudad. Imprime dónde queda cada cosa para los toques."""
import sys
from kit import *
from uno import MO
from PIL import Image
from bpy_extras.object_utils import world_to_camera_view as W2
G={}
def m(n,x,y,z,s,giro=0):grupo(MO[n],(x,y,z),(0,0,giro),s)
def cama(x,y,L='#A98BEF',D='#8B6BF0'):
  tor(1.12,.34,(x,y,.32),D,sc=(1,.72,1));cil(1.05,.3,(x,y,.2),L,bev=.12,sc=(1,.72,1));esf(.5,(x-.52,y+.32,.62),'#FFF3DC',(1.15,.75,.5),(0,-8,12))
def arma():
  PA='#F7E3C8';caja((14,.2,9),(0,3.1,4),PA,bev=0);caja((14,.14,1.5),(0,2.96,.6),'#2C7F7B',bev=.02);caja((14,.24,.13),(0,2.92,1.42),'#1F6361',bev=.03);caja((14,.2,.2),(0,2.92,.1),'#1F6361',bev=.02)
  for i in range(19):caja((.05,.05,1.2),(-6.75+i*.75,2.88,.72),'#1F6361',bev=.01)
  for i in range(16):caja((.9,7,.1),(-6.6+i*.88,0,-.05-(i%2)*.004),('#C98A55','#BF7F4B','#D0925C')[i%3],bev=.015)
  tor(1.03,.13,(-3.05,2.88,3.55),'#FFFDF6',(90,0,0));caja((.09,.1,2.0),(-3.05,2.9,3.55),'#FFFDF6',bev=.02);caja((2.0,.1,.09),(-3.05,2.9,3.55),'#FFFDF6',bev=.02)
  h=cil(.98,.6,(-3.05,2.98,3.55),'#FFFFFF',(90,0,0),bev=0);h=h or bpy.context.object;h.is_holdout=True;h.visible_shadow=False
  G['win']=[(-4.08,2.9,2.52),(-2.02,2.9,4.58)]
  caja((2.1,.62,.12),(-3.05,2.6,2.14),MAD,bev=.04)
  x=-3.95
  for w,k,hh in((.2,'#E0567A',.62),(.18,'#2F6FB8',.52),(.22,'#3E9A4C',.66),(.17,'#E0A93B',.5)):caja((w,.42,hh),(x+w/2,2.55,2.2+hh/2),k,bev=.03);x+=w+.02
  m('fincan',-2.45,2.55,2.2,.24,10);G['shelf']=[(-4.1,2.4,2.0),(-2.0,2.4,2.95)]
  a=sil([(-.72,0),(.72,0),(.72,2.35),(.6,2.7),(.36,2.95),(0,3.05),(-.36,2.95),(-.6,2.7),(-.72,2.35)],.16,'#D9694A',(3.75,2.86,.05),bev=.05)
  sil([(-.5,1.55),(.5,1.55),(.5,2.3),(.4,2.55),(0,2.72),(-.4,2.55),(-.5,2.3)],.1,'#EE9A7E',(3.75,2.74,.05),bev=.05);caja((1.0,.1,1.05),(3.75,2.75,.85),'#EE9A7E',bev=.05);esf(.1,(3.2,2.62,1.45),ORO)
  G['door']=[(3.0,2.8,0),(4.5,2.8,3.1)]
  cil(2.15,.05,(0,.35,.03),'#E8879B',bev=.02,sc=(1,.52,1));cil(1.75,.05,(0,.35,.05),'#F6B9C4',bev=.02,sc=(1,.52,1));G['rug']=[(-2.1,.35,0),(2.1,.35,.1)]
  cama(-2.95,.45);G['bed']=[(-4.35,.3,0),(-1.55,.3,1.0)]
  recto((2.0,1.6,7),(2.0,1.6,4.35),.02,NEG);torno([(.05,.4),(.17,.36),(.5,.02),(.48,0)],'#E0A93B',(2.0,1.6,4.0));esf(.15,(2.0,1.6,4.02),mat('#FFE9B0',em=4));G['lamp']=[(1.5,1.6,3.85),(2.5,1.6,4.5)]
  m('saksi' if 'saksi' in MO else 'cicek',-1.25,2.45,0,.0001);m('kitaplar',2.35,2.3,0,.42,-10)
def toma(px):
  s=bpy.context.scene;s.render.film_transparent=True;s.render.resolution_x=px;s.render.resolution_y=round(px*261/358)
  cd=bpy.data.cameras.new('c');cd.lens=62;cam=bpy.data.objects.new('c',cd);bpy.context.collection.objects.link(cam);s.camera=cam;cam.location=(0,-14.2,4.0);cam.rotation_euler=(R(83.6),0,0)
  def luz(pos,en,tam,c,a=(0,1,1.5)):
    l=bpy.data.lights.new('l','AREA');l.energy=en;l.size=tam;l.color=c;o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector(a)-Vector(pos)).to_track_quat('-Z','Y').to_euler()
  luz((-6,-8,8),760,5,(1,.94,.86));luz((7,-7,5),330,6,(.92,.96,1))
  bpy.context.view_layer.update()
  for k,(a,b) in G.items():
    p=[W2(s,cam,Vector(q)) for q in(a,b)];print(k,[round(v) for v in(p[0].x*358,(1-p[1].y)*261,(p[1].x-p[0].x)*358,(p[1].y-p[0].y)*261)],flush=True)
  s.render.filepath='/home/claude/taller/out/cuarto.png';bpy.ops.render.render(write_still=True);Image.open(s.render.filepath).save('../harf/img/cab/cuarto.webp',quality=82,method=6)
if __name__=='__main__':
  px=int(sys.argv[1]) if len(sys.argv)>1 else 1074;escena(px,20 if px<800 else 48);limpia();arma();toma(px)
