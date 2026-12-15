#!/usr/bin/env python3
"""Duden „Das Grundschulwörterbuch“ (2012): Wörterverzeichnis (S. 8–201) aus dem ORIGINAL-PDF lesen.

Ergebnis: js/blatt/woerter/gwb.js  →  AB.GWB = { e: [[wort, trennung, artikel, form, haupt-index|-1, seite], …], leit: { seite: [erstes, letztes] } }
  wort      ohne Trennstriche („Blume“), trennung mit „|“ („Blu|me“, nur bei Haupteinträgen)
  artikel   der/die/das (oder anderes Wort vor dem Eintrag, z. B. „an“ bei „an Bord gehen“), sonst ""
  form      was hinter dem Komma steht: Mehrzahl („die Blumen“), Verbform („du blutest“), „oder: …“
  haupt     Index des Haupteintrags bei Nebeneinträgen (Wortfamilie), sonst -1
Haupteinträge sind im Buch fett (SchulbuchNord-Fett); Nebeneinträge stehen darunter in normaler Schrift.

  python3 tools/duden/gwb_lesen.py /pfad/zum/original/gwb.pdf
"""
import json, re, sys
from pathlib import Path
import pdfplumber

PDF = sys.argv[1]
VERSATZ = 2                      # PDF-Seite = Buchseite + 2
ERSTE, LETZTE = 8, 201
ZIEL = Path(__file__).resolve().parents[2] / "js" / "blatt" / "woerter" / "gwb.js"

fett = lambda w: "Fett" in w["fontname"]
eintraege, leit = [], {}

def zeilen_der_spalte(ws):
    """Wörter zu Zeilen: neue Zeile erst, wenn die Oberkante mehr als 4 pt springt (Trennstrich „|“ sitzt 1 pt höher)."""
    out, akt, oben = [], [], None
    for w in sorted(ws, key=lambda w: w["top"]):
        if oben is not None and w["top"] - oben > 4: out.append(sorted(akt, key=lambda w: w["x0"])); akt = []
        if not akt: oben = w["top"]
        akt.append(w)
    if akt: out.append(sorted(akt, key=lambda w: w["x0"]))
    return out

def text(l): return " ".join(w["text"] for w in l).replace(" | ", "|").replace(" |", "|").replace("| ", "|")

with pdfplumber.open(PDF) as pdf:
    for seite in range(ERSTE, LETZTE + 1):
        p = pdf.pages[seite + VERSATZ - 1]
        ws = [w for w in p.extract_words(extra_attrs=["fontname", "size"]) if w["top"] > 44 and w["top"] < p.height - 52 and not w["text"].isdigit()]
        kopf = [w for w in p.extract_words(extra_attrs=["fontname", "size"]) if w["top"] <= 44]
        # Spalten: Rinne der rechten Spalte = kleinste x-Position eines Artikels rechts der Mitte
        art_rechts = [round(w["x0"]) for w in ws if w["text"] in ("der", "die", "das") and w["x0"] > p.width * .4]
        cl = sorted(x for x in set(art_rechts) if sum(abs(y - x) <= 2 for y in art_rechts) >= 3)
        grenze = (cl[0] - 4) if cl else p.width / 2
        # Register (A–Z-Leiste) am Seitenrand weglassen: einzelne Großbuchstaben ganz außen
        ws = [w for w in ws if not (len(w["text"]) <= 2 and (w["x0"] < 20 or w["x1"] > p.width - 22))]
        seite_e = []
        for spalte, sw in ((1, [w for w in ws if w["x0"] < grenze]), (2, [w for w in ws if w["x0"] >= grenze])):
            if not sw: continue
            # Rinne = häufigste x-Position der Artikel (nicht das Minimum – Bildbeschriftungen können weiter links stehen)
            arts = [round(w["x0"]) for w in sw if w["text"] in ("der", "die", "das")]
            haeufig = sorted(x for x in set(arts) if sum(abs(y - x) <= 2 for y in arts) >= 3)
            rinne = haeufig[0] if haeufig else min(w["x0"] for w in sw)
            letzte_haupt, vorige = -1, None
            for l in zeilen_der_spalte(sw):
                t = text(l)
                if len(t.replace(" ", "").replace("|", "")) <= 2 and not any(fett(w) for w in l): continue   # Buchstaben aus Bildern, Restzeichen (kurze fette Haupteinträge wie „ab“, „da“ bleiben)
                # Abschnittskopf („Bo“, „Br“): ein einzelnes fettes Wort in etwas größerer Schrift
                if len(l) == 1 and fett(l[0]) and l[0]["size"] > 10.2 and len(l[0]["text"]) <= 3: continue
                fortsetzung = vorige is not None and (vorige["roh"].rstrip().endswith(",") or t.startswith("oder"))
                # umbrochene Zeile: beginnt eingerückt (nicht in der Rinne) und ohne fettes Wort
                eingerueckt = vorige is not None and not any(fett(w) for w in l) and (l[0]["x0"] > rinne + 32
                    or (vorige.get("wort") or vorige["roh"] or "").rstrip().endswith("-") and t[:1].islower()      # „Aufenthalts-“ / „genehmigung“
                    or re.match(r"^(dich|mich|sich|ihn|ihm|ihr)\b", t) and vorige["roh"])                         # „du benimmst“ / „dich, er benahm sich“
                if fortsetzung or eingerueckt:
                    feld = "roh" if (vorige["roh"] or vorige["tr"] or "," in vorige.get("wort", "")) else "wort"
                    alt = vorige[feld].rstrip()
                    if alt.endswith("-") and t[:1].islower(): vorige[feld] = alt[:-1] + t
                    else: vorige[feld] = alt + " " + t
                    if feld == "wort" and "," in vorige["wort"]:
                        w, r = vorige["wort"].split(",", 1); vorige["wort"], vorige["roh"] = w.strip(), r.strip()
                    continue
                # Haupteintrag: Wort vor dem ersten fetten Wort steht in der Rinne (Artikel, „sich“, „an“ …)
                art = l[0]["text"] if len(l) > 1 and not fett(l[0]) and fett(l[1]) and l[0]["x0"] < rinne + 14 else ""
                rest = l[1:] if art else l
                haupt = any(fett(w) for w in rest)
                if haupt:
                    i_f = [i for i, w in enumerate(rest) if fett(w) or w["text"] == "|"]
                    kopfw = rest[:i_f[-1] + 1]
                    rest2 = rest[i_f[-1] + 1:]
                    tr = text(kopfw).rstrip(",")
                    e = {"tr": tr, "art": art, "roh": text(rest2), "haupt": -1, "seite": seite, "spalte": spalte}
                    letzte_haupt = len(eintraege) + len(seite_e)
                else:
                    # Nebeneintrag: Artikel steht hier in der Zeile
                    w0 = rest[0]["text"]
                    a = w0 if w0 in ("der", "die", "das") and len(rest) > 1 else ""
                    r = rest[1:] if a else rest
                    t2 = text(r); m = t2.split(",", 1)
                    e = {"tr": "", "wort": m[0].strip(), "art": a or art, "roh": m[1].strip() if len(m) > 1 else "", "haupt": letzte_haupt, "seite": seite, "spalte": spalte}
                seite_e.append(e); vorige = e
        eintraege.extend(seite_e)
        # Leitwörter: im Kopf der Seite (fett/farbig), sonst erstes/letztes Hauptwort
        hw = [e for e in seite_e if e["tr"]]
        if hw: leit[seite] = [hw[0]["tr"].replace("|", ""), hw[-1]["tr"].replace("|", "")]

def form(roh):
    roh = re.sub(r"\s+", " ", roh).strip().lstrip(",").strip()
    return roh
# Nachbearbeitung: Verbformen, die als eigene Zeile ohne Komma davor stehen („du verhätschelst“), gehören zur Form des Haupteintrags;
# Spiegelschrift aus Bildern („mrutS red“) fällt weg
SPIEGEL = {"negasretiew", "gnudn", "gnu", "solkcewz", "rebüfpok"}   # beim Prüfen gefunden (Bildtexte)
neu, umz = [], {}
for i, e in enumerate(eintraege):
    w = e.get("wort") or e["tr"]
    if e["haupt"] >= 0 and re.match(r"^(du|er|sie|es|ich|wir|ihr) ", w):
        h = eintraege[e["haupt"]]; h["roh"] = (h["roh"] + ", " if h["roh"] else "") + (w + (", " + e["roh"] if e["roh"] else "")); continue
    if re.search(r"[a-zäöüß][A-ZÄÖÜ]", w.replace("|", "")): continue
    if not re.search(r"[aeiouäöüyAEIOUÄÖÜ]", w) or w in SPIEGEL or re.fullmatch(r"(\S )+\S", w): continue      # Buchstaben und Spiegelschrift aus Bildern
    umz[i] = len(neu); neu.append(e)
for e in neu:
    if e["haupt"] >= 0: e["haupt"] = umz.get(e["haupt"], -1)
eintraege = neu
out = []
for e in eintraege:
    m = re.match(r"^(der|die|das) (.+)$", e["tr"])
    if m and not e["art"]: e["art"], e["tr"] = m.group(1), m.group(2)
    w = e.get("wort") or e["tr"].replace("|", "")
    w = re.sub(r"\s+", " ", w).strip().rstrip(",")
    out.append([w, e["tr"].strip(), e["art"], form(e["roh"]), e["haupt"], e["seite"]])
ZIEL.write_text("/* erzeugt von tools/duden/gwb_lesen.py aus Duden „Das Grundschulwörterbuch“ (2012), S. 8–201 – nicht von Hand ändern.\n"
  "   e: [wort, trennung, artikel, form (Mehrzahl/Verbform), haupt-index (-1 = Haupteintrag), seite]; leit: Seite → [erstes, letztes Hauptwort] */\n"
  "window.AB = window.AB || {};\nAB.GWB = " + json.dumps({"e": out, "leit": leit}, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print(len(out), "Einträge,", sum(1 for x in out if x[4] < 0), "Haupteinträge →", ZIEL, f"{ZIEL.stat().st_size/1e6:.2f} MB")
