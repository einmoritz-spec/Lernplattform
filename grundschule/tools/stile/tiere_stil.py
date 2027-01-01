"""Tiere als Papierschnitt und als Pixelbild. Form aus dem App-Bild, Farben und Teile aus tiere_daten/<gruppe>.json"""
import numpy as np, cv2, json, os, glob, functools
from PIL import Image
cv2.setNumThreads(1)
HIER=os.path.dirname(os.path.abspath(__file__))
B=os.environ.get("TIERBILDER","/home/user/Lernplattform-Dateien/docs/grundschule/bilder/")
G=480   # Arbeitsgröße: längste Seite des Vorbilds
def hexf(c): return np.array([int(c[i:i+2],16) for i in(5,3,1)],np.float32)/255      # BGR 0..1
def lab(c): return cv2.cvtColor(np.asarray(c,np.float32).reshape(-1,1,3),cv2.COLOR_BGR2Lab).reshape(-1,3)
def pfad(n):
    n=n.replace("../tiere/","tiere/"); return n if "/" in n else ("tiere/" if os.path.exists(B+"tiere/"+n+"-p.webp") else "voegel/")+n
@functools.lru_cache(None)
def index(d): return json.load(open(B+d+"/index.json"))
def ausschnitt(f,v): return Image.open(f).convert("RGBA").crop((v[0],v[1],v[0]+v[2],v[1]+v[3]))
@functools.lru_cache(256)
def vorlage(n,pose=None):
    """Vorbild als BGR und Deckkraft, längste Seite G. Wasservögel schwimmend statt fliegend."""
    e=daten(n+"@"+pose if pose else n).get("bild"); n=pfad(n); d,k=n.split("/")
    if e:    # "voegel/stockente:w0" = Einzelbild w0 aus dem Blatt
        b,_,f=e.partition(":"); im=ausschnitt(B+b+".webp",index(b.split("/")[0])[b.split("/")[1]]["f"][f]) if f else Image.open(B+b+".webp").convert("RGBA")
    elif pose is None:
        im=Image.open(B+n+"-p.webp").convert("RGBA")
        if d=="voegel":
            f=index(d).get(k,{}).get("f",{}); g=index(d).get(k+"-nah",{}).get("f",{})
            if "w0" in f:
                im=ausschnitt(B+d+"/"+k+".webp",f["w0"])
                if "w0" in g:
                    i2=ausschnitt(B+d+"/"+k+"-nah.webp",g["w0"]); q=lambda i:(lambda a:lab((a[...,2::-1][a[...,3]>200].mean(0)/255))[0])(np.array(i,np.float32))
                    if np.linalg.norm(q(im)-q(i2))<9: im=i2   # einige Nahblätter zeigen ein anderes Kleid
    elif "." in pose: im=ausschnitt(B+n+"-d.webp",json.load(open(B+n+"-d.json"))["b"][pose])
    else: im=ausschnitt(B+n+".webp",index(d)[k]["f"][pose])
    im=im.crop(im.getbbox()); a=np.array(im).astype(np.float32)/255; a[...,:3]*=a[...,3:]
    s=G/max(im.size); a=cv2.resize(a,(max(1,round(im.width*s)),max(1,round(im.height*s))),interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC)
    a=cv2.copyMakeBorder(a,12,12,12,12,cv2.BORDER_CONSTANT,value=0)
    al=np.clip(a[...,3],0,1); return np.clip(a[...,2::-1]/np.maximum(al[...,None],1e-3),0,1),al
def weich(m,s): return cv2.GaussianBlur(m.astype(np.float32),(0,0),s)
def kern(r): r=int(r); return cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
def silhouette(al,glatt=5.,duenn=1.5):
    """Glatte Schnittkante, dünne Teile (Beine, Schnabel, Geweih) bleiben und werden etwas kräftiger."""
    hart=(al>.5).astype(np.uint8); gross=cv2.morphologyEx(hart,cv2.MORPH_OPEN,kern(8))
    rumpf=weich(gross,glatt)>.5
    rest=hart&(1-gross); n,l,st,_=cv2.connectedComponentsWithStats(rest); fein=np.zeros_like(hart)
    for i in range(1,n):
        if st[i,4]>90 and max(st[i,2],st[i,3])>22: fein[l==i]=1
    zone=cv2.dilate(fein,kern(9)); f=weich(cv2.dilate(hart,kern(duenn)) if duenn>=1 else hart,1.8)>.5
    m=(rumpf|(f&(zone>0))).astype(np.uint8)
    n,l,st,_=cv2.connectedComponentsWithStats(m)
    for i in range(1,n):
        if st[i,4]<m.sum()*.004: m[l==i]=0
    return m>0
def daten(n):
    k=n.replace("../tiere/","").split("/")[-1]; d=_alle()
    if k not in d: return {}
    e=dict(d[k])
    if "wie" in e:   # Kleid wie eine andere Form, "tausch" färbt deren Teile um
        w=json.loads(json.dumps(daten(e["wie"]))); t={a.lower():b for a,b in e.get("tausch",{}).items()}; u=lambda c:t.get(c.lower(),c) if isinstance(c,str) else c
        for x in w.get("teile",[]): x["farbe"]=[u(c) for c in x["farbe"]] if isinstance(x["farbe"],list) else u(x["farbe"])
        if "suche" in w: w["suche"]={k_:u(c) for k_,c in w["suche"].items()}
        w["teile"]=w.get("teile",[])+e.pop("dazu",[]); w.update(e); e=w
    return e
@functools.lru_cache(1)
def _alle():
    o={}
    for f in sorted(glob.glob(HIER+"/tiere_daten/*.json")):
        try: o.update(json.load(open(f)))
        except Exception as x: print("Fehler in",f,x)
    return o
def auto_palette(bgr,m,n=6):
    z=cv2.cvtColor(cv2.bilateralFilter(cv2.medianBlur((bgr*255).astype(np.uint8),9).astype(np.float32)/255,9,.15,7),cv2.COLOR_BGR2Lab)[m][::7]
    cv2.setRNGSeed(3); _,l,c=cv2.kmeans(z.astype(np.float32),n,None,(3,40,.01),4,cv2.KMEANS_PP_CENTERS)
    h=np.bincount(l.ravel(),minlength=n); o=np.argsort(-h); return c[o]
def regionen(bgr,al,m,pal,glatt):
    img=cv2.medianBlur((bgr*255).astype(np.uint8),7).astype(np.float32)/255; L=cv2.cvtColor(img,cv2.COLOR_BGR2Lab)
    fest=(al>.6)&m; S=[]
    gew=weich(fest,glatt)+1e-3
    D=np.stack([np.linalg.norm((L-p)*[.8,1,1],axis=2) for p in pal]); hart=D.argmin(0)
    for i in range(len(pal)): S.append(weich((hart==i)&fest,glatt)/gew)
    l=np.argmax(S,0)
    for i in range(len(pal)):    # Kleinkram dem Umfeld zuschlagen
        n,c,st,_=cv2.connectedComponentsWithStats(((l==i)&m).astype(np.uint8))
        for j in range(1,n):
            if st[j,4]<m.sum()*.004: S[i][c==j]=-1
    l=np.argmax(S,0); l[~m]=-1; return l
def kurve(p,eckig=False,zu=True):
    p=np.array(p,np.float32)[:,:2]
    if eckig or len(p)<3: return p
    n=len(p); o=[]
    for i in range(n if zu else n-1):
        g=lambda k: p[k%n] if zu else p[min(max(k,0),n-1)]
        a,b,c,d=g(i-1),g(i),g(i+1),g(i+2); t=np.linspace(0,1,10,endpoint=False)[:,None]
        o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.concatenate(o+([] if zu else [p[-1:]]))
def fuelle(form,p):
    m=np.zeros(form,np.float32); cv2.fillPoly(m,[np.int32(np.round(p*16))],1,cv2.LINE_AA,4); return m
def strich(form,p,b):
    """Streifen entlang einer Linie; b = Breite oder [Anfang, Ende]."""
    p=kurve(p,zu=False); b=b if isinstance(b,(list,tuple)) else [b,b]; m=np.zeros(form,np.float32)
    d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]; n=max(2,int(d[-1]/1.5)); t=np.linspace(0,d[-1],n)
    for x,y,r in zip(np.interp(t,d,p[:,0]),np.interp(t,d,p[:,1]),np.interp(t,d,np.linspace(b[0],b[-1],len(d)))/2): cv2.circle(m,(int(x*16),int(y*16)),int(max(r,.6)*16),1,-1,cv2.LINE_AA,4)
    return m
def reihen(form,e):
    """Federn (rund), Fell oder Stacheln (spitz) in Reihen vom Ende zur Wurzel, auf den Umriss pts beschnitten."""
    p=kurve(e["pts"],e.get("eckig",False)); um=fuelle(form,p); von,bis=(np.array(e[k],np.float32) for k in("von","bis")); ax=bis-von; L=np.linalg.norm(ax); ax/=L; q=np.array([-ax[1],ax[0]])
    c=e["farbe"] if isinstance(e["farbe"],list) else [e["farbe"]]; n=e.get("reihen",3); br=e.get("breite",26); la=e.get("lang",.55)
    Q=(p-von)@q; q0,q1=Q.min()-br,Q.max()+br; spitz=e.get("form","rund")=="spitz"; o=[]
    for r in range(n):
        ende=L*(1-r/n); m=np.zeros(form,np.float32)
        # alles vor der Zackenkante gehört zur Reihe
        k=[]; x=q0-(br/2 if r%2 else 0)
        while x<q1+br:
            if spitz: k+=[(x,ende-br*la),(x+br/2,ende)]
            else: k+=[(x+br/2-br/2*np.cos(w),ende-br*la+br*la*np.sin(w)) for w in np.linspace(0,np.pi,9)]
            x+=br
        P=np.array([von+q*a+ax*b for a,b in k]+[von+q*(q1+br)-ax*L*2,von+q*(q0-br)-ax*L*2],np.float32)
        o.append((np.minimum(fuelle(form,P),um),hexf(c[min(r,len(c)-1)])))
    return o
SCHEITEL={'ringeltaube':.075,'hohltaube':.075,'tuerkentaube':.075,'eisvogel':.05}   # flacher Kopf: darüber ist Flügel
SCHLAG=[1,.86,.52,.16,-.4,-.72,-.5,.12,.6]   # Flügelstellung je Flugphase 0.0 bis 0.8
def teile(n,pose=None):
    if pose and pose.startswith("0.") and pose!="0.0" and daten(n+"@0.0").get("teile"): return schlag(n,SCHLAG[int(pose[2:])%9])
    return gezeichnet(n,pose)
@functools.lru_cache(256)
def schlag(n,s):
    """Flügelschlag wie bei einer Papierfigur: Die Flügel der Flugzeichnung klappen um die Schulter."""
    T=gezeichnet(n,"0.0"); m=T[0][0]>.5; H,W=m.shape; x0,x1=np.nonzero(m.any(0))[0][[0,-1]]; B=x1-x0
    reihe=[t[0] for t in T if t[3]=="reihe"]
    if not reihe: return T
    ob=np.where(m.any(0),m.argmax(0),H).astype(float); N=np.max(reihe,0)>.5; m2=m&~cv2.dilate(N.astype(np.uint8),kern(4)).astype(bool); ok=m2.any(0); o2=np.where(ok,m2.argmax(0),np.nan).astype(float)
    # Rückenlinie: Oberkante des Körpers am Schwanz und am Kopf, dazwischen gerade
    au=daten(n+"@0.0").get("auge") or [x1-B*.15,np.nonzero(m.any(1))[0][-1]-B*.12,8]; au=au if isinstance(au[0],(int,float)) else max(au,key=lambda q:q[0]); ex,ey=au[:2]
    eule=isinstance((daten(n+"@0.0").get("auge") or [0])[0],list); k0=min(ex,min(q[0] for q in daten(n+"@0.0")["auge"]) if eule else ex)-B*(.11 if eule else .09)
    v=np.arange(x0+int(B*.04),x0+int(B*.17)); hinten=float(np.clip(np.percentile(ob[v],85),ey-B*.07,ey+B*.14)); vorn=ey-B*.01
    x=np.arange(W); linie=np.interp(x,[v.mean(),k0],[hinten,vorn]); wo=m&(np.arange(H)[:,None]<linie[None,:]-2); wo[:,x>k0]&=N[:,x>k0]
    nah=N; fern=wo&~cv2.dilate(nah.astype(np.uint8),kern(2)).astype(bool); fern=cv2.morphologyEx(fern.astype(np.uint8),cv2.MORPH_OPEN,kern(3)); n_,l_,st,_=cv2.connectedComponentsWithStats(fern); fern=np.isin(l_,[i for i in range(1,n_) if st[i,4]>m.sum()*.012])
    ys,xs=np.nonzero(nah); cx=np.median(xs[ys>np.percentile(ys,70)]) if len(xs) else W/2
    yr=float(np.interp(cx,x,linie))+6; extra=max(0,int((yr-np.nonzero(m.any(1))[0][0])*.8+yr-H)+20) if s<0 else 0; kl=lambda a:np.pad(np.asarray(a,np.float32),((0,extra),(0,0)))
    def klapp(a,s,sch): return np.clip(cv2.warpAffine(np.asarray(a,np.float32),np.float32([[1,-sch,sch*yr],[0,s,yr*(1-s)]]),(W,H+extra),flags=cv2.INTER_LINEAR),0,1)
    s=s if abs(s)>.14 else .14; sch=.18*(1-s); F,K,V,KO=[],[],[],[]; letzte=max(i for i,t in enumerate(T) if t[3]=="reihe")
    koerper=m&~wo; koerper=cv2.morphologyEx(koerper.astype(np.uint8),cv2.MORPH_OPEN,kern(2)); n_,l_,st,_=cv2.connectedComponentsWithStats(koerper); koerper=l_==(1+np.argmax(st[1:,4])) if n_>1 else m
    koerper=(koerper|(m&~wo&(x[None,:]>k0)))&~((x[None,:]>k0-B*.02)&(np.arange(H)[:,None]<ey-B*(.2 if eule else SCHEITEL.get(n.split('-')[0],.15))))
    # Farbe unter der Flügelwurzel
    for i,(a,c,d,art) in enumerate(T):
        a=np.asarray(a,np.float32); g=a.sum()+1e-3
        hoch=(a.sum(1)*np.arange(H)).sum()/g<ey-B*(.34 if eule else .24)   # über dem Kopf: gehört zur Flügelspitze
        if hoch and i and art!="fleck": V.append((klapp(a,s,sch),c,d,art)); continue
        if i>letzte and (a.sum(0)*x).sum()/g>k0-B*.03: KO.append((kl(a*(koerper|(a>0)&~(x[None,:]<k0-B*.15))),c,d,art)); continue
        if art=="reihe": V.append((klapp(a,s,sch),c,d,art)); continue
        if (a*nah).sum()>.6*g and art!="grund" and art!="fleck": V.append((klapp(a,s,sch),c,d,art)); continue
        if (a*fern).sum()>20: F.append((klapp(a*fern,s*.92,sch*1.25),c,d if art!="grund" else 1.,art if art!="grund" else "form"))
        if (a*koerper).sum()>20: K.append((kl(a*koerper),c,d if art!="grund" else 1.,art if art!="grund" else "form"))
    alle=F+K+V+KO; g=np.clip(np.max([t[0] for t in alle],0),0,1)
    if s<.3:   # lose Schnipsel über dem Rücken weg
        n_,l_,st,ce=cv2.connectedComponentsWithStats((g>.2).astype(np.uint8)); weg=[i for i in range(1,n_) if st[i,4]<m.sum()*.01 and ce[i,1]<min(hinten,vorn)-B*.04]
        if weg: w=cv2.dilate(np.isin(l_,weg).astype(np.uint8),kern(3))==0; g=g*w; alle=[(t[0]*w,)+tuple(t[1:]) for t in alle]
    return [(g,K[0][1],1.,"grund")]+alle
def gezeichnet(n,pose=None):
    """Liste von (Maske, Farbe BGR, Dicke, Art), von unten nach oben. Ohne eigene Angaben rein aus den Farben des Vorbilds."""
    bgr,al=vorlage(n,pose); e=daten(n); ek=e
    if pose: ek=daten(n+"@"+pose) or daten(n+"@flug"); e={k:v for k,v in {**e,**ek}.items() if k in("suche","grund","glatt","kante","farben")}; ek={**e,**ek}
    m=silhouette(al,(ek or e).get("kante",5)); T=[]
    form=m.shape
    if ek.get("umriss"): m=np.max([fuelle(form,kurve(u["pts"],u.get("eckig",False))) if "breite" not in u else strich(form,u["pts"],u["breite"]) for u in ek["umriss"]],0)>.5
    sf=e.get("suche")
    if sf:   # {"Farbe im Vorbild":"Papierfarbe"}
        s_=ek.get("suche") or sf; pal=lab([hexf(c) for c in s_]); farbe=[hexf(c) for c in s_.values()]
    else:
        pal=auto_palette(bgr,m,e.get("farben",6)); farbe=[cv2.cvtColor(p.reshape(1,1,3).astype(np.float32),cv2.COLOR_Lab2BGR).ravel() for p in pal]
    l=regionen(bgr,al,m,pal,ek.get("glatt",e.get("glatt",7)))
    for w in ek.get("weg",[]):    # falsche Flecken: im Umriss alles auf eine Farbe
        z=(fuelle(form,kurve(w["pts"]))>.5)&m; l[z]=list(farbe and (s_ if sf else {})).index(w["als"]) if sf else l[z]
    fl=np.array([(l==i).sum() for i in range(len(pal))]); gr=list(s_).index(ek["grund"]) if sf and "grund" in ek else int(fl.argmax()); T.append((m,farbe[gr],1.,"grund"))
    gl={}
    for i in np.argsort(-fl):
        if i==gr or fl[i]<25: continue
        k=tuple(farbe[i]); gl.setdefault(k,[]).append(i)
    for k,ii in gl.items():
        if np.allclose(k,farbe[gr]): continue
        T.append((np.isin(l,ii),np.array(k,np.float32),.6,"fleck"))
    for t in ek.get("teile",[]):
        d=t.get("dicke",.8); art=t.get("art","form")
        if art=="reihen": neu=[(a,c,d*.8,"reihe") for a,c in reihen(form,t)]
        elif art=="strich": neu=[(strich(form,t["pts"],t.get("breite",6)),hexf(t["farbe"]),d*.6,"strich")]
        elif art=="punkte": neu=[(np.max([fuelle(form,kurve([(x+r*np.cos(w),y+r*t.get("flach",1)*np.sin(w)) for w in np.linspace(0,6.283,10,endpoint=False)])) for x,y,r in t["pts"]],0),hexf(t["farbe"]),d*.5,"punkte")]
        else: neu=[(fuelle(form,kurve(t["pts"],t.get("eckig",False))),hexf(t["farbe"]),d,"form")]
        for a,c,dd,k in neu: T.append((a if t.get("frei") else a*m,c,dd,k))
    for au in ([ek["auge"]] if ek.get("auge") and not isinstance(ek["auge"][0],list) else ek.get("auge") or []):
        x,y,r=au[:3]; ring=au[3] if len(au)>3 else None; kr=lambda x,y,r: fuelle(form,np.array([(x+r*np.cos(w),y+r*np.sin(w)) for w in np.linspace(0,6.283,24,endpoint=False)]))
        if ring: T.append((kr(x,y,r),hexf(ring),.4,"ring")); r=r*.6
        T.append((kr(x,y,r),hexf("#17130f"),.3,"auge")); T.append((kr(x+r*.3,y-r*.35,r*.34),hexf("#ffffff"),0,"glanz"))
    return T
def _klein(m,w,h): return cv2.resize(m.astype(np.float32),(w,h),interpolation=cv2.INTER_AREA)
def papierbild(n,w,flip=False,pose=None,t=None):
    """Papierschnitt in w Pixeln Breite: BGR 0..1 und Deckkraft."""
    T=teile(n,pose); H,W=T[0][0].shape; h=max(2,round(H*w/W)); w=max(2,int(w)); S=3 if w<260 else 2; w2,h2=w*S,h*S
    t=(t or np.clip(w/60,1.1,3.2))*S; b=np.zeros((h2,w2,3),np.float32); A=None; rg=np.random.default_rng(5)
    korn=weich(rg.normal(size=(h2,w2)),S*.9)*.05*S*.6
    for m,c,d,art in T:
        a=_klein(m[:,::-1] if flip else m,w2,h2); dd=t*d
        if A is None: A=a; b[:]=c
        else:
            a=np.minimum(a,1); M=np.float32([[1,0,dd*.5],[0,1,dd*.9]])
            sh=weich(cv2.warpAffine(a,M,(w2,h2)),max(.5,dd*.55)); b*=1-(.42*sh*(1-a))[...,None]
            b=b*(1-a[...,None])+c*a[...,None]
            A=np.maximum(A,a)
        k=max(.6,dd*.28); licht=np.clip(a-cv2.warpAffine(a,np.float32([[1,0,k],[0,1,k]]),(w2,h2)),0,1); b+=(licht*.22)[...,None]
        dunkel=np.clip(a-cv2.warpAffine(a,np.float32([[1,0,-k],[0,1,-k]]),(w2,h2)),0,1); b*=1-(dunkel*.16)[...,None]
    b=np.clip(b*(1+korn[...,None]),0,1)
    A2=cv2.resize(A,(w,h),interpolation=cv2.INTER_AREA); b=cv2.resize(b*A[...,None],(w,h),interpolation=cv2.INTER_AREA)/np.maximum(A2[...,None],1e-3)
    return np.clip(b,0,1),np.clip(A2,0,1)

def ton(c,f):
    """Hellere Töne wärmer, dunklere kühler, wie bei Pixelkunst üblich."""
    c=np.asarray(c,np.float32)
    return c+(np.array([.72,.95,1.],np.float32)-c)*(f-1)*(.3+.7*np.clip(c.mean(-1,keepdims=True)*2.2,0,1)) if f>1 else c*f+np.array([.24,.1,.12],np.float32)*(1-f)*.6
def pixelbild(n,w,flip=False,pose=None):
    """Pixelbild, w = Breite in Pixelkästchen: BGR 0..1 und Deckkraft 0/1, mit dunklem Rand (je 1 Kästchen größer)."""
    T=teile(n,pose); H,W=T[0][0].shape; w=max(5,int(round(w))); h=max(4,round(H*w/W)); F=w/W
    fl=lambda m:_klein(m[:,::-1] if flip else m,w,h)
    g=fl(T[0][0]); r_=max(1,int(round(.8/F))); G0=T[0][0]>.5; dn=G0&~cv2.morphologyEx(G0.astype(np.uint8),cv2.MORPH_OPEN,kern(r_)).astype(bool)
    dg=fl(cv2.dilate(dn.astype(np.uint8),kern(max(1,int(.12/F))))&1); sil=g>.45; lo=cv2.blur((dg>.2).astype(np.float32),(1,1))>0
    duenn=lo&~sil&(dg>=np.maximum(np.roll(dg,1,1),np.roll(dg,-1,1))*.999); duenn|=sil&~cv2.morphologyEx(sil.astype(np.uint8),cv2.MORPH_OPEN,np.ones((2,2),np.uint8)).astype(bool)&(dg>.2); duenn|=sil&(fl(dn)>.5*np.maximum(g,.05)); sil|=duenn; b=np.zeros((h,w,3),np.float32); b[:]=T[0][1]
    # Wölbung: Abstand vom Rand gibt drei Töne
    gr=cv2.resize(sil.astype(np.uint8),(w*4,h*4),interpolation=cv2.INTER_NEAREST); d=np.sqrt(weich(cv2.distanceTransform(cv2.copyMakeBorder(gr,8,8,8,8,cv2.BORDER_CONSTANT),cv2.DIST_L2,5),5)[8:-8,8:-8]+.01)
    gy,gx=np.gradient(d); li=cv2.resize((-gx*.45-gy).astype(np.float32)*-1,(w,h),interpolation=cv2.INTER_AREA); ys=np.nonzero(sil.any(1))[0]
    kante=np.zeros((h,w),bool); fest=np.zeros((h,w),bool); augen=[]
    for m,c,dk,art in T[1:]:
        if art in("auge","glanz","ring"): augen.append((art,m,c)); continue
        a=fl(m); fein=art in("strich","punkte"); z=(a>(.34 if fein else .5))|(duenn&(a>.5*np.maximum(g,.05)))
        if z.sum()<1: continue
        if not(dk and art in("fleck",)): 
            neu=z&~np.roll(z,-1,0)&sil; kante=(kante&~z)|(neu if art in("form","reihe") else False)
        else: kante&=~z
        b[z]=c; 
        if art!="fleck": sil|=z&(a>.5)
    f=np.ones((h,w),np.float32); s1=np.percentile(np.abs(li[sil]),80)+1e-3; L=li/s1
    f[L<-.55]=.8; f[L>.55]=1.2
    if w<14: f[:]=1; f[sil&~np.roll(sil,-1,0)]=.84
    f[kante&(w>=16)]*=.8; f[fest]=1
    o=b.copy()
    for v in np.unique(f): z=f==v; o[z]=np.clip(ton(b[z],v),0,1)
    # Augen zuletzt, klein als einzelner Punkt: dunkel auf hellem Kopf, Ringfarbe auf dunklem
    ringf=None; ra=0
    for art,m,c in augen:
        a=fl(m); r=np.sqrt(m.sum()/np.pi)*F; yy,xx=np.nonzero(a>=a.max()*.98); y,x=int(np.median(yy)),int(np.median(xx))
        if art=="ring":
            ringf,ra=c,r
            if r>=1.35: z=a>.4; o[z]=c; sil|=z
        elif art=="auge":
            if ringf is not None and ra<1.35:
                u=o[max(0,y-1):y+2,max(0,x-1):x+2].reshape(-1,3).mean()
                o[y,x]=c if u>.33 else np.maximum(ringf,.55*ringf/max(ringf.max(),.01))
            elif r<1.05: o[y,x]=c
            else: o[a>.45]=c; o[y,x]=c
            au=(y,x,r if ringf is None else ra)
        elif art=="glanz":
            if (au[2]>=1.9 if ringf is not None else au[2]>=1.25): yy,xx=np.nonzero(a>=a.max()*.98); o[int(yy.min()),int(xx.max())]=c
            ringf=None
    o=cv2.copyMakeBorder(o,1,1,1,1,cv2.BORDER_REPLICATE); sil=np.pad(sil,1); dk=sil&~np.pad(duenn,1); rand=cv2.dilate(dk.astype(np.uint8),np.array([[0,1,0],[1,1,1],[0,1,0]],np.uint8)).astype(bool)&~sil
    nb=cv2.blur(o*sil[...,None],(3,3))/np.maximum(cv2.blur(sil.astype(np.float32),(3,3)),1e-3)[...,None]
    o[rand]=np.clip(nb[rand]*.3+np.array([.13,.08,.07])*.9,0,1); return o,(sil|rand).astype(np.float32)
def tierbild(n,x,y,w,flip=False,pose=None,pix=False):
    """Wie in welten.py: w = Breite im Maß 1440x900, (x,y) = Fußpunkt Mitte. Liefert BGR 0..1, Deckkraft, x0, y0."""
    if pose and "." in pose and not pose.startswith("0."): 
        j=json.load(open(B+pfad(n)+"-d.json"))["b"]; w=w*j[pose][2]/j["0.0"][2]
    w=w*G/(G-0.)   # Rand des Vorbilds ist mit 12 Punkten eingerechnet
    if pix: rgb,al=pixelbild(n,w*.25*1.05,flip,pose); x,y=x/4,y/4+1
    else: rgb,al=papierbild(n,w*1.05,flip,pose)
    fuss=np.nonzero(al.any(1))[0].max()+1
    if pose and pose.startswith("0.") and daten(n+"@0.0").get("teile"):   # im Flug zählt der Körper, nicht die Flügelspitze
        m=gezeichnet(n,"0.0")[0][0]>.5; fuss=(np.nonzero(m.any(1))[0].max()+1)*al.shape[1]/m.shape[1]
    return rgb,al,int(round(x-al.shape[1]/2)),int(round(y-fuss))
