import numpy as np,subprocess,math,sys
from blick import xy
W=int(sys.argv[1]) if len(sys.argv)>1 else 2600;LAT,LON,AZ,CZ,EX,R0=47.5345,12.3155,2,1430,1.15,1100;FOV=90;U,Ob=-.085,.56
if len(sys.argv)>2: LAT,LON,AZ,CZ,EX=map(float,sys.argv[2:7])
q=np.load('fein_meta.npz');M=float(q['M']);NY,NX=q['N'];x,y=xy(LAT,LON,6.447386911630108,int(q['X0']),int(q['Y0']));k=W/math.radians(FOV);H=round((Ob-U)*k);a=math.radians(AZ)
R=(math.cos(a),math.sin(a));V=(-math.sin(a),math.cos(a))  # rechts, zum Betrachter (y zeigt nach Süden)
def L(r,v,el): n=math.hypot(r,v);e=math.radians(el);r,v=r/n*math.cos(e),v/n*math.cos(e);return (R[0]*r+V[0]*v,R[1]*r+V[1]*v,math.sin(e))
LI=[L(-1,.28,9),L(-.9,.6,30),L(-.15,.9,56),L(.9,.6,30),L(1,.28,9)]
subprocess.run(['./strahl','staffel.f32',*map(str,(NX,NY,M,x,y,CZ*EX,a,math.radians(FOV),U,Ob-U,W,H,EX,R0,len(LI),*[c for l in LI for c in l]))],check=True)
np.savez('pano',W=W,H=H,EX=EX,n=len(LI),k=k,cam=(x,y,CZ),M=M,az=a)
print(W,H)
