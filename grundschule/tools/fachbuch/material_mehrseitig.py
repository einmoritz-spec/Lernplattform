import sys,json,subprocess,os
# mats2.py ref "Titel" seite1 seite2 ...  (mehrseitiges Material: ein PDF, mehrere PNGs)
ref,titel,pgs=sys.argv[1],sys.argv[2],[int(x) for x in sys.argv[3:]]
R="/home/claude/Lernplattform/grundschule/"
tmp=[]
bilder=[]
for i,pg in enumerate(pgs,1):
    f=f"/tmp/m_{ref}_{pg}.pdf"; subprocess.run(["pdfseparate","-f",str(pg),"-l",str(pg),"mat.pdf",f],check=True); tmp.append(f)
    n=f"bilder/material/lkbm-{ref}-{i}"; subprocess.run(["pdftoppm","-f",str(pg),"-l",str(pg),"-r","300","-png","-singlefile","mat.pdf",R+n],check=True); bilder.append(n+".png")
import pypdf; w=pypdf.PdfWriter(); [w.append(pypdf.PdfReader(t)) for t in tmp]; w.write(R+f"bilder/material/lkbm-{ref}.pdf")
m=json.load(open(R+"daten/material.json",encoding="utf-8")); m[ref]={"titel":titel,"bild":bilder[0],"bilder":bilder}
json.dump(m,open(R+"daten/material.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
l=json.load(open(R+"daten/literatur.json",encoding="utf-8"))
for b in l:
    if b["id"]=="lkbm": b["material"][ref]=pgs[0]
json.dump(l,open(R+"daten/literatur.json","w",encoding="utf-8"),ensure_ascii=False,indent=2)
for p in (R+f"bilder/material/lkbm-{ref}.png",):
    if os.path.exists(p): os.remove(p)
print(ref,"ok",len(pgs))
