#!/usr/bin/env python3
"""Begleitmaterial eines Hefts vorbereiten: zuordnen, verkleinern, Liste schreiben. Anleitung: plan/HEFTMATERIAL_PLAN.md

  python3 tools/heftmaterial/einbau.py gd-91 /pfad/zum/entpackten/ordner

Liest den Kasten „Material zum Download“ aus der Heft-PDF (Titel zu M1, M2 …, Platz für den Knopf) und ordnet die Dateien den
Beiträgen zu (Fußzeile „Zum Beitrag …“, sonst Reihenfolge). Ergebnis:
  lernplattform-privat/quellen/grundschule/heftmaterial/<heft>.json    Liste, von Hand nachbessern erlaubt – Titel bleiben beim nächsten Lauf stehen
  <Ablage>/<heft>/…                                                    fertige Dateien fürs Hochladen (LP_MATERIAL oder neben den Repos: lernplattform-material)
"""
import json, os, re, sys, unicodedata
from difflib import SequenceMatcher
from pathlib import Path
import pymupdf as fz
import klein

GS = Path(__file__).resolve().parents[2]
PRIVAT = Path(os.environ.get("LP_HEFTE") or GS.parent.parent / "lernplattform-privat")
ABLAGE = Path(os.environ.get("LP_MATERIAL") or GS.parent.parent / "lernplattform-material")
KOPF = re.compile(r"^(MATERIAL ZUM DOWNLOAD|DOWNLOAD(-?MATERIAL)?)$", re.I)
TON, FILM = (".mp3", ".m4a", ".webm", ".wav"), (".mp4", ".mov")
norm = lambda t: re.sub(r"[^a-z0-9]+", " ", t.lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")).strip()


def beitraege(heft):
    t = (PRIVAT / "quellen/grundschule/zeitschriften" / f"{heft}.md").read_text(encoding="utf-8")
    return int(re.search(r"(?m)^versatz: (-?\d+)", t)[1]), sorted((int(m[2]), m[1].strip()) for m in re.finditer(r"(?m)^## (.+?) \| (\d+) \|", t))


def kaesten(heft, versatz, artikel):
    """Kasten je Beitrag: Platz neben der Überschrift und Titel zu M1, M2 …"""
    out = {}
    d = fz.open(PRIVAT / "dateien/grundschule/zeitschriften/pdf" / f"{heft}.pdf")
    for i, p in enumerate(d):
        if i < 6: continue
        zeilen = [(fz.Rect(l["bbox"]), re.sub(r"[\s\x00-\x1f]+", " ", "".join(s["text"] for s in l["spans"])).strip()) for b in p.get_text("dict")["blocks"] for l in b.get("lines", [])]
        for r, t in zeilen:
            if not KOPF.match(t): continue
            s = max((a for a, _ in artikel if a <= i + 1 - versatz), default=None)
            if s is None or s in out: continue
            unter, y = {}, r.y1; akt = None
            for q, z in sorted(((q, z) for q, z in zeilen if q.y0 >= r.y1 - 2 and abs(q.x0 - r.x0) < 40 and q.y1 < r.y1 + 330), key=lambda x: (round(x[0].y0), x[0].x0)):
                if q.y0 - y > 26 or re.match(r"^(M )?MATERIAL(BEILAGE|PAKET)", z): break
                y = max(y, q.y1); m = re.match(r"^M ?(\d+)(?:\s*[–-]\s*M? ?(\d+))?\s*[:|]?\s*(.*)$", z)
                if m:
                    akt = m[1]; unter[akt] = [m[3].strip(), m[2]]
                elif akt and len(z) > 1 and not re.match(r"^(WORD|PDF|AUDIO)\b", z): unter[akt][0] = (unter[akt][0] + " " + z).strip()
            out[s] = {"kasten": [i + 1, *(round(v, 4) for v in (r.x0 / p.rect.width, r.y0 / p.rect.height, r.x1 / p.rect.width, r.y1 / p.rect.height))], "titel": unter}
    return out


def zerlegen(name):
    """18785-004_GSD73_Klassenlektuere_M1.pdf → (4, „1“, „a“, Rest)"""
    stamm = unicodedata.normalize("NFC", Path(name).stem)
    g = re.match(r"^\d+-(\d+)_", stamm); rest = re.sub(r"^\d+-\d+_", "", stamm); rest = re.sub(r"^(20\d\d_)?GS[DMS]?[_-]?\d{2,3}[_-]?(20\d\d_?)?", "", rest, flags=re.I)
    m = re.search(r"(?:^|_)M(\d+)([a-z]?)(?=_|$|\.)", rest, re.I)
    return int(g[1]) if g else 0, str(int(m[1])) if m else "", m[2].lower() if m else "", (rest[:m.start()] + "_" + rest[m.end():] if m else rest).strip("_")


def main(heft, ordner):
    versatz, artikel = beitraege(heft); kasten = kaesten(heft, versatz, artikel); titel_zu = dict(artikel)
    dateien = sorted(p for p in Path(ordner).iterdir() if p.suffix.lower() in (".pdf", ".zip", *TON, *FILM))
    gruppen = {}
    for p in dateien: gruppen.setdefault(zerlegen(p.name)[0], []).append(p)
    # Zuordnung über die Fußzeile „Zum Beitrag …“
    wohin = {}
    for g, ps in gruppen.items():
        punkte = {}
        for p in ps:
            if p.suffix.lower() != ".pdf": continue
            d = fz.open(p); t = re.sub(r"\s+", " ", " ".join(q.get_text() for q in d)); m = re.search(r"[Zz]um Beitrag:?\s*(.{0,140})", t)
            if not m: continue
            s = re.match(r"(?:auf )?S\. ?(\d+)", m[1])
            for a, at in artikel:
                n, f = norm(at), norm(m[1])
                w = 1 if s and int(s[1]) == a else .95 if n and n in f else max((SequenceMatcher(None, n, f[k:k + len(n)]).ratio() for k in range(0, max(1, len(f) - len(n) + 1), 2)), default=0)
                punkte[a] = max(punkte.get(a, 0), w)
        b = max(punkte, key=punkte.get, default=None)
        if b and punkte[b] >= .8: wohin[g] = b
    # Rest: Gruppen und Beiträge haben dieselbe Reihenfolge
    for g in sorted(gruppen):
        if g in wohin: continue
        vor, nach = max((wohin[x] for x in wohin if x < g), default=0), min((wohin[x] for x in wohin if x > g), default=999)
        frei = [a for a, _ in artikel if vor < a < nach and a not in wohin.values()]; mit = [a for a in frei if a in kasten] or frei
        if len(mit) == 1: wohin[g] = mit[0]
        else: print(f"  ! Gruppe {g:03} nicht eindeutig (Beiträge {mit}): {gruppen[g][0].name}")
    zieldatei = PRIVAT / "quellen/grundschule/heftmaterial" / f"{heft}.json"; alt = json.loads(zieldatei.read_text(encoding="utf-8")) if zieldatei.exists() else {}
    namen = {m[2]: m[1] for b in alt.values() for m in b["m"]}
    ziel = ABLAGE / heft; ziel.mkdir(parents=True, exist_ok=True); aus = {}; vorher = nachher = 0
    for g, a in sorted(wohin.items(), key=lambda x: (x[1], x[0])):
        k = kasten.get(a, {}); e = aus.setdefault(str(a), {**({"kasten": k["kasten"]} if k else {}), "m": []})
        for p in gruppen[g]:
            _, nr, zusatz, rest = zerlegen(p.name); endung = p.suffix.lower()
            neu = re.sub(r"-+", "-", norm(f"{g:03} {'m' + nr + zusatz if nr else ''} {rest}").replace(" ", "-")) + (".m4a" if endung in TON else ".mp4" if endung in FILM else endung)
            z, seiten, stufe = ziel / neu, 0, ""
            if not z.exists() or z.stat().st_mtime < p.stat().st_mtime or endung == ".pdf":
                if endung == ".pdf":
                    if z.exists() and z.stat().st_mtime > p.stat().st_mtime: seiten = len(fz.open(z))
                    else: seiten, stufe = klein.pdf(p, z)
                elif endung in TON: klein.ton(p, z)
                elif endung in FILM: klein.video(p, z)
                else: klein.bildzip(p, z, lambda n: re.sub(r"^\d+-\d+_", "", re.sub(r"GS[DM]?_?\d+_", "", n)).replace("_", " "))
            von = k.get("titel", {}).get(nr); t = namen.get(neu) or (von[0] if von else "") or rest.replace("_", " ").replace("-", " ")
            if neu not in namen and von and zusatz and (v := re.search(r"(anspruchsvoll|mittel|leicht)", rest)): t += f" ({v[1]})"
            e["m"].append([f"M{nr}{zusatz}" if nr else "", t, neu, seiten, z.stat().st_size]); vorher += p.stat().st_size; nachher += z.stat().st_size
            if stufe and stufe != "klein": print(f"    {stufe}: {p.name}")
        e["m"].sort(key=lambda m: not m[0])   # M1, M2 … zuerst, dann Karten, Bilder, Ton ohne Nummer
        fehlt = [f"M{n}" for n, x in k.get("titel", {}).items() if not any(re.match(rf"M{n}[a-z]?$", m[0]) for m in e["m"])]
        print(f"  S. {a} {titel_zu[a][:46]:46} {len(e['m'])} Dateien{'' if k else ', kein Kasten im Heft'}{', im Kasten, aber keine Datei: ' + ', '.join(fehlt) if fehlt else ''}")
    for a in sorted(set(kasten) - set(wohin.values())): print(f"  ! S. {a} {titel_zu[a][:46]}: Kasten im Heft, aber kein Material")
    zieldatei.parent.mkdir(exist_ok=True); zieldatei.write_text("{\n" + ",\n".join(f' "{a}": {{' + (f'"kasten": {json.dumps(b["kasten"])}, ' if "kasten" in b else "") + '"m": [\n   ' + ",\n   ".join(json.dumps(m, ensure_ascii=False) for m in b["m"]) + "]}" for a, b in aus.items()) + "\n}\n", encoding="utf-8")
    print(f"{heft}: {sum(len(b['m']) for b in aus.values())} Dateien, {vorher / 1e6:.0f} → {nachher / 1e6:.1f} MB")


if __name__ == "__main__":
    if len(sys.argv) != 3: sys.exit(__doc__)
    main(*sys.argv[1:])
