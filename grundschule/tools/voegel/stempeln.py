"""Trägt in bilder/voegel/index.json und <id>-d.json je Art Stempel (s) und Größe (g) des Bilderblatts ein: python3 stempeln.py
Nötig nur, wenn Blätter ohne backen.js dazugekommen sind, etwa nach dem Zusammenführen zweier Branches.
Die App lädt das Blatt mit dem Stempel in der Adresse und zeigt es nur, wenn die Größe stimmt. So trifft nie ein altes Blatt
aus dem Speicher des Geräts auf ein neues Verzeichnis."""
import hashlib
import json
from pathlib import Path

from PIL import Image

ORT = Path(__file__).resolve().parents[2] / "bilder/voegel"
def stempel(e, blatt):
    neu = {"s": hashlib.md5(blatt.read_bytes()).hexdigest()[:6], "g": list(Image.open(blatt).size)}
    anders = any(e.get(k) != v for k, v in neu.items())
    e.update(neu)
    return anders


def schreib(datei, d):
    datei.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


index = json.loads((ORT / "index.json").read_text(encoding="utf-8"))
neu = sum(stempel(e, ORT / f"{art}.webp") for art, e in index.items())
schreib(ORT / "index.json", dict(sorted(index.items())))
print(len(index), "Arten,", neu, "neu gestempelt")
for datei in sorted(ORT.glob("*-d.json")):
    e = json.loads(datei.read_text(encoding="utf-8"))
    if stempel(e, datei.with_suffix(".webp")):
        schreib(datei, e)
        print(datei.name, "neu gestempelt")
