import re
"""Perspektivrahmen: Absatzliste (tools/perspektivrahmen.py) -> lehrplaene/pr-sachunterricht.md
Aufruf: python3 tools/perspektivrahmen_md.py <blocks.json> lehrplaene/pr-sachunterricht.md"""
import json, re, sys

PERSP = {  # kurz, lang, Kürzel
    "1": ("sowi", "SOWI", "Sozialwissenschaftlich", "Zur sozialwissenschaftlichen Perspektive: Politik – Wirtschaft – Soziales"),
    "2": ("nawi", "NAWI", "Naturwissenschaftlich", "Zur naturwissenschaftlichen Perspektive: belebte und unbelebte Natur"),
    "3": ("geo", "GEO", "Geographisch", "Zur geographischen Perspektive: Räume – Naturgrundlagen – Lebenssituationen"),
    "4": ("hist", "HIST", "Historisch", "Zur historischen Perspektive: Zeit – Wandel"),
    "5": ("te", "TE", "Technisch", "Zur technischen Perspektive: Technik – Arbeit"),
}
VERNETZT = {"1": ("mob", "Mobilität", "Mobilität"), "2": ("ne", "Nachhaltige Entwicklung", "Nachhaltige Entwicklung"),
            "3": ("ges", "Gesundheit", "Gesundheit und Gesundheitsprophylaxe"), "4": ("med", "Medien", "Medien")}
LS = {  # Kap. 6: id, Titel
    "6.1.1": ("sowi12", "Jgst. 1/2 · Was macht Macht?"), "6.1.2": ("sowi34", "Jgst. 3/4 · Brauchen wir einen Klassensprecher?"),
    "6.2.1": ("nawi12", "Jgst. 1/2 · Fliegen – Samenflieger/ Wie steuert ein Flugzeug?"), "6.2.2": ("nawi34", "Jgst. 3/4 · Lebensraum Teich/ Tiere am Teich"),
    "6.3.1": ("geo12", "Jgst. 1/2 · Schulweg – Räume erkunden, sich orientieren"), "6.3.2": ("geo34", "Jgst. 3/4 · Vorstellungen und Bilder zur Erde"),
    "6.4.1": ("hist12", "Jgst. 1/2 · Schule früher"), "6.4.2": ("hist34", "Jgst. 3/4 · Die Geschichte unseres Schulortes"),
    "6.5.1": ("te12", "Jgst. 1/2 · Werkzeuge nutzen und etwas herstellen"), "6.5.2": ("te34", "Jgst. 3/4 · Was macht Brücken so stabil?"),
    "6.6": ("mob", "Jgst. 1/2 · Mobilität: Erkunden der Schulumgebung"), "6.7": ("ne", "Jgst. 3/4 · Nachhaltige Entwicklung: Kleider"),
    "6.8": ("ges", "Jgst. 1/2 · Gesundheit und Gesundheitsprophylaxe: Gesunde Ernährung"), "6.9": ("med", "Jgst. 3/4 · Medien: Recherchieren/ Vergleichen"),
}
LS_BEREICH = {"6.1": ("Sozialwissenschaftlich", "6.1 Beispielhafte Lernsituationen aus der sozialwissenschaftlichen Perspektive"),
              "6.2": ("Naturwissenschaftlich", "6.2 Beispielhafte Lernsituationen aus der naturwissenschaftlichen Perspektive"),
              "6.3": ("Geographisch", "6.3 Beispielhafte Lernsituationen aus der geographischen Perspektive"),
              "6.4": ("Historisch", "6.4 Beispielhafte Lernsituationen aus der historischen Perspektive"),
              "6.5": ("Technisch", "6.5 Beispielhafte Lernsituationen aus der technischen Perspektive"),
              "6.6": ("Mobilität", "6.6 Beispielhafte Lernsituation „Mobilität“"), "6.7": ("Nachhaltige Entwicklung", "6.7 Beispielhafte Lernsituation „Nachhaltige Entwicklung“"),
              "6.8": ("Gesundheit", "6.8 Beispielhafte Lernsituation „Gesundheit und Gesundheitsprophylaxe“"), "6.9": ("Medien", "6.9 Beispielhafte Lernsituation „Medien“")}
LABELS = ["Lernsituation/ Ausgangslage:", "Aufgaben und Aufträge:", "Materialien:", "Unterstützte Kompetenzen:",
          "Ergänzende Möglichkeiten/ vergleichbare Alternativen:", "Ergänzende Möglichkeiten und mögliche Fortführungen:",
          "Hinweise, wie Kompetenzentwicklungen sichtbar werden und auch beurteilt werden können:",
          "Hinweise, wie Kompetenzen und deren Entwicklungen sichtbar werden und beurteilt werden können:"]

def bauen(blocks):
    knoten = []
    akt = None
    st = {"persp": None, "modus": None, "vern": None, "ls": None}
    def neu(gruppe, bereich, kid, titel, seite):
        nonlocal akt
        akt = {"g": gruppe, "b": bereich, "id": kid, "t": titel, "s": seite, "z": []}
        knoten.append(akt)
    for x in blocks:
        if x["s"] < 9:
            continue
        t, k, s = x["t"], x["k"], x["s"]
        m = re.match(r"^(\d(?:\.\d){0,2}) ", t)
        num = m.group(1) if m and k == "h" else None
        # --- Kap. 1 bis 3
        if k == "h" and num in ("1.1", "1.2", "1.3"):
            neu("Grundlagen", "Konzeption | Kap. 1: Die Konzeption des Perspektivrahmens", "pr-" + num.replace(".", "-"), t[len(num) + 1:], s); continue
        if k == "p" and t.startswith("2 Erfahrungsbezogenes"):
            neu("Grundlagen", "Elementarbereich | Kap. 2: Erfahrungsbezogenes Reflektieren und grundlegendes Denken und Handeln im Elementarbereich", "pr-2",
                "Erfahrungsbezogenes Reflektieren und grundlegendes Denken und Handeln im Elementarbereich", s); continue
        if k == "p" and t.startswith("3 Perspektivenübergreifende"):
            neu("Perspektivenübergreifend", "Denk-, Arbeits- und Handlungsweisen | Kap. 3: Perspektivenübergreifende Denk-, Arbeits- und Handlungsweisen",
                "pr-ue-0", "Einführung", s); continue
        if k == "h" and re.fullmatch(r"3\.[1-6]", num or ""):
            neu(akt["g"], akt["b"], "pr-ue-" + num[-1], t[4:], s); continue
        # --- Kap. 4
        if k == "p" and t.startswith("4 Perspektivenbezogene Kompetenzen"):
            neu("Perspektiven", "Überblick | Kap. 4: Perspektivenbezogene Kompetenzen bzw. Kompetenzansprüche", "pr-4", "Perspektivenbezogene Kompetenzen bzw. Kompetenzansprüche", s); continue
        if k == "h" and num and re.fullmatch(r"4\.[1-5]", num):
            st["persp"] = PERSP[num[-1]]; st["modus"] = None
            akt = {"g": "Perspektiven", "b": None, "id": None, "t": None, "s": s, "z": []}  # Überschrift sammeln, kein Knoten
            akt = None; continue
        if k == "h" and num and re.fullmatch(r"4\.[1-5]\.[1-3]", num):
            p = PERSP[num[2]]; st["persp"] = p; st["modus"] = num[-1]
            b = f"{p[2]} | {p[3]}"
            if num[-1] == "1": neu("Perspektiven", b, f"pr-{p[0]}-bp", "Zum Bildungspotenzial", s)
            elif num[-1] == "2": neu("Perspektiven", b, f"pr-{p[0]}-dah-e", "Denk-, Arbeits- und Handlungsweisen: Einführung", s)
            else: neu("Perspektiven", b, f"pr-{p[0]}-tb-e", "Themenbereiche: Einführung", s)
            continue
        if k == "h" and st["persp"] and st["modus"] in ("2", "3") and re.match(r"^\(\d\) ", t) and not st["vern"]:
            n = t[1]; p = st["persp"]; art = "DAH" if st["modus"] == "2" else "TB"
            neu("Perspektiven", akt["b"], f"pr-{p[0]}-{art.lower()}{n}", f"{art} {p[1]} {n} · {t[4:]}", s); continue
        # --- Kap. 5
        if k == "p" and t.startswith("5 Perspektivenvernetzende"):
            st["persp"] = None; st["modus"] = None
            neu("Vernetzende Themenbereiche", "Überblick | Kap. 5: Perspektivenvernetzende Themenbereiche", "pr-5", "Perspektivenvernetzende Themenbereiche", s); continue
        if k == "h" and num and re.fullmatch(r"5\.[1-4]", num):
            st["vern"] = VERNETZT[num[-1]]; akt = None; continue
        if k == "h" and num and re.fullmatch(r"5\.[1-4]\.[12]", num):
            v = VERNETZT[num[2]]; b = f"{v[1]} | 5.{num[2]} {v[2]}"
            neu("Vernetzende Themenbereiche", b, f"pr-{v[0]}-bp" if num[-1] == "1" else f"pr-{v[0]}",
                "Zum Bildungspotenzial" if num[-1] == "1" else "Kompetenzbeschreibungen", s); continue
        # --- Kap. 6
        if k == "p" and t.startswith("6 Beispielhafte Lernsituationen"):
            st["vern"] = None
            neu("Beispielhafte Lernsituationen", "Überblick | Kap. 6: Beispielhafte Lernsituationen für die einzelnen Perspektiven bzw. die perspektivenvernetzenden Themenbereiche",
                "pr-6", "Beispielhafte Lernsituationen für die einzelnen Perspektiven bzw. die perspektivenvernetzenden Themenbereiche", s); continue
        if k == "h" and num and re.fullmatch(r"6\.[1-5]", num):
            st["ls"] = num; akt = None; continue
        if k == "h" and num and num in LS:
            kid, titel = LS[num]; bk = num[:3]
            kurz, lang = LS_BEREICH[bk]
            neu("Beispielhafte Lernsituationen", f"{kurz} | {lang}", "pr-ls-" + kid, titel, s); akt["skip"] = True; continue
        # --- Kap. 7, 8
        if k == "p" and t.startswith("7 Hinweise zur Evaluation"):
            neu("Evaluation und Voraussetzungen", "Evaluation | Kap. 7: Hinweise zur Evaluation des Kompetenzerwerbs", "pr-7", "Hinweise zur Evaluation des Kompetenzerwerbs", s); continue
        if k == "p" and t.startswith("8 Sicherung von Voraussetzungen"):
            neu("Evaluation und Voraussetzungen", "Voraussetzungen | Kap. 8: Sicherung von Voraussetzungen für den Sachunterricht", "pr-8", "Sicherung von Voraussetzungen für den Sachunterricht", s); continue
        if akt is None:
            continue
        if akt.get("skip"):                     # Titelzeile (Untertitel) der Lernsituation nicht doppeln
            akt["skip"] = False
            if k == "p" and not t.startswith("Lernsituation") and len(t) < 110 and t in akt["t"]:
                continue
            if k == "p" and t.startswith(("Werkzeuge nutzen", "Erkunden der Schulumgebung", "Recherchieren/ Vergleichen", "Kleider", "Gesunde Ernährung", "Fliegen", "Schulweg")):
                m2 = [l for l in LABELS if l in t]
                if m2:
                    t = t[t.index(m2[0]):]
                else:
                    continue
        if k == "h":
            akt["z"].append(t)
            continue
        if k == "li":
            akt["z"].append("- " + t); continue
        # Absatz: Kennzeichnungen (Lernsituation/ Ausgangslage: …) als Blocktitel
        for l in LABELS:
            if t.startswith(l):
                akt["z"].append(f"[{l.rstrip(':')}]")
                t = t[len(l):].strip()
                break
        if t:
            akt["z"] += uebersicht(t)
    return knoten

def uebersicht(t):
    """Übersichtskasten (S. 30, 39, 48, 58, 65): „… Perspektive Perspektivenbezogene Denk-, … Handlungsweisen: DAH X 1: … DAH X 2: …“ zeilenweise."""
    if not re.search(r"\b(DAH|TB) [A-Z]+ \d:", t) or not t.startswith(("Sozialwissenschaftliche", "Naturwissenschaftliche", "Geographische", "Historische", "Technische", "Perspektivenbezogene Themenbereiche")):
        return [t]
    teile = re.split(r"\s(?=(?:DAH|TB) [A-Z]+ \d:)", t)
    out = []
    kopf = teile[0]
    m = re.match(r"^(\S+ Perspektive) (Perspektivenbezogene .+:)$", kopf)
    if m:
        out += [m.group(1), "[" + m.group(2).rstrip(":") + "]"]
    elif kopf.startswith("Perspektivenbezogene"):
        out += ["[" + kopf.rstrip(":") + "]"]
    else:
        out.append(kopf)
    out += ["- " + x for x in teile[1:]]
    return out

KASTEN = re.compile(r"(?:((?:\w+ Perspektive)(?:: [^:]*?)?) ?)?(Perspektivenbezogene Denk-, Arbeits- und Handlungsweisen):\s*(DAH [A-Z]+ 1:.*)$")

def kasten(z):
    """Übersichtskasten am Ende eines Absatzes/Spiegelstrichs herauslösen und zeilenweise setzen."""
    m = KASTEN.search(z)
    if not m: return None
    vor = z[:m.start()].rstrip()
    out = [vor] if vor else []
    out += ([m.group(1)] if m.group(1) else []) + ["[" + m.group(2) + "]"]
    for t in re.split(r"\s(?=(?:DAH|TB) [A-Z]+ \d:)", m.group(3)):
        k = re.match(r"^(.*?) (Perspektivenbezogene Themenbereiche):$", t)
        if k:
            out += ["- " + k.group(1), "[" + k.group(2) + "]"]
        elif t.endswith("Perspektivenbezogene Themenbereiche:"):
            out += ["- " + t[:-len("Perspektivenbezogene Themenbereiche:")].strip(), "[Perspektivenbezogene Themenbereiche]"]
        else: out.append("- " + t)
    return out

ABB = re.compile(r"^Abb\. ?(\d+):")
NR = re.compile(r"(?<=[.!?:)\u201c\u201d]) (\d{1,2})\. (?=[A-ZÄÖÜ\u201e])")

def nachbearbeiten(zeilen, ls):
    """Abbildungen als Bildzeile; in Lernsituationen nummerierte Aufgaben auf eigene Zeilen."""
    out, offen = [], []
    zl = []
    for z in zeilen:
        zl += kasten(z) or [z]
    zl2 = []
    for z in zl:
        m = re.match(r"^(.*?Perspektive(?:: [^\[]*?)?) (Perspektivenbezogene (?:Denk-, Arbeits- und Handlungsweisen|Themenbereiche)):$", z)
        if m and not z.startswith("- "):
            zl2 += [m.group(1), "[" + m.group(2) + "]"]; continue
        if z.startswith("- ") and z.endswith(" Perspektivenbezogene Themenbereiche:"):
            zl2 += [z[:-len(" Perspektivenbezogene Themenbereiche:")], "[Perspektivenbezogene Themenbereiche]"]; continue
        m = re.match(r"^(.+?) (\w+ Perspektive)$", z)
        if m and zl2 is not None and False: pass
        zl2.append(z)
    # Titel „… Perspektive“ am Ende des vorigen Absatzes, Kasten folgt in der nächsten Zeile
    zl = []
    for i, z in enumerate(zl2):
        nxt = zl2[i + 1] if i + 1 < len(zl2) else ""
        m = re.match(r"^(.+?) (\w+ Perspektive)$", z)
        if m and nxt.startswith(("Perspektivenbezogene Denk-", "[Perspektivenbezogene Denk-")):
            zl += [m.group(1), m.group(2)]
        else: zl.append(z)
    for z in zl:
        if offen and not z.startswith(("- ", "[", "!", "#")) and z[:1].islower() and out and not out[-1].startswith(("[", "!")):
            # Satz läuft nach dem Bild weiter: erst den Satz schließen, dann das Bild setzen
            out[-1] = (out[-1][:-1] + z) if out[-1].endswith("-") else out[-1] + " " + z
            out += offen; offen = []; continue
        out += offen; offen = []
        if out and out[-1].endswith("-") and not out[-1].endswith(" -") and z[:1].islower() and not z.startswith(("- ", "[", "!")):
            out[-1] = out[-1][:-1] + z; continue
        m = ABB.match(z)
        if m:
            bild = f"![{z}](pr/abb{m.group(1)}.webp)"
            if out and not out[-1].startswith(("[", "!", "#")) and not out[-1].rstrip().endswith((".", "!", "?", ":", ")", "\u201c")):
                offen.append(bild)
            else: out.append(bild)
            continue
        if ls and not z.startswith(("- ", "[", "![")):
            m0 = re.match(r"^(\d{1,2})\. ", z)
            nxt = int(m0.group(1)) + 1 if m0 else 1
            teile, pos = [], 0
            for mm in NR.finditer(z):
                if int(mm.group(1)) == nxt and (nxt > 1 or True):
                    teile.append(z[pos:mm.start()]); pos = mm.start() + 1; nxt += 1
            if teile:
                teile.append(z[pos:])
                out += [t.strip() for t in teile if t.strip()]; continue
        out.append(z)
    return out + offen

def schreiben(knoten, pfad):
    out = ["# Perspektivrahmen Sachunterricht", "land: pr", "fach: sachunterricht",
           "stand: Gesellschaft für Didaktik des Sachunterrichts (GDSU, Hrsg.): Perspektivrahmen Sachunterricht. Vollständig überarbeitete und erweiterte Ausgabe. Bad Heilbrunn: Klinkhardt 2013", ""]
    g = b = None
    for k in knoten:
        if k["g"] != g:
            g = k["g"]; b = None; out.append(f"## {g}")
        if k["b"] != b:
            b = k["b"]; out.append(f"### {b}")
        out.append(f"#### {k['id']} | {k['t']} | {k['s']}")
        out += nachbearbeiten(k["z"], k["id"].startswith("pr-ls-"))
    open(pfad, "w", encoding="utf-8").write("\n".join(out) + "\n")

if __name__ == "__main__":
    kn = bauen(json.load(open(sys.argv[1], encoding="utf-8")))
    schreiben(kn, sys.argv[2])
    print(len(kn), "Knoten")
