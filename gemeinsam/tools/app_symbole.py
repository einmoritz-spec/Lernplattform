#!/usr/bin/env python3
"""Erzeugt die App-Symbole (PNG) für die Installation als App – je Fach ein eigenes Logo.
Aufruf (im Repo): python3 gemeinsam/tools/app_symbole.py   (braucht Python-Playwright und Chrome/Chromium)
- „any“: Logo auf abgerundeter Fläche, Ecken durchsichtig (192 und 512 px)
- „maskable“: Fläche bis zum Rand, Logo in der sicheren Mitte (Android schneidet Kreis/Tropfen aus), 512 px
- apple-touch-icon: wie maskable, 180 px (iOS rundet selbst ab)
Danach die Manifeste (*/manifest.webmanifest) nicht vergessen, falls Dateinamen geändert werden."""
import os, asyncio
from playwright.async_api import async_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
CHROME = next((p for p in ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"] if os.path.exists(p)), None)

# Logo-Inhalt ohne Hintergrund, jeweils im Feld 0 0 32 32
EN_BLASE = ('<path d="M5 3h22a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H13l-6 5v-5H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z" fill="#e8493a"/>'
            '<text x="16" y="18.2" text-anchor="middle" font-family="Roboto, Arial, sans-serif" font-weight="900" font-size="11.5" fill="#fff" letter-spacing="-.2">EN</text>')
MATHE_KURVE = ('<path d="M6.00 24.00C6.65 18.03 7.29 14.60 7.94 12.67C8.47 11.06 9.01 10.50 9.55 10.50C10.41 10.50 11.27 11.91 12.13 13.31C13.42 15.42 14.71 17.36 16.00 17.36'
               'C17.29 17.36 18.58 15.42 19.87 13.31C20.73 11.91 21.59 10.50 22.45 10.50C22.99 10.50 23.53 11.06 24.06 12.67C24.71 14.60 25.35 18.03 26.00 24.00" fill="none" stroke="#fff" '
               'stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="17.36" r="2.2" fill="#38bdf8"/>')
GS_STIFT = ('<g transform="rotate(45 16 16)"><rect x="13" y="5" width="6" height="16" rx="1" fill="#fff"/><rect x="13" y="5" width="6" height="3.2" rx="1" fill="#f6c445"/>'
            '<path d="M13 21h6l-3 5.5z" fill="#fff"/><path d="M15 24.2h2l-1 1.9z" fill="#0f172a"/></g>')
LP_VIER = ('<rect x="6.5" y="6.5" width="8.5" height="8.5" rx="2.4" fill="#38bdf8"/><rect x="17" y="6.5" width="8.5" height="8.5" rx="2.4" fill="#e8493a"/>'
           '<rect x="6.5" y="17" width="8.5" height="8.5" rx="2.4" fill="#f6c445"/><rect x="17" y="17" width="8.5" height="8.5" rx="2.4" fill="#2d6cdf"/>')

SUDOKU = ('<rect x="6" y="6" width="20" height="20" rx="3" fill="#fff"/><rect x="12.7" y="12.7" width="6.6" height="6.6" fill="#ffd45e"/>'
          '<path d="M12.7 6v20M19.3 6v20M6 12.7h20M6 19.3h20" stroke="#2f55d4" stroke-width="1.3"/>')

KRIMI = ('<circle cx="13.5" cy="13.5" r="8" fill="#fffaf0" stroke="#2b2030" stroke-width="2.2"/><path d="M19.6 19.6L27 27" stroke="#2b2030" stroke-width="4.4" stroke-linecap="round"/><path d="M10.9 11.6a2.7 2.7 0 1 1 3.8 2.5q-1.2.5-1.2 1.7" fill="none" stroke="#c4424c" stroke-width="2" stroke-linecap="round"/><circle cx="13.5" cy="18.3" r="1.2" fill="#c4424c"/>')

# Fach: (Zielordner, Hintergrund, Logo, Größe des Logos auf der runden Fläche, in der sicheren Mitte)
FAECHER = {
    "englisch": ("englisch/assets", "#0f1b33", EN_BLASE, .78, .62),
    "mathe": ("mathe/icons", "#0f172a", MATHE_KURVE, 1, .8),
    "grundschule": ("grundschule/icons", "#2d6cdf", GS_STIFT, 1, .8),
    "physik": ("physik/icons", "#4f46e5", '<g fill="none" stroke="#fff" stroke-width="2"><ellipse cx="16" cy="16" rx="11" ry="4.6" transform="rotate(35 16 16)"/><ellipse cx="16" cy="16" rx="11" ry="4.6" transform="rotate(-35 16 16)"/></g><circle cx="16" cy="16" r="2.6" fill="#fde047"/>', 1, .8),
    "biologie": ("biologie/icons", "#15803d", '<path d="M25.5 6.5C14 6 6.5 10.5 6.5 18c0 4.2 3 7 7 7C21.5 25 26 17.5 25.5 6.5z" fill="#fff"/><path d="M6 27.5C9 21 13.5 16.5 19.5 13" fill="none" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>', 1, .8),
    "chemie": ("chemie/icons", "#c2410c", '<path d="M13 6.5v6.800L7.200 23a2.200 2.200 0 0 0 1.900 3.300h13.800a2.200 2.200 0 0 0 1.900-3.300L19 13.300V6.500" fill="none" stroke="#fff" stroke-width="2.200" stroke-linejoin="round"/><path d="M11.200 6h9.600" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/><path d="M11 20h10l2.300 3.900H8.700z" fill="#fde047"/>', 1, .8),
    "sudoku": ("sudoku/icons", "#2f55d4", SUDOKU, 1, .8),
    "krimi": ("krimi/icons", "#f2c14e", KRIMI, 1, .8),
    "lernplattform": ("icons", "#0f172a", LP_VIER, 1, .84),
}

def svg(hg, logo, s, rund):
    t = 16 - 16 * s
    flaeche = f'<rect width="32" height="32" rx="7" fill="{hg}"/>' if rund else f'<rect width="32" height="32" fill="{hg}"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="100%" height="100%">{flaeche}<g transform="translate({t:.3f} {t:.3f}) scale({s})">{logo}</g></svg>'

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**({"executable_path": CHROME} if CHROME else {}), args=["--no-sandbox"])
        for name, (ordner, hg, logo, s_any, s_mask) in FAECHER.items():
            os.makedirs(os.path.join(ROOT, ordner), exist_ok=True)
            for datei, groesse, rund, s in [("app-192.png", 192, True, s_any), ("app-512.png", 512, True, s_any),
                                            ("app-maskable-512.png", 512, False, s_mask), ("app-180.png", 180, False, (s_mask + s_any) / 2)]:
                pg = await b.new_page(viewport={"width": groesse, "height": groesse}, device_scale_factor=1)
                await pg.set_content(f'<html><body style="margin:0;background:transparent">{svg(hg, logo, s, rund)}</body></html>')
                await pg.wait_for_timeout(150)
                await pg.screenshot(path=os.path.join(ROOT, ordner, datei), omit_background=rund)
                await pg.close()
            print("✓", name)
        await b.close()

asyncio.run(main())
