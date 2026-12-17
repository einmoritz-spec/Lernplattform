# Aufruf: python3 web.py id 'kurz' 'titel' 'verlag' jahr fach url 'apa-json'
import json,sys
p='daten/literatur.json'
d=json.load(open(p,encoding='utf-8'))
i,kurz,titel,verlag,jahr,fach,url,apa=sys.argv[1:9]
apa=json.loads(apa); apa.setdefault('url',url)
if not jahr: apa['ohneJahr']=True
e={"id":i,"kurz":kurz,"titel":titel,"autoren":", ".join(apa.get('autoren',[])) if apa.get('autoren') else "","verlag":verlag,"jahr":jahr,"isbn":"","fach":fach,"seiten":1,"versatz":0,"drive":"","pdf":url,"apa":apa,"web":True}
for k,w in enumerate(d):
    if w['id']==i: d[k]=e; break
else: d.append(e)
open(p,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=2)+"\n")
print('ok',i)
