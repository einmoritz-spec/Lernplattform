"""Nimmt aus einer Inhaltsdatei alles heraus, was aus den Zeitschriften stammt ([[gm-88 4]], [[gsm-2024-1 9–10]] …).

Ein Stück Text reicht jeweils bis zu seinem Beleg. Stützt nur ein Heft das Stück, fällt es weg; steht direkt daneben ein
Buch als Beleg, bleibt der Text und nur der Heft-Beleg verschwindet. Im Zweifel wird mehr entfernt, nicht weniger.
Geschütztes aus anderen Werken trägt die Marke [[privat]] (privates()).
Benutzt von tools/bauen.py für die öffentliche Fassung.
"""
import re

HEFT = r"(?:gm|gd|gs|fm|gsm|pg|kk|htw|gsz|bp)-(?:\d{4}-)?\d+"
BELEG = re.compile(r"\[\[([^\]]+)\]\]")
FOLGE = re.compile(r"\s*\[\[[^\]]+\]\](?:[\s,;]*\[\[[^\]]+\]\])*[.,;:]?")
IST_HEFT = re.compile(rf"^{HEFT}\s")
HAT_HEFT = re.compile(rf"\[\[{HEFT}\s")
KEIN_BELEG = re.compile(r"^(art |ohne Beleg$)")      # Artlinks und „ohne Beleg“ sind keine Quellen


def _refs(t):
    return [r for r in BELEG.findall(t) if not KEIN_BELEG.match(r)]


def _nur_buch(folge):
    """Heft-Belege aus einer Belegfolge streichen."""
    rest = [f"[[{r}]]" for r in BELEG.findall(folge) if not IST_HEFT.match(r)]
    ende = folge.rstrip()[-1:] if folge.rstrip()[-1:] in ".,;:" else ""
    return (" " + " ".join(rest) if rest else "") + ende


def block(t):
    """Einen Absatz bzw. eine Zeile bereinigen; None = ganz weg."""
    if not HAT_HEFT.search(t):
        return t
    if all(IST_HEFT.match(r) for r in _refs(t)):
        return None
    kopf = re.match(r"\s*(?:[-*]\s+|\d+\.\s+)?", t).group(0)
    stuecke, pos, offen = [], len(kopf), ""
    for m in FOLGE.finditer(t, len(kopf)):
        if not _refs(m.group(0)):
            continue
        offen += t[pos:m.start()]; folge = m.group(0); pos = m.end()
        danach = t[pos:].lstrip()
        satzende = not danach or (m.group(0).rstrip()[-1:] not in ",;" and re.match(r"[A-ZÄÖÜ0-9„*(\n]", danach) and re.search(r"[.!?:“)]\**\s*$", t[:m.start()].rstrip() or " "))
        stuecke.append([offen, folge, bool(satzende)]); offen = ""
    rest = t[pos:]
    # Belege mitten im Satz: Teile bis zum Satzende gehören zusammen
    saetze, akt = [], []
    for s in stuecke:
        akt.append(s)
        if s[2]:
            saetze.append(akt); akt = []
    if akt:
        akt.append([rest, "", True]); saetze.append(akt); rest = ""
    aus = ""
    for s in saetze:
        folgen = [x[1] for x in s if x[1]]
        if any(_refs(f) and all(IST_HEFT.match(r) for r in _refs(f)) for f in folgen):
            continue
        aus += "".join(x[0] + (_nur_buch(x[1]) if HAT_HEFT.search(x[1]) else x[1]) for x in s)
    # Text ohne eigenen Beleg am Ende: nur behalten, wenn das letzte belegte Stück geblieben ist
    if rest.strip() and saetze and aus and not HAT_HEFT.search("".join(x[1] for x in saetze[-1])):
        aus += rest
    aus = re.sub(r"[ \t]{2,}", " ", aus).strip()
    return kopf + aus if aus and _refs(aus) else None


def trennen(text):
    """Ganze Datei (mit Kopf) → öffentliche Fassung."""
    if not HAT_HEFT.search(text):
        return text
    m = re.match(r"---\n.*?\n---\n", text, re.S)
    kopf, rumpf = (m.group(0), text[m.end():]) if m else ("", text)
    aus, puffer = [], []

    def leeren():
        if not puffer:
            return
        zeilen = list(puffer); puffer.clear()
        if not HAT_HEFT.search("\n".join(zeilen)):
            aus.extend(zeilen); return
        punkt = re.compile(r"[-*]\s")
        if all(punkt.match(z) or z.startswith((" ", "\t", "|")) for z in zeilen):      # Liste oder Tabelle: je Punkt
            punkte = []
            for z in zeilen:
                if punkte and z.startswith((" ", "\t")): punkte[-1].append(z)
                else: punkte.append([z])
            for p in punkte:
                b = block("\n".join(p))
                if b is not None: aus.extend(b.split("\n"))
            return
        # Einleitung + Liste: hängt die Liste an einem gemeinsamen Beleg, gehört alles zusammen
        i = next((k for k, z in enumerate(zeilen) if punkt.match(z)), None)
        if i and all(punkt.match(z) or z.startswith((" ", "\t")) for z in zeilen[i:]):
            einl = "\n".join(zeilen[:i]); liste = zeilen[i:]
            ohne = [z for z in liste if punkt.match(z) and not _refs(z)]
            if not ohne:
                e = block(einl) if HAT_HEFT.search(einl) else einl
                puffer.extend(liste); teil = len(aus); leeren(); neu = aus[teil:]; del aus[teil:]
                if neu or (e and _refs(e)):
                    if e: aus.extend(e.split("\n"))
                    aus.extend(neu)
                return
        b = block("\n".join(zeilen))
        if b is not None: aus.extend(b.split("\n"))

    for z in rumpf.split("\n"):
        if not z.strip() or z.startswith((":::", "![")):
            leeren(); aus.append(z)
        elif z.startswith("#"):
            leeren(); aus.append(z)
        else:
            puffer.append(z)
    leeren()
    # Überschriften mit reinem Heft-Beleg decken den ganzen Abschnitt ab; danach leere Überschriften streichen
    zeilen, i = [], 0
    while i < len(aus):
        z = aus[i]
        if z.startswith("#") and HAT_HEFT.search(z):
            if all(IST_HEFT.match(r) for r in _refs(z)):
                ebene = len(z) - len(z.lstrip("#")); i += 1
                while i < len(aus) and not (aus[i].startswith("#") and len(aus[i]) - len(aus[i].lstrip("#")) <= ebene): i += 1
                continue
            z = FOLGE.sub(lambda m: _nur_buch(m.group(0)), z)
        zeilen.append(z); i += 1
    weiter = True
    while weiter:
        weiter = False
        for i, z in enumerate(zeilen):
            if not z.startswith("##"): continue
            ebene = len(z) - len(z.lstrip("#")); j = i + 1
            while j < len(zeilen) and not zeilen[j].strip(): j += 1
            if j == len(zeilen) or (zeilen[j].startswith("#") and len(zeilen[j]) - len(zeilen[j].lstrip("#")) <= ebene):
                del zeilen[i:j]; weiter = True; break
    return kopf + re.sub(r"\n{3,}", "\n\n", "\n".join(zeilen)).rstrip() + "\n"


# ---------- Geschütztes ohne Heft-Beleg (eigene Literatur, plan/HEFTE_GESCHUETZT_PLAN.md) ----------
PRIVAT = "[[privat]]"
MAT = re.compile(r"\s*\[\[mat ([^\]]+)\]\]")


def ohne_marke(text):
    """Vollständige Fassung: nur die Marke [[privat]] verschwindet."""
    return re.sub(r"[ \t]*\[\[privat\]\]", "", text)


def privates(text, bild_privat=lambda k: False, mat_privat=lambda k: False):
    """Öffentliche Fassung: → (Text ohne Geschütztes, Liste der entfernten Stücke).
    [[privat]] gilt für den Absatz, Listenpunkt oder die Tabellenzeile, hinter einer Überschrift für den ganzen Abschnitt, in der
    ersten Zeile eines :::Blocks für den ganzen Block, in einem Klassenleben-Eintrag (## …) für den Eintrag.
    Bilder und Material-Seiten aus dem geschützten Ordner fallen auch ohne Marke weg."""
    m = re.match(r"---\n.*?\n---\n", text, re.S)
    kopf, z = (m.group(0), text[m.end():].split("\n")) if m else ("", text.split("\n"))
    if PRIVAT in kopf:
        raise ValueError("[[privat]] im Kopf der Datei ist nicht möglich")
    aus, weg, i = [], [], 0
    ebene = lambda s: len(s) - len(s.lstrip("#"))
    punkt = re.compile(r"\s*(?:[-*]|\d+\.)\s")
    neu_an = lambda s: not s.strip() or s.startswith(("#", ":::", "![", "|")) or punkt.match(s)
    while i < len(z):
        s = z[i]
        if s.startswith("#") and PRIVAT in s:
            j = i + 1
            while j < len(z) and not (z[j].startswith("#") and ebene(z[j]) <= ebene(s)): j += 1
        elif s.startswith(":::artenbrowser") and PRIVAT in s:   # Einzeiler ohne schließendes :::
            j = i + 1
        elif re.match(r":::\w", s) and PRIVAT in s:
            j = i + 1
            while j < len(z) and z[j].strip() != ":::": j += 1
            j += 1
        elif s.startswith("![") and (b := re.search(r"\]\(([^)\s]+)", s)) and bild_privat(b[1]):
            j = i + 1
        elif not s.strip() or s.startswith(("#", ":::")):
            aus.append(s); i += 1; continue
        else:   # Absatz, Listenpunkt (mit Fortsetzungszeilen) oder Tabellenzeile
            j = i + 1
            while j < len(z) and not neu_an(z[j]): j += 1
            if PRIVAT not in "\n".join(z[i:j]):
                aus.extend(z[i:j]); i = j; continue
        weg.append("\n".join(z[i:j])); i = j
    t = "\n".join(aus)
    t = MAT.sub(lambda m: "" if mat_privat(m[1].strip()) else m[0], t)
    # leer gewordene Überschriften streichen
    zeilen, weiter = t.split("\n"), bool(weg)
    while weiter:
        weiter = False
        for i, s in enumerate(zeilen):
            if not s.startswith("##"): continue
            j = i + 1
            while j < len(zeilen) and not zeilen[j].strip(): j += 1
            if j == len(zeilen) or (zeilen[j].startswith("#") and ebene(zeilen[j]) <= ebene(s)):
                del zeilen[i:j]; weiter = True; break
    return kopf + "\n".join(zeilen), weg


_wort = re.compile(r"[a-zäöüß0-9]+")


def folgen(t, n=8):
    """alle Wortfolgen der Länge n – damit findet bauen.py geschützte Sätze, die trotzdem in der öffentlichen Fassung stehen"""
    t = re.sub(r"\[\[[^\]]*\]\]|\\u[0-9a-f]{4}|\\[nt]|<[^>]*>", " ", t)
    w = _wort.findall(t.lower()); return {" ".join(w[i:i + n]) for i in range(len(w) - n + 1)}


def klassenleben(text):
    """Einträge (## …) mit „quelle: gsm-…“: nur Hefte als Quelle → Eintrag weg, sonst Heft aus der Quelle streichen."""
    teile = re.split(r"(?m)^(?=## )", text); aus = []
    for t in teile:
        m = re.search(r"(?m)^quelle:\s*(.+)$", t)
        if m and re.search(rf"(?<![\w-]){HEFT}\s", m.group(1)):
            rest = [q for q in re.split(r"\s*;\s*", m.group(1)) if not re.match(HEFT, q)]
            if not rest: continue
            t = t[:m.start()] + "quelle: " + "; ".join(rest) + t[m.end():]
        t = "".join(z for z in t.splitlines(True) if not (_refs(z) and all(IST_HEFT.match(r) for r in _refs(z))))
        aus.append(t)
    return "".join(aus)


def buecherregal(text):
    teile = re.split(r"(?m)^(?=## )", text)
    return "".join(t for t in teile if not (HAT_HEFT.search(t) and all(IST_HEFT.match(r) for r in _refs(t))))
