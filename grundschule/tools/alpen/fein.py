# Höhenmodell verfeinern: 6,45 m -> 2,15 m, dazu Felsbänder, Rinnen und Schutt in der Größe, die das Modell nicht mehr kennt
import numpy as np, numba as nb, math
from scipy import ndimage as nd
z=np.load('kaiser.npz');D=z['D'].astype(np.float32);m=float(z['mpp']);K=3
D=D[:1500,:];                                    # südlich des Standorts braucht es nichts
F=nd.zoom(D,K,order=3,mode='nearest',grid_mode=False).astype(np.float32);M=m*(D.shape[0]-1)/(F.shape[0]-1)
rng=np.random.default_rng(5);T=rng.random((512,512)).astype(np.float32)
@nb.njit(fastmath=True)
def rausch(T,x,y):
    X=math.floor(x);Y=math.floor(y);a=x-X;b=y-Y;a=a*a*(3-2*a);b=b*b*(3-2*b);i=int(X)&511;j=int(Y)&511;i1=(i+1)&511;j1=(j+1)&511
    return (T[j,i]*(1-a)+T[j,i1]*a)*(1-b)+(T[j1,i]*(1-a)+T[j1,i1]*a)*b
@nb.njit(fastmath=True)
def fbm(T,x,y,n):
    s=0.;a=.5
    for i in range(n): s+=a*rausch(T,x,y);x=x*2.03+17.1;y=y*2.03+9.2;a*=.5
    return s
@nb.njit(fastmath=True)
def grat(T,x,y,n):
    s=0.;a=.5
    for i in range(n): s+=a*(1-abs(2*rausch(T,x,y)-1));x=x*2.07+7.7;y=y*2.07+3.1;a*=.5
    return s
@nb.njit(parallel=True,fastmath=True)
def detail(F,St,M,T):
    H,W=F.shape;O=np.empty_like(F)
    for j in nb.prange(H):
        for i in range(W):
            x=i*M;y=j*M;z=F[j,i];s=St[j,i];fels=min(1.,max(0.,(s-.75)/.7));fels=fels*fels*(3-2*fels)
            # Rinnen und Rippen
            r=grat(T,x/46+.02*z,y/46,5)-.62;d=fels*r*26*min(1.4,s)
            # Bänke im Kalk: schwach geneigte Schichten, unterschiedlich dick
            q=z+d+.10*x-.05*y+14*fbm(T,x/140+3,y/140,3);p=q/19+1.1*fbm(T,x/300,y/300+9,2);f=p-math.floor(p);st=max(0.,min(1.,(f-.05)/.8));st=st*st*(3-2*st)
            d+=fels*min(1.,s/1.6)*(st-f)*15*(.35+1.1*fbm(T,x/90+31,y/90,3))
            d+=fels*(grat(T,x/13+.07*z,y/13,3)-.6)*7.
            # Matten und Schutt: Buckel, Rinnsale
            d+=(1-fels)*((fbm(T,x/38+5,y/38,5)-.48)*5.+(grat(T,x/70,y/70+4,4)-.6)*-3.)
            O[j,i]=z+d
    return O
gy,gx=np.gradient(F,M);St=nd.gaussian_filter(np.sqrt(gx*gx+gy*gy),1.5).astype(np.float32)
O=detail(F,St,M,T);O.tofile('fein.f32');np.savez('fein_meta',N=O.shape,M=M,X0=z['X0'],Y0=z['Y0']);np.save('steil.npy',St.astype(np.float16));print(O.shape,M)
