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

## Offen / später
- Freies Verschieben von Textfeldern per Touch (bisher nur Umsortieren).
- Breite zurücksetzen per Doppeltipp auf die Ecke (bisher nur Doppelklick).
