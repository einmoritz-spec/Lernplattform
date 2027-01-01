#!/usr/bin/env python3
"""Was auf der Matte im Weg steht: Felsen, Latschen, Bäume, so wie man sie auf dem fertigen Bild sieht.
Liest die Masken bilder/alpen/matte-fels[-w][-k].webp (Sommer und Winter zusammen) und schreibt `dinge` in MATTE (js/szene-grund.js):
je Spalte von SCHRITT Bildpunkten eine Liste [oben, unten, Fuß, oben, unten, Fuß, …]. Fuß ist die tiefste Stelle desselben Dings in der Nähe.
Nach jedem Neurechnen der Matte laufen lassen:  python3 tools/alpen/dinge.py [--bild ordner]"""
import json,re,sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
G=Path(__file__).resolve().parents[2];DATEI=G/'js/szene-grund.js';SCHRITT=10;NAH=7   # NAH: so viele Spalten nach jeder Seite zählen zum selben Fuß
s=DATEI.read_text();MU=re.compile(r'(MATTE = /\*MATTE\*/)(.*?)(/\*\*/)',re.S);M=json.loads(MU.search(s).group(2))
def rechne(d,k):
    W,H=d['W'],d['H'];a=np.zeros((H,W),bool)
    for w in('','-w'):a|=np.asarray(Image.open(G/f'bilder/alpen/matte-fels{w}{k}.webp').convert('L').resize((W,H),Image.BOX))>90
    a=nd.binary_closing(np.pad(a,4),iterations=3)[4:-4,4:-4];L,n=nd.label(a)
    for i,q in enumerate(nd.find_objects(L)):   # Kiesel zählen nicht
        if q[0].stop-q[0].start<7 or q[1].stop-q[1].start<12:L[q][L[q]==i+1]=0
    S=[]
    for x in range(0,W,SCHRITT):
        T=L[:,x:x+SCHRITT];R=[]
        for i in np.unique(T[T>0]):
            z=(T==i).any(1);f=np.flatnonzero(np.diff(np.r_[0,z.astype(int),0]))
            for o,u in zip(f[::2],f[1::2]):
                if R and R[-1][3]==i and o-R[-1][1]<14:R[-1][1]=int(u)
                elif u-o>3:R.append([int(o),int(u),0,int(i)])
        S.append(sorted(R))
    aus=[]
    for j,R in enumerate(S):
        q=[]
        for o,u,_,i in R:q+=[o,u,max(r[1] for T in S[max(0,j-NAH):j+NAH+1] for r in T if r[3]==i and r[0]<u+40)]
        aus.append(q)
    return aus
for art,k in(('breit',''),('handy','-k')):
    M[art]['dinge']=rechne(M[art],k);print(art,sum(map(len,M[art]['dinge']))//3,'Stücke')
    if '--bild' in sys.argv:
        b=Image.open(G/f'bilder/alpen/matte-winter{k}.webp').convert('RGBA');g=Image.new('RGBA',b.size,(120,150,200,255));g.alpha_composite(b);D=ImageDraw.Draw(g,'RGBA');q=b.width/M[art]['W']
        for j,R in enumerate(M[art]['dinge']):
            for i in range(0,len(R),3):x=j*SCHRITT*q;D.rectangle([x,R[i]*q,x+SCHRITT*q-1,R[i+1]*q],fill=(255,0,0,90));D.rectangle([x,R[i+1]*q,x+SCHRITT*q-1,R[i+2]*q],fill=(0,0,255,60))
        g.convert('RGB').save(Path(sys.argv[sys.argv.index('--bild')+1])/f'dinge-{art}.png')
DATEI.write_text(MU.sub(lambda m:m[1]+json.dumps(M,separators=(',',':'),ensure_ascii=False)+m[3],s,1))
