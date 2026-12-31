# Sitzplätze an das fertige Bild anpassen: python plaetze.py   (nach einsetzen.py, darf mehrfach laufen)
# wipfel: nur Bäume, deren Spitze frei vor den Bergen steht, dort auf den obersten Trieb gesetzt. Verdeckte Bäume fallen weg, sonst säße der Vogel in der Luft oder mitten auf einem Felsen.
# sitz: nur Plätze mit Stein unter beiden Füßen. An senkrechten Kanten hinge der Vogel vor den fernen Bergen.
import json,re,os,numpy as np
from PIL import Image
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');p=G+'/js/szene-grund.js';s=open(p,encoding='utf-8').read()
R=re.compile(r'const MATTE = /\*MATTE\*/(.*?)/\*\*/;',re.S);J=json.loads(R.search(s)[1])
for art,d in J.items():
    W,H=d['W'],d['H'];A=np.min([np.asarray(Image.open(f"{G}/bilder/alpen/matte-{j}{'-k' if art=='handy' else ''}.webp").convert('RGBA').resize((W,H),Image.LANCZOS))[...,3] for j in ('fruehling','sommer','herbst','winter')],0)>120
    w=[]
    for id_,x,y,h,k in (b[:5] for b in d['baum']):
        if id_.startswith('latsche'): continue
        n=max(8,round(h*.09));y0=y-h;x0,x1,o,u=[int(v) for v in (max(0,x-n),min(W,x+n+1),max(0,y0-n*.5),min(H,y0+n*1.6))]
        if x1-x0<n or u<=o: continue
        F=A[o:u,x0:x1];oben=np.where(F.any(0),F.argmax(0),u-o)
        i=int(oben.argmin());t=int(oben[i]);b=max(3,round(n*.7))
        # frei: Spitze liegt im Fenster, und links wie rechts daneben fällt der Umriss ab
        if t==0 or t>=u-o or not all(0<=c<W and not A[max(0,o+t-2):o+t+max(3,n//4),c].any() for c in (x0+i-b,x0+i+b)): print(art,'verdeckt',id_,x,y);continue
        if any(abs(q[1]-x0-i)<n and abs(q[2]-o-t)<n for q in w): print(art,'doppelt',id_,x,y);continue
        w.append([id_,x0+i,o+t,k])
    d['wipfel']=w
    def stein(q):
        x,y,k=q;r=max(2,round(k*.05));t=round(k*.09)
        return all(0<=c<W and A[min(H-1,int(y+t)),int(c)] for c in (x-r,x,x+r))
    weg=[q for q in d['sitz'] if not stein(q)];d['sitz']=[q for q in d['sitz'] if stein(q)];print(art,'Wipfel',w,'Kante, fällt weg:',weg)
open(p,'w',encoding='utf-8').write(R.sub(lambda m:'const MATTE = /*MATTE*/'+json.dumps(J,separators=(',',':'),ensure_ascii=False)+'/**/;',s))
