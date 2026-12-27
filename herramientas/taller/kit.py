import bpy,math,sys,os
from mathutils import Vector,Euler
pi=math.pi;R=math.radians
def lin(c):
  c=c.lstrip('#');v=[int(c[i:i+2],16)/255 for i in(0,2,4)];return [x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in v]+[1]
_m={}
DET=1   # 0 = piezas ligeras para la maqueta
def mat(c,r=.38,metal=0,trans=0,em=0,coat=.25):
  k=(str(c),r,metal,trans,em,coat)
  if k in _m:return _m[k]
  m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
  if isinstance(c,str) and c.startswith('#'):b.inputs['Base Color'].default_value=lin(c)
  else:
    im=bpy.data.images.load(c);t=m.node_tree.nodes.new('ShaderNodeTexImage');t.image=im;m.node_tree.links.new(t.outputs[0],b.inputs['Base Color'])
  b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=metal;b.inputs['Transmission Weight'].default_value=trans;b.inputs['Coat Weight'].default_value=coat
  if em:b.inputs['Emission Color'].default_value=lin(c);b.inputs['Emission Strength'].default_value=em
  _m[k]=m;return m
ORO='#D9A32E';MAD='#9A6238';MADO='#6B4024';CRE='#EFE1C6';ROJO='#D23B2E';AZUL='#2F6FB8';TUR='#2A9C94';NEG='#2C2A30';BLA='#E9E2D5';VER='#3E9A4C';AMA='#F4C22E';GRI='#A9B1B8';PIEL='#EDBE98'
def M(c):
  if isinstance(c,bpy.types.Material):return c
  if c==ORO:return mat(c,.25,.85)
  return mat(c)
def fin(o,c,loc=(0,0,0),rot=(0,0,0),sc=(1,1,1),bev=0,suave=True,seg=3):
  o.location=loc;o.rotation_euler=[R(a) for a in rot];o.scale=sc
  if o.type=='MESH':
    o.data.materials.clear();o.data.materials.append(M(c))
    if bev:
      bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
      b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg;b.limit_method='ANGLE';b.angle_limit=R(35)
    if suave:
      for p in o.data.polygons:p.use_smooth=True
      if bev or True:
        w=o.modifiers.new('w','WEIGHTED_NORMAL') if bev else None
  else:o.data.materials.append(M(c))
  return o
def esf(r,loc,c,sc=(1,1,1),rot=(0,0,0)):
  bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=40 if DET else 9,ring_count=24 if DET else 6);return fin(bpy.context.object,c,loc,rot,sc)
def _smooth(o,ang=40):
  bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.shade_smooth_by_angle(angle=R(ang))
def cil(r,h,loc,c,rot=(0,0,0),bev=.02,r2=None,n=48,sc=(1,1,1)):
  if not DET:n=min(n,12);bev=0
  bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r if r2 is None else r2,depth=h,vertices=n);o=fin(bpy.context.object,c,loc,rot,sc,min(bev,h*.45,r*.5),False);_smooth(o);return o
def caja(d,loc,c,rot=(0,0,0),bev=.04):
  if not DET:bev=0
  bpy.ops.mesh.primitive_cube_add(size=1);o=fin(bpy.context.object,c,loc,rot,d,min(bev,min(d)*.45),False);_smooth(o);return o
def tor(R0,r,loc,c,rot=(0,0,0),sc=(1,1,1)):
  bpy.ops.mesh.primitive_torus_add(major_radius=R0,minor_radius=r,major_segments=64 if DET else 12,minor_segments=20 if DET else 4);return fin(bpy.context.object,c,loc,rot,sc)
def curva(P,k=6):
  Q=[]
  for i in range(len(P)-1):
    a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
    for j in range(k):
      t=j/k;Q.append(tuple(max(0,.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t*t+(3*b[m]-a[m]-3*c[m]+d[m])*t**3)) if m==0 else .5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t*t+(3*b[m]-a[m]-3*c[m]+d[m])*t**3) for m in(0,1)))
  return Q+[P[-1]]
def torno(P,c,loc=(0,0,0),rot=(0,0,0),n=56,sc=(1,1,1),ang=50,cur=False):
  if cur:P=curva(P);ang=80
  if not DET:n=min(n,14)
  v=[];f=[]
  for r,z in P:
    for i in range(n):a=2*pi*i/n;v.append((r*math.cos(a),r*math.sin(a),z))
  for j in range(len(P)-1):
    for i in range(n):k=(i+1)%n;f.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i))
  if P[0][0]>1e-4:f.append(tuple(range(n))[::-1])
  if P[-1][0]>1e-4 and abs(P[-1][0]-P[0][0])>-1:f.append(tuple((len(P)-1)*n+i for i in range(n)))
  me=bpy.data.meshes.new('t');me.from_pydata(v,[],f);me.validate();me.update();o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o)
  bpy.context.view_layer.objects.active=o;o.select_set(True);fin(o,c,loc,rot,sc,suave=False);_smooth(o,ang);return o
def tubo(P,r,c,ciclo=False,loc=(0,0,0),rot=(0,0,0),taper=None):
  cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=6 if DET else 0;cu.use_fill_caps=True;s=cu.splines.new('NURBS');s.points.add(len(P)-1)
  for i,p in enumerate(P):s.points[i].co=(*p,1);s.points[i].radius=taper[i] if taper else 1
  s.use_endpoint_u=not ciclo;s.use_cyclic_u=ciclo;s.order_u=min(4,len(P));cu.resolution_u=16 if DET else 3
  o=bpy.data.objects.new('c',cu);bpy.context.collection.objects.link(o);return fin(o,c,loc,rot)
def recto(a,b,r,c):
  a,b=Vector(a),Vector(b);d=b-a;o=cil(r,d.length,(0,0,0),c,bev=.01);o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y');o.location=(a+b)/2;return o
def sil(P,g,c,loc=(0,0,0),rot=(90,0,0),bev=.04,esp=False,lisa=False,hoyos=()):
  """silueta de frente (x,z) con grueso g; esp refleja los puntos en x"""
  cu=bpy.data.curves.new('s','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=max(0,g/2-bev);cu.bevel_depth=bev;cu.bevel_resolution=4;cu.resolution_u=14
  if not DET:cu.extrude=g/2;cu.bevel_depth=0
  if esp:P=list(P)+[(-x,y) for x,y in reversed(P) if abs(x)>1e-5]
  for Q in [P,*hoyos]:
    if lisa:
      s=cu.splines.new('NURBS');s.points.add(len(Q)-1);s.order_u=4
      for i,p in enumerate(Q):s.points[i].co=(*p,0,1)
    else:
      s=cu.splines.new('POLY');s.points.add(len(Q)-1)
      for i,p in enumerate(Q):s.points[i].co=(*p,0,1)
    s.use_cyclic_u=True
  o=bpy.data.objects.new('s',cu);bpy.context.collection.objects.link(o);return fin(o,c,loc,rot)
FT={}
def letra(t,tam,loc,c,rot=(90,0,0),g=.02,f='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'):
  cu=bpy.data.curves.new('t','FONT');cu.body=t;cu.size=tam;cu.extrude=g;cu.resolution_u=12 if DET else 2;cu.align_x='CENTER';cu.align_y='CENTER'
  if os.path.exists(f):
    if f not in FT:FT[f]=bpy.data.fonts.load(f)
    cu.font=FT[f]
  o=bpy.data.objects.new('t',cu);bpy.context.collection.objects.link(o);return fin(o,c,loc,rot)
def foto(im,w,h,loc,rot=(90,0,0)):
  bpy.ops.mesh.primitive_plane_add(size=1);o=fin(bpy.context.object,'#ffffff',loc,rot,(w,h,1),suave=False);o.data.materials.clear();o.data.materials.append(mat(im,.45));return o
def plato(c=ROJO,r=1.15,z=0):
  torno([(0,.02),(r*.55,.02),(r*.62,.05),(r,.17),(r*1.0,.20),(r*.97,.205),(r*.6,.09),(0,.075)],CRE,(0,0,z));tor(r*.99,.028,(0,0,z+.19),c)
def grupo(fn,loc=(0,0,0),rot=(0,0,0),s=1):
  a=set(bpy.data.objects);fn();n=[o for o in bpy.data.objects if o not in a];e=bpy.data.objects.new('g',None);bpy.context.collection.objects.link(e)
  for o in n:
    if o.parent is None:o.parent=e
  e.location=loc;e.rotation_euler=[R(x) for x in rot];e.scale=(s,s,s);return e
def limpia():
  for o in list(bpy.data.objects):bpy.data.objects.remove(o,do_unlink=True)
  for D in(bpy.data.meshes,bpy.data.curves):
    for d in list(D):
      if not d.users:D.remove(d)
def escena(px=256,spp=48):
  s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=spp;s.cycles.use_denoising=True;s.cycles.max_bounces=6;s.cycles.transparent_max_bounces=6;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=px;s.view_settings.view_transform='Standard';s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.threads_mode='AUTO';s.render.use_persistent_data=False
  w=bpy.data.worlds.new('w') if not s.world else s.world;s.world=w;w.use_nodes=True;b=w.node_tree.nodes.get('Background');b.inputs[0].default_value=(1,.965,.92,1);b.inputs[1].default_value=.52
def saca(nom,elev=17,giro=-14,margen=1.10,suelo=True):
  s=bpy.context.scene;bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();P=[]
  for o in bpy.data.objects:
    if o.type in('MESH','CURVE','FONT') and not o.hide_render:
      e=o.evaluated_get(dg)
      try:me=e.to_mesh()
      except RuntimeError:continue
      if me is None:continue
      vs=me.vertices;st=max(1,len(vs)//400)
      P+=[o.matrix_world@vs[i].co for i in range(0,len(vs),st)];e.to_mesh_clear()
  z0=min(p.z for p in P)
  cd=bpy.data.cameras.new('c');cd.lens=85;cam=bpy.data.objects.new('c',cd);bpy.context.collection.objects.link(cam);s.camera=cam
  e,g=R(elev),R(giro);d=Vector((math.sin(g)*math.cos(e),-math.cos(g)*math.cos(e),math.sin(e)));q=(-d).to_track_quat('-Z','Y');cam.rotation_euler=q.to_euler();X=q@Vector((1,0,0));Y=q@Vector((0,1,0))
  t=sum(P,Vector())/len(P);D=8.;f=2*math.tan(cd.angle/2)
  for _ in range(12):
    c=t+d*D;u=[];v=[]
    for p in P:
      r=p-c;k=-r.dot(d);u.append(r.dot(X)/k);v.append(r.dot(Y)/k)
    t+=X*(max(u)+min(u))/2*D+Y*(max(v)+min(v))/2*D;D*=max(max(u)-min(u),max(v)-min(v))*margen/f
  cam.location=t+d*D;T=max((p-t).length for p in P)
  def luz(pos,en,tam,c=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.energy=en*T*T;l.size=tam*T;l.color=c;o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=t+Vector(pos)*T;o.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
  luz((-2.6,-3.0,3.6),235,2.0,(1,.955,.88));luz((3.2,-2.4,1.6),70,3,(.92,.96,1));luz((1.5,3.,3.),90,2)
  if suelo:
    bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,z0));bpy.context.object.is_shadow_catcher=True
  s.render.filepath=f'/home/claude/taller/out/{nom}.png';bpy.ops.render.render(write_still=True)
