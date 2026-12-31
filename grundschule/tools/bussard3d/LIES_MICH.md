# Mäusebussard mit eigenem 3D-Modell

Eigenständig gebaut, ohne den Baukasten in `tools/vogel3d`. Maße in cm.

1. `node form.js` rechnet Körper und Gefieder nach `daten/bussard.bin` (nicht im Repo).
2. `node einbauen.js` legt `bilder/voegel/3d/maeusebussard.b3d` an und trägt den Stempel in `index.json` unter `eigen` ein.
3. `node blatt.js` backt die kleinen Bilder für die Landschaft.
4. `node ../portraet/backen.js maeusebussard` backt die Bilder der Sammlung.

- Zeichnen: `js/bussard3d.js`, Verhalten: `js/bussard3d-leben.js`, Anschluss an Nahansicht, Vogelschau und Sammlung: `js/bussard3d-app.js`.
- Ansehen: `node zeigen.js bild.png [Ansichten]`, Film: `node film.js film.mp4 [Szenen]`, zum Drehen: `vorschau.html`.
- `maeusebussard.v3d` bleibt für ältere Fassungen der App liegen.
- Vergleich mit Fotos: `python3 fotos.py`, Prüftafel: `node zeigen.js bild.png rundum`.
- **Neues Modell bauen:** Vorgehen, Maße und Fehlerliste in `NEUES_MODELL.md`.
- Test: `node grundschule/tools/test/bussard_test.js`.
