# See und Wiese der Startseite

Beide Landschaften sind räumliche Szenen (Blender als Python-Modul, Cycles auf dem Prozessor). Ergebnis: `bilder/tal/<ort>-<format>-<jahreszeit>-farbe.webp` und `-lage.webp`, zusammen 32 Sätze.

1. `pip install bpy scipy numpy pillow OpenEXR`
2. `node lagen.js lagen.json` (Server auf 8765) holt Horizont, Hügel, Ufer, Weg, Zaun, Haus und Bäume aus der App. Nötig, wenn sich `lage()`, `HUEGEL`, `randbaeume()` oder `tal.FORMAT` in `js/szene-grund.js` ändern.
3. `python3 szene.py wiese breit sommer /tmp/probe 1 8 bild` rechnet in einer halben Minute ein Vorschaubild.
4. `./alle.sh` rechnet und packt alles (gut eine Stunde), `./alle.sh see-hoch-winter` nur eines. Nie zwei zugleich, der Speicher reicht nicht.
5. `python3 eintragen.py` schreibt die Maße nach `js/szene-tal.js`. Danach `tal.STAND` in `js/szene-grund.js` erhöhen und `node ../flaechen_farben.js` laufen lassen.

Formate: `breit` (Computer), `tablet` (hochkant), `hoch` (Handy ohne Widgets, Landschaft hoch) und `flach` (Handy mit Widgets). `W` ist die Breite bei Maßstab 1, die App streckt das Bild immer auf die Fensterbreite.

Himmel, Wasser, Pfähle, Blumen und Tiere sind nicht im Bild, die malt die App. An der Stelle des Sees ist ein Loch. Zaun und Haus sind im Bild, die Pfosten stehen genau auf `st.sitze`.

**Berge:** Höhen des Karwendels (`dem/`), offene Kacheln „Terrain Tiles“ (Mapzen/Tilezen, AWS Open Data), Höhen an die Kammlinie der App angepasst. Nachweis laut Anbieter: Austria terrain data © offene Daten Österreichs – Digitales Geländemodell (DGM) Österreich (CC BY 3.0 AT); Europe terrain data produced using Copernicus data and information funded by the European Union – EU-DEM layers. Der Nachweis steht auch in den Einstellungen unter „Startseite“.
