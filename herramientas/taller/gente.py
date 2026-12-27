from kit import *
def cara(z=2.0,r=.62,piel=PIEL,pelo='#5A3420',tipo='corto',lentes=False,bigote=None,cx=0,cy=0,seria=False):
  esf(r,(cx,cy,z),piel,(1,.94,.98))
  for s in(-1,1):
    esf(.075,(cx+s*.22,cy-r*.90,z+.06),NEG,(1,.55,1.25));esf(.022,(cx+s*.20,cy-r*.96,z+.10),BLA)
    esf(.10,(cx+s*r*1.0,cy+.02,z),piel,(.6,.8,1.1));esf(.09,(cx+s*.36,cy-r*.78,z-.14),mat('#E8927A',.7),(1,.25,.7),(0,0,s*28))
    tubo([(cx+s*.12,cy-r*.93,z+.215),(cx+s*.21,cy-r*.91,z+.245),(cx+s*.31,cy-r*.84,z+.22)],.02,pelo if tipo!='calvo' else GRI)
  esf(.07,(cx,cy-r*.96,z-.06),piel)
  tubo([(cx-.12,cy-r*.88,z-.235),(cx,cy-r*.87,z-.285),(cx+.12,cy-r*.88,z-.235)],.02,'#9A3B2E')
  if bigote:
    for s in(-1,1):esf(.10,(cx+s*.09,cy-r*.92,z-.17),bigote,(1.25,.5,.55),(0,s*14,0))
  if lentes:
    for s in(-1,1):tor(.155,.022,(cx+s*.215,cy-r*.98,z+.06),NEG,(90,0,s*12))
    recto((cx-.07,cy-r*1.02,z+.08),(cx+.07,cy-r*1.02,z+.08),.018,NEG)
  if tipo in('corto','largo','chongo','nina','rizos'):
    # casco de pelo sin la cara
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r*1.08,segments=48,ring_count=28);o=bpy.context.object
    import bmesh;bm=bmesh.new();bm.from_mesh(o.data)
    for v in list(bm.verts):
      x,y,h=v.co/r
      lim=.30+.16*abs(x)*(1 if tipo!='largo' else .2)-(.25 if x<-.2 and tipo!='rizos' else 0)*0
      if y<-.05 and h<lim+.10*math.sin((x+.4)*4) :bm.verts.remove(v)
      elif y>=-.05 and h<(-.55 if tipo!='corto' else -.35):bm.verts.remove(v)
    bm.to_mesh(o.data);bm.free();fin(o,pelo,(cx,cy,z));q=o.modifiers.new('s','SOLIDIFY');q.thickness=.07;q.offset=0
    if tipo in('largo',):
      for s in(-1,1):esf(.24,(cx+s*.56,cy+.10,z-.42),pelo,(.75,.9,2.0),(0,s*6,0))
    if tipo=='chongo':esf(.26,(cx,cy+.05,z+.76),pelo)
    if tipo=='nina':
      for s in(-1,1):esf(.20,(cx+s*.74,cy+.1,z+.22),pelo);esf(.24,(cx+s*.84,cy+.1,z-.08),pelo,(.85,.85,1.35));tor(.11,.045,(cx+s*.68,cy+.1,z+.14),ROJO,(0,70,0))
    if tipo=='rizos':
      for i in range(26):
        a=i*2.4;h=.15+.85*(i/26);rr=r*1.05*math.sqrt(max(0,1-(h*.9)**2));y=rr*math.sin(a)
        if y<-.25 and h<.5:continue
        esf(.17,(cx+rr*math.cos(a),cy+y,z+h*r*.98),pelo)
def torso(c,piel=PIEL,cuello=None,raya=None,brazos='abajo',c2=None,z0=.35):
  torno([(.0,z0),(.55,z0),(.60,z0+.12),(.55,z0+.55),(.40,z0+.92),(.20,z0+1.06),(0,z0+1.08)],c,sc=(1,.78,1))
  cil(.17,.25,(0,0,z0+1.08),piel)
  if cuello:tor(.20,.055,(0,0,z0+1.05),cuello)
  if raya:
    for k in(.25,.48,.70):
      rr=.60-.06*(k-.12)/.4 if k<.55 else .50;tor(rr*.985,.035,(0,0,z0+k),raya,sc=(1,.79,1))
  if brazos=='abajo':
    for s in(-1,1):tubo([(s*.38,0,z0+.88),(s*.66,-.02,z0+.62),(s*.68,-.12,z0+.32),(s*.46,-.42,z0+.24)],.135,c2 or c);esf(.135,(s*.38,-.47,z0+.26),piel)
def gorra(c,z=2.0,vis=None):
  torno([(.60,.18),(.70,.34),(.66,.52),(.40,.62),(0,.64)],c,(0,0,z));cil(.61,.14,(0,0,z+.23),vis or NEG,bev=.03);esf(.40,(0,-.52,z+.20),NEG,(1,.75,.10),(12,0,0))
def base():pass
G={}
def g(f):G[f.__name__]=f;return f
@g
def anne():torso('#C8506A',cuello=CRE);cara(pelo='#6B3E26',tipo='largo')
@g
def baba():torso(AZUL,cuello=CRE);cara(pelo='#33261F',tipo='corto',bigote='#33261F')
@g
def ogul():torso('#E2A03A',raya=BLA);cara(pelo='#7A4A26',tipo='corto')
@g
def kiz():torso('#E58AA6',cuello=BLA);cara(pelo='#8A4A26',tipo='nina')
@g
def asci():
  torso(BLA,cuello=ROJO)
  for s in(-1,1):
    for k in(.6,.85,1.1):esf(.045,(s*.14,-.44+.10*(k-.6),k),NEG)
  cara(pelo='#33261F',bigote='#33261F');cil(.50,.42,(0,.02,2.60),BLA,bev=.05,r2=.54)
  for i in range(7):a=i*pi*2/7;esf(.33,(.36*math.cos(a),.36*math.sin(a),2.95),BLA)
  esf(.42,(0,0,3.05),BLA)
@g
def polis():
  torso('#27406E',cuello='#1D3157');caja((.24,.05,.28),(.25,-.42,1.0),ORO,(-14,0,0),.03);caja((1.13,.92,.13),(0,0,.50),NEG,bev=.05);caja((.22,.06,.16),(0,-.47,.50),ORO)
  cara(pelo='#2B211C');gorra('#27406E');sil([(0,.15),(.12,.06),(.10,-.09),(0,-.15),(-.10,-.09),(-.12,.06)],.05,ORO,(0,-.69,2.42),(80,0,0),.015)
@g
def isci():
  torso('#E87A24')
  for s in(-1,1):caja((.13,.04,.95),(s*.24,-.44,.80),mat('#F3EE9A',.3),(-12,0,s*4),.015)
  caja((1.0,.05,.13),(0,-.475,.62),mat('#F3EE9A',.3),bev=.015);cara(pelo='#4A3020')
  torno([(.66,.0),(.66,.10),(.62,.32),(.42,.52),(0,.58)],AMA,(0,0,2.18));cil(.78,.06,(0,-.06,2.20),AMA,bev=.03);tubo([(0,-.70,2.32),(0,-.48,2.66),(0,0,2.80),(0,.48,2.66)],.06,AMA)
@g
def hemsire():
  torso('#5FB7B0',cuello=BLA);cara(pelo='#5A3420',tipo='chongo');torno([(.50,0),(.56,.16),(.52,.30),(0,.32)],BLA,(0,-.10,2.42),(-14,0,0))
  caja((.24,.05,.075),(0,-.69,2.55),ROJO,(-14,0,0),.01);caja((.075,.05,.24),(0,-.69,2.55),ROJO,(-14,0,0),.01)
  tubo([(-.24,-.18,1.42),(-.24,-.46,1.0),(0,-.50,.82),(.24,-.46,1.0),(.24,-.18,1.42)],.035,NEG);cil(.09,.05,(0,-.52,.76),GRI,(80,0,0))
@g
def ogretmen():
  torso('#7A4B8E',cuello=CRE);cara(pelo='#3A2A20',tipo='largo',lentes=True)
  for s in(-1,1):caja((.46,.05,.60),(s*.22,-.66,.80),TUR,(-12,0,s*12),.02)
  caja((.82,.03,.54),(0,-.63,.82),BLA,(-12,0,0),.01)
@g
def sarilma():
  def a():torso('#E2A03A',brazos='');cara(pelo='#5A3420',tipo='largo')
  def b():torso(TUR,brazos='');cara(pelo='#2F2420')
  grupo(a,(-.52,0,0),(0,8,28));grupo(b,(.52,.05,0),(0,-8,-28))
  tubo([(-.75,-.25,1.12),(-.25,-.66,1.02),(.35,-.66,1.0),(.78,-.38,.98)],.13,'#E2A03A');esf(.14,(.82,-.35,.98),PIEL);tubo([(.80,-.2,.78),(.30,-.62,.70),(-.35,-.62,.72),(-.80,-.36,.75)],.13,TUR);esf(.14,(-.84,-.33,.76),PIEL)
  sil([(0,-.26),(.28,.02),(.30,.18),(.18,.28),(.05,.24),(0,.14)],.14,ROJO,(0,-.1,3.05),bev=.05,esp=True)
def pierna(P,c,z=.13):tubo(P,.15,c);a=P[-1];esf(.18,(a[0],a[1]-.08,a[2]),'#7A4A2A',(.85,1.45,.7))
@g
def kosmak():
  def f():
    torno([(0,0),(.42,0),(.48,.15),(.44,.55),(.32,.85),(0,.95)],ROJO,(0,0,1.05),sc=(1,.8,1));cara(z=2.5,pelo='#5A3420')
    tor(.60,.06,(0,0,2.74),BLA)
    tubo([(.36,0,1.8),(.62,-.28,1.55),(.50,-.62,1.75)],.11,ROJO);esf(.13,(.48,-.68,1.8),PIEL);tubo([(-.36,0,1.8),(-.62,.3,1.6),(-.55,.55,1.3)],.11,ROJO);esf(.13,(-.54,.6,1.26),PIEL)
    pierna([(-.2,0,1.1),(-.2,-.62,.95),(-.2,-.70,.55),(-.2,-.62,.22)],'#27406E');pierna([(.2,0,1.1),(.2,.25,.75),(.2,.62,.65),(.2,.95,.72)],'#27406E')
  grupo(f,rot=(8,0,62))
@g
def yuzmek():
  cil(1.75,.28,(0,0,.14),mat('#35A7C4',.08,coat=1),bev=.12)
  for r in(.75,1.15,1.5):tor(r,.03,(0,0,.29),'#BDE8F0')
  def f():cara(z=.75,pelo=ROJO);torno([(.655,.12),(.62,.36),(.40,.56),(0,.63)],ROJO,(0,.02,.75));tubo([(.45,.2,.35),(.85,-.1,.95),(.95,-.7,.85),(.9,-1.0,.40)],.13,PIEL);tubo([(-.45,.2,.3),(-.95,.2,.32)],.13,PIEL)
  grupo(f,rot=(0,0,20))
def ruedas(y0,y1,r,c=NEG):
  for y in(y0,y1):
    tor(r,.055,(0,y,r+.05),c,(0,90,0));tor(r*.86,.02,(0,y,r+.05),GRI,(0,90,0));cil(.06,.12,(0,y,r+.05),GRI,(0,90,0))
    for k in range(6):a=k*pi/6;recto((0,y-r*math.cos(a),r+.05-r*math.sin(a)),(0,y+r*math.cos(a),r+.05+r*math.sin(a)),.010,GRI)
def bici_(c=TUR):
  ruedas(-.95,.95,.62,NEG);A,B,C,D,E=(0,.95,.67),(0,.05,.62),(0,.38,1.32),(0,-.62,1.36),(0,-.95,.67)
  for a,b in((A,B),(B,C),(A,C),(C,D),(B,D)):recto(a,b,.05,c)
  recto(E,(0,-.55,1.62),.05,c);recto(C,(0,.45,1.52),.035,GRI);esf(.2,(0,.47,1.56),MADO,(.7,1.2,.4));tubo([(-.42,-.36,1.62),(-.3,-.58,1.66),(.3,-.58,1.66),(.42,-.36,1.62)],.035,GRI);cil(.16,.05,B,GRI,(0,90,0));caja((.4,.36,.26),(0,-.98,1.42),MAD,bev=.05)
@g
def bisikletli():
  def f():
    bici_(ROJO);torno([(0,0),(.36,0),(.42,.15),(.38,.55),(.28,.8),(0,.88)],TUR,(0,.38,1.62),(14,0,0));grupo(lambda:cara(z=0,r=.55,pelo='#5A3420'),(0,.12,2.95));torno([(.64,.12),(.66,.30),(.44,.60),(0,.70)],AMA,(0,.12,2.98))
    for s in(-1,1):tubo([(s*.3,.2,2.25),(s*.48,-.1,1.95),(s*.36,-.42,1.72)],.10,TUR);tubo([(s*.16,.4,1.62),(s*.2,-.10,1.35),(s*.18,.02,.75+s*.15)],.13,'#27406E')
  grupo(f,rot=(0,0,68))
