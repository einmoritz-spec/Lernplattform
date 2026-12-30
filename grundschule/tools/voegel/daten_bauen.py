"""daten.json (Recherche mit Quellen) → js/szene-voegel-daten.js. Aufruf: python3 tools/voegel/daten_bauen.py (aus grundschule/)
ORTE: w schwimmt, u steht am Ufer im flachen Wasser, p Pfahl im See, b Boden der Wiese, z Zaunpfosten, a Ast am Rand, t Suche und Symbole, k klettert an Symbolen, l fliegt durch
Küste: kueste in daten.json (0 bis 3 für Meer, Spülsaum, Strand, Düne, Salzwiese, Himmel) und stufe (1 oft, 2 ab und zu, 3 selten).
wald in daten.json (0 bis 3): wie gern die Art auf der Waldlichtung ist
schilf in daten.json (0 bis 9) und sf: wie gern die Art im Schilf ist und auf welchen Plätzen (wasser, gasse, bucht, kante, schlamm, totholz, knick, halm, luft)
alpen in daten.json (0 bis 3) und plaetze_alpen: matte, fels, geroell, schnee, latsche, wipfel, wand, ufer, luft. Weicht der Kalender in den Bergen ab, steht er in monate_alpen, die Seltenheit dort in selten_alpen
fluss in daten.json (0 bis 3) und fl: ansitz, stein, kies, flach, schwimm, schilf, weide, steilwand, ufer, moos, hinten, wurzel, luft, grund (unter Wasser). selten_fluss gilt dort statt selten
Arten, die es nur in den Alpen gibt, haben bei see, wiese und wald 0 und keinen Eintrag in ORTE
selten (für See, Wiese und Wald): 1 ab und zu, 2 Glücksfall"""
import json, os
hier = os.path.dirname(os.path.abspath(__file__)); D = json.load(open(hier + "/daten.json")); KLEID = json.load(open(hier + "/kleider.json"))
ORTE = dict(l.split(":") for l in """wasserralle:u zwergdommel:u stockente:wl krickente:wl knaekente:w pfeifente:wl schnatterente:w spiessente:wl loeffelente:w brandgans:wl reiherente:w tafelente:w schellente:w kolbenente:w gaensesaeger:wl zwergsaeger:w
haubentaucher:w zwergtaucher:w blaesshuhn:w teichhuhn:w hoeckerschwan:wl graugans:wl kormoran:wpl graureiher:ubl silberreiher:ubl weissstorch:bl kranich:bl lachmoewe:wpl kiebitz:bl fasan:b
maeusebussard:zl rotmilan:l schwarzmilan:l turmfalke:zl seeadler:l fischadler:l sperber:al waldkauz:a schleiereule:zl buntspecht:k kuckuck:azl eisvogel:pa wiedehopf:b
blaumeise:ta kohlmeise:ta schwanzmeise:at kleiber:a rotkehlchen:taz amsel:tabz singdrossel:tab wacholderdrossel:bal star:bztl zaunkoenig:ta feldlerche:bz rabenkraehe:bzl elster:bzl eichelhaeher:al buchfink:ta bergfink:at gruenfink:ta stieglitz:taz erlenzeisig:at gimpel:at haussperling:tz goldammer:zt seidenschwanz:a
rauchschwalbe:lz mehlschwalbe:l mauersegler:l bachstelze:bt gebirgsstelze:p hausrotschwanz:tz gartenrotschwanz:taz neuntoeter:za pirol:a
mandarinente:w moorente:w eiderente:w mittelsaeger:w eisente:w trauerente:w kanadagans:wbl blaessgans:bl nonnengans:wbl ringelgans:wbl nilgans:wbl rostgans:wbl singschwan:wbl schwarzhalstaucher:w rothalstaucher:w sterntaucher:w
silbermoewe:wpl heringsmoewe:wpl mantelmoewe:wpl sturmmoewe:wpbl flussseeschwalbe:pl kuestenseeschwalbe:pl brandseeschwalbe:pl zwergseeschwalbe:l basstoelpel:l schwarzstorch:ubl loeffler:ubl
austernfischer:bpl alpenstrandlaeufer:ul sanderling:bl knutt:bl sandregenpfeifer:b flussregenpfeifer:u seeregenpfeifer:b kiebitzregenpfeifer:b goldregenpfeifer:bl steinwaelzer:bp rotschenkel:ubz flussuferlaeufer:up bekassine:u brachvogel:bl regenbrachvogel:bl pfuhlschnepfe:bl saebelschnaebler:ul
baumfalke:l wanderfalke:l habicht:al rohrweihe:l kornweihe:l steinadler:l uhu:a waldohreule:a steinkauz:z sumpfohreule:zl
gruenspecht:kb schwarzspecht:k kleinspecht:k gartenbaumlaeufer:k ringeltaube:abl tuerkentaube:tza dohle:tbl nebelkraehe:bzl saatkraehe:bl kolkrabe:bl tannenhaeher:a rebhuhn:b bienenfresser:zl uferschwalbe:l
bartmeise:tp blaukehlchen:tp braunkehlchen:z schwarzkehlchen:z steinschmaetzer:zb trauerschnaepper:at nachtigall:at feldsperling:tz fichtenkreuzschnabel:at haubenmeise:at tannenmeise:at heckenbraunelle:ta kernbeisser:at misteldrossel:abt rotdrossel:ab moenchsgrasmuecke:at zilpzalp:at wintergoldhaehnchen:at
raubwuerger:z rohrammer:tzp schafstelze:bz wasseramsel:p wiesenpieper:zb strandpieper:b bluthaenfling:zt schneeammer:b ohrenlerche:b
mittelspecht:k grauspecht:kb waldbaumlaeufer:k sperlingskauz:a raufusskauz:a waldschnepfe:bl auerhuhn:b haselhuhn:ab hohltaube:abl waldlaubsaenger:at sommergoldhaehnchen:at dreizehenspecht:k
rohrdommel:u teichrohrsaenger:t drosselrohrsaenger:t schilfrohrsaenger:t rohrschwirl:t beutelmeise:at
waldwasserlaeufer:u weidenmeise:at sumpfrohrsaenger:t grauschnaepper:a fitis:at""".split())
G = {"enten": "stockente krickente knaekente pfeifente schnatterente spiessente loeffelente brandgans reiherente tafelente schellente kolbenente gaensesaeger zwergsaeger mandarinente moorente eiderente mittelsaeger eisente trauerente", "wasser": "waldwasserlaeufer wasserralle zwergdommel haubentaucher zwergtaucher blaesshuhn teichhuhn hoeckerschwan graugans kormoran graureiher silberreiher rohrdommel weissstorch kranich lachmoewe kiebitz kanadagans blaessgans nonnengans ringelgans nilgans rostgans singschwan schwarzhalstaucher rothalstaucher sterntaucher silbermoewe heringsmoewe mantelmoewe sturmmoewe flussseeschwalbe kuestenseeschwalbe brandseeschwalbe zwergseeschwalbe basstoelpel schwarzstorch loeffler austernfischer alpenstrandlaeufer sanderling knutt sandregenpfeifer flussregenpfeifer seeregenpfeifer kiebitzregenpfeifer goldregenpfeifer steinwaelzer rotschenkel flussuferlaeufer bekassine brachvogel regenbrachvogel pfuhlschnepfe saebelschnaebler",
     "greif": "maeusebussard rotmilan schwarzmilan turmfalke seeadler fischadler sperber baumfalke wanderfalke habicht rohrweihe kornweihe steinadler bartgeier", "eulen": "waldkauz schleiereule uhu waldohreule steinkauz sumpfohreule sperlingskauz raufusskauz", "andere": "fasan buntspecht kuckuck eisvogel wiedehopf rabenkraehe elster eichelhaeher mauersegler rauchschwalbe mehlschwalbe uferschwalbe gruenspecht schwarzspecht kleinspecht ringeltaube tuerkentaube dohle nebelkraehe saatkraehe kolkrabe tannenhaeher rebhuhn bienenfresser mittelspecht grauspecht waldschnepfe auerhuhn haselhuhn hohltaube dreizehenspecht alpendohle alpenschneehuhn birkhuhn steinhuhn alpensegler felsenschwalbe"}
G = {a: g for g, l in G.items() for a in l.split()}
SELTEN = set("knaekente kolbenente zwergsaeger seeadler fischadler wiedehopf seidenschwanz eisvogel pirol schleiereule brandgans silberreiher".split())
fr = {os.path.basename(f)[:-5] for f in os.listdir(hier + "/../../bilder/voegel") if f.endswith("-w.webp")}
aus = {}
for k, v in D.items():
    a = {"n": v["name"], "l": v["latein"], "g": G.get(k, "sing"), "m": [i + 1 for i, x in enumerate(v["monate"]) if x], "cm": round(v["laenge"]), "sw": round(v["spannweite"]), "o": ORTE.get(k, ""), "j": "".join(map(str, v["monate"])), "h": "".join(str(v["zeit"][z]) for z in ("daemmerung", "morgen", "tag", "abend", "nacht")), "r": f"{v['see']}{v['wiese']}{v.get('wald', 0)}{v.get('alpen', 0)}{v.get('fluss', 0)}{v.get('schilf', 0)}"}
    if k in ("waldkauz", "schleiereule", "raufusskauz"): a["zeit"] = "nacht"
    if k + "-w" in fr: a["f"] = [["m", "Männchen"], ["w", "Weibchen"]]
    if k in KLEID: a["kl"] = [[x["kleid"], x["wer"], x["monate"]] for x in KLEID[k]]
    if v.get("selten") or k in SELTEN: a["selten"] = v.get("selten", 1)
    if v["trupp"][1] > 2: a["t"] = v["trupp"]
    if "sf" in v: a["sf"] = v["sf"]
    if "kueste" in v: a["ku"] = "".join(str(v["kueste"][x]) for x in ("meer", "spuelsaum", "strand", "duene", "salzwiese", "himmel")); a["ks"] = v["stufe"]
    if "monate_kueste" in v: a["kj"] = "".join(map(str, v["monate_kueste"])); a["m"] = [i + 1 for i in range(12) if v["monate"][i] or v["monate_kueste"][i]]
    if v.get("fluss"):
        a["fl"] = v["fl"]; assert set(a["fl"]) <= set("ansitz stein kies flach schwimm schilf weide steilwand ufer moos hinten wurzel luft grund".split()), k
        if "selten_fluss" in v: a["fs"] = v["selten_fluss"]
    if v.get("alpen"):
        a["al"] = v["plaetze_alpen"]; assert set(a["al"]) <= set("matte fels geroell schnee latsche wipfel wand ufer luft".split()), k
        if "monate_alpen" in v: a["aj"] = "".join(map(str, v["monate_alpen"])); a["as"] = v.get("selten_alpen", 0); a["m"] = [i + 1 for i in range(12) if i + 1 in a["m"] or v["monate_alpen"][i]]
    assert k in ORTE or v.get("alpen") and not (v["see"] or v["wiese"] or v.get("wald")), k
    a["satz"] = v["satz"]; aus[k] = a
Z = ",\n".join(f"{json.dumps(k)}: {json.dumps(v, ensure_ascii=False, separators=(',', ':'))}" for k, v in aus.items())
open(hier + "/../../js/szene-voegel-daten.js", "w").write('/* Erzeugt von tools/voegel/daten_bauen.py, nicht von Hand ändern. Quellen: tools/voegel/daten.json. Kennungen nie umbenennen (Sammlung).\n   n Name, l lateinisch, g Gruppe, m Monate, cm Länge, sw Spannweite, o Orte, j Häufigkeit je Monat, kl Kleider außer dem gewöhnlichen [Name, wer (m, w oder leer für beide), je Monat 0 nie, 1 Umfärbung, 2 alle], h je Tageszeit (Dämmerung, Morgen, Tag, Abend, Nacht), r See, Wiese, Wald, Alpen, Fluss (je 0 bis 3), Wald und Schilf (0 bis 9), sf Plätze im Schilf, al Plätze in den Alpen, aj Häufigkeit je Monat und as Seltenheit dort, wenn sie abweichen (as 0 häufig, sonst wie selten), selten 1 ab und zu oder 2 Glücksfall, t Truppgröße, ku Küste (Meer, Spülsaum, Strand, Düne, Salzwiese, Himmel), ks dort 1 oft bis 3 selten, kj Häufigkeit je Monat an der Küste */\nwindow.SzVogelArten = {\n' + Z + "\n};\n")
for k, l in KLEID.items():
    assert k in D, k
    for x in l: assert len(x["monate"]) == 12 and set(x["monate"]) <= set("012") and x["wer"] in ("", "m", "w"), (k, x)
print(len(aus), "Arten")
