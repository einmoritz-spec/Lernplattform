#!/usr/bin/env python3
"""Kacheln fürs Klexikon auf den Themenseiten: daten/klexikon.json aus den Artikelnamen in js/klexikon.js (THEMEN)
und bei den Tieren (Feld „kx“ in daten/arten/*.json).
Je Artikel: erster Satz und Vorschaubild. Die Artikel selbst lädt die App immer frisch von klexikon.zum.de.

Aufruf im Ordner grundschule:  python3 tools/klexikon.py            schreibt die Datei neu
                               python3 tools/klexikon.py --pruefen   prüft nur, ob es alle Artikel noch gibt
Die Vorschaubilder liegen auf Wikimedia Commons; ihr Ordner ergibt sich aus dem Dateinamen (MD5)."""
import hashlib, json, re, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ORT = Path(__file__).resolve().parent.parent
API = "https://klexikon.zum.de/api.php?"


def hole(**p):
    """eine Abfrage samt Fortsetzungen, als Liste der Antworten"""
    out, weiter = [], {}
    while True:
        u = API + urllib.parse.urlencode({**p, **weiter, "action": "query", "format": "json", "formatversion": 2})
        with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (Unterrichtstool)"}), timeout=60) as r:
            d = json.load(r)
        if "error" in d:
            sys.exit(f"Klexikon meldet: {d['error']}")
        out.append(d["query"])
        weiter = d.get("continue")
        if not weiter:
            return out


def satz(t):
    """erster Satz, bei kurzen die ersten beiden"""
    t = re.sub(r"\s+", " ", t).strip()
    teile = re.split(r"(?<=[a-zäöüß0-9)“][.!?]) (?=[A-ZÄÖÜ„])", t)
    aus = teile[0]
    for x in teile[1:]:
        if len(aus) >= 70 or len(aus) + len(x) > 150:
            break
        aus += " " + x
    return aus


def bildpfad(name, eigene):
    name = name.replace(" ", "_")
    if name in eigene:
        return eigene[name]
    h = hashlib.md5(name.encode()).hexdigest()
    return f"{h[0]}/{h[:2]}/{name}"


def main():
    js = (ORT / "js/klexikon.js").read_text()
    themen = dict(re.findall(r'^  "([a-z]+/[a-z0-9-]+)": "([^"]+)",$', js, re.M))
    index = {f"{t['fach']}/{t['id']}" for t in json.loads((ORT / "daten/index.json").read_text())}
    fehler = [f"kein Thema: {k}" for k in themen if k not in index]
    tiere = {a["kx"] for p in (ORT / "daten/arten").glob("*.json") for a in json.loads(p.read_text()).get("arten", []) if a.get("kx")}   # Artikel in der Großansicht der Tiere
    namen = sorted({x for v in themen.values() for x in v.split("|")} | tiere)
    eigene = {b["name"]: b["url"] for q in hole(list="allimages", ailimit=500, aiprop="url") for b in q["allimages"]}
    stapel = [namen[i:i + 20] for i in range(0, len(namen), 20)]
    seiten = {}

    def laden(l):
        return hole(titles="|".join(l), prop="extracts|pageimages", exintro=1, explaintext=1, exlimit=20, piprop="name", pilimit=20)

    with ThreadPoolExecutor(3) as ex:
        for q in (q for a in ex.map(laden, stapel) for q in a):
            for s in q["pages"]:
                seiten.setdefault(s["title"], {}).update(s)
    aus = {}
    for n in namen:
        s = seiten.get(n)
        if not s or s.get("missing") or not s.get("extract"):
            fehler.append(f"kein Artikel: {n}")
            continue
        aus[n] = [satz(s["extract"]), bildpfad(s["pageimage"], eigene) if s.get("pageimage") else ""]
    print(f"{len(themen)} Themen, {len(aus)} Artikel, ohne Bild: {', '.join(n for n, v in aus.items() if not v[1]) or 'keiner'}")
    for f in fehler:
        print("FEHLER", f)
    if fehler:
        sys.exit(1)
    if "--pruefen" not in sys.argv:
        z = ",\n".join(f"{json.dumps(k, ensure_ascii=False)}:{json.dumps(v, ensure_ascii=False, separators=(',', ':'))}" for k, v in aus.items())
        (ORT / "daten/klexikon.json").write_text("{\n" + z + "\n}\n")


if __name__ == "__main__":
    main()
