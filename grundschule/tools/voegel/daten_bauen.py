"""daten.json (Recherche mit Quellen) → js/szene-voegel-daten.js. Aufruf: python3 tools/voegel/daten_bauen.py (aus grundschule/)
ORTE: w schwimmt, u steht am Ufer im flachen Wasser, p Pfahl im See, b Boden der Wiese, z Zaunpfosten, a Ast am Rand, t Suche und Symbole, k klettert an Symbolen, l fliegt durch"""
import json, os
hier = os.path.dirname(os.path.abspath(__file__)); D = json.load(open(hier + "/daten.json")); KLEID = json.load(open(hier + "/kleider.json"))
ORTE = dict(l.split(":") for l in """stockente:wl krickente:wl knaekente:w pfeifente:wl schnatterente:w spiessente:wl loeffelente:w brandgans:wl reiherente:w tafelente:w schellente:w kolbenente:w gaensesaeger:wl zwergsaeger:w
haubentaucher:w zwergtaucher:w blaesshuhn:w teichhuhn:w hoeckerschwan:wl graugans:wl kormoran:wpl graureiher:ubl silberreiher:ubl weissstorch:bl kranich:bl lachmoewe:wpl kiebitz:bl fasan:b
maeusebussard:zl rotmilan:l schwarzmilan:l turmfalke:zl seeadler:l fischadler:l sperber:al waldkauz:a schleiereule:zl buntspecht:k kuckuck:azl eisvogel:pa wiedehopf:b
blaumeise:ta kohlmeise:ta schwanzmeise:at kleiber:a rotkehlchen:taz amsel:tabz singdrossel:tab wacholderdrossel:bal star:bztl zaunkoenig:ta feldlerche:bz rabenkraehe:bzl elster:bzl eichelhaeher:al buchfink:ta bergfink:at gruenfink:ta stieglitz:taz erlenzeisig:at gimpel:at haussperling:tz goldammer:zt seidenschwanz:a
rauchschwalbe:lz mehlschwalbe:l mauersegler:l bachstelze:bt gebirgsstelze:p hausrotschwanz:tz gartenrotschwanz:taz neuntoeter:za pirol:a""".split())
G = {"enten": "stockente krickente knaekente pfeifente schnatterente spiessente loeffelente brandgans reiherente tafelente schellente kolbenente gaensesaeger zwergsaeger", "wasser": "haubentaucher zwergtaucher blaesshuhn teichhuhn hoeckerschwan graugans kormoran graureiher silberreiher weissstorch kranich lachmoewe kiebitz",
     "greif": "maeusebussard rotmilan schwarzmilan turmfalke seeadler fischadler sperber", "eulen": "waldkauz schleiereule", "andere": "fasan buntspecht kuckuck eisvogel wiedehopf rabenkraehe elster eichelhaeher mauersegler rauchschwalbe mehlschwalbe"}
G = {a: g for g, l in G.items() for a in l.split()}
SELTEN = set("knaekente kolbenente zwergsaeger seeadler fischadler wiedehopf seidenschwanz eisvogel pirol schleiereule brandgans silberreiher".split())
fr = {os.path.basename(f)[:-5] for f in os.listdir(hier + "/../../bilder/voegel") if f.endswith("-w.webp")}
aus = {}
for k, v in D.items():
    a = {"n": v["name"], "l": v["latein"], "g": G.get(k, "sing"), "m": [i + 1 for i, x in enumerate(v["monate"]) if x], "cm": round(v["laenge"]), "sw": round(v["spannweite"]), "o": ORTE[k], "j": "".join(map(str, v["monate"])), "h": "".join(str(v["zeit"][z]) for z in ("daemmerung", "morgen", "tag", "abend", "nacht")), "r": f"{v['see']}{v['wiese']}"}
    if k in ("waldkauz", "schleiereule"): a["zeit"] = "nacht"
    if k + "-w" in fr: a["f"] = [["m", "Männchen"], ["w", "Weibchen"]]
    if k in KLEID: a["kl"] = [[x["kleid"], x["wer"], x["monate"]] for x in KLEID[k]]
    if k in SELTEN: a["selten"] = True
    a["satz"] = v["satz"]; aus[k] = a
Z = ",\n".join(f"{json.dumps(k)}: {json.dumps(v, ensure_ascii=False, separators=(',', ':'))}" for k, v in aus.items())
open(hier + "/../../js/szene-voegel-daten.js", "w").write('/* Erzeugt von tools/voegel/daten_bauen.py, nicht von Hand ändern. Quellen: tools/voegel/daten.json. Kennungen nie umbenennen (Sammlung).\n   n Name, l lateinisch, g Gruppe, m Monate, cm Länge, sw Spannweite, o Orte, j Häufigkeit je Monat, kl Kleider außer dem gewöhnlichen [Name, wer (m, w oder leer für beide), je Monat 0 nie, 1 Umfärbung, 2 alle], h je Tageszeit (Dämmerung, Morgen, Tag, Abend, Nacht), r See und Wiese */\nwindow.SzVogelArten = {\n' + Z + "\n};\n")
for k, l in KLEID.items():
    assert k in D, k
    for x in l: assert len(x["monate"]) == 12 and set(x["monate"]) <= set("012") and x["wer"] in ("", "m", "w"), (k, x)
print(len(aus), "Arten")
