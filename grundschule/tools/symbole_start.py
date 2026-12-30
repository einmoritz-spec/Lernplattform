"""Fächer-Symbole der Startseite (bilder/symbol-<fach>.svg): quadratisch, je Fach nur Töne der Fachfarbe („Papier“).
Dazu bilder/symbol-<fach>-dunkel.svg für den dunklen Modus: dunkel getönte Fläche, helle Formen.
„-frei“: ohne Fläche, für die Startseite. Dort legt css/start.css die Fläche darunter, am Handy als getöntes Glas.
Aufruf: python3 tools/symbole_start.py"""
from pathlib import Path
ZIEL = Path(__file__).resolve().parent.parent / "bilder"
FARBE = dict(mathe="#2d6cdf", deutsch="#e2513b", sachunterricht="#23935a", schulgarten="#7c8f1c", werken="#b3652a", musik="#c98300", kunst="#cc3a83", englisch="#1189b0", gestalten="#8a5cc7", arbeitsblatt="#4a5568")

def mix(c, p, zu="#ffffff"):
    a = [int(c[i:i + 2], 16) for i in (1, 3, 5)]; b = [int(zu[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x * p + y * (1 - p)):02x}" for x, y in zip(a, b))

KARTE_DUNKEL = "#25282c"

def symbol(f, dunkel=False, grund=True):
    c = FARBE[f]; t1 = mix(c, .15); t2 = mix(c, .36); t3 = mix(c, .64); d = mix(c, .76, "#000000"); weiss = "#fff"
    if dunkel:
        t1 = mix(c, .2, KARTE_DUNKEL); t2 = mix(c, .42, KARTE_DUNKEL); t3 = mix(c, .66, KARTE_DUNKEL); d = mix(c, .45); c = mix(c, .82); weiss = "#dfe3e8"
    def spross(x, y, a, b):
        return f'<rect x="{x - 1.5}" y="{y}" width="3" height="{78 - y}" fill="{d}"/><path d="M{x} {y + 9}a14 14 0 0 1-14-14a14 14 0 0 1 14 14z" fill="{a}"/><path d="M{x} {y + 3}a13 13 0 0 0 13-13a13 13 0 0 0-13 13z" fill="{b}"/>'
    def strich(pfad, farbe, w=6):
        return f'<path d="{pfad}" fill="none" stroke="{farbe}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
    g = dict(
        mathe=f'<path d="M58 22L82 62H34z" fill="{t2}" stroke="{t2}" stroke-width="8" stroke-linejoin="round"/><rect x="18" y="54" width="44" height="44" rx="9" fill="{c}"/><circle cx="82" cy="78" r="21" fill="{t3}"/>',
        # aufgeschlagenes Buch, links ein A, rechts ein b
        deutsch=f'<path d="M60 36C47 27 27 27 14 32v56c13-5 33-5 46 4z" fill="{t2}"/><path d="M60 36c13-9 33-9 46-4v56c-13-5-33-5-46 4z" fill="{t3}"/><rect x="58.5" y="36" width="3" height="56" fill="{d}" opacity=".35"/>'
                + strich("M26 74l11-30l11 30M30.5 64h13", c) + strich("M74 42v32", weiss) + f'<circle cx="84" cy="64" r="10" fill="none" stroke="{weiss}" stroke-width="6"/>',
        sachunterricht=f'<circle cx="86" cy="34" r="14" fill="{t2}"/><ellipse cx="86" cy="116" rx="66" ry="42" fill="{t3}"/><ellipse cx="28" cy="122" rx="64" ry="40" fill="{c}"/><rect x="38" y="56" width="4" height="28" fill="{d}"/><circle cx="40" cy="52" r="15" fill="{d}"/>',
        schulgarten=spross(36, 54, t3, t2) + spross(60, 44, c, t3) + spross(84, 54, t3, t2) + f'<rect x="16" y="76" width="88" height="26" rx="7" fill="{c}"/><path d="M16 83a7 7 0 0 1 7-7h74a7 7 0 0 1 7 7v3H16z" fill="{d}"/>',
        werken=f'<rect x="14" y="80" width="92" height="22" rx="6" fill="{t2}"/><g transform="rotate(-38 60 56)"><rect x="54" y="38" width="12" height="60" rx="6" fill="{t3}"/><rect x="34" y="18" width="52" height="26" rx="7" fill="{c}"/></g>',
        # Notenlinien mit zwei Achteln am Balken
        musik="".join(f'<rect y="{30 + 16 * i}" width="120" height="3" fill="{t2}"/>' for i in range(5))
              + f'<path d="M46 34l46-10v13L46 47z" fill="{d}"/><rect x="42" y="34" width="7" height="52" rx="3" fill="{d}"/><rect x="85" y="25" width="7" height="52" rx="3" fill="{d}"/>'
              + "".join(f'<ellipse cx="{x}" cy="{y}" rx="14" ry="10.5" transform="rotate(-18 {x} {y})" fill="{c}"/>' for x, y in ((36, 86), (79, 77))),
        # Malpalette mit Pinsel
        kunst=f'<path d="M57 26C31 26 14 43 14 64c0 21 17 36 39 36 9 0 12-5 10-12-2-8 3-13 11-13h12c10 0 16-6 16-15C102 39 82 26 57 26z" fill="{t3}"/>'
              + "".join(f'<circle cx="{x}" cy="{y}" r="8.5" fill="{f_}"/>' for x, y, f_ in ((36, 60, c), (50, 43, weiss), (72, 42, d), (41, 81, t2)))
              + f'<g transform="rotate(40 82 64)"><rect x="77" y="14" width="10" height="50" rx="5" fill="{d}"/><rect x="75.5" y="60" width="13" height="14" fill="{weiss}"/><path d="M75 74h14c3 10-1 19-7 26-6-7-10-16-7-26z" fill="{c}"/></g>',
        # zwei Sprechblasen, in der großen „Hi“, in der kleinen drei Punkte
        englisch=f'<path d="M66 60h30a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10v11l-13-11H66a10 10 0 0 1-10-10V70a10 10 0 0 1 10-10z" fill="{t3}"/><path d="M26 20h54a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12H48L32 89V74h-6a12 12 0 0 1-12-12V32a12 12 0 0 1 12-12z" fill="{c}"/>'
                 + strich("M35 34v26M53 34v26M35 47h18M68 46v14", weiss, 6.5) + f'<circle cx="68" cy="36" r="4" fill="{weiss}"/>' + "".join(f'<circle cx="{x}" cy="78" r="3.6" fill="{weiss}"/>' for x in (72, 83, 94)),
        # Wochenplan: Tafel mit Kopfleiste und Feldern
        gestalten=f'<rect x="20" y="22" width="80" height="78" rx="12" fill="{weiss}"/><path d="M20 34a12 12 0 0 1 12-12h56a12 12 0 0 1 12 12v8H20z" fill="{c}"/>'
                  + "".join(f'<rect x="{30 + 22 * i}" y="{52 + 20 * j}" width="16" height="14" rx="4" fill="{[[t2, c, t2], [t3, t2, t3]][j][i]}"/>' for j in range(2) for i in range(3)),
        arbeitsblatt=f'<rect x="24" y="24" width="52" height="68" rx="7" fill="{t2}" transform="rotate(-9 50 58)"/><rect x="38" y="26" width="54" height="72" rx="7" fill="{weiss}"/><rect x="48" y="40" width="34" height="5" rx="2.5" fill="{t3}"/><rect x="48" y="54" width="34" height="5" rx="2.5" fill="{t2}"/><rect x="48" y="68" width="22" height="5" rx="2.5" fill="{t2}"/><g transform="rotate(38 84 80)"><rect x="79" y="52" width="11" height="42" rx="3" fill="{c}"/><path d="M79 94h11l-5.5 11z" fill="{d}"/></g>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' + (f'<rect width="120" height="120" fill="{t1}"/>' if grund else "") + g[f] + "</svg>"

if __name__ == "__main__":
    for f in FARBE:
        (ZIEL / f"symbol-{f}.svg").write_text(symbol(f), encoding="utf-8")
        (ZIEL / f"symbol-{f}-dunkel.svg").write_text(symbol(f, True), encoding="utf-8")
        (ZIEL / f"symbol-{f}-frei.svg").write_text(symbol(f, grund=False), encoding="utf-8")
        (ZIEL / f"symbol-{f}-frei-dunkel.svg").write_text(symbol(f, True, False), encoding="utf-8")
    print(4 * len(FARBE), "Symbole geschrieben")
