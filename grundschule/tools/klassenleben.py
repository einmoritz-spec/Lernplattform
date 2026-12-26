#!/usr/bin/env python3
"""Klassenleben (Unterricht gestalten): inhalte/klassenleben/*.md → daten/klassenleben.json.

Kategorien stehen in inhalte/klassenleben/kategorien.json, die Einträge in einer Datei je Kategorie (<id>.md).
Format eines Eintrags (Beschreibung: plan/KLASSENLEBEN_FORMAT.md):

  ## Titel {#id}
  unter: Aktivierung            (Unterbereich der Kategorie)
  auch: ruhe/Konzentrationsspiele  (optional, erscheint dort zusätzlich)
  kurz: Ein Satz für die Karte.
  dauer: 3–5                    (Minuten)
  klassen: 1–4
  sozialform: Plenum (Sitzkreis)   (Plenum, Einzel-, Partner- oder Gruppenarbeit; Aufstellung in Klammern)
  bewegung: ruhig | mittel | viel
  platz: wenig | mittel | viel
  material: – (oder Liste)
  wirkung: aktivierend | konzentrierend | beruhigend
  quelle: f4f A7 (Karte im Kartenset) oder freier Text
  tafel: <Modus der Tafelansicht> (optional; sonst Tafel aus „Für die Kinder“)
  link: https://… | Linktext   (optional)

  ### Tafel  (Inhalt für das Tafel-Werkzeug, siehe brett())
  ### So geht's / Vorlesen / Für die Kinder / ABC / Varianten / Tipps / Wozu / Grenzen / Geändert

Aufruf: python3 tools/klassenleben.py  (läuft auch am Ende von tools/build.py)
"""
import html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
QUELLE = ROOT / "inhalte" / "klassenleben"
ZIEL = ROOT / "daten" / "klassenleben.json"
FELDER = {"art", "sammlung", "unter", "auch", "kurz", "dauer", "klassen", "sozialform", "bewegung", "platz", "material", "wirkung", "quelle", "tafel", "link", "blatt"}
WERTE = {"bewegung": {"ruhig", "mittel", "viel"}, "platz": {"wenig", "mittel", "viel"},
         "wirkung": {"aktivierend", "konzentrierend", "beruhigend"}}
LIT = {b["id"]: b for b in json.loads((ROOT / "daten" / "literatur.json").read_text(encoding="utf-8"))}


def _hefte():
    """Zeitschriftenhefte (gsm-2024-6 …) als Quelle: id → „Grundschulmagazin 6/24“."""
    namen = {"gsm": "Grundschulmagazin", "gm": "Grundschule Mathematik", "gd": "Grundschule Deutsch",
             "gs": "Grundschule Sachunterricht", "fm": "Fördermagazin Grundschule", "pg": "Praxis Grundschule", "kk": "KreativKlasse", "htw": "HTW Praxis", "gsz": "Die Grundschulzeitschrift", "bp": "bildung+"}
    out = {}
    for f in (ROOT / "zeitschriften").glob("*.md"):
        kopf = f.read_text(encoding="utf-8").split("\n---", 1)[0]
        g = dict(re.findall(r"(?m)^(\w+): *(.*)$", kopf))
        if g.get("reihe") in namen:
            out[f.stem] = namen[g["reihe"]] + (" " + g["heftnr"] if g.get("heftnr") else " " + g.get("nr", ""))
    return out


HEFTE = _hefte()
LINK_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>'
BLATT = None     # Suche nach einem Blatt im Begleitmaterial (build.py blatt_finden)
MAT = json.loads((ROOT / "daten" / "material.json").read_text(encoding="utf-8"))


def verweise(t):
    """[[mat kürzel:nr]] → Knopf zur Originalseite (Pop-up), [[kürzel S]] → „S.“-Link ins Werk."""
    def mat(m):
        k = m.group(1); w = MAT.get(k)
        if not w: return m.group(0)
        return f'<a class="kl-mat" href="#" data-buch="{k.split(":")[0]}|{k}" data-tip="Originalseite öffnen – drucken oder als PDF speichern">{html.escape(w["titel"])}</a>'
    def lit(m):
        b = LIT.get(m.group(1)) or ({"id": m.group(1), "kurz": HEFTE[m.group(1)]} if m.group(1) in HEFTE else None)   # Buch oder Zeitschriftenheft
        if not b: return m.group(0)
        if b.get("web"): return f'<a class="kl-s kl-web" href="#" data-buch="{b["id"]}|1" data-tip="{html.escape(b["kurz"])}">{LINK_SVG}</a>'   # Webseite: Link-Symbol statt „S. 1“
        return f'<a class="kl-s" href="#" data-buch="{b["id"]}|{m.group(2)}" data-tip="{html.escape(b["kurz"])}, S. {m.group(2)}">S. {m.group(2)}</a>'
    t = re.sub(r"\[([^\]\[]+)\]\((#/[^)\s]+)\)", r'<a href="\2">\1</a>', t)  # interne Links [Text](#/…)
    t = re.sub(r"\[\[mat ([a-z0-9]+:[0-9.]+)\]\]", mat, t)
    return re.sub(r"\[\[([a-z0-9-]+) ([0-9–-]+)\]\]", lit, t)


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<i>\1</i>", t)
    return verweise(t)


def block(zeilen):
    """Absätze, nummerierte und einfache Listen."""
    out, liste = [], None
    if zeilen and zeilen[0].startswith("|"):   # kleine Tabelle, erste Zeile = Kopf
        r = [[inline(c.strip()) for c in z.strip().strip("|").split("|")] for z in zeilen if z.startswith("|")]
        return '<table class="kl-tab"><tr>' + "".join(f"<th>{c}</th>" for c in r[0]) + "</tr>" + "".join("<tr>" + "".join(f"<td>{c}</td>" for c in x) + "</tr>" for x in r[1:]) + "</table>"
    for z in zeilen:
        m_ol, m_ul = re.match(r"\d+\.\s+(.*)", z), re.match(r"[-•]\s+(.*)", z)
        art = "ol" if m_ol else "ul" if m_ul else None
        if art != liste:
            if liste: out.append(f"</{liste}>")
            if art: out.append(f"<{art}>")
            liste = art
        if art:
            out.append(f"<li>{inline((m_ol or m_ul).group(1))}</li>")
        elif z.strip():
            out.append(f"<p>{inline(z.strip())}</p>")
    if liste: out.append(f"</{liste}>")
    return "".join(out)


def _bilder():
    """Namen der Piktogramme in js/kl-figuren.js (F.name, F.abc.X, F.regel.name) für „{name}“ in den Einträgen"""
    js = (ROOT / "js" / "kl-figuren.js").read_text(encoding="utf-8")
    js = js[js.index("const F = {"):] if "const F = {" in js else js
    return set(re.findall(r"(?m)^\s{4,8}([A-Za-z]\w*):", js)) | set("ABCDEFGHIJKLMNOPQRSTUVWXYZ")


BILDER = _bilder()


def _werkzeuge():
    """Schlüssel der Tafel-Werkzeuge: art("schluessel", …) in js/kl-tafel-*.js und die Tabelle in js/kl-tafel.js"""
    js = "\n".join(p.read_text(encoding="utf-8") for p in sorted((ROOT / "js").glob("kl-tafel*.js")))
    return set(re.findall(r"""\bart\("([\w-]+)",""", js)) | set(re.findall(r"""(?m)^\s+"([\w-]+)": (?:e\.brett && )?\[""", js))


WERKZEUGE = _werkzeuge()


def brett(zeilen, fehler, eid):
    """Abschnitt „### Tafel“: Inhalt für das Tafel-Werkzeug. „name: wert“ = Einstellung, „#### Gruppe“, „- {bild} Text | zweite Spalte | …“."""
    b, g = {"o": {}, "g": []}, None
    for z in zeilen:
        z = z.strip()
        if not z: continue
        m = re.match(r"####\s+(.+)", z)
        if m: g = {"n": m.group(1), "k": []}; b["g"].append(g); continue
        m = re.match(r"[-•]\s+(.+)", z)
        if m:
            if g is None: g = {"n": "", "k": []}; b["g"].append(g)
            t = m.group(1); x = re.match(r"\{([\w.]+)\}\s*", t)
            if x and x.group(1) not in BILDER: fehler.append(f"{eid}: Zeichen „{x.group(1)}“ gibt es nicht (js/kl-figuren.js)")
            k = {"t": [html.unescape(re.sub(r"<[^>]+>", "", inline(y.strip()))) for y in (t[x.end():] if x else t).split("|")]}
            if x: k["b"] = x.group(1)
            g["k"].append(k); continue
        m = re.match(r"([a-zäöü]+):\s*(.*)", z)
        if m and g is None: b["o"][m.group(1)] = m.group(2).strip(); continue
        fehler.append(f"{eid}: Zeile unter „Tafel“ nicht erkannt: {z}")
    return b


def dauer_zahlen(d):
    z = [int(x) for x in re.findall(r"\d+", d)]
    return (min(z), max(z)) if z else (0, 0)


def quelle(text, fehler, eid):
    m = re.fullmatch(r"f4f ([AE])(\d{1,2})", text.strip())
    if m:
        n = int(m.group(2))
        seite = 2 * n + (2 if m.group(1) == "A" else 1)   # Karte E1 = S. 3, A1 = S. 4 (je Nummer erst Entspannung, dann Aktivierung)
        if not 1 <= n <= 21: fehler.append(f"{eid}: Karte {text} gibt es nicht")
        return {"werk": "f4f", "karte": m.group(1) + m.group(2), "seite": seite,
                "text": "fit4future Bewegungspausen, Karte " + ("Aktivierung" if m.group(1) == "A" else "Entspannung") + f" {n}"}
    # „pkhmk 1–6; mrdk 18–19“: Werke aus literatur.json mit „S.“-Link, sonst freier Text
    teile = [x.strip() for x in text.split(";") if x.strip()]
    liste = []
    for t in teile:
        m = re.fullmatch(r"([a-z0-9-]+) (\d+:\S+)", t)
        if m and m.group(1) in HEFTE:      # Blatt aus dem Begleitmaterial: „gsm-2021-3 49:ablauf“
            b = BLATT(m.group(1), m.group(2)) if BLATT else "Blatt nicht prüfbar"
            if isinstance(b, str): fehler.append(f"{eid}: {t} – {b}"); continue
            liste.append({"werk": m.group(1), "seite": f"{b[0]}:{b[1]}" + (f"#{b[2]}" if b[2] > 1 else ""), "blatt": b[3], "text": HEFTE[m.group(1)]}); continue
        m = re.fullmatch(r"([a-z0-9-]+) ([0-9][0-9–, -]*)", t)
        if m and m.group(1) in HEFTE:   # Zeitschriftenheft: „S.“-Link öffnet das Heft im Leser
            liste.append({"werk": m.group(1), "seite": m.group(2).strip(), "text": HEFTE[m.group(1)]}); continue
        if not (m and m.group(1) in LIT): return {"text": text.strip()}
        liste.append({"werk": m.group(1), "seite": m.group(2).strip(), "text": LIT[m.group(1)]["kurz"]})
    return {"liste": liste}


def lies(datei, kat, kategorien, fehler):
    eintraege, e, abschnitt = [], None, None
    unter_ok = {k["id"]: set(k["unter"]) for k in kategorien}

    def schliessen():
        if not e: return
        if e.get("sammlung"):   # Sammel-Eintrag: nur Verweis aufs Thema und die Liste der Spiele
            e.pop("_abschnitte", None)
            for f in ("unter", "kurz"):
                if not e.get(f): fehler.append(f"{e['id']}: Feld „{f}“ fehlt")
            if e.get("unter") and e["unter"] not in unter_ok[kat]: fehler.append(f"{e['id']}: Unterbereich „{e['unter']}“ fehlt in {kat}")
            if not e.get("teile"): fehler.append(f"{e['id']}: Sammlung ohne Einträge")
            e.update({"dmin": 0, "dmax": 0, "ohneMaterial": False, "auch": e.get("auch", [])})
            eintraege.append(e); return
        for a in e.pop("_abschnitte"):
            name, zeilen = a
            while zeilen and not zeilen[-1].strip(): zeilen.pop()
            if name == "Druckvorlagen" and e.get("tafel") == "liederbuch":   # Liederbuch an der Tafel: Gruppe → Lieder mit Notenseiten
                e["lieder"] = []
                for z in zeilen:
                    m = re.match(r"[-•]\s+([^:]+):\s*(.*)", z)
                    if not m: continue
                    for k in re.findall(r"\[\[mat ([a-z0-9]+:[0-9]+)\]\]", m.group(2)):
                        w = MAT[k]; e["lieder"].append({"g": m.group(1).strip(), "t": w["titel"], "b": [x.replace("bilder/material/", "bilder/klassenleben/lieder/") for x in (w.get("bilder") or [w["bild"]])]})  # Tafel: auf den Notensatz zugeschnitten
            if name == "Für die Kinder":     # „- {pst} Satz“: Zeichen an der Tafel; „1. Satz“: die Reihenfolge zählt
                k = [z.strip() for z in zeilen if z.strip()]
                if all(re.match(r"\d+\.\s", z) for z in k): e["folge"] = True
                k = [re.sub(r"^([-•]|\d+\.)\s+", "", z) for z in k]
                b = [(re.match(r"\{([\w.]+)\}\s*", z) or [None, ""])[1] for z in k]
                for x in b:
                    if x and x not in BILDER: fehler.append(f"{e['id']}: Zeichen „{x}“ gibt es nicht (js/kl-figuren.js)")
                if any(b): e["kinderBild"] = b
                e["kinder"] = [inline(re.sub(r"^\{[\w.]+\}\s*", "", z)) for z in k]
            elif name == "Tafel":
                e["brett"] = brett(zeilen, fehler, e["id"])
            elif name == "ABC":
                e["abc"] = []
                for z in zeilen:
                    m = re.match(r"[-•]\s+\*\*([A-Z])\*\*\s+(.*)", z)
                    if m: e["abc"].append([m.group(1), m.group(2).strip()])
                if len(e["abc"]) != 26: fehler.append(f"{e['id']}: ABC hat {len(e['abc'])} statt 26 Buchstaben")
            elif name == "Geändert":
                e["geaendert"] = block(zeilen)
            else:
                e["abschnitte"].append({"titel": name, "html": block(zeilen)})
        if e.get("art") == "wissen":   # Wissen für die Lehrkraft: ohne Dauer, Sozialform und Bewegung
            for f in ("unter", "kurz", "quelle"):
                if not e.get(f): fehler.append(f"{e['id']}: Feld „{f}“ fehlt")
            if e.get("unter") not in unter_ok[kat]: fehler.append(f"{e['id']}: Unterbereich „{e.get('unter')}“ fehlt in {kat}")
            e.update({"dmin": 0, "dmax": 0, "ohneMaterial": True, "wirkung": "konzentrierend", "auch": e.get("auch", [])})
            eintraege.append(e); return
        if e.get("tafel") and WERKZEUGE and e["tafel"] not in WERKZEUGE: fehler.append(f"{e['id']}: Tafel-Werkzeug „{e['tafel']}“ gibt es nicht (js/kl-tafel*.js)")
        if e.get("tafel") in ("karten", "phasen") and not any(g["k"] for g in e.get("brett", {}).get("g", [])): fehler.append(f"{e['id']}: „tafel: {e['tafel']}“ braucht Karten unter „### Tafel“")
        for f in ("unter", "kurz", "dauer", "klassen", "sozialform", "bewegung", "platz", "material", "wirkung", "quelle"):
            if not e.get(f): fehler.append(f"{e['id']}: Feld „{f}“ fehlt")
        for f, ok in WERTE.items():
            if e.get(f) and e[f] not in ok: fehler.append(f"{e['id']}: {f} „{e[f]}“ unbekannt")
        if e.get("unter") and e["unter"] not in unter_ok[kat]: fehler.append(f"{e['id']}: Unterbereich „{e['unter']}“ fehlt in {kat}")
        for a in e.get("auch", []):
            if a[0] not in unter_ok or a[1] not in unter_ok[a[0]]: fehler.append(f"{e['id']}: auch „{'/'.join(a)}“ unbekannt")
        if not any(a["titel"] == "So geht's" for a in e["abschnitte"]): fehler.append(f"{e['id']}: Abschnitt „So geht's“ fehlt")
        e["dmin"], e["dmax"] = dauer_zahlen(e.get("dauer", ""))
        e["ohneMaterial"] = e.get("material", "").strip() in ("–", "-", "")
        eintraege.append(e)

    for z in datei.read_text(encoding="utf-8").splitlines():
        m = re.match(r"##\s+(.+?)\s*\{#([a-z0-9-]+)\}\s*$", z)
        if m:
            schliessen()
            e = {"id": m.group(2), "titel": m.group(1), "kategorie": kat, "abschnitte": [], "_abschnitte": []}
            abschnitt = None
            continue
        if z.startswith("## "): fehler.append(f"{datei.name}: Überschrift ohne {{#id}}: {z}"); continue
        if not e: continue
        m = re.match(r"###\s+(.+)", z)
        if m:
            abschnitt = [m.group(1).strip(), []]; e["_abschnitte"].append(abschnitt); continue
        if abschnitt is None:
            m = re.match(r"([a-zä]+):\s*(.*)", z)
            if m and m.group(1) in FELDER:
                k, v = m.group(1), m.group(2).strip()
                if k == "quelle": e[k] = quelle(v, fehler, e["id"])
                elif k == "auch": e[k] = [x.strip().split("/", 1) for x in v.split(",")]
                elif k == "link":
                    url, _, txt = v.partition("|"); e[k] = {"url": url.strip(), "text": txt.strip() or url.strip()}
                else: e[k] = v
            elif e.get("sammlung") and re.match(r"-\s+[a-z0-9-]+\s*\|", z):
                sid, _, titel = z[1:].strip().partition("|"); e.setdefault("teile", []).append({"id": sid.strip(), "titel": titel.strip()})
            elif z.strip(): fehler.append(f"{e['id']}: Zeile nicht erkannt: {z}")
        else:
            abschnitt[1].append(z)
    schliessen()
    return eintraege


def main():
    fehler = []
    kategorien = json.loads((QUELLE / "kategorien.json").read_text(encoding="utf-8"))["kategorien"]
    ids = {k["id"] for k in kategorien}
    eintraege = []
    for d in sorted(QUELLE.glob("*.md")):
        if d.stem not in ids: fehler.append(f"{d.name}: keine Kategorie „{d.stem}“"); continue
        eintraege += lies(d, d.stem, kategorien, fehler)
    gesehen = set()
    for e in eintraege:
        if e["id"] in gesehen: fehler.append(f"doppelte id {e['id']}")
        gesehen.add(e["id"])
    ZIEL.write_text(json.dumps({"kategorien": kategorien, "eintraege": eintraege}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    # Spielkarten für den Arbeitsblatt-Baustein „Spielanleitung“: Spiele (auch über „auch“) mit „Für die Kinder“, Text ohne Auszeichnung
    rein = lambda t: html.unescape(re.sub(r"<[^>]+>", "", t)).strip()
    karten = [{"id": e["id"], "titel": e["titel"], "unter": e["unter"] if e["kategorie"] == "spiele" else next(a[1] for a in e["auch"] if a[0] == "spiele"),
               "kinder": [rein(k) for k in e["kinder"]]}
              for e in eintraege if e.get("kinder") and (e["kategorie"] == "spiele" or any(a[0] == "spiele" for a in e.get("auch", [])))]
    (ROOT / "js" / "blatt" / "klassenleben-karten.js").write_text(
        "/* erzeugt von tools/klassenleben.py – Spielkarten (Für die Kinder) für den Baustein „Spielanleitung“ */\nwindow.AB = window.AB || {};\nAB.KL_KARTEN = "
        + json.dumps(karten, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"Klassenleben: {len(eintraege)} Einträge")
    for f in fehler: print("FEHLER Klassenleben:", f)
    return fehler


if __name__ == "__main__":
    sys.exit(1 if main() else 0)
