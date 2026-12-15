#!/usr/bin/env python3
"""Gebündelte Seitenangaben in ###-Überschriften den einzelnen Absätzen/Listenpunkten zuordnen.

Für jeden Abschnitt mit mehr als einer zitierten Seite wird jeder Absatz bzw. Listenpunkt
mit dem Text der zitierten Seiten verglichen (Wortlaut ist wörtlich übernommen). Nur wenn
ALLE belegten Blöcke eindeutig einer Seite zugeordnet werden können, wird umgeschrieben:
Die Überschrift verliert die Angaben, jeder Block bekommt seine eigene ([[werk seite]]).
build.py sammelt sie wieder hinter die Überschrift und merkt sich die Herkunft (Hover).

Aufruf: zuordnen.py [--schreiben] [dateien…]
"""
import json, os, re, sys, glob, subprocess, collections, functools

BASIS = "/home/claude/lernplattform/grundschule"
LIT = {w["id"]: w for w in json.load(open(f"{BASIS}/daten/literatur.json"))}
PLAN = json.load(open("/home/claude/pdfcache/plan.json"))
REF = re.compile(r"\[\[([a-z0-9]+) ([^\]]+)\]\]")
SCHREIBEN = "--schreiben" in sys.argv
DATEIEN = [a for a in sys.argv[1:] if not a.startswith("--")] or sorted(
    p for p in glob.glob(f"{BASIS}/inhalte/*/*.md") if "/arten/" not in p)


def norm(t):
    t = t.replace("­", "").replace("ﬁ", "fi").replace("ﬂ", "fl").replace("ß", "ss")
    t = re.sub(r"(\w)-\s*\n\s*(\w)", r"\1\2", t)
    t = t.lower()
    t = re.sub(r"[^a-zäöü0-9]+", " ", t)
    return t.split()


@functools.lru_cache(None)
def seiten(werk):
    """{pdf_seite: set(3-gramme)} bzw. für Webseiten {1: …}."""
    art, pfad = PLAN.get(werk, (None, None))
    if art in ("lokal",):
        pfad = f"{BASIS}/{pfad}"
    if art in ("lokal", "cache"):
        n = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", pfad], capture_output=True, text=True).stdout).group(1))
        out = {}
        for s in range(1, n + 1):
            t = subprocess.run(["pdftotext", "-f", str(s), "-l", str(s), pfad, "-"], capture_output=True, text=True).stdout
            w = norm(t); out[s] = set(zip(w, w[1:], w[2:]))
        return out
    if art == "webtxt":
        w = norm(open(f"/home/claude/pdfcache/{pfad}").read())
        return {1: set(zip(w, w[1:], w[2:]))}
    return None


def erweitern(spec):
    out = []
    for teil in re.split(r",\s*", spec.strip()):
        m = re.match(r"^(\d+)\s*[–-]\s*(\d+)$", teil)
        if m:
            a, b = int(m.group(1)), int(m.group(2))
            if b >= a and b - a < 40: out += list(range(a, b + 1))
        elif re.match(r"^\d+$", teil):
            out.append(int(teil))
        else:
            return None
    return out


def kompakt(nums):
    nums = sorted(set(nums)); teile = []; i = 0
    while i < len(nums):
        j = i
        while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1: j += 1
        teile.append(f"{nums[i]}–{nums[j]}" if j > i else str(nums[i])); i = j + 1
    return ", ".join(teile)


def blocktext(zeilen):
    t = " ".join(zeilen)
    t = REF.sub("", t); t = re.sub(r"\[\[[^\]]*\]\]", "", t)
    t = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"^\s*(?:[-*]|\d+\.)\s+", "", t)
    return t


def bloecke(zeilen):
    """Zerlegt Abschnittszeilen in Blöcke: [(start, ende, art)] ende exklusiv."""
    out, i = [], 0
    while i < len(zeilen):
        z = zeilen[i]
        if not z.strip(): i += 1; continue
        if z.startswith("|") or z.startswith(":::") or z.startswith("!["):
            j = i
            if z.startswith(":::"):
                j += 1
                while j < len(zeilen) and not zeilen[j].startswith(":::"): j += 1
                j += 1
            else:
                while j < len(zeilen) and zeilen[j].startswith(z[0]): j += 1
            out.append((i, j, "fest")); i = j; continue
        if re.match(r"^\s*(?:[-*]|\d+\.)\s", z):
            j = i + 1
            while j < len(zeilen) and zeilen[j].strip() and zeilen[j].startswith("  ") and not re.match(r"^\s*(?:[-*]|\d+\.)\s", zeilen[j]): j += 1
            out.append((i, j, "li")); i = j; continue
        j = i + 1
        while j < len(zeilen) and zeilen[j].strip() and not re.match(r"^\s*(?:[-*]|\d+\.)\s|^\||^:::|^!\[", zeilen[j]): j += 1
        out.append((i, j, "p")); i = j
    return out


STOP = set("aber alle allem allen aller alles also auch auf aus beim bei bis dann das dass dem den der des die dies diese diesem diesen dieser doch dort durch eine einem einen einer eines einige etwa etwas für gibt haben hat hier ihre ihren immer innen ist jede jedem jeden jeder kann können man mehr mit muss nach nicht noch nur oder ohne sehr sein seine sich sie sind so sollte sowie über und unter viel viele vom von vor wann was weil wenn werden wie wird wo zum zur zwischen".split())


@functools.lru_cache(None)
def seiten_w(werk):
    S = seiten(werk)
    if S is None: return None
    return {p: {w for g in gs for w in g} for p, gs in S.items()}


def bewerte_w(text, kandidaten):
    w = {x for x in norm(text) if len(x) >= 4 and x not in STOP}
    if len(w) < 5: return None
    erg = []
    for werk, gedruckt in kandidaten:
        S = seiten_w(werk)
        if S is None: return "unbekannt"
        ps = gedruckt + int(LIT.get(werk, {}).get("versatz", 0) or 0) if not LIT[werk].get("web") else 1
        if ps not in S: continue
        erg.append((len(w & S[ps]) / len(w), werk, gedruckt))
    erg.sort(reverse=True)
    return erg


def bewerte(text, kandidaten):
    w = norm(text); g = list(zip(w, w[1:], w[2:]))
    if len(g) < 6: return None
    erg = []
    for werk, gedruckt in kandidaten:
        S = seiten(werk)
        if S is None: return "unbekannt"
        ps = gedruckt + int(LIT.get(werk, {}).get("versatz", 0) or 0) if werk in LIT and not LIT[werk].get("web") else 1
        if ps not in S: continue
        treffer = sum(1 for x in g if x in S[ps]) / len(g)
        erg.append((treffer, werk, gedruckt))
    erg.sort(reverse=True)
    return erg


STAT = collections.Counter()
for datei in DATEIEN:
    L = open(datei).read().split("\n")
    # Abschnitte: ### bis nächste ###/##
    koepfe = [i for i, z in enumerate(L) if z.startswith("### ")]
    aenderungen = []
    for k in koepfe:
        ende = next((j for j in range(k + 1, len(L)) if L[j].startswith("## ") or L[j].startswith("### ")), len(L))
        refs = [(w, s) for w, s in REF.findall(L[k]) if w not in ("mat", "ohne")]
        if not refs: continue
        kand = []
        ok = True
        for w, s in refs:
            e = erweitern(s)
            if e is None or w not in LIT: ok = False; break
            kand += [(w, x) for x in (e if not LIT[w].get("web") else [1])]
        if not ok: STAT["spec?"] += 1; continue
        if len(kand) < 2: continue
        STAT["mehrdeutig"] += 1
        zeilen = L[k + 1:ende]
        zuord = {}; gut = True; belegt = 0
        for a, b, art in bloecke(zeilen):
            if art == "fest" and not zeilen[a].startswith("|"):
                continue
            text = blocktext(zeilen[a:b]) if art != "fest" else " ".join(re.sub(r"[|:-]+", " ", x) for x in zeilen[a + 2:b])
            if "ohne Beleg" in " ".join(zeilen[a:b]) or REF.search(" ".join(zeilen[a:b])):
                continue
            r = bewerte(text, kand)
            if r == "unbekannt": gut = False; STAT["pdf fehlt"] += 1; break
            if r is None: continue   # zu kurz (z. B. „Beispiele:“) – gehört zum Abschnitt
            if not r: gut = False; break
            best = r[0][0]; zweit = r[1][0] if len(r) > 1 else 0
            if best < 0.15 or (best < 0.4 and zweit >= best * 0.6):
                r2 = bewerte_w(text, kand)
                if not r2 or r2 == "unbekannt": gut = False; break
                b2 = r2[0][0]; z2 = r2[1][0] if len(r2) > 1 else 0
                if b2 < 0.5 or z2 >= b2 - 0.15: gut = False; break
                gew = [(r2[0][1], r2[0][2])]
                zuord[a] = (a, b, gew); belegt += 1; STAT["per Wortschatz"] += 1
                continue
            gew = [(w, p) for t, w, p in r if t >= max(0.15, best * 0.6)]
            zuord[a + b * 0] = (a, b, gew); belegt += 1
        if not gut or belegt == 0:
            STAT["nicht eindeutig"] += 1; continue
        genutzt = {x for _, _, g in zuord.values() for x in g}
        rest = [x for x in kand if x not in genutzt]
        STAT["zugeordnet"] += 1
        aenderungen.append((k, ende, zuord, rest))
    if SCHREIBEN and aenderungen:
        for k, ende, zuord, rest in reversed(aenderungen):
            for a, b, gew in sorted(zuord.values(), key=lambda x: -x[0]):
                proWerk = collections.defaultdict(list)
                for w, p in gew: proWerk[w].append(p)
                tags = " ".join(f"[[{w} {kompakt(ps)}]]" for w, ps in proWerk.items())
                z = k + 1 + b - 1
                if L[z].startswith("|"):
                    L[z] = re.sub(r"\s*\|\s*$", f" {tags} |", L[z].rstrip())
                else:
                    L[z] = L[z].rstrip() + " " + tags
            kopf = REF.sub(lambda m: m.group(0) if m.group(1) in ("mat", "ohne") else "", L[k]).rstrip()
            proWerk = collections.defaultdict(list)
            for w, p in rest: proWerk[w].append(p)
            # Restseiten (keinem Block zuzuordnen) bleiben als Abschnittsangabe stehen
            kopf = re.sub(r"\s+", " ", kopf).rstrip()
            if proWerk:
                kopf += " " + " ".join(f"[[{w} {kompakt(ps) if not LIT[w].get('web') else '1'}]]" for w, ps in proWerk.items())
            L[k] = kopf
        open(datei, "w").write("\n".join(L))
print(dict(STAT))
