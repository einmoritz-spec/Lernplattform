import sys,math,urllib.request,io,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
name,lat,lon,r=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4]); z=14;n=2**z
X=int((lon+180)/360*n);Y=int((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n)
def g(t):
    x,y=t;u=f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";a=np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(u,timeout=60).read())).convert('RGB')).astype(np.float64);return t,a[...,0]*256+a[...,1]+a[...,2]/256-32768
T=[(X+i,Y+j) for i in range(-r,r+1) for j in range(-r,r+1)];s=(2*r+1)*256;D=np.zeros((s,s),np.float32)
with ThreadPoolExecutor(8) as p:
    for (x,y),a in p.map(g,T): D[(y-Y+r)*256:(y-Y+r+1)*256,(x-X+r)*256:(x-X+r+1)*256]=a
mpp=156543.03392*math.cos(math.radians(lat))/n
np.savez(name,D=D,mpp=mpp,X0=X-r,Y0=Y-r);print(name,D.shape,mpp,D.min(),D.max())
gy,gx=np.gradient(D,mpp);l=(1+ (gx*.7+gy*.7))/np.sqrt(1+gx**2+gy**2);Image.fromarray(np.uint8(np.clip(l*120,0,255))).save(name+'.png')
