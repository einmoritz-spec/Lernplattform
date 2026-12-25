#!/usr/bin/env python3
"""Tonaufnahmen für das Fenster „Vogelstimmen“ (js/artenstimmen.js) heraussuchen.

  python3 tools/artenstimmen.py daten/arten/voegel.json          ergänzt „toene“, wo sie fehlen
  python3 tools/artenstimmen.py daten/arten/voegel.json --neu    sucht alle neu

Quelle ist die offene Datenbank GBIF (Datensatz von xeno-canto). xeno-canto selbst wird nicht abgefragt.
Es zählt die Lizenz an der Aufnahme. Bevorzugt: MP3, 8 bis 60 Sekunden, eine Verhaltensangabe,
keine anderen Vögel im Hintergrund, verschiedene Urheber.
"""
import collections, json, re, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

DATENSATZ = "b1047888-ae52-4179-9dd5-5448ea342a24"
JE_ART = {"Gesang": 4, "Trommeln": 2, "Ruf": 3, "Warnruf": 1, "Flugruf": 1, "Bettelruf": 1}
ARTEN = [("drumming", "Trommeln"), ("song", "Gesang"), ("alarm call", "Warnruf"), ("nocturnal flight call", ""), ("flight call", "Flugruf"), ("begging call", "Bettelruf"), ("call", "Ruf")]


def lizenz(u):
    if "publicdomain/zero" in u: return "CC0"
    m = re.search(r"licenses/([a-z-]+)/(\d\.\d)", u or "")
    return f"CC {m[1].upper()} {m[2]}" if m else ""


def suche(key, laender):
    p = [("datasetKey", DATENSATZ), ("mediaType", "Sound"), ("taxonKey", key), ("limit", 300)] + [("country", x) for x in laender]
    with urllib.request.urlopen("https://api.gbif.org/v1/occurrence/search?" + urllib.parse.urlencode(p), timeout=60) as r:
        return json.load(r)["results"]


def aufnahmen(erg):
    for o in erg:
        m = next((x for x in o.get("media", []) if x.get("type") == "Sound" and x.get("format") == "audio/mpeg"), None)
        nr = re.search(r"XC(\d+)", o.get("catalogNumber") or o.get("occurrenceID") or "")
        s = re.match(r"(\d+) s", (m or {}).get("description") or "")
        art = next((d for e, d in ARTEN if (o.get("behavior") or "").strip().lower() == e), "")
        if not (m and nr and s and art and lizenz(m.get("license"))) or not m["identifier"].startswith("https://xeno-canto.org/sounds/"): continue
        s = int(s[1])
        if not 4 <= s <= 150 or re.search("birdnet", m["identifier"], re.I): continue   # automatische Mitschnitte klingen oft schlecht
        fremd = bool(o.get("associatedTaxa"))
        yield (fremd, 0 if 8 <= s <= 60 else 1, abs(s - 25)), {"u": m["identifier"], "art": art, "s": s, "w": m.get("creator") or o.get("recordedBy") or "unbekannt", "l": lizenz(m["license"]), "o": "https://xeno-canto.org/" + nr[1]}


# Störche singen nicht: Das „Trommeln“ ist das Klappern mit dem Schnabel
ANDERS = {"Ciconia ciconia": {"Trommeln": "Klappern", "Gesang": ""}}


def waehlen(a):
    alle = {}
    for laender in (["DE", "AT", "CH"], ["NL", "BE", "DK", "PL", "CZ", "FR", "GB", "SE"], []):
        for rang, t in aufnahmen(suche(a["key"], laender)): alle.setdefault(t["u"], ((len(laender) == 0, *rang), t))
        if len(alle) >= 40: break
    zahl, wer, aus = collections.Counter(), collections.Counter(), []
    for _, t in sorted(alle.values(), key=lambda x: x[0]):
        if zahl[t["art"]] >= JE_ART[t["art"]] or wer[t["w"], t["art"]] >= 1: continue
        zahl[t["art"]] += 1; wer[t["w"], t["art"]] += 1; aus.append(t)
    aus.sort(key=lambda t: list(JE_ART).index(t["art"]))
    um = ANDERS.get(a["latein"], {})
    return [{**t, "art": um.get(t["art"], t["art"])} for t in aus if um.get(t["art"], t["art"])]


if __name__ == "__main__":
    pfad, neu = sys.argv[1], "--neu" in sys.argv
    d = json.load(open(pfad, encoding="utf-8"))
    offen = [a for a in d["arten"] if neu or not a.get("toene")]
    with ThreadPoolExecutor(4) as t:
        for a, toene in zip(offen, t.map(waehlen, offen)):
            a["toene"] = toene; print(f"{a['name']}: {dict(collections.Counter(x['art'] for x in toene))}")
    kopf = {k: v for k, v in d.items() if k != "arten"}
    zeilen = ",\n".join(json.dumps(a, ensure_ascii=False, separators=(",", ":")) for a in d["arten"])
    open(pfad, "w", encoding="utf-8").write(json.dumps(kopf, ensure_ascii=False)[:-1] + ', "arten": [\n' + zeilen + "\n]}\n")
