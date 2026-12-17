# streicht alle Listenpunkte mit [[ohne Beleg]] (nur reine Listenpunkte) und protokolliert sie
import sys,json,re,subprocess
ABS='--absatz' in sys.argv; args=[a for a in sys.argv[1:] if a!='--absatz']; fach=args[0]; dateien=args[1:]
for d in dateien:
    p=f'inhalte/{fach}/{d}.md'; s=open(p,encoding='utf-8').read()
    alt=[]; out=[]; sec=sub=''
    for l in s.split('\n'):
        if l.startswith('## '): sec=l[3:].strip(); sub=''
        elif l.startswith('### '): sub=l[4:].strip()
        if '[[ohne Beleg]]' in l:
            assert ABS or l.startswith('- ') or re.match(r'^\d+\. ',l), (d,l)
            assert len(re.findall(r'\[\[',l))==1, ('weitere Belege in der Zeile',d,l)
            alt.append(f"{sec}{' / '+sub if sub else ''}: "+l.replace(' [[ohne Beleg]]','')); continue
        out.append(l)
    open(p,'w',encoding='utf-8').write('\n'.join(out))
    subprocess.run(['python3','tools/ohne_beleg_hilfen/aufraeumen.py',p])
    e={"fach":fach,"datei":d+'.md',"geprueft":len(alt),"belegt":0,"korrigiert":0,"gestrichen":len(alt),"quellen":[],"falsch":[],"gestrichen_text":alt}
    json.dump(e,open('/tmp/ob_e.json','w'),ensure_ascii=False)
    subprocess.run(['python3','tools/ohne_beleg_protokoll.py','/tmp/ob_e.json'])
