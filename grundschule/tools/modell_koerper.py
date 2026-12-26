"""Baut grundschule/modelle/koerper/{organe,skelett}.bin aus zwei freien Quellen (Herkunft und Rechte: modelle/koerper/QUELLEN.md).
Vorher laden, außerhalb des Repos, in einen Ordner QUELLE:
  united-male.glb          Human Reference Atlas, https://humanatlas.io/3d-reference-library (242 MB)
  isa_element_parts.txt    BodyParts3D 4.0, https://dbarchive.biosciencedbc.jp/en/bodyparts3d/
  o/*.obj                  ausgepackt aus isa_BP3D_4.0_obj_99.zip, gleiche Adresse
Aufruf: pip install numpy scipy trimesh embreex fast_simplification, dann python3 -I tools/modell_koerper.py QUELLE ZIEL
Achsen: mm, x nach links aus Sicht der Person, y nach hinten, z nach oben. Dauert etwa eine Minute."""
import os, sys
QUELLE, ZIEL = sys.argv[1:3]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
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
def bpnamen():
    P=collections.defaultdict(set)
    for z in open(QUELLE+'/isa_element_parts.txt').read().split('\n')[1:]:
        t=z.split('\t')
        if len(t)>2:P[t[1]].add(t[2])
    return P
def obj(q):
    v=[];f=[]
    for z in open(f'{QUELLE}/o/{q}.obj'):
        if z.startswith('v '):v.append([float(a) for a in z.split()[1:4]])
        elif z.startswith('f '):
            a=[int(x.split('/')[0])-1 for x in z.split()[1:]];f+= [[a[0],a[i],a[i+1]] for i in range(1,len(a)-1)]
    return np.array(v),np.array(f)

# ---------- Human Reference Atlas über die 24 Wirbel in das Skelett von BodyParts3D einpassen ----------
import re
g=G(QUELLE+'/united-male.glb');N=g.netze();P=bpnamen()
lab=[('cervical_vertebra_%d'%i,None) for i in range(1,8)]+[('thoracic_vertebra_%d'%i,None) for i in range(1,13)]+[('lumbar_vertebra_%d'%i,None) for i in range(1,6)]
bp='FJ3176 FJ3177 FJ3161 FJ3164 FJ3167 FJ3170 FJ3172 FJ3158 FJ3160 FJ3163 FJ3166 FJ3169 FJ3171 FJ3173 FJ3174 FJ3175 FJ3154 FJ3155 FJ3156 FJ3157 FJ3159 FJ3162 FJ3165 FJ3168'.split()
A=np.array([[1000,0,0],[0,0,-1000],[0,1000,0]])
def hr(rx,no=None):
    V=[];F=[];b=0
    for w,me,M in N:
        q='/'.join(w)
        if re.search(rx,q) and not(no and re.search(no,q)):
            v,f=g.form(me,M);V.append(v@A.T);F.append(f+b);b+=len(v)
    return np.vstack(V),np.vstack(F)
def vorn(v): # Wirbelkoerper: vorderste Mitte
    return np.array([(v[:,0].min()+v[:,0].max())/2,np.percentile(v[:,1],1),np.median(v[v[:,1]<np.percentile(v[:,1],25),2])])
H=np.array([vorn(hr(n+'$')[0]) for n,_ in lab]);B=np.array([vorn(obj(q)[0]) for q in bp])
o=np.argsort(H[:,2]);zs=H[o,2];zt=B[o,2]
# unten bis Becken verlaengern
S=.95
def warp(v):
    z=v[:,2];lo=z<zs[0];zz=np.interp(z,zs,zt);zz=np.where(lo,zt[0]+(z-zs[0])*S,zz);zz=np.where(z>zs[-1],zt[-1]+(z-zs[-1])*S,zz)
    k=np.linspace(zs[0],zs[-1],60);sm=lambda a:np.convolve(np.pad(np.interp(k,zs,a),6,'edge'),np.ones(13)/13,'valid')
    hx,hy,bx,by=[np.interp(z,k,sm(a[o])) for a in(H[:,0],H[:,1],B[:,0],B[:,1])]
    return np.c_[(v[:,0]-hx)*S*SX+bx,(v[:,1]-hy)*S*SY+by,zz]
SX,SY=.95,1.

# ---------- Verdecktes entfernen, vereinfachen, Schatten je Punkt ----------
import trimesh,fast_simplification as fs
rng=np.random.default_rng(1)
def ri(n):
    i=np.arange(n)+.5;p=np.arccos(1-2*i/n);t=np.pi*(1+5**.5)*i;return np.c_[np.cos(t)*np.sin(p),np.sin(t)*np.sin(p),np.cos(p)]
D=ri(96)
def frei(m,pt,nr,mx):
    """Anteil offener Strahlen in der Halbkugel, kosinusgewichtet"""
    o=np.zeros(len(pt));g=np.zeros(len(pt));R=trimesh.ray.ray_pyembree.RayMeshIntersector(m) if hasattr(trimesh.ray,'ray_pyembree') else m.ray
    for d in D:
        c=nr@d;k=np.where(c>.05)[0]
        if not len(k):continue
        h=R.intersects_first(pt[k]+nr[k]*.25,np.repeat(d[None],len(k),0)) if mx is None else None
        if mx is None: ok=h<0
        else:
            loc,ir,_=R.intersects_location(pt[k]+nr[k]*.25,np.repeat(d[None],len(k),0),multiple_hits=False);ok=np.ones(len(k),bool)
            dist=np.linalg.norm(loc-(pt[k]+nr[k]*.25)[ir],axis=1);ok[ir[dist<mx]]=False
        o[k]+=c[k]*ok;g[k]+=c[k]
    return o/np.maximum(g,1e-6)
def teil(v,f,ziel,cull=True,glatt=0,mx=60):
    m=trimesh.Trimesh(v,f,process=True);m.merge_vertices(digits_vertex=2);m.update_faces(m.nondegenerate_faces())
    if cull:
        c=m.triangles_center;n=m.face_normals;a=np.maximum(frei(m,c,n,None),frei(m,c,-n,None));m.update_faces(a>.004);m.remove_unreferenced_vertices()
    if glatt: trimesh.smoothing.filter_taubin(m,iterations=glatt)
    if len(m.faces)>ziel:
        p,q=fs.simplify(m.vertices.astype('f4'),m.faces.astype('i4'),target_count=ziel,agg=4);k=trimesh.Trimesh(p,q,process=True)
    else:k=m
    k.update_faces(k.nondegenerate_faces());k.remove_unreferenced_vertices()
    n=k.vertex_normals;a=frei(m,k.vertices+n*.3,n,mx)
    return np.array(k.vertices),np.array(k.faces),np.array(n),a
def bpv(ids):
    V=[];F=[];b=0
    for q in sorted(ids):
        v,f=obj(q);V.append(v);F.append(f+b);b+=len(v)
    return np.vstack(V),np.vstack(F)
def h(rx,no=None):
    v,f=hr(rx,no);return warp(v)-[4,0,0],f
def nm(rx,no=None): return sorted({q for n,s in P.items() if re.search(rx,n) and not(no and re.search(no,n)) for q in s})
if __name__=='__main__':
    T={}
    O={'lunge_l':(h('lungs_L/','hilum'),9000),'lunge_r':(h('lungs_R/','hilum'),9000),'herz':(h('cardiac_chamber/'),11000),'leber':(h('liver_capsule'),6000),
       'galle':(h('_gallbladder$'),1200),'duenndarm':(h('small_intestine/','papilla|sphincter|ampulla'),16000),
       'dickdarm':(h('colon/','valve'),13000),'luftroehre':(h('larynx/laryngeal_cart|_trachea$|carina$|main_bronchi|lobar_bronch','spiral'),11000),'niere_l':(h('kidney_capsule_L'),3000),'niere_r':(h('kidney_capsule_R'),3000),
       'blase':(h('VH_M_urinary_bladder/',None),2500),'magen':(bpv(P['stomach']),4000),'speiseroehre':(bpv(P['esophagus']),2500),'gehirn':(bpv(set().union(*[P[k] for k in('segment of brain','cerebellum','pons','midbrain','medulla oblongata','thalamus','corpus callosum')])),14000)}
    for n,((v,f),z) in O.items():
        T[n]=teil(v,f,z,glatt=6 if n in('magen','speiseroehre','blase') else 0)
    kiefer=nm(r'^mandible$');za=nm(r'\btooth$')
    un=[q for q in za if obj(q)[0][:,2].mean()<1469];ob=[q for q in za if q not in un]
    B={'schaedel':(nm(r'^(frontal|occipital|sphenoid) bone$|^(left|right) (parietal|temporal|zygomatic|nasal|lacrimal|palatine) bone$|^(left|right) maxilla$|^ethmoid$|^vomer$|inferior nasal concha$'),20000),
      'zaehne_o':(ob,4200),'zaehne_u':(un,4200),'unterkiefer':(kiefer,3500),'wirbel':(nm(r'vertebra$|^atlas$|^axis$|intervertebral disk$|^intervertebral disk'),26000),
      'rippen':(nm(r'\brib$|costal cartilage$|sternum|manubrium|xiphoid','arter|vein|muscle'),24000),'becken':(nm(r'hip bone$|^sacrum$|^coccyx$|coccygeal vertebra$'),8000)}
    for a,e in(('l','left'),('r','right')):
        B.update({'schluessel_'+a:(nm(f'^{e} clavicle$'),900),'schulter_'+a:(nm(f'^{e} scapula$'),3000),'oberarm_'+a:(nm(f'^{e} humerus$'),2200),'elle_'+a:(nm(f'^{e} ulna$'),900),'speiche_'+a:(nm(f'^{e} radius$'),800),
          'oberschenkel_'+a:(nm(f'^{e} femur$'),2600),'knie_'+a:(nm(f'^{e} patella$'),320),'schien_'+a:(nm(f'^{e} tibia$'),1700),'waden_'+a:(nm(f'^{e} fibula$'),900)})
    al=sorted(P['bone organ'])
    for a,x in(('l',1),('r',-1)):
        hand=[];fuss=[]
        for q in al:
            v=obj(q)[0];c=v.mean(0);
            if c[0]*x>0 and np.ptp(v,0).max()<80:
                if c[2]<20:fuss.append(q)
                elif abs(c[0])>200 and c[2]<830:hand.append(q)
        B['hand_'+a]=(hand,5200);B['fuss_'+a]=(fuss,5600)
    K={}
    for n,(ids,z) in B.items():
        if not ids:sys.exit('leer: '+n)
        v,f=bpv(ids);K[n]=teil(v,f,z)
    Z={'herz':9000,'duenndarm':13000,'dickdarm':10000,'gehirn':17000,'luftroehre':8000,'leber':6000,'schaedel':16000,'zaehne_u':3600,'zaehne_o':2600,'wirbel':26000,'rippen':20000,'becken':7000,'schulter_l':2600,'schulter_r':2600,'hand_l':5000,'hand_r':5000,'fuss_l':5600,'fuss_r':5600}
    from modell_packen import klein,packe
    for name,teile in(('organe',T),('skelett',K)):packe([klein((n,t,Z.get(n,99999))) for n,t in teile.items()],f'{ZIEL}/{name}.bin')
