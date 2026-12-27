"""Esmirna como malecón: Asansör, reloj y palmera (de izmir.py) y lo nuevo del Kordon y de la colina. Sale a 3d/esmirna.bin"""
from izmir import *
import kit,random
TQ='#2AA5B5';HI='#3B3F46';PASTO='#6FAE4E'
def tram():
  # tranvía de Konak: tres carros bajos, blanco y turquesa
  for i,x in enumerate((-.62,0,.62)):
    cj((.60,.34,.36),(x,0,.27),BLA,.0);cj((.605,.345,.075),(x,0,.125),TQ,0);cj((.605,.345,.03),(x,0,.435),TQ,0)
    for s in(-1,1):
      o=cj((.52,.012,.155),(x,s*.171,.305),VID,0);o['luz']=True
      for k in range(5):cj((.012,.018,.17),(x-.26+k*.13,s*.172,.305),HI,0)
      cj((.13,.016,.27),(x,s*.173,.255),'#DDE6E6',0);cj((.006,.02,.27),(x,s*.175,.255),HI,0);q=cj((.10,.02,.13),(x,s*.174,.31),VID,0);q['luz']=True
    cj((.34,.20,.045),(x,0,.47),'#C9CED2',0)
  for x in(-.31,.31):cj((.04,.30,.34),(x,0,.265),HI,0)
  for s in(-1,1):
    sil([(0,0),(.13,.0),(.135,.10),(.06,.36),(0,.36)],.34,BLA,(s*.92,0,.09),(90,0,0 if s>0 else 180),0)
    q=sil([(.128,.125),(.150,.125),(.085,.335),(.066,.335)],.30,'#2B3A46',(s*.92,0,.09),(90,0,0 if s>0 else 180),0)
    for y in(-.11,.11):
      o=esf(.022,(s*1.055,y,.145),'#FFF3C8');o['luz']=True
    cj((.02,.345,.07),(s*1.05,0,.115),TQ,0)
  for x in(-.75,-.48,-.14,.14,.48,.75):
    for y in(-.13,.13):cil(.05,.03,(x,y,.05),NEG,(90,0,0))
  recto((-.1,0,.49),(.06,0,.62),.008,NEG);recto((.06,0,.62),(-.06,0,.72),.008,NEG);recto((-.06,-.12,.72),(-.06,.12,.72),.008,NEG)
def farol():
  cil(.035,.04,(0,0,.02),HI);cil(.012,.80,(0,0,.42),HI)
  for s in(-1,1):
    tubo([(0,0,.72),(s*.05,0,.80),(s*.12,0,.80)],.007,HI);o=esf(.034,(s*.13,0,.765),'#FFE7B0');o['luz']=True;cil(.036,.012,(s*.13,0,.795),HI)
def banca():
  for y in(-.05,0,.05):cj((.40,.035,.014),(0,y,.115),'#A9743F',0)
  for z in(.17,.215):cj((.40,.012,.032),(0,.075,z),'#A9743F',0)
  for s in(-1,1):cj((.018,.14,.11),(s*.15,0,.055),HI,0);cj((.018,.014,.14),(s*.15,.08,.165),HI,0)
def mesa(c='#D9482B'):
  def f():
    cil(.012,.52,(0,0,.26),'#8A6A45');torno([(.30,.50),(.02,.62),(0,.62)],c,n=8)
    for k in range(4):sil([(0,0),(.115,-.0),(.0,.0)],.004,BLA) if 0 else None
    cil(.11,.014,(0,0,.19),BLA)
    for a,q in((.4,TQ),(2.5,TQ),(4.6,TQ)):
      x,y=.21*math.cos(a),.21*math.sin(a);cj((.09,.09,.012),(x,y,.115),q,(0),(0,0,math.degrees(a)));cj((.012,.09,.10),(x+.045*math.cos(a),y+.045*math.sin(a),.165),q,0,(0,0,math.degrees(a)))
      for dx in(-.035,.035):
        for dy in(-.035,.035):cil(.005,.115,(x+dx,y+dy,.057),HI)
    cil(.018,.035,(.03,.03,.215),'#C7512F');cil(.018,.035,(-.04,.0,.215),'#C7512F')
  return f
mesa1=mesa('#D9482B');mesa2=mesa('#2F7FB0')
def bici():
  for x in(-.115,.115):tor(.075,.007,(x,0,.085),NEG,(90,0,0));cil(.012,.02,(x,0,.085),GRI,(90,0,0))
  for a,b in(((-.115,0,.085),(-.04,0,.20)),((-.04,0,.20),(.08,0,.20)),((.08,0,.20),(-.01,0,.09)),((-.01,0,.09),(-.115,0,.085)),((-.01,0,.09),(-.05,0,.235)),((.115,0,.085),(.075,0,.25))):recto(a,b,.007,'#2A86C7')
  cj((.06,.03,.014),(-.052,0,.24),NEG,0);recto((.075,-.05,.255),(.075,.05,.255),.006,NEG);cj((.07,.06,.05),(.135,0,.235),'#B98A52',0)
def gevrek():
  cj((.44,.24,.17),(0,0,.20),'#D9302B',0);cj((.46,.26,.02),(0,0,.295),BLA,0)
  o=cj((.42,.22,.13),(0,0,.37),'#F6DFA8',0);o['luz']=True
  for i in range(4):
    for s in(-1,1):tor(.036,.013,(-.15+i*.10,s*.113,.35),'#B9702A',(90,0,0))
  for x in(-.21,.21):
    for y in(-.11,.11):cil(.007,.30,(x,y,.44),BLA)
  for i in range(6):cj((.083,.32,.018),(-.2075+i*.083,0,.595),'#D9302B' if i%2 else BLA,0,(0,0,0))
  for x in(-.14,.14):
    for y in(-.13,.13):tor(.075,.012,(x,y,.08),NEG,(90,0,0))
  recto((.22,0,.26),(.34,0,.30),.008,HI)
def bugam():
  tubo([(0,0,0),(.03,0,.25),(-.02,0,.5)],.018,'#6B4A32')
  random.seed(4)
  for i in range(95):
    a=random.random()*6.28;r=random.random()**.5*.27;esf(.026+.028*random.random(),(r*math.cos(a),r*math.sin(a)*.7,.46+random.random()*.24-r*.75-(.18 if i%9==0 else 0)),('#C8327F','#D8559B','#B0256B','#E07AB5','#5E9A45')[i%5],(1,1,.8))
def arbusto():
  random.seed(2)
  for i in range(12):a=random.random()*6.28;r=random.random()*.13;esf(.06+.04*random.random(),(r*math.cos(a),r*math.sin(a),.06+random.random()*.07),('#5E9A45','#4B8439','#78B254')[i%3])
def pino():
  tubo([(0,0,0),(.03,.0,.35),(0,0,.75)],.032,'#7A5236',taper=[1.4,1,.8])
  random.seed(7)
  for i in range(22):a=i*2.4;r=.30*math.sqrt(i/22);esf(.11+.03*random.random(),(r*math.cos(a),r*math.sin(a),.82-.35*r*r+random.random()*.05),('#3F7F45','#4F9150','#356E3C')[i%3],(1,1,.72))
def cipres():
  cil(.018,.12,(0,0,.06),'#6B4A32');torno([(.0,.08),(.085,.16),(.10,.32),(.075,.62),(.03,.90),(0,1.0)],'#33633A',n=9)
def casita(c,t,alt=.62,az=AZ):
  def f():
    cj((.78,.60,alt),(0,0,alt/2),c,0);cj((.80,.62,.03),(0,0,alt),BLA,0)
    P=[(-.45,alt),(.45,alt),(0,alt+.24)];sil(P,.70,t,(0,0,0),(90,0,0),0)
    for i in range(7):
      for s in(-1,1):recto((s*.44,-.30+i*.10,alt+.012),(0.0,-.30+i*.10,alt+.245),.012,'#C5593A')
    cj((.15,.02,.27),(-.2,-.301,.135),az,0)
    for x,z in((.05,.20),(.26,.20),(-.2,.45),(.05,.45),(.26,.45)):
      if z+.09>alt:continue
      cj((.14,.02,.17),(x,-.302,z),BLA,0);o=cj((.10,.03,.13),(x,-.303,z),VID,0);o['luz']=True
      for s in(-1,1):cj((.045,.02,.15),(x+s*.095,-.306,z),az,0)
    for y in(-.12,.14):
      for s in(-1,1):cj((.02,.14,.17),(s*.391,y,alt*.62),BLA,0);o=cj((.03,.10,.13),(s*.392,y,alt*.62),VID,0);o['luz']=True
    cj((.09,.09,.2),(.22,.12,alt+.2),'#B9583B',0)
  return f
casa1=casita('#F1E6D2','#CB6242',.66);casa2=casita('#EFC7A0','#C5583A',.42,'#2E8A7C');casa3=casita('#E9B6A6','#CB6242',.72,'#4A6FA5')
def kale():
  # Kadifekale: la muralla de arriba de la colina
  P='#CDB08A';random.seed(3)
  for x,w,h in((-1.15,.34,.62),(0,.42,.80),(1.15,.34,.58)):
    cil(w/2,h,(x,0,h/2),P,n=14);[cj((.07,.05,.08),(x+w/2*.95*math.cos(a*.785),w/2*.95*math.sin(a*.785),h+.03),P,0,(0,0,a*45)) for a in range(8)]
  for x in(-.58,.58):
    cj((.86,.13,.42),(x,0,.21),P,0);[cj((.07,.13,.07),(x-.36+i*.145,0,.45),P,0) for i in range(6)]
  for i in range(46):cj((.10+.05*random.random(),.012,.035),(random.uniform(-1.0,1.0),-.069,random.uniform(.03,.38)),random.choice(('#B99A72','#DCC39E','#C4A57C')),0)
  arco(0,-.205,0,.16,.32,'#4A3526',.03,'#E0CAA6');recto((0,0,.8),(0,0,1.28),.010,NEG);cj((.30,.010,.19),(.155,0,1.17),'#D9302B',0);tor(.045,.010,(.13,-.007,1.17),BLA,(90,0,0));esf(.016,(.21,-.008,1.17),BLA)
def velero():
  torno([(0,-.05),(.07,-.04),(.10,.03),(.095,.035),(0,.03)],BLA,sc=(2.6,1,1));cil(.007,.70,(.03,0,.38),'#8A6A45');sil([(0,0),(-.24,.02),(0,.56)],.006,BLA,(.02,0,.12),(90,0,0),0);sil([(0,0),(.17,.0),(0,.46)],.006,TQ,(.05,0,.12),(90,0,0),0);cj((.30,.05,.02),(-.02,0,.045),'#B98A52',0)
def baranda():
  for x in(-.36,-.12,.12,.36):cil(.012,.17,(x,0,.085),HI)
  for z in(.09,.165):recto((-.48,0,z),(.48,0,z),.008,HI)
def puff():
  for x,y,c in((-.12,0,'#E2563B'),(.10,.05,'#F2B632')):torno([(.0,0),(.085,.0),(.095,.04),(.06,.10),(.0,.115)],c,(x,y,0))
  cj((.15,.11,.03),(0,-.13,.05),'#B98A52',0);cil(.012,.03,(-.03,-.13,.08),'#7A2A22');cil(.012,.03,(.03,-.12,.08),'#7A2A22')
def pesca():
  cil(.045,.07,(.09,0,.035),TQ);recto((0,.02,.02),(0,-.46,.52),.006,'#8A6A45');cj((.12,.09,.05),(-.12,.03,.025),'#D9302B',0);cj((.12,.09,.012),(-.12,.03,.056),BLA,0)
def puente():
  # pasarela del Asansör al barrio alto
  cj((.62,1.75,.07),(0,0,-.035),PIE,0)
  for s in(-1,1):
    recto((s*.29,-.86,.20),(s*.29,.86,.20),.010,HI);[recto((s*.29,-.86+i*.143,0),(s*.29,-.86+i*.143,.20),.006,HI) for i in range(13)]
  for y in(-.5,.5):sil([(-.27,0),(.27,0),(.20,-.12),(-.20,-.12)],.09,PIE,(0,y,-.07),(90,0,0),0)
def arcos():
  # muro de contención con arcos, uno por casa
  for x in(-.51,0,.51):
    arco(x,0,.0,.34,.95,'#4B3728',.05,'#CDB692')
L=dict(asansor=(asansor,1,.34),cabina=(cabina,1,.34),reloj=(reloj,.52,.45),palma=(palma,1,.34),tram=(tram,1,.2),farol=(farol,1,.5),banca=(banca,1,.3),mesa1=(mesa1,1,.3),mesa2=(mesa2,1,.3),bici=(bici,1,.5),gevrek=(gevrek,1,.3),bugam=(bugam,1,.5),arbusto=(arbusto,1,.5),pino=(pino,1,.5),cipres=(cipres,1,.5),casa1=(casa1,1,.25),casa2=(casa2,1,.25),casa3=(casa3,1,.25),kale=(kale,1,.25),velero=(velero,1,.4),baranda=(baranda,1,.5),puff=(puff,1,.4),pesca=(pesca,1,.5),puente=(puente,1,.35),arcos=(arcos,1,.4))
if __name__=='__main__':
  escena(420,24);kit.DET=0;que=sys.argv[2:] if len(sys.argv)>2 else list(L);f='/home/claude/taller/esmirna.json'
  J=json.load(open(f)) if os.path.exists(f) else {}
  for k in que:fn,e,m=L[k];J[k]=hornea(fn,e,m)
  json.dump(J,open(f,'w'));b=gzip.compress(json.dumps(J).encode(),9);open('/home/claude/harf/3d/esmirna.bin','wb').write(b);print(len(b))
