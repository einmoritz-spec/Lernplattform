"""Buchabbildung aus dem PDF als saubere SVG: Vektorgrafik des Buchs bleibt 1:1, eingebettete Pixelbilder und ihre
Transparenzmasken werden einzeln (vergrößert) nachgezeichnet, Text wird entfernt. Bilder außerhalb des Ausschnitts entfallen.
Aufruf: F=6 python3 abbildung_svg.py buch.pdf SEITE ziel.svg "x0,y0,x1,y1" ["#farbe,…" zu entfernende Füllfarben, z. B. Nummernkreise]
Koordinaten in pt (PDF-Seite, oben links = 0,0); Ausschnitt z. B. per Rendern und Pixelsuche bestimmen.
Beispiel Okulieren (Lehnert/Köhler S. 57 = PDF-Seite 56): "59.2,89.1,424.6,234.3" "#9c9c9d" """
import re, io, base64, sys, vtracer
import pymupdf
from PIL import Image, ImageFilter
pdf, seite, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]
clip = [float(v) for v in sys.argv[4].split(",")] if len(sys.argv) > 4 else None
s = pymupdf.open(pdf)[seite - 1].get_svg_image(text_as_path=False)
F = int(__import__("os").environ.get("F", "8"))
def spur(img, maske):
    w, h = img.size
    big = img.resize((w * F, h * F), Image.LANCZOS)
    if maske:
        g = big.convert("L").filter(ImageFilter.GaussianBlur(F * .6)).point(lambda v: 0 if v > 128 else 255).convert("RGB")
        buf = io.BytesIO(); g.save(buf, "png")
        sv = vtracer.Config.bw().convert_bytes(buf.getvalue(), "png") if hasattr(vtracer.Config, "bw") else vtracer.Config(clustering="binary").convert_bytes(buf.getvalue(), "png")
        pfade = re.findall(r"<path[^>]*/>", sv)
        pfade = [re.sub(r'fill="[^"]*"', 'fill="#fff"', p) for p in pfade]
        inner = f'<rect width="{w*F}" height="{h*F}" fill="#000"/>' + "".join(pfade)
    else:
        big = big.convert("RGB").filter(ImageFilter.UnsharpMask(radius=F * .5, percent=80, threshold=2))
        buf = io.BytesIO(); big.save(buf, "png")
        sv = vtracer.Config(filter_speckle=4, color_precision=7, layer_difference=10, corner_threshold=60, length_threshold=4.0, splice_threshold=45, path_precision=0).convert_bytes(buf.getvalue(), "png")
        hell = lambda p: (lambda m: m and all(int(m.group(1)[i:i+2], 16) >= 0xEA for i in (0, 2, 4)))(re.search(r'fill="#([0-9A-Fa-f]{6})"', p))
        inner = "".join(p for p in re.findall(r"<path[^>]*/>", sv) if not hell(p))
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w*F} {h*F}" preserveAspectRatio="none">{inner}</svg>'
# Bilder ersetzen
maskenBilder = set()
for m in re.finditer(r"<mask[^>]*>(.*?)</mask>", s, re.S):
    maskenBilder |= set(re.findall(r'<image id="([^"]+)"', m.group(1)))
# Lage jedes Bildes auf der Seite (Bild selbst und jede <use>-Verwendung)
LAGE = {}
for m in re.finditer(r'<g transform="matrix\(([^)]*)\)">\s*<(?:image id="|use xlink:href="#)([^"]+)"[^>]*?width="([\d.]+)" height="([\d.]+)"', s):
    a, b_, c_, d, e, f_ = map(float, m.group(1).split(",")); w, h = float(m.group(3)), float(m.group(4))
    LAGE.setdefault(m.group(2), []).append((min(e, e + a * w), min(f_, f_ + d * h), max(e, e + a * w), max(f_, f_ + d * h)))
LEER = "data:image/svg+xml;base64," + base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"/>').decode()
def ersetze(m):
    iid, daten = m.group(1), re.sub(r"\s", "", m.group(3))
    # liegt das Bild (mit allen Verwendungen) außerhalb des Ausschnitts? dann leer lassen (spart Platz)
    if clip and iid in LAGE and not any(not (x1 < clip[0] or x0 > clip[2] or y1 < clip[1] or y0 > clip[3]) for x0, y0, x1, y1 in LAGE[iid]):
        return f'<image id="{iid}"{m.group(2)}xlink:href="{LEER}"'

    img = Image.open(io.BytesIO(base64.b64decode(daten.split(",", 1)[1])))
    sv = spur(img, iid in maskenBilder)
    return f'<image id="{iid}"{m.group(2)}xlink:href="data:image/svg+xml;base64,{base64.b64encode(sv.encode()).decode()}"'
s = re.sub(r'<image id="([^"]+)"([^>]*?)xlink:href="(data:[^"]+)"', ersetze, s, flags=re.S)
# Nummernkreise (grau) entfernen
for farbe in (sys.argv[5].split(",") if len(sys.argv) > 5 else []):
    s = re.sub(r'<path[^>]*fill="' + farbe + r'"[^>]*/>', "", s)
# Text entfernen
s = re.sub(r"<text\b.*?</text>", "", s, flags=re.S)
if clip:
    x0, y0, x1, y1 = clip
    s = re.sub(r'<svg([^>]*?)width="[^"]*" height="[^"]*" viewBox="[^"]*"', lambda m: f'<svg{m.group(1)}viewBox="{x0} {y0} {x1-x0} {y1-y0}"', s, count=1)
open(out, "w").write(s); print(out, len(s) // 1024, "KB")
