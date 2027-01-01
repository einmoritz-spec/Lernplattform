import numpy as np, math, datetime as dt, os, sys
from multiprocessing import Pool
from PIL import Image, ImageDraw
import welten as W_
RAD=math.pi/180
TAG=dict(fruehling=(2027,4,15,2),sommer=(2027,7,15,2),herbst=(2027,10,15,2),winter=(2027,1,15,1))
ZEITEN=["morgen","mittag","abend","nacht"]
def sonne(j,zeit):
    y,m,d,tz=TAG[j]; n=dt.date(y,m,d).timetuple().tm_yday
    dek=-23.44*math.cos(RAD*360/365*(n+10))*RAD; b=RAD*360/365*(n-81); phi=51*RAD
    mittag=12+tz-10/15-(9.87*math.sin(2*b)-7.53*math.cos(b)-1.5*math.sin(b))/60
    halb=math.acos((math.sin(-.83*RAD)-math.sin(phi)*math.sin(dek))/(math.cos(phi)*math.cos(dek)))/RAD/15
    auf,unter=mittag-halb,mittag+halb
    h=dict(morgen=auf+1,mittag=mittag,abend=unter-.6,nacht=23.5 if j=="sommer" else 22)[zeit]
    el=lambda de,H: math.asin(math.sin(phi)*math.sin(de)+math.cos(phi)*math.cos(de)*math.cos(H*RAD))/RAD
    # Mond: Alter seit Neumond 6.1.2000 18:14 UTC
    alter=((dt.datetime(y,m,d)+dt.timedelta(hours=h-tz)-dt.datetime(2000,1,6,18,14)).total_seconds()/86400/29.530589)%1
    Hs=(h-mittag)*15; Hm=(Hs-alter*360+180)%360-180
    lam=(280.46+.9856*(n+(dt.date(y,m,d)-dt.date(y,1,1)).days*0))*RAD+alter*2*math.pi
    dm=math.asin(math.sin(23.44*RAD)*math.sin(lam))
    return dict(h=h,el=el(dek,Hs),H=Hs,alter=alter,mel=el(dm,Hm),Hm=Hm,text=f"{d}.{m}. {int(h)}:{int(h%1*60):02d}")
def ort_xy(H,elev): return float(np.clip(720+H/125*600,110,1330)), 565-max(elev,0)/62*470
HIMMEL=dict(morgen=["#6f93c8","#93a9d4","#bcc0dc","#eccbc8","#ffd9ae"],abend=["#4d5f9e","#7a70a8","#b47f9f","#f0946f","#ffbd73"],nacht=["#0a1230","#101b3e","#18264d","#22335c","#2c3f69"])
MUL=dict(morgen=(1.0,.90,.85),mittag=(1,1,1),abend=(.95,.74,.64),nacht=(.30,.38,.60))
def mal(c,m):
    return "#"+"".join(f"{min(255,round(int(c[i:i+2],16)*k)):02x}" for i,k in zip((1,3,5),m))
def kreis(x,y,r): return [(x+r*math.cos(a),y+r*math.sin(a)) for a in np.linspace(0,2*math.pi,36)]
def mond(x,y,r,alter):
    w=alter*2*math.pi; wx=w if w<=math.pi else 2*math.pi-w; s=1 if w<=math.pi else -1
    t=np.linspace(-math.pi/2,math.pi/2,30)
    p=[(x+s*r*math.cos(a),y+r*math.sin(a)) for a in t]+[(x+s*r*math.cos(wx)*math.cos(a),y+r*math.sin(a)) for a in t[::-1]]
    return [("p",kreis(x,y,r),"#2b3a62",0,{}),("p",p,"#f4f0d8",2,{})]
def bau(ort,j,zeit,alt):
    O=alt(ort,j); S=sonne(j,zeit)
    # Himmelsbänder sind die ersten fünf, danach Strahlen und Scheibe, dann Wolken (neun Teile je Wolke)
    himmel,rest=O[:5],O[5+16:]
    if zeit!="mittag": himmel=[(o[0],o[1],HIMMEL[zeit][i])+o[3:] for i,o in enumerate(himmel)]
    gestirn=[]
    if zeit=="nacht":
        g=np.random.default_rng(9)
        gestirn=[("f",float(g.uniform(0,1440)),float(g.uniform(0,560)),float(g.choice([1,1,1.5,2.2])),"#ffffff") for _ in range(150)]
        if S["mel"]>3:
            mx,my=ort_xy(S["Hm"],S["mel"]); gestirn+=mond(mx,my,46,S["alter"])
    else:
        sx,sy=ort_xy(S["H"],S["el"]); tief=S["el"]<14
        for k in range(14):
            a=k*math.pi/7+.1; r0,r1=62,(94 if k%2==0 else 80)
            gestirn.append(("p",[(sx+r0*math.cos(a-.12),sy+r0*math.sin(a-.12)),(sx+r1*math.cos(a),sy+r1*math.sin(a)),(sx+r0*math.cos(a+.12),sy+r0*math.sin(a+.12))],"#ffb45a" if tief else "#ffd25c",4,{}))
        gestirn+=[("p",kreis(sx,sy,53),"#ffb866" if tief else "#ffdc6e",8,{}),("p",kreis(sx,sy,36),"#ff9a4a" if tief else "#ffc547",4,{})]
    m=MUL[zeit]
    rest=[(o[0],o[1],mal(o[2],m))+o[3:] if o[0]=="p" else o for o in rest
          if not (zeit=="nacht" and o[0]=="t" and o[6] is not None)]
    k=0
    while k<len(rest) and rest[k][0]=="p" and rest[k][3]==9: k+=1
    return himmel+rest[:k]+gestirn+rest[k:]
alt_szene=W_.szene; alt_tier=W_.tierbild
JETZT=["mittag"]
W_.szene=lambda o,j: bau(o,j,JETZT[0],alt_szene)
def tier(*a):
    rgb,al,x,y=alt_tier(*a); return np.clip(rgb*np.array(MUL[JETZT[0]],np.float32)[::-1],0,1).astype(np.float32),al,x,y
W_.tierbild=tier
def lauf(a):
    s,o,j,z=a; JETZT[0]=z
    img=(W_.papier if s=="papier" else W_.pixel)(o,j)
    Image.fromarray(img[...,::-1]).save(f"wz/{s}-{o}-{j}-{z}.png"); return 1
def blatt(datei,zeilen,namen,lade,kopf):
    tw,th,g,lx,ty=576,360,10,170,56
    o=Image.new("RGB",(lx+4*(tw+g),ty+len(zeilen)*(th+g)),"white"); d=ImageDraw.Draw(o)
    for i,k in enumerate(kopf): d.text((lx+i*(tw+g)+tw//2,ty//2),k,"#222",W_.schrift(30),anchor="mm")
    for r,(z,n) in enumerate(zip(zeilen,namen)):
        d.text((lx//2,ty+r*(th+g)+th//2),n,"#222",W_.schrift(24),anchor="mm",align="center")
        for i,zt in enumerate(ZEITEN):
            x,y=lx+i*(tw+g),ty+r*(th+g)
            o.paste(Image.open(lade(z,zt)).resize((tw,th),Image.LANCZOS),(x,y))
            d.text((x+8,y+th-8),sonne(z[1],zt)["text"],"white",W_.schrift(18),anchor="ls",stroke_width=2,stroke_fill="black")
    o.save(datei,quality=88)
if __name__=="__main__":
    os.makedirs("wz",exist_ok=True); Z="/mnt/project-files/startseite-see-stile/tageszeiten"; os.makedirs(Z,exist_ok=True)
    A=[(s,o,j,z) for s in("papier","pixel") for o in W_.ORTE for j in W_.JAHRE for z in ZEITEN]
    with Pool(3) as p: print(sum(p.map(lauf,A)))
    for a in A:
        s,o,j,z=a; Image.open(f"wz/{s}-{o}-{j}-{z}.png").convert("RGB").save(f"{Z}/{s}-{o}-{j}-{z}.jpg",quality=90)
    K=["Morgen","Mittag","Abend","Nacht"]
    for s in("papier","pixel"):
        blatt(f"{Z}/uebersicht-see-{s}.jpg",[("see",j) for j in W_.JAHRE],[W_.JN[j] for j in W_.JAHRE],lambda z,t:f"wz/{s}-{z[0]}-{z[1]}-{t}.png",K)
        blatt(f"{Z}/uebersicht-orte-{s}.jpg",[(o,"sommer") for o in W_.ORTE],[W_.NAMEN[o] for o in W_.ORTE],lambda z,t:f"wz/{s}-{z[0]}-{z[1]}-{t}.png",K)
    for j in W_.JAHRE:
        S=sonne(j,"nacht"); print(j,S["text"],"alter",round(S["alter"]*29.53,1),"mondhöhe",round(S["mel"]))
