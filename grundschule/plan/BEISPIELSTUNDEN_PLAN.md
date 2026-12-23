# Beispielstunden

Zu jedem Thema gibt es mindestens vier fertig geplante Stunden (45 oder 90 Minuten), für jede Klasse 1 bis 4 mindestens eine. Sie lassen sich ansehen und mit einem Klick in die Stundenplanung übernehmen.

## Wo sie zu finden sind
- Themenseite, Reiter „Unterricht“, erster Abschnitt „Beispielstunden“
- Stundenplanung, Knopf „Beispielstunden“: alle Stunden mit Suche und Filtern nach Fach, Klasse und Dauer (`#/gestalten/planung/beispiele`)
- Stundenplanung, freier Platz im Stundenplan → „Beispielstunde“: die gewählte Stunde landet genau auf diesem Platz
- leere Stunde, sobald ein Thema gewählt ist: Hinweis mit „Übernehmen“
- Suche der App

Übernehmen legt immer eine eigene Kopie an. Die Arbeitsblätter liegen danach unter „Meine Blätter“ in einem Ordner mit dem Namen der Stunde.

## Dateien
- `daten/beispielstunden/<fach>/<id>.json` je Thema die erste Stunde, `<id>-2.json`, `<id>-3.json` … die weiteren, `daten/beispielstunden.json` das Verzeichnis (erzeugt)
- `js/planung-beispiele.js`, `css/planung-beispiele.css` Übersicht, Ansicht, Übernehmen
- `tools/beispielstunden/werkzeug.js` Mappen, Prüfung, Verzeichnis (Aufruf steht oben in der Datei, vorher Server starten)

## Zweite Stunde je Thema (`<id>-2.json`)
Alle Regeln unten gelten auch hier. Dazu kommt:
- `thema` bleibt `<fach>/<id>` ohne „-2“, geprüft wird mit `werkzeug.js pruefen <fach>/<id>-2`.
- **Anderer Kern:** ein anderer Teilbereich, eine andere Leitfrage oder die nächste Stufe (anwenden, übertragen, begründen, gestalten). Nie dieselbe Aufgabe mit anderen Zahlen.
- **Anderer Weg:** anderer Einstieg, andere Arbeitsform, anderes Produkt. Die Sachanalyse stützt sich auf andere Aussagen der Mappe, höchstens zwei gleiche.
- **Arbeitsblätter sind freiwillig.** Ohne Blatt bleibt `blaetter` eine leere Liste. Dann steht alles, was eine Vertretung braucht, wörtlich in der Planung: Karten- und Satztexte, Aufgaben, Zahlen, Spielregeln, Rollen, Tafelbild. Karten, die die Kinder in die Hand bekommen, beschreibt `material` vollständig (Anzahl, Aufschrift).
- Die Differenzierung kommt aus der Sache: verschiedene Zugänge, Rollen, Materialstufen, Hilfen. Ohne Blatt steht unter `material`, was Basis und Erweitert in der Hand haben.
- Eigene kurze Texte (Geschichte, Meldung, Brief) stehen vollständig in den Notizen unter „Text zum Vorlesen“ oder „Karten“.
- Was die Kinder am Ende behalten, wird gesichert: Heft, Plakat, Tafelbild oder gebautes Ergebnis mit einem Satz dazu.

## Dritte bis fünfte Stunde: jede Klasse ist abgedeckt (`<id>-3.json` bis `<id>-5.json`)
Die Regeln der zweiten Stunde gelten auch hier, verglichen wird mit allen Stunden des Themas.
- **Die Klasse bestimmt den Kern.** Gefragt ist, was ein Kind genau dieser Klasse an diesem Thema lernen soll und kann, nicht dieselbe Stunde leichter oder schwerer.
  - Klasse 1: liest und schreibt noch kaum (Mitte des Schuljahres: einzelne Wörter). Bilder, Handeln, Sprechen, Lieder, Bewegung, kurze Phasen von höchstens 12 Minuten, Aufträge mündlich und mit Zeichen, Zahlen bis 10 oder 20.
  - Klasse 2: liest kurze Sätze, schreibt einfache Sätze mit Satzanfang, Zahlen bis 100, arbeitet zu zweit nach klaren Schritten.
  - Klasse 3: liest kurze Texte, plant Schritte in der Gruppe, begründet, Zahlen bis 1000, erste Tabellen und Diagramme.
  - Klasse 4: arbeitet selbstständig, recherchiert, vergleicht, urteilt, überträgt, Zahlen bis zur Million.
- **Liegt die Klasse außerhalb des Themas** (`klassen` in der Themendatei), wird das Thema nicht verbogen:
  - darunter: die Vorstufe, auf der das Thema später aufbaut (gerecht verteilen vor der schriftlichen Division), mit Inhalten und Lehrplanzielen dieser Klasse. Nichts vorwegnehmen, was erst später dran ist, auch keine Fachbegriffe.
  - darüber: Vertiefung, Anwendung oder Überblick auf dem Niveau dieser Klasse (Muster im Zwanzigerfeld beweisen, Lernspiele für Jüngere bauen), nie Babykram.
  - `grobMeta.quelle` darf dann jeder Lehrplanknoten desselben Faches sein, der zur Klasse passt.
- `quellenThemen: ["fach/id"]` erlaubt in der Sachanalyse auch Quellenmarken dieses Nachbarthemas, höchstens zwei Themen. Mindestens die Hälfte der Stichpunkte stammt aus dem eigenen Thema.

## Ablauf für eine Stunde
1. Mappe des Themas lesen (`werkzeug.js mappen <Ordner> <thema>`): Sachinfo mit Quellenmarken, Vorstellungen, Ideen, Lehrplan, Vorschläge der App. Musterstunde: `daten/beispielstunden/sachunterricht/luft.json`.
2. Datei schreiben, dann `werkzeug.js pruefen <thema> --bilder <Ordner>`. Alle Fehler beheben, Hinweise ernst nehmen.
3. Jedes Arbeitsblatt und jede Lösung als Bild ansehen: fachlich richtig, lösbar, passend zur Klasse, nichts abgeschnitten, Seite gut gefüllt.
4. `werkzeug.js index`.

## Aufbau der Datei
Alle Felder wie in der Musterstunde. `plan.ziele` erzeugt das Prüfwerkzeug aus `zieleMeta[].teile`.

- `titel` höchstens 70 Zeichen, macht neugierig und nennt den Inhalt. `kurz` ein Satz, höchstens 170 Zeichen. `klasse` eine Klasse als Text. `funktion`: Einführung, Erarbeitung, Übung oder Wiederholung.
- `dauer`: 90 für Versuche, Werken, Garten, Schreiben längerer Texte und Stationen, sonst 45. Bei 90 Minuten eine Bewegungspause, außer die Kinder arbeiten ohnehin praktisch.
- `plan.grobziel`: Kompetenz aus dem Lehrplan, passend zur Klasse (Schuleingangsphase = 1/2, Klassenstufe 4 = 3/4), sprachlich als Stichpunkt mit Verb am Ende. `grobMeta.quelle` = `{id, t}`, `id` ist die Kennung aus der Mappe (möglichst ein `th26-…`-Knoten), `t` der genaue Wortlaut des Lehrplans.
  - Deutsch: zusätzlich `grobziel2`, `grobMeta2`; beide `grobMeta` mit `kb` aus verschiedenen Lernbereichen (Sprechen, Zuhören, Schreiben, Lesen, Sich mit Texten und anderen Medien auseinandersetzen, Sprache und Sprachgebrauch untersuchen). Beide Lernbereiche kommen in Teilzielen vor.
  - Mathe: `amk` mit genau zwei allgemeinen Kompetenzen (Mathematisch argumentieren, Mathematisch kommunizieren, Probleme mathematisch lösen, Mathematisch modellieren, Mathematisch darstellen, Mit mathematischen Objekten und Werkzeugen arbeiten), `grobMeta.leitidee`.
- `kinderziel`: ein Satz in Kindersprache.
- `zieleMeta` (3 bis 6, bei 90 Minuten mindestens 4), je Teilziel:
  - `teile`: `subj` (Mathe und Sachunterricht „Der Schüler“, sonst „Die Schülerinnen und Schüler“), `bed` Bedingung (womit, wodurch), `mass` Qualität (wie gut), `inhalt`, `op` beobachtbarer Operator im Infinitiv, bei Bedarf `nach` (Nebensatz „warum …“, „dass …“) und `indem`. Den entstehenden Satz laut lesen: Er muss grammatisch einwandfrei sein.
  - nicht verwenden: erkennen, verstehen, schulen, erfassen, glauben, verinnerlichen, Vorstellungen entwickeln, kennenlernen.
  - `th` (sach, methode, selbst, sozial; mindestens einmal sach), `ab` (I, II, III; nicht überall gleich), `diff` `{an:true, basis, erw}`: basis und erw sind konkrete Fassungen dieses Ziels, die zum Material passen.
  - Mathe `pk` [Name der allgemeinen Kompetenz], Deutsch `kb`, Werken `daw` (erkunden, planen, ausfuehren, praesentieren, erkundenT, konstruieren, praesentierenT). `quelle` nur, wenn das Ziel wirklich so im Lehrplan steht.
- `phasen`: Einstieg bis Reflexion, Minuten ergeben genau `dauer`, letzte Phase „Reflexion“ mit 6 bis 10 Minuten (etwa 8). Phasennamen, die zum Fach passen, z. B. Deutsch Lesen: Aktivierungs- und Hinführungsphase, Verstehensphase, Anschlussphase; Mathe: Einstieg, Bearbeitungsphase, Präsentationsphase, Ergebnissicherung.
  - `lehrer` und `kinder`: konkret, was gesagt, gezeigt, gefragt und getan wird, mit wörtlichen Impulsen und erwarteten Antworten. Zeilenumbruch `\n` je Schritt. Kein Satzanfang mit „Die Lehrkraft“ oder „Die Kinder“, weil das in der Spalte steht. Gleiche Reihenfolge in beiden Spalten.
  - `soz` (kl, ea, pa, ga), `ort` (Sitzkreis, Halbkreis, Kinositz, am Platz, Tischgruppen, an Stationen, draußen), `methoden` aus der Liste der App (siehe unten).
  - `medien`: `{typ:"blatt",ref:"b1"}`, `{typ:"werkz",ref,name}` (timer, laut, arbeit, ablauf, ziehen, gruppen), `{typ:"thema",ref:"fach/id?abschnitt=versuche",name}` für fertiges Material der App, `{typ:"frei",name}` für Gegenstände. Kein Verweis auf Zeitschriften.
  - `kommentar`: warum diese Entscheidung für das Lernen sinnvoll ist (Verdichtung, erwartete Schwierigkeit, Entlastung). Deutsch zusätzlich `kommentarAp`: pädagogisch (Beziehung, Motivation, Rhythmus, Beteiligung).
  - `tz`: Nummern der Teilziele, jedes kommt vor. `auftrag` in jeder Arbeitsphase, genau 7 Angaben in der Reihenfolge: Zeit, Wie, Mit wem, Welche Hilfe, Fertig wenn, Ergebniskontrolle, Was.
- `material` (Zeilen), `notizen` mit den Überschriften „Didaktischer Schwerpunkt“, „Differenzierung“, „Wenn die Zeit knapp wird“ und Zeilen, die mit „– “ beginnen. Bei Versuchen, Werkzeug, Lebensmitteln und Garten zusätzlich „Sicherheit“.
- `sachanalyse`: 2 bis 4 Überschriften, 8 bis 16 Stichpunkte mit „– “. Jeder Stichpunkt steht so in der Sachinfo (oder in den Vorstellungen, Ideen, Versuchen) der Mappe und endet mit genau der Marke, die dort zu dieser Aussage gehört: `[[kennung Seiten]]`, ohne Punkt danach. Nichts ergänzen, was dort nicht steht, nichts mit einer fremden Marke belegen, Aussagen ohne Marke weglassen. In eigenen knappen Worten, sachlich genau. Was für diese Stunde zentral ist, zuerst.
- Tatsachen und Behauptungen „Kinder denken oft …“ nur mit Quelle aus der Mappe. Eigene Planung (was in dieser Stunde geschieht und warum) braucht keine Quelle. Keine erfundenen Quellen, Zahlen oder Studien.
- `lernvoraussetzungen`: allgemein, keine Klasse, keine Kindernamen. `lv.vw` mindestens 2 Voraussetzungen mit `tz` und `kb` (sach, methode, selbst), `lv.vst` erwartete Vorstellungen (`b`: [Kennung, Seiten] nur, wenn die Mappe sie so belegt), `lv.kons` mindestens 2 mit `art` „diff“, dazu sprache, material, methode, orga.

## Arbeitsblätter
- 1 bis 3 Blätter (in der zweiten Stunde auch keines), jedes auf höchstens 2 Seiten, besser einer. Sie passen genau zu den Phasen und Teilzielen und werden in den Tätigkeiten benannt.
- Differenzierung sichtbar im Material: Aufgaben mit `niveau` 1 bis 3 (Sterne), wo der Baustein das kann, oder zwei Blätter (Basis, Erweitert).
- Passende Fachbausteine statt Fließtext, zuerst die Vorschläge der Mappe ansehen. Felder und Werte stehen in `bausteine.md`. Inhalte immer selbst eintragen, nie die Voreinstellung stehen lassen.
- `s` mindestens `titel`. Klasse 1/2: `groesse` 15 bis 16. Klasse 3/4: `groesse` 13 bis 14 und `lin` „3“ oder „4“; in Mathe zum Rechnen „k5“ oder „k7“. Keine Texte, die Kinder der Klasse nicht lesen können.
- Lösungen: Bausteine erzeugen sie selbst, bei `aufgabe` gehört eine `loesung` dazu.
- Wissensinhalte auf Blättern (Lückentexte, Richtig oder falsch) stammen ebenfalls aus der Mappe.
- Nicht verwenden: geheimschrift, buchstabensalat, umrisse, suchsel, scheinwirklich, eigen und die in `bausteine.md` gesperrten `modus`-Werte.

## Sprache
Einfaches, klares Deutsch, ganze Sätze, keine Gedankenstriche im Satz, keine Pfeile, keine Floskeln. Deutsche Anführungszeichen „ “. Kinder statt SuS (außer in Zielen).

## Methoden der App (genau so schreiben)
Lehrervortrag, Erzählen, Vorlesen, Vormachen, Präsentation, Unterrichtsgespräch, Kreisgespräch, Erzählkreis, Stummer Impuls, Brainstorming, Blitzlicht, Mathekonferenz, Aufgaben bearbeiten, Versuch, Beobachten, Erkunden, Recherche, Textarbeit, Schreiben, Lernspiel, Rollenspiel, Think-Pair-Share, Lerntempoduett, Partnerinterview, Kugellager, Placemat, Gruppenpuzzle, Galeriegang, Stationenlernen, Lernwerkstatt, Wochenplan, Freiarbeit, Tafelbild entwickeln, Hefteintrag, Selbstkontrolle, Partnerkontrolle, Daumenprobe, Zielscheibe, Smileys, Exit-Ticket, Bewegungspause

## Vorbereitung, Karten und Gruppen (Felder seit der dritten Runde)
Was früher in Notizen und Material stand, hat eigene Felder. Sie füllen sich beim Übernehmen im Planungstool und lassen sich dort ändern und drucken.
- `plan.vorher`: `[{ "t": "12 Eiswürfelblöcke mit Spielfigur einfrieren", "tage": 1 }]`. Alles, was vor der Stunde erledigt sein muss: besorgen, vorher ausprobieren, Eltern oder Gäste anfragen, Karten schneiden. `tage` = so viele Tage vorher (0 am selben Tag, 1 Vortag, 28 vier Wochen). Ein Eintrag, eine Handlung. Die Wochenansicht erinnert daran.
- `plan.karten`: `[{ "id": "k1", "name": "Tierkarten", "art": "karten", "gr": "mittel", "stufe": "", "saetze": 6, "liste": [{ "v": "Igel", "r": "frisst Käfer", "bild": "bilder/…" }] }]`. Druckfertig mit Schneidelinien, die Rückseite nur, wenn sie gebraucht wird.
  - `gr`: `streifen` (Satzstreifen, 8 je Seite, bis 60 Zeichen), `klein` (21 je Seite, bis 60), `mittel` (8 je Seite, bis 220), `gross` (2 je Seite, bis 320, für Tafel und Sitzkreis).
  - `stufe`: leer, `basis` oder `erw`. `saetze`: wie oft der ganze Satz gebraucht wird (je Paar 12, je Gruppe 6). Höchstens 60 Karten in der Liste, nur verschiedene; Mehrfaches über `saetze`.
  - `bild`: nur ein vorhandenes App-Bild (`daten/bilder.json`, davor `bilder/`) oder ein Bildzeichen: `zeichen:schauen, hoeren, sprechen, leise, lesen, schreiben, malen, schneiden, kleben, bauen, allein, zuzweit, gruppe, kreis, tauschen, warten, holen, aufraeumen, waschen, ja, nein, fuehlen, klopfen, klatschen, bewegen, essen, messen, lupe, fragen, gut, schlecht, sonne, wasser, wind, stein, pflanze, haus, pfeil`. Klasse 1: Auftragskarten mit Bildzeichen. Außerdem: `punkte:7` (Punktbild in Fünfergruppen, 1 bis 100), `malen` (leeres Feld zum Malen oder Einkleben eines Fotos) und eine eigene kleine Zeichnung `data:image/svg+xml;utf8,…` (höchstens 6000 Zeichen, einfache Umrisse, nur wenn kein App-Bild passt).
  - `n` an einer Karte: so oft liegt sie im Satz (`{ "v": "A", "n": 2 }`), sonst einmal.
  - `pruefen … --bilder` gibt auch die Druckseiten der Karten aus (`…-karten-k1.png`). Ansehen: Passt der Text, ist das Bild erkennbar?
  - `"art": "text"` mit `text` statt `liste`: Vorlesetext, Reim, Rollenspieltext, Tafelbild, Lösungen für die Lehrkraft. Wörtlich, Zeilen mit `\n`.
  - Jeder Eintrag liegt in der Phase, in der er gebraucht wird, als Material: `{ "typ": "karten", "ref": "k1", "name": "Tierkarten" }`.
- `phase.teile`: `[{ "n": "Basis", "t": "…" }, { "n": "Erweitert", "t": "…" }]`, 2 bis 6 Einträge, wenn in einer Phase nicht alle dasselbe tun: Basis und Erweitert, Stationen, halbe Klassen, Rollen. `t` sagt in ein bis zwei Sätzen, wer was mit welchem Material tut, bei Stationen auch den Wechsel. In mindestens einer Phase steht die Differenzierung so. `lehrer` und `kinder` beschreiben dann nur noch das Gemeinsame.
- `notizen` bleibt für das Didaktische: Schwerpunkt, Begründung, Differenzierung in zwei bis vier Zeilen, Plan B, was mit frühen Kindern passiert. Kartentexte, Vorlesetexte, Tafelbild, Lösungen und Vorbereitung stehen dort nicht mehr. `material` nennt nur, was außer Blättern und Karten gebraucht wird, mit Menge.
- Neue Orte und Methoden: `im Schulhaus`; „Philosophisches Gespräch“, „Lerngang“, „Interview“, „Standbild“, „Singen und Musizieren“, „Vier Ecken“, „Gruppentausch“.
