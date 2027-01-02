#!/usr/bin/env python3
"""Wo kommt eine Art sonst noch vor? Schreibt daten/arten/themen.json für „Noch mehr dazu“ im Steckbrief (js/artenverbund.js):
     { "Eichhörnchen": { "t": [[Thema, Titel]], "s": [[Stunde, Titel, Klasse]], "b": [[von, Blatt, Titel, Klasse]] } }
Bilder „p“ [[Pfad, Titel, Quelle, Spur?]]: Bilder der Themen, deren Titel mit dem Namen beginnt („Hund: drohend“) oder „Spuren des Bibers“ sagt,
ohne Symbolbilder und ohne die Weltraumthemen (Schwan als Sternbild). Quellen aus js/blatt/bildquellen-daten.js, ein Bild ohne Quelle bleibt weg.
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


def quellen():
    s = (D.parent / "js/blatt/bildquellen-daten.js").read_text(encoding="utf-8")
    q = json.JSONDecoder().raw_decode(s, s.index("[", s.index("\nq:")))[0]
    b = json.JSONDecoder().raw_decode(s, s.index("{", s.index("\nb:")))[0]
    def quelle(src):
        m = re.search(r"bilder/(?:_v/)?(?:(.+)/)?([^/?]+)", src)
        o = b.get((m and m[1]) or "", {})
        v = o.get(m[2], o.get("*")) if m else None
        if v is None: return None
        if v == -1: return ""
        i, seite = v if isinstance(v, list) else (v, "")
        seite = re.sub(r"^S\.\s*", "", str(seite).strip())
        return ", ".join(x for x in (q[i][0], "S. " + seite if seite[:1].isdigit() else seite) if x)
    return quelle


def themenbilder():
    quelle, aus, da = quellen(), [], set()
    for p in sorted((D / "themen").glob("*/*.json")):
        k = p.parent.name + "/" + p.stem
        if not k.startswith(FAECHER) or k.split("/")[1] in ("sternenhimmel", "sonnensystem"): continue
        for x in json.loads(p.read_text(encoding="utf-8")).get("bilder") or []:
            src, t = x.get("src"), (x.get("titel") or "").strip()
            if not src or not t or src in da: continue
            q = quelle(src)
            if q is None or re.search("Mulberry|OpenMoji|ARASAAC", q): continue
            da.add(src); aus.append((src, t, q))
    return aus


def main():
    text = {k: v for k, v in lies("index-suche.json").items() if k.startswith(FAECHER)}
    titel = {t["fach"] + "/" + t["id"]: t["titel"] for t in lies("index.json")}
    stunden = [s for s in lies("beispielstunden.json") if s["thema"].startswith(FAECHER)]
    blaetter = [e for k, l in lies("arbeitsblaetter.json").items() if k.startswith(FAECHER) for e in l]
    aus = {}
    bilder = themenbilder()
    for n in namen():
        r = re.compile(r"(?<![\w-])" + re.escape(n) + ENDE + r"(?![\w-])")
        zahl = {k: len(r.findall(titel.get(k, "") + " " + v)) for k, v in text.items() if n in v}
        e = {"t": [[k, titel[k]] for k, z in sorted(zahl.items(), key=lambda x: -x[1]) if z > 1][:6],
             "s": [[s["id"], s["titel"], s["klasse"]] for s in stunden if r.search(s["titel"] + " " + s["kurz"])][:3],
             "b": [[x[2], x[3], x[1], x[0]] for x in blaetter if r.search(x[1])][:3]}
        vorn = re.compile(re.escape(n) + ENDE + r"(?![\w-])")
        spur = re.compile(r"Spuren (?:des|der|vom|von) " + re.escape(n) + ENDE + r"$")
        e["p"] = [[src, t, q, 1] if spur.search(t) else [src, t, q] for src, t, q in bilder if vorn.match(t) or spur.search(t)]
        e = {k: v for k, v in e.items() if v}
        if e: aus[n] = e
    (D / "arten" / "themen.json").write_text(json.dumps(aus, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"themen.json: {len(aus)} Arten")


if __name__ == "__main__":
    main()
