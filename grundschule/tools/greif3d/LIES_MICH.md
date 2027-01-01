# Vögel mit eigenem 3D-Modell

Eigenständig gebaut, ohne den Baukasten in `tools/vogel3d`. Ein Zeichner für alle Arten, **eine Datei je Art** in `arten/`.
Fertig sind 13 Greifvögel, neun Krähenvögel (Raben-, Nebel- und Saatkrähe, Kolkrabe, Dohle, Alpendohle, Elster, Eichelhäher, Tannenhäher), dazu Meisen, Goldhähnchen, Kleiber, Baumläufer, Mauerläufer, Finken, Ammern und Sperlinge (29 Arten, 56 Modelle, Gerüst `arten/_singvogel.js`) und Drosseln, Schmätzer, Laubsänger, Rohrsänger, Stelzen, Würger, Schwalben, Segler und Verwandte (48 Arten, 69 Modelle, Gerüst `arten/_drosseln.js`), dazu 39 Ufervögel mit ihren Kleidern (Watvögel, Möwen, Seeschwalben, Basstölpel, Reiher, Dommeln, Störche, Kranich, Löffler, Wasserralle, Gerüst `arten/_ufer.js`). Die Küken der Watvögel (`-jung`) sind noch Baukasten-Modelle. Arten ohne Eintrag zeigt die App weiter mit dem Baukasten-Modell (`.v3d`).

## Befehle

Alles im Ordner `tools/greif3d`, `<id>` ist die Kennung wie in `bilder/voegel/3d/index.json` (`turmfalke`, Weibchen `turmfalke-w` aus derselben Datei). Falls `playwright` fehlt: `export NODE_PATH=$(npm root -g)`.

| Zweck | Befehl |
|---|---|
| Modell rechnen nach `daten/<id>.bin` (nicht im Repo) | `node form.js <id>` |
| Bilder ansehen, Prüftafel | `node zeigen.js <id> bild.png rundum` |
| Film, Kontaktbögen | `node film.js <id> film.mp4`, `node film.js <id> --bogen <ordner> [szene …]` |
| Zum Drehen | Server im Ordner des Repos, `grundschule/tools/greif3d/vorschau.html?art=<id>` |
| Vorschau zum Weitergeben | `node vorschau.js <id> <ordner>` |
| Vergleich mit Fotos | `python3 fotos.py …` |
| In die App: `<id>.b3d` und Eintrag `eigen` | `node einbauen.js <id>` |
| Fernbilder der Landschaft | `node blatt.js <id>` (Probe: `ZIEL=<ordner>`) |
| Laufbilder für Arten, die schreiten | `node laufen.js <id>`, dann `node blatt.js <id>` |
| Bilder der Sammlung | `node ../portraet/backen.js <id>` |
| Test | im Ordner des Repos `python3 -m http.server 8765`, dann `node grundschule/tools/test/bussard_test.js` |

`einbauen.js`, `blatt.js` und `backen.js` sperren die gemeinsame `index.json` (`sperre.js`), mehrere Arten dürfen gleichzeitig gebaut werden.

## Aufbau

- App: `js/greif3d.js` (Zeichnen), `js/greif3d-leben.js` (Verhalten), `js/greif3d-app.js` (Anschluss an Nahansicht, Vogelschau, Sammlung). Nur einmal geladen, nichts darin gehört zu einer Art.
- Alles Artspezifische reist im Kopf der Modelldatei mit (JSON): Gelenke, Federtafeln, Muster als Schattierer-Stücke, Beine, Rumpfform, Verhaltenswerte, Funktionen als Quelltext.
- `arten.js` lädt die Art, `bau.js` ist das gemeinsame Werkzeug zum Bauen, `form.js` rechnet.
- `<id>.v3d` bleibt für ältere Fassungen der App liegen.
- **Neue Art:** Felder der Art-Datei, Vorgehen und Fehlerliste in `NEUES_MODELL.md`.
