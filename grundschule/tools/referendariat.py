#!/usr/bin/env python3
"""Baut aus den PDFs in referendariat/ die Daten der Werkzeuge im Bereich Referendariat:

  daten/referendariat-bilder.json   Leistungsbilder (praktische und mündliche Prüfung), je Indikator der Wortlaut zu Note 1–6
  daten/referendariat-fragen.json   Erschließungsfragen der inhaltlichen Schwerpunkte je Fach und Handlungsfeld
  daten/referendariat-text.json     Seitentexte aller Unterlagen für die Suche {id: [Seite 1, Seite 2, …]}
  daten/referendariat-text-bildungsplan.json   dasselbe für den Bildungsplan 2019 (groß, wird nachgeladen)

Nur nötig, wenn sich PDFs ändern. Braucht pdfplumber und pdftotext.   Aufruf: python3 tools/referendariat.py
"""
import functools, json, re, subprocess
from pathlib import Path
import pdfplumber

W = Path(__file__).resolve().parent.parent
PDF, DATEN = W / "referendariat", W / "daten"
# Rathmann ist nur mit Code lesbar; vom Bildungsplan reicht die neuere Fassung, sie liegt wegen der Größe in einer eigenen Datei
NICHT_IM_TEXT = {"rathmann-integrativer-deutschunterricht", "thueringer-bildungsplan-2015"}
EIGENE_DATEI = "thueringer-bildungsplan-2019"


def glatt(s):
    """Zeilen einer Zelle zusammenziehen; Trennstriche am Zeilenende auflösen, Ergänzungsstriche behalten."""
    s = re.sub(r"[ \t]+", " ", (s or "").replace("\u00ad", "").replace("\uf0b7", "-")).strip()
    s = re.sub(r"(\w)-\n(?!(?:und|oder|bzw|sowie)\b)([a-zäöüß])", r"\1\2", s)
    s = re.sub(r"(\w-|/)\n(?=[A-ZÄÖÜ])", r"\1", s)
    return re.sub(r"\s+", " ", s.replace("\n", " ")).strip()


@functools.cache
def tabellen(name):
    """Alle Tabellenzeilen als (Seite, Zellen). Läuft eine Tabelle ohne Rahmenlinien auf die nächste Seite über,
    erkennt pdfplumber dort keine Tabelle: Dann gelten die Spalten der letzten Tabelle weiter."""
    zeilen, spalten = [], None
    with pdfplumber.open(PDF / f"{name}.pdf") as p:
        for nr, seite in enumerate(p.pages, 1):
            gefunden = seite.find_tables()
            for t in gefunden:
                zeilen += [(nr, z) for z in t.extract()]
                breit = max((r.cells for r in t.rows), key=lambda c: sum(x is not None for x in c))
                spalten = [(c[0], c[2]) for c in breit if c] or spalten
            if gefunden or not spalten:
                continue
            kopf = [w["bottom"] for w in seite.extract_words() if w["top"] < 110 and re.match(r"Seminarinterne|Studienseminar|Bildungswissenschaften", w["text"])]
            oben = max(kopf, default=0) + 1
            zeilen.append((nr, [seite.crop((a, oben, b, seite.height - 60)).extract_text() or "" for a, b in spalten]))
    return zeilen


def leistungsbild(name):
    teile = []
    for nr, z in tabellen(name):
        z = [glatt(c) for c in z]
        if not z[0] or z[0] in ("Notenwert", "Punktwert") or z[0].startswith("Eine Leistung"):
            continue
        if not any(z[1:]):
            m = re.match(r"Anforderung(?:en)?: *(.+)", z[0])
            if m:
                if not teile or teile[-1]["name"] != m[1]:
                    teile.append({"name": m[1], "zeilen": []})
            elif teile:
                teile[-1]["zeilen"].append({"gruppe": z[0]})
        elif len(z) == 7 and teile:
            if z[0].endswith("der Lehramtsanwärter agiert dabei"):  # zwei Zeilen ohne Trennlinie in der Vorlage
                haelften = [re.match(r"(.*?begründet) (.+)", n).groups() for n in z[1:]]
                teile[-1]["zeilen"] += [{"i": z[0].removesuffix(" der Lehramtsanwärter agiert dabei"), "n": [h[0] for h in haelften], "s": nr},
                                        {"i": "der Lehramtsanwärter agiert dabei", "n": [h[1] for h in haelften], "s": nr}]
                continue
            teile[-1]["zeilen"].append({"i": z[0], "n": z[1:], "s": nr})
    return teile


def punkte(zelle):
    """Aufzählung einer Zelle → Liste; der erste Eintrag ist None-markiert, wenn er die Zelle davor fortsetzt."""
    out, weiter = [], None
    for zeile in (zelle or "").split("\n"):
        zeile = zeile.replace("\uf0b7", "-").strip()
        if re.match(r"[-–•] ?\S", zeile):
            out.append(re.sub(r"^[-–•] ?", "", zeile))
        elif out:
            out[-1] += "\n" + zeile
        elif zeile:
            weiter = (weiter + "\n" if weiter else "") + zeile
    return weiter, out


def schwerpunkte(name):
    felder, roh = [], None
    # Deutsch als Zweitsprache: Handlungsfeld und Titel stehen als Text über der Tabelle statt in ihr
    titel = {}
    for nr, text in enumerate(seitentexte(name, roh=True), 1):
        m = re.search(r"Handlungsfeld (\d+)\s+(?:Stand:.*\s+)?([^\n(]+)\n\s*\(([^)]+)\)", text)
        if m:
            titel[nr] = (int(m[1]), glatt(m[2]), glatt(m[3]))
    ohne_titel = not any("Handlungsfeld" in " ".join(c or "" for c in z) for _, z in tabellen(name))
    for nr, z in tabellen(name):
        voll = " ".join(c or "" for c in z)
        m = re.search(r"Handlungsfeld (\d+)", voll)
        if m:
            kopf = (z[0] or "").split("\n(")
            roh = {"nr": int(m[1]), "titel": glatt(kopf[0]), "s": nr, "fragen": [], "bezuege": []}
            if len(kopf) > 1:
                roh["unter"] = glatt(kopf[1]).rstrip(")")
            if felder and felder[-1]["nr"] == roh["nr"]:
                roh = felder[-1]
            else:
                felder.append(roh)
            continue
        if len(z) < 3 or (z[1] or "").strip() == "Erschließungsfragen":
            continue
        if ohne_titel and (not roh or roh["s"] != nr) and nr in titel:
            nummer, name_, unter = titel[nr]
            if not felder or felder[-1]["nr"] != nummer:
                roh = {"nr": nummer, "titel": name_, "s": nr, "fragen": [], "bezuege": [], "unter": unter}
                felder.append(roh)
        if not roh:
            continue
        for ziel, zelle in (("fragen", z[1]), ("bezuege", z[2])):
            weiter, neu = punkte(zelle)
            if weiter and roh[ziel]:
                roh[ziel][-1][0] += "\n" + weiter
            elif weiter:
                roh[ziel].append([weiter, nr])
            for p in neu:
                if ziel == "fragen" and p[:1].islower() and roh[ziel] and "?" not in roh[ziel][-1][0]:
                    roh[ziel][-1][0] += "\n" + p  # Spiegelstrich mitten im Satz
                else:
                    roh[ziel].append([p, nr])
    for f in felder:
        f["fragen"] = [[glatt(t), s] for t, s in f["fragen"] if glatt(t)]
        f["bezuege"] = [glatt(t) for t, _ in f["bezuege"] if glatt(t)]
    return felder


def seitentexte(name, roh=False):
    text = subprocess.run(["pdftotext", str(PDF / f"{name}.pdf"), "-"], capture_output=True, text=True).stdout
    seiten = [s if roh else glatt(s) for s in text.split("\f")]
    return seiten[:-1] if seiten and not seiten[-1] else seiten


def schreib(name, d):
    (DATEN / name).write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def main():
    liste = json.loads((DATEN / "referendariat.json").read_text(encoding="utf-8"))["eintraege"]
    schreib("referendariat-bilder.json", {a: leistungsbild(f"leistungsbilder-{a}") for a in ("praktisch", "muendlich")})
    schreib("referendariat-fragen.json", [
        {"id": e["id"], "fach": e["kurz"], "felder": schwerpunkte(e["id"])} for e in liste if e["id"].startswith("schwerpunkte-")])
    texte = {e["id"]: t for e in liste if not e.get("word") and e["id"] not in NICHT_IM_TEXT and any(t := seitentexte(e["id"]))}
    schreib("referendariat-text-bildungsplan.json", {EIGENE_DATEI: texte.pop(EIGENE_DATEI)})
    schreib("referendariat-text.json", texte)


if __name__ == "__main__":
    main()
