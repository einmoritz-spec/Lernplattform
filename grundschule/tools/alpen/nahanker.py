# Wo stehen die Füße? Aus der Oberkante des Bilds, schreibt BERG in js/nah.js
import glob,json,re,numpy as np
from PIL import Image
B={}
for f in sorted(glob.glob('ns-*-*.png')):
    n=f[3:-4];nah=n.endswith('-n');w=n.split('-')[0]
    q=30 if nah else 8 if w=='wand' else 10;a=np.array(Image.open(f))[...,3]>128;H,W=a.shape;x=W//2
    if w=='wand': r=a[H//2-q//2:H//2+q//2+1];B[n]=[round(np.mean([np.argmax(z) for z in r])+.15*q),H//2,q];continue
    if w!='fels': B[n]=[x,(200 if nah else 80)+round(.12*q),q];continue   # auf dem Leittrieb
    b=int((1.0 if w=='fels' else .35)*q)+1;best=None
    for dx in range(0,int(3*q)) if w!='fels' else [0]:   # Leittrieb steht nicht genau in der Mitte
        for s in(-1,1):
            c=a[:,x+s*dx-b:x+s*dx+b+1].mean(1);y=int(np.argmax(c>=(.9 if w=='fels' else .6)))
            if c.max()>=.6 and (best is None or y<best[1]): best=[x+s*dx,y]
    B[n]=[best[0],best[1]+round((.35 if 'winter' in n and w=='fels' else .12)*q),q]
O={'fels':150,'wand':750}
for n in list(B):
    if n.endswith('-n') and n[:-2] in B: f=B[n[:-2]];q=f[2];x,y,_=B[n];w=n.split('-')[0];W2=2000 if w=='wand' else 1500;B[n[:-2]]=[round(W2/2+(x-750)/30*q,1),round(O.get(w,80)+(y-(500 if w=='wand' else 200))/30*q,1),q]
print(B);p='/home/user/Lernplattform/grundschule/js/nah.js';s=open(p).read();s=re.sub(r'/\*BERG\*/.*?/\*\*/',lambda m:'/*BERG*/'+json.dumps(B,separators=(',',':'))+'/**/',s);open(p,'w').write(s)
