"""Asansör, Torre del Reloj y palmera para la calle de Esmirna: se modelan, se les hornea la luz en los vértices y salen a 3d/izmir.bin"""
from kit import *
import bmesh,json,gzip,base64
import numpy as np
LAD='#B5583C';LAD2='#9C4630';PIE='#E3D3B4';VID='#F6D28A';BR='#EFE6D6';AZ='#2F6FA8'
def cj(d,l,c,b=.01,r=(0,0,0)):return caja(d,l,c,r,b)
def arco(x,y,z,w,h,c,g=.05,marco=PIE,luz=False,rot=(90,0,0)):
  n=10;P=[(-w/2,0),(w/2,0)]+[(w/2*math.cos(pi*i/n),h-w/2+w/2*math.sin(pi*i/n)) for i in range(n+1)]
  M_=[(-w/2-.045,-.03),(w/2+.045,-.03)]+[((w/2+.045)*math.cos(pi*i/n),h-w/2+(w/2+.045)*math.sin(pi*i/n)) for i in range(n+1)]
  sil(M_,g,marco,(x,y,z),rot,.004);o=sil(P,g+.02,c,(x,y,z),rot,.002);o['luz']=luz;return o
def asansor():
  W,D=1.10,.96
  cj((1.72,1.30,.10),(0,0,.05),PIE);cj((1.56,1.16,.86),(0,0,.52),PIE);cj((1.68,1.28,.09),(0,0,.98),BR)
  for z in(.25,.45,.65,.85):cj((1.575,1.175,.012),(0,0,z),'#C9B58E',0)
  arco(0,-.585,.10,.42,.66,'#5A2E18',.05);
  for x in(-.54,.54):arco(x,-.585,.30,.22,.42,VID,luz=True)
  cj((.92,.05,.15),(0,-.60,.885),AZ,.01);letra('ASANSÖR',.13,(0,-.63,.885),BR,g=.004)
  cj((W,D,2.36),(0,0,2.18),LAD)
  for i in range(17):cj((W+.008,D+.008,.010),(0,0,1.10+i*.135),LAD2,0)
  for sx in(-1,1):
    for sy in(-1,1):cj((.15,.15,2.36),(sx*(W/2-.03),sy*(D/2-.03),2.18),PIE,.01)
  # hueco del elevador: la cabina va aparte y se mueve
  cj((.36,.05,2.10),(0,-D/2-.005,2.14),PIE,.01);cj((.27,.06,2.00),(0,-D/2-.010,2.14),'#28343C',.0)
  for z in(1.55,2.05,2.55,3.02):
    for x in(-.37,.37):arco(x,-D/2-.005,z-.14,.13,.27,VID,.04,luz=True)
    for s in(-1,1):arco(s*(W/2+.005),0,z-.16,.18,.32,VID,.04,rot=(90,0,90*s),luz=True)
  # mirador y café de arriba
  cj((1.56,1.40,.09),(0,0,3.40),BR);
  for x in(-.6,-.3,0,.3,.6):
    for y in(-.60,.60):cj((.07,.22,.14),(x,y*.93,3.30),PIE,.01)
  cj((1.18,1.02,.74),(0,.06,3.80),BR,.01)
  for x in(-.38,0,.38):arco(x,-.455,3.50,.25,.50,VID,.04,AZ,True)
  for s in(-1,1):
    for y in(-.18,.26):arco(s*.593,y,3.50,.25,.50,VID,.04,AZ,rot=(90,0,90*s),luz=True)
  for y in(-.68,.68):
    recto((-.76,y,3.70),(.76,y,3.70),.018,NEG);[recto((-.76+i*.127,y,3.44),(-.76+i*.127,y,3.70),.009,NEG) for i in range(13)]
  for x in(-.76,.76):
    recto((x,-.68,3.70),(x,.68,3.70),.018,NEG);[recto((x,-.68+i*.136,3.44),(x,-.68+i*.136,3.70),.009,NEG) for i in range(11)]
  cj((1.40,1.24,.08),(0,.06,4.20),PIE,.01);torno([(.98,0),(.30,.36),(0,.38)],'#C2532F',(0,.06,4.24),(0,0,45),n=4,sc=(1,.89,1));
  for i in range(7):
    for s in(-1,1):recto((-.60+i*.2,.06+s*.60,4.265),((-.60+i*.2)*.30,.06+s*.18,4.61),.017,'#D9683E')
  recto((0,.06,4.6),(0,.06,5.05),.016,NEG);cj((.34,.012,.21),(.18,.06,4.93),ROJO,.0)
  for x,c in((-.66,'#C03A8A'),(.66,'#C03A8A')):
    for i in range(16):a=i*2.4;esf(.055+.02*(i%3),(x+.10*math.cos(a),-.60+.07*math.sin(a),1.12-.028*i),c if i%4 else VER)
def cabina():
  cj((.25,.05,.34),(0,0,0),ORO if 0 else '#E2A93A',.01);o=cj((.19,.056,.22),(0,0,.02),VID,.005);o['luz']=True;recto((0,0,.17),(0,0,.30),.008,NEG)
def reloj():
  import cosas2;cosas2.saatkulesi()
  for o in list(bpy.data.objects):o.scale=[v*1 for v in o.scale]
def palma():
  P=[(0,0,0),(.03,0,.5),(.07,0,1.0),(.06,0,1.42)];tubo(P,.055,'#9A7348',taper=[1.5,1.05,.95,1.1])
  for i in range(11):t=i/11;tor(.060,.014,(.03+.04*t,0,.12+t*1.25),'#7A5733')
  for k in range(13):
    a=k*2.4;el=.34 if k<7 else .02;L=.62;dx,dy=math.cos(a),math.sin(a);Q=[(.06+dx*L*t,dy*L*t,1.43+el*math.sin(t*2.6)-.42*t*t) for t in(0,.25,.5,.75,1)];V=[];F=[]
    for j in range(9):
      t=j/8;x,y,z=.06+dx*L*t,dy*L*t,1.43+el*math.sin(t*2.6)-.42*t*t;w=.105*math.sin(pi*min(1,t*.86+.12))*(1 if j%2 else .72);V+= [(x-dy*w,y+dx*w,z-.05),(x,y,z),(x+dy*w,y-dx*w,z-.05)]
      if j:F+=[(3*j-3,3*j-2,3*j+1,3*j),(3*j-2,3*j-1,3*j+2,3*j+1)]
    me=bpy.data.meshes.new('h');me.from_pydata(V,[],F);o=bpy.data.objects.new('h',me);bpy.context.collection.objects.link(o);fin(o,'#4E9440' if k%2 else '#6BAF4E')
  for k in range(5):esf(.045,(.06+.08*math.cos(k*1.26),.08*math.sin(k*1.26),1.38),'#C98436')
  torno([(.16,0),(.20,.12),(.20,.14),(.16,.14),(0,.10)],BR,(0,0,0))
def hornea(fn,esc=1,maxe=.34):
  limpia();fn();bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();L=[]
  for o in list(bpy.data.objects):
    if o.type not in('MESH','CURVE','FONT'):continue
    ev=o.evaluated_get(dg);me=bpy.data.meshes.new_from_object(ev);me.transform(o.matrix_world);me['luz']=1 if o.get('luz') else 0;L.append((me,1 if o.get('luz') else 0))
  limpia_o=[bpy.data.objects.remove(o,do_unlink=True) for o in list(bpy.data.objects)]
  obs=[]
  for me,l in L:
    bm=bmesh.new();bm.from_mesh(me);bmesh.ops.triangulate(bm,faces=bm.faces)
    for _ in range(5):
      ed=[e for e in bm.edges if e.calc_length()>maxe]
      if not ed:break
      bmesh.ops.subdivide_edges(bm,edges=ed,cuts=1,use_grid_fill=False);bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>3])
    bm.to_mesh(me);bm.free();o=bpy.data.objects.new('b',me);bpy.context.collection.objects.link(o)
    if l:o.data.attributes.new('luz','FLOAT','POINT').data.foreach_set('value',[1.]*len(me.vertices))
    obs.append(o)
  bpy.ops.object.select_all(action='DESELECT')
  for o in obs:o.select_set(True)
  bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.join();o=bpy.context.object;me=o.data
  ca=me.color_attributes.new('c','FLOAT_COLOR','CORNER');me.color_attributes.active_color=ca
  s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=48;s.cycles.use_denoising=False
  su=bpy.data.lights.new('s','SUN');su.energy=2.5;su.angle=R(4);su.color=(1,.93,.82);so=bpy.data.objects.new('s',su);bpy.context.collection.objects.link(so);so.rotation_euler=(-Vector((-1,-1,1.05))).to_track_quat('-Z','Y').to_euler()
  bpy.ops.mesh.primitive_plane_add(size=20);bpy.context.object.data.materials.append(mat('#B9AE9C',.8))
  s.world.node_tree.nodes['Background'].inputs[1].default_value=.75
  bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
  bpy.ops.object.bake(type='DIFFUSE',pass_filter={'COLOR','DIRECT','INDIRECT'},target='VERTEX_COLORS')
  n=len(me.loops);Z=np.zeros(n*4,np.float32);ca.data.foreach_get('color',Z);Z=Z.reshape(-1,4)[:,:3].copy()
  bpy.ops.object.bake(type='DIFFUSE',pass_filter={'COLOR'},target='VERTEX_COLORS')
  C=np.zeros(n*4,np.float32);ca.data.foreach_get('color',C);C=C.reshape(-1,4)[:,:3];Lz=Z.sum(1)/(C.sum(1)+1e-4);Lz=np.clip(Lz,.40,1.08);C=C*Lz[:,None]*np.where(Lz[:,None]<.8,[[.97,.98,1.04]],[[1.,1.,1.]]);vi=np.zeros(n,np.int32);me.loops.foreach_get('vertex_index',vi);V=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',V);V=V.reshape(-1,3)
  lz=np.zeros(len(V));at=me.attributes.get('luz')
  if at:at.data.foreach_get('value',lz)
  C=np.clip(C,0,1);S=np.where(C<=.0031308,C*12.92,1.055*C**(1/2.4)-.055);S[lz[vi]>.5]=[1,.86,.56]
  # suaviza el ruido: promedio por posición y tono parecido
  p=V[vi]*esc;p=np.stack([p[:,0],p[:,2],-p[:,1]],1);N=np.zeros(len(me.polygons)*3,np.float32);me.polygons.foreach_get('normal',N);N=np.repeat(N.reshape(-1,3),3,0);base=np.zeros(n,np.int64);mi=np.zeros(len(me.polygons),np.int32);me.polygons.foreach_get('material_index',mi);base=np.repeat(mi,3)[:,None];q=np.concatenate([np.round(p*1500),np.round(N*2.2),base],1).astype(np.int64);u,idx,inv=np.unique(q,axis=0,return_index=True,return_inverse=True);inv=inv.ravel()
  A=np.zeros((len(u),3));k=np.bincount(inv);[A.__setitem__((slice(None),j),np.bincount(inv,S[:,j])/k) for j in range(3)]
  print(fn.__name__,'vertices',len(u),'tri',n//3,flush=True);e=np.abs(p).max()
  return {'e':float(e),'p':base64.b64encode((p[idx]/e*32767).round().astype('<i2').tobytes()).decode(),'c':base64.b64encode((A*255).round().astype(np.uint8).tobytes()).decode(),'i':base64.b64encode(inv.astype('<u4' if len(u)>65535 else '<u2').tobytes()).decode(),'g':int(len(u)>65535),'l':base64.b64encode((lz[vi][idx]*255).astype(np.uint8).tobytes()).decode()}
if __name__=='__main__':
  import sys
  escena(420,40);import kit
  if sys.argv[1]!='ver':kit.DET=0
  if sys.argv[1]=='ver':
    for f in(asansor,palma):limpia();f();saca('v_'+f.__name__,elev=14,giro=-24)
  else:
    J={'asansor':hornea(asansor),'cabina':hornea(cabina),'reloj':hornea(reloj,.52,.45),'palma':hornea(palma)}
    b=gzip.compress(json.dumps(J).encode(),9);open('/home/claude/harf/3d/izmir.bin','wb').write(b);print(len(b))
