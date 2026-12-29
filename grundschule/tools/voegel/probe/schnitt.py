import sys; sys.path.insert(0,'/tmp/p'); import bg,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from multiprocessing import Pool
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',26)
B=[bg.B['winter'](900,900).convert('RGBA'),bg.B['fruehling'](900,900).convert('RGBA')]
T=[(0,4.4,'schaut sich um, atmet, blinzelt'),(4.5,6.5,'plustert sich auf'),(6.55,8.2,'schüttelt sich'),(9.8,13.2,'singt'),(15.1,19.1,'legt den Kopf schief'),(19.2,21.6,'Wind fährt ins Gefieder')]
r=np.random.default_rng(4);S=[(r.uniform(0,900),r.uniform(0,1000),r.uniform(55,120),r.uniform(1.5,4),r.uniform(0,6)) for _ in range(70)]
def bild(i):
    t=i/25;w=i<375;im=B[0 if w else 1].copy();s=Image.new('RGBA',im.size,(255,255,255,0))
    v=Image.new('RGBA',im.size,(255,255,255,0))
    if w:
        for k,(x,y,g,R,p) in enumerate(S):
            Y=(y+g*t)%1000-50;X=(x+18*np.sin(t*.9+p)+t*9)%900;d=ImageDraw.Draw(s if k%3 else v);d.ellipse([X-R,Y-R,X+R,Y+R],fill=(255,255,255,200))
        s=s.filter(ImageFilter.GaussianBlur(1.6));v=v.filter(ImageFilter.GaussianBlur(1))
    im.alpha_composite(s);im.alpha_composite(Image.open(f'/tmp/p/f/{i:04d}.png').convert('RGBA'));im.alpha_composite(v)
    for a,b,x in T:
        if a<=t<b:
            al=int(255*min(1,(t-a)/.25,(b-t)/.25));o=Image.new('RGBA',im.size);d=ImageDraw.Draw(o);l=d.textlength(x,font=F);d.rounded_rectangle([450-l/2-20,826,450+l/2+20,874],24,fill=(20,30,34,int(al*.62)));d.text((450-l/2,834),x,font=F,fill=(255,255,255,al));im.alpha_composite(o)
    im.convert('RGB').save(f'/tmp/p/g/{i:04d}.png',compress_level=1)
Pool(4).map(bild,range(550))
