# Arbeitsblatt-Editor (Grundschule)

Ziel: Arbeitsblätter wie mit Worksheet Crafter gestalten und sauber als PDF und Word ausgeben.

## Aufbau
- Dokument aus Bausteinen; jeder Baustein rendert sich selbst als SVG (mm) – Bildschirm, Druck und PDF nutzen dasselbe Bild.
- Layout: Bausteine untereinander, Breite ganz/¾/⅔/½/⅓/¼ (nebeneinander), Arbeitsanweisung mit Nummer, Symbolen und Sternen, automatischer Seitenumbruch an Bruchstellen, Bilder auch frei platzierbar.
- Oberfläche: links Bibliothek (Kategorien einklappbar, Suche), Mitte A4-Seiten, rechts Eigenschaften; Blätter als Reiter in der Unterleiste; Rückgängig, Tastenkürzel, Ziehen.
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

## Ideen für später
- Text direkt auf dem Blatt bearbeiten
- Differenzierte Fassungen (★/★★/★★★) aus einem Blatt erzeugen
- Weitere Bausteine: Wortarten sortieren, Rechengeschichten, Bruchstreifen, Würfelbauten, Tabellen/Diagramme
- Eigene Bausteine/Vorlagen speichern
