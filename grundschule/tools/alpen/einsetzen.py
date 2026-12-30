# matte.json -> MATTE in szene-grund.js
import json,re
p='/home/user/Lernplattform/grundschule/js/szene-grund.js';s=open(p).read();J=json.load(open('/home/user/Lernplattform/grundschule/bilder/alpen/matte.json'))
def stufen(d):   # Absätze am Felskopf: benachbarte Spalten auf fast gleicher Höhe
    A=d['sitz'][:14];L=[];g=[A[0]]
    for a,b in zip(A,A[1:]):
        if abs(a[1]-b[1])<.36*a[2] and a[0]<b[0]: g.append(b)
        else: L.append(g);g=[b]
    L.append(g);sb=(d['fels'][0][1]-d['fels'][0][0])/14;return [[*q[len(q)//2],round((q[-1][0]-q[0][0]+sb*.6)/q[len(q)//2][2],2)] for q in L if len(q)>1]   # [x, y, Bildpunkte je Meter, Breite in Metern]
import numpy as np
from PIL import Image
def fuss(art,d):   # sichtbarer Fuß jedes Felsens: vom Fuß aus nach unten, solange noch Fels zu sehen ist
    M=np.asarray(Image.open(f"/home/user/Lernplattform/grundschule/bilder/alpen/matte-fels{'-k' if art=='handy' else ''}.webp").convert('L').resize((d['W'],d['H'])))>110;L=[]
    for a,b,o,u in d['fels']:
        if b-a<26: continue
        for t in ((.2,.4,.6,.8) if b-a>220 else (.35,.65) if b-a>70 else (.5,)):
            x=int(a+(b-a)*t);y=min(d['H']-2,int(o+(u-o)*.6))
            if not(0<=x<d['W']) or not M[y,x]: continue
            while y<d['H']-2 and M[y:y+4,x].any(): y+=1
            L.append([x,y])
    return L
for k_,d in J.items(): d['stufen']=stufen(d);d['fuss']=fuss(k_,d);print(d['stufen'],len(d['fuss']))
t='const MATTE = /*MATTE*/'+json.dumps(J,separators=(',',':'))+'/**/;'
if '/*MATTE*/' in s: s=re.sub(r'const MATTE = /\*MATTE\*/.*?/\*\*/;',lambda m:t,s)
else:
    s=s.replace("function lage(st) {\n  const { held, handy, wl, s: S, breit: B, hoch } = st, D = hoch - wl;\n  /* k: Bild","/* Matte vor den Bergen (tools/alpen/matte.py): Maße in Bildpunkten des Modells. kante: Horizont, fels: [links, rechts, oben, Fuß], sitz: [x, y, Bildpunkte je Meter], baum: [Kennung, x, Fuß, Höhe, gespiegelt, hinter der Kante] */\n"+t+"\nfunction lage(st) {\n  const { held, handy, wl, s: S, breit: B, hoch } = st, D = hoch - wl;\n  /* k: Bild",1)
    a=s.index("  /* Kante der Schulter, auf der man steht");b=s.index("}\nreturn { lage, meter: wald.meter, MB, MH };")
    s=s[:a]+"""  const m = MATTE[held ? "handy" : "breit"], mk = Math.max(D / (held ? 306 : 255), B / m.W), mitte = held ? 500 : B < 1000 ? 1390 : m.W / 2, mx = klemm(B * .5 - mitte * mk, B - m.W * mk, 0), my = wl - D * (held ? .633 : .4) - m.HO * mk;
  st.matte = { ...m, k: mk, x0: mx, y0: my };
  /* Kante der Schulter, auf der man steht: dahinter fällt das Gelände ins Tal ab */
  st.kante = x => { const u = klemm((x - mx) / mk / m.W, 0, .9999) * (m.kante.length - 1), i = Math.floor(u); return my + mk * (m.kante[i] + (m.kante[i + 1] - m.kante[i]) * (u - i)); };
  st.boden = x => { const u = x / B; return hoch - D * (held ? .50 : .14) - D * (held ? .10 : .14) * weich(.60, 1.0, u) - D * (held ? .12 : .16) * weich(.36, .0, u) - S * 7 * (rausch(x / 80 / S, 36) - .5); };
"""+s[b:]
    s=s.replace("return { lage, meter: wald.meter, MB, MH };","return { lage, meter: wald.meter, MB, MH, MATTE };")
open(p,'w').write(s)
