import glob,os,re,numpy as np,cv2
from PIL import Image
Z='/home/user/Lernplattform/grundschule/bilder/alpen/'
for f in sorted(glob.glob('ns-*-*.png')):
    a=np.array(Image.open(f).convert('RGBA'));al=a[...,3]/255.;m=(al>.5).astype(np.float32);b=cv2.GaussianBlur(a[...,:3]*m[...,None],(0,0),2);w=cv2.GaussianBlur(m,(0,0),2)[...,None]
    c=np.where((al>.5)[...,None],a[...,:3],np.where(w>1e-3,b/np.maximum(w,1e-3),110));n='nah-'+f[3:-4]+'.webp'
    if n.endswith('-n.webp'):   # weicher Übergang zum größeren Bild dahinter
        H,W=al.shape;R=90;x=np.minimum(np.arange(W),np.arange(W)[::-1]);y=np.arange(H)[::-1];y=np.minimum(y,np.arange(H)) if 'wand' in n else y;g=np.clip(np.minimum(x[None],y[:,None])/R,0,1);a[...,3]=a[...,3]*(g*g*(3-2*g))
    Image.fromarray(np.dstack([np.uint8(c.clip(0,255)),a[...,3]])).save(Z+n,quality=80,method=6,alpha_quality=85);print(n,os.path.getsize(Z+n)//1024)
