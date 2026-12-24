"""Prüft, ob jedes Bild eine Quelle hat (Regeln: plan/BILDQUELLEN.md).

  1. Bilder der App (bilder/**): Quelle über tools/bildquellen.py
  2. fertige Arbeitsblätter und Beispielstunden: eingebettete Pixelbilder (auch in SVG) brauchen bq am Bild
  3. Angaben in tools/bildquellen.json zu Bildern, die es nicht mehr gibt

Aufruf:  python3 tools/bildquellen_pruefen.py     Ausgang 1, wenn etwas fehlt.
Unter „offen“ in tools/bildquellen.json steht, bei welchen Ordnern die Quelle schon erfragt ist: Sie werden nur genannt.
"""
import base64
import json
import re
import sys
from collections import defaultdict
from urllib.parse import unquote

import bildquellen as bq


def pixelbild(src):
    if not src.startswith("data:image/"):
        return False
    kopf, _, rest = src.partition(",")
    if not kopf.startswith("data:image/svg"):
        return True
    svg = base64.b64decode(rest).decode("utf-8", "ignore") if ";base64" in kopf else unquote(rest)
    return "<image" in svg


def ohne_quelle(o, pfad=""):
    """Stellen mit eingebettetem Pixelbild ohne bq"""
    if isinstance(o, dict):
        for k, v in o.items():
            if isinstance(v, str):
                q = o.get("bq") or {}
                if pixelbild(v) and not (q.get("a") if k == "src" else (q.get(k) or {}).get("a")):
                    yield f"{pfad}.{k}"
            else:
                yield from ohne_quelle(v, f"{pfad}.{k}")
    elif isinstance(o, list):
        for i, v in enumerate(o):
            yield from ohne_quelle(v, f"{pfad}[{i}]")


def main():
    da, ohne, _, regeln = bq.zuordnen()
    offen, neu = defaultdict(int), []
    for f in ohne:
        o = next((k for k in regeln["offen"] if f.startswith(k)), None)
        if o:
            offen[o] += 1
        else:
            neu.append(f)
    for o, n in offen.items():
        print(f"  offen: {o} ({n} Bilder) – {regeln['offen'][o]}")
    fehler = [f"Bild ohne Quelle: bilder/{f}" for f in neu]
    fehler += [f"Angabe ohne Bild: {f}" for f in regeln["bilder"] if not (bq.WURZEL / "bilder" / f).exists()]
    for ordner in ("arbeitsblaetter", "beispielstunden"):
        for p in sorted((bq.WURZEL / "daten" / ordner).rglob("*.json")):
            t = p.read_text(encoding="utf-8")
            if "data:image/" in t:
                fehler += [f"Eingebettetes Bild ohne bq: {p.relative_to(bq.WURZEL)} {s}" for s in ohne_quelle(json.loads(t))]
    for f in fehler[:40]:
        print("  !", f)
    print(f"{len(da)} Bilder mit Quelle, {len(fehler)} Fehler")
    return 1 if fehler else 0


if __name__ == "__main__":
    sys.exit(main())
