import numpy as np,subprocess,sys,math
from PIL import Image,ImageDraw
def lade(n):
    z=np.load(n+'.npz');z['D'].tofile(n+'.f32');return z['D'],float(z['mpp']),int(z['X0']),int(z['Y0'])
def xy(lat,lon,mpp,X0,Y0):
    n=2**14;return ((lon+180)/360*n-X0)*256*mpp,((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n-Y0)*256*mpp
def bild(n,lat,lon,ueber,az,fov,W=1100,H=420,unten=-.12,oben=.42,ex=1.0,hoehe=None,R0=60):
    D,m,X0,Y0=lade(n);x,y=xy(lat,lon,m,X0,Y0);z=(hoehe or D[int(y/m),int(x/m)]+ueber)*ex
    subprocess.run(['./r',n+'.f32',str(D.shape[0]),str(m),str(x),str(y),str(z),str(math.radians(az)),str(math.radians(fov)),str(unten),str(oben-unten),str(W),str(H),str(ex),str(R0),'o.bin'],check=True)
    o=np.fromfile('o.bin',np.float32).reshape(H,W,4);gy,gx=np.gradient(D*ex,m);i=np.clip((o[...,0]/m).astype(int),0,D.shape[1]-1);j=np.clip((o[...,1]/m).astype(int),0,D.shape[0]-1)
    nx,ny=-gx[j,i],-gy[j,i];l=1/np.sqrt(1+nx**2+ny**2);a=math.radians(az);s=np.array([-.75*math.cos(a)-.35*math.sin(a),-.75*math.sin(a)+.35*math.cos(a),.55]);s/=np.linalg.norm(s)
    c=np.clip((nx*s[0]+ny*s[1]+s[2])*l,0,1);z=o[...,2]/ex;fels=(l<.72)|(z>1900);g=np.where(fels[...,None],[200,196,188],[110,140,90])*(.25+.85*c[...,None]);t=1-np.exp(-o[...,3:4]/14000);g=g*(1-t)+np.array([190,208,226])*t;g=np.where(o[...,3:4]<0,[170,200,230],g);return Image.fromarray(np.uint8(np.clip(g,0,255)))
