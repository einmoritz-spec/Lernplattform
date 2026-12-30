# Vordergrund packen: python pack.py quelle ziel [quali]   quelle/<breit|handy>-<gruen|schnee>/*.exr -> ziel/matte-*.webp, dazu matte.json (Maße, Bäume)
import sys,os,json,re,math,numpy as np,cv2
from PIL import Image
from mprobe import lies
Q,Z=sys.argv[1:3];qu=int(sys.argv[3]) if len(sys.argv)>3 else 74
def rand(rgb,a):   # Farbe über den Rand hinaus ziehen, sonst gibt es Säume
    m=(a>.5).astype(np.float32);b=cv2.GaussianBlur(rgb*m[...,None],(0,0),3).reshape(rgb.shape);w=cv2.GaussianBlur(m,(0,0),3);f=np.where(w[...,None]>1e-3,b/np.maximum(w,1e-3)[...,None],0);r=np.where(a[...,None]>.5,rgb,f);t=rgb[a>.9].mean(0) if (a>.9).any() else 0
    return np.where((w<1e-3)[...,None],t,r)
def speichern(n,x,q,alpha=None):
    x=np.uint8(np.clip(x,0,1)*255+.5)
    if alpha is not None: Image.fromarray(np.dstack([x,np.uint8(np.clip(alpha,0,1)*255+.5)])).save(f'{Z}/{n}.webp',quality=q,method=6,alpha_quality=80)
    else: Image.fromarray(x).save(f'{Z}/{n}.webp',quality=q,method=6)
P={}
for art,k in (('breit',''),('handy','-k')):
    for kleid,w,jahre in (('gruen','',('fruehling','sommer','herbst')),('schnee','-w',('winter',))):
        d=f'{Q}/{art}-{kleid}'
        if not os.path.exists(f'{d}/licht-4.exr'): print('fehlt',d);continue
        alb=.8 if w else .45
        for j in jahre:
            F=lies(f'{d}/farbe-{j}.exr');a=F[...,3];f=rand(F[...,:3]/a.clip(.02)[...,None],a);speichern(f'matte-{j}{k}',f.clip(0,1)**(1/2.2),qu,a)
        A=lies(f'{d}/ao.exr');a=A[...,3];ao=rand(A[...,:1]/a.clip(.02)[...,None]/alb,a);speichern(f'matte-ao{w}{k}',np.repeat(ao.clip(0,1)**(1/1.35),3,2),qu-14)
        for i in range(5):
            L=lies(f'{d}/licht-{i}.exr');a=L[...,3];l=rand(L[...,:1]/a.clip(.02)[...,None]/alb,a);speichern(f'matte-licht-{i}{w}{k}',np.repeat(l.clip(0,1)**.5,3,2),qu-14)
        M=lies(f'{d}/maske.exr')[...,3];speichern(f'matte-fels{w}{k}',np.repeat(M[...,None],3,2),50)
        if not w: P[art]=json.load(open(f'{d}/plan.json'));P[art]['baum']=json.load(open(f'/tmp/alpen/baum-{art}.json'))
json.dump(P,open(f'{Z}/matte.json','w'),separators=(',',':'))
