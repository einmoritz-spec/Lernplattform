. v/bin/activate; python farbe.py /home/user/Lernplattform/grundschule/bilder/alpen 1.25 | tee f.log; python - <<'P'
import re;s=open('/tmp/alpen/f.log').read();k=eval(s[s.index('Kamm')+5:]);h=int(re.search(r'\n 2600 (\d+)',s)[1]);p='/home/user/Lernplattform/grundschule/js/szene-grund.js';t=open(p).read();t=re.sub(r'MH = \d+',f'MH = {h}',t);t=re.sub(r'KAMM = \[[^\]]*\]','KAMM = '+str(k+[k[-1]]),t);open(p,'w').write(t);print(h)
P
