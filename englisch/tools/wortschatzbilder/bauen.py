"""Schreibt assets/wortschatz/<id>.svg. Aufruf: python3 tools/wortschatzbilder/bauen.py [id …]   (braucht fonttools, brotli)
Danach node tools/index.mjs, damit Offline-Liste und Version stimmen."""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import kit
from kit import EN, BILDER, svg
for p in sorted(Path(__file__).parent.glob("klasse_*.py")): __import__(p.stem)
ziel = EN / "assets/wortschatz"; ziel.mkdir(exist_ok=True)
for i in sys.argv[1:] or BILDER:
    t = svg(i); (ziel / f"{i}.svg").write_text(t)
    if len(t) > 12000: print("groß:", i, len(t))
tab = next(t for t in json.loads((EN / "data/manifest.json").read_text())["tabs"] if t["id"] == "wortschatz")
soll = {e["id"] for a in tab["areas"] if a["id"] == "themen" for e in a["entries"] if e.get("type") == "vocab"}
print(len(BILDER), "Bilder;", "ohne Bild:", sorted(soll - set(BILDER)) or "keins", "; ohne Thema:", sorted(set(BILDER) - soll) or "keins")
