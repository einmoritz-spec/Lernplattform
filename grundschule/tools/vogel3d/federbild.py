"""Zaunkönig, Schritt 2: Federbild mit einzelnen Federästen (Rot: Helligkeit je Ast, Grün: Deckung, Blau: Neigung).
Oben vier lose Kleingefieder-Federn, unten eine geschlossene Schwungfeder-Fahne (kachelbar entlang der Feder)."""
import random, math
from PIL import Image, ImageDraw
random.seed(7)
S = 4; W = 256; H = 384
def lose(k):
    a = Image.new("L", (W*S, H*S), 0); r = Image.new("L", (W*S, H*S), 120); da = ImageDraw.Draw(a); dr = ImageDraw.Draw(r); aeste = []
    form = [.80, .70, .88, .62][k]
    for i in range(150):
        t = (i + random.random()) / 150; s = random.choice((-1, 1)); aeste.append((t, s))
    random.shuffle(aeste)
    for t, s in aeste:
        x = 0.; y = t * .80; breit = form * math.sin(math.pi * min(1, .10 + t * .86)) ** .55 * (1 - .30 * t); ziel = breit * random.uniform(.55, 1.05); lang = random.uniform(.20, .36) * (1 - .25 * t); P = []
        biegung = random.uniform(.40, .75); zitter = random.uniform(-.03, .03)
        for j in range(13):
            q = j / 12; P.append(((W/2 + s * (ziel * (1 - (1 - q) ** (1 / biegung)) + zitter * q * q) * W * .5) * S, (.02 + y + lang * q ** 1.15) * H * S * .985)) if t < .90 else P.append(((W/2 + s * W * .5 * .16 * random.uniform(.0, 1) * q) * S, (.02 + y + lang * q * .8) * H * S * .985))
        hell = int(random.gauss(140, 52)); hell = max(25, min(250, hell)); w0 = random.uniform(7, 13)
        for j in range(12):
            q = j / 12; w = max(1, w0 * (1 - .80 * q) * S * .55)
            da.line([P[j], P[j+1]], fill=255, width=int(w) + 1); dr.line([P[j], P[j+1]], fill=int(hell * (1 - .10 * q)), width=int(w) + 1)
    da.line([(W*S/2, 0), (W*S/2, H*S*.80)], fill=255, width=int(2.2*S)); dr.line([(W*S/2, 0), (W*S/2, H*S*.74)], fill=205, width=int(1.5*S))
    a = a.resize((W, H), Image.LANCZOS); r = r.resize((W, H), Image.LANCZOS); b = Image.new("L", (W, H)); b.putdata([int(x / W * 255) for _ in range(H) for x in range(W)]); return Image.merge("RGB", (r, a, b))
def fahne(w, h):
    r = Image.new("L", (w*S, h*S), 140); d = ImageDraw.Draw(r); n = 64
    for i in range(n):
        hell = int(max(60, min(230, random.gauss(150, 26)))); y0 = i / n * h * S
        for s in (-1, 1):
            for ver in (-h*S, 0, h*S):
                P = [(w*S/2 + s * q / 10 * w*S/2, y0 + ver + (q / 10) ** 1.15 * h * S * .30) for q in range(11)]
                d.line(P, fill=hell, width=int(h * S / n * .95)); d.line([(x, y + h*S/n*.5) for x, y in P], fill=int(hell * .62), width=max(1, S // 2))
    r = r.resize((w, h), Image.LANCZOS); return Image.merge("RGB", (r, Image.new("L", (w, h), 255), r))
im = Image.new("RGB", (1024, 512))
for k in range(4): im.paste(lose(k), (k * 256, 0))
im.paste(fahne(1024, 128), (0, 384))
import os; p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "federn.webp"); im.save(p, quality=86, method=6); print(os.path.getsize(p))
