"""Perspektivrahmen Sachunterricht (GDSU 2013): PDF -> Absatzliste (Seite, Art, Text).
Aufruf: python3 tools/perspektivrahmen.py <pdf> <ausgabe.json>
Art: p = Absatz, li = Spiegelstrich. Silbentrennung wird zusammengefügt, Seitenzahlen entfernt."""
import re, sys, json, subprocess

def seiten(pdf):
    t = subprocess.run(["pdftotext", "-layout", pdf, "-"], capture_output=True, text=True, check=True).stdout
    return t.split("\f")

KEEP = {"und", "oder", "bzw.", "sowie", "wie"}
def fuege(a, b):
    if a.endswith("-") and not a.endswith(" -"):
        w = b.split(" ")[0]
        if w[:1].islower() and w not in KEEP and w.rstrip(",.;:)") not in KEEP:
            return a[:-1] + b
        return a + b
    return a + " " + b

def out_h_ende(akt, s):
    """Eine Überschrift endet, wenn die nächste Zeile nicht mit Kleinbuchstabe oder ( beginnt."""
    if akt["t"].endswith((" und", ",", ";")):
        return False
    return not (s[0].islower() or s[0] == "(")

def fortsetzung(prev, s, ind, basis):
    """Setzt die Zeile am Seitenanfang den Absatz der Vorseite fort?"""
    if prev["k"] == "li":
        return ind > basis or s[0].islower()
    return s[0].islower() or s[0] == "(" or not re.search(r"[.?!:;\"“”)]$", prev["t"])

KOPF = re.compile(r"^(\(\d\) \S|\d\.\d(\.\d)? [A-ZÄÖÜ])")

def blocke(pdf):
    out = []
    for nr, txt in enumerate(seiten(pdf), 1):
        zeilen = txt.split("\n")
        akt = None
        neu = True
        first_of_page = True
        basis = min([len(z) - len(z.lstrip()) for z in zeilen if z.strip() and not re.fullmatch(r"\|?\s*\d{0,3}\s*\|?", z.strip())] or [0])
        def schliesse():
            nonlocal akt
            if akt and akt["t"].strip():
                akt["t"] = re.sub(r"\s+", " ", akt["t"]).strip()
                akt["e"] = nr
                out.append(akt)
            akt = None
        for z in zeilen:
            s = z.strip()
            if re.fullmatch(r"\|?\s*\d{0,3}\s*\|?", s):   # Seitenzahl-Reste
                if not s: schliesse()
                continue
            if not s:
                schliesse(); neu = True; continue
            if akt and akt["k"] == "h":
                if not out_h_ende(akt, s):
                    akt["t"] = fuege(akt["t"], s); continue
                schliesse(); akt = {"s": nr, "k": "p", "t": s}; neu = False; first_of_page = False; continue
            ind = len(z) - len(z.lstrip())
            if akt and akt["k"] == "li" and not re.match(r"^[–-] ", s) and ind <= akt["ind"] and not first_of_page:
                # gleiche Einrückung wie der Spiegelstrich: neuer Absatz, keine Fortsetzung
                schliesse(); akt = {"s": nr, "k": "p", "t": s}; neu = False; first_of_page = False; continue
            if re.match(r"^[–-] ", s):
                schliesse(); akt = {"s": nr, "k": "li", "t": s[2:], "ind": ind}
            elif KOPF.match(s) and (neu or akt is None or akt["k"] == "h"):
                schliesse(); akt = {"s": nr, "k": "h", "t": s}
            elif akt is None:
                # Fortsetzung vom Seitenanfang: kleiner Anfangsbuchstabe -> an letzten Block hängen
                if neu and out and out[-1]["e"] == nr - 1 and out[-1]["k"] != "h" and first_of_page and fortsetzung(out[-1], s, ind, basis):
                    akt = out.pop(); akt["t"] = fuege(akt["t"], s)
                else:
                    akt = {"s": nr, "k": "p", "t": s}
            else:
                akt["t"] = fuege(akt["t"], s)
            neu = False
            first_of_page = False
        schliesse()
    return out

if __name__ == "__main__":
    b = blocke(sys.argv[1])
    json.dump(b, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print(len(b), "Blöcke")
