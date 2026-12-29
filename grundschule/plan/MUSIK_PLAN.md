# Musik (und das Gerüst für Kunst und Englisch)

Stand 29.12.2026. Das Fach ist angelegt, die 31 Themen sind Gerüste ohne Inhalte. Gefüllt wird nach und nach.

## An und aus
- `js/faecher.js` ist die einzige Fächerliste. Fächer mit `spaeter: true` sind anfangs aus (Moritz, 29.12.2026) und werden unter Einstellungen → „Meine Fächer“ eingeschaltet (`gsp.faecherAn`). Die übrigen Fächer sind anfangs an (`gsp.faecherAus`).
- `Z.index` in `js/app.js` enthält nur Themen eingeschalteter Fächer. Wer wirklich alle braucht, nimmt `Z.alleThemen`.
- Aus heißt: keine Kachel, kein Menüpunkt, keine Suchtreffer, keine Bausteine (auch nicht in Favoriten und Zuletzt), kein Lehrplan, keine Merkliste. Gespeichertes bleibt erhalten.
- Test: `tools/test/faecher_aus_test.js`. Er prüft jedes Fach mit `spaeter` von selbst mit.

## Ein weiteres Fach anlegen
1. Eintrag in `js/faecher.js` mit `spaeter: true`.
2. `FAECHER` und `REIHE` in `tools/build.py`, Lehrpläne in `lehrplaene/`.
3. Farben `--<fach>` und `--<fach>-hell` (hell und dunkel) in `css/app.css`, Symbol `bilder/symbol-<fach>.svg`. Themen ohne Illustration zeigen auf der Karte dieses Symbol.
4. Themen als `inhalte/<fach>/<id>.md`, Kopfdaten genügen für den Anfang.
5. Bausteine über `AB.themenBausteine` mit `fach: "<fach>"`, die Bausteine selbst `versteckt`.
6. `python3 tools/bauen.py`, dann den Test.

## Musik
- Werkzeuge: `js/musik/lieder.js` (47 gemeinfreie Lieder, Daten in `daten/lieder.json`), `js/musik/rhythmus.js`, gemeinsam `zeichen.js` und `ton.js`.
- Bausteine: `js/blatt/bausteine-musik.js`.
- Das Liederbuch im Klassenleben gehört nicht zum Fach und bleibt auch bei ausgeschalteter Musik.
- Geschützte Lieder und Aufnahmen kommen nicht ins Repo (auch das Rennsteiglied nicht).
