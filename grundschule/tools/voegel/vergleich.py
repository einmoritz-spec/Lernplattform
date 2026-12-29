#!/usr/bin/env python3
"""Vergleichsfotos von Wikimedia Commons (nur zum Ansehen, nichts davon kommt in die App).
Aufruf: python3 ref.py "Netta rufina" [anzahl] [ordner] ; Name einer Commons-Kategorie. Immer nur einer zur Zeit (Sperrdatei), mit Pause."""
import sys,re,html,urllib.request,urllib.parse,time,os,fcntl
from PIL import Image
import io
kat=sys.argv[1]; n=int(sys.argv[2]) if len(sys.argv)>2 else 6; ziel=sys.argv[3] if len(sys.argv)>3 else '/tmp/ref'
os.makedirs(ziel,exist_ok=True); UA={'User-Agent':'GrundschulLernplattform/1.0 (https://einmoritz-spec.github.io/)'}
def hol(u):
    with open('/tmp/ref.lock','w') as f:
        fcntl.flock(f,fcntl.LOCK_EX)
        for v in range(4):
            try:
                d=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30).read(); time.sleep(.7); return d
            except urllib.error.HTTPError as e:
                if e.code==404: raise
                time.sleep(int(e.headers.get('Retry-After') or 5*(v+1)))
    raise SystemExit('nicht erreichbar: '+u)
try: s=hol('https://commons.wikimedia.org/wiki/Category:'+urllib.parse.quote(kat.replace(' ','_'))).decode()
except urllib.error.HTTPError: raise SystemExit('Kategorie gibt es nicht: '+kat)
print('Unterkategorien:',', '.join(html.unescape(x) for x in re.findall(r'href="/wiki/Category:[^"]*" title="Category:([^"]*)"',s)[:40]))
b=[]
for u in re.findall(r'https://thumb\.wikimedia\.org/wikipedia/commons/thumb/[^"? ]+?\.(?:jpe?g|JPE?G)/\d+px-[^"? ]+',s):
    k=re.sub(r'/\d+px-','/500px-',html.unescape(u))
    if k not in b: b.append(k)
B=[]
for u in b[:n]:
    try: B.append((Image.open(io.BytesIO(hol(u))).convert('RGB'),u))
    except Exception as e: print('uebersprungen',u,e)
W=Image.new('RGB',(1500,500*((len(B)+2)//3)),'white')
for i,(im,u) in enumerate(B):
    im.thumbnail((495,495)); W.paste(im,(i%3*500,i//3*500)); print(i+1,urllib.parse.unquote(u.split('/')[-2]))
p=f"{ziel}/{re.sub('[^A-Za-z0-9]+','-',kat)}.jpg"; W.save(p,quality=88); print(p)
