# Matte vor den Bergen als räumliches Modell (Blender/Cycles). Aufruf: python matte.py breit|handy gruen|schnee ziel spp [teile]
import bpy,bmesh,math,sys,os,numpy as np
from mathutils import Vector,noise,Matrix,Euler
ART,KLEID,ZIEL,SPP=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]);TEILE=sys.argv[5].split(',') if len(sys.argv)>5 else ['farbe','licht','ao','maske'];SK=float(os.environ.get('SK','1'))
os.makedirs(ZIEL,exist_ok=True);rng=np.random.default_rng(12)
H_=ART=='handy'
# Kamera: f Brennweite in Bildpunkten, W×H Bild, HO Zeile des Horizonts, C Höhe der Augen
W,H,HO,F,C=(1000,800,300,700,3.6) if H_ else (2600,737,380,1300,2.7)
KANTE=11.5 if H_ else 34.
# ---------- Rauschen ----------
T=np.random.default_rng(5).random((256,256))
def r1(x,y):
    X=np.floor(x);Y=np.floor(y);a=x-X;b=y-Y;a=a*a*(3-2*a);b=b*b*(3-2*b);i=X.astype(int)&255;j=Y.astype(int)&255;i1=(i+1)&255;j1=(j+1)&255
    return (T[j,i]*(1-a)+T[j,i1]*a)*(1-b)+(T[j1,i]*(1-a)+T[j1,i1]*a)*b
def fbm(x,y,n=4):
    s=0;a=.5
    for _ in range(n): s=s+a*r1(x,y);x=x*2.03+17.1;y=y*2.03+9.2;a*=.5
    return s
w=lambda a,b,q:(lambda t:t*t*(3-2*t))(np.clip((q-a)/(b-a),0,1))
# ---------- Gelände ----------
SEE=dict(x=-1.6,y=7.4,rx=1.9,ry=1.25) if H_ else dict(x=-4.6,y=21.5,rx=5.6,ry=3.9)
SP=-.10   # Wasserspiegel
def seeform(x,y):
    a=np.arctan2(y-SEE['y'],x-SEE['x']);r=np.hypot((x-SEE['x'])/SEE['rx'],(y-SEE['y'])/SEE['ry']);return r/(1+.16*np.sin(a*2+1)+.10*np.sin(a*3+4)+.06*np.sin(a*7))
def hoehe(x,y):
    x=np.asarray(x,float);y=np.asarray(y,float);s=.42 if H_ else 1.;g=(fbm(x/7/s+3,y/7/s,4)-.47)*2.3*s+(np.abs(fbm(x/2.6/s+9,y/2.6/s,3)-.45)*-1.5+.12)*.55*s+(fbm(x/1.1+9,y/1.1,3)-.45)*.16
    for hx,hy,rx,ry,hh in HUEGEL: g=g+1.4*hh*np.exp(-(((x-hx)/rx)**2+((y-hy)/ry)**2)*1.0)
    u=x/y*(F/(W/2));  # -1 links .. 1 rechts im Bild
    g=g+(1.25*w(.35,1.05,-u)+1.05*w(.42,1.05,u))*(y/KANTE)**1.2*(.42 if H_ else 1.)
    q=seeform(x,y);g=g*w(.95,1.9,q)+(SP+.07)*(1-w(.95,1.9,q));g=np.where(q<1.12,g-(.30 if H_ else .55)*(1-w(.45,1.10,q))-.05*(1-w(.98,1.1,q)),g)
    k=KANTE*(1+.10*(fbm(x/9/s+40,x*0+2,3)-.47)*2);return g-np.maximum(0,y-k)**1.35*.45
# Kuppen und Mulden: [x, y, Halbmesser quer, längs, Höhe]
HUEGEL=[(-2.6,9.8,1.6,1.2,.55),(2.3,10.4,1.7,1.1,.50),(.3,10.9,1.0,.9,.30),(1.9,5.1,1.0,.6,.18),(-1.7,4.9,.8,.5,.16),(.2,8.9,.9,.7,.16)] if H_ else [(-17,27,6,4,1.5),(-8.5,31.5,4.5,3,1.15),(4.2,30.5,5,3.2,1.05),(12.5,27,5,4,1.0),(20,24,5,4,1.3),(-11.5,15.6,3.2,2.4,.75),(9.5,14.5,3.0,1.7,.55),(-3.2,12.0,2.6,1.3,.42),(3.4,18.8,2.6,1.8,.55),(6.,24.5,2.5,2.,.5),(-13,20.5,3,2.2,.7)]
# Felskopf rechts mit Absätzen
FELS=dict(x=1.95,y=8.6,h=1.55,b=1.25,t=1.0) if H_ else dict(x=11.2,y=19.5,h=3.5,b=3.3,t=2.3)
sz=bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
# ---------- Farben ----------
def farb(h): h=h.lstrip('#');return [((int(h[i:i+2],16)/255)**2.2) for i in (0,2,4)]+[1]
def stoff(name,farben,mass=1.,fein=8.,zufall=.0,koord='Object'):
    """Diffus, Farbe aus Rauschen zwischen mehreren Tönen; je Jahreszeit andere Töne, umschaltbar über farben[jahr]"""
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear();o=n.new('ShaderNodeOutputMaterial');d=n.new('ShaderNodeBsdfDiffuse');l.new(d.outputs[0],o.inputs[0])
    g=n.new('ShaderNodeNewGeometry');no=n.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=mass;no.inputs['Detail'].default_value=fein;l.new(g.outputs['Position'],no.inputs['Vector']);r=n.new('ShaderNodeValToRGB');r.name='Rampe';fac=no.outputs[0]
    if zufall:
        i=n.new('ShaderNodeObjectInfo');mx=n.new('ShaderNodeMath');mx.operation='MULTIPLY_ADD';mx.inputs[1].default_value=zufall;l.new(i.outputs['Random'],mx.inputs[0]);s=n.new('ShaderNodeMath');s.operation='SUBTRACT';l.new(fac,s.inputs[0]);s.inputs[1].default_value=zufall/2;l.new(s.outputs[0],mx.inputs[2]);fac=mx.outputs[0]
    l.new(fac,r.inputs[0]);l.new(r.outputs[0],d.inputs[0]);m['farben']=repr(farben);return m
ST=[]
def neu(*a,**k): m=stoff(*a,**k);ST.append(m);return m
def felsstoff(m):
    n=m.node_tree.nodes;l=m.node_tree.links;geo=[x for x in n if x.type=='NEW_GEOMETRY'][0].outputs['Position'];f=n['Rampe'].outputs[0]
    def rausch(sk,det=6,ver=0): 
        mp=n.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=sk;l.new(geo,mp.inputs[0]);t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=1;t.inputs['Detail'].default_value=det;t.inputs['Distortion'].default_value=ver;l.new(mp.outputs[0],t.inputs[0]);return t.outputs[0]
    def rampe(q,a,b,x=0.,y=1.): r=n.new('ShaderNodeMapRange');r.inputs[1].default_value=a;r.inputs[2].default_value=b;r.inputs[3].default_value=x;r.inputs[4].default_value=y;l.new(q,r.inputs[0]);return r.outputs[0]
    def misch(a,farbe,fak,art='MIX'): x=n.new('ShaderNodeMixRGB');x.blend_type=art;x.inputs[2].default_value=farb(farbe);l.new(a,x.inputs[1]);l.new(fak,x.inputs[0]);return x
    d=2.2 if H_ else 1.
    x=misch(f,'#cfc8b8',rampe(rausch((.9*d,.9*d,5.5*d),5,.6),.50,.66,0,.55))          # helle Bänke
    x=misch(x.outputs[0],'#5a564d',rampe(rausch((5*d,5*d,.45*d),4),.56,.72,0,.62))    # Streifen vom Regenwasser
    x=misch(x.outputs[0],'#a88f5c',rampe(rausch((1.6*d,1.6*d,1.6*d),3),.60,.74,0,.45)) # ockerfarbene Anwitterung
    x=misch(x.outputs[0],'#3d3e36',rampe(rausch((11*d,11*d,11*d),3,.4),.63,.68,0,.60)) # schwarze Flechten
    x=misch(x.outputs[0],'#e2dfd4',rampe(rausch((17*d,17*d,17*d),2,.3),.66,.70,0,.55)) # weiße Flechten
    x=misch(x.outputs[0],'#d2cfc6',rampe(f,0,1,1,1),'MULTIPLY');x.name='Aus';l.new(x.outputs[0],[y for y in n if y.type=='BSDF_DIFFUSE'][0].inputs[0])
def jahr(j):
    for m in ST:
        c=eval(m['farben']);c=c.get(j) or c.get('') or ['#7d6c4a','#9a875c','#b5a376'];e=m.node_tree.nodes['Rampe'].color_ramp
        while len(e.elements)>1: e.elements.remove(e.elements[-1])
        for i,f in enumerate(c):
            p=.30+.42*i/max(1,len(c)-1);x=e.elements[0] if i==0 else e.elements.new(p);x.position=p;x.color=farb(f)
ERDE=neu('erde',{'':['#5a5238','#6d6a3f','#7a7748'],'fruehling':['#6b6040','#7d7447','#8c8350'],'herbst':['#6b5a38','#81703f','#927d4a']},.9)
GRAS=neu('gras',{'sommer':['#4f6a34','#6d8743','#8d9a55','#a8a566'],'fruehling':['#75803f','#8f924e','#a89f62','#b9ab74'],'herbst':['#8a7440','#a48a4b','#b99a58','#c9ac6c']},.55,5,.55)
KRAUT=neu('kraut',{'sommer':['#3f5c33','#567541','#6f8850'],'fruehling':['#5a6b3a','#6f7c44','#868c50'],'herbst':['#7a4f36','#946a3e','#a2844a']},.8,4,.6)
KALK=neu('kalk',{'':['#46463f','#77736a','#938e83','#a59f92','#7d786b']},1.3,14)
felsstoff(KALK)
def schneerand(m):   # Schnee auf dem Fels: Menge je Ecke (Merkmal „schnee“), der Rand leicht ausgefranst
    n=m.node_tree.nodes;l=m.node_tree.links;alt=n['Aus'];alt.name='Fels';at=n.new('ShaderNodeAttribute');at.attribute_name='schnee';g=n.new('ShaderNodeNewGeometry');t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=9;t.inputs['Detail'].default_value=5;l.new(g.outputs['Position'],t.inputs[0])
    a=n.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';l.new(t.outputs[0],a.inputs[0]);a.inputs[1].default_value=.34;l.new(at.outputs['Fac'],a.inputs[2]);r=n.new('ShaderNodeMapRange');r.inputs[1].default_value=.40;r.inputs[2].default_value=.56;l.new(a.outputs[0],r.inputs[0])
    x=n.new('ShaderNodeMixRGB');x.name='Aus';x.inputs[2].default_value=farb('#f3f7fb');l.new(alt.outputs[0],x.inputs[1]);l.new(r.outputs[0],x.inputs[0]);l.new(x.outputs[0],[y for y in n if y.type=='BSDF_DIFFUSE'][0].inputs[0])
if KLEID=='schnee': schneerand(KALK)
SCHNEE=neu('schnee',{'':['#eef3f9','#f7f9fc']},.6,3)
KIES=neu('kies',{'':['#7d796f','#a39e92','#bfb9ab']},3.,8,.7)
# ---------- Netze ----------
def netz(name,v,f,m,glatt=True):
    me=bpy.data.meshes.new(name);me.from_pydata([tuple(p) for p in v],[],f);me.update();me.materials.append(m);o=bpy.data.objects.new(name,me);sz.collection.objects.link(o)
    if glatt: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def gitter(name,m,plus,nx,ny,maske=None):
    ys=np.geomspace(1.9 if H_ else 4.8,KANTE+(6 if H_ else 14),ny);us=np.linspace(-1.12,1.12,nx);U,Y=np.meshgrid(us,ys);X=U*Y*(W/2)/F;Z=hoehe(X,Y)+plus(X,Y);v=np.stack([X,Y,Z],-1).reshape(-1,3);me=bpy.data.meshes.new(name)
    a=np.arange((ny-1)*nx).reshape(ny-1,nx)[:,:-1].ravel();q=np.stack([a,a+1,a+1+nx,a+nx],-1)
    if maske is not None: k=maske(X,Y).ravel();q=q[(k[q]>0).any(1)]
    me.vertices.add(len(v));me.vertices.foreach_set('co',v.ravel());me.loops.add(q.size);me.loops.foreach_set('vertex_index',q.ravel());me.polygons.add(len(q));me.polygons.foreach_set('loop_start',np.arange(0,q.size,4));me.polygons.foreach_set('use_smooth',np.ones(len(q),bool));me.update(calc_edges=True);me.materials.append(m);o=bpy.data.objects.new(name,me);sz.collection.objects.link(o);return o
WINTER=KLEID=='schnee'
# Winter: Schnee deckt Buckel zu, Wehen und feine Windriffel
schnee=lambda X,Y:.30*(.5 if H_ else 1)+.10*fbm(X/3+70,Y/3,3)+.012*np.sin((X*.5+Y*1.3+2.5*fbm(X/2,Y/2,3))*9)*w(.45,.6,fbm(X/5+7,Y/5,2))
boden=gitter('boden',SCHNEE if WINTER else ERDE,schnee if WINTER else (lambda X,Y:0*X),1500 if H_ else 2200,700)
# Frühling: Altschnee in Mulden und im Schatten der Felsen, sichtbar nur in farbe-fruehling
FLECK=[(-3.2,8.6,.9,.45),(2.9,7.5,.8,.35),(.6,8.0,.55,.25),(-1.0,10.2,1.3,.5),(1.4,5.6,.5,.2),(3.6,10.2,1.2,.5)] if H_ else [(-13.,17.2,3.0,1.1),(-6.2,27.6,3.4,1.5),(2.6,25.8,2.6,1.1),(7.6,18.6,1.8,.8),(-1.6,15.6,1.5,.5),(13.8,15.6,2.4,.8),(-17.,22.5,2.6,1.2),(8.8,28.5,3.2,1.4),(18.5,21.5,2.6,1.1),(4.6,14.6,1.0,.35),(-9.4,12.6,1.2,.4)]
def altschnee(X,Y):
    m=0
    for fx,fy,a,b in FLECK: m=np.maximum(m,1.15-np.hypot((X-fx)/a,(Y-fy)/b)*(1+.7*(fbm(X*1.3/(.5 if H_ else 1)+fx,Y*1.3/(.5 if H_ else 1),3)-.47)*2))
    return m
if not WINTER: AS=gitter('altschnee',SCHNEE,lambda X,Y:(.20*np.sqrt(np.clip(altschnee(X,Y),0,1))-.02+.02*fbm(X*3,Y*3,2))*(.6 if H_ else 1),900 if H_ else 1400,600,lambda X,Y:altschnee(X,Y)>.02);AS.hide_render=True
# ---------- Fels: kantige Kalkblöcke. Halbräume schneiden den Block zu, dazu schräge Schichtfugen, Klüfte und Karren ----------
FALL=Vector((.24,-.10,1)).normalized()   # alle Schichten fallen gleich ein, wie in einem echten Hang
def block(bm,x,y,z,b,t,h,seed,fein,schichten,dreh):
    r=np.random.default_rng(seed*101+7);E=[]
    for v in [(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)]: n=Vector(v)+Vector(r.normal(0,.16,3));E.append((n.normalized(),r.uniform(.74,.9)))
    for _ in range(11): n=Vector(r.normal(0,1,3));n.z=abs(n.z)*.8;E.append((n.normalized(),r.uniform(.86,1.06)))
    S=Vector((seed*13.7,seed*7.1,seed*3.3));tmp=bmesh.new();bmesh.ops.create_icosphere(tmp,subdivisions=fein,radius=1);R=Matrix.Rotation(dreh,3,'Z');ix=[]
    for p in tmp.verts:
        c=p.co.normalized();d=(sorted(e/n.dot(c) for n,e in E if n.dot(c)>1e-3)+[1.6,1.8])[:2];d[0]=min(d[0],1.6);q=c*(d[0]-.035*max(0,1-(d[1]-d[0])/.10));g=Vector((q.x*b,q.y*t,q.z*h));g=R@g;W=Vector((x,y,z))+g;o=(R@Vector((c.x/b,c.y/t,c.z/h))).normalized()
        # Fugen: schmal und tief, ungleich weit auseinander
        s=W.dot(FALL)*schichten+1.3*noise.noise(W*.35+S)+.25*noise.noise(W*1.7);f=abs(s-round(s));bank=noise.noise(Vector((round(s-.0)*0+math.floor(s)*7.3,seed,1.)));tief=.045*max(0.,1-f/.085)+.050*bank
        # Klüfte quer dazu
        D,_=noise.voronoi(Vector((W.x*1.15,W.y*1.15,W.z*.22))+S);kl=.06*max(0.,1-(D[1]-D[0])/.10)
        # Karren: feine senkrechte Rinnen, oben rauer
        ka=.020*abs(noise.noise(Vector((W.x*7,W.y*7,W.z*1.1))+S))*2;ra=.050*noise.fractal(W*2.3+S,1.,2.1,5)+.012*noise.fractal(W*14+S,1.,2.,3)
        W+=o*min(1.2,(b+t+h)/2.4)*(ra-tief-kl-ka)*1.15;ix.append(bm.verts.new(W))
    tmp.verts.ensure_lookup_table()
    for fa in tmp.faces: bm.faces.new([ix[v.index] for v in fa.verts])
    tmp.free()
def fels(name,x,y,z,b,t,h,seed,stufen=5,feinheit=6,kopf=False):
    bm=bmesh.new();ra=np.random.default_rng(seed)
    if kopf:   # Felskopf: Blöcke in Stufen, links die Wand, nach rechts fällt er in Absätzen ab
        for i,(dx,dy,dz,bb,tt,hh) in enumerate([(-.30,.20,.34,.46,.62,.66),(-.52,-.20,.10,.40,.55,.42),(.10,.05,.16,.46,.66,.46),(.02,-.42,-.06,.44,.44,.30),(.52,.10,.02,.44,.60,.33),(.44,-.45,-.16,.42,.40,.22),(.90,-.05,-.12,.34,.50,.22),(-.86,-.10,-.12,.30,.44,.26),(-.42,-.62,-.20,.34,.32,.20),(-.34,.24,.66,.30,.40,.34)]):
            block(bm,x+dx*b,y+dy*t,z+dz*h,bb*b,tt*t,hh*h,seed*10+i,7 if i in(0,2,3) else 6,1.5 if not H_ else 2.9,ra.normal(0,.25))
    else: block(bm,x,y,z,b,t,h,seed,feinheit,1.9 if not H_ else 3.4,ra.normal(0,.5))
    me=bpy.data.meshes.new(name);bm.to_mesh(me);bm.free();me.materials.append(KALK);me.polygons.foreach_set('use_smooth',[False]*len(me.polygons))
    o=bpy.data.objects.new(name,me);sz.collection.objects.link(o)
    if WINTER:   # Schnee auf allem, was flach ist, als aufgesetzte Haube
        v=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',v);v=v.reshape(-1,3);nn=np.empty_like(v).ravel();me.vertices.foreach_get('normal',nn);nn=nn.reshape(-1,3);an=w(.30,.62,nn[:,2]+.16*(fbm(v[:,0]*2,v[:,1]*2+v[:,2],3)-.45))
        ed=np.empty(len(me.edges)*2,int);me.edges.foreach_get('vertices',ed);ed=ed.reshape(-1,2);gr=np.bincount(ed.ravel(),minlength=len(v)).clip(1)
        for _ in range(14 if len(v)>20000 else 7): su=np.bincount(ed[:,0],an[ed[:,1]],len(v))+np.bincount(ed[:,1],an[ed[:,0]],len(v));an=.35*an+.65*su/gr
        an=w(.42,.80,an);gl=v.copy()
        for _ in range(10): 
            for q in range(3): gl[:,q]=.3*gl[:,q]+.7*(np.bincount(ed[:,0],gl[ed[:,1],q],len(v))+np.bincount(ed[:,1],gl[ed[:,0],q],len(v)))/gr
        v+=(gl-v)*an[:,None]*.85
        v[:,2]+=an**.6*.24*min(1.,h);v[:,:2]+=nn[:,:2]*an[:,None]*.03;me.vertices.foreach_set('co',v.ravel());me.update()
        at=me.attributes.new('schnee','FLOAT','POINT');at.data.foreach_set('value',an.astype(np.float32));me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))   # weicher Rand im Stoff statt gezackter Dreiecke
    return o
bo=lambda x,y:float(hoehe(x,y))
STEINE=[];STEINOB=[];SKF=.45 if H_ else 1.
LISTE=[(FELS['x'],FELS['y'],FELS['b'],FELS['t'],FELS['h'],3,5,True)]
GR=[(-2.35,5.7,.42,6),(2.35,6.3,.36,6),(-3.7,9.7,.75,6),(.75,6.6,.20,5),(-.2,9.6,.30,4),(-2.6,8.6,.36,4),(3.9,9.9,.6,4)] if H_ else [(-10.2,14.6,1.05,9),(-15.5,25.,1.5,8),(-7.6,28.5,1.15,7),(14.8,17.2,1.25,9),(7.2,16.3,.70,8),(4.4,28.6,1.1,7),(-3.6,12.2,.50,7),(3.2,17.6,.62,6),(17.5,24.,1.8,6),(.8,24.5,.55,6),(-10.6,20.6,.7,6),(3.4,11.6,.34,5),(9.6,11.8,.42,6),(-.6,29.8,.7,4)]
gz=np.random.default_rng(21);sd=30
for x,y,g,n in GR:
    for k in range(n):
        q=g*(1 if k==0 else gz.uniform(.18,.62));a=gz.uniform(0,6.283);d=0 if k==0 else g*gz.uniform(.9,2.4);X=x+math.cos(a)*d*1.2;Y=y+math.sin(a)*d*.8;sd+=1
        if seeform(X,Y)<1.15 or ((X-FELS['x'])/(FELS['b']*1.05))**2+((Y-FELS['y'])/(FELS['t']*1.05))**2<1: continue
        LISTE.append((X,Y,q*gz.uniform(.9,1.3),q*gz.uniform(.7,1.),q*gz.uniform(.55,.95),sd,5,False))
for a,g in ([(.6,.16),(2.5,.13),(3.6,.2),(5.4,.12)] if H_ else [(.5,.42),(.75,.24),(2.7,.40),(3.5,.55),(3.8,.3),(5.0,.26),(5.9,.36)]): sd+=1;LISTE.append((SEE['x']+math.cos(a)*SEE['rx']*1.1,SEE['y']+math.sin(a)*SEE['ry']*1.1,g*1.3,g,g*.8,sd,5,False))
for i,(x,y,b,t,h,s,st,kopf) in enumerate(LISTE):
    o=fels(f'fels{i}',x,y,bo(x,y)+h*(.28 if not kopf else .20),b,t,h,s,st,7 if b>1.15*SKF and not H_ else 6 if b>.8*SKF else 5 if b>.3*SKF else 4,kopf);o.pass_index=i+1;STEINE.append((x,y,b,t));STEINOB.append(o)
def imfels(X,Y,plus=0.): 
    m=np.zeros(X.shape,bool)
    for x,y,b,t in STEINE: m|=((X-x)/(b*.98+plus))**2+((Y-y)/(t*.98+plus))**2<1
    return m
# ---------- Büschel ----------
def bueschel(name,m,n,l,breit,streu,neig,seed,blatt=False):
    r=np.random.default_rng(seed);v=[];f=[]
    for _ in range(n):
        a=r.uniform(0,6.283);d=streu*math.sqrt(r.random());p=np.array([math.cos(a)*d,math.sin(a)*d,-.05]);b=r.uniform(0,6.283) if blatt else a+r.normal()*.8;L=l*(.55+.6*r.random());k=neig*(.4+r.random());q=np.array([-math.sin(b),math.cos(b),0])*breit*(.7+.6*r.random());o=np.array([math.cos(b),math.sin(b),0]);i=len(v)
        s=4 if not blatt else 4
        for j in range(s+1):
            t=j/s;c=p+o*(L*k*t*t)+np.array([0,0,L*t*(1-.35*k*t)]);u=q*((1-t)**.6 if not blatt else math.sin(math.pi*min(1,.12+t*.88))**.7+.05);v+=[c-u,c+u]
        for j in range(s): f.append((i+2*j,i+2*j+1,i+2*j+3,i+2*j+2))
    o=netz(name,v,f,m,False);return o
def saeen(name,vorlage,X,Y,gr):
    """je Punkt ein kleines Viereck, Blender setzt die Vorlage darauf (Größe = Seitenlänge)"""
    n=len(X);Z=hoehe(X,Y);a=np.random.default_rng(len(name)+n).uniform(0,6.283,n);kx,ky=np.random.default_rng(n).normal(0,.10,(2,n));e1=np.stack([np.cos(a),np.sin(a),kx],1)*gr[:,None]/2;e2=np.stack([-np.sin(a),np.cos(a),ky],1)*gr[:,None]/2;P=np.stack([X,Y,Z],1);v=np.stack([P-e1-e2,P+e1-e2,P+e1+e2,P-e1+e2],1).reshape(-1,3);me=bpy.data.meshes.new(name);me.vertices.add(4*n);me.vertices.foreach_set('co',v.ravel());me.loops.add(4*n);me.loops.foreach_set('vertex_index',np.arange(4*n));me.polygons.add(n);me.polygons.foreach_set('loop_start',np.arange(0,4*n,4));me.update(calc_edges=True)
    o=bpy.data.objects.new(name,me);sz.collection.objects.link(o);o.instance_type='FACES';o.use_instance_faces_scale=True;o.instance_faces_scale=1.;o.show_instancer_for_render=False;vorlage.parent=o
def punkte(n,yr=(2.7 if H_ else 8.,KANTE+(1.2 if H_ else 3)),pot=1.):
    y=yr[0]+(yr[1]-yr[0])*rng.random(n)**pot;x=(rng.random(n)*2-1)*1.1*y*(W/2)/F;return x,y
if not WINTER:
    f=.42 if H_ else 1.
    for i in range(5):    # Rasen: kurz und dicht, in Flecken höher
        X,Y=punkte(26000 if H_ else 62000,pot=.8);d=fbm(X/2.2/f+5,Y/2.2/f,4);q=seeform(X,Y);k=(q>1.03)&~imfels(X,Y)&(d+rng.random(len(X))*.35>.42);X,Y,d,q=X[k],Y[k],d[k],q[k];hoch=.055+.13*w(.42,.70,fbm(X/3.7/f+50,Y/3.7/f,3))+.10*w(1.35,1.05,q)
        saeen(f'rasen{i}',bueschel(f'b{i}',GRAS,26,1.,.022,.42,.55,i),X,Y,hoch*(.7+.7*rng.random(len(X)))*(1.25 if not H_ else 1))
    for i in range(3):    # Horste
        X,Y=punkte(900 if H_ else 5200,pot=.8);q=seeform(X,Y);k=(q>1.06)&~imfels(X,Y,-.1)&(fbm(X/4/f+80,Y/4/f,3)>.44);X,Y=X[k],Y[k];saeen(f'horst{i}',bueschel(f'h{i}',GRAS,60,1.,.014,.22,.8,20+i),X,Y,.20+.20*rng.random(len(X)))
    for i in range(2):    # niedriges Kraut, Polster
        X,Y=punkte(7000 if H_ else 24000,pot=.8);q=seeform(X,Y);k=(q>1.04)&~imfels(X,Y)&(fbm(X/2.6/f+20,Y/2.6/f,4)>.50);X,Y=X[k],Y[k];saeen(f'kraut{i}',bueschel(f'k{i}',KRAUT,22,.8,.12,.5,.9,40+i,True),X,Y,.05+.09*rng.random(len(X)))
    # Gras in den Fugen am Fuß der Felsen
    X=[];Y=[]
    for x,y,b,t in STEINE:
        n=int(260*(b+t)*(1.6 if H_ else 1));a=rng.uniform(0,6.283,n);r=.80+.32*rng.random(n);X.append(x+np.cos(a)*b*r);Y.append(y+np.sin(a)*t*r)
    X=np.concatenate(X);Y=np.concatenate(Y);k=seeform(X,Y)>1.03;X,Y=X[k],Y[k];saeen('fuss',bueschel('bf',GRAS,40,1.,.016,.3,.7,77),X,Y,.10+.16*rng.random(len(X)))
# ---------- Bäume und Latschen: echte Geometrie (gehoelz.py), Standorte in baeume.py ----------
import json,gehoelz
HIER=os.path.dirname(os.path.abspath(__file__));BF=json.load(open(HIER+'/baumfarben.json'));BST={k:neu(k,v,.6,3,.5) for k,v in BF.items()};BST['schnee']=SCHNEE
ST_={};exec(open(HIER+'/baeume.py').read().split('# --')[0],ST_);BC=gehoelz.baue(bpy,sz,BST,WINTER);BAUM=[];bz=np.random.default_rng(8)
for id_,x,y,hh,um in ST_['HANDY' if H_ else 'BREIT']:
    for _ in range(60):   # nie im Fels: so lange rücken, bis der Fuß frei steht
        if not imfels(np.array([x]),np.array([y]),.15*(.5 if H_ else 1))[0]: break
        x+=(.12 if x>0 else -.12)*(.5 if H_ else 1)
    la=id_.startswith('latsche');o=bpy.data.objects.new('baum',None);o.instance_type='COLLECTION';o.instance_collection=BC[id_];o.location=(x,y,bo(x,y)-.02*hh);o.rotation_euler=(bz.normal(0,.025),bz.normal(0,.025),bz.uniform(0,6.283));o.scale=(hh*(1.25 if la else 1),hh*(1.1 if la else 1),hh);sz.collection.objects.link(o);BAUM.append((id_,x,y,hh))
# Steinchen: Schutt am Fuß des Felskopfs, Kies am Ufer, verstreut
def kiesel(name,n,ort,g0,g1,seed):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=3,radius=.5)
    for p in bm.verts: c=p.co.copy();p.co=Vector((c.x,c.y*.8,c.z*.6))*(1+.5*noise.noise(c*2.2+Vector((seed,0,0))))
    me=bpy.data.meshes.new(name+'k');bm.to_mesh(me);bm.free();me.materials.append(KIES);o=bpy.data.objects.new(name+'k',me);sz.collection.objects.link(o);X,Y=ort(n);saeen(name,o,X,Y,g0+(g1-g0)*rng.random(len(X))**3)
def ufer(n): a=rng.uniform(0,6.283,n);r=rng.normal(1.05,.07,n);X=SEE['x']+np.cos(a)*SEE['rx']*r;Y=SEE['y']+np.sin(a)*SEE['ry']*r;k=fbm(X*1.3+3,Y*1.3,2)>.36;return X[k],Y[k]
def schutt(n): a=rng.uniform(3.3,6.9,n);r=.75+.9*rng.random(n)**1.6;return FELS['x']+np.cos(a)*FELS['b']*r,FELS['y']+np.sin(a)*FELS['t']*r
def wild(n): X,Y=punkte(n);k=(seeform(X,Y)>1.1)&(fbm(X/3+9,Y/3+30,3)>.52);return X[k],Y[k]
if not WINTER:
    g=.5 if H_ else 1.
    for i in range(3): kiesel(f'ufer{i}',500,ufer,.04*g,.34*g,i);kiesel(f'schutt{i}',420,schutt,.05*g,.50*g,i+5);kiesel(f'wild{i}',420,wild,.03*g,.28*g,i+9)
# ---------- Wasser: ausgespart, die Spiegelung zeichnet die App ----------
if not WINTER:
    a=np.linspace(0,6.283,97)[:-1];wv=[(SEE['x']+math.cos(t)*SEE['rx']*(1.25 if H_ else 1.17),SEE['y']+math.sin(t)*SEE['ry']*(1.25 if H_ else 1.13),SP) for t in a];wo=netz('wasser',wv,[tuple(range(96))],KALK,False);wo.is_holdout=True
if 'plan' in TEILE and not WINTER:   # Maße für die App in Bildpunkten: Kante der Matte, Felsen (x, Fuß, halbe Breite, Höhe), Sitzplätze, See
    import json
    pro=lambda x,y,z:(W/2+F*x/y,HO-F*(z-C)/y);xs=np.linspace(0,W,66);kt=[]
    for q in xs: yy=np.linspace(5 if H_ else 14,KANTE+9,400);xx=(q-W/2)/F*yy;kt.append(round(float(np.min(HO-F*(hoehe(xx,yy)-C)/yy))))
    fe=[];si=[]
    for o in STEINOB:
        v=np.empty(len(o.data.vertices)*3);o.data.vertices.foreach_get('co',v);v=v.reshape(-1,3);px,py=W/2+F*v[:,0]/v[:,1],HO-F*(v[:,2]-C)/v[:,1];x,y,b,t=STEINE[STEINOB.index(o)];fx,fy=pro(x,y-t*.6,bo(x,y));top=int(np.argmin(py));fe.append([round(px.min()),round(px.max()),round(py.min()),round(fy)])
        if o is STEINOB[0]:
            n=len(v);gr=np.floor((px-px.min())/ (px.max()-px.min()+1)*14).astype(int)
            for g in range(14):
                k=np.where(gr==g)[0]
                if len(k): m=k[np.argmin(py[k])];si.append([round(px[m]),round(py[m]),round(F/v[m,1],1)])
        elif (b>.45*SKF): si.append([round(px[top]),round(py[top]),round(F/v[top,1],1)])
    sx=[pro(SEE['x'],SEE['y'],SP),pro(SEE['x']-SEE['rx'],SEE['y'],SP),pro(SEE['x']+SEE['rx'],SEE['y'],SP),pro(SEE['x'],SEE['y']-SEE['ry'],SP),pro(SEE['x'],SEE['y']+SEE['ry'],SP)]
    ba=[]
    for id_,x,y,hh in BAUM: a_=pro(x,y,bo(x,y));b_=pro(x,y,bo(x,y)+hh);ba.append([id_,round(a_[0]),round(a_[1]),round(a_[1]-b_[1]),round(F/y,1)])
    json.dump(dict(baum=ba,W=W,H=H,HO=HO,F=F,C=C,kante=kt,fels=fe,sitz=si,see=[round(sx[0][0]),round((sx[3][1]+sx[4][1])/2),round((sx[2][0]-sx[1][0])/2),round((sx[3][1]-sx[4][1])/2)]),open(f'{ZIEL}/plan.json','w'));print('>> plan')
    if TEILE==['plan']: sys.exit()
# ---------- Kamera, Licht, Ausgabe ----------
cam=bpy.data.cameras.new('k');ko=bpy.data.objects.new('k',cam);sz.collection.objects.link(ko);sz.camera=ko;ko.location=(0,0,C);ko.rotation_euler=(math.pi/2,0,0);cam.sensor_width=36;cam.sensor_fit='HORIZONTAL';cam.lens=36*F/W;cam.shift_y=(HO-H/2)/W;cam.clip_end=300
r=sz.render;r.engine='CYCLES';r.resolution_x=round(W*SK);r.resolution_y=round(H*SK);r.film_transparent=True;c=sz.cycles;c.device='CPU';c.use_denoising=True;c.max_bounces=3;c.diffuse_bounces=3;c.use_adaptive_sampling=False;r.use_persistent_data=True;sz.view_settings.view_transform='Raw';sz.view_settings.look='None';r.image_settings.file_format='OPEN_EXR';r.image_settings.color_mode='RGBA';r.image_settings.color_depth='16'
vl=sz.view_layers[0]
welt=bpy.data.worlds.new('w');sz.world=welt;welt.use_nodes=True;bg=welt.node_tree.nodes.get('Background') or welt.node_tree.nodes.new('ShaderNodeBackground')
so=bpy.data.lights.new('s','SUN');s_=bpy.data.objects.new('s',so);sz.collection.objects.link(s_);so.angle=math.radians(1.2)
weiss=bpy.data.materials.new('weiss');weiss.use_nodes=True;n=weiss.node_tree.nodes;n.clear();a=n.new('ShaderNodeOutputMaterial');d=n.new('ShaderNodeBsdfDiffuse');d.inputs[0].default_value=(.45,.45,.45,1) if not WINTER else (.8,.8,.8,1);weiss.node_tree.links.new(d.outputs[0],a.inputs[0])
if not WINTER:
    wl_=weiss.node_tree.links;ge=n.new('ShaderNodeNewGeometry');no=n.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=9 if not H_ else 18;no.inputs['Detail'].default_value=9;no.inputs['Roughness'].default_value=.68;bu=n.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.55;bu.inputs['Distance'].default_value=.05 if not H_ else .025;wl_.new(ge.outputs['Position'],no.inputs[0]);wl_.new(no.outputs[0],bu.inputs['Height']);wl_.new(bu.outputs[0],d.inputs['Normal'])
import time
def mach(name,spp): 
    t=time.time();c.samples=spp;r.filepath=f'{ZIEL}/{name}.exr';bpy.ops.render.render(write_still=True);print('>>',name,round(time.time()-t,1),'s',flush=True)
def L(re,v,el): n=math.hypot(re,v);e=math.radians(el);return Vector((-re/n*math.cos(e),v/n*math.cos(e),-math.sin(e)))   # Strahlrichtung; v = zum Betrachter
LI=[L(-1,.28,9),L(-.9,.6,30),L(-.15,.9,56),L(.9,.6,30),L(1,.28,9)]
bg.inputs[1].default_value=0
if 'farbe' in TEILE:   # reine Farbe: selbstleuchtend
    for m in ST:
        t=m.node_tree;e=t.nodes.new('ShaderNodeEmission');e.name='E';t.links.new((t.nodes.get('Aus') or t.nodes['Rampe']).outputs[0],e.inputs[0])
    aus=lambda an:[m.node_tree.links.new(m.node_tree.nodes['E' if an else [x.name for x in m.node_tree.nodes if x.type=='BSDF_DIFFUSE'][0]].outputs[0],[x for x in m.node_tree.nodes if x.type=='OUTPUT_MATERIAL'][0].inputs[0]) for m in ST];so.energy=0;aus(True)
    for j in (['winter'] if WINTER else os.environ.get('JAHRE','fruehling,sommer,herbst').split(',')): (WINTER or setattr(AS,'hide_render',j!='fruehling'));jahr(j);mach(f'farbe-{j}',max(12,SPP//4));(WINTER or setattr(AS,'hide_render',True))
    aus(False)
if 'maske' in TEILE:   # Felsen allein, alles andere verdeckt nur
    for o in sz.objects:
        if o.type=='MESH' and o not in STEINOB: o.is_holdout=True   # Bäume (Sammlungen) bleiben sichtbar
    for v in list(bpy.data.objects):
        if v.type=='MESH' and v.parent: v.is_holdout=True
    so.energy=0;mach('maske',8)
    for o in bpy.data.objects:
        if o.type=='MESH' and o.name!='wasser': o.is_holdout=False
vl.material_override=weiss
if 'ao' in TEILE: so.energy=0;bg.inputs[0].default_value=(1,1,1,1);bg.inputs[1].default_value=1;mach('ao',SPP)
bg.inputs[1].default_value=0;so.energy=math.pi
for i,dv in enumerate(LI):
    if 'licht' in TEILE or f'l{i}' in TEILE: s_.rotation_euler=dv.to_track_quat('-Z','Y').to_euler();mach(f'licht-{i}',SPP)
