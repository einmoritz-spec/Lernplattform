"""Schulferien und Feiertage aller 16 Bundesländer → daten/kalender.json (für die Jahresplanung).
Quelle: OpenHolidays API – Rohdaten https://github.com/openpotato/openholidaysapi.data (ODbL 1.0, aus öffentlichen Quellen der Länder).
Aufruf: git clone --depth 1 https://github.com/openpotato/openholidaysapi.data /tmp/ohd && python3 tools/kalender.py /tmp/ohd
Danach die Datei prüfen (Stichproben gegen die Seite des Kultusministeriums) und vor jedem neuen Schuljahr neu erzeugen."""
import csv, json, sys, datetime
from pathlib import Path
SRC = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/ohd") / "src/de"
ZIEL = Path(__file__).resolve().parent.parent / "daten/kalender.json"
VON, BIS = "2024-01-01", "2031-12-31"

def de(name):
    for teil in name.split(","):
        if teil.startswith("DE "): return teil[3:].strip()
    return name

laender = {}
for r in csv.DictReader(open(SRC / "subdivisions.csv", encoding="utf-8-sig"), delimiter=";"):
    if "-" in r["ShortName"]: continue  # Teilgebiete (z. B. BY-AU Augsburg) sind kein eigenes Land
    laender[r["ShortName"]] = {"name": de(r["Name"]), "ferien": []}
for kurz in laender:
    f = SRC / f"holidays/holidays.school.{kurz.lower()}.csv"
    if not f.exists(): continue
    for r in csv.DictReader(open(f, encoding="utf-8-sig"), delimiter=";"):
        s, e = r["StartDate"], r["EndDate"] or r["StartDate"]
        if e < VON or s > BIS: continue
        gruppen = [x for x in (r.get("Groups") or "").split(",") if x]
        if gruppen and not any(g.endswith("-ABS") for g in gruppen): continue  # nur allgemeinbildende Schulen (MV)
        subs = [x for x in (r.get("Subdivisions") or "").split(",") if x]
        if subs and kurz not in subs and not any(x.startswith(kurz + "-") for x in subs): continue
        eintrag = [s, e, de(r["Name"])]
        if any("-" in x for x in subs): eintrag.append("regional")  # gilt nur für einen Teil des Landes
        laender[kurz]["ferien"].append(eintrag)
    laender[kurz]["ferien"].sort()
feiertage = []
for r in csv.DictReader(open(SRC / "holidays/holidays.public.csv", encoding="utf-8-sig"), delimiter=";"):
    s = r["StartDate"]
    if s < VON or s > BIS: continue
    subs = sorted({x.split("-")[0] for x in r["Subdivisions"].split(",") if x})
    teil = any("-" in x for x in r["Subdivisions"].split(",") if x)
    feiertage.append([s, de(r["Name"]), subs] + (["regional"] if teil else []))
feiertage.sort()
daten = {"quelle": "OpenHolidays API (openholidaysapi.org), Rohdaten openpotato/openholidaysapi.data, Lizenz ODbL 1.0",
         "stand": datetime.date.today().isoformat(), "laender": laender, "feiertage": feiertage}
ZIEL.write_text(json.dumps(daten, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(ZIEL, sum(len(l["ferien"]) for l in laender.values()), "Ferienzeiträume,", len(feiertage), "Feiertage,", ZIEL.stat().st_size // 1024, "KB")
