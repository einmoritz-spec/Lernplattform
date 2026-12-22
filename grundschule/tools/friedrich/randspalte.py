#!/usr/bin/env python3
"""Nachbearbeitung für Grundschulmagazin-Hefte mit Randspalte (2021): extrahieren.py liest dort
Fließtext und Randspalte (Materialliste u. Ä.) Zeile für Zeile abwechselnd. Dieses Skript
- fügt die zerrissenen Fließtext-Stücke wieder zu einem Absatz zusammen (Trennstriche entfernt),
- sammelt die Randspalten-Stücke in einem einzigen :::klein-Kasten,
- macht aus Untertitel/Autor/Vorspann am Anfang die üblichen Kopfzeilen.

Aufruf: python3 randspalte.py <heft-id> [...]
Der Text wird nur umgestellt, nie umformuliert."""
import re, sys
from pathlib import Path

from ort import BASIS   # privates Repo „lernplattform-privat“


def bloecke(t):
    out, cur = [], []
    zeilen = t.split("\n"); i = 0
    while i < len(zeilen):
        z = zeilen[i]
        if z.startswith(":::") and z != ":::":
            if cur: out.append(("p", "\n".join(cur))); cur = []
            art = z[3:].split()[0] if len(z) > 3 else ""
            inhalt = []; i += 1
            while i < len(zeilen) and zeilen[i] != ":::":
                inhalt.append(zeilen[i]); i += 1
            out.append(("k:" + art, z, inhalt)); i += 1; continue
        if not z.strip():
            if cur: out.append(("p", "\n".join(cur))); cur = []
        else:
            cur.append(z)
        i += 1
    if cur: out.append(("p", "\n".join(cur)))
    return out


def ist_text(b):
    return b[0] == "p" and not b[1].startswith(("#", "![", "|", "- ", "* ", "**Abb", "*Abb"))


def verbinde(a, b):
    if re.search(r"[a-zäöüß]-$", a) and re.match(r"[a-zäöüß]", b):
        return a[:-1] + b
    return a + " " + b


def klein_zeilen(stuecke):
    z = []
    for s in stuecke:
        for l in s:
            l = l.strip()
            if not l: continue
            neu = re.match(r"^\*\*(M\d+|D)\*\*", l) or not z
            if neu: z.append(l)
            else: z[-1] = verbinde(z[-1], l)
    return z


def bearbeiten(t, autor):
    B = bloecke(t)
    # Kopf: Bild? → ### Untertitel → **Autor Vorspann** (zuerst abtrennen, damit der Vorspann nicht mit dem Fließtext verschmilzt)
    ut = ev = ""; weg = set()
    for n, b in enumerate(B[:10]):
        if b[0] == "p" and b[1].startswith("### ") and not ut and not ev:
            ut = b[1][4:].strip(); weg.add(n)
        elif b[0] == "p" and b[1].startswith("**") and autor:
            roh = re.sub(r"\*\*\s*\*\*", " ", b[1]).strip("* ")
            vorname = autor.split(",")[0].split("&")[0].split()[0]
            k = roh.find(vorname)
            if k >= 0:
                if k > 0 and not ut: ut = roh[:k].strip()
                n_aut = len(re.sub(r"[,&]|\bund\b", " ", autor).split())
                ev = " ".join(roh[k:].split()[n_aut:]); weg.add(n)
            break
        elif b[0] == "p" and not b[1].startswith("!["):
            break
    if not ev: ut = ""; weg = set()   # ohne Autor-Vorspann ist ### eine normale Zwischenüberschrift
    B = [b for n, b in enumerate(B) if n not in weg]
    out = []; i = 0
    while i < len(B):
        j = i; texte = []; kleine = []
        while j < len(B) and (ist_text(B[j]) or B[j][0] == "k:klein"):
            (texte.append(B[j][1]) if B[j][0] == "p" else kleine.append(B[j][2])); j += 1
        if len(kleine) >= 2 and texte:
            absatz = texte[0]
            for x in texte[1:]: absatz = verbinde(absatz, x)
            out.append(("p", absatz))
            out.append(("k:klein", ":::klein", klein_zeilen(kleine)))
            i = j; continue
        out.append(B[i]); i += 1
    if ut or ev:
        txt = (f"untertitel: {ut}\n" if ut else "") + (f"autor: {autor}\n" if autor else "") + "\n"
        if ev: txt += f":::einleitung\n{ev}\n:::\n\n"
        return txt + schreiben(out)
    return schreiben(out)


def schreiben(B):
    # über Bilder/Kästen hinweg getrennte Absätze wieder verbinden („entwi-“ … Bild … „ckelt …“)
    B = list(B); i = 0
    while i < len(B):
        if B[i][0] == "p" and re.search(r"[a-zäöüß,-]$", B[i][1]):
            j = i + 1
            while j < len(B) and (B[j][0] != "p" or B[j][1].startswith("![")): j += 1
            if j < len(B) and j > i + 1 and re.match(r"[a-zäöüß]", B[j][1]):
                B[i] = ("p", verbinde(B[i][1], B[j][1])); del B[j]; continue
        i += 1
    teile = []
    for b in B:
        if b[0] == "p": teile.append(b[1])
        else: teile.append(b[1] + "\n" + "\n".join(b[2]) + "\n:::")
    return "\n\n".join(teile).strip() + "\n"


def main():
    for hid in sys.argv[1:]:
        md = (BASIS / "zeitschriften" / f"{hid}.md").read_text(encoding="utf-8")
        autoren = {}
        for m in re.finditer(r"^## .*?\| *(\d+) *\|.*?(?=^## |\Z)", md, re.S | re.M):
            a = re.search(r"^autor: (.*)$", m.group(0), re.M)
            autoren[m.group(1)] = a.group(1).strip() if a else ""
        for f in sorted((BASIS / "zeitschriften" / "volltext" / hid).glob("*.md")):
            t = f.read_text(encoding="utf-8")
            a = autoren.get(f.stem, "")
            if t.startswith("untertitel:") and "\nautor:" not in t[:300] and a and ("**" + a.split()[0]) in t[:1500]:
                t = t.split("\n", 1)[1].lstrip()   # falscher Untertitel (Text aus einer Kopiervorlage) → neu bestimmen
            if t.startswith("untertitel:") or t.startswith("autor:"):
                kopf, _, rumpf = t.partition("\n\n")
                f.write_text(kopf + "\n\n" + schreiben(bloecke(rumpf)), encoding="utf-8")   # nur Trennungen über Bilder hinweg
                continue
            f.write_text(bearbeiten(t, autoren.get(f.stem, "")), encoding="utf-8")


if __name__ == "__main__":
    main()
