# Quellen „Magnetfeld, Sonnensturm und Polarlicht“

Abgerufen am 26.12.2026.

| Was | Woher |
|---|---|
| Feldlinien (`feldlinien.bin`) | gerechnet mit `tools/modell_magnetfeld.py`: Dipol und äußeres Feld nach Tsyganenko (1996), Python-Paket geopack (MIT). Vier Zustände von ruhig (1,5 nPa, Dst −5 nT, Bz +1 nT) bis Sturm (10 nPa, −100 nT, −10 nT), je mit ±10° Achsneigung |
| Bildaufbau | NASA-Schaubild (Sonne links, Teilchenströme, Magnetfeld mit Schweif), gezeigt bei DLR_next, Lernmodul Sonne, „Der Sonnenwind“ (dlr.de/de/next/schule-und-ausbildung/lernmodule/sonne/der-sonnenwind). Nur als Vorbild angesehen, nichts übernommen |
| Magnetpol 80,38° N 72,61° W (2015) | IGRF-14, doi.org/10.1186/s40623-025-02360-0, Tabelle 3 |
| Verlauf des Sturms | Wu u. a. 2016, doi.org/10.1186/s40623-016-0525-y: Ausbruch 15. März 2015 gegen 2 Uhr UT (S22 W25), Stoß an der Erde 17. März 4:45 UT, Sonnenwind 500 bis 600 km/s, Wolke ab 10:36 UT, Dst −80 nT gegen 10 Uhr, danach Erholung und Minimum −223 nT |
| in Deutschland sichtbar | spektrum.de/news/polarlichter-ueber-deutschland/1338108 |
| Lage des Polarlichtrings | Starkov, Koeffizienten aus Sigernes u. a. 2011, doi.org/10.1051/swsc/2011003, Anhang A |
| Form von Magnetopause | Shue u. a. 1998, Formel zitiert in Ann. Geophys. 43, 835 (2025) |
| Woher die Teilchen kommen, Farben | NOAA Space Weather Prediction Center, Aurora Tutorial („It is technically not the solar wind electrons that create aurora“); NASA, Magnetic Reconnection; NASA Earth Observatory, Auroras Dancing in the Night; DLR, Polarlichter |
| Sterne (`sterne.bin`), Milchstraße (`milchstrasse.webp`) | NASA’s Scientific Visualization Studio, Deep Star Maps 2020 (svs.gsfc.nasa.gov/4851), umgerechnet mit `tools/modell_sterne.py`. Lage der Sterne stimmt für den 17. März 2015 |
| Erde, Wolken, Lichter, Sonne | siehe `../erde-mond/QUELLEN.md` |

## Annahmen und bewusste Abweichungen

- Der echte Sturm lag außerhalb des Bereichs, für den das Feldmodell von 1996 bestimmt wurde. Gezeichnet ist dessen Grenze. Der Vergleich mit Shue (1998) zeigt: In echt war das Feld auf der Sonnenseite zeitweise noch stärker zusammengedrückt.
- Gezeichnet sind wenige der gerechneten Feldlinien. Hell ist nur die Schnittebene, die am ehesten quer zum Blick steht. Linien, die in den Sonnenwind hinausführen, enden vor dem Rand des Magnetfelds, damit das Bild ruhig bleibt.
- Zwischen den vier Zuständen wird überblendet, nur in eine Richtung von ruhig bis Sturm. Die Schwankungen des echten Sturms (Dst-Werte) sind weggelassen, damit die Linien nicht springen. Der Kp-Wert für den Ring ist geschätzt.
- Teilstürme: Geschlossene Linien hinter der Erde dehnen sich und ziehen sich wieder zusammen, danach fliegen Teilchen zur Erde. Das läuft in festem Takt von 11 Sekunden, in echt dauert es Stunden und kommt unregelmäßig. Das Reißen und Neuverbinden der Linien ist nicht einzeln gezeichnet.
- Im Film dreht sich die Erde nur um knapp 40 Grad statt fast dreimal ganz, sonst würde das Magnetfeld mit der schiefen Achse schaukeln.
- Der Sonnenwind strömt auf vereinfachten, rundum gleichen Bahnen um das Feld (Fluss zwischen Stoßwelle und Magnetopause bleibt erhalten). Größe der Stoßwelle: 1,3-mal der Abstand der Magnetopause.
- Wunsch von Moritz (26.12.2026): Es soll der Veranschaulichung für Grundschulkinder dienen, Verhältnisse müssen nicht stimmen. Deshalb Magnetfeld im Maßstab 0,33 zur Erde, Sonne im Abstand 17 statt 23.500 Erdradien, Radius 4 statt 109. Der Ausbruch zeigt zur Kamera, in echt lag er auf der anderen Seite der Sonnenscheibe.
- Sonnenwind: 24 gedachte Ströme statt unzähliger Teilchen. Die Sonnenwolke staut sich am Magnetfeld und umfließt es, das ist vereinfacht dargestellt.
- Form der Sonnenwolke angelehnt an das übliche Schlauchmodell (graduated cylindrical shell), Aussehen nach Aufnahmen von Koronagrafen frei gestaltet.
- Polarlicht: Höhen, Farben und Lage nach den Quellen; Vorhänge und Bewegung sind Zufallsmuster. Heller als in echt, aus der Nähe 1,15-fach, aus der Ferne bis 7-fach überhöht. Der Ring liegt um den Dipolpol, im Süden ist das nur ungefähr.
