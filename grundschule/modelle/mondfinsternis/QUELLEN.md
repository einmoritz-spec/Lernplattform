# Quellen „Warum wird der Mond rot?“

Abgerufen am 26.12.2026. Bilder von Sonne, Erde und Mond kommen aus `../erde-mond/bilder`, Nennung siehe `../erde-mond/QUELLEN.md`. Verlauf der Finsternis vom 31. Dezember 2028: `tools/modell_finsternis.py`.

| Aussage im Modell | Beleg |
|---|---|
| Blaues Licht wird in der Luft stärker gestreut, rötliches kommt durch; „als würden alle Sonnenauf- und -untergänge auf den Mond geworfen“ | NASA, science.nasa.gov/moon/eclipses |
| Brechung lenkt Licht zum Mond, kurzwelliges blaues Licht wird gestreut | DLR, Meldung vom 20.7.2018 |
| Streifendes Licht wird dicht am Boden um etwa 70 Bogenminuten abgelenkt; Brechung fast unabhängig von der Farbe (Unterschied etwa 1 Bogenminute); Mond in der Schattenmitte fast 500.000-mal dunkler | Mallama 2022, arXiv:2112.08966 |
| Brechzahl 1,000277; Rot und Blau unterscheiden sich um weniger als 0,02°; Wetter und Dunst ändern die Helligkeit um Größenklassen | Schneegans, Gilg, Ahlers, Zachmann, Gerndt 2025, Physically Based Real-Time Rendering of Eclipses, Computer Graphics Forum 44(2) |
| Bläulicher Rand des Kernschattens durch Ozon (Chappuis-Banden) | grapeot.github.io/turquoise_band (Nachrechnung, dort Rot zu Blau 0,71; eigene Rechnung 0,75) |

## Eigene Rechnung

`python3 grundschule/tools/modell_mondrot.py` verfolgt Strahlen durch die Standardatmosphäre und schreibt `licht.js`. Ergebnis: 66 Bogenminuten Ablenkung am Boden; Mond im Kernschatten zwischen etwa 1.500-mal (Rand) und 500.000-mal (Mitte) dunkler als im Sonnenlicht. Angenommen sind mäßiger Dunst, 300 DU Ozon und Wolken bis 12 km. Andere Annahmen ändern Helligkeit und Farbton, nicht die Erklärung.

## Bewusst verändert (steht auch hinter dem „i“)

Sonne und Abstände verkleinert; Lufthülle dicker, Knick der Strahlen dadurch größer; Lichtsaum in „Vom Mond aus“ 13-mal so dick; dunkler Mond, Saum und Nachtseite aufgehellt; Anteil der ankommenden Lichtpunkte auf Rot bezogen (in echt kommt viel weniger an, das Verhältnis der Farben stimmt); Verluste durch Ozon sind als Streuung gezeichnet.
