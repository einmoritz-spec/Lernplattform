#!/usr/bin/env python3
"""Prüft, ob jede Quelle vollständige Angaben für das APA-Verzeichnis (Knopf „Quellen“ auf den Themenseiten) hat.

Aufruf (nach tools/build.py):  python3 tools/quellen_pruefen.py
Bei neuen Büchern, Heften, Zeitschriften oder Lehrplänen immer laufen lassen – Exit-Code 1, wenn etwas fehlt.

  • daten/literatur.json   – jedes Werk braucht "apa": {"autoren": [...] oder "org": "...", "verlag"/"url" ...}
  • zeitschriften/*.md     – jeder Beitrag braucht eine:n Autor:in (aus dem Volltext oder Zeile „autor:“; „autor: -“ = ohne)
  • lehrplaene/*.md        – Kopfzeilen apa_hrsg, apa_jahr, apa_titel (apa_zusatz, apa_verlag, apa_url optional)
"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
fehler = []

lit = {b["id"]: b for b in json.load(open(ROOT / "daten" / "literatur.json", encoding="utf-8"))}
for b in lit.values():
    a = b.get("apa")
    if not a:
        fehler.append(f"literatur.json {b['id']}: Feld „apa“ fehlt"); continue
    if not (a.get("org") or a.get("autoren") or a.get("ohneAutor")):   # ohneAutor: Titel rückt nach vorn (Seminar-Handouts)
        fehler.append(f"literatur.json {b['id']}: apa braucht „autoren“ (z. B. [\"Nachname, V.\"]) oder „org“")
    for n in a.get("autoren", []):
        if not re.match(r"^[^,]+, [A-ZÄÖÜ]", n):
            fehler.append(f"literatur.json {b['id']}: Autor „{n}“ nicht im Format „Nachname, V.“")
    if not (a.get("org") or a.get("verlag") or a.get("url") or a.get("zs")):   # zs: Zeitschriftenbeitrag – APA ohne Verlag
        fehler.append(f"literatur.json {b['id']}: Verlag (apa.verlag) fehlt")
    if not (a.get("jahr") or b.get("jahr") or a.get("ohneJahr")):
        fehler.append(f"literatur.json {b['id']}: Jahr fehlt (wirklich ohne Jahr? dann apa.ohneJahr: true → „o. J.“)")

for t in sorted((ROOT / "daten" / "themen").glob("*/*.json")):
    s = t.read_text(encoding="utf-8")
    for i in set(re.findall(r'data-buch=\\?"([^|\\"]+)', s)) | {x["id"] for x in json.loads(s).get("buch", [])}:
        if i not in lit:
            fehler.append(f"{t.parent.name}/{t.stem}: Buch „{i}“ steht nicht in literatur.json")

for h in json.load(open(ROOT / "daten" / "zeitschriften.json", encoding="utf-8")):
    for a in h["artikel"]:
        if not a.get("autor"):
            fehler.append(f"zeitschriften/{h['id']}.md S. {a['seite']} „{a['titel'][:40]}“: Autor:in fehlt (Zeile „autor: …“)")
        if a.get("druck") and not re.match(r"^\d+(–\d+)?$", a["druck"]):
            fehler.append(f"zeitschriften/{h['id']}.md S. {a['seite']}: „druck: {a['druck']}“ nicht im Format 25–27")

for p in sorted((ROOT / "lehrplaene").glob("*.md")):
    kopf = p.read_text(encoding="utf-8").split("\n## ")[0]
    for k in ("apa_hrsg", "apa_jahr", "apa_titel"):
        if not re.search(rf"^{k}: \S", kopf, re.M):
            fehler.append(f"lehrplaene/{p.name}: Kopfzeile „{k}:“ fehlt")

# Jede Sachinfo braucht mindestens einen Beleg oder die Marke „ohne Beleg“ (Stand 21.12.2026: alle 206 Themen erfüllt)
for p in sorted((ROOT / "inhalte").glob("*/*.md")):
    if p.parent.name in ("arten", "klassenleben"):
        continue
    m = re.search(r"^## Sachinfo.*?\n(.*?)(?=^## |\Z)", p.read_text(encoding="utf-8"), re.S | re.M)
    if m and "[[" not in re.sub(r"\[\[(art|mat) [^\]]*\]\]", "", m[1]):
        fehler.append(f"{p.parent.name}/{p.name}: Sachinfo ganz ohne Beleg und ohne Marke [[ohne Beleg]]")

r = subprocess.run(["node", str(ROOT / "tools" / "test" / "apa_test.js")], capture_output=True, text=True)
if r.returncode:
    fehler.append("APA-Tests (tools/test/apa_test.js) schlagen fehl:\n" + r.stderr[-800:])

for f in fehler:
    print("  !", f)
print("Quellen:", "alles vollständig" if not fehler else f"{len(fehler)} Probleme")
sys.exit(1 if fehler else 0)
