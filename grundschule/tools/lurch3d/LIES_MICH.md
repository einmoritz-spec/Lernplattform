# Lurche in 3D

Baukasten für live gerechnete Frösche, Molche und Salamander, für die Flusslandschaft der Startseite. Noch nicht in der App eingebaut.

- `node form.js <id> …` backt ein Datenblatt aus `arten/` nach `daten/<id>.bin` (nicht im Repo).
- `node pruefen.js <id[~wasser]> --ziel a.png --blick 0:8,50:20 --taten gehen --zeit 2` rechnet Prüfbilder (`NODE_PATH=$(npm root -g)`).
- `node packen.js <ordner>` packt die Vorschau zum Veröffentlichen.

Im Browser, in dieser Reihenfolge: `js/saeuger3d-knochen.js` (Rechenhilfen), `lurch3d-knochen.js` (Skelett), `lurch3d.js` (Zeichnen), `lurch3d-frosch.js` (Verhalten Frosch, Quappe, Laich), `lurch3d-leben.js` (Verhalten Molch, gemeinsames).

## Datenblatt

- `bauart`: `molch`, `frosch`, `quappe` oder `still` (Laich, Ei im Blatt). `wasser`: steht unter Wasser. `massstab`: cm je Einheit. `laenge` in cm.
- `gelenke`: `achse` mit 14 Punkten vom Schwanzende zur Nase, Becken an Stelle 8; `vorn` und `hinten` je 5 Punkte, nur rechte Seite.
- `teile`: Körper aus Schläuchen, Zapfen und Ellipsoiden, die weich verschmelzen. `falten(p)` drückt ein, negativ hebt an. Falten immer auf den Rumpf begrenzen, sonst trennen sie dünne Hände ab.
- `farbe(p, n, z)`: drei Farben und zwei Musterfelder `f1`, `f2` mit scharfem Rand bei 0.
- `saeume`: Flossensaum, Schwimmhaut, Blätter. `kiemen`, `blasen` (Schallblasen), `gallert` (Eier).
- `wesen`: Gewichte des Verhaltens und Eigenheiten, `lidlos` für Larven und Quappen.

## Fachlich

Der Feuersalamander setzt Larven ab, keine Eier. Larven, Laich und Molche gehören in die stille, fischfreie Bucht, nicht in die Strömung. Fotos dienten nur zum Vergleich und liegen nicht im Repo.
