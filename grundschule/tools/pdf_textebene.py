#!/usr/bin/env python3
"""Eingescannte PDFs lesbar machen: quer liegende Seiten aufrichten und eine unsichtbare Textebene (Texterkennung) darüberlegen,
damit im Leser Suche, Markieren und die Hervorhebung über „S.“-Links gehen. Das Seitenbild bleibt unverändert.

  python3 tools/pdf_textebene.py <eingang.pdf> <ausgang.pdf> [--original <scan.pdf>] [--nur-drehen]
Braucht tesseract mit deutscher Sprache. Seiten, die schon Text haben, werden nur gedreht. Große Scans vorher mit pdf_lesefassung.py verkleinern
und den ursprünglichen Scan mit --original angeben: Die Texterkennung liest dann die bessere Fassung.
"""
import argparse, os, re, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import pikepdf

ap = argparse.ArgumentParser(); ap.add_argument("ein"); ap.add_argument("aus"); ap.add_argument("--nur-drehen", action="store_true"); ap.add_argument("--original")
a = ap.parse_args()
UMG = {**os.environ, "OMP_THREAD_LIMIT": "1"}


def bild(pdf, n, ziel):
    subprocess.run(["pdftoppm", "-r", "200", "-gray", "-f", str(n), "-l", str(n), "-png", "-singlefile", str(pdf), str(ziel)], check=True, stderr=subprocess.DEVNULL)
    return str(ziel) + ".png"


def lage(png):
    """nötige Drehung im Uhrzeigersinn; None, wenn die Erkennung unsicher ist"""
    r = subprocess.run(["tesseract", png, "-", "--psm", "0"], capture_output=True, text=True, env=UMG).stdout
    dreh, sicher = re.search(r"Rotate: (\d+)", r), re.search(r"Orientation confidence: ([\d.]+)", r)
    return int(dreh[1]) if dreh and sicher and float(sicher[1]) > 3 else None


with tempfile.TemporaryDirectory() as t, ThreadPoolExecutor(2) as pool:
    t = Path(t); pdf = pikepdf.open(a.ein); n = len(pdf.pages)
    dreh = list(pool.map(lambda i: lage(bild(a.ein, i, t / f"l{i}")), range(1, n + 1)))
    # unsichere Seiten (Abbildungen, wenig Text) liegen wie die übrigen, wenn die sich einig sind
    sicher = [d for d in dreh if d is not None]; meist = max(set(sicher), key=sicher.count) if sicher else 0
    dreh = [d if d is not None else meist if sicher.count(meist) >= .7 * len(sicher) else 0 for d in dreh]
    def drehen(p, ziel):
        for s, d in zip(p.pages, dreh):
            if d: s.rotate(d, relative=True)
        p.save(ziel)
    drehen(pdf, t / "gerade.pdf"); lese = t / "gerade.pdf"
    if a.original:
        with pikepdf.open(a.original) as o: drehen(o, t / "original.pdf")
        lese = t / "original.pdf"
    if not a.nur_drehen:
        def text(i):
            if len(subprocess.run(["pdftotext", "-f", str(i), "-l", str(i), str(t / "gerade.pdf"), "-"], capture_output=True, text=True).stdout.strip()) > 150: return None
            png = bild(lese, i, t / f"s{i}")
            subprocess.run(["tesseract", png, str(t / f"s{i}"), "-l", "deu", "--psm", "1", "--dpi", "200", "-c", "textonly_pdf=1", "pdf"], check=True, capture_output=True, env=UMG)
            return t / f"s{i}.pdf"
        for i, p in enumerate(list(pool.map(text, range(1, n + 1)))):
            if p:
                with pikepdf.open(p) as e: pdf.pages[i].add_overlay(e.pages[0])
    pdf.remove_unreferenced_resources()
    # Drehung fest in die Seite übernehmen: Der Leser rechnet Markierungen ohne Seitendrehung
    pdf.save(t / "fertig.pdf")
    subprocess.run(["qpdf", "--flatten-rotation", "--object-streams=generate", str(t / "fertig.pdf"), a.aus], check=True)
print(Path(a.aus).name, n, "Seiten, gedreht:", {i + 1: d for i, d in enumerate(dreh) if d} or "–", f"{os.path.getsize(a.aus) / 1e6:.1f} MB")
