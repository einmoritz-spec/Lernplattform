import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from build import md

BLOCK = """:::steckbrief Ahorn [[wf 12–13]]
bild: sachunterricht/wald/ahorn.webp
gruppe: Laubbäume
Höhe: 30 bis 35 m
Erkennen: handförmig gelappte Blätter
Text: Der Ahorn mag Böden mit guter Wasserversorgung.
:::
"""


def test_alle_felder():
    h, bilder = md(BLOCK)
    assert '<details class="steckbrief"' in h
    assert "<dt>Höhe</dt><dd>30 bis 35 m</dd>" in h
    assert 'data-buch="wf|12"' in h
    assert "<b>Ahorn</b>" in h
    assert 'src="bilder/sachunterricht/wald/ahorn.webp"' in h
    assert "Der Ahorn mag" in h
    assert bilder and bilder[0]["titel"] == "Ahorn"


def test_ohne_bild():
    h, bilder = md(":::steckbrief Dachs\nHöhe: 30 cm\n:::\n")
    assert "<img" not in h and bilder == []


def test_gleiche_gruppe_ein_raster():
    zwei = BLOCK + "\n" + BLOCK.replace("Ahorn", "Birke")
    h, _ = md(zwei)
    assert h.count('class="steck-raster"') == 1 and h.count("<details") == 2
    assert h.count("Laubbäume</h4>") == 1


def test_zwei_gruppen_zwei_raster():
    h, _ = md(BLOCK + "\n" + BLOCK.replace("Ahorn", "Fichte").replace("Laubbäume", "Nadelbäume"))
    assert h.count('class="steck-raster"') == 2


def test_leerer_wert_keine_zeile():
    h, _ = md(":::steckbrief Reh\nHöhe:\nAlter: 15 Jahre\n:::\n")
    assert "<dt>Höhe</dt>" not in h and "<dt>Alter</dt>" in h


def test_text_danach_bleibt_absatz():
    h, _ = md(BLOCK + "\nNormaler Absatz.\n")
    assert "<p>Normaler Absatz.</p>" in h and h.index("</details>") < h.index("Normaler Absatz.")


def test_mehrere_bilder():
    h, bilder = md(":::steckbrief Ahorn\nbild: a/ahorn.webp, a/ahorn-blatt.webp\nHöhe: 30 m\n:::\n")
    assert h.count('class="steck-bild"') == 2 and 'class="steck-bilder"' in h
    assert h.count('class="steck-klein"') == 1 and 'a/ahorn.webp' in h.split("</summary>")[0]
    assert [b["src"] for b in bilder] == ["bilder/a/ahorn.webp", "bilder/a/ahorn-blatt.webp"]


def test_bildtitel_nicht_als_zeile():
    h, bilder = md(":::steckbrief spielbereit\nArt: Der Hund\nbild: a/hund-spielbereit.webp\nbildtitel: Hund: spielbereit\nSo sieht es aus: Hintern hochgereckt\n:::\n")
    assert bilder[0]["titel"] == "Hund: spielbereit" and "bildtitel" not in h
