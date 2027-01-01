#!/usr/bin/env python3
"""Lesefassung eines PDFs: Bilder verkleinern und als JPEG neu speichern, Text und Vektoren bleiben unverändert.

Nur für PDFs, die zum Nachlesen per „S.“-Link geöffnet werden (literatur/…). NIE für Material, das einzeln gedruckt wird –
Material-Seiten (bilder/material/…) immer vorher aus dem Original erzeugen.

  python3 tools/pdf_lesefassung.py <eingang.pdf> <ausgang.pdf> [--dpi 150] [--qualitaet 70]
"""
import argparse, glob, io, os, subprocess, sys, tempfile
import numpy as np
import pikepdf
from PIL import Image, ImageChops, ImageStat

ap = argparse.ArgumentParser()
ap.add_argument("ein"); ap.add_argument("aus")
ap.add_argument("--dpi", type=int, default=150)
ap.add_argument("--qualitaet", type=int, default=70)
ap.add_argument("--auslassen", default="", help="PDF-Seiten (z. B. 110,234), deren Bilder unverändert bleiben (Farbabweichung)")
ap.add_argument("--masken", action="store_true", help="auch freigestellte Bilder (mit weicher Maske) verkleinern, die Maske selbst bleibt unverändert")
ap.add_argument("--behalten", action="store_true", help="Ausgabe auch bei Abweichungen behalten (nur zum Ansehen)")
a = ap.parse_args()

def bild_lesen(roh, pi):
    """Bild so lesen, wie ein PDF-Betrachter es zeigt.

    CMYK-JPEGs aus Adobe-Programmen (Druckdaten, z. B. Duden) sind umgekehrt gespeichert (255 = keine Farbe). Weder
    pikepdf noch Pillow drehen das zurück – ohne Umkehren wird Weiß zu Schwarz und die Farben gehen verloren."""
    filt = roh.get("/Filter")
    if isinstance(filt, pikepdf.Array) and len(filt) == 1: filt = filt[0]
    umkehren = False
    if filt == pikepdf.Name.DCTDecode:
        im = Image.open(io.BytesIO(roh.read_raw_bytes())); im.load()
        umkehren = im.mode == "CMYK" and "adobe" in im.info
    else:
        im = pi.as_pil_image()
    dec = roh.get("/Decode")
    if dec is not None and len(dec) >= 2 and float(dec[0]) > float(dec[1]): umkehren = not umkehren
    if umkehren:
        if im.mode not in ("CMYK", "RGB", "L"): im = im.convert("RGB")
        im = ImageChops.invert(im)
    return im

# Druckfarben (CMYK) so in Bildschirmfarben umrechnen, wie PDF-Betrachter es tun (Tabelle der 16 Eckfarben wie in
# Poppler). Die einfache Pillow-Umrechnung macht die Bilder zu grell (Blau wird Leuchtblau).
ECKEN = {  # (c, m, y, k) -> RGB
    (0,0,0,0): (1, 1, 1), (0,0,0,1): (.1373, .1216, .1255), (0,0,1,0): (1, .9490, 0), (0,0,1,1): (.1098, .1020, 0),
    (0,1,0,0): (.9255, 0, .5490), (0,1,0,1): (.1412, 0, 0), (0,1,1,0): (.9294, .1098, .1412), (0,1,1,1): (.1333, 0, 0),
    (1,0,0,0): (0, .6784, .9373), (1,0,0,1): (0, .0588, .1412), (1,0,1,0): (0, .6510, .3137), (1,0,1,1): (0, .0745, 0),
    (1,1,0,0): (.1804, .1922, .5725), (1,1,0,1): (0, 0, .0078), (1,1,1,0): (.2118, .2119, .2235), (1,1,1,1): (0, 0, 0)}

def cmyk_zu_rgb(im):
    f = np.asarray(im, dtype=np.float32) / 255.0
    kan = [f[..., i] for i in range(4)]
    rgb = np.zeros(f.shape[:2] + (3,), dtype=np.float32)
    for ecke, farbe in ECKEN.items():
        x = np.ones(f.shape[:2], dtype=np.float32)
        for wert, an in zip(kan, ecke): x = x * (wert if an else 1 - wert)
        for i in range(3):
            if farbe[i]: rgb[..., i] += x * farbe[i]
    return Image.fromarray((np.clip(rgb, 0, 1) * 255 + .5).astype(np.uint8), "RGB")

def pruefen(ein, aus, seiten):
    """Vorher/Nachher jeder Seite vergleichen; bricht ab, wenn eine Seite sichtbar anders aussieht."""
    schlecht = []
    with tempfile.TemporaryDirectory() as t:
        for name, datei in (("a", ein), ("b", aus)):
            subprocess.run(["pdftoppm", "-r", "12", "-png", datei, f"{t}/{name}"], check=True, stderr=subprocess.DEVNULL)
        for fa in sorted(glob.glob(f"{t}/a-*.png")):
            fb = fa.replace("/a-", "/b-")
            d = ImageStat.Stat(ImageChops.difference(Image.open(fa).convert("RGB"), Image.open(fb).convert("RGB"))).mean
            if max(d) > 12: schlecht.append((int(os.path.basename(fa)[2:-4]), round(max(d))))
    return schlecht

pdf = pikepdf.open(a.ein)
gesehen, neu, alt = set(), 0, 0
auslassen = {int(x) for x in a.auslassen.split(",") if x.strip()}
for nr, seite in enumerate(pdf.pages, 1):  # Bilder ausgelassener Seiten zuerst als „gesehen“ markieren
    if nr in auslassen:
        for roh in seite.images.values(): gesehen.add(roh.objgen)
for seite in pdf.pages:
    breite_pt = float(seite.mediabox[2]) - float(seite.mediabox[0])
    for name, roh in seite.images.items():
        if roh.objgen in gesehen: continue
        gesehen.add(roh.objgen)
        try:
            pi = pikepdf.PdfImage(roh)
            maske = roh.get("/SMask")
            if maske is not None and not (a.masken and maske.get("/Matte") is None): continue
            if roh.get("/Mask") is not None or pi.bits_per_component == 1: continue
            im = bild_lesen(roh, pi)
        except Exception:
            continue
        # Zielbreite: Bild höchstens so groß wie die ganze Seitenbreite bei der gewünschten Auflösung
        max_px = int(breite_pt / 72 * a.dpi)
        if im.mode == "CMYK": im = cmyk_zu_rgb(im)
        elif im.mode not in ("RGB", "L"): im = im.convert("RGB")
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
for o in pdf.objects:  # Bearbeitungsangaben je Bild und Seite (XMP) braucht zum Lesen niemand
    if isinstance(o, (pikepdf.Dictionary, pikepdf.Stream)) and "/Metadata" in o and o.objgen != pdf.Root.objgen: del o["/Metadata"]
pdf.remove_unreferenced_resources()
pdf.save(a.aus, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)
print(f"Bilder: {alt/1e6:.1f} MB → {neu/1e6:.1f} MB", file=sys.stderr)
schlecht = pruefen(a.ein, a.aus, len(pdf.pages))
if schlecht:
    if not a.behalten: os.remove(a.aus)
    sys.exit(f"ABBRUCH: {len(schlecht)} Seiten sehen nach dem Verkleinern anders aus (PDF-Seite, Abweichung): {schlecht[:15]}")
print("Prüfung: alle Seiten sehen aus wie im Original", file=sys.stderr)
