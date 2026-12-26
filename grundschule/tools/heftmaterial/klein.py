"""Material-Dateien verkleinern, ohne beim Druck sichtbar zu verlieren.

  PDF    Bilder (auch verlustfrei gespeicherte Fotos) über 330 dpi auf 300 dpi und als RGB-JPEG, Druckerei-Farbprofile, Metadaten und ungenutzte Schriftzeichen weg,
         Druckrand (Schnittmarken) ausgeblendet. Danach wird jede Seite mit dem Original verglichen; weicht sie ab, gilt die
         vorsichtigere Stufe (ohne Bilder anzufassen) und zuletzt das Original.
  Ton    AAC 96 kBit/s (nur, wenn es kleiner wird) · Video H.264, höchstens 540 Zeilen · ZIP mit Bildern: PNG höchstens 1200 px
"""
import io, re, subprocess, zipfile
from pathlib import Path
import pymupdf as fz
from PIL import Image, ImageChops, ImageStat

fz.TOOLS.mupdf_display_errors(False)
EINFACH = re.compile(r"^(/Device(CMYK|RGB)|\[\s*/ICCBased \d+ 0 R\s*\])$")


def farbraum(d, x):
    art, wert = d.xref_get_key(x, "ColorSpace")
    if art == "xref": wert = d.xref_object(int(wert.split()[0]), compressed=True)
    return wert.strip()


def bilder(d, ab=330, auf=300, guete=82):
    """Bilder über „ab“ dpi auf „auf“ dpi, als JPEG mit der Güte „guete“"""
    dpi = {}
    for p in d:
        for i in p.get_image_info(xrefs=True):
            b = fz.Rect(i["bbox"])
            if i["xref"] and b.width > 1 and b.height > 1:
                dpi[i["xref"]] = min(dpi.get(i["xref"], 9e9), max(i["width"] / b.width, i["height"] / b.height) * 72)
    for x, q in dpi.items():
        k = lambda n: d.xref_get_key(x, n)
        roh = len(d.xref_stream_raw(x))
        jpeg, foto = k("Filter")[1] in ("/DCTDecode", "[/DCTDecode]"), k("Filter")[1] in ("/FlateDecode", "[/FlateDecode]") and k("BitsPerComponent")[1] == "8" and roh > 500000   # Fotos ohne Verlust gespeichert: bis 14 MB je Bild
        if not (jpeg or foto) or k("Decode")[0] != "null" or k("Mask")[0] != "null": continue
        if not EINFACH.match(farbraum(d, x)): continue          # Sonderfarben, Farbtabellen: nicht anfassen
        sm = k("SMask")
        if sm[0] == "xref" and d.xref_get_key(int(sm[1].split()[0]), "Matte")[0] != "null": continue
        if roh < 60000: continue
        pm = fz.Pixmap(d, x)
        if pm.alpha: pm = fz.Pixmap(pm, 0)
        if pm.n < 3: continue
        pm = fz.Pixmap(fz.csRGB, pm); m = Image.frombytes("RGB", (pm.width, pm.height), pm.samples)
        if q > ab: m = m.resize((max(1, round(m.width * auf / q)), max(1, round(m.height * auf / q))), Image.LANCZOS)
        b = io.BytesIO(); m.save(b, "JPEG", quality=guete, subsampling=0 if guete > 90 else -1, optimize=True); b = b.getvalue()
        if len(b) > roh * .9: continue
        d.update_stream(x, b, new=False, compress=False)
        for n, w in (("Filter", "/DCTDecode"), ("DecodeParms", "null"), ("ColorSpace", "/DeviceRGB"), ("BitsPerComponent", "8"), ("Width", str(m.width)), ("Height", str(m.height)), ("Intent", "null")):
            d.xref_set_key(x, n, w)


def profile(d):
    """Große CMYK-Profile (je 1,5 MB) durch die einfache Gerätefarbe ersetzen"""
    gross = set()
    for x in range(1, d.xref_length()):
        if d.xref_get_key(x, "PieceInfo")[0] != "null": d.xref_set_key(x, "PieceInfo", "null")
        if d.xref_is_stream(x) and d.xref_get_key(x, "N") == ("int", "4") and d.xref_get_key(x, "FunctionType")[0] == "null" and len(d.xref_stream_raw(x)) > 50000: gross.add(x)
    if gross:
        muster = re.compile(r"\[\s*/ICCBased (" + "|".join(map(str, gross)) + r") 0 R\s*\]")
        for x in range(1, d.xref_length()):
            o = d.xref_object(x, compressed=True)
            if "/ICCBased" in o and muster.search(o): d.update_object(x, muster.sub("/DeviceCMYK", o))
    d.xref_set_key(d.pdf_catalog(), "OutputIntents", "null"); d.del_xml_metadata()


def abweichung(a, b):
    w = 0
    for i in range(len(a)):
        s = [Image.frombytes("RGB", (m.width, m.height), m.samples) for m in (x[i].get_pixmap(dpi=60) for x in (a, b))]
        if s[0].size != s[1].size: return 99
        w = max(w, ImageStat.Stat(ImageChops.difference(*s).convert("L").point(lambda v: 255 if v > 40 else 0)).mean[0] / 2.55)
    return w


def pdf(quelle, ziel, **wie):
    """→ (Seiten, Stufe); wie = Angaben für bilder()"""
    original = fz.open(quelle); roh = Path(quelle).read_bytes()
    def rand(d):
        for p in d:
            t = p.trimbox
            if t.width < p.mediabox.width - 10 and t.width > 100: p.set_cropbox(t)
    for stufe in ("klein", "vorsichtig"):
        try:
            d = fz.open(stream=roh)
            if stufe == "klein": bilder(d, **wie)
            profile(d)
            try: d.subset_fonts()
            except Exception: d = None
            if d is None: continue
            b = d.tobytes(garbage=4, deflate=True, use_objstms=1)
            if len(b) >= len(roh): break
            e = fz.open(stream=b)
            if len(e) != len(original) or abweichung(original, e) > .35: continue
            rand(e); b = e.tobytes(garbage=3, deflate=True, use_objstms=1)
            Path(ziel).write_bytes(b); return len(e), stufe
        except Exception: continue
    rand(original); Path(ziel).write_bytes(original.tobytes(garbage=1) if any(p.cropbox != p.mediabox for p in original) else roh)
    return len(original), "original"


def ton(quelle, ziel):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(quelle), "-vn", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", str(ziel)], check=True, stdin=subprocess.DEVNULL)
    if Path(quelle).suffix.lower() == ".m4a" and Path(quelle).stat().st_size <= Path(ziel).stat().st_size: Path(ziel).write_bytes(Path(quelle).read_bytes())


def video(quelle, ziel):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(quelle), "-vf", "scale=-2:'min(540,ih)'", "-c:v", "libx264", "-crf", "26", "-c:a", "aac", "-b:a", "80k", "-movflags", "+faststart", str(ziel)], check=True, stdin=subprocess.DEVNULL)
    if Path(quelle).stat().st_size <= Path(ziel).stat().st_size: Path(ziel).write_bytes(Path(quelle).read_bytes())


def bildzip(quelle, ziel, name=lambda n: n):
    with zipfile.ZipFile(quelle) as z, zipfile.ZipFile(ziel, "w", zipfile.ZIP_STORED) as aus:
        for i in sorted(z.infolist(), key=lambda i: [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", i.filename)]):
            if i.is_dir() or "__MACOSX" in i.filename or i.filename.split("/")[-1].startswith("."): continue
            b = z.read(i); n = i.filename.split("/")[-1]
            if n.lower().endswith((".png", ".jpg", ".jpeg")):
                m = Image.open(io.BytesIO(b)); m.thumbnail((1200, 1200)); o = io.BytesIO(); m.save(o, m.format or "PNG", optimize=True, **({"quality": 85} if n.lower().endswith("g") and not n.lower().endswith("png") else {}))
                if len(o.getvalue()) < len(b): b = o.getvalue()
            aus.writestr(name(n), b)
