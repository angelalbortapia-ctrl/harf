"""python3 mascota.py [0 1 2 3] : las piezas 3D de las mascotas (Pamuk, Moka, Lady, Moncho) con las medidas exactas del títere SVG (220x280).
Cada pieza sale recortada en img/mz/<n>-<pieza>.webp y sus medidas [x,y,ancho,alto] se imprimen para MED en content/moncho3d.js, que las cambia por las planas y todo lo demás (ropa, gestos, movimiento) sigue igual."""
import sys,io,base64,json
from kit import *
from PIL import Image
C=[dict(fur='#F28A2C',belly='#FFE9C4',paw='#FFEFD6',ear='#F28A2C',inner='#FF8FA3',nose='#F2607A',muz='#FFF0D8',eye=(14,16,8.4),k='gato'),
   dict(fur='#96562A',belly='#F0D2A4',paw='#F0D2A4',ear='#96562A',inner='#E2A873',nose='#2A1A12',muz='#F0D2A4',eye=(14,16,8.4),k='oso'),
   dict(fur='#F0C894',belly='#FBE6CA',paw='#FBE6CA',ear='#3E302A',inner='#5A473D',nose='#241914',muz='#3E302A',eye=(15,17,9),k='pug',col='#F48FC4',lazo='#F0559F'),
   dict(fur='#E3B273',belly='#F8E2BF',paw='#F8E2BF',ear='#3E302A',inner='#5A473D',nose='#241914',muz='#3E302A',eye=(15,17,9),k='pug',col='#8B6BF0')]
S=50.
def X(x):return (x-110)/S
def Z(y):return (260-y)/S
def p(x,y,d=0):return (X(x),d,Z(y))
def el(cx,cy,rx,ry,c,d=0,prof=1.,rot=0):return esf(1,p(cx,cy,d),c,(rx/S,(rx+ry)/2/S*prof,ry/S),(0,rot,0))
def tb(P,w,c,d=0,**k):return tubo([(X(x),d if len(q)<1 else q[0],Z(y)) for x,y,*q in P],w/2/S,c,**k)
def bez(a,b,c,n=8):return [((1-t)**2*a[0]+2*(1-t)*t*b[0]+t*t*c[0],(1-t)**2*a[1]+2*(1-t)*t*b[1]+t*t*c[1]) for t in [i/n for i in range(n+1)]]
def cub(a,b,c,d,n=10):return [tuple((1-t)**3*a[i]+3*(1-t)**2*t*b[i]+3*(1-t)*t*t*c[i]+t**3*d[i] for i in(0,1)) for t in [i/n for i in range(n+1)]]
SOM=lambda c:mat(c,.62,coat=.06)
def cabeza(q):el(110,100,62,54,SOM(q['fur']),0,.92)
def cuerpo(q):
  R_=cub((40,205),(40,168),(22,146),(0,146))[::-1]+cub((40,205),(40,230),(22,243),(0,243))[1:]
  torno([(r/S,Z(y)) for r,y in R_][::-1],SOM(q['fur']),sc=(1,.86,1),ang=80)
def partes(q):
  k=q['k'];f=SOM(q['fur']);D={}
  D['body']=(lambda:(cuerpo(q),el(110,208,26,29,SOM(q['belly']),-.52,.34)),lambda:cabeza(q))
  for n,s in(('L',-1),('R',1)):
    x=lambda v,s=s:110+s*v
    D['leg'+n]=(lambda x=x:(tb([(x(19),218),(x(19),232),(x(19),248)],20,f),el(x(19),251,15,10,f,-.12,1.25),el(x(19),254,10,5.5,SOM(q['paw']),-.36,.7)),lambda:cuerpo(q))
    D['arm'+n]=(lambda x=x:(tb([(a,b,-.25-.28*i/8) for i,(a,b) in enumerate(bez((x(28),172),(x(42),194),(x(38),212)))],16,f),el(x(38),215,11,11,SOM(q['paw']),-.56)),None)
    if k=='pug':
      E=cub((x(26),54),(x(48),44),(x(68),50),(x(72),66))[:-1]+cub((x(72),66),(x(75),80),(x(68),92),(x(60),92))[:-1]+cub((x(60),92),(x(53),92),(x(51),82),(x(46),75))[:-1]+cub((x(46),75),(x(41),68),(x(32),64),(x(26),54))[:-1]
      def ore(E=E,x=x,s=s):
        sil([(X(a),Z(b)) for a,b in E],.34,SOM(q['ear']),(0,-.10,0),bev=.13);tb([(a,b,-.30) for a,b in cub((x(40),59),(x(53),57),(x(61),63),(x(63),72))],4,SOM(q['inner']))
        if q.get('lazo'):
          L=SOM(q['lazo'])
          def z():
            for t in(-1,1):sil([(0,0),(t*.27,.17),(t*.32,0),(t*.27,-.17)],.16,L,bev=.05)
            esf(.09,(0,-.06,0),L)
          grupo(z,p(x(52),50,-.42),(0,s*14,0))
      D['ear'+n]=(ore,None)
    elif k=='gato':
      E=bez((x(48),84),(x(55),42),(x(44),32))[:-1]+bez((x(44),32),(x(26),40),(x(8),60))+[(x(30),90)]
      I=bez((x(42),72),(x(47),50),(x(39),44))[:-1]+bez((x(39),44),(x(30),50),(x(20),61))
      D['ear'+n]=(lambda E=E,I=I:(sil([(X(a),Z(b)) for a,b in E],.34,f,(0,0,0),bev=.11),sil([(X(a),Z(b)) for a,b in I],.10,SOM(q['inner']),(0,-.17,0),bev=.03)),None)
    else:D['ear'+n]=(lambda x=x:(el(x(44),60,19,19,f,0,.7),el(x(44),60,10.5,10.5,SOM(q['inner']),-.20,.5)),None)
    ex,ey,ep=q['eye'];cx=x(20)
    D['eye'+n]=(lambda cx=cx,s=s:(el(cx,100,ex,ey,mat('#FFFFFF',.18,coat=.6),0,.45),el(cx-s*2,102,ep,ep,mat('#1B100B',.12,coat=1),-.14,.45),el(cx-s*2-3,97.5,3.4,3.4,mat('#FFFFFF',.3,em=.9),-.32,.3),el(cx-s*2+2.7,105.4,1.5,1.5,mat('#FFFFFF',.3,em=.7),-.32,.3)),None)
  def cab():
    cabeza(q);fr=-.92
    if k=='gato':
      for a in(100,120):el(a,123,13,10,SOM(q['muz']),-.86,.6)
      for a,b,c in((102,51,60),(110,48,61),(118,51,60)):tb([(a,b,-.62),(a,(b+c)/2,-.72),(a,c,-.80)],5,SOM('#C9641A'))
      esf(1,p(110,116,-1.02),mat(q['nose'],.3),(.13,.10,.09))
    else:
      el(110,124,24.5,17.5,SOM(q['muz']),-.80,.62);el(110,115,8,5.6,mat(q['nose'],.22,coat=.8),-1.08,.7)
      if k=='pug':
        tb([(a,b,-.76) for a,b in bez((100,71),(110,64),(120,71))],3.4,SOM('#C08E52'))
        for a,b in((97,127),(102,132),(123,127),(118,132)):esf(.03,p(a,b,-1.12),SOM('#7A6458'))
      if q.get('lazo'):
        for s in(-1,1):
          for a,b in(((34,90),(41,85)),((30,85),(34,77))):recto(p(110+s*a[0],a[1],-.72),p(110+s*b[0],b[1],-.72),.026,NEG)
  D['head']=(cab,None)
  if k=='pug':
    D['collar']=(lambda:tb([(a,b,-.30-.32*(1-abs(a-110)/28)) for a,b in bez((82,151),(110,166),(138,151))],9.5,mat(q['col'],.4)),None)
    D['bell']=((lambda:sil([(0,-.17),(-.17,.03),(-.10,.15),(0,.08),(.10,.15),(.17,.03)],.12,mat(q['lazo'],.35),p(110,162,-.78),bev=.04)) if q.get('lazo') else (lambda:(esf(.135,p(110,163,-.76),ORO),recto(p(105.5,163.5,-.90),p(114.5,163.5,-.90),.014,MADO))),None)
    D['tail']=(lambda:(tb([(136,226,.15),(150,224,.15),(159,214,.15),(154,204,.15),(147,208,.12),(150,215,.05)],10.5,f)),None)
  elif k=='gato':
    D['tail']=(lambda:tb([(138,228,.15),(150,227,.15),(161,223,.15)],15,f),None);D['tail2']=(lambda:tb([(160,224,.15),(169,215,.15),(176,204,.15)],14,f),None)
    D['tail3']=(lambda:(tb([(176,205,.15),(176,196,.15),(175,188,.15)],13.4,f),tb([(175,190,.14),(174.5,185,.14),(174,180,.14)],13.8,SOM('#C9641A'))),None)
  else:D['tail']=(lambda:el(146,232,10,10,SOM('#7A4420'),.15),None)
  return D
def foto_(nom,fn,sombra):
  limpia();fn()
  if sombra:
    a=set(bpy.data.objects);sombra()
    for o in set(bpy.data.objects)-a:o.visible_camera=False
  s=bpy.context.scene;cd=bpy.data.cameras.new('c');cd.type='ORTHO';cd.sensor_fit='VERTICAL';cd.ortho_scale=320/S;cam=bpy.data.objects.new('c',cd);bpy.context.collection.objects.link(cam);cam.location=(0,-20,Z(140));cam.rotation_euler=(pi/2,0,0);s.camera=cam
  for pos,en,tam,c in(((-3.2,-5.2,6.6),330,3.6,(1,.97,.94)),((4.6,-4.4,3.0),120,4,(.95,.97,1)),((1.5,4.5,6),150,3,(1,1,1))):
    l=bpy.data.lights.new('l','AREA');l.energy=en;l.size=tam;l.color=c;o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector((0,0,2.6))-Vector(pos)).to_track_quat('-Z','Y').to_euler()
  s.render.resolution_x=260*3;s.render.resolution_y=320*3;s.render.filepath=f'/home/claude/taller/out/mz_{nom}.png';bpy.ops.render.render(write_still=True)
  m=Image.open(s.render.filepath).convert('RGBA');b=m.getbbox();b=(max(0,b[0]-2),max(0,b[1]-2),min(m.width,b[2]+2),min(m.height,b[3]+2));m=m.crop(b);f=io.BytesIO();m.save(f,'WEBP',quality=84,method=6,alpha_quality=90)
  return [round(b[0]/3-20,2),round(b[1]/3-20,2),round((b[2]-b[0])/3,2),round((b[3]-b[1])/3,2),base64.b64encode(f.getvalue()).decode()]
if __name__=='__main__':
  escena(780,28);os.makedirs('/home/claude/harf/img/mz',exist_ok=True)
  for i in [int(a) for a in sys.argv[1:]] or range(4):
    J={n:foto_(f'{i}_{n}',a,b) for n,(a,b) in partes(C[i]).items()};[open(f'/home/claude/harf/img/mz/{i}-{k}.webp','wb').write(base64.b64decode(v[4])) for k,v in J.items()];print(i,json.dumps({k:v[:4] for k,v in J.items()},separators=(',',':')),flush=True)
