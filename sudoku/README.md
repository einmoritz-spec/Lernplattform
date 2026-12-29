# Sudoku zum Spielen

Eigenständige Seite (`sudoku/`): Wer den Link bekommt, sieht nur das Spiel, ohne Lernplattform, Fach-Auswahl oder Anmeldung. Eigenes Manifest und Symbol, lässt sich als App installieren.

- **Adressen:** `sudoku/` ganzes Spiel · `sudoku/#r=<Rätsel>` ein bestimmtes Rätsel (Zahlen stehen da, Buchstaben zählen leere Felder) · `sudoku/?von=grundschule|mathe` aus der Lernplattform geöffnet, nur dann gibt es einen Pfeil zurück.
- **Einstiege:** Menü von Grundschule und Mathe, Suche der Grundschule, „Ausprobieren“ beim Thema Zahlen- und Figurenmuster (`grundschule/js/werkzeuge.js`).

| Datei | Inhalt |
|---|---|
| `js/kern.js` | Regeln, Lösungen zählen, Schließen wie ein Mensch, Verwandeln, kurze Schreibweise. Läuft auch in Node |
| `js/vorrat.js` | erzeugter Vorrat an Rätseln, nicht von Hand ändern |
| `js/stand.js` | Speicher (`sudoku.v1`), Züge, neue Rätsel, Rätsel des Tages, Statistik |
| `js/tipp.js` | Texte und Hervorhebungen der Tipps |
| `js/tisch.js` | Schreibtisch der Startseite: Zeichnungen je Jahreszeit, Tageszeit nach dem Sonnenstand |
| `js/app.js` | Anzeige und Eingabe |

## Schreibtisch

Was auf dem Tisch liegt, richtet sich nach der Jahreszeit (Winter ab Dezember, Frühling ab März, Sommer ab Juni, Herbst ab September), das Licht nach der Uhr des Geräts: Morgen, Tag, Abend, Nacht, gerechnet aus Sonnenauf- und -untergang in der Mitte Deutschlands. Die Zeichnungen stehen in `js/tisch.js`, Farben und Licht in `sudoku.css` unter `data-jahr` und `data-zeit`. Das dunkle Design zeigt dieselbe Stimmung gedämpft.

## Schwierigkeit

Die Stufe richtet sich nach dem schwersten Vorgehen, das ein Rätsel verlangt (`TECHNIK` in `kern.js`), nicht nach der Zahl der vorgegebenen Felder.

| 9 × 9 | nötig |
|---|---|
| Leicht | letztes freies Feld, einziger Platz im Block |
| Mittel | dazu einziger Platz in Zeile oder Spalte, einzige mögliche Zahl |
| Schwer | dazu Block und Reihe, Paare |
| Experte | dazu Drillinge, Vierlinge, X-Wing |
| Meister | dazu kurze Ketten, XY-Wing, XYZ-Wing, Schwertfisch |
| Extrem | dazu längere Ketten |

6 × 6 hat die ersten drei Stufen. Bei 4 × 4 reicht immer das erste Vorgehen, dort zählt, wie viel schon dasteht. Jedes Rätsel hat genau eine Lösung und geht ohne Raten auf. Beim Spielen werden Zahlen, Zeilen, Spalten und Blöcke eines Rätsels aus dem Vorrat getauscht, die Stufe bleibt dabei gleich.

Neuer Vorrat: `node sudoku/tools/vorrat.js`. Danach sehen vergangene Rätsel des Tages anders aus, schon angefangene bleiben.

**Prüfen:** `node sudoku/tools/kern_test.js` (ohne Browser) und `node sudoku/tools/spiel_test.js` (Server im Repo-Ordner, Port 8765).
