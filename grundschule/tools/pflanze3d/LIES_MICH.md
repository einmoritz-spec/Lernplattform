# Pflanzen in 3D

Jede Pflanze der Startseite ist ein Datenblatt `js/pflanzen3d/<id>.js`. Der Motor `js/pflanze3d.js` baut daraus live ein Netz und zeichnet es mit WebGL 2. Keine Bilddateien, keine Fremdbibliothek. `<id>` ist die Kennung aus `ART` in `js/szene-pflanzen.js`. **Kennungen nie umbenennen**, daran hängt die Sammlung.

## So entsteht eine Pflanze
1. **Fotos holen** (nur zum Vergleich, nie ins Repo): `python3 -I tools/pflanze3d/fotos.py /tmp/fotos "wegwarte=Cichorium intybus"` legt `/tmp/fotos/wegwarte.jpg` an. Quelle ist zuerst botanikus.de, sonst Wikimedia. Bei Sperre (429) nicht warten, im Hintergrund laufen lassen und mit Fachwissen weiterbauen.
2. **Ansehen, was die Art ausmacht**: Wuchs und Haltung, Blattform und Blattstellung, Bau der Blüte, Farbe. Erst der Umriss, dann das Wichtigste, nicht jeder Fleck.
3. **Datenblatt schreiben.** Am schnellsten vom ähnlichsten Muster aus:
   `gaensebluemchen` Körbchen mit Strahlen · `loewenzahn` Rosette, viele Zungenblüten, Pusteblume · `klatschmohn` große dünne Blütenblätter, Staubblätter, nickende Knospe, Kapsel · `glockenblume` verwachsene Krone, verzweigter Stängel · `wurmfarn` Wedel und Fiedern · `fliegenpilz` Pilze
4. **Prüfen**: `NODE_PATH=$(npm root -g) node tools/pflanze3d/pruefen.js <id> --ziel /tmp/<id>.png`, mit `--nah` sehr groß, mit `--foto /tmp/fotos` samt Fotos. Bild ansehen, vergleichen, verbessern. Meist braucht es zwei bis vier Runden.
5. **Gruppe zeigen**: `node tools/pflanze3d/uebersicht.js id1,id2,… --ziel bild.png`.

## Datenblatt
```js
Pflanze3D.art("<id>", { h: 20, nah: 7, blatt: [x, y, z], blattnah: 11, bau(P, { g, b, v, s, auf, sorte, monat, leer, klein }) { … } });
```
Maße in cm, y nach oben, z zum Betrachter. Der Fuß steht bei 0/0/0. `h` übliche Höhe, `nah` so viele cm zeigt die Nahansicht der Blüte, `blatt`/`blattnah` Blick auf ein Blatt (nur Prüfbild). In `bau` die Hauptblüte mit `P.merke(punkt)` melden, dorthin schaut die Nahansicht.

| Feld | Bedeutung |
|---|---|
| `g` | Wuchs 0 bis 1 (Austrieb bis ausgewachsen) |
| `b` | Blüte 0 Knospe bis 1 offen |
| `auf` | 1 offen, 0 zur Nacht oder bei Regen geschlossen (nur Arten, die das wirklich tun) |
| `v` | verblüht 0 bis 1 |
| `s` | Frucht 0 bis 1 (Kapsel, Beere, Pusteblume, bei Farnen Welken) |
| `sorte` | Farbspielart, wie in der alten Zeichnung `z(c, q)` derselben Art |
| `leer` | Anteil weggepusteter Schirmchen |
| `klein` | 1 = Fassung für die Startseite, nur 18 bis 78 Bildpunkte hoch: ein Trieb statt drei, Blüten 1,3- bis 1,8-mal so groß, Stiele dicker, weniger Teile |

Welche Felder eine Art braucht, zeigt ihre alte Zeichnung (`git show f8bda8fc:grundschule/js/szene-pflanzen.js`). Zufall nur über `P.z()` und `P.zz(a, b)`, nie `Math.random`, damit eine Pflanze immer gleich aussieht.

## Bausteine
- **Orte** `{ p, T, N }`: Punkt, Richtung, Oberseite. `ort`, `schiebe(r, entlang)`, `abgang(r, rundherum, winkel, abstand)` zweigt von einer Achse ab, `rolle`, `kippe`, `schwenke`. Blattstellung über `i * GOLD`.
- **Linien** `stengel(von, richtung, länge, { bieg, zu, nick, ab, wackel, z })`, `bahn([[x, y, z], …])`, beide mit `.bei(0…1)` → Ort.
- `P.stiel(bahn, { r, farbe, ecken, rillen, haare })`
- `P.blatt(ort, { l, b, form | umriss, zahn, bogen, falte, mulde, welle, dreh, seit, knitter, farbe, unten, ader, adern, stark, glanz, durch, flaum, stiel })`, auch für Blütenblätter. Formen: `ei lanzett linear gras elliptisch spatel verkehrt zunge rund breit tropf spitz herz`.
- `P.scheibe` runde und gelappte Blätter mit Stiel in der Mitte · `P.kranz` n Blätter im Kreis · `P.koerper` Drehkörper aus einem Profil (Kelch, Beere, Kapsel, Hut) · `P.kugel` · `P.faeden` Staubblätter · `P.polster` Körbchenmitte · `P.haare`
- `P.vorlage(…)` und `P.setze(…)`: ein Teil einmal bauen und oft setzen (Dolden, Ähren, Schirmchen).
- `P.netz` für alles, was sonst nicht geht (Krone der Glockenblume).
- Farben als `"#rrggbb"`, `misch`, `hell`, `dunkel`, Verlauf als Liste vom Ansatz zur Spitze oder `(x, y) => Farbe`.

## Regeln
- Eine Farbfunktion bei `stiel` und `koerper` muss `Pflanze3D.F("#…")` liefern, reiner Text wird dort nicht umgewandelt. Dunkles Braun wirkt schnell rot, für Trockenes ein graueres Braun nehmen.
- Fotos zum Vergleich: `fotos.py` (botanikus.de) oder GBIF (`api.gbif.org`, `mediaType=StillImage`).
- Grün eher gedämpft und warm wählen (`#48702c` bis `#6d9150`), der Schattierer hellt auf. Blütenfarben wie auf den Fotos, nicht bunter.
- Höchstens 100 000 Dreiecke groß und 6000 klein, Bauzeit groß unter 300 ms.
- Haare fein und sparsam, sie dürfen von weitem nicht als Punkte auffallen.
- Nichts darf durch Blütenblätter stechen: Hülle und Kelch bei offener Blüte mit abspreizen.
- Nichts Gesägtes, Gebautes oder Erfundenes dazu. Kein Boden, kein Topf.
- Gruppen ändern nur eigene Datenblätter. Fehlt im Motor etwas, dem Thread „Pflanzen der Startseite detailgetreu neu gestalten“ sagen.

## Bilder für die Startseite
Die Landschaft zeigt fertige kleine Bilder, das 3D-Modell lädt erst beim Antippen und in der Sammlung. Nach jeder Änderung an einem Datenblatt:

`NODE_PATH=$(npm root -g) node grundschule/tools/pflanze3d/bilder.js [id …]` schreibt `bilder/pflanzen/<id>.webp` und `index.json`. Das macht der Baukasten-Thread, Gruppen liefern nur Datenblätter (Prüfen mit `bilder.js` ist erwünscht, die Ergebnisse nicht mit einreichen).

- Zeilen sind drei verschiedene Pflanzen, Spalten die Zustände aus `js/szene-pflanzen-arten.js`: Austrieb, Trieb, Knospe, halb offen, offen, geschlossen, verblüht, Frucht.
- Fruchtzustände kommen immer mit `b: 0, v: 1` und `s > 0.1`: Dann keine Blütenblätter mehr zeichnen.
- `sorten: [0, 1, 4]` im Datenblatt nennt die drei Farbspielarten der Zeilen, Vorgabe `[0, 1, 2]`. Nötig bei seltenen Spielarten (etwa weiße Schachbrettblume `sorte % 5 === 4`).
- Mit `klein: 1` gebaut. Breite Pflanzen sind erlaubt, das Bild wird so breit wie die Pflanze.

## Schilflandschaft
Zwölf Arten gehören zur Schilflandschaft: `schilfrohr seerose teichrose wasserlinse froschbiss wasserknoeterich teichbinse schmalrohrkolben schwanenblume pfeilkraut froschloeffel zaunwinde`. Sie stehen erst dann in `ART`, wenn die Landschaft eingebaut wird.
- Bei Schwimmpflanzen ist y = 0 der Wasserspiegel, unter Wasser wird nichts gezeichnet.
- `node tools/pflanze3d/bilder_schilf.js [id …]` rechnet ihre Bilder nach `bilder/schilf/`, alle im selben Maßstab (300 Bildpunkte je Meter), Schwimmpflanzen in zwei Blickneigungen (12 und 25 Grad). `index.json` nennt je Art auch den Zustand für jeden Monat. Nach jeder Änderung an einem dieser Datenblätter neu laufen lassen.
- `schilfrohr`: `einzel: 1` baut einen einzelnen Halm, `knick: 1` einen abgebrochenen. `bau.halme[i].bei(u)` liefert Punkt, Richtung und Halbmesser `r` in der Höhe u (0 unten bis 1 Ansatz der Rispe), dort können Vögel sitzen.

Antippen im Schilf: Arten mit `wo: "schilf"` setzt `plan()` nirgends ein, die Schilflandschaft zeichnet sie selbst. `SzPflanzen.treffer` fragt dort `SzSchilf.treffer(x, y, r)`. Die Pflanze dafür liefert `SzPflanzen.einzeln(id, zustand, zeile, x, y, hoehe, seite)`, vorher einmal `SzPflanzen.hole(id)` (kleines Bild aus `bilder/pflanzen/`, also `bilder.js` auch für diese Arten laufen lassen). Mit `fest: true` steht sie in der Nahansicht im Wasser, Schwimmpflanzen zeigt sie schräg von oben.
