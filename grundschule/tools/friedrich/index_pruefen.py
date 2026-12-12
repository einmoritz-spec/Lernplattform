"""Findet Beitragsanfänge im PDF (große Titel) und vergleicht sie mit dem Heft-Index.
   python3 tools/friedrich/index_pruefen.py <heft-id> <pdf> [--schreiben]"""
import re, sys, pathlib, warnings
warnings.filterwarnings("ignore")
import pymupdf
BASIS = pathlib.Path(__file__).resolve().parents[2]
ART = {"UNTERRICHTSIDEE": "Unterrichtsidee", "UNTERRICHTSIDEEN": "Unterrichtsidee", "GRUNDLAGEN": "Grundlagen",
       "MAGAZIN": "Magazin", "THEMA": "Grundlagen", "PRAXIS": "Unterrichtsidee"}

def titel_seiten(pdf):
    d = pymupdf.open(pdf); out = []
    for pi, p in enumerate(d):
        if pi < 3:
            continue
        zs = []
        kopf = ""
        for b in p.get_text("dict")["blocks"]:
            if b["type"]:
                continue
            for l in b["lines"]:
                t = "".join(s["text"] for s in l["spans"]).replace("­", "").strip()
                sz = max(s["size"] for s in l["spans"])
                if l["bbox"][1] < 40 and not kopf and re.match(r"^[A-ZÄÖÜ]{4,}", t):
                    kopf = re.match(r"^[A-ZÄÖÜ]+", t).group(0)
                if sz >= 34 and t and l["bbox"][1] < 330:
                    zs.append((l["bbox"][1], t))
        if zs:
            zs.sort()
            titel = re.sub(r"\s+", " ", " ".join(t for _, t in zs).replace("Musterexemplar", "")).strip()
            if not titel or re.search(r"Deutsch-FIT|Alle Fächer|kostenlosen|Gemeinsam|Friedrich\+|BASIS-MATH|Bücher, Spiele|Autor", titel):
                continue                      # Werbung, Impressum, Wasserzeichen
            out.append({"seite": pi, "titel": titel, "kopf": kopf})
    return out

def main():
    hid, pdf = sys.argv[1], sys.argv[2]
    t = (BASIS / "zeitschriften" / f"{hid}.md").read_text(encoding="utf-8")
    vorh = [int(m.group(1)) for m in re.finditer(r"^## .+?\| (\d+) \|", t, re.M)]
    neu = [x for x in titel_seiten(pdf) if not any(abs(x["seite"] - v) <= 1 for v in vorh)]
    for x in neu:
        print(f'{hid}: fehlt S.{x["seite"]} „{x["titel"]}“ ({x["kopf"]})')
    if "--schreiben" in sys.argv and neu:
        zus = ""
        for x in neu:
            art = ART.get(x["kopf"], "Unterrichtsidee")
            zus += f'\n## {x["titel"]} | {x["seite"]} | {art}\nthemen: \n'
        pathlib.Path(BASIS / "zeitschriften" / f"{hid}.md").write_text(t.rstrip() + "\n" + zus, encoding="utf-8")
main()
