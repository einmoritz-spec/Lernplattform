/* Duden Basiswissen Deutsch – Arbeitsblätter, Bereich „Texte schreiben“ (siehe bwgs/kern.js) */
(() => {
"use strict";
const blatt = AB.bwgsBlatt, B = "Texte schreiben", BD = "bilder/deutsch/bwgs/";

blatt({ nr: 50, titel: "Sätze ordnen", klasse: "1/2", bereich: B, gruppe: "Erzählen", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Sätze nummerieren", typ: "ordnen", d: { anw: "Lies die Sätze und nummeriere sie in der richtigen Reihenfolge.", geschichte: "eigen",
    text: "Heute ist ein schöner Sommertag.\nLeon macht mit seiner Familie ein Picknick.\nPlötzlich ziehen am Himmel schwarze Wolken auf.\nOje! Was ist das?\nDicke Tropfen fallen auf die Picknickdecke." } },
  { name: "Einen Schluss wählen", typ: "auswahl", d: { anw: "Kreuze einen Schluss an, der dir gefällt, oder denke dir selbst einen aus.", nebeneinander: false,
    text: "\n- Schnell packt die Familie alles ein und läuft zum Auto. Dort wartet sie, bis es aufhört zu regnen.\n- Leon lacht und ruft: „Toll, jetzt muss ich heute Abend wenigstens nicht mehr duschen!“\n- Papa und Leon bauen aus der Picknickdecke ein gemütliches Zelt. Bald hört es wieder auf zu regnen.\n- …" } },
  { name: "Geschichte aufschreiben", typ: "linien", d: { anw: "Schreibe die Geschichte auf. Denke dir eine passende Überschrift aus.", z: 8, modus: "leer" } },
] });
blatt({ nr: 55, titel: "Die richtige Reihenfolge", klasse: "3", bereich: B, gruppe: "Erzählen", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Abschnitte ordnen", typ: "ordnen", d: { anw: "Lies die einzelnen Abschnitte durch und nummeriere sie in der richtigen Reihenfolge. Schreibe an den Rand: Einleitung – Hauptteil – Schluss.", geschichte: "eigen",
    text: "Im letzten Sommer traf ich mich mit Kai, Rico und Carlo in unserem Garten. Das Wetter war prima, also spielten wir zuerst ein bisschen im Planschbecken, bis Rico eine Idee hatte:\n„Kommt, wir spielen Fußball!“ Eigentlich durften wir im Garten nicht Fußball spielen, da ist zu wenig Platz, meint meine Mutter immer, aber sie war gerade zum Einkaufen gegangen, also konnte es losgehen.\nKai und Rico waren in einer Mannschaft, Carlo und ich in der anderen. Alle spielten auf dasselbe Tor: unsere Terrasse. Es machte riesigen Spaß, der Rasen war vom Plantschen glitschig, da war das Kicken gar nicht so einfach.\nPlötzlich stand Rico frei vor dem Tor. Er legte sich den Ball zurecht, wollte schießen. Doch in dem Moment rutschte er auf dem nassen Gras aus, der Ball flog viel zu weit nach rechts und … klirr!\nErschrocken schauten wir auf. Der Ball hatte nicht unsere Terrasse getroffen, sondern die unserer Nachbarin. Frau Janz hatte dort den Kaffeetisch gedeckt. „Oje“, stöhnte Carlo, „das gibt Ärger!“ In diesem Moment trat auch schon Frau Janz mit einem Kuchen auf die Terrasse und sah die Bescherung.\nDer Ball hatte zwei Tassen vom Tisch gefegt und die Tischdecke war tropfnass von ausgelaufener Milch. „Tja …“, stammelte ich, „Frau Janz, das tut uns furchtbar leid, wir …“ Doch die Nachbarin unterbrach mich. Sie holte tief Luft und lachte:\n„So ein Zufall. Jetzt decke ich einmal den Tisch mit dem alten Kaffeegeschirr meiner Tante, das ich eigentlich gar nicht leiden kann, und schon gehen zwei Tassen kaputt. Jungs, das ist nicht so schlimm, wie es aussieht.“\nDas war ja noch mal gut gegangen. Wir halfen Frau Janz beim Aufräumen, denn bald kamen auch ihre Kaffeegäste. Doch wir spielten seit diesem Tag Fußball nur noch auf dem Bolzplatz.",
    reihe: [1, 3, 4, 2, 0, 5, 7, 6] } },
  { name: "Überschrift", typ: "aufgabe", d: { anw: "Suche eine Überschrift.", z: 1, loesung: "Ein starker Schuss" } },
] });

blatt({ nr: 56, titel: "Eine Einleitung schreiben", klasse: "3", bereich: B, gruppe: "Erzählen", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Einleitungssätze", typ: "umschreiben", d: { anw: "Verfasse mit den vorgegebenen Informationen Einleitungssätze.", nummern: false, zeilen: 2,
    text: "Sommerferien · Sarah und Marvin · Freibad · schwimmen · gerne = In den letzten Sommerferien waren die Geschwister Sarah und Marvin fast jeden Tag im Freibad, denn sie schwimmen für ihr Leben gern.\nHerr Kraus · Bahnhof · Zug zur Arbeit · Dienstag = Wie jeden Tag fuhr Herr Kraus auch am vergangenen Dienstag mit dem Zug zur Arbeit. Gerade noch rechtzeitig kam er am Bahnhof an." } },
  { name: "Erzählschritte", typ: "aufgabe", d: { anw: "Suche dir eine Einleitung aus und überlege, wie die Geschichte weitergehen könnte. Schreibe die einzelnen Erzählschritte auf.", z: 7 } },
] });

blatt({ nr: 57, titel: "Zu Reizwörtern schreiben", klasse: "4", bereich: B, gruppe: "Erzählen", thema: "kreatives-schreiben", aufgaben: [
  { name: "Silben zusammensetzen", typ: "silbenraetsel", d: { anw: "Füge die Silben zu drei Wörtern zusammen.", farbig: false, zeilen: 1, text: "Da|ckel\nKell|ner\nScher|ben" } },
  { name: "Reizwörter-Cluster", typ: "schreibplan", d: { anw: "Nun plane deine Geschichte. Schreibe die drei Reizwörter in die Kreise. Drum herum schreibst du passende Nomen, Verben und Adjektive, die du in deiner Geschichte verwenden kannst.", art: "cluster", mitte: "[Dackel], [Kellner], [Scherben]", blasen: 5, aeste: "" } },
  { name: "Ideen notieren", typ: "umschreiben", d: { anw: "Notiere hier nun die Ideen für deine Geschichte in Stichwörtern. Antworte auf diese Fragen:", nummern: false, zeilen: 1,
    text: "Wann spielt die Geschichte? = z. B. an einem heißen Sommernachmittag\nWo spielt sie? = z. B. im Eiscafé „Capri“ in der Fußgängerzone\nWer sind die Hauptpersonen? = z. B. der Aushilfskellner Carlo, Frau Lutz mit ihrem Enkel Sebastian, der Dackel Lili\nWas passiert? = z. B. Carlo bedient als Aushilfe, Lili reißt sich los, Carlo stolpert und lässt das Tablett fallen" } },
  { name: "Geschichte schreiben", typ: "aufgabe", d: { anw: "Schreibe nun deine Geschichte auf.", z: 8 } },
] });

blatt({ nr: 58, titel: "Der Höhepunkt", klasse: "4", bereich: B, gruppe: "Erzählen", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Geschichte", typ: "kasten", d: { titel: "Eine besondere Geburtstagsüberraschung", stil: "rahmen", text: "Am letzten Wochenende feierte mein Opa seinen 70. Geburtstag. Er hatte viele Verwandte und Freunde eingeladen. Nach dem Essen gab es zum Nachtisch die Geburtstagstorte, die meine Oma gebacken hatte. Opa begann zu essen. Auch die anderen Gäste probierten. Die Torte schmeckte nach Salz. Oma hatte beim Backen Zucker und Salz verwechselt. Niemand wollte mehr von der Torte essen. Alle lachten, aber Oma war es sehr peinlich." } },
  { name: "Ideen sammeln", typ: "umschreiben", d: { anw: "Die Geschichte klingt noch etwas langweilig, weil sie keinen richtigen Höhepunkt hat. Gestalte die Geschichte lebendiger. Überlege zuerst:", nummern: false, zeilen: 2,
    text: "So sieht die Torte aus:\nSo schmeckt die Torte:\nWas sprechen, denken, fühlen, machen die Gäste, nachdem sie von der Torte probiert haben?" } },
  { name: "Geschichte schreiben", typ: "aufgabe", d: { anw: "Jetzt kannst du richtig loslegen. Schreibe die Geschichte mit einem spannenden Höhepunkt auf.", z: 8 } },
] });

blatt({ nr: 59, titel: "Fantasiegeschichte", klasse: "3", bereich: B, gruppe: "Erzählen", thema: "kreatives-schreiben", aufgaben: [
  { name: "Bild", typ: "bild", d: { src: BD + "astronauten.webp", ratio: .8086, breite: 62, align: "mitte" } },
  { name: "Fragen zum Bild", typ: "kasten", d: { titel: "", stil: "strich", text: "Wie heißen die Astronauten? · Warum schläft die Astronautin? · Wer schaut durch das Fenster? · Was denken die Astronauten? Wie fühlen sie sich? · Was sehen sie? · Wohin fliegen sie? · Was könnte Spannendes geschehen? · Wie geht die Geschichte aus?" } },
  { name: "Geschichte schreiben", typ: "aufgabe", d: { anw: "Schreibe die Geschichte möglichst spannend und fantasievoll auf. Denke an die Überschrift.", z: 8 } },
] });

blatt({ nr: 60, titel: "Den Hauptteil ergänzen", klasse: "4", bereich: B, gruppe: "Erzählen", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Überschrift und Einleitung", typ: "auswahl", d: { anw: "Schreibe den Hauptteil dieser Geschichte weiter und wähle eine Überschrift, eine Einleitung und einen Schluss aus. Kreuze an.", nebeneinander: false,
    text: "Überschrift:\n- Als ich einmal Angst hatte\n- Max, Peggy und ein Gast\n+ Überraschender Besuch\nEinleitung:\n- Am vergangenen Samstag erlebte ich mit Peggy ein großes Abenteuer. Eines Abends waren wir allein zu Hause.\n+ Letzten Samstag waren unsere Eltern bei Freunden zum Abendessen eingeladen. Meine Schwester Peggy und ich blieben allein zu Hause." } },
  { name: "Hauptteil", typ: "kasten", d: { titel: "", stil: "rahmen", text: "An diesem Abend wollten wir aus Sofapolstern, Stühlen und Decken eine große Höhle bauen. Das war sonst nämlich verboten. Schnell hatten wir die Höhle gebaut und es uns in ihrem Inneren gemütlich gemacht. Das Licht im Wohnzimmer hatten wir ausgeschaltet, wir brauchten nur unsere Taschenlampen. Gerade hatte ich angefangen, Peggy eine Gruselgeschichte vorzulesen, als ich plötzlich ein leises Scharren hörte. Ich stockte. „Hast du das auch gehört?“, fragte ich meine Schwester. Da war es wieder." } },
  { name: "Weiterschreiben", typ: "linien", d: { z: 5, modus: "leer" } },
  { name: "Schluss", typ: "auswahl", d: { anw: "", nebeneinander: false,
    text: "Schluss:\n- Ich ging wieder ins Wohnzimmer. Das war ja gerade noch gut gegangen. Als unsere Eltern zurückkamen, erzählten wir alles.\n+ Erleichtert ging ich wieder ins Haus zurück. Jetzt stand unserem gemütlichen Abend in der Höhle nichts mehr im Wege." } },
] });

blatt({ nr: 61, titel: "Nacherzählung", klasse: "4", bereich: B, gruppe: "Erzählen", thema: "fabeln-sagen", aufgaben: [
  { name: "Fabel", typ: "kasten", d: { titel: "Der Rabe und der Fuchs", stil: "rahmen", text: "Ein Rabe hatte ein großes Stück Käse gestohlen und flog damit auf einen hohen Baum. Da kam ein hungriger Fuchs vorbei. Er wollte gerne den Käse haben. Er rief dem Raben zu: „Guten Tag, Herr Rabe. Wie schön deine schwarzen Federn glänzen. Einen prächtigeren Vogel als dich habe ich noch nie gesehen.“ Voller List schmeichelte der Fuchs weiter: „Kannst du auch so schön singen, wie du aussiehst?“ Stolz öffnete der Rabe den Schnabel, um zu singen. Da fiel ihm der Käse heraus. Der Fuchs schnappte ihn schnell und rannte davon.\n*nach Äsop*" } },
  { name: "Nacherzählung vergleichen", typ: "lueckentext", d: { anw: "Lies dir die Fabel zweimal gut durch. Decke dann den Text ab und vergleiche mit der Nacherzählung. Ergänze die Lücken und streiche die dazuerfundenen Stellen durch.", speicher: false, laenge: "passend",
    text: "Ein Rabe hatte {-an einem schönen sonnigen Tag-} ein großes Stück [Käse] gestohlen und flog damit auf [einen hohen Baum]. {-„Lecker“, sagte er zu sich selbst, „das kann ich jetzt in aller Ruhe verspeisen.“-} Da kam ein [hungriger Fuchs] vorbei. {-Er wollte den Raben ärgern und ihm den Käse entlocken.-} Er rief dem Raben zu: „Guten Tag, Herr Rabe. {-Wie geht es dir heute?-} Wie schön deine [schwarzen Federn] glänzen. Einen prächtigeren Vogel als dich habe ich noch nie gesehen.“ Voller List schmeichelte der Fuchs weiter: „Kannst du auch so schön [singen], wie du aussiehst?“ Stolz öffnete der Rabe den Schnabel, um zu singen. Da [fiel ihm der Käse heraus]. {-„Ha, ha, reingelegt!“, rief der Fuchs.-} Der Fuchs schnappte sich den Käse und rannte davon." } },
  { name: "Eigene Nacherzählung", typ: "aufgabe", d: { anw: "Schreibe eine eigene Nacherzählung zu der Fabel. Vergiss nichts Wichtiges und füge nichts Neues hinzu.", z: 4 } },
] });

blatt({ nr: 62, titel: "Gefühle in einer Geschichte", klasse: "4", bereich: B, gruppe: "Zu Bildern schreiben", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Adjektive", typ: "kasten", d: { titel: "", stil: "strich", align: "mitte", text: "erstaunt · neugierig · stolz · entsetzt · lustlos · sauer · fröhlich · ratlos · vorwurfsvoll · schuldbewusst · erleichtert · freudig · begeistert · zerknirscht · freundlich · betreten" } },
  { name: "Adjektive einsetzen", typ: "lueckentext", d: { anw: "Füge in die Lücken treffende Adjektive ein. Achte darauf, wie sich die Personen fühlen. Achtung, nicht alle Vorschläge passen!", speicher: false, laenge: "gleich",
    text: "Max war gerade mit den Hausaufgaben fertig und wollte sich zum Spielen in sein Zimmer zurückziehen, als seine Mutter ihn in die Küche rief. [Vorwurfsvoll] zeigte sie auf den überquellenden Abfalleimer und bat: „Bring bitte den Müll nach draußen. Das ist deine Aufgabe.“ [Lustlos] nahm Max den Mülleimer und brachte ihn in den Hof. In diesem Augenblick bog Lars aus dem Nachbarhaus um die Ecke. [Freudig] begrüßte er Max: „Hey, super, dass du da bist, ich hab einen neuen Fußball bekommen, lass uns ein bisschen spielen.“ [Ratlos] blickte Max vom vollen Mülleimer zu dem schönen neuen Ball. „Ich muss erst noch den Abfall zum Container bringen.“ „Ach was“, überredete ihn Lars, „das kannst du doch später machen. Stell den Eimer dort in die Ecke.“ [Begeistert] spielten die Jungen Fußball. Keiner von ihnen bemerkte die Katze, die [neugierig] den Mülleimer beschnupperte. Schwups, da stieß sie ihn auch schon um. „Max!“, rief da plötzlich seine Mutter und blickte ihn [entsetzt] an. „Was ist denn da passiert?“ Oje, über den ganzen Hof hatte die Katze den Müll verteilt! Max schaute [betreten] auf die Bescherung. „Tja“, meinte Mutter nur, „dann bringe das mal wieder in Ordnung.“ Max machte sich an die Arbeit. „Ich helfe dir“, sagte Lars [zerknirscht], „schließlich habe ich dich überredet.“" } },
] });

const tag = n => ({ src: BD + "tag-" + n + ".webp", ratio: [1.571, 1.6246, 1.5762][n - 1] });
blatt({ nr: 63, titel: "Zu Bildern erzählen", klasse: "1/2", bereich: B, gruppe: "Zu Bildern schreiben", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Bilder", typ: "bildergeschichte", d: { anw: "Schreibe in vollständigen Sätzen auf, was die Kinder um 8 Uhr, um 16 Uhr und um 19 Uhr machen. Gib den Kindern Namen.", modus: "schreiben", anzahl: 3, sp: 3, zl: 3, ueber: false, wortspeicher: "", bilder: [tag(1), tag(2), tag(3)] } },
  { name: "Mein Tag", typ: "aufgabe", d: { anw: "Schreibe auf, was du morgens, mittags oder abends machst. Schreibe genau, damit der Leser sich alles gut vorstellen kann.", z: 3 } },
] });

const bus = [["warten", 1.2632], ["einsteigen", 1.3063], ["entwerten", 1.3308], ["sitzen", 1.2679], ["halteknopf", 1.2399], ["winken", 1.3358]].map(([n, r]) => ({ src: BD + "bus-" + n + ".webp", ratio: r }));
blatt({ nr: 64, titel: "Zu Bildern schreiben", klasse: "1/2", bereich: B, gruppe: "Zu Bildern schreiben", thema: "erzaehlung-schreiben", aufgaben: [
  { name: "Bilder ordnen", typ: "bildergeschichte", d: { anw: "Nummeriere die Bilder in der richtigen Reihenfolge.", modus: "ordnen", anzahl: 6, sp: 3, zl: 0, ueber: false, bilder: bus, reihe: [3, 0, 4, 5, 2, 1],
    wortspeicher: "setzen, Halteknopf drücken, winken, Fahrkarte entwerten, einsteigen, an der Bushaltestelle warten" } },
  { name: "Sätze zu den Bildern", typ: "aufgabe", d: { anw: "Suche eine Überschrift und schreibe Sätze zu den Bildern. Gib dem Mädchen einen Namen. Du kannst auch schreiben, was vor, zwischen und nach den Bildern passiert.", z: 3 } },
] });

blatt({ nr: 65, titel: "Gedichte schreiben", klasse: "3", bereich: B, gruppe: "Gedichte", thema: "gedichte", aufgaben: [
  { name: "Haiku-Bauplan", typ: "kasten", d: { titel: "Haiku-Bauplan", stil: "info", text: "1. Zeile = 5 Silben\n2. Zeile = 7 Silben\n3. Zeile = 5 Silben" } },
  { name: "Haikus ergänzen", typ: "lueckentext", d: { anw: "In den beiden Gedichten fehlen Wörter. Ergänze so mit den angegebenen Wörtern, dass der Haiku-Bauplan eingehalten wird.", speicher: true, laenge: "gleich",
    text: "Der [Frühling] ist nah,\nman kann ihn schon [erahnen].\nDie [Welt] wird ganz [bunt].\n\n[Freizeit], Spiel und Spaß,\ndarauf [freuen] wir uns [sehr].\nEndlich [Ferien]." } },
  { name: "Rondell", typ: "schreibplan", d: { anw: "Schreibe ein Rondell.", art: "rondell", kehr: "Das macht mir Spaß.", thema: "", beispiel: "Ferien\nDas macht mir Spaß.\nIm Meer baden,\nim Sand buddeln.\nDas macht mir Spaß.\nMuscheln sammeln,\nBücher lesen.\nDas macht mir Spaß.\nNichts tun." } },
  { name: "Eigenes Rondell", typ: "schreibplan", d: { anw: "Schreibe nach diesem Bauplan ein eigenes Rondell.", art: "rondell", kehr: "", thema: "" } },
] });

blatt({ nr: 66, titel: "Beschreibung", klasse: "3", bereich: B, gruppe: "Beschreiben", thema: "schreibprozess", aufgaben: [
  { name: "Verben", typ: "kasten", d: { titel: "", stil: "strich", align: "mitte", text: "stapeln · sortieren · einsammeln · aufheben · verstauen · aufwischen · wegräumen · wegwerfen · einordnen" } },
  { name: "Beispiel", typ: "kasten", d: { titel: "Kurze Sätze kann man verbinden", stil: "info", text: "Ich hebe die Puzzleteile auf. Ich sortiere sie. Ich verschließe die Schachteln.\n→ Ich hebe die Puzzleteile auf, sortiere sie und verschließe dann die Schachteln." } },
  { name: "Zimmer aufräumen", typ: "aufgabe", d: { anw: "Wie räumst du dein Zimmer auf? Schreibe auf. Denke daran: Kurze Sätze kann man verbinden.", z: 8 } },
] });

blatt({ nr: 67, titel: "Personenbeschreibung", klasse: "3", bereich: B, gruppe: "Beschreiben", thema: "schreibprozess", aufgaben: [
  { name: "Benjamins Text", typ: "kasten", d: { titel: "", stil: "rahmen", text: "Tilly ist neun Jahre alt. Tilly ist etwa 1,35 m groß. Tilly hat mittelbraune glatte Haare, die kinnlang sind. Tilly hat einen Pony, der bis zu den Augenbrauen geht. Tilly hat runde braune Augen und eine Stupsnase. Tilly ist sehr dünn. Tilly hat heute einen kurzen roten Rock an. Sie hat auch ein weißes T-Shirt und rote Sandalen mit blauen Absätzen an." } },
  { name: "Hilfen", typ: "kasten", d: { titel: "Diese Wörter können dir helfen:", stil: "info", text: "trägt · auffällig ist · das Mädchen · neunjährig · sie · die Schülerin · sieht aus · ist gekleidet\nDenke an Fürwörter und treffende Verben. Satzglieder kannst du umstellen und Sätze kannst du verbinden." } },
  { name: "Abwechslungsreich schreiben", typ: "aufgabe", d: { anw: "Benjamin hat gut beobachtet und Tillys Aussehen genau beschrieben. Aber sein Text klingt ziemlich langweilig. Alle Sätze beginnen gleich (Tilly hat …, Tilly ist …). Schreibe abwechslungsreicher.", z: 8,
    loesung: "Tilly ist ein neunjähriges, etwa 1,35 m großes Mädchen aus meiner Klasse. Ihre mittelbraunen, glatten Haare trägt Tilly kinnlang, ein Pony reicht ihr bis zu den Augenbrauen. Die Schülerin hat runde braune Augen. Auffällig an Tilly ist auch ihre Stupsnase. Tilly ist sehr dünn. Heute hat sie einen kurzen roten Rock und ein weißes T-Shirt an. Sie trägt rote Sandalen mit blauen Absätzen." } },
] });

blatt({ nr: 68, titel: "Backanleitung", klasse: "4", bereich: B, gruppe: "Beschreiben", thema: "schreibprozess", aufgaben: [
  { name: "Zutaten", typ: "kasten", d: { titel: "Käseplätzchen", stil: "rahmen", text: "**Zutaten für den Teig:** 150 g Weizenvollkornmehl, 100 g Weizenmehl, 1 TL Backpulver, 180 g geriebener Käse (z. B. Emmentaler), 200 g kalte Butter, 1 Ei, je eine Prise gemahlener Pfeffer, geriebener Muskat, Paprikapulver\n**Zur Verzierung:** 1 Eigelb, 1 EL Sahne, Mohn, Sesam, Kümmel, klein gehackte Nüsse" } },
  { name: "Wortspeicher", typ: "kasten", d: { titel: "", stil: "strich", align: "mitte", text: "mischen · aufschlagen · verkneten · ausstechen · backen · verrühren · geben · bestreichen · ausrollen · verzieren\ndann · nun · zuerst · anschließend · zuletzt · jetzt · danach · darauf · als Nächstes" } },
  { name: "Backanleitung ergänzen", typ: "lueckentext", d: { anw: "In der Backanleitung fehlen die Satzanfänge. Ergänze auch treffende Verben. Die Wörter im Kasten helfen dir.", speicher: false, laenge: "passend",
    text: "[Zuerst] [mischst] du das Vollkornmehl, das Weizenmehl, das Backpulver, den geriebenen Käse (z. B. Emmentaler) und die Gewürze in einer Schüssel. [Dann] [schlägst] du ein Ei [auf] und [gibst] es zusammen mit der in kleine Stücke geschnittenen Butter zu der Mehlmischung. [Nun] [verknetest] du alle Zutaten zu einem Teig und lässt ihn etwa eine Stunde im Kühlschrank ruhen. [Danach] [rollst] du den Teig etwa 1/2 cm dick auf einer mit Mehl bestäubten Arbeitsfläche [aus]. [Jetzt] kannst du beliebige Plätzchen (z. B. Herzen, Sterne, Monde, Kreise) [ausstechen]. [Als Nächstes] [verrührst] du das Eigelb und die Sahne und [bestreichst] damit die Plätzchen. [Anschließend] [verzierst] du die Plätzchen mit Mohn, Sesam, Kümmel oder klein gehackten Nüssen und [backst] sie auf der oberen Schiene des Backofens bei 200 °C etwa 10 Minuten." } },
] });

blatt({ nr: 69, titel: "Erzählzeit Präteritum", klasse: "3", bereich: B, gruppe: "Briefe und Zeitung", thema: "brief", aufgaben: [
  { name: "Amelies Erzählung", typ: "kasten", d: { titel: "Begeistert erzählt Amelie ihrer Oma von der Lesenacht in der Schule …", stil: "rahmen", text: "„Um acht Uhr abends haben wir uns im Klassenzimmer getroffen. Wir haben zuerst noch ein bisschen gespielt. Um neun Uhr ist Frau Melzer von der Bücherei gekommen und hat uns etwas über den berühmten Dichter Johann Wolfgang von Goethe erzählt. Dann haben wir durch das ganze Schulhaus eine Goethe-Rallye mit vielen lustigen Aufgaben gemacht. Wir haben auch einen Teil vom „Zauberlehrling“ auswendig gelernt, das ist ein Gedicht von Goethe. Um Mitternacht hat uns unsere Lehrerin Frau Müller in die Schlafsäcke geschickt. Dort hat noch jeder für sich ein bisschen gelesen. Nach einer Weile hat sie dann aber das Licht ausgemacht. Ich habe noch lange mit Verena geflüstert. Frau Müller hat uns zweimal ermahnt, aber sie ist nicht richtig böse gewesen. Am nächsten Morgen haben wir noch alle zusammen gefrühstückt.“" } },
  { name: "Brief an Ina", typ: "aufgabe", d: { anw: "Amelie will ihrer Brieffreundin Ina ebenfalls von der Lesenacht berichten. Schreibe den Brief an Ina in der ersten Vergangenheit (Präteritum) auf.", z: 12,
    loesung: "Liebe Ina, letzte Woche machten wir eine Lesenacht in der Schule. Um acht Uhr abends trafen wir uns im Klassenzimmer. Wir spielten zuerst noch ein bisschen. Um neun Uhr kam Frau Melzer von der Bücherei und erzählte uns etwas über den berühmten Dichter Johann Wolfgang von Goethe. Dann machten wir durch das ganze Schulhaus eine Goethe-Rallye mit vielen lustigen Aufgaben. Wir lernten auch einen Teil vom „Zauberlehrling“ auswendig, das ist ein Gedicht von Goethe. Um Mitternacht schickte uns unsere Lehrerin Frau Müller in die Schlafsäcke. Dort las noch jeder für sich ein bisschen. Nach einer Weile machte sie dann aber das Licht aus. Ich flüsterte noch lange mit Verena. Frau Müller ermahnte uns zweimal, aber sie war nicht richtig böse. Am nächsten Morgen frühstückten wir noch alle zusammen. Viele Grüße Amelie" } },
] });

blatt({ nr: 70, titel: "Einladung", klasse: "3", bereich: B, gruppe: "Briefe und Zeitung", thema: "brief", aufgaben: [
  { name: "Stichwortzettel", typ: "kasten", d: { titel: "Svens Stichwortzettel", stil: "info", text: "Samstag, 14. Januar · Treffpunkt 15.00 Uhr am Eisstadion · Handschuhe, Mütze mitbringen · Schlittschuhe kann man ausleihen · Abendessen bei mir, Gartenstraße 11 · Ende ca. 19.00 Uhr · Gäste werden nach Hause gebracht\n**Gäste:** Katrin, Thomas, Eva, Philipp, Sabine" } },
  { name: "Einladung schreiben", typ: "schreibplan", d: { anw: "Sven möchte bei seiner Geburtstagsfeier mit den Freunden eislaufen gehen. Schreibe mit den Informationen auf den Stichwortzetteln eine Einladung zu Svens Geburtstagsfeier.", art: "brief", zeilen: 9, wortspeicher: "" } },
] });

blatt({ nr: 71, titel: "Klassenzeitung", klasse: "4", bereich: B, gruppe: "Briefe und Zeitung", thema: "schreibprozess", aufgaben: [
  { name: "Rubriken", typ: "gruppen", d: { anw: "Redaktionssitzung in der Klasse 4c. Zu welchen Rubriken gehören die bisher abgegebenen Beiträge für die Klassenzeitung? Ordne richtig ein.", vorlage: "eigen", modus: "karten", n: 18,
    eigenSpalten: "Berichte, Interviews, Steckbriefe, Rezepte, Buchvorstellungen, Bunte Seiten",
    eigenItems: "Unser Aufenthalt im Schullandheim = 1\nDie Projektwoche = 1\nDer Besuch der Sternwarte = 1\nGespräch mit Rektorin Klein = 2\nInterview mit Hausmeister Bayer = 2\nDas bin ich: Ina = 3\nIch stelle mich vor: Sven = 3\nZur Erinnerung an: Leonie = 3\nSchokomuffins = 4\nPizza spezial = 4\nZimtwaffeln = 4\nKinderpunsch = 4\nHarry Potter und der Stein der Weisen = 5\nFliegender Stern = 5\nSchülerwitze = 6\nFehlersuchbild = 6\nKreuzworträtsel = 6\nSilbenrätsel = 6" } },
] });

blatt({ nr: 72, titel: "Ideencluster", klasse: "4", bereich: B, gruppe: "Erzählen", thema: "kreatives-schreiben", aufgaben: [
  { name: "Cluster", typ: "schreibplan", d: { anw: "Neulich nach der Schule wollte Frau Müller mit dem Bus in die Stadt fahren. Doch sie war entsetzt! Was kann an der Bushaltestelle passieren? Fertige einen Cluster an.", art: "cluster", mitte: "An der Bushaltestelle", blasen: 8,
    aeste: "Der Busfahrer …\nBall rollt auf die Straße\nKinder drängeln beim Einsteigen\nPascal schubst Tom\nPlötzlich …" } },
  { name: "Geschichte schreiben", typ: "aufgabe", d: { anw: "Schreibe nun zu einem Strang oder zu mehreren eine ausführliche Geschichte. Beschreibe die Situationen genau und lass die Personen sprechen. Schreibe in der ersten Vergangenheit (Präteritum).", z: 10 } },
] });

blatt({ nr: 75, titel: "Einen Aufsatz überarbeiten", klasse: "4", bereich: B, gruppe: "Erzählen", thema: "schreibprozess", aufgaben: [
  { name: "Pauls Aufsatz", typ: "kasten", d: { titel: "Vom Regen überrascht", stil: "rahmen", text: "In den Sommerferien machte ich mit meinen Freunden eine Radtour. ⁽¹⁾ Am Nachmittag wurde es sehr heiß. Deshalb machten wir eine Rast. ⁽¹⁾ Ich setzte mich auf die Wiese, machte meine Tasche auf und aß meine Brote. ⁽¹⁾ Meine Freunde aßen ihre Sachen. ⁽¹ ² ³⁾ Da zogen Wolken über uns auf. Da begann es zu regnen. Es gab ein richtiges Gewitter. ⁽³⁾ ⁽⁴⁾ Schnell sprangen wir auf unsere Räder und rasten nach Hause. Tropfnass komme ich an und ziehe mich gleich um. ⁽⁵ ⁶⁾" } },
  { name: "Tipps der Schreibkonferenz", typ: "kasten", d: { titel: "Verbesserungsvorschläge", stil: "info", text: "⁽¹⁾ Suche treffende Verben und vermeide Wiederholungen.\n⁽²⁾ Schreibe genauer. Was sind das für „Sachen“?\n⁽³⁾ Verwende verschiedene Satzanfänge oder stelle Satzglieder um. Du kannst kurze Sätze auch verbinden.\n⁽⁴⁾ Hier musst du ausführlicher schreiben. Den Leser interessiert, was ihr gesehen, gehört, gefühlt habt. Was habt ihr gerufen und gefragt? Verwende die wörtliche Rede.\n⁽⁵⁾ Schreibe in einer Zeitstufe. Erzählzeit ist die erste Vergangenheit.\n⁽⁶⁾ Beende deinen Aufsatz mit einem Schlusssatz." } },
  { name: "Aufsatz überarbeiten", typ: "aufgabe", d: { anw: "Das ist Pauls Aufsatz. In der Schreibkonferenz wurden Stellen markiert und Verbesserungsvorschläge gemacht. Schreibe den Aufsatz ausführlich und korrigiert auf.", z: 12 } },
] });

})();
