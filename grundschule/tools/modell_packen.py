"""Format der zerlegbaren 3D-Modelle (gelesen von modelle/zerleg/zerleg.js, Funktion lese).
gzip( Länge des Kopfs uint32 · Kopf JSON [{n Name, v Punkte, f Dreiecke, lo Ecke in mm, s Ausdehnung in mm}] · je Teil die Zahlen ).
Je Teil: 16-Bit-Werte (Lage x, y, z auf 4095 Stufen, dann Dreiecke), erst alle niedrigen, dann alle hohen Bytes, danach 8-Bit-Werte (Normale x, y, z, Offenheit, mit c auch Farbe r, g, b).
Lage, Normale und Offenheit als Unterschied zum vorigen Punkt (Zickzack), Dreiecke als Abstand zum höchsten bisherigen Punkt."""
import json,gzip,struct,numpy as np
import trimesh,fast_simplification as fs
from scipy.spatial import cKDTree
def klein(a):
    n,(v,f,nr,ao),ziel=a
    if len(f)>ziel*1.08:
        for agg in(5,7,9,10):
            p,q=fs.simplify(v.astype('f4'),f.astype('i4'),target_count=ziel,agg=agg,lossless=False)
            if len(q)<ziel*1.25:break
        m=trimesh.Trimesh(p,q,process=True)
    else:m=trimesh.Trimesh(v,f,process=True)
    m.update_faces(m.nondegenerate_faces());m.remove_unreferenced_vertices()
    d,i=cKDTree(v).query(m.vertices,k=4);w=1/(d+.3);ao=(ao[i]*w).sum(1)/w.sum(1)
    return n,np.array(m.vertices),np.array(m.faces),np.array(m.vertex_normals),ao
def zz(x):x=x.astype('i4');return ((x<<1)^(x>>31))
def packe(teile,pfad):
    kopf=[];daten=b''
    for n,v,f,nr,ao,*c in teile:
        # Punkte in der Reihenfolge ihrer ersten Verwendung
        o=np.lexsort((v[f].mean(1)[:,0],np.round(v[f].mean(1)[:,2]/4)));f=f[o]
        u,erst=np.unique(f.ravel(),return_index=True);r=u[np.argsort(erst)];neu=np.full(len(v),-1);neu[r]=np.arange(len(r));f=neu[f];v=v[r];nr=nr[r];ao=ao[r];c=[np.round(np.clip(c[0][r],0,1)*127).astype('i4')] if c else []
        lo=v.min(0);sp=max((v.max(0)-lo).max(),1e-6);q=np.round((v-lo)/sp*4095).astype('i4')
        dq=np.diff(q,axis=0,prepend=np.zeros((1,3),'i4'));nq=np.clip(np.round(nr*63),-63,63).astype('i4');dn=np.diff(nq,axis=0,prepend=np.zeros((1,3),'i4'))
        aq=np.round(ao*63).astype('i4');da=np.diff(aq,prepend=0)
        fl=f.ravel();hoch=np.maximum.accumulate(np.r_[-1,fl])[:-1]+1;di=hoch-fl
        assert di.min()>=0 and len(v)<65536 and di.max()<65536
        a16=np.r_[zz(dq).T.ravel(),di].astype('<u2');a8=np.r_[zz(dn).T.ravel(),zz(da),*[zz(np.diff(x,axis=0,prepend=np.zeros((1,3),'i4'))).T.ravel() for x in c]].astype('u1')
        # hohe und niedrige Bytes getrennt, das packt besser
        b=a16.view('u1').reshape(-1,2);kopf.append({'n':n,'v':len(v),'f':len(f),'lo':[round(float(x),2) for x in lo],'s':round(float(sp),3),**({'c':1} if c else {})});daten+=b[:,0].tobytes()+b[:,1].tobytes()+a8.tobytes()
    k=json.dumps(kopf,separators=(',',':')).encode();open(pfad,'wb').write(gzip.compress(struct.pack('<I',len(k))+k+daten,9))
