import cv2,os,sys,numpy as np
os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import OpenEXR
def lies(p):
    with OpenEXR.File(p) as f:
        c=f.channels();k=[n for n in c if 'RGBA' in n or n in('RGB',)]
        if k: return np.asarray(c[k[0]].pixels,np.float32)
        return np.stack([c[n].pixels for n in 'RGBA'],-1).astype(np.float32)
if __name__=='__main__':
    d,j,l,ziel=sys.argv[1:5];F=lies(f'{d}/farbe-{j}.exr');A=lies(f'{d}/ao.exr');L=lies(f'{d}/licht-{l}.exr');k=.8 if j=='winter' else .45
    a=F[...,3:4];f=F[...,:3]/a.clip(.02);ao=A[...,:1]/a.clip(.02)/k;li=L[...,:1]/a.clip(.02)/k
    c=f*(ao*np.array([.30,.40,.56])+li*np.array([3.3,3.2,2.95]));c=(1.05*(1-np.exp(-c*1.25))**(1/2.2)).clip(0,1);o=c*a+np.array([.62,.76,.9])*(1-a);cv2.imwrite(ziel,np.uint8(o[...,::-1]*255))
