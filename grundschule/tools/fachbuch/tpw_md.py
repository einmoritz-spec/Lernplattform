"""Artdateien inhalte/arten/tpw/<gruppe>.md aus /tmp/tpw_roh.json (von tpw_arten.py) anlegen.

    python3 tools/fachbuch/tpw_md.py [--ueberschreiben]

Vorhandene Dateien bleiben unverändert (dort wird von Hand ausgearbeitet), außer mit --ueberschreiben.
Felder, die das Skript füllt (stand: roh): Größe, Lebt (VORKOMMEN), Erkennen (Kurzmerkmale), bei Pflanzen
Familie und Blütenfarbe. Ausgearbeitete Einträge bekommen stand: fertig und die Kinderfelder aus dem Plan.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ORDNER = {"Säugetiere": "saeugetiere", "Vögel": "voegel", "Reptilien und Amphibien": "amphibien",
          "Fische": "fische", "Wirbellose": "wirbellose", "Pflanzen": "pflanzen"}

# Untergruppen (eine Ebene, für die Liste im Arten-Browser)
def untergruppe(a):
    g, s, n = a["gruppe"], a["seite"], a["name"]
    if g == "Säugetiere":
        return {"Wasserspitzmaus": "Spitzmaus und Fledermaus", "Wasserfledermaus": "Spitzmaus und Fledermaus",
                "Fischotter": "Marder", "Waldiltis": "Marder", "Seehund": "Robben und Wale", "Kegelrobbe": "Robben und Wale",
                "Schweinswal": "Robben und Wale"}.get(n, "Nagetiere")
    if g == "Vögel":
        if n in ("Höckerschwan", "Singschwan", "Graugans", "Kanadagans", "Weißwangengans", "Ringelgans", "Nilgans"): return "Schwäne und Gänse"
        if 68 <= s <= 76 and n != "Prachttaucher": return "Enten und Säger"
        if n in ("Prachttaucher", "Haubentaucher", "Rothalstaucher", "Zwergtaucher", "Kormoran"): return "Taucher und Kormoran"
        if n in ("Eissturmvogel", "Basstölpel", "Tordalk", "Trottellumme"): return "Hochseevögel"
        if 82 <= s <= 84: return "Reiher, Störche, Kranich"
        if s == 86: return "Greifvögel"
        if s == 88: return "Rallen"
        if 90 <= s <= 102: return "Watvögel"
        if 104 <= s <= 110: return "Möwen und Seeschwalben"
        return "Eisvogel und Singvögel"
    if g == "Reptilien und Amphibien":
        if s == 120 and n != "Feuersalamander": return "Reptilien"
        if n == "Feuersalamander" or s == 122: return "Molche und Salamander"
        return "Frösche, Kröten, Unken"
    if g == "Fische":
        if s <= 132 and n not in ("Aal", "Hecht"): return "Lachse und Forellen"
        if 134 <= s <= 138: return "Karpfenfische"
        if n in ("Kaulbarsch", "Flussbarsch", "Zander"): return "Barsche"
        if s >= 144: return "Meeresfische"
        return "Weitere Süßwasserfische"
    if g == "Wirbellose":
        if s in (152,) or n in ("Flache Seerinde", "Blättermoostierchen"): return "Schwämme und Moostiere"
        if 154 <= s <= 158: return "Quallen und Polypen"
        if 160 <= s <= 166: return "Würmer und Egel"
        if 168 <= s <= 178: return "Schnecken"
        if 180 <= s <= 192: return "Muscheln"
        if 194 <= s <= 196: return "Seeigel, Seesterne, Tintenfisch"
        if 198 <= s <= 208: return "Krebstiere"
        if 212 <= s <= 220: return "Libellen"
        if 224 <= s <= 226: return "Wanzen"
        if n in ("Gelbrandkäfer",) or 230 <= s <= 232 and n != "Laichkrautzünsler": return "Käfer"
        if 234 <= s <= 236: return "Mücken und Fliegen"
        if n in ("Wasserspinne", "Gerandete Jagdspinne", "Süßwassermilben"): return "Spinnen und Milben"
        if n in ("Gemeine Eintagsfliege", "Glashaft", "Aderhaft") or s == 222 or 238 <= s <= 240: return "Eintags-, Stein-, Köcherfliegen"
        return "Weitere Insekten"
    if g == "Pflanzen":
        return {"Bäume und Sträucher": "Bäume und Sträucher", "Gräser": "Gräser und Seggen",
                "Blumen": "Blühende Pflanzen", "Farne, Moose, Algen und andere": "Farne, Moose, Algen"}.get(a["kopf"], a["kopf"])
    return ""


def bluete(a):
    s = a["seite"]
    if a["kopf"] != "Blumen": return ""
    return "grün" if s <= 266 else "weiß" if s <= 276 else "gelb" if s <= 280 else "rot" if s <= 288 else "blau"


KERN = set(x.replace("_", " ") for x in """Biber Bisam Nutria Wanderratte Schermaus Wasserspitzmaus Wasserfledermaus Fischotter Waldiltis Seehund Kegelrobbe Schweinswal
Höckerschwan Graugans Kanadagans Nilgans Stockente Reiherente Tafelente Gänsesäger Haubentaucher Zwergtaucher Kormoran Graureiher Silberreiher Rohrdommel
Weißstorch Schwarzstorch Kranich Seeadler Fischadler Rohrweihe Blässhuhn Teichhuhn Kiebitz Flussregenpfeifer Lachmöwe Flussseeschwalbe Eisvogel Wasseramsel
Uferschwalbe Teichrohrsänger Bachstelze Gebirgsstelze Rohrammer Brandgans Eiderente Ringelgans Weißwangengans Austernfischer Säbelschnäbler Sandregenpfeifer
Alpenstrandläufer Rotschenkel Brachvogel Silbermöwe Sturmmöwe Küstenseeschwalbe
Ringelnatter Feuersalamander Bergmolch Kammmolch Teichmolch Fadenmolch Gelbbauchunke Wechselkröte Kreuzkröte Knoblauchkröte Erdkröte Grasfrosch Moorfrosch
Kleiner_Wasserfrosch Teichfrosch Europäischer_Laubfrosch Europäische_Sumpfschildkröte
Atlantischer_Lachs Bachforelle Regenbogenforelle Äsche Aal Hecht Barbe Karpfen Karausche Schleie Brachse Döbel Rotauge Rotfeder Moderlieschen Elritze Gründling
Bitterling Groppe Dreistachliger_Stichling Wels Kaulbarsch Flussbarsch Zander Hering Dorsch Makrele Scholle Flunder Hornhecht
Süßwasserpolyp Medizinischer_Blutegel Spitzschlammschnecke Posthornschnecke Flussnapfschnecke Gemeine_Teichmuschel Malermuschel Dreikantmuschel Wasserfloh
Wasserassel Flussflohkrebs Edelkrebs Kamberkrebs Gemeine_Eintagsfliege Blauflügel-Prachtlibelle Gebänderte_Prachtlibelle Frühe_Adonislibelle Hufeisen-Azurjungfer
Blaugrüne_Mosaikjungfer Große_Königslibelle Großer_Blaupfeil Vierfleck-Libelle Plattbauch-Libelle Uferfliege Gemeiner_Wasserläufer Gemeiner_Teichläufer Wasserskorpion
Stabwanze Rückenschwimmer Große_Ruderwanze Gelbrandkäfer Großer_Kolbenwasserkäfer Stechmücke Köcherfliege Wasserspinne Gerandete_Jagdspinne
Ohrenqualle Gelbe_Haarqualle Kompassqualle Wattwurm Gewöhnliche_Strandschnecke Wellhornschnecke Glatte_Wattschnecke Pantoffelschnecke Miesmuschel Pazifische_Auster
Essbare_Herzmuschel Sandklaffmuschel Gewöhnliche_Seepocke Strandfloh Nordseegarnele Einsiedlerkrebs Gewöhnliche_Strandkrabbe Taschenkrebs Gewöhnlicher_Seestern
Strandseeigel Gemeiner_Tintenfisch Blasentang Sägetang Meersalat
Schwarz-Erle Silber-Weide Schilfrohr Rohr-Glanzgras Steife_Segge Scheidiges_Wollgras Kleine_Wasserlinse Ästiger_Igelkolben Krauses_Laichkraut Raues_Hornblatt Kalmus
Tannenwedel Gewöhnliches_Pfeilkraut Krebsschere Echte_Brunnenkresse Bitteres_Schaumkraut Weiße_Seerose Gelbe_Teichrose Schwanenblume Echtes_Mädesüß Fieberklee
Wasserschierling Sumpf-Dotterblume Sumpf-Schwertlilie Blut-Weiderich Drüsiges_Springkraut Echter_Baldrian Wasser-Minze Bachbungen-Ehrenpreis Teich-Schachtelhalm
Torfmoos Gewöhnliches_Quellmoos Strandhafer Europäischer_Queller Echtes_Seegras Strand-Aster Strandflieder Stranddistel Strand-Grasnelke Meersenf Sanddorn
Kartoffel-Rose Breitblättriger_Rohrkolben""".split()) | {"Kleiner Wasserfrosch", "Europäischer Laubfrosch", "Europäische Sumpfschildkröte", "Atlantischer Lachs", "Dreistachliger Stichling"}

# Buchkürzel S/F/M; die Steckbriefe nutzen genauer T (Teich), S (See), B (Bach), F (Fluss), M (Meer) – von Hand nach dem Vorkommen-Text eingeordnet, stehen in den fertigen Blöcken
LR = {"S": "stehend", "F": "fließend", "M": "Meer"}
NAME_FIX = {"Berg-Sandglöckchena": "Berg-Sandglöckchen"}


DATEIEN = ["saeugetiere", "voegel", "amphibien", "fische", "wirbellose", "insekten", "pflanzen", "blumen"]


def datei(a):
    """Eine Datei je Gruppe; Insekten/Spinnen und Blumen eigene Dateien (sonst zu lang)."""
    if a["gruppe"] == "Wirbellose" and a["seite"] >= 210: return "insekten"
    if a["gruppe"] == "Pflanzen" and a["kopf"] == "Blumen": return "blumen"
    return ORDNER[a["gruppe"]]


def name_sauber(n):
    n = NAME_FIX.get(n, n)
    return re.sub(r"(\w)-([a-zäöü])", r"\1\2", n)  # Zeilenumbruch im Namen („Sumpf-schildkröte“)


def groesse(m):
    t = re.sub(r"^[A-ZÄÖÜ][\wäöüß]+gewächse \([A-Za-z]+\)\. ", "", m)
    mm = re.search(r"((?:[Bb]is (?:zu |über )?|[Üü]ber |[Ee]twa |[Mm]eist |[Nn]ur )?\d+(?:,\d+)?(?:\s?[–-]\s?\d+(?:,\d+)?)?\s?(?:mm|cm|m)\b)\s+(lang|hoh|groß|breit|dick|hoch|Spann)\w*", t)
    if not mm:
        md = re.search(r"(\d+(?:,\d+)?(?:\s?[–-]\s?\d+(?:,\d+)?)?\s?(?:mm|cm|m))\s+(Schirmdurchmesser|Durchmesser|Körperlänge)", t)
        if md:
            return md.group(1) + {"Körperlänge": " lang"}.get(md.group(2), " " + md.group(2))
        return ""
    zahl = re.sub(r"^[Bb]is zu ", "bis ", mm.group(1)).replace("Bis ", "bis ").replace("Über ", "über ").replace("Etwa ", "etwa ").replace("Meist ", "meist ").replace("Nur ", "nur ")
    wort = {"lang": "lang", "hoh": "hoch", "hoch": "hoch", "groß": "groß", "breit": "breit", "dick": "dick", "Spann": "Spannweite"}[mm.group(2)]
    return f"{zahl} {wort}" if wort != "Spannweite" else f"{zahl} Spannweite"


def familie(m):
    mm = re.match(r"^([A-ZÄÖÜ][\wäöüß]+(?:gewächse|gräser|farne|moose|algen|tange)?) \(([A-Za-z]+)\)\.", m)
    return mm.group(1) if mm else ""


def bildtitel(a, f):
    if len(a["fotos"]) < 2 or not f["nr"][-1].isalpha():
        return ""
    t = " ".join(a[k] for k in ("merkmale", "vorkommen", "lebensweise", "wissenswertes"))
    for m in re.finditer(r"\((\d+)?([a-d])\)", t):
        if m.group(2) != f["nr"][-1]:
            continue
        vor = t[max(0, m.start() - 50):m.start()]
        for k, titel in (("Weibchen", "Weibchen"), ("Männchen", "Männchen"), ("Erwachsene", "erwachsenes Tier"),
                         ("Larve", "Larve"), ("Flug", "im Flug"), ("Laich", "Laich"), ("Eikapsel", "Eikapseln"),
                         ("Küken", "Küken"), ("Bäume", "gefällte Bäume")):
            if k.lower() in vor.split(".")[-1].lower():
                return titel
    return ""


def block(a):
    z = [f":::steckbrief {name_sauber(a['name'])} [[tpw {a['seiten']}]]", f"id: {a['id']}"]
    if a["alias"]: z.append("alias: " + ", ".join(name_sauber(x) for x in a["alias"]))
    if a["latein"]: z.append("latein: " + a["latein"])
    z += [f"gruppe: {a['gruppe']}", f"untergruppe: {untergruppe(a)}", "lebensraum: " + ", ".join(a["lebensraum"])]
    if name_sauber(a["name"]) in KERN or any(name_sauber(x) in KERN for x in a["alias"]): z.append("kern: ja")
    z.append("bild: " + ", ".join(f["src"] for f in a["fotos"]))
    z.append("fotos: " + "; ".join(f["foto"] for f in a["fotos"]))
    bt = [bildtitel(a, f) for f in a["fotos"]]
    if any(bt): z.append("bildtitel: " + "; ".join(bt))
    if a["gruppe"] == "Pflanzen":
        if familie(a["merkmale"]): z.append("familie: " + familie(a["merkmale"]))
        if bluete(a): z.append("bluete: " + bluete(a))
    z.append("stand: roh")
    if groesse(a["merkmale"]): z.append("Größe: " + groesse(a["merkmale"]))
    if a["vorkommen"]: z.append("Lebt: " + a["vorkommen"])
    if a["kurz"]: z.append("Erkennen: " + " · ".join(a["kurz"]))
    z.append(":::")
    return "\n".join(z)


def main():
    roh = json.loads(Path("/tmp/tpw_roh.json").read_text(encoding="utf-8"))
    ziel = ROOT / "inhalte" / "arten" / "tpw"; ziel.mkdir(parents=True, exist_ok=True)
    for o in DATEIEN:
        p = ziel / f"{o}.md"
        fertig = {}
        if p.exists():
            if "--ueberschreiben" not in sys.argv:
                print("bleibt:", p.name); continue
            for b in re.findall(r":::steckbrief .*?\n:::", p.read_text(encoding="utf-8"), re.S):
                if "\nstand: fertig" in b:
                    fertig[re.search(r"\nid: (\S+)", b).group(1)] = b
        l = [a for a in roh if datei(a) == o]; g = l[0]["gruppe"]
        kopf = f"<!-- Artporträts aus Gretler, Tiere und Pflanzen am Wasser (tpw), Gruppe {g}: {len(l)} Arten. Erzeugt mit tools/fachbuch/tpw_md.py; Einträge mit stand: fertig sind von Hand ausgearbeitet und bleiben beim Neu-Erzeugen erhalten. -->\n\n"
        p.write_text(kopf + "\n\n".join(fertig.get(a["id"]) or block(a) for a in l) + "\n", encoding="utf-8")
        print(p.name, len(l), "Arten,", sum(1 for a in l if name_sauber(a["name"]) in KERN), "Kernarten")
    namen = {name_sauber(a["name"]) for a in roh} | {name_sauber(x) for a in roh for x in a["alias"]}
    print("Kernarten ohne Treffer:", sorted(KERN - namen))


if __name__ == "__main__":
    main()
