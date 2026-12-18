#!/usr/bin/env python3
"""Seiten einer Lesefassung reparieren, die beim Verkleinern komplett zu einem unscharfen Bild (96 dpi) wurden.

Solche Seiten bestehen nur aus einem Seitenbild plus unsichtbarem Text (Erkennungszeichen: /fzImg0 und „3 Tr“).
Jede betroffene Seite wird aus dem Original neu gebaut:
  - Hintergrund (Bilder, Grafiken) ohne Text als JPEG gerendert (Ghostscript -dFILTERTEXT, mind. 150 dpi)
  - darüber der echte Text als Vektor (Ghostscript -dFILTERIMAGE -dFILTERVECTOR) → gestochen scharf, such- und markierbar
Alle anderen Seiten der Lesefassung bleiben unverändert. Seitenzahl und Reihenfolge ändern sich nicht.

  python3 tools/pdf_seiten_reparieren.py <lesefassung.pdf> <original.pdf> <ausgang.pdf> [--versatz N] [--dpi 150]

--versatz: Original-Seite = Lesefassungs-Seite + N (falls das Original z. B. ein Deckblatt mehr hat).
"""
import argparse, os, re, subprocess, sys, tempfile
import pymupdf as fitz

ap = argparse.ArgumentParser()
ap.add_argument("lese"); ap.add_argument("orig"); ap.add_argument("aus")
ap.add_argument("--versatz", type=int, default=0)
ap.add_argument("--dpi", type=int, default=150)
ap.add_argument("--qualitaet", type=int, default=78)
ap.add_argument("--seiten", default="", help="nur diese Seiten (1-basiert, Komma)")
a = ap.parse_args()


def gerastert(doc):
    out = []
    for i, p in enumerate(doc):
        try:
            c = b"".join(doc.xref_stream(x) or b"" for x in p.get_contents())
        except Exception:
            continue
        if b"/fzImg0 Do" in c[:300] and b" 3 Tr" in c:
            out.append(i)
    return out


def woerter(t):
    return set(w for w in re.findall(r"\w{4,}", t.lower()))


def aehnlich(a, b):
    a, b = woerter(a), woerter(b)
    if not a and not b: return 1.0
    return len(a & b) / max(1, len(a | b))


lese = fitz.open(a.lese)
orig = fitz.open(a.orig)
ziel = [int(x) - 1 for x in a.seiten.split(",") if x.strip()] or gerastert(lese)
if not ziel:
    print("keine gerasterten Seiten"); sys.exit(0)

tmp = tempfile.mkdtemp()
neu = fitz.open()
ersetzt, warnungen = [], []
for i in ziel:
    j = i + a.versatz
    if not (0 <= j < len(orig)):
        warnungen.append(f"S. {i+1}: keine Original-Seite"); continue
    lt = lese[i].get_text()
    s = aehnlich(lt, orig[j].get_text())
    if s < 0.5 and len(woerter(lt)) > 5:  # Versatz suchen (Original hat z. B. Beilagen mehr)
        best = max(range(-6, 7), key=lambda v: aehnlich(lt, orig[j+v].get_text()) if 0 <= j+v < len(orig) else -1)
        if 0 <= j+best < len(orig) and aehnlich(lt, orig[j+best].get_text()) >= 0.5:
            j += best; s = aehnlich(lt, orig[j].get_text())
    if s < 0.5 and len(woerter(lt)) > 5:
        warnungen.append(f"S. {i+1}: Text passt nicht zum Original (Ähnlichkeit {s:.2f}) – übersprungen"); continue
    einzel = os.path.join(tmp, f"o{i}.pdf")
    d = fitz.open(); d.insert_pdf(orig, from_page=j, to_page=j); d.save(einzel); d.close()
    lp = lese[i]
    breite_in = lp.rect.width / 72
    dpi = max(a.dpi, int(1100 / breite_in))  # kleine Formate (A5) etwas feiner
    bg = os.path.join(tmp, f"bg{i}.jpg"); tx = os.path.join(tmp, f"tx{i}.pdf")
    subprocess.run(["gs", "-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-sDEVICE=jpeg", f"-dJPEGQ={a.qualitaet}",
                    f"-r{dpi}", "-dFILTERTEXT", "-dTextAlphaBits=4", "-dGraphicsAlphaBits=4", "-dUseCropBox",
                    f"-sOutputFile={bg}", einzel], check=True, capture_output=True)
    subprocess.run(["gs", "-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-sDEVICE=pdfwrite", "-dFILTERIMAGE",
                    "-dFILTERVECTOR", "-dUseCropBox", "-dCompressFonts=true", "-dSubsetFonts=true",
                    f"-sOutputFile={tx}", einzel], check=True, capture_output=True)
    # Gegenprobe: Ghostscript zeigt manche Bilder (z. B. indizierte JPX) anders als übliche Betrachter.
    # Dann den Hintergrund mit MuPDF rendern (Text vorher per Schwärzung entfernt) und das Bild nehmen,
    # das näher an Poppler (pdftoppm, wie Browser-Betrachter) liegt.
    import numpy as np
    from PIL import Image
    ref = os.path.join(tmp, f"ref{i}")
    subprocess.run(["pdftoppm", "-r", "30", "-gray", "-png", "-singlefile", einzel, ref], check=True, capture_output=True)
    R = np.asarray(Image.open(ref + ".png").convert("L"), dtype=np.int16)
    def abst(datei):
        B = np.asarray(Image.open(datei).convert("L").resize((R.shape[1], R.shape[0])), dtype=np.int16)
        return np.abs(R - B).mean()
    d_gs = abst(bg)
    if d_gs > 4:
        m = fitz.open(einzel); mp = m[0]
        mp.add_redact_annot(mp.rect)
        mp.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=fitz.PDF_REDACT_LINE_ART_NONE, text=fitz.PDF_REDACT_TEXT_REMOVE)
        bg2 = os.path.join(tmp, f"bgm{i}.jpg")
        mp.get_pixmap(dpi=dpi).pil_save(bg2, quality=a.qualitaet)
        if abst(bg2) < d_gs: bg = bg2
    np_ = neu.new_page(width=lp.rect.width, height=lp.rect.height)
    np_.insert_image(np_.rect, filename=bg)
    t = fitz.open(tx)
    if len(t) and t[0].get_text().strip():
        np_.show_pdf_page(np_.rect, t, 0, keep_proportion=False)
    t.close()
    # Sichtprüfung: neue Seite muss aussehen wie die bisherige (nur schärfer)
    import numpy as np
    def grau(pg):
        pm = pg.get_pixmap(dpi=24, colorspace=fitz.csGRAY)
        return np.frombuffer(pm.samples, dtype=np.uint8).reshape(pm.h, pm.w).astype(np.int16)
    x, y = grau(lp), grau(np_)
    if x.shape == y.shape:
        dd = np.abs(x - y).mean()
        if dd > 6: warnungen.append(f"S. {i+1}: sieht anders aus als bisher (Abweichung {dd:.1f}) – bitte ansehen")
    ersetzt.append((i, len(neu) - 1))

# Lesefassung Seite für Seite neu zusammensetzen
aus = fitz.open()
zuordnung = dict(ersetzt)
for i in range(len(lese)):
    if i in zuordnung:
        aus.insert_pdf(neu, from_page=zuordnung[i], to_page=zuordnung[i])
    else:
        aus.insert_pdf(lese, from_page=i, to_page=i)
aus.set_toc(lese.get_toc(simple=False)) if lese.get_toc() else None
aus.save(a.aus, garbage=4, deflate=True, deflate_fonts=True)
vor, nach = os.path.getsize(a.lese), os.path.getsize(a.aus)
print(f"{os.path.basename(a.lese)}: {len(ersetzt)} Seiten neu ({', '.join(str(i+1) for i, _ in ersetzt)}) "
      f"{vor//1024} KB → {nach//1024} KB")
for w in warnungen: print("  !", w)
