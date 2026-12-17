# q.py <thema> <regex> : durchsucht die dem Thema zugeordneten Heftbeiträge (Volltext) und die lokalen Texte der buch:-Quellen
import sys,re,glob,os
th,rx=sys.argv[1],re.compile(sys.argv[2],re.I)
import pathlib; R=str(pathlib.Path(__file__).resolve().parents[2])+'/'
treffer=[]
for f in glob.glob(R+'zeitschriften/*.md'):
    heft=os.path.basename(f)[:-3]; seite=None
    for l in open(f,encoding='utf-8'):
        m=re.match(r'^## .*?\| (\d+) \|',l)
        if m: seite=m.group(1)
        if l.startswith('themen:') and re.search(r'(^|[ ,:])'+re.escape(th)+r'(,|\s|$)',l) and seite:
            v=R+f'zeitschriften/volltext/{heft}/{seite}.md'
            if os.path.exists(v):
                t=open(v,encoding='utf-8').read()
                for m2 in rx.finditer(t): treffer.append(f"[[{heft} {seite}]] …{t[max(0,m2.start()-120):m2.end()+160]}…".replace('\n',' '))
for f in glob.glob(R+f'inhalte/*/{th}.md'):
    b=re.search(r'^buch:(.*)$',open(f,encoding='utf-8').read(),re.M)
    if b:
        for k in re.findall(r'(?:^|\|)\s*([a-z0-9]+)\s',b.group(1)):
            p=f'/tmp/ob/txt/{k}.txt'
            if os.path.exists(p):
                t=open(p,encoding='utf-8',errors='ignore').read()
                for m2 in rx.finditer(t): treffer.append(f"[{k}] …{re.sub(r' +',' ',t[max(0,m2.start()-120):m2.end()+160])}…".replace('\n',' '))
for x in treffer[:12]: print(x[:420])
print(len(treffer),'Treffer')
