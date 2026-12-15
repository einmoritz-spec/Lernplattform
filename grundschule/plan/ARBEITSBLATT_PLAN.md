# Arbeitsblatt-Editor (Grundschule)

Ziel: Arbeitsblätter wie mit Worksheet Crafter gestalten und sauber als PDF und Word ausgeben.

## Aufbau
- Dokument aus Bausteinen; jeder Baustein rendert sich selbst als SVG (mm) – Bildschirm, Druck und PDF nutzen dasselbe Bild.
- Layout: Bausteine untereinander, Breite ganz/¾/⅔/½/⅓/¼ (nebeneinander), Arbeitsanweisung mit Nummer, Symbolen und Sternen, automatischer Seitenumbruch an Bruchstellen, Bilder auch frei platzierbar.
- Oberfläche wie Word: eigene Titelzeile (Logo, Blattname mit Blätter-Auswahl, Rückgängig, Lösungen, Teilen, Drucken, Schließen) statt der Portal-Kopfzeile; darunter Reiter Datei · Start · Einfügen · Seite · Differenzierung · Ansicht mit Menüband. Beim Auswählen erscheint ein farbiger Kontext-Reiter für den Baustein (Arbeitsanweisung, Schwierigkeit, Einstellungen, Neu würfeln, Breite, Anordnen); was nicht ins Band passt, klappt rechts als „Weitere Optionen“ auf. „Datei“ öffnet eine Vollansicht mit Meine Blätter, Neu (Vorlagen mit Vorschau), Informationen, Laden/Sichern/Teilen, Exportieren und Drucken. Links bleibt die Bibliothek (Kategorien einklappbar, Suche); Rückgängig, Tastenkürzel (Strg+←/→ wechselt die Reiter), Ziehen. Tablet und Handy: Editor nutzt dort die echte Gerätebreite; Bausteine über den runden +-Knopf als Schublade von links, „Weitere Optionen“ als Schublade von rechts, auf dem Handy klappt das Menüband beim Antippen eines Reiters über dem Blatt auf; Blatt scrollt mit dem Finger, Antippen wählt aus, Umsortieren über die Pfeile. Direkt bearbeiten wie in Word: jedes Wort und jede Zahl auf dem Blatt anklicken und an Ort und Stelle ändern (Änderungen je Textelement in b.tx, gelten nur solange der Originaltext passt); Zahlen in Mustern (Entdeckerpäckchen usw.), zusammenhängenden Formaten (Zahlenmauer, Rechendreieck …) und Rätselinhalte sind gesperrt und blinken beim Anklicken rot mit Begründung; in gemischten Rechenpäckchen rechnet sich die Lösung nach einer Änderung neu. Rechtsklick öffnet ein Menü mit Fett, Kursiv, Unterstrichen, Markieren, Farben, Zurücksetzen und Baustein-Aktionen; dieselbe Formatierung steht unter Start → Format, Schriftart und Größe gelten bei gewähltem Baustein nur für diesen.
- Speicher: IndexedDB, mehrere Blätter, JSON sichern/laden, Teilen-Link (nur Blatt und Werkzeuge sichtbar).
- Export: PDF (Vektor, Grundschrift/Andika eingebettet), Word (bearbeitbarer Text, Tabellen; Grafiken als Bilder), Druck; jeweils Blatt, mit Lösungsblatt oder nur Lösungen.

## Etappen
1. [x] Dokumentmodell, Editor, Seitenumbruch, Speichern, Rückgängig, Übernahme der alten Aufgabenliste
2. [x] PDF- und Word-Export
3. [x] Mathe: Rechenpäckchen (40 Arten + eigene), schriftlich rechnen, Zahlenmauer, Rechendreieck, Zahlenhaus, Zahlenstrahl, Hundertertafel, Stellenwerttafel, Uhr, Geld, Zwanzigerfeld, Spiegeln, Rechentabelle
4. [x] Deutsch/Rätsel: Lückentext, Silben, Buchstabensalat, Sätze ordnen, Abc, Anlautbilder (Grundschrift-Bilderschrift), Suchsel, Kreuzworträtsel, Richtig/Falsch, Ankreuzen, Verbinden
5. [x] Vorlagen, Lösungsblatt, Teilen

## Prinzipien guter Aufgaben (Dez. 2026)
Bei allen Mathe-Bausteinen einstellbar statt nur Zufall (Grundlage: Wittmann & Müller, PIKAS, SINUS):
- Rechenpäckchen: Entdecker/schöne Päckchen mit Mustern je Rechenart (Summand wächst, gegensinnig, Konstanz von Summe/Differenz/Quotient, Tausch-, Umkehr-, Nachbar-, Analogieaufgaben, Kernaufgaben), Störung finden, Fortsetzen, Erfinden; Zahlenraum bis 1 Mio.
- Zahlenmauer: Grundstein verändern, Deckstein vorgegeben, Grundsteine umordnen; gemischte Vorgaben immer schrittweise lösbar
- Rechendreieck: Innenzahl verändern; Rechenquadrat mit Ohren (PIKAS): ausrechnen, ergänzen, Ohren gegeben, prüfen, operativ verändern, erfinden, 3 Zahlen je Spalte, Zeilensummen-Ohr
- Zahlenhaus geordnet, Hundertertafel Reihe anmalen/Muster, Rechentabelle geordnet, Schriftlich mit Umkehrzahlen, Zahlenstrahl in gleichen Abständen, Uhr als Zeitfolge
- Forscherfrage mit Schreibzeilen optional bei allen Mathe-Bausteinen (standardmäßig aus)

## Substanzielle Formate und Lesespur (Dez. 2026)
- [x] Zahlenketten (PIKAS, Fünferkette Standard, Zielzahl 2a+3b): rechnen, Lücken, Startzahlen finden, erste/zweite Startzahl wächst, gleiche Startzahlen, Zielzahl treffen (alle Lösungen auf dem Lösungsblatt)
- [x] Zahlengitter (3×3, Startzahl oben links, Pluszahlen rechts/unten): rechnen, Lücken, Startzahl/Pluszahlen wachsen, Pluszahlen tauschen, Zielzahl treffen mit Startzahl 0
- [x] Mal-Plus-Haus (Keller a b c, Wohnung a·b und b·c, Dach b·(a+c)): rechnen, Lücken, operative Veränderungen, Dachzahl treffen
- [x] Lesespur: nummerierte Abschnitte, falsche Antworten führen in Sackgassen zurück zur letzten richtigen Stelle, Lesespur-Code; drei eigene Geschichten (Kl. 1/2, 2/3, 3/4) und eigene Texte

## Weitere Bausteine (Recherche Dez. 2026, Reihenfolge)
→ Fortsetzung und ausführliche Liste je Fach: **BAUSTEINE_PLAN.md** (Sachunterricht, Mathe, Deutsch, Rätsel, Gestaltung, Schreiben, Schulgarten, Werken)
1. Schaubild beschriften (Bild aus der Galerie, Beschriftungspunkte ziehen)
2. [x] Zauberdreieck (3 oder 4 Kreise je Seite, Zahlenreihe wählbar), Zauberquadrat (ergänzen, alle Zahlen wachsen, prüfen), Rechenschlange (vorwärts, rückwärts, Rechenschritte finden), Ziffernkarten, Zahlenrätsel „Wer bin ich?“; bei „Zielzahl treffen“ stehen die Lösungen im Lösungsblatt direkt in den Figuren
3. [x] Geometrie und Größen: Würfelnetze (Faltprüfung, alle 11 Netze möglich; Netz oder nicht, Gegenüber finden, Spielwürfel-Augen), Ansichten von Würfelgebäuden (vorne/rechts/oben), Wege im Gitter (Pfeilwege, Weg beschreiben, Koordinaten), Geobrett (nachspannen, Fläche in Kästchen, erfinden), Größen umwandeln (Längen, Gewichte, Zeit, Hohlmaße, Geld; einfach, zwei Einheiten, Komma – nie bei Zeit –, Brüche, Vergleichen)
4. [x] Deutsch: Wortarten (markieren, sortieren), Zeitformen (Verbtabelle, Sätze umformen; 44 Verben mit geprüften Formen), wörtliche Rede (Zeichen einsetzen, Begleitsatz umstellen), Wortfeld (Wortigel), Reime, Lesetraining (Silbenteppich, Lesepyramide), Geschichte ordnen, Dosendiktat. Fragen zum Text und Elfchen/Akrostichon gab es schon (Lesetext, Schreibplan). Offen: Satzglieder/Umstellprobe, Bildergeschichte (braucht Bilder)
   - Mal-Plus-Haus zusätzlich: rechte Kellerzahl wächst, Mittelzahl verdoppelt, gleiche Mittelzahl, Mittel- und Dachzahl gegeben, Dachzahl ist Zehnerzahl, Schrittweite wählbar
   - Rechenquadrat mit Ohren zusätzlich (PIKAS): gegensinnig verändern, Spalten/Zeilen tauschen, beide Ohren gleich, aufeinanderfolgende Zahlen legen, Summe aller Innenzahlen gegeben
5. Sachunterricht: Kreislauf ergänzen, Zeitleiste, Beobachtungstagebuch, Venn-Vergleich, Bestimmungsschlüssel, Beetplan/Saatkalender
6. Escape Room (eigener Plan, noch nicht begonnen)

## Differenzierung, Klassenstufe, Blätter-Übersicht (Dez. 2026)
- [x] Lesehilfe je Blatt: Silbenbögen, Silben farbig (blau/rot), Silbenpunkte, Vokale („Silbenkönige“) als Punkt, rot oder rot mit blauen Mitlauten; Silbenhilfe ab 1/2/3 Silben; wahlweise auch für Arbeitsanweisungen; je Baustein abschaltbar; „Fassung mit Lesehilfe als neues Blatt“ für einzelne Kinder
  - Fachlich: Brügelmann (2025) – farbige Silben helfen nur manchen Kindern, andere stört der Farbwechsel; daher gezielt für einzelne Kinder, in der Übergangsphase zum flüssigen Lesen, vor allem bei Wörtern ab drei Silben. Silbenbögen/Trennzeichen sind in der Förderung seit Langem üblich.
  - Technik: Sprechsilben über deutsche Trennmuster (Liang/Hypher) plus Regel „Vokal am Wortanfang“ (O-ma, A-bend); Wort bleibt ein Textstück (Grundschrift-Formen bleiben), Farben als tspan, bei Einzelbuchstaben-Farben ohne Ligaturen; in Word als Bild
- [x] Klassenstufe je Blatt: Lineatur 1–4 und Schriftgröße, neue Bausteine mit Zahlenraum der Klasse (1: bis 20, 2: bis 100, 3: bis 1 000, 4: bis 1 Mio.) und passenden Einstellungen; auf alle Bausteine anwendbar
- [x] Alle Blätter: Übersicht mit Vorschau der ersten Seite, Suche, Filter Klasse/Fach, Sortierung, Ordner als Gruppen, Duplizieren/Löschen; jetzt unter Datei → Meine Blätter, zuletzt geöffnete Blätter über den Pfeil am Blattnamen

- [x] Fassungen leicht/mittel/knifflig: Differenzierung → Fassungen, je Stufe ein eigenes Blatt im selben Ordner (Bausteine mit Stufen passen sich an)
- [x] Mehrfachauswahl: Umschalt/Strg+Klick auf Wörter/Zahlen/Bausteine, Strg+A, Knopf „Mehrere markieren“ (Tablet); Formatierung wirkt auf alles Markierte
- [x] Spalten: Baustein an den linken/rechten Rand eines anderen ziehen → gleich breit nebeneinander (max. 4), herausziehen → wieder ganze Breite
- [x] Meine Bausteine (Rechtsklick → speichern, Bibliothek oben) und Meine Vorlagen (Datei → Als Vorlage speichern, Datei → Neu)
- [x] Geteilte Links: Knopf „Bearbeiten“ öffnet die eigene Kopie im Editor
- [x] Word: Rechentabelle, Hundertertafel, Richtig/falsch, Wörter sortieren, Größen als echte Tabellen; direkt formatierte Wörter bleiben Text
- [x] Neue Bausteine: Satzglieder (trennen, Umstellprobe, bestimmen), Bildergeschichte (Bilder, ordnen, Stichwörter, malen), Bruchteile (nur ½, ¼, ¾ – Lehrplan Sachsen-Anhalt 2026: Brüche nur als ¼, ½, ¾ bei Größen)

## Baustein-Designer (Dez. 2026)
- [x] Eigene Aufgabenformate gestalten (Karte mit Teilen, Inhaltsliste, Lösung automatisch), Start über „Designer“ in der Bausteinliste und im Browser – Entwurf: BAUSTEINDESIGNER_PLAN.md; Etappe 3 (Verbinden, Startvorlagen, Übernehmen, Datei) fertig, Etappe 4 (Tablet/Handy) offen

## Ideen für später
- Rechtschreibprüfung beim direkten Bearbeiten
