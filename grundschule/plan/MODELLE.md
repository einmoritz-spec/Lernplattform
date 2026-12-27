# 3D-Modelle

Bewegliche Modelle für Themenseite, Tafel und Arbeitsblatt. Regel von Moritz (26.12.2026): wenig und kleiner Text, er soll nicht vom Modell ablenken. Erklärung und Quellen gehören hinter das kleine „i“.

## Wo sie auftauchen

- **Mediathek** auf der Themenseite: Knopf „3D-Modelle“ und Karten unter „Alles“ (`js/modelle.js`, `css/modelle.css`). 3D lädt erst beim Antippen.
- **Tafelkarte „Modell“** (`js/klasse/modell.js`), auch mehrfach in der Anordnung. Die Ansicht wird je Klasse gemerkt.
- **Tafelkarte „Thema“**, Reiter „3D“.
- **Arbeitsblatt**: Bild der gezeigten Ansicht mit Quelle, über `Fremdbild`.

- **Geteilter Link** (`modelle/zeigen/`): nur das Modell, bildschirmfüllend, ohne App, Tafel und Anmeldung. Knopf „Teilen“ in Mediathek und Tafelkarte, mit QR-Code.

Mit dem Stift hält das Abspielen an. Striche gehören zur gezeigten Ansicht und verschwinden, sobald sich das Modell ändert.

## Neues Modell

1. Ordner `modelle/<name>/` mit `<name>.js` (ES-Modul), `<name>.css`, `index.html`, `vorschau.webp` (960 × 540). Regeln für `html` und `body` nur in `index.html`, sonst treffen sie die ganze App. three.js kommt aus `modelle/three-klein.js`.
2. Eintrag in `LISTE` (`js/modelle.js`): Name, Suchwörter `w`, Quelle `bq`, Themen mit Startansicht (`null` = übliche Ansicht).
3. Das Modul bekommt `(feld, { stand, beiRege, beiRuhe })` und gibt zurück:

| Name | Zweck |
| --- | --- |
| `weg()` | alles freigeben |
| `lage()` | gezeigte Ansicht als einfaches Objekt, wird gespeichert und als `stand` wieder übergeben. Beim Lesen jeden Wert prüfen |
| `foto()` | Bild der Ansicht ohne Knöpfe als Blob |
| `halt()` | Abspielen anhalten |
| `aufgabe()` | nur mit `aufgaben`: Kennung der offenen Aufgabe, sonst leer |
| `fehler` | gesetzt, wenn das Gerät kein 3D kann |

**Teilen:** Das ganze Modell geht von selbst, ohne `aufgaben` auch mit der gezeigten Ansicht (`lage()` steht im Link). Einzelne Teile stehen als `aufgaben: [{ id, t }]` in `LISTE`; das Modul bekommt dann `nur: id` und lässt alle Wege zu anderen Teilen weg. Kennungen nicht mehr ändern, sie stehen in verschickten Links.

`beiRege()` meldet, dass es sich bewegt, `beiRuhe(lage)` jede neue Ansicht im Stillstand, auch nach Reglern und Schaltern.

Test: `node grundschule/tools/test/modelle_test.js` (Webserver auf Port 8765 im Repo-Ordner).

„Warum rot?“ in „Sonne, Erde und Mond“ (Zusammen, Mondfinsternis) öffnet `modelle/mondfinsternis` im selben Feld. Moritz wollte dafür kein eigenes Modell in der Liste (26.12.2026). `erde-mond.js` reicht `lage`, `foto`, `halt`, `beiRege` und `beiRuhe` weiter, die Werte stehen mit `rot…` im selben Stand.

„Magnetfeld“ in „Sonne, Erde und Mond“ öffnet auf demselben Weg `modelle/magnetfeld` (Werte mit `magnet…` im Stand, Verteiler `NEBEN` in `erde-mond.js`). Drei Ansichten: Sonnenwind, Sonnensturm (Film von der Sonne bis zum Polarlicht), Polarlicht aus der Nähe.

- `sturm.js` rechnet Ablauf, Oval und Wege des Sonnenwinds (ohne Grafik, gut zu prüfen), `glsl.js` enthält die Schattierer, `drehen.js` Szene und Bedienung des 3D-Modells, `texte.js` gemeinsame Texte. Kamerafahrt: Tabelle `FAHRT`.
- Wenige Linien sind Absicht (Moritz: „sieht ganz schön wüst aus“). Welche Ebene hell ist, entscheidet `ebene()` in `glsl.js`.
- Aufbau wie ein Schaubild für Grundschulkinder: Sonne und Erde groß in einem Bild, wenige breite Ströme, kurze Sätze. Außen gilt der Maßstab `O` aus `sturm.js`, dieselbe Zahl steht in `glsl.js` (`NAH`, `STROM_E`).
- Rechenaufwand klein halten (Moritz: „jetzt ruckelt es krass“, 26. und 27.12.2026, Handy und Laptop): höchstens 1,3 Millionen Bildpunkte (Handy 0,8), keine Kantenglättung durch die Grafikkarte, Überstrahlen ab einem Viertel der Größe, Volumen klein und nur in ihrem Ausschnitt, Rauschen aus einem Zufallsbild (`rau`). Alle Bilder und Schattierer sind vor dem ersten Bild fertig.
- Zu sehen sind fertig gerechnete Filme (`magnetfeld.js`, ohne 3D-Grafik). Das 3D-Modell (`drehen.js`) kommt erst mit „Selbst drehen“: Es hat Moritz’ Handy und Laptop einfrieren lassen. Ein gemerkter Stand öffnet immer den Film. Nach jeder Änderung an Aussehen oder Ablauf die Filme neu rechnen: `tools/modell_magnetfeld_film.js`. Der Sturm startet nur über den Knopf: Liefe er von selbst, hielte ein Tipp darauf ihn an.
- Liegt ein anderes Modell im selben Feld (`NEBEN`), gibt „Sonne, Erde, Mond“ seine Bilder frei und lädt nichts nach (`raeumen`), danach lädt es neu. Vorher lagen dort 300 MB Grafikspeicher, und das Hochladen lief mitten im Magnetfeld weiter.
- `eichen()` misst beim Laden und wählt die Auflösung, `regeln()` verkleinert sie beim Laufen, nie größer. Für scharfe Bilder in Tests vorher `modell.fein()` rufen.
- `feldlinien.bin` schreibt `tools/modell_magnetfeld.py`, den Sternenhimmel `tools/modell_sterne.py`. Quellen, Annahmen und bewusste Abweichungen: `modelle/magnetfeld/QUELLEN.md`.
- Fachlich wichtig: Die Teilchen fallen nicht von der Sonne direkt in die Pole. Sie kommen großteils aus dem Schweif, und das Polarlicht leuchtet in Ringen um beide Magnetpole.
- Die Oberflächen von Erde, Wolken, Luft und Sonne teilen sich beide Modelle: `modelle/erde-mond/flaechen.js`.
- Test: `node grundschule/tools/test/modell_magnetfeld_test.js [Ordner für Bilder]`.

## Modelle zum Zerlegen

`modelle/zerleg/zerleg.js` ist der gemeinsame Betrachter für alles, was man auseinandernehmen kann. Ein neues Modell braucht nur einen Plan (Teile mit Name, Artikel, Farbe und Weg, Ansichten, Text hinter dem „i“) und Dateien im Format von `tools/modell_packen.py`. Vorbild: `modelle/koerper/`. Namen, Suchspiel, Einsetzen, Regler, Stand und Bild fürs Arbeitsblatt bringt der Betrachter mit.

- **Größe** (Moritz, 26.12.2026: „dass es nicht riesig wird“): höchstens etwa 3 MB und 250.000 Dreiecke je Modell. Der Körper hat 1,4 MB und 215.000 Dreiecke.
- **Namen** stehen nur an Teilen, die von der gezeigten Seite zu sehen sind. Verdecktes bekäme sonst eine Linie zum falschen Teil.
- **Farben:** je Teil eine Farbe im Plan, bei Bedarf dazu Farben je Punkt in der Datei (Blüte). Mehrzahl mit `pl`, sonst sagt das Suchspiel „Das ist die Kelchblätter“.
- **Vorlagen** liegen nicht im Repository. Die Skripte `tools/modell_koerper.py`, `modell_zahn.py`, `modell_bluete.py`, `modell_dampfmaschine.py`, `modell_auge.py` und `modell_ohr.py` machen daraus die kleinen Dateien, die Herkunft steht im jeweiligen `QUELLEN.md`.
- Tests: `node grundschule/tools/test/modell_koerper_test.js [ansichten|spiele|groessen]` und `modell_zerleg_test.js [zahn|bluete|dampfmaschine|auge|ohr]`.
- **Auge und Ohr** (`modelle/auge/`, `modelle/ohr/`): gebaut mit `tools/modell_auge.py` und `modell_ohr.py`, gemeinsame Helfer in `modell_sinne.py` (Abstandsfelder, geschlossene Schnitte, Rohre). Alle Vorlagen sind ohne Konto ladbar, die Adressen stehen in den Skripten.
- **Durchsichtiges** bekommt `klar` (Deckkraft), schmale Schichten im Schnitt `schmal`, damit sie ihren Namen behalten. `hoch` ist ein eigener Weg fürs Hochformat, sonst liegen am Handy die Namen auf den Teilen.
- **Schnittflächen** zeigen nach vorn (−y in der Datei). Das Einsetzen legt die Teile nebeneinander, von der Seite gesehen lägen sie hintereinander.
- **Maschinen, die laufen** (Vorbild `modelle/dampfmaschine/`): Der Plan bekommt `gang` (Bewegungen über eine Umdrehung) und `ms` (Dauer). Im Schalter „Namen“ und in den Spielen steht die Maschine still. Während sie läuft, meldet der Betrachter kein `beiRege`, damit Striche an der Tafel liegen bleiben.

## Eine Bohne wächst

- `modelle/bohne/`: `pflanze.js` rechnet zu jedem Tag die ganze Pflanze (ohne Grafik), `glsl.js` Erde und Wurzeln, `bilder.js` zeichnet Blattadern, Sprenkel und Lineal, `bohne.js` Szene und Bedienung. Keine geladenen Bilder.
- Zeitplan ändern: Regler zu Tag in `RP`/`RT`, Sätze in `PHASEN`, Stängelstücke in `KNOTEN`, Kamera in `BLICK` (`bohne.js`). Belege für die Tage: `modelle/bohne/QUELLEN.md`.
- Der Boden ist immer zur Kamera hin aufgeschnitten. Die Schnittfläche schreibt keine Tiefe, deshalb bleiben Wurzeln dahinter sichtbar.
- Fachlich wichtig: Bei der Garten- und Buschbohne kommen die Keimblätter über die Erde, bei der Feuerbohne bleiben sie darin. Das Modell zeigt eine Buschbohne, sie windet sich nicht.
- Startansicht je Thema mit `{ tag: 58 }`.
- Test: `node grundschule/tools/test/modell_bohne_test.js [Ordner für Bilder]`.

## Würfelgebäude

- `modelle/wuerfelgebaeude/`: `bau.js` rechnet (Bauplan, Ansichten, Rätsel), `wuerfelgebaeude.js` zeichnet. Drei Ansichten: Bauen, Ansichten, Rätsel (fünf Arten).
- Gebäude = Höhenplan wie beim Baustein „Würfelgebäude“: Zeile 0 hinten, Spalte 0 links, bis 4 × 4 und 4 hoch.
- In „Ansichten“ steht jede Wand der Seite gegenüber, deren Bild sie zeigt. Von genau einer Seite gesehen geht der Blickwinkel fast auf null, dann bleiben nur Quadrate übrig.
- „Baue nach zwei Ansichten“ hat oft mehrere Lösungen, jede passende zählt.
- Test: `node grundschule/tools/test/modell_wuerfelgebaeude_test.js`.

## Stellenwerte (Zahlenraum bis 100, bis 1000 und bis 1 000 000)

- `modelle/stellenwerte/`: `stellen.js` rechnet (Zerlegen, Bündeln, Zahlwort, Rätsel), `stellenwerte.js` zeichnet. Drei Ansichten: Zahl legen, Echte Größe, Rätsel.
- Die Liste in `js/modelle.js` gibt je Thema den Zahlenraum mit (`themen: { "mathe/zahlenraum-1000": { raum: 1000 } }`).
- Bis 1 000 000 sind alle Teile ab dem Tausender zehnmal kleiner gezeichnet, sonst wäre die Tafel für die Einer zu groß. Die wahren Größen zeigt „Echte Größe“.
- Fürs Arbeitsblatt gibt es zusätzlich den einstellbaren Baustein „Zahlen mit Würfelmaterial“ (`js/blatt/bausteine-wuerfelmaterial.js`) mit denselben Farben.
- Test für beides: `node grundschule/tools/test/modell_stellenwerte_test.js`.

## Berge und Karte

- `modelle/berge/`: `land.js` rechnet ohne Grafik (Höhen lesen, Übungsberge, Höhenlinien, Stellen für Höhenzahlen, Rätsel), `berge.js` zeichnet. Ansichten: Berg, Linien (steigendes Wasser), Schichten, Karte (Landschaft wird flach), Rätsel.
- Berg und Karte sind dieselbe Fläche aus zwei Blickwinkeln in einem WebGL-Bild. Schrift, Fähnchen und Rätselkarten liegen auf einer zweiten Zeichenfläche. `foto()` setzt beide auf weißem Grund zusammen.
- Neue Landschaft: in `tools/modell_berge.py` (Ort, Ausschnitt, Datum des Satellitenbilds) und in `LAND` (`land.js`) eintragen, etwa 220 KB. Namen und Lage am Satellitenbild prüfen. Geladen wird immer nur die gezeigte Landschaft.
- Die Rechte verlangen den Copernicus-Hinweis im Wortlaut, er steht hinter dem „i“ und als Quelle am Bild fürs Arbeitsblatt (`QUELLEN.md`).
- Test: `node grundschule/tools/test/modell_berge_test.js [Ordner für Bilder]`.
