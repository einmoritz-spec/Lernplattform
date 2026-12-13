"""Unscharfe flache Buchgrafiken (Cartoon-Stil, wenige Farben) als gestochen scharfe SVG nachzeichnen.
Aufruf: python3 tools/vektorisieren.py bild.png [...]  → legt bild.svg daneben an (weißer Hintergrund entfernt)."""
import sys, re, io
import vtracer
from PIL import Image, ImageFilter
for src in sys.argv[1:]:
    im = Image.open(src).convert("RGBA"); bg = Image.new("RGBA", im.size, (255, 255, 255, 255)); bg.alpha_composite(im); im = bg.convert("RGB")
    w, h = im.size; f = max(2, min(6, round(1500 / w)))
    im = im.resize((w * f, h * f), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=3, percent=120, threshold=2))
    buf = io.BytesIO(); im.save(buf, "png")
    cfg = vtracer.Config(filter_speckle=int(sys.argv[0] and __import__("os").environ.get("SPECKLE", "8")), color_precision=7, layer_difference=12, corner_threshold=60, length_threshold=5.0, splice_threshold=45, path_precision=0)
    s = cfg.convert_bytes(buf.getvalue(), "png")
    s = re.sub(r'<svg([^>]*)width="(\d+)" height="(\d+)"', lambda m: f'<svg{m.group(1)}viewBox="0 0 {m.group(2)} {m.group(3)}"', s, count=1)
    paths = [p for p in re.findall(r'<path[^>]*/>', s) if not re.search(r'fill="#(F[A-F0-9]){3}"', p, re.I)]
    s = s[:s.index("<path")] + "\n".join(paths) + "</svg>\n"
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    out = re.sub(r"\.png$", ".svg", src); open(out, "w").write(s); print(out, len(s) // 1024, "KB")
