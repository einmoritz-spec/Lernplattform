import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import build
from build import md, REZEPTE, AKTUELL, rezept_uebersicht

BLOCK = """:::rezept Konfettiquark der Jahreszeit [[mat mog:11]]
portionen: 4
herd: nein
gruppe: Aufstriche und Dips
:::"""


def setup_function():
    REZEPTE.clear(); AKTUELL.clear(); build.FEHLER.clear()


def test_karte():
    AKTUELL.update({"id": "obst-gemuese", "fach": "sachunterricht", "titel": "Obst"})
    h, _ = md(BLOCK)
    assert 'class="rezept"' in h and 'data-buch="mog|mog:11"' in h and 'data-ohne="1"' in h and "4" in h


def test_doppelt_zusammengefuehrt():
    AKTUELL.update({"id": "a", "fach": "sachunterricht", "titel": "A"}); md(":::rezept Hummus [[mat mhf:7]]\nherd: nein\n:::")
    AKTUELL.update({"id": "b", "fach": "sachunterricht", "titel": "B"}); md(":::rezept Hummus [[mat fdk:10]]\n:::")
    _, liste = rezept_uebersicht()
    assert len(liste) == 1 and liste[0]["quellen"] == ["mhf:7", "fdk:10"] and len(liste[0]["themen"]) == 2


def test_fehlendes_feld_keine_leere_zeile():
    h, _ = md(":::rezept Obstsalat [[mat oss:6]]\n:::")
    assert "rz-chip" not in h and "<small>" not in h


def test_ohne_material_fehler():
    md(":::rezept Irgendwas\n:::")
    assert any("ohne Material" in f for f in build.FEHLER)
