/* Arbeitsblatt – passende Bausteine zu jedem Portal-Thema (für die Themenseiten) */
(() => {
"use strict";
const { B, mischen } = AB;

/* Wortschätze (js/blatt/woerter) zu Themen des Portals */
const WORTTHEMEN = {
  "sachunterricht/voegel": ["voegel"], "sachunterricht/wald": ["wald", "baeume"], "sachunterricht/baeume": ["baeume"],
  "sachunterricht/wiese": ["wiese", "blumen"], "sachunterricht/insekten-bienen": ["wiese"], "sachunterricht/haustiere": ["haustiere"], "sachunterricht/landwirtschaft": ["bauernhof"],
  "sachunterricht/tiere-winter": ["winter", "wald"], "sachunterricht/gewaesser": ["teich"], "sachunterricht/wasser": ["wasser"],
  "sachunterricht/wetter": ["wetter"], "sachunterricht/sonnensystem": ["weltall"], "sachunterricht/feuer": ["feuer"],
  "sachunterricht/strom": ["strom"], "sachunterricht/magnetismus": ["strom"], "sachunterricht/muell": ["umwelt"],
  "sachunterricht/ernaehrung": ["essen", "obst", "gemuese"], "sachunterricht/obst-gemuese": ["obst", "gemuese"], "sachunterricht/kochen": ["kueche", "essen"], "sachunterricht/getreide-brot": ["essen"], "sachunterricht/koerper-sinne": ["sinne"], "sachunterricht/mein-koerper": ["koerper"],
  "sachunterricht/skelett-bewegung": ["koerper"], "sachunterricht/zaehne": ["gesundheit"], "sachunterricht/berufe": ["berufe"],
  "sachunterricht/fahrrad": ["verkehr"], "sachunterricht/schulweg": ["verkehr"], "sachunterricht/zeit-kalender": ["zeit"],
  "sachunterricht/fruehblueher": ["fruehling", "blumen"], "sachunterricht/pflanzen-wachstum": ["pflanzenteile"], "sachunterricht/fotosynthese": ["pflanzenteile"],
  "sachunterricht/nutzpflanzen": ["gemuese", "obst"], "sachunterricht/erste-hilfe": ["gesundheit"], "sachunterricht/nahrungskette": ["wald", "wiese"],
  "sachunterricht/klassengemeinschaft": ["gefuehle"], "sachunterricht/stoffe": ["kueche"], "sachunterricht/energie": ["strom"],
  "schulgarten/gemueseanbau": ["gemuese", "beetpflege"], "schulgarten/obst-beeren": ["obst"], "schulgarten/blumen-zierpflanzen": ["blumen"], "schulgarten/kletterpflanzen": ["garten", "blumen"], "schulgarten/faerbe-faser-oelpflanzen": ["garten", "blumen"], "schulgarten/gartenjahr-klima": [["gartenjahr", { modus: "wasser" }, "Wasserkreislauf beschriften"], ["gartenjahr", { modus: "kaefer" }, "Entwicklung des Marienkäfers"]],
  "schulgarten/gaertnern-ohne-garten": [["hochbeet", { modus: "schichten" }, "Hochbeet-Schichten beschriften"], ["hochbeet", { modus: "quadrate", n: 4 }, "Rechnen mit Pflanzquadraten"], ["hochbeet", { modus: "plan" }, "Beet mit Pflanzquadraten planen"]],
  "schulgarten/lebensraeume-biotope": ["garten"],
  "schulgarten/kraeuter-wildpflanzen": ["garten", "blumen"], "schulgarten/gartengeraete": ["gartengeraete", "garten"], "schulgarten/schulgarten-gestalten": ["garten"],
  "schulgarten/nuetzlinge": ["wiese"], "schulgarten/aussaat-keimung": ["pflanzenteile", "garten"], "schulgarten/ernte-verwertung": ["gemuese", "obst"],
  "schulgarten/gartenjahr-klima": ["fruehling", "sommer", "herbst", "winter"], "schulgarten/boden-kompost": ["garten", "umwelt"],
  "schulgarten/saatgut-vermehrung": ["pflanzenteile"], "schulgarten/gartenarten": ["garten"], "schulgarten/garten-sinne": ["garten", "blumen"], "schulgarten/forschen-im-garten": ["pflanzenteile", "garten"], "schulgarten/gaertnern-ohne-garten": ["garten", "gemuese"],
  "deutsch/maerchen": ["maerchen"], "deutsch/fabeln-sagen": ["maerchen", "ritter"], "deutsch/anlaute": ["haustiere", "obst"],
  "deutsch/nomen": ["schule", "haus"], "deutsch/lesen-lernen": ["haustiere"],
  "mathe/ebene-figuren": ["formen"], "mathe/koerper": ["formen"], "mathe/laengen": ["messen"], "mathe/gewichte": ["messen"],
  "mathe/hohlmasse": ["messen"], "mathe/zahlen-bis-20": ["zahlwoerter"], "mathe/zeit-uhr": ["zeit"],
};

/* Fachspezifische Bausteine je Thema: [Typ, Voreinstellungen, Untertitel] */
const LT = (text, extra = true) => ["lueckentext", { text, extra, extraAnz: 3 }];
const SPEZIAL = {
  // Mathematik
  "mathe/zahlen-bis-20": [["zwanzigerfeld", { feld: "20", modus: "anzahl" }], ["zahlenstrahl", { von: 0, bis: 20, schritt: 1, beschr: 5, modus: "ablesen" }, "0 bis 20"], ["paeckchen", { art: "vergleich20" }, "Vergleichen"]],
  "mathe/zahlzerlegung": [["zahlenhaus", { dach: 10, stockwerke: 5 }], ["zwanzigerfeld", { feld: "10" }], ["paeckchen", { art: "zerlegen10" }, "Ergänzen bis 10"]],
  "mathe/einspluseins": [["paeckchen", { aufbau: "entdecker", op: "+", bis: "20" }, "Entdecker-Päckchen"], ["rechendreieck", { max: 20 }], ["zahlenmauer", { max: 20 }], ["rechenquadrat", { max: 20 }], ["kette", { rechnen: "plus20", n: 16 }, "Ich habe, wer hat?"], ["spaziergang", {}, "Rechenspaziergang"]],
  "mathe/zahlenraum-100": [["hundertertafel", { modus: "luecken" }], ["stellenwert", { stellen: "ZE" }], ["wuerfelmaterial", { stellen: "ZE" }, "Zahlen ablesen"], ["wuerfelmaterial", { stellen: "ZE", modus: "buendeln" }, "Bündeln"], ["zahlenstrahl", { von: 0, bis: 100, schritt: 1, beschr: 10, modus: "ablesen" }, "0 bis 100"]],
  "mathe/rechnen-bis-100": [["paeckchen", { aufbau: "entdecker", op: "+", bis: "100", schritt: "10" }, "Entdecker-Päckchen"], ["rechenstrich", { bis: "100" }], ["zahlenmauer", { max: 100 }], ["rechendreieck", { max: 100 }]],
  "mathe/zahlenraum-1000": [["stellenwert", { stellen: "HZE" }], ["wuerfelmaterial", { stellen: "HZE" }, "Zahlen ablesen"], ["wuerfelmaterial", { stellen: "HZE", modus: "buendeln" }, "Bündeln"], ["zahlenstrahl", { von: 0, bis: 1000, schritt: 10, beschr: 10, modus: "ablesen" }, "0 bis 1000"], ["paeckchen", { art: "pm1000" }, "Plus und Minus"], ["stellenwert", { stellen: "HZE", form: "karten", leer: true, n: 12, farben: "an" }, "Zahlenkärtchen zum Ausschneiden"]],
  "mathe/zahlenraum-million": [["stellenwert", { stellen: "HTZTTHZE" }], ["wuerfelmaterial", { stellen: "HTZTTHZE", n: 3 }, "Zahlen ablesen"], ["wuerfelmaterial", { stellen: "HTZTTHZE", modus: "teile", mio: true }, "Von 1 bis 1 000 000"], ["paeckchen", { art: "runden" }, "Runden"], ["zahlenstrahl", { von: 0, bis: 100000, schritt: 1000, beschr: 10, modus: "ablesen" }, "bis 100 000"], ["stellenwert", { stellen: "HTZTTHZE", form: "karten", leer: true, n: 8, farben: "an" }, "Zahlenkärtchen zum Ausschneiden"]],
  "mathe/einmaleins": [["paeckchen", { aufbau: "entdecker", op: "·", bis: "100" }, "Entdecker-Päckchen"], ["rechentabelle", { op: "·", max: 10, maxL: 10 }], ["malbus", { modus: "rand" }, "Mal-Bus: Randzahlen finden"], ["hundertertafel", { modus: "reihe", reihe: 4 }, "Reihe anmalen"], ["kette", { rechnen: "mal", n: 24 }, "Ich habe, wer hat?"]],
  "mathe/division": [["paeckchen", { art: "geteilt" }, "Geteiltaufgaben"], ["paeckchen", { art: "rest" }, "Teilen mit Rest"]],
  "mathe/halbschriftlich": [["paeckchen", { art: "halbschr" }, "Halbschriftlich"], ["rechenstrich", { bis: "1000" }]],
  "mathe/schriftliche-addition": [["schriftlich", { op: "+", stellen: "3" }], ["schriftlich", { op: "+", aufbau: "umkehr", stellen: "3" }, "Umkehrzahlen"]],
  "mathe/schriftliche-subtraktion": [["schriftlich", { op: "−", stellen: "3" }], ["schriftlich", { op: "−", aufbau: "umkehr", stellen: "3" }, "Umkehrzahlen"]],
  "mathe/schriftliche-multiplikation": [["schriftlich", { op: "·", stellen: "3" }]],
  "mathe/schriftliche-division": [["schriftlich", { op: ":", stellen: "3" }]],
  "mathe/zahlenmauern": [["zahlenmauer", { aufbau: "entdecken" }, "Entdecken"], ["zahlenmauer", { aufbau: "ziel" }, "Deckstein"], ["zahlenmauer", { aufbau: "umordnen" }, "Umordnen"]],
  "mathe/rechengesetze": [["rechenquadrat", { aufbau: "entdecken" }, "Operativ verändern"], ["paeckchen", { art: "vergleichterm" }, "Aufgaben vergleichen"]],
  "mathe/geld": [["geld", { modus: "zaehlen" }], ["geld", { modus: "wechsel" }, "Rückgeld"], ["paeckchen", { art: "geld" }, "Euro und Cent"], ["geld", { modus: "zaehlen", serie: "neu" }, "Mit den neuen Scheinen"]],
  "mathe/laengen": [["paeckchen", { art: "laenge" }, "Meter und Zentimeter"], ["sachaufgabe", { modus: "loesen" }]],
  "mathe/gewichte": [["paeckchen", { art: "gewicht" }, "Kilogramm und Gramm"], ["sachaufgabe", { modus: "loesen" }]],
  "mathe/hohlmasse": [["sachaufgabe", { modus: "loesen" }]],
  "mathe/zeit-uhr": [["uhr", { modus: "ablesen" }], ["uhr", { modus: "zeichnen" }, "Zeiger zeichnen"], ["uhr", { modus: "spanne" }, "Zeitspanne"]],
  "mathe/sachaufgaben": [["sachaufgabe", { modus: "loesen" }], ["sachaufgabe", { modus: "frage" }, "Frage finden"], ["sachaufgabe", { modus: "zuviel" }, "Überflüssiges streichen"]],
  "mathe/daten-diagramme": [["daten", { modus: "strichliste" }], ["daten", { modus: "diagramm" }, "Diagramm zeichnen"], ["daten", { modus: "lesen" }, "Diagramm lesen"]],
  "mathe/zufall": [["zufall", { modus: "saeckchen" }], ["zufall", { modus: "rad" }, "Glücksrad"], ["zufall", { modus: "wuerfeln" }, "Würfelexperiment"]],
  "mathe/orientierung-raum": [["krimi", { lage: 4, fall: null, wortAn: true }, "Lagebeziehungen, 4 × 4, zum Einstieg"], ["krimi", { lage: 5, fall: null, wortAn: true }, "Lagebeziehungen, 5 × 5, zum Üben"], ["krimi", { lage: 6, fall: null, wortAn: true }, "Lagebeziehungen, 6 × 6, für Schnelle"]],
  "mathe/kombinatorik": [["sachaufgabe", { modus: "loesen" }], ["futoshiki", {}, "Knobeln mit größer und kleiner"], ["sudoku", {}, "Sudoku"], ["krimi", {}, "Krimi-Rätsel"]],
  "mathe/wuerfelgebaeude": [["wuerfelbau", { modus: "bauplan" }], ["wuerfelbau", { modus: "zaehlen" }, "Würfel zählen"]],
  "mathe/muster-folgen": [["muster", { modus: "formen" }], ["muster", { modus: "zahlen" }, "Zahlenfolgen"], ["muster", { modus: "wachsend" }, "Wachsende Muster"]],
  "mathe/symmetrie": [["punktfeld", { achse: "senkrecht", modus: "spiegeln" }], ["punktfeld", { achse: "senkrecht", modus: "finden" }, "Achse finden"], ...(AB.SYMMETRIE ? [["symgeo", {}], ["symburg", {}], ["symband", {}]] : [])],
  "mathe/vergroessern-parkette": [["punktfeld", { achse: "keine" }, "Karoraster"], ...(AB.SYMMETRIE ? [["symband", {}], ["symthron", {}]] : [])],
  "mathe/geodreieck-zirkel": [["punktfeld", { achse: "zwei" }, "Zwei Achsen"]],
  "mathe/umfang-flaeche": [["punktfeld", { achse: "keine" }, "Karoraster"]],
  "mathe/teilbarkeit": [["hundertertafel", { modus: "reihe", reihe: 3 }, "Reihe anmalen"], ["hundertertafel", { modus: "muster", mart: "vielfache", reihe: 5 }, "Muster"]],
  "mathe/roemische-zahlen": [["zuordnen", { text: "I = 1\nV = 5\nX = 10\nL = 50\nC = 100\nXII = 12\nXIV = 14" }, "Römische Zahlen"]],
  "mathe/zuordnungen": [["sachaufgabe", { modus: "loesen" }]],
  // Deutsch
  "deutsch/rechtschreibstrategien": [["wortstelle", {}], ["wortzerlegen", {}], ["rechtschreibung", { modus: "verlaengern" }], ["rechtschreibung", { modus: "verlaengern", beweis: true, form: "verb" }, "Verlängern mit Beweis"], ["rechtschreibung", { modus: "ableiten" }, "Ableiten"], ["rechtschreibung", { modus: "ableiten", beweis: true }, "Ableiten mit Beweis"]],
  "deutsch/wortfamilien": [["rechtschreibung", { modus: "wortfamilie" }, "Wortfamilie"]],
  "deutsch/s-laute": [["sortieren", { art: "muster", muster: ["ß", "Doppelkonsonant"] }, "ß und ss"]],
  "deutsch/doppelkonsonant-dehnung": [["worthaus", {}, "Hüte und Hütte"], ["worthaus", { satz: "ie" }, "ie oder i"], ["sortieren", { art: "muster", muster: ["Doppelkonsonant", "ie", "ck"] }, "Rechtschreibmuster"]],
  "deutsch/bilderbuch": [["wasdenken", {}], ...(AB.druckvorlagenFuer?.("deutsch", "bilderbuch") || [])],
  "deutsch/sprachvielfalt": [["vielwort", {}], ["tierruf", {}], ["schriften", {}], ["regionalwort", {}]],
  "deutsch/grossschreibung": [["treppensatz", {}], ["treppensatz", { art: "gross", anw: "Groß oder klein? Probiere aus." }, "Groß oder klein? Mit Testwort"], ["fehlertext", {}], ["sortieren", { art: "nomen" }, "Nomen-Beweise"], ["sortieren", { art: "silben" }, "Nach Silben"]],
  "deutsch/nomen": [["nomen", { modus: "mehrzahl", merk: "oben" }, "mit Merkkasten"], ["nomen", { modus: "artikel", merk: "oben" }, "mit Merkkasten"], ["tabelle", {}, "Einzahl und Mehrzahl"], ["abc", {}]],
  "deutsch/verben": [["konjugieren", { merk: "oben" }, "mit Merkkasten"], ["zeitformen", { merk: "oben" }, "mit Merkkasten"], LT("Der Hund [bellt] laut. Die Kinder [spielen] im Garten. Mama [liest] ein Buch. Wir [singen] ein Lied.")],
  "deutsch/adjektive": [["steigern", { merk: "oben" }, "mit Merkkasten"], LT("Der Elefant ist [groß]. Die Maus ist [klein]. Die Zitrone schmeckt [sauer]. Der Schnee ist [kalt].")],
  "deutsch/pronomen": [LT("Lena malt ein Bild. [Sie] malt eine Sonne. Tim und Ben spielen. [Sie] spielen Fußball. Der Hund bellt. [Er] ist laut.")],
  "deutsch/satzglieder": [["satzglieder", { modus: "bestimmen", merk: "oben" }, "mit Merkkasten"], ["satzglieder", { modus: "umstellen", merk: "oben" }, "mit Merkkasten"], ["satzbau", {}]], "deutsch/satzarten": [["satzbau", {}]],
  "deutsch/satzzeichen": [["fehlertext", {}]],
  "deutsch/woerterbuch": [["woerterbuch", { modus: "abc" }, "Nach dem Abc ordnen, Seite finden"], ["woerterbuch", { modus: "grundform" }, "Grundform und Seite finden"], ["woerterbuch", { modus: "haupt" }, "Unter welchem Haupteintrag?"], ["woerterbuch", { modus: "zerlegen" }, "Wort zerlegen"], ["woerterbuch", { modus: "anfang" }, "Schwieriger Anfang"]],
  "deutsch/anlaute": [["lautelegen", {}, "Laute legen"], ["lautwo", {}, "Wo hörst du den Laut?"], ["anlaut", { modus: "anlaut" }, "Anlaut finden"], ["anlaut", { modus: "woerter" }, "Wörter lesen"]],
  "deutsch/lesen-lernen": [["zauberwort", {}, "Zauberwörter"], ["anlaut", { modus: "woerter" }, "Wörter lesen"], ["silben", {}]],
  "deutsch/handschrift": [["absetzen", {}, "Wo hebst du den Stift?"], ["schwungsort", {}, "Gleicher Schwung: sortieren"], ["schwungsort", { art: "ueben", gruppe: "o", anw: "Übe mit Schwung." }, "Gleicher Schwung: üben"], ["linienwahl", {}, "Wo schreibst du am besten?"], ["schriftcheck", {}, "Schau auf deine Schrift"], ["schriftcheck", { art: "zeit" }, "Schnell und gut lesbar"], ["linien", { z: 6 }]],
  "deutsch/sachtexte": [["lesetext", { text: "maulwurf" }]], "deutsch/lesestrategien": [["lesetext", { text: "igel" }], ["logical", {}, "Hinweise verknüpfen"], ["spaziergang", { art: "eigen" }, "Lesespaziergang"]],
  "deutsch/kinderbuch": [["steckbrief", { art: "buch" }], ["lesetext", { text: "neu" }], ["bewertung", { thema: "buch", form: "check" }, "Checkliste Buchvorstellung"], ["bewertung", { thema: "buch", form: "klasse" }, "Bewertung Buchvorstellung (Klasse)"]],
  "deutsch/maerchen": [["lesetext", { text: "hase" }], ["maerchenraetsel", {}, "Märchenrätsel: Inhalt und Titel"]], "deutsch/fabeln-sagen": [["lesetext", { text: "hase" }]],
  "deutsch/erzaehlung-schreiben": [["schreibplan", { art: "wfragen" }], ["bewertung", { thema: "geschichte34", form: "kind" }, "Bewertung Geschichten (Kurs 3/4)"], ["bewertung", { thema: "geschichte12", form: "kind" }, "Bewertung Geschichten (Kurs 1/2)"]], "deutsch/erzaehlen": [["schreibplan", { art: "wfragen" }]],
  "deutsch/kreatives-schreiben": [["schreibplan", { art: "elfchen" }], ["schreibplan", { art: "akrostichon" }, "Akrostichon"], ["schreibplan", { art: "avenida" }, "Avenida (ab Klasse 3)"], ["schreibplan", { art: "sinne" }, "Sinne-Gedicht"], ["bewertung", { thema: "geschichte34", form: "kind" }, "Bewertung Geschichten (Kurs 3/4)"]],
  "deutsch/vorlesen": [["bewertung", { thema: "vorlesen", form: "check" }, "Checkliste Vorlesen"], ["bewertung", { thema: "vorlesen", form: "smiley" }, "Rückmeldung zum Vorlesen"]],
  "deutsch/vortragen": [["reflexion", {}, "Reflexionskarten"], ["bewertung", { thema: "praesentation", form: "check" }, "Checkliste Präsentation"], ["bewertung", { thema: "praesentation", form: "klasse" }, "Bewertung Präsentation (Klasse)"], ["bewertung", { thema: "plakat", form: "check" }, "Checkliste Plakat"], ["bewertung", { thema: "plakat", form: "klasse" }, "Bewertung Plakat (Klasse)"], ["bewertung", { thema: "gedicht", form: "smiley" }, "Auswertungsbogen Gedichtvortrag"]],
  "deutsch/gedichte": [["schreibplan", { art: "elfchen" }], ["schreibplan", { art: "akrostichon" }, "Akrostichon"], ["schreibplan", { art: "avenida" }, "Avenida (ab Klasse 3)"], ["schreibplan", { art: "sinne" }, "Sinne-Gedicht"], ["bewertung", { thema: "gedicht", form: "check" }, "Checkliste Gedicht aufsagen"], ["bewertung", { thema: "gedicht", form: "klasse" }, "Bewertung Gedicht (Klasse)"]],
  "deutsch/brief": [["schreibplan", { art: "brief" }], ["brieffehler", { brief: "privat" }, "Was stimmt hier nicht? (persönlich)"], ["brieffehler", { brief: "amt" }, "Was stimmt hier nicht? (förmlich)"], ["briefanrede", {}, "An wen schreibst du?"], ["briefumschlag", {}, "Der Briefumschlag"], ["postblatt", { art: "mail" }, "E-Mail schreiben"], ["postblatt", { art: "karte" }, "Postkarte schreiben"]], "deutsch/schreibprozess": [["schreibplan", { art: "textlupe" }, "Textlupe"], ["bewertung", { thema: "geschichte34", form: "kind" }, "Bewertung Geschichten (Kurs 3/4)"]],
  // Sachunterricht und Schulgarten
  "sachunterricht/voegel": [["steckbrief", { art: "tier" }], ["daten", { thema: "vogel", modus: "strichliste" }, "Vögel zählen"], ["schreibplan", { art: "elfchen", thema: "Vogel", wort: "VOGEL" }, "Vogel-Elfchen"], ["bildwort", { satz: "euro-neu-vorne", modus: "verbinden" }, "Vögel auf den neuen Euro-Scheinen"]],
  "sachunterricht/wald": [["steckbrief", { art: "fibel:Tiere des Waldes", items: ["wald-eichhoernchen", "wald-luchs"] }, "Steckbriefe Waldtiere"], ["steckbrief", { modus: "ausfuellen", art: "fibel:Tiere des Waldes", items: ["wald-reh", "wald-rotfuchs"] }, "Steckbriefe Waldtiere zum Ausfüllen"], ["steckbrief", { art: "fibel:Pilze des Waldes", items: ["wald-steinpilz", "wald-fliegenpilz"] }, "Steckbriefe Pilze"], ["steckbrief", { art: "tier" }], ["steckbrief", { art: "pflanze", name: "" }, "Baum"], ["waldspiel", { spiel: "schatzkiste" }, "Anleitung Naturschatzkiste"], ["waldspiel", { spiel: "bingo" }, "Anleitung Wald-Bingo"], ["waldbingo", { karten: 2, n: 4 }, "Wald-Bingo-Karten"], ["sinneskarten", { art: "karten" }, "Aktionskarten Naturentdecker"]],
  "sachunterricht/baeume": [["steckbrief", { art: "fibel:Laubbäume", items: ["baeume-eiche", "baeume-buche"] }, "Steckbriefe Laubbäume"], ["steckbrief", { art: "fibel:Nadelbäume", items: ["baeume-fichte", "baeume-kiefer"] }, "Steckbriefe Nadelbäume"], ["steckbrief", { modus: "ausfuellen", art: "fibel:Laubbäume", items: ["baeume-ahorn", "baeume-linde"] }, "Steckbriefe Bäume zum Ausfüllen"], ["steckbrief", { art: "pflanze" }, "Baum"]],
  "sachunterricht/wiese": [["lesetext", { text: "loewenzahn" }], ["lesetext", { text: "maulwurf" }], ["steckbrief", { art: "pflanze" }]],
  "sachunterricht/insekten-bienen": [["lesetext", { text: "bienen" }], ["steckbrief", { art: "tier" }]],
  "sachunterricht/haustiere": [["steckbrief", { art: "fibel:Körpersprache Hund" }, "Was will der Hund mir sagen?"], ["steckbrief", { art: "tier" }], ["daten", { thema: "tier", modus: "diagramm" }, "Lieblingstiere"]],
  "sachunterricht/tiere-winter": [["lesetext", { text: "igel" }], ["steckbrief", { art: "tier" }]],
  "sachunterricht/gewaesser": [["lesetext", { text: "teich" }], ["werlebtwo", { modus: "tabelle" }, "Teich, Bach oder Meer?"], ["werlebtwo", { modus: "sortieren", zeige: "wort" }, "Einsortieren"], ["bildwort", { satz: "gw-teich", modus: "verbinden" }, "Tiere am Teich: Bild und Wort"], ["memory", { satz: "gw-teich", s1: "bild", s2: "wort" }, "Tiere am Teich"], ["steckbrief", { art: "tier" }]],
  "sachunterricht/teich-see": [["pflanzenzonen", { zonen: true, pflanzen: false }, "Pflanzenzonen beschriften"], ["pflanzenzonen", { zonen: false, pflanzen: true }, "Pflanzen den Zonen zuordnen"], ["werlebtwo", { modus: "tabelle", ebene: "genau" }, "Teich, See, Bach, Fluss, Meer"], ["bildwort", { satz: "gw-voegel-see", modus: "verbinden" }, "Vögel am See"]],
  "sachunterricht/bach-fluss": [["flusslauf", { modus: "ordnen" }, "Abschnitte ordnen"], ["flusslauf", { modus: "merkmale" }, "Merkmale ankreuzen"], ["flusslauf", { modus: "gegensatz" }, "Oberlauf oder Unterlauf?"], ["flusslauf", { modus: "fische" }, "Leitfische ordnen"], ["werlebtwo", { modus: "verbinden" }, "Stehend oder fließend?"], ["bildwort", { satz: "gw-fische-bach", modus: "verbinden" }, "Fische im Bach"]],
  "sachunterricht/meer-kueste": [["werlebtwo", { modus: "tabelle" }, "Teich, Bach oder Meer?"], ["bildwort", { satz: "gw-strand", modus: "verbinden" }, "Am Strand gefunden"], ["memory", { satz: "gw-strand", s1: "bild", s2: "wort" }, "Am Strand gefunden"]],
  "sachunterricht/fische": [["werlebtwo", { modus: "tabelle", gruppe: "Fische", ebene: "genau" }, "Wo leben die Fische?"], ["flusslauf", { modus: "fische" }, "Leitfische ordnen"], ["flusslauf", { modus: "fischregion" }, "Leitfische verbinden"], ["bildwort", { satz: "gw-fische-bach", modus: "beschriften", lin: "" }, "Fische im Bach beschriften"]],
  "sachunterricht/gewaesser-erkunden": [["aufbaubild", { bild: "pflanze" }, "Aufbau einer Pflanze"], ["aufbaubild", { bild: "vogel" }, "Vogel beschriften"], ["aufbaubild", { bild: "insekt" }, "Insekt beschriften"], ["aufbaubild", { bild: "schnecke" }, "Schnecke beschriften"]],
  "sachunterricht/wasservoegel": [["aufbaubild", { bild: "vogel" }, "Vogel beschriften"], ["werlebtwo", { modus: "tabelle", gruppe: "Vögel" }, "Wo leben die Vögel?"], ["bildwort", { satz: "gw-voegel-see", modus: "verbinden" }, "Vögel am See"], ["memory", { satz: "gw-voegel-see", s1: "bild", s2: "wort" }, "Vögel am See"]],
  "sachunterricht/kleintiere-im-wasser": [["aufbaubild", { bild: "insekt" }, "Insekt beschriften"], ["aufbaubild", { bild: "schnecke" }, "Schnecke beschriften"], ["werlebtwo", { modus: "tabelle", gruppe: "Wirbellose" }, "Wo leben die Kleintiere?"], ["bildwort", { satz: "gw-insekten", modus: "verbinden" }, "Libellen und Wasserinsekten"]],
  "sachunterricht/wasserpflanzen": [["pflanzenzonen", { zonen: true, pflanzen: true }, "Pflanzenzonen und Pflanzen"], ["aufbaubild", { bild: "pflanze" }, "Aufbau einer Pflanze"], ["werlebtwo", { modus: "tabelle", gruppe: "Pflanzen" }, "Wo wachsen die Pflanzen?"], ["bildwort", { satz: "gw-ufer", modus: "verbinden" }, "Pflanzen am Ufer"]],
  "sachunterricht/saeugetiere-am-wasser": [["nager", { modus: "tabelle" }, "Biber, Bisam oder Nutria?"], ["nager", { modus: "wer", otter: true }, "Wer ist das?"], ["bildwort", { satz: "gw-saeuger", modus: "verbinden" }, "Säugetiere am Wasser"], ["memory", { satz: "gw-saeuger", s1: "bild", s2: "wort" }, "Säugetiere am Wasser"]],
  "sachunterricht/amphibien": [["kreislauf", { vorlage: "frosch" }, "Vom Laich zum Frosch"], ["kreislauf", { vorlage: "frosch", modus: "nummern" }, "Vom Laich zum Frosch: nummerieren"], ["bildwort", { satz: "gw-amphibien", modus: "verbinden" }, "Frösche, Kröten, Molche"], ["memory", { satz: "gw-amphibien", s1: "bild", s2: "wort" }, "Frösche, Kröten, Molche"]],
  "sachunterricht/wasser": [["lesetext", { text: "wasser" }], ["modellblatt", {}, "Mein Modell"], ["versickern", {}, "Wohin läuft das Wasser?"], ["denkblasen", { thema: "dose" }, "Was denkt ihr?"], ["forscherbogen", { versuch: "verdunsten" }], ["forscherbogen", { versuch: "loesen" }, "Was löst sich?"]],
  "sachunterricht/wetter": [["daten", { thema: "wetter", modus: "strichliste" }, "Wetter beobachten"], ["forscherbogen", { versuch: "verdunsten" }]],
  "sachunterricht/schwimmen-sinken": [["wasserbecken", {}, "Wo bleibt es im Wasser?"], ["wuerfelgewicht", {}, "Gleich große Würfel"], ["knetboot", {}, "Unser Boot aus Knete"], ["denkblasen", { thema: "schiff" }, "Was denkt ihr?"], ["forscherbogen", { versuch: "schwimmen" }]],
  "sachunterricht/magnetismus": [["forscherbogen", { versuch: "magnet" }]],
  "sachunterricht/luft": [["luftfeld", {}, "Woraus besteht die Luft?"], ["denkblasen", {}, "Was denkt ihr?"], ["windtagebuch", {}, "Wie stark weht der Wind?"], ["forscherbogen", { versuch: "luft" }]],
  "sachunterricht/schall": [["stationen", { karten: ["schall-handtrommel"], nr: 1 }, "Die Handtrommel"], ["stationen", { karten: ["schall-lineal"], nr: 2 }, "Das Lineal"], ["stationen", { karten: ["schall-gummigitarre"], nr: 3 }, "Die Gummigitarre"], ["stationen", { karten: ["schall-triangel"], nr: 4 }, "Die Triangel"], ["stationen", { karten: ["schall-backpapier"], nr: 5 }, "Backpapier an den Lippen"], ["stationen", { karten: ["schall-stimmgabel"], nr: 6 }, "Die Stimmgabel"], ["stationen", { karten: ["schall-trommel-bauch"], nr: 7 }, "Trommel am Bauch"], ["stationen", { karten: ["schall-sandkoerner"], nr: 8 }, "Sandkörner-Trommel"], ["stationen", { karten: ["schall-schallkanone"], nr: 9 }, "Die Schallkanone"], ["stationen", { karten: ["schall-luftballon"], nr: 10 }, "Der Luftballon"], ["stationen", { karten: ["schall-loeffel"], nr: 11 }, "Der Löffel an der Schnur"], ["stationen", { karten: ["schall-schnurtelefon"], nr: 12 }, "Das Schnurtelefon"], ["stationen", { karten: ["schall-wundertisch"], nr: 13 }, "Der Wundertisch"], ["stationen", { karten: ["schall-flaschenxylophon"], nr: 14 }, "Das Flaschenxylophon"], ["ohrbild", {}], ["schallweg", { n: 7 }], ["wasschwingt", { modus: "verbinden" }, "Verbinden"], ["wasschwingt", { modus: "tabelle", n: 8 }, "Ankreuzen"], ["gewitter", { modus: "km" }, "Kilometer ausrechnen"], ["gewitter", { modus: "beides" }, "Tabelle ergänzen"]],
  "sachunterricht/stoffe": [["forscherbogen", { versuch: "loesen" }]],
  "sachunterricht/pflanzen-wachstum": [["forscherbogen", { versuch: "keimen" }], ["steckbrief", { art: "pflanze" }]],
  "sachunterricht/fruehblueher": [["steckbrief", { art: "pflanze" }]], "sachunterricht/nutzpflanzen": [["steckbrief", { art: "pflanze" }]],
  "sachunterricht/schulweg": [["daten", { thema: "weg", modus: "strichliste" }, "Schulweg"]],
  "sachunterricht/ernaehrung": [["daten", { thema: "obst", modus: "diagramm" }, "Lieblingsobst"]],
  "sachunterricht/klassengemeinschaft": [["lesetext", { text: "neu" }], ["steckbrief", { art: "ich" }]],
  "sachunterricht/vielfalt": [["lesetext", { text: "neu" }], ["steckbrief", { art: "ich" }]],
  "sachunterricht/lebensgeschichte": [["zeitleiste", { vorlage: "leben" }, "Mein Zeitstrahl"], ["gruppen", { vorlage: "zyklisch", n: 8 }, "Kehrt wieder oder nur einmal?"], ["steckbrief", { art: "ich" }], ["reflexion", {}, "Reflexionskarten"]],
  "sachunterricht/plaene-karten": [["vonoben", {}, "Von oben gesehen"], ["wieweit", {}, "Wie weit ist es?"], ["schatzkarte", { teil: "erste" }, "Schatzkarte: erste Karte"], ["schatzkarte", { teil: "bessere" }, "Schatzkarte: bessere Karte"], ["karte", {}, "Karte und Plan"]],
  "sachunterricht/ortsgeschichte": [["ortspuren", {}, "Spuren suchen"], ["ortstrasse", {}, "Eine Straße kartieren"], ["fruehheute", {}, "Früher und heute"], ["viertelplanen", {}, "Ein neues Viertel planen"]],
  "sachunterricht/frueher-heute": [["fruehheute", {}, "Früher und heute: Bilder"], ["fruehheute", { modus: "fotos", anw: "Vergleiche die Fotos." }, "Früher und heute: eigene Fotos"], ["zeitleiste", {}]],
  "sachunterricht/kompass": [["tagbogen", {}, "Tagbogen der Sonne (ab Klasse 3)"]],
  "sachunterricht/sonnensystem": [["tagbogen", {}, "Tagbogen der Sonne (ab Klasse 3)"]],
  "sachunterricht/muell": [["beobachtung", { art: "muell" }, "Mülltagebuch für eine Woche"]],
  "sachunterricht/zeit-kalender": [["zeitschaetzen", {}, "Wie lange dauert das?"], ["meintag", { modus: "kreis" }, "Mein Tag als Kreis"], ["meintag", { modus: "streifen" }, "Mein Tag als Streifen"], ["uhrerfinden", {}], ["bildwort", { satz: "uhren", modus: "beschriften", n: 6 }, "Uhren benennen"], ["memory", { satz: "uhren", s1: "bild", s2: "wort" }, "Uhren-Memory"], ["gruppen", { vorlage: "zyklisch", n: 8 }, "Kehrt wieder oder nur einmal?"], ["kalender", {}], ["uhr", { modus: "ablesen" }], ["tagbogen", {}, "Tagbogen der Sonne (ab Klasse 3)"]],
  "sachunterricht/obst-gemuese": [["bildwort", { satz: "obst-zeichnungen", modus: "verbinden" }, "Obst: Bild und Wort"], ["bildwort", { satz: "gemuese-zeichnungen", modus: "beschriften", lin: "" }, "Gemüse beschriften"], ["bildwort", { satz: "gemuese-zeichnungen", modus: "karten", kart: "paare" }, "Memory-Kärtchen"], ["ernte", { modus: "reihe", was: "moehre" }, "Der Weg der Möhre"]],
  "sachunterricht/saison-region": [["saisonkalender", { art: "obst" }, "Saisonkalender Obst"], ["saisonkalender", { art: "gemuese" }, "Saisonkalender Gemüse"]],
  "sachunterricht/getreide-brot": [["bildwort", { satz: "getreideprodukte", modus: "verbinden" }, "Getreideprodukte: Bild und Wort"], ["bildwort", { satz: "getreideprodukte", modus: "karten", kart: "paare" }, "Memory-Kärtchen"]],
  "sachunterricht/trinken": [["gruppen", { vorlage: "durst", n: 8 }, "Durstlöscher sortieren"], ["zucker", {}, "Zucker in Getränken"]],
  "sachunterricht/milch": [["ernte", { modus: "reihe", was: "quark" }, "Aus Milch wird Quark"], ["gruppen", { vorlage: "kuehl", modus: "tabelle", n: 8 }, "Kühlschrank oder nicht?"]],
  "sachunterricht/kochen": [["ernte", { modus: "reihe", was: "haende" }, "Richtig Hände waschen"]],
  "schulgarten/aussaat-keimung": [["forscherbogen", { versuch: "keimen" }]],
  "schulgarten/forschen-im-garten": [["forscherbogen", {}], ["steckbrief", { art: "pflanze" }]],
  "schulgarten/gemueseanbau": [["gemuese", { modus: "zehrer" }, "Zehrer zuordnen"], ["gemuese", { modus: "paare" }, "Gute oder schlechte Nachbarn?"], ["gemuese", { modus: "folge" }, "Fruchtfolge"], ["gemuese", { modus: "beetplan" }, "Beetplan zeichnen"], ["gemuese", { modus: "rechnen" }, "Rechnen im Beet"], ["steckbrief", { art: "pflanze" }]],
  "schulgarten/saatgut-vermehrung": [["saatgut", { modus: "reihe", was: "zyklus" }, "Entwicklungszyklus ordnen"], ["saatgut", { modus: "gv" }, "Samen oder Pflanzenteil?"], ["saatgut", { modus: "richtig" }, "Richtig oder falsch?"], ["saatgut", { modus: "tuete" }, "Samentüte beschriften"], ["steckbrief", { art: "pflanze" }]],
  "schulgarten/ernte-verwertung": [["ernte", { modus: "typ" }, "Wurzel, Blatt oder Frucht?"], ["ernte", { modus: "lager" }, "Wie lagert man?"], ["ernte", { modus: "richtig" }, "Richtig oder falsch?"], ["ernte", { modus: "reihe", was: "wurzel" }, "Wurzelgemüse ernten"], ["ernte", { modus: "reihe", was: "apfelringe" }, "Apfelringe herstellen"], ["ernte", { modus: "rechnen" }, "Rezepte umrechnen"], ["ernte", { modus: "rezept" }, "Rezeptkarte"], ["steckbrief", { art: "pflanze" }]],
  "schulgarten/gartengeraete": [["bildwort", { modus: "verbinden" }, "Bild und Wort"], ["bildwort", { modus: "beschriften", lin: "" }, "Beschriften"], ["bildwort", { modus: "zeichnen", n: 4 }, "Zum Wort zeichnen"],
    ["bildwort", { modus: "wofuer", n: 5 }, "Wofür?"], ["bildwort", { modus: "bildwahl" }, "Bild einkreisen"], ["bildwort", { modus: "luecke" }, "Lückenwörter"], ["bildwort", { modus: "karten", kart: "paare", n: 6 }, "Memory"]],
  "schulgarten/kraeuter-wildpflanzen": [["kraeuter", { modus: "verwendung" }, "Wofür nimmt man das Kraut?"], ["kraeuter", { modus: "bild", pro: 3, items: ["Rosmarin", "Lavendel", "Salbei", "Thymian", "Ysop", "Bohnenkraut"], n: 6 }, "Mittelmeerkräuter beschriften"], ["steckbrief", { art: "pflanze" }]],
  "schulgarten/lebensraeume-biotope": [["lebensraum", { modus: "teichtiere", pro: 3, n: 6 }, "Teichtiere benennen"], ["lebensraum", { modus: "teichzonen" }, "Teichprofil beschriften"], ["lebensraum", { modus: "richtig" }, "Richtig oder falsch?"]],
  "schulgarten/kletterpflanzen": [["klettern", { modus: "bild", pro: 3, n: 6 }, "Kletterorgane auf Fotos"], ["klettern", { modus: "tipi" }, "Ein Bohnentipi bauen"], ["steckbrief", { art: "pflanze" }]],
  "schulgarten/faerbe-faser-oelpflanzen": [["faerben", { modus: "ablauf" }, "Mit Pflanzen färben: Reihenfolge"], ["faerben", { modus: "stoffe" }, "Pflanzlich oder tierisch?"], ["steckbrief", { art: "pflanze" }]],
  "schulgarten/blumen-zierpflanzen": [["blumen", { modus: "leben" }, "Zu welcher Gruppe gehört die Blume?"], ["blumen", { modus: "jahr" }, "Das Jahr einer Sommerblume"], ["steckbrief", { art: "pflanze" }]], "schulgarten/obst-beeren": [["obst", { modus: "baum" }, "Obstbaum beschriften"], ["obst", { modus: "beere" }, "Beeren beschriften"]],
  "schulgarten/nuetzlinge": [["nuetzlinge", { modus: "hilfe" }, "Wer wird gefördert?"], ["nuetzlinge", { modus: "bild", pro: 2, items: ["Hornissenkasten", "Hohle Stängel in Blechdose", "Ziegel-Nisthilfe", "Wildbienenhotel"], n: 4 }, "Nisthilfen beschriften"],
    ["nuetzlinge", { modus: "bild", gruppe: "boden", n: 6, pro: 3 }, "Bodentiere beschriften"], ["nuetzlinge", { modus: "geraetbild" }, "Gerät und Aufgabe"],
    ["nuetzlinge", { modus: "richtig" }, "Richtig oder falsch?"], ["nuetzlinge", { modus: "reihe", was: "ameisenloewe" }, "Ameisenlöwe ordnen"], ["nuetzlinge", { modus: "beobachten" }, "Beobachtungsbogen"], ["steckbrief", { art: "tier" }]],
  // Werken
  "werken/praesentieren-bewerten": [["selbst", { text: "So gut ist mein Werkstück gelungen:", art: "sterne" }]],
  "musik/stimme": [["liedblatt", { lied: "auf-der-mauer" }, "Auf der Mauer, auf der Lauer"]],
  "musik/lieder-lernen": [["liedblatt", { lied: "bruder-jakob" }, "Bruder Jakob"], ["liedblatt", { lied: "alle-meine-entchen" }, "Alle meine Entchen"], ["liedblatt", { lied: "der-mond-ist" }, "Der Mond ist aufgegangen"]],
  "musik/lieder-jahr": [["liedblatt", { lied: "alle-voegel-sind" }, "Alle Vögel sind schon da"], ["liedblatt", { lied: "laterne-laterne" }, "Laterne, Laterne"], ["liedblatt", { lied: "schneefloeckchen-weissroeckchen" }, "Schneeflöckchen, Weißröckchen"], ["liedblatt", { lied: "es-war-eine" }, "Es war eine Mutter"]],
  "musik/kanon": [["liedblatt", { lied: "bruder-jakob" }, "Bruder Jakob"], ["liedblatt", { lied: "froh-zu-sein" }, "Froh zu sein bedarf es wenig"]],
  "musik/koerperklaenge": [["rhythmuszeile", { modus: "lesen" }, "Rhythmus lesen und klatschen"], ["rhythmuszeile", { modus: "erfinden" }, "Rhythmus erfinden"]],
  "musik/grundschlag-takt": [["rhythmuszeile", { modus: "striche" }, "Taktstriche setzen"], ["rhythmuszeile", { modus: "lesen" }, "Rhythmus lesen und klatschen"]],
  "musik/bausteine": [["rhythmuszeile", { modus: "lesen" }, "Rhythmus lesen und klatschen"], ["rhythmuszeile", { modus: "silben" }, "Rhythmussilben schreiben"], ["rhythmuszeile", { modus: "luecke" }, "Fehlende Noten ergänzen"], ["rhythmuszeile", { modus: "erfinden" }, "Rhythmus erfinden"]],
  "musik/orff": [["rhythmuszeile", { modus: "lesen" }, "Rhythmus lesen und spielen"], ["klangpartitur", { modus: "spielen" }, "Klangpartitur spielen"], ["klangpartitur", { modus: "erfinden" }, "Eigene Klangpartitur"]],
  "musik/klanggeschichten": [["klangpartitur", { modus: "spielen" }, "Klangpartitur spielen"], ["klangpartitur", { modus: "erfinden" }, "Eigene Klangpartitur"]],
  "musik/musik-malen": [["klangpartitur", { modus: "spielen" }, "Klangpartitur spielen"], ["klangpartitur", { modus: "erfinden" }, "Eigene Klangpartitur"]],
  "musik/genau-hoeren": [["hoerbogen", {}, "Hörbogen"]],
  "musik/orchester": [["hoerbogen", {}, "Hörbogen"]],
  "musik/musik-erzaehlt": [["hoerbogen", {}, "Hörbogen"]],
  "musik/band-welt": [["hoerbogen", {}, "Hörbogen"]],
  "musik/komponisten": [["hoerbogen", {}, "Hörbogen"]],
  "musik/bach": [["hoerbogen", {}, "Hörbogen"]],
  "musik/konzert-theater": [["hoerbogen", {}, "Hörbogen"]],
  "musik/formen": [["hoerbogen", {}, "Hörbogen"]],
  "musik/notenwerte": [["rhythmuszeile", { modus: "luecke" }, "Fehlende Noten ergänzen"], ["rhythmuszeile", { modus: "silben" }, "Rhythmussilben schreiben"], ["rhythmuszeile", { modus: "striche" }, "Taktstriche setzen"]],
  "musik/noten-lesen": [["notennamen", { modus: "benennen" }, "Noten benennen"], ["notennamen", { modus: "malen" }, "Noten eintragen"], ["notennamen", { modus: "worte" }, "Wörter aus Noten"], ["notenlinien", { schl: "spur", gr: "gross", n: 3 }, "Violinschlüssel nachspuren"]],
  "musik/tonleiter-dur-moll": [["notennamen", { modus: "benennen" }, "Noten benennen"], ["notenlinien", {}, "Notenlinien"]],
  "musik/sprechverse-rap": [["rhythmuszeile", { modus: "erfinden" }, "Rhythmus erfinden"]],
};

const ohneHtml = h => AB.ausHtml ? AB.ausHtml(String(h || "")).replace(/\*\*|__|==/g, "").replace(/\*/g, "") : String(h || "").replace(/<[^>]+>/g, "");
/* Seitenbelege („S. 21“) und „ohne Beleg“ gehören nicht in Rätsel und Zuordnungen */
const ohneBeleg = h => String(h || "").replace(/<a[^>]*class="quelle[^>]*>[\s\S]*?<\/a>/g, "").replace(/<span[^>]*class="ohnebeleg[^>]*>[^<]*<\/span>/g, "").trim();
const einWort = w => /^[A-Za-zÄÖÜäöüß]{3,15}$/.test(w);
const kurzHinweis = h => { h = ohneHtml(h).replace(/\s+/g, " ").replace(/[,:]?\s*(?:z\.\s?B\.|d\.\s?h\.|u\.\s?a\.|usw\.|bzw\.).*$/, "").trim(); const s = h.split(/[;(]|\.(?!\d)/)[0].replace(/[,:]$/, "").trim(); return (s.length > 6 ? s : h).slice(0, 70); };

function vorschlaege(t) {
  const key = t.fach + "/" + t.id, out = [];
  const name = typ => B[typ]?.name || typ;
  const buchAus = (typ, d) => AB.typBuchAus?.(typ) || d?.satz && AB.bildsatzAus?.(d.satz, AB.bildsaetze?.[d.satz]) || /^(textaufgabe|wissen|fit)$/.test(typ) && (d.aufgabe || d.karte || d.test) && d.aufgabe !== "eigen" && AB.quelleAus?.("dta");
  const add = (typ, d = {}, unter = "") => { if (B[typ] && !buchAus(typ, d)) out.push({ typ, d, unter }); };
  const ws = (t.wortschatz || []).map(w => ({ w: ohneHtml(w.wort).replace(/\s*\(.*?\)\s*/g, " ").replace(/^(der|die|das)\s+/i, "").trim(), h: kurzHinweis(ohneBeleg(w.erkl)) })).filter(p => p.w && p.h);
  const fach = ws.filter(p => einWort(p.w) && AB.wNorm(p.w) !== AB.wNorm(p.h));
  let themen = (WORTTHEMEN[key] || []).filter(id => AB.WORT.themen[id]);
  if (!themen.length && AB.WORT.themen["p-" + t.id]) themen = ["p-" + t.id];
  const tName = themen[0]?.startsWith("p-") ? "Fachwörter" : themen.map(id => AB.WORT.themen[id].name).join(", ");
  const tPaare = mischen(themen.flatMap(id => AB.WORT.themen[id].paare)).filter(p => einWort(p.w));

  // Rätsel mit den Wörtern des Themas: stehen hinter den Aufgaben zur Sache, in reinen Klasse-1-Themen entfallen sie (Kinder lesen und schreiben noch kaum)
  const raetsel = () => { if (t.klassen?.length && Math.max(...t.klassen) < 2) return; if (themen.length) {
    add("kreuzwort", { quelle: "themen", themen, anzahl: 8, laenge: "alle" }, tName);
    add("suchsel", { quelle: "themen", themen, anzahl: 8, laenge: "alle" }, tName);
  } else if (fach.length >= 3) {
    add("kreuzwort", { quelle: "eigen", text: fach.slice(0, 8).map(p => p.w + " = " + p.h).join("\n") }, "Fachwörter");
    add("suchsel", { quelle: "eigen", woerter: fach.slice(0, 10).map(p => p.w).join(", ") }, "Fachwörter");
  } };
  // 1. Fachspezifische Bausteine
  for (const [typ, d, unter] of SPEZIAL[key] || []) add(typ, d, unter || "");
  // 2a. Stationen (nur mit Code): je Gruppe ein Eintrag mit allen Karten; Themen mit eigenen Einträgen in SPEZIAL ausgenommen
  if (!SPEZIAL[key]?.some(s => s[0] === "stationen")) { const l = (AB.STATIONEN || []).filter(s => s.fach === t.fach && s.thema === t.id);
    for (const g of new Set(l.map(s => s.gruppe))) add("stationen", { karten: l.filter(s => s.gruppe === g).map(s => s.id), nr: 1 }, g); }
  // 2b. Fertige Duden-Arbeitsblätter zum Thema (mehrere Bausteine je Karte; höchstens 6, damit es nicht überladen wird)
  if (t.fach === "deutsch") for (const x of (AB.BWGS || []).filter(x => x.thema === t.id && !x.test && typeof x.nr === "number" && !AB.quelleAus?.(x.q || "bwgs")).slice(0, 6))
    out.push({ typ: x.aufgaben[0].typ, d: x.aufgaben[0].d, unter: "Duden-Arbeitsblatt · Kl. " + x.klasse, titel: x.titel, bs: x.aufgaben, bwgs: x.nr });
  // 2c. Mathe: fertige Rechenblätter (Merkkasten + Übungen) aus „150 Rechenübungen“, nur wenn das Buch eingeblendet ist; höchstens 4
  if (t.fach === "mathe" && !AB.quelleAus?.("dre")) for (const x of (AB.DRE || []).filter(x => x.thema === t.id).slice(0, 4))
    out.push({ typ: x.aufgaben[0].typ, d: x.aufgaben[0].d, unter: "Rechenblatt · Kl. " + x.klasse, titel: x.titel, bs: x.aufgaben, ref: x.nr });
  // 3. Fachwörter erklären
  const verb = ws.filter(p => p.w.length <= 22 && p.h.length <= 34).slice(0, 6);
  if (verb.length >= 3) add("zuordnen", { text: verb.map(p => p.w + " = " + p.h).join("\n") }, "Fachwörter");
  // 4. Wörter des Themas üben
  if (tPaare.length >= 6) {
    if (!SPEZIAL[key]?.some(s => s[0] === "abc")) add("abc", { woerter: (tPaare.length >= 12 ? tPaare.slice(6, 12) : tPaare.slice(-6)).map(p => p.w).join(", ") }, tName);
  }
  raetsel();
  // 5. Werken: eigenes Werkstück einschätzen
  if (t.fach === "werken" && !out.some(v => v.typ === "selbst")) add("selbst", { text: "So gut ist mein Werkstück gelungen:", art: "sterne" });
  // 6. Nachdenken über das Gelernte
  add("nachdenken", {});
  return out.map(v => ({ ...v, name: v.titel || name(v.typ) }));
}

/* Baustein mit Voreinstellungen erzeugen (wie im Editor) */
function vorschlagBaustein(v) {
  if (v.bs) return v.bs.map((a, i) => { const b = vorschlagBaustein({ typ: a.typ, d: a.d }); if (i < v.bs.length - 1) delete b.herkunft; return b; });
  const def = B[v.typ];
  const b = { id: AB.uid(), typ: v.typ, br: "1", ...(def.neu ? JSON.parse(JSON.stringify(def.neu())) : {}), ...JSON.parse(JSON.stringify(v.d)) };
  if (def.anw !== undefined && b.anw === undefined) b.anw = def.anw;
  if (def.gen) def.gen(b);
  return b;
}
/* Vorschau als SVG in der Breite des Blatts */
function vorschauSvg(b, doc) {
  const s = doc.s, { W } = AB.masse(s), m = s.rand ?? 14, w = W - 2 * m;
  /* mehrere Bausteine (fertiges Arbeitsblatt): untereinander, mit kleinem Abstand */
  if (Array.isArray(b)) { let h = 0, svg = ""; b.forEach(x => { const r = AB.rendere(x, { ...AB.ctxBasis(doc, false), w }, 1); svg += `<g transform="translate(0 ${h})">${r.svg}</g>`; h += r.h + 6; });
    return { h, w, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${w + 4} ${h + 4}" style="fill:#16202b;stroke:none;stroke-width:0">${svg}</svg>` }; }
  const r = AB.rendere(b, { ...AB.ctxBasis(doc, false), w }, B[b.typ]?.nummer || String(b.anw || "").trim() ? 1 : 0); // wie im Layout: Karten und Bögen ohne Aufgabenstellung bekommen keine Nummer
  return { h: r.h, w, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${w + 4} ${r.h + 4}" style="fill:#16202b;stroke:none;stroke-width:0">${r.svg}</svg>` };
}
/* Materialblätter (Praxis Grundschule 4/2025) als Vorschläge auf den Themenseiten */
{
  const MT = {
    "sachunterricht/klassengemeinschaft": ["m01", "m02", "m03", "m04", "m05", "m06"],
    "sachunterricht/lebensgeschichte": ["m03", "m04", "m05", "m06"],
    "mathe/zahlen-bis-20": ["m07", "m08", "m09", "m10", "m11", "m12", "m13"],
    "deutsch/handschrift": ["m33", "m34", "m35", "m36", "m17"],
    "mathe/schriftliche-multiplikation": ["m48", "m49", "m54", "m55", "m56", "m64", "m65"], "mathe/schriftliche-division": ["m50", "m51", "m57", "m58", "m59", "m66", "m67"],
    "deutsch/lesen-lernen": ["m14", "m15", "m16"], "deutsch/kinderbuch": ["m14", "m15", "m16"],
    "deutsch/sprachvielfalt": ["m18", "m19", "m20", "m21", "m22", "m23"], "deutsch/zuhoeren": ["m18", "m19", "m20", "m21", "m22", "m23"],
    "sachunterricht/muell": ["m24", "m25", "m26", "m27", "m28", "m29", "m30", "m31", "m32", "m37"],
    "mathe/sachaufgaben": ["m40", "m41", "m42", "m43", "m44", "m45", "m46", "m47", "m80", "m81", "m82", "m83", "m84", "m85", "m86", "m87"],
    "mathe/geld": ["m48", "m49", "m50", "m51", "m52", "m53"],
    "mathe/laengen": ["m38", "m39", "m54", "m55", "m56", "m57", "m58", "m59", "m60", "m61", "m62", "m63"],
    "mathe/gewichte": ["m64", "m65", "m66", "m67", "m68", "m69", "m70", "m71"],
    "mathe/hohlmasse": ["m72", "m73", "m74", "m75"],
    "mathe/zeit-uhr": ["m76", "m77", "m78", "m79"],
  };
  for (const [k, ids] of Object.entries(AB.JOJO?.themen || {})) MT[k] = [...(MT[k] || []), ...ids]; // Jo-Jo Mathe 3, nur mit Code
  const NAME = id => (AB.MATERIAL || []).find(m => m[0] === id);
  for (const [k, ids] of Object.entries(MT)) {
    SPEZIAL[k] = [...(SPEZIAL[k] || []), ...ids.filter(NAME).map(id => ["material", { blatt: id }, (NAME(id) || [])[2] ? "Material: " + (/^j\d/.test(id) ? NAME(id)[2].replace(/: Stufe \d$/, " (3 Stufen)") : NAME(id)[2]) : "Materialblatt"])];
  }
}
/* Textaufgaben (Duden) als echte Bausteine auf den Themenseiten */
{
  const TK = {
    "mathe/sachaufgaben": ["Lösungshilfen", "Zahlenrätsel und Anzahlen", "Vermischte Aufgaben", "Abschlusstest"],
    "mathe/geld": ["Geld"], "mathe/laengen": ["Längen"], "mathe/gewichte": ["Gewichte"],
    "mathe/hohlmasse": ["Rauminhalte"], "mathe/zeit-uhr": ["Zeit"],
    "mathe/schriftliche-multiplikation": ["Zahlenrätsel und Anzahlen", "Geld"], "mathe/schriftliche-division": ["Zahlenrätsel und Anzahlen", "Geld"],
  };
  for (const [k, kap] of Object.entries(TK)) {
    const l = (AB.TEXTAUFGABEN || []).filter(t => kap.includes(t[1])).map(t => ["textaufgabe", { aufgabe: t[0] }, "Textaufgabe: " + t[2]]);
    const wk = (AB.TA_WISSEN || []).filter(t => kap.includes(t[1])).map(t => ["wissen", { karte: t[0] }, "Wissen: " + t[2]]);
    const ft = (AB.TA_FIT || []).filter(t => kap.includes(t[1])).map(t => ["fit", { test: t[0] }, t[2]]);
    SPEZIAL[k] = [...wk, ...l, ...ft, ...(SPEZIAL[k] || [])];
  }
}
/* Bildersätze aus den Fibel-Steckbriefen (bausteine-steckbrief.js) als Vorschläge auf den Themenseiten */
{
  const proThema = {};
  for (const [id, s] of Object.entries(AB.bildsaetze || {})) if (s.thema && id.startsWith("sb-")) (proThema[s.thema] ||= []).push([id, s]);
  for (const [k, l] of Object.entries(proThema)) {
    const alle = l.find(([id]) => id.endsWith("-alle")) || l.slice().sort((a, b) => b[1].items.length - a[1].items.length)[0];
    const v = [["bildwort", { satz: alle[0], modus: "verbinden" }, "Zeichnungen: Bild und Wort"], ["bildwort", { satz: alle[0], modus: "karten" }, "Zeichnungen: Kärtchen"]];
    for (const [id, s] of l) {
      if (id.endsWith("-blaetter")) v.push(["bildwort", { satz: id, modus: "beschriften", lin: "" }, "Blätter und Früchte beschriften"]);
      if (/koerpersprache/.test(id)) v.push(["bildwort", { satz: id, modus: "verbinden" }, s.name + ": Bild und Stimmung"]);
    }
    SPEZIAL[k] = [...(SPEZIAL[k] || []), ...v];
  }
}
Object.assign(AB, { vorschlaege, vorschlagBaustein, vorschauSvg });
})();
