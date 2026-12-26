# Quellen „Dampfmaschine“

- **Vorlage:** [Model of the Watt Steam Engine with animation](https://sketchfab.com/3d-models/model-of-the-watt-steam-engine-with-animation-36e57c231b6546b7bdd19bf4dba8063d) von Virtual Museums of Małopolska (Sketchfab), CC BY 4.0. 3D-Modell und Bewegung: Stanisław Ogarek. Datei von Moritz geladen (26.12.2026).
- **Original:** Lehrmodell von Eugène Bourdon, Paris, um 1835, Museum der Jagiellonen-Universität Krakau, Inventarnummer 4988 (laut Beschreibung bei Sketchfab).
- **Weggelassen:** der Holztisch und alle Bilddateien (deshalb 0,5 statt 82 MB). Eisen ist heller als im Original, damit man auf dunklem Grund etwas sieht.
- **Bewegung nachgerechnet:** Kurbel, Pleuelstange und Balancier als Getriebe, weil sich in der Vorlage die Pleuelstange bis zu 7 mm vom Zapfen löst. Kolben und Pumpen folgen wie in der Vorlage dem Balancier. Der Kolben sitzt 9 mm höher, sonst sinkt er durch den Boden.
- **Ergänzt:** Die Dampfsteuerung steht in der Vorlage still. Hier treibt ein Exzenter (neu, Hub 13 mm angenommen) Stange, Hebel und Schieber. Dampf und Wasser und ihre Farben sind ebenfalls neu.
- **Eigene Deutung:** Die Vorlage nennt keine Teile. Kondensator, Luftpumpe, Speisepumpe, Kaltwasserpumpe und Dampfhahn sind nach ihrer Lage und dem üblichen Aufbau einer Maschine nach Watt benannt ([Beschreibung der Michigan State University](https://www.egr.msu.edu/~lira/supp/steam/wattengine.htm)).
- Gebaut mit `tools/modell_dampfmaschine.py`, gezeichnet mit three.js (`../three-klein.js`, MIT).
