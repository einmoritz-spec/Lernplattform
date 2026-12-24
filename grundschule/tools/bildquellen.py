"""Quelle zu jedem Bild der App (js/blatt/bildquellen-daten.js) für die Bildquellen auf dem Arbeitsblatt.

Reihenfolge, die erste Angabe gilt (Regeln: plan/BILDQUELLEN.md):
  1. tools/bildquellen.json „bilder“   einzelnes Bild: "lkb 45", "eigen"
  2. :::steckbrief Name [[wf 12–13]]   Bilder des Steckbriefs (inhalte/**/*.md)
  3. bilder/material/<kürzel>-…        Kürzel aus daten/literatur.json
  4. tools/bildquellen.json „ordner“   Ordner oder Muster; das genaueste (längste) zählt
Kürzel stehen in daten/literatur.json oder in „werke“. Bilder ohne Angabe fehlen in der Ausgabe
(auf dem Blatt: „Quelle fehlt“); tools/bildquellen_pruefen.py meldet sie.

Ausgabe:  AB.BILDQUELLEN = { q: [[Kurztext, Titel], …], b: { ordner: { datei: -1 | i | [i, "29"], "*": … } } }
          -1 = eigenes Bild, i = Nummer in q, "*" = alle übrigen Bilder des Ordners
Aufruf:   python3 tools/bildquellen.py   (tools/build.py ruft es mit auf)
"""
import json
import re
from collections import Counter, defaultdict
from fnmatch import fnmatchcase
from pathlib import Path

WURZEL = Path(__file__).resolve().parent.parent
REGELN = WURZEL / "tools" / "bildquellen.json"
ZIEL = WURZEL / "js" / "blatt" / "bildquellen-daten.js"
ENDUNGEN = {".webp", ".svg", ".png", ".jpg", ".jpeg", ".gif"}
OHNE = ("_v/", "buecher/", "zeitschriften/")   # Vorschaubilder und Buchtitel kommen nicht aufs Blatt
KURZ = {   # lange Herausgeber: Kurzname und Name des Hefts, sonst sind mehrere Hefte desselben Jahres nicht zu unterscheiden
    "Bundesministerium für Landwirtschaft, Ernährung und Heimat": "BMLEH", "Bundesministerium für Ernährung und Landwirtschaft": "BMEL",
    "Bundeszentrum für Ernährung": "BZfE", "Bundeszentrale für politische Bildung": "bpb",
}
STECKBRIEF = re.compile(r"^:::steckbrief\b[^\n]*?\[\[([\w-]+)(?: ([^\]]+))?\]\][^\n]*\n(.*?)^:::\s*$", re.M | re.S)


def nachname(n):
    """„Lehnert, H.-J.“ und „H.-J. Lehnert“ → „Lehnert“ (wie js/apa.js)"""
    n = re.sub(r"\s+", " ", n).strip()
    if "," in n:
        return n.split(",")[0].strip()
    w = n.split(" ")
    i = len(w) - 1
    while i > 1 and re.fullmatch(r"van|de|da|del|den|der|ten|ter", w[i - 1], re.I):
        i -= 1
    return " ".join(w[i:])


def kurz(b):
    """Kurzbeleg wie APA.kurzBuch, mit „u. a.“; freie Lizenz steht dabei."""
    a = b.get("apa") or {}
    if a.get("org"):
        wer = f"{KURZ[a['org']]}, {b['kurz']}" if a["org"] in KURZ else a["org"]
    elif a.get("ohneAutor"):
        wer = "„" + re.split(r"[:–]", a.get("titel") or b["titel"])[0].strip(" „“") + "“"
    else:
        ps = a.get("autoren") or b.get("autoren") or ""
        if isinstance(ps, str):
            ps = [p for p in re.split(r"\s*;\s*", ps.replace("(Hrsg.)", "")) if p.strip()]
        n = [nachname(p) for p in ps]
        wer = n[0] + " u. a." if len(n) > 2 else " & ".join(n) or b["titel"]
    jahr = "o. J." if a.get("ohneJahr") else str(a.get("jahr") or b.get("jahr") or "o. J.").strip()
    lizenz = re.match(r"(CC [A-Z][A-Z-]*(?: \d\.\d)?(?: DE)?|Gemeinfrei)", b.get("lizenz") or "")
    return f"{wer} {jahr}" + (f", {lizenz.group(1).replace('Gemeinfrei', 'gemeinfrei')}" if lizenz else "")


def alle_bilder():
    b = WURZEL / "bilder"
    out = []
    for o in [b, *(p for p in b.rglob("*") if p.is_dir())]:   # rglob folgt Verknüpfungen (tools/bauen.py) nicht
        out += [p for p in o.iterdir() if p.is_file()]
    for o in (p for p in b.rglob("*") if p.is_symlink() and p.is_dir()):
        out += [p for p in (o / q.relative_to(o.resolve()) for q in o.resolve().rglob("*") if q.is_file())]
    rel = {p.relative_to(b).as_posix() for p in out if p.suffix.lower() in ENDUNGEN}
    return sorted(r for r in rel if not r.startswith(OHNE))


def steckbriefe():
    out = {}
    for p in sorted((WURZEL / "inhalte").rglob("*.md")):
        for m in STECKBRIEF.finditer(p.read_text(encoding="utf-8")):
            for z in re.findall(r"^bild:\s*(.+)$", m.group(3), re.M):
                for f in re.findall(r"[\w./-]+\.\w+", z):
                    out.setdefault(f.removeprefix("bilder/"), f"{m.group(1)} {m.group(2) or ''}".strip())
    return out


def zuordnen():
    """{Bild: "kürzel seite"} für alle Bilder mit bekannter Quelle, dazu die Liste der Bilder ohne Quelle"""
    regeln = json.loads(REGELN.read_text(encoding="utf-8"))
    werke = {b["id"]: b for b in json.loads((WURZEL / "daten" / "literatur.json").read_text(encoding="utf-8"))}
    kennt = lambda q: q.split(" ")[0] in werke or q.split(" ")[0] in regeln["werke"]
    falsch = [f"{k}: {q}" for t in ("bilder", "ordner") for k, q in regeln[t].items() if not kennt(q)]
    if falsch:
        raise SystemExit("tools/bildquellen.json, Kürzel unbekannt: " + ", ".join(falsch[:8]))
    muster = sorted(regeln["ordner"].items(), key=lambda x: -len(x[0]))
    brief, da, ohne = steckbriefe(), {}, []
    for f in alle_bilder():
        q = regeln["bilder"].get(f) or (brief.get(f) if kennt(brief.get(f, "-")) else None)
        if not q and f.startswith("material/"):
            n = Path(f).stem
            q = max((i for i in werke if n == i or n.startswith(i + "-")), key=len, default=None)
        if not q:
            q = next((v for m, v in muster if fnmatchcase(f, m) or f.startswith(m + "/")), None)
        if q:
            da[f] = q
        else:
            ohne.append(f)
    return da, ohne, werke, regeln


def main():
    da, ohne, werke, regeln = zuordnen()
    q, nr, ordner = [], {}, defaultdict(dict)
    for f, v in da.items():
        k, _, s = v.partition(" ")
        if k == "eigen":
            wert = -1
        else:
            if k not in nr:
                w = regeln["werke"].get(k)
                nr[k] = len(q)
                q.append(w or [kurz(werke[k]), werke[k]["titel"]])
            wert = [nr[k], s] if s else nr[k]
        o, _, n = f.rpartition("/")
        ordner[o][n] = wert
    voll = Counter(f.rpartition("/")[0] for f in ohne)
    for o, d in ordner.items():   # häufigste Angabe eines Ordners als „*“, aber nur, wenn dort kein Bild ohne Quelle liegt
        if voll[o] or len(d) < 3:
            continue
        h = Counter(json.dumps(v) for v in d.values()).most_common(1)[0]
        if h[1] > 1:
            for n in [n for n, v in d.items() if json.dumps(v) == h[0]]:
                del d[n]
            d["*"] = json.loads(h[0])
    js = lambda x: json.dumps(x, ensure_ascii=False, separators=(",", ":"))
    ZIEL.write_text("/* automatisch erzeugt: tools/bildquellen.py – Quellen der App-Bilder für die Zeile unten auf dem Blatt */\n"
                    "window.AB = window.AB || {};\nAB.BILDQUELLEN = {\nq: [" + ",\n".join(map(js, q)) + "],\nb: {" + ",\n".join(f"{js(o)}:{js(d)}" for o, d in sorted(ordner.items())) + "}};\n", encoding="utf-8")
    print(f"Bildquellen: {len(da)} Bilder mit Quelle, {len(ohne)} ohne")


if __name__ == "__main__":
    main()
