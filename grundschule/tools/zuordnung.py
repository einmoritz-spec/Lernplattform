"""Zuordnung Thema -> Lehrplanknoten. Schreibt die Zeile `lehrplan:` in inhalte/<fach>/<id>.md neu.
Aufruf: python3 tools/zuordnung.py"""
import re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
Z = {
# ---------- Mathe
"zahlen-bis-20": "lsa-m12-zahl he-m-zahl th26-m-2 th10-m-2",
"zahlzerlegung": "lsa-m12-zahl lsa-m12-rechnen he-m-zahl th26-m-2 th26-m-3 th10-m-2 th10-m-4",
"einspluseins": "lsa-m12-rechnen he-m-zahl th26-m-3 th10-m-3 th10-m-4",
"zahlenraum-100": "lsa-m12-zahl he-m-zahl th26-m-2 th10-m-2",
"rechnen-bis-100": "lsa-m12-rechnen he-m-zahl th26-m-3 th10-m-5",
"einmaleins": "lsa-m12-rechnen lsa-m34-rechnen he-m-zahl th26-m-3 th10-m-3 th10-m-4",
"division": "lsa-m12-rechnen lsa-m34-rechnen he-m-zahl th26-m-3 th10-m-3 th10-m-4",
"rechengesetze": "lsa-m12-rechnen lsa-m34-rechnen he-m-zahl he-m-muster th26-m-3 th26-m-7 th10-m-3",
"zahlenraum-1000": "lsa-m34-zahl he-m-zahl th26-m-2 th10-m-2",
"halbschriftlich": "lsa-m34-rechnen he-m-zahl th26-m-3 th10-m-5",
"schriftliche-addition": "lsa-m34-rechnen he-m-zahl th26-m-3 th10-m-6",
"schriftliche-subtraktion": "lsa-m34-rechnen he-m-zahl th26-m-3 th10-m-6",
"roemische-zahlen": "lsa-m34-zahl he-m-zahl th10-m-2",
"zahlenraum-million": "lsa-m34-zahl he-m-zahl th26-m-2 th10-m-2",
"schriftliche-multiplikation": "lsa-m34-rechnen he-m-zahl th26-m-3 th10-m-6",
"schriftliche-division": "lsa-m34-rechnen he-m-zahl th26-m-3 th10-m-6",
"teilbarkeit": "lsa-m34-zahl he-m-zahl th26-m-2 th10-m-2",
"sachaufgaben": "lsa-m12-kontext lsa-m34-kontext lsa-m12-gkontext lsa-m34-gkontext he-m-zahl he-m-kompetenzen th26-m-4 th26-m-13 th10-m-7",
"orientierung-raum": "lsa-m12-raum lsa-m34-raum he-m-raum th26-m-16 th10-m-14",
"ebene-figuren": "lsa-m12-figuren lsa-m34-figuren he-m-raum th26-m-17 th10-m-16",
"koerper": "lsa-m12-figuren lsa-m34-figuren he-m-raum th26-m-17 th10-m-15",
"symmetrie": "lsa-m12-abb lsa-m34-abb he-m-raum th26-m-18 th10-m-17",
"wuerfelgebaeude": "lsa-m12-raum lsa-m34-raum he-m-raum th26-m-16 th26-m-17 th10-m-14 th10-m-15",
"koerpernetze": "lsa-m34-raum lsa-m34-figuren he-m-raum th26-m-17 th10-m-15",
"geodreieck-zirkel": "lsa-m34-figuren he-m-raum th26-m-17 th10-m-18",
"umfang-flaeche": "lsa-m34-figuren lsa-m34-messen he-m-raum he-m-groessen th26-m-17 th10-m-16",
"vergroessern-parkette": "lsa-m34-abb he-m-raum he-m-muster th26-m-18 th10-m-17",
"geld": "lsa-m12-groessen lsa-m12-messen lsa-m34-messen he-m-groessen th26-m-11 th26-m-12 th10-m-10 th10-m-11",
"zeit-uhr": "lsa-m12-groessen lsa-m12-messen lsa-m34-messen he-m-groessen th26-m-11 th26-m-12 th10-m-10 th10-m-11",
"laengen": "lsa-m12-groessen lsa-m12-messen lsa-m34-groessen lsa-m34-messen he-m-groessen th26-m-11 th26-m-12 th10-m-10 th10-m-11",
"gewichte": "lsa-m34-groessen lsa-m34-messen he-m-groessen th26-m-11 th26-m-12 th10-m-10 th10-m-11",
"hohlmasse": "lsa-m34-groessen lsa-m34-messen he-m-groessen th26-m-11 th26-m-12 th10-m-10 th10-m-11",
"brueche-komma": "lsa-m34-groessen lsa-m34-gkontext he-m-groessen th26-m-11 th26-m-12 th10-m-11",
"muster-folgen": "lsa-m12-muster lsa-m34-muster he-m-muster th26-m-7 th10-m-2 th10-m-5",
"zahlenmauern": "lsa-m12-muster lsa-m12-funk lsa-m34-muster he-m-muster th26-m-7 th10-m-5",
"zuordnungen": "lsa-m12-funk lsa-m34-funk he-m-muster th26-m-8 th10-m-7",
"programmieren": "lsa-m34-muster he-m-muster th26-m-7",
"daten-diagramme": "lsa-m12-daten lsa-m34-daten he-m-daten th26-m-21 th10-m-7",
"kombinatorik": "lsa-m12-kombi lsa-m34-kombi he-m-daten th26-m-21 th10-m-7",
"zufall": "lsa-m12-zufall lsa-m34-zufall he-m-daten th26-m-22 th10-m-7",
# ---------- Deutsch
"gespraechsregeln": "lsa-d12-sprechen-mit lsa-d34-sprechen-mit lsa-d12-verstaendigung he-d-gespraeche he-d-gespraechskonventionen th26-d-3 th10-d-4",
"erzaehlen": "lsa-d12-sprechen-zu lsa-d12-sprechen-vor lsa-d34-sprechen-zu he-d-gespraeche he-d-gespraechsformen th26-d-2 th10-d-4",
"zuhoeren": "lsa-d12-zuhoeren lsa-d34-zuhoeren he-d-zuhoeren th26-d-6 th10-d-2",
"szenisches-spiel": "lsa-d12-sprechen-vor lsa-d34-sprechen-vor lsa-d34-verstaendigung he-d-produktiv th26-d-2 th26-d-praesentieren th10-d-4",
"vortragen": "lsa-d12-sprechen-vor lsa-d34-sprechen-vor he-d-redebeitraege he-d-gespraechsstrategien th26-d-2 th26-d-praesentieren th10-d-4",
"anlaute": "lsa-d12-strukturen lsa-d12-rs lsa-d12-lesen-basal th26-d-5 th26-d-14 th26-d-betrachten th10-d-2 th10-d-6",
"handschrift": "lsa-d12-schrift lsa-d34-schrift he-d-schreiben-texte th26-d-9 th10-d-8",
"schreibprozess": "lsa-d12-texte lsa-d34-texte he-d-schreiben-texte he-d-schreibstrategien th26-d-10 th10-d-8 he-d-schreiben-lernen",
"erzaehlung-schreiben": "lsa-d12-texte lsa-d34-texte he-d-schreiben-texte he-d-schreibformen th26-d-10 th10-d-8",
"beschreiben": "lsa-d12-texte lsa-d34-texte he-d-schreibformen th26-d-10 th10-d-8",
"brief": "lsa-d34-texte he-d-schreibformen th26-d-10 th26-d-12 th10-d-8",
"kreatives-schreiben": "lsa-d12-texte lsa-d34-texte he-d-schreibformen he-d-produktiv th26-d-10 th26-d-experimentieren th10-d-8",
"digital-schreiben": "lsa-d34-schrift lsa-d34-texte he-d-schreiben-texte th26-d-10 th26-d-12 th10-d-8",
"rechtschreibstrategien": "lsa-d12-rs lsa-d34-rs he-d-schreibnormen he-d-schreiben-texte th26-d-11 th26-d-einsichten th10-d-8",
"grossschreibung": "lsa-d12-rs lsa-d34-rs he-d-schreibnormen th26-d-11 th10-d-8",
"doppelkonsonant-dehnung": "lsa-d34-rs he-d-schreibnormen th26-d-11 th26-d-betrachten th10-d-8",
"woerterbuch": "lsa-d12-strukturen lsa-d34-rs lsa-d34-strukturen he-d-schreibnormen th26-d-11 th26-d-betrachten th10-d-8",
"satzzeichen": "lsa-d12-rs lsa-d34-rs lsa-d34-strukturen he-d-schreibnormen th26-d-experimentieren th26-d-fachwortschatz th10-d-8",
"s-laute": "lsa-d34-rs he-d-schreibnormen th26-d-11 th10-d-8",
"lesen-lernen": "lsa-d12-lesen-basal lsa-d12-strukturen he-d-rezipieren he-d-12-1 th26-d-14 th10-d-6",
"vorlesen": "lsa-d12-lesen-basal lsa-d34-lesen-basal he-d-redebeitraege th26-d-14 th26-d-praesentieren th10-d-6",
"lesestrategien": "lsa-d12-lesen-verstehen lsa-d34-lesen-verstehen he-d-lesestrategien he-d-rezipieren th26-d-15 th10-d-6",
"maerchen": "lsa-d12-textwissen lsa-d34-textwissen he-d-textformen he-d-lesarten th26-d-textwissen th10-d-6",
"gedichte": "lsa-d12-textwissen lsa-d34-textwissen lsa-d34-sprechen-vor he-d-textformen he-d-redebeitraege th26-d-textwissen th26-d-praesentieren th10-d-6",
"kinderbuch": "lsa-d12-erschliessen lsa-d34-erschliessen lsa-d34-medien he-d-lese-erwartung he-d-rezipieren th26-d-mediennutzen th26-d-praesentieren th10-d-6",
"comics": "lsa-d12-erschliessen lsa-d34-erschliessen lsa-d34-textwissen he-d-textformen th26-d-textwissen th26-d-mediennutzen th10-d-6",
"sachtexte": "lsa-d34-lesen-verstehen lsa-d34-erschliessen lsa-d34-textwissen he-d-rezipieren he-d-textformen th26-d-15 th26-d-mediennutzen th10-d-6 he-d-schreiben-lernen",
"fabeln-sagen": "lsa-d34-textwissen he-d-textformen th26-d-textwissen th10-d-6",
"medien": "lsa-d12-medien lsa-d34-medien lsa-d34-erschliessen he-d-textformen he-d-produktiv th26-d-medienangebot th26-d-mediennutzen th10-d-2 th10-d-6",
"nomen": "lsa-d12-strukturen lsa-d34-strukturen he-d-sprachformen he-d-strukturen th26-d-einsichten th26-d-fachwortschatz th10-d-10",
"satzarten": "lsa-d12-strukturen lsa-d34-strukturen he-d-sprachformen th26-d-einsichten th26-d-fachwortschatz th10-d-10",
"verben": "lsa-d12-strukturen lsa-d34-strukturen he-d-sprachformen he-d-strukturen th26-d-einsichten th26-d-fachwortschatz th10-d-10",
"adjektive": "lsa-d34-strukturen he-d-sprachformen th26-d-einsichten th26-d-fachwortschatz th10-d-10",
"wortfamilien": "lsa-d12-strukturen lsa-d34-strukturen lsa-d34-rs he-d-sprachmittel he-d-analyse th26-d-betrachten th26-d-einsichten th10-d-10",
"pronomen": "lsa-d34-strukturen he-d-sprachformen th26-d-fachwortschatz th10-d-10",
"satzglieder": "lsa-d34-strukturen he-d-sprachformen he-d-analyse th26-d-betrachten th26-d-einsichten th26-d-fachwortschatz th10-d-10",
"sprachvielfalt": "lsa-d12-verstaendigung lsa-d34-verstaendigung he-d-sprachmittel he-d-sprachnormen th26-d-5 th26-d-7 th10-d-10",
# ---------- Sachunterricht
"pflanzen-wachstum": "lsa-s12-tiere he-s-natur th26-s-2 th15-s-5 th15-s-6 he-s-dokumentieren he-s-erkunden",
"fruehblueher": "lsa-s12-tiere he-s-natur th26-s-2 th15-s-6",
"baeume": "lsa-s12-tiere he-s-natur th26-s-3 th15-s-5",
"tiere-winter": "lsa-s12-tiere he-s-natur th26-s-2 th15-s-4",
"voegel": "lsa-s12-tiere lsa-s34-vielfalt he-s-natur th26-s-2 th15-s-4",
"haustiere": "lsa-s12-tiere lsa-s34-vielfalt he-s-natur th26-s-2 th15-s-4",
"wiese": "lsa-s34-vielfalt he-s-natur th26-s-2 th15-s-6",
"insekten-bienen": "lsa-s34-vielfalt he-s-natur th26-s-2 th15-s-4 th15-s-6",
"schmetterlinge": "lsa-s34-vielfalt he-s-natur th26-s-2 th15-s-4 th15-s-6",
"tierspuren": "lsa-s12-tiere lsa-s34-vielfalt he-s-natur he-s-erkunden th26-s-2 th15-s-4 th15-s-5",
"wald": "lsa-s34-vielfalt he-s-natur th26-s-3 th15-s-5 th15-s-6",
"gewaesser": "lsa-s34-vielfalt he-s-natur th26-s-4 th15-s-6",
"nahrungskette": "lsa-s34-vielfalt he-s-natur th26-s-3 th26-s-4 th15-s-6",
"nutzpflanzen": "lsa-s12-tiere lsa-s34-konsum he-s-natur th26-s-2 th15-s-6",
"koerper-sinne": "lsa-s12-koerper he-s-natur th26-s-1 th15-s-2",
"zaehne": "lsa-s12-koerper he-s-natur th26-s-1 th26-s-5 th15-s-2",
"ernaehrung": "lsa-s12-koerper lsa-s34-mensch he-s-natur th26-s-5 th15-s-2 he-s-beurteilen",
"mein-koerper": "lsa-s12-koerper he-s-natur th26-s-1 th26-s-5 th15-s-2",
"erste-hilfe": "lsa-s34-mensch he-s-natur th26-s-6 th15-s-2 th15-s-22",
"skelett-bewegung": "lsa-s34-mensch he-s-natur th26-s-1 th26-s-5 th15-s-2",
"pubertaet": "lsa-s34-mensch he-s-natur th26-s-1 th15-s-2",
"steine": "lsa-s34-region he-s-natur he-s-erkunden th15-s-12",
"sternenhimmel": "lsa-s34-region he-s-natur he-s-erkunden th15-s-15",
"wetter": "lsa-s12-natur he-s-natur th26-s-7 th15-s-8 he-s-dokumentieren he-s-darstellen",
"wasser": "lsa-s12-natur he-s-natur th26-s-8 th26-s-9 th15-s-9 he-s-erkunden",
"luft": "lsa-s34-energie he-s-natur th26-s-8 th15-s-10 he-s-erkunden",
"schwimmen-sinken": "lsa-s12-stoffe he-s-natur th26-s-8 th15-s-9 th15-s-12 he-s-erkunden",
"magnetismus": "lsa-s34-energie he-s-natur he-s-technik th26-s-8 th15-s-12 he-s-erkunden",
"stoffe": "lsa-s12-stoffe he-s-natur th26-s-8 th15-s-12 he-s-erkunden",
"schall": "lsa-s34-energie he-s-natur th26-s-8 th15-s-11 he-s-erkunden",
"licht-schatten": "lsa-s12-natur he-s-natur th26-s-8 he-s-erkunden",
"muell": "lsa-s12-stoffe lsa-s34-konsum he-s-natur he-s-gesellschaft th26-s-9 th15-s-12 he-s-beurteilen",
"sonnensystem": "lsa-s12-natur he-s-natur th26-s-12 th15-s-15",
"feuer": "lsa-s34-energie he-s-natur th26-s-8 th26-s-6 th15-s-10 th15-s-12",
"strom": "lsa-s34-energie he-s-technik th26-s-11 th15-s-12 he-s-planen",
"energie": "lsa-s34-energie lsa-s34-konsum he-s-technik he-s-natur th26-s-9 th15-s-12",
"hebel": "lsa-s34-energie he-s-technik th26-s-11 th15-s-12 he-s-planen",
"schulweg": "lsa-s12-umgebung lsa-s12-verkehr he-s-raum th26-s-19 th26-s-20 th15-s-17",
"plaene-karten": "lsa-s12-umgebung lsa-s34-bundesland he-s-raum th26-s-17 th15-s-15 th15-s-18 he-s-darstellen",
"fahrrad": "lsa-s34-verkehr he-s-raum he-s-technik th26-s-19 th26-s-20 th15-s-17",
"kompass": "lsa-s34-bundesland he-s-raum th26-s-17 th15-s-15 th15-s-18",
"bundesland-he": "he-s-raum he-s-zeit",
"bundesland-th": "th26-s-15 th26-s-17 th15-s-18",
"bundesland-lsa": "lsa-s34-bundesland lsa-s34-region",
"zeit-kalender": "lsa-s12-lebensgeschichte he-s-zeit th26-s-12 th15-s-15",
"lebensgeschichte": "lsa-s12-lebensgeschichte he-s-zeit th26-s-13 th26-s-12 th15-s-15",
"frueher-heute": "lsa-s12-kindheit lsa-s34-erfindungen he-s-zeit th26-s-13 th15-s-15 he-s-beurteilen",
"ortsgeschichte": "lsa-s34-region he-s-zeit th26-s-13 th26-s-15 th26-s-18 th15-s-18",
"bionik": "th26-s-10 lsa-s34-erfindungen lsa-s34-vielfalt he-s-technik he-s-natur",
"erfindungen": "lsa-s34-erfindungen he-s-technik he-s-zeit th26-s-14 th26-s-12 th15-s-12 he-s-planen",
"klassengemeinschaft": "lsa-s34-demokratie he-s-gesellschaft th26-s-22 th26-s-23 th15-s-17 he-s-darstellen",
"kinderrechte": "lsa-s12-kinderrechte he-s-gesellschaft th26-s-22 th26-s-18 th15-s-20",
"berufe": "lsa-s12-arbeit he-s-gesellschaft th26-s-28 th26-s-21 th15-s-22",
"hilfe-institutionen": "lsa-s12-arbeit he-s-gesellschaft th26-s-24 th26-s-6 th15-s-22",
"nachhaltigkeit": "lsa-s34-konsum he-s-gesellschaft th26-s-26 he-s-beurteilen",
"konsum-werbung": "lsa-s12-arbeit lsa-s34-konsum he-s-gesellschaft th26-s-25 th15-s-23 he-s-beurteilen",
"vielfalt": "lsa-s12-koerper lsa-s34-demokratie he-s-gesellschaft th26-s-27 th15-s-20",
"demokratie": "lsa-s34-demokratie he-s-gesellschaft th26-s-24 th26-s-22 th26-s-18 th26-s-23 th15-s-17 th15-s-20 he-s-beurteilen",
"medien-nutzung": "lsa-s34-digital he-s-gesellschaft th26-s-16 th26-s-11 th15-s-23 he-s-beurteilen",
"internet": "lsa-s34-digital he-s-technik th26-s-16 th15-s-23",
}
# Perspektivrahmen Sachunterricht (GDSU): zusätzliche Verweise, werden an die vorhandene `lehrplan:`-Zeile angehängt
PR = {
"pflanzen-wachstum": [
"pr-nawi-tb4",
"pr-nawi-tb5",
"pr-nawi-dah2",
"pr-ls-nawi12"
],
"fruehblueher": [
"pr-nawi-tb4",
"pr-nawi-tb5"
],
"baeume": [
"pr-nawi-tb4",
"pr-nawi-tb5",
"pr-ls-nawi12"
],
"tiere-winter": [
"pr-nawi-tb4",
"pr-nawi-tb5",
"pr-geo-tb1"
],
"voegel": [
"pr-nawi-tb4",
"pr-nawi-tb5"
],
"haustiere": [
"pr-nawi-tb4",
"pr-nawi-tb5"
],
"wiese": [
"pr-nawi-tb4",
"pr-nawi-tb5"
],
"insekten-bienen": [
"pr-nawi-tb4",
"pr-nawi-tb5"
],
"schmetterlinge": [
"pr-nawi-tb4",
"pr-nawi-tb5"
],
"tierspuren": [
"pr-nawi-tb4",
"pr-nawi-tb5"
],
"wald": [
"pr-nawi-tb4",
"pr-nawi-tb5",
"pr-geo-tb2"
],
"gewaesser": [
"pr-nawi-tb4",
"pr-nawi-tb5",
"pr-geo-tb2",
"pr-ls-nawi34"
],
"nahrungskette": [
"pr-nawi-tb5",
"pr-nawi-dah3"
],
"nutzpflanzen": [
"pr-nawi-tb4",
"pr-nawi-tb5",
"pr-ne"
],
"koerper-sinne": [
"pr-nawi-tb4"
],
"zaehne": [
"pr-ges"
],
"ernaehrung": [
"pr-ges",
"pr-sowi-tb4",
"pr-ls-ges"
],
"mein-koerper": [
"pr-nawi-tb4",
"pr-ges"
],
"erste-hilfe": [
"pr-ges"
],
"skelett-bewegung": [
"pr-nawi-tb4",
"pr-ges"
],
"pubertaet": [
"pr-sowi-tb6"
],
"steine": [
"pr-geo-tb1",
"pr-geo-tb4"
],
"sternenhimmel": [
"pr-geo-tb1",
"pr-geo-tb4"
],
"wetter": [
"pr-geo-tb1",
"pr-nawi-tb3",
"pr-nawi-dah2"
],
"wasser": [
"pr-nawi-tb1",
"pr-nawi-tb3",
"pr-geo-tb1",
"pr-ne"
],
"luft": [
"pr-nawi-tb1",
"pr-nawi-tb3"
],
"schwimmen-sinken": [
"pr-nawi-tb1",
"pr-nawi-tb3",
"pr-nawi-dah2"
],
"magnetismus": [
"pr-nawi-tb1",
"pr-nawi-tb3"
],
"stoffe": [
"pr-nawi-tb1",
"pr-nawi-dah1"
],
"schall": [
"pr-nawi-tb3"
],
"licht-schatten": [
"pr-nawi-tb3"
],
"muell": [
"pr-ne",
"pr-geo-tb2",
"pr-sowi-tb3",
"pr-sowi-tb4"
],
"sonnensystem": [
"pr-nawi-tb3",
"pr-geo-tb1",
"pr-ls-geo34"
],
"feuer": [
"pr-nawi-tb2",
"pr-nawi-tb1"
],
"strom": [
"pr-te-tb4",
"pr-nawi-tb1",
"pr-nawi-tb3",
"pr-te-dah1"
],
"energie": [
"pr-te-tb4",
"pr-nawi-tb2",
"pr-nawi-tb3",
"pr-ne"
],
"hebel": [
"pr-te-tb1",
"pr-te-tb2",
"pr-nawi-tb3"
],
"schulweg": [
"pr-mob",
"pr-geo-dah2",
"pr-geo-dah3",
"pr-ls-geo12",
"pr-ls-mob"
],
"plaene-karten": [
"pr-geo-dah3",
"pr-geo-tb3",
"pr-ls-geo12"
],
"fahrrad": [
"pr-mob",
"pr-te-tb2"
],
"kompass": [
"pr-geo-dah3"
],
"bundesland-he": [
"pr-geo-tb3",
"pr-geo-tb4"
],
"bundesland-th": [
"pr-geo-tb3",
"pr-geo-tb4"
],
"bundesland-lsa": [
"pr-geo-tb3",
"pr-geo-tb4"
],
"zeit-kalender": [
"pr-hist-tb1"
],
"lebensgeschichte": [
"pr-hist-tb1",
"pr-hist-tb3",
"pr-hist-dah3"
],
"frueher-heute": [
"pr-hist-tb2",
"pr-hist-tb3",
"pr-hist-dah2",
"pr-ls-hist12"
],
"ortsgeschichte": [
"pr-hist-tb3",
"pr-hist-dah1",
"pr-hist-dah2",
"pr-geo-tb4",
"pr-ls-hist34"
],
"bionik": [
"pr-te-tb5",
"pr-te-tb1"
],
"erfindungen": [
"pr-te-tb5",
"pr-hist-tb3"
],
"klassengemeinschaft": [
"pr-sowi-tb3",
"pr-sowi-dah1",
"pr-sowi-dah2"
],
"kinderrechte": [
"pr-sowi-tb1",
"pr-sowi-tb3"
],
"berufe": [
"pr-te-tb3",
"pr-sowi-tb5"
],
"hilfe-institutionen": [
"pr-sowi-tb1",
"pr-sowi-tb3",
"pr-sowi-tb5"
],
"nachhaltigkeit": [
"pr-ne",
"pr-sowi-tb3",
"pr-geo-tb2"
],
"konsum-werbung": [
"pr-sowi-tb4",
"pr-med",
"pr-ne"
],
"vielfalt": [
"pr-sowi-tb6",
"pr-sowi-dah5",
"pr-hist-tb2"
],
"demokratie": [
"pr-sowi-tb1",
"pr-sowi-tb2",
"pr-sowi-dah1",
"pr-sowi-dah3",
"pr-ls-sowi12",
"pr-ls-sowi34"
],
"medien-nutzung": [
"pr-med",
"pr-sowi-tb4"
],
"internet": [
"pr-med",
"pr-ls-med"
],
"aussaat-keimung": [
"pr-nawi-tb4",
"pr-nawi-tb5",
"pr-nawi-dah2"
],
"blumen-zierpflanzen": [
"pr-nawi-tb4"
],
"boden-kompost": [
"pr-nawi-tb5",
"pr-geo-tb1",
"pr-ne"
],
"ernte-verwertung": [
"pr-ges",
"pr-ne",
"pr-nawi-tb5"
],
"faerbe-faser-oelpflanzen": [
"pr-nawi-tb5",
"pr-ne"
],
"forschen-im-garten": [
"pr-nawi-dah1",
"pr-nawi-dah2"
],
"gaertnern-ohne-garten": [
"pr-nawi-tb4"
],
"garten-sinne": [
"pr-nawi-tb4"
],
"gartenarten": [
"pr-geo-tb2",
"pr-hist-tb3"
],
"gartengeraete": [
"pr-te-tb2"
],
"gartenjahr-klima": [
"pr-geo-tb1",
"pr-nawi-tb5"
],
"gemueseanbau": [
"pr-nawi-tb4",
"pr-nawi-tb5",
"pr-ges"
],
"kletterpflanzen": [
"pr-nawi-tb4",
"pr-nawi-tb5"
],
"kraeuter-wildpflanzen": [
"pr-nawi-tb4",
"pr-nawi-tb5"
],
"lebensraeume-biotope": [
"pr-nawi-tb5"
],
"nuetzlinge": [
"pr-nawi-tb5"
],
"obst-beeren": [
"pr-nawi-tb4",
"pr-ges"
],
"saatgut-vermehrung": [
"pr-nawi-tb4",
"pr-nawi-tb5"
],
"schulgarten-gestalten": [
"pr-geo-tb2",
"pr-sowi-dah6"
],
"bohren-nageln-leimen": [
"pr-te-tb2",
"pr-te-dah1",
"pr-ls-te12"
],
"buchbinden": [
"pr-te-dah1",
"pr-te-tb2"
],
"energie-kraftwerk": [
"pr-te-tb4",
"pr-ne"
],
"fahrzeugbau": [
"pr-te-dah1",
"pr-te-tb2",
"pr-mob",
"pr-ls-te12"
],
"falten-falzen": [
"pr-te-tb1",
"pr-te-dah1"
],
"fasern-faeden": [
"pr-nawi-tb1",
"pr-te-tb3",
"pr-ls-ne"
],
"filzen": [
"pr-te-dah1",
"pr-nawi-tb1"
],
"foerdertechnik": [
"pr-te-tb2"
],
"grafisch-programmieren": [
"pr-med",
"pr-te-dah3"
],
"holz-baum-brett": [
"pr-nawi-tb1",
"pr-te-tb2"
],
"kleisterpapier-schoepfen": [
"pr-te-dah1",
"pr-te-tb5",
"pr-nawi-tb1"
],
"knoten-flechten": [
"pr-te-dah1"
],
"konstruktionen": [
"pr-te-tb1",
"pr-ls-te34"
],
"messen-anreissen": [
"pr-te-dah1",
"pr-te-tb2"
],
"motor-getriebe": [
"pr-te-tb2",
"pr-te-tb4"
],
"naehen-sticken": [
"pr-te-dah1",
"pr-te-tb2"
],
"oberflaechen": [
"pr-nawi-tb1",
"pr-te-dah1"
],
"papier-sorten": [
"pr-nawi-tb1",
"pr-te-tb5"
],
"planen-orientierungshilfen": [
"pr-te-dah1",
"pr-te-dah5"
],
"praesentieren-bewerten": [
"pr-te-dah4",
"pr-te-dah5"
],
"roboterspiel-algorithmen": [
"pr-med",
"pr-te-dah3"
],
"saegen-feilen-schleifen": [
"pr-te-tb2",
"pr-ls-te12"
],
"schneiden-kleben": [
"pr-te-tb2",
"pr-te-dah1"
],
"stromkreis-modell": [
"pr-te-tb4",
"pr-nawi-tb3"
],
"weben": [
"pr-te-tb2",
"pr-te-dah1",
"pr-hist-tb3"
],
"werkraum-sicherheit": [
"pr-te-dah3",
"pr-te-tb2",
"pr-ls-te12"
]
}

# Nachträge nach Textprüfung (Knoten ohne Thema)
for _k, _v in {"konsum-werbung": ["pr-sowi-dah4"], "berufe": ["pr-sowi-dah4", "pr-te-dah2"], "muell": ["pr-nawi-dah4"], "energie": ["pr-nawi-dah4"],
               "forschen-im-garten": ["pr-nawi-dah5"], "plaene-karten": ["pr-geo-dah1"], "sonnensystem": ["pr-geo-dah1"], "schulweg": ["pr-geo-dah1"],
               "bundesland-he": ["pr-geo-dah4"], "bundesland-th": ["pr-geo-dah4"], "bundesland-lsa": ["pr-geo-dah4"], "schulgarten-gestalten": ["pr-geo-dah4"],
               "frueher-heute": ["pr-hist-tb4"], "ortsgeschichte": ["pr-hist-tb4"], "motor-getriebe": ["pr-te-dah2"], "foerdertechnik": ["pr-te-dah2"], "hebel": ["pr-te-dah2"]}.items():
    PR[_k] = PR.get(_k, []) + [x for x in _v if x not in PR.get(_k, [])]

# KMK-Bildungsstandards Primarbereich (Mathe: kmk-m-…, Deutsch: kmk-d-…); Kürzel = Knoten-id ohne Präfix
KMK_M = {
"brueche-komma": "gm1 gm2", "daten-diagramme": "dz1 p5", "division": "zo2", "ebene-figuren": "rf2", "einmaleins": "zo2", "einspluseins": "zo2",
"geld": "gm1 gm2 gm3", "geodreieck-zirkel": "rf2 p6", "gewichte": "gm1 gm2 gm3", "halbschriftlich": "zo2", "hohlmasse": "gm1 gm2",
"koerper": "rf2", "koerpernetze": "rf1 rf2", "kombinatorik": "dz1 p3", "laengen": "gm1 gm2 gm3", "muster-folgen": "ms1 p3",
"orientierung-raum": "rf1", "programmieren": "ms1 p6", "rechengesetze": "zo2 ms1 p1", "rechnen-bis-100": "zo2", "roemische-zahlen": "zo1",
"sachaufgaben": "zo3 gm3 p2 p4", "schriftliche-addition": "zo2", "schriftliche-division": "zo2", "schriftliche-multiplikation": "zo2",
"schriftliche-subtraktion": "zo2", "symmetrie": "rf3", "teilbarkeit": "ms1", "umfang-flaeche": "rf2 gm2", "vergroessern-parkette": "rf3",
"wuerfelgebaeude": "rf1", "zahlen-bis-20": "zo1", "zahlenmauern": "ms1 p2 p3", "zahlenraum-100": "zo1", "zahlenraum-1000": "zo1",
"zahlenraum-million": "zo1 zo3", "zahlzerlegung": "zo1 zo2", "zeit-uhr": "gm1 gm2 gm3", "zufall": "dz2", "zuordnungen": "ms2 p5",
}
KMK_D = {
"adjektive": "su2 a1", "anlaute": "sc2 le1 a1", "beschreiben": "sc5 sz1", "brief": "sc5", "comics": "tm1 tm3 le3",
"digital-schreiben": "sc1 sc4 sc5 sc6 tm4", "doppelkonsonant-dehnung": "sc2 su2", "erzaehlen": "sz1", "erzaehlung-schreiben": "sc4 sc5 sc6",
"fabeln-sagen": "tm1 tm3", "gedichte": "tm1 tm3 tm5", "gespraechsregeln": "sz2 sz3", "grossschreibung": "sc2 su2", "handschrift": "sc1",
"kinderbuch": "tm1 tm2 tm5", "kreatives-schreiben": "sc3 sc5", "lesen-lernen": "le1 le2", "lesestrategien": "le3 le4", "maerchen": "tm1 tm3",
"medien": "tm2 tm3 tm4", "nomen": "su2 a1", "pronomen": "su2 a1", "rechtschreibstrategien": "sc2 su2", "s-laute": "sc2", "sachtexte": "tm1 tm3 le2 le3",
"satzarten": "su2 a1", "satzglieder": "su2 a1", "satzzeichen": "sc2 su2 a1", "schreibprozess": "sc3 sc4 sc5 sc6", "sprachvielfalt": "su1",
"szenisches-spiel": "sz4 tm5", "verben": "su2 a1", "vorlesen": "le1 sz4 tm5", "vortragen": "sz4 tm5", "woerterbuch": "sc2 su2",
"wortfamilien": "su2 sc2 a1", "zuhoeren": "sz2 sz3",
}
for _d, _p in ((KMK_M, "kmk-m-"), (KMK_D, "kmk-d-")):
    for _k, _v in _d.items():
        PR[_k] = PR.get(_k, []) + [_p + x for x in _v.split()]

def main(Z=Z):
    for p in (ROOT / "inhalte").glob("*/*.md"):
        if p.stem not in Z and p.stem not in PR: continue
        t = p.read_text(encoding="utf-8")
        if p.stem in Z: alt = Z[p.stem].split()
        else:
            m = re.search(r"^lehrplan:(.*)$", t, flags=re.M)
            alt = [x for x in re.split(r"[,\s]+", m.group(1)) if x and not x.startswith("pr-")] if m else []
        ids = alt + [x for x in PR.get(p.stem, []) if x not in alt]
        neu = re.sub(r"^lehrplan:.*$", "lehrplan: " + ", ".join(ids), t, count=1, flags=re.M)
        if neu != t: p.write_text(neu, encoding="utf-8")
if __name__ == "__main__":
    main()
