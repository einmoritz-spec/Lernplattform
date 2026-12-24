"""Gemeinsame Hilfen für die Tests des Baustein-Designers.
Server: cd <repo> && (setsid python3 -m http.server 8765 >/dev/null 2>&1 &)"""
import json
import pytest
from playwright.sync_api import sync_playwright

URL = "http://localhost:8765/grundschule/#/arbeitsblatt"

# kleines Beispielformat: Karte 56 × 40 mm, Bild oben, Wort darunter
FORMAT = {
    "id": "test", "v": 1, "name": "Testformat", "fach": "deutsch", "bereich": "", "kl": "", "anw": "Schreibe das Wort.",
    "wdh": "eintrag", "karte": {"w": 56, "h": 40, "rahmen": "linie", "ton": "blau"},
    "spalten": [{"k": "s1", "l": "Wort", "art": "text"}, {"k": "s2", "l": "Bild", "art": "bild"}],
    "teile": [
        {"id": "t1", "art": "bild", "x": 5, "y": 3, "w": 50, "h": 22, "sp": "s2"},
        {"id": "t2", "art": "text", "x": 5, "y": 28, "w": 50, "h": 9, "text": "[Wort]", "gr": 1, "align": "mitte"},
    ],
    "items": [{"s1": "Spaten", "s2": "bilder/schulgarten/geraete/spaten.webp"},
              {"s1": "Harke", "s2": "bilder/schulgarten/geraete/harke.webp"},
              {"s1": "Gießkanne", "s2": "bilder/schulgarten/geraete/giesskanne.webp"}],
}


@pytest.fixture(scope="module")
def seite():
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000})
        pg.fehler = []
        pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
        pg.goto(URL)
        pg.wait_for_function("window.AB && AB.B && AB.B.text && window.ABEditor", timeout=30000)
        pg.wait_for_timeout(500)
        yield pg
        b.close()


def js(seite, code, *args):
    """Führt eine Funktion (als Text) mit JSON-Argumenten in der Seite aus."""
    return seite.evaluate(f"(args) => ({code})(...args)", list(args))


# Zeichnet ein Format im Blatt-Kontext; c.w, Lösung, Beispiel und Optionen wählbar
ZEICHNE = """(fmt, w, o, loes, items) => {
  const doc = { s: { schrift: "grundschrift", groesse: 15, lin: "2" }, bs: [] };
  const c = { ...AB.ctxBasis(doc, !!loes), w };
  if (o && o.beispiel) c.beispiel = true;
  const f = AB.formatNormal(fmt);
  return AB.formatZeichnen(f, items || f.items, c, o || {});
}"""


def zeichne(seite, fmt=None, w=182, o=None, loes=False, items=None):
    return js(seite, ZEICHNE, fmt or FORMAT, w, o or {}, loes, items)


def kopie(**aend):
    f = json.loads(json.dumps(FORMAT))
    f.update(aend)
    return f
