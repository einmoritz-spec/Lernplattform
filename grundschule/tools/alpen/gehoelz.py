# Bergbäume als Geometrie: Äste mit einzelnen Nadeln (wenige Vorlagen), daraus Bäume als Kopien. baue(bpy,netz,stoffe,winter) -> {Kennung: Collection}, je Baum 1 m hoch gedacht
import numpy as np,math
from mathutils import Matrix,Vector
def rohr(V,F,M,P,R,m,n=5):
    P=np.asarray(P,float);i0=len(V);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None]+1e-9
    for p,t,r in zip(P,T,R):
        a=np.cross(t,[0,0,1.] if abs(t[2])<.9 else [1.,0,0]);a/=np.linalg.norm(a);b=np.cross(t,a)
        for k in range(n): w=6.283*k/n;V.append(p+r*(a*math.cos(w)+b*math.sin(w)))
    for j in range(len(P)-1):
        for k in range(n): a=i0+j*n+k;b=i0+j*n+(k+1)%n;F.append((a,b,b+n,a+n));M.append(m)
def nadeln(V,F,M,P,T,r,l,b,m,ab=.9,heb=.15):
    """je Punkt eine Nadel: schmales Dreieck, schräg nach vorn vom Zweig weg"""
    for p,t in zip(P,T):
        q=r.normal(0,1,3);q-=t*q.dot(t);q/=np.linalg.norm(q)+1e-9;q[2]=q[2]*.7+heb;d=q*ab+t*(1.05-ab*.5)*r.uniform(.5,1.1);d/=np.linalg.norm(d);L=l*r.uniform(.7,1.15);s=np.cross(d,r.normal(0,1,3));s/=np.linalg.norm(s)+1e-9
        i=len(V);V.extend([p-s*b/2,p+s*b/2,p+d*L]);F.append((i,i+1,i+2));M.append(m)
def linie(P,n):
    P=np.asarray(P,float);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];u=np.linspace(0,d[-1],n);Q=np.stack([np.interp(u,d,P[:,k]) for k in range(3)],1);T=np.gradient(Q,axis=0) if n>1 else np.array([[1.,0,0]]);return Q,T/(np.linalg.norm(T,axis=1)[:,None]+1e-9)
def polster(V,F,M,P,r,b,m,hoch):
    """Schnee auf dem Zweig: gewölbtes, ungleich breites Band"""
    Q,T=linie(P,max(4,int(len(P))));i=len(V);n=len(Q);X=np.linspace(-1,1,5)
    for j,(p,t) in enumerate(zip(Q,T)):
        s=np.array([-t[1],t[0],0]);s/=np.linalg.norm(s)+1e-9;w=b*r.uniform(.55,1.15)*math.sin(math.pi*min(1,.15+.85*(1-j/(n-1))))**.6+1e-4;h=hoch*r.uniform(.6,1.3)
        for x in X: V.append(p+s*w*x+np.array([0,0,h*(1-x*x)**.7+.004-abs(x)*w*.35]))
    for j in range(n-1):
        for k in range(4): a=i+j*5+k;F.append((a,a+1,a+6,a+5));M.append(m)
def ast(art,seed,winter):
    """Ast der Länge 1 entlang +x, z nach oben. Stoffe: 0 Rinde, 1 Nadeln, 2 Schnee"""
    r=np.random.default_rng(seed);V,F,M=[],[],[];u=np.linspace(0,1,12)
    if art=='fichte': ax=np.stack([u,.03*np.sin(u*5+seed),-.20*u+.20*u**2.4],1);tw=[(x,s) for x in np.arange(.10,.97,.052) for s in(-1,1)];tl=lambda x:.40*(1-x)**.8*(.5+.5*min(1,x/.25))+.07;nl,nb,nd=.040,.0062,150
    elif art=='laerche': ax=np.stack([u,.05*np.sin(u*6+seed),-.10*u+.20*u**2],1);tw=[(x,s) for x in np.arange(.10,.97,.085) for s in(-1,1)];tl=lambda x:.34*(1-x)**.7+.06;nl,nb,nd=.036,.0050,0
    elif art=='zirbe': ax=np.stack([u,.05*np.sin(u*4+seed),-.05*u+.42*u**2.2],1);tw=[(x,s) for x in np.arange(.22,.98,.105) for s in(-1,1)];tl=lambda x:.36*(1-x)**.6+.12;nl,nb,nd=.105,.0075,175
    else: ax=np.stack([u,.06*np.sin(u*4+seed),.05*u+.62*u**2.1],1);tw=[(x,s) for x in np.arange(.30,.98,.12) for s in(-1,1)];tl=lambda x:.30*(1-x)**.6+.13;nl,nb,nd=.085,.0085,200
    rohr(V,F,M,ax,.013*(1-u*.85),0,5);L=[(ax,1. if art!='zirbe' else .0)]
    for x,s in tw:
        x=min(.99,x+r.normal(0,.012));o=np.array([np.interp(x,u,ax[:,k]) for k in range(3)]);l=tl(x)*r.uniform(.72,1.2);w=(.95 if art in('fichte','laerche') else .72)*r.uniform(.8,1.15)*s;q=np.linspace(0,1,6);auf={'fichte':-.16,'laerche':-.34,'zirbe':.42,'latsche':.55}[art]*r.uniform(.6,1.4)
        P=np.stack([o[0]+math.cos(w)*l*q,o[1]+math.sin(w)*l*q,o[2]+auf*l*q**1.6+r.normal(0,.05)*l*q],1);rohr(V,F,M,P,.0055*(1-q*.8),0,3);L.append((P,1.))
        if art in('fichte','laerche') and l>.16:   # Seitenzweige zweiter Ordnung
            for z in np.arange(.25,.95,.17 if art=='fichte' else .24):
                for s2 in(-1,1):
                    p=np.array([np.interp(z,q,P[:,k]) for k in range(3)]);l2=l*.42*(1-z*.7)*r.uniform(.7,1.2);w2=w+s2*.85;P2=np.stack([p[0]+math.cos(w2)*l2*q,p[1]+math.sin(w2)*l2*q,p[2]-(.30 if art=='fichte' else .5)*l2*q**1.5],1);L.append((P2,1.))
                    if art=='laerche': rohr(V,F,M,P2,.0035*(1-q*.8),0,3)
    for P,k in L:
        lg=np.linalg.norm(np.diff(P,axis=0),axis=1).sum()
        if art=='laerche':
            if winter: continue
            Q,T=linie(P,max(2,int(lg*34)))
            for p,t in zip(Q,T): nadeln(V,F,M,[p]*9,[t]*9,r,nl,nb,1,1.3,.22)   # Kurztriebe: Büschel
        else:
            Q,T=linie(P,max(3,int(lg*nd)))
            if art in('zirbe','latsche'):
                n=len(Q);von=int(n*(.35 if k else .75));Q,T=Q[von:],T[von:];Q=np.repeat(Q,2,0);T=np.repeat(T,2,0)
            nadeln(V,F,M,Q,T,r,nl,nb,1,.95 if art=='fichte' else .8,.10 if art=='fichte' else .25)
        if winter and r.random()<(.62 if art!='laerche' else .30) and lg>.05: polster(V,F,M,P[len(P)//4:] if len(P)>8 else P,r,{'fichte':.026,'laerche':.007,'zirbe':.036,'latsche':.040}[art],2,{'fichte':.018,'laerche':.008,'zirbe':.034,'latsche':.036}[art])
    return V,F,M
FORM={ # Kennung: Astart, Kronenansatz, größter Radius (Anteil der Höhe), Form der Krone, Astneigung unten/oben (Grad), Quirle, Äste je Quirl, Lücken
 'fichte1':('fichte',.05,.170,.80,-12,38,34,6,.04,1),'fichte2':('fichte',.09,.145,.72,-16,34,32,6,.10,2),'fichte3':('fichte',.02,.230,.90,2,42,20,6,.03,3),
 'laerche1':('laerche',.16,.190,.70,-8,30,28,5,.14,4),'laerche2':('laerche',.12,.215,.66,-6,26,26,5,.20,5),'laerche3':('laerche',.05,.240,.85,4,36,19,5,.10,6),
 'zirbe1':('zirbe',.14,.200,.42,-4,48,20,6,.10,7),'zirbe2':('zirbe',.10,.230,.46,-2,46,18,6,.16,8),'zirbe3':('zirbe',.03,.260,.55,8,50,13,6,.06,9),'wetterbaum':('zirbe',.26,.250,.40,-6,40,14,5,.52,10)}
def baue(bpy,szene,stoffe,winter):
    def netz(n,V,F,M,mats):
        me=bpy.data.meshes.new(n);me.from_pydata([tuple(map(float,p)) for p in V],[],F);me.update()
        for m in mats: me.materials.append(m)
        me.polygons.foreach_set('material_index',M);return me
    A={a:[netz(f'{a}{i}',*ast(a,11*i+len(a),winter),[stoffe['rinde_'+a],stoffe['nadel_'+a],stoffe['schnee']]) for i in range(4)] for a in('fichte','laerche','zirbe','latsche')};C={}
    def neu(name): c=bpy.data.collections.new(name);C[name]=c;return c
    def setze(c,me,ort,az,neig,roll,l): o=bpy.data.objects.new(me.name,me);o.matrix_world=Matrix.Translation(ort)@Matrix.Rotation(az,4,'Z')@Matrix.Rotation(-neig,4,'Y')@Matrix.Rotation(roll,4,'X')@Matrix.Scale(l,4);c.objects.link(o)
    for name,(a,an,R,ex,n0,n1,nq,na,lu,sd) in FORM.items():
        c=neu(name);r=np.random.default_rng(sd*31);u=np.linspace(0,1,26);kr=.018 if a!='zirbe' else .034;S=np.stack([kr*np.sin(u*4+sd)*u*(1-u)*3,kr*np.cos(u*3+sd)*u*(1-u)*3,u*(1.0 if a!='zirbe' else .93)],1);d={'fichte':.0125,'laerche':.015,'zirbe':.021}[a]
        if name=='fichte3' or name=='laerche3' or name=='zirbe3': d*=1.25
        V,F,M=[],[],[];rad=d*(1-u)**.8+.0012+d*.9*np.exp(-u*42);rohr(V,F,M,S+np.array([0,0,-.02]),rad,0,14);me=netz(name+'s',V,F,M,[stoffe['rinde_'+a]]);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));c.objects.link(bpy.data.objects.new(name+'s',me));az=r.uniform(0,6)
        wind=r.uniform(0,6.283)
        for q in range(nq*2):   # Quirle und dazwischen kleinere Äste
            t=an+(1-an)*((q+.3*r.random())/(nq*2))**.92;zw=q%2;k=na if not zw else na-2;az+=.9
            for j in range(k):
                if r.random()<lu: continue
                w=az+6.283*j/k+r.normal(0,.22);kr_=(1-(t-an)/(1-an));h=kr_**ex if a!='zirbe' else (min(1,kr_*2.1)**.7)*(.55+.45*min(1,(t-an)/.22));l=R*h*r.uniform(.72,1.16)*(.66 if zw else 1)+.012
                if name=='wetterbaum': l*=.45+.85*max(0,math.cos(w-2.6))
                if t>.985: continue
                p=[float(np.interp(t,u,S[:,i])) for i in range(3)];ne=math.radians(n0+(n1-n0)*((t-an)/(1-an))**1.1+r.normal(0,5));setze(c,A[a][r.integers(4)],Vector(p),w,ne,r.normal(0,.12),l)
        setze(c,A[a][0],Vector(S[-2]+[0,0,-.01]),0,math.radians(84),0,.055 if a!='zirbe' else .09)
        if a=='zirbe':
            for j in range(7): setze(c,A[a][j%4],Vector(S[-4]),j*.9+.3,math.radians(62+r.normal(0,8)),0,.11)
    for i in(1,2):   # Latsche: liegende Stämme, die Zweige steigen bogig auf. Breite 2, Höhe rund 1
        c=neu(f'latsche{i}');r=np.random.default_rng(90+i)
        for j in range(150):
            w=r.uniform(0,6.283);d=math.sqrt(r.random())*.88;x,y=math.cos(w)*d*1.05,math.sin(w)*d*.8;h=.62*(1-d*d*.62);setze(c,A['latsche'][r.integers(4)],Vector((x*.80,y*.80,h*r.uniform(.0,.62))),w+r.normal(0,.5),math.radians(8+62*(1-d)+r.normal(0,10)),r.normal(0,.3),r.uniform(.38,.60))
        for j in range(9):
            w=r.uniform(0,6.283);V,F,M=[],[],[];q=np.linspace(0,1,8);rohr(V,F,M,np.stack([np.cos(w+q*.4)*q*.8,np.sin(w+q*.4)*q*.65,.02+.30*q**1.7],1),.026*(1-q*.7),0,7);c.objects.link(bpy.data.objects.new('ls',netz('ls',V,F,M,[stoffe['rinde_latsche']])))
    return C
