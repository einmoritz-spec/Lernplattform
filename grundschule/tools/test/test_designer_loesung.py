"""Task 2: schlaue Teile – Lücke, Antwortfeld, Ankreuzen, Auswahl, Zeichenfeld – mit Lösung, Beispiel und Lesehilfe."""
import re
from designer_hilfe import seite, js, zeichne, kopie  # noqa: F401

ROT = "#d22f27"
TINTE = "#16202b"
WOERTER = [{"s1": "Spaten", "s3": True, "s4": "Harke", "s5": "Besen"},
           {"s1": "Harke", "s3": False, "s4": "Spaten", "s5": "Rechen"}]
SPALTEN = [{"k": "s1", "l": "Wort", "art": "text"}, {"k": "s3", "l": "Stimmt", "art": "rf"},
           {"k": "s4", "l": "Falsch1", "art": "text"}, {"k": "s5", "l": "Falsch2", "art": "text"}]


def fmt(*teile):
    return kopie(spalten=SPALTEN, items=WOERTER, teile=list(teile))


def rote_texte(svg):
    return re.findall(r'<text[^>]*fill="' + ROT + r'"[^>]*>([^<]*)</text>', svg)


def test_luecken_zerlegen(seite):
    r = js(seite, "(t) => AB.formatLuecken(t)", "Der {Hund} bellt")
    assert r == [{"t": "Der ", "luecke": False}, {"t": "Hund", "luecke": True}, {"t": " bellt", "luecke": False}]
    r = js(seite, "(t) => AB.formatLuecken(t)", "{[Wort]}")
    assert r == [{"t": "[Wort]", "luecke": True}]


def test_luecke_loesung(seite):
    f = fmt({"id": "a", "art": "text", "x": 0, "y": 0, "w": 50, "h": 10, "text": "Das ist ein {[Wort]}."})
    ohne = zeichne(seite, f)["svg"]
    assert "Spaten" not in ohne and "<line" in ohne
    mit = zeichne(seite, f, loes=True)["svg"]
    assert "Spaten" in " ".join(rote_texte(mit))


def test_antwort_loesung_passt_zur_lineatur(seite):
    f = fmt({"id": "a", "art": "antwort", "x": 0, "y": 0, "w": 50, "h": 20, "sp": "s1", "stil": "lineatur"})
    svg = zeichne(seite, f, loes=True)["svg"]
    groesse = js(seite, "() => AB.lineaturGroesse('2', 'GS', 15)")
    m = re.search(r'<text[^>]*font-size="([\d.]+)"[^>]*fill="' + ROT + r'"[^>]*>Spaten<', svg)
    assert m and abs(float(m.group(1)) - groesse * 0.3528) < 0.1  # font-size steht in mm


def test_antwort_standard_ohne_lineatur(seite):
    f = js(seite, "(x) => AB.formatNormal(x)", {"teile": [{"id": "a", "art": "antwort", "x": 0, "y": 0, "w": 30, "h": 8}]})
    assert f["teile"][0]["stil"] == "linie"


def test_ankreuz(seite):
    f = fmt({"id": "a", "art": "ankreuz", "x": 0, "y": 0, "w": 6, "h": 6, "sp": "s3"})
    assert zeichne(seite, f)["svg"].count('data-loes="kreuz"') == 0
    assert zeichne(seite, f, loes=True)["svg"].count('data-loes="kreuz"') == 1


def test_auswahl_gemischt_und_kreis(seite):
    f = fmt({"id": "a", "art": "auswahl", "x": 0, "y": 0, "w": 50, "h": 8, "richtig": "s1", "falsch": ["s4", "s5"]})
    b = js(seite, """(f) => { const b = { ...AB.B.eigen.neu(), fmt: AB.formatNormal(f), liste: f.items };
      AB.B.eigen.gen(b); const o1 = JSON.stringify(b.items.map(i => i._o));
      const doc = { s: { schrift: "grundschrift", groesse: 15, lin: "2" }, bs: [] }, c = { ...AB.ctxBasis(doc, true), w: 182 };
      const svg = AB.B.eigen.render(b, c).svg; AB.B.eigen.render(b, c);
      return { o1, o2: JSON.stringify(b.items.map(i => i._o)), svg, o: b.items[0]._o }; }""", f)
    assert b["o1"] == b["o2"] and sorted(b["o"]) == ["s1", "s4", "s5"]
    assert b["svg"].count('data-loes="kreis"') == 2


def test_beispiel(seite):
    f = fmt({"id": "a", "art": "antwort", "x": 0, "y": 0, "w": 50, "h": 8, "sp": "s1"})
    svg = zeichne(seite, f, o={"beispiel": True})["svg"]
    assert re.search(r'fill="' + TINTE + r'"[^>]*>Spaten<', svg)
    assert ">Harke<" not in svg and ROT not in svg


def test_lesehilfe_wirkt(seite):
    f = fmt({"id": "a", "art": "text", "x": 0, "y": 0, "w": 50, "h": 10, "text": "Gießkanne und Sonnenblume"})
    r = js(seite, """(f) => { const doc = { s: { schrift: "grundschrift", groesse: 15, lin: "2" }, bs: [] }, c = { ...AB.ctxBasis(doc), w: 182 };
      const n = AB.formatNormal(f), ohne = AB.formatZeichnen(n, n.items, c).svg;
      const mit = AB.mitLesehilfe({ boegen: true, ab: 1 }, () => AB.formatZeichnen(n, n.items, c).svg); return ohne !== mit; }""", f)
    assert r


def test_fehlende_spalte(seite):
    f = fmt({"id": "a", "art": "antwort", "x": 0, "y": 0, "w": 50, "h": 8, "sp": "zz"})
    svg = zeichne(seite, f, loes=True)["svg"]
    assert ROT not in svg and not seite.fehler


def test_zeichenfeld(seite):
    f = fmt({"id": "a", "art": "zeichnen", "x": 0, "y": 0, "w": 40, "h": 30})
    assert zeichne(seite, f)["svg"].count("<rect") >= 4  # 2 Karten + 2 Zeichenfelder


def test_auswahl_ueberlappt_nie(seite):
    f = kopie(spalten=SPALTEN, teile=[{"id": "a", "art": "auswahl", "x": 0, "y": 0, "w": 50, "h": 8, "richtig": "s1", "falsch": ["s4", "s5"]}],
              items=[{"s1": "Gießkanne", "s4": "Gießer", "s5": "Kanne"}])
    luecken = js(seite, """(f) => { const n = AB.formatNormal(f), doc = { s: { schrift: "grundschrift", groesse: 15, lin: "2" }, bs: [] };
      const c = { ...AB.ctxBasis(doc), w: 182 }, svg = AB.teilZeichnen(n.teile[0], n, n.items[0], c, 1, {});
      const el = document.createElementNS("http://www.w3.org/2000/svg", "svg"); el.setAttribute("viewBox", "0 0 200 50"); el.style.cssText = "position:absolute;width:2000px;height:500px";
      el.innerHTML = svg; document.body.appendChild(el);
      const b = [...el.querySelectorAll("text")].map(t => t.getBBox()).sort((a, b) => a.x - b.x); el.remove();
      return { abst: b.slice(1).map((x, i) => x.x - (b[i].x + b[i].width)), rechts: b.length ? b[b.length - 1].x + b[b.length - 1].width : 0 }; }""", f)
    assert min(luecken["abst"]) >= 1.5 and luecken["rechts"] <= 50.01
