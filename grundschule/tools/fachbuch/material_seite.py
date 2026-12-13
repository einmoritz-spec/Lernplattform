import sys,json,subprocess
# mats.py ref pdfseite "Titel"
ref,pg,titel=sys.argv[1],sys.argv[2],sys.argv[3]
R="/home/claude/Lernplattform/grundschule/"
subprocess.run(["pdfseparate","-f",pg,"-l",pg,"mat.pdf",R+f"bilder/material/lkbm-{ref}.pdf"],stderr=subprocess.DEVNULL)
subprocess.run(["pdftoppm","-f",pg,"-l",pg,"-r","300","-png","-singlefile","mat.pdf",R+f"bilder/material/lkbm-{ref}"])
m=json.load(open(R+"daten/material.json",encoding="utf-8")); m[ref]={"titel":titel,"bild":f"bilder/material/lkbm-{ref}.png"}
json.dump(m,open(R+"daten/material.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
l=json.load(open(R+"daten/literatur.json",encoding="utf-8"))
for b in l:
    if b["id"]=="lkbm": b["material"][ref]=int(pg)
json.dump(l,open(R+"daten/literatur.json","w",encoding="utf-8"),ensure_ascii=False,indent=2)
print(ref,"ok")
