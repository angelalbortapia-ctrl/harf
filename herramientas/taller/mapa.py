"""Mapa de Turquía en relieve para entrar a cada ciudad: img/loc/../mapa-tr.webp y las coordenadas de los pines"""
from izmir import *
import kit,capadocia as K,malecon as Mz,json
from bpy_extras.object_utils import world_to_camera_view
def P2(lon,lat):return ((lon-35.1)*math.cos(R(39)),lat-39.05)
def simple(r,eps):
  o=[];
  for p in r:
    if not o or math.hypot(p[0]-o[-1][0],p[1]-o[-1][1])>eps:o.append(p)
  return o
def tierra(r,z0,z1,c,eps=.035,bev=.02):
  Q=simple([P2(*p) for p in r],eps)
  if len(Q)<4:return None
  cu=bpy.data.curves.new('t','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=(z1-z0)/2-bev;cu.bevel_depth=bev;cu.bevel_resolution=1;s=cu.splines.new('POLY');s.points.add(len(Q)-1)
  for i,p in enumerate(Q):s.points[i].co=(*p,0,1)
  s.use_cyclic_u=True;o=bpy.data.objects.new('t',cu);bpy.context.collection.objects.link(o);return fin(o,c,(0,0,(z0+z1)/2),(0,0,0),suave=False)
def tex(c1,c2,c3,esc=1.2):
  m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=.85;co=n.nodes.new('ShaderNodeTexCoord');no=n.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=esc;no.inputs['Detail'].default_value=6;ra=n.nodes.new('ShaderNodeValToRGB');e=ra.color_ramp.elements;e[0].position=.36;e[0].color=lin(c1);e[1].position=.66;e[1].color=lin(c3);x=e.new(.5);x.color=lin(c2);n.links.new(co.outputs['Object'],no.inputs['Vector']);n.links.new(no.outputs[0],ra.inputs[0]);n.links.new(ra.outputs[0],b.inputs['Base Color']);return m
CIU={'A1':(29.0,41.05),'A2':(27.15,38.4),'B1':(34.75,38.6),'B2':(32.85,39.95),'C1':(40.7,37.35),'C2':(39.7,40.85)}
def gal():
  cil(.20,.62,(0,0,.31),'#D8C29C',n=20);cil(.23,.05,(0,0,.60),BR);cil(.20,.16,(0,0,.70),'#D8C29C');cil(.25,.34,(0,0,.95),'#4E7F96',r2=0,bev=0);cil(.012,.14,(0,0,1.16),ORO)
  for i in range(8):a=i*.785;cj((.05,.05,.09),(.20*math.cos(a),.20*math.sin(a),.44),'#5A3E28',0,(0,0,a*57.3))
  for x,y,c in((-.36,-.05,'#E3A5AB'),(.36,-.08,'#7FB0C4'),(-.20,-.30,'#E3AE55'),(.20,-.32,'#E9E0CC')):cj((.24,.22,.26),(x,y,.13),c,.01);sil([(-.14,.0),(.14,0),(0,.12)],.24,LAD,(x,y,.26),(90,0,0),0)
def ankara():
  grupo(Mz.kale,(0,0,.22),(0,0,0),.36);K.roca([(.62,0),(.55,.12),(.46,.24),(0,.25)],['#CDB08A','#B99A72'],(0,0,0),16,.03,2,2)
  for x,y,c in((-.42,-.34,'#E9E0CC'),(-.14,-.44,'#E3AE55'),(.18,-.42,'#E39680'),(.44,-.30,'#B5CFA4')):cj((.18,.16,.16),(x,y,.08),c,.01);sil([(-.11,0),(.11,0),(0,.09)],.18,LAD,(x,y,.16),(90,0,0),0)
def mardin():
  P='#E0BE86'
  for j,(w,y,z) in enumerate(((1.15,-.30,0),(.92,-.08,.20),(.66,.14,.40))):
    cj((w,.30,.24),(0,y,z+.12),P,.01)
    for i in range(int(w/.17)):arco(-w/2+.11+i*.165,y-.152,z+.03,.08,.14,'#7A5230',.02,'#F0D9AE')
  cil(.055,.62,(.30,.20,.80),'#E8CB98');cil(.085,.03,(.30,.20,.98),BR);torno([(.055,0),(.05,.06),(0,.13)],'#C9A46A',(.30,.20,1.11));esf(.15,(-.12,.18,.66),'#D0A96C',(1,1,.9))
def trabzon():
  K.roca([(.66,0),(.52,.45),(.28,.95),(0,1.15)],['#6E9A58','#7FA966','#5F8A50'],(0,.18,0),16,.10,1.8,3);K.roca([(.40,0),(.30,.35),(.12,.66),(0,.74)],['#6E9A58','#5F8A50'],(-.48,.12,0),12,.07,2,7)
  cj((.54,.13,.28),(.05,-.20,.56),'#EFE6D6',.01);cj((.58,.17,.035),(.05,-.20,.72),LAD,0)
  for i in range(5):arco(-.15+i*.10,-.27,.50,.05,.13,'#5A3E28',.02,BR)
  for i in range(9):cil(.055,.20,(-.55+i*.15,-.42+.05*(i%2),.10),'#4F7F45',r2=0,bev=0)
def valle():
  grupo(K.hada(0),(-.28,0,0),(0,0,0),.52);grupo(K.hada(2),(.18,.12,0),(0,0,0),.50);grupo(K.hada(1),(.42,-.16,0),(0,0,0),.33);grupo(K.globo(('#D9302B','#F6E6C8','#F2B632')),(.02,.0,.92),(0,0,0),.40)
def esmirna():
  grupo(reloj,(0,0,0),(0,0,0),.30);[grupo(palma,(x,y,0),(0,0,a),.40) for x,y,a in((-.42,-.06,0),(.42,.02,80))]
if __name__=='__main__':
  escena(1200,int(sys.argv[1]) if len(sys.argv)>1 else 40);limpia();s=bpy.context.scene;s.render.film_transparent=False
  for n,r in json.load(open('geo.json')):
    if n=='Turkey':tierra(r,-.05,.17,tex('#8FAE62','#C9C27E','#E2C48C',.9))
    else:tierra(r,-.05,.05,'#D8CBAE',.008,.0)
  bpy.ops.mesh.primitive_plane_add(size=80);m=tex('#2F93A3','#36A2AE','#43B1B8',.55);m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.35;bpy.context.object.data.materials.append(m)
  # cordilleras: Pónticas, Tauro, Ararat, Erciyes
  import random;random.seed(4)
  def monte(lon,lat,h,nieve=.0):
    x,y=P2(lon,lat);K.roca([(.25*h+.08,0),(.13*h+.04,.24*h),(.035*h,.50*h),(0,.56*h)],['#A39C68','#B5A472','#929560'],(x,y,.15),7,.06,2.6,lon,(1,.8,1),.16)
    if nieve:K.roca([(.095*h,.36*h),(.045*h,.48*h),(0,.575*h)],['#F4F1EA'],(x,y,.15),7,.02,2.4,lon)
  for i in range(17):monte(36.4+i*.36+random.uniform(-.1,.1) if i<10 else 30.2+(i-10)*.62,(40.55+random.uniform(-.12,.12)) if i<10 else 40.75+random.uniform(-.1,.1),random.uniform(.7,1.1),i%4==2)
  for i in range(16):monte(29.6+i*.52+random.uniform(-.1,.1),36.95+.25*math.sin(i*.7)+random.uniform(-.1,.1)+(.45 if i>10 else 0),random.uniform(.7,1.15),i%5==3)
  for q in((44.2,39.7,1.9,1),(43.2,38.9,1.1,1),(42.3,38.3,1.0,0),(43.6,37.8,1.0,1),(41.4,39.2,.9,0),(35.75,38.4,1.0,1),(30.6,38.6,.7,0)):monte(*q)
  for (x,y,a,b,c) in((42.9,38.6,.42,.24,20),(33.4,38.75,.16,.30,20)):
    X,Y=P2(x,y);bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=24,ring_count=8);fin(bpy.context.object,'#3FA6B4',(X,Y,.165),(0,0,c),(a,b,.02))
  E={'A1':(gal,1.45),'A2':(esmirna,1.5),'B1':(valle,1.45),'B2':(ankara,1.25),'C1':(mardin,1.25),'C2':(trabzon,1.2)}
  for k,(f,e) in E.items():x,y=P2(*CIU[k]);grupo(f,(x,y,.165),(0,0,0),e)
  s.render.resolution_x,s.render.resolution_y=1180,620;cd=bpy.data.cameras.new('c');cd.type='ORTHO';cd.ortho_scale=16.6;c=bpy.data.objects.new('c',cd);bpy.context.collection.objects.link(c);s.camera=c;el=R(52);t=Vector((.05,.18,0));c.location=t+Vector((0,-math.cos(el),math.sin(el)))*30;c.rotation_euler=(R(90)-el,0,0)
  su=bpy.data.lights.new('s','SUN');su.energy=3.1;su.angle=R(7);su.color=(1,.94,.84);so=bpy.data.objects.new('s',su);bpy.context.collection.objects.link(so);so.rotation_euler=(-Vector((-1,-.7,1.5))).to_track_quat('-Z','Y').to_euler();s.world.node_tree.nodes['Background'].inputs[1].default_value=.62
  bpy.context.view_layer.update();F={}
  for k,ll in {**CIU,'ban':(27.97,40.35),'nev':(34.7,38.6),'esk':(30.5,39.75)}.items():x,y=P2(*ll);v=world_to_camera_view(s,c,Vector((x,y,.17)));F[k]=(round(v.x*100,1),round((1-v.y)*100,1))
  print(F);s.render.filepath='/home/claude/taller/out/mapa.png';bpy.ops.render.render(write_still=True)
