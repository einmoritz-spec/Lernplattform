# Baustein-Designer (Arbeitsblatt-Editor)

Stand: 15. Dez. 2026 – freigegeben; Etappe 1 bis 4 umgesetzt (Umsetzung: BAUSTEINDESIGNER_UMSETZUNG.md, BAUSTEINDESIGNER_ETAPPE3.md, BAUSTEINDESIGNER_ETAPPE4.md). „(Vorschlag)“ = von Claude festgelegt, noch nicht von Moritz bestätigt.

## Wozu
Neue Aufgabenformate selbst bauen, ohne dass sie programmiert werden müssen. Ein selbst gebauter Baustein soll sich auf dem Blatt genauso verhalten wie ein eingebauter.

## Ziele
- Eine Karte frei gestalten (wie im Worksheet Crafter) und mit „schlauen Teilen“ zur Aufgabe machen.
- Die Karte wiederholt sich je Eintrag einer Inhaltsliste – oder steht einmal.
- Alle Regeln für Bausteine gelten automatisch: Lösung, eigene Inhalte, Auswahl/Anzahl/Mischen, „Erstes als Beispiel“, sauberes Schmalziehen, Lesehilfe, Lineatur wählbar, Farben abschaltbar, Texte direkt auf dem Blatt bearbeitbar, PDF und Word.
- Start im Menü mit allen Bausteinen.

## Nicht-Ziele
- Eingebaute Bausteine (Zahlenmauer, Lückentext …) im Designer öffnen oder umbauen – sie sind programmiert und bleiben es.
- Rechenformate mit Zufallszahlen und Mustern (Entdeckerpäckchen usw.) – dafür gibt es die Mathe-Bausteine. Später denkbar (Etappe 5).
- Ein zweites, völlig freies Zeichenprogramm ohne Regeln.

## Was nicht passieren darf
- Ein selbst gebauter Baustein sieht beim Schmalziehen „komisch“ aus, hat keine Lösung oder ignoriert die Lesehilfe.
- Die Bausteinliste wird durch eigene Formate unübersichtlich.
- Der Designer braucht Erklärtexte, um bedienbar zu sein.

## Wege, die zur Wahl standen
- **A – Freie Fläche mit schlauen Teilen (gewählt):** frei gestalten, Regeln kommen aus den schlauen Teilen. Am aufwendigsten; sehr schmale Spalten können nur verkleinern, nicht neu anordnen.
- B – Zwei getrennte Modi (Raster-Baukasten und freie Fläche): einfacher, aber frei gebaute Bausteine hätten keine Lösung und kein Schmalziehen.
- C – Raster-Baukasten mit freier Deko-Ebene: robust, aber die Aufgabe selbst nicht frei anordenbar.

Moritz hat A gewählt (er wollte Baukasten und freie Fläche zusammen).

## So funktioniert er

### Aufbau des Bildschirms (Vollbild über dem Editor, wie der Baustein-Browser)
```
‹ Zurück   Name des Bausteins                    Rückgängig · Vorschau · Speichern
┌ Teile ──┐ ┌ Karte ────────────────────────┐ ┌ Eigenschaften ───────┐
│ Text    │ │                               │ │ (zum gewählten Teil) │
│ Bild    │ │   [Bild]    ______________    │ │ Inhalt: Spalte „Wort“│
│ Form    │ │                               │ │ Lineatur · Größe …   │
│ Linie   │ │   ☐ {Antwort}                 │ └──────────────────────┘
│─────────│ └───────────────────────────────┘
│ Antwort │ ┌ Inhalte ─────────────────────────────────────────────────┐
│ Lücke   │ │ Bild     Wort      Lösung                    + Spalte    │
│ Ankreuz │ │ 🖼       Spaten    Spaten                                 │
│ Auswahl │ │ 🖼       Harke     Harke                     + Zeile     │
│ Zeichnen│ └──────────────────────────────────────────────────────────┘
└─────────┘
```
- Teile links, Karte in der Mitte, Eigenschaften rechts, Inhaltsliste unten. Teile- und Eigenschaften-Leiste mit ‹ einklappbar.
- „Vorschau“ zeigt den Baustein so, wie er auf dem Blatt steht: mehrere Karten, in der Breite ziehbar, Umschalter Lösung an/aus, Lesehilfe an/aus.
- Hilfslinien und Einrasten an Kanten/Mitten anderer Teile; Pfeiltasten verschieben, Strg+C/X/V, Strg+Z/Y, Entf, Mehrfachauswahl, Ausrichten/Verteilen, Ebene vor/zurück.

### Die Karte
- Größe in mm einstellbar (ziehen an Rand/Ecke). Rahmen/Hintergrund wählbar (ohne, Rahmen, gestrichelt, Pastellton einer Farbfamilie – Farben beim Baustein abschaltbar).
- Modus „je Eintrag wiederholen“ (Standard) oder „einmal“.

### Freie Teile (nur Gestaltung)
Text, Bild (Galerie, Bildersätze, Hochladen; nie beschneiden – Bild passt sich ins Feld ein), Form (Rechteck, Kreis, Linie, Pfeil), Symbol.

### Schlaue Teile (machen die Aufgabe und liefern die Lösung)
| Teil | Kind tut | Lösung kommt aus |
|---|---|---|
| Antwortfeld | schreibt (Linie, Kasten, Kästchen, Lineatur wählbar; kurze Felder standardmäßig ohne volle Lineatur) | Spalte |
| Lücke im Text | füllt Lücke; im Text mit {…} markiert | dem markierten Wort |
| Ankreuzfeld | kreuzt an | Spalte richtig/falsch |
| Auswahl | kreist eines von mehreren ein | Spalte „richtig“ + Spalte(n) „falsch“ |
| Zeichenfeld | malt | – (Lösungsblatt zeigt optional ein Bild) |
| Verbinden (Etappe 3) | zieht Linien | Paare der Liste; rechte Seite gemischt, Bilder links, Text rechts |

### Inhaltsliste
- Spalten selbst anlegen: Text, Bild, Zahl, richtig/falsch. Jedes Teil zeigt entweder festen Inhalt oder eine Spalte.
- Zeilen eintippen, aus Tabelle einfügen (Strg+V aus Excel/Word) oder einen vorhandenen Bildersatz/eine Wörterliste übernehmen (Vorschlag).
- Jede Zeile kann eine Klassenstufe bekommen (optional).

### Auf dem Blatt
- Einstellungen entstehen von selbst: Einträge auswählen, Anzahl, Mischen, Karten pro Reihe, Erstes als Beispiel, Lineatur, Farben, Lösung.
- Die Inhaltsliste ist am eingefügten Baustein bearbeitbar (eigene Inhalte), ohne das Format zu ändern. Texte direkt auf dem Blatt anklickbar.
- Schmalziehen: erst Abstand zwischen Karten kleiner, dann eine Karte weniger pro Reihe, dann Karte als Ganzes kleiner (Schrift nie unter einer Mindestgröße – dann lieber eine Spalte). Karten brechen nie mitten durch über eine Seite.
- Lesehilfe wirkt auf alle Texte der Karte. Sprachen: wie bisher bei selbst geschriebenen Texten – die Aufgabenstellung bleibt deutsch, außer man wählt eine der vorhandenen übersetzten Standard-Aufgabenstellungen (Vorschlag).
- Word: Grafik als Bild, Wörter/Zahlen als Textfelder darüber (wie beschlossen).

### Wo die Formate stehen
- Start: Knopf „Baustein-Designer“ oben in der Bausteinliste neben dem Browser-Knopf und im Baustein-Browser (Vorschlag).
- Beim Speichern Fach und Bereich wählen; das Format steht dann dort in der Liste (kleiner Stift dahinter) und zusätzlich unter „Meine Bausteine“ (Vorschlag).
- Rechtsklick auf ein eigenes Format: „Im Designer bearbeiten“, Duplizieren, Ausblenden. Endgültig löschen nur im Baustein-Verzeichnis.
- Format ändern wirkt nicht auf schon eingefügte Bausteine; dort erscheint „Auf neue Fassung aktualisieren“ (Vorschlag).
- Als Datei sichern/laden; ein geteiltes Blatt funktioniert auch ohne das Format beim Empfänger.
- Neuer Baustein beginnt mit Auswahl: leer oder eine von wenigen Startvorlagen (Bild + Wort schreiben, Frage + Antwort, Richtig/Falsch, Wort einkreisen) (Vorschlag).

### Tablet und Handy
Tablet: ziehen mit dem Finger, Leisten als Schubladen. Handy: Teile antippen statt ziehen, Inhaltsliste und Vorschau gut bedienbar; feines Gestalten ist dort möglich, aber nicht der Hauptweg (Vorschlag, Etappe 4).

## Technik (für die Umsetzung)
- Ein neuer Bausteintyp `eigen` in `js/blatt/bausteine-designer.js`: zeichnet ein Format (Kartenmaß, Teile mit x/y/w/h in mm, Spalten) für `items`; nutzt `AB.raster`, `satz`, `lineatur`, Zonen für direktes Bearbeiten, `c.loes` für die Lösung. Skalierung als Faktor auf die ganze Karte.
- Oberfläche in `js/blatt/designer.js` + eigene CSS-Datei; wird erst beim Öffnen geladen (Leistung).
- Formate in `ABSpeicher` (Art `format`); der eingefügte Baustein trägt eine Kopie des Formats und seine `items`.
- Einbindung in `bibDaten()`, damit Liste, Browser, Suche, Favoriten und Verzeichnis dieselben Einträge zeigen.
- Vor jedem Push: `tools/sprachen_pruefen.py`, Screenshots (Desktop, Handy 390 px, eingeklappte Leisten, dunkler Modus), PDF- und Word-Export prüfen.

## Etappen
1. [x] Zeichner für Formate + Bausteintyp, per Hand geschriebenes Beispielformat, Lösung, Schmalziehen, PDF/Word.
2. [x] Designer-Oberfläche: Karte, freie Teile, Antwortfeld/Lücke/Ankreuzfeld/Auswahl/Zeichenfeld, Inhaltsliste, Vorschau, Speichern, Einstieg in Liste und Browser.
3. [x] Verbinden, Startvorlagen, Bildersätze/Wörterlisten übernehmen, Datei sichern/laden, „aktualisieren“.
4. [x] Tablet/Handy (Daumenleiste und Felder von unten am Handy, schmale Leisten am Tablet, große Griffe bei Touch).
5. Später, nur bei Bedarf: Zufallszahlen und Rechenregeln.

## Der Umsetzung überlassen
Genaue Bedienelemente, Symbolwahl, Mindestgrößen, Datenformat im Detail.
