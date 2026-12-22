"""Grundlagen im Bereich Didaktik: inhalte/didaktik/<Schlüssel>.md → daten/didaktik.json (Aufruf aus tools/build.py).

Je Datei ein Schlüssel wie in ZS_DIDAKTIK (js/app.js). Kopf (--- kurz / von ---) nur für Kacheln ohne Heftbeiträge.
Karten: „## Titel [[Beleg]] {#id}“, darunter „von:“ und „offen: ja“, dann Text wie in den Themen.
Methodenliste: „### Gruppe“ und darunter „#### Name [[Beleg]]“ mit kurzem Text.
"""
import json, re

REF = re.compile(r"((?:\s*\[\[[^\]]+\]\])+)\s*$")


def main(root, md, inline, frontmatter, aktuell, fehler):
    aus = {}
    for pfad in sorted((root / "inhalte" / "didaktik").glob("*.md")):
        src = pfad.read_text(encoding="utf-8")
        kopf, rumpf = frontmatter(src, pfad) if src.startswith("---\n") else ({}, src)
        aktuell.clear(); aktuell.update({"id": "didaktik:" + pfad.stem, "fach": "", "titel": pfad.stem})

        def titel_beleg(t):
            m = REF.search(t)
            return (t[:m.start()].strip(), inline(m.group(1).strip())) if m else (t.strip(), "")

        karten = []
        for block in re.split(r"^## ", rumpf, flags=re.M)[1:]:
            erste, _, rest = block.partition("\n")
            m = re.match(r"^(.*?)\s*\{#([a-z0-9-]+)\}\s*$", erste)
            if not m:
                fehler.append(f"{pfad.name}: Überschrift ohne {{#id}}: {erste}"); continue
            titel, beleg = titel_beleg(m.group(1))
            karte = {"id": m.group(2), "titel": titel, "von": kopf.get("von", "")}
            zeilen = rest.strip("\n").split("\n")
            while zeilen and (z := re.match(r"^(von|offen):\s*(.*)$", zeilen[0])):
                karte[z.group(1)] = z.group(2).strip(); zeilen.pop(0)
            text = "\n".join(zeilen).strip()
            if re.search(r"(?m)^#### ", text):
                karte["gruppen"] = []
                for gblock in re.split(r"^### ", text, flags=re.M)[1:]:
                    gname, _, grest = gblock.partition("\n")
                    eintraege = []
                    for eblock in re.split(r"^#### ", grest, flags=re.M)[1:]:
                        ename, _, erest = eblock.partition("\n")
                        name, ref = titel_beleg(ename)
                        eintraege.append({"name": name, "beleg": ref, "html": md(erest.strip())[0]})
                    karte["gruppen"].append({"name": gname.strip(), "eintraege": eintraege})
                karte["html"] = ""
            else:
                karte["html"] = md(text)[0]
            if beleg and 'class="quelle' not in karte["html"]:   # sonst stehen die Seiten schon oben
                karte["html"] = f'<div class="quellen-oben">{beleg}</div>' + karte["html"]
            karten.append(karte)
        aus[pfad.stem] = {"kurz": kopf.get("kurz", ""), "von": kopf.get("von", ""), "karten": karten}
    aktuell.clear()
    (root / "daten" / "didaktik.json").write_text(json.dumps(aus, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print("Didaktik-Grundlagen:", len(aus), "Schlüssel,", sum(len(v["karten"]) for v in aus.values()), "Karten")
