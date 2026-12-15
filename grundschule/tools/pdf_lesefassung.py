#!/usr/bin/env python3
"""Lesefassung eines PDFs: Bilder verkleinern und als JPEG neu speichern, Text und Vektoren bleiben unverändert.

Nur für PDFs, die zum Nachlesen per „S.“-Link geöffnet werden (literatur/…). NIE für Material, das einzeln gedruckt wird –
Material-Seiten (bilder/material/…) immer vorher aus dem Original erzeugen.

  python3 tools/pdf_lesefassung.py <eingang.pdf> <ausgang.pdf> [--dpi 150] [--qualitaet 70]
"""
import argparse, io, sys
import pikepdf
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument("ein"); ap.add_argument("aus")
ap.add_argument("--dpi", type=int, default=150)
ap.add_argument("--qualitaet", type=int, default=70)
a = ap.parse_args()

pdf = pikepdf.open(a.ein)
gesehen, neu, alt = set(), 0, 0
for seite in pdf.pages:
    breite_pt = float(seite.mediabox[2]) - float(seite.mediabox[0])
    for name, roh in seite.images.items():
        if roh.objgen in gesehen: continue
        gesehen.add(roh.objgen)
        try:
            pi = pikepdf.PdfImage(roh)
            if roh.get("/SMask") is not None or roh.get("/Mask") is not None or pi.bits_per_component == 1: continue
            im = pi.as_pil_image()
        except Exception:
            continue
        # Zielbreite: Bild höchstens so groß wie die ganze Seitenbreite bei der gewünschten Auflösung
        max_px = int(breite_pt / 72 * a.dpi)
        if im.mode not in ("RGB", "L"): im = im.convert("RGB")
        if im.width > max_px:
            im = im.resize((max_px, round(im.height * max_px / im.width)), Image.LANCZOS)
        buf = io.BytesIO(); im.save(buf, "JPEG", quality=a.qualitaet, optimize=True)
        vorher = len(roh.read_raw_bytes())
        if buf.tell() >= vorher: continue
        roh.write(buf.getvalue(), filter=pikepdf.Name.DCTDecode)
        roh.ColorSpace = pikepdf.Name.DeviceGray if im.mode == "L" else pikepdf.Name.DeviceRGB
        roh.BitsPerComponent = 8; roh.Width = im.width; roh.Height = im.height
        for k in ("/DecodeParms", "/Decode"):
            if k in roh: del roh[k]
        alt += vorher; neu += buf.tell()
pdf.save(a.aus, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)
print(f"Bilder: {alt/1e6:.1f} MB → {neu/1e6:.1f} MB", file=sys.stderr)
