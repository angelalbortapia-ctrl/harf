"""Capadocia (B1): casas en la roca, chimeneas de hada, globos y el castillo de Uçhisar. Sale a 3d/capadocia.bin"""
from izmir import *
import kit,random,bmesh
from mathutils import noise
R1='#D8B992';R2='#CEA783';R3='#C99A7F';R4='#E0C9A8';BAS='#7A6458';BAS2='#6B564C';VENT='#EFDDBF';MAD2='#8A5630';HI='#3B3F46';TQ='#2A9C94'
def deforma(o,amp,fr,sem=0,sube=False):
  for v in o.data.vertices:
    p=v.co*fr+Vector((sem*3.1,sem*1.7,0));k=noise.noise(p)+.45*noise.noise(p*2.3);n=v.co.copy();n.z=0 if not sube else n.z
    if n.length>1e-5:v.co+=n.normalized()*k*amp
  o.data.update();return o
def franjas(o,cs,paso=.28,sem=0):
  """capas de color de la roca, por altura"""
  o.data.materials.clear()
  for c in cs:o.data.materials.append(mat(c,.9,coat=0))
  for p in o.data.polygons:
    z=p.center.z+.05*noise.noise(p.center*2.2+Vector((sem,0,0)));p.material_index=int(math.floor(z/paso+sem))%len(cs)
  return o
def roca(P,cs,loc=(0,0,0),n=18,amp=.05,fr=2.2,sem=0,sc=(1,1,1),paso=.30,rot=0):
  """perfil torneado con ruido: [radio, alto]"""
  Q=[]
  for (r0,z0),(r1,z1) in zip(P,P[1:]):
    k=max(1,int(abs(z1-z0)/.13));Q+=[(r0+(r1-r0)*i/k,z0+(z1-z0)*i/k) for i in range(k)]
  Q.append(P[-1]);v=[];f=[]
  for r,z in Q:
    for i in range(n):a=2*pi*i/n;v.append((r*math.cos(a)*sc[0],r*math.sin(a)*sc[1],z*sc[2]))
  for j in range(len(Q)-1):
    for i in range(n):k=(i+1)%n;f.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i))
  f.append(tuple((len(Q)-1)*n+i for i in range(n)))
  me=bpy.data.meshes.new('r');me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new('r',me);bpy.context.collection.objects.link(o);deforma(o,amp,fr,sem);franjas(o,cs,paso,sem);o.location=loc;o.rotation_euler=(0,0,R(rot))
  for p in me.polygons:p.use_smooth=True
  _suave(o);return o
def _suave(o):
  bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.shade_smooth_by_angle(angle=R(55))
def bloque(d,loc,cs,amp=.045,fr=2.4,sem=0,sub=5,paso=.27):
  bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;me=o.data
  for v in me.vertices:v.co=Vector((v.co.x*d[0],v.co.y*d[1],v.co.z*d[2]))
  bm=bmesh.new();bm.from_mesh(me);m=max(d);L=max(.11,m/sub)
  for _ in range(5):
    ed=[e for e in bm.edges if e.calc_length()>L*1.5]
    if not ed:break
    bmesh.ops.subdivide_edges(bm,edges=ed,cuts=1,use_grid_fill=True)
  for v in bm.verts:
    q=v.co;h=[max(0,abs(q[i])/(d[i]/2)-.55)/.45 for i in range(3)];e=sum(x*x for x in h)-max(h)**2
    v.co=q*(1-.10*min(1,e));w=(v.co+Vector(loc))*fr+Vector((sem*2.7,0,sem));v.co+=Vector((noise.noise(w),noise.noise(w+Vector((9,0,0))),noise.noise(w+Vector((0,9,0)))))*amp
  bm.to_mesh(me);bm.free();me.update();o.location=loc
  me.materials.clear()
  for c in cs:me.materials.append(mat(c,.9,coat=0))
  for p in me.polygons:p.use_smooth=True;p.material_index=int(math.floor((p.center.z+loc[2]+.04*noise.noise(p.center*2))/paso+sem))%len(cs)
  _suave(o);return o
def ventana(x,y,z,w,h,rot=0,marco=VENT,reja=False,luz=True):
  arco(x,y,z,w,h,VID,.05,marco,luz,(90,0,rot))
  a=R(rot);cj((w+.10,.05,.03),(x+.02*math.sin(a),y-.02*math.cos(a),z-.03),marco,0,(0,0,rot))
def base(k):
  C=[[R1,R4,R2],[R2,R1,R3],[R4,R1,R3]][k]
  def f():
    # el hueco del local queda libre: x de -.77 a .77, alto 1.0, frente en y=0
    for s in(-1,1):bloque((.36,1.5,1.36+.12*((k+s)%2)),(s*.955,.58,.60),C,.05,2.4,k*3+s)
    bloque((2.18,1.42,.40),(0,.64,1.235),C,.05,2.2,k+5);bloque((2.1,.42,1.5),(0,1.30,.65),C,.06,2,k+9)
    for s in(-1,1):roca([(.30,-.12),(.27,.10),(.16,.28),(.0,.36)],C,(s*1.12,-.10,0),10,.05,3,k*2+s)
    if k==0:
      for i in range(4):cj((.05,.06,.06),(-.42+i*.28,-.085,1.30),'#5A3A28',0)
    if k==1:tubo([(-1.05,-.12,1.36),(-.5,-.17,1.30),(.0,-.16,1.38)],.022,'#6B4A32');[esf(.055+.02*(i%3),(-1.0+i*.09,-.17,1.32+.06*math.sin(i*2)),('#5E9A45','#4B8439','#78B254')[i%3]) for i in range(12)]
    if k==2:[cil(.045,.07,(-.6+i*.24,-.04,1.47),('#B9583B','#C98436','#8A4A35')[i%3]) for i in range(6)]
  return f
def cerrada():
  # portón de madera mientras nadie llega: el dibujo y el letrero van encima
  for i in range(9):cj((.158,.05,.74),(-.632+i*.158,.03,.37),('#8A5630','#7C4C2A','#96603A')[i%3],0)
  for z in(.12,.62):cj((1.42,.02,.06),(0,.0,z),'#5A3820',0)
  cj((1.5,.08,.08),(0,.02,.775),'#6B4024',0);cj((1.50,.06,.20),(0,.03,.90),R4,0);cj((1.52,.30,.03),(0,-.02,.008),R2,0)
def piso(k):
  C=[[R1,R2,R4],[R2,R3,R1],[R4,R2,R1]][k]
  def f():
    roca([(1.02,0),(.99,.25),(.93,.52),(.90,.80)],C,(0,.56,0),20,.05,2,k*4+1,(1,.70,1))
    y=-.135
    if k==0:
      for x in(-.46,0,.46):ventana(x,y+.10*(abs(x)>.1),.24,.20,.36,x*32)
      cj((.62,.18,.04),(0,-.20,.17),MAD2,0);[recto((-.28+i*.112,-.28,.17),(-.28+i*.112,-.28,.36),.009,MAD2) for i in range(6)];recto((-.30,-.28,.36),(.30,-.28,.36),.012,MAD2)
      for i in range(5):esf(.035,(-.24+i*.12,-.30,.37),('#D8559B','#E2563B','#F2B632')[i%3])
    if k==1:
      for x in(-.34,.34):ventana(x,y+.05,.20,.30,.42,x*30,'#EBD3AE')
      for x in(-.15,0,.15):
        for z in(.22,.36,.50):arco(x,y+.005,z,.055,.09,'#4B3020',.03,R4)
    if k==2:
      ventana(0,y,.10,.30,.56,0,'#F6EAD4');
      for x in(-.44,.44):ventana(x,y+.10,.28,.17,.30,x*34)
      sil([(-.30,0),(.30,0),(.36,.10),(-.36,.10)],.34,ROJO,(0,-.26,.70),(90,0,0),0)
      for i in range(4):cj((.07,.012,.10),(-.23+i*.153,-.435,.70),BLA,0)
  return f
ALT=.74
def punta(k):
  C=[[R1,R4,R2],[R3,R2,R1],[R4,R1,R2]][k]
  def f():
    if k==0:
      roca([(.88,0),(.70,.35),(.46,.85),(.30,1.22)],C,(0,.56,0),18,.05,2,1,(1,.74,1));roca([(.20,1.12),(.40,1.16),(.44,1.26),(.26,1.50),(0,1.66)],[BAS,BAS2],(.02,.56,0),14,.05,2.6,3)
      ventana(0,.02,.34,.19,.32);arco(-.26,.12,.20,.08,.14,'#4B3020',.03,R4);arco(.27,.12,.22,.08,.14,'#4B3020',.03,R4)
    if k==1:
      roca([(.88,0),(.66,.42),(.40,1.0),(.17,1.55),(0,1.80)],C,(0,.56,0),18,.06,1.9,6,(1,.74,1));ventana(-.05,.04,.42,.16,.28)
      for z,x in((.18,-.35),(.18,.33),(.92,.02)):arco(x,.16 if z>.5 else .09,z,.09,.16,VID,.04,VENT,True)
    if k==2:
      for x,h,s in((-.40,1.0,.62),(.36,1.38,.70)):
        roca([(.62*s,0),(.50*s,.3),(.34*s,.72*h),(.24*s,h)],C,(x,.56,0),14,.04,2.2,x*5);roca([(.16*s,h-.08),(.46*s,h-.02),(.48*s,h+.08),(.2*s,h+.26),(0,h+.36)],[BAS2,BAS],(x,.56,0),12,.04,2.8,x*3);ventana(x,.56-.50*s,.30,.13*s/.62,.24)
  return f
def hada(k):
  def f():
    if k==0:
      roca([(.42,-.1),(.34,.4),(.24,1.0),(.19,1.35)],[R4,R1,R2],(0,0,0),13,.05,2.2,2);roca([(.14,1.27),(.36,1.30),(.38,1.40),(.18,1.62),(0,1.72)],[BAS,BAS2],(0,0,0),12,.05,2.6,5)
    if k==1:
      roca([(.70,-.1),(.50,.5),(.27,1.2),(.10,1.75),(0,1.95)],[R3,R1,R2],(0,0,0),14,.08,1.7,8);roca([(.42,-.1),(.30,.4),(.14,.9),(0,1.2)],[R1,R2,R3],(.55,.2,0),12,.06,2,3)
    if k==2:
      for x,y,h,s in((-.42,0,1.15,.8),(.08,.12,1.5,.95),(.52,-.08,.95,.72)):
        roca([(.36*s,-.1),(.27*s,h*.5),(.17*s,h)],[R4,R1,R3],(x,y,0),11,.04,2.4,x*4);roca([(.12*s,h-.06),(.30*s,h),(.30*s,h+.09),(.1*s,h+.24),(0,h+.28)],[BAS2,BAS],(x,y,0),10,.03,3,x*7)
  return f
def risco():
  # pared con palomares
  roca([(1.5,-.2),(1.35,.6),(1.15,1.3),(.80,1.9),(0,2.15)],[R3,R1,R4,R2],(0,0,0),22,.16,1.3,4,(1,.62,1),.24)
  for i,(x,z) in enumerate([(a*.22-.77,b*.21+.55) for b in range(4) for a in range(8) if (a*3+b*5)%7]):
    y=-math.sqrt(max(.02,1-(x/1.36)**2))*.62*(1.34-.27*z);arco(x,y+.02,z,.07,.11,'#4B3020',.04,R4,False,(90,0,x*42))
def uchisar():
  roca([(2.0,-.3),(1.75,.5),(1.45,1.2),(1.30,1.55)],[R2,R1,R4,R3],(0,0,0),30,.16,1.0,3,(1,.8,1),.3)
  roca([(1.15,1.3),(1.02,2.0),(.80,2.7),(.62,3.05)],[R1,R4,R2],(.05,.05,0),26,.13,1.2,7,(1,.85,1),.28);roca([(.66,2.8),(.52,3.35),(.40,3.72),(.0,3.86)],[R4,R1],(-.05,.05,0),18,.08,1.6,2);roca([(.55,1.2),(.42,1.9),(.22,2.5),(0,2.8)],[R1,R2],(1.0,-.15,0),14,.08,1.7,9);roca([(.52,1.1),(.40,1.7),(.2,2.15),(0,2.35)],[R2,R4],(-1.05,-.2,0),14,.08,1.7,5)
  random.seed(5)
  def pared(z):  # radio del cuerpo a esa altura
    P=[(0,1.88),(.5,1.75),(1.2,1.45),(1.5,1.2),(2.0,1.02),(2.7,.80),(3.05,.60),(3.6,.42)]
    for (a,r),(b,q) in zip(P,P[1:]):
      if a<=z<=b:return r+(q-r)*(z-a)/(b-a)
    return .4
  for i in range(44):
    z=random.uniform(.30,3.3);a=random.uniform(-1.0,1.0);r=pared(z)*(1.0);x=r*math.sin(a);y=-r*math.cos(a)*.82;g=math.degrees(a);w=random.choice((.10,.12,.15));arco(x,y-.02,z,w,w*1.6,VID if i%3 else '#4B3020',.08,R4,bool(i%3),(90,0,g))
  arco(0,-1.52,.02,.40,.68,'#5A3820',.10,VENT);cil(.016,.75,(-.05,.05,4.2),HI);cj((.40,.014,.25),(.155,.05,4.42),'#D9302B',0);tor(.058,.013,(.11,.04,4.42),BLA,(90,0,0));esf(.02,(.21,.036,4.42),BLA)
def alamo():
  cil(.03,.35,(0,0,.17),'#8A6A4A');random.seed(9)
  for i in range(20):t=i/20;esf(.10+.05*math.sin(t*3.0),(.05*math.sin(i*2.4),.05*math.cos(i*2.4),.30+t*1.35),('#A9B34A','#C6B23E','#8FA544')[i%3],(1,1,1.5))
def cantaros():
  # el árbol de las vasijas de Göreme
  tubo([(0,0,0),(.05,0,.35),(-.02,0,.70)],.045,'#7A5A40',taper=[1.5,1,.8]);random.seed(3);TI=[]
  for i in range(8):
    a=i*.785+.2;L=.36+.12*(i%3);q=(math.cos(a)*L,math.sin(a)*L*.8,.86+.22*(i%2));tubo([(-.02,0,.55+.03*i),(q[0]*.5,q[1]*.5,.82),q],.016,'#7A5A40');TI.append(q)
  for i,(x,y,z) in enumerate(TI):
    for t in(.55,1):
      px,py,pz=x*t,y*t,.80+(z-.80)*t-.13;torno([(.0,-.07),(.045,-.05),(.055,0),(.03,.05),(.022,.07),(.032,.085)],('#B9583B','#C98436','#2A9C94','#A3452E')[(i+int(t*2))%4],(px,py,pz),n=8);recto((px,py,pz+.08),(px,py,pz+.15),.004,HI)
    if i%2:cil(.045,.012,(x*.8,y*.8-.02,z-.26),'#2F5FA8',(90,0,0));cil(.028,.014,(x*.8,y*.8-.022,z-.26),BLA,(90,0,0));cil(.014,.016,(x*.8,y*.8-.024,z-.26),'#1C2A44',(90,0,0))
def vid():
  for x in(-.3,0,.3):
    recto((x,0,0),(x,0,.20),.012,'#6B4A32')
    for i in range(6):esf(.055,(x+.09*math.cos(i*1.05),.07*math.sin(i*1.05),.21+.03*(i%2)),('#5E9A45','#78A13E')[i%2])
    for i in range(3):esf(.022,(x-.03+.03*i,-.07,.15),'#6E2B4E')
def alfombras():
  for x in(-.42,.42):recto((x,0,0),(x,0,.62),.014,MAD2)
  recto((-.46,0,.60),(.46,0,.60),.012,MAD2)
  for i,(c,q) in enumerate((('#A3262A','#F2D38A'),('#24507E','#E9D2A8'),('#C98436','#7A2230'))):
    x=-.27+i*.27;cj((.23,.02,.46),(x,0,.37),c,0);cj((.17,.024,.38),(x,0,.37),q,0);cj((.13,.028,.32),(x,0,.37),c,0);cil(.045,.032,(x,0,.37),q,(90,45,0),n=4)
def roquita():
  random.seed(1)
  for x,y,s in((0,0,.16),(.17,.05,.10),(-.13,.09,.09)):roca([(s,-.05),(s*.9,s*.5),(s*.4,s*1.0),(0,s*1.1)],[R2,R1],(x,y,0),8,.03,4,x*9)
  for i in range(5):recto((.05+.02*i,-.12,0),(.03+.035*i,-.13,.13),.006,'#A9A050')
def caballo():
  c='#8A5A38';esf(.12,(0,0,.33),c,(1.55,.8,.85))
  for x in(-.12,.12):
    for y in(-.05,.05):recto((x,y,.30),(x,y,0),.022,c);cil(.026,.03,(x,y,.015),NEG)
  tubo([(.14,0,.38),(.22,0,.50),(.25,0,.56)],.05,c);esf(.055,(.30,0,.55),c,(1.5,.75,.85),(0,24,0));[esf(.03,(.14+.03*i,0,.47+.045*i),'#3A2418') for i in range(4)];tubo([(-.17,0,.38),(-.24,0,.30),(-.25,0,.16)],.022,'#3A2418');cj((.17,.21,.05),(0,0,.43),'#A3262A',0)
def globo(C):
  def f():
    P=[(.07,0),(.13,.07),(.32,.30),(.50,.60),(.565,.88),(.51,1.14),(.33,1.33),(.12,1.41),(0,1.425)];n=16;Q=curva(P,3) if False else P;v=[];fc=[]
    for r,z in Q:
      for i in range(n):a=2*pi*i/n;v.append((r*math.cos(a),r*math.sin(a),z+.32))
    for j in range(len(Q)-1):
      for i in range(n):k=(i+1)%n;fc.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i))
    me=bpy.data.meshes.new('g');me.from_pydata(v,[],fc);me.update();o=bpy.data.objects.new('g',me);bpy.context.collection.objects.link(o)
    for c in C:me.materials.append(mat(c,.6,coat=0))
    for q,p in enumerate(me.polygons):p.use_smooth=True;j,i=divmod(q,n);p.material_index=(i%2 if j not in(3,4) else 2) if len(C)>2 else i%2
    cj((.17,.17,.12),(0,0,.06),'#A9743F',0);cj((.19,.19,.025),(0,0,.125),'#6B4024',0)
    for x in(-.075,.075):
      for y in(-.075,.075):recto((x,y,.12),(x*.85,y*.85,.33),.005,HI)
    q=esf(.03,(0,0,.26),'#FFD27A',(1,1,1.8));q['luz']=True
  return f
def pozo():
  # tandır y asientos: donde se toma el té
  cil(.17,.03,(0,0,.015),'#A3262A',n=14);cil(.10,.09,(0,0,.075),MAD2);cil(.13,.015,(0,0,.125),ORO)
  for i in range(4):a=i*1.57+.7;cj((.13,.13,.05),(.25*math.cos(a),.25*math.sin(a),.03),('#C7302B','#24507E','#C98436','#2A9C94')[i],0,(0,0,math.degrees(a)))
  for x,y in((.05,.03),(-.05,-.02)):cil(.013,.035,(x,y,.15),'#B4351F')
  torno([(.0,.13),(.03,.135),(.035,.16),(.02,.19),(0,.20)],GRI,(0,.05,0),n=8)
L={'base0':(base(0),1,.3),'base1':(base(1),1,.3),'base2':(base(2),1,.3),'cerrada':(cerrada,1,.4),'piso0':(piso(0),1,.3),'piso1':(piso(1),1,.3),'piso2':(piso(2),1,.3),'punta0':(punta(0),1,.3),'punta1':(punta(1),1,.3),'punta2':(punta(2),1,.3),'hada0':(hada(0),1,.3),'hada1':(hada(1),1,.3),'hada2':(hada(2),1,.3),'risco':(risco,1,.4),'uchisar':(uchisar,1,.4),'alamo':(alamo,1,.4),'cantaros':(cantaros,1,.4),'vid':(vid,1,.4),'alfombras':(alfombras,1,.3),'roquita':(roquita,1,.4),'caballo':(caballo,1,.4),'globo0':(globo(('#D9302B','#F6E6C8','#F2B632')),1,.4),'globo1':(globo(('#2A7FB8','#F6E6C8','#E2563B')),1,.4),'globo2':(globo(('#F2B632','#E2563B')),1,.4),'globo3':(globo(('#7A3F8A','#F0A0B8','#F6E6C8')),1,.4),'pozo':(pozo,1,.4)}
if __name__=='__main__':
  escena(420,24);kit.DET=0;que=sys.argv[2:] if len(sys.argv)>2 else list(L);f='/home/claude/taller/capadocia.json'
  J=json.load(open(f)) if os.path.exists(f) else {}
  for k in que:fn,e,m=L[k];print(k,end=' ');J[k]=hornea(fn,e,m)
  J={k:J[k] for k in L if k in J};json.dump(J,open(f,'w'));b=gzip.compress(json.dumps(J).encode(),9);open('/home/claude/harf/3d/capadocia.bin','wb').write(b);print(len(b))
