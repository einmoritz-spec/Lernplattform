"""KMK-Bildungsstandards Primarbereich (Beschluss 15.10.2004 i.d.F. 23.06.2022) -> lehrplaene/kmk-mathe.md und kmk-deutsch.md
Aufruf: python3 tools/kmk.py <deutsch.pdf> <mathe.pdf>   (schreibt beide Dateien in lehrplaene/)
Text per `pdftotext -layout`; Gliederung (Knoten) unten fest vorgegeben, Inhalt kommt unverändert aus dem PDF."""
import re, subprocess, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
STAND = "Kultusministerkonferenz: Bildungsstandards für das Fach {fach} Primarbereich (Beschluss vom 15.10.2004, i.d.F. vom 23.06.2022)"
SIDX = "Die Schülerinnen und Schüler"

# Zeilen, die nie in den Text gehören (Fußnoten, Seitenköpfe)
DROP = re.compile(r"^(\d? ?Redaktionelle Korrektur|(\d )?Die illustrierenden Aufgabenbeispiele|https?://|Redaktionelle Korrektur vom|(\d )?Darunter sind alle Angebote|Deutsch im Sinne des Zweitsprachenerwerbs dienen)")

# (Gruppe, [(Bereich "Kurz | Lang", [Bereichstext-Marker oder None], [Knoten])])
# Knoten: (id, Titel, Startzeile, Endzeile oder None = bis zum nächsten Knoten, Labels)
MATHE = [
    ("Grundlagen", [
        ("Beitrag des Faches | Abschnitt 1: Der Beitrag des Faches Mathematik zur Bildung", None, [
            ("kmk-m-1", "Der Beitrag des Faches Mathematik zur Bildung", "1. Der Beitrag des Faches Mathematik zur Bildung", None, []),
        ]),
        ("Anforderungsbereiche | Abschnitt 2: Anforderungsbereiche", None, [
            ("kmk-m-2", "Anforderungsbereiche", "2. Anforderungsbereiche", None,
             ["Anforderungsbereich I: Reproduzieren", "Anforderungsbereich II: Zusammenhänge herstellen", "Anforderungsbereich III: Verallgemeinern und Reflektieren"]),
        ]),
    ]),
    ("Prozessbezogene Kompetenzen", [
        ("Prozessbezogene Kompetenzen | Abschnitt 3: Prozessbezogene Kompetenzen", None, [
            ("kmk-m-p0", "Überblick", "3. Prozessbezogene Kompetenzen", None, []),
            ("kmk-m-p1", "Mathematisch argumentieren", "Mathematisch argumentieren", None, []),
            ("kmk-m-p2", "Mathematisch kommunizieren", "Mathematisch kommunizieren", None, []),
            ("kmk-m-p3", "Probleme mathematisch lösen", "Probleme mathematisch lösen", None, []),
            ("kmk-m-p4", "Mathematisch modellieren", "Mathematisch modellieren", None, []),
            ("kmk-m-p5", "Mathematisch darstellen", "Mathematisch darstellen", None, []),
            ("kmk-m-p6", "Mit mathematischen Objekten und Werkzeugen arbeiten", "Mit mathematischen Objekten und Werkzeugen arbeiten", "4. Inhaltsbezogene Kompetenzen", []),
        ]),
    ]),
    ("Inhaltsbezogene Kompetenzen", [
        ("Überblick | Abschnitt 4: Inhaltsbezogene Kompetenzen", None, [
            ("kmk-m-i0", "Die fünf Leitideen", "4. Inhaltsbezogene Kompetenzen", "Leitidee Zahl und Operation", []),
        ]),
        ("Zahl und Operation | Leitidee Zahl und Operation", "Leitidee Zahl und Operation", [
            ("kmk-m-zo1", "Zahldarstellungen und Zahlbeziehungen verstehen", "Zahldarstellungen und Zahlbeziehungen verstehen", None, []),
            ("kmk-m-zo2", "Rechenoperationen verstehen und beherrschen", "Rechenoperationen verstehen und beherrschen", None, []),
            ("kmk-m-zo3", "Rechenoperationen in Kontexten anwenden", "Rechenoperationen in Kontexten anwenden", "Leitidee Größen und Messen", []),
        ]),
        ("Größen und Messen | Leitidee Größen und Messen", "Leitidee Größen und Messen", [
            ("kmk-m-gm1", "Über Größenvorstellungen verfügen", "Über Größenvorstellungen verfügen", None, []),
            ("kmk-m-gm2", "Größen messen und Maßangaben bestimmen", "Größen messen und Maßangaben bestimmen", None, []),
            ("kmk-m-gm3", "Mit Größen in Kontexten umgehen", "Mit Größen in Kontexten umgehen", "Leitidee Muster, Strukturen und funktionaler Zusammenhang", []),
        ]),
        ("Muster und Strukturen | Leitidee Muster, Strukturen und funktionaler Zusammenhang", "Leitidee Muster, Strukturen und funktionaler Zusammenhang", [
            ("kmk-m-ms1", "Gesetzmäßigkeiten erkennen, beschreiben und darstellen", "Gesetzmäßigkeiten erkennen, beschreiben und darstellen", None, []),
            ("kmk-m-ms2", "Funktionale Beziehungen erkennen, beschreiben und darstellen", "Funktionale Beziehungen erkennen, beschreiben und darstellen", "Leitidee Raum und Form", []),
        ]),
        ("Raum und Form | Leitidee Raum und Form", "Leitidee Raum und Form", [
            ("kmk-m-rf1", "Über räumliches Vorstellungsvermögen verfügen", "Über räumliches Vorstellungsvermögen verfügen", None, []),
            ("kmk-m-rf2", "Geometrische Figuren erkennen, benennen und darstellen", "Geometrische Figuren erkennen, benennen und darstellen", None, []),
            ("kmk-m-rf3", "Geometrische Abbildungen erkennen, benennen und darstellen", "Geometrische Abbildungen erkennen, benennen und darstellen", "Leitidee Daten und Zufall", []),
        ]),
        ("Daten und Zufall | Leitidee Daten und Zufall", "Leitidee Daten und Zufall", [
            ("kmk-m-dz1", "Mit Daten umgehen", "Mit Daten umgehen", None, []),
            ("kmk-m-dz2", "Ereignisse bei Zufallsexperimenten untersuchen", "Ereignisse bei Zufallsexperimenten untersuchen", "ENDE", []),
        ]),
    ]),
]

ANHANG1 = [
    "Es geht hier in erster Linie um die mit Begriffen und Strukturen gemeinten Kategorien. Die Bezeichnungen dafür können unterschiedlich sein. Ggf. werden alternative Begriffe angeboten (mit Schrägstrich getrennt). Die Bezeichnungen sind auf die spezifische Erwerbssituation der Primarstufe abgestimmt. Verwiesen wird darüber hinaus aber auf das \"Verzeichnis grundlegender grammatischer Fachausdrücke\" (https://grammis.ids-mannheim.de/vggf) mit Erläuterungen.",
    "[Wort]",
    "- Buchstabe, Laut, Selbstlaut/Vokal, Mitlaut/Konsonant, Umlaut, Doppellaut/Zwielaut/Diphthong, Silbe, Alphabet",
    "- Wortfamilie, Wortstamm, Wortbaustein", "- Wortfeld", "- Wortart",
    "- Nomen: Einzahl, Mehrzahl, Fall, Geschlecht", "- Verb: Grundform, gebeugte Form/finites Verb",
    "- Zeitformen: Präsens, Präteritum, Futur", "- Artikel: bestimmter Artikel, unbestimmter Artikel",
    "- Adjektiv: Grundform und Vergleichsformen (erste Steigerungsform/Komparativ; zweite Steigerungsform/Superlativ)",
    "- Pronomen", "- andere Wörter (alle hier nicht kategorisierten Wörter)",
    "[Satz]",
    "- Satzzeichen: Punkt, Komma, Fragezeichen, Ausrufezeichen, Doppelpunkt, Redezeichen",
    "- Satzart: Aussage-, Frage-, Ausrufesatz", "- wörtliche Rede/direkte Rede", "- Subjekt, Prädikat; Satzkern", "- Wortgruppe",
    "- Ergänzungen: Satzglied (einteilige, mehrteilige Ergänzung)", "- Vergangenheit, Gegenwart, Zukunft (als Zeitstufen)",
]
ANHANG2 = [
    "[Text]",
    "- Titel, Inhaltsverzeichnis, Kapitel; Überschrift, Zwischenüberschrift; Zeile, Absatz; Spalte",
    "- Abbildung, Tabelle, Diagramm, Schaubild", "- Hypertext, (Hyper-)Link",
    "- Autor/Autorin, Handlung, Figur, Reim, Vers, Strophe, Dialog, Sprecher, Erzähler",
    "- Sprachliche Gestaltungsmittel: Wiederholung, Vergleich",
    "[Gespräch]", "- Redebeitrag",
]

DEUTSCH = [
    ("Grundlagen", [
        ("Beitrag des Faches | Abschnitt 1: Der Beitrag des Faches Deutsch zur Bildung", None, [
            ("kmk-d-1", "Der Beitrag des Faches Deutsch zur Bildung", "1. Der Beitrag des Faches Deutsch zur Bildung", None, ["Die Rolle der Standards für das Unterrichtsfach"]),
        ]),
        ("Kompetenzbereiche | Abschnitt 2: Die Kompetenzbereiche des Faches Deutsch und ihre Struktur", None, [
            ("kmk-d-2", "Die Kompetenzbereiche und ihre Struktur", "2. Die Kompetenzbereiche des Faches Deutsch und ihre Struktur", None, []),
        ]),
        ("Anforderungsbereiche | Abschnitt 3: Anforderungsbereiche", None, [
            ("kmk-d-3", "Anforderungsbereiche", "3. Anforderungsbereiche", "4. Standards für die Kompetenzbereiche des Faches Deutsch", []),
        ]),
    ]),
    ("Standards für die Kompetenzbereiche", [
        ("Sprechen und Zuhören | Abschnitt 4.1: Sprechen und Zuhören", "4.1 Sprechen und Zuhören", [
            ("kmk-d-sz1", "Zu anderen sprechen", "Zu anderen sprechen", None, []),
            ("kmk-d-sz2", "Verstehend zuhören", "Verstehend zuhören", None, []),
            ("kmk-d-sz3", "Mit anderen sprechen", "Mit anderen sprechen", None, []),
            ("kmk-d-sz4", "Vor anderen sprechen", "Vor anderen sprechen", "4.2 Schreiben", []),
        ]),
        ("Schreiben | Abschnitt 4.2: Schreiben", "4.2 Schreiben", [
            ("kmk-d-sc1", "Über Schreibfertigkeiten verfügen", "Über Schreibfertigkeiten verfügen", None, []),
            ("kmk-d-sc2", "Orthografisch schreiben", "Orthografisch schreiben", None, []),
            ("kmk-d-sc3", "Texte verfassen", "Texte verfassen", None, []),
            ("kmk-d-sc4", "Texte planen und strukturieren", "Texte planen und strukturieren", None, []),
            ("kmk-d-sc5", "Texte formulieren", "Texte formulieren", None, []),
            ("kmk-d-sc6", "Texte überarbeiten", "Texte überarbeiten", "4.3 Lesen", []),
        ]),
        ("Lesen | Abschnitt 4.3: Lesen", "4.3 Lesen", [
            ("kmk-d-le1", "Lesefertigkeiten: Flüssig lesen", "Lesefertigkeiten: Flüssig lesen", None, []),
            ("kmk-d-le2", "Lesefertigkeiten: Über Lesetechniken verfügen", "Lesefertigkeiten: Über Lesetechniken verfügen", None, []),
            ("kmk-d-le3", "Lesefähigkeiten: Leseverstehen", "Lesefähigkeiten: Leseverstehen", None, []),
            ("kmk-d-le4", "Lesefähigkeiten: Über Strategien zum Leseverstehen verfügen", "Lesefähigkeiten: Über Strategien zum Leseverstehen verfügen", "4.4 Sich mit Texten und anderen Medien auseinandersetzen", []),
        ]),
        ("Texte und Medien | Abschnitt 4.4: Sich mit Texten und anderen Medien auseinandersetzen", "4.4 Sich mit Texten und anderen Medien auseinandersetzen", [
            ("kmk-d-tm1", "Über Textwissen verfügen", "Über Textwissen verfügen", None, []),
            ("kmk-d-tm2", "Sich im Medienangebot orientieren", "Sich im Medienangebot orientieren", None, []),
            ("kmk-d-tm3", "Texte in unterschiedlicher medialer Form erschließen und nutzen", "Texte in unterschiedlicher medialer Form erschließen und nutzen", None, []),
            ("kmk-d-tm4", "Digitale Formate und Umgebungen", "Digitale Formate und Umgebungen", None, []),
            ("kmk-d-tm5", "Texte präsentieren", "Texte präsentieren", "4.5 Sprache und Sprachgebrauch untersuchen", []),
        ]),
        ("Sprache untersuchen | Abschnitt 4.5: Sprache und Sprachgebrauch untersuchen", "4.5 Sprache und Sprachgebrauch untersuchen", [
            ("kmk-d-su1", "Sprachliche Verständigung und sprachliche Vielfalt untersuchen", "Sprachliche Verständigung und sprachliche Vielfalt untersuchen", None,
             ["Sprachliche Verständigung als Form des Handelns", "Mündliche und schriftliche Kommunikation", "Ausprägungen und Bedingungen sprachlicher Variation und Vielfalt"]),
            ("kmk-d-su2", "Sprachliche Strukturen untersuchen und nutzen", "Sprachliche Strukturen untersuchen und nutzen", "5. Anhang",
             ["Wörter und Sätze", "Texte und Gespräche", "Rechtschreibung", "Aussprache", "Ressourcen zur deutschen Sprache"]),
        ]),
    ]),
    ("Anhang", [
        ("Begriffe | Anhang: Grundlegende sprachliche Strukturen und Begriffe", None, [
            ("kmk-d-a1", "Grundlegende sprachliche Strukturen und Begriffe I: Wort und Satz", "Grundlegende sprachliche Strukturen und Begriffe I: Wort und Satz", None, [], ANHANG1),
            ("kmk-d-a2", "Grundlegende sprachliche Strukturen und Begriffe II: Text und Gespräch (Primarbereich)", "Grundlegende (sprachliche) Strukturen und Begriffe II: Text und Gespräch", None, [], ANHANG2),
        ]),
        ("Kernwortschatz | Anhang: Kernwörter und Merkwörter", None, [
            ("kmk-d-a3", "Kernwörter, Kernwortschatz; Merkwörter; Funktionswörter, Inhaltswörter, Merkwörter, Fremdwörter", "Merkwörter, Fremdwörter", "ENDE", []),
        ]),
    ]),
]


def seiten(pdf):
    """Liste (Seite, Zeile) ohne Seitenkopf „Seite N“, Zeilen rechts bereinigt."""
    out = []
    n = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout).group(1))
    for p in range(1, n + 1):
        t = subprocess.run(["pdftotext", "-layout", "-f", str(p), "-l", str(p), pdf, "-"], capture_output=True, text=True).stdout
        for z in t.split("\n"):
            z = z.rstrip().replace("\f", "")
            if re.match(r"^\s*Seite \d+$", z): continue
            out.append((p, z))
    return out


def finde(zl, marke, ab):
    """Index der ersten Zeile ab `ab`, die genau `marke` ist (Leerraum ignoriert)."""
    for i in range(ab, len(zl)):
        if zl[i][1].strip() == marke: return i
    raise SystemExit(f"Marke nicht gefunden: {marke!r} (ab {ab})")


def wortschatz(zl):
    w = set()
    for _, z in zl:
        for t in re.findall(r"[A-Za-zÄÖÜäöüß\-]+", z):
            if not t.endswith("-"): w.add(t)
    return w


def trenne(a, b, W):
    """Zeilenende mit Trennstrich a, Folgezeile b -> verbundener Text."""
    k = b.split()[0] if b.split() else ""
    if k.startswith(","): return a + b          # „Ausdrucks-, Darstellungs-“
    if k in ("und", "oder", "bzw.", "sowie"): return a + " " + b
    if k[:1].isupper(): return a + b            # „Text-Bild-“ „Kombinationen“
    wort = re.match(r"[A-Za-zÄÖÜäöüß]+", k).group(0) if re.match(r"[A-Za-zÄÖÜäöüß]+", k) else ""
    vor = re.search(r"([A-Za-zÄÖÜäöüß]+)-$", a)
    if vor and (vor.group(1) + "-" + wort) in W and (vor.group(1) + wort) not in W:
        return a + b                             # echter Bindestrich („verbal-sprachlichen“)
    return a[:-1] + b


ABBNAME = {}

def baue(zeilen, labels, W):
    """Zeilen eines Knotens -> Markdown-Zeilen."""
    items = []          # [art, ebene, text]
    leer = True
    seite = None
    for p, z in zeilen:
        s = z.strip()
        neue_seite = p != seite
        if s: seite = p
        if DROP.match(s): continue
        if re.match(r"^\d(\s+\d)?$", s): continue          # Zähler/Nenner einzeln stehender Brüche
        if not s:
            leer = True; continue
        m = re.match(r"^(\s*)•\s+(.*)$", z)
        m2 = re.match(r"^(\s+)o\s+(\S.*)$", z)
        if s in labels:
            items.append(["label", 0, s]); leer = True; continue
        if m:
            items.append(["b", 0, m.group(2).strip()]); leer = False; continue
        if m2:
            items.append(["b", 1, m2.group(2).strip()]); leer = False; continue
        if items and neue_seite and items[-1][0] in ("b", "p") and not items[-1][2].startswith("Abbildung ") and not re.search(r"[.!?:)\u201c\"]$", items[-1][2]):
            leer = False       # Satz läuft über den Seitenumbruch weiter
        if items and not leer and items[-1][0] in ("b", "p") and not (neue_seite and items[-1][2].startswith("Abbildung ")):
            vor = items[-1]
            vor[2] = trenne(vor[2], s, W) if vor[2].endswith("-") else vor[2] + " " + s
        else:
            items.append(["p", 0, s]); leer = False
    out, vorher = [], None
    for art, e, t in items:
        t = re.sub(r"\s+", " ", t)
        t = t.replace("(z. B. m, Dreiviertelstunde, l)", "(z. B. 1/2 m, Dreiviertelstunde, 1/4 l)")
        mb = re.match(r"^Abbildung (\d+): (.*)$", t)
        if mb and ABBNAME.get("pref"):
            out.append(f"![Abbildung {mb.group(1)}: {re.sub(r'(?<=[a-zäöü]) ?\d$', '', mb.group(2))}](kmk/{ABBNAME['pref']}-abb{mb.group(1)}.webp)")
            vorher = "abb"; continue
        if art == "label":
            out.append("[" + t + "]")
        elif art == "b":
            out.append("  " * e + "- " + t)
        else:
            if t == SIDX and out and not out[-1].startswith("["):
                out.append("[]")          # Liste der Kompetenzen = eigener Block
            out.append(t)
        vorher = art
    # „Die Schülerinnen und Schüler können …“ ohne vorherigen Text braucht keinen Trenner
    return out


def knoten_text(zl, spec, W, seitenzeilen):
    pass


def erzeuge(pdf, spec, fach, kuerzel, abb, ziel):
    ABBNAME["pref"] = abb
    zl = seiten(pdf)
    W = wortschatz(zl)
    out = [f"# KMK-Bildungsstandards {fach} (Primarbereich)", "land: kmk", f"fach: {kuerzel}", "stand: " + STAND.format(fach=fach), ""]
    # Alle Knoten in Reihenfolge, Startindizes bestimmen
    flach = [(g, b, k) for g, bl in spec for b in bl[:] for k in b[2]]
    pos, ab = [], 0
    for g, b, k in flach:
        i = finde(zl, k[2], ab); pos.append(i); ab = i + 1
    ende_gesamt = len(zl)
    for j, (g, b, k) in enumerate(flach):
        pass
    gvor = bvor = None
    for j, (g, b, k) in enumerate(flach):
        i = pos[j]
        if j + 1 < len(flach):
            e = pos[j + 1]
        else:
            e = ende_gesamt
        if k[3] == "ENDE":
            e = ende_gesamt
        elif k[3]:
            e = min(e, finde(zl, k[3], i + 1)) if True else e
        if g != gvor:
            gvor = g; bvor = None; out.append(f"## {g}")
        if b[0] != bvor:
            bvor = b[0]; out.append(f"### {b[0]}")
            if b[1]:
                # Bereichseinleitung: Zeilen zwischen Bereichsmarke und erstem Knoten
                a = finde(zl, b[1], max(0, pos[j] - 400))
                txt = baue(zl[a + 1:pos[j]], [], W)
                out += [t for t in txt if t]
        # Knotenmarke (Titel) nicht in den Text; Inhalt ab Folgezeile
        inhalt = list(k[5]) if len(k) > 5 else baue(zl[i + 1:e], k[4], W)
        # Bereichs-Marken am Ende (z. B. „Leitidee …“-Überschrift des nächsten Bereichs) abschneiden
        out.append(f"#### {k[0]} | {k[1]} | {zl[i][0]}")
        out += inhalt
    pathlib.Path(ziel).write_text("\n".join(out) + "\n", encoding="utf-8")
    return len(flach)


if __name__ == "__main__":
    d, m = sys.argv[1], sys.argv[2]
    print(erzeuge(m, MATHE, "Mathematik", "mathe", "m", ROOT / "lehrplaene" / "kmk-mathe.md"), "Knoten Mathe")
    print(erzeuge(d, DEUTSCH, "Deutsch", "deutsch", "d", ROOT / "lehrplaene" / "kmk-deutsch.md"), "Knoten Deutsch")
