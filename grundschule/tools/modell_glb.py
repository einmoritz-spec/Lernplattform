"""Kleiner Leser für GLB-Dateien: G(pfad).netze() → [(Namen, Netz, Matrix)], .form(Netz, Matrix) → Punkte, Dreiecke. Für tools/modell_*.py"""
import json,struct,numpy as np,collections,os
C={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'};ZAHL={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
class G:
    def __init__(s,p):
        s.f=open(p,'rb');s.f.read(12);l,_=struct.unpack('<II',s.f.read(8));s.j=json.loads(s.f.read(l));l,_=struct.unpack('<II',s.f.read(8));s.o=s.f.tell()
    def acc(s,i):
        a=s.j['accessors'][i];b=s.j['bufferViews'][a['bufferView']];n=ZAHL[a['type']];d=np.dtype(C[a['componentType']]);st=b.get('byteStride',0)
        s.f.seek(s.o+b.get('byteOffset',0)+a.get('byteOffset',0))
        if st and st!=n*d.itemsize:
            r=np.frombuffer(s.f.read(st*(a['count']-1)+n*d.itemsize),'u1');ix=np.arange(a['count'])[:,None]*st+np.arange(n*d.itemsize);return r[ix].copy().view(d).reshape(-1,n)
        return np.frombuffer(s.f.read(a['count']*n*d.itemsize),d).reshape(-1,n)
    def netze(s):
        J=s.j;out=[]
        def m(n):
            if 'matrix' in n:return np.array(n['matrix'],float).reshape(4,4).T
            M=np.eye(4);x,y,z,w=n.get('rotation',[0,0,0,1]);R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
            M[:3,:3]=R*np.array(n.get('scale',[1,1,1]));M[:3,3]=n.get('translation',[0,0,0]);return M
        def g(i,M,w):
            n=J['nodes'][i];M=M@m(n);w=w+[n.get('name','')]
            if 'mesh' in n: out.append((w,n['mesh'],M))
            for k in n.get('children',[]):g(k,M,w)
        for r in J['scenes'][0]['nodes']:g(r,np.eye(4),[])
        return out
    def form(s,me,M):
        V=[];F=[];b=0
        for p in s.j['meshes'][me]['primitives']:
            v=s.acc(p['attributes']['POSITION']).astype(float);f=s.acc(p['indices']).reshape(-1,3).astype(int) if 'indices' in p else np.arange(len(v)).reshape(-1,3)
            V.append(v@M[:3,:3].T+M[:3,3]);F.append(f+b);b+=len(v)
        return np.vstack(V),np.vstack(F)
