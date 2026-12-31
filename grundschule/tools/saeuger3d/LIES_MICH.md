# Säugetiere in 3D

Vorlage ist der Waschbär. Anders als die Vögel aus Federn: ein geschlossener Körper mit Knochen, darüber Fellbüschel. Live gerechnet mit WebGL 2, ohne Fremdbibliothek. In der App noch nicht eingebaut.

| Datei | Zweck |
|---|---|
| `arten/<id>.js` | Datenblatt: Umriss, Beine, Kopf, Fell, Verhalten. Nur das schreibt man für eine neue Art |
| `koerper.js` | `bau({…})` macht aus Umrisszahlen Gelenke und Körperteile, Fußformen, Schnurrhaare |
| `form.js` | verschmilzt die Teile zu einem Netz, setzt die Fellbüschel, schreibt `daten/<id>.bin` (nicht im Repo) |
| `../../js/saeuger3d-knochen.js` | Haltung und Knochen, die Beine werden zum Fußpunkt gelöst |
| `../../js/saeuger3d.js` | Zeichnen: `Saeuger3D.bild(gl, bin)` |
| `../../js/saeuger3d-leben.js` | Bewegung je Bauart: `Saeuger3D.leben(saat, { art, geruest })` |
| `buehne.js`, `vorschau.html` | Vorschau am Bach, `#rotfuchs` wählt die Art |
| `pruefen.js`, `film.js`, `packen.js` | Prüftafel, Film, Ordner zum Veröffentlichen |

## Eine neue Art

1. Das nächste Beispiel kopieren: `rotfuchs` (Hund, Katze, Marder), `rehbock` (Huftiere), `feldhase` (Hase, Nager), `seehund` (Robben), `waschbaer` (Sohlengänger mit Händen).
2. Backen und ansehen:
   `node form.js <id>`, dann nebeneinander `NODE_PATH=$(npm root -g) node pruefen.js <id> --ohne-backen --ziel a.png` und dasselbe mit `--nah` (Gesicht) und `--taten gehen,sitzen --zoom 1.5` (Bewegung).
3. Reihenfolge: erst Umriss und Haltung im Profil, dann von vorn, dann Gesicht und Augen, dann Fell, zuletzt Bewegung. Nicht jeden Fleck abgleichen, die Form und die wichtigsten Merkmale zählen.

**Einheiten:** Jede Art wird in der Größe des Waschbären gebaut, Becken bei x = -14, Brust bei x = 4. `massstab` sagt, wie viele cm eine Einheit ist (Reh 2,9, Eichhörnchen etwa 0,6). So passen Fell, Netz und Bewegung für alle Größen. Blick +x, oben +y, rechte Seite +z, Boden y = 0.

`rumpf` ist Rücken- und Bauchlinie ohne Fell, das Fell trägt etwa die halbe Haarlänge auf. Alle Felder stehen oben in `koerper.js`.

## Bauart und Verhalten

`bauart`: `hund`, `huf`, `marder`, `nager`, `hase`, `igel`, `robbe`, leer für den Waschbären. Sie bestimmt Gangart und Tätigkeiten. `wesen` im Datenblatt ändert davon alles:

| Feld | Bedeutung |
|---|---|
| `gewichte` | `{ sitzen: 2, traben: 0 }`, 0 = nie |
| `gang` (oder `gehen`, `traben`, `hoppeln`, `huschen`, `robben`, `aesen`) | `takt, tempo, schwung, versatz, hub, wiege, federn, bogen` |
| `formen` | Teile der Körperhaltungen `vier, gang, tief, wach, sitz, hoch, liegen, duck` |
| `bauch`, `gesaess` | Höhe des Beckengelenks über dem Boden im Liegen und im Sitzen |
| `weg`, `traege`, `buckel`, `wedeln` | Länge der Wege, Schwere von Hals und Kopf, runder Rücken, Unruhe im Schwanz |

## Zusätze

- Beine: `mittelfuss: [vorn, hinten]` lässt den steilen Mittelfuß mitkippen (Hund .35/.55, Reh .25/.5). `fein.pfote` ist die Höhe, bis zu der das feine Netz reicht, bei dünnen Beinen etwa 13.
- `fuss`: `pfote`, `hand`, `huf` (`hufhoch`, `afterklauen`), `lauf`, `flosse`, `fluke` (`dahin`, `quer`, `strahlen`).
- Kopf: `kopfgross` vergrößert den ganzen Kopf. `ohr.keins`, `ohr.fein`, `ohr.spitz`. `auge.richt`, `auge.pupille`, `auge.rund`. `maul.linie`, `nasenfarbe`, `nasenweich`.
- `horn`: Pfade aus Punkten und Radien für Geweih und Gehörn, `spitze` färbt die Enden (`stange()` in `rehbock.js`).
- Sehr kurzes, glattes Fell: Haarlänge unter `haarab` lassen, dann zeichnet die Haut die feinen Haare. `ohnefell` für Robben, `glanz` nur für nasses oder glattes Robbenfell. `fein.netz: [Rumpf, Kopf, Gesicht]` macht Flecken schärfer.
- Stacheln: gibt `fell()` an einer Stelle `stachel: 1` zurück, steht dort ein Büschel dicker, spitzer Stacheln statt Haare. `a` ist das dunkle Band, `b` die helle Spitze, `l` die Länge, `d` der Abstand. Sie stellen sich mit `straub` auf (`igel`).
- `teile`: weitere Ellipsoide `e` und Zapfen `z`, etwa Keulen, Sprunggelenk, Kieferwinkel.

## Was sich bewährt hat

- Augen: große Pupille (.40 bis .48), dunkle warme Iris, sonst starrt das Tier. Helle Iris mit kleiner Pupille und breiter Maulstrich wirken gruselig.
- Hals: im Winterfell kaum sichtbar, das Kinn geht über dichtes Fell in die Brust über. Backenfell macht den Kopf breit.
- Kurze Büschel (Länge unter 1,6) wirken wie Schuppen. Entweder länger und flach (`steif` klein) oder gar keine.
- Die Mundspalte muss im Kopf liegen, sonst hängt der Unterkiefer ab.
- Rot und Orange leuchten stark, deshalb rund 20 % dunkler und grauer angeben.
- Zahlen im Rahmen: höchstens etwa 90 000 Dreiecke und 7000 Büschel, Datei unter 2,5 MB.

`strich: [Feinheit, Stärke]` stellt die kurzen Haarstriche auf glatten Stellen ein (Vorgabe [1, .8], Huftiere [1, .6]).

`maul.bogen` legt den Bogen der Mundspalte von vorn fest (Vorgabe .035, negativ: fällt zu den Seiten ab wie bei Katzen).

## Augen, Schnurrhaare, Haut, Futter, Wasser

Das Auge ist eine flache Linse. Die Lider sind echte Form darüber und laufen in der Farbe des Fells aus. Felder in `auge`:

| Feld | Wirkung | Vorgabe |
| --- | --- | --- |
| `tief` | Lage im Kopf, größer heißt tiefer (bis etwa .85) | .62 |
| `lid` | Oberlid im Ruhezustand, 0 weit offen, .15 ruhiger Blick | 0 |
| `schraeg` | Neigung der Lidspalte, vorn tiefer | .17 |
| `breit` | Länge der Lidspalte | 1 |
| `weite` | Größe der Iris | 1 |
| `braue` | wie weit das Oberlid vorsteht | .9 |
| `lidrand` | Dicke der Lider | .10 |
| `flach` | Wölbung des Augapfels, kleiner heißt flacher | .42 |
| `rund` | 0 Mandelform, 1 kreisrund ohne Schräge | 0 |
| `ho`, `hu` | Farbe der Lider oben und unten, sonst aus dem Fell gemessen. Setzen, wenn das Auge in einer schmalen Zeichnung sitzt (Waschbär) | gemessen |

- `schnurrfarbe: [r, g, b]`: Farbe der Schnurrhaare, etwa dunkel beim Eichhörnchen.
- `glatt: .6`: glättet die Haut nackter Arten (Robben, Schweinswal).
- `wesen.kann: ["klettern", "schwimmen", "nagen"]` schaltet die Tätigkeiten frei.
- `wesen.futter = { art: "nuss" | "zweig" | "korn", r, farbe }`: liegt beim Knabbern zwischen den Händen.
- Klettern: Der Stamm steht in `H.stamm` und wird mitgezeichnet. Eine Bühne mit eigenem Baum übergibt `stamm` und baut mit `ohnestamm: true`.
- Wasser: `leben(saat, { nass: true, pegel })` lässt Schwimmer schwimmen. `H.nass` (0 bis 1) macht das Fell dunkler und glänzend.
- Tauchen: `leben(saat, { nass: true, pegel, taucht: true })` lässt Otter, Biber, Nutria, Schermaus und Wasserspitzmaus ab und zu abtauchen, `unten: true` hält sie unter Wasser (Unterwasserteil der Flusslandschaft). `wesen.wasser.tauchtief` ist die Tiefe des Rückens. Ohne diese Angaben bleibt alles wie bisher. Ansehen: `node tauchbild.js ziel.png fischotter biber`.
- Trinken: `leben(saat, { trinkt: { pegel: -2 } })` lässt Reh, Hirsch, Gämse, Wildschwein, Fuchs, Wolf und Luchs ab und zu ans Wasser gehen (`tu("trinken")`). `pegel` ist der Wasserspiegel gegenüber dem Stand. `H.trinkt` ist `[x, z, Stärke]` oder `null`, dort gehören die Ringe hin. Ansehen: `node trinkbild.js ziel.png reh-w rothirsch`.
- Startseitenbilder: `node blatt.js [blatt …]` rendert aus den 3D-Modellen Blätter für `bilder/tiere/` (Liste `BLAETTER`), für den Fluss mit 4 bis 8 Bildpunkten je cm. `<art>-tauch` enthält `zug0…` (Schwimmen, `l` cm über dem Anker liegt die Wasserlinie) und `tauchen0…` (Anker in der Körpermitte). `node einbauen.js <id …>` ergänzt einzelne Modelle, ohne die übrigen zu löschen.
- `<art>-rund` (Biber, `biber-ast`, Otter, Nutria): dasselbe Tier schwimmend aus 37 Richtungen (`rund0…rund36`), dazu kopfüber abtauchen (`ab<k>_<i>`) und auftauchen (`auf<k>_<i>`) in 13 Richtungen mit je rund 20 Bildern. `js/szene-schwimmer.js` plant damit Wege im Raum. Fehlt ein Blatt im Verzeichnis, bleibt das Tier weg, darum Bilder immer vor dem Code online stellen. Mehrere Blätter rechnen dauert etwa 3 Minuten.
- `<art>-weg` (alle Waldtiere, die auf der Lichtung laufen): alle 10 Grad (`j` von hinten 0 über die Seite 10 bis vorn 18) Gangbilder (`schritt@<j>_<i>` oder `sprung@<j>_<i>`), Stand (`st<j>`) und Tritt beim Drehen (`tr<j>`), dazu schräg fressen und sichern (`tief@<j>`, `wach@<j>`). Etwas gröber gerechnet als das Blatt der Art, je größer das Tier, desto gröber. Die Einträge entstehen in `blatt.js` von selbst. `js/szene-tiere.js` (`wende`, `laufe`) wählt danach das Bild, den Weg um Farne, Steine und Tümpel herum sucht `SzWald.pfad` in `js/szene-wald.js`. Fehlt ein Blatt, läuft die Art wie früher nur von der Seite. Ändert sich ein Modell, beide Blätter neu rechnen.
- Alle Säugetiere der Startseite kommen aus `blatt.js`, damit sie von fern so aussehen wie nah. Ausnahmen: `biber-ast` (das Modell hat keinen Ast, nah wie fern altes Zeichenmodell aus `tools/tiere`) und `zwergmaus-halm` (`tools/schilf`). Ändert sich ein 3D-Modell, das Blatt neu rechnen: `node blatt.js <blatt>`. Die Felder eines Eintrags stehen im Kopf von `blatt.js`. `cm` gilt auch für die Größe in der Nahansicht. Benötigt `daten/` (`node form.js <id>`).

## Zwergmaus: Halm und Greifschwanz

Beides sind freiwillige Felder, ohne sie ändert sich für keine Art etwas.

- `greifschwanz: { r, oben, unten, ansatz }` auf dem Datenblatt: Der Schwanz steckt nicht im Netz, sondern ist ein eigener glatter Schlauch (`saeuger3d.js`). Er liegt entlang der Schwanzgelenke und windet sich mit `H.greif` um `H.stamm`.
- `wesen.halm: { r, sitz, hoch, griff }`: Tätigkeit `halm` (sitzen, schnuppern, umschauen, putzen, höher klettern, kopfunter hinab). `L.amHalm()` setzt das Tier ohne Anlauf an den Halm, `L.tu("schnuppern")` und `L.tu("putzen")` wirken auch dort.
- Zeichnet die Bühne den Halm selbst: `leben(…, { stamm: { x, z, r: 2.7 } })` und `bild(…, { ohnestamm: true })`. Ändert sie `stamm.x` und `.z`, wiegt sich die Maus mit. Der Halm muss senkrecht stehen.
- Maßstab 0,15 cm je Einheit: Die Bühne verkleinert die Maus entsprechend.
