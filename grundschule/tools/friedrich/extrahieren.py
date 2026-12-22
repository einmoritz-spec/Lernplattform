#!/usr/bin/env python3
"""Friedrich-Heft (PDF) → ein Markdown je Beitrag.

Aufruf:  python3 extrahieren.py <heft-id> <pdf> [--debug]

Liest Beitragsgrenzen aus zeitschriften/<heft-id>.md (Seite, bis, versatz).
Schreibt zeitschriften/volltext/<heft-id>/<seite>.md;
keine Heftbilder mehr (seit 22. Dez. 2026, sie stehen in der Heft-PDF).

Der Text wird nur übernommen (Silbentrennung entfernt), nie umformuliert.
"""
import re, sys, io, json, math, tempfile
from pathlib import Path
import pymupdf as fitz
from PIL import Image

from ort import BASIS   # privates Repo „lernplattform-privat“
DPI = 200

# ---------------------------------------------------------------- Hilfen
def farbe(c):
    if isinstance(c, int):
        return ((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255
    return tuple(c[:3]) if c else (0, 0, 0)

LAYOUT_2021 = False   # --2021: Grundschulmagazin 2021 (Rubrik-Ecke links oben, Pastell-Kästen)

def ist_hell(c):  # helle Kastenfläche
    r, g, b = farbe(c)
    return min(r, g, b) > (0.62 if LAYOUT_2021 and max(r, g, b) > .95 else 0.78) and not (r > .985 and g > .985 and b > .985)

def ist_bunt(c):
    r, g, b = farbe(c)
    return max(r, g, b) - min(r, g, b) > .25 or max(r, g, b) < .55

def ueberlapp(a, b, rand=0):
    return not (a[2] + rand < b[0] or b[2] + rand < a[0] or a[3] + rand < b[1] or b[3] + rand < a[1])

def innen(innen_r, aussen, tol=2):
    return innen_r[0] >= aussen[0] - tol and innen_r[1] >= aussen[1] - tol and innen_r[2] <= aussen[2] + tol and innen_r[3] <= aussen[3] + tol

def vereinige(a, b):
    return [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3])]

def flaeche(r):
    return max(0, r[2] - r[0]) * max(0, r[3] - r[1])

WEICH = "­"
CAPRE = re.compile(r"^(Abb\.|\d+(\s*(und|–|,)\s*\d+)?\s*\|)")
BINDEWOERTER = {"und", "oder", "bis", "sowie", "bzw.", "noch", "als", "statt"}

def heft_lesen(hid):
    t = (BASIS / "zeitschriften" / f"{hid}.md").read_text(encoding="utf-8")
    kopf = dict(re.findall(r"^(\w+): (.*)$", t.split("---")[1], re.M))
    artikel = []
    for m in re.finditer(r"^## (.+)$", t, re.M):
        teile = [x.strip() for x in m.group(1).split("|")]
        artikel.append({"titel": teile[0], "seite": int(teile[1]), "art": teile[2] if len(teile) > 2 else ""})
    # bis: aus build-Daten
    daten = json.loads((BASIS / "daten" / "zeitschriften.json").read_text(encoding="utf-8"))
    h = next((x for x in daten if x["id"] == hid), None)
    if h:
        bis = {a["seite"]: a.get("bis", a["seite"]) for a in h["artikel"]}
        for a in artikel:
            a["bis"] = bis.get(a["seite"], a["seite"])
    return kopf, artikel

# ---------------------------------------------------------------- Seite zerlegen
class Zeile:
    def __init__(self, l):
        self.bbox = list(l["bbox"])
        self.spans = []
        for s in l["spans"]:
            t = s["text"].replace("\x07", "")        # Steuerzeichen vor Bildunterschriften
            if t:
                self.spans.append({**s, "text": t})
        haupt = max(self.spans, key=lambda s: len(s["text"].strip()) or .1)
        self.size = round(haupt["size"], 1)
        self.font = haupt["font"]
        self.color = haupt["color"]
        self.text = "".join(s["text"] for s in self.spans)
        self.fett = all(("Semi" in s["font"] or "Bold" in s["font"]) for s in self.spans if s["text"].strip())
    x0 = property(lambda s: s.bbox[0]); y0 = property(lambda s: s.bbox[1])
    x1 = property(lambda s: s.bbox[2]); y1 = property(lambda s: s.bbox[3])
    def __repr__(self): return f"<{self.size} {self.font[-8:]} {hex(self.color)} {self.text[:40]!r}>"


def seite_analysieren(page):
    W, H = page.rect.width, page.rect.height
    d = page.get_text("dict")
    zeilen = []
    for b in d["blocks"]:
        if b["type"]:
            continue
        for l in b["lines"]:
            if abs(l["dir"][1]) > .1 or abs(l["dir"][0] - 1) > .1:
                continue                      # gedrehter Text (Bildnachweise)
            if not any(sp["text"].replace("\x07", "") for sp in l.get("spans", [])):
                continue                      # nur Steuerzeichen
            z = Zeile(l)
            if not z.text.strip():
                continue
            zeilen.append(z)

    # Zeilen auf gleicher Grundlinie zusammenführen (z. B. Aufzählungspunkt + Text)
    zeilen.sort(key=lambda z: (round(z.y1), z.x0))
    vereint = []
    for z in zeilen:
        for v in vereint:
            marke = re.match(r"^(•+|–|\d{1,2}|[A-Z]\d?)$", v.text.strip())
            if abs(v.y1 - z.y1) < 2 and 0 <= z.x0 - v.x1 < (14 if marke else 7.8) and abs(v.size - z.size) < 3:
                v.spans += z.spans; v.bbox = vereinige(v.bbox, z.bbox); v.text += z.text
                break
        else:
            vereint.append(z)
    zeilen = vereint
    # Kopf-/Fußzeile, Nachweise
    def raus(z):
        if (z.y1 < 48 and farbe(z.color) < (.9, .9, .9)) or z.y0 > H - 45:
            return True
        if z.size < 6.6:
            return True
        t = z.text.strip()
        if z.y1 < 25 and "nhaltsverzeichnis" in t:
            return True                       # roter Reiter in der Kopfzeile
        if re.match(r"^(Fotos?|Grafik(en)?|Abbildung \d+: aus|Illustration(en)?)\s*:", t) or t.startswith("Foto: ©") or t.startswith("© "):
            return True
        return False
    zeilen = [z for z in zeilen if not raus(z)]

    # Zeichnungen
    zeichn = []
    ecke = []
    if LAYOUT_2021:
        # Rubrik-Ecke links oben (farbiges Quadrat mit Rubrik + Kasten mit Autor:in) → weder Bild noch Text
        alle = [list(dr["rect"]) for dr in page.get_drawings() if dr.get("fill") and min(farbe(dr["fill"])) < .95]
        for r in alle:
            links, rechts = r[0] < 3 and r[2] < 170, r[2] > W - 3 and r[0] > W - 170
            if (links or rechts) and r[1] < 320 and flaeche(r) > 3000:
                ecke.append(r)
        zeilen = [z for z in zeilen if not any(innen(z.bbox, r, 2) for r in ecke)]
        # farbige Titel-/Rubrikflächen nur mit (weißem) Text → Text bleibt, Fläche ist kein Bild
        for r in alle:
            if any(innen(r, e, 2) for e in ecke) or flaeche(r) > .3 * W * H or flaeche(r) < 3000:
                continue
            drin = [z for z in zeilen if innen(z.bbox, r, 2)]
            fremd = [r2 for r2 in alle if r2 is not r and innen(r2, r, 1) and flaeche(r2) > 200]
            bild = any(ueberlapp(i["bbox"], r) for i in page.get_image_info())
            if drin and not fremd and not bild and all(farbe(z.color) > (.85, .85, .85) for z in drin):
                ecke.append(r)
    for dr in page.get_drawings():
        r = list(dr["rect"])
        if any(innen(r, e, 2) for e in ecke):
            continue
        if r[0] < -2 or r[1] < -2 or r[2] > W + 2 or r[3] > H + 2:
            if not (dr.get("fill") and flaeche(r) > 2000):
                continue                      # Deko-Schraffur
        zeichn.append((r, dr))

    # Kästen: helle Flächen mit Text
    kaesten = []
    baender = []
    for r, dr in zeichn:
        if dr.get("fill") and ist_hell(dr["fill"]) and (r[2] - r[0]) > 90 and (r[3] - r[1]) > 30:
            r = [max(r[0], 0), max(r[1], 0), min(r[2], W), min(r[3], H)]
            if flaeche(r) > .45 * W * H:
                continue                      # Seitenhintergrund
            if (r[0] < 3 or r[2] > W - 3) and (r[2] - r[0]) > W * .6:
                # farbiges Band bis zum Seitenrand = Hintergrund einer Grafik/Tabelle
                inhalt = None
                for r2, dr2 in zeichn:
                    if dr2 is dr or not innen(r2, r, 2) or flaeche(r2) < 40:
                        continue
                    if dr2["type"] == "s" and dr2.get("color") and min(farbe(dr2["color"])) > .68:
                        continue
                    inhalt = list(r2) if inhalt is None else vereinige(inhalt, r2)
                for info in page.get_image_info():
                    if ueberlapp(info["bbox"], r):
                        ib = [max(info["bbox"][0], 0), max(info["bbox"][1], r[1]), min(info["bbox"][2], W), min(info["bbox"][3], r[3])]
                        inhalt = list(ib) if inhalt is None else vereinige(inhalt, ib)
                if inhalt:
                    for z in zeilen:   # Beschriftungen in der Grafik
                        if z.size < 9.2 and ueberlapp(z.bbox, inhalt, 2) and not CAPRE.match(z.text.strip()):
                            inhalt = vereinige(inhalt, z.bbox)
                if inhalt and flaeche(inhalt) > 2500:
                    baender.append([inhalt[0] - 4, inhalt[1] - 4, inhalt[2] + 4, inhalt[3] + 4])
                continue
            drin = [z for z in zeilen if innen(z.bbox, r) and not (CAPRE.match(z.text.strip()) or (0.2 < farbe(z.color)[0] < 0.4 and z.size < 9.6 and not z.fett))]
            if len(drin) >= 2 and flaeche(r) < .45 * W * H:
                kaesten.append({"rect": r, "titelbalken": None})
    # Titelbalken: bunte Flächen mit weißem Text, direkt über/am Kasten
    balken = []
    for r, dr in zeichn:
        if dr.get("fill") and ist_bunt(dr["fill"]) and (r[3] - r[1]) < 110 and (r[2] - r[0]) > 60:
            drin = [z for z in zeilen if innen(z.bbox, r) and farbe(z.color) > (.9, .9, .9)]
            if r[1] < 25 and all("nhaltsverzeichnis" in z.text for z in drin):
                continue                      # roter Reiter der Kopfzeile
            if r[1] < 70 and drin and all(re.fullmatch(r"[A-ZÄÖÜ .&]{4,28}", z.text.strip()) for z in drin):
                continue                      # Rubrik-Marke („MAGAZIN“, „GRUNDLAGEN“)
            if drin:
                balken.append(r)
    for br in balken:
        for k in kaesten:
            kr = k["rect"]
            ueber = min(br[2], kr[2]) - max(br[0], kr[0])
            if ueber > .6 * (kr[2] - kr[0]) and -4 < kr[1] - br[3] < 14 or innen(br, kr):
                k["rect"] = vereinige(k["rect"], br)
                break
        else:
            # Balken ohne helle Fläche (z. B. Literatur-Hinweis) → eigener Kasten
            kaesten.append({"rect": br, "titelbalken": True})
    # umrandete Kästen (nur Linie, keine Fläche)
    for r, dr in zeichn:
        if dr["type"] in ("s", "fs") and (dr["type"] == "s" or min(farbe(dr["fill"])) > .97) and dr.get("color") and not min(farbe(dr["color"])) > .9 and (r[2] - r[0]) > 100 and (r[3] - r[1]) > 40:
            if any(it[0] == "re" for it in dr["items"]) or len(dr["items"]) >= 4:
                drin = [z for z in zeilen if innen(z.bbox, r)]
                kreuzt = [z for z in zeilen if ueberlapp(z.bbox, r, -2) and not innen(z.bbox, r)]
                innenrahmen = sum(1 for r2, d2 in zeichn if d2 is not dr and innen(r2, r, 1) and flaeche(r2) > 150)
                if len(drin) >= 3 and not kreuzt and innenrahmen < 4 and not any(innen(i["bbox"], r, 2) for i in page.get_image_info()):
                    kaesten.append({"rect": list(r), "titelbalken": None})
    # verschachtelte Kästen zusammenfassen
    kaesten.sort(key=lambda k: -flaeche(k["rect"]))
    ks = []
    for k in kaesten:
        if not any(innen(k["rect"], o["rect"], 3) for o in ks):
            ks.append(k)
    kaesten = ks

    # Tabellen: mehrere aneinanderstoßende helle Flächen mit Text → als Grafik
    figs = [list(b) for b in baender]
    tabellen = []
    zellen = []
    for r, dr in zeichn:
        if dr.get("fill") and ist_hell(dr["fill"]) and flaeche(r) > 400:
            if any(innen(z.bbox, r) for z in zeilen):
                zellen.append(list(r))
    gruppen = []
    for r in zellen:
        g = [r]
        for gg in gruppen[:]:
            if any(ueberlapp(r, x, 3) for x in gg):
                g += gg; gruppen.remove(gg)
        gruppen.append(g)
    for g in gruppen:
        if len(g) >= 4:
            u = g[0]
            for x in g[1:]:
                u = vereinige(u, x)
            figs.append(u); tabellen.append(list(u))
            kaesten = [k for k in kaesten if not innen(k["rect"], u, 3)]
    # Bilder (Raster)
    roh_bilder = []
    for info in page.get_image_info():
        r = [max(info["bbox"][0], 0), max(info["bbox"][1], 0), min(info["bbox"][2], W), min(info["bbox"][3], H)]
        if flaeche(r) < 1500 or (r[2] - r[0]) < 25 or (r[3] - r[1]) < 25:
            continue
        figs.append(r); roh_bilder.append(r)
    # Vektorgrafiken: Zeichnungen außerhalb von Kästen clustern
    vek = []
    for r, dr in zeichn:
        if flaeche(r) < 4 and (r[2] - r[0]) < 3:
            continue
        if flaeche(r) > .4 * W * H:
            continue                          # Seitenhintergrund
        if dr.get("fill") and ist_hell(dr["fill"]) and (r[0] < 3 or r[2] > W - 3) and (r[2] - r[0]) > W * .6:
            continue                          # Band bis zum Rand
        if any(innen(r, k["rect"], 1) and flaeche(r) > .6 * flaeche(k["rect"]) for k in kaesten):
            continue
        if dr.get("fill") and ist_hell(dr["fill"]) and any(innen(r, k["rect"], 2) for k in kaesten):
            continue
        if any(abs(r[1] - b[1]) < 1 and abs(r[3] - b[3]) < 1 for b in balken):
            continue
        if dr["type"] == "s" and dr.get("color") and min(farbe(dr["color"])) > .68:
            continue                          # Raster-/Kästchenpapier im Hintergrund
        if any(ueberlapp(r, b, 1) for b in balken):
            continue
        # dünne Linien (Trennlinien) über Spaltenbreite ignorieren
        if (r[3] - r[1]) < 1.5 and dr["type"] == "s" and len(dr["items"]) == 1:
            continue
        vek.append(r)
    cluster = []
    for r in vek:
        r = list(r)
        verschmolzen = True
        while verschmolzen:
            verschmolzen = False
            for c in cluster:
                if ueberlapp(c, r, 6):
                    cluster.remove(c); r = vereinige(c, r); verschmolzen = True
                    break
        cluster.append(r)
    for c in cluster:
        if flaeche(c) > 3500 and (c[2] - c[0]) > 40 and (c[3] - c[1]) > 30:
            # Grafik in einem Kasten? Nur wenn Kasten deutlich größer
            figs.append([max(c[0], 0), max(c[1], 0), min(c[2], W), min(c[3], H)])
    # überlappende Figuren zusammenführen
    fertig = False
    while not fertig:
        fertig = True
        for i in range(len(figs)):
            for j in range(i + 1, len(figs)):
                if ueberlapp(figs[i], figs[j], 2):
                    figs[i] = vereinige(figs[i], figs[j]); del figs[j]; fertig = False
                    break
            if not fertig:
                break
    # Deko: Figuren aus mehreren kleinen Einzelbildern (Würfel-Schmuck auf Titelseiten)
    def deko(f):
        teile = [r for r in roh_bilder if innen(r, f, 2)]
        if not (len(teile) >= 2 and all((r[2]-r[0]) < 130 and (r[3]-r[1]) < 130 for r in teile)):
            return False
        return not any(CAPRE.match(z.text.strip()) and ueberlapp(z.bbox, f, 60) for z in zeilen)
    figs = [f for f in figs if not deko(f)]
    # Figuren, die einen Kasten komplett enthalten → war Kasten-Hintergrund? dann Kasten behalten
    figs = [f for f in figs if not any(innen(k["rect"], f, 2) and flaeche(f) < 1.15 * flaeche(k["rect"]) for k in kaesten)]
    # Fließtext/Bildunterschriften, die nicht auf einer Grafik liegen, gehören nicht ins Bild
    #   (Rasterbilder sind oft größer als ihr sichtbarer Ausschnitt)
    def fremd(z, f):
        if z.size < 8.6 or farbe(z.color) > (.9, .9, .9):
            return False
        r, g, bl = farbe(z.color)
        if 0.2 < r < 0.4 and CAPRE.match(z.text.strip()):
            return True                       # Bildunterschrift
        if len(z.text.strip()) < 25 and (innen(z.bbox, f, 1) or z.size < 9.2):
            return False                      # Beschriftung in der Grafik (Zeile liegt ganz darin)
        return not any(innen(z.bbox, v, 3) and flaeche(v) < 20 * flaeche(z.bbox) for v in vek)
    geschuetzt = [list(b) for b in baender] + [g for g in tabellen]
    for f in figs:
        if any(ueberlapp(f, g) and flaeche([max(f[0], g[0]), max(f[1], g[1]), min(f[2], g[2]), min(f[3], g[3])]) > .5 * flaeche(g) for g in geschuetzt):
            continue
        for _ in range(40):
            stoer = [z for z in zeilen if ueberlapp(z.bbox, f, -1) and fremd(z, f)]
            if not stoer:
                break
            z = max(stoer, key=lambda z: flaeche(z.bbox))
            kand = [[z.x1 + 2, f[1], f[2], f[3]], [f[0], f[1], z.x0 - 2, f[3]],
                    [f[0], z.y1 + 2, f[2], f[3]], [f[0], f[1], f[2], z.y0 - 2]]
            neu = max(kand, key=flaeche)
            if flaeche(neu) < 600:
                f[:] = [0, 0, 0, 0]; break
            f[:] = neu
    figs = [f for f in figs if flaeche(f) > 1500]
    # Seitenzahl/Fußzeile nicht mit ins Bild nehmen
    for b in d["blocks"]:
        for l in b.get("lines", []):
            t = "".join(x["text"] for x in l["spans"]).strip()
            if l["bbox"][1] > H - 60 and (re.fullmatch(r"\d{1,3}", t) or t.startswith("©")):
                for f in figs:
                    if ueberlapp(f, l["bbox"]) and f[3] - l["bbox"][1] < 40:
                        f[3] = min(f[3], l["bbox"][1] - 2)
    # roter Kopfzeilen-Reiter ("Inhaltsverzeichnis") liegt über Fotos am Seitenrand
    # Figuren nicht in Kästen hineinragen lassen (beschnittene Fotos)
    for f in figs:
        for k in kaesten:
            kr = k["rect"]
            if not ueberlapp(f, kr) or innen(kr, f, 2) or innen(f, kr, 2):
                continue
            cx, cy = (f[0] + f[2]) / 2, (f[1] + f[3]) / 2
            if kr[0] > cx: f[2] = min(f[2], kr[0] - 2)
            elif kr[2] < cx: f[0] = max(f[0], kr[2] + 2)
            elif kr[1] > cy: f[3] = min(f[3], kr[1] - 2)
            elif kr[3] < cy: f[1] = max(f[1], kr[3] + 2)
    # Kasten mit mehreren bunten Tabellenzellen (Preislisten o. Ä.) → Tabelle als Grafik
    tab_k = []
    for k in kaesten:
        kr = k["rect"]
        zellen_b = [r for r, dr in zeichn if dr.get("fill") and ist_bunt(dr["fill"]) and innen(r, kr, 2)
                    and 30 < (r[2] - r[0]) < kr[2] - kr[0] - 20 and (r[3] - r[1]) < 40]
        if len(zellen_b) >= 3 and flaeche(kr) > 6000:
            figs.append([max(kr[0], 0), max(kr[1], 0), min(kr[2], W), min(kr[3], H)]); tab_k.append(k)
    kaesten = [k for k in kaesten if k not in tab_k]
    # Kasten, der fast nur eine Grafik umrahmt → Grafik
    def schnitt(a, b):
        return flaeche([max(a[0], b[0]), max(a[1], b[1]), min(a[2], b[2]), min(a[3], b[3])]) if ueberlapp(a, b) else 0
    neu_k = []
    for k in kaesten:
        f = next((f for f in figs if schnitt(f, k["rect"]) > .45 * flaeche(k["rect"])), None)
        if f:
            f[:] = vereinige(f, k["rect"])
        else:
            neu_k.append(k)
    kaesten = neu_k
    # Kästen innerhalb einer Figur gehören zur Figur (z. B. Tabellen-Grafik)
    kaesten = [k for k in kaesten if not any(innen(k["rect"], f, 2) for f in figs)]

    # roter Kopfzeilen-Reiter ("Inhaltsverzeichnis") liegt über Fotos am Seitenrand
    for f in figs:
        if f[1] < 25 and f[3] > 80:
            f[1] = 25
    # Kopfband der Seite (roter Streifen mit Rubrik-Icon und Autorname) ist Gestaltung, kein Bild
    for f in figs:
        if f[3] > f[1] and f[1] < 60 and (f[2] - f[0]) > .7 * W and (f[3] - f[1]) < 130:
            f[:] = [0, 0, 0, 0]
    # Rubrikzeile ("THEMA. Grundsätzliches zur Sache") nicht ins Foto nehmen
    for f in figs:
        for z in zeilen:
            if re.match(r"^(PRAXIS|THEMA|MAGAZIN|MATERIAL)\.", z.text.strip()) and ueberlapp(z.bbox, f) and z.y1 - f[1] < 45:
                if f[3] - z.y1 > 60:
                    f[1] = z.y1 + 2
                else:
                    f[:] = [0, 0, 0, 0]       # nur Kopfstreifen mit Rubrik
                break
    # Download-Stempel am Seitenrand (schmales, hohes Bild) nicht ins Foto nehmen
    for info in page.get_image_info():
        sb = info["bbox"]
        if (sb[2] - sb[0]) < 32 and (sb[3] - sb[1]) > 200:
            for f in figs:
                if f[3] > f[1] and ueberlapp(f, sb):
                    if sb[2] <= W / 2:
                        f[0] = max(f[0], sb[2] + 1)
                    else:
                        f[2] = min(f[2], sb[0] - 1)
    figs[:] = [f for f in figs if f[3] - f[1] > 5 and f[2] - f[0] > 5]
    # Bildunterschriften
    def ist_unterschrift_farbe(z):
        r, g, b = farbe(z.color)
        return 0.2 < r < 0.4 and abs(r - g) < .05 and abs(r - b) < .05
    caps = []
    for z in zeilen:
        if any(innen(z.bbox, k["rect"]) for k in kaesten):
            continue
        gesamt = sum(len(x["text"].strip()) for x in z.spans) or 1
        grau = sum(len(x["text"].strip()) for x in z.spans if 0.2 < farbe(x["color"])[0] < 0.4)
        if ist_unterschrift_farbe(z) and z.size < 10.5 and grau / gesamt > .85:
            caps.append(z)
    # zu Blöcken zusammenfassen
    cap_bloecke = []
    for z in sorted(caps, key=lambda z: z.y0):
        for b in cap_bloecke:
            l = b[-1]
            if (min(l.x1, z.x1) - max(l.x0, z.x0)) > 10 and -1 <= z.y0 - l.y1 < 6 and not CAPRE.match(z.text.strip()):
                b.append(z); break
        else:
            cap_bloecke.append([z])
    cap_bloecke = [b for b in cap_bloecke if CAPRE.match(b[0].text.strip())]
    cap_zeilen = {id(z) for b in cap_bloecke for z in b}

    # Text in Figuren → Beschriftung, nicht Fließtext
    def in_fig(z):
        return any(innen(z.bbox, f, 3) for f in figs)
    rest = [z for z in zeilen if id(z) not in cap_zeilen and not in_fig(z)]

    return {"zeilen": rest, "kaesten": kaesten, "figs": figs, "caps": cap_bloecke, "W": W, "H": H}


# ---------------------------------------------------------------- Text bauen
def span_md(spans):
    out = ""
    for s in spans:
        t = s["text"].replace(WEICH + " ", WEICH)
        f = s["font"]
        if not t.strip():
            out += t; continue
        kern = t.strip(); vorne = t[:len(t) - len(t.lstrip())]; hinten = t[len(t.rstrip()):]
        if ("Semi" in f or "Bold" in f):
            kern = f"**{kern}**"
        elif "Italic" in f:
            kern = f"*{kern}*"
        out += vorne + kern + hinten
    out = re.sub(r"\*\*\s*\*\*", " ", out).replace("** **", " ")
    out = re.sub(r"\*\*([^*]+)\*\*(\s*)\*\*([^*]+)\*\*", r"**\1\2\3**", out)
    out = re.sub(r"(?<!\*)\*([^*]+)\*(\s*)\*([^*]+)\*(?!\*)", r"*\1\2\3*", out)
    return out


def verbinde(a, b):
    """Zeile b an Text a anhängen, Silbentrennung entfernen."""
    a = a.rstrip()
    b = b.strip()
    if not a:
        return b
    if a.endswith(WEICH):
        return a[:-1] + b
    m = re.search(r"(\w)-(\*{0,2})$", a)
    if m:
        erstes = re.match(r"[\*]*([\wäöüÄÖÜß.]+)", b)
        w = erstes.group(1) if erstes else ""
        if w in BINDEWOERTER:
            return a + " " + b          # Erst- und …
        if not w[:1].islower():
            return a + b                # Kamera-Icon, App-Store
        if m.group(2) and b.startswith(m.group(2)):
            return a[:m.start() + 1] + b[len(m.group(2)):]
        return a[:m.start() + 1] + m.group(2) + b
    return a + " " + b


def neu_satz_ende(bl):
    return False


def absaetze(zeilen, spalte_x, haengend=False):
    """Zeilen einer Spalte (sortiert) → Liste von Blöcken (typ, text)."""
    bl = []
    vor = None
    for z in zeilen:
        spans = [dict(s) for s in z.spans]
        roh = z.text.strip()
        nummer = re.match(r"^(\d{1,2})\s*\t", z.text.lstrip()) or re.match(r"^(\d{1,2})\s{2,}", z.text.lstrip())
        if roh.startswith("•") or nummer:
            # Aufzählungszeichen/Nummer aus dem ersten Span entfernen
            for sp in spans:
                if sp["text"].strip():
                    sp["text"] = re.sub(r"^\s*(•+|\d{1,2})(?=\s|$)\s*", "", sp["text"]); break
            spans = [sp for sp in spans if sp["text"]]
        t = span_md(spans)
        neu = vor is None
        if vor is not None:
            gap = z.y0 - vor.y1
            if gap > max(5, z.size * .55):
                neu = True
            if haengend:
                neu = z.x0 < spalte_x + 3 or (z.fett and len(roh) < 25)
            elif z.x0 > spalte_x + 6 and not roh.startswith("•") and not (bl and bl[-1][0] == "li"):
                neu = True
        if roh.startswith("•") or (nummer and not neu_satz_ende(bl)):
            bl.append(["li", re.sub(r"^\s*\*{0,2}\s*", lambda m: m.group(0).strip(), t.strip()).strip()])
            if nummer:
                bl[-1].append(nummer.group(1))
        elif bl and bl[-1][0] == "li" and not neu and z.x0 > spalte_x + 2:
            bl[-1][1] = verbinde(bl[-1][1], t)
        elif neu or not bl:
            bl.append(["p", t.strip()])
        else:
            bl[-1][1] = verbinde(bl[-1][1], t)
        vor = z
    return bl


def spalten(zeilen, W):
    """Spaltenanfänge anhand der Fließtext-Zeilen bestimmen."""
    xs = sorted(round(z.x0) for z in zeilen if 8.5 <= z.size <= 10.6)
    starts = []
    for x in xs:
        if not starts or x - starts[-1][-1] > 25:
            starts.append([x])
        else:
            starts[-1].append(x)
    return [min(s) for s in starts if len(s) >= 3] or [30]


def spalte_von(x, starts):
    best = 0
    for i, s in enumerate(starts):
        if x >= s - 8:
            best = i
    return best


# ---------------------------------------------------------------- Beitrag
def beitrag(doc, hid, art, seiten, bildordner, log):
    elemente = []          # (seite, spalte, y, kind, daten)
    kopf = {"untertitel": [], "einleitung": [], "autor": []}
    bildnr = 0
    erste = seiten[0]
    for pi in seiten:
        page = doc[pi]
        a = seite_analysieren(page)
        W = a["W"]
        z_all = a["zeilen"]
        starts = spalten(z_all, W)
        # Titel-Bereich (große Schrift) auf der ersten Seite
        titel_y = None
        for z in z_all:
            if z.size >= 26:
                titel_y = max(titel_y or 0, z.y1)
        frei = []
        for z in z_all:
            if any(innen(z.bbox, k["rect"]) for k in a["kaesten"]):
                continue
            if z.size >= 26:
                continue                       # Titel steht schon im Index
            if pi == erste and z.size >= 13.5 and z.fett:
                kopf["untertitel"].append(z.text.strip()); continue
            if pi == erste and 11.4 <= z.size < 13.5 and not z.fett and titel_y and z.y0 < titel_y + 160:
                kopf["einleitung"].append(z); continue
            if re.match(r"^(PRAXIS|THEMA|MAGAZIN|MATERIAL)\.", z.text.strip()) or z.text.strip() in ("Unterrichtsideen",):
                continue
            if pi == erste and titel_y and z.y1 < titel_y - 20 and z.size < 11.5:
                kopf["autor"].append(z.text.strip()); continue
            frei.append(z)
        # Fließtext nach Spalten
        nach_sp = {}
        for z in frei:
            nach_sp.setdefault(spalte_von(z.x0, starts), []).append(z)
        for sp, zz in nach_sp.items():
            zz.sort(key=lambda z: z.y0)
            # Blöcke nach Art trennen: Überschrift / Literatur / Text
            gruppe = []
            def leeren():
                if gruppe:
                    for teil in absaetze(gruppe, starts[sp]):
                        typ = ("k" + teil[0]) if klein_modus else teil[0]
                        elemente.append((pi, sp, gruppe[0].y0, typ, teil[1]) + tuple(teil[2:]))
                    gruppe.clear()
            klein_modus = False
            for z in zz:
                pass
            km = [False]
            def leeren():
                if gruppe:
                    if km[0]:
                        xs = sorted(z.x0 for z in gruppe); unter = [[xs[0]]]
                        for x in xs[1:]:
                            (unter[-1].append(x) if x - unter[-1][-1] < 25 else unter.append([x]))
                        grenzen = [u[0] for u in unter]
                        for gi, gx in enumerate(grenzen):
                            teilz = [z for z in gruppe if z.x0 >= gx - 1 and (gi + 1 == len(grenzen) or z.x0 < grenzen[gi + 1] - 1)]
                            teilz.sort(key=lambda z: z.y0)
                            for teil in absaetze(teilz, gx, haengend=True):
                                elemente.append((pi, sp, gruppe[0].y0 + gi * .01, "k" + teil[0], teil[1]) + tuple(teil[2:]))
                        gruppe.clear(); return
                    for teil in absaetze(gruppe, starts[sp]):
                        typ = teil[0]
                        elemente.append((pi, sp, gruppe[0].y0, typ, teil[1]) + tuple(teil[2:]))
                    gruppe.clear()
            for z in zz:
                roh = z.text.strip()
                ist_ueber = z.fett and z.size >= 9.8 and not roh.startswith("•") and len(roh) < 70 and farbe(z.color) < (.9, .9, .9)
                if ist_ueber:
                    leeren()
                    # zusammenhängende Überschriftzeilen verbinden
                    if elemente and elemente[-1][3] == "h" and elemente[-1][1] == sp and elemente[-1][0] == pi and z.y0 - elemente[-1][4][1] < 4:
                        p, s, y, _, (txt, _y1) = elemente[-1]
                        elemente[-1] = (p, s, y, "h", (verbinde(txt, roh.replace(WEICH, "")), z.y1))
                    else:
                        elemente.append((pi, sp, z.y0, "h", (roh, z.y1)))
                    continue
                klein = z.size < 8.7
                if roh == "Literatur" or (klein and not km[0]):
                    leeren(); km[0] = True
                if km[0] and not klein and roh != "Literatur":
                    leeren(); km[0] = False
                gruppe.append(z)
                if klein_modus:
                    pass
            leeren()
        # Kästen
        for k in a["kaesten"]:
            drin = [z for z in a["zeilen"] if innen(z.bbox, k["rect"])]
            if not drin:
                continue
            drin.sort(key=lambda z: (z.y0, z.x0))
            titel = []
            koerper = []
            for z in drin:
                weiss = farbe(z.color) > (.9, .9, .9)
                if weiss and not koerper and not z.text.strip().startswith("•"):
                    titel.append(z.text.strip())
                else:
                    koerper.append(z)
            # Kasten-Inhalt in Unterspalten
            ks = spalten(koerper, W) if koerper else [k["rect"][0]]
            teile = []
            gruppen = {}
            for z in koerper:
                gruppen.setdefault(spalte_von(z.x0, ks), []).append(z)
            for sp2 in sorted(gruppen):
                zz = sorted(gruppen[sp2], key=lambda z: z.y0)
                gruppe = []
                def leer2():
                    if gruppe:
                        teile.extend(absaetze(gruppe, ks[sp2])); gruppe.clear()
                for z in zz:
                    roh = z.text.strip()
                    if z.fett and not roh.startswith("•") and len(roh) < 80 and z.size >= 8.8 and not re.match(r"^\d+\s", roh):
                        leer2(); teile.append(["h", roh.replace(WEICH, "")]); continue
                    gruppe.append(z)
                leer2()
            # Überschriften-Folgezeilen verbinden
            t2 = []
            for t in teile:
                if t[0] == "h" and t2 and t2[-1][0] == "h" and not t[1].isupper() and t[1][:1].islower() and t2[-1][1][-1:] not in ".:":
                    t2[-1][1] += " " + t[1]
                else:
                    t2.append(t)
            sp = spalte_von(k["rect"][0], starts)
            elemente.append((pi, sp, k["rect"][1] - .5, "kasten", (" ".join(titel).replace(WEICH, "").strip(), t2)))
        # Figuren
        caps = a["caps"]
        zuordnung = {}
        def cap_rect(cb):
            return [min(z.x0 for z in cb), min(z.y0 for z in cb), max(z.x1 for z in cb), max(z.y1 for z in cb)]
        def cap_text(cb):
            txt = ""
            for z in cb:
                txt = verbinde(txt, span_md(z.spans))
            return re.sub(r"\*\*(Abb\.[^*]*)\*\*", r"\1", txt).replace("*", "")
        def cap_nr(cb):
            m = re.match(r"^(\d+)", cb[0].text.strip())
            return int(m.group(1)) if m else None
        figs = a["figs"]
        paare = {}
        nummeriert = [cb for cb in caps if cap_nr(cb) is not None]
        if len(figs) >= 2 and len(nummeriert) == len(caps) == len(figs):
            # gleiche Anzahl: Bildunterschrift Nr. n gehört zur n-ten Grafik in Leserichtung
            lese = sorted(range(len(figs)), key=lambda i: (spalte_von(figs[i][0], starts), figs[i][1]))
            for i, cb in zip(lese, sorted(caps, key=cap_nr)):
                paare[id(cb)] = i
        for cb in caps:
            r = cap_rect(cb)
            beste, bd = paare.get(id(cb)), 0
            if beste is None:
                beste, bd = None, 1e9
                for i, f in enumerate(figs):
                    dx = max(0, f[0] - r[2], r[0] - f[2]); dy = max(0, f[1] - r[3], r[1] - f[3])
                    dist = dx + dy * 1.2
                    if dist < bd:
                        beste, bd = i, dist
            txt = cap_text(cb)
            if beste is not None and bd < (320 if CAPRE.match(cb[0].text.strip()) and not cb[0].text.strip().startswith("Abb") else 120):
                zuordnung.setdefault(beste, []).append((r[1], txt))
            else:
                log.append(f"S.{pi+1}: Bildunterschrift ohne Bild: {txt[:50]}")
                elemente.append((pi, spalte_von(r[0], starts), r[1], "cap", txt))
        for i, f in enumerate(a["figs"]):
            bildnr += 1
            name = f"{art['seite']}-{bildnr:02d}.webp"
            clip = fitz.Rect(f)
            pm = page.get_pixmap(clip=clip, dpi=DPI)
            im = Image.open(io.BytesIO(pm.tobytes("png"))).convert("RGB")
            # Schnipsel (fast weiß, Textreste oder hauchdünn) sind keine Bilder
            grau = im.convert("L").resize((max(1, im.width // 4), max(1, im.height // 4)))
            weiss = sum(1 for v in grau.getdata() if v > 235) / (grau.width * grau.height)
            textrest = any(ueberlapp(z.bbox, f, 1) for z in a["zeilen"])
            dunkel = sum(1 for v in grau.getdata() if v < 200) / (grau.width * grau.height)
            dunkel2 = sum(1 for v in grau.getdata() if v < 170) / (grau.width * grau.height)
            # einfarbige Rubrik-Balken (Kopfstreifen mit Icon) sind keine Bilder
            kl = im.resize((48, max(1, round(48 * im.height / im.width))))
            px = list(kl.getdata())
            med = sorted(px)[len(px) // 2]
            nah = sum(1 for q in px if sum(abs(q[i] - med[i]) for i in range(3)) < 60) / len(px)
            if im.width / im.height > 5 and nah > .6 and sum(med) < 600:
                bildnr -= 1
                continue
            if dunkel < .006 or (min(im.size) < 140 and dunkel < .03):
                bildnr -= 1
                continue
            if ((weiss > .94 or (weiss > .85 and dunkel < .01)) and textrest) or (min(im.size) < 80 * DPI / 72 * .72 and weiss > .97):
                bildnr -= 1
                continue
            if max(im.size) > 1600:
                im.thumbnail((1600, 1600))
            im.save(bildordner / name, "WEBP", quality=80, method=4)
            cap = " · ".join(t for _, t in sorted(zuordnung.get(i, [])))
            breite = (f[2] - f[0]) / (W - 60)
            sp = spalte_von(f[0], starts)
            elemente.append((pi, sp, f[1] - 1, "bild", (name, cap, round(breite, 2), im.size)))
    # sortieren: Seite, Spalte, y
    elemente.sort(key=lambda e: (e[0], e[1], e[2]))
    return kopf, elemente


def satzende(t):
    return bool(re.search(r"[.!?:“\"«)…]\**$", t.rstrip()))


def markdown(art, kopf, elemente):
    kopfz = []
    if kopf["untertitel"]:
        kopfz.append("untertitel: " + verbinde_zeilen(kopf["untertitel"]))
    if kopf["autor"]:
        kopfz.append("autor: " + ", ".join(kopf["autor"]))
    bloecke = []          # [typ, text, extra]
    if kopf["einleitung"]:
        t = ""
        for z in sorted(kopf["einleitung"], key=lambda z: z.y0):
            t = verbinde(t, span_md(z.spans))
        bloecke.append(["einleitung", t.strip()])
    for e in elemente:
        typ = e[3]
        if typ == "h":
            bloecke.append(["h", e[4][0].replace(WEICH, "")])
        elif typ in ("kp", "kli"):
            if bloecke and bloecke[-1][0] == "klein":
                bloecke[-1][1].append((typ[1:], e[4]))
            else:
                bloecke.append(["klein", [(typ[1:], e[4])]])
        elif typ in ("p", "li"):
            t = e[4]
            # Fortsetzung über Spalten/Seiten/Bilder hinweg
            j = len(bloecke) - 1
            while j >= 0 and bloecke[j][0] in ("bild", "kasten", "cap"):
                j -= 1
            if typ == "p" and j >= 0 and bloecke[j][0] in ("p", "li") and not satzende(bloecke[j][1]) and (len(bloecke) - 1 - j) < 6:
                bloecke[j][1] = verbinde(bloecke[j][1], t)
                continue
            bloecke.append([typ, t] + ([e[5]] if len(e) > 5 else []))
        elif typ == "kasten":
            bloecke.append(["kasten", e[4]])
        elif typ == "bild":
            bloecke.append(["bild", e[4]])
        elif typ == "cap":
            bloecke.append(["cap", e[4]])
    md = kopfz + [""]
    vor = None
    for b in bloecke:
        typ = b[0]
        if typ == "einleitung":
            md += [":::einleitung", b[1], ":::", ""]
        elif typ == "h":
            md += ["### " + b[1], ""]
        elif typ == "p":
            # Interview: jeder Redebeitrag („**AW:** …“) steht in einem eigenen Absatz
            md += [re.sub(r"\s+(\*\*[A-ZÄÖÜ]{2,3}:\*\*)", r"\n\n\1", b[1]), ""]
        elif typ == "cap":
            md += ["*" + b[1].replace("*", "") + "*", ""]
        elif typ == "li":
            if vor == "li" and md and md[-1] == "":
                md.pop()
            md += ["- " + b[1], ""]
        elif typ == "klein":
            md.append(":::klein")
            for t, x in b[1]:
                md.append(("- " if t == "li" else "") + x)
            md += [":::", ""]
        elif typ == "kasten":
            titel, teile = b[1]
            md.append(":::kasten " + titel)
            for t in teile:
                if t[0] == "h":
                    md.append("#### " + t[1])
                elif t[0] == "li":
                    md.append((f"{t[2]}. " if len(t) > 2 else "- ") + t[1])
                else:
                    md.append(t[1])
            md += [":::", ""]
        elif typ == "bild":
            name, cap, breite, size = b[1]
            md += [f"![{cap}]({name})", ""]
        vor = typ
    t = "\n".join(md).replace(WEICH, "").replace("\u200b", "")
    t = re.sub(r"[\ue000-\uf8ff]", "", t)
    t = re.sub(r"(?<=\S)  +(?=\S)", " ", t)
    t = re.sub(r"(?<![*\w])\*([^*\n]+)\*(\s+)\*([^*\n]+)\*(?![*\w])", r"*\1\2\3*", t)
    t = re.sub(r"(?<![*\w])\*([^*\n]+)\*(\s+)\*([^*\n]+)\*(?![*\w])", r"*\1\2\3*", t)
    t = re.sub(r"\n{3,}", "\n\n", t)
    return t.strip() + "\n"


def verbinde_zeilen(l):
    t = ""
    for x in l:
        t = verbinde(t, x)
    return t.replace(WEICH, "")


LEER = re.compile(r"\n:::kasten([^\n]*)\n:::\n")


def main():
    global LAYOUT_2021
    args = [a for a in sys.argv[1:] if a != "--2021"]
    LAYOUT_2021 = "--2021" in sys.argv
    hid, pdf = args[0], args[1]
    nur = args[2:]
    kopf, artikel = heft_lesen(hid)
    vers = int(kopf.get("versatz", 2))
    doc = fitz.open(pdf)
    # Seitenversatz prüfen: der Titel muss auf der ersten Beitragsseite stehen (GD-PDFs weichen ab)
    def norm(t):
        return re.sub(r"[^a-zäöüß]", "", t.replace(WEICH, "").lower())
    def treffer(v):
        n = 0
        for a in artikel:
            i = a["seite"] + v - 1
            if 0 <= i < len(doc) and norm(a["titel"])[:14] and norm(a["titel"])[:14] in norm(doc[i].get_text()):
                n += 1
        return n
    beste = max((vers, vers - 1, vers + 1), key=lambda v: (treffer(v), v == vers))
    beste = max(range(vers - 2, vers + 7), key=lambda v: (treffer(v), v == beste, -abs(v - vers))) if treffer(beste) < max(3, len(artikel) // 2) else beste
    if beste != vers:
        print(f"Seitenversatz {vers} → {beste} (Titel stehen dort: {treffer(beste)} gegen {treffer(vers)})")
        vers = beste
    ziel = BASIS / "zeitschriften" / "volltext" / hid
    bilder = Path(tempfile.mkdtemp(prefix="heftbilder-"))     # Heftbilder werden nicht mehr abgelegt (stehen in der PDF)
    ziel.mkdir(parents=True, exist_ok=True); bilder.mkdir(parents=True, exist_ok=True)
    log = []
    for a in artikel:
        if nur and str(a["seite"]) not in nur:
            continue
        seiten = list(range(a["seite"] + vers - 1, a.get("bis", a["seite"]) + vers))
        seiten = [s for s in seiten if s < len(doc)]
        for f in bilder.glob(f"{a['seite']}-*.webp"):
            f.unlink()
        def rubrik(pi):
            for b in doc[pi].get_text("dict")["blocks"]:
                for l in b.get("lines", []):
                    t = "".join(x["text"] for x in l["spans"]).strip()
                    if l["bbox"][3] < 48 and re.match(r"^(PRAXIS|THEMA|MAGAZIN|MATERIAL|AUTOR)", t):
                        return t
            return None
        if a["art"] in ("Knobelei", "Eltern"):
            seiten = seiten[:1]
        r0 = rubrik(seiten[0])
        for i, sx in enumerate(seiten[1:], 1):
            r = rubrik(sx)
            if r and r.startswith("AUTOR"):
                seiten = seiten[:i]; break          # Autorenseite / Impressum
            if r and r0 and r != r0:
                seiten = seiten[:i]; break
        # Verlagsanzeigen zwischen den Beiträgen (Grundschulmagazin) auslassen
        def anzeige(pi):
            t = doc[pi].get_text()
            return t.count("Bestell-Nr.") >= 2 or "friedrich-verlag.de/shop" in t or "Friedrich+" in t and "testen" in t
        seiten = [s for s in seiten if not anzeige(s)] or seiten
        k, el = beitrag(doc, hid, a, seiten, bilder, log)
        (ziel / f"{a['seite']}.md").write_text(LEER.sub(lambda m: "\n**" + m.group(1).strip() + "**\n" if m.group(1).strip() else "\n", markdown(a, k, el)), encoding="utf-8")
        print(f"{a['seite']:>3} {a['titel'][:40]:40} {len(el):3} Elemente, Seiten {seiten[0]+1}–{seiten[-1]+1}")
    for l in log:
        print("  !", l)


if __name__ == "__main__":
    main()
