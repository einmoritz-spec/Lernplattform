#!/usr/bin/env python3
"""Prüft, ob alle festen Texte auf Arbeitsblättern (Aufgabenstellungen, Forscherfragen, Erklärkästen,
Feedback-Sätze) in allen Sprachen übersetzt sind. Aufruf: python3 tools/sprachen_pruefen.py
Fehlende Sätze in js/blatt/sprachen-neu2.js (Format: Deutsch|en|uk|ar|tr|ru|fa|pl|ro|ps|ckb|kmr|ur) ergänzen."""
import re, glob, os
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
ALT = ["en","uk","ar","tr","ru","fa","pl","ro"]; NEU = ALT + ["ps","ckb","kmr","ur"]
norm = lambda s: re.sub(r"\s+", " ", s).strip()
wb = {}; reihe = []
for f in ["js/blatt/sprachen-1.js", "js/blatt/sprachen-2.js"]:
    for z in open(f, encoding="utf8").read().split("\n"):
        t = z.split("|")
        if len(t) == 9 and not t[0].strip().startswith("Reihenfolge"): k = norm(t[0]); reihe.append(k); wb[k] = set(ALT)
for c in ["ps","ckb","kmr","ur"]:
    roh = open(f"js/blatt/sprachen-{c}.js", encoding="utf8").read().split("`")[1].strip("\n").split("\n")
    if len(roh) != len(reihe): print(f"!! sprachen-{c}.js hat {len(roh)} Zeilen, erwartet {len(reihe)}")
    for i, z in enumerate(roh):
        if i < len(reihe) and z.strip(): wb[reihe[i]].add(c)
for f in glob.glob("js/blatt/sprachen-neu*.js"):
    for z in open(f, encoding="utf8").read().split("\n"):
        t = z.split("|")
        if len(t) == 13: wb.setdefault(norm(t[0]), set()).update(NEU)
saetze = lambda x: [s for s in ([x] if "{" in x else []) + re.split(r"(?<=[.?!])\s+", norm(x.replace("\\n", " "))) if s]
texte = set()
for f in glob.glob("js/blatt/*.js"):
    if "sprachen" in f: continue
    s = open(f, encoding="utf8").read()
    texte.update(re.findall(r'anw:\s*"([^"]+)"', s))
    for m in re.finditer(r'[A-Z_]*(?:ANW|FRAGE)[A-Z_]*\s*=\s*[\[{](.*?)[\]}];', s, re.S):
        texte.update(x for x in re.findall(r'"([^"]{6,})"', m.group(1)) if x[0].isupper())
    texte.update(re.findall(r'text:\s*(?:d\s*=>\s*)?(?:[^"]*\?\s*)?"([A-ZÄÖÜ][^"]{8,}[.?!])"', s) if "erklaer" in f else [])
    for m in re.finditer(r'BLUME_STUFEN\s*=\s*\[(.*?)\];', s, re.S): texte.update(re.findall(r'"(Ich[^"]+|Fast[^"]+)"', m.group(1)))
fehlt = {}
for t in sorted(texte):
    if t.startswith("Lea hat"): continue
    for s in saetze(t):
        weg = [c for c in NEU if c not in wb.get(s, set())]
        if weg: fehlt[s] = weg
for s, w in fehlt.items(): print(f"{s}  → fehlt: {', '.join(w)}")
print(f"{len(fehlt)} Sätze unvollständig" if fehlt else "Alles übersetzt.")
