import sys,re
for p in sys.argv[1:]:
    L=open(p,encoding='utf-8').read().split('\n')
    def leer(i,ebene):
        j=i+1
        while j<len(L) and L[j].strip()=='' : j+=1
        if j>=len(L): return True
        n=L[j]
        if ebene==3: return n.startswith('### ') or n.startswith('## ')
        return n.startswith('## ')
    geaendert=True
    while geaendert:
        geaendert=False
        for i,l in enumerate(L):
            if (l.startswith('### ') and leer(i,3)) or (l.startswith('## ') and not l.startswith('### ') and leer(i,2)):
                del L[i]
                while i<len(L) and i>0 and L[i].strip()=='' and L[i-1].strip()=='': del L[i]
                geaendert=True; break
    s='\n'.join(L); s=re.sub(r'\n{3,}','\n\n',s)
    open(p,'w',encoding='utf-8').write(s)
