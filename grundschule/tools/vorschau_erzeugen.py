#!/usr/bin/env python3
"""Vorschaubilder für Kacheln/Raster erzeugen.

bilder/<pfad>.webp  ->  bilder/_v/<pfad>.webp  (längste Seite 480 px, WebP)
Nur Bilder, die größer als 480 px sind; kleinere werden direkt verwendet.
Neu erzeugt wird nur, wenn die Vorschau fehlt oder sich die Dateigröße des Originals geändert hat
(Merkliste: bilder/_v/stand.json – mtime taugt nach einem Git-Checkout nicht).
Zusätzlich entsteht daten/vorschau.js (Verzeichnis, welche Bilder eine Vorschau haben)
und überflüssige Vorschauen (Original gelöscht/verkleinert) werden entfernt.

Aufruf (im Ordner grundschule/):  python3 tools/vorschau_erzeugen.py
"""
import json, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
BILDER = os.path.join(ROOT, "bilder")
VOR = os.path.join(BILDER, "_v")
MAX = 480
QUALITAET = 78
ENDUNGEN = (".webp", ".png", ".jpg", ".jpeg")


def arbeit(args):
    rel, alt = args
    quelle = os.path.join(BILDER, rel)
    gr = os.path.getsize(quelle)
    ziel = os.path.join(VOR, os.path.splitext(rel)[0] + ".webp")
    try:
        with Image.open(quelle) as im:
            w, h = im.size
            if max(w, h) <= MAX:
                return rel, None, "klein", gr
            if os.path.exists(ziel) and alt == gr:
                return rel, ziel, "da", gr
            f = MAX / max(w, h)
            im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") and "transparency" in im.info or im.mode in ("RGBA", "LA") else "RGB")
            im = im.resize((max(1, round(w * f)), max(1, round(h * f))), Image.LANCZOS)
            os.makedirs(os.path.dirname(ziel), exist_ok=True)
            im.save(ziel, "WEBP", quality=QUALITAET, method=4)
            return rel, ziel, "neu", gr
    except Exception as e:
        return rel, None, "fehler: %s" % e, 0


def main():
    dateien = []
    for d, ds, fs in os.walk(BILDER, followlinks=True):
        ds[:] = [x for x in ds if x != "_v"]
        for f in fs:
            if f.lower().endswith(ENDUNGEN):
                dateien.append(os.path.relpath(os.path.join(d, f), BILDER).replace(os.sep, "/"))
    dateien.sort()
    stand_pfad = os.path.join(VOR, "stand.json")
    stand = json.load(open(stand_pfad)) if os.path.exists(stand_pfad) else {}
    neu_stand = {}
    mit, neu, fehler = [], 0, []
    with ProcessPoolExecutor() as ex:
        for rel, ziel, st, gr in ex.map(arbeit, [(r, stand.get(r)) for r in dateien], chunksize=32):
            if ziel: mit.append(rel); neu_stand[rel] = gr
            if st == "neu": neu += 1
            if st.startswith("fehler"): fehler.append((rel, st))
    # Verwaiste Vorschauen entfernen
    soll = {os.path.splitext(r)[0] + ".webp" for r in mit}
    weg = 0
    if os.path.isdir(VOR):
        for d, ds, fs in os.walk(VOR, topdown=False, followlinks=True):
            for f in fs:
                rel = os.path.relpath(os.path.join(d, f), VOR).replace(os.sep, "/")
                if rel not in soll and rel != "stand.json":
                    os.remove(os.path.join(d, f)); weg += 1
            if d != VOR and not os.path.islink(d) and not os.listdir(d): os.rmdir(d)
    os.makedirs(VOR, exist_ok=True)
    json.dump(neu_stand, open(stand_pfad, "w"), separators=(",", ":"), sort_keys=True)
    # Verzeichnis: Ordner -> Dateinamen (ohne Endung), Originalendung merken
    ordner = {}
    for rel in mit:
        d, _, n = rel.rpartition("/")
        ordner.setdefault(d, []).append(n)
    daten = {d: "|".join(sorted(n)) for d, n in sorted(ordner.items())}
    ziel_js = os.path.join(ROOT, "daten", "vorschau.js")
    with open(ziel_js, "w", encoding="utf-8") as f:
        f.write("/* automatisch erzeugt: tools/vorschau_erzeugen.py – Bilder, zu denen es unter bilder/_v/ eine kleine Vorschau gibt */\n")
        f.write("window.VORSCHAU_DATEN=" + json.dumps(daten, ensure_ascii=False, separators=(",", ":")) + ";\n")
    gb = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(VOR) for f in fs) / 1e6 if os.path.isdir(VOR) else 0
    print(f"{len(dateien)} Bilder, {len(mit)} mit Vorschau ({neu} neu erzeugt, {weg} entfernt), Vorschauen gesamt {gb:.0f} MB")
    for r, s in fehler: print("FEHLER", r, s)
    return 1 if fehler else 0


if __name__ == "__main__":
    sys.exit(main())
