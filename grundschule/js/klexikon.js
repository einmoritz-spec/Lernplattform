/* Klexikon: das Kinderlexikon klexikon.zum.de (ZUM, MediaWiki) in der App. Texte unter CC BY-SA 4.0, Bilder meist von Wikimedia Commons.
   Die Artikel kommen immer frisch über die offene Schnittstelle (api.php, origin=*), ohne Freischaltung. Im Repo liegen nur die Zuordnung
   zu den Themen (THEMEN) und für die Kacheln je ein Satz und ein Bildpfad (daten/klexikon.json, gebaut mit tools/klexikon.py).
   Fremdes HTML wird nie eingesetzt: artikel() liest daraus nur Text, Listen, Verweise und Bilder und baut sie selbst neu auf.
   Drei Stellen nutzen das: der Abschnitt „Klexikon“ auf den Themenseiten (einbau), die Tafelkarte „Klexikon“ (js/klasse/klexikon.js)
   und das Arbeitsblatt (Baustein „Text“ mit Quellenzeile). Bilder gehen über js/fremdbild.js.
   Neues Thema: Zeile in THEMEN ergänzen, dann  python3 tools/klexikon.py  (prüft alle Namen). Plan: plan/KLEXIKON.md */
window.Klexikon = (() => {
"use strict";
const SEITE = "https://klexikon.zum.de/", COMMONS = "https://upload.wikimedia.org/wikipedia/commons/", LIZENZ = "CC BY-SA 4.0", LIZENZ_URL = "https://creativecommons.org/licenses/by-sa/4.0/deed.de";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const THEMEN = {
  "sachunterricht/pflanzen-wachstum": "Pflanzen|Samen|Wurzel|Blatt|Blüte|Knospe|Frucht|Photosynthese",
  "sachunterricht/fotosynthese": "Photosynthese|Pflanzen|Blatt|Sauerstoff|Licht|Zucker|Baum|Algen",
  "sachunterricht/fruehblueher": "Frühjahrsblüher|Schneeglöckchen|Tulpen|Veilchen|Frühling|Blume",
  "sachunterricht/baeume": "Baum|Laubbaum|Nadelbaum|Buchen|Eichen|Ahorne|Birken|Linden|Kastanien|Eschen|Fichten|Tannen|Kiefern (Bäume)|Lärchen|Rinde|Blatt",
  "sachunterricht/tiere-winter": "Winterschlaf|Igel|Eichhörnchen|Fledermäuse|Siebenschläfer|Murmeltiere|Dachse|Zugvögel|Rotfuchs|Reh|Winter",
  "sachunterricht/voegel": "Vögel|Amsel|Meisen|Rotkehlchen|Haussperling|Spechte|Kuckuck|Schwalben|Störche|Greifvögel|Eulen|Feder|Schnabel|Nest|Ei|Zugvögel|Singvögel",
  "sachunterricht/haustiere": "Haustiere|Hunde|Hauskatze|Kaninchen|Meerschweinchen|Hamster|Wellensittich|Pferde|Aquarium|Terrarium|Tierarzt",
  "sachunterricht/wiese": "Wiese|Löwenzahn|Gänseblümchen|Margeriten|Gras|Schmetterlinge|Heuschrecken|Maulwürfe|Regenwürmer|Hummeln|Marienkäfer|Schnecken",
  "sachunterricht/insekten-bienen": "Insekten|Bienen|Honig|Hummeln|Wespen|Ameisen|Schmetterlinge|Raupe|Marienkäfer|Käfer|Libellen|Heuschrecken|Glühwürmchen|Fliegen|Mücken",
  "sachunterricht/wald": "Wald|Waldtiere|Baum|Pilze|Moose|Farne|Reh|Rothirsch|Wildschwein|Rotfuchs|Eichhörnchen|Dachse|Spechte|Ameisen|Borkenkäfer|Förster",
  "sachunterricht/gewaesser": "Gewässer|See|Teich|Fluss|Bach|Fische|Frösche|Enten|Libellen|Biotop",
  "sachunterricht/teich-see": "Teich|See|Frösche|Libellen|Enten|Schwäne|Karpfen|Hecht|Algen|Biotop|Bodensee",
  "sachunterricht/bach-fluss": "Fluss|Bach|Quelle|Mündung|Rhein|Donau|Elbe|Wasserfall|Hochwasser|Forelle|Lachse|Biber|Schiff|Schleuse",
  "sachunterricht/meer-kueste": "Meer|Küste|Nordsee|Ostsee|Gezeiten|Watt (Natur)|Strand|Düne|Deich|Sturmflut|Hallig|Leuchtturm|Möwen|Robben|Muscheln|Krebse|Quallen",
  "sachunterricht/gewaesser-erkunden": "Gewässer|Bach|Fluss|Teich|See|Hochwasser|Brücke|Staudamm|Trinkwasser",
  "sachunterricht/saeugetiere-am-wasser": "Biber|Bisamratte|Robben|Marder|Säugetiere|Fell|Wale|Delfine",
  "sachunterricht/wasservoegel": "Enten|Schwäne|Gänse|Möwen|Störche|Kranich|Vögel|Feder",
  "sachunterricht/amphibien": "Amphibien|Frösche|Kröten|Salamander|Larve|Axolotl|Teich",
  "sachunterricht/fische": "Fische|Kieme|Forelle|Hecht|Karpfen|Lachse|Aal|Barsche|Haie|Seepferdchen|Angeln",
  "sachunterricht/kleintiere-im-wasser": "Libellen|Larve|Krebse|Schnecken|Muscheln|Mücken|Insekten|Weichtiere|Plankton",
  "sachunterricht/wasserpflanzen": "Algen|Pflanzen|Teich|Sumpf|Moor|Photosynthese|Gewässer",
  "sachunterricht/nahrungskette": "Nahrungskette|Artenvielfalt|Aussterben|Raubtiere|Plankton|Ökosystem|Nationalpark|Wolf|Luchse|Greifvögel",
  "sachunterricht/landwirtschaft": "Landwirtschaft|Bauernhof|Landwirt|Hausrind|Schweine|Hühner|Schafe|Ziegen|Traktor|Ernte|Getreide|Acker|Dünger|Milch",
  "sachunterricht/nutzpflanzen": "Getreide|Weizen|Roggen|Gerste|Hafer|Mais|Reis|Kartoffel|Tomate|Karotte|Apfel|Bohne|Landwirtschaft",
  "sachunterricht/koerper-sinne": "Körper|Auge|Ohr|Nase|Zunge|Haut|Hand|Gehirn|Nerv|Brille|Blindheit|Blindenschrift|Gebärdensprache",
  "sachunterricht/zaehne": "Zahn|Zahnarzt|Zahnbürste|Zahnpasta|Mund|Zucker|Bakterien|Kiefer (Körperteil)",
  "sachunterricht/ernaehrung": "Ernährung|Obst|Gemüse|Getreide|Milch|Vitamin|Fett|Eiweiß|Kohlenhydrate|Zucker|Fastfood|Verdauung|Vegetarier",
  "sachunterricht/trinken": "Trinkwasser|Wasser|Limonade|Tee|Cola|Energydrink|Zucker|Niere|Urin",
  "sachunterricht/obst-gemuese": "Obst|Gemüse|Apfel|Birnen|Kirsche|Erdbeeren|Bananen|Orange|Zitrone|Tomate|Gurke|Karotte|Kohl|Paprika|Zwiebel|Kürbisse|Vitamin",
  "sachunterricht/saison-region": "Jahreszeiten|Ernte|Obst|Gemüse|Erdbeeren|Apfel|Kürbisse|Karotte|Kohl|Klimaschutz|Import und Export|Markt",
  "sachunterricht/getreide-brot": "Getreide|Brot|Mehl|Weizen|Roggen|Dinkel|Hafer|Gerste|Mais|Bäcker|Mühle|Ernte|Brezel",
  "sachunterricht/milch": "Milch|Käse|Hausrind|Wiederkäuer|Bauernhof|Ziegen|Schafe|Eiweiß|Kalzium",
  "sachunterricht/kochen": "Küche|Koch|Ernährung|Herd|Besteck|Küchenkräuter|Gewürz|Nudel|Pizza|Pfannkuchen|Salat|Hygiene",
  "sachunterricht/mein-koerper": "Gefühl|Angst|Körper|Freundschaft|Liebe|Respekt|Kinderrechte|Lachen",
  "sachunterricht/erste-hilfe": "Erste Hilfe|Notruf|Unfall|Krankenhaus|Arzt|Rotes Kreuz|Blut|Narbe|Bewusstsein|Feuerwehr",
  "sachunterricht/skelett-bewegung": "Skelett|Knochen|Gelenk|Muskel|Wirbelsäule|Sehne|Knorpel|Schädel|Hand|Fuß|Herz|Sport",
  "sachunterricht/pubertaet": "Pubertät|Hormon|Menstruation|Geschlechtsorgane|Schwangerschaft|Geburt|Akne|Jugendlicher|Gefühl|Hygiene|Embryo",
  "sachunterricht/experimentieren": "Experiment|Naturwissenschaft|Wissenschaft|Physik|Chemie|Biologie|Lupe|Mikroskop|Erfinder",
  "sachunterricht/wetter": "Wetter|Wolke|Regen|Wind|Schnee|Gewitter|Nebel|Regenbogen|Thermometer|Temperatur|Niederschlag|Sturm|Tornado|Meteorologie|Klima|Jahreszeiten",
  "sachunterricht/wasser": "Wasser|Wasserkreislauf|Eis|Flüssigkeit|Gas|Regen|Wolke|Grundwasser|Trinkwasser|Kläranlage|Brunnen|Meer",
  "sachunterricht/luft": "Luft|Sauerstoff|Stickstoff|Wind|Atmosphäre|Atmung|Lunge|Vakuum|Fallschirm|Flugzeug|Ballon|Windrad",
  "sachunterricht/schwimmen-sinken": "Schiff|Unterseeboot|Archimedes|Schwimmen|Wasser|Eisberg|Holz|Hafen|Titanic",
  "sachunterricht/steine": "Gestein|Mineral|Kristall|Edelstein|Diamant|Fossil|Dinosaurier|Vulkan|Kalk|Sand|Kohle|Erosion",
  "sachunterricht/magnetismus": "Magnet|Kompass|Eisen|Metall|Nordpol|Südpol|Magnetschwebebahn|Elektrizität",
  "sachunterricht/stoffe": "Holz|Metall|Glas|Kunststoff|Papier|Gummi|Leder|Wolle|Keramik|Eisen|Textilie|Rohstoff",
  "sachunterricht/schall": "Schall|Ohr|Laut|Lärm|Echo|Stimme|Musikinstrument|Glocke|Trommel|Gebärdensprache",
  "sachunterricht/licht-schatten": "Licht|Sonne|Farbe|Regenbogen|Auge|Prisma|Sonnenfinsternis|Mondfinsternis|Glühlampe|Tag und Nacht",
  "sachunterricht/muell": "Abfall|Recycling|Kunststoff|PET-Flasche|Papier|Glas|Umweltverschmutzung|Umweltschutz|Kläranlage",
  "sachunterricht/lebensmittel-wertschaetzen": "Ernährung|Brot|Landwirtschaft|Kühlschrank|Schimmel|Hunger|Supermarkt|Fairer Handel|Abfall",
  "sachunterricht/schmetterlinge": "Schmetterlinge|Raupe|Zitronenfalter|Insekten|Brennnessel",
  "sachunterricht/tierspuren": "Reh|Hasen|Eichhörnchen|Rotfuchs|Dachse|Igel|Biber|Wolf|Wildschwein|Spechte|Eulen|Maulwürfe|Winterschlaf",
  "sachunterricht/sternenhimmel": "Stern|Sternbild|Polarstern|Milchstraße|Galaxie|Weltall|Komet|Meteorit|Asteroid|Schwarzes Loch|Teleskop|Raumfahrt|Astronaut|Internationale Raumstation|Rakete|Satellit",
  "sachunterricht/sonnensystem": "Sonnensystem|Sonne|Mond|Planet|Erde|Merkur|Venus|Mars|Jupiter|Saturn|Uranus|Neptun|Stern|Sternbild|Komet|Tag und Nacht|Astronaut|Mondfinsternis|Sonnenfinsternis|Rakete",
  "sachunterricht/feuer": "Feuer|Feuerwehr|Rauch|Feuerzeug|Asche|Waldbrand|Holzkohle|Sauerstoff|Notruf|Feuerstein",
  "sachunterricht/strom": "Elektrizität|Stromkreis|Batterie|Glühlampe|Kraftwerk|Generator|Transformator|Kupfer|Thomas Alva Edison",
  "sachunterricht/energie": "Energie|Erneuerbare Energie|Sonnenenergie|Windkraft|Windrad|Wasserkraft|Staudamm|Kraftwerk|Kohle|Erdöl|Erdgas|Atomenergie|Klimaschutz",
  "sachunterricht/hebel": "Hebel|Kraft|Flaschenzug|Rad|Zahnrad|Schraube|Kran|Waage|Maschine|Werkzeug|Archimedes",
  "sachunterricht/schulweg": "Verkehr|Ampel|Zebrastreifen|Verkehrszeichen|Gehweg|Straße|Kreuzung|Fahrrad|Helm|Bus|Polizei|Auto",
  "sachunterricht/plaene-karten": "Landkarte|Maßstab|Himmelsrichtung|Atlas|Globus|GPS|Geocaching|Erdkunde|Kontinent",
  "sachunterricht/fahrrad": "Fahrrad|Helm|Bremse (Technik)|Rad|Zahnrad|Verkehrszeichen|Ampel|Kreuzung|Verkehr|Mountainbike",
  "sachunterricht/kompass": "Kompass|Himmelsrichtung|Magnet|Polarstern|Nordpol|Südpol|GPS|Landkarte|Sonne",
  "sachunterricht/deutschland": "Deutschland|Bundesland|Hauptstadt|Berlin|Bayern|Baden-Württemberg|Brandenburg|Bremen|Hamburg|Hessen|Mecklenburg-Vorpommern|Niedersachsen|Nordrhein-Westfalen|Rheinland-Pfalz|Saarland|Sachsen|Sachsen-Anhalt|Schleswig-Holstein|Thüringen",
  "sachunterricht/bundesland-he": "Hessen|Wiesbaden|Frankfurt am Main|Kassel|Darmstadt|Main|Rhein|Rhön|Taunus|Brüder Grimm|Bundesland",
  "sachunterricht/bundesland-th": "Thüringen|Erfurt|Weimar|Jena|Gera|Gotha|Thüringer Wald|Wartburg|Saale|Johann Wolfgang von Goethe|Bundesland",
  "sachunterricht/bundesland-lsa": "Sachsen-Anhalt|Magdeburg|Halle (Saale)|Dessau-Roßlau|Harz (Mittelgebirge)|Elbe|Saale|Himmelsscheibe von Nebra|Martin Luther|Otto der Große|Bundesland",
  "sachunterricht/zeit-kalender": "Zeit|Uhr|Kalender|Tag und Nacht|Woche|Monat|Jahr|Schaltjahr|Jahreszeiten|Frühling|Sommer|Herbst|Winter|Feiertag",
  "sachunterricht/lebensgeschichte": "Geburt|Säugling|Kind|Jugendlicher|Geburtstag|Verwandtschaft|Eltern|Kindergarten|Schule|Schultüte",
  "sachunterricht/frueher-heute": "Schule|Kinderarbeit|Spielzeug|Waschmaschine|Deutsche Handschrift|Eisenbahn|Telefon|Industrielle Revolution|Grundschule",
  "sachunterricht/ortsgeschichte": "Stadt|Dorf|Denkmal|Museum|Archäologie|Mittelalter|Burg|Stadtmauer|Ritter|Fachwerk|Kirche|Wappen|Römisches Reich|Steinzeit",
  "sachunterricht/erfindungen": "Erfinder|Rad|Buchdruck|Johannes Gutenberg|Dampfmaschine|Eisenbahn|Auto|Carl Benz|Flugzeug|Brüder Wright|Telefon|Glühlampe|Computer|Leonardo da Vinci|Patent",
  "sachunterricht/bionik": "Klettverschluss|Leonardo da Vinci|Flugzeug|Flügel|Geckos|Haie|Spinnen|Vögel|Erfinder|Technik",
  "sachunterricht/klassengemeinschaft": "Freundschaft|Respekt|Mobbing|Schule|Grundschule|Gefühl|Empathie|Diskussion|Toleranz",
  "sachunterricht/kinderrechte": "Kinderrechte|Menschenrechte|UNICEF|Kinderarbeit|Kind|Schule|Armut|Vereinte Nationen|Malala Yousafzai|Kindersoldat|Astrid Lindgren",
  "sachunterricht/berufe": "Beruf|Arbeit|Ausbildung|Handwerk|Bäcker|Arzt|Krankenpfleger|Landwirt|Lehrer|Feuerwehr|Polizist|Tischler|Gärtner|Erzieher|Arbeitslosigkeit",
  "sachunterricht/hilfe-institutionen": "Feuerwehr|Polizei|Notruf|Rotes Kreuz|Krankenhaus|Erste Hilfe|Polizist|Arzt|Ehrenamt|Henri Dunant",
  "sachunterricht/konsum-werbung": "Geld|Taschengeld|Werbung|Bank|Euro|Münze|Supermarkt|Handel|Markt|Fairer Handel|Plakat|Bankkonto",
  "sachunterricht/nachhaltigkeit": "Nachhaltigkeit|Umweltschutz|Klimawandel|Klimaschutz|Vereinte Nationen|Armut|Hunger|Fairer Handel|Recycling|Erneuerbare Energie|Artenvielfalt|Gleichberechtigung",
  "sachunterricht/vielfalt": "Toleranz|Respekt|Behinderung|Inklusion|Rassismus|Gleichberechtigung|Minderheit|Flüchtling|Migration|Religion|Down-Syndrom|Integration",
  "sachunterricht/demokratie": "Demokratie|Wahl|Gemeinde|Bürgermeister|Rathaus|Bundestag|Partei|Grundgesetz|Gesetz|Meinungsfreiheit|Politik|Bundeskanzler",
  "sachunterricht/medien-nutzung": "Medien|Buch|Zeitung|Radio|Fernsehen|Film|Computer|Smartphone|Computerspiel|Internet|Nachrichten|Bibliothek|Künstliche Intelligenz",
  "sachunterricht/internet": "Internet|Website|Suchmaschine|Browser|E-Mail|Chat|Datenschutz|Urheberrecht|Soziale Medien|Hacker|Smartphone|Künstliche Intelligenz",
  "schulgarten/gartenarten": "Garten|Pflanzen|Gemüse|Obst|Küchenkräuter|Biotop",
  "schulgarten/schulgarten-gestalten": "Garten|Gärtner|Biotop|Erdboden|Landkarte|Maßstab|Teich",
  "schulgarten/gartengeraete": "Garten|Gärtner|Werkzeug|Gummistiefel|Erdboden|Unfall|Erste Hilfe",
  "schulgarten/gaertnern-ohne-garten": "Küchenkräuter|Kräuter|Tomate|Radieschen|Salat|Erdbeeren|Pflanzen|Samen",
  "schulgarten/blumen-zierpflanzen": "Blume|Blüte|Tulpen|Rosen|Veilchen|Lilien|Lavendel",
  "schulgarten/kletterpflanzen": "Pflanzen|Bohne|Erbse|Gurke|Weintraube|Rosen|Kürbisse",
  "schulgarten/boden-kompost": "Erdboden|Regenwürmer|Pilze|Bakterien|Dünger|Abfall|Sand|Lehm|Tausendfüßer",
  "schulgarten/aussaat-keimung": "Samen|Pflanzen|Wurzel|Blatt|Bohne|Knospe|Erdboden",
  "schulgarten/gemueseanbau": "Gemüse|Kartoffel|Tomate|Gurke|Karotte|Radieschen|Bohne|Erbse|Zwiebel|Kohl|Kohlrabi|Salat|Spinat|Zucchini|Kürbisse|Rote Bete",
  "schulgarten/kraeuter-wildpflanzen": "Kräuter|Küchenkräuter|Petersilie|Basilikum|Dill|Thymian|Salbei|Lavendel|Brennnessel|Löwenzahn|Gänseblümchen",
  "schulgarten/obst-beeren": "Obst|Obstbaum|Beere|Apfel|Birnen|Kirsche|Erdbeeren|Brombeere|Heidelbeere|Johannisbeere|Stachelbeere|Weintraube|Haselnuss|Walnuss",
  "schulgarten/faerbe-faser-oelpflanzen": "Farbe|Baumwolle|Hanf|Öl|Textilie|Olive|Pflanzen|Safran",
  "schulgarten/ernte-verwertung": "Ernte|Obst|Gemüse|Kartoffel|Apfel|Kürbisse|Erntedankfest|Sauerkraut|Zucker|Kühlschrank|Schimmel",
  "schulgarten/saatgut-vermehrung": "Samen|Blüte|Frucht|Bienen|Kartoffel|Erdbeeren|Zucht",
  "schulgarten/nuetzlinge": "Nützlinge|Marienkäfer|Regenwürmer|Igel|Spinnen|Bienen|Meisen|Fledermäuse|Schädlinge|Läuse|Schnecken",
  "schulgarten/bienenfreundlich": "Bienen|Hummeln|Honig|Blüte|Blume|Lavendel|Insekten|Schmetterlinge",
  "schulgarten/lebensraeume-biotope": "Biotop|Ökosystem|Artenvielfalt|Teich|Wiese|Frösche|Eidechsen|Igel|Insekten|Schmetterlinge",
  "schulgarten/garten-sinne": "Kräuter|Lavendel|Basilikum|Rosen|Nase|Zunge|Haut|Erdbeeren|Blume",
  "schulgarten/forschen-im-garten": "Pflanzen|Pflanzenarten|Lupe|Experiment|Carl von Linné|Blatt|Insekten",
  "schulgarten/gartenjahr-klima": "Jahreszeiten|Frühling|Sommer|Herbst|Winter|Frost|Regen|Klima|Klimawandel|Dürre|Wetter",
  "werken/werkraum-sicherheit": "Werkzeug|Unfall|Erste Hilfe|Handwerk|Notruf|Tischler",
  "werken/planen-orientierungshilfen": "Zeichnung|Modell|Maßstab|Ingenieur|Architektur|Design",
  "werken/messen-anreissen": "Meter|Lineal|Zirkel|Bleistift|Winkel|Maßeinheit",
  "werken/praesentieren-bewerten": "Ausstellung|Museum|Design|Kunst|Plakat",
  "werken/papier-sorten": "Papier|Holz|Buch|Zeitung|Recycling|Pergament|Wald",
  "werken/falten-falzen": "Papier|Basteln|Dreieck|Viereck|Symmetrie|Drachen",
  "werken/schneiden-kleben": "Papier|Basteln|Werkzeug|Mosaik",
  "kunst/farben-entdecken": "Farbe|Regenbogen",
  "kunst/farben-mischen": "Farbe|Malerei",
  "kunst/farben-herstellen": "Farbe|Höhlenmalerei",
  "kunst/malen-techniken": "Malerei|Farbe|Mosaik",
  "kunst/zeichnen-hinsehen": "Bleistift",
  "kunst/drucken": "Holzschnitt|Buchdruck",
  "kunst/schrift-gestalten": "Schrift|Alphabet|Hieroglyphen",
  "kunst/plastisches-gestalten": "Bildhauer|Statue",
  "kunst/bauen-architektur": "Architektur",
  "kunst/spielfiguren": "Kasperletheater|Marionette",
  "kunst/schattentheater": "Theater",
  "kunst/bilder-betrachten": "Kunst|Malerei",
  "kunst/ausstellung-museum": "Museum|Kunst",
  "kunst/fotografie": "Fotografie",
  "kunst/trickfilm": "Zeichentrickfilm|Film",
  "werken/kleisterpapier-schoepfen": "Papier|Farbe|Buch|Recycling|Holz",
  "werken/buchbinden": "Buch|Buchdruck|Papier|Johannes Gutenberg|Bibliothek|Leder|Pergament|Druckerei",
  "werken/fasern-faeden": "Textilie|Wolle|Baumwolle|Seide|Leder|Kleidung|Schafe|Hanf|Jeans",
  "werken/filzen": "Wolle|Schafe|Textilie|Fell|Seife|Wasser",
  "werken/naehen-sticken": "Textilie|Kleidung|Jeans|Baumwolle|Seide|Teppich von Bayeux",
  "werken/weben": "Textilie|Wolle|Baumwolle|Seide|Kleidung|Industrielle Revolution",
  "werken/holz-baum-brett": "Holz|Baum|Wald|Rinde|Förster|Tischler|Zimmermann|Fichten|Kiefern (Bäume)|Eichen|Buchen|Möbel",
  "werken/saegen-feilen-schleifen": "Werkzeug|Holz|Tischler|Handwerk|Metall",
  "werken/bohren-nageln-leimen": "Schraube|Nagel (Werkzeug)|Werkzeug|Tischler|Zimmermann|Holz|Möbel",
  "werken/oberflaechen": "Farbe|Wachs|Öl|Rost|Holz|Maler",
  "werken/konstruktionen": "Brücke|Turm|Eiffelturm|Hochhaus|Fachwerk|Architektur|Beton|Dreieck",
  "werken/fahrzeugbau": "Rad|Achse|Auto|Verkehrsmittel|Lastwagen|Bus|Eisenbahn|Motor|Bremse (Technik)",
  "werken/foerdertechnik": "Kran|Flaschenzug|Rad|Kraft|Bagger|Hebel|Seilbahn|Hafen",
  "werken/ton": "Keramik|Töpferei|Lehm|Mosaik|Archäologie",
  "werken/stromkreis-modell": "Stromkreis|Elektrizität|Batterie|Glühlampe|Kupfer|Metall",
  "werken/energie-kraftwerk": "Kraftwerk|Elektrizität|Generator|Turbine|Kohle|Atomenergie|Wasserkraft|Windkraft|Sonnenenergie|Transformator|Erneuerbare Energie",
  "werken/motor-getriebe": "Motor|Zahnrad|Dampfmaschine|Rad|Elektrizität|Benzin|Diesel|Auto|Maschine",
  "werken/roboterspiel-algorithmen": "Roboter|Programmieren|Computer|Informatik|Ada Lovelace|Künstliche Intelligenz",
  "werken/grafisch-programmieren": "Programmieren|Computer|Informatik|Software|App|Roboter|Computerspiel|Ada Lovelace",
  "musik/stimme": "Stimme|Gesang|Chor|Lunge|Hals|Ohr",
  "musik/lieder-lernen": "Lied|Gesang|Chor|Musik|Dirigent",
  "musik/lieder-jahr": "Lied|Weihnachten|Frühling|Herbst|Winter",
  "musik/lieder-welt": "Lied|Musik|Sprache|Kultur",
  "musik/kanon": "Chor|Gesang|Lied",
  "musik/sprechverse-rap": "Hip Hop|Gedicht|Sprache",
  "musik/koerperklaenge": "Musik|Schlagzeug|Tanz",
  "musik/grundschlag-takt": "Musik|Schlagzeug|Trommel|Tanz",
  "musik/bausteine": "Musik|Kuckuck|Trommel",
  "musik/orff": "Xylophon|Trommel|Musikinstrument|Glocke",
  "musik/begleiten": "Musikinstrument|Gitarre|Xylophon|Klavier",
  "musik/klanggeschichten": "Gewitter|Trommel|Musikinstrument|Musik",
  "musik/instrumente-bauen": "Musikinstrument|Flöte|Trommel|Saite|Schall",
  "musik/genau-hoeren": "Ohr|Schall|Musik|Lärm",
  "musik/orchester": "Orchester|Musikinstrument|Dirigent|Streichinstrument|Geige|Bratsche|Cello|Kontrabass|Blasinstrument|Flöte|Klarinette|Trompete|Posaune|Horn|Pauke|Harfe",
  "musik/musik-erzaehlt": "Musik|Antonio Vivaldi|Jahreszeiten|Orchester|Komponist",
  "musik/band-welt": "Schlagzeug|Gitarre|Trommel|Rockmusik|Popmusik|Jazz|Musikinstrument",
  "musik/formen": "Musik|Lied|Komponist",
  "musik/musik-bewegung": "Tanz|Ballett|Musik",
  "musik/taenze": "Tanz|Volk|Ballett|Musik",
  "musik/tanz-erfinden": "Tanz|Ballett|Hip Hop",
  "musik/musik-malen": "Musik|Zeichnung|Farbe|Kunst",
  "musik/notenwerte": "Musik|Klavier|Komponist",
  "musik/noten-lesen": "Musik|Klavier|Flöte",
  "musik/tonleiter-dur-moll": "Musik|Klavier|Xylophon",
  "musik/vortragszeichen": "Musik|Orchester|Dirigent|Italienische Sprache",
  "musik/bach": "Johann Sebastian Bach|Orgel|Barock|Komponist|Weimar",
  "musik/komponisten": "Komponist|Wolfgang Amadeus Mozart|Ludwig van Beethoven|Antonio Vivaldi|Joseph Haydn|Nationalhymne",
  "musik/musikland-thueringen": "Thüringen|Johann Sebastian Bach|Weimar|Wartburg",
  "musik/konzert-theater": "Oper|Musical|Theater|Orchester|Bühne|Ballett",
  "musik/musik-medien": "Radio|Schall|Ohr|Mikrofon|Computer|Lärm|Urheberrecht",
};
const artikelZu = key => (THEMEN[key] || "").split("|").filter(Boolean);

/* ---------- Schnittstelle ---------- */
async function api(p) {
  const ab = new AbortController(), t = setTimeout(() => ab.abort(), 20000);
  try {
    const r = await fetch(SEITE + "api.php?" + new URLSearchParams({ ...p, format: "json", formatversion: 2, origin: "*", maxage: 86400, smaxage: 86400 }), { signal: ab.signal });
    if (!r.ok) throw new Error("fehler");
    const d = await r.json(); if (d.error) throw new Error(d.error.code === "missingtitle" ? "fehlt" : "fehler");
    return d;
  } finally { clearTimeout(t); }
}
const adresse = titel => SEITE + "wiki/" + encodeURIComponent(titel.replace(/ /g, "_"));
/* einmal holen, bei Fehler beim nächsten Mal neu versuchen */
const gemerkt = f => { const m = new Map(); return k => { if (!m.has(k)) { const p = f(k); m.set(k, p); p.catch(() => m.delete(k)); } return m.get(k); }; };

const vorschau = gemerkt(async () => { const r = await fetch("daten/klexikon.json"); if (!r.ok) throw new Error("fehler"); return r.json(); });
/* Pfad auf Commons → verkleinertes Bild. Nur feste Breiten (330, 960), andere liefert Wikimedia nicht mehr zuverlässig. */
function kachelbild(pfad) {
  if (!pfad || /^https:/.test(pfad)) return pfad || "";
  const teile = pfad.split("/").map(encodeURIComponent), name = teile[2];
  return `${COMMONS}thumb/${teile.join("/")}/330px-${name}${/\.svg$/i.test(name) ? ".png" : ""}`;
}

/* ---------- Artikel lesen ---------- */
const HOCH = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "-": "⁻" }, TIEF = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉" };
/* Absatz → Läufe [Text, Artikelname?]; Verweise nur auf andere Klexikon-Artikel */
function laeufe(el) {
  const aus = [];
  const dazu = (t, a) => { const l = aus[aus.length - 1]; if (l && (l[1] || "") === (a || "")) l[0] += t; else aus.push(a ? [t, a] : [t]); };
  (function geh(n, a) {
    for (const k of n.childNodes) {
      if (k.nodeType === 3) { dazu(k.nodeValue.replace(/\s+/g, " "), a); continue; }
      if (k.nodeType !== 1 || k.matches("figure, img, table, style, script, audio, video, .reference, .noprint, ul, ol")) continue;
      if (k.matches("br")) { dazu(" ", a); continue; }
      if (k.matches("sup, sub")) { const m = k.matches("sup") ? HOCH : TIEF, t = k.textContent; dazu([...t].every(z => m[z]) ? [...t].map(z => m[z]).join("") : t, a); continue; }
      const h = k.matches("a[href]") && /^\/(?:wiki\/|index\.php\/)([^?#:]+)(?:#.*)?$/.exec(k.getAttribute("href"));
      let ziel = a; if (h && !k.classList.contains("new")) try { ziel = decodeURIComponent(h[1]).replace(/_/g, " "); } catch { }
      geh(k, ziel);
    }
  })(el, "");
  if (aus.length) { aus[0][0] = aus[0][0].trimStart(); aus[aus.length - 1][0] = aus[aus.length - 1][0].trimEnd(); }
  return aus.filter(x => x[0]);
}
const text = l => l.map(x => x[0]).join("");
function bild(kasten, unterschrift) {
  const img = kasten.querySelector("img"); if (!img) return null;
  let u; try { u = new URL(img.getAttribute("src"), SEITE); } catch { return null; }
  const datei = /\/wiki\/(?:Datei|File):([^?#]+)/.exec(img.closest("a")?.getAttribute("href") || "")?.[1];
  const breite = +img.getAttribute("data-file-width") || 0, hoehe = +img.getAttribute("data-file-height") || 0;
  let name = ""; try { name = decodeURIComponent(datei || u.pathname.split("/").pop()).replace(/_/g, " "); } catch { return null; }
  const titel = (unterschrift?.textContent || "").replace(/\s+/g, " ").trim();
  if (/(^|\.)wikimedia\.org$/.test(u.hostname)) {
    const m = /^(\/wikipedia\/commons\/)(?:thumb\/)?([0-9a-f]\/[0-9a-f]{2}\/[^/]+)/.exec(u.pathname); if (!m) return null;
    const teil = m[2], endung = /\.svg$/i.test(teil) ? ".png" : /\.tiff?$/i.test(teil) ? ".jpg" : "", vor = /\.tiff?$/i.test(teil) ? "lossy-page1-" : "";
    const auf = w => endung !== ".jpg" && endung !== ".png" && breite && breite <= w ? COMMONS + teil : `${COMMONS}thumb/${teil}/${vor}${w}px-${teil.split("/")[2]}${endung}`;
    return { name, titel, klein: auf(330), gross: auf(960), b: breite, h: hoehe, eigen: false };
  }
  if (u.origin + "/" !== SEITE) return null;
  return { name, titel, klein: u.href, gross: u.href.replace(/\/thumb(\/.+)\/[^/]+$/, "$1"), b: breite, h: hoehe, eigen: true };
}
/* HTML des Artikels → { titel, absch: [{ h, teile: [{ p: Läufe } | { l: [Läufe] }], bilder }] } */
function lesen(titel, html) {
  const w = new DOMParser().parseFromString(html, "text/html").querySelector(".mw-parser-output"), absch = [{ h: "", teile: [], bilder: [] }];
  const akt = () => absch[absch.length - 1];
  const bildDazu = b => { if (b && !absch.some(a => a.bilder.some(x => x.name === b.name))) akt().bilder.push(b); };
  for (const k of w?.children || []) {
    if (k.matches("hr")) break;   // darunter steht nur noch Eigenes vom Klexikon (Verweise, Spenden)
    const h = k.matches("h2, h3, h4") ? k : k.matches(".mw-heading") ? k.querySelector("h2, h3, h4") : null;
    if (h) { absch.push({ h: h.textContent.replace(/\s+/g, " ").trim(), teile: [], bilder: [] }); continue; }
    if (k.matches("ul.gallery")) { k.querySelectorAll("li.gallerybox").forEach(g => bildDazu(bild(g, g.querySelector(".gallerytext")))); continue; }
    if (k.matches("figure")) { bildDazu(bild(k, k.querySelector("figcaption"))); continue; }
    if (k.matches("p")) {
      k.querySelectorAll("figure").forEach(f => bildDazu(bild(f, f.querySelector("figcaption"))));
      const l = laeufe(k); if (text(l).trim()) akt().teile.push({ p: l });
    } else if (k.matches("ul, ol")) {
      const l = [...k.children].filter(x => x.matches("li")).map(laeufe).filter(x => text(x).trim()); if (l.length) akt().teile.push({ l });
    }
  }
  return { titel, absch: absch.filter(a => a.teile.length || a.bilder.length) };
}
const artikel = gemerkt(async titel => {
  const d = await api({ action: "parse", page: titel, prop: "text", redirects: 1, disabletoc: 1, disableeditsection: 1 });
  const a = lesen(d.parse.title, d.parse.text);
  if (!a.absch.some(x => x.teile.length)) throw new Error("fehlt");
  a.url = adresse(a.titel); return a;
});

/* Urheber und Lizenz der Bilder eines Artikels: Name → bq (plan/BILDQUELLEN.md) */
const klartext = h => (new DOMParser().parseFromString(String(h || ""), "text/html").body.textContent || "").replace(/\s+/g, " ").trim();
const nachweise = gemerkt(async titel => {
  const a = await artikel(titel), namen = a.absch.flatMap(x => x.bilder.map(b => b.name)), m = new Map();
  for (let i = 0; i < namen.length; i += 40) {
    const d = await api({ action: "query", prop: "imageinfo", titles: namen.slice(i, i + 40).map(n => "Datei:" + n).join("|"), iiprop: "url|extmetadata", iiextmetadatafilter: "Artist|LicenseShortName", iilimit: 1 });
    for (const s of d.query?.pages || []) {
      const q = s.imageinfo?.[0]; if (!q) continue;
      const e = q.extmetadata || {}, w = klartext(e.Artist?.value).replace(/\s*\((talk|Diskussion)\)/gi, "").slice(0, 70), u = /^https:\/\//.test(q.descriptionurl || "") ? q.descriptionurl : "";
      m.set(s.title.replace(/^[^:]+:/, ""), { a: "netz", w: w || "Urheber siehe Bildseite", l: (e.LicenseShortName?.value || "").replace("Public domain", "gemeinfrei"), u });
    }
  }
  return m;
});
/* Bild so, wie js/fremdbild.js es braucht; Bilder, die nur beim Klexikon liegen, lassen sich nicht auslesen (kein CORS) */
function alsFremd(a, b, bq) {
  return { id: b.gross, titel: b.titel || a.titel, bq: bq || { a: "netz", w: "Wikimedia Commons", l: "", u: "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(b.name.replace(/ /g, "_")) },
    hole: async () => { for (const u of [b.gross, b.klein]) { const r = await fetch(u, { referrerPolicy: "no-referrer" }).catch(() => null); if (r?.ok) return r.blob(); } throw new Error("fehler"); } };
}

/* ---------- Suchen ---------- */
function ersterSatz(t) {
  const teile = String(t || "").replace(/\s+/g, " ").trim().split(/(?<=[a-zäöüß0-9)“][.!?]) (?=[A-ZÄÖÜ„])/); let aus = teile[0];
  for (const x of teile.slice(1)) { if (aus.length >= 70 || aus.length + x.length > 150) break; aus += " " + x; }
  return aus;
}
/* → [{ titel, satz, bild }]; Namen, die mit dem Suchwort beginnen, zuerst */
const suche = gemerkt(async q => {
  const was = { action: "query", prop: "extracts|pageimages", exintro: 1, explaintext: 1, exlimit: 20, piprop: "name", pilimit: 20, redirects: 1 };
  const [v, s] = await Promise.all([api({ ...was, generator: "prefixsearch", gpssearch: q, gpslimit: 8 }), api({ ...was, generator: "search", gsrsearch: q, gsrlimit: 12 })]);
  const w = q.toLowerCase(), l = new Map(), sort = d => (d.query?.pages || []).sort((a, b) => a.index - b.index);
  const rang = t => { t = t.toLowerCase(); return t === w ? 0 : t.startsWith(w) && t.length - w.length <= 2 ? 1 : 2; };
  for (const p of [...sort(v), ...sort(s)]) if (p.extract && !l.has(p.title) && !/^Artikelübersicht|^Klexikon/.test(p.title)) l.set(p.title, { titel: p.title, satz: ersterSatz(p.extract), bild: "", datei: p.pageimage?.replace(/_/g, " ") });
  /* Ort der Bilder: aus daten/klexikon.json oder nachfragen */
  const da = await vorschau("").catch(() => ({})), offen = [...l.values()].filter(x => { x.bild = kachelbild(da[x.titel]?.[1]); return !x.bild && x.datei; });
  if (offen.length) await api({ action: "query", prop: "imageinfo", iiprop: "url", titles: offen.map(x => "Datei:" + x.datei).join("|") }).then(d => {
    for (const s of d.query?.pages || []) { const u = (s.imageinfo?.[0]?.url || "").split("?")[0], n = s.title.replace(/^[^:]+:/, "");
      for (const x of offen) if (x.datei === n) x.bild = u.startsWith(COMMONS) ? kachelbild(decodeURIComponent(u.slice(COMMONS.length))) : u.startsWith(SEITE) ? u : ""; }
  }).catch(() => { });
  return [...l.values()].sort((a, b) => rang(a.titel) - rang(b.titel));
});
/* genauer Artikel zu einem der Namen, sonst "" */
async function titelZu(namen) {
  const d = await vorschau("").catch(() => ({}));
  for (const n of namen) for (const e of ["", "e", "n", "en"]) if (Object.hasOwn(d, n + e)) return n + e;
  return "";
}
async function kacheln(namen) {
  const d = await vorschau("").catch(() => ({}));
  return namen.map(titel => ({ titel, satz: d[titel]?.[0] || "", bild: kachelbild(d[titel]?.[1]) }));
}

/* ---------- Tafel ---------- */
const woerter = t => (t.match(/[\p{L}\p{N}][\p{L}\p{N}\-]*/gu) || []).length;
/* Artikel → Tafelseiten: wenig Text, groß lesbar, dazu ein Bild. ab = Nummer des Abschnitts */
const JE_SEITE = 58;
function seiten(a) {
  const aus = [];
  a.absch.forEach((s, ab) => {
    const st = [];
    for (const t of s.teile) {
      if (t.l) { t.l.forEach(l => st.push({ t: text(l), punkt: true })); continue; }
      const p = text(t.p);
      if (woerter(p) <= JE_SEITE) { st.push({ t: p }); continue; }
      let teil = "";   // langer Absatz: an Satzgrenzen teilen, möglichst gleich lang
      const ziel = woerter(p) / Math.ceil(woerter(p) / JE_SEITE);
      for (const x of p.split(/(?<=[a-zäöüß0-9)“][.!?]) (?=[A-ZÄÖÜ„])/)) {
        if (teil && woerter(teil) + woerter(x) / 2 > ziel) { st.push({ t: teil }); teil = ""; }
        teil += (teil ? " " : "") + x;
      }
      if (teil) st.push({ t: teil });
    }
    const gruppen = []; let n = 1e9;
    for (const x of st) { const w = woerter(x.t); if (n + w > JE_SEITE + 8) { gruppen.push([]); n = 0; } gruppen[gruppen.length - 1].push(x); n += w; }
    const b = [...s.bilder], h = s.h || a.titel;
    gruppen.forEach(g => aus.push({ ab, h, text: g, bild: b.shift() || null }));
    b.forEach(x => aus.push({ ab, h, text: [], bild: x }));
  });
  return aus;
}
/* Artikel an die Tafel, ab = Abschnitt, mit dem es losgeht */
async function anDieTafel(titel, ab = 0) {
  const a = await artikel(titel), seite = Math.max(0, seiten(a).findIndex(s => s.ab === ab)), neu = { titel: a.titel, seite };
  if (window.KL?.einst) { Object.assign(KL.einst("klexikon", {}), neu); KL.speichern(); }
  else try {   // Tafeltool noch nicht geladen, wie TafelBild.senden
    const D = JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}"), k = (D.klassen || []).find(x => x.id === D.aktiv), ort = k ? (k.einst ||= {}) : (D.einst ||= {});
    ort.klexikon = { ...(ort.klexikon || {}), ...neu }; localStorage.setItem("gsp.klassenwerkzeuge", JSON.stringify(D));
  } catch { }
  location.hash = "#/klasse/klexikon";
}

/* ---------- Arbeitsblatt ---------- */
/* teile = [{ h, t: [Zeilen] }] → Baustein „Text“ mit Quellenzeile */
async function aufsBlatt(a, teile, ganz) {
  const stern = t => t.replace(/\*/g, "");
  let t = `**${stern(a.titel)}**`, h = "";
  for (const x of teile) { if (x.h && x.h !== h) t += `\n\n**${stern(x.h)}**`; h = x.h; t += (x.h ? "\n" : "\n\n") + x.t.map(stern).join("\n"); }
  await window.Portal.blattKern();
  const doc = ABSpeicher.aktuell();
  doc.bs.push(AB.vorschlagBaustein({ typ: "text", d: { text: t, herkunft: `klexikon.zum.de, „${a.titel}“${ganz ? "" : " (Auszug)"}, ${LIZENZ}` } }));
  ABSpeicher.speichere(doc); window.Portal.zaehler();
}

/* Wikimedia lehnt viele Bilder auf einmal manchmal ab: nach kurzer Pause noch zweimal versuchen, erst dann aufgeben */
function bildFehler(el, danach) {
  const mal = new WeakMap();
  el.addEventListener("error", e => {
    const i = e.target; if (!i.matches?.("img")) return;
    const n = (mal.get(i) || 0) + 1, src = i.src; mal.set(i, n);
    if (n > 2 || navigator.onLine === false) return danach(i);
    i.style.visibility = "hidden"; i.addEventListener("load", () => { i.style.visibility = ""; }, { once: true });
    setTimeout(() => { if (i.isConnected) { i.removeAttribute("src"); i.src = src; } }, n * 1500 + Math.random() * 1500);
  }, true);
}

/* ---------- Oberfläche auf der Themenseite ---------- */
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC = {
  buch: svg('<path d="M12 6.5C10 5 7.3 4.5 3.5 4.5v13.5c3.800 0 6.500.5 8.500 2 2-1.5 4.700-2 8.500-2V4.5c-3.800 0-6.500.5-8.500 2zM12 6.5V20"/>'),
  suche: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'), links: svg('<path d="m15 6-6 6 6 6"/>'),
  blatt: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>'),
  haken: svg('<path d="m5 12 5 5 9-10"/>'), raus: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
};
const css = () => { for (const h of ["css/pflanzenfotos.css", "css/klexikon.css"]) if (!document.querySelector(`link[href="${h}"]`)) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = h; document.head.appendChild(l); } };
const ANFANG = 8;

/* key = Thema. nur = Artikelname: zeigt allein diesen Artikel ohne Suche und Übersicht (Großansicht der Tiere) */
function einbau(el, key, nur) {
  css();
  const eigene = artikelZu(key), $ = s => el.querySelector(s);
  let lauf = 0, liste = null, weg = [], akt = null, wahl = null;   // liste = { q, treffer, alle }, weg = Artikel, von denen man kam
  el.innerHTML = `<div class="pfo ein kx">
    <header class="pfo-kopf"${nur ? " hidden" : ""}><form class="pfo-suche" role="search">${IC.suche}<input type="search" maxlength="60" enterkeyhint="search" autocomplete="off" placeholder="Im ganzen Klexikon suchen" aria-label="Im Klexikon suchen"><button class="pfo-los">Suchen</button></form></header>
    <div class="pfo-inhalt" tabindex="-1" aria-live="polite"></div>
    <footer class="pfo-fuss"><span>Texte: <a href="${SEITE}" target="_blank" rel="noopener noreferrer">klexikon.zum.de</a>, <a href="${LIZENZ_URL}" target="_blank" rel="noopener noreferrer">${LIZENZ}</a></span><span>Das Lexikon für Kinder</span></footer></div>`;
  const box = $(".pfo-inhalt"), feld = $("input");
  const hinweis = (titel, t, k) => `<div class="pfo-leer">${IC.buch}<b>${titel}</b>${t ? `<p>${t}</p>` : ""}<div>${k}</div></div>`;
  const stoerung = () => hinweis("Das Klexikon lässt sich gerade nicht laden", navigator.onLine === false ? "Du bist offline." : "", `<button type="button" class="knopf" data-nochmal>Noch einmal versuchen</button>`);
  const obenHin = () => { const r = el.closest(".abschnitt") || el, y = r.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .6) r.scrollIntoView({ block: "start" }); };

  /* ---------- Übersicht ---------- */
  const karte = k => `<button type="button" class="pfo-k kx-k" data-a="${esc(k.titel)}"><span class="pfo-bild${k.bild ? "" : " fehlt"}">${IC.buch}${k.bild ? `<img src="${esc(k.bild)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}</span><b>${esc(k.titel)}</b><span class="kx-satz">${esc(k.satz)}</span></button>`;
  async function uebersicht(fokus) {
    const nr = ++lauf; akt = null; wahl = null; weg = [];
    if (!liste) { const t = await kacheln(eigene); if (nr !== lauf) return; liste = { q: "", treffer: t, alle: t.length <= ANFANG + 1 }; }
    const { q, treffer, alle } = liste; feld.value = q;
    box.innerHTML = (q ? `<div class="kx-zeile"><span>${treffer.length === 1 ? "1 Artikel" : treffer.length + " Artikel"} zu „${esc(q)}“</span>${eigene.length ? `<button type="button" class="pfo-zurueck" data-thema>Artikel zum Thema</button>` : ""}</div>` : "")
      + (treffer.length ? `<div class="pfo-raster">${(alle ? treffer : treffer.slice(0, ANFANG)).map(karte).join("")}</div>${alle ? "" : `<button type="button" class="knopf pfo-mehr">Alle ${treffer.length} Artikel zeigen</button>`}`
        : hinweis("Dazu gibt es keinen Artikel", "Versuch es mit einem anderen oder kürzeren Wort.", ""));
    if (fokus) { obenHin(); [...box.querySelectorAll("[data-a]")].find(b => b.dataset.a === fokus)?.focus({ preventScroll: true }); }
  }
  async function suchen(q) {
    const nr = ++lauf; akt = null; wahl = null; feld.value = q;
    box.innerHTML = `<div class="pfo-raster lade" role="status" aria-label="Artikel werden gesucht">${'<span class="pfo-k"><span class="pfo-bild"></span><b></b><i></i></span>'.repeat(4)}</div>`;
    try { const t = await suche(q); if (nr !== lauf) return; liste = { q, treffer: t, alle: true }; uebersicht(); }
    catch { if (nr === lauf) { box.innerHTML = stoerung(); $("[data-nochmal]").onclick = () => suchen(q); } }
  }

  /* ---------- Artikel ---------- */
  const htmlLaeufe = l => l.map(([t, a]) => a ? `<a href="${esc(adresse(a))}" data-a="${esc(a)}">${esc(t)}</a>` : esc(t)).join("");
  const teilHtml = (t, i, j) => `<div class="kx-teil" data-t="${i}.${j}">${t.p ? `<p>${htmlLaeufe(t.p)}</p>` : `<ul>${t.l.map(x => `<li>${htmlLaeufe(x)}</li>`).join("")}</ul>`}</div>`;
  const bildHtml = (b, i, j) => `<figure class="kx-bild" data-b="${i}.${j}"><div class="kx-rahmen"><button type="button" class="kx-foto" aria-label="Bild vergrößern"><img src="${esc(b.klein)}" alt="${esc(b.titel)}" loading="lazy" referrerpolicy="no-referrer"${b.b && b.h ? ` style="aspect-ratio:${b.b}/${b.h}"` : ""}></button>${b.eigen ? "" : `<span class="bild-kn">${Fremdbild.knoepfe(b.titel, { tafel: "data-bt", blatt: "data-bb" })}</span>`}</div>
      <figcaption>${esc(b.titel)}<small></small></figcaption></figure>`;
  const zurueckText = () => weg.length ? `Zurück zu „${weg[weg.length - 1]}“` : liste?.q ? "Alle Treffer" : "Alle Artikel";
  async function zeige(titel, rueck) {
    const nr = ++lauf; if (akt && !rueck) weg.push(akt.titel); akt = null; wahl = null;
    const kopf = nur && !weg.length ? "" : `<div class="kx-oben"><button type="button" class="pfo-zurueck" data-zurueck>${IC.links}${esc(zurueckText())}</button></div>`;
    box.innerHTML = kopf + `<div class="kx-lade" role="status">Der Artikel wird geladen …</div>`; obenHin();
    let a; try { a = await artikel(titel); } catch (e) {
      if (nr !== lauf) return;
      box.innerHTML = kopf + (e.message === "fehlt" ? hinweis("Diesen Artikel gibt es im Klexikon nicht mehr", "", "") : stoerung()); const n = $("[data-nochmal]"); if (n) n.onclick = () => zeige(titel, true); return;
    }
    if (nr !== lauf) return;
    akt = a;
    box.innerHTML = kopf + `<article class="kx-artikel"><h3>${esc(a.titel)}</h3><div class="kx-leiste"></div>
      ${nur ? "" : '<div class="kx-tiere" hidden></div>'}${a.absch.map((s, i) => `<section class="${s.bilder.length ? "mit-bild" : ""}">${s.h ? `<header><h4>${esc(s.h)}</h4><button type="button" class="kx-ab" data-tafel="${i}" data-tip="Ab hier an die Tafel" aria-label="„${esc(s.h)}“ an die Tafel">${window.TafelBild.IC}</button></header>` : ""}
        <div class="kx-text">${s.teile.map((t, j) => teilHtml(t, i, j)).join("")}</div>${s.bilder.length ? `<div class="kx-bilder">${s.bilder.map((b, j) => bildHtml(b, i, j)).join("")}</div>` : ""}</section>`).join("")}</article>`;
    leiste(); ($("[data-zurueck]") || box).focus({ preventScroll: true });
    box.querySelectorAll(".kx-rahmen .bild-kn").forEach(k => Fremdbild.anBild(k.parentNode.querySelector("img"), k)); bildKnoepfe(); if (!nur) tiere(a);
    nachweise(a.titel).then(m => { if (akt === a) { a.bq = m; box.querySelectorAll(".kx-bild").forEach(f => { const b = zuBild(f), q = m.get(b.name); f.querySelector("small").innerHTML = q ? `Bild: ${esc(Fremdbild.nachweis({ ...q, u: "" }))}${q.u ? ` <a href="${esc(q.u)}" target="_blank" rel="noopener noreferrer">Bildseite</a>` : ""}` : ""; }); } }).catch(() => { });
  }
  /* Fotos und Stimmen zu diesem Artikel (js/artenstimmen.js) */
  async function tiere(a) {
    const l = await window.Artenstimmen?.zuArtikel(a.titel).catch(() => []), k = $(".kx-tiere"); if (akt !== a || !k || !l?.length) return;
    k.innerHTML = `<b>Fotos und Stimmen</b>${l.map((x, i) => `<button type="button" data-tier="${i}"><img src="${esc(x.bild)}" alt="" loading="lazy" referrerpolicy="no-referrer">${esc(x.name)}</button>`).join("")}`; k.hidden = false;
    k.onclick = e => { const x = l[e.target.closest("[data-tier]")?.dataset.tier]; if (x) Artenverbund.auf(l.map(y => ({ ...y, klein: y.bild })), l.indexOf(x)); };
  }
  function zurueck() { if (wahl) { wahl = null; return leiste(); } if (weg.length) return zeige(weg.pop(), true); const t = akt?.titel; uebersicht(t || " "); }

  /* ---------- Text aufs Arbeitsblatt: Absätze antippen ---------- */
  const alleTeile = () => akt.absch.flatMap((s, i) => s.teile.map((t, j) => [i + "." + j, s, t]));
  const zeilen = t => t.p ? [text(t.p)] : t.l.map(x => "– " + text(x));
  const zahl = () => alleTeile().filter(([k]) => wahl.has(k)).reduce((n, [, , t]) => n + woerter(zeilen(t).join(" ")), 0);
  function leiste(fertig) {
    const l = $(".kx-leiste"); $(".kx-artikel").classList.toggle("waehlt", !!wahl);
    box.querySelectorAll(".kx-teil").forEach(d => { const an = !!wahl?.has(d.dataset.t); d.classList.toggle("an", an);
      if (wahl) { d.setAttribute("role", "checkbox"); d.setAttribute("aria-checked", an); d.tabIndex = 0; } else ["role", "aria-checked", "tabindex"].forEach(x => d.removeAttribute(x)); });
    if (wahl) { const n = zahl();
      l.innerHTML = `<span class="kx-stand"><b>Absätze antippen</b>${n ? `${wahl.size === 1 ? "1 Absatz" : wahl.size + " Absätze"}, ${n} Wörter` : "Noch nichts ausgewählt"}</span><button type="button" class="knopf" data-ab>Abbrechen</button><button type="button" class="knopf pfo-haupt" data-legen ${n ? "" : "disabled"}>${IC.blatt}<span>Aufs Arbeitsblatt</span></button>`;
    } else l.innerHTML = `<button type="button" class="knopf pfo-haupt" data-tafel="0">${window.TafelBild.IC}<span>An die Tafel</span></button><button type="button" class="knopf" data-waehlen>${IC.blatt}<span>Text aufs Arbeitsblatt</span></button><a class="knopf" href="${esc(akt.url)}" target="_blank" rel="noopener noreferrer">${IC.raus}Im Klexikon öffnen</a>${fertig ? `<span class="pfo-drauf" role="status">${IC.haken}Auf dem Arbeitsblatt</span><a class="knopf" href="#/arbeitsblatt">Öffnen</a>` : ""}`;
  }
  function waehlen() {
    wahl = new Set(); let n = 0;   // Vorschlag: die Einleitung, höchstens rund 120 Wörter
    for (const [k, s, t] of alleTeile()) { const w = woerter(zeilen(t).join(" ")); if (s !== akt.absch[0] || (n && n + w > 120)) break; wahl.add(k); n += w; }
    leiste();
  }
  const umschalten = d => { wahl.has(d.dataset.t) ? wahl.delete(d.dataset.t) : wahl.add(d.dataset.t); leiste(); };

  /* Knopf zeigt, was passiert; bei Fehler wieder frei */
  async function tun(k, was, danach) {
    const s = k.querySelector("span"), alt = s?.textContent; k.disabled = true; k.classList.add("laeuft"); if (s) s.textContent = "Wird geholt …";
    try { await was(); if (k.isConnected) { k.disabled = false; k.classList.remove("laeuft"); if (s) s.textContent = alt; danach?.(); } }
    catch (e) { console.error(e); if (!k.isConnected) return; k.disabled = false; k.classList.remove("laeuft"); if (s) s.textContent = "Noch einmal versuchen"; k.dataset.tip = "Hat nicht geklappt, noch einmal versuchen"; }
  }
  const zuBild = f => { const [i, j] = f.dataset.b.split("."); return akt.absch[i].bilder[j]; };
  const fremd = b => alsFremd(akt, b, akt.bq?.get(b.name));
  const bildKnoepfe = () => box.querySelectorAll(".kx-bild [data-bb]").forEach(k => { if (Fremdbild.istDrauf(fremd(zuBild(k.closest(".kx-bild"))))) Fremdbild.knopfDrauf(k); });
  /* Quelle muss mit: erst den Nachweis abwarten */
  const mitQuelle = async (a, b) => { const m = a.bq || await nachweise(a.titel).catch(() => null); return alsFremd(a, b, m?.get(b.name)); };

  el.addEventListener("submit", e => { e.preventDefault(); const q = feld.value.trim(); if (!q) { liste = null; return uebersicht(); } if (q.length < 2) return feld.focus(); if (matchMedia("(hover:none)").matches) feld.blur(); weg = []; suchen(q); });
  feld.addEventListener("search", () => { if (!feld.value && liste?.q) { liste = null; uebersicht(); } });
  el.addEventListener("click", e => {
    const b = s => e.target.closest(s); let k; if (nur) e.stopPropagation();   // sonst reagiert die Großansicht des Tiers auf dieselben Knöpfe
    if (wahl && (k = b(".kx-teil"))) { e.preventDefault(); return umschalten(k); }
    if (k = b("[data-a]")) { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); zeige(k.dataset.a); }
    else if (b("[data-zurueck]")) zurueck();
    else if (b("[data-thema]")) { liste = null; uebersicht(); }
    else if (b(".pfo-mehr")) { liste.alle = true; const n = ANFANG; uebersicht().then(() => box.querySelectorAll(".kx-k")[n]?.focus({ preventScroll: true })); }
    else if (k = b("[data-tafel]")) tun(k, () => anDieTafel(akt.titel, +k.dataset.tafel));
    else if (b("[data-waehlen]")) waehlen();
    else if (b("[data-ab]")) { wahl = null; leiste(); }
    else if (k = b("[data-legen]")) { const g = alleTeile(), l = g.filter(([x]) => wahl.has(x)); tun(k, () => aufsBlatt(akt, l.map(([, s, t]) => ({ h: s.h, t: zeilen(t) })), g.length === l.length), () => { wahl = null; leiste(true); }); }
    else if (k = b("[data-bt]")) { const a = akt, x = zuBild(k.closest(".kx-bild")); tun(k, async () => Fremdbild.anDieTafel(await mitQuelle(a, x))); }
    else if (k = b("[data-bb]")) { const a = akt, x = zuBild(k.closest(".kx-bild")); if (Fremdbild.istDrauf(fremd(x))) location.hash = "#/arbeitsblatt"; else tun(k, async () => Fremdbild.aufsBlatt(await mitQuelle(a, x)), bildKnoepfe); }
    else if (k = b(".kx-foto")) { const x = zuBild(k.closest(".kx-bild")); window.Portal.lupe(x.gross, x.titel); }
  });
  bildFehler(el, i => i.closest(".pfo-bild, .kx-bild")?.classList.add("fehlt"));
  el.addEventListener("keydown", e => {
    if (wahl && e.target.matches(".kx-teil") && (e.key === " " || e.key === "Enter")) { e.preventDefault(); const t = e.target.dataset.t; umschalten(e.target); $(`.kx-teil[data-t="${t}"]`).focus(); }
    else if (e.key === "Escape" && (wahl || box.querySelector("[data-zurueck]"))) { e.preventDefault(); e.stopPropagation(); zurueck(); }
  });

  if (nur) zeige(nur); else {
  const b = new IntersectionObserver(es => { if (!es.some(x => x.isIntersecting)) return; b.disconnect(); if (el.isConnected && !liste && !akt && !lauf) uebersicht(); }, { rootMargin: "500px" });
  b.observe(el);
  }
  /* zurueck(): einen Schritt zurück, false = es gibt keinen */
  return { zeige: t => { weg = []; akt = null; zeige(t); }, zurueck: () => { if (!wahl && nur && !weg.length) return false; zurueck(); return true; } };
}

/* Karten für die gemeinsame Übersicht und Suche (js/mediathek.js) */
async function karten(thema, q) {
  const l = q ? await suche(q) : await kacheln(artikelZu(thema));
  return l.map(k => ({ titel: k.titel, bild: k.bild, text: k.satz, art: "Klexikon", o: { titel: k.titel }, fern: true }));
}
/* Bilder aus den passenden Artikeln, für die Suche im Bildbrowser (js/bilddatenbanken.js). Ohne Urheber kommt kein Bild mit */
async function live(q) {
  const w = q.trim().toLowerCase(), l = (await suche(q)).filter(k => k.titel.toLowerCase().includes(w) || w.startsWith(k.titel.toLowerCase())).slice(0, 3);
  return (await Promise.all(l.map(async k => {
    const [a, n] = await Promise.all([artikel(k.titel), nachweise(k.titel)]);
    return a.absch.flatMap(x => x.bilder).filter(b => !b.eigen && n.get(b.name)?.u).map(b => ({ titel: b.titel || a.titel, kopf: a.titel, kurz: b.titel, klein: b.klein, gross: b.gross, ganz: /\.(svg|png|gif)$/i.test(b.name), fremd: () => alsFremd(a, b, n.get(b.name)) }));
  }))).flat();
}
window.Mediathek.anmelden({ id: "klexikon", live, name: "Klexikon", titel: "Klexikon", ic: IC.buch, da: thema => thema in THEMEN, karten, einbau: (el, thema) => einbau(el, thema), zeige: (el, o, thema, f) => f.zeige(o.titel) });
return { THEMEN, artikelZu, artikel, nachweise, alsFremd, suche, kacheln, titelZu, seiten, lesen, einbau, anDieTafel, bildFehler, LIZENZ, IC, css };
})();
