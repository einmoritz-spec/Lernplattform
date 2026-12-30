# ferne Kette dahinter: Dachstein und Gosaukamm, nur als Dunstschicht
import numpy as np,subprocess,math,sys
from blick import xy
z=np.load('gosau.npz');D=z['D'];m=float(z['mpp']);D.astype(np.float32).tofile('weit.f32');W=int(sys.argv[6]) if len(sys.argv)>6 else 2600;k=W/math.radians(90);U,Ob=-.085,.56;H=round((Ob-U)*k)
la,lo,az,cz,ex=map(float,sys.argv[1:6]);x,y=xy(la,lo,m,int(z['X0']),int(z['Y0']));a=math.radians(az);R=(math.cos(a),math.sin(a));V=(-math.sin(a),math.cos(a))
def L(r,v,el): n=math.hypot(r,v);e=math.radians(el);return (R[0]*r/n*math.cos(e)+V[0]*v/n*math.cos(e),R[1]*r/n*math.cos(e)+V[1]*v/n*math.cos(e),math.sin(e))
LI=[L(-1,.28,9),L(-.9,.6,30),L(-.15,.9,56),L(.9,.6,30),L(1,.28,9)]
import os;os.makedirs('w',exist_ok=True)
subprocess.run(['../strahl','../weit.f32',*map(str,(D.shape[1],D.shape[0],m,x,y,cz*ex,a,math.radians(90),U,Ob-U,W,H,ex,1500,5,*[c for l in LI for c in l]))],check=True,cwd='w')
g=np.fromfile('w/g.bin',np.float32).reshape(H,W,8);d=g[...,3];print('Kamm tan',[round(Ob-(np.argmax(d[:,c]>0)+.5)/k,3) for c in range(0,2600,130)])
