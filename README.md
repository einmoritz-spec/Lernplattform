# Lernplattform

Mathe, Englisch, Physik, Biologie, Chemie und Grundschule unter einer Adresse. Oben links wechselt der kleine Pfeil neben dem Logo das Fach.

| Ordner | Inhalt |
|---|---|
| `mathe/` | Mathe-Lernplattform Gymnasium (früher LernappMathe), Doku in `mathe/docs/`, Tests: `cd mathe && node tests/alle.js` |
| `englisch/` | Englisch-Lernapp Klasse 5–12 (früher LernappEnglisch), Dateiliste/Suchindex neu bauen: `cd englisch && node tools/index.mjs` |
| `physik/`, `biologie/`, `chemie/` | Physik, Biologie und Chemie am Gymnasium, gemeinsames Gerüst in `gemeinsam/nawi/`, Anleitung `gemeinsam/nawi/ANLEITUNG.md`, Test: `node gemeinsam/tools/nawi_test.js --browser` |
| `grundschule/` | Themenportal Grundschule (früher Grundschulportal) |
| `sudoku/` | Sudoku zum Spielen, eigenständige Seite ohne Fach-Auswahl, einzeln teilbar; Doku in `sudoku/README.md` |
| `krimi/` | Krimi-Rätsel (Logikrätsel) zum Spielen und als Arbeitsblatt, eigenständige Seite, einzeln teilbar; Doku in `krimi/README.md` |
| `gemeinsam/` | Fach-Auswahl (`fachwahl.js`, `fachwahl.css`), Sichern, Teilen, Zettel, Offline, Bildschirmtastatur – für alle Fächer |

- Die Startseite `index.html` öffnet das zuletzt benutzte Fach (Standard: Mathe).
- Jede geteilte Adresse enthält den Fach-Ordner, ein geteilter Link öffnet also immer das richtige Fach.
- Ein gemeinsamer Service Worker (`sw.js`) und ein gemeinsames Manifest – die installierte App kann zwischen den Fächern wechseln.
- Gespeicherte Daten bleiben getrennt: `mathe:…`, `gsp.…`, `lae.…`.

**Starten:** GitHub Pages (Settings → Pages → Branch `main`, Ordner `/`).

## Schutz vor Datenverlust

- `gemeinsam/zusammen.js` (Grundschule, vor `sync.js`): mischt zwei Stände Eintrag für Eintrag (Sync und zwei offene Fenster). Neue Werkzeuge mit eigenem localStorage-Schlüssel speichern über `Zusammen.ablage(key, () => daten)` und `.sichern()`, nie mit blindem `setItem` beim Schließen. Schlägt Speichern fehl, zeigt die Speicherwache einen Hinweis und versucht es weiter.
- `gemeinsam/papierkorb.js`: Gelöschtes bleibt 30 Tage. Neue löschbare Dinge: `Papierkorb.hinein(art, name, { e })` vor dem Löschen und die Art in `ART` eintragen.
- `gemeinsam/pruefen.js` (Grundschule, vor `zusammen.js`): prüft alles, was von außen kommt (Teilen-Links, Dateien, Sicherungen, Geräteabgleich). Neue Eingänge gehen durch `LPPruefen.wert(schlüssel, daten)` oder `LPPruefen.blatt(blatt)`, neue Speicherschlüssel in `SCHEMA`, neue Freitextfelder in `TEXT`. Bei der Anzeige trotzdem immer maskieren.
- `grundschule/index.html` führt nur Skripte aus Dateien aus: keine `<script>`-Blöcke und keine `onclick`/`onerror`-Attribute im HTML. Prüfen: `node grundschule/tools/test/eingang_test.js` (Server im Repo-Ordner, Port 8765).
- Prüfen: `node grundschule/tools/test/zusammen_test.js` und `python3 grundschule/tools/test/datenverlust.py` (zwei simulierte Geräte).

## Sichern & Laden

`gemeinsam/sicherung.js` + `sicherung.css` (in allen Fächern im Menü: Sichern & Laden; gleicher Dialog, Teilen über das Teilen-Menü des Geräts) schreibt alle Daten des Geräts in eine JSON-Datei: komplettes `localStorage` (alle Fächer) und alle IndexedDB-Datenbanken (Arbeitsblätter, eigene Bausteine, hochgeladene PDFs als Base64). Läuft automatisch über alles – neue Speicher-Schlüssel oder Datenbanken müssen nicht eingetragen werden. Laden ersetzt die Daten des Geräts und lädt die Seite neu.

**Nur dieses Fach:** Schalter im Dialog (aus den Englisch-Einstellungen heraus schon an). Sichern nimmt dann nur die Daten des Fachs (`FAECHER` in `sicherung.js`: Präfixe `mathe:`/`ableiten:`, `lae.`/`englishApp`, `gsp.` und bei Grundschule die Datenbanken `gsp-arbeitsblatt`, `grundschulportal`), Laden ersetzt nur dieses Fach – auch aus einer Gesamtsicherung. Ist das Gerät auf ein Fach gesperrt (`lernplattform:nur`), gilt das immer, der Schalter fehlt. Neue Speicher-Schlüssel eines Fachs brauchen eines dieser Präfixe. Alte Englisch-Sicherungen (`englisch-fortschritt-….json`) lassen sich weiter laden.

## Teilen

`gemeinsam/teilen.js` + `teilen.css` (Mathe und Grundschule: Menü → Teilen, Englisch: Einstellungen → Teilen; gleicher Dialog). Link mit QR-Code, wahlweise
- **Nur dieses Fach:** `<fach>/?nur=<fach>` – das Empfänger-Gerät merkt sich `lernplattform:nur`; andere Fächer und die Startseite leiten auf dieses Fach um, der Pfeil zum Fachwechsel fehlt (`gemeinsam/fachwahl.js`). Ein neuer Nur-Link stellt auf ein anderes Fach um.
- **Ganze Lernplattform:** `<fach>/` – hebt eine bestehende Sperre nicht auf.

Auf einem gesperrten Gerät brauchen „Ganze Lernplattform“ und das Ausschalten von „Dieses Gerät nur für …“ den Code (steht nirgends in der App, `CODE` in `teilen.js`). Die Sperre wird nicht mitgesichert und beim Laden einer Sicherung nicht aufgehoben. In der Windows-App zeigt der Link auf GitHub Pages.

## Meine Schüler

`schueler/` zeigt der Lehrkraft, was ihre Nachhilfeschüler in Mathe und Englisch geübt haben. `gemeinsam/fortschritt.js` verbindet das Schülergerät und meldet verschlüsselt an den Worker in `schueler-sync/` (Aufbau, Schlüssel, Löschfristen und Betrieb: `schueler-sync/README.md`). Neue Übungsarten melden über `window.LPMelden.eintrag(…)`, ohne Verbindung wird nichts mitgeschrieben.

## Dunkles Design

Ein Schalter für alles: `gemeinsam/dunkel.js` setzt `gs-dunkel` am `<html>` (Speicher `gsp.dunkel`, wie in der Grundschule) und schaltet offene Seiten in anderen Tabs mit um. Der Schalter steht in Mathe und Englisch im Menü, im Krimi unter „Mehr“, in Meine Schüler in den Einstellungen. Gedruckt wird immer hell. Sudoku hat eine eigene Einstellung.
- **Nach jeder Änderung an einem Stylesheet** von `mathe/`, `englisch/`, `schueler/` oder `gemeinsam/nawi/`: `node gemeinsam/tools/dunkel_bauen.js`. Das baut die `css/dunkel.css` aus den hellen Farben neu, nicht von Hand ändern. Farben: `gemeinsam/tools/dunkel/farben.js`, Handgeschriebenes je Fach: `gemeinsam/tools/dunkel/<fach>.css`. Danach für Englisch `node englisch/tools/index.mjs`.
- `krimi/dunkel.css` ist von Hand geschrieben: Ränder heißen dort `--rand`, gefüllte Knöpfe `--voll` und `--aufvoll`.
- Zeichnungen auf Canvas: `Dunkel.stift(ctx, neuZeichnen)` übersetzt die hellen Farben.
- **Prüfen:** `node gemeinsam/tools/dunkel_test.js` (Server auf Port 8765).

## Seitenwechsel in der Grundschule

`wechsel()` in `grundschule/js/app.js` holt zuerst, was die neue Seite gleich zeigt (`vorladen()`: Daten, Skripte, Bilder der ersten Karten, schon beim Antippen), lässt die alte Seite so lange stehen und blendet dann über (`js/uebergang.js`, `css/uebergang.css`, View Transitions des Browsers). Das Bild einer Themenkarte wächst dabei in den Themenkopf. Dauert es länger als 0,15 Sekunden, läuft oben die Linie, nach 2,5 Sekunden kommt die Ladeanzeige. Tafel, Arbeitsblatt, Zeitschriften und Klassenleben-Karten wechseln wie bisher selbst. Neue Bereiche mit eigenen Dateien in `vorladen()` eintragen. Wer beim Verlassen einer Seite aufräumt, hört zusätzlich auf das Ereignis `gs-seite` (die neue Seite steht), denn bei `hashchange` ist die alte noch da. Bilder unter `grundschule/bilder/` liefert `sw.js` sofort aus dem Speicher und frischt sie im Hintergrund auf, ein geändertes Bild erscheint also erst beim zweiten Ansehen. Prüfen: `node grundschule/tools/test/uebergang_test.js` (Server auf 8765).

## Lebendige Startseite

`grundschule/js/szene.js` zeichnet hinter der Startseite eine Landschaft am See: Licht nach echtem Sonnenstand, Kleid nach Jahreszeit, Schnee und Laub auf Symbolen und Widgets. `js/szene-feste.js` enthält zehn Feste (Zeitraum, Name neben der Kalenderwoche, Zeichen in der Landschaft), `js/szene-start.js` die Schalter (Einstellungen, Abschnitt „Startseite“) und den Speicher `gsp.szene`. Alles ist Leinwand, ohne Bilddateien. Ein gewählter Verlauf, ein Foto oder „Ohne“ in der Hintergrundwahl geht vor (`js/hintergrund.js` ruft `SzeneStart.zeige()` und `weg()`). Bis 560 px Breite steht die Landschaft als Bild oben auf der Seite und läuft unter dem Suchfeld in eine ruhige Fläche aus (`held()`, Klasse `sz-held`), die Statusleiste nimmt beim Scrollen die Farbe darunter an. Aufwendiges zeichnet `malen()` in Stücken von etwa 7 ms, damit die Seite sofort bedienbar ist: neue teure Schritte dort mit `yield` einhängen. Schnee ist ein Höhenprofil je Symbol (`schieben()`, `rutschen()`, `zuschneien()`): Finger oder Maus schieben ihn beiseite, in Ruhe schneit es wieder zu. „Weiterarbeiten“ ist von Anfang an aus (`gsp.start`, Feld `reihe`, `Start.weiter(true)`). Die Sommerferien kommen je Bundesland aus `daten/kalender.json`. Bestimmten Tag ansehen: in der Konsole `Szene.stelle(new Date("2027-10-31T18:00")); Szene.zeichne()`. Neues Fest: Eintrag in `LISTE` und `name()`. Prüfen: `node grundschule/tools/test/startseite_szene_test.js` (Server auf 8765).

`Szene.fallen(ort)` lässt Schnee oder Laub von einem Symbol fallen. Der Schneestand je Symbol steht für die Sitzung in `gsp.szene.schnee`, damit Gefallenes beim Zurückkommen nicht plötzlich wieder da ist; es schneit in rund acht Minuten langsam zu. Beim Antippen eines Fachs geschieht das zuerst, die Seite wechselt 0,32 Sekunden später (ohne Bewegung oder ohne Schnee sofort). Die Suche (`js/suche.js`, `bewege`) gleitet aus der Glasleiste der Startseite heraus und beim Schließen zurück; schließen immer mit `Suche.zu()`, bei einem Seitenwechsel mit `Suche.zu(true)`.

Am Handy (`held`) scrollt die Landschaft mit der Seite. Alles Bewegte, das zu ihr gehört (Vögel, Pfähle, Ast, Glitzern, Feuerwerk), malt `landschaft()` deshalb auf die Ebene `.sz-ti`, die der Browser mitscrollt, in Seitenkoordinaten und ohne `scrollY`. Auf der stehenden Ebene `.sz-le` liegen nur Schnee, Laub und Konfetti. Wer dort etwas aus der Landschaft malt, sieht es beim Wischen verrutschen.

**Blumen** (`js/szene-pflanzen.js`): 73 Arten, alle im Code gezeichnet. `ART` hält je Art Blütezeit (`t`, Monat.Tag immer zweistellig: `4.04`), Höhe, Standort, Tageszeiten (`uhr`, in Winterzeit) und die Zeichnung `z(c, q)`. `plan()` verteilt die Trupps je Jahr auf wenige feste Plätze (`PLATZ`, getrennt nach Ufer, Wiese, Düne und Handy); ist keiner frei, fällt die Art dieses Jahr aus und ist im nächsten zuerst dran. Der Stand hängt nur vom Datum ab. War jemand ein paar Tage nicht da (`szene.blumentag`, je Gerät), wächst es beim Öffnen einmal sichtbar nach. Neue Art: Eintrag in `ART`, danach `SzPflanzen.portraet(leinwand, id)` ansehen. Prüfen: `node grundschule/tools/test/szene_pflanzen_test.js` (Server auf 8765).

**Welche Landschaft?** `ORTE` in `js/szene-grund.js` nennt alle Landschaften. In den Einstellungen lässt sich eine fest wählen (`gsp.szene.ort`), das gilt auch an Festen. Ohne Wahl lost das Datum aus (`Szene.ortAm`): Neu laden ändert nichts, dieselbe Landschaft darf mehrere Tage bleiben. Neue Landschaft: Eintrag `{ id, n, da }` in `ORTE`, in `stell()` ihr Kennzeichen setzen (wie `meer`), dazu `st.boden`, `st.ufer` und `st.sitze` liefern, denn darauf stehen Pflanzen, Vögel und Festzeichen. Tests, die eine bestimmte Landschaft brauchen, setzen `ort` selbst.

**Laden** (`js/szene-grund.js`, `js/start-vorab.js`): Die Startseite hat keine Ladeanzeige. Beide Dateien stehen im `<head>` und zeigen sofort Himmel, Flächen der Landschaft, Datum, Suche und Fächer an ihrem endgültigen Platz; Symbole und gezeichnete Landschaft blenden darüber ein. `szene-grund.js` (`SzGrund`) enthält alles, was Flächen und fertige Zeichnung gemeinsam haben: Licht, Himmel, `ORTE`, `stell()` (Kennzeichen der Landschaft), `lage()` und die Perspektive der Küste. Nichts davon in `szene.js` doppeln, sonst springt das Bild beim Einblenden. `start-vorab.js` baut das Gerüst aus demselben HTML wie `start.js` (`StartVorab.html`) und merkt sich dafür Hintergrund und Größe der Widgets im Gerätespeicher `lernplattform:vorab`; früh Angetipptes wird nachgeholt. Neue Landschaft: auch einen Eintrag in `FLAECHEN` (`oben` oder `umriss`, `nr` der Ebene, `dunst`, `tiefe`), dann `node grundschule/tools/flaechen_farben.js` (Server auf 8765) misst die Farben aus der fertigen Zeichnung. Nach geänderten Farben einer Landschaft ebenfalls laufen lassen. Test: `grundschule/tools/test/startseite_laden_test.js` (Port 8765).

**Küste** (`js/szene-kueste.js`): Hinter der Startseite liegt die Nordseeküste, wenn sie gewählt oder ausgelost ist, ohne Wahl auch zum Fest „Sommerferien“. Meer und Strand rechnet ein WebGL-2-Shader auf `.sz-me`, Dünen, Leuchtturm, Buhne und Salzwiese sind Leinwand, der Strandhafer auf `.sz-gr` wiegt sich. Auf langsamen Geräten wird das Meer erst gröber, dann steht es still; ohne WebGL gibt es ein ruhiges Bild. `flut()` hebt und senkt das Wasser im echten Takt von 12 Stunden 25 Minuten, die Uhrzeit ist frei gewählt und kein Gezeitenkalender. Orte für Vögel stehen in `st.kueste` (`strand`, `hochwasser`, `buhne`, `mass`), dazu `st.ufer`, `st.boden` und `st.sitze`. Test: `tools/test/startseite_kueste_test.js` (Port 8765).

**Wald** (`js/szene-wald.js`, Lage `wald` in `js/szene-grund.js`): eine Lichtung mit Bach, Hochsitz, Stubben und Baumstamm. Bäume und Totholz kommen fertig gezeichnet aus `bilder/wald/` (je Jahreszeit ein Blatt, gebacken mit `tools/baeume/`, siehe dort `LIES_MICH.md`), alles andere ist Leinwand. `st.bach(y)` sagt, wo der Bach in dieser Höhe liegt (`x`, Breite `b`), dort steht keine Pflanze und kein Tier hält an. `st.lichtung.kletterbaum` ist die Kiefer für Eichhörnchen und Spechte. Größen in Metern rechnet `SzGrund.wald.meter(st, y)`.

**Spechtbaum und Höhle** (`js/szene-hoehle.js`): eine alte Buche (für den Dreizehenspecht eine alte Fichte) steht rechts ganz vorn. `plan(jahr)` lost je Jahr eine Art aus (Dreizehenspecht selten) und legt alle Tage fest: Schlafhöhle im Herbst, Bruthöhle im Frühling, dann Brut, Füttern, Junge am Loch, Junge auf dem Ast. `stand(datum)` sagt, was gerade ist (`phase`, `tag`, `loecher` mit Baustand `q` und Alter). Es hängt nur am Datum, deshalb bleibt alles tagelang und nie entstehen zwei Höhlen zugleich. `lage(st)` liefert Ort, Maß, Löcher und den Ast (`ast`), `besuch()` die Auftritte für den Kanal `h` in `js/szene-voegel.js`: hämmern mit Spänen, hineinschlüpfen (`loch.rein`), herausschauen, füttern. Solange gebaut oder gebrütet wird, gehört der Stamm dem Paar (`besitzer`, `plaetze`), Begegnungen lassen es in Ruhe. Die Dauer von Bau, Brut und Nestzeit folgt den üblichen Angaben, der Beginn ist eine Einschätzung. Bilder und Maße (`BAUM`) kommen aus `tools/baeume/spechtbaum.js`.
Beim Heranzoomen liegt der Vogel vor demselben Baum: `st.ohneBaum` ist die Landschaft ohne ihn, `ganzerBaum()` der Baum für die Fahrt, `spechtbaum()` in `js/nah.js` der Stamm aus den feinen Bildern (`nahBild`). Schaut ein Vogel aus dem Loch, liegt der Stamm mit ausgesparter Öffnung noch einmal davor. Ein Specht, der gerade baut, hämmert auch aus der Nähe. Der Stamm hat in `js/szene-grund.js` eine eigene erste Fläche (`spechtstamm`, gleiche Maße wie `lage()`).

**Säugetiere** (`js/szene-tiere.js`): neun Arten, bisher nur im Wald, abschaltbar (`gsp.szene.tiere`). `ART` nennt Monate (`j`), Tageszeiten (`h`) und Verhalten (`tun`), beides sind Einschätzungen. Wer da ist, hängt nur an der Uhr: Fenster von 20 Minuten (`DAUER`), deshalb sieht man nach dem Neuladen dieselben Tiere. `drehbuch()` legt den ganzen Auftritt vorher fest (kommen, äsen, wühlen, jagen, klettern, manchmal trinken, gehen), `male()` rechnet daraus das Bild. Tiere zählen zur Höchstzahl der Vögel dazu (`anzahl`), am Handy sind es zusammen höchstens drei. Die Bilder in `bilder/tiere/` backt `tools/tiere/` (`LIES_MICH.md`). Beim Heranzoomen rechnet `js/nah-werkstatt.js` dieselben Modelle. Test: `tools/test/startseite_wald_test.js`.

**Vögel** (`js/szene-voegel.js`): 179 Arten für See, Wiese, Wald, Himmel und Küste, mit eigenen Weibchen bei gut 60 Arten. Seltenheit steht in `daten.json`: `selten` 1 ab und zu, 2 Glücksfund, an der Küste `stufe` 1 bis 3; `gern()` macht daraus das Gewicht beim Würfeln. Mehr Arten heißt nie mehr Vögel zugleich. Wer da ist, hängt an Monat, Tageszeit und Landschaft (`js/szene-voegel-daten.js`, erzeugt mit `tools/voegel/daten_bauen.py` aus `tools/voegel/daten.json`, dort stehen die Quellen). Alles ist eine Funktion der Uhr: `KANAL` legt Zeitfenster fest (Wasser, Pfahl, Ufer, Wiese, Zaun, Sitzplätze, Ast, Luft; am Küstentag ist `b` der Strand, `v` die Salzwiese, `z` der Dünenzaun, Schwimmer bleiben hinter der Buhne und im Wasser), aus Datum und Fenster wird der Auftritt gewürfelt, deshalb zeigt neu laden dieselben Vögel am selben Ort. Ein Auftritt ist je Vogel eine Kette von Stücken `{ a Beginn, d Dauer, z(u) Lage }`. Wer da ist, bleibt: Fenster dauern 20 Minuten (`BLEIBT`), jeder Vogel ist mindestens 15 davon zu sehen, auch nach Neuladen und Seitenwechsel; in der Luft (`block`) zieht so lange dieselbe Art vorbei. Bewegungen laufen über echte Zwischenbilder: `posen(m, L)` für eine Abfolge von Haltungen, `gang`/`schau` für einen einzelnen Weg, `wende` und `falte` zum Umdrehen und Flügelanlegen. Regel: Niemand erscheint oder verschwindet mitten im Bild (einfliegen, hinter dem Ufer hervorschwimmen, ab- und auftauchen), und nichts schwebt (Sitzplätze sind echte Kanten samt Schnee). Maßstab: `laenge()` hält die Arten bis 55 cm fast im echten Verhältnis (Zaunkönig 18, Eisvogel 29, Stockente 70 Bildpunkte), `tiefe()` verkleinert nach hinten. Menge: `HOECHSTENS()` und `rang` in `KANAL`, am Handy höchstens drei Vögel zugleich, bei 1440 Breite sechs, bei 2560 elf. Kennungen in `SzVogelArten` nie umbenennen, daran hängt die Sammlung. An zwei Tagen je Woche liegt statt des Sees eine Wiese mit Weidezaun da, ein Feldweg (`st.weg`, `feldweg()`) führt vom unteren Bildrand bis zur Kirchentür (`Szene.wieseAm`).

**Begegnungen** (`js/szene-begegnung.js`): Ab und zu passiert etwas zwischen Vögeln, etwa zieht ein Greifvogel durch und die Kleinen ducken sich oder fliehen. Je Zeitfach von zwei Minuten (`SLOT`) höchstens eine, `GEWICHT` sagt wie wahrscheinlich, `OFT` begrenzt jede Art je 20 Minuten. `fall(n)` rechnet sie allein aus der Uhr: Es legt über den Ablauf der Anwesenden ein Zwischenspiel (`m.E`), das genau dort beginnt und endet, wo der Vogel ohnehin wäre, und lässt Gäste nur zu, wenn noch Platz ist. Neue Begegnung: Funktion in `ART_F`, dazu Gewicht und `OFT`. `SzVoegel.stoerer` nennt, wovor Vögel auffliegen, im Wald etwa Fuchs und Wildschwein (`SzTiere.stoert`). Dass der Kormoran den Eisvogel vom Pfahl vertreibt (`weiche`) und dass Enten umziehen (`umsiedeln`), gehört zum Besuch selbst und steht in `szene-voegel.js`.

**Wenden im Flug:** Freie Flüge laufen über `bogen()` in `js/szene-voegel.js`, eine Kurve durch den Raum. Sie liefert mit `gier` die Blickrichtung (0 zur Seite, 90 vom Betrachter weg, -90 auf ihn zu) und mit `neig` die Schräglage in der Kurve. `wendebild()` wählt dazu das nächste Bild aus `bilder/voegel/<id>-d.webp` (Maße in `<id>-d.json`, gerechnet mit `tools/voegel/wenden.js`). Das Blatt wird erst geholt, wenn bei einem Vogel eine Kurve bevorsteht. Vögel nie durch Stauchen drehen, das sieht flach aus.

**Wie viele Tiere?** Der Regler in den Einstellungen (`gsp.szene.menge`, 1 bis 5, Mitte ist der Normalfall) wirkt über `Szene.viel()` auf Vögel und Säugetiere: `zahl` streckt die Höchstzahl, `oft` die Wahrscheinlichkeit eines Besuchs, `neues` die Begegnungen, `dauer` die Länge der Fenster. Bis Stufe 3 bleibt jedes Tier mindestens 15 Minuten, ab Stufe 4 kürzer. Kanäle mit `stufe` gibt es erst ab dieser Stufe.

Die Bilder in `bilder/voegel/` sind aus eigenen räumlichen Modellen mit einzelnen Federn gebacken: `tools/voegel/LIES_MICH.md` erklärt, wie eine Art beschrieben, angesehen und mit `node tools/voegel/backen.js <art>` neu gebacken wird. Test: `tools/test/startseite_voegel_test.js` (Port 8765) rechnet ganze Tage durch.

### Heranzoomen und Raten
Antippen zeigt nicht mehr gleich den Namen. Die Kamera fährt in gut zwei Sekunden hin, dann kommt die Frage mit einem Strich je Buchstabe, „Tipp“ (erst der Anfangsbuchstabe, höchstens die Hälfte) und „Auflösen“. In die Sammlung kommt die Art erst beim Auflösen. Schließen, Esc und Zurück fahren wieder hinaus.
- `js/nah.js`: Ablauf, Oberfläche, Farben des Bodens, Halme, Sitzplätze. `css/nah.css`.
- Ablauf ohne Pause: Beim Antippen entsteht zuerst ein flaches Bild der Landschaft (`landschaft`). Damit fährt die Kamera sofort los (`vorfahrt`, `.nah-vor`), das bewegt der Browser neben der Seite. Währenddessen baut `aufbau()` in Stücken Boden, Sitzplatz und Tier und zeichnet einmal zur Probe. Dann übernimmt WebGL mitten in der Fahrt an derselben Stelle mit demselben Tempo (`los`). Nach der Übergabe nichts Schweres mehr laden, keine Zwischenbilder neu anlegen. Sichtbare Tiere rechnet `vorrat()` schon vorher.
- Menü, Suche und Symbole gehen einzeln weg, nur mit Deckkraft, `translate` und `scale` (`menueWeg`, `menueDa`). Nie einen Behälter ausblenden, sonst verlieren Glasflächen ihre Unschärfe. Für den Rückweg eigene Animationen anlegen, nie fertige rückwärts abspielen: Auf Android blitzen sonst einzelne Kacheln auf. `html.nah-an` verhindert, dass bewegte Teile die Seite verbreitern und das Handy die Ansicht verkleinert. Das nahe Bild (`.nah-bild`) liegt hinter dem Menü.
- Licht: `bild` der Vögel ist schon im Tageslicht gefärbt, das der Säugetiere nicht, `kleinVogel` gleicht das aus. `bodenfarbe` holt nachts den Ton des Bodens aus der Landschaft.
- Solange herangezoomt ist, steht die Uhr der Szene (`Szene.ruht`, `Szene.versatz`) und läuft danach dort weiter. So ist jeder Vogel nach dem Zurückfahren noch an seinem Platz. Eigene Bewegungen deshalb immer aus der Zeit `t` rechnen, die `bild()` übergibt.
- Jeder Vogel sitzt aus der Nähe auf dem, worauf er auf der Startseite sitzt. Nichts dazuerfinden. `z.halt.el()` nennt die Kachel, die Suche oder die Karte (`platz`, `platte` in `js/nah.js`). Der Shader „Platte“ in `js/nah-bild.js` rechnet sie in den Maßen der Seite neu, mit Kante, Glas, Schatten und dem Schnee aus `Szene.decke(el)`. Ast und Pfosten kommen aus denselben Maßen wie in der Szene (`SzVoegel.ast()`, `SzVoegel.pfaehle()`, `st.sitze`), im Wald aus groß gebackenem Totholz und Kiefernborke (`tools/baeume/nah.js`, `borke.py`). Neue Sitzplätze brauchen dort ihre Maße.
- Das erste Bild muss genau wie die Startseite aussehen. Die Landschaft wächst um den Punkt hinter dem Vogel (`lageBei`), Pfosten bleiben im Wasser oder auf der Wiese stehen.
- Gedreht wird nur mit der Hand. Auf Ästen greifen die Zehen zu und der Bauch liegt tiefer (Auftrag `sitz` in `js/nah-werkstatt.js`).
- `js/nah-bild.js`: alles in WebGL 2. Die Raumrechnung steht oben in der Datei, sie gilt vom ersten bis zum letzten Bild.
- `js/nah-werkstatt.js`: Web Worker, der das räumliche Modell aus `tools/voegel/` live rechnet. Deshalb braucht es keine großen Bilder, und die Artdateien dort gehören zur ausgelieferten App (`gemeinsam/offline.js`). Modelle dürfen kein DOM benutzen.
- Pflanzen zeichnet `SzPflanzen.gross()` in beliebiger Größe aus derselben Zeichnung.
- Eine Quelle der Sammlung wird herangezoomt, wenn ihr Treffer `m`, `z`, `bf`, `k`, `bild` (wie in `szene-voegel.js`) oder `p` (wie in `szene-pflanzen.js`) mitliefert. Sonst und auf Geräten ohne WebGL 2 erscheint das alte Namensschild.
- Stockt es, sinkt die Auflösung von selbst. Bei „wenig Bewegung“ gibt es keine Fahrt.
- Test: `grundschule/tools/test/heranzoomen_test.js` (Port 8765), `TEIL=1` nur der Ablauf, `TEIL=2` nur die Sitzplätze, `TEIL=3` Licht bei Nacht und Losfahren.

## Bildschirmtastatur

`gemeinsam/tastatur.js` + `tastatur-belegung.js` + `tastatur.css` (bisher in Englisch eingebunden): eigene Tastatur für Handy und Tablet statt der Gerätetastatur – kleiner, ohne Wortvorschläge und Autokorrektur. Am PC (Maus als Hauptzeiger) standardmäßig aus.

- **Einbinden:** CSS + beide Skripte mit `defer`, Einstellungen am Skript: `data-sprache="en"`, `data-akzent`, `data-akzent-text`, `data-haupt`, `data-kopf` (feste Kopfleisten), `data-dunkel` (Klasse des dunklen Modus, z. B. `.gs-dunkel`). Für Englisch siehe `englisch/index.html`, Seiten-CSS am Ende von `englisch/css/app.css` (Reiterleiste/Kopfzeile weichen, Dialoge enden über der Tastatur).
- **Felder:** alle Text- und Suchfelder und `textarea`. `data-tastatur="de"` (QWERTZ mit ä ö ü), `"en"`, `"mix"` (mit EN/DE-Taste), `"ziffern"` (Zahlenblock, auch bei `inputmode="numeric|decimal"`), `"aus"` (Gerätetastatur). `data-tastatur-gruppe` am Container legt fest, zwischen welchen Feldern ‹ › springt (sonst die Karte/der Dialog).
- **Verhalten:** Enter schickt ein echtes Enter-Ereignis (vorhandene Logik „nächste Lücke / Prüfen“ greift), Sprungleiste nur bei mehreren Feldern, langes Drücken für Varianten (é, ß, „ “ …), Löschen halten (erst Zeichen, dann Wörter), Leertaste wischen verschiebt die Schreibmarke, Zurück-Geste schließt zuerst die Tastatur, eine echte Tastatur blendet sie aus (Knopf unten rechts holt sie zurück).
- **Einstellungen** (Englisch: Einstellungen): an/aus, Aussehen Hell/Dunkelblau, Größe, Großbuchstabe am Satzanfang, Vibration – gespeichert gerätebezogen unter `lernplattform:tastatur`.
- **Neue Belegungen** (z. B. Mathe-Zeichen) in `tastatur-belegung.js`. Plan und Entscheidungen: `gemeinsam/plan/TASTATUR_PLAN.md`.
- **Prüfen:** `python3 gemeinsam/tools/tastatur_pruefen.py` (Playwright mit Touch, Handy/Tablet hoch/quer, Bilder in `/tmp/tastatur`).

## Zurück

`gemeinsam/zurueck.js` (Zurück-Taste, Android-Geste, Browser-Pfeil, Esc): schließt erst, was offen ist. Danach
- **Grundschule:** dorthin, wo man herkam (Planung → Arbeitsblatt → Planung), an die alte Stelle der Seite. Reiterwechsel, Weiterleitungen und der Wechsel von Blatt zu Blatt zählen nicht als Schritt. Nur nach einem Einstieg mitten in der App (Link, Lesezeichen) eine Ebene höher (`ebeneHoeher` in `grundschule/js/app.js`).
- **Mathe, Englisch:** eine Ebene höher (`LP_ZURUECK.eltern`).

Neue Reiterleisten außerhalb von `#reiter`, `#unterleiste` und `#leiste`: `Portal.zuReiter(adresse)`. Seiten, die beim Laden warten: `const da = nochDa()` davor, `if (!da()) return` danach. Prüfen: `node grundschule/tools/test/zurueck_test.js` (Server auf 8765).

## Navigation der Themenseiten

`grundschule/js/thema-navigation.js` (`ThemaNav`) und `css/thema-navigation.css`: Auf einer Themenseite stehen im Kopf nur der Pfeil zur Übersicht, die Reiter des Themas, Suche und Menü. Links eine schmale Leiste mit kurzen Wörtern (`KURZ`); ein Tipp auf den aktiven Eintrag öffnet die Unterkapitel. Am Handy stehen die Reiter unten als freie Pille über dem Inhalt (`--tn-unten` ist der Platz, den sie samt Abstand braucht), die Unterkapitel hinter dem Listenknopf im Kopf. Neue Abschnitte bekommen in `KURZ` ein kurzes Wort. Bundesland, Tafel und dunkler Modus stehen im Menü. Prüfen: `node grundschule/tools/test/thema_navigation_test.js` (Server auf 8765). Seitenangaben an den Überschriften der Sachinfos ordnet `kopfBelege()` in `js/app.js`: je Werk ein Buchzeichen, jede Seite nur einmal, am Computer rechts am Spaltenrand, am Handy erst nach dem Aufklappen unter dem Titel. Prüfen: `node grundschule/tools/test/seitenangaben_test.js`. Darunter steht der Titel auf der Seite, das Themenbild läuft rechts bis an den Rand und zur Schrift hin weich aus, am Handy steht es randlos über dem Titel.

## Sammlung

`grundschule/js/sammlung.js` + `css/sammlung.css`: Vögel, Säugetiere und Pflanzen, die man auf der Startseite antippt, kommen in die Sammlung (`#/sammlung`, Menü). Tippen, Namensschild, Speichern (`gsp.funde`, wird abgeglichen) und die Seite liegen nur hier. Die Szene meldet sich mit `Sammlung.quelle("vogel" | "tier" | "pflanze", { ART, treffer, portraet, getippt })` an, Felder im Kopf der Datei; ohne Quelle bleibt der Menüeintrag verborgen. Kennungen in `ART` nie umbenennen, daran hängt der Fund. Noch nicht Entdecktes steht als Umriss ohne Namen da. Prüfen: `node grundschule/tools/test/sammlung_test.js` (Server auf 8765).

## Als App installieren

Jedes Fach hat ein eigenes Manifest (`englisch/manifest.webmanifest`, `mathe/…`, `grundschule/…`) mit eigenem Namen und Logo – wer Englisch installiert, bekommt das Englisch-Symbol. Der Bereich (`scope`) bleibt die ganze Lernplattform, damit der Fachwechsel in der App bleibt. Die Startseite behält das Lernplattform-Manifest. Symbole als PNG (192, 512, maskable 512, 180 für iPhone/iPad) erzeugt `python3 gemeinsam/tools/app_symbole.py`.

Samsung Internet zeigt zum Installieren ein Symbol in der Adresszeile, sonst Menü → „Seite hinzufügen zu“ → „Startbildschirm“. Chrome: Menü → „App installieren“. iPhone/iPad: Teilen → „Zum Home-Bildschirm“.

## Offline

- `sw.js` beantwortet Anfragen erst aus dem Netz (nach 7 s oder ohne Netz aus dem Vorrat); Englisch wie bisher aus dem eigenen Vorrat.
- `gemeinsam/offline.js` (in allen drei Fächern eingebunden) legt den Vorrat an. Die Dateiliste kommt aus der GitHub-API (`git/trees/main`), geladen wird nur, was sich geändert hat (Git-Prüfsumme). Keine Liste von Hand pflegen.
- Zeitschrifteninhalte: `gemeinsam/hefte.js` schaltet ein Gerät mit dem Code frei, `sw.js` holt die Dateien der geschützten Liste dann vom Cloudflare-Worker „lernplattform-privat“ (privates Repo gleichen Namens). Paket **Zeitschriften** nur auf freigeschalteten Geräten.
- Pakete: **Grundlagen** automatisch (Mathe, Grundschule mit Arbeitsblatt-Editor, Daten, Schriften, kleine Bildordner), **Bilder** (`grundschule/bilder/` material, zeitschriften, sachunterricht, schulgarten, praxis) und **Bücher** (`grundschule/literatur/*.pdf`) nur per Schalter unter Grundschule → Menü → Einstellungen → Offline. Neue große Bildordner in `GROSSE_BILDER` eintragen.
