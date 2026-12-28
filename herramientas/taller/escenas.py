"""python3 escenas.py [unidad…] : foto de cada local de la calle de turco (terminado y con su gente) para el fondo de la lección, en img/esc/<unidad>.webp.
Se saca de la misma maqueta: si cambia un local, se vuelve a correr. Pide el lib.py de las pruebas locales (Chrome con WebGL)."""
import sys,base64,io;sys.path.insert(0,'/home/claude/w')
from lib import *
from PIL import Image,ImageFilter,ImageEnhance
N=(('A1',19,0),('A2',44,19),('B1',58,44));Q=[int(a) for a in sys.argv[1:]]
z=Z(h=874,dpr=1);g=z.g;g.set_viewport_size({'width':402,'height':700});t=0
for lv,n,i0 in N:
  U=[u for u in range(i0,n) if not Q or u in Q]
  if not U:continue
  z.pon(n,0);g.evaluate("HCALLE.open('%s')"%lv);g.wait_for_function("()=>HCALLE._3.st===2&&HCALLE._3.k==='%s'"%lv,timeout=180000);g.wait_for_timeout(4000);g.evaluate("()=>{const B=HCALLE._3.B;B.corre(false);B.ponHora&&B.ponHora(12);B.mo.G.visible=false}")
  for u in U:
    d=g.evaluate("""([u,k])=>{const B=HCALLE._3.B;B.medida(600,700,{x0:.24,y0:.40,x1:.98,y1:.84});B.vista(k,true,true);for(let i=0;i<200;i++)B.paso(1/30,900+i/30);B.medida(600,700,{x0:.24,y0:.40,x1:.98,y1:.84});B.vista(k,true,true);for(let i=0;i<40;i++)B.paso(1/30,950+i/30);B.mo.G.visible=false;B.ren.setPixelRatio(1.6);B.ren.setSize(600,700,false);B.ren.render(B.esc,B.cam);return B.ren.domElement.toDataURL('image/png')}""",[u,u-i0+1])
    m=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA');W,H=m.size
    f=Image.new('RGBA',(1,2));f.putpixel((0,0),(203,230,232,255));f.putpixel((0,1),(252,235,211,255));f=f.resize((W,H),Image.BICUBIC);f.alpha_composite(m)
    f=f.convert('RGB').resize((600,700),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.9));f=ImageEnhance.Color(f).enhance(.92);f=Image.blend(f,Image.new('RGB',f.size,(255,248,236)),.10)
    b=io.BytesIO();f.save(b,'WEBP',quality=74,method=6);open(f'/home/claude/harf/img/esc/{u}.webp','wb').write(b.getvalue());t+=len(b.getvalue());print(u,len(b.getvalue())//1024,flush=True)
  g.evaluate("HCALLE.close()")
print('total KB',t//1024);z.fin()
