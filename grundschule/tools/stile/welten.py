import numpy as np, cv2, sys
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFont
cv2.setNumThreads(1)
W,H=1440,900
ORTE=["see","wiese","kueste","wald","fluss","schilf","alpen"]
NAMEN=dict(see="See",wiese="Wiese",kueste="Küste",wald="Wald",fluss="Fluss",schilf="Schilf",alpen="Alpen")
JAHRE=["fruehling","sommer","herbst","winter"]
JN=dict(fruehling="Frühling",sommer="Sommer",herbst="Herbst",winter="Winter")

def P(fr,so,he,wi): return dict(fruehling=fr,sommer=so,herbst=he,winter=wi)
HIMMEL=P(["#7cc3ee","#97d0f1","#b4def3","#d2ecf3","#ecf6ec"],["#62ace6","#80bfec","#a2d2f0","#c6e6f2","#eaf3e4"],["#5e9fdc","#86b9e4","#b4d3e6","#e2e4d4","#fbe3bd"],["#93b4d3","#aac5dc","#c3d6e6","#dbe6ee","#f2ede8"])
BERG=P("#8c9fc2","#899dc4","#93969f".replace("93969f","8d93bb"),"#93a6c6")
BERG2=P("#b4c6dd","#b0c3de","#bdb9cd","#bccade")
WIESE=P(["#b6d874","#97c955","#76b23e"],["#a6c95c","#86b944","#679d33"],["#d9b454","#c69a3c","#9c8a34"],["#eef3f8","#e0e9f2","#cfdcea"])
LAUB=P([("#8fc958","#a9da70"),("#f6c7d8","#fde2ea"),("#a3d063","#bde07e")],[("#4e9a4a","#67b05a"),("#63a548","#7cbb58"),("#418a4e","#579f5e")],[("#e8862e","#f5a646"),("#c94f2c","#e06d3e"),("#ecb92f","#f8d24e")],[("#7a6252","#eef4fa")]*3)
NADEL=P(["#2f7450","#3d845a"],["#286846","#36785062"[:7]],["#2d6445","#3b7250"],["#36604f","#466f5c"])
WASSER=P(["#4599c2","#5fb0cf","#83c7da"],["#358ab8","#4aa2c8","#6fbad4"],["#3f82ab","#5c97b8","#86b3c6"],["#6f93b2","#89a9c2","#a9c3d4"])
BLUETEN=P(["#ffffff","#ffd94a","#f59ac4","#9b87e0"],["#ff6253","#ffffff","#4968d6","#ffd23f"],["#c46ad0","#f2a532"],[])

TIEFE=dict(see=(700,118),wiese=(640,112),kueste=(612,105),wald=(662,112),fluss=(630,108),schilf=(664,104),alpen=(622,96))
# sichtbare Länge des Tiers im Bild in Metern
MASS={"hoeckerschwan":1.1,"singschwan":1.15,"stockente":.56,"krickente":.36,"loeffelente":.48,"pfeifente":.48,"schellente":.45,"eiderente":.62,"brandgans":.62,"nilgans":.68,"kormoran":.75,"blaesshuhn":.4,
 "haubentaucher":.5,"zwergtaucher":.27,"gaensesaeger":.64,"kueken":.15,"kueken-haubentaucher":.2,"kueken-blaesshuhn":.17,"graureiher":.72,"silberreiher":.75,"weissstorch":.9,"loeffler":.7,"rohrdommel":.55,"zwergdommel":.34,
 "austernfischer":.42,"saebelschnaebler":.45,"brachvogel":.55,"silbermoewe":.6,"sanderling":.2,"alpenstrandlaeufer":.19,"sandregenpfeifer":.18,"flussuferlaeufer":.2,"kiebitz":.3,
 "eisvogel":.18,"gebirgsstelze":.2,"schafstelze":.17,"wasseramsel":.19,"uferschwalbe":.14,"rotkehlchen":.15,"gimpel":.17,"buchfink":.16,"kohlmeise":.15,"bartmeise":.17,"blaukehlchen":.15,"rohrammer":.16,
 "teichrohrsaenger":.14,"drosselrohrsaenger":.2,"goldammer":.17,"neuntoeter":.18,"zaunkoenig":.11,"schneeammer":.17,"schneesperling":.18,"bergpieper":.17,"pirol":.24,"star":.22,"wiedehopf":.29,
 "eichelhaeher":.34,"tannenhaeher":.34,"buntspecht":.24,"schwarzspecht":.45,"waldkauz":.38,"rabenkraehe":.48,"alpendohle":.4,"fasan":.8,"fasan-w":.6,"rebhuhn":.3,"steinhuhn":.34,"alpenschneehuhn":.35,"birkhuhn":.55,
 "fuchs":1.15,"reh":1.15,"reh-w":1.1,"reh-kitz":.65,"hirsch":2.1,"hirsch-w":1.75,"hirsch-bast":2.0,"wildschwein":1.5,"wildschwein-w":1.35,"wildschwein-jung":.55,"dachs":.8,"waschbaer":.7,"eichhoernchen":.36,
 "hase":.55,"feldhamster":.27,"seehund":1.5,"kegelrobbe":2.0,"kegelrobbe-jung":1.0,"schweinswal":1.5,"otter":1.1,"biber":1.05,"nutria":.8,"wasserspitzmaus":.15,
 "steinbock":1.5,"steinbock-w":1.15,"steinbock-jung":.7,"gaemse":1.2,"murmeltier":.6,"schneehase":.55,"schneemaus":.2}
SCHWIMMT=("hoeckerschwan","singschwan","stockente","krickente","loeffelente","pfeifente","schellente","eiderente","blaesshuhn","haubentaucher","zwergtaucher","gaensesaeger","kueken","otter","biber","nutria","schweinswal")
AMLAND=()
HALT={
 ("wald","hirsch",520):dict(x=370,y=852),("wald","hirsch-winter",520):dict(x=370,y=852),("wald","hirsch-w",370):dict(x=235),("wald","hirsch-w-winter",390):dict(x=240),
 ("wald","reh",520):dict(x=395,y=846),("wald","reh-kitz",610):dict(x=300,y=856),("wald","rotkehlchen",340):dict(x=262,y=882),
 ("fluss","otter",920):dict(x=610,y=796),("fluss","biber",920):dict(x=610,y=796),("fluss","nutria",1150):dict(x=740,y=884),
 ("see","eisvogel",262):dict(typ="halm"),("see","eichelhaeher",96):dict(typ="ast",basis=790),("see","rotkehlchen",86):dict(typ="ast",basis=790),
 ("wiese","goldammer",208):dict(typ="ast",basis=832),("wiese","goldammer-winter",300):dict(typ="pfahl",basis=850),("wiese","neuntoeter",1160):dict(typ="ast",basis=800),("wiese","buntspecht",1296):dict(typ="stamm",basis=822),
 ("wiese","star",200):dict(typ="ast",basis=832),("wiese","star",235):dict(typ="ast",basis=832),("wiese","star",168):dict(typ="ast",basis=832),
 ("kueste","schneeammer",170):dict(typ="pfahl",basis=760,y=690),
 ("wald","eichhoernchen",178):dict(typ="ast",basis=880),("wald","eichhoernchen-winter",178):dict(typ="ast",basis=880),("wald","buntspecht",1370):dict(typ="stamm",basis=880),
 ("wald","schwarzspecht",80):dict(typ="stamm",basis=880),("wald","waldkauz",1255):dict(typ="ast",basis=880,von=1),("wald","buchfink",268):dict(typ="pfahl",basis=880),("wald","gimpel",268):dict(typ="pfahl",basis=880),("wald","gimpel-w",315):dict(typ="pfahl",basis=880),
 ("wald","eichelhaeher",262):dict(typ="pfahl",basis=880),("wald","pirol",1160):dict(typ="ast",basis=860,von=1,x=1246),("wald","kohlmeise",1236):dict(typ="ast",basis=860,von=1),
 ("fluss","eisvogel",94):dict(typ="ast",basis=850),("fluss","uferschwalbe",1352):dict(typ="ast",basis=850,von=1),("fluss","zaunkoenig",225):dict(typ="ast",basis=850),
 ("schilf","bartmeise",214):dict(typ="halm",basis=800),("schilf","bartmeise-w",1200):dict(typ="halm",basis=800),("schilf","blaukehlchen",214):dict(typ="halm",basis=800),("schilf","teichrohrsaenger",214):dict(typ="halm",basis=800),
 ("schilf","rohrammer",1198):dict(typ="halm",basis=800),("schilf","drosselrohrsaenger",1300):dict(typ="halm",basis=810),
 ("alpen","steinbock",238):dict(basis=852,y=684,x=250),("alpen","steinbock-winter",238):dict(basis=852,y=684,x=250),
 ("alpen","steinbock-w",96):dict(basis=860,y=729,x=106),("alpen","steinbock-w-winter",96):dict(basis=860,y=729,x=106),
 ("alpen","steinbock-jung",170):dict(x=345,y=742,basis=760),
 ("alpen","gaemse",850):dict(y=718,basis=722),("alpen","gaemse",915):dict(y=724,basis=728),("alpen","gaemse-winter",850):dict(y=718,basis=722),("alpen","gaemse-winter",920):dict(y=724,basis=728),
 ("alpen","murmeltier",1140):dict(x=1150,y=806,basis=868),("alpen","murmeltier",1240):dict(y=794,basis=860),
 ("alpen","alpendohle",1330):dict(x=1012,y=874,basis=874),
}
def szene(ort,jahr):
    rg=np.random.default_rng(ORTE.index(ort)*11+3)
    O=[]; winter=jahr=="winter"; herbst=jahr=="herbst"
    def poly(p,c,t=7,**k): O.append(("p",[(float(a),float(b)) for a,b in p],c,t,k))
    def ell(x,y,a,b,c,t=4,w=0): poly([(x+a*np.cos(q)*np.cos(w)-b*np.sin(q)*np.sin(w),y+a*np.cos(q)*np.sin(w)+b*np.sin(q)*np.cos(w)) for q in np.linspace(0,2*np.pi,28)],c,t)
    def band(y,c,amp=14,l=150,ph=0,t=9,**k):
        x=np.arange(-20,W+41,12); poly(list(zip(x,y+amp*np.sin(x/l+ph)+amp*.35*np.sin(x/(l*.29)+ph*2.3)))+[(W+40,H+20),(-20,H+20)],c,t,**k)
    def teich(cx,cy,a,b,rand,c,c2,saat):
        g=np.random.default_rng(saat)
        # Ufer mit Buchten und Landzungen statt Ellipse
        ph=g.uniform(0,6.3,4)
        def form(fa,fb,dy=0,sw=1):
            q=np.linspace(0,2*np.pi,90,endpoint=False)
            k=1+sw*(.17*np.sin(2*q+ph[0])+.12*np.sin(3*q+ph[1])+.07*np.sin(5*q+ph[2])+.04*np.sin(9*q+ph[3]))
            return [(cx+a*fa*kk*np.cos(w),cy+dy+b*fb*kk*np.sin(w)) for w,kk in zip(q,k)]
        poly(form(1,1),rand,4); poly(form(.93,.82),c,3); poly(form(.66,.48,b*.16,.8),c2,2)
    def tanne(x,f,h,c=None,t=5):
        c=c or NADEL[jahr][rg.integers(2)]; br=h*.31
        for f0,f1,bf in((0,.46,.62),(.24,.72,.82),(.48,1,1)):
            top=f-h+h*f0; bot=f-h+h*f1
            poly([(x,top),(x+br*bf,bot),(x,bot-h*.03),(x-br*bf,bot)],c,t)
            if winter: poly([(x,top-1),(x+br*bf*.5,top+(bot-top)*.52),(x+br*bf*.14,top+(bot-top)*.4),(x-br*bf*.2,top+(bot-top)*.58),(x-br*bf*.5,top+(bot-top)*.52)],"#f6fafe",1)
    def baum(x,f,r,t=5):
        stamm="#7a5a42"
        poly([(x-r*.14,f),(x-r*.08,f-r*1.2),(x+r*.08,f-r*1.2),(x+r*.14,f)],stamm,3)
        cy=f-r*1.65
        if winter:
            for a in(-2.5,-2.05,-1.57,-1.1,-.65):
                ex,ey=x+r*np.cos(a)*1.05,cy+r*.35+r*np.sin(a)*1.05
                poly([(x-r*.07,f-r*.95),(ex,ey),(x+r*.07,f-r*.95)],"#6e5546",3)
                mx,my=(x+ex)/2,(f-r*.95+ey)/2
                poly([(mx,my),(mx+r*.38*np.sign(ex-x+.1),my-r*.28),(mx+2,my+4)],"#6e5546",2)
                ell(ex,ey,r*.16,r*.07,"#f4f8fd",2)
        else:
            c,c2=LAUB[jahr][rg.integers(3)]
            for dx,dy,q in((-.62,.22,.68),(.62,.25,.66),(0,-.35,.86),(0,.35,.8)): ell(x+dx*r,cy+dy*r,q*r,q*r,c,t)
            ell(x-r*.2,cy-r*.45,r*.46,r*.4,c2,2); ell(x+r*.45,cy+r*.15,r*.3,r*.26,c2,2)
    def gehoelz(x0,x1,yf,reihen=4,hn=46,laub=.5,dunst=.55,frei=(),wellig=9,lae_=None):
        ziel=HIMMEL[jahr][3]
        for i in range(reihen):
            t=i/max(1,reihen-1); a0=len(O); x=x0-20+rg.uniform(0,20)
            while x<x1+20:
                gr=rg.uniform(.6,1.25)*hn*(.55+.45*t); f=yf(x)-(reihen-1-i)*hn*.17+rg.uniform(-wellig,wellig)*.5
                gruppe=np.sin(x/61+i*2.1)+np.sin(x/23+i)
                if not any(a<x<b for a,b in frei) and gruppe>-1.25:
                    if rg.random()<laub: baum(x,f,gr*.36,2+2*t)
                    else: tanne(x,f+3,gr*1.1,lae_ if lae_ and rg.random()<.4 else None,2+2*t)
                x+=gr*rg.uniform(.2,.55)
            m=dunst*(1-t)
            for k in range(a0,len(O)):
                o=O[k]; c="#"+"".join(f"{round(int(o[2][j:j+2],16)*(1-m)+int(ziel[j:j+2],16)*m):02x}" for j in(1,3,5))
                O[k]=(o[0],o[1],c)+o[3:]
    def busch(x,y,r):
        c,c2=LAUB[jahr][rg.integers(3)]
        if winter: c,c2="#8a7a70","#eef4fa"
        for dx,q in((-.7,.7),(.7,.7),(0,1)): ell(x+dx*r,y-q*r*.5,q*r,q*r*.8,c,4)
        ell(x-r*.15,y-r*.75,r*.5,r*.3,c2,2)
    def gras(x,y,h,c):
        for d,l in((-.5,.7),(-.15,1),(.25,.85),(.6,.6)):
            poly([(x+d*h*.25-3,y),(x+d*h*.8,y-h*l),(x+d*h*.25+3,y)],c,2)
    def schilf(x,y,h,kolben=True):
        gc=P("#6fa83f","#4f9440","#c9a33f","#b89c68")[jahr]
        gras(x,y,h*.75,gc)
        if kolben and jahr!="fruehling":
            poly([(x-2,y),(x-2,y-h),(x+2,y-h),(x+2,y)],"#8a7a3a" if not winter else "#a08a5c",2); ell(x,y-h+14,5.5,16,"#85522c",3)
            if winter: ell(x,y-h,6,5,"#f6fafe",1)
    def blumen(x0,x1,y0,y1,n,gr=7):
        if not BLUETEN[jahr]: return
        for _ in range(n):
            x,y=rg.uniform(x0,x1),rg.uniform(y0,y1); c=BLUETEN[jahr][rg.integers(len(BLUETEN[jahr]))]; r=rg.uniform(.7,1.15)*gr
            ph=rg.uniform(0,6)
            poly([(x-1.5,y),(x+1.5,y),(x+2,y+r*2),(x-2,y+r*2)],"#4f8a34",1)
            for k in range(5): a=ph+k*1.256; ell(x+r*.68*np.cos(a),y+r*.68*np.sin(a),r*.58,r*.58,c,2)
            ell(x,y,r*.4,r*.4,"#f3a828",1)
    def stein(x,y,b,h,c="#a9aca9"):
        poly([(x-b,y),(x-b*.75,y-h*.7),(x-b*.2,y-h),(x+b*.5,y-h*.86),(x+b,y)],c,7)
        poly([(x+b*.5,y-h*.86),(x+b,y),(x+b*.2,y),(x+b*.3,y-h*.55)],"#8d908f",2)
        poly([(x-b*.75,y-h*.7),(x-b*.2,y-h),(x+b*.5,y-h*.86),(x,y-h*.7)],"#f5f9fd" if winter else "#c4c7c1",2)
    def berge(pk,c,schnee,t=9):
        q=[]
        for i,(x,y) in enumerate(pk):
            q.append((x,y))
            if i+1<len(pk):
                x2,y2=pk[i+1]
                for f in(.33,.67): q.append((x+(x2-x)*f+rg.uniform(-8,8),y+(y2-y)*f+rg.uniform(-14,14)))
        poly(q+[(pk[-1][0],H),(pk[0][0],H)],c,t)
        xs=[a for a,_ in q]; ys=[b for _,b in q]
        dunkel="#%02x%02x%02x"%tuple(int(int(c[i:i+2],16)*.87) for i in(1,3,5))
        for i in range(1,len(pk)-1):
            x,y=pk[i]
            if not(y<pk[i-1][1] and y<pk[i+1][1]): continue
            re_=[a for a in q if x<a[0]<=pk[i+1][0]]
            poly([(x,y),*re_,(x+30,max(re_[-1][1],y+90)),(x+4,y+95),(x+20,y+48)],dunkel,2)
            s=schnee
            if y<s:
                d=min((s-y)*.75+18,90)
                top=[(tx,np.interp(tx,xs,ys)-1) for tx in np.linspace(x-d,x+d,20)]
                zz=[(x+d-2*d*k/6,np.interp(x+d-2*d*k/6,xs,ys)+d*.62*np.sin(np.pi*k/6)+(12 if k%2 else -3)) for k in range(1,6)]
                poly(top+zz,"#ffffff",3)
    def wasser(y0,n=3,ph=0):
        for i,c in enumerate(WASSER[jahr][:n]): band(y0+i*(H-y0)/(n+.6),c,0 if i==0 else 4,60+9*i,ph+i*2,5)
        for _ in range(26):
            x,y=rg.uniform(60,1380),rg.uniform(y0+10,H-10); l=rg.uniform(30,90)
            ell(x,y,l/2,2.2,"#d9f1f6" if not winter else "#eef5fa",1)
    def kirche(x,y,s=1):
        v=lambda pts,c,t=5: poly([(x+a*s,y+b*s) for a,b in pts],c,t)
        v([(-29,0),(-29,-42),(29,-42),(29,0)],"#fff4df"); v([(-37,-38),(-19,-62),(21,-62),(37,-38)],"#f8fbfe" if winter else "#d9573f")
        v([(-11,-56),(-11,-90),(11,-90),(11,-56)],"#fff4df"); v([(-16,-86),(0,-122),(16,-86)],"#f8fbfe" if winter else "#d9573f")
        for a in(-18,12): v([(a,-28),(a+8,-28),(a+8,-16),(a,-16)],"#ffd97a" if winter else "#46648f",2)
        v([(-7,0),(-7,-16),(0,-23),(7,-16),(7,0)],"#8a5a3a",2); ell(x,y-74*s,5*s,5*s,"#46648f",2)
    def T(n,x,y,w,flip=False,pose=None):
        if pose is None:
            art=n.replace("../tiere/","")
            yh,p880=TIEFE[ort]; st=HALT.get((ort,art,x),{})
            basis=st.get("basis",y); art_m=MASS[next(k for k in sorted(MASS,key=len,reverse=True) if art.startswith(k))]
            ppm=p880*(basis-yh)/(880-yh); w=max(18,ppm*art_m**.9)
            typ=st.get("typ","wasser" if art.startswith(SCHWIMMT) or (ort in("schilf","fluss") and art in("graureiher","silberreiher","loeffler","rohrdommel","zwergdommel")) else "land")
            x,y=st.get("x",x),st.get("y",y)
            if typ=="wasser":
                ell(x,y+1,w*.62,max(2,w*.045),"#bfe4ee" if not winter else "#e4eff8",0); O[-1][4]["schatten"]=1
            elif typ=="land":
                unter="#86b944"
                for o in reversed(O):
                    if o[0]=="p" and o[3]>=3 and cv2.pointPolygonTest(np.float32(o[1]),(float(x),float(y+3)),False)>=0: unter=o[2]; break
                ell(x,y+1,w*.34,max(1.5,w*.045),"#"+"".join(f"{int(int(unter[i:i+2],16)*.8):02x}" for i in(1,3,5)),0); O[-1][4]["schatten"]=1
            elif typ=="halm":
                poly([(x-2,y+75),(x-1.5,y-6),(x+1.5,y-6),(x+2,y+75)],"#8a7a3a",2)
            elif typ=="ast":
                d=st.get("von",-1); poly([(x+d*w*1.25,y+3),(x-d*w*.55,y),(x-d*w*.55,y+3),(x+d*w*1.25,y+10)],"#6e5244",2); poly([(x+d*w*.5,y+4),(x+d*w*.1,y-7),(x+d*w*.38,y+3)],"#6e5244",1)
            elif typ=="pfahl":
                poly([(x-5,y+46),(x-4,y),(x+4,y),(x+5,y+46)],"#7a5a42",3)
        O.append(("t",n,x,y,w,flip,pose))
    # ---------- Himmel ----------
    for i,c in enumerate(HIMMEL[jahr]): poly([(-20,-20),(W+20,-20),(W+20,H),(-20,H)],c,0) if i==0 else band(130+i*105,c,20,180-i*12,i*1.9,8)
    sx,sy=(430,135) if jahr!="winter" else (430,215); sr=dict(fruehling=50,sommer=62,herbst=54,winter=42)[jahr]
    for k in range(14):
        a=k*np.pi/7+.1; r0,r1=sr+9,sr+(44 if k%2==0 else 28)
        poly([(sx+r0*np.cos(a-.12),sy+r0*np.sin(a-.12)),(sx+r1*np.cos(a),sy+r1*np.sin(a)),(sx+r0*np.cos(a+.12),sy+r0*np.sin(a+.12))],"#ffe08a" if winter else "#ffd25c",4)
    ell(sx,sy,sr,sr,"#ffeaa8" if winter else "#ffdc6e",8); ell(sx,sy,sr*.68,sr*.68,"#ffe29a" if winter else "#ffc547",4)
    wc=P("#ffffff","#ffffff","#fff4e2","#e9eef5")[jahr]
    for x,y,s in((840,150,1),(190,245,.8),(1180,270,.92),(690,380,.48),(1330,90,.55))+(((520,300,.7),(1010,120,.75)) if jahr in("herbst","winter") else ()):
        for dx,dy,r in((-78,8,28),(-42,-14,40),(4,-30,52),(50,-10,42),(84,9,27)): ell(x+dx*s,y+dy*s,r*s,r*s,wc,9)
        poly([(x-80*s,y),(x+86*s,y),(x+86*s,y+36*s),(x-80*s,y+36*s)],wc,9)
    g1,g2,g3=WIESE[jahr]; boden=g2
    # ---------- Landschaften ----------
    if ort=="see":
        berge([(-40,640),(100,575),(250,628),(400,560),(560,640),(700,565),(840,630),(980,585),(1150,548),(1300,615),(1480,570)],BERG2[jahr],640 if winter else 590,7)
        berge([(-40,700),(90,640),(245,545),(400,670),(540,690),(660,605),(820,690),(1000,650),(1230,553),(1380,650),(1480,690)],BERG[jahr],760 if winter else 610,10)
        band(692,g1,18,130,1)
        gehoelz(0,W,lambda x:764+9*np.sin(x/90),5,60,.35 if not herbst else .6)
        band(772,g1,4,90,0,5)
        wasser(794,4)
        if winter:
            poly([(140,800),(620,798),(560,834),(330,842),(180,830)],"#dcebf5",3); poly([(900,800),(1300,800),(1240,828),(1010,820)],"#dcebf5",3)
        for x,f,h in((22,800,175),(80,806,135),(1418,800,185),(1366,806,130)): tanne(x,f,h,t=9)
        poly([(-30,752),(70,745),(150,775),(220,835),(300,920),(-30,920)],g2,14); poly([(-30,815),(110,805),(180,860),(232,920),(-30,920)],g3,10)
        poly([(1470,748),(1360,745),(1280,775),(1215,840),(1150,920),(1470,920)],g2,14); poly([(1470,812),(1330,808),(1262,865),(1222,920),(1470,920)],g3,10)
        baum(108,775,44,7)
        for x,h in((258,110),(284,85),(1182,105),(1158,75),(236,70)): schilf(x,905,h)
        blumen(15,190,790,890,16); blumen(1260,1430,785,890,16)
    elif ort=="wiese":
        berge([(-40,660),(180,590),(360,650),(600,575),(820,660),(1060,600),(1240,650),(1480,590)],BERG2[jahr],660 if winter else 500,7)
        band(660,P("#9ac978","#86b96a","#c58f45","#dbe6f0")[jahr],26,170,2.2)
        gehoelz(0,W,lambda x:690+26*np.sin(x/170+2.2),4,46,.6)
        band(706,g1,22,190,.4,11)
        band(760,P("#c9e05f","#e4c65a","#b98a42","#e6eef6")[jahr],14,230,3.6,9)   # Feld
        if jahr in("sommer","herbst"):
            for i in range(16): poly([(i*95,766+14*np.sin(i*95/230+3.6)),(i*95+12,766+14*np.sin(i*95/230+3.6)),(i*95+60-130,860),(i*95+30-130,860)],"#d3ac3e" if jahr=="sommer" else "#a2743a",2)
        band(808,g2,16,200,1.4,11)
        baum(190,832,78,9); baum(1310,822,92,9); baum(1180,800,46,6)
        band(862,g3,12,150,4.4,11)
        for x in range(20,W,70): gras(x+rg.uniform(-20,20),905,rg.uniform(30,58),g3 if not winter else "#c8b98f")
        blumen(20,1420,815,892,70)
    elif ort=="kueste":
        band(640,WASSER[jahr][0],0,90,0,6)
        for i,c in enumerate(WASSER[jahr][1:]+["#a9dbe2" if not winter else "#c5dae6"]): band(678+i*44,c,6,55+i*14,i*2.4,6)
        for y in(676,719,763):
            for x in range(20,W,130):
                xx=x+rg.uniform(-40,40); ell(xx,y+6*np.sin(xx/55)+rg.uniform(-3,6),rg.uniform(22,46),3,"#f4fbfd",2)
        poly([(1040,645),(1090,624),(1170,618),(1250,628),(1330,645)],P("#7fae58","#6f9f4c","#b48a48","#e8eff6")[jahr],4)
        for x,h in((1150,34),(1182,26),(1210,30)): tanne(x,626,h,t=2)
        sand=P("#f0ddab","#f6e0a4","#e5c890","#e9e3d6")[jahr]
        band(806,"#d6f0ee",12,120,.6,5); band(820,sand,12,130,.9,9)
        if winter: band(850,"#f3f7fb",10,140,2.2,6)
        poly([(-30,690),(80,672),(190,706),(300,775),(420,850),(520,920),(-30,920)],sand,14)
        poly([(1470,700),(1360,690),(1270,735),(1180,820),(1080,920),(1470,920)],sand,14)
        dg=P("#93b95c","#86a94e","#c0a04e","#cdb98a")[jahr]
        for x0,x1,y0,y1 in((0,260,690,800),(1230,1440,705,820)):
            for _ in range(46): x=rg.uniform(x0,x1); gras(x,rg.uniform(max(y0,y0+(x-x0)*.3 if x0==0 else y0+(x1-x)*.25),y1+40),rg.uniform(30,62),dg)
        if winter:
            for x,y in((70,690),(210,735),(1320,712),(1410,700)): ell(x,y+30,55,12,"#f8fbfe",3)
        for x,y,b,h in((600,880,50,34),(668,890,30,20),(960,868,64,44)): stein(x,y,b,h,"#8f9496")
        blumen(20,240,770,880,10 if jahr!="herbst" else 5,6); blumen(1260,1420,790,880,9,6)
        for _ in range(26): ell(rg.uniform(300,1150),rg.uniform(858,895),6,3.5,["#fff3e4","#d99a7a","#b9c4cc"][rg.integers(3)],2)
    elif ort=="wald":
        gehoelz(0,W,lambda x:706+12*np.sin(x/130),4,250,0,.6,(),30)
        gehoelz(0,W,lambda x:748+9*np.sin(x/80),3,150,.4,.3,(),18)
        band(742,g1,14,160,1.2)
        for x in(80,250,1190,1370): busch(x,790+rg.uniform(-10,10),rg.uniform(34,48))
        band(782,g2,18,210,3,11)
        teich(720,846,262,40,"#b8a47c" if not winter else "#dfe6ee",WASSER[jahr][0],WASSER[jahr][2],5)
        for x,y,h in((492,846,40),(515,858,30),(938,836,36),(960,846,46)): schilf(x,y,h,False)
        for x,y,b,h in((566,880,24,16),(880,876,34,22),(904,884,18,11)): stein(x,y,b,h)
        band(884,g3,10,120,.5,10)
        for x,w in((55,62),(1392,74),(150,34),(1272,30)):
            rinde="#6e5244"; poly([(x-w/2-12,905),(x-w/2,830),(x-w*.38,-20),(x+w*.38,-20),(x+w/2,830),(x+w/2+14,905)],rinde,14)
            for y in range(40,800,90): ell(x+rg.uniform(-w*.2,w*.2),y,3,22,"#5a4036",1)
            if winter: ell(x,898,w*.9,14,"#f6fafe",3)
        for x,y,r,s in((0,60,120,1),(150,10,100,1),(1440,70,130,1),(1300,0,110,1)):
            if not winter:
                for _ in range(9):
                    c,c2=LAUB[jahr][rg.integers(3)]; ell(x+rg.uniform(-r,r),y+rg.uniform(-r*.6,r*.7),r*.46,r*.38,c if rg.random()<.6 else c2,8)
        for x in(330,420,1050,1130): gras(x,890,44,P("#5e9c3c","#4c8a34","#b0802c","#b8a87c")[jahr])
        for x,y,r in((356,884,13),(385,896,9),(1095,888,12)):
            if jahr=="herbst": poly([(x-4,y),(x-3,y-r*1.4),(x+3,y-r*1.4),(x+4,y)],"#f6ecd8",3); poly([(x-r*1.3,y-r),(x-r*.7,y-r*2.1),(x,y-r*2.4),(x+r*.7,y-r*2.1),(x+r*1.3,y-r)],"#d8402f",4); ell(x-r*.4,y-r*1.6,2.4,2.4,"#fff3e4",1)
        blumen(200,460,800,878,14 if jahr!="herbst" else 3,6); blumen(980,1240,800,878,14 if jahr!="herbst" else 3,6)
    elif ort=="fluss":
        berge([(-40,560),(140,470),(330,560),(520,590),(720,640),(900,585),(1100,500),(1300,450),(1480,540)],BERG2[jahr],640 if winter else 490,7)
        band(628,P("#8cc06a","#72a956","#c48a3c","#dfe8f1")[jahr],20,170,1)
        gehoelz(0,W,lambda x:674+18*np.sin(x/170+1),5,46,.45)
        band(692,g1,12,210,2,10)
        # Fluss von hinten nach vorn
        li=[(668,694),(640,715),(600,735),(515,762),(380,800),(250,850),(160,920)]
        re_=[(1300,920),(1180,852),(1030,800),(860,770),(740,740),(708,715),(712,694)]
        poly(li+re_,WASSER[jahr][0],6); poly([(682,705),(640,750),(470,830),(330,920),(1080,920),(920,820),(700,745),(700,705)],WASSER[jahr][1],3)
        for _ in range(36):
            y=rg.uniform(712,888); m=np.interp(y,[694,760,920],[690,660,720]); hb=np.interp(y,[694,760,920],[15,110,520])
            ell(m+rg.uniform(-.8,.8)*hb,y,rg.uniform(10,14+hb*.12),2.2,"#e4f5f8",1)
        # Ufer und Steine
        poly([(1470,640),(1390,650),(1310,700),(1300,760),(1230,830),(1470,840)],"#a8896a",9)
        poly([(1470,632),(1385,642),(1300,702),(1340,696),(1470,668)],g2,5); ell(1352,738,13,10,"#4e3a2e",2)
        for x,y,b,h in((470,838,56,40),(545,852,32,24),(920,842,70,48),(330,800,34,22),(790,784,30,20),(1150,878,60,40),(220,880,80,50)): stein(x,y,b,h)
        baum(90,760,66,8); baum(1395,662,50,6); tanne(200,742,130,t=7)
        for x,h in((60,80),(110,60),(1270,60)): schilf(x,850,h)
        blumen(20,300,765,830,16,6); blumen(1330,1420,665,690,4,5)
        # Blick unter Wasser
        poly([(-30,884),(240,878),(520,886),(800,878),(1100,886),(1470,878),(1470,920),(-30,920)],"#3b6f86" if not winter else "#5a7f99",0)
        x_=np.arange(-20,1480,40); poly([*zip(x_,883+3*np.sin(x_/70)),*zip(x_[::-1],879+3*np.sin(x_[::-1]/70))],"#dff3f7",0)
        for x,y,d in((390,896,1),(700,892,-1),(1010,897,1)):
            ell(x,y,20,6,"#d9a24a",1); poly([(x-18*d,y),(x-32*d,y-8),(x-32*d,y+8)],"#c07c30",1); ell(x+12*d,y-1,2,2,"#22303a",0)
    elif ort=="schilf":
        berge([(-40,690),(300,645),(600,688),(900,650),(1200,690),(1480,650)],BERG2[jahr],700 if winter else 400,6)
        band(676,P("#86b873","#6fa464","#b98c46","#d6e2ec")[jahr],8,200,0)
        gehoelz(0,W,lambda x:696+2*np.sin(x/70),4,34,.7,.65)
        wasser(704,4,1)
        sg=P("#a8b95a","#6f9c40","#d1a742","#c6ac74")[jahr]
        def insel(cx,cy,br,h,n,c):
            ell(cx,cy,br,br*.09,"#8c7a48" if not winter else "#e6edf4",4)
            for _ in range(n):
                x=cx+rg.uniform(-br,br)*.9; gras(x,cy+rg.uniform(-4,6),rg.uniform(h*.5,h),c)
            for _ in range(n//6): schilf(cx+rg.uniform(-br,br)*.8,cy,rg.uniform(h*.8,h*1.25))
        insel(190,728,190,87,55,sg); insel(1180,724,240,80,66,sg); insel(640,716,90,46,24,sg)
        insel(60,800,200,192,61,sg); insel(1390,808,210,224,66,sg); insel(330,760,90,93,26,sg); insel(1090,766,80,85,22,sg)
        if winter: poly([(420,740),(820,736),(760,778),(520,784)],"#dcebf5",3)
        insel(40,910,190,304,50,sg); insel(1410,912,190,320,50,sg)
        if jahr in("fruehling","sommer"):
            for x,y in((470,852),(520,872),(430,880),(930,868),(985,846),(1040,880),(760,884)):
                ell(x,y,24,8,"#4e9c4a",2)
                if x%2==0: ell(x,y-5,9,5,"#ffffff" if x>600 else "#ffd94a",2)
    elif ort=="alpen":
        berge([(-60,520),(90,430),(200,500),(330,400),(450,520),(560,455),(690,540),(800,410),(930,515),(1060,330),(1190,500),(1300,430),(1500,520)],BERG2[jahr],P(610,505,520,760)[jahr],7)
        berge([(-60,640),(40,560),(170,610),(300,520),(420,640),(520,590),(640,360),(770,620),(880,545),(1000,640),(1120,590),(1270,470),(1400,610),(1500,570)],BERG[jahr],P(630,470,530,800)[jahr],11)
        for x,y,br in((360,590,120),(760,560,150),(1230,620,110)): poly([(x,y),(x+br*.9,y+150),(x-br,y+150)],"#c9c5bb" if not winter else "#eef3f8",6)
        a1,a2,a3=P(["#c3d98a","#a6c668","#8ab04e"],["#a9c878","#93bd5c","#78aa46"],["#d2b662","#b89a48","#957f38"],["#f2f6fa","#e3ebf4","#d2deec"])[jahr]
        band(668,a1,16,150,2.1,10)
        lae=P("#8fc35a","#3f7a50","#e8b32e",None)[jahr]
        gehoelz(0,W,lambda x:708+10*np.sin(x/70),4,42,0,.6,((800,960),),14,lae)
        band(712,a2,20,170,.4,12)
        teich(690,776,285,42,"#d9d6c8" if not winter else "#c9d6e4","#3f93ba" if not winter else "#d3e6f3","#63b0cc" if not winter else "#e6f1f9",21)
        for x,y,b,h in((430,790,30,22),(462,800,18,12),(905,764,26,20),(870,806,34,18),(600,810,14,9)): stein(x,y,b,h)
        if jahr=="fruehling":
            for x,y,a in((430,730,90),(1000,742,120),(880,700,60),(150,790,80),(620,860,70)): ell(x,y,a,a*.16,"#f8fbfe",4)
        band(822,a2 if not winter else a1,14,190,3.3,12)
        stein(232,852,120,188); stein(96,860,84,150,"#a3a5a2")
        for x,f,h in((1420,830,230),(1362,806,150),(20,885,160)): tanne(x,f,h,lae if x==1362 and lae else None,9)
        stein(1140,868,80,62); stein(1240,860,62,70); stein(395,896,62,40)
        band(872,a3,9,120,1.2,10)
        for x in range(30,W,90): busch(x+rg.uniform(-20,20),905,rg.uniform(18,28)) if 420<x<1060 and False else None
        blumen(10,1430,846,892,60 if jahr in("fruehling","sommer") else 14,6)
    # ---------- Tiere ----------
    f,s,h,w=(jahr==j for j in JAHRE)
    def fl(n,x,y,br,flip=False,fr=0): T(n,x,y,br,flip,f"0.{fr}")
    if ort=="see":
        if w:
            for a in(("hoeckerschwan",560,860,92),("stockente",820,868,88),("stockente-w",910,884,84),("blaesshuhn",690,826,46,True),("gaensesaeger",440,832,62),("schellente",1000,822,48,True),("graureiher",1160,878,92,True),("rotkehlchen",86,752,42),("hoeckerschwan",640,844,76)): T(*a)
            fl("lachmoewe-winter",900,300,56,True,4); fl("lachmoewe-winter",985,335,44,True,1)
        elif h:
            for a in(("stockente",420,870,88),("stockente-w",330,884,84),("haubentaucher-winter",660,822,46),("blaesshuhn",760,830,50,True),("blaesshuhn",815,846,54,True),("hoeckerschwan",560,846,84),("graureiher",1160,878,96,True),("nilgans",1300,790,66,True),("eichelhaeher",96,702,48)): T(*a)
            for i,(x,y) in enumerate(((820,250),(880,278),(940,306),(1000,336),(880,222),(950,196),(1010,170))): fl("graugans",x,y,58,False,(i*2)%9)
        else:
            for a in(("hoeckerschwan",590,846,86),("hoeckerschwan",500,858,92),("stockente",390,878,88),("stockente-w",310,888,84),("haubentaucher",700,818,48,True),("haubentaucher",750,822,46),("graureiher",1165,878,96,True),("eisvogel",262,800,38),("nilgans",1300,790,66,True),("nilgans",1352,780,58,True)): T(*a)
            if f:
                for x,y,br in((680,864,34),(712,870,30),(740,862,32)): T("kueken",x,y,br,True)
                T("stockente-w",790,874,80,True); fl("rauchschwalbe",900,330,44,True,4); fl("rauchschwalbe",1060,420,36,True,0)
            else:
                T("kueken-haubentaucher",802,826,24)
                fl("lachmoewe",900,300,52,True,4); fl("lachmoewe",990,338,40,True,1)
    elif ort=="wiese":
        if w:
            for a in(("../tiere/fuchs-winter",520,866,190),("../tiere/reh-winter",920,800,120,True),("../tiere/reh-w-winter",1030,796,110,True),("goldammer-winter",300,740,40),("rabenkraehe",760,838,70,True),("rabenkraehe",830,872,76),("../tiere/hase",1110,884,100,True),("buntspecht",1296,740,38)): T(*a)
            fl("maeusebussard",900,300,130,False,2)
        elif h:
            for a in(("../tiere/reh",900,800,130),("../tiere/feldhamster",560,874,80),("fasan",420,860,130),("fasan-w",310,866,100),("star",200,702,34),("star",235,715,32,True),("star",168,724,32),("../tiere/hase",1010,870,105,True),("rebhuhn",700,884,62)): T(*a)
            for i,(x,y) in enumerate(((760,240),(830,270),(900,300),(970,332),(840,215),(915,190))): fl("kranich-pracht",x,y,70,False,(i*2)%9)
        else:
            for a in(("weissstorch",660,842,105),("weissstorch",760,822,80,True),("../tiere/hase",470,878,105),("../tiere/reh",960,796,122,True),("fasan",1060,876,130,True),("goldammer",208,710,38),("neuntoeter",1160,734,34)): T(*a)
            if f: T("../tiere/reh-kitz",1040,800,62,True); T("kiebitz",360,848,66); fl("feldlerche",640,330,40,False,2); fl("feldlerche",720,450,30,True,5)
            else: T("wiedehopf",300,880,66); T("schafstelze",840,886,46,True); fl("rotmilan",900,300,140,False,2); fl("mauersegler",660,420,44,True,4); fl("mauersegler",600,360,36,True,0)
    elif ort=="kueste":
        T("../tiere/seehund",962,832,130,True)
        if w:
            for a in(("../tiere/kegelrobbe",420,870,170),("../tiere/kegelrobbe-jung",560,884,90,True),("sanderling-winter",720,868,42),("sanderling-winter",765,874,40),("silbermoewe-winter",600,846,66),("eiderente",760,760,66),("eiderente-w",840,772,58),("schneeammer",170,690,40),("austernfischer-winter",860,884,66,True)): T(*a)
            fl("silbermoewe-winter",900,300,100,False,4); fl("sturmmoewe-winter",680,420,66,True,1)
        elif h:
            for a in(("alpenstrandlaeufer-winter",560,866,40),("alpenstrandlaeufer-winter",600,874,38),("alpenstrandlaeufer-winter",642,862,40,True),("austernfischer",780,880,72),("brachvogel",420,868,94),("silbermoewe",600,846,66,True),("../tiere/seehund",360,872,140),("kormoran",668,870,70,True),("pfeifente",760,764,54),("pfeifente-w",820,772,50)): T(*a)
            for i,(x,y) in enumerate(((760,230),(820,262),(880,296),(940,328),(1000,358),(850,208),(930,182),(1010,160))): fl("ringelgans",x,y,52,True,(i*2)%9)
        else:
            for a in(("austernfischer",780,880,72),("austernfischer",860,886,68,True),("brandgans",470,866,96),("brandgans",380,872,90),("silbermoewe",600,846,66,True),("saebelschnaebler",700,868,76),("sandregenpfeifer",1040,880,40,True)): T(*a)
            if f: T("eiderente",760,762,68); T("eiderente-w",840,774,60); fl("kuestenseeschwalbe",700,400,70,False,4)
            else: T("../tiere/schweinswal",640,748,110); T("sandregenpfeifer-jung",1080,884,26,True); T("austernfischer-jung",900,888,34,True); fl("basstoelpel",640,330,90,False,2)
            fl("lachmoewe",900,300,62,True,4); fl("silbermoewe",1040,420,80,True,1); fl("lachmoewe",1000,260,40,True,6)
    elif ort=="wald":
        if w:
            for a in(("../tiere/hirsch-winter",520,846,180),("../tiere/hirsch-w-winter",390,828,140),("../tiere/fuchs-winter",960,880,165,True),("../tiere/eichhoernchen-winter",178,640,66),("gimpel",268,745,44),("gimpel-w",315,757,40,True),("../tiere/wildschwein",1150,842,150,True),("buntspecht",1370,420,48,True),("kohlmeise",1236,770,36,True)): T(*a)
            fl("kolkrabe",820,250,90,False,2)
        elif h:
            for a in(("../tiere/hirsch",520,848,220),("../tiere/hirsch-w",370,826,135),("../tiere/wildschwein",1000,868,160,True),("../tiere/wildschwein-w",1130,852,140,True),("../tiere/eichhoernchen",178,640,66),("eichelhaeher",262,750,62),("buntspecht",1370,420,48,True),("../tiere/dachs",860,892,120)): T(*a)
            fl("waldkauz",780,280,80,False,2)
        else:
            for a in(("../tiere/reh",520,836,150),("../tiere/eichhoernchen",178,640,66),("buntspecht",1370,420,48,True),("schwarzspecht",80,300,54),("buchfink",268,748,40),("waldkauz",1255,300,60,True)): T(*a)
            if f: T("../tiere/reh-kitz",610,842,70,True); T("../tiere/wildschwein-w-sommer",1060,860,140,True); T("../tiere/wildschwein-jung",960,882,66,True); T("../tiere/wildschwein-jung",900,890,60); T("rotkehlchen",340,870,44); T("stockente",690,856,74); T("stockente-w",780,860,70,True)
            else: T("../tiere/hirsch-bast",1050,842,180,True); T("../tiere/waschbaer",920,892,110,True); T("pirol",1160,760,50,True); T("../tiere/fuchs",360,884,140)
    elif ort=="fluss":
        T("wasseramsel",470,800,48); T("graureiher",780,800,66,True)
        if w:
            for a in(("../tiere/otter",920,798,130,True),("stockente",600,858,80),("stockente-w",680,872,76),("eisvogel",94,736,34),("gebirgsstelze-winter",545,828,50),("gaensesaeger",760,846,80,True),("zwergtaucher-winter",850,880,48),("zaunkoenig",225,832,36)): T(*a)
        elif h:
            for a in(("../tiere/biber",920,798,130,True),("stockente",620,862,80),("stockente-w",540,884,76),("eisvogel",94,736,34),("gebirgsstelze-winter",545,828,50),("../tiere/nutria",1150,840,110,True),("gaensesaeger-w",790,852,80,True)): T(*a)
        else:
            for a in(("../tiere/otter" if f else "../tiere/biber",920,798,130,True),("eisvogel",94,736,34),("gebirgsstelze",545,828,56),("stockente",640,862,78),("uferschwalbe",1352,744,28,True),("flussuferlaeufer",330,778,44),("../tiere/wasserspitzmaus",1150,838,60,True)): T(*a)
            if f: T("gaensesaeger-w",780,850,84,True); T("kueken",860,856,28,True); T("kueken",895,862,26,True); T("kueken",928,854,28,True); fl("rauchschwalbe",820,420,42,True,4)
            else: T("gaensesaeger-schlicht",780,850,80,True); fl("eisvogel",640,760,70,False,3); fl("mauersegler",820,300,48,True,4)
    elif ort=="schilf":
        if w:
            for a in(("rohrdommel",300,800,105),("bartmeise",214,682,36),("bartmeise-w",1200,676,32,True),("stockente",620,846,84),("krickente",760,830,62,True),("silberreiher",1070,800,100,True),("blaesshuhn",900,868,64,True),("singschwan",520,790,80),("singschwan",610,800,76,True)): T(*a)
            fl("kornweihe",850,300,120,False,2)
        elif h:
            for a in(("silberreiher",1070,802,105,True),("graureiher",330,780,84),("bartmeise",214,682,36),("loeffelente",640,850,74),("krickente",740,836,60,True),("zwergtaucher-winter",860,870,44),("blaesshuhn",540,814,50),("../tiere/nutria",930,800,110,True)): T(*a)
            for i in range(14): fl("star",720+rg.uniform(0,300),220+rg.uniform(0,170),rg.uniform(20,32),False,int(rg.integers(9)))
            for i,(x,y) in enumerate(((330,330),(400,362),(470,392))): fl("kranich-pracht",x,y,80,False,i*3)
        else:
            for a in(("rohrdommel" if f else "zwergdommel",300,800,105 if f else 70),("teichrohrsaenger" if s else "blaukehlchen",214,686,40),("rohrammer",1198,676,40,True),("haubentaucher",640,830,66),("haubentaucher",730,836,62,True),("blaesshuhn",880,868,62,True),("zwergtaucher",540,800,40),("graureiher",1080,800,90,True),("stockente",420,874,80)): T(*a)
            if f: T("kueken-blaesshuhn",950,872,26,True); T("kueken-blaesshuhn",982,878,24,True); fl("rohrweihe",850,300,120,False,2)
            else: T("drosselrohrsaenger",1300,690,42,True); T("loeffler",950,794,90); fl("flussseeschwalbe",760,340,76,True,4); fl("rauchschwalbe",920,450,40,False,1)
    elif ort=="alpen":
        if w:
            for a in(("../tiere/steinbock-winter",238,668,150),("../tiere/steinbock-w-winter",96,713,105),("../tiere/gaemse-winter",850,700,66,True),("../tiere/gaemse-winter",920,712,56,True),("../tiere/schneehase-winter",560,872,90),("alpenschneehuhn-winter",398,857,64),("alpendohle",1140,808,60,True),("alpendohle",1240,790,56,True),("schneesperling-winter",780,884,42,True)): T(*a)
        else:
            z="-herbst" if h else ""
            for a in(("../tiere/steinbock",238,668,150),("../tiere/steinbock-w",96,713,105),("../tiere/gaemse",850,700,66,True),("../tiere/gaemse",915,710,58,True),("../tiere/murmeltier",1140,806,94,True),("alpenschneehuhn"+z,398,857,64),("alpendohle",1330,700,52,True)): T(*a)
            if f: T("../tiere/schneehase-wechsel",560,878,90); T("../tiere/steinbock-jung",170,690,70); T("birkhuhn",1000,862,90,True); T("../tiere/murmeltier",1240,792,74,True)
            elif s: T("../tiere/steinbock-jung",170,690,70); T("../tiere/murmeltier",1240,792,74,True); T("../tiere/schneemaus",780,884,50,True); T("bergpieper",560,878,44)
            else: T("../tiere/murmeltier",1240,792,80,True); T("tannenhaeher",560,878,66); T("steinhuhn",780,884,66,True)
        fl("steinadler",820,270,150,False,2) if not h else fl("bartgeier",820,270,190,False,2)
        for x,y,br,fr in((960,330,42,4),(1015,362,36,0),(1070,318,30,5)): fl("alpendohle",x,y,br,True,fr)
    # Wetter
    if winter:
        for _ in range(170):
            x,y=rg.uniform(0,W),rg.uniform(0,H); r=rg.uniform(1.8,4.2); O.append(("f",x,y,r,"#ffffff"))
    if herbst:
        for _ in range(46):
            x,y=rg.uniform(0,W),rg.uniform(380,880); a=rg.uniform(0,3); c=["#e8862e","#c94f2c","#ecb92f"][rg.integers(3)]
            O.append(("p",[(x+8*np.cos(a+q)*(1 if k%2==0 else .45),y+8*np.sin(a+q)*(1 if k%2==0 else .45)) for k,q in enumerate(np.linspace(0,6.28,7)[:6])],c,3,{}))
    return O

# ---------- Papier ----------
def bgr(c): return np.array([int(c[i:i+2],16) for i in(5,3,1)],np.float32)/255
rr=np.random.default_rng(1)
TOOTH=cv2.GaussianBlur(rr.normal(size=(H,W)).astype(np.float32),(0,0),1.1)*.03+cv2.GaussianBlur(rr.normal(size=(H,W)).astype(np.float32),(0,0),sigmaX=5,sigmaY=.8)*.018
def schicht(b,m,x0,y0,farbe,t,al=None):
    h,w=m.shape; X0,Y0,X1,Y1=max(x0,0),max(y0,0),min(x0+w,W),min(y0+h,H)
    if X1<=X0 or Y1<=Y0: return
    a=m[Y0-y0:Y1-y0,X0-x0:X1-x0]; reg=b[Y0:Y1,X0:X1]
    if t>0:
        dx,dy=max(1,int(t*.55)),max(1,int(t))
        sh=cv2.copyMakeBorder(a,dy,0,dx,0,cv2.BORDER_REPLICATE)[:a.shape[0],:a.shape[1]]
        sh=cv2.GaussianBlur(sh,(0,0),t*.6)
        reg*=1-.34*(sh*(1-a))[...,None]
    c=farbe*(1+TOOTH[Y0:Y1,X0:X1,None]) if farbe.ndim==1 else farbe[Y0-y0:Y1-y0,X0-x0:X1-x0]+TOOTH[Y0:Y1,X0:X1,None]*.6
    if t>=2:
        lit=np.clip(a-np.roll(a,(3,2),(0,1)),0,1); c=c+lit[...,None]*.2
    reg[:]=reg*(1-a[...,None])+np.clip(c,0,1)*a[...,None]
from tiere_stil import tierbild
def papier(ort,jahr):
    b=np.zeros((H,W,3),np.float32)
    for o in szene(ort,jahr):
        if o[0]=="p":
            _,p,c,t,k=o; p=np.array(p); x0,y0=np.floor(p.min(0)).astype(int)-int(t*4)-4; x1,y1=np.ceil(p.max(0)).astype(int)+int(t*4)+4
            x0,y0=max(x0,-30),max(y0,-30); x1,y1=min(x1,W+30),min(y1,H+30)
            if x1<=x0 or y1<=y0: continue
            m=np.zeros((y1-y0,x1-x0),np.float32); cv2.fillPoly(m,[np.int32((p-[x0,y0])*8)],1,cv2.LINE_AA,3)
            schicht(b,m,x0,y0,bgr(c),t)
        elif o[0]=="f":
            _,x,y,r,c=o; cv2.circle(b,(int(x),int(y)),int(r),bgr(c).tolist(),-1,cv2.LINE_AA)
        else:
            rgb,al,x0,y0=tierbild(*o[1:],False)
            schicht(b,al.astype(np.float32),x0,y0,rgb.astype(np.float32),4)
    return (np.clip(b,0,1)*255).astype(np.uint8)
# ---------- Pixel ----------
BY=np.tile((np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])+.5)/16,(57,90))[:225,:360]
def pixel(ort,jahr):
    w,h=360,225; b=np.zeros((h,w,3),np.uint8); rn=np.random.default_rng(4).random((h,w))
    himmel=True
    for o in szene(ort,jahr):
        if o[0]=="p":
            _,p,c,t,k=o; q=np.int32(np.round(np.array(p)/4)); m=np.zeros((h,w),np.uint8); cv2.fillPoly(m,[q],1); m=m.astype(bool)
            if not m.any(): continue
            col=(bgr(c)*255).astype(np.uint8); ys=np.nonzero(m.any(1))[0]; n=m.sum()
            weit=n>2500
            b[m]=col
            oben=m&~np.roll(m,1,0); oben[0]=False
            if n>18:
                if t>=9 and weit and ys[0]>20:  # weicher Übergang und Textur im Gelände
                    yy=np.arange(h)[:,None]; tiefe=yy-np.argmax(m,0)[None,:]
                    b[m&(BY<.55-tiefe/10)]=np.clip(col*1.13,0,255).astype(np.uint8)
                    b[m&(rn<.045)]=(col*.86).astype(np.uint8)
                    b[m&(rn>.975)]=np.clip(col*1.18,0,255).astype(np.uint8)
                if t>=2: b[oben]=np.clip(col*.6+np.array([255,255,255])*.4,0,255).astype(np.uint8) if t>=8 else np.clip(col*1.16,0,255).astype(np.uint8)
                if 3<=t and n<2500:
                    b[m&~np.roll(m,-1,0)]=(col*.72).astype(np.uint8); b[m&~np.roll(m,-1,1)]=(col*.8).astype(np.uint8)
            if 0<t and himmel and ys[0]>20 and ys[0]<140 and weit:   # Dither am Himmelsband
                yy=np.arange(h)[:,None]; tiefe=yy-np.argmax(m,0)[None,:]
        elif o[0]=="f":
            _,x,y,r,c=o; X,Y=int(x/4),int(y/4)
            if 0<=X<w and 0<=Y<h: b[Y,X]=255
        else:
            rgb,al,x0,y0=tierbild(*o[1:],True)
            ys,xs=np.nonzero(al>0); X=xs+x0; Y=ys+y0; ok=(X>=0)&(X<w)&(Y>=0)&(Y<h)
            b[Y[ok],X[ok]]=(rgb[ys[ok],xs[ok]]*255).astype(np.uint8)
    return cv2.resize(b,(W,H),interpolation=cv2.INTER_NEAREST)
def lauf(a):
    stil,o,j=a; img=(papier if stil=="papier" else pixel)(o,j)
    cv2.imwrite(f"w/{stil}-{o}-{j}.png",img); return a
def schrift(g):
    return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",g)
def blaetter():
    Z="/mnt/project-files/startseite-see-stile/alle"; import os; os.makedirs(Z,exist_ok=True)
    for stil,titel in(("papier","Papierschnitt"),("pixel","Pixelbild")):
        tw,th,g,lx,ty=576,360,10,130,56
        o=Image.new("RGB",(lx+4*(tw+g),ty+7*(th+g)),"white"); d=ImageDraw.Draw(o)
        for i,j in enumerate(JAHRE): d.text((lx+i*(tw+g)+tw//2,ty//2),JN[j],"#222",schrift(30),anchor="mm")
        for r,ort in enumerate(ORTE):
            d.text((lx//2,ty+r*(th+g)+th//2),NAMEN[ort],"#222",schrift(28),anchor="mm")
            for i,j in enumerate(JAHRE):
                im=Image.open(f"w/{stil}-{ort}-{j}.png").convert("RGB")
                im.save(f"{Z}/{stil}-{ort}-{j}.{'png' if stil=='pixel' else 'jpg'}",quality=92)
                o.paste(im.resize((tw,th),Image.NEAREST if False else Image.LANCZOS),(lx+i*(tw+g),ty+r*(th+g)))
        o.save(f"{Z}/uebersicht-{stil}.jpg",quality=88)
if __name__=="__main__":
    was=sys.argv[1:] 
    A=[(s,o,j) for s in("papier","pixel") for o in ORTE for j in JAHRE if not was or o in was or j in was]
    with Pool(3) as p:
        for _ in p.imap_unordered(lauf,A): pass
    if not was: blaetter()
    print(len(A))
