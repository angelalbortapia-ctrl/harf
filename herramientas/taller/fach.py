from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np,hashlib,io,glob,os,re
os.chdir('/home/claude/harf');H_={}
for v in glob.glob('cafe/*L-*'):os.remove(v)
for n in('dia-77a02008','noche-168cf686'):
  im=Image.open(f'cafe/{n}.webp').convert('RGB');A=np.asarray(im).astype(np.float32);X,Y=1180,740;H,W=A.shape[:2];noc=n[0]=='n'
  def poly(P,b=.8):
    m=Image.new('L',(W,H),0);ImageDraw.Draw(m).polygon([(x+X,y+Y) for x,y in P],fill=255);return np.asarray(m.filter(ImageFilter.GaussianBlur(b))).astype(np.float32)/255
  mx=A.max(2);mn=A.min(2);sat=(mx-mn)/(mx+1);S=poly([(172,71),(724,54),(724,141),(172,161)])
  corb=((mn>(70 if noc else 95))&(sat<(.32 if noc else .26))).astype(np.float32);corb=np.asarray(Image.fromarray((corb*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(.8))).astype(np.float32)/255;corb[Y+118:]*=0
  base=np.array([30,74,126],np.float32)*(1 if not noc else .74);r_=np.random.default_rng(1);g=r_.normal(0,1,(H,W)).astype(np.float32);g=np.asarray(Image.fromarray(g).resize((W,40)).resize((W,H)));B=base*(1+.045*g)[...,None]
  gy=np.clip((np.arange(H)-(Y+50))/70,0,1)[:,None,None];B=B*(.74+.26*gy)
  t=Image.new('L',(700,140),0);d=ImageDraw.Draw(t);ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf',62);w=sum(ft.getlength(c)+7 for c in 'LOKANTA');x=350-w/2
  for c in 'LOKANTA':d.text((x,72),c,font=ft,fill=255,anchor='lm');x+=ft.getlength(c)+7
  t=t.rotate(1.9,resample=Image.BICUBIC)
  def capa(dx,dy,bl=0):
    m=Image.new('L',(W,H),0);m.paste(t,(X+448-350+dx,Y+106-70+dy));return np.asarray(m.filter(ImageFilter.GaussianBlur(bl)) if bl else m).astype(np.float32)/255
  B=B*(1-.6*capa(3,5,2.2)[...,None]);l=capa(0,0)[...,None];B=B*(1-l)+np.array([240,196,110],np.float32)*(1 if not noc else .92)*l;M=(S*(1-corb))[...,None];A=A*(1-M)+B*M
  T=poly([(68,176),(750,150),(815,168),(870,290),(870,330),(700,345),(500,350),(98,368)]);r,g,b=A[...,0],A[...,1],A[...,2]
  rojo=np.clip((r/(np.maximum(g,b)+3)-1.12)/.45,0,1)*np.clip((22+.05*r-(g-b))/10,0,1)*T;L=r*.62+g*.2+b*.18;N=np.stack([L*.42,L*.84,L*1.42],2);A=A*(1-rojo[...,None])+N*rojo[...,None]
  o=Image.fromarray(np.clip(A,0,255).astype(np.uint8));bf=io.BytesIO();o.save(bf,'WEBP',quality=84,method=6);h=hashlib.sha1(bf.getvalue()).hexdigest()[:8];k='noche' if noc else 'dia';H_[k+'L']=h;open(f'cafe/{k}L-{h}.webp','wb').write(bf.getvalue());o.crop((X,Y,X+970,Y+590)).save(f'/home/claude/w/L{k}.png')
W=Image.new('RGB',(970,1190));W.paste(Image.open('/home/claude/w/Ldia.png'),(0,0));W.paste(Image.open('/home/claude/w/Lnoche.png'),(0,595));W.save('/home/claude/w/dn.png')
import subprocess
s=subprocess.run(['git','show','926b80e:cafe/cafe-9ce0316c.js'],capture_output=True,text=True).stdout
def r(a,b):
  global s
  assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
r('T(Ha?"noche":"dia","fondo")','T((Ha?"noche":"dia")+(i.fachada||""),"fondo")')
r('dia:"77a02008"','dia:"77a02008",diaL:"%s",nocheL:"%s"'%(H_['diaL'],H_['nocheL']))
r('<h1>Café de Estambul</h1>','<h1>${i.fachada?"Lokanta":"Café de Estambul"}</h1>')
r('({mercado:1,finde:T,','({mercado:1,fachada:e&&e.fachada||"",finde:T,')
for v in glob.glob('cafe/cafe-*.js'):os.remove(v)
h=hashlib.sha1(s.encode()).hexdigest()[:8];open(f'cafe/cafe-{h}.js','w').write(s)
c=open('content/cafe.js').read();c=re.sub(r'cafe/cafe-[0-9a-f]{8}\.js',f'cafe/cafe-{h}.js',c);c=c.replace('"Lokanta":{}','"Lokanta":{fachada:"L"}');open('content/cafe.js','w').write(c)
print(H_,h)
