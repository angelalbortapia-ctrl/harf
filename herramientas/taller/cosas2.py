from kit import *
from cosas import cuadrup,ed,toldo,vent,KO,VT,pagina
G={};OP={}
def g(f):G[f.__name__]=f;return f
def op(n,**k):OP[n]=k
VID=lambda c='#CFE6EA':mat(c,.03,trans=.9)
def AGUA():
  m=bpy.data.materials.new('ag');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin('#8FD0E0');b.inputs['Alpha'].default_value=.22;b.inputs['Roughness'].default_value=.05;b.inputs['Coat Weight'].default_value=1;return m
MAR=lambda:mat('#35A7C4',.08,coat=1)
@g
def posta():
  caja((1.15,.72,1.35),(0,0,1.45),AMA,bev=.14);caja((.12,.12,.95),(0,0,.45),NEG,bev=.02);cil(.42,.08,(0,0,.04),NEG);caja((.80,.05,.10),(0,-.365,1.72),NEG,bev=.02);letra('PTT',.36,(0,-.38,1.36),'#1F2F6A')
  def f():caja((.72,.03,.46),(0,0,0),BLA,bev=.01);sil([(-.35,.22),(.35,.22),(0,-.05)],.03,CRE,(0,-.02,0),bev=.005);cil(.06,.03,(0,-.035,-.03),ROJO,(90,0,0),.005)
  grupo(f,(.18,-.42,1.86),(-8,14,0))
@g
def kulaklik():
  tubo([(-.85,0,.75),(-.92,0,1.55),(0,0,2.15),(.92,0,1.55),(.85,0,.75)],.09,NEG);tubo([(-.62,0,1.72),(0,0,2.03),(.62,0,1.72)],.12,ROJO)
  for s in(-1,1):cil(.42,.26,(s*.88,0,.62),ROJO,(0,90,0),.08);cil(.36,.24,(s*.70,0,.62),NEG,(0,90,0),.09);cil(.20,.30,(s*.90,0,.62),ORO,(0,90,0),.02)
def icos():
  p=(1+5**.5)/2;V=[Vector(v).normalized() for v in((0,1,p),(0,-1,p),(0,1,-p),(0,-1,-p),(1,p,0),(-1,p,0),(1,-p,0),(-1,-p,0),(p,0,1),(p,0,-1),(-p,0,1),(-p,0,-1))];return V
@g
def futbol():
  esf(1,(0,0,1),BLA);V=icos();Q=Euler((.25,.1,.2)).to_quaternion()
  for v in V:
    w=Q@v
    def f():cil(.33,.05,(0,0,0),NEG,n=5,bev=.02)
    e=grupo(f,w*.965+Vector((0,0,1)));e.rotation_mode='QUATERNION';e.rotation_quaternion=w.to_track_quat('Z','Y')
    n=sorted(V,key=lambda u:(u-v).length)[1:6]
    for u in n:
      if (u.x,u.y,u.z)>(v.x,v.y,v.z):
        P=[];
        for k in(.30,.4,.5,.6,.70):q=(Q@(v.lerp(u,k))).normalized()*1.003;P.append((q.x,q.y,q.z+1))
        tubo(P,.012,GRI)
@g
def basket():
  esf(1,(0,0,1),mat('#DB6F22',.6));tor(1,.022,(0,0,1),NEG,(0,20,0));tor(1,.022,(0,0,1),NEG,(80,0,25));
  for s in(-1,1):
    P=[]
    for i in range(24):a=2*pi*i/24;x=s*(.62+.12*math.cos(2*a));q=math.sqrt(1-x*x);P.append((x*1.003,q*math.cos(a)*1.003,1+q*math.sin(a)*1.003))
    tubo(P,.022,NEG,True)
@g
def tenis():
  def f():
    tor(.72,.075,(0,0,0),ROJO,(90,0,0),sc=(1,1.22,1))
    for i in range(-4,5):x=i*.15;h=.86*math.sqrt(max(0,1-(x/.72)**2));recto((x,0,-h),(x,0,h),.012,BLA)
    for i in range(-5,6):z=i*.155;w=.70*math.sqrt(max(0,1-(z/.88)**2));recto((-w,0,z),(w,0,z),.012,BLA)
    recto((-.22,0,-.84),(0,0,-1.25),.045,ROJO);recto((.22,0,-.84),(0,0,-1.25),.045,ROJO);cil(.09,.95,(0,0,-1.65),NEG,bev=.04)
  grupo(f,(-.2,.1,2.0),(-8,24,0));esf(.36,(.85,-.45,.36),'#CDE04A');tubo([(.85+.36*math.sin(a)*.98,-.45-.36*math.cos(a)*.9,.36+.13*math.sin(2*a)) for a in[-1.4,-.7,0,.7,1.4]],.02,BLA)
@g
def voley():
  esf(1,(0,0,1),BLA)
  Q=Euler((.5,.2,.4)).to_quaternion()
  for k,(ax,c) in enumerate(((0,AZUL),(1,AMA),(2,AZUL))):
    for sg in(-1,1):
      for w in(-.36,0,.36):
        P=[]
        for i in range(13):
          t=-.62+1.24*i/12;v=[0,0,0];v[ax]=sg;v[(ax+1)%3]=t;v[(ax+2)%3]=w;v=(Q@Vector(v)).normalized()*.965;P.append((v.x,v.y,v.z+1))
        tubo(P,.115,c if w==0 else BLA)
def libro(c,w,d,h,z,a):
  def f():caja((w,d,h),(0,0,0),c,bev=.025);caja((w-.06,d-.02,h*.68),(.05,-.035,0),CRE,bev=.005);
  grupo(f,(0,0,z+h/2),(0,0,a))
@g
def kitaplar():
  z=0
  for c,h,a in((AZUL,.30,4),(ROJO,.24,-9),(TUR,.32,7),(AMA,.22,-4)):libro(c,1.7,1.15,h,z,a);z+=h
  def f():caja((1.2,.85,.18),(0,0,0),'#7A4B8E',bev=.02)
  grupo(f,(.05,0,z+.09),(0,0,14))
@g
def klaket():
  caja((2.0,.12,1.3),(0,0,.66),NEG,bev=.03);caja((1.8,.02,.03),(0,-.07,.72),BLA,bev=.003);caja((.03,.02,.55),(-.3,-.07,.38),BLA,bev=.003);letra('FİLM',.32,(0,-.07,.98),BLA)
  for z,a in((1.42,0),(1.74,12)):
    def f():
      caja((2.0,.12,.24),(1.0,0,0),NEG,bev=.02)
      for i in range(5):sil([(.05+i*.4,-.11),(.23+i*.4,-.11),(.35+i*.4,.11),(.17+i*.4,.11)],.13,BLA,bev=.003)
    grupo(f,(-1,0,z),(0,-a,0))
def sombrilla(x,y,h,r,c):
  recto((x,y,0),(x-.1,y,h+.1),.04,BLA);n=8
  for i in range(n):
    P=[(0,0,0)];a0,a1=2*pi*i/n,2*pi*(i+1)/n
    me=bpy.data.meshes.new('s');v=[(0,0,.42)]
    for t in(.35,.7,1):
      for k in range(5):a=a0+(a1-a0)*k/4;v.append((r*t*math.cos(a),r*t*math.sin(a),.42*(1-t**1.7)-(.05*math.sin(pi*k/4) if t==1 else 0)*-1))
    f=[(0,1+k,2+k) for k in range(4)]+[(1+5*j+k,6+5*j+k,7+5*j+k,2+5*j+k) for j in range(2) for k in range(4)]
    me.from_pydata(v,[],f);o=bpy.data.objects.new('s',me);bpy.context.collection.objects.link(o);fin(o,c if i%2 else BLA,(x-.1,y,h),(0,-9,0));q=o.modifiers.new('s','SOLIDIFY');q.thickness=.03
  esf(.05,(x-.17,y,h+.45),ORO)
@g
def plaj():
  cil(1.8,.16,(0,.2,.08),'#EBCB8E',bev=.07,n=72);cil(1.35,.17,(-.35,1.0,.09),MAR(),bev=.05);tor(1.35,.05,(-.35,1.0,.165),BLA);sombrilla(-.55,.05,1.55,.95,ROJO)
  def f():caja((.62,1.2,.07),(0,0,0),TUR,bev=.02);[caja((.63,.09,.075),(0,y,0),BLA,bev=.01) for y in(-.35,0,.35)]
  grupo(f,(.45,-.35,.20),(0,0,-16));esf(.24,(1.05,.45,.40),AMA);tor(.24,.035,(1.05,.45,.40),ROJO,(20,40,0))
@g
def gunessemsiye():
  cil(1.2,.08,(0,0,.04),'#D9C7A2',bev=.03);sombrilla(.05,.1,1.7,1.25,TUR);cil(.42,.05,(.25,-.35,.78),BLA);cil(.04,.75,(.25,-.35,.40),NEG)
  for s in(-1,1):cil(.17,.07,(.25+s*.62,-.35,.45),AMA);cil(.05,.42,(.25+s*.62,-.35,.22),MADO)
  for x in(.12,.38):cil(.05,.13,(x,-.38,.87),'#9A3A1E',r2=.065)
@g
def dag():
  cil(1.7,.12,(0,0,.06),'#7DB35A',bev=.05)
  for x,y,r,h in((-.35,.1,1.05,2.1),(.72,.05,.80,1.45)):
    cil(r,h,(x,y,h/2+.08),'#8C7B6C',n=9,r2=0,bev=0);cil(r*.40,h*.39,(x,y,h*.81+.09),BLA,n=9,r2=0,bev=0)
  for x,y in((-1.15,-.55),(1.2,-.6),(.25,-.95),(-.55,-1.05)):cil(.05,.2,(x,y,.2),MADO);cil(.21,.36,(x,y,.42),VER,r2=0,bev=0);cil(.16,.3,(x,y,.62),VER,r2=0,bev=0)
@g
def sahan():
  torno([(.85,0),(.95,.05),(1.05,.22),(1.0,.23),(.90,.08),(0,.07)],'#B4622F',(0,0,.02))
  for s in(-1,1):tubo([(s*1.0,-.18,.2),(s*1.28,-.12,.26),(s*1.28,.12,.26),(s*1.0,.18,.2)],.045,ORO)
  for x,y,r in((-.32,.12,.48),(.36,-.14,.46)):esf(r,(x,y,.12),BLA,(1.05,.95,.14));esf(r*.40,(x,y-.02,.17),'#F0A21E',(1,1,.62))
  for i in range(7):a=i*.9;esf(.03,(.6*math.cos(a),.5*math.sin(a),.19),VER)
op('sahan',elev=34)
@g
def para():
  def b(z,a,c,t):
    def f():caja((1.9,.95,.05),(0,0,0),c,bev=.01);caja((1.7,.78,.055),(0,0,0),BLA,bev=.005);cil(.27,.06,(-.45,0,0),c,bev=.005);letra(t,.42,(.42,0,.03),c,(0,0,0),.004)
    grupo(f,(-.1,.15,z),(0,0,a))
  b(.03,9,VER,'20');b(.09,-6,'#B0561A','50');b(.15,3,ROJO,'10')
  for i in range(5):cil(.34,.085,(.85+.03*(i%2),-.62,.05+i*.09),ORO,bev=.02)
  cil(.34,.085,(.15,-.80,.05),ORO,bev=.02);letra('₺',.40,(.85,-.62,.47),'#8A5A10',(0,0,0),.012)
op('para',elev=34)
@g
def ay():
  # luna: circulo grande menos circulo corrido; se cortan en la misma cuerda
  d,q=.52,.86;x0=(1+d*d-q*q)/(2*d);a0=math.acos(x0);b0=math.atan2(math.sin(a0),x0-d);P=[(math.cos(a),math.sin(a)) for a in[a0+(2*pi-2*a0)*i/40 for i in range(41)]]+[(d+q*math.cos(a),q*math.sin(a)) for a in[-b0-(2*pi-2*b0)*i/30 for i in range(1,30)]]
  sil([(x,z+1.1) for x,z in P],.34,AMA,bev=.045)
  for x,z,s in((.95,1.75,.20),(1.25,1.05,.14),(.62,1.10,.13)):sil([(s*(1 if i%2==0 else .42)*math.sin(i*pi/5)+x,s*(1 if i%2==0 else .42)*math.cos(i*pi/5)+z) for i in range(10)],.10,'#F2CF2E',bev=.02)
def nube(z,c):
  for x,y,r in((-.72,0,.42),(-.22,0,.62),(.42,.02,.52),(.85,0,.34),(.1,-.25,.45)):esf(r,(x,y,z+r*.45),c)
  caja((1.7,.7,.36),(.05,-.02,z+.10),c,bev=.17)
@g
def yagmur():
  nube(1.4,'#AEBBC8')
  for x,z in((-.65,.92),(-.2,.55),(.25,.95),(.65,.52),(.0,.15)):esf(.12,(x,-.05,z),mat('#3E9BD6',.1),(.85,.85,1.1));cil(.105,.22,(x,-.05,z+.13),mat('#3E9BD6',.1),r2=0,bev=0)
@g
def gunes():
  esf(.72,(0,0,1.2),AMA)
  for i in range(12):
    a=i*pi/6
    def f():cil(.15,.42 if i%2 else .30,(0,0,1.02 if i%2 else .96),'#EE9A22',r2=.02)
    grupo(f,(0,.05,1.2),(0,math.degrees(a),0))
  for s in(-1,1):esf(.075,(s*.24,-.68,1.30),NEG,(1,.5,1.3));esf(.10,(s*.42,-.58,1.10),'#EE8A5A',(1,.4,.7))
  tubo([(-.17,-.70,1.08),(0,-.73,1.0),(.17,-.70,1.08)],.03,NEG)
@g
def kar():
  C=mat('#A9D8EE',.15)
  def f():
    for i in range(6):
      a=i*pi/3;d=Vector((math.sin(a),0,math.cos(a)));recto((0,0,0),d*1.05,.075,C);esf(.11,d*1.05,C)
      for t,l in((.50,.34),(.76,.24)):
        for s in(-1,1):b=a+s*R(52);recto(d*t,d*t+Vector((math.sin(b),0,math.cos(b)))*l,.055,C)
    esf(.17,(0,0,0),C)
  grupo(f,(0,0,1.15))
@g
def gevrek():
  import random;q=random.Random(2)
  def a(z,x,y,t):
    def f():
      for ph in(0,pi):
        P=[]
        for i in range(60):b=2*pi*i/60;r=.72+.11*math.cos(b*9+ph);P.append((r*math.cos(b),r*math.sin(b),.11*math.sin(b*9+ph)))
        tubo(P,.155,'#BF6A24',True)
      for i in range(110):b=q.random()*6.28;c=q.random()*pi;r=.72+.25*math.cos(c);esf(.028,(r*math.cos(b),r*math.sin(b),.245*math.sin(c)+.01),'#F2DDA8',(1.5,1,.7),(0,0,q.random()*180))
    grupo(f,(x,y,z),t)
  a(.28,0,0,(0,0,0));a(1.12,-.10,.42,(68,0,8))
op('gevrek',elev=24)
@g
def defter():
  def f():
    caja((1.4,.16,1.9),(0,0,.95),AZUL,bev=.05);caja((1.36,.12,1.84),(.05,.0,.95),BLA,bev=.01);caja((.9,.03,.46),(.08,-.085,1.35),CRE,bev=.01);letra('Defter',.20,(.08,-.105,1.35),NEG,g=.004)
    for i in range(9):tor(.085,.02,(-.68,0,.2+i*.19),GRI)
  grupo(f,rot=(-10,0,8))
@g
def kalem():
  def f():
    cil(.17,1.7,(0,0,0),AMA,n=6,bev=.015);cil(.17,.34,(0,0,-1.02),'#E8C79A',n=24,r2=.0,rot=(180,0,0),bev=0);cil(.05,.11,(0,0,-1.145),NEG,r2=0,rot=(180,0,0),bev=0);cil(.18,.16,(0,0,.93),GRI);cil(.165,.22,(0,0,1.10),'#E8848A',bev=.06)
  grupo(f,(0,0,1.0),(0,40,0))
@g
def sirtcanta():
  caja((1.35,.70,1.75),(0,0,.90),ROJO,bev=.26);caja((1.05,.24,.75),(0,-.40,.52),'#B5281F',bev=.10);tubo([(-.42,-.53,.78),(.42,-.53,.78)],.022,ORO);sil([(-.62,.0),(.62,.0),(.56,.42),(.3,.60),(-.3,.60),(-.56,.42)],.14,TUR,(0,-.36,1.10),(80,0,0),.04);tubo([(-.2,0,1.76),(-.17,0,1.96),(.17,0,1.96),(.2,0,1.76)],.05,NEG)
  for s in(-1,1):caja((.14,.05,.34),(s*.32,-.42,1.08),MADO,bev=.02);caja((.2,.5,.55),(s*.70,.02,.45),'#B5281F',bev=.09)
@g
def araba_market():
  C=GRI
  def pt(x,z,s):return(x,s*(.42+.06*(x+.7)),z)
  for s in(-1,1):
    for z in(.72,.92,1.12,1.32):recto(pt(-.75+.10*(1.32-z),z,s),pt(.85,z,s),.025,C)
    for i in range(8):x=-.70+i*.22;recto(pt(x,.72,s),pt(x,1.32,s),.018,C)
    recto(pt(-.8,1.32,s),(-1.25,s*.40,1.55),.04,C);recto(pt(-.65,.72,s),(-.55,s*.42,.28),.035,C);recto((-.55,s*.42,.28),(.75,s*.45,.28),.035,C)
    for x in(-.5,.7):cil(.13,.08,(x,s*.45,.14),NEG,(90,0,0),.03)
  for z in(.72,1.32):
    recto(pt(.85,z,-1),pt(.85,z,1),.03,C)
  caja((1.5,.85,.04),(.05,0,.72),C,bev=.01);cil(.055,.9,(-1.25,0,1.55),ROJO,(90,0,0))
  caja((.42,.40,.62),(-.35,0,1.10),AMA,bev=.03);esf(.22,(.12,-.12,1.0),ROJO);esf(.22,(.12,.22,1.0),VER);cil(.14,.75,(.52,.05,1.20),AZUL,bev=.05);cil(.07,.14,(.52,.05,1.64),BLA)
@g
def kahvecuval():
  T=mat('#C6A06A',.85);torno([(.70,0),(.88,.10),(.92,.6),(.80,1.05),(.84,1.18),(.92,1.22),(.84,1.26),(.74,1.12),(0,1.02)],T,cur=True);import random;q=random.Random(5)
  for i in range(60):
    a=q.random()*6.28;r=.70*math.sqrt(q.random());p=(r*math.cos(a),r*math.sin(a),1.10+.22*(1-(r/.7)**2)+q.random()*.03);esf(.105,p,'#4A2816',(1.35,.95,.7),(q.random()*50,q.random()*40,q.random()*180))
  letra('KAHVE',.28,(0,-.93,.62),'#5A3216',g=.01)
  for x,y in((1.15,-.45),(1.0,-.85),(-1.1,-.6)):esf(.13,(x,y,.09),'#4A2816',(1.35,.95,.65),(0,0,x*40));recto((x-.13,y-.04,.175),(x+.13,y+.02,.175),.012,'#2E170B')
@g
def anahtar():
  C=mat('#AEB6BE',.25,.7)
  def f():
    P=[(-.17,-.85),(.17,-.85),(.20,.75),(.46,1.05),(.50,1.45),(.26,1.72),(.20,1.35),(0,1.22),(-.20,1.35),(-.26,1.72),(-.50,1.45),(-.46,1.05),(-.20,.75)];sil(P,.24,C,bev=.05);tor(.27,.13,(0,0,-1.02),C,(90,0,0));sil([(-.08,-.65),(.08,-.65),(.08,.55),(-.08,.55)],.27,ROJO,bev=.02)
  grupo(f,(0,0,1.25),(-10,34,0))
@g
def telefon():
  def f():
    caja((1.15,.13,2.15),(0,0,1.08),NEG,bev=.06);caja((1.03,.02,1.95),(0,-.065,1.09),'#4E9CC4',bev=.004)
    for i,c in enumerate((ROJO,AMA,VER,'#7A4B8E',BLA,'#E87A24',TUR,AZUL,'#E58AA6')):caja((.24,.03,.24),(-.32+i%3*.32,-.08,1.55-i//3*.34),c,bev=.012)
    caja((.86,.03,.26),(0,-.08,.28),BLA,bev=.012);cil(.08,.03,(-.28,-.10,.28),VER,(90,0,0),.005);cil(.08,.03,(.0,-.10,.28),AMA,(90,0,0),.005);cil(.08,.03,(.28,-.10,.28),AZUL,(90,0,0),.005)
  grupo(f,rot=(-12,0,10))
@g
def pilbos():
  def f():
    caja((1.15,.13,2.15),(0,0,1.08),NEG,bev=.06);caja((1.03,.02,1.95),(0,-.065,1.09),'#3A3F4A',bev=.004);caja((.74,.03,.40),(-.03,-.08,1.15),BLA,bev=.012);caja((.66,.035,.32),(-.03,-.083,1.15),'#3A3F4A',bev=.01);caja((.07,.03,.18),(.38,-.08,1.15),BLA,bev=.01);caja((.13,.04,.25),(-.27,-.09,1.15),ROJO,bev=.01)
  grupo(f,rot=(-12,0,10));tubo([(.75,-.6,.05),(.35,-.95,.05),(-.35,-.75,.05),(-.9,-1.0,.05)],.035,BLA);caja((.22,.12,.09),(.82,-.52,.05),GRI,(0,0,38),.02)
@g
def mesaj():
  def b(c,x,y,z,s,cola):
    caja((1.5*s,.30,.95*s),(x,y,z),c,bev=.13);sil([(x+cola*.20,z-.40*s),(x+cola*.55,z-.40*s),(x+cola*.62,z-.78*s)],.26,c,(0,y,0),bev=.04)
  b(TUR,.32,.28,1.62,.95,1);b(BLA,-.28,-.12,.95,1.05,-1)
  for k in(-1,0,1):esf(.10,(-.28+k*.34,-.28,.95),NEG,(1,.6,1))
@g
def ot():
  torno([(.45,0),(.62,.75),(.70,.76),(.70,.92),(.60,.92),(.58,.80),(0,.80)],'#C8623A');import random;q=random.Random(7)
  for i in range(30):
    a=i*2.4;t=(i+1)/30;h=.95+1.05*(1-t)+.15*q.random();r=.10+.72*t**.6*(1 if h<1.7 else .7);x,y=r*math.cos(a),r*math.sin(a);tubo([(0,0,.8),(x*.4,y*.4,h*.75),(x,y,h)],.022,'#3E7A38');esf(.17,(x,y,h),VER if i%3 else '#69B04E',(1.15,.7,.45),(q.random()*50-25,q.random()*50-25,math.degrees(a)))
@g
def yatak():
  caja((1.6,2.4,.30),(0,0,.42),MAD,bev=.05);caja((1.7,.14,1.25),(0,1.2,.80),MAD,bev=.12);caja((1.7,.14,.72),(0,-1.2,.52),MAD,bev=.08);caja((1.52,2.25,.30),(0,0,.68),BLA,bev=.11);caja((1.60,1.45,.34),(0,-.42,.72),AZUL,bev=.13);caja((1.62,.30,.36),(0,.30,.73),BLA,bev=.12)
  for s in(-1,1):caja((.66,.46,.24),(s*.38,.82,.92),CRE,(18,0,0),.11)
op('yatak',elev=26,giro=-32)
@g
def berber():
  from PIL import Image
  im=Image.new('RGB',(240,480));px=im.load();C=[(210,59,46),(233,226,213),(47,111,184),(233,226,213)]
  for y in range(480):
    for x in range(240):px[x,y]=C[int((x/240*4+y/480*8))%4]
  im.save('/tmp/ber.png');n=48;v=[];f=[];
  for j in range(2):
    for i in range(n+1):a=2*pi*i/n;v.append((.42*math.cos(a),.42*math.sin(a),.62+j*1.3))
  for i in range(n):f.append((i,i+1,n+2+i,n+1+i))
  me=bpy.data.meshes.new('b');me.from_pydata(v,[],f);uv=me.uv_layers.new();
  for p in me.polygons:
    p.use_smooth=True
    for l in p.loop_indices:vi=me.loops[l].vertex_index;uv.data[l].uv=((vi%(n+1))/n,vi//(n+1))
  me.materials.append(mat('/tmp/ber.png',.2));o=bpy.data.objects.new('b',me);bpy.context.collection.objects.link(o)
  torno([(.62,0),(.62,.12),(.50,.20),(.50,.5),(.56,.56),(.56,.64),(0,.64)],GRI);torno([(.56,0),(.56,.08),(.48,.14),(.40,.30),(0,.32)],GRI,(0,0,1.90));esf(.28,(0,0,2.40),BLA)
@g
def kup():
  C='#C46A3C';torno([(.30,0),(.34,.06),(.24,.14),(.62,.75),(.74,1.15),(.60,1.55),(.26,1.78),(.24,2.05),(.38,2.15),(.36,2.20),(.20,2.10),(.18,1.8),(0,1.8)],C,cur=True)
  for z,c in((.80,NEG),(1.42,NEG)):r=.655 if z<1 else .67;tor(r,.022,(0,0,z),c)
  for i in range(16):a=i*pi/8;esf(.055,(.735*math.cos(a),.735*math.sin(a),1.12),AMA if i%2 else NEG,(1,1,1.3))
  for s in(-1,1):tubo([(s*.62,0,1.45),(s*.85,0,1.75),(s*.70,0,2.08),(s*.27,0,1.98)],.065,C)
@g
def camasir():
  torno([(.80,0),(1.0,.72),(1.04,.74),(1.04,.84),(.92,.84),(.90,.6),(0,.5)],'#D9B27A')
  for j in range(5):tor(.82+.045*j,.035,(0,0,.10+j*.14),'#B98A4E')
  for x,y,c,r in((-.42,.1,AZUL,12),(.30,.25,ROJO,-14),(.1,-.35,BLA,5),(-.2,.35,AMA,30),(.55,-.15,TUR,-20)):caja((.85,.62,.30),(x,y,.98),c,(r,r*.7,r*2),.13)
  tubo([(.4,-.62,.95),(.5,-1.0,.80),(.52,-1.12,.35)],.15,BLA)
def hali(c):
  C=KO[c]
  def f():
    caja((2.3,1.5,.07),(0,0,0),C,bev=.02);caja((2.05,1.25,.075),(0,0,0),CRE,bev=.005);caja((1.93,1.13,.08),(0,0,0),C,bev=.005)
    for x in(-.62,0,.62):cil(.36,.09,(x,0,0),CRE,n=4,bev=.004);cil(.24,.096,(x,0,0),AMA if c!='sari' else ROJO,n=4,bev=.004);cil(.11,.10,(x,0,0),C,n=4,bev=.004)
    for i in range(16):
      for s in(-1,1):recto((s*1.14,-.70+i*.093,0),(s*1.34,-.70+i*.093,0),.022,CRE)
  grupo(f,(0,0,.86),(52,0,0))
for c in('mavi','kirmizi','yesil','sari'):G['hali-'+c]=(lambda c=c:hali(c));OP['hali-'+c]=dict(elev=16,giro=-10)
def baklava(t):
  plato(ORO)
  def r(x,y,z):
    def f():
      for i in range(5):cil(.40,.075,(0,0,.04+i*.08),'#C9822E' if i%2 else '#E5B04E',n=4,bev=.015,sc=(1.15,.8,1))
      cil(.17,.06,(0,0,.44),t,bev=.02);[esf(.05,(.12*math.cos(k*1.3),.10*math.sin(k*1.3),.47),t) for k in range(5)]
    grupo(f,(x,y,z))
  for x,y in((-.48,0),(.48,0),(0,-.36),(0,.36)):r(x,y,.12)
  r(0,0,.55)
for c,t in(('yesil','#7DB34A'),('sari','#D9A25A'),('kahve','#4A2816')):G['baklava-'+c]=(lambda t=t:baklava(t));OP['baklava-'+c]=dict(elev=26)
def kutu(c):
  C=KO[c];caja((1.6,1.3,1.1),(0,0,.56),C,bev=.04);caja((1.74,1.44,.30),(0,0,1.22),C,bev=.05);caja((.26,1.46,1.0),(0,0,.52),CRE,bev=.02);caja((.27,1.47,.32),(0,0,1.22),CRE,bev=.02);caja((1.76,.24,.32),(0,0,1.22),CRE,bev=.02)
  for s in(-1,1):tubo([(0,0,1.40),(s*.40,0,1.78),(s*.68,0,1.60),(s*.42,0,1.42),(0,0,1.40)],.075,CRE)
  esf(.13,(0,0,1.44),CRE)
for c in('mavi','kirmizi','sari'):G['kutu-'+c]=(lambda c=c:kutu(c))
def orejas(c,c2,red=True,h=.34):
  def f():
    for s in(-1,1):
      if red:esf(.17,(s*.36,-.55,1.80),c);esf(.10,(s*.35,-.68,1.80),c2)
      else:cil(.20,h,(s*.30,-.55,1.90),c,(0,s*14,0),.04,r2=.03);cil(.11,h*.7,(s*.29,-.64,1.87),c2,(6,s*14,0),.02,r2=.02)
  return f
@g
def kaplan():
  c='#EE8E2A';cuadrup(c,BLA,lambda:tubo([(0,1.0,.95),(.1,1.35,1.2),(-.1,1.35,1.7),(.15,1.2,2.0)],.10,c),orejas(c,BLA),.15)
  for y in(-.05,.25,.55,.85):tubo([(-.45,y,.75),(-.36,y,1.08),(0,y,1.29),(.36,y,1.08),(.45,y,.75)],.045,NEG)
  for s in(-1,1):
    for k in(0,1):tubo([(s*.30,-.88,1.78-k*.05+.0),(s*.46,-.82,1.60-k*.16)],.03,NEG)
  tubo([(-.14,-.93,1.78),(0,-.92,1.82),(.14,-.93,1.78)],.03,NEG);tubo([(-.10,-.98,1.68),(0,-.99,1.71),(.10,-.98,1.68)],.025,NEG)
@g
def tilki():
  c='#D9622B'
  def cola():tubo([(0,.95,.8),(.55,1.25,.75),(.95,1.15,1.05)],.24,c,taper=[.5,1.1,.8]);esf(.21,(1.0,1.12,1.20),BLA,(.8,.8,1.2))
  cuadrup(c,BLA,cola,orejas(c,NEG,False,.42),.6)
@g
def kurt():
  c='#8D949C'
  def cola():tubo([(0,.95,.95),(.25,1.4,.95),(.35,1.55,.65)],.20,c,taper=[.6,1.1,.6])
  cuadrup(c,'#D5D2CA',cola,orejas(c,'#5B6068',False,.40),.6)
@g
def kaplumbaga():
  V='#7DB35A';esf(.95,(0,.1,.55),'#5E7F3A',(1.05,1.2,.80));caja((0.1,.1,.1),(0,.1,.6),V);tor(.98,.09,(0,.1,.48),'#C9B26A',sc=(1.03,1.2,1))
  for i in range(7):
    a=i*pi/3;x,y=((0,0) if i==6 else(.55*math.cos(a),.62*math.sin(a)));z=.55+.76*math.sqrt(max(0,1-(x/1.0)**2-(y/1.14)**2));esf(.26,(x,.1+y,z-.03),'#86A34E',(1,1,.35),(0,0,0))
  esf(.36,(0,-1.25,.92),V,(1,1.05,.98));cil(.2,.5,(0,-1.0,.70),V,(-50,0,0))
  for s in(-1,1):
    esf(.07,(s*.17,-1.55,1.02),NEG);esf(.022,(s*.16,-1.60,1.05),BLA);esf(.25,(s*.78,-.62,.20),V,(.9,1.2,.8));esf(.25,(s*.78,.85,.20),V,(.9,1.1,.8))
  tubo([(-.12,-1.60,.84),(0,-1.61,.80),(.12,-1.60,.84)],.02,NEG)
op('kaplumbaga',giro=-30)
@g
def ari():
  esf(.62,(0,.1,1.0),AMA,(1,1.35,1))
  for y in(-.12,.28,.66):q=math.sqrt(max(0,1-((y-.1)/.84)**2));tor(.61*q,.085,(0,y,1.0),NEG,(90,0,0))
  esf(.46,(0,-.85,1.1),AMA);cil(.10,.28,(0,1.02,1.0),NEG,(-90,0,0),r2=.01)
  for s in(-1,1):
    esf(.075,(s*.18,-1.24,1.18),NEG,(1,.6,1.3));esf(.52,(s*.55,.15,1.72),mat('#D7EBF2',.1,trans=.45),(.95,.62,.16),(0,s*-38,s*12));tubo([(s*.14,-1.0,1.5),(s*.22,-1.15,1.78),(s*.34,-1.22,1.86)],.025,NEG);esf(.06,(s*.35,-1.23,1.87),NEG);esf(.08,(s*.32,-1.15,1.0),'#EE8A5A',(1,.4,.7))
  tubo([(-.12,-1.29,1.0),(0,-1.31,.95),(.12,-1.29,1.0)],.022,NEG)
op('ari',giro=-34)
@g
def ayna():
  def f():
    esf(1,(0,0,0),ORO,(.78,.12,1.05));cil(1,.10,(0,-.07,0),mat('#BFDDE8',.02,.55),(90,0,0),.01,sc=(.62,.88,1),n=72);tubo([(-.25,-.14,.38),(.12,-.14,.62)],.03,BLA);tubo([(-.34,-.14,.15),(.24,-.14,.50)],.025,BLA)
    for i in range(18):a=i*pi/9;esf(.085,(.74*math.sin(a),-.05,1.0*math.cos(a)),ORO)
  grupo(f,(0,0,1.35),(-8,0,0));caja((.9,.4,.14),(0,.05,.07),ORO,bev=.05);cil(.08,.35,(0,.06,.28),ORO)
@g
def cicek():
  cil(.75,1.25,(0,0,.62),CRE,r2=.62,rot=(180,0,0)) if 0 else torno([(.12,0),(.78,1.25),(.74,1.26),(.10,.1)],'#E9B8C4');tor(.30,.06,(0,0,.42),ROJO);C=[ROJO,'#E98BA9',AMA,'#9A6BC9',BLA,'#E98BA9',ROJO,AMA]
  P=[(0,0,1.95)]+[(.52*math.cos(i*pi/3),.52*math.sin(i*pi/3),1.68) for i in range(6)]+[(.05,-.62,1.42)]
  for i in range(9):a=i*.7;esf(.24,(.66*math.cos(a),.66*math.sin(a),1.32),VER,(1,.6,.35),(20,-30,math.degrees(a)))
  for (x,y,z),c in zip(P,C):
    esf(.12,(x*1.05,y*1.05-.06,z+.10),AMA if c!=AMA else MADO)
    for k in range(6):b=k*pi/3;esf(.145,(x+.19*math.cos(b),y+.19*math.sin(b)*.8,z+.02),c,(1,.9,.7))
@g
def koli():
  C='#C39A64';caja((1.7,1.4,1.25),(0,0,.63),C,bev=.02);caja((.24,1.42,1.27),(0,0,.63),'#DDBE8C',bev=.01);caja((.42,.02,.30),(.52,-.705,.85),BLA,bev=.005);
  for s in(-1,1):sil([(-.10,.0),(.10,.0),(.0,.16)],.02,MADO,(-.62+s*.13,-.71,.42),bev=.003);recto((-.62+s*.13,-.715,.25),(-.62+s*.13,-.715,.42),.02,MADO)
op('koli',giro=-30,elev=24)
@g
def steteskop():
  C='#2A5E86';tubo([(-.55,0,2.1),(-.55,-.05,1.35),(0,-.1,.95),(.55,-.05,1.35),(.55,0,2.1)],.06,GRI);tubo([(0,-.1,.95),(.05,-.3,.35),(.75,-.35,.10),(1.05,-.2,.45),(.95,-.25,.85)],.075,C)
  for s in(-1,1):esf(.10,(s*.53,0,2.16),NEG,(1,1,1.3));tubo([(s*.55,-.02,1.75),(s*.52,-.06,1.32),(0,-.1,.95)],.08,C)
  cil(.30,.14,(.93,-.28,1.10),GRI,(80,0,0),.04);cil(.22,.16,(.93,-.29,1.10),C,(80,0,0),.02)
@g
def cekic():
  def f():
    cil(.13,1.9,(0,0,0),MAD,bev=.05,sc=(1,.8,1));cil(.16,.75,(0,0,-.55),ROJO,bev=.06,sc=(1,.8,1));C=mat('#8F979F',.25,.7);caja((.62,.36,.36),(-.05,0,.98),C,bev=.05);cil(.25,.26,(-.48,0,.98),C,(0,90,0),.04)
    for s in(-1,1):tubo([(.22,s*.09,1.0),(.55,s*.11,1.0),(.88,s*.13,.76)],.085,C,taper=[1.3,1,.45])
  grupo(f,(0,0,1.15),(0,28,0))
@g
def mum():
  torno([(.62,0),(.70,.06),(.72,.16),(.66,.17),(.60,.08),(0,.07)],ORO);tubo([(.66,0,.10),(.98,0,.14),(1.0,0,.40),(.68,0,.24)],.045,ORO);torno([(.27,.05),(.27,1.30),(.20,1.36),(0,1.33)],CRE);[tubo([(.27*math.cos(a),.27*math.sin(a),1.30),(.29*math.cos(a),.29*math.sin(a),h)],.05,CRE) for a,h in((-1.2,.85),(-2.1,1.0),(-.3,1.05))];recto((0,0,1.3),(0,0,1.5),.02,NEG)
  esf(.13,(0,0,1.66),mat('#F6A21E',.5,em=1.6),(1,1,1.25));cil(.115,.32,(0,0,1.86),mat('#F6A21E',.5,em=1.6),r2=0,bev=0);esf(.07,(0,-.09,1.63),mat('#FFE9A0',.5,em=2),(1,.6,1.3))
def nuez(p,r,c,c2):
  esf(r,p,c,(1,1,1.08));cil(r*.98,r*.30,(p[0],p[1],p[2]+r*.62),c2,r2=r*.45,bev=.02)
@g
def findik():
  C,D='#A8662E','#D9B27A'
  for p in((-.42,0,.42),(.45,.05,.42),(.02,-.55,.42),(.0,.5,.42),(.02,-.03,1.02)):nuez(p,.42,C,D)
  for s in(-1,1):esf(.40,(s*.95,-.45,.10),VER,(1.2,.7,.22),(0,s*12,s*28))
def kese(c):
  T=mat('#CDAA74',.85);torno([(.60,0),(.86,.12),(.95,.50),(.80,.95),(.36,1.25),(.28,1.34),(.40,1.52),(.52,1.64),(.44,1.62),(.24,1.40),(0,1.36)],T,sc=(1,.88,1),cur=True);tor(.33,.05,(0,0,1.32),ROJO)
  import random;q=random.Random(4)
  for i in range(11):x=-.95+q.random()*1.9;y=-.85-q.random()*.45;esf(.14,(x,y,.12),c,(1.3,.85,.8),(0,0,q.random()*180))
  cil(.36,.04,(0,-.83,.55),CRE,(84,0,0),.01);esf(.15,(0,-.87,.55),c,(1.25,.5,.85))
G['kese-kahve']=lambda:kese('#A8662E');G['kese-sari']=lambda:kese('#D9A25A')
@g
def iplik():
  for s,c in((-1,ROJO),(1,TUR)):
    x=s*.55;y=-.1*s;cil(.46,.14,(x,y,.07),MAD,bev=.04);cil(.46,.14,(x,y,1.42),MAD,bev=.04);cil(.38,1.2,(x,y,.75),c)
    for i in range(12):tor(.385,.035,(x,y,.22+i*.096),c)
  recto((-1.05,-.75,.05),(.55,-.92,.05),.026,GRI);tubo([(-.55,-.4,.6),(-.5,-.75,.3),(-.95,-.85,.05),(-.2,-1.15,.05),(.5,-.92,.05)],.02,ROJO)
@g
def limon():
  def l(x,y,z,a):
    def f():esf(.52,(0,0,0),'#F2CF2E',(1.18,1,1));esf(.16,(.60,0,0),'#F2CF2E');esf(.12,(-.60,0,0),'#D9B822')
    grupo(f,(x,y,z),(0,a,a))
  l(-.55,.25,.52,14);l(.58,.30,.52,-24)
  def h():
    cil(.50,.16,(0,0,0),'#F2CF2E',(90,0,0),.05);cil(.44,.17,(0,0,0),BLA,(90,0,0),.005)
    for i in range(8):
      a=i*pi/4;sil([(.05*math.sin(a),.05*math.cos(a)),(.40*math.sin(a-.33),.40*math.cos(a-.33)),(.41*math.sin(a),.41*math.cos(a)),(.40*math.sin(a+.33),.40*math.cos(a+.33))],.19,'#F6DD6A',bev=.015)
  grupo(h,(.05,-.55,.48),(-10,0,0));esf(.26,(-.95,.05,1.0),VER,(1.4,.6,.2),(0,-24,20))
@g
def biber():
  for x,y,c in((-.52,.2,VER),(.55,.25,ROJO),(.02,-.42,AMA)):
    for k in range(4):a=k*pi/2+.6;esf(.34,(x+.20*math.cos(a),y+.20*math.sin(a),.55),c,(1,1,1.5))
    cil(.10,.10,(x,y,1.02),'#3E7A38');tubo([(x,y,1.02),(x+.03,y,1.2),(x+.12,y,1.32)],.06,'#3E7A38')
@g
def kiraz():
  for x,y in((-.55,0),(.55,-.05),(.02,-.62)):esf(.46,(x,y,.46),'#B8202E');tubo([(x,y,.86),(x*.5,y*.3+.05,1.6),(.15,.1,2.15)],.032,'#5E7F3A')
  esf(.44,(.60,.1,2.05),VER,(1.2,.6,.2),(0,14,0));esf(.36,(-.28,.1,2.1),VER,(1.2,.6,.2),(0,-18,0))
@g
def armut():
  C=mat('#B9C846',.35)
  for x,y,s in((-.45,.15,1),(.55,-.10,.88)):torno([(0,0),(.35,.03),(.58,.28),(.60,.58),(.44,.92),(.29,1.22),(.24,1.42),(.10,1.54),(0,1.55)],C,(x,y,0),sc=(s,s,s),cur=True);tubo([(x,y,1.5*s),(x+.05,y,1.78*s)],.04,MADO);esf(.24,(x+.26,y,1.72*s),VER,(1.2,.6,.2),(0,-22,0))
@g
def salatalik():
  for a,y,z in((8,.28,.26),(-10,-.22,.26)):
    def f():
      tubo([(-1.15,0,0),(-.5,0,.06),(.5,0,.06),(1.15,0,0)],.27,'#3E7F3A',taper=[.62,1,1,.62]);esf(.17,(-1.15,0,0),'#3E7F3A');esf(.17,(1.15,0,0),'#3E7F3A')
      for i in range(12):b=i*2.1;esf(.035,(-1+i*.18,-.27*math.cos(b*.5),.05+.26*abs(math.sin(b))),'#6FA85A')
    grupo(f,(0,y,z),(0,0,a))
  for x,y,z,t in((.55,-.78,.36,-14),(.98,-.60,.34,-20)):
    def h():cil(.34,.10,(0,0,0),'#3E7F3A',(90,0,0),.02);cil(.30,.11,(0,0,0),'#DDEBB0',(90,0,0),.005);[esf(.035,(.16*math.cos(k*pi/4),-.06,.16*math.sin(k*pi/4)),BLA,(.7,.4,1.4),(0,90-k*45,0)) for k in range(8)]
    grupo(h,(x,y,z),(t,0,0))
@g
def mektup():
  def f():
    caja((2.0,.10,1.35),(0,0,.70),CRE,bev=.03);sil([(-.98,1.34),(.98,1.34),(.08,.55),(-.08,.55)],.05,BLA,(0,-.07,0),bev=.015);cil(.17,.06,(0,-.11,.62),ROJO,(90,0,0),.02)
  grupo(f,rot=(-10,0,6));sil([(.12*math.sin(i*pi/5)*(1 if i%2 else 2)*.0,0) for i in range(3)],.01,ROJO) if 0 else None
@g
def makas():
  C=mat('#B8C0C7',.2,.75)
  def f():
    for s in(-1,1):
      def h():sil([(-.09,-.1),(.10,-.1),(.13,.5),(.0,1.45),(-.07,.5)],.06,C,(0,s*.035,0),bev=.02);tubo([(0,s*.035,-.05),(-.10,s*.03,-.40),(-.28,0,-.55)],.085,ROJO);tor(.28,.085,(-.32,0,-.82),ROJO,(90,0,0),sc=(.85,1.15,1))
      if s>0:grupo(h,rot=(0,20,0))
      else:
        e=grupo(h,rot=(0,-20,0));e.scale=(-1,1,1)
    cil(.07,.16,(0,0,.12),ORO,(90,0,0),.02)
  grupo(f,(0,0,1.15),(-10,14,0))
@g
def akvaryum():
  torno([(.55,0),(.95,.35),(1.05,.80),(.88,1.28),(.66,1.48),(.72,1.56)],AGUA(),cur=True);tor(.72,.03,(0,0,1.56),BLA);tor(.96,.015,(0,0,1.12),'#7CC4D6');esf(.34,(-.05,-.35,.72),'#EE7B22',(1.35,.7,.95));sil([(.36,.72),(.72,1.0),(.72,.44)],.08,'#EE7B22',(0,-.35,0),bev=.02);esf(.06,(-.30,-.60,.80),NEG);[tor(.31,.03,(x,-.35,.72),BLA,(0,90,0),sc=(1,.7,1)) for x in(-.08,.18)]
  for i in range(16):a=i*.9;esf(.10,(.5*math.cos(a)*(i%3+1)/3,.5*math.sin(a)*(i%3+1)/3,.14),[AZUL,TUR,CRE][i%3])
  for x in(.5,.62):tubo([(x,.1,.1),(x+.08,.1,.5),(x-.04,.1,.9)],.05,VER)
# ---- Esmirna
@g
def boyoz():
  plato(AZUL)
  def b(x,y,z,k):
    def f():
      for i in range(4):torno([(.44-.05*i,0),(.47-.05*i,.05),(.42-.06*i,.10),(0,.11)],'#D9973E' if i%2 else '#E9B862',(0,0,i*.075))
      P=[(.33*t*math.cos(t*13),.33*t*math.sin(t*13),.36-.02*t) for t in[i/30 for i in range(31)]];tubo(P,.035,'#B8742A')
    grupo(f,(x,y,z),(k,0,k*8))
  b(-.45,.12,.12,0);b(.47,.15,.12,2);b(.0,-.42,.12,-2);b(.02,.02,.46,3)
  for s in(0,1):
    def h():esf(.24,(0,0,0),BLA,(1.25,1,.62));esf(.13,(0,0,.10),'#F0A21E',(1,1,.5))
    grupo(h,(.72-.32*s,-.62-.16*s,.32),(18,0,20))
op('boyoz',elev=28)
@g
def kumru():
  plato(TUR);C='#C9852F';esf(.62,(0,0,.36),C,(1.45,.80,.42));caja((1.62,.98,.07),(0,0,.50),VER,(0,0,0),.03)
  for i in range(5):cil(.24,.07,(-.6+i*.3,-.30,.57),ROJO,(6,0,0),.02)
  caja((1.56,.90,.09),(0,0,.62),AMA,bev=.03);
  for i in range(4):cil(.24,.05,(-.45+i*.3,-.30,.68),'#B5452F',(4,0,0),.015)
  esf(.62,(0,.03,.76),C,(1.45,.80,.72));import random;q=random.Random(1)
  for i in range(60):a=q.random()*6.28;r=math.sqrt(q.random())*.85;esf(.032,(.90*r*math.cos(a),.03+.50*r*math.sin(a),.76+.446*math.sqrt(1-r*r)),'#F6E6BE',(1.4,1,.6),(0,0,q.random()*180))
op('kumru',elev=22)
@g
def cigdem():
  def f():torno([(.02,0),(.62,1.55),(.59,1.56),(.0,.2)],BLA);torno([(.35,.86),(.44,1.08)],ROJO);torno([(.225,.52),(.29,.70)],ROJO)
  grupo(f,(0,0,0));import random;q=random.Random(2)
  def p(x,y,z,t):esf(.10,(x,y,z),'#3A322C',(.75,.45,1.5),t);esf(.09,(x,y-.02,z),BLA,(.25,.52,1.55),t)
  for i in range(42):a=q.random()*6.28;r=.50*math.sqrt(q.random());p(r*math.cos(a),r*math.sin(a),1.55+.20*(1-(r/.5)**2),(q.random()*70-60,q.random()*50-25,q.random()*180))
  for x,y in((-.7,-.5),(.75,-.35),(.45,-.75)):p(x,y,.07,(80,0,x*70))
@g
def saatkulesi():
  P=mat('#E9DDC6',.6)
  for i in range(3):cil(1.0-i*.12,.10,(0,0,.05+i*.10),P,n=8,bev=.01)
  caja((.66,.66,1.0),(0,0,.85),P,bev=.02);sil([(-.15,.0),(.15,.0),(.15,.42),(0,.62),(-.15,.42)],.05,MADO,(0,-.33,.36),bev=.01)
  for a in range(4):
    x,y=.62*math.cos(a*pi/2+pi/4),.62*math.sin(a*pi/2+pi/4);[cil(.045,.55,(x+dx,y+dy,.62),BLA,bev=.01) for dx in(-.10,.10) for dy in(-.10,.10)];caja((.34,.34,.08),(x,y,.92),P,bev=.01);torno([(.17,0),(.19,.09),(.10,.22),(0,.30)],'#7FA9A3',(x,y,.96))
  caja((.78,.78,.10),(0,0,1.40),BLA,bev=.02);caja((.52,.52,.95),(0,0,1.92),P,bev=.02)
  for r,x,y in((90,0,-.27),(90,0,.27)):cil(.19,.05,(x,y,1.98),CRE,(90,0,0),.01);tor(.19,.022,(x,y-.02,1.98),ORO,(90,0,0))
  cil(.19,.05,(.27,0,1.98),CRE,(0,90,0),.01);tor(.19,.022,(.285,0,1.98),ORO,(0,90,0));recto((0,-.31,1.98),(0,-.31,2.11),.014,NEG);recto((0,-.31,1.98),(.09,-.31,1.98),.014,NEG)
  caja((.66,.66,.08),(0,0,2.42),BLA,bev=.02);[cil(.045,.42,(.22*math.cos(a*pi/4),.22*math.sin(a*pi/4),2.66),BLA,bev=.01) for a in range(8)];cil(.32,.06,(0,0,2.88),BLA);torno([(.27,0),(.30,.12),(.16,.32),(.04,.44),(0,.5)],'#7FA9A3',(0,0,2.91));recto((0,0,3.36),(0,0,3.56),.02,ORO)
op('saatkulesi',elev=10,giro=-24)
@g
def gelinlik():
  torno([(.95,0),(.80,.35),(.52,.9),(.30,1.35),(.27,1.5),(.36,1.75),(.40,2.0),(.33,2.12)],'#F4EEE4',sc=(1,.8,1));tor(.29,.045,(0,0,1.45),'#E7B8C4',sc=(1,.82,1))
  for i in range(16):a=i*.393;esf(.12,(.93*math.cos(a),.75*math.sin(a),.07),'#FBF7F0')
  for i in range(9):a=i*.7;esf(.055,(.60*math.cos(a),-abs(.50*math.sin(a))-.05,.55+.06*i),'#E7B8C4')
  for s in(-1,1):tubo([(s*.30,-.05,2.08),(s*.22,-.02,2.35),(s*.05,0,2.5)],.03,'#E9DFD0')
  tubo([(-.42,0,2.42),(0,0,2.62),(.42,0,2.42)],.035,MAD);tubo([(0,0,2.6),(0,0,2.85),(.12,0,2.92),(.14,0,2.8)],.022,GRI)
@g
def gazete():
  caja((1.9,.16,2.3),(0,0,1.18),BLA,(-14,0,0),.03);caja((1.9,.10,2.3),(.10,.14,1.16),'#D8D0C0',(-14,0,4),.03)
  def f(d,x,z,c):caja((d[0],.03,d[1]),(x,-.10,z),c,bev=.006)
  def h():
    f((1.6,.30),0,.88,NEG);f((.74,.70),-.42,.25,'#2F6FB8');esf(.16,(-.30,-.13,.36),AMA,(1,.2,1));f((1.6,.04),0,.66,ROJO)
    for i in range(6):f((.72,.055),.43,.52-i*.11,GRI)
    for i in range(6):f((.72,.055),-.42,-.25-i*.11,GRI);f((.72,.055),.43,-.25-i*.11,GRI)
  grupo(h,(0,0,1.18),(-14,0,0))
@g
def balon():
  P=[(.12,0),(.30,.14),(.75,.62),(1.02,1.15),(1.06,1.55),(.90,2.0),(.55,2.32),(0,2.44)];n=48;Q=curva(P,4);v=[];fc=[]
  for r,z in Q:
    for i in range(n):a=2*pi*i/n;v.append((r*math.cos(a),r*math.sin(a),z+.95))
  for j in range(len(Q)-1):
    for i in range(n):k=(i+1)%n;fc.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i))
  me=bpy.data.meshes.new('g');me.from_pydata(v,[],fc);me.update();o=bpy.data.objects.new('g',me);bpy.context.collection.objects.link(o)
  for c in(ROJO,BLA,AMA):me.materials.append(mat(c,.45))
  for q,p in enumerate(me.polygons):p.use_smooth=True;j,i=divmod(q,n);p.material_index=2 if len(Q)*.42<j<len(Q)*.56 else (i//6)%2
  caja((.46,.46,.36),(0,0,.24),MAD,bev=.05);caja((.52,.52,.07),(0,0,.43),MADO,bev=.03);[recto((x,y,.44),(x*.6,y*.6,.98),.018,NEG) for x in(-.2,.2) for y in(-.2,.2)]
@g
def testi():
  torno([(0,0),(.34,0),(.40,.08),(.72,.62),(.74,.95),(.50,1.35),(.22,1.55),(.20,1.85),(.34,2.02),(.30,2.05),(.16,1.9)],'#B9583B',cur=True)
  for z,c in((.72,'#2A9C94'),(.98,BLA)):tor(.735,.035,(0,0,z),c)
  for i in range(10):a=i*.628;esf(.075,(.755*math.cos(a),.755*math.sin(a),.85),AMA,(1,1,1))
  for s in(-1,1):tubo([(s*.20,0,1.75),(s*.62,0,1.80),(s*.78,0,1.40),(s*.60,0,1.15)],.055,'#A34A30')
@g
def _peri():
  import capadocia as K;K.hada(0)();[setattr(o,'scale',(1.3,1.3,1.3)) for o in list(bpy.data.objects)]
  grupo(K.hada(0),(.85,.3,0),(0,0,40),.85)
@g
def asansorcuk():
  import izmir;izmir.asansor()
