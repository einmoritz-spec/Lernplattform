#!/usr/bin/env python3
"""Fertiges Druckmaterial (PDF) für den geschützten Bereich „Zum Ausdrucken“ vorbereiten. Anleitung: plan/DRUCKMATERIAL.md

  python3 tools/druckmaterial.py <ordner mit den PDFs>     alle Einträge, zu denen dort eine Datei <id>.pdf liegt
  python3 tools/druckmaterial.py --pruefen                 nur Angaben prüfen

Quelle:   lernplattform-privat/quellen/grundschule/druckmaterial.json   (von Hand, Titel und Texte nur dort)
Ergebnis: <Ablage>/druck/<id>.pdf                                       Original, Byte für Byte (außer mit "kleiner": true), zum Hochladen (tools/heftmaterial/hochladen.py druck)
          lernplattform-privat/dateien/grundschule/druckmaterial/<id>/<Seite>.webp   kleine Vorschau je ausgewählter Seite
          lernplattform-privat/quellen/grundschule/druckmaterial-karten.json          Seitenmaße, Sperre, Kartenrahmen für die Tafel
"""
import json, os, shutil, sys
from pathlib import Path

GS = Path(__file__).resolve().parents[1]
PRIVAT = Path(os.environ.get("LP_HEFTE") or GS.parent.parent / "lernplattform-privat")
ABLAGE = Path(os.environ.get("LP_MATERIAL") or GS.parent.parent / "lernplattform-material") / "druck"
QUELLE, KARTEN = PRIVAT / "quellen/grundschule/druckmaterial.json", PRIVAT / "quellen/grundschule/druckmaterial-karten.json"
BILDER = PRIVAT / "dateien/grundschule/druckmaterial"
PFLICHT = ("titel", "art", "klassen", "kurz", "von", "teile", "orte")


def seiten(s):
    """„3-6,9“ → [3, 4, 5, 6, 9]"""
    aus = []
    for t in str(s).split(","):
        a, _, b = t.strip().partition("-"); aus += range(int(a), int(b or a) + 1)
    return aus


def alle_seiten(m): return sorted({n for t in m["teile"] for n in seiten(t[1])})


def streifen(maske):
    """belegte Abschnitte einer Zeilen- oder Spaltenfolge (Lücke = weißer Steg zwischen den Karten)"""
    aus, a = [], None
    for i, v in enumerate([*maske, False]):
        if v and a is None: a = i
        if not v and a is not None: aus.append((a / len(maske), i / len(maske))); a = None
    return [x for x in aus if x[1] - x[0] > .03]


def rahmen(seite, spalten, zeilen, ab=.012):
    """Kartenrahmen einer Seite [x0, y0, x1, y1] in Anteilen, zeilenweise; ab = Anteil belegter Punkte, ab dem eine Zeile zählt (kleiner bei dünnen Rändern)"""
    import numpy as np, pymupdf as fz
    p = seite.get_pixmap(dpi=72, colorspace=fz.csRGB); belegt = np.frombuffer(p.samples, np.uint8).reshape(p.height, p.width, p.n).min(2) < 246
    z, s = streifen(belegt.mean(1) > ab), streifen(belegt.mean(0) > ab)
    if (len(s), len(z)) != (spalten, zeilen): sys.exit(f"S. {seite.number + 1}: {len(s)} × {len(z)} Karten gefunden, erwartet {spalten} × {zeilen}")
    return [[round(v, 4) for v in (x0, y0, x1, y1)] for y0, y1 in z for x0, x1 in s]


def pruefen(d):
    fehler = [f"{m.get('id')}: „{k}“ fehlt" for m in d for k in PFLICHT if not m.get(k)]
    ids = [m["id"] for m in d]; fehler += [f"{i}: doppelt" for i in set(ids) if ids.count(i) > 1]
    if fehler: sys.exit("\n".join(fehler))


def main(args):
    d = json.loads(QUELLE.read_text(encoding="utf-8")); pruefen(d)
    if args == ["--pruefen"]: print(f"{len(d)} Einträge in Ordnung"); return
    import pymupdf as fz
    from PIL import Image
    ordner = Path(args[0]); ABLAGE.mkdir(parents=True, exist_ok=True)
    aus = json.loads(KARTEN.read_text(encoding="utf-8")) if KARTEN.exists() else {}
    for m in d:
        q = ordner / f"{m['id']}.pdf"
        if not q.exists(): continue
        if m.get("kleiner"):   # riesige Dateien: Bilder auf 450 dpi, feiner als jeder übliche Drucker sie zeigt
            sys.path.insert(0, str(GS / "tools/heftmaterial")); import klein; klein.pdf(q, ABLAGE / q.name, ab=500, auf=450, guete=95)
        else: shutil.copyfile(q, ABLAGE / q.name)
        pdf, n = fz.open(q), alle_seiten(m); ziel = BILDER / m["id"]
        shutil.rmtree(ziel, ignore_errors=True); ziel.mkdir(parents=True)
        for s in n:
            r = pdf[s - 1].rect; p = pdf[s - 1].get_pixmap(matrix=fz.Matrix(*[560 / max(r.width, r.height)] * 2), colorspace=fz.csRGB)
            Image.frombytes("RGB", (p.width, p.height), p.samples).save(ziel / f"{s}.webp", quality=78, method=6)
        e = aus[m["id"]] = {"mass": {str(s): [round(pdf[s - 1].rect.width), round(pdf[s - 1].rect.height)] for s in n}, "gesperrt": bool(pdf.metadata.get("encryption")), "mb": round((ABLAGE / q.name).stat().st_size / 1e6, 1)}
        if t := m.get("tafel"):
            ohne, karten = set(map(tuple, t.get("ohne", []))), []
            for s in seiten(t["seiten"]):
                k = rahmen(pdf[s - 1], *t["raster"], *([t["ab"]] if "ab" in t else [])) if t.get("raster") else [t.get("ausschnitt", [0, 0, 1, 1])]
                karten += [[s, *b] for i, b in enumerate(k, 1) if (s, i) not in ohne]
            e["karten"] = karten
        print(f"{m['id']:28} {len(n):3} Seiten {len(e.get('karten', [])):3} Karten {e['mb']:6} MB{'  gesperrt' if e['gesperrt'] else ''}")
    KARTEN.write_text(json.dumps(aus, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


if __name__ == "__main__":
    if len(sys.argv) != 2: sys.exit(__doc__)
    main(sys.argv[1:])
