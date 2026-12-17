#!/usr/bin/env python3
"""Trägt das Ergebnis einer geprüften Datei in plan/OHNE_BELEG_PRUEFUNG.md ein.

  python3 tools/ohne_beleg_protokoll.py <eintrag.json>
eintrag.json: {"fach": "mathe", "datei": "geld.md", "geprueft": 15, "belegt": 3, "korrigiert": 2, "gestrichen": 10,
               "quellen": [["kürzel", "Quelle", "genutzt in"]], "falsch": ["…"], "gestrichen_text": ["alter Wortlaut", …]}
"""
import json, sys
from pathlib import Path
P = Path(__file__).resolve().parent.parent / "plan" / "OHNE_BELEG_PRUEFUNG.md"
e = json.load(open(sys.argv[1], encoding="utf-8"))
s = P.read_text(encoding="utf-8")
def nach(s, kopf, zeilen):
    i = s.index(kopf); j = s.find("\n\n", i)
    if j < 0: j = len(s)
    return s[:j] + "".join("\n" + z for z in zeilen) + s[j:]
s = nach(s, "| Fach | Datei |", [f"| {e['fach']} | {e['datei']} | {e['geprueft']} | {e['belegt']} | {e['korrigiert']} | {e['gestrichen']} |"])
if e.get("quellen"):
    s = nach(s, "| Kürzel | Quelle |", [f"| {a} | {b} | {c} |" for a, b, c in e["quellen"]])
if e.get("falsch"):
    s = nach(s, "## Vorher falsch (Korrekturen)\n", [f"- {e['fach']}/{e['datei']}: {x}" for x in e["falsch"]])
if e.get("gestrichen_text"):
    s = s.rstrip("\n") + f"\n\n### {e['fach']}/{e['datei']}\n" + "".join(
        "\n" + (x if x.startswith("- ") else "- " + x.replace("\n", " ")) for x in e["gestrichen_text"]) + "\n"
P.write_text(s, encoding="utf-8")
print("eingetragen:", e["fach"], e["datei"])
