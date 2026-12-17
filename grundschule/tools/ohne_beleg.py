#!/usr/bin/env python3
"""Listet die Stellen mit [[ohne Beleg]] (Prüfung, siehe plan/OHNE_BELEG_PRUEFUNG.md).

  python3 tools/ohne_beleg.py                 → Anzahl je Fach und Datei
  python3 tools/ohne_beleg.py inhalte/mathe/geld.md …  → jede Stelle mit Zeile und Abschnitt
"""
import sys, re
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
M = "[[ohne Beleg]]"
if len(sys.argv) > 1:
    for p in sys.argv[1:]:
        sec = sub = ""
        for i, l in enumerate(open(p, encoding="utf-8"), 1):
            if l.startswith("## "): sec, sub = l[3:].strip(), ""
            elif l.startswith("### "): sub = l[4:].strip()
            if M in l:
                print(f"{i} [{sec}{' / ' + sub if sub else ''}] {l.strip()}")
else:
    ges = 0
    for f in sorted((ROOT / "inhalte").iterdir()):
        z = [(p.name, p.read_text(encoding="utf-8").count(M)) for p in sorted(f.rglob("*.md"))]
        z = [x for x in z if x[1]]
        n = sum(x[1] for x in z); ges += n
        if n: print(f"{f.name}: {n} in {len(z)} Dateien – " + ", ".join(f"{a} {b}" for a, b in z))
    print("gesamt:", ges)
