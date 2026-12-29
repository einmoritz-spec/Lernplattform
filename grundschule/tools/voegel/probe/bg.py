import numpy as np
from PIL import Image,ImageFilter
def bg(w,h,stops,flecken,seed,blur=1.0):
    r=np.random.default_rng(seed);y=np.linspace(0,1,h)[:,None]
    P=np.array([s[0] for s in stops]);C=np.array([[int(s[1][i:i+2],16) for i in(1,3,5)] for s in stops],float)
    A=np.stack([np.interp(y[:,0],P,C[:,k]) for k in range(3)],-1)[:,None,:].repeat(w,1)
    Y,X=np.mgrid[0:h,0:w]
    for n,rad,cols,al,(y0,y1) in flecken:
        for _ in range(n):
            c=cols[r.integers(len(cols))];c=np.array([int(c[i:i+2],16) for i in(1,3,5)],float);R=rad*h*r.uniform(.5,1.4);cx,cy=r.uniform(0,w),r.uniform(y0,y1)*h
            d=np.hypot(X-cx,(Y-cy)*r.uniform(.8,1.2));m=1/(1+np.exp((d-R)/(R*.10*blur)));A+=(c-A)*(m*al*r.uniform(.4,1))[...,None]
    im=Image.fromarray(np.clip(A,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(h*.018*blur))
    A=np.asarray(im).astype(float);v=1-.22*(((X/w-.5)*1.5)**2+((Y/h-.5)*1.3)**2);A=A*v[...,None]+r.normal(0,1.3,(h,w,1))
    return Image.fromarray(np.clip(A,0,255).astype('uint8'))
B=dict(
 winter=lambda w,h,s=3:bg(w,h,[(0,'#aebcc7'),(.55,'#c3ccd2'),(1,'#dfe4e8')],[(16,.20,['#8a9aa5','#738791','#9fb0b9'],.5,(.1,.8)),(26,.05,['#ffffff','#f1f5f8'],.5,(0,1))],s),
 fruehling=lambda w,h,s=5:bg(w,h,[(0,'#b9d3c9'),(.5,'#a3bd86'),(1,'#5f7f49')],[(16,.22,['#6f9455','#8fb06a','#4f7443'],.55,(.2,1)),(28,.055,['#f3e3ea','#eef3c8','#d9e8a5'],.5,(0,.8))],s),
 abend=lambda w,h,s=9:bg(w,h,[(0,'#6b7c8c'),(.45,'#d9a878'),(1,'#5a4a3a')],[(16,.22,['#7a5b42','#b9835a','#4c4338'],.5,(.4,1)),(24,.055,['#ffdca0','#f7c27f'],.55,(.1,.8))],s),
 feld=lambda w,h,s=12:bg(w,h,[(0,'#9fb6c4'),(.5,'#c2c5ab'),(1,'#8d8a52')],[(14,.22,['#7f8a58','#a39a63','#6c7a4e'],.5,(.45,1)),(14,.06,['#e6dfb6','#d8d6a0'],.4,(.2,.9))],s))
if __name__=='__main__':
    for k,f in B.items(): f(1000,1000).save(f'/tmp/p/bg-{k}.png')
