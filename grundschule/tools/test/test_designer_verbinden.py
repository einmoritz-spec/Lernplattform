"""Etappe 3, Task 1/2: Verbinden – Verbindungspunkte, gemischte Teile, Lösungslinien; im Designer bedienbar."""
import re
import pytest
from designer_hilfe import seite, js, zeichne, kopie, URL  # noqa: F401

VERB = kopie(karte={"w": 80, "h": 22, "rahmen": "ohne", "ton": "grau"},
             teile=[{"id": "b", "art": "bild", "x": 2, "y": 2, "w": 18, "h": 18, "sp": "s2"},
                    {"id": "pl", "art": "punkt", "x": 24, "y": 9, "w": 4, "h": 4, "seite": "links"},
                    {"id": "pr", "art": "punkt", "x": 44, "y": 9, "w": 4, "h": 4, "seite": "rechts"},
                    {"id": "w", "art": "text", "x": 50, "y": 6, "w": 28, "h": 10, "text": "[Wort]", "gemischt": True}])
WOERTER = ["Spaten", "Harke", "Gießkanne"]


def karten_woerter(svg):
    """Wörter je Karte (Reihenfolge der Karten-Gruppen)"""
    gruppen = re.split(r'<g transform="translate\(', svg)[1:]
    return [next((w for w in WOERTER if f">{w}<" in g), None) for g in gruppen]


def test_eine_spalte(seite):
    assert zeichne(seite, VERB, w=182)["sp"] == 1
    assert zeichne(seite, VERB, w=182, o={"sp": "3"})["sp"] == 1


def test_gemischt_nach_perm(seite):
    r = zeichne(seite, VERB, o={"perm": [2, 0, 1]})
    assert karten_woerter(r["svg"])[:3] == ["Gießkanne", "Spaten", "Harke"]
    assert "spaten.webp" in r["svg"].split('<g transform="translate(')[1]


def test_ohne_perm_verschoben(seite):
    assert karten_woerter(zeichne(seite, VERB)["svg"])[:3] == ["Harke", "Gießkanne", "Spaten"]


def test_loesungslinien(seite):
    perm = [2, 0, 1]
    assert 'data-loes="linie"' not in zeichne(seite, VERB, o={"perm": perm})["svg"]
    r = zeichne(seite, VERB, o={"perm": perm}, loes=True)
    assert r["svg"].count('data-loes="linie"') == 3
    assert sorted((l["von"], l["nach"]) for l in r["linien"]) == sorted((i, perm.index(i)) for i in range(3))


def test_gen_ohne_fixpunkt_und_stabil(seite):
    r = js(seite, """(f) => { const b = { ...AB.B.eigen.neu(), fmt: AB.formatNormal(f), liste: [0,1,2,3,4].map(i => ({ s1: "W" + i })) }; b.n = 5;
      AB.B.eigen.gen(b); const p1 = [...b.perm]; AB.B.eigen.gen(b); const p2 = [...b.perm];
      b.n = 3; AB.B.eigen.gen(b); const p3 = [...b.perm];
      const e = { ...AB.B.eigen.neu(), fmt: AB.formatNormal(f), liste: [{ s1: "A" }] }; AB.B.eigen.gen(e);
      return { p1, p2, p3, e: e.perm }; }""", VERB)
    assert sorted(r["p1"]) == [0, 1, 2, 3, 4] and all(p != i for i, p in enumerate(r["p1"]))
    assert r["p1"] == r["p2"] and sorted(r["p3"]) == [0, 1, 2] and r["e"] == [0]


def test_ein_eintrag(seite):
    r = zeichne(seite, VERB, items=[{"s1": "Spaten", "s2": ""}], o={"perm": [0]}, loes=True)
    assert r["svg"].count('data-loes="linie"') == 1 and not seite.fehler


def test_verbinden_kein_umbruch(seite):
    items = [{"s1": f"W{i}", "s2": ""} for i in range(8)]   # passt auf eine Seite → eine Gruppe, kein Umbruch
    assert zeichne(seite, VERB, items=items)["br"] == []


def test_punkt_normal(seite):
    t = js(seite, "(x) => AB.formatNormal(x).teile[0]", {"teile": [{"id": "p", "art": "punkt", "x": 1, "y": 1}]})
    assert t["seite"] == "links" and t["w"] == 4 and t["h"] == 4
    assert js(seite, "(f) => AB.formatHatVerbinden(AB.formatNormal(f))", VERB) is True
    assert js(seite, "(f) => AB.formatHatVerbinden(AB.formatNormal(f))", kopie()) is False



# ---------- Befunde der Gesamtprüfung ----------
LANG = [{"s1": f"Wort{i}", "s2": ""} for i in range(20)]


def test_lange_verbindung_in_gruppen(seite):
    r = zeichne(seite, VERB, items=LANG, loes=True)
    assert r["br"], "Verbinden mit 20 Einträgen braucht Umbruchstellen zwischen Gruppen"
    gr = r["gruppen"]   # [[von, bis), …]
    assert len(gr) >= 2 and all(b - a >= 2 for a, b in gr) and gr[-1][1] == 20
    welche = lambda i: next(k for k, (a, b) in enumerate(gr) if a <= i < b)
    assert all(welche(l["von"]) == welche(l["nach"]) for l in r["linien"]) and len(r["linien"]) == 20
    assert all(l["von"] != l["nach"] for l in r["linien"])


def test_lange_verbindung_nicht_abgeschnitten(seite):
    r = js(seite, """(f) => { const b = { id: "lv", typ: "eigen", ...AB.formatBaustein(AB.formatNormal(f)) }; AB.B.eigen.gen(b);
      const doc = { s: { schrift: "grundschrift", groesse: 15, lin: "2" }, bs: [b] }, L = AB.layout(doc, { loes: false });
      const st = L.seiten.flatMap(p => p.stuecke).filter(x => x.b.id === "lv");
      return { seiten: L.seiten.length, summe: st.reduce((a, x) => a + (x.h ?? 0), 0), voll: st[0]?.r?.h, n: st.length }; }""", {**VERB, "items": LANG})
    assert r["seiten"] >= 2 and r["n"] >= 2 and abs(r["summe"] - r["voll"]) < 1, r


def test_beispiel_ueber_rendere(seite):
    svg = js(seite, """(f) => { const b = { id: "bs", typ: "eigen", ...AB.formatBaustein(AB.formatNormal(f)), bsp: true }; AB.B.eigen.gen(b);
      const doc = { s: { schrift: "grundschrift", groesse: 15, lin: "2" }, bs: [b] };
      return AB.rendere(b, AB.ctxBaustein(AB.ctxBasis(doc), b, 182), 1).svg; }""", VERB)
    assert svg.count('data-loes="linie"') == 1 and 'stroke="#16202b"' in svg.split('data-loes="linie"')[1][:200]


def test_leerer_block_ohne_linie(seite):
    assert 'data-loes="linie"' not in zeichne(seite, VERB, items=[], loes=True)["svg"]


def test_kaputte_teile(seite):
    for teile in ({}, "x", [{"art": "constructor"}, {"art": "toString"}, {"art": "text"}]):
        f = js(seite, "(t) => AB.formatNormal({ teile: t })", teile)
        assert [t["art"] for t in f["teile"]] == ([] if not isinstance(teile, list) else ["text"])
