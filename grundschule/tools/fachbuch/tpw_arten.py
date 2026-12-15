"""Gretler, Tiere und Pflanzen am Wasser (Kürzel tpw): Artporträts und Fotos aus dem E-Book holen.

    python3 tools/fachbuch/tpw_arten.py <buch.pdf> [--bilder]

Aufbau des Buches: Text auf der geraden gedruckten Seite (PDF ungerade), Fotos auf der
ungeraden Seite danach (PDF gerade). PDF-Seite = gedruckte Seite + 1.
Die Nummern 1, 2, 1a … liegen als eigene Textobjekte über den Fotos; die Fotos selbst sind
sauber eingebettet und werden unverändert (ohne Neu-Rendern) als WebP gespeichert.

Ausgabe:
  /tmp/tpw_roh.json  – je Art: Name, Alias, Latein, Lebensraum, Kurzmerkmale, MERKMALE,
                       VORKOMMEN, LEBENSWEISE, WISSENSWERTES, Seiten, Fotos mit Fotograf
  mit --bilder: bilder/sachunterricht/tpw/<gruppe>/<art>[-1a].webp
Kontrollbögen (Foto + Artname) nach /tmp/tpw_kontrolle/.
"""
import json, re, sys, unicodedata
from pathlib import Path
import fitz  # PyMuPDF

ROOT = Path(__file__).resolve().parents[2]
GRUPPEN = [  # gedruckte Seiten (Textseiten) → Gruppe, Ordner
    (56, 63, "Säugetiere", "saeugetiere"), (64, 119, "Vögel", "voegel"),
    (120, 129, "Reptilien und Amphibien", "amphibien"), (130, 151, "Fische", "fische"),
    (152, 241, "Wirbellose", "wirbellose"), (244, 305, "Pflanzen", "pflanzen"),
]
NAME_FIX = {"Berg-Sandglöckchena": "Berg-Sandglöckchen"}  # Druckfehler im Buch
KEYS = ("MERKMALE", "VORKOMMEN", "LEBENSWEISE", "WISSENSWERTES")


def slug(t):
    t = t.lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def zeilen_text(zeilen):
    """Zeilen zu Fließtext: weiches Trennzeichen am Zeilenende → zusammenziehen."""
    out = ""
    for z in zeilen:
        z = z.replace("\t", " ").strip()
        if not z:
            continue
        if not out:
            out = z
        elif out.endswith("\xad"):
            out = out[:-1] + z
        elif out.endswith("-") and not out.endswith(" -"):
            out += (" " + z) if re.match(r"^(und|oder|bis|sowie|bzw\.)\b", z) else z
        else:
            out += " " + z
    out = out.replace("\xad", "")
    out = re.sub(r"[\x00-\x08\x0b-\x1f]", "", out)
    out = re.sub(r"(\d)– (\d)", r"\1–\2", out)
    return re.sub(r"\s+", " ", out).strip()


def textseite(pg, gedr):
    """Arten einer Textseite: Nummer (21 pt), Name fett 9 pt, Latein kursiv, Kurzmerkmale (schmale Schrift), Fließtext."""
    linien = []
    for b in pg.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            spans = [s for s in l["spans"] if s["text"].strip() or s["text"] == "\xad"]
            if not spans:
                continue
            linien.append({"x": l["bbox"][0], "y": l["bbox"][1], "spans": spans,
                           "text": "".join(s["text"] for s in spans), "font": spans[0]["font"], "size": spans[0]["size"]})
    nummern = sorted([l for l in linien if l["size"] > 18 and re.fullmatch(r"\s*\d+\s*", l["text"])], key=lambda l: l["y"])
    arten = []
    for i, n in enumerate(nummern):
        y0, y1 = n["y"] - 12, (nummern[i + 1]["y"] - 12 if i + 1 < len(nummern) else 9999)
        teil = sorted([l for l in linien if y0 <= l["y"] < y1 and l is not n], key=lambda l: (l["y"], l["x"]))
        fett = [l for l in teil if "Bold" in l["font"] and l["size"] > 8.5 and l["text"].strip()]
        name_l = [l for l in fett if "(" in l["text"]]
        if not name_l:
            print("! kein Name", gedr, n["text"]); continue
        vor = [l for l in fett if l["y"] < name_l[0]["y"] and name_l[0]["y"] - l["y"] < 14]
        roh = zeilen_text([l["text"] for l in vor] + [name_l[0]["text"]])
        m = re.match(r"^(.+?)\s*\(([SFM ,]+)\)\s*$", roh)
        if not m:
            print("! Name ohne Kürzel", gedr, roh); continue
        namen = [re.sub(r"(\w)-([a-zäöü])", r"\1\2", NAME_FIX.get(x.strip(), x.strip())) for x in m.group(1).split(",")]
        lr = [x.strip() for x in m.group(2).split(",") if x.strip()]
        latein = " ".join(l["text"].strip() for l in teil if "Italic" in l["font"] and l["y"] < name_l[0]["y"] + 14 and l["x"] < 150)
        kurz, akt = [], None
        for l in teil:
            if "Cn" in l["font"]:
                t = l["text"].replace("\t", " ").strip()
                if t.startswith("›"):
                    akt = [t[1:].strip()]; kurz.append(akt)
                elif akt is not None:
                    akt.append(t)
        kurz = [zeilen_text(k) for k in kurz]
        # Fließtext mit Schlüsselwörtern (Medium-Schrift)
        stuecke, cur, offen = {}, None, ""
        for l in teil:
            if ("Light" not in l["font"] and "Medium" not in l["font"]) or "Cn" in l["font"]:
                continue
            for sp in l["spans"]:
                t = sp["text"]
                if "Medium" in sp["font"]:
                    frag = offen + t.strip().replace("\xad", "").rstrip("-")
                    if frag in KEYS:
                        cur = frag; stuecke[cur] = []; offen = ""; continue
                    if any(k.startswith(frag) for k in KEYS) and frag:
                        offen = frag; continue
                    offen = ""
                if cur and cur in stuecke:
                    stuecke[cur].append(t)
            if cur and cur in stuecke:
                stuecke[cur].append("\n")
        felder = {k: zeilen_text("".join(v).split("\n")) for k, v in stuecke.items()}
        arten.append({"nr": int(n["text"]), "name": namen[0], "alias": namen[1:], "latein": latein,
                      "lebensraum": lr, "kurz": kurz, **{k.lower(): felder.get(k, "") for k in KEYS}})
    return arten


def gruppe_von(gedr):
    for a, b, g, o in GRUPPEN:
        if a <= gedr <= b:
            return g, o
    return None, None


def kopf(pg):
    hs = [s["text"].strip() for b in pg.get_text("dict")["blocks"] for l in b.get("lines", []) for s in l["spans"]
          if "Garamond" in s["font"] and s["size"] > 12 and s["text"].strip() not in ("", "Kolumne")]
    return hs[0] if hs else ""


# ---------- Bildnachweis S. 317 ----------
def bildnachweis(d):
    t = d[317].get_text().replace("\n", " ").replace("\xad", "")
    t = t.split("Mit 572 Farbfotos von:", 1)[1].split("Alle übrigen Fotos", 1)[0]
    refs = {}
    for teil in t.split(";"):
        m = re.match(r"\s*(.+?)\s*\((\d+)\):\s*(.+)", teil.strip())
        if not m:
            continue
        wer, n, liste = m.group(1).strip(), int(m.group(2)), m.group(3)
        for r in re.split(r",\s*", liste):
            r = r.strip().rstrip(".")
            mm = re.match(r"(\d+)\s*(.*)", r)
            if mm:
                seite = int(mm.group(1)); seite += 1 if 57 <= seite <= 306 and seite % 2 == 0 else 0  # Druckfehler: gerade Seite = Textseite
                code = mm.group(2).replace(" ", "").lower().strip(".")
                refs.setdefault(seite, []).append((code, wer))
        refs.setdefault("_soll", {})[wer] = n
    return refs


def positionen(rahmen):
    """Positionskürzel wie im Bildnachweis: Reihe o./m./u. (bei 4 Reihen m.o./m.u.), Spalte l./r.
    Reihen = Bilder, die sich senkrecht überlappen; stehen in einer Spalte zwei Bilder übereinander
    neben einem hohen Bild, bekommen sie zusätzlich .o/.u (z. B. o.r.u)."""
    idx = sorted(range(len(rahmen)), key=lambda i: rahmen[i].y0)
    reihen = []
    for i in idx:
        r = rahmen[i]
        for rh in reihen:
            y0, y1 = min(rahmen[j].y0 for j in rh), max(rahmen[j].y1 for j in rh)
            if min(r.y1, y1) - max(r.y0, y0) > 0.5 * min(r.height, y1 - y0):
                rh.append(i); break
        else:
            reihen.append([i])
    n = len(reihen)
    namen = {1: ["o"], 2: ["o", "u"], 3: ["o", "m", "u"], 4: ["o", "m.o", "m.u", "u"]}.get(n) or (["o"] + [f"m{i}" for i in range(1, n - 1)] + ["u"])
    out = [""] * len(rahmen)
    for zi, rh in enumerate(reihen):
        xs = sorted({round(rahmen[j].x0 / 30) for j in rh})
        for j in rh:
            code = namen[zi]
            if len(xs) == 2:
                code += ".l" if round(rahmen[j].x0 / 30) == xs[0] else ".r"
                spalte = [k for k in rh if round(rahmen[k].x0 / 30) == round(rahmen[j].x0 / 30)]
                if len(spalte) == 2:
                    code += ".o" if rahmen[j].y0 == min(rahmen[k].y0 for k in spalte) else ".u"
            out[j] = code
    return out


def kandidaten(rahmen, seitenbreite):
    """Alle plausiblen Kürzel je Foto: Schema A (überlappende Reihen) und Schema B (Reihen nach Oberkante,
    hohe Bilder heißen nach der Reihe ihrer Oberkante)."""
    a = positionen(rahmen)
    obere = []
    for y in sorted(r.y0 for r in rahmen):
        if not obere or y - obere[-1] > 15:
            obere.append(y)
    n = len(obere)
    namen = {1: ["o"], 2: ["o", "u"], 3: ["o", "m", "u"], 4: ["o", "m.o", "m.u", "u"]}.get(n) or (["o"] + [f"m{i}" for i in range(1, n - 1)] + ["u"])
    out = []
    for r, ca in zip(rahmen, a):
        zi = min(range(n), key=lambda i: abs(obere[i] - r.y0))
        b = namen[zi]
        if r.width < 0.85 * seitenbreite:
            b += ".l" if (r.x0 + r.x1) / 2 < seitenbreite / 2 else ".r"
        c = [ca, b] + ([re.sub(r"\.[ou]$", "", ca)] if ca.count(".") >= 2 else [])
        out.append(c)
    return out


POS = {}
# Kürzel im Bildnachweis, die nicht eindeutig sind (Seite, Kürzel) → Kürzel nach unserem Schema; "?" = unklar
KUERZEL_FIX = {(259, "o"): "o.l", (117, "m.o"): "m.o.r", (105, "u"): "?"}


def main():
    pdf = sys.argv[1]; bilder = "--bilder" in sys.argv
    d = fitz.open(pdf)
    nachweis = bildnachweis(d)
    alle, ids, zaehl, benutzt = [], set(), {}, set()
    kontrolle = Path("/tmp/tpw_kontrolle"); kontrolle.mkdir(exist_ok=True)
    for pi in range(56, 306, 2):
        gedr = pi
        if gedr == 242:  # Kapitelseite Pflanzen
            continue
        tp = d[pi]
        g, ordner = gruppe_von(gedr)
        if not g:
            continue
        arten = textseite(tp, gedr)
        k = kopf(tp)
        fp = d[pi + 1]
        info = [i for i in fp.get_image_info(xrefs=True) if i["xref"]]
        rahmen = [fitz.Rect(i["bbox"]) for i in info]
        codes = kandidaten(rahmen, fp.rect.width)
        POS[gedr + 1] = codes
        etik = [(w[4], fitz.Rect(w[:4])) for w in fp.get_text("words") if re.fullmatch(r"\d{1,2}[a-d]?", w[4])]
        fotos = {}
        wer_von = ["Thomas Gretler"] * len(info)
        for c, w in nachweis.get(gedr + 1, []):
            if c.startswith("(alle"):
                wer_von = [w] * len(info); benutzt.add((gedr + 1, c)); continue
            c2 = KUERZEL_FIX.get((gedr + 1, c), c)
            if c2 == "?":
                for j, code in enumerate(codes):
                    if any(x in code for x in ("u.l", "u.r")):
                        wer_von[j] = f"{w} oder Thomas Gretler"
                benutzt.add((gedr + 1, c)); continue
            treffer = sorted((code.index(c2), -code.count(c2), j) for j, code in enumerate(codes) if c2 in code)
            if not treffer:
                continue
            if len(treffer) > 1 and treffer[0][:2] == treffer[1][:2]:
                print("! Bildnachweis mehrdeutig", gedr + 1, c); continue
            wer_von[treffer[0][2]] = w; benutzt.add((gedr + 1, c))
        for i, r, wer in zip(info, rahmen, wer_von):
            e = [t for t, er in etik if r.intersects(er) and r.contains(er.tl)]
            if len(e) != 1:
                print("! Foto ohne eindeutige Nummer", gedr + 1, e); continue
            fotos.setdefault(int(re.match(r"\d+", e[0]).group()), []).append(
                {"nr": e[0], "xref": i["xref"], "rahmen": [round(v, 1) for v in r], "foto": re.sub(r"\s+", " ", wer)})
        for a in arten:
            a["gruppe"] = g; a["kopf"] = k; a["seiten"] = f"{gedr}–{gedr + 1}"; a["seite"] = gedr
            sid = "tpw-" + slug(a["name"])
            if sid in ids:
                sid += "-" + slug(a["latein"].split()[-1] if a["latein"] else str(gedr))
            ids.add(sid); a["id"] = sid
            fl = sorted(fotos.get(a["nr"], []), key=lambda f: f["nr"])
            if not fl:
                print("! keine Fotos", gedr, a["name"])
            a["fotos"] = []
            for f in fl:
                endung = f["nr"][-1] if f["nr"][-1].isalpha() else ""
                datei = f"sachunterricht/tpw/{ordner}/{sid[4:]}{('-' + endung) if endung else ''}.webp"
                pix = fitz.Pixmap(d, f["xref"])
                if pix.alpha:
                    pix = fitz.Pixmap(pix, 0)
                if pix.colorspace and pix.colorspace.n != 3:
                    pix = fitz.Pixmap(fitz.csRGB, pix)
                zaehl[f["foto"]] = zaehl.get(f["foto"], 0) + 1
                a["fotos"].append({"src": datei, "nr": f["nr"], "foto": f["foto"], "b": pix.width, "h": pix.height,
                                   "rahmen_seitenverh": round((f["rahmen"][2] - f["rahmen"][0]) / (f["rahmen"][3] - f["rahmen"][1]), 3)})
                if bilder:
                    from PIL import Image
                    ziel = ROOT / "bilder" / datei
                    ziel.parent.mkdir(parents=True, exist_ok=True)
                    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
                    img.save(ziel, "WEBP", quality=86, method=6)
            alle.append(a)
    Path("/tmp/tpw_roh.json").write_text(json.dumps(alle, ensure_ascii=False, indent=1), encoding="utf-8")
    print("Arten:", len(alle), "Fotos:", sum(len(a["fotos"]) for a in alle))
    for s_, l in nachweis.items():
        if s_ == "_soll" or not (57 <= s_ <= 306):
            continue
        for c, w in l:
            if (s_, c) not in benutzt:
                print(f"  Bildnachweis nicht zugeordnet: S. {s_} {c} ({w}) – vorhanden: {POS.get(s_)}")


if __name__ == "__main__":
    main()
