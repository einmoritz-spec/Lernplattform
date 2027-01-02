#!/usr/bin/env python3
"""Wo kommt eine Art sonst noch vor? Schreibt daten/arten/themen.json für „Noch mehr dazu“ im Steckbrief (js/artenverbund.js):
     { "Eichhörnchen": { "t": [[Thema, Titel]], "s": [[Stunde, Titel, Klasse]], "b": [[von, Blatt, Titel, Klasse]] } }
Namen: alle Arten der Sammlungen und Bücher; in der öffentlichen Fassung sind die geschützten Bücher leer.
Themen: nur Sachunterricht und Schulgarten, wenn der Name dort mindestens zweimal steht, die häufigsten zuerst.
Stunden: wenn der Name im Titel oder in der Kurzbeschreibung steht, Blätter: im Titel. Läuft am Ende von tools/bauen.py."""
import json, re
from pathlib import Path
D = Path(__file__).resolve().parent.parent / "daten"
lies = lambda p: json.loads((D / p).read_text(encoding="utf-8"))
ENDE = r"(?:n|e|s|en|er|es)?"
BUECHER = ("tpw", "tpf", "wfd", "wgv", "kda", "wbl", "wba", "wes", "wpi", "wst", "wsr", "wsm", "wtp")
FAECHER = ("sachunterricht/", "schulgarten/")


def namen():
    aus = {}
    for s in ("tiere", "voegel", "pflanzen", "pilze", "spuren", *BUECHER):
        for a in lies(f"arten/{s}.json")["arten"]:
            n = re.sub(r"\s*\(.*?\)", "", a["name"]).split(",")[0].strip()
            if len(n) > 2: aus[n] = 1
    return sorted(aus)


def main():
    text = {k: v for k, v in lies("index-suche.json").items() if k.startswith(FAECHER)}
    titel = {t["fach"] + "/" + t["id"]: t["titel"] for t in lies("index.json")}
    stunden = [s for s in lies("beispielstunden.json") if s["thema"].startswith(FAECHER)]
    blaetter = [e for k, l in lies("arbeitsblaetter.json").items() if k.startswith(FAECHER) for e in l]
    aus = {}
    for n in namen():
        r = re.compile(r"(?<![\w-])" + re.escape(n) + ENDE + r"(?![\w-])")
        zahl = {k: len(r.findall(titel.get(k, "") + " " + v)) for k, v in text.items() if n in v}
        e = {"t": [[k, titel[k]] for k, z in sorted(zahl.items(), key=lambda x: -x[1]) if z > 1][:6],
             "s": [[s["id"], s["titel"], s["klasse"]] for s in stunden if r.search(s["titel"] + " " + s["kurz"])][:3],
             "b": [[x[2], x[3], x[1], x[0]] for x in blaetter if r.search(x[1])][:3]}
        e = {k: v for k, v in e.items() if v}
        if e: aus[n] = e
    (D / "arten" / "themen.json").write_text(json.dumps(aus, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"themen.json: {len(aus)} Arten")


if __name__ == "__main__":
    main()
