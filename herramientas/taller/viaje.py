"""Escenas del viaje entre ciudades (ferry, tren, autobús nocturno). Salen a img/viaje/. Las de adentro llevan la ventana hueca y el paisaje corre atrás."""
from izmir import *
import kit,capadocia as K,malecon as Mz,random
TQ='#2AA5B5';HI='#3B3F46'
def pers(n):
  import gente;return gente.G[n]
def taq():
  import gente as g;g.torso('#24507E',cuello=BLA);g.cara(pelo='#4A3020',tipo='corto',bigote='#4A3020');caja((.34,.04,.12),(.24,-.45,1.02),BLA,(-14,0,0),.01)
def kon():
  import gente as g;g.torso('#7A2A3A',cuello=BLA);g.cara(pelo='#33261F',tipo='corto');g.gorra('#7A2A3A');caja((.30,.05,.12),(0,-.68,2.40),ORO,(-10,0,0),.02);sil([(-.14,.07),(0,.0),(.14,.07),(.14,-.07),(0,0),(-.14,-.07)],.05,'#2A9C94',(0,-.42,1.36),(80,0,0),.01);caja((.42,.03,.28),(.42,-.66,.72),BLA,(-20,0,12),.01)
def camara(pos,mira,lente=40,w=900,h=640):
  s=bpy.context.scene;s.render.resolution_x,s.render.resolution_y=w,h;c=bpy.data.objects.new('c',bpy.data.cameras.new('c'));c.data.lens=lente;bpy.context.collection.objects.link(c);s.camera=c;c.location=pos;c.rotation_euler=(Vector(mira)-Vector(pos)).to_track_quat('-Z','Y').to_euler()
def sol(en=3.0,d=(-1,-1.2,1.6),c=(1,.94,.84),amb=.6,ang=5):
  su=bpy.data.lights.new('s','SUN');su.energy=en;su.angle=R(ang);su.color=c;o=bpy.data.objects.new('s',su);bpy.context.collection.objects.link(o);o.rotation_euler=(-Vector(d)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value=amb
def area(p,m,e,t,c=(1,.9,.75)):
  l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=t;l.color=c;o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(m)-Vector(p)).to_track_quat('-Z','Y').to_euler()
def sale(n,op=True):
  s=bpy.context.scene;s.render.film_transparent=not op;s.render.filepath=f'/home/claude/taller/out/v-{n}.png';bpy.ops.render.render(write_still=True);print(n,flush=True)
def tabla(x0,x1,y,z,n,c1,c2,h=.05,p=.6):
  for i in range(n):cj(((x1-x0)/n-.01,p,h),(x0+(i+.5)*(x1-x0)/n,y,z),c1 if i%2 else c2,.01)
def muelle():
  # Yenikapı: taquilla con el ferry atrás
  cj((14,8,.2),(0,2,-.1),mat('#CDBFA6',.9,coat=0),0);[cj((.02,8,.21),(-6+i*1.0,2,-.095),'#B5A68C',0) for i in range(13)]
  cj((30,20,.05),(0,16,-.35),mat('#3FA3AE',.15),0)
  # ferry
  cj((9.5,2.4,1.1),(2.6,8.2,.35),'#F1EBDD',.12);cj((9.6,2.42,.32),(2.6,8.2,-.02),'#C7372B',.08);cj((7.6,2.0,.9),(2.3,8.2,1.35),'#F6F1E6',.1);cj((5.2,1.7,.7),(2.0,8.2,2.15),'#F6F1E6',.1)
  for i in range(11):cj((.42,.05,.36),(-.95+i*.62,7.18,1.40),'#2E4654',.02)
  for i in range(14):cj((.36,.05,.30),(-1.5+i*.62,6.98,.55),'#2E4654',.02)
  cil(.42,1.2,(2.6,8.2,2.9),'#1F5E8C');cil(.43,.25,(2.6,8.2,3.2),BLA);letra('İDO',.62,(-.55,6.95,.98),'#1F5E8C',g=.01)
  # caseta
  cj((3.6,1.6,.95),(-2.1,1.6,.475),'#2B6E93',.03);cj((3.7,1.7,.08),(-2.1,1.55,.98),BLA,.02);cj((3.6,.10,1.35),(-2.1,2.35,1.65),'#EADFC6',0)
  for x in(-3.85,-.35):cj((.14,1.6,1.45),(x,1.6,1.7),'#2B6E93',.03)
  cj((4.0,2.2,.16),(-2.1,1.5,2.48),'#1F5678',.04);cj((3.2,.12,.52),(-2.1,.50,2.78),'#1F5678',.04);letra('BİLET',.40,(-2.1,.43,2.78),'#F6D28A',g=.02)
  cj((1.9,.05,.95),(-1.55,2.28,1.75),'#20303A',.02)
  for i,(a,b) in enumerate((('BANDIRMA','09:00'),('BURSA','10:30'),('BANDIRMA','19:30'))):letra(a,.135,(-1.98,2.24,2.02-i*.26),'#F6D28A',g=.004);letra(b,.135,(-1.02,2.24,2.02-i*.26),BLA,g=.004)
  grupo(taq,(-3.0,1.75,.55),(0,0,8),.62)
  for i in range(3):cil(.06,.9,(1.6+i*1.2,-.2+.2*i,.45),ORO);tor(.07,.03,(1.6+i*1.2,-.2+.2*i,.9),ORO)
  for i in range(2):tubo([(1.6+i*1.2,-.2+.2*i,.82),(2.2+i*1.2,-.1+.2*i,.62),(2.8+i*1.2,.2*i,.82)],.03,'#B4351F')
  grupo(lambda:(cj((.8,.42,.62),(0,0,.42),'#C7512F',.06),cj((.82,.05,.64),(0,0,.42),MADO,.02),tubo([(-.16,0,.74),(-.16,0,.92),(.16,0,.92),(.16,0,.74)],.03,MADO)),(.55,.3,0),(0,0,-12),.9)
  camara((.9,-7.6,2.35),(-.15,2,1.25),38);sol(2.6);area((-2,-1.2,3.5),(-2.2,2,1.2),60,1.5)
def cubierta():
  tabla(-6,6,1.2,-.02,30,'#B98A52','#A9743F',.06,5.2)
  for i in range(17):cil(.028,.92,(-4.8+i*.6,3.1,.46),BLA)
  for z in(.34,.62):recto((-5.2,3.1,z),(5.2,3.1,z),.018,BLA)
  recto((-5.2,3.1,.94),(5.2,3.1,.94),.05,'#8A5630')
  tor(.36,.10,(2.7,3.0,.62),'#D9302B',(90,0,0));[tor(.36,.103,(2.7,3.0,.62),BLA,(90,a,0)) for a in ()]
  for a in(45,135,225,315):cj((.13,.23,.24),(2.7+.36*math.cos(R(a)),3.0,.62+.36*math.sin(R(a))),BLA,.03,(0,-a,0))
  # banca y mesita con té
  for z,y in((.50,1.85),(.92,2.28)):cj((3.0,.62 if z<.6 else .08,.09 if z<.6 else .42),(-1.7,y,z),'#1F5E8C',.03)
  for x in(-3.0,-.4):cj((.10,.6,.5),(x,1.9,.25),BLA,.02)
  cil(.46,.05,(1.15,.95,.72),'#8A5630');cil(.05,.7,(1.15,.95,.36),HI);cil(.26,.03,(1.15,.95,.02),HI)
  import cosas
  for x,y in((1.0,.85),(1.36,1.02)):
    torno([(0,.0),(.13,.0),(.15,.02),(0,.02)],BLA,(x,y,.75));torno([(0,0),(.055,0),(.06,.03),(.042,.10),(.062,.19),(.055,.19),(0,.17)],'#A33A16',(x,y,.775))
  for i in range(2):tor(.12,.045,(1.15+.08*i,1.18,.79+.05*i),'#B9702A',(8*i,0,0))
  tubo([(-5.2,3.2,3.05),(-1,3.0,2.8),(2,3.0,2.85),(5.2,3.2,3.05)],.015,HI)
  for i in range(18):sil([(-.13,0),(.13,0),(0,-.26)],.01,('#D9302B','#F6E6C8','#2A9C94')[i%3],(-4.6+i*.54,3.02,2.92-.10*math.sin(i*.19)),(90,0,0),0)
  cj((12,.5,.2),(0,3.3,3.35),BLA,.03)
  camara((.1,-4.6,1.75),(0,3,1.25),34);sol(3.0,(-1,-1,1.5))
def costa():
  # tira que corre: la costa de Estambul a las islas; se repite
  random.seed(6);L=24
  def pon(f):
    for dx in(-L,0,L):f(dx)
  for i in range(20):
    x=-L/2+i*L/20;h=.5+.8*abs(math.sin(i*1.7))*(.35 if i%20 in(0,1,18,19) else 1);pon(lambda d,x=x,h=h,i=i:esf(1.0,(x+d,2.4+.3*(i%3),-.1),('#7FA06A','#8FAE74','#6E9560')[i%3],(1.15,.8,h)))
  for i in range(46):
    x=-L/2+i*L/46;c=random.choice(('#E9E0CC','#E3A5AB','#E3AE55','#B5CFA4','#E39680','#D8C29C'));h=random.uniform(.25,.62);w=random.uniform(.30,.46);y=1.2+random.random()*.5
    pon(lambda d,x=x,c=c,h=h,w=w,y=y:(cj((w,.3,h),(x+d,y,h/2),c,.01),sil([(-w/2-.03,0),(w/2+.03,0),(0,.14)],.34,LAD,(x+d,y,h),(90,0,0),0)))
  def mez(d,x,s):
    cj((1.1*s,.8,.5*s),(x+d,1.3,.25*s),'#DCD3C2',.02);esf(.48*s,(x+d,1.3,.52*s),'#8FA3AD',(1,1,.85));[esf(.24*s,(x+d+a*.46*s,1.1,.46*s),'#8FA3AD') for a in(-1,1)]
    for a in(-1,1):cil(.05*s,1.6*s,(x+d+a*.72*s,1.2,.8*s),'#E8E0D0',n=14);cil(.055*s,.28*s,(x+d+a*.72*s,1.2,1.72*s),'#6F8791',r2=0,n=14);cil(.085*s,.04,(x+d+a*.72*s,1.2,1.25*s),BR,n=14)
  pon(lambda d:mez(d,-7.2,1.05));pon(lambda d:mez(d,-3.0,.85))
  pon(lambda d:(cil(.26,1.15,(-5+d,1.5,.9),'#D8C29C',n=24),cil(.33,.5,(-5+d,1.5,1.72),'#4E7F96',r2=0,n=24)))
  pon(lambda d:(cj((.55,.5,.5),(3.2+d,.5,.2),BLA,.02),cil(.14,.5,(3.2+d,.5,.65),BLA,n=14),cil(.2,.22,(3.2+d,.5,.98),'#6B7F88',r2=0,n=14),cil(.8,.12,(3.2+d,.5,-.05),'#B9AE9C')))
  s=bpy.context.scene;camara((0,-20,.9),(0,2,.9),50,2000,260);s.camera.data.type='ORTHO';s.camera.data.ortho_scale=L;s.camera.data.shift_y=.0;sol(2.9,(-1,-1.4,1.1),amb=.8)
def anden():
  cj((16,5,.3),(0,-.6,-.15),mat('#C9BDA6',.9,coat=0),0);cj((16,.22,.02),(0,1.35,.01),'#F2C230',0);cj((16,.5,.1),(0,1.68,-.05),'#A89C88',0);cj((16,4,.1),(0,3.9,-.55),'#8C7F70',0)
  for y in(2.55,3.55):recto((-9,y,-.42),(9,y,-.42),.04,GRI)
  for i in range(26):cj((.18,1.5,.08),(-8+i*.65,3.05,-.48),'#6B4A32',0)
  # tren 17 Eylül: automotor blanco, rojo y azul
  cj((9.4,1.7,1.75),(1.9,3.1,.62),'#F1EDE4',.10);cj((9.42,1.72,.30),(1.9,3.1,.0),'#1F4E8C',.03);cj((9.42,1.72,.10),(1.9,3.1,.27),ROJO,.0);cj((9.0,1.5,.16),(1.9,3.1,1.52),'#B9BEC4',.05)
  for i in range(7):cj((.82,.05,.56),(-1.55+i*1.18,2.235,.92),'#2E4654',.05)
  for x in(-2.35,):cj((.62,.05,1.34),(x,2.235,.58),'#C7372B',.03);cj((.40,.06,.5),(x,2.225,.86),'#2E4654',.03)
  letra('TCDD',.26,(4.6,2.22,.50),'#1F4E8C',g=.006);letra('17 EYLÜL EKSPRESİ',.17,(1.6,2.22,.50),ROJO,g=.006)
  for x in(-1.6,.2,3.4,5.2):cil(.30,.14,(x,2.35,-.24),NEG,(90,0,0))
  # techo y letreros
  for x in(-4.6,0,4.6):cil(.07,3.0,(x,.7,1.5),'#2F6B5E');cj((.5,.5,.08),(x,.7,.04),'#2F6B5E',.02)
  cj((16,3.6,.12),(0,.6,3.05),'#EADFC6',.02);cj((16,.12,.30),(0,-1.2,3.0),'#2F6B5E',.02)
  cj((2.7,.08,.52),(-1.4,.0,2.45),'#1F4E8C',.03);letra('BANDIRMA',.30,(-1.4,-.05,2.45),BLA,g=.01);[recto((-1.4+a,.0,2.7),(-1.4+a,.0,3.0),.02,HI) for a in(-1,1)]
  cil(.30,.08,(2.2,.0,2.45),BLA,(90,0,0));tor(.30,.03,(2.2,-.04,2.45),HI,(90,0,0));cj((.03,.03,.20),(2.2,-.07,2.52),NEG,0);cj((.15,.03,.03),(2.27,-.07,2.44),NEG,0);recto((2.2,0,2.75),(2.2,0,3.0),.02,HI)
  for x in(-3.4,):grupo(lambda:(cj((1.9,.5,.07),(0,0,.45),MAD,.02),cj((1.9,.07,.40),(0,.24,.75),MAD,.02),cj((.08,.45,.45),(-.8,0,.22),HI,.01),cj((.08,.45,.45),(.8,0,.22),HI,.01)),(x,.7,0),(0,0,0),1)
  grupo(lambda:(cj((.8,.42,.62),(0,0,.42),'#C7512F',.06),cj((.82,.05,.64),(0,0,.42),MADO,.02),tubo([(-.16,0,.74),(-.16,0,.92),(.16,0,.92),(.16,0,.74)],.03,MADO)),(3.6,.0,0),(0,0,14),.85)
  camara((.2,-7.2,1.9),(.1,3,1.15),34);sol(2.6,(-1,-1.6,1.3));area((0,-1.5,2.8),(0,2,.8),110,3)
def vagon(bus):
  A,B=('#8C2F3A','#A33C46') if bus else ('#1F5E8C','#2B74A8');pa='#E6DCC8' if not bus else '#D9D2C6'
  W,H,zc=(4.4,1.75,1.72)
  # pared con ventana hueca
  cj((12,.16,.92),(0,2.0,.38),pa,.0);cj((12,.16,.75),(0,2.0,2.97),pa,.0)
  for x in(-(W/2+1.9),W/2+1.9):cj((3.8,.16,1.755),(x,2.0,1.72),pa,0)
  cj((12,8,.1),(0,-1.8,-.13),'#6E665C' if bus else '#8A7F70',0);cj((1.7,8,.02),(0,-1.8,-.075),'#7A2A3A' if bus else '#24507E',0)
  for z in(zc-H/2-.03,zc+H/2+.03):cj((W+.16,.24,.09),(0,1.95,z),HI if bus else GRI,.02)
  for x in(-W/2-.03,W/2+.03):cj((.09,.24,H+.12),(x,1.95,zc),HI if bus else GRI,.02)
  cj((12,.5,.10),(0,1.75,.80),MAD if not bus else HI,.02)
  # cortinas
  for s in(-1,1):
    for i in range(6):cil(.075,H+.35,(s*(W/2-.02-i*.115),1.80,zc+.02),('#C98436','#D99A4C')[i%2] if not bus else ('#5B3A6E','#6E4A84')[i%2],n=14)
  recto((-W/2-.4,1.78,zc+H/2+.2),(W/2+.4,1.78,zc+H/2+.2),.03,ORO)
  # asientos de espalda, a los lados, y mesita
  for x in(-3.05,3.05):cj((1.35,.34,1.55),(x,.55,.62),A,.14);cj((1.02,.36,.30),(x,.50,1.50),BR,.08);cj((1.36,1.2,.36),(x,1.1,.20),B,.12);cj((.14,1.0,.12),(x-.72*(1 if x<0 else -1)*-1,.95,.72),HI,.04)
  cj((1.5,.85,.07),(0,1.40,.74),MAD if not bus else '#B9BEC4',.04);cil(.05,.7,(0,1.40,.36),HI)
  torno([(0,.0),(.13,.0),(.15,.02),(0,.02)],BLA,(-.32,1.25,.78));torno([(0,0),(.055,0),(.06,.03),(.042,.10),(.062,.19),(.055,.19),(0,.17)],'#A33A16',(-.32,1.25,.80))
  if bus:
    cil(.07,.26,(.34,1.3,.90),'#F2D24A',n=20);cil(.03,.08,(.34,1.3,1.06),BLA,n=14);cj((.16,.005,.10),(.34,1.228,.90),BLA,0);letra('KOLONYA',.028,(.34,1.224,.90),VER,g=.001)
    cj((12,1.0,.14),(0,1.3,3.18),'#C9C2B6',.03);[cil(.05,.03,(-1.2+i*1.2,.9,3.09),mat('#FFF1C8',.4,em=2.5)) for i in range(3)]
  else:
    cj((.42,.30,.02),(.35,1.32,.785),'#F6E6C8',0);letra('BİLET',.07,(.35,1.32,.80),ROJO,(0,0,-8),g=.002);tor(.10,.035,(.05,1.52,.80),'#B9702A')
    for i in range(9):recto((-4+i,1.2,3.02),(-4+i,1.9,3.02),.018,ORO)
    recto((-4.5,1.2,3.02),(4.5,1.2,3.02),.025,ORO);cj((.95,.5,.5),(-1.5,1.55,3.32),'#C7512F',.08);cj((.7,.45,.36),(1.2,1.55,3.24),'#2F7F86',.08)
  camara((0,-5.3,1.75),(0,2,1.60),36);sol(.0,amb=.42 if bus else .62);area((0,-3.4,3.6),(0,1.6,1.1),150 if bus else 240,3,(1,.86,.66) if bus else (1,.94,.86));area((0,4.5,2.6),(0,1,.8),60 if bus else 260,3,(.72,.78,1) if bus else (1,.97,.9))
def campo():
  random.seed(11);L=24
  def pon(f):
    for d in(-L,0,L):f(d)
  cj((90,14,.1),(0,6,-.25),mat('#A9B868',.9),0)
  for i in range(16):
    x=-L/2+i*1.5;h=.9+.9*abs(math.sin(i*2.1+.4));pon(lambda d,x=x,h=h,i=i:esf(1.0,(x+d,9+.6*(i%3),-.4),('#8FA866','#A3AE6C','#7E9C60')[i%3],(1.9,1,h*1.35)))
  for i in range(42):
    x=-L/2+i*L/42+random.uniform(-.2,.2);y=random.choice((1.0,2.4,3.8));k=.75+.2*random.random();pon(lambda d,x=x,y=y,k=k:(cil(.06*k,.4*k,(x+d,y,.05),'#7A6048',n=10),esf(.32*k,(x+d,y,.45*k),'#7F9668',(1.1,1,.85)),esf(.22*k,(x+d+.2*k,y-.05,.36*k),'#8EA576')))
  for i,(x,f) in enumerate(((-8.5,Mz.casa1),(-7.3,Mz.casa2),(1.5,Mz.casa3),(7.6,Mz.casa1),(8.7,Mz.casa2))):pon(lambda d,x=x,f=f:grupo(f,(x+d,4.8,-.2),(0,0,0),1.35))
  pon(lambda d:(cil(.09,1.4,(8.1+d,5.2,.6),'#E8E0D0',n=14),cil(.10,.25,(8.1+d,5.2,1.42),'#6F8791',r2=0,n=14)))
  for i in range(12):pon(lambda d,i=i:(cil(.03,1.9,(-L/2+i*2+d,-.2,.6),'#6B4A32',n=8),cj((.5,.04,.04),(-L/2+i*2+d,-.2,1.45),'#6B4A32',0)))
  camara((0,-20,1.25),(0,4,.95),50,2000,420);s=bpy.context.scene;s.camera.data.type='ORTHO';s.camera.data.ortho_scale=L;sol(2.9,(-1,-1.4,1.2),amb=.8)
def basmane():
  cj((18,9,.2),(0,-1,-.1),mat('#CFC2AB',.9,coat=0),0);[cj((18,.02,.21),(0,-5+i*.8,-.095),'#B9AB92',0) for i in range(10)]
  P='#E8D7B6';VENT='#F3E4CB'
  cj((3.6,1.5,3.6),(0,3.3,1.8),P,.03);[cj((3.4,1.3,2.5),(s*3.4,3.4,1.25),P,.03) for s in(-1,1)]
  sil([(-2.0,0),(2.0,0),(0,.85)],1.6,LAD,(0,3.3,3.6),(90,0,0),0);[cj((3.5,1.45,.16),(s*3.4,3.4,2.56),LAD,.02) for s in(-1,1)]
  arco(0,2.52,.0,1.5,2.1,'#6B4024',.06,VENT);cj((.05,.05,1.9),(0,2.44,.95),VENT,0)
  for x in(-1.25,1.25):arco(x,2.52,.35,.5,1.2,VID,.05,VENT)
  for s in(-1,1):
    for k in(-1,0,1):arco(s*3.4+k*1.0,2.72,.35,.55,1.45,VID,.05,VENT)
  cil(.42,.10,(0,2.50,3.05),BLA,(90,0,0));tor(.42,.04,(0,2.44,3.05),MADO,(90,0,0));cj((.04,.03,.28),(0,2.42,3.17),NEG,0);cj((.22,.03,.04),(.10,2.42,3.05),NEG,0)
  cj((2.9,.10,.40),(0,2.42,2.42),'#1F4E8C',.03);letra('İZMİR BASMANE',.25,(0,2.36,2.42),BLA,g=.01)
  for x in(-5.2,5.3):grupo(Mz.palma,(x,1.4,0),(0,0,x*20),2.1)
  for x in(-2.6,2.6):grupo(Mz.farol,(x,1.2,0),(0,0,0),2.3)
  camara((0,-8.8,1.9),(0,3,1.72),36);sol(2.9,(-1,-1.5,1.4),(1,.90,.76))
def otogar():
  cj((18,9,.2),(0,-1,-.1),mat('#B9B0A2',.9,coat=0),0)
  for i in range(5):cj((.10,5,.012),(-5+i*2.6,1.4,.006),BLA,0)
  for x,c,c2 in((-3.4,'#F1EDE4','#7A2A6B'),(3.5,'#F1EDE4','#1F7A6B')):
    cj((3.6,1.5,2.0),(x,3.6,1.25),c,.14);cj((3.62,1.52,.34),(x,3.6,.50),c2,.04);cj((3.2,.05,.62),(x,2.83,1.62),'#26343E',.05)
    for i in range(3):cil(.28,.14,(x-1.1+i*1.1,2.92,.28),NEG,(90,0,0))
    for i in range(4):cj((.03,.06,.62),(x-1.0+i*.72,2.82,1.62),c,0)
  letra('KAPADOKYA',.27,(-3.4,2.80,.98),'#7A2A6B',g=.006);letra('EGE TUR',.27,(3.5,2.80,.98),'#1F7A6B',g=.006)
  cj((18,3.4,.14),(0,3.2,3.05),'#2B4E63',.03);cj((18,.14,.46),(0,1.5,3.05),'#2B4E63',.03);letra('İZMİR OTOGARI',.30,(0,1.40,3.05),'#F6D28A',g=.012)
  for x in(-6,0,6):cil(.09,3,(x,1.9,1.5),'#C9CED2')
  cj((2.2,.8,1.0),(0,1.0,.5),'#7A2A6B',.04);cj((2.35,.95,.08),(0,1.0,1.04),BLA,.02);cj((1.7,.06,.36),(0,.58,.62),BR,.02);letra('BİLET',.24,(0,.54,.62),'#7A2A6B',g=.008)
  [cil(.10,.03,(-4+i*2.7,.9,2.86),mat('#FFF1C8',.4,em=3)) for i in range(4)]
  for i in range(3):cj((.62-.1*i,.40,.46),(2.1+i*.72,.7,.24),('#C7512F','#24507E','#2F7F86')[i],.06)
  camara((0,-7.0,1.9),(0,3,1.42),34);sol(.7,(-1,-1.4,1.0),(.72,.74,1),.34);area((-3,.2,2.8),(-2,2,.5),170,2.2);area((3,.2,2.8),(2,2,.5),170,2.2)
def goreme():
  cj((40,20,.2),(0,4,-.1),mat('#D9B98E',.95,coat=0),0);random.seed(2)
  for x,y,k,s in((-4.6,5.5,0,2.0),(-2.7,8,1,2.3),(4.7,6.2,2,1.8),(2.9,9,0,2.3),(6.8,9,1,2.3),(-7,9,2,2.2)):grupo(K.hada(k),(x,y,0),(0,0,x*30),s)
  def casa():K.base(0)();K.piso(0)();
  grupo(K.base(0),(0,3.4,0),(0,0,0),1.75);grupo(K.piso(0),(0,3.4,1.80),(0,0,0),1.75);grupo(K.punta(0),(0,3.4,3.08),(0,0,0),1.75);grupo(K.cerrada,(0,3.4,0),(0,0,0),1.75);letra('GÖREME',.24,(0,3.36,1.58),'#5A3216',g=.008)
  for x,z,k,s in((-3.4,4.6,('#D9302B','#F6E6C8','#F2B632'),1.0),(3.7,5.0,('#2A7FB8','#F6E6C8','#E2563B'),1.15),(1.4,6.0,('#F2B632','#E2563B'),.7),(-1.7,6.1,('#7A3F8A','#F0A0B8','#F6E6C8'),.62)):grupo(K.globo(k),(x,8,z-1.3),(0,0,0),s)
  grupo(K.cantaros,(-2.6,1.6,0),(0,0,0),1.6);grupo(K.alfombras,(2.5,2.0,0),(0,0,-14),1.5)
  camara((0,-8.4,2.0),(0,3.4,2.15),36);sol(2.7,(-1.2,-1.1,1.0),(1,.84,.68),.66)
E={'muelle':(muelle,1),'cubierta':(cubierta,0),'costa':(costa,0),'anden':(anden,1),'tren':(lambda:vagon(0),0),'campo':(campo,0),'basmane':(basmane,0),'otogar':(otogar,1),'bus':(lambda:vagon(1),0),'goreme':(goreme,0)}
if __name__=='__main__':
  q=int(sys.argv[1]);escena(900,q)
  for k in (sys.argv[2:] or E):limpia();E[k][0]();sale(k,False)
