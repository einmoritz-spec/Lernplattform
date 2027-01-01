"""Bilderindex für den Bildbrowser (daten/bilder.json).

Liest die bereits erzeugten Daten (Themen, Zeitschriften-Volltexte, Steckbriefe,
Bildersätze, Materialseiten) und ordnet jedes Bild in einen Ordnerbaum ein:

  Themen › Fach › Bereich › Thema
  Steckbriefe & Bildersätze › Satz/Thema › Gruppe
  Zeitschriften › Reihe › Heft   (Bilder darin nach Beitrag gruppiert)
  Materialseiten › Werk › Blatt

Ausgabe (kompakt):
  {"g": [[name, eltern-index, sortierung, link?], ...],
   "b": [[src ohne "bilder/", titel, gruppen-id, untergruppe], ...]}

Aufruf:  python3 tools/bildindex.py   (aus dem Ordner grundschule/)
"""
import html
import json
import re
from pathlib import Path

WURZEL = Path(__file__).resolve().parent.parent
DATEN = WURZEL / "daten"
BLATT = WURZEL / "js" / "blatt"

FAECHER = [
    ("mathe", "Mathe", [("zahl", "Zahl und Operation"), ("raum", "Raum und Form"), ("groessen", "Größen und Messen"),
                        ("muster", "Muster und Strukturen"), ("daten", "Daten und Zufall")]),
    ("deutsch", "Deutsch", [("sprechen", "Sprechen und Zuhören"), ("schreiben", "Schreiben"), ("rechtschreibung", "Rechtschreibung"),
                            ("lesen", "Lesen"), ("literatur", "Literatur"), ("texte", "Sachtexte und Medien"), ("sprache", "Sprache untersuchen")]),
    ("sachunterricht", "Sachunterricht", [("natur", "Tiere und Pflanzen"), ("mensch", "Mensch und Gesundheit"), ("phaenomene", "Natur und Technik"),
                                          ("raum", "Raum und Mobilität"), ("zeit", "Zeit und Wandel"), ("gesellschaft", "Zusammenleben"), ("medien", "Medien")]),
    ("schulgarten", "Schulgarten", [("gestalten", "Garten gestalten"), ("anbau", "Anbau und Pflege"), ("ernte", "Ernte und Verwertung"), ("natur", "Natur erleben und schützen")]),
    ("werken", "Werken", [("werkraum", "Werkraum und Planung"), ("papier", "Papier"), ("textil", "Textil"), ("holz", "Holz"),
                          ("modelle", "Modelle und Fahrzeuge"), ("strom", "Strom und Getriebe"), ("programmieren", "Programmieren")]),
    ("musik", "Musik", [("singen", "Singen und Sprechen"), ("musizieren", "Musizieren"), ("hoeren", "Musik hören"),
                        ("bewegen", "Musik und Bewegung"), ("zeichen", "Noten und Zeichen"), ("kultur", "Musik in unserer Welt")]),
    ("kunst", "Kunst", [("farbe", "Farbe"), ("grafik", "Grafik, Druck, Schrift"), ("raum", "Fläche, Körper, Raum"), ("spiel", "Spiel"),
                        ("kunst", "Kunst begegnen"), ("medien", "Foto und Film")]),
    ("englisch", "Englisch", [("ich", "Ich und andere"), ("alltag", "Schule und Alltag"), ("natur", "Tiere und Natur"),
                              ("kultur", "Feste und Länder"), ("texte", "Geschichten und Reime"), ("sprache", "Sprache lernen")]),
]

gruppen = []          # [id, name, eltern, sort]
gid = {}
bilder = []           # [src, titel, gruppe, untergruppe]
vorhanden = set()     # (src, gruppe)


def gruppe(schluessel, name, eltern=None, sort=0, link=""):
    if schluessel not in gid:
        gid[schluessel] = len(gruppen)
        gruppen.append([len(gruppen), name, gid[eltern] if eltern is not None else -1, sort, link])
    return schluessel


def rein(src, titel, g, ug=""):
    src = src.split("?")[0]
    if not src.startswith("bilder/"):
        return
    if not (WURZEL / src).is_file():
        return
    k = (src, gid[g])
    if k in vorhanden:
        return
    vorhanden.add(k)
    titel = re.sub(r"\s+", " ", html.unescape(titel or "")).strip()
    teile = [re.sub(r"^(\d+\s*\|\s*|(Abb(\.|ildung)|Bild|Fig\.?)\s*\d+[a-z]?\s*[:.–-]\s*)", "", x.strip()) for x in titel.split(" · ")]
    titel = " · ".join(x for x in teile if x)
    bilder.append([src[len("bilder/"):], titel, gid[g], ug])


FIGUR = re.compile(r"<figure\b[^>]*>(.*?)</figure>", re.S)
IMG = re.compile(r"<img\b[^>]*\bsrc=\"([^\"]+)\"[^>]*>", re.S)
ALT = re.compile(r"\balt=\"([^\"]*)\"")
CAP = re.compile(r"<figcaption\b[^>]*>(.*?)</figcaption>", re.S)
TAG = re.compile(r"<[^>]+>")


def figuren(text):
    """(src, titel) aus allen <figure>/<img> eines HTML-Schnipsels."""
    out, gesehen = [], set()
    for f in FIGUR.finditer(text):
        cap = CAP.search(f.group(1))
        cap = TAG.sub("", cap.group(1)) if cap else ""
        imgs = list(IMG.finditer(f.group(1)))
        for m in imgs:
            alt = ALT.search(m.group(0))
            t = cap if (cap and len(imgs) == 1) else ((alt.group(1) if alt else "") or cap)
            out.append((m.group(1), t)); gesehen.add(m.group(1))
    for m in IMG.finditer(text):
        if m.group(1) not in gesehen:
            alt = ALT.search(m.group(0))
            out.append((m.group(1), alt.group(1) if alt else ""))
    return out


def html_in(obj):
    if isinstance(obj, str):
        yield obj
    elif isinstance(obj, dict):
        for v in obj.values():
            yield from html_in(v)
    elif isinstance(obj, list):
        for v in obj:
            yield from html_in(v)


def themen():
    gruppe("themen", "Themen", sort=10)
    for fi, (fach, fname, bereiche) in enumerate(FAECHER):
        ordner = DATEN / "themen" / fach
        if not ordner.is_dir():
            continue
        gruppe(f"t/{fach}", fname, "themen", fi)
        bnamen = dict(bereiche)
        liste = []
        for p in ordner.glob("*.json"):
            t = json.loads(p.read_text(encoding="utf-8"))
            liste.append(t)
        liste.sort(key=lambda t: t.get("titel", ""))
        for t in liste:
            b = t.get("bereich") or ""
            eltern = f"t/{fach}"
            if bereiche and b in bnamen:
                eltern = gruppe(f"t/{fach}/{b}", bnamen[b], f"t/{fach}", [x[0] for x in bereiche].index(b))
            g = gruppe(f"t/{fach}/{b}/{t['id']}", t["titel"], eltern, 0, f"#/thema/{fach}/{t['id']}")
            for x in t.get("bilder") or []:
                rein(x["src"], x.get("titel"), g)
            for h in html_in(t.get("abschnitte") or []):
                for src, tit in figuren(h):
                    rein(src, tit, g)
            if t.get("bild"):
                rein(t["bild"], t["titel"], g)
            if (fach, t["id"]) == ("sachunterricht", "sonnensystem"):   # Auswahl aus der Bilddatenbank der NASA (tools/weltraum.py)
                w = json.loads((DATEN / "weltraum.json").read_text(encoding="utf-8"))
                for x in w["bilder"]:
                    rein(w["ordner"] + x["n"] + ".webp", x["t"], g, "Weltraumbilder")


def js_daten(datei, name):
    txt = (BLATT / datei).read_text(encoding="utf-8")
    m = re.search(re.escape(name) + r"\s*=\s*", txt)
    return json.JSONDecoder().raw_decode(txt[m.end():])[0]


def pg_block(txt):
    """Bildersätze aus Praxis Grundschule 4/2025 einsetzen (stehen nur in der vollständigen Fassung in praxis-grundschule.js)"""
    pg = (BLATT / "praxis-grundschule.js").read_text(encoding="utf-8")
    def ein(m):
        b = re.search(r"\n" + m[1] + r": (\{.*?\n\}),\n", pg, re.S)
        return f'AB.bildsatz("{m[1]}", {b[1]})' if b else m[0]
    return re.sub(r'AB\.bildsatz\("(\w+)", AB\.PG\.\1\)', ein, txt)


def steckbriefe():
    gruppe("steck", "Steckbriefe & Bildersätze", sort=20)
    # Bildersätze aus den Baustein-Dateien (AB.bildsatz("id", { name, ordner, items: [{ f, w }] }))
    for p in sorted(BLATT.glob("bausteine-*.js")):
        txt = pg_block(p.read_text(encoding="utf-8"))
        for m in re.finditer(r'AB\.bildsatz\("([\w-]+)",\s*\{\s*name:\s*"([^"]+)",\s*ordner:\s*"([^"]+)"(.*?)\n\s*\]\s*,?\s*\n?\s*\}\s*\)', txt, re.S):
            sid, name, ordner, rest = m.groups()
            g = gruppe(f"s/satz/{sid}", name, "steck")
            for it in re.finditer(r'\{\s*f:\s*"([^"]+)",\s*w:\s*"([^"]+)"', rest):
                rein(ordner + it.group(1) + ".png", it.group(2), g)
                rein(ordner + it.group(1) + ".webp", it.group(2), g)
    try:
        steck = js_daten("steckbrief-daten.js", "AB.STECKBRIEFE")
    except Exception:
        steck = []
    for s in steck:
        g1 = gruppe(f"s/{s['thema']}", s.get("themaTitel") or s["thema"], "steck")
        g = gruppe(f"s/{s['thema']}/{s.get('gruppe') or '-'}", s.get("gruppe") or s.get("themaTitel"), g1) if s.get("gruppe") else g1
        for i, b in enumerate(s.get("bilder") or []):
            stamm = Path(b).stem
            zusatz = ""
            if i:
                teil = stamm.split("-")[-1]
                zusatz = {"blatt": "Blatt", "frucht": "Frucht", "bluete": "Blüte", "rinde": "Rinde", "samen": "Samen",
                          "nadel": "Nadel", "nadeln": "Nadeln", "zapfen": "Zapfen", "spur": "Spur", "larve": "Larve",
                          "raupe": "Raupe", "ei": "Ei", "nest": "Nest"}.get(teil, "")
            rein("bilder/" + b, s["name"] + (f" ({zusatz})" if zusatz else ""), g)


def zeitschriften():
    hefte = json.loads((DATEN / "zeitschriften.json").read_text(encoding="utf-8"))
    gruppe("zs", "Zeitschriften", sort=30)
    reihen = {}
    for h in hefte:
        reihen.setdefault(h["reihe"], h.get("reihenname") or h["reihe"])
    ordnung = ["gm", "gd", "gs", "fm", "gsm", "kk", "htw", "gsz", "bp"]
    for r, n in reihen.items():
        gruppe(f"z/{r}", n, "zs", ordnung.index(r) if r in ordnung else 9)
    for h in hefte:
        nr = h.get("heftnr") or h.get("nr") or ""
        jahr = h.get("jahr") or ""
        name = (f"{nr} · " if nr else "") + h.get("titel", h["id"])
        zahl = re.sub(r"\D", "", str(h.get("nr") or ""))
        sort = -int(zahl or 0)
        g = gruppe(f"z/{h['reihe']}/{h['id']}", name, f"z/{h['reihe']}", sort, f"#/zeitschriften/{h['id']}")
        artikel = {a.get("seite"): a.get("titel", "") for a in h.get("artikel") or []}
        ki = {a.get("seite") for a in h.get("artikel") or [] if a.get("ki")}   # KI-Abbildungen laut Heft: nicht in die Galerie
        ordner = DATEN / "volltext" / h["id"]
        if not ordner.is_dir():
            continue
        seiten = sorted(ordner.glob("*.json"), key=lambda p: int(p.stem) if p.stem.isdigit() else 999)
        for p in seiten:
            if (int(p.stem) if p.stem.isdigit() else p.stem) in ki:
                continue
            d = json.loads(p.read_text(encoding="utf-8"))
            at = artikel.get(int(p.stem) if p.stem.isdigit() else p.stem, "") or d.get("titel", "")
            for t in html_in(d):
                for src, tit in figuren(t):
                    rein(src, tit or at, g, at)


def material():
    werke = {w["id"]: w for w in json.loads((DATEN / "literatur.json").read_text(encoding="utf-8"))}
    mat = json.loads((DATEN / "material.json").read_text(encoding="utf-8"))
    gruppe("mat", "Materialseiten", sort=40)
    for k, v in mat.items():
        wid = k.split(":")[0] if ":" in k else "lkbm"
        w = werke.get(wid, {})
        g = gruppe(f"m/{wid}", w.get("titel") or wid, "mat")
        srcs = v.get("bilder") or [v.get("bild")]
        for i, s in enumerate(srcs):
            if s:
                rein(s, v.get("titel", "") + (f" (S. {i + 1})" if len(srcs) > 1 else ""), g)
    try:
        prax = js_daten("material-daten.js", "AB.MATERIAL")
    except Exception:
        prax = []
    try:   # nur in der vollständigen Fassung
        prax = js_daten("praxis-grundschule.js", "AB.PG_MATERIAL") + prax
    except Exception:
        pass
    if prax:
        g0 = gruppe("m/praxis", "Praxis Grundschule & weitere Vorlagen", "mat")
        for mid, grp, name, *_ in prax:
            g = gruppe(f"m/praxis/{grp}", grp, g0)
            for ext in (".webp", ".png", ".jpg"):
                rein(f"bilder/praxis/{mid}{ext}", name, g)


def mathebilder():
    """Geld (Münzen, Scheine) und Bilder zu den Duden-Textaufgaben."""
    gruppe("mb", "Mathe-Bilder", sort=25)
    g = gruppe("mb/geld", "Geld", "mb", 0)
    werte = [("1ct", "1 Cent"), ("2ct", "2 Cent"), ("5ct", "5 Cent"), ("10ct", "10 Cent"), ("20ct", "20 Cent"), ("50ct", "50 Cent"),
             ("1euro", "1 Euro"), ("2euro", "2 Euro"), ("5euro", "5 Euro"), ("10euro", "10 Euro"), ("20euro", "20 Euro"),
             ("50euro", "50 Euro"), ("100euro", "100 Euro"), ("200euro", "200 Euro")]
    for f, n in werte:
        rein(f"bilder/geld/{f}.webp", n, g, "Münzen" if "ct" in f or f in ("1euro", "2euro") else "Scheine")
    try:
        ta = js_daten("textaufgaben-daten.js", "AB.TEXTAUFGABEN")
    except Exception:
        ta = []
    g = gruppe("mb/ta", "Textaufgaben (Duden 4. Klasse)", "mb", 1)
    for t in ta:
        if len(t) > 7 and t[7]:
            titel = re.sub(r"^S\.\s*\d+\s*", "", t[2])
            rein(f"bilder/textaufgaben/{t[7]}.webp", titel, g, t[1])


def wortbilder():
    """Zeichnungen aus dem Duden Grundschulwörterbuch (daten/nachschlagen.json gibt es nur in der geschützten Fassung)."""
    p = DATEN / "nachschlagen.json"
    if not p.exists():
        return
    g = gruppe("duden-wb", "Wortbilder (Duden)", sort=24)
    for n, wort, titel, *_ in json.loads(p.read_text(encoding="utf-8"))["bilder"]:
        rein(f"bilder/deutsch/duden/gwb/{n}.webp", titel, g)


def main():
    themen()
    steckbriefe()
    wortbilder()
    mathebilder()
    zeitschriften()
    material()
    # leere Gruppen entfernen, Ids neu vergeben
    belegt = set(b[2] for b in bilder)
    eltern = {g[0]: g[2] for g in gruppen}
    for g in list(belegt):
        e = eltern[g]
        while e != -1:
            belegt.add(e); e = eltern[e]
    neu = {}
    out_g = []
    for g in gruppen:
        if g[0] in belegt:
            neu[g[0]] = len(out_g)
            out_g.append([g[1], neu.get(g[2], -1), g[3]] + ([g[4]] if g[4] else []))
    out_b = [[b[0], b[1], neu[b[2]]] + ([b[3]] if b[3] else []) for b in bilder]
    (DATEN / "bilder.json").write_text(json.dumps({"g": out_g, "b": out_b}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    alle = {p.relative_to(WURZEL).as_posix() for p in (WURZEL / "bilder").rglob("*") if p.is_file()}
    erfasst = {"bilder/" + b[0] for b in bilder}
    print(f"{len(out_b)} Einträge, {len(erfasst)} verschiedene Bilder, {len(out_g)} Ordner; nicht erfasst: {len(alle - erfasst)}")


if __name__ == "__main__":
    main()
