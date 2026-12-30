import numpy as np, numba as nb, math, sys
from PIL import Image
from scipy import ndimage as nd
p=np.load('pano.npz');W,H,EX,M,az,k=int(p['W']),int(p['H']),float(p['EX']),float(p['M']),float(p['az']),float(p['k']);NLI=int(p['n']);cam=p['cam']
g=np.fromfile('g.bin',np.float32).reshape(H,W,8);Li=np.fromfile('l.bin',np.float32).reshape(NLI,H,W).copy();x,y,d=g[...,0],g[...,1],g[...,3];z=g[...,2]/EX;him=d<0;nz=g[...,6];ao=g[...,7].copy()
rng=np.random.default_rng(5);T=rng.random((512,512)).astype(np.float32)
@nb.njit(fastmath=True)
def r1(T,x,y):
    X=math.floor(x);Y=math.floor(y);a=x-X;b=y-Y;a=a*a*(3-2*a);b=b*b*(3-2*b);i=int(X)&511;j=int(Y)&511;i1=(i+1)&511;j1=(j+1)&511
    return (T[j,i]*(1-a)+T[j,i1]*a)*(1-b)+(T[j1,i]*(1-a)+T[j1,i1]*a)*b
@nb.njit(parallel=True,fastmath=True)
def fb(T,X,Y,n):
    O=np.empty(X.shape,np.float32)
    for j in nb.prange(X.shape[0]):
        for i in range(X.shape[1]):
            u=X[j,i];v=Y[j,i];s=0.;a=.5
            for _ in range(n): s+=a*r1(T,u,v);u=u*2.03+17.1;v=v*2.03+9.2;a*=.5
            O[j,i]=s
    return O
f=lambda sx,sy,n,a=0.,b=0.: fb(T,(x/sx+a).astype(np.float32),(y/sy+b).astype(np.float32),n)
w=lambda a,b,q:(lambda t:t*t*(3-2*t))(np.clip((q-a)/(b-a),0,1))
st=np.sqrt(np.maximum(0,1-nz**2))/np.maximum(nz,.05)/EX
n1=f(220,220,5);n2=f(38,38,4,3);n3=f(9,9,3,7);n4=f(700,700,4,11)
zq=z+.10*x*1-.05*y+14*n1
schicht=fb(T,(zq/7).astype(np.float32),(x/900).astype(np.float32),3)       # waagerechte Bänke
streif=fb(T,(x/7).astype(np.float32),(z/160+y/40).astype(np.float32),4)      # senkrechte Wasserstreifen
c=lambda h:np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32)
mi=lambda a,b,t:a+(b-a)*t[...,None]
fels=w(.72,1.05,st+(n2-.48)*.9+(n1-.48)*.8)*1.0
fels=np.maximum(fels,w(2020,2230,z+260*(n2-.5))*.55)
F=mi(c('#a9a49b')*np.ones((H,W,3),np.float32),c('#d3cec2'),w(.3,.7,schicht*.6+n2*.4));F=mi(F,c('#b79f84'),w(.55,.75,n4)*.35);F=mi(F,c('#6f6e6d'),w(.52,.70,streif)*.55*w(.9,1.6,st));F=mi(F,c('#e4e0d6'),w(.55,.75,n3)*.4)*(.80+.10*n2)[...,None]
# Schutt: hell, unter den Wänden, mittlere Steilheit
unterwand=nd.uniform_filter((fels*(d>0)).astype(np.float32),(1,41));q=nd.shift(nd.uniform_filter(fels*(~him),(61,31)),(34,0),order=0)
schutt=w(.42,.7,q+.35*(n2-.5))*w(.35,.5,st)*(1-w(.80,.95,st))*w(1450,1750,z+200*(n1-.5))
SCH=.86*mi(c('#b9b4a8')*np.ones((H,W,3),np.float32),c('#d6d2c6'),n3)
KL={'fruehling':('#8a8f5c','#73804c','#978e68'),'sommer':('#7c8c52','#647c48','#918f60'),'herbst':('#9c8d5c','#857a4e','#9d8150'),'winter':('#a59c78','#8f8a68','#a59c78')}
lat=w(.50,.58,f(46,46,4,21))*w(1500,1580,z)*(1-w(1930,2060,z+160*(n1-.5)))*(1-w(1.0,1.5,st))      # Latschen
krumm=w(.45,.62,n2)
def schneeMenge(j):
    rinne=w(.50,.30,ao)*.5+(.5-n2)*.9
    steil=w(*((1.5,2.7) if j=='winter' else (.95,1.55)),st+(n2-.5)*1.3+(n3-.5)*.9+(streif-.5)*.9+(schicht-.5)*(1.5 if j=='winter' else 0))
    if j=='winter':   # Schnee auf Bändern und in Rinnen, steile Platten sind abgeweht
        lei=fb(T,((x+y)/52+z/40).astype(np.float32),(zq/6.5).astype(np.float32),4);lei2=fb(T,((x-y)/150).astype(np.float32),(zq/21).astype(np.float32),3);rin=w(.62,.30,ao)
        q=(lei-.47)*.95+(lei2-.47)*.75-(streif-.47)*.45+(n1-.47)*.35+w(1.35,.95,st)*.6+rin*.16+np.clip((2.15-st)*.115,-.15,.34);return w(-.05,.11,q)*.97+.03+(1-w(-.05,.11,q))*.10*w(.4,.6,n3)
    if j=='fruehling': return w(-.12,.22,(z-1830)/500+rinne*.9-(steil*1.1)+(n1-.5)*.8)*(1-steil)
    if j=='herbst': return w(2080,2260,z+260*(n2-.5)+120*(n1-.5))*(1-w(.9,1.35,st+(n2-.5)))*.85
    return w(.06,.16,(.62-ao)*1.0+(z-2150)/900-(n2-.35)*.9)*(1-w(.8,1.15,st))*w(1750,1950,z)*(z<2200)
A={}
for j in KL:
    a,b,e=[.92*c(h) for h in KL[j]];G=mi(a*np.ones((H,W,3),np.float32),b,w(.35,.62,n1));G=mi(G,e,w(.48,.68,n2)*.7);G=mi(G,c('#c0b596'),w(.6,.75,n3)*.25);G*=(.86+.28*n3)[...,None]
    LT=c({'winter':'#5d6b58','herbst':'#4a5a35'}.get(j,'#48613a'))*(.8+.5*n3)[...,None];G=mi(G,LT,lat*.92)
    B=mi(G,F,fels);B=mi(B,SCH,schutt*(1-lat*.7));s=schneeMenge(j);s=np.where(lat>.5,s*.72,s);A[j]=mi(B,c('#f4f7fb'),s).astype(np.float32)
# ---------- Bäume ----------
fein=np.memmap('staffel.f32',np.float32,'r',shape=tuple(np.load('fein_meta.npz')['N']))
n=900000;ww=np.random.default_rng(9);al=az+math.radians(90)*(ww.random(n)-.5)*1.02;rr=np.sqrt(ww.uniform(1050**2,4600**2,n));bx=cam[0]+np.sin(al)*rr;by=cam[1]-np.cos(al)*rr;i=(bx/M).astype(int);jj=(by/M).astype(int);ok=(i>4)&(jj>4)&(i<fein.shape[1]-5)&(jj<fein.shape[0]-5);bx,by,rr,al,i,jj=[v[ok] for v in(bx,by,rr,al,i,jj)]
bz=fein[jj,i];gs=np.hypot(fein[jj,i+3]-fein[jj,i-3],fein[jj+3,i]-fein[jj-3,i])/(6*M)
no=lambda s,o,m=4:fb(T,(bx/s+o).astype(np.float32)[None],(by/s).astype(np.float32)[None],m)[0]
grenze=1700+150*(no(260,3)-.5)*2;dicht=w(0,1,(grenze-bz)/170+.0)*w(1.25,.75,gs)*(.10+.90*w(.38,.52,no(150,9)));kr=ww.random(len(bx))<dicht*np.minimum(1,.9)
bx,by,bz,rr,al,i,jj=[v[kr] for v in(bx,by,bz,rr,al,i,jj)];hh=(9+15*ww.random(len(bx)))*(1-.45*w(1520,1760,bz));larche=ww.random(len(bx))<(.10+.34*w(1500,1700,bz))
o=np.argsort(-rr);B=np.stack([((al-az)/math.radians(90)+.5)*W,H-((bz*EX-cam[2]*EX)/rr+.085)*k,hh*EX/rr*k*1.05,rr,larche,ww.random(len(bx))],1)[o].astype(np.float32);print('Bäume',len(B))
Aa=np.stack([A[j] for j in KL]);FI=np.stack([c('#36493a'),c('#324836'),c('#364635'),c('#4b5a52')]);LA=np.stack([c('#8a9f5c'),c('#5c7a44'),c('#c08a3c'),c('#8b7a68')])
@nb.njit(fastmath=True)
def baeume(B,Aa,Li,ao,D,FI,LA):
    H,W=D.shape
    for b in range(len(B)):
        X,Y,h,r,l,q=B[b];Xi=int(X);Yi=int(Y)
        if Xi<2 or Yi<2 or Xi>=W-2 or Yi>=H+30: continue
        yb=min(H-1,Yi)
        if D[yb,Xi]>0 and D[yb,Xi]<r*.985: continue
        br=h*(.17 if l<.5 else .21);sh0=min(1.,Li[0,yb,Xi]*2.5);sh1=min(1.,Li[1,yb,Xi]*1.9);sh2=min(1.,Li[2,yb,Xi]*1.5);sh3=min(1.,Li[3,yb,Xi]*1.9);sh4=min(1.,Li[4,yb,Xi]*2.5)
        y0=int(Y-h)
        for yy in range(max(0,y0),min(H,Yi+1)):
            t=(yy+.5-(Y-h))/h
            if t<0 or t>1: continue
            za=.72+.28*math.sin(t*h*1.15+q*20);bb=max(.42,br*(t**.85)*za)
            for xx in range(int(X-bb),int(X+bb)+1):
                if xx<0 or xx>=W: continue
                if D[yy,xx]>0 and D[yy,xx]<r*.985: continue
                u=(xx+.5-X)/bb;de=1-abs(u)**4 if abs(u)<1 else .35
                de=min(1.,max(0.,de+.15))
                ns=math.sin(xx*12.9898+yy*78.233+q*9)*43758.5453;ns=ns-math.floor(ns)
                n=.62+.5*ns+.3*(q-.5);dk=(.55+.45*(1-t))
                for j in range(4):
                    C=LA[j] if l>.5 else FI[j];dj=de*(.62 if (j==3 and l>.5) else 1.)
                    sn=(j==3 and l<.5 and ns>.40) or (j==0 and l<.5 and ns>.96)
                    for ch in range(3):
                        v=C[ch]*n
                        if sn: v=v*.35+240*.65
                        Aa[j,yy,xx,ch]+=(v-Aa[j,yy,xx,ch])*dj
                Li[0,yy,xx]+=(sh0*max(0.,.55-.55*u)-Li[0,yy,xx])*de;Li[1,yy,xx]+=(sh1*max(.05,.62-.42*u)*dk-Li[1,yy,xx])*de;Li[2,yy,xx]+=(sh2*(.62-.1*u)*dk-Li[2,yy,xx])*de;Li[3,yy,xx]+=(sh3*max(.05,.62+.42*u)*dk-Li[3,yy,xx])*de;Li[4,yy,xx]+=(sh4*max(0.,.55+.55*u)-Li[4,yy,xx])*de
                ao[yy,xx]+=(.35+.45*(1-t)-ao[yy,xx])*de;D[yy,xx]=r if (D[yy,xx]<0 and de>.5) else D[yy,xx]
D=d.copy();baeume(B,Aa,Li,ao,D,FI,LA)

# ferne Kette hinter den Scharten einsetzen
g2=np.fromfile('w/g.bin',np.float32).reshape(H,W,8);l2=np.fromfile('w/l.bin',np.float32).reshape(NLI,H,W);m2=(D<0)&(g2[...,3]>0);z2=g2[...,2]/float(sys.argv[2]);s2=np.sqrt(np.maximum(0,1-g2[...,6]**2))/np.maximum(g2[...,6],.05);v2=fb(T,(g2[...,0]/60).astype(np.float32),(g2[...,1]/60).astype(np.float32),4)
for i,j in enumerate(KL):
    gr=.92*c(KL[j][0]);b2=mi(gr*np.ones((H,W,3),np.float32),c('#9c9a96'),np.maximum(w(.5,.8,s2+(v2-.48)),w(1500,1800,z2)*.8));grenz={'winter':1000,'fruehling':1900,'sommer':2750,'herbst':2300}[j];b2=mi(b2,c('#f4f7fb'),w(grenz-150,grenz+150,z2+500*(v2-.5))*(1-w(.9,1.6,s2)*(.75 if j!='winter' else .62*w(.44,.56,fb(T,(g2[...,0]/130).astype(np.float32),(z2/26).astype(np.float32),4)+.02*np.clip(s2-2,-2,3)))));Aa[i][m2]=b2[m2]
for i in range(NLI): Li[i][m2]=l2[i][m2]
ao[m2]=g2[...,7][m2];D[m2]=21000
def klein(a,W2,H2):
    a=np.asarray(a,np.float32);return cv2.resize(a,(W2,H2),interpolation=cv2.INTER_AREA)
import cv2,os
W2=2600;H2=round(H*W2/W);da=(D>0).astype(np.float32);A2=klein(da,W2,H2);oben=max(0,int(np.argmax(A2.max(1)>.02))-3);teil=A2[...,None].clip(.02)
# Farbe und Licht über den Grat hinaus fortsetzen, sonst bekommt er beim Verkleinern einen dunklen Rand
OB=np.argmax(A2>.7,0)+1;RY=np.maximum(np.arange(H2)[:,None],OB[None,:]).clip(0,H2-1);RX=np.arange(W2)[None,:];uebern=lambda a:a[RY,RX]
ziel=sys.argv[1];os.makedirs(ziel,exist_ok=True)
def webp(n,a,q,**k): im=Image.fromarray(np.uint8(np.clip(a+.5,0,255)));im.save(f'{ziel}/{n}.webp',quality=q,method=6,**k);return os.path.getsize(f'{ziel}/{n}.webp')//1024
def raus(tag,x0,x1,W3,q):
    f=W3/(x1-x0);H3=round((H2-oben)*f);g=[]
    def z(a):
        a=a[oben:,x0:x1];return a if f==1 else cv2.resize(a,(W3,H3),interpolation=cv2.INTER_AREA)
    for i,j in enumerate(KL): r=uebern(klein(Aa[i].astype(np.float32)*da[...,None],W2,H2)/teil);g.append((j,webp(f'berge-{j}{tag}',np.dstack([z(r),z(A2)*255]),q,alpha_quality=90)))
    for i in range(NLI): g.append((i,webp(f'licht-{i}{tag}',z(uebern(klein(np.sqrt(np.clip(Li[i],0,1))*da,W2,H2)/teil[...,0]))*255,q)))
    g.append(('ao',webp('ao'+tag,z(uebern(klein(ao*da,W2,H2)/teil[...,0]))*255,q)));t=1-np.exp(-np.maximum(0,D-900)/24000);t=np.where(D<0,.2,t)
    a=z(klein(t,W2,H2))*255*2.5;g.append(('dunst',webp('dunst'+tag,cv2.resize(a,(a.shape[1]//4,a.shape[0]//4),interpolation=cv2.INTER_AREA),80)));print(tag,W3,H3,g)
print('oben',oben,'von',H2)
raus('',0,2600,2600,80);raus('-k',440,2120,1000,78)
r=A2[oben:];print('Kamm',[int(np.argmax(r[:,x]>.5)) for x in range(0,2600,40)])
