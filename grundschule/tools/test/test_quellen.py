import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from build import inline, buchRefs


def test_alter_verweis_bleibt():
    assert 'data-buch="lkb|23"' in inline("[[lkb 23]]")
    assert 'data-buch="lkbm|1.2"' in inline("[[mat 1.2]]")


def test_neues_kuerzel():
    h = inline("[[wf 12–13]]")
    assert 'data-buch="wf|12"' in h and ">S. 12–13<" in h


def test_material_mit_kuerzel():
    h = inline("[[mat wkk:1]]")
    assert 'data-buch="wkk|wkk:1"' in h and "lkbm" not in h


def test_unbekanntes_kuerzel_bleibt_text():
    assert "[[xyz 3]]" in inline("[[xyz 3]]")


def test_buchzeile():
    r = buchRefs("wf 6–11, 76–89 | mat wkk:1, wdo:1 | mat 4.15, 4.16")
    assert r[0] == {"id": "wf", "text": "6–11, 76–89", "ref": "6", "mat": False}
    assert {"id": "wkk", "text": "1", "ref": "wkk:1", "mat": True} in r
    assert {"id": "wdo", "text": "1", "ref": "wdo:1", "mat": True} in r
    assert r[-1]["id"] == "lkbm" and r[-1]["ref"] == "4.15"


def test_bzfe_kuerzel():
    assert 'data-buch="mwt|11"' in inline("[[mwt 11]]")
    assert 'data-buch="mog|mog:3"' in inline("[[mat mog:3]]")
    assert 'data-buch="mfj|23"' in inline("[[mfj 23]]")


def test_materialverweis_bleibt_im_text():
    from build import md
    h, _ = md("Arbeitsblatt [[mat zgtab:1]] und Text. [[zgt 4]]\n")
    assert "Arbeitsblatt <a" in h and 'quellen-oben"><a class="quelle" href="#" data-buch="zgt|4"' in h
