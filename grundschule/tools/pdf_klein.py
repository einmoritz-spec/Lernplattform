#!/usr/bin/env python3
"""Kleinste brauchbare Lesefassung eines PDFs (Lehrpläne u. Ä., die per „S.“-Link geöffnet werden).

Probiert mehrere Wege und nimmt die kleinste Datei, die Seite für Seite wie das Original aussieht und denselben Text
enthält (Suche und Kopieren im PDF-Betrachter funktionieren weiter):
  0. verlustfrei aufräumen: doppelte Bilder einmal speichern, XMP-Metadaten an Seiten/Bildern entfernen
  1. tools/pdf_lesefassung.py (nur Bilder verkleinert)
  2. Ghostscript /ebook (Schriften als Teilmengen, Bilder 150 dpi) auf das Ergebnis von 1
  3. qpdf mit Objektströmen auf das Ergebnis von 1 bzw. 2

  python3 tools/pdf_klein.py <original.pdf> <ausgang.pdf>

Seitenzahl und Seitenreihenfolge bleiben gleich, die „S.“-Angaben gelten also weiter."""
import os, re, shutil, subprocess, sys, tempfile
import numpy as np
from PIL import Image

ein, aus = sys.argv[1], sys.argv[2]
tmp = tempfile.mkdtemp()
HIER = os.path.dirname(os.path.abspath(__file__))


def seiten(pdf):
    return int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout).group(1))


def bilder(pdf, ziel):
    os.makedirs(ziel, exist_ok=True)
    subprocess.run(["pdftoppm", "-r", "72", "-gray", "-png", pdf, f"{ziel}/s"], check=True)
    return sorted(os.listdir(ziel))


def woerter(pdf):
    t = subprocess.run(["pdftotext", pdf, "-"], capture_output=True, text=True).stdout
    return re.findall(r"\w+", t.lower())


ref_dir = os.path.join(tmp, "ref"); ref = bilder(ein, ref_dir); ref_w = woerter(ein); n = seiten(ein)


def gleich(pdf):
    if seiten(pdf) != n: return False, "andere Seitenzahl"
    d = os.path.join(tmp, "v" + os.path.basename(pdf)); bb = bilder(pdf, d)
    schlecht = 0
    for a, b in zip(ref, bb):
        x = np.asarray(Image.open(os.path.join(ref_dir, a)), dtype=np.int16)
        y = np.asarray(Image.open(os.path.join(d, b)), dtype=np.int16)
        if x.shape != y.shape: return False, "andere Seitengröße"
        diff = np.abs(x - y)
        # leichte Kontrastunterschiede in Fotos sind in Ordnung, deutliche Abweichungen (Text, Linien) nicht
        p = np.percentile(diff, 99.8)
        if p > 90 or (diff.mean() > 1.5 and p > 40) or diff.mean() > 4: schlecht += 1
    if schlecht: return False, f"{schlecht} Seiten sehen anders aus"
    w = woerter(pdf)
    if w != ref_w:
        gemeinsam = sum(1 for a, b in zip(w, ref_w) if a == b) / max(len(ref_w), 1)
        if gemeinsam < .995: return False, "Text weicht ab"
    return True, ""


def aufraeumen(quelle, ziel):
    """Verlustfrei: gleiche Bilder nur einmal speichern, XMP-Metadaten an Seiten und Bildern entfernen."""
    import hashlib, pikepdf
    pdf = pikepdf.open(quelle); erste = {}
    for seite in pdf.pages:
        if "/Metadata" in seite.obj: del seite.obj["/Metadata"]
        def durch(res):
            xo = res.get("/XObject") if res is not None else None
            if xo is None: return
            for k in list(xo.keys()):
                o = xo[k]
                if o.get("/Subtype") == "/Form": durch(o.get("/Resources")); continue
                if o.get("/Subtype") != "/Image": continue
                if "/Metadata" in o: del o["/Metadata"]
                h = hashlib.sha1(o.read_raw_bytes() + repr(sorted((str(a), str(v)) for a, v in o.items() if a != "/Length")).encode()).hexdigest()
                if h in erste: xo[k] = erste[h]
                else: erste[h] = o
        durch(seite.obj.get("/Resources"))
    pdf.remove_unreferenced_resources()
    pdf.save(ziel, object_stream_mode=pikepdf.ObjectStreamMode.generate, compress_streams=True, recompress_flate=True)


kandidaten = [ein]
s0 = os.path.join(tmp, "0.pdf")
try:
    aufraeumen(ein, s0)
except Exception as e:
    print("  Aufräumen übersprungen:", e); s0 = ein
s1 = os.path.join(tmp, "1.pdf")
r = subprocess.run([sys.executable, os.path.join(HIER, "pdf_lesefassung.py"), s0, s1], capture_output=True, text=True)
if r.returncode != 0 and "ABBRUCH" in r.stdout + r.stderr:
    # Seiten, deren Bilder nach dem Verkleinern anders aussehen, behalten ihre Originalbilder
    aus_s = re.findall(r"\((\d+), \d+\)", (r.stdout + r.stderr).split("ABBRUCH", 1)[1])
    r = subprocess.run([sys.executable, os.path.join(HIER, "pdf_lesefassung.py"), s0, s1, "--auslassen", ",".join(aus_s)], capture_output=True, text=True)
    if r.returncode == 0: print(f"  Bilder auf {len(aus_s)} Seiten unverändert (Farbabweichung)")
basis = s1 if r.returncode == 0 and os.path.exists(s1) else s0
if s0 != ein: kandidaten.append(s0)
if basis == s1: kandidaten.append(s1)
s2 = os.path.join(tmp, "2.pdf")
subprocess.run(["gs", "-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-sDEVICE=pdfwrite", "-dCompatibilityLevel=1.5",
                "-dPDFSETTINGS=/ebook", "-dDetectDuplicateImages=true", "-dCompressFonts=true", "-dSubsetFonts=true",
                f"-sOutputFile={s2}", basis], capture_output=True)
for q, quelle in (("3.pdf", basis), ("4.pdf", s2)):
    if os.path.exists(quelle):
        subprocess.run(["qpdf", "--object-streams=generate", "--compress-streams=y", "--recompress-flate",
                        "--compression-level=9", quelle, os.path.join(tmp, q)], capture_output=True)
for k in ("2.pdf", "3.pdf", "4.pdf"):
    if os.path.exists(os.path.join(tmp, k)): kandidaten.append(os.path.join(tmp, k))

beste = ein
for k in sorted(set(kandidaten), key=os.path.getsize):
    if k == ein: break
    ok, warum = gleich(k)
    name = {"0.pdf": "Aufgeräumt", "1.pdf": "Bilder", "2.pdf": "Ghostscript", "3.pdf": "qpdf", "4.pdf": "Ghostscript+qpdf"}[os.path.basename(k)]
    if ok: beste = k; break
    print(f"  {name} ({os.path.getsize(k) // 1024} KB): verworfen ({warum})")
shutil.copy(beste, aus)
print(f"{os.path.basename(ein)}: {os.path.getsize(ein) // 1024} KB → {os.path.getsize(aus) // 1024} KB "
      f"({'unverändert' if beste == ein else os.path.basename(beste)})")
shutil.rmtree(tmp, ignore_errors=True)
