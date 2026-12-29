"""Trägt in bilder/voegel/index.json je Art Stempel (s) und Größe (g) des Bilderblatts ein: python3 stempeln.py
Nötig nur, wenn Blätter ohne backen.js dazugekommen sind, etwa nach dem Zusammenführen zweier Branches.
Die App lädt das Blatt mit dem Stempel in der Adresse und zeigt es nur, wenn die Größe stimmt. So trifft nie ein altes Blatt
aus dem Speicher des Geräts auf ein neues Verzeichnis."""
import hashlib
import json
from pathlib import Path

from PIL import Image

ORT = Path(__file__).resolve().parents[2] / "bilder/voegel"
datei = ORT / "index.json"
index = json.loads(datei.read_text(encoding="utf-8"))
neu = 0
for art, e in index.items():
    blatt = ORT / f"{art}.webp"
    s, g = hashlib.md5(blatt.read_bytes()).hexdigest()[:6], list(Image.open(blatt).size)
    neu += (e.get("s"), e.get("g")) != (s, g)
    e["s"], e["g"] = s, g
datei.write_text(json.dumps(dict(sorted(index.items())), ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(len(index), "Arten,", neu, "neu gestempelt")
