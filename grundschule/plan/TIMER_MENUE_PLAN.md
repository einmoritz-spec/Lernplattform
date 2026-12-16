# Timer: Rechtsklick-Menü, Formen, eigene Farbe, „Danach“, Rand-Timer

Freigegeben am 16. Dez. 2026 nach Mockups (Rechtsklick-Menü, Eckig, Balken, Danach-Bild).

## Was der Nutzer sieht
- Rechtsklick auf das Zifferblatt (oder auf die kleine Uhr oben links) öffnet ein Menü an der Mausposition; auf Touch-Geräten langes Drücken (550 ms).
- Menü: **Form** (Rund · Eckig · Balken), **Farbe** (fünf Töne + eigene Farbe über Farbwähler), **Danach** (kein Bild oder ein Arbeitsform-Bild), Schalter **Am Rand der Tafel ablaufen**.
- Dieselben Zeilen stehen auch im Zahnrad-Menü (dort zusätzlich Gong, Ziffern, Warnfarben).
- Alles pro Klasse gespeichert (`einst("timer")`: `form`, `farbe` = Schlüssel oder `#rrggbb`, `danach`, `rand`).

## Formen
- **Rund:** wie bisher.
- **Eckig:** Zifferblatt als Squircle (abgerundetes Quadrat, Exponent 4,2), Fläche läuft im Kreis ab (Kreisausschnitt, auf das Squircle zugeschnitten), Striche/Zahlen entlang der Squircle-Kontur; Ziehen zum Einstellen wie beim runden.
- **Balken:** breiter Balken mit runden Enden; Restzeit liegt links und schrumpft nach links, Skala 0 … Maximum von links nach rechts; Ziehen waagerecht.
- Gelb/Rot-Warnung gilt für alle Formen.

## Danach
- Rund/Eckig: Bild in einem weißen Kreis in der Mitte; laufend ohne Zeiger, beim Einstellen Zeiger + Griff.
- Balken: Bild links neben dem Balken (dorthin läuft die Zeit).

## Rand-Timer
- Dünne Linie ringsum am Bildschirmrand, beginnt oben in der Mitte, Restzeit im Uhrzeigersinn; sichtbar, solange ein Countdown angefangen ist und das Tafeltool offen ist, auch neben anderen Werkzeugen. Farbe/Warnzonen wie der Timer, keine Klicks abfangen.

## Kleine Uhr
- Torte übernimmt Farbe und Form (eckig = abgerundetes Quadrat, Balken = kleiner Balken).

## Dateien
- `js/klasse/timer.js` (Zeichnen, Menü, Rand), `js/klasse/kern.js` (Haken `KL.timerExtra` am Ende von `timerChip`), `css/klasse.css`.

## Prüfen
- Screenshots: jede Form ganz, im halben Feld, Viererraster, Handy; Menü; Rand-Timer neben Arbeitsform; dunkler Modus.
