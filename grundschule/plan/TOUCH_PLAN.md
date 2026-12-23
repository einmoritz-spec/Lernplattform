# Arbeitsblatt-Editor: Touch-Bedienung für Tablet und Handy (Dez. 2026)

Ziel: Mit dem Finger so gut arbeiten wie am PC mit der Maus. Leitidee: Man sieht immer den Baustein, an dem man gerade arbeitet.

## Umkehrbar
- Alles hängt an `tn()` (editor.js): `touchNeu` (localStorage `abTouchNeu`, Standard an) und Touch-Gerät oder schmaler Bildschirm.
- Schalter „Neue Touch-Bedienung“ im Menü am Blattnamen (Pfeil) und am Handy unter „Mehr“. Aus = genau die alte Bedienung.
- CSS ausschließlich unter `.tn` (Abschnitt „Touch-Bedienung“ am Ende von blatt.css).
- Jede Etappe ein eigener Commit.

## Handy (≤ 700 px)
- Kopf: eine Zeile mit Logo, Blattname, Rückgängig, Exportieren. Menüband-Leiste weg.
- Daumenleiste unten: Baustein · Blatt (Leiste als Feld von unten, mit Beschriftungen) · Lösung · Mehr (Wiederholen, alle neu würfeln, hell/dunkel, Blätter und Datei, Touch-Schalter, Schließen).
- Baustein antippen: Blatt zoomt so, dass der Baustein die Breite füllt, und scrollt ihn nach oben; Einstellungen als halbhohes Feld von unten (Griff antippen = ganz hoch, nach unten wischen = schließen), kein Abdunkeln. Erster Tipp wählt nur aus, zweiter bearbeitet Text.
- Schwebende Leiste am Baustein entfällt; „⋯“ im Fuß des Felds (Nach oben/unten, Speichern, Löschen usw.).
- Schließen/Abwählen stellt den vorigen Zoom wieder her.

## Tablet hoch (701–1100 px)
- Einstellungen öffnen beim Antippen von selbst rechts, ohne Abdunkeln; das Blatt rückt nach links und bleibt ganz sichtbar.

## Tablet quer (Touch, > 1100 px)
- Bausteinliste startet eingeklappt als Symbolspalte, klappt nach dem Einfügen wieder zu.
- Fingergroße Listenzeilen, Aufklapp-Pfeile und Schalter.

## Überall mit Touch
- Lang drücken (0,4 s) und ziehen: Baustein verschieben, auch aus der Bausteinliste aufs Blatt (Schublade geht dabei zu) und an den Rand eines anderen (Spalten).
- Lang drücken ohne Ziehen: Menü (Ersatz für Rechtsklick); das native Kontextmenü wird unterdrückt.
- Zwei Finger: Blatt zoomen (nur das Blatt, nicht die ganze Seite).
- „⋯“ in der schwebenden Baustein-Leiste öffnet das Menü.
- Tastatur: bearbeitete Stelle wird über die Tastatur gescrollt; am Handy weicht das Einstellungsfeld beim Tippen auf dem Blatt aus und geht beim Tippen in ein Feld ganz hoch.

## Prüfen
- `tools/test/touch_pruefen.py`: Handy, Tablet hoch, Tablet quer mit Touch-Emulation; Screenshots, Lang-Drücken, Ziehen, Zoom, Schalter aus.

## Tablet: Feinschliff (23. Dez. 2026)
CSS im Abschnitt „Tablet mit Finger und Stift“ am Ende von blatt.css, nur `pointer:coarse` und `.tn`.
- Tippflächen mindestens 40 px: Kopf, Leiste, Bausteinliste, Einstellungen, Fenster, Menü am Baustein, Baustein-Browser. Das Menü zeigt am Touch-Gerät keine Tastenkürzel.
- Leiste am Baustein: fingergroß, neben dem Blatt mittig im freien Streifen (`WZ_TN`), bleibt beim Scrollen im Bild (`wzHalten`).
- Griffe: schmal gezeichnet, Greiffläche reicht nach außen. Es zählt nur der Finger am Griff; eine abgebrochene Berührung gilt als Loslassen (`griffZeiger`).
- Doppeltipp auf Ecke oder Rand setzt die Breite zurück (`griffZurueck`, wie der Doppelklick).
- Textfelder und Bilder: lang drücken und ziehen verschiebt sie frei, wie am PC mit der Maus.
- Beim Ziehen am oberen oder unteren Rand scrollt das Blatt mit.
- Eingabestift (S Pen, Apple Pencil) bedient wie der Finger (`finger(e)`), weil auch er beim Wischen scrollt.
- Fenster aus der Leiste bleiben unter ihrem Knopf und scrollen, wenn sie zu hoch sind.
- Hochkant liegen Format und „Seite löschen“ oben im Blatt, weil daneben kein Platz ist.
- Prüfen: `node grundschule/tools/test/tablet_test.js` (Galaxy Tab und iPad, hoch und quer, echte Berührungen).

## Offen / später
- Prüfung auf echten Geräten und in Safari (hier läuft nur Chromium).
