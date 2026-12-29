#!/usr/bin/env python3
"""Baut die Themenbilder: tools/themenbilder/<fach>.py → bilder/themen/<fach>/<id>.svg und <id>-q.svg (Ausschnitt fürs Handy).
  python3 tools/themenbilder/bauen.py werken            alle Bilder des Fachs
  python3 tools/themenbilder/bauen.py werken weben ton  nur diese
  python3 tools/themenbilder/bauen.py --stand           was je Fach noch fehlt
  … --nur-bilder                                        Liste in js/themenbilder.js nicht anfassen (mehrere zeichnen gleichzeitig)
"gestalten" ist kein Fach, sondern der Bereich „Unterricht gestalten“: Kennungen in gestalten_ids.py.
"referendariat" ebenso: acht Stationen, Kennungen in referendariat.py.
Braucht fonttools und brotli. Stilregeln: plan/THEMENBILDER.md"""
import importlib, json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import kit
FAECHER = ["mathe", "deutsch", "sachunterricht", "schulgarten", "werken", "musik", "kunst", "englisch", "gestalten", "referendariat"]
THEMEN = json.loads((kit.GS / "daten" / "index.json").read_text(encoding="utf-8"))
BILDER = {}
def kennungen(fach):
    if fach == "gestalten":
        from gestalten_ids import IDS
        return IDS
    if fach == "referendariat":
        from referendariat import IDS
        return IDS
    return [t["id"] for t in THEMEN if t["fach"] == fach]

def bild(id, hoch=(210, 0, 540, 540)):
    """Vermerkt eine Zeichenfunktion für ein Thema. hoch = (x, y, Breite, Höhe): Ausschnitt fürs Handy und den Themenkopf, ungefähr quadratisch.
    Darf über die Fläche hinausgehen, wenn die Funktion auch dort zeichnet (Hintergrund dann mit Überstand)."""
    def deko(f): BILDER[id] = (f, hoch); return f
    return deko

def svg(inhalt, vb): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(map(str, vb))}" preserveAspectRatio="xMidYMid slice">{inhalt}</svg>'

def main():
    if "--stand" in sys.argv:
        for f in FAECHER:
            alle = kennungen(f); fehlt = [i for i in alle if not (kit.GS / "bilder" / "themen" / f / f"{i}.svg").exists()]
            print(f"{f}: {len(alle) - len(fehlt)} von {len(alle)} fertig" + (", fehlt: " + " ".join(fehlt) if fehlt else ""))
        return
    fach, nur = sys.argv[1], [a for a in sys.argv[2:] if a != "--nur-bilder"]; sys.modules["bauen"] = sys.modules["__main__"]; importlib.import_module(fach)
    alle = set(kennungen(fach)); ziel = kit.GS / "bilder" / "themen" / fach; ziel.mkdir(parents=True, exist_ok=True); fehler = 0
    for id, (f, hoch) in BILDER.items():
        if nur and id not in nur: continue
        kit._n[0] = 0; i = f(); b = len(i.encode()) / 1024; mist = []
        if id not in alle: mist.append("kein Thema dieses Fachs")
        if "<text" in i: mist.append("enthält <text>, bitte wort() nehmen")
        if "<image" in i or "http" in i: mist.append("lädt etwas nach")
        if b > 60: mist.append(f"zu groß ({b:.0f} KB, höchstens 60)")
        if not .75 <= hoch[2] / hoch[3] <= 1.15: mist.append("Ausschnitt fürs Handy nicht annähernd quadratisch")
        if mist: fehler += 1
        (ziel / f"{id}.svg").write_text(svg(i, (0, 0, kit.B, kit.H)), encoding="utf-8"); (ziel / f"{id}-q.svg").write_text(svg(i, hoch), encoding="utf-8")
        print(f"{id}: {b:.1f} KB" + ("  FEHLER: " + "; ".join(mist) if mist else ""))
    if "--nur-bilder" in sys.argv: sys.exit(bool(fehler))
    # Liste für die App: nur dieses Fach neu schreiben
    da = sorted(p.stem for p in ziel.glob("*.svg") if not p.stem.endswith("-q") and p.stem in alle)
    js = kit.GS / "js" / "themenbilder.js"; t = js.read_text(encoding="utf-8")
    neu, n = re.subn(rf'(\n  {fach}: ")[^"]*(")', lambda m: m[1] + " ".join(da) + m[2], t); assert n == 1, "Zeile für das Fach fehlt in js/themenbilder.js"
    js.write_text(neu, encoding="utf-8"); print(f"{len(da)} von {len(alle)} fertig, {fehler} Fehler"); sys.exit(bool(fehler))

if __name__ == "__main__": main()
