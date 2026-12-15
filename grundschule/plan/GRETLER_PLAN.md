# Gretler „Tiere und Pflanzen am Wasser“ einarbeiten – Umsetzungsplan

> **Für die Umsetzung (Sonnet):** Etappe für Etappe abarbeiten, Häkchen `- [ ]` → `- [x]` setzen, nach jeder Etappe committen und pushen. Vorher `plan/FACHBUCH_VORGEHEN.md` und `plan/ORDNUNG_BAUSTEINE.md` lesen – beides gilt hier überall. Bei Unklarheiten Moritz fragen, nichts erfinden. Unsicherheiten laufend in `plan/GRETLER_OFFEN.md` sammeln.

**Ziel:** Der Bereich „Tiere und Pflanzen am und im Wasser“ im Sachunterricht wird aus einem Übersichtsthema zu einem vollständigen, fachlich belegten Themenfeld: Lebensräume (stehend, fließend, Küste), Tiergruppen, Pflanzen, Unterrichtsgang ans Wasser – mit Steckbriefen, Fotos, Originalseiten, Artenliste und wenigen wirklich guten Arbeitsblatt-Bausteinen. Moritz soll die Sachanalyse für jede Stunde hier beginnen können.

**Quelle:** Gretler, Thomas (2023): *Tiere und Pflanzen am Wasser.* Franckh-Kosmos, Stuttgart. ISBN 978-3-440-50743-8. 318 S. + Klappen, 572 Farbfotos, rund 415 Artenporträts. Kürzel **`tpw`**.

**Stand:** Plan vom 15.12.2026 (Fable). Freigabe durch Moritz steht noch aus – siehe „Offene Entscheidung“ ganz unten.

---

## Das Buch in Kürze (schon gesichtet)

| Teil | gedruckte S. | Inhalt | Niveau |
|---|---|---|---|
| Wasser – ein besonderer Stoff | 5–11 | Wasserverteilung, Kreislauf, Oberflächenspannung, Dichteanomalie, Sauerstoff, pH, Nährstoffe, Gewässertypen | Lehrkraft |
| Stehende Gewässer | 12–23 | Weiher/Teich/See, Zonierung, Zirkulation im Jahreslauf, Lebensgemeinschaften, Pflanzenzonen, Tümpel, Seentypen, Baggersee, Stausee, Moor, Salzlacken | Lehrkraft |
| Fließgewässer | 24–33 | Fischregionen (Zeichnung S. 24, Tabelle S. 25), Quellen, Gebirgsbach und Anpassungen an Strömung, Hochwasser/Trockenheit | Lehrkraft |
| Meeresküsten | 34–45 | Nordsee, Ostsee, offenes Meer, Fels- und Steilküste, Strand und Düne, Watt, Salzwiesen, Helgoland | Lehrkraft |
| Natur am Wasser erleben | 46–53 | Packliste, Verhaltensregeln, Tier- und Pflanzenbeobachtung, schonender Umgang, Tümpeln, Fernglas, Watt, Spurensuche am Strand (dazu Fototipps – nicht übernehmen) | direkt nutzbar |
| Säugetiere | 56–63 | 12 Arten | Porträt |
| Vögel | 64–119 | rund 100 Arten | Porträt |
| Reptilien und Amphibien | 120–129 | 15 Arten | Porträt |
| Fische | 130–151 | 44 Arten | Porträt |
| Wirbellose | 152–241 | rund 140 Arten (Schwämme bis Spinnentiere) | Porträt |
| Pflanzen | 242–305 | rund 105 Arten (Bäume, Gräser, Blumen nach Blütenfarbe, Farne/Moose/Algen) | Porträt |
| Klappen | PDF 320–327 | beschriftete Zeichnungen: Aufbau einer Pflanze, Blütenstände, Blattformen, Vogel, Insekt, Schnecke; Gruppenübersicht | direkt nutzbar |

**Aufbau der Porträts:** linke Seite Fotos mit Nummern (1, 2, 3, auch 1a/1b), rechte Seite Text. Je Art: deutscher Name mit Gewässertyp in Klammern (**S** = stehend, **F** = fließend, **M** = Meeresküste), lateinischer Name, zwei bis drei Kurzmerkmale („›“), dann MERKMALE, VORKOMMEN, LEBENSWEISE, WISSENSWERTES.

**Seitenversatz:** gedruckte Seite + 1 = PDF-Seite (geprüft: S. 5 = PDF 6, S. 14 = PDF 15, S. 318 = PDF 319). Fotoseite = ungerade gedruckte Seite, Textseite = die gerade Seite danach. Klappen: PDF 320–327. In Etappe 1 an fünf Stellen gegenprüfen, dann `versatz: 1`.

**Stolperstellen im PDF:** Kopfzeile heißt auf einigen Seiten fälschlich „Kolumne“ (S. 66, 78 u. a.) – Gruppe aus dem Seitenbereich ableiten, nicht aus der Kopfzeile. Tippfehler nicht übernehmen („Berg-Sandglöckchena“, „100-prozentigenigen“, „Äschenrergion“). Doppelnamen („Bisam, Bisamratte“, „Wels, Waller“, „Dorsch, Kabeljau“) → erster Name als Titel, zweiter als Alias in den Schlagworten. Der Breitblättrige Rohrkolben hat kein eigenes Porträt (nur im Text S. 15 erwähnt).

---

## Bilder und Rechte – so wird es gebaut

Das Buch ist ein Verlagswerk ohne freie Lizenz, die Fotos gehören einzelnen Fotografen und einer Bildagentur (Bildnachweis S. 306–307), das E-Book trägt Moritz’ Transaktions-ID. Es gilt deshalb die Regel aus `FACHBUCH_VORGEHEN.md` („Werke ohne freie Lizenz: kein PDF ins Repo, keine Bilder daraus ausschneiden“). **Es kommt kein Foto und keine Buchseite als Datei ins Repo.**

Damit die Bilder trotzdem überall in der App erscheinen, rendert die App sie **aus dem lokal hinterlegten Buch** (IndexedDB, wie bisher bei „Buch hinterlegen“):

- Im Repo liegt nur eine Koordinatenliste: `daten/buchbilder/tpw.json` – je Bild eine ID `tpw/<S>-<Nr>` (z. B. `tpw/57-2`, bei geteilten Nummern `tpw/57-1a`), PDF-Seite, Ausschnitt (Rechteck in PDF-Punkten), Art, Fotograf laut Bildnachweis.
- Die App schneidet das Bild im Browser mit pdf.js aus der hinterlegten Datei, legt es als WebP in IndexedDB ab und verwendet es dann wie jedes andere Bild: Steckbrief, Galerie, Arbeitsblatt (Steckbrief, Bild und Wort, Memory), PDF- und Word-Export.
- Wer das Buch nicht hinterlegt hat (fremde Besucher, geteilte Links), sieht statt des Fotos ein freies Ersatzbild, sofern eines da ist (Etappe 11), sonst einen ruhigen Platzhalter in Kartenfarbe mit dem Gruppensymbol. Kein Erklärtext, nur ein kleines Buch-Symbol mit Hover-Hinweis „Buch hinterlegen“.

Folge für Moritz: einmal pro Gerät (PC, Tablet, Handy) das Buch-PDF hinterlegen – danach ist alles bebildert, auch offline.

Texte: Fakten und Zahlen aus dem Buch, **immer in eigenen, kurzen Formulierungen**. Kein Porträttext wird abgeschrieben oder Satz für Satz umgestellt. Die Originalformulierung liest man über den S.-Link im hinterlegten Buch.

---

## Zielstruktur im Sachunterricht (Bereich `natur`)

Ein Übersichtsthema, darunter eigene Themen – nie eine lange Scrollseite. Alle Themen verlinken sich gegenseitig über `[Text](#/thema/sachunterricht/<id>)`.

| Thema (`id`) | Status | Buchteile | Kl. |
|---|---|---|---|
| Lebensraum Gewässer (`gewaesser`) | überarbeiten: wird Übersicht und Einstieg | tpw 5–11 (Auswahl), 12, 24 + gwf wie bisher | 3–4 |
| Teich, Weiher, See (`teich-see`) | **neu** | tpw 12–23 | 3–4 |
| Bach und Fluss (`bach-fluss`) | **neu** | tpw 24–33 | 3–4 |
| Meer und Küste (`meer-kueste`) | ergänzen | tpw 34–45, 52–53 + Küstenarten | 3–4 |
| Unterwegs am Wasser (`gewaesser-erkunden`) | **neu** | tpw 46–53 | 1–4 |
| Säugetiere am Wasser (`saeugetiere-am-wasser`) | **neu** | tpw 56–63 | 3–4 |
| Wasservögel (`wasservoegel`) | **neu**, mit `voegel` verlinken | tpw 64–119 | 2–4 |
| Frösche, Kröten, Molche (`amphibien`) | **neu** | tpw 120–129 | 2–4 |
| Fische (`fische`) | **neu** (Fisch-Steckbriefe aus `gewaesser` ziehen hierher um) | tpw 130–151 | 3–4 |
| Kleintiere im Wasser (`kleintiere-im-wasser`) | **neu** | tpw 152–241, nur S/F-Arten | 3–4 |
| Strand und Watt: Funde und Tiere (`strand-watt`) | **neu** | tpw 152–209 (M-Arten), 298–305 (Tange), 52–53 | 3–4 |
| Pflanzen am und im Wasser (`wasserpflanzen`) | **neu** | tpw 242–305 (S/F-Arten), 15–16 | 2–4 |
| Wasser (`wasser`) | nur Belege und zwei Ergänzungen | tpw 5–9 | 1–4 |

Bestehende Themen `voegel`, `insekten-bienen`, `nahrungskette`, `tiere-winter`, `schwimmen-sinken`: nur Querverweise setzen, wo es passt (z. B. Überwintern der Fische S. 14 → `tiere-winter`; Nahrungsnetz im See S. 14–15 → `nahrungskette`).

Lehrplan: je Thema die passenden Punkte aus `daten/lehrplaene.json` (Hessen, Thüringen 2015, Sachsen-Anhalt) und die Perspektivrahmen-IDs eintragen; Ausgangspunkt sind die IDs, die heute bei `gewaesser` und `meer-kueste` stehen. Klassenstufen nur so setzen, wie der Lehrplan sie hergibt.

---

## Steckbriefe: Kernarten statt Masse

Nicht alle 415 Arten bekommen einen Steckbrief. **Kernarten** sind Arten, die Kinder in Hessen, Thüringen und Sachsen-Anhalt (bzw. auf Klassenfahrt an der Küste) wirklich sehen können, die im Lehrplan oder in gängigen Schulbüchern vorkommen oder die schon im Portal stehen. Alle übrigen Arten stehen in der **Artenliste** des Themas (siehe unten).

Vorschlag Kernarten – beim Lesen der Kapitel prüfen, Namen exakt wie im Buch:

- **Säugetiere am Wasser (9):** Biber, Bisam, Nutria, Wanderratte, Schermaus, Wasserspitzmaus, Wasserfledermaus, Fischotter, Iltis. → `meer-kueste`: Seehund, Kegelrobbe, Schweinswal.
- **Wasservögel (33):** Höckerschwan, Graugans, Kanadagans, Nilgans, Stockente, Reiherente, Tafelente, Gänsesäger, Haubentaucher, Zwergtaucher, Kormoran, Graureiher, Silberreiher, Rohrdommel, Weißstorch, Schwarzstorch, Kranich, Seeadler, Fischadler, Rohrweihe, Blässhuhn, Teichhuhn, Kiebitz, Flussregenpfeifer, Lachmöwe, Flussseeschwalbe, Eisvogel, Wasseramsel, Uferschwalbe, Teichrohrsänger, Bachstelze, Gebirgsstelze, Rohrammer. → `meer-kueste` (17): Brandgans, Eiderente, Ringelgans, Weißwangengans, Löffler, Austernfischer, Säbelschnäbler, Sandregenpfeifer, Knutt, Alpenstrandläufer, Rotschenkel, Brachvogel, Silbermöwe, Sturmmöwe, Küstenseeschwalbe, Basstölpel, Trottellumme.
- **Amphibien und Ringelnatter (alle 15):** Ringelnatter, Feuersalamander, Bergmolch, Kammmolch, Teichmolch, Gelbbauchunke, Wechselkröte, Kreuzkröte, Knoblauchkröte, Erdkröte, Grasfrosch, Moorfrosch, Kleiner Wasserfrosch, Teichfrosch, Laubfrosch.
- **Fische (24 + 10):** Lachs, Bachforelle, Regenbogenforelle, Äsche, Aal, Hecht, Barbe, Karpfen, Karausche, Schleie, Brachse, Döbel, Rotauge, Rotfeder, Moderlieschen, Elritze, Gründling, Bitterling, Groppe, Dreistachliger Stichling, Wels, Kaulbarsch, Flussbarsch, Zander. → `meer-kueste`: Hering, Dorsch, Makrele, Scholle, Flunder, Seezunge, Steinbutt, Hornhecht, Kleingefleckter Katzenhai, Seeskorpion.
- **Kleintiere im Wasser (ca. 40):** Süßwasserpolyp, Schlammröhrenwurm, Medizinischer Blutegel, Hundeegel, Spitzschlammschnecke, Posthornschnecke, Flussnapfschnecke, Gemeine Teichmuschel, Malermuschel, Flussperlmuschel, Dreikantmuschel, Wasserfloh, Wasserassel, Flussflohkrebs, Edelkrebs, Kamberkrebs, Steinkrebs, Gemeine Eintagsfliege, Blauflügel-Prachtlibelle, Gebänderte Prachtlibelle, Frühe Adonislibelle, Hufeisen-Azurjungfer, Blaugrüne Mosaikjungfer, Große Königslibelle, Großer Blaupfeil, Vierfleck, Plattbauch, Steinfliege (Uferfliege), Gemeiner Teichläufer, Großer Bachläufer, Wasserskorpion, Stabwanze, Rückenschwimmer, Große Ruderwanze, Gelbrandkäfer, Großer Kolbenwasserkäfer, Stechmücke, Zuckmücken, Kriebelmücken, Köcherfliege, Wasserspinne, Gerandete Jagdspinne.
- **Strand und Watt (ca. 30):** Ohrenqualle, Gelbe Haarqualle, Kompassqualle, Pferdeaktinie, Wattwurm, Bäumchenröhrenwurm, Raue und Flache Strandschnecke, Wellhornschnecke, Glatte Wattschnecke, Pantoffelschnecke, Miesmuschel, Pazifische Auster, Essbare Herzmuschel, Sandklaffmuschel, Baltische Plattmuschel, Gewöhnliche Seepocke, Strandfloh, Schlickkrebs, Nordseegarnele, Einsiedlerkrebs, Taschenkrebs, Gewöhnlicher Seestern, Strandseeigel, Gemeiner Tintenfisch, Blasentang, Sägetang, Knotentang, Zuckertang, Fingertang, Meersalat.
- **Pflanzen am und im Wasser (ca. 35):** Schwarz-Erle, Silber-Weide, Schwarz-Pappel, Schilfrohr, Rohr-Glanzgras, Steife Segge, Scheidiges Wollgras, Kleine Wasserlinse, Ästiger Igelkolben, Krauses Laichkraut, Raues Hornblatt, Kalmus, Tannenwedel, Gewöhnliches Pfeilkraut, Krebsschere, Echte Brunnenkresse, Bitteres Schaumkraut, Weiße Seerose, Gelbe Teichrose, Schwanenblume, Echtes Mädesüß, Fieberklee, Wasserschierling, Sumpf-Dotterblume, Sumpf-Schwertlilie, Blut-Weiderich, Drüsiges Springkraut, Echter Baldrian, Wasser-Minze, Wasser-Knöterich, Bachbungen-Ehrenpreis, Teich-Schachtelhalm, Torfmoos, Gewöhnliches Quellmoos, Armleuchteralge. → `meer-kueste` (16): Strandhafer, Strandroggen, Englisches Schlickgras, Europäischer Queller, Echtes Seegras, Strand-Aster, Strandflieder, Stranddistel, Strand-Grasnelke, Strand-Beifuß, Salzmiere, Meersenf, Sanddorn, Kartoffel-Rose, Dünen-Rose, Besenheide.

Zusammen rund 230 Steckbriefe.

**Form** (Block `:::steckbrief Name [[tpw S]]` wie bei den Fibeln), Felder einheitlich:

```
:::steckbrief Biber [[tpw 58]]
Art: Der
Latein: Castor fiber
bild: buch:tpw/57-1
gruppe: Säugetiere am Wasser
Gewässer: stehend, fließend
Größe: …            (aus MERKMALE, Zahl exakt)
Erkennen: …         (die „›“-Kurzmerkmale, in eigenen Worten, höchstens zwei)
Vorkommen: …
Nahrung: …          (nur wenn das Buch sie nennt)
Text: …             (ein bis zwei eigene Sätze: das, was Kinder staunen lässt)
:::
```

- `Gewässer:` aus den Buchstaben S/F/M, ausgeschrieben. Daraus entsteht der Filter und der Baustein „Wer lebt wo?“.
- Giftige oder gefährliche Arten (Wasserschierling, Gelbe Haarqualle, Kreuzkröte-Hautsekret …) bekommen das Feld `Achtung:` – nur mit Beleg aus dem Buch.
- Eingeschleppte Arten (Nutria, Bisam, Kanadagans, Nilgans, Kamberkrebs, Dreikantmuschel, Drüsiges Springkraut, Pazifische Auster …) bekommen `Herkunft:`, wenn das Buch sie nennt.
- **Doppelte Arten:** Gibt es schon einen Steckbrief aus der Gewässerfibel (Forelle, Lachs, Aal, Wels, Zander, Karpfen, Flussbarsch, Edelkrebs, Fischotter, Kormoran, Fischadler, Hering, Scholle, Makrele, Miesmuschel, Ohrenqualle, Schweinswal, Kegelrobbe, Nordseegarnele …), bleibt **ein** Steckbrief mit beiden Belegen `[[gwf 50–51]] [[tpw 132]]`. Zeichnung der Fibel bleibt erstes Bild, das Buchfoto wird zweites. Weichen Zahlen ab (Länge, Alter), beide mit Quelle nennen und in `GRETLER_OFFEN.md` eintragen – keine Kinderaufgabe zu diesem Wert.

**Artenliste:** Am Ende jedes Themas ein Block `:::artenliste tpw` – zugeklappt, mit Suche, zweispaltig: Name, Gewässer-Kürzel als kleine Marken, „S.“-Link ins Buch. Enthält **alle** Arten der Gruppe aus dem Buch (auch die ohne Steckbrief; Kernarten springen zum Steckbrief). Datenbasis: `daten/buchbilder/tpw.json` bzw. eine daraus erzeugte `daten/arten/tpw.json` (Name, Latein, Gruppe, S/F/M, Seite) – per Skript aus dem PDF, nicht von Hand.

---

## Etappen

### Etappe 1 – Technik: Buch lokal, Bilder aus dem Buch
- [ ] `daten/literatur.json`: Eintrag `tpw` (Titel, Autor, Verlag, Jahr 2023, ISBN, `fach: sachunterricht`, `seiten: 327`, `versatz: 1`, **kein** `pdf`). Versatz an fünf Stellen prüfen. Die Datei ist RC4-verschlüsselt mit leerem Nutzerpasswort (Drucken und Kopieren erlaubt) – prüfen, dass der S.-Link und pdf.js sie öffnen.
- [ ] `tools/fachbuch/buchbilder.py <kürzel> <pdf>`: liest mit PyMuPDF (`pip install pymupdf`) je Fotoseite die Bildrechtecke und die Nummern-Etiketten (1, 2, 1a …), ordnet jedes Bild der Art auf der Textseite gegenüber zu (Nummer ↔ Nummer; bei „3a+b“ im Text beide Bilder) und schreibt `daten/buchbilder/tpw.json` und `daten/arten/tpw.json`. Fotograf aus dem Bildnachweis S. 306–307 zuordnen („Alle übrigen Fotos vom Autor“). Kontaktbogen zur Kontrolle nach `/tmp` – **nicht** ins Repo. Erwartung: rund 570 Bilder, rund 415 Arten; Abweichungen klären. Auch die Fotos der Einführungskapitel (S. 5–53) mit Bildunterschrift als Titel aufnehmen; Bilder mit erkennbaren Personen auslassen.
- [ ] pdf.js ins Repo (`js/vendor/pdfjs/`, feste Version, kein CDN – die App läuft offline), nur bei Bedarf nachladen.
- [ ] `js/app.js`: IndexedDB auf Version 2 mit zweitem Speicher `buchbild` (der Speicher `pdf` und hinterlegte Dateien müssen erhalten bleiben – Test). Funktion `buchBild(id)` → Blob-URL: aus dem Speicher, sonst aus dem PDF rendern (Maßstab so, dass die Originalauflösung von 150 ppi erreicht wird), zuschneiden, als WebP ablegen. Nach „Buch hinterlegen“ alle Bilder im Hintergrund vorbereiten; Fortschritt dezent im Knopf.
- [ ] `tools/build.py`: `bild: buch:tpw/57-1` in Steckbriefen und `![Titel](buch:tpw/57-1)` im Abschnitt „Bilder“ → `<img data-buchbild="…">` mit Platzhalter; `bilder.json`/Galerie bekommt die Einträge mit `quelle: tpw` und Fotograf. Ersatzbild-Feld `frei:` vorsehen (Etappe 11).
- [ ] Arbeitsblatt: Steckbrief-Baustein, „Bild und Wort“, Memory und der PDF-/Word-Export bekommen Buchbilder als Daten-URL. Ohne hinterlegtes Buch erscheinen Bildsätze aus `tpw` in der Auswahl gar nicht (keine leeren Karten auf dem Blatt).
- [ ] Originalseiten als Pop-up aus dem lokalen Buch: `[[seite tpw 24]]` öffnet die Seite in voller Qualität mit „PDF speichern“ und „Drucken“ wie beim Materialband, nur dass die Seite im Browser aus der hinterlegten Datei kommt. Ohne Buch: der Verweis ist ein normaler S.-Link.
- [ ] Tests (`tools/test/`): mit und ohne hinterlegtes Buch, DB-Upgrade ohne Datenverlust, Handy 390 px, dunkler Modus, eingeklappte Seitenleiste. Vor dem Commit `git status` prüfen: keine Bilddatei aus dem Buch, kein PDF im Repo.

### Etappe 2 – Übersicht `gewaesser` und Thema `wasser`
- [ ] `gewaesser` wird Einstieg: Was ist ein Gewässer, stehend/fließend/Übergang (S. 10), Unterschied Speicher ↔ Transport, kurze Wegweiser-Karten zu allen Unterthemen (Raster, keine Liste). Ausführliche Abschnitte (Zonen, Quelle bis Mündung, Wanderfische, Fischerei) wandern mit ihren gwf-Belegen in `teich-see`, `bach-fluss`, `fische`; nichts geht verloren (Diff-Abgleich).
- [ ] Widerspruch klären und in `GRETLER_OFFEN.md` notieren: gwf „Bach wird zum Fluss ab 150 cm Tiefe und 5 m Breite“ ↔ tpw S. 26 „Übergang fließend, meist bei 5 m Breite angesetzt“. Die Kinderaufgabe dazu („Ab wann wird ein Bach zum Fluss?“) entfällt oder wird auf „etwa 5 m breit“ entschärft.
- [ ] Jede bisherige „ohne Beleg“-Stelle gegen das Buch prüfen (z. B. Steinfliegenlarven als Zeiger für sauberes Wasser, Wasserpflanzen geben Sauerstoff ab) – belegen, korrigieren oder markiert lassen.
- [ ] `wasser`: nur belegen und ergänzen – Wasserverteilung auf der Erde (S. 5), Dichteanomalie und Überleben unter dem Eis (S. 8), kaltes Wasser trägt mehr Sauerstoff (S. 8–9), Oberflächenspannung als Lebensraum (S. 7). Chemie (Dipol, Wasserstoffbrücken, pH-Skala) höchstens ein Satz in der Sachinfo. Prüfen: „Eis schwimmt, weil es leichter ist“ – sauber formulieren (geringere Dichte, größte Dichte bei 4 °C).

### Etappe 3 – `teich-see` und `bach-fluss`
- [ ] `teich-see` (S. 12–23): Tümpel, Weiher (natürlich) und Teich (angelegt, ablassbar), See; Uferzone/Freiwasser/Tiefenzone (Fachwörter Litoral, Pelagial, Profundal nur einmal in Klammern); der See im Jahreslauf (Sommerstagnation, Herbst- und Frühjahrszirkulation, Winter unter Eis) als vier Schritte; Lebensgemeinschaften (Plankton, Oberfläche, Boden); **Pflanzenzonen** vom Erlenbruch bis zu den Unterwasserpflanzen (S. 15–16); Tümpel als Laichgewässer; Baggersee, Stausee, Moorgewässer kurz. Seentypen nach Leitfisch (S. 19–21) nur als knappe Tabelle in der Sachinfo. Überdüngung (S. 10) hier.
- [ ] `bach-fluss` (S. 24–33): Quelle, Ober-/Mittel-/Unterlauf, Mündung; fünf Fischregionen als Tabelle nach S. 25 (eigene Tabelle, Werte exakt), mit dem Hinweis des Buches, dass die Grenzen in der Natur fließend sind; Prallhang/Gleithang, Kolk; **Anpassungen an die Strömung** (Haftscheiben, flacher Körper, Köcher mit Steinchen, unter Steinen leben) – sehr gut für Kinder; verbaute Flüsse, Staustufen, Fischtreppen, Wanderfische; Hochwasser und Trockenheit; Quellen und Trinkwasserschutz (Verweis auf `wasser`).
- [ ] Eigene Schaubilder als SVG neu zeichnen (nicht aus dem Buch nachzeichnen, sondern nach den Fakten selbst gestalten, im Portal-Stil): „Pflanzenzonen am Ufer“, „Der See im Jahreslauf“, „Von der Quelle zur Mündung“. Die Buchzeichnungen (S. 13, 15, 24) zusätzlich als `[[seite tpw …]]`-Pop-up.
- [ ] Je Thema alle Abschnitte laut `FACHBUCH_VORGEHEN.md` Schritt 2; „Für Kinder“ in einfachen Sätzen, Versuche nur mit Beleg oder `[[ohne Beleg]]`.

### Etappe 4 – `gewaesser-erkunden`
- [ ] Aus S. 46–53: Packliste (als Checkliste), Verhaltensregeln, Tiere schonend beobachten und zurücksetzen, Tümpeln mit Kescher/Sieb/Becherlupe/weißer Schale, Beobachten mit Fernglas, Notizbuch und Zeichnen, Watt und Spurensuche am Strand (Verweis `strand-watt`). Fototechnik (Objektive, Stativ) weglassen.
- [ ] Sicherheit und Recht sind Pflicht, das Buch deckt sie nur teilweise: Aufsicht, Ufer, Hygiene; Schutz von Amphibien und Laich (keine Entnahme). Alles, was nicht im Buch steht, mit `[[ohne Beleg]]` markieren und in die Offen-Liste – Moritz prüft das mit den Vorgaben seines Bundeslands.
- [ ] Bestimmen: Klappen-Zeichnungen (Vogel, Insekt, Schnecke, Aufbau einer Pflanze, Blütenstände, Blattformen) als Original-Pop-ups; Gruppenübersicht „Lebewesen am Wasser“ (PDF 324–327) als Pop-up und als Vorbild für eine eigene Wegweiser-Kachelreihe zu den Tiergruppen-Themen.

### Etappe 5 – `amphibien` und `saeugetiere-am-wasser`
- [ ] `amphibien` (S. 120–129): Frosch/Kröte/Unke/Molch/Salamander unterscheiden, Entwicklung vom Laich zum Frosch (aus `gewaesser` hierher, dort Verweis), Laichschnüre ↔ Laichballen nur mit Beleg, Krötenwanderung, Ringelnatter als ungiftige Wasserschlange. 15 Steckbriefe.
- [ ] `saeugetiere-am-wasser` (S. 56–63): Biber als Baumeister (Burg, Damm, Kelle – nur was im Buch steht), Fischotter, eingeschleppte Arten Bisam und Nutria im Vergleich zum Biber (Vergleichstabelle: Größe, Schwanz, Herkunft), Wasserspitzmaus, Wasserfledermaus. 9 Steckbriefe.

### Etappe 6 – `wasservoegel`
- [ ] S. 64–119. Gliederung in Gruppen wie im Buch, als Reiter/Unterpunkte statt langer Seite: Schwäne und Gänse · Enten und Säger · Taucher und Kormoran · Reiher, Störche, Kranich · Greifvögel · Rallen · Watvögel · Möwen und Seeschwalben · Singvögel am Wasser.
- [ ] Sachinfo quer zu den Arten, nur aus den Porträts belegt: Gründeln ↔ Tauchen, Schwimmhäute, Schnabelformen und Nahrung, Zugvögel und Wintergäste, Brüten im Schilf. 33 Steckbriefe; Küstenvögel in `meer-kueste`.
- [ ] `voegel` bekommt eine Verweis-Karte; Bürzeldrüse/Gefieder (gwf) bleibt belegt, wo es steht.

### Etappe 7 – `fische`
- [ ] S. 130–151 plus S. 9, 14, 19–21, 24–26. Körperbau und Atmung nur so weit das Buch trägt (Kiemen S. 9; Flossen-Beschriftung nur, wenn im Buch – sonst `[[ohne Beleg]]`); Sauerstoffbedarf Forelle ↔ Karpfen (S. 9, exakte Werte in die Sachinfo, für Kinder: „Forellen brauchen kaltes, sauerstoffreiches Wasser“); Fische im Winter (S. 14); Friedfisch ↔ Raubfisch; Wanderfische; Leitfische der Regionen (Verweis `bach-fluss`).
- [ ] Fisch-Steckbriefe aus `gewaesser` hierher verschieben und mit `tpw` zusammenführen (Doppel-Regel oben). 24 Steckbriefe, Meeresfische in `meer-kueste`.

### Etappe 8 – `kleintiere-im-wasser` und `strand-watt`
- [ ] `kleintiere-im-wasser` (S. 152–241, S/F): Unterpunkte Libellen · Wasserwanzen und Wasserkäfer · Larven im Bach (Eintags-, Stein-, Köcherfliegen, Mücken) · Schnecken und Muscheln · Krebse · Würmer und Egel · Spinnen. Sachinfo: Larve ↔ erwachsenes Tier, Atmen unter Wasser (Luftvorrat, Atemrohr, Kiemen), Leben an der Wasseroberfläche (S. 15), Anpassung an Strömung (Verweis). „Wasserläufer ist ein Insekt, keine Spinne“ jetzt mit Beleg.
- [ ] Zeigertiere/Gewässergüte: Das Buch hat **kein** Saprobien-Kapitel. Nur aufnehmen, was bei einzelnen Arten ausdrücklich steht (z. B. „nur in sauberem Wasser“). Kein eigenes Güteklassen-Schema erfinden; die bestehende ★★★-Aufgabe dazu bleibt `[[ohne Beleg]]` und kommt in die Offen-Liste (dafür bräuchte es eine zweite Quelle).
- [ ] `strand-watt` (M-Arten S. 152–209, Tange S. 298–305, S. 40–43, 52–53): Spülsaum und Strandfunde (Muschelschalen, Schneckenhäuser, Schulp, Seeigelschalen, Moostierchen „wie Algen“), Leben im Wattboden (Wattwurm, Herzmuschel, Schlickkrebs), Quallen (welche brennen), Krebse, Tange. Ca. 30 Steckbriefe.

### Etappe 9 – `wasserpflanzen` und Ergänzung `meer-kueste`
- [ ] `wasserpflanzen` (S. 242–305, S/F; S. 15–16): gegliedert **nach Zone**, nicht nach Blütenfarbe: Ufergehölze · Röhricht und Seggen · Schwimmblattpflanzen · Unterwasserpflanzen · Bachpflanzen · Moor. Die Blütenfarben-Ordnung des Buches als Filter-Chips im Steckbriefbereich (grün-unscheinbar, weiß, gelb, rot, blau-violett). Anpassungen (Schwimmblätter, Luftgewebe) nur mit Beleg. Giftpflanzen deutlich (`Achtung:`). Klappen-Zeichnung „Aufbau einer Pflanze“ als Pop-up.
- [ ] `meer-kueste` ergänzen (S. 34–45): Nordsee ↔ Ostsee (Salzgehalt, Gezeiten), Felsküste/Helgoland, vom Strand zur Düne (Dünenabfolge), Salzwiese; Küstenpflanzen (16), Küstenvögel (17), Meeresfische (10), Robben und Schweinswal als Steckbriefe mit Doppel-Regel. Bestehende gwf-Aussagen bleiben, werden zusätzlich belegt oder bei Abweichung notiert.

### Etappe 10 – Arbeitsblatt-Bausteine (wenige, die wirklich etwas hergeben)
Ordnung: Fach SU → Thema, laut `ORDNUNG_BAUSTEINE.md`. Alle mit Auswahl, Anzahl, Mischen, Lösung, eigenen Inhalten, „Erstes als Beispiel ausfüllen“, Lesehilfe und Übersetzungen (`tools/sprachen_pruefen.py`).

- [ ] **Steckbrief** und **Bild und Wort / Memory**: entstehen automatisch aus den Steckbrief-Gruppen (Gruppen ab vier Bildern). Gruppen so schneiden, dass ein Satz auf ein Blatt passt und für Kinder Sinn ergibt (z. B. „Tiere am Teich“, „Vögel am See“, „Libellen und Wasserinsekten“, „Fische im Bach“, „Strandfunde“, „Pflanzen am Ufer“) – lieber acht gute Sätze als dreißig.
- [ ] **Wer lebt wo?** (neu, datengetrieben aus `Gewässer:`): Tiere/Pflanzen den Lebensräumen Teich/See · Bach/Fluss · Meer zuordnen; Formate Ankreuztabelle, Verbinden, in Felder einsortieren (Bild oder Wort). Arten mit mehreren Lebensräumen sind wählbar, standardmäßig nur eindeutige.
- [ ] **Pflanzenzonen am Ufer** (neu): eigenes SVG aus Etappe 3 beschriften (Wortspeicher an/aus), Pflanzen den Zonen zuordnen.
- [ ] **Von der Quelle zur Mündung** (neu): Bildfolge ordnen, Merkmale (kalt/warm, schnell/langsam, klar/trüb) und Leitfisch zuordnen; Stufe 1 Ober-/Mittel-/Unterlauf, Stufe 2 Fischregionen.
- [ ] **Vom Laich zum Frosch**: prüfen, ob es schon einen Ordnen-Baustein gibt; sonst ergänzen (Bilder: eigenes SVG).
- [ ] Keine Bausteine zu: Zirkulation im See, pH/Sauerstoffwerten, Seentypen, Fischerträgen (Lehrerwissen).
- [ ] Vorschläge je Themenseite in `js/blatt/vorschlaege.js`; jeden Modus mit und ohne Lösung rendern (`baustein_pruefen.py`), Screenshots an Moritz.

### Etappe 11 – Freie Ersatzbilder für Besucher ohne Buch (nach Rückfrage)
- [ ] Für die Kernarten je ein frei lizenziertes Foto (Wikimedia Commons: CC0, CC BY, CC BY-SA) als WebP nach `bilder/sachunterricht/<thema>/`, mit Urheber und Lizenz in `bilder.json` und klein unter dem Bild. Diese erscheinen, wenn kein Buch hinterlegt ist, und in geteilten Links. Nur nach Moritz’ Okay und in Paketen je Thema; Artbestimmung jedes Fotos prüfen (Commons-Kategorie + Merkmale aus dem Buch).

### Etappe 12 – Abschluss
- [ ] `python3 tools/build.py`, alle neuen IDs in `REIHE`; Suche, Galerie, Merkliste, Lehrplan-/Perspektivrahmen-Verknüpfungen prüfen; alte Anker auf verschobene Abschnitte leiten weiter.
- [ ] Jede Themenseite fotografieren: Desktop, eingeklappte Seitenleiste, Handy, dunkel, mit und ohne Buch. Auffälliges selbst beheben, dann Screenshots an Moritz.
- [ ] `plan/GRETLER_OFFEN.md` an Moritz: alle „ohne Beleg“-Stellen, Widersprüche gwf ↔ tpw, Fehler im Buch, weggelassene Teile.
- [ ] Vollständigkeit: Tabelle „Buchteil → Thema“ abhaken; Zahl der Arten in den Artenlisten = Zahl im Register des Buches (S. 308–317); jede Kernart hat Bild, Beleg und Gewässertyp.
- [ ] `FACHBUCH_VORGEHEN.md` um den Abschnitt „Verlagswerke mit Fotos: Bilder aus dem hinterlegten Buch“ ergänzen (Syntax `buch:<kürzel>/<S>-<Nr>`, `[[seite …]]`, `buchbilder.py`).

---

## Worauf bei der Prüfung besonders achten

1. **Nichts aus dem Buch im Repo:** kein Foto, keine Seite, kein PDF, keine Kontaktbögen; auch nicht in `daten/volltext` (dort nur die eigenen Thementexte).
2. **Zuordnung Bild ↔ Art:** Ein falsches Foto am Steckbrief ist der schlimmste Fehler. Stichprobe von mindestens 60 Bildern gegen die Buchseite, alle „a/b“-Fälle und alle Seiten mit vier oder mehr Fotos einzeln.
3. **Eigene Worte:** Stichprobe von 30 Steckbriefen gegen den Buchtext – keine übernommenen Sätze, Zahlen exakt.
4. **Niveau:** Sachinfo darf Fachwissen enthalten, „Für Kinder“, Aufgaben und Bausteine nicht (keine Wörter wie Pelagial, Rheotaxis, Eutrophierung).
5. **Regionalität:** Alpen-, Bodensee- und Neusiedler-See-Beispiele des Buches nicht als Normalfall für Hessen, Thüringen, Sachsen-Anhalt darstellen.
6. **DB-Upgrade:** bereits hinterlegte Bücher und Hefte bleiben nach dem Update erhalten.
7. **Kein überfülltes Thema:** Steckbriefe zugeklappt im Raster, Gruppen als Unterpunkte, Artenliste zugeklappt.

---

## Offene Entscheidung für Moritz

**Fotos:** Der Plan veröffentlicht keine Buchfotos, sondern zeigt sie aus dem lokal hinterlegten Buch (siehe „Bilder und Rechte“). Für fremde Besucher gibt es freie Ersatzbilder (Etappe 11). Soll Etappe 11 gleich mitlaufen oder erst später?
