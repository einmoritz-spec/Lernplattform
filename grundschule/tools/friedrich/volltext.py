"""Volltext-Markdown der Friedrich-Hefte → JSON mit fertigem HTML für das Artikel-Pop-up.

zeitschriften/volltext/<heft>/<seite>.md  →  daten/volltext/<heft>/<seite>.json
Heftbilder gibt es nicht mehr einzeln (22. Dez. 2026), sie stehen in den Heft-PDFs. Fehlt eine Bilddatei, entfällt die Abbildung;
die Bildunterschrift bleibt in der Suche.
"""
import html, json, re
from pathlib import Path

try:
    from PIL import Image
except ImportError:  # Bildmaße sind nur ein Extra
    Image = None


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)", r"<em>\1</em>", t)
    t = t.replace("*", "")
    t = re.sub(r"(https?://[^\s<]+|www\.[^\s<]+)", lambda m: f'<a href="{m.group(1) if m.group(1).startswith("http") else "https://" + m.group(1)}" target="_blank" rel="noopener">{m.group(1)}</a>', t)
    return t


def bildmass(pfad):
    if Image and pfad.exists():
        with Image.open(pfad) as im:
            return im.size
    return (4, 3)


def figuren(gruppe, bildordner, url):
    """Folge von Bildern → eine Bildzeile; Höhen gleich, Breiten nach Seitenverhältnis."""
    teile = []
    summe = 0
    for cap, name in gruppe:
        w, h = bildmass(bildordner / name)
        r = w / h
        summe += r
        teile.append((cap, name, r, w, h))
    if len(teile) == 1:
        r = teile[0][2]
        art = "breit" if r >= 1.45 else "hoch" if r < .8 else "mittel"
    else:
        art = "breit" if summe >= 1.6 else "mittel"
    fig = "".join(
        f'<figure style="flex:{r:.3f}"><img src="{url}{name}" alt="" loading="lazy" width="{w}" height="{h}">'
        + (f"<figcaption>{inline(cap)}</figcaption>" if cap else "") + "</figure>"
        for cap, name, r, w, h in teile)
    stil = f' style="max-width:{round(summe * 340 + 14 * (len(teile) - 1))}px"' if art == "breit" else ""
    return f'<div class="vt-bilder {art}"{stil}>{fig}</div>'


def kasten(titel, zeilen):
    steck = titel.upper().startswith(("KURZ GESAGT", "ZUM THEMA"))
    out = []
    liste = None

    def zu():
        nonlocal liste
        if liste:
            out.append(f"<{liste[0]}>" + "".join(f"<li>{inline(i)}</li>" for i in liste[1]) + f"</{liste[0]}>")
            liste = None
    for z in zeilen:
        z = z.replace("MMATERIALPAKET", "MATERIALPAKET")
        m = re.match(r"^(\d+)\.\s+(.*)$", z)
        if z.startswith("#### "):
            zu(); out.append(f"<h5>{inline(z[5:])}</h5>")
        elif z.startswith("- "):
            if not liste or liste[0] != "ul":
                zu(); liste = ["ul", []]
            liste[1].append(z[2:])
        elif m:
            if not liste or liste[0] != "ol":
                zu(); liste = ["ol", []]
            liste[1].append(f"**{m.group(1)}** {m.group(2)}")
        else:
            zu(); out.append(f"<p>{inline(z)}</p>")
    zu()
    if steck:
        marke = "Zum Thema" if titel.upper().startswith("ZUM THEMA") else "Kurz gesagt"
        name = titel[len(marke):].strip()
        kopf = f'<div class="vt-k-titel"><small>{marke}</small>{inline(name)}</div>'
        return f'<aside class="vt-kasten steckbrief">{kopf}{"".join(out)}</aside>'
    kopf = f'<div class="vt-k-titel">{inline(re.sub(r"^(\d+):\s*", r"\1 · ", titel))}</div>' if titel else ""
    return f'<aside class="vt-kasten">{kopf}{"".join(out)}</aside>'


def baue(text, bildordner, url):
    kopf = {}
    zeilen = text.split("\n")
    while zeilen and re.match(r"^(untertitel|autor): ", zeilen[0]):
        k, v = zeilen.pop(0).split(": ", 1)
        kopf[k] = v
    out, bilder, liste, legenden, i = [], [], [], [], 0

    def bilder_zu():
        if bilder:
            out.append(figuren(bilder, bildordner, url)); bilder.clear()

    def liste_zu():
        if liste:
            out.append("<ul>" + "".join(f"<li>{inline(x)}</li>" for x in liste) + "</ul>"); liste.clear()
    while i < len(zeilen):
        z = zeilen[i]
        if not z.strip():
            liste_zu(); i += 1; continue
        m = re.match(r"^!\[(.*)\]\((.+)\)$", z)
        if m:
            liste_zu(); i += 1
            if (bildordner / m.group(2)).exists(): bilder.append((m.group(1), m.group(2)))
            elif m.group(1): legenden.append(m.group(1))
            continue
        bilder_zu()
        if z.startswith(":::"):
            liste_zu()
            art = z[3:].strip()
            j = i + 1
            inhalt = []
            while j < len(zeilen) and zeilen[j].strip() != ":::":
                inhalt.append(zeilen[j]); j += 1
            if art == "einleitung":
                out.append(f'<p class="vt-einl">{inline(" ".join(inhalt))}</p>')
            elif art == "klein":
                out.append('<div class="vt-klein">' + "".join(
                    f"<p>{inline(x)}</p>" for x in inhalt) + "</div>")
            elif art.startswith("kasten"):
                out.append(kasten(art[6:].strip(), inhalt))
            i = j + 1; continue
        if z.startswith("### "):
            liste_zu(); out.append(f"<h3>{inline(z[4:])}</h3>")
        elif z.startswith("- "):
            liste.append(z[2:])
        else:
            liste_zu(); out.append(f"<p>{inline(z)}</p>")
        i += 1
    liste_zu(); bilder_zu()
    # Steckbrief („Kurz gesagt“) nach vorn – direkt hinter die Einleitung
    steck = [x for x in out if 'class="vt-kasten steckbrief"' in x]
    if steck:
        out = [x for x in out if x not in steck]
        pos = 1 if out and out[0].startswith('<p class="vt-einl"') else 0
        out[pos:pos] = steck
    return {"untertitel": kopf.get("untertitel", ""), "autor": kopf.get("autor", ""), "html": "\n".join(out), "legenden": legenden}


def alle(root):
    """Baut alle Volltexte; liefert {heft_id: {seite, …}}."""
    quelle = root / "zeitschriften" / "volltext"
    ziel = root / "daten" / "volltext"
    vorhanden, suche = {}, {}
    if not quelle.exists():
        return vorhanden
    for heft in sorted(p for p in quelle.iterdir() if p.is_dir()):
        (ziel / heft.name).mkdir(parents=True, exist_ok=True)
        for alt in (ziel / heft.name).glob("*.json"):
            alt.unlink()
        bildordner = root / "bilder" / "zeitschriften" / heft.name
        url = f"bilder/zeitschriften/{heft.name}/"
        for datei in heft.glob("*.md"):
            daten = baue(datei.read_text(encoding="utf-8"), bildordner, url)
            legenden = " ".join(daten.pop("legenden"))
            (ziel / heft.name / f"{datei.stem}.json").write_text(json.dumps(daten, ensure_ascii=False), encoding="utf-8")
            vorhanden.setdefault(heft.name, set()).add(int(datei.stem))
            text = re.sub(r"<[^>]+>", " ", daten["html"]) + " " + legenden.replace("*", "")
            suche[f"{heft.name}|{datei.stem}"] = re.sub(r"\s+", " ", html.unescape(text)).strip()
    (ziel / "suche.json").write_text(json.dumps(suche, ensure_ascii=False), encoding="utf-8")
    return vorhanden
