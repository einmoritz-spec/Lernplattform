"""Prüft den Abschnitt „## Wortschatz“ einzelner Themen, ohne etwas zu schreiben.
   python3 tools/wortschatz_pruefen.py inhalte/sachunterricht/wasservoegel.md [weitere …]
   python3 tools/wortschatz_pruefen.py --alle
Meldet nicht lesbare Zeilen, unbekannte Belege, Artikel-Widersprüche zum Duden Grundschulwörterbuch,
Wörter ohne Beleg und doppelte Wörter. Format: plan/WORTSCHATZ_PLAN.md"""
import re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build  # noqa: E402

ROOT = build.ROOT


def pruefe(pfad):
    src = pfad.read_text(encoding="utf-8")
    m = re.search(r"^## Wortschatz\s*$(.*?)(?=^## |\Z)", src, flags=re.M | re.S)
    if not m:
        return [f"{pfad.name}: kein Abschnitt „## Wortschatz“"], 0, 0
    build.FEHLER.clear()
    build.AKTUELL.clear(); build.AKTUELL.update({"id": pfad.stem, "fach": pfad.parent.name, "titel": pfad.stem})
    ws = build.wortschatz_lesen(m.group(1).strip(), pfad)
    meld = list(build.FEHLER)
    gesehen, ohne = set(), 0
    for e in ws:
        k = e["wort"].lower()
        if k in gesehen:
            meld.append(f"{pfad.name}: „{e['wort']}“ doppelt")
        gesehen.add(k)
        if "ohnebeleg" in e["erkl"]:
            ohne += 1
        elif e["erkl"] and 'class="quelle' not in e["erkl"]:
            meld.append(f"{pfad.name}: „{e['wort']}“ ohne Beleg und ohne [[ohne Beleg]]")
        if "bild" in e and not (ROOT / e["bild"]).exists():
            meld.append(f"{pfad.name}: „{e['wort']}“ – Bild fehlt: {e['bild']}")
    return meld, len(ws), ohne


def main():
    args = sys.argv[1:]
    pfade = sorted((ROOT / "inhalte").glob("*/*.md")) if args == ["--alle"] else [Path(a).resolve() for a in args]
    gesamt = ohne_g = 0
    for p in pfade:
        if p.parent.name in ("arten", "klassenleben"):
            continue
        meld, n, ohne = pruefe(p)
        gesamt += n; ohne_g += ohne
        print(f"{p.parent.name}/{p.name}: {n} Wörter, {ohne} ohne Beleg")
        for x in meld:
            print("  !", x)
    print(f"Summe: {gesamt} Wörter, {ohne_g} ohne Beleg")


if __name__ == "__main__":
    main()
