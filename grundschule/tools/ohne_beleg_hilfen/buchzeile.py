import re,sys,glob,json
NEU=set(sys.argv[1].split(','))
for p in glob.glob('inhalte/*/*.md'):
    s=open(p,encoding='utf-8').read()
    cites={}
    for k,pg in re.findall(r'\[\[([a-z0-9]+) ([^\]]+)\]\]',s):
        if k in NEU: cites.setdefault(k,[]); [cites[k].append(x.strip()) for x in pg.split(',') if x.strip() not in cites[k]]
    if not cites: continue
    m=re.search(r'^buch:(.*)$',s,re.M)
    teile=[]
    for k,ps in cites.items():
        if m and re.search(r'(^|\|)\s*'+k+r'\s',m.group(1)): continue
        teile.append(f"{k} {', '.join(ps)}")
    if not teile: continue
    if m: s=s.replace(m.group(0), m.group(0).rstrip()+' | '+' | '.join(teile),1)
    else: s=s.replace('\n---\n', '\nbuch: '+' | '.join(teile)+'\n---\n',1)
    open(p,'w',encoding='utf-8').write(s); print(p,teile)
