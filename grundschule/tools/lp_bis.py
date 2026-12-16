"""Letzte Seite jedes Lehrplan-Abschnitts aus der PDF-Lesefassung bestimmen und in die
Lehrplan-Dateien schreiben (#### id | Titel | Seite | bis). Danach tools/build.py laufen lassen.
Braucht pdftotext/pdfinfo (poppler-utils). Gesucht wird das Ende des letzten Absatzes/Listenpunkts
ab der Startseite; ohne sicheren Fund bleibt „bis“ leer."""
import json, re, subprocess
from functools import lru_cache
from pathlib import Path
G = Path(__file__).resolve().parent.parent
d = json.loads((G / "daten/lehrplaene.json").read_text(encoding="utf-8"))
norm = lambda s: re.sub(r"[^a-zäöüß0-9]", "", s.lower())

@lru_cache(None)
def seite(pdf, n):
    return norm(subprocess.run(["pdftotext", "-f", str(n), "-l", str(n), str(G / pdf), "-"], capture_output=True, text=True).stdout)

def texte(k):
    out = []
    for b in k["bloecke"]:
        out += b.get("p", []) + b.get("l", []) + [t for _, t in (b.get("o") or [])]
    return [norm(re.sub(r"\[[^\]]*\]|<[^>]+>", "", str(t))) for t in out if t]

bis, ohne = {}, 0
for land, plaene in d.items():
    for key, p in plaene.items():
        if not p.get("pdf"): continue
        ks = [k for g in p["gruppen"] for b in g["bereiche"] for k in b["knoten"]]
        n_pdf = int(subprocess.run(["pdfinfo", str(G / p["pdf"])], capture_output=True, text=True).stdout.split("Pages:")[1].split()[0])
        for i, k in enumerate(ks):
            if not re.fullmatch(r"\d+", str(k["seite"])): continue
            a = int(k["seite"]); nxt = int(ks[i + 1]["seite"]) if i + 1 < len(ks) and str(ks[i + 1]["seite"]).isdigit() else a + 3
            grenze = min(max(nxt, a) + 1, n_pdf, a + 8); ende = None
            for t in reversed(texte(k)[-4:]):
                if len(t) < 12: continue
                fund = [n for n in range(a, grenze + 1) if t[-40:] in seite(p["pdf"], n)]
                if fund: ende = min(fund, key=lambda n: abs(n - nxt)); break
            if ende is None: ohne += 1
            bis[k["id"]] = str(ende) if ende and ende > a else ""

geaendert = 0
for md in sorted((G / "lehrplaene").glob("*.md")):
    zeilen = md.read_text(encoding="utf-8").split("\n")
    for i, z in enumerate(zeilen):
        m = re.match(r"^(\s*)#### (.*)$", z)
        if not m: continue
        teile = [t.strip() for t in m.group(2).split("|")]
        if teile[0] not in bis or len(teile) < 3: continue
        teile = teile[:3] + ([bis[teile[0]]] if bis[teile[0]] else [])
        neu = m.group(1) + "#### " + " | ".join(teile)
        if neu != z: zeilen[i] = neu; geaendert += 1
    md.write_text("\n".join(zeilen), encoding="utf-8")
print("Abschnitte mit bis:", sum(1 for v in bis.values() if v), "ohne Fund:", ohne, "Zeilen geändert:", geaendert)
