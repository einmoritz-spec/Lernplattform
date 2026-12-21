"""Nimmt aus einer Inhaltsdatei alles heraus, was aus den Zeitschriften stammt ([[gm-88 4]], [[gsm-2024-1 9–10]] …).

Ein Stück Text reicht jeweils bis zu seinem Beleg. Stützt nur ein Heft das Stück, fällt es weg; steht direkt daneben ein
Buch als Beleg, bleibt der Text und nur der Heft-Beleg verschwindet. Im Zweifel wird mehr entfernt, nicht weniger.
Benutzt von tools/bauen.py für die öffentliche Fassung.
"""
import re

HEFT = r"(?:gm|gd|gs|fm|gsm|pg)-(?:\d{4}-)?\d+"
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


def klassenleben(text):
    """Einträge (## …) mit „quelle: gsm-…“: nur Hefte als Quelle → Eintrag weg, sonst Heft aus der Quelle streichen."""
    teile = re.split(r"(?m)^(?=## )", text); aus = []
    for t in teile:
        m = re.search(r"(?m)^quelle:\s*(.+)$", t)
        if m and re.search(rf"(?<![\w-]){HEFT}\s", m.group(1)):
            rest = [q for q in re.split(r"\s*;\s*", m.group(1)) if not re.match(HEFT, q)]
            if not rest: continue
            t = t[:m.start()] + "quelle: " + "; ".join(rest) + t[m.end():]
        aus.append(t)
    return "".join(aus)


def buecherregal(text):
    teile = re.split(r"(?m)^(?=## )", text)
    return "".join(t for t in teile if not (HAT_HEFT.search(t) and all(IST_HEFT.match(r) for r in _refs(t))))
