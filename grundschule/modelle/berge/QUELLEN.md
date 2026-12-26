# Quellen „Berge und Karte“

Alle Ausschnitte schneidet `tools/modell_berge.py` aus frei nutzbaren Daten des europäischen Erdbeobachtungsprogramms Copernicus.

- **Höhen** (`*.bin`): Copernicus DEM GLO-30, [Registry of Open Data](https://registry.opendata.aws/copernicus-dem/). Vorgeschriebener Hinweis für bearbeitete Daten: „produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved“. Die für das Copernicus-Programm zuständigen Stellen haften nicht für die Nutzung dieser Daten.
- **Satellitenbilder** (`*.webp`): Sentinel-2, Brocken und Wasserkuppe 01.07.2018, Inselsberg 29.06.2019, [Registry of Open Data](https://registry.opendata.aws/sentinel-2-l2a-cogs/). Enthält veränderte Copernicus-Sentinel-Daten 2018 und 2019. Aufgehellt.
- **Gipfelhöhen**: Wikipedia, Artikel Brocken (1141 m, Königsberg 1033,5 m), Hohneklippen (Leistenklippe 900,6 m), Großer Inselsberg (916,5 m), Wasserkuppe (950 m).
- Gerendert wird mit three.js (`../three-klein.js`, MIT).

Bewusste Vereinfachungen:

- Die Höhendaten zeigen die Oberfläche mit Bäumen und Häusern. Im Wald liegen sie deshalb höher als der Boden. Angetippte Höhen sind auf 10 m gerundet, am Gipfel steht die amtliche Höhe.
- Die Höhen sind leicht geglättet, damit die Linien ruhig verlaufen.
- Die Berge sind dreimal so hoch gezeichnet wie in Wirklichkeit. Der Knopf „Echte Höhe“ schaltet das aus.
- Der Übungsberg und die Berge im Rätsel „Welche Karte passt?“ sind erfunden.
- Die unterste Schicht im Schichtenmodell reicht bis zur ersten Höhenlinie im Ausschnitt.
