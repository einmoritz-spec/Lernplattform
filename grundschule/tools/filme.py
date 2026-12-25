#!/usr/bin/env python3
"""Prüft die Filme von Terra X: Themen in js/filme.js, Angaben in daten/filme.json, Vorschaubilder und Untertitel in daten/filme/.
   python3 tools/filme.py          ohne Netz
   python3 tools/filme.py --netz   fragt zusätzlich bei Wikimedia Commons nach, ob es jede Datei noch gibt und die Lizenz noch stimmt
Regeln und Ablauf für neue Filme: plan/FILME.md"""
import json, re, struct, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path

ORT = Path(__file__).resolve().parent.parent
FILME = ORT / "daten/filme"
PFLICHT = {"id": str, "t": str, "k": str, "b": str, "s": int, "p": (int, float), "w": list, "datei": str, "pfad": str, "f": list, "von": str}
fehler = []


def webp_groesse(p):
    d = p.read_bytes()[:40]
    if d[12:16] == b"VP8 ":
        b, h = struct.unpack("<HH", d[26:30])
        return b & 0x3FFF, h & 0x3FFF
    if d[12:16] == b"VP8L":
        n = struct.unpack("<I", d[21:25])[0]
        return (n & 0x3FFF) + 1, (n >> 14 & 0x3FFF) + 1
    return struct.unpack("<I", d[24:27] + b"\0")[0] + 1, struct.unpack("<I", d[27:30] + b"\0")[0] + 1


def sekunden(z):
    h, m, s = z.split(":")
    return int(h) * 3600 + int(m) * 60 + float(s)


def pruefe(filme, themen):
    ids = [f.get("id") for f in filme]
    fehler.extend(f"id doppelt: {i}" for i in set(ids) if ids.count(i) > 1)
    for f in filme:
        n = f.get("id", "?")
        for k, typ in PFLICHT.items():
            if not isinstance(f.get(k), typ) or f[k] in ("", []):
                fehler.append(f"{n}: Feld „{k}“ fehlt oder ist leer")
        if not 0 <= f["p"] <= f["s"]:
            fehler.append(f"{n}: Vorschaubild liegt außerhalb des Films")
        if set(f["f"]) - {"1080", "720", "480", "hls", "mov"}:
            fehler.append(f"{n}: unbekannte Fassung")
        bild, text = FILME / f"{n}.webp", FILME / f"{n}.vtt"
        if not bild.exists():
            fehler.append(f"{n}: Vorschaubild fehlt")
        elif webp_groesse(bild) != (640, 360):
            fehler.append(f"{n}: Vorschaubild ist nicht 640 × 360")
        if text.exists() != bool(f.get("ut")):
            fehler.append(f"{n}: Untertitel und Feld „ut“ passen nicht zusammen")
        if text.exists():
            t = text.read_text(encoding="utf-8")
            zeiten = [(sekunden(a), sekunden(b)) for a, b in re.findall(r"^(\S+) --> (\S+)$", t, re.M)]
            if not t.startswith("WEBVTT\n\nNOTE ") or not zeiten:
                fehler.append(f"{n}: Untertitel ohne Kopf, Herkunft oder Zeiten")
            if any(a >= b or b > f["s"] + 1 for a, b in zeiten) or zeiten != sorted(zeiten):
                fehler.append(f"{n}: Zeiten der Untertitel stimmen nicht")
    alle = {f"{t['fach']}/{t['id']}" for t in json.loads((ORT / "daten/index.json").read_text(encoding="utf-8"))}
    for k, l in themen.items():
        if k not in alle:
            fehler.append(f"Thema gibt es nicht: {k}")
        fehler.extend(f"{k}: Film gibt es nicht: {i}" for i in l if i not in ids)
    fehler.extend(f"{i}: steht bei keinem Thema" for i in ids if not any(i in l for l in themen.values()))
    fehler.extend(f"übrige Datei: {p.name}" for p in FILME.iterdir() if p.stem not in ids)


def netz(filme):
    for i in range(0, len(filme), 25):
        teil = {f["datei"]: f for f in filme[i:i + 25]}
        q = urllib.parse.urlencode({"action": "query", "format": "json", "formatversion": 2, "prop": "imageinfo", "iiprop": "url|extmetadata",
                                    "iiextmetadatafilter": "LicenseShortName", "titles": "|".join("File:" + d for d in teil)})
        for versuch in range(12):
            try:
                a = urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + q, headers={"User-Agent": "SchoolToolCheck/1.0"})
                seiten = json.load(urllib.request.urlopen(a, timeout=60))["query"]["pages"]
                break
            except urllib.error.HTTPError as e:
                if e.code != 429 or versuch == 11:
                    raise
                time.sleep(int(e.headers.get("retry-after") or 10) + 1)
        for s in seiten:
            f = teil.pop(s["title"].removeprefix("File:"), None)
            if not f or s.get("missing"):
                fehler.append(f"{s['title']}: nicht auf Commons gefunden")
                continue
            soll, ist = "CC BY-SA 4.0" if f.get("sa") else "CC BY 4.0", s["imageinfo"][0]["extmetadata"]["LicenseShortName"]["value"]
            if soll != ist:
                fehler.append(f"{f['id']}: Lizenz ist {ist}, eingetragen ist {soll}")
            if f"/commons/{f['pfad']}/" not in s["imageinfo"][0]["url"]:
                fehler.append(f"{f['id']}: Pfad stimmt nicht")
        fehler.extend(f"{f['id']}: Dateiname weicht ab" for f in teil.values())


filme = json.loads((ORT / "daten/filme.json").read_text(encoding="utf-8"))
block = re.search(r"const THEMEN = \{\n(.*?)\n\};", (ORT / "js/filme.js").read_text(encoding="utf-8"), re.S)[1]
themen = json.loads("{" + block.rstrip().rstrip(",") + "}")
pruefe(filme, themen)
if "--netz" in sys.argv and not fehler:
    netz(filme)
print("\n".join(fehler))
print(f"{len(filme)} Filme bei {len(themen)} Themen, {len(fehler)} Fehler")
sys.exit(bool(fehler))
