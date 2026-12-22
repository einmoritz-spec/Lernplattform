#!/usr/bin/env python3
"""Begleitmaterial eines Hefts vorbereiten: zuordnen, verkleinern, Liste schreiben. Anleitung: plan/HEFTMATERIAL_PLAN.md

  python3 tools/heftmaterial/einbau.py gd-91 /pfad/zum/entpackten/ordner

Liest den Kasten „Material zum Download“ aus der Heft-PDF (Titel zu M1, M2 …, Platz für den Knopf) und ordnet die Dateien den
Beiträgen zu (Fußzeile „Zum Beitrag …“, sonst Reihenfolge). Ergebnis:
  lernplattform-privat/quellen/grundschule/heftmaterial/<heft>.json    Liste, von Hand nachbessern erlaubt – Titel bleiben beim nächsten Lauf stehen
  <Ablage>/<heft>/…                                                    fertige Dateien fürs Hochladen (LP_MATERIAL oder neben den Repos: lernplattform-material)
"""
import hashlib, json, os, re, sys, unicodedata
from collections import Counter
from difflib import SequenceMatcher
from pathlib import Path
import pymupdf as fz
from PIL import Image
import klein

GS = Path(__file__).resolve().parents[2]
PRIVAT = Path(os.environ.get("LP_HEFTE") or GS.parent.parent / "lernplattform-privat")
ABLAGE = Path(os.environ.get("LP_MATERIAL") or GS.parent.parent / "lernplattform-material")
KOPF = re.compile(r"^(MATERIAL ZUM DOWNLOAD|Material zum Download|DOWNLOAD(-?MATERIAL)?|Download(-?[Mm]aterial)?)$")   # Schreibweise zählt: „material zum Download“ steht nur in der Werbung
# wo der Knopf sonst hingehört, der Reihe nach: eigene Download-Zeile, Materialkasten am Rand, einzelnes Wort
ANKER = [KOPF, re.compile(r"^(M )?(ZUM DOWNLOAD|DL ZUM DOWNLOAD)$"), re.compile(r"^(M )?MATERIAL(PAKET|BEILAGE)$"), re.compile(r"^(M )?MATERIAL$|^Download:$"),
         re.compile(r"^der Zeitschrift\.$")]   # „mathe spezial“: Lösung steht in der digitalen Ausgabe
ANKER_KK = [re.compile(r"^((Material|Beitrag) zum )?Download:$|^zum Download:$"), re.compile(r"^Download zu diesem Beitrag$"), re.compile(r"^Zusatzmaterial:?$"), re.compile(r"^Material und Werkzeuge?$")]   # KreativKlasse: Kreis am Rand, Kasten mit Code, sonst „Material und Werkzeuge“ im Steckbrief
KOPF_FM = re.compile(r"^(Material|MATERIALÜBERSICHT)$")      # Fördermagazin: grüner Kasten am Rand, ab 2/2023 „MATERIALÜBERSICHT“ in der Leiste „Auf einen Blick“
TON, FILM = (".mp3", ".m4a", ".webm", ".wav"), (".mp4", ".mov")
norm = lambda t: re.sub(r"[^a-z0-9]+", " ", t.lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")).strip()


WEG = re.compile(r"^(name|datum|arbeitsblatt|kopiervorlage|material|infoblatt|info|inhalt|übersicht|vorlage|bildkarten?|wortkarten?|karteikarte.*|lösung(en)?|checkliste|gedicht|text|lesetext|tipp|m ?\d+\w?|\d+|.*©.*|.*friedrich verlag.*|.*grundschul(e (deutsch|mathematik|sachunterricht)|magazin).*|.*zum beitrag.*|arbeitsblatt *(\||werken|kreativ|gesund|methoden|technik).*|werken & gestalten|deutsch als zweitsprache|material kompakt|digitale medien in der grundschule|sonderheft (kunst|musik|sport)|kreativ gestalten|https?:.*)[: _]*$", re.I)


def sauber(t):
    """Trennstellen und Anhängsel aus dem Satz des Hefts entfernen"""
    t = re.sub(r"\u00ad\s?", "", t); t = re.sub(r"(\w)- (?!und\b|oder\b|bzw|&|/)(\w)", lambda m: m[1] + ("-" if m[2].isupper() else "") + m[2], t)
    t = re.split(r" (?=Materialbeilage|MATERIALBEILAGE|Das Material wurde|Material Forscherkarten|[A-ZÄÖÜ]{3,} [A-ZÄÖÜ]{3,})", t)[0]
    t = re.split(r" (?:(?:Neu: )?Wahlweise in versch|NUR IM DOWNLOAD|Bitte beachten:|Alle Arbeitsblätter stehen|D Alle Downloads|Zum Kapitel \d+ des Hörspiels|Würfelnetze: http|Story-Mapping als|4-PHASEN-MODELL|„Ich fühlte mich)", re.sub(r"\s+", " ", t))[0]      # Hinweise und Fließtext unter der Titelliste
    return re.sub(r" D$", "", t.strip()).strip(" :;,")      # „D“ = nur als Download


def ueberschrift(pfad, heft_titel=""):
    """Größte Überschrift auf der ersten Seite eines Blatts"""
    z = []
    for b in fz.open(pfad)[0].get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            s = re.sub(r"[\s\x00-\x1f]+", " ", "".join(x["text"] for x in l["spans"])).strip()
            if l["dir"][0] > .9 and len(re.sub(r"\W", "", s)) > 2 and not WEG.match(s) and norm(s) != norm(heft_titel): z.append((round(max(x["size"] for x in l["spans"]), 1), l["bbox"][1], s))
    if not z: return ""
    g = max(x[0] for x in z); reihe = sorted((y, s) for q, y, s in z if q >= g - .6); out, vor = [], None
    for y, s in reihe:
        if vor is not None and y - vor > g * 1.9: break
        out.append(s); vor = y
    s = sauber(" ".join(out)); s = s.capitalize() if s.isupper() else s
    return s if 3 < len(s) <= 90 else ""


def beitraege(heft):
    t = (PRIVAT / "quellen/grundschule/zeitschriften" / f"{heft}.md").read_text(encoding="utf-8")
    v = re.search(r"(?m)^versatz: (-?\d+)", t)
    return int(v[1]) if v else 0, sorted((int(m[2]), m[1].strip()) for m in re.finditer(r"(?m)^## (.+?) \| (\d+) \|", t))


def heftpdf(heft):
    """Heft-PDF: im privaten Repo, bei neueren Heften nur im Speicher (Ablage <heft>/heft.pdf)"""
    p = PRIVAT / "dateien/grundschule/zeitschriften/pdf" / f"{heft}.pdf"
    return p if p.exists() else ABLAGE / heft / "heft.pdf"


def titel_fm(kopf, zeilen):
    """Fördermagazin: Titelliste unter dem Kopf, auf linken Seiten rechtsbündig; „M2a + b“ gilt für beide"""
    unter, y, akt = {}, kopf.y1, []
    for q, z in sorted(((q, z) for q, z in zeilen if q.y0 >= kopf.y1 - 2 and (abs(q.x0 - kopf.x0) < 32 or abs(q.x1 - kopf.x1) < 12)), key=lambda x: (round(x[0].y0), x[0].x0)):
        if q.y0 - y > 34: break
        y = max(y, q.y1); z = re.sub(r"^[•·▪■–\s]+", "", z)
        m = re.match(r"^M ?(\d+)([a-z]?)(?:(?: ?(?:\+|–|-|/|,|und|bis) ?M? ?(\d*)([a-z]?))(?=[\s:]))?\s*[:|]?\s*(.*)$", z)
        if m:
            akt = [m[1] + m[2]]
            if m[3]: akt += [str(n) + m[4] for n in range(int(m[1]) + 1, int(m[3]) + 1)]
            elif m[4]: akt += [m[1] + chr(c) for c in range(ord(m[2] or "a") + 1, ord(m[4]) + 1)]
            for k in akt: unter[k] = [m[5].strip(), None]
        elif akt and not re.match(r"(?i)^(im heft|zum download|©|foto|abb)", z):
            for k in akt: unter[k][0] = (unter[k][0] + " " + z).strip()
        elif re.match(r"(?i)^(im heft|zum download)", z): akt = []
    for k in unter.values(): k[0] = re.sub(r"\s*\((S\. ?[^)]*|nur digital|digital|(nur )?als Download verfügbar|Download)\)", "", k[0])
    return unter


def kaesten(heft, versatz, artikel):
    """Kasten je Beitrag: Platz neben der Überschrift und Titel zu M1, M2 …"""
    out, pdf = {}, heftpdf(heft)
    if not pdf.exists() or heft.startswith("kk"): return out      # KreativKlasse: Kästen ohne Titelliste → ohne_kasten; sonst: Heft, von dem nur das Material da ist (zeitschriften/<heft>.md mit „nur: material“)
    d = fz.open(pdf)
    for i, p in enumerate(d):
        if i < 3: continue                  # Titel, Werbung, Inhalt
        zeilen = [(fz.Rect(l["bbox"]), re.sub(r"[\s\x00-\x1f]+", " ", "".join(s["text"] for s in l["spans"])).strip()) for b in p.get_text("dict")["blocks"] for l in b.get("lines", []) if l["dir"][0] > .9]
        for r, t in zeilen:
            if heft.startswith("gsm") and re.match(r"^(zu )?diesem Beitrag$", t): t = "MATERIAL"      # Hefte 2021: „Die Materialien zu diesem Beitrag“ am Rand
            if not (KOPF_FM.match(t) if heft.startswith("fm") else KOPF.match(t) or heft.startswith("gsm") and t == "MATERIAL"): continue   # Grundschulmagazin: Kasten heißt nur „MATERIAL“
            s = max((a for a, _ in artikel if a <= i + 1 - versatz), default=None)
            if s is None or s in out: continue
            if heft.startswith("fm"): out[s] = {"kasten": [i + 1, *(round(v, 4) for v in (r.x0 / p.rect.width, r.y0 / p.rect.height, r.x1 / p.rect.width, r.y1 / p.rect.height))], "titel": titel_fm(r, zeilen)}; continue
            unter, y = {}, r.y1; akt = None
            for q, z in sorted(((q, z) for q, z in zeilen if q.y0 >= r.y1 - 2 and abs(q.x0 - r.x0) < 40 and q.y1 < r.y1 + 330), key=lambda x: (round(x[0].y0), x[0].x0)):
                if q.y0 - y > 26 or re.match(r"^(M )?MATERIAL(BEILAGE|PAKET)|^D Alle Downloads", z) or re.match(r"(?i)^(zusätzlich|weitere materialien)", z): break
                y = max(y, q.y1)
                if heft.startswith("gsm") and (b := re.match(r"^M ?(\d+) ?([a-z])(?: ?[–/+,-] ?\d*([a-z]))? (\S.*)$", z)):      # „M1a …“, „M4a–d …“
                    akt = b[1] + b[2]; unter[akt] = [b[4].strip(), None]
                    for c in range(ord(b[2]) + 1, ord(b[3] or b[2]) + 1): unter[b[1] + chr(c)] = unter[akt]
                    continue
                m = re.match(r"^M ?(\d+)(?:\s*[–-]\s*M? ?(\d+))?\s*[:|]?\s*(.*)$", z)
                if not m and heft.startswith("gm"):      # Mathematik zählt ohne „M“: nur fortlaufende Nummern gelten
                    n = re.match(r"^(\d{1,2})(?:\s*[–-]\s*(\d{1,2}))?\s+(\D.*)$", z); m = n if n and (akt is None or int(n[1]) > int(akt)) else None
                if m:
                    akt = m[1]; unter[akt] = [m[3].strip(), m[2]]
                elif akt and len(z) > 1 and not re.match(r"^(WORD|PDF|AUDIO|Nur im Download)\b", z): unter[akt][0] = (unter[akt][0] + " " + z).strip()
            out[s] = {"kasten": [i + 1, *(round(v, 4) for v in (r.x0 / p.rect.width, r.y0 / p.rect.height, r.x1 / p.rect.width, r.y1 / p.rect.height))], "titel": unter}
    for k in out.values(): k["titel"] = {n: [sauber(x[0]), x[1]] for n, x in k["titel"].items()}
    return out


def ohne_kasten(heft, versatz, seite, bis):
    """Beitrag ohne Titelliste im Kasten: Platz neben der Download-Zeile oder dem Materialkasten, sonst freie Stelle oben auf der ersten Seite"""
    pdf = heftpdf(heft)
    if not pdf.exists(): return None
    d = fz.open(pdf); aus = lambda i, r: [i + 1, *(round(v, 4) for v in (r.x0 / d[i].rect.width, r.y0 / d[i].rect.height, r.x1 / d[i].rect.width, r.y1 / d[i].rect.height))]
    zeilen = [(i, fz.Rect(l["bbox"]), re.sub(r"[\s\x00-\x1f]+", " ", "".join(x["text"] for x in l["spans"])).strip())
              for i in range(seite + versatz - 1, min(bis + versatz - 1, len(d))) for b in d[i].get_text("dict")["blocks"] for l in b.get("lines", []) if l["dir"][0] > .9 and l["bbox"][1] > 60 and (not heft.startswith("kk") or l["spans"][0]["size"] >= 8)]
    for muster in (ANKER_KK if heft.startswith("kk") else ANKER):
        for i, r, t in zeilen:
            if muster.match(t): return aus(i, r + (0, 6, 0, 6) if t == "der Zeitschrift." else r)   # dort etwas tiefer, sonst deckt der Knopf die Zeile darüber
    i = seite + versatz - 1; p = d[i]; m = p.get_pixmap(dpi=72, colorspace=fz.csGRAY); im = Image.frombytes("L", (m.width, m.height), m.samples)
    gut = None
    for y in range(18, 300, 3):
        for x in range(int(im.width * .45), im.width - 74, 5):
            lo, hi = im.crop((x, y, x + 58, y + 20)).getextrema()
            if hi - lo < 14 and lo > 120:
                w = abs(y - 62) + (im.width - 74 - x) * .35
                if gut is None or w < gut[0]: gut = (w, x, y)
    if not gut: return [seite + versatz, .86, .035, .9, .055]   # nirgends frei: oben rechts am Rand
    _, x, y = gut; return aus(i, fz.Rect(x - 40, y + 2, x - 2, y + 18))


def zerlegen(name):
    """18785-004_GSD73_Klassenlektuere_M1.pdf → (4, „1“, „a“, Rest)"""
    stamm = unicodedata.normalize("NFC", Path(name).stem)
    g = re.match(r"^\d+[-_](\d+)_", stamm); rest = re.sub(r"^\d+[-_]\d+_", "", stamm)
    rest = re.sub(r"^KK_\d{1,3}_20\d\d_(DLM(_|$))?", "", rest); rest = re.sub(r"_DLM(?=_|$)", "", rest); rest = re.sub(r"^(20\d\d_)?GS(MAG|SU|[DMSZ])?[_-]?\d{2,3}[_-]?(20\d\d_?)?", "", rest, flags=re.I)
    rest = re.sub(r"^(FGS_)?(\d-(20)?\d\d|\d{3})_", "", rest) if stamm.startswith("1497") else rest
    rest = re.sub(r"^\d\d(-\d\d)?_", "", rest)      # Mathematik: Seiten des Beitrags im Namen, z. B. 12-15_
    m = re.search(r"(?:^|_)M_?(\d+(?:-\d+)?)([a-z]?)(?=_|$|\.)", rest, re.I)
    return int(g[1]) if g else 0, re.sub(r"\b0+(?=\d)", "", m[1]) if m else "", m[2].lower() if m else "", (rest[:m.start()] + "_" + rest[m.end():] if m else rest).strip("_")


def main(heft, ordner):
    ht = re.search(r"(?m)^titel: (.+)$", (PRIVAT / "quellen/grundschule/zeitschriften" / f"{heft}.md").read_text(encoding="utf-8")); ht = ht[1] if ht else ""
    versatz, artikel = beitraege(heft); kasten = kaesten(heft, versatz, artikel); titel_zu = dict(artikel)
    aus = PRIVAT / "quellen/grundschule/heftmaterial/auslassen.txt"      # Dateinamen, die draußen bleiben (z. B. Videos mit erkennbaren Kindern)
    raus = {z.split("#")[0].strip() for z in aus.read_text(encoding="utf-8").splitlines()} if aus.exists() else set()
    dateien = sorted(p for p in Path(ordner).iterdir() if p.suffix.lower() in (".pdf", ".zip", *TON, *FILM) and p.name not in raus and p.stat().st_size)
    gruppen, gesehen = {}, set()
    for p in list(dateien):      # inhaltsgleiche Dateien nur einmal
        h = hashlib.md5(p.read_bytes()).hexdigest()
        if heft.startswith(("gm", "fm")): h = (zerlegen(p.name)[0], h)      # dasselbe Blatt in zwei Beiträgen bleibt in beiden
        if h in gesehen: dateien.remove(p); print("    doppelt:", p.name)
        gesehen.add(h)
    for p in dateien: gruppen.setdefault(zerlegen(p.name)[0], []).append(p)
    fest = PRIVAT / "quellen/grundschule/heftmaterial/zuordnung.json"      # von Hand: { "<heft>": { "<Gruppe>": <S. des Beitrags>, "<Gruppe>/<Wort im Dateinamen>": <S.> } }
    wohin = {}
    for n, (g, s) in enumerate((json.loads(fest.read_text(encoding="utf-8")).get(heft, {}) if fest.exists() else {}).items()):
        g, _, wort = g.partition("/"); g = int(g)
        if g not in gruppen: continue
        if wort:      # Teil einer Gruppe gehört zu einem anderen Beitrag
            teil = [p for p in gruppen[g] if wort in p.name]; gruppen[g] = [p for p in gruppen[g] if p not in teil]; g = 900 + n; gruppen[g] = teil
        wohin[g] = s
    # sonst über die Seitenzahl im Dateinamen (GSM_080_12-15_M01 → Beitrag ab S. 12)
    for g, ps in gruppen.items():
        for p in ps:
            m = re.search(r"GSM?[_-]?\d{2,3}[_-](\d\d)(?:-\d\d)?_", p.name)
            if g not in wohin and m and (a := max((a for a, _ in artikel if a <= int(m[1])), default=None)) is not None: wohin[g] = a
    if heft.startswith("gs"):      # Sachunterricht: „Zum Beitrag S. 04–12“ – die Mehrheit der Blätter einer Gruppe zählt (einzelne Fußzeilen sind falsch)
        for g, ps in gruppen.items():
            if g in wohin: continue
            zahl = Counter()
            for p in ps:
                if p.suffix.lower() == ".pdf" and (m := re.search(r"[Zz]um Beitrag:?\s*S\. ?(\d+)", re.sub(r"\s+", " ", " ".join(q.get_text() for q in fz.open(p))))): zahl[int(m[1])] += 1
            if zahl and (a := max((a for a, _ in artikel if a <= zahl.most_common(1)[0][0] + 1), default=None)) is not None: wohin[g] = a
    if heft.startswith("fm"):      # Fördermagazin: Seiten im Dateinamen (FGS_4-21_08-12_M1), sonst Beiträge mit Kasten der Reihe nach
        for g, ps in gruppen.items():
            if g not in wohin and (m := re.search(r"_FGS_(?:\d-\d\d|\d{3})_(\d\d)-\d\d_", ps[0].name)) and (a := max((a for a, _ in artikel if a <= int(m[1]) + 1), default=None)) is not None: wohin[g] = a
        offen, mit = [g for g in sorted(gruppen) if g not in wohin], [a for a in sorted(kasten) if a not in wohin.values()]
        if len(offen) == len(mit): wohin.update(zip(offen, mit))
    # sonst über die Fußzeile „Zum Beitrag …“
    for g, ps in gruppen.items():
        if g in wohin: continue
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
        k = kasten.get(a, {}); platz = k.get("kasten") or ohne_kasten(heft, versatz, a, min((x for x, _ in artikel if x > a), default=a + 4))
        e = aus.setdefault(str(a), {**({"kasten": platz} if platz else {}), "m": []})
        for p in gruppen[g]:
            _, nr, zusatz, rest = zerlegen(p.name); endung = p.suffix.lower()
            neu = re.sub(r"-+", "-", norm(f"{zerlegen(p.name)[0]:03} {'m' + nr + zusatz if nr else ''} {rest}").replace(" ", "-")) + (".m4a" if endung in TON else ".mp4" if endung in FILM else endung)
            z, seiten, stufe = ziel / neu, 0, ""
            if not z.exists() or z.stat().st_mtime < p.stat().st_mtime or endung == ".pdf":
                if endung == ".pdf":
                    if z.exists() and z.stat().st_mtime > p.stat().st_mtime: seiten = len(fz.open(z))
                    else: seiten, stufe = klein.pdf(p, z)
                elif endung in TON: klein.ton(p, z)
                elif endung in FILM: klein.video(p, z)
                else: klein.bildzip(p, z, lambda n: re.sub(r"^\d+-\d+_", "", re.sub(r"GS[DM]?_?\d+_", "", n)).replace("_", " "))
            if "-" in nr and (vb := [k["titel"][str(n)][0] for n in range(int(nr.split("-")[0]), int(nr.split("-")[1]) + 1) if str(n) in k.get("titel", {})]): k["titel"][nr] = [vb[0] + " u. a." if len(vb) > 1 else vb[0], None]
            von = k.get("titel", {}).get(nr + zusatz) or k.get("titel", {}).get(nr); t = namen.get(neu) or (von[0] if von else "") or (ueberschrift(p, ht) if endung == ".pdf" else "") or re.sub(r"^SH_(Kunst|Musik|Sport)_|_(GEMA|GVL)(?=_|$)", "", rest).replace("_", " ").replace("-", " ").strip()
            if neu not in namen and von and zusatz and (v := re.search(r"(anspruchsvoll|mittel|leicht)", rest)): t += f" ({v[1]})"
            if neu not in namen and heft.startswith("gsm") and (v := re.search(r"KL ?(\d)_(\d)", rest, re.I)): t += f" (Kl. {v[1]}/{v[2]})"
            beilage = heft.startswith("gsm") and titel_zu[a].startswith("Sonderheft")      # mehrere Beiträge, jeder zählt ab M1
            e["m"].append(["" if beilage else f"M{nr.replace('-', '–')}{zusatz}" if nr else "", t, neu, seiten, z.stat().st_size]); vorher += p.stat().st_size; nachher += z.stat().st_size
            if stufe and stufe != "klein": print(f"    {stufe}: {p.name}")
    if heft.startswith("gm"):      # Mathematik nummeriert oft durch: was der Kasten nennt, aber bei einem anderen Beitrag liegt, auch hier zeigen
        for a, k in kasten.items():
            for n in k.get("titel", {}):
                if str(a) not in aus or any(re.match(rf"M{n}[a-z]?$", m[0]) for m in aus[str(a)]["m"]): continue
                da = {m[2]: m for b in aus.values() for m in b["m"] if m[0] == f"M{n}"}
                if len(da) == 1: aus[str(a)]["m"].extend(da.values())
    for a, e in sorted(aus.items(), key=lambda x: int(x[0])):
        a = int(a); k = kasten.get(a, {})
        e["m"].sort(key=lambda m: (not m[0], int(re.search(r"\d+", m[0])[0]) if m[0] else 0))   # M1, M2 … M10 zuerst, dann Karten, Bilder, Ton ohne Nummer
        fehlt = [f"M{n}" for n, x in k.get("titel", {}).items() if not any(re.match(rf"M{n}[a-z]?$", m[0]) for m in e["m"])]
        print(f"  S. {a} {titel_zu[a][:46]:46} {len(e['m'])} Dateien{'' if k or not kasten else ', kein Kasten im Heft'}{', im Kasten, aber keine Datei: ' + ', '.join(fehlt) if fehlt else ''}")
    for a in sorted(set(kasten) - set(wohin.values())): print(f"  ! S. {a} {titel_zu[a][:46]}: Kasten im Heft, aber kein Material")
    zieldatei.parent.mkdir(exist_ok=True); zieldatei.write_text("{\n" + ",\n".join(f' "{a}": {{' + (f'"kasten": {json.dumps(b["kasten"])}, ' if "kasten" in b else "") + '"m": [\n   ' + ",\n   ".join(json.dumps(m, ensure_ascii=False) for m in b["m"]) + "]}" for a, b in aus.items()) + "\n}\n", encoding="utf-8")
    print(f"{heft}: {sum(len(b['m']) for b in aus.values())} Dateien, {vorher / 1e6:.0f} → {nachher / 1e6:.1f} MB")


if __name__ == "__main__":
    if len(sys.argv) != 3: sys.exit(__doc__)
    main(*sys.argv[1:])
