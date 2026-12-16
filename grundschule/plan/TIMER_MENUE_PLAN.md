# Timer: Rechtsklick-Menü, Formen, eigene Farbe, „Danach“, Rand-Timer

Freigegeben am 16. Dez. 2026 nach Mockups (Rechtsklick-Menü, Eckig, Balken, Danach-Bild).

## Was der Nutzer sieht
- Rechtsklick auf das Zifferblatt (oder auf die kleine Uhr oben links) öffnet ein Menü an der Mausposition; auf Touch-Geräten langes Drücken (550 ms).
- Menü: **Form** (Rund · Eckig · Balken), **Farbe** (fünf Töne + eigene Farbe über Farbwähler), **Danach** (kein Bild oder ein Arbeitsform-Bild), Schalter **Am Rand der Tafel ablaufen**.
- Dieselben Zeilen stehen auch im Zahnrad-Menü (dort zusätzlich Gong, Ziffern, Warnfarben).
- Pro Klasse gespeichert (`einst("timer")`): `form`, `farbe` (Schlüssel oder `#rrggbb`), `ziffern`, `rand`, Gong, Warnfarben. **Nicht** gespeichert: die Bilder Währenddessen/Danach (`KL.T.bilder`, nur im Speicher) – sie gehören zur jeweiligen Aktivität und werden beim Neustart nach Ablauf (Neu, neue Dauer, Zurücksetzen) geleert.

## Formen
- **Rund:** wie bisher.
- **Eckig:** Zifferblatt als Squircle (abgerundetes Quadrat, Exponent 4,2), Fläche läuft im Kreis ab (Kreisausschnitt, auf das Squircle zugeschnitten), Striche/Zahlen entlang der Squircle-Kontur; Ziehen zum Einstellen wie beim runden.
- **Balken:** breiter Balken mit runden Enden; Restzeit liegt links und schrumpft nach links, Skala 0 … Maximum von links nach rechts; Ziehen waagerecht.
- Gelb/Rot-Warnung gilt für alle Formen.

## Bilder: Währenddessen und Danach (Nachtrag 16. Dez. 2026)
- **Währenddessen** (wie sich die Kinder verhalten, solange die Zeit läuft): Mitte von Rund/Eckig, beim Balken darüber.
- **Danach** („am Ziel“): bei Rund/Eckig an der 0 oben (statt der Zahl), beim Balken unten an der Leiste an der 0; gestrichelter Ring in der Timerfarbe.
- **Zeit um:** das Danach-Bild groß als Karte (Stil der Arbeitsform-Karten), daneben der kleine Timer mit 0:00 und „Zeit ist um!“.
- Menü: Umschalter „Währenddessen | Danach“ (mit Vorschaubild) über einer gemeinsamen Bildauswahl.

## Rand-Timer
- Dünne Linie ringsum am Bildschirmrand, beginnt oben in der Mitte, Restzeit im Uhrzeigersinn; sichtbar, solange ein Countdown angefangen ist und das Tafeltool offen ist, auch neben anderen Werkzeugen. Farbe/Warnzonen wie der Timer, keine Klicks abfangen.

## Kleine Uhr
- Torte übernimmt Farbe und Form (eckig = abgerundetes Quadrat, Balken = kleiner Balken).

## Dateien
- `js/klasse/timer.js` (Zeichnen, Menü, Rand), `js/klasse/kern.js` (Haken `KL.timerExtra` am Ende von `timerChip`), `css/klasse.css`.

## Prüfen
- Screenshots: jede Form ganz, im halben Feld, Viererraster, Handy; Menü; Rand-Timer neben Arbeitsform; dunkler Modus.
