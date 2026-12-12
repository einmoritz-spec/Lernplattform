"""Schreibt alle Portal-Illustrationen nach bilder/."""
import sys
from pathlib import Path
import bilder_mathe, bilder_deutsch, bilder_su, bilder_gross, bilder_sg, bilder_voegel, bilder_start, bilder_neu, bilder_neu2, bilder_werken
ROOT = Path(__file__).resolve().parent.parent / "bilder"
n = 0
for modul, ordner in [(bilder_mathe, "mathe"), (bilder_deutsch, "deutsch"), (bilder_su, "sachunterricht"), (bilder_gross, ""), (bilder_sg, "schulgarten"), (bilder_voegel, "sachunterricht"), (bilder_start, ""), (bilder_neu, None), (bilder_neu2, None), (bilder_werken, None)]:
    for name, inhalt in modul.B.items():
        if not inhalt or name in ("logo", "icon"):  # Logo/Icon (Bleistift) werden von Hand gepflegt
            continue
        if ordner is None:
            ziel = ROOT / modul.ORDNER[name] / (name + ".svg")
        elif ordner == "":
            ziel = ROOT / (name + ".svg") if name in ("logo", "icon", "held") or name.startswith("start-") else None
            if ziel is None:
                fach = "mathe" if name in ("koerper-uebersicht", "figuren-uebersicht", "wuerfelnetze", "vierecke") else \
                       "deutsch" if name in ("schreibprozess-gross", "satzglieder-gross") else "sachunterricht"
                ziel = ROOT / fach / (name + ".svg")
        elif name.startswith("start-"):
            ziel = ROOT / (name + ".svg")
        else:
            ziel = ROOT / ordner / (name + ".svg")
        ziel.parent.mkdir(parents=True, exist_ok=True)
        ziel.write_text(inhalt, encoding="utf-8")
        n += 1
print(n, "Bilder")
