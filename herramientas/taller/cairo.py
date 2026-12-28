"""El Cairo (árabe A1): casas con mashrabiya y piedra listada, el Nilo con falucas, Bab Zuweila, la Ciudadela, las pirámides y la Esfinge. Sale a 3d/cairo.bin"""
from lugares import *
import lugares as Lu,izmir as Iz
AR='#E3C594';AR2='#D3AE78';AR3='#C99C68';CAL='#F1E2C4';TER='#B9603F';MA='#7A4A28';MA2='#93603A';TQC='#2A9C94';LAT='#C9902E'
def palma_(h=1.5,s=1):
  tubo([(0,0,0),(.05*s,0,h*.4),(.02*s,0,h)],.055,'#9A7450',taper=[1.35,1,.85]);[tor(.058,.010,(.03*s,0,h*(.12+i*.1)),'#7E5C3E') for i in range(8)]
  for i in range(11):
    a=i*2*pi/11;d=.55+.08*(i%2);P=[(.02,0,h),(.02+.5*d*math.cos(a),.5*d*math.sin(a),h+.22),(.02+d*math.cos(a),d*math.sin(a),h-.02-.10*(i%2))];tubo(P,.034,('#5F9142','#4C7F38','#74A84C')[i%3],taper=[1.1,1.5,.25])
  for i in range(4):a=i*1.6;[esf(.028,(.02+.10*math.cos(a)+.02*j,.10*math.sin(a),h-.10-.035*j),'#8A3B22') for j in range(3)]
def mashra(x,y,z,w,h,d=.16):
  """balcón cerrado de celosía"""
  cj((w,d,h),(x,y-d/2,z+h/2),MA,0);cj((w+.05,d+.05,.035),(x,y-d/2,z+h+.012),MA2,0);cj((w+.04,d+.04,.035),(x,y-d/2,z-.012),MA2,0);cj((w*.7,d*.7,.05),(x,y-d/2+.02,z-.05),MA2,0)
  nx=max(3,int(w/.065));nz=max(3,int(h/.07));o=cj((w-.05,.012,h-.06),(x,y-d-.002,z+h/2),'#F0C070',0);o['luz']=True
  for i in range(nx+1):cj((.014,.016,h-.04),(x-w/2+.025+i*(w-.05)/nx,y-d-.010,z+h/2),MA2,0)
  for j in range(nz+1):cj((w-.04,.016,.014),(x,y-d-.010,z+.03+j*(h-.06)/nz),MA2,0)
def ablaq(w,d,h,x,y,z,a=CAL,b='#C8805A',n=6):
  for i in range(n):cj((w,d,h/n),(x,y,z+(i+.5)*h/n),a if i%2 else b,0)
def almenas(x0,x1,y,z,c=CAL,n=9):
  for i in range(n):
    x=x0+(i+.5)*(x1-x0)/n;sil([(-.045,0),(.045,0),(.045,.05),(.02,.05),(.02,.085),(0,.11),(-.02,.085),(-.02,.05),(-.045,.05)],.05,c,(x,y,z),(90,0,0),0)
def base(k):
  def f():
    a,b=[(CAL,'#C8805A'),(AR,AR2),('#EAD2A8','#8FB3A8')][k]
    for s in(-1,1):ablaq(.30,1.36,1.02,s*.925,.62,0,a,b,7)
    ablaq(2.14,1.36,.30,0,.62,1.0,a,b,2);cj((2.1,.30,1.3),(0,1.28,.65),a,0);cj((2.20,1.44,.05),(0,.62,1.32),CAL,0)
    # arco de herradura sobre el local y faroles
    for s in(-1,1):cil(.055,.95,(s*.80,-.09,.475),CAL,bev=0,n=10);cj((.15,.15,.05),(s*.80,-.09,.97),CAL,0);cj((.15,.15,.06),(s*.80,-.09,.03),AR3,0)
    for s in(-1,1):recto((s*.80,-.17,1.22),(s*.80,-.17,1.10),.004,HI);o=torno([(0,-.07),(.035,-.05),(.045,.02),(.02,.06),(0,.075)],'#FFD27A' if k!=1 else '#6FC6BE',(s*.80,-.17,1.04),n=8);o['luz']=True
    if k==2:[cil(.035,.012,(-.7+i*.2,-.065,1.16),TQC,(90,0,0)) for i in range(8)]
  return f
def cerrada():
  for i in range(8):cj((.176,.05,.74),(-.62+i*.177,.03,.37),(MA,'#6B3F22','#85522E')[i%3],0)
  for x in(-.36,.36):
    for z in(.16,.37,.58):sil([(math.cos(i*pi/4+.39)*.085,math.sin(i*pi/4+.39)*.085) for i in range(8)],.02,MA2,(x,-.002,z),(90,0,0),0);cil(.018,.02,(x,-.012,z),LAT,(90,0,0))
  cj((1.5,.08,.08),(0,.02,.775),'#5E3A20',0);cj((1.50,.06,.20),(0,.03,.90),CAL,0);cj((1.52,.30,.03),(0,-.02,.008),AR2,0)
def piso(k):
  def f():
    if k==0:
      cj((2.04,1.30,.74),(0,.62,.37),CAL,0);mashra(0,-.03,.12,.62,.46,.20)
      for x in(-.70,.70):arco(x,-.035,.16,.22,.42,'#F0C070',.04,'#C8805A',True)
    if k==1:
      ablaq(2.04,1.30,.74,0,.62,0,AR,AR2,5)
      for x in(-.5,.5):mashra(x,-.03,.14,.44,.44,.17)
      arco(0,-.035,.12,.20,.46,'#F0C070',.04,CAL,True)
    if k==2:
      cj((2.04,1.30,.74),(0,.62,.37),'#E2B48A',0)
      for x in(-.66,-.22,.22,.66):arco(x,-.035,.18,.24,.44,'#F0C070',.04,CAL,True);cil(.03,.40,(x-.22,-.07,.34),CAL,n=8)
      cj((1.96,.16,.035),(0,-.10,.13),MA2,0);[recto((-.95+i*.119,-.17,.14),(-.95+i*.119,-.17,.30),.008,MA) for i in range(17)];recto((-.96,-.17,.30),(.96,-.17,.30),.012,MA)
    cj((2.12,1.38,.045),(0,.62,.745),CAL,0)
  return f
ALT=.74
def ropa(x0,x1,y,z):
  recto((x0,y,z),(x1,y,z),.005,HI)
  for i,c in enumerate((BLA,'#D9302B','#24507E',BLA,'#E2A03A')):x=x0+.09+i*(x1-x0-.1)/5;cj((.10,.008,.14),(x,y,z-.075),c,0)
def punta(k):
  def f():
    if k==0:
      almenas(-1.0,1.0,.0,0,CAL,10);cj((2.04,.05,.05),(0,0,.02),CAL,0);cil(.44,.20,(.35,.68,.10),CAL,n=16);torno([(.42,.18),(.45,.32),(.36,.52),(.18,.68),(.03,.78),(0,.80)],'#E7D3A6',(.35,.68,0),n=18);cil(.010,.16,(.35,.68,.86),ORO);tor(.035,.008,(.35,.68,.97),ORO,(90,0,0));[arco(.35+.43*math.sin(a),.68-.43*math.cos(a),.04,.07,.11,'#F0C070',.03,CAL,True,(90,0,math.degrees(a))) for a in(-.7,0,.7)];ropa(-.92,-.18,.35,.34);[cil(.008,.36,(x,.35,.18),MA) for x in(-.92,-.18)]
    if k==1:
      almenas(-1.0,1.0,.0,0,AR,10);x,y=-.45,.62;ablaq(.40,.40,.55,x,y,0,CAL,'#C8805A',5);cj((.52,.52,.04),(x,y,.57),CAL,0);cil(.15,.42,(x,y,.79),CAL,n=8);cj((.42,.42,.035),(x,y,1.01),CAL,0);[cil(.018,.20,(x+.10*math.cos(a),y+.10*math.sin(a),1.12),CAL,n=6) for a in [i*pi/3 for i in range(6)]];torno([(.14,1.22),(.17,1.28),(.10,1.42),(.02,1.52),(0,1.54)],CAL,(x,y,0),n=12);cil(.008,.14,(x,y,1.60),ORO);tor(.03,.007,(x,y,1.69),ORO,(90,0,0))
      cj((.62,.5,.05),(.48,.62,.46),MA2,0);[recto((.48+a*.27,.62+b*.21,0),(.48+a*.27,.62+b*.21,.45),.014,MA) for a in(-1,1) for b in(-1,1)];[esf(.05,(.24+i*.10,.42+.05*(i%2),.48),HOJ[i%3]) for i in range(6)];cj((.4,.2,.08),(.48,.66,.06),'#A3262A',0)
    if k==2:
      cj((2.04,.06,.13),(0,0,.06),'#E2B48A',0);cj((.72,.62,.42),(-.42,.72,.21),'#D9A578',0);arco(-.42,.40,.0,.20,.32,MA,.03,CAL);x=.48
      # palomar
      cj((.46,.46,.10),(x,.66,.05),CAL,0);torno([(.24,.1),(.22,.5),(.15,.80),(.05,.96),(0,1.0)],'#E8D3AA',(x,.66,0),n=14);[arco(x+(.235-.05*j)*math.sin(a),.66-(.235-.05*j)*math.cos(a),.20+.22*j,.04,.06,'#4B3020',.03,CAL,False,(90,0,math.degrees(a))) for j in range(3) for a in(-.7,-.1,.5)];[recto((x+.2*math.cos(a),.66+.2*math.sin(a),z),(x+.30*math.cos(a),.66+.30*math.sin(a),z),.007,MA) for z in(.36,.62) for a in [i*pi/3 for i in range(6)]];[esf(.030,(x-.18+.14*i,.40,.03+.09),BLA,(1.4,.8,.9)) for i in range(3)]
  return f
# ---------- monumentos
def piramide():
  n=17;random.seed(3)
  for i in range(n):
    w=2.0*(1-i/n);cj((w,w,1.25/n+.004),(0,0,(i+.5)*1.25/n),('#E0BE86','#D8B47A','#E6C792')[i%3],0)
  sil([(-.18,0),(.18,0),(0,.17)],.18,'#EFD9AC',(0,0,1.18),(90,0,0),0)
  for i in range(46):
    j=random.randrange(n-3);w=2.0*(1-j/n);s=random.choice((-1,1));t=random.uniform(-.45,.45)*w;z=(j+.5)*1.25/n
    cj((.10,.02,.055) if random.random()<.6 else (.07,.02,.05),(t,-w/2-.004,z),('#CBA468','#EBD0A0')[i%2],0)
  cj((.14,.06,.10),(0,-.90,.18),'#5A4026',0)
def esfinge():
  c='#DDB57A';d='#C99C5E';cj((1.5,.62,.10),(0,0,.05),AR2,0);esf(.30,(.22,0,.34),c,(1.9,.85,.95));cj((.62,.16,.12),(-.52,-.17,.16),c,.02);cj((.62,.16,.12),(-.52,.17,.16),c,.02);esf(.20,(-.24,0,.44),c,(1,1,1.5))
  sil([(-.24,-.28),(.24,-.28),(.27,-.02),(.19,.20),(0,.25),(-.19,.20),(-.27,-.02)],.26,c,(-.30,0,.86),(90,0,-90),.03);[cj((.30,.51-.02*i,.012),(-.29,0,.64+i*.055),d,0) for i in range(7)];esf(.165,(-.42,0,.88),'#E6C38C',(.75,.85,1.1));[esf(.022,(-.545,s*.06,.92),'#5A4026') for s in(-1,1)];cj((.03,.09,.015),(-.545,0,.81),'#8A6238',0);tubo([(.75,.18,.24),(.92,.3,.16),(.70,.38,.14)],.035,c)
def zuweila():
  """Bab Zuweila: la puerta con dos alminares. El hueco mide .62"""
  for s in(-1,1):
    ablaq(.62,.80,1.15,s*.66,0,0,CAL,'#D9B283',8);cil(.31,1.15,(s*.66,-.34,.575),AR,n=16);[tor(.315,.012,(s*.66,-.34,z),CAL) for z in(.3,.6,.9)];x=s*.66
    cj((.66,.84,.05),(x,0,1.17),CAL,0);cj((.30,.30,.45),(x,0,1.42),CAL,0);cj((.42,.42,.04),(x,0,1.66),CAL,0);cil(.12,.55,(x,0,1.94),CAL,n=8);cj((.34,.34,.035),(x,0,2.23),CAL,0);[cil(.015,.22,(x+.085*math.cos(a),.085*math.sin(a),2.35),CAL,n=6) for a in [i*pi/3 for i in range(6)]];torno([(.12,2.46),(.15,2.53),(.08,2.70),(0,2.80)],CAL,(x,0,0),n=12);cil(.008,.14,(x,0,2.86),ORO);tor(.03,.007,(x,0,2.95),ORO,(90,0,0))
  cj((.80,.80,.32),(0,0,1.0),CAL,0);arco(0,-.41,.0,.62,.98,'#3A2A1C',.02,'#C8805A');almenas(-.36,.36,-.36,1.16,CAL,4);[cj((.62,.06,.10),(0,.36,.05),AR3,0)]
def ciudadela():
  """la mezquita de alabastro sobre su muralla"""
  random.seed(4);cj((3.3,1.9,.75),(0,.1,.30),AR,0);[cj((3.32,1.92,.012),(0,.1,z),AR3,0) for z in(.15,.33,.51)];[(cil(.26,.95,(x,-.85,.40),AR2,n=14),almenas(x-.22,x+.22,-1.04,.87,AR2,3)) for x in(-1.55,-.55,.55,1.55)];[almenas(x,x+.78,-.83,.67,AR,5) for x in(-1.42,-.40,.62)]
  B='#E9E2D2';G_='#9FB0B8';cj((1.5,1.2,.62),(0,.25,.98),B,0);cj((1.0,1.0,.24),(0,.25,1.38),B,0);[arco(-.56+i*.28,-.36,.80,.15,.34,'#F0C070',.03,CAL,True) for i in range(5)]
  def cup(x,y,z,r):cil(r*1.02,r*.4,(x,y,z+r*.2),B,n=16);torno([(r,0),(r*.96,r*.42),(r*.66,r*.86),(r*.2,r*1.06),(0,r*1.08)],G_,(x,y,z+r*.38),n=18);cil(.010,r*.4,(x,y,z+r*1.6),ORO);tor(r*.10,.008,(x,y,z+r*1.88),ORO,(90,0,0))
  cup(0,.25,1.48,.42);[cup(x,y,1.28,.21) for x in(-.55,.55) for y in(-.14,.66)]
  for s in(-1,1):
    x=s*.95;cj((.20,.20,.7),(x,-.2,1.0),B,0);cil(.075,1.35,(x,-.2,2.0),B,n=10);[cil(.115,.03,(x,-.2,z),B,n=10) for z in(1.75,2.3)];torno([(.085,0),(.05,.22),(0,.42)],G_,(x,-.2,2.66),n=10);cil(.007,.14,(x,-.2,3.12),ORO)
def faluca():
  sil([(-.62,.10),(-.52,-.02),(.40,-.02),(.66,.14)],.24,MA2,(0,0,.06),(90,0,0),.03);cj((.9,.20,.02),(-.05,0,.14),CAL,0);recto((-.05,0,.1),(-.05,0,1.0),.016,MA)
  me=bpy.data.meshes.new('v');me.from_pydata([(-.60,.0,.22),(.12,.04,.24),(.42,.0,1.62),(-.05,.10,.85)],[],[(0,1,3),(1,2,3),(2,0,3)]);o=bpy.data.objects.new('v',me);bpy.context.collection.objects.link(o);bpy.context.view_layer.objects.active=o;o.select_set(True);fin(o,'#FBF3E0',suave=False);recto((-.62,0,.20),(.43,0,1.64),.013,MA);esf(.05,(.28,0,.27),PIEL);cil(.055,.12,(.28,0,.18),BLA)
def camello(c='#C99A5E'):
  esf(.15,(0,0,.46),c,(1.5,.8,.9));esf(.10,(0,0,.60),c,(.9,.7,1.1));[tubo([(x,y,.44),(x*1.05,y,.22),(x,y,0)],.024,c) for x in(-.15,.15) for y in(-.06,.06)];tubo([(.19,0,.46),(.32,0,.44),(.36,0,.66),(.38,0,.76)],.042,c);esf(.055,(.43,0,.78),c,(1.5,.8,.85),(0,14,0));[esf(.016,(.36,s*.04,.83),c) for s in(-1,1)];tubo([(-.21,0,.48),(-.26,0,.34),(-.26,0,.24)],.012,MA);cj((.20,.25,.03),(0,0,.60),'#A3262A',0);[cj((.05,.26,.012),(x,0,.62),LAT,0) for x in(-.06,.06)];cj((.18,.012,.12),(0,-.125,.54),'#24507E',0);cj((.18,.012,.12),(0,.125,.54),'#24507E',0)
def arcokhan():
  """arco del bazar que cruza la calle"""
  A=[(-.62,-.02)]+[(-.62*math.cos(pi*i/14),.74+.62*math.sin(pi*i/14)) for i in range(15)]+[(.62,-.02)]
  for k in range(9):pass
  sil([(-.97,0)]+[(x,max(0,z)) for x,z in A]+[(.97,0),(.97,1.77),(-.97,1.77)],.36,CAL,(0,0,0),(90,0,0),0)
  for s_ in(-1,1):[cj((.352,.37,.15),(s_*.796,0,.075+j*.30),'#C8805A',0) for j in range(3)]
  tubo([(x,-.185,max(0,z)) for x,z in A],.022,LAT);cj((1.95,.37,.10),(0,0,1.62),'#C8805A',0);cj((2.02,.42,.05),(0,0,1.79),CAL,0);almenas(-.97,.97,-.14,1.81,CAL,9);[(recto((x,-.2,1.32),(x,-.2,1.14),.004,HI),torno([(0,-.09),(.045,-.06),(.055,.02),(.02,.07),(0,.09)],c,(x,-.2,1.06),n=8).__setitem__('luz',True)) for x,c in((-.34,'#FFD27A'),(0,'#7FD0C8'),(.34,'#F0A070'))]
def duna():roca([(1.0,-.08),(.86,.06),(.55,.20),(.2,.28),(0,.29)],[AR,'#EBD0A0'],(0,0,0),18,.05,1.6,2,(1,.62,1),.12)
from capadocia import roca
# ---------- lugares en tres pasos
def zoco():
  def a():
    piso_('#CDB48A');muro(1.48,.95,0,.62,0,CAL,.5);[arco(x,.36,.03,.34,.66,'#5A3420',.05,'#C8805A') for x in(-.5,0,.5)];cj((1.52,.56,.05),(0,.62,.97),AR2,0);[cil(.05,.012,(-.6+i*.2,.355,.85),(TQC,'#A3262A',LAT)[i%3],(90,0,0)) for i in range(7)]
  def b():
    for x,c in((-.5,('#C7302B','#E2A03A','#6E8F3C','#8A4A2A')),(.5,('#E2A03A','#7A2230','#C98436','#4A2A17'))):
      cj((.44,.24,.12),(x,-.04,.09),MA2,0)
      for i in range(4):cil(.055,.05,(x-.15+i*.10,-.04,.17),'#C9A874');torno([(.052,0),(0,.10)],c[i],(x-.15+i*.10,-.04,.195),n=10)
    [cj((.18,.03,.26),(-.12+i*.24,.12,.16+.02*i),('#A3262A','#24507E')[i],(8,0,0)) if 0 else cj((.18,.03,.26),(-.12+i*.24,.12,.16),('#A3262A','#24507E')[i],0) for i in range(2)]
    [(cj((.52,.34,.02),(x,.0,.70),'#A3262A' if x<0 else '#24507E',0,(-16,0,0)),[recto((x+s*.24,-.15,0),(x+s*.24,-.15,.66),.010,MA) for s in(-1,1)]) for x in(-.5,.5)]
  def c():
    for x,r in((-.5,.16),(0,.24),(.5,.16)):cil(r+.02,.08,(x,.62,1.03),CAL);torno([(r,0),(r*.96,r*.5),(r*.6,r*.95),(.02,r*1.2),(0,r*1.22)],'#E7D3A6',(x,.62,1.07),n=14);cil(.008,.12,(x,.62,1.12+r*1.2),ORO)
    for i in range(6):recto((-.62+i*.25,.02,.92),(-.62+i*.25,.02,.74),.003,HI);o=torno([(0,-.07),(.035,-.05),(.045,.02),(.015,.06),(0,.07)],('#FFD27A','#7FD0C8','#F0A070')[i%3],(-.62+i*.25,.02,.67-.04*(i%2)),n=8);o['luz']=True
  return a,b,c
def patio():
  def a():
    piso_('#D8C29C');losas('','#C8805A',8,7);muro(1.5,.95,0,.93,0,CAL,.06);[arco(x,.895,.03,.34,.62,'#8FB3A8',.03,'#C8805A') for x in(-.46,0,.46)];[cj((.05,1.34,.95),(s*.735,.28,.475),AR,0) for s in(-1,)]
  def b():
    sil([(math.cos(i*pi/4+.39)*.30,math.sin(i*pi/4+.39)*.30) for i in range(8)],.12,CAL,(.05,.20,.09),(0,0,0),0);cil(.24,.02,(.05,.20,.15),'#4BA6B8',n=16);cil(.04,.24,(.05,.20,.26),CAL,n=8);torno([(0,0),(.13,.03),(.14,.05),(0,.03)],CAL,(.05,.20,.36),n=12);[tubo([(.05,.20,.44),(.05+.08*math.cos(a),.20+.08*math.sin(a),.50),(.05+.17*math.cos(a),.20+.17*math.sin(a),.17)],.008,'#BFE6EE') for a in [i*pi/3 for i in range(6)]];cj((.30,.62,.10),(-.52,.42,.08),'#24507E',0);[cj((.10,.16,.12),(-.62,.22+i*.20,.19),('#A3262A','#E2A03A','#2A9C94')[i],0) for i in range(3)]
  def c():
    arbol(.52,.62,.85,.24);[esf(.024,(.52+.18*math.cos(i*1.3),.62+.18*math.sin(i*1.3)-.05,.72+.10*math.sin(i*2.2)),'#F08A2A') for i in range(9)];planta(-.62,.80,.3);planta(.62,-.18,.26,1);luces(-.70,.70,.85,.94,9);te(-.40,.35,.13);te(-.40,.50,.13)
  return a,b,c
def muelle():
  def a():
    cj((1.50,.70,.05),(0,.62,.02),CAL,0);[cj((.06,.05,.18),(-.66+i*.33,.30,.13),CAL,0) for i in range(5)];cj((1.42,.05,.03),(0,.30,.23),CAL,0);cj((1.5,.66,.012),(0,-.05,.004),'#3FA3B4',0);cj((.36,.62,.03),(-.46,-.02,.07),MA2,0);[cj((.37,.012,.004),(-.46,-.28+i*.09,.088),MA,0) for i in range(7)];[cil(.022,.16,(-.46+s*.17,-.30,.06),MA) for s in(-1,1)]
  def b():grupo(faluca,(.26,-.10,-.02),(0,0,8),.62)
  def c():
    grupo(lambda:palma_(1.25),(-.58,.80,.04),(0,0,0),.82);[(cj((.24,.09,.02),(x,.68,.15),MA2,0),cj((.24,.02,.10),(x,.73,.22),MA2,0),[recto((x+s*.09,.68,.04),(x+s*.09,.68,.14),.008,HI) for s in(-1,1)]) for x in(-.12,.34)];recto((.64,.62,.04),(.64,.62,.72),.012,HI);o=esf(.055,(.64,.62,.77),'#FFE7B0');o['luz']=True;bander(-.55,.64,.62,.70,10)
  return a,b,c
def faroles():
  C=('#FFD27A','#7FD0C8','#F0A070','#E890A0','#A8D070','#9AB4F0')
  def fa(x,y,z,r,c):o=torno([(0,-r*1.5),(r*.7,-r*1.1),(r,0),(r*.75,r*.7),(r*.25,r*1.2),(0,r*1.5)],c,(x,y,z),n=8);o['luz']=c==C[0];[tor(r*q,.005,(x,y,z+h*r),LAT) for q,h in((.72,-1.1),(1.02,0),(.76,.7))]
  def a():piso_('#C9A874');muro(1.5,.98,0,.80,0,'#8A5A3A',.05);[recto((x,-.28,0),(x,-.28,1.0),.02,MA) for x in(-.70,.70)];recto((-.74,-.28,1.0),(.74,-.28,1.0),.018,MA);[recto((x,-.28,1.0),(x,.80,1.0),.014,MA) for x in(-.70,0,.70)]
  def b():
    cj((1.2,.34,.22),(0,.50,.14),MA2,0);[fa(-.48+i*.24,.48,.38,.07+.012*(i%2),C[i]) for i in range(5)];[fa(-.55+i*.55,-.08,.14,.085,C[(i*2+1)%6]) for i in range(3)]
  def c():
    for i in range(9):x=-.60+i*.15;y=(-.26,.18,.55)[i%3];z=.80-.09*(i%2);recto((x,y,1.0),(x,y,z),.003,HI);fa(x,y,z-.08,.055+.012*(i%3),C[i%6])
    cj((1.56,.62,.015),(0,-.02,1.03),'#A3262A',0,(-6,0,0));[cj((.11,.63,.018),(-.62+i*.31,-.02,1.035),CAL,0,(-6,0,0)) for i in range(5)]
  return a,b,c
def camellos():
  def a():piso_('#E3C594');[recto((x,y,0),(x,y,.34),.018,MA) for x in(-.70,-.23,.23,.70) for y in(.90,)];[recto((s*.70,y,0),(s*.70,y,.34),.018,MA) for s in(-1,1) for y in(.0,.45)];[recto((-.70,.90,z),(.70,.90,z),.013,MA2) for z in(.15,.29)];[recto((s*.70,.0,z),(s*.70,.90,z),.013,MA2) for s in(-1,1) for z in(.15,.29)];cj((.46,.18,.10),(.36,.02,.07),MA2,0);cj((.40,.12,.03),(.36,.02,.12),'#B8A24A',0)
  def b():grupo(lambda:camello(),(-.18,.42,.03),(0,0,-24),.88);grupo(lambda:camello('#E0C08C'),(.26,.62,.03),(0,0,200),.60)
  def c():
    grupo(lambda:palma_(1.2),(.56,.76,.02),(0,0,40),.88);cj((.62,.46,.02),(-.40,.66,.86),'#A3262A',0,(-10,0,0));[cj((.08,.47,.022),(-.64+i*.24,.66,.865),CAL,0,(-10,0,0)) for i in range(3)];[recto((-.40+a*.29,.66+b*.21,0),(-.40+a*.29,.66+b*.21,.86-.04*b),.010,MA) for a in(-1,1) for b in(-1,1)];torno([(0,0),(.07,.03),(.09,.12),(.04,.20),(.05,.24),(0,.24)],TER,(-.60,-.12,.03),n=10);torno([(0,0),(.05,.02),(.065,.09),(.03,.15),(0,.17)],'#C98436',(-.44,-.18,.03),n=10)
  return a,b,c
CA={**{f'base{k}':(base(k),1,.3) for k in range(3)},**{f'piso{k}':(piso(k),1,.3) for k in range(3)},**{f'punta{k}':(punta(k),1,.3) for k in range(3)},'cerrada':(cerrada,1,.4),'palma':(lambda:palma_(1.5),1,.3),'piramide':(piramide,1,.25),'esfinge':(esfinge,1,.35),'zuweila':(zuweila,1,.35),'ciudadela':(ciudadela,1,.4),'faluca':(faluca,1,.4),'camello':(camello,1,.4),'arcokhan':(arcokhan,1,.35),'duna':(duna,1,.3)}
LC=dict(zoco=zoco,patio=patio,muelle=muelle,faroles=faroles,camellos=camellos)
if __name__=='__main__':
  if sys.argv[1:2]==['ver']:
    escena(300,16)
    for k in sys.argv[2:]:
      limpia()
      if k in CA:CA[k][0]()
      else:[f() for f in LC[k]()]
      saca('ca_'+k,elev=20,giro=-20,margen=1.05)
    sys.exit()
  escena(420,24);kit.DET=0;que=sys.argv[1:];f='/home/claude/taller/cairo.json';J=json.load(open(f)) if os.path.exists(f) else {}
  for k,(fn,e,m) in CA.items():
    if not que or k in que:print(k,end=' ');J[k]=hornea(fn,e,m)
  for k,fn in LC.items():
    if not que or k in que:
      for j,g in enumerate(fn()):J[k+str(j)]=hornea(g,1,.35)
  json.dump(J,open(f,'w'));Q=json.load(open('lugares.json'));E=json.load(open('esmirna.json'));usa=[a+str(j) for a in('ev','lluvia','pazar') for j in range(3)]+['valla','poste']
  guarda_('cairo.bin',{**J,**{k:Q[k] for k in usa},**{k:E[k] for k in('farol','banca','mesa1','mesa2','arbusto','bugam')}})
