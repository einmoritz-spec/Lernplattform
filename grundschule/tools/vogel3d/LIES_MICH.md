# Vögel in 3D: der Baukasten

Jeder Vogel besteht aus rund 3500 bis 4500 einzelnen Federn und wird live gerechnet (WebGL 2, ohne Fremdbibliothek). Er lässt sich aus jeder Richtung zeigen. Vorlage ist der Zaunkönig, jede andere Art ist ein Datenblatt, das ihn verformt und einfärbt. Unabhängig von `tools/voegel/`. In der App noch nicht eingebaut.

## Eine Art anlegen

1. `arten/<id>.js` schreiben, am besten `arten/rotkehlchen.js` oder `arten/buchfink.js` als Muster nehmen. Nur angeben, was von `grund.js` abweicht.
2. `node pruefen.js <id>` backt die Art (rund 3 Sekunden) und zeichnet eine Tafel von allen Seiten. `--nah` zeigt den Kopf von acht Seiten, `--foto ordner` legt Vergleichsfotos darunter, `--ziel bild.png` bestimmt die Datei. Ein Kleid steht hinter der Art: `node pruefen.js buchfink w`. Fehlt „playwright“: `export NODE_PATH=$(npm root -g)`.
3. Mit Fotos vergleichen, immer auch von vorn und schräg: Augenlage, Schnabel, Kopfgröße, Haltung, Schwanzlänge, Farbgrenzen.
4. Bewegt ansehen: lokaler Server im Ordner, dann `vorschau.html?art=<id>`.

`daten/` entsteht beim Backen und liegt nicht im Repo.

## Datenblatt

Zahlen sind relativ zum Zaunkönig (1 = gleich), Farben sRGB 0 bis 255. Die Farbe im Datenblatt ist die Farbe, die man im Bild ungefähr sieht, das Licht ist eingerechnet (`farbtreue`).

| Feld | Bedeutung |
|---|---|
| `laenge_cm` | wahre Länge, nur für den Maßstab in der App |
| `sparen`, `feder`, `unruhe` | Abstand der Federn (größer = weniger), Federgröße, Farbstreuung |
| `gestalt.rumpf` | Länge, Höhe, Breite |
| `gestalt.haltung` | Grad, um die der Rumpf aufgerichtet ist, 0 bis etwa 45 |
| `gestalt.kopf`, `hals`, `nacken` | Kopfgröße, Verschiebung [vor, hoch], Fülle im Nacken |
| `gestalt.scheitel`, `stirn`, `haube`, `haubeauf`, `haubespitz` | Kopfform, Länge und Steilheit der Haube, 0 bis 1 für eine Haube, die hinten spitz ausläuft |
| `gestalt.bein`, `beindicke`, `zehe`, `kralle` | Beinlänge, Dicke, Hinterzehe, Hinterkralle |
| `gestalt.ruecken` | 0 bis 1.2, füllt die Senke zwischen Schultern und Bürzel (üblich .7) |
| `gestalt.kehle` | 0 bis 1.3, füllt die Kerbe zwischen Kinn und Brust (üblich .7) |
| `gestalt.borsten` | 0 bis 1, Federn über dem Schnabelgrund (Rabenvögel) |
| `beinfedern: [rgb]` | befiederte Beine (Mehlschwalbe) |
| `kahl: { r, c }` | nackte Haut am Schnabelgrund, Umkreis und Farbe (Saatkrähe) |
| `schwanz` | `l`, `b`, `winkel` (−45 üblich, −60 hängend), `kerbe` (gegabelt), `stufe` (gerundet), `spiess` (nur die äußersten Federn) |
| `fluegel` | `l`, `spitz` (lange Handschwingen), `breit` (Armflügel, Schwalben .72), `g` (Größe des ganzen Flügels), `hoch`, `vor`, `fall` (Lage am Rumpf, üblich 0. Bei größeren Singvögeln etwa hoch .5, fall −.12, g 1.3. Negatives fall hebt die Flügelspitze an die Schwanzwurzel, unter −.2 steht der Flügel ab), `innen` und `dach` (üblich 0: legt die Flügelspitze an den Bürzel und neigt den Flügel wie ein Dach über den Rücken, Baumläufer .20 und .75) |
| `schnabel` | `l`, `h`, `b`, `kegel`, `bogen`, `haken`, `kreuz`, `oben`, `unten`, `rand`, `spitze`, `spitzeab` |
| `auge` | `r`, `x`, `y`, `iris`, `ring` (nackter Rand), `lid` (Farbe beim Blinzeln) |
| `farben` | Zonen: ruecken, schulter, buerzel, oberschwanz, bauch, brust, flanke, steiss, hose, halsseite, kopf, kehle, wange, ohr, nacken, scheitel, stirn, zuegel, augenstrich, ueberauge, bart, kinn, ring. Spätere liegen über früheren. Fehlt eine, scheint die darunter durch |
| `muster` | je Zone `{ art, farbe, staerke, abstand, gross, freq }`, `art`: `baender`, `strich`, `tropfen`, `saum` |
| `schiller` | `{ ueberall: 0..1, <zone>: 0..1, a, b, schwanzA, schwanzB }`, Farben je nach Blickwinkel. Auch `{ staerke, farben: [a, b] }` |
| `schwinge.<gruppe>` | hand, arm, schirm, handdecken, daumen, grosse, mittlere, kleine, unter. Je `{ c, aussen, aussenstark, saum, saumbreit, spitze, spitzelang, basis, basislang, schiller, quer }`. `basislang` und `spitzelang` sind Anteile der Federlänge. `quer: 1` bändert mit c, aussen, saum (Eichelhäher). `nach: i => ({…})` ändert einzelne Federn, i = 0 innen |
| `schwanzfedern` | `alle`, `innen`, `aussen` oder Nummer 0 (Mitte) bis 5 (außen), Felder wie oben |
| `extra(o)` | eigener Code je Feder: `o.dx, o.dy` Lage zum Auge in Kopfmaßen, `o.x, o.y, o.z` Lage in der Vorlage, `o.Z.<zone>`, `o.oben`, `o.unten`, `o.zufall`, `o.rauschen(f)`, `o.auf(a, b, x)`, `o.misch([rgb], anteil)`, dazu `o.m` (Muster) und `o.schiller` |
| `wesen` | `klettern` (1 am senkrechten Stamm, −1 kopfunter), `gang` (`huepfen`, `laufen`), `schlag` (Flügelschläge je Sekunde), `wippen`, `zittern` (Schwanz), `faecher` (so weit geht der Schwanz im Sitzen höchstens auf), `gewichte` je Tätigkeit |
| `kleider` | Weibchen `w`, `winter`, `schlicht` und so weiter, nur Abweichungen |

Größere Singvögel brauchen einen kleinen, abgesetzten Kopf, sonst wirken sie wie ein Ei: etwa `kopf: .74, hals: [.45, .45], ruecken: .55, rumpf: [1.12, .8, .82]`.

## Dateien

| Datei | Zweck |
|---|---|
| `form.js`, `grund.js` | Körper aus verschmolzenen Ellipsoiden, setzt die Federn, schreibt `daten/<id>.bin`. `grund.js` hält die Vorgaben |
| `../../js/vogel3d.js` | Zeichnen: `Vogel3D.bild(gl, bin, federbild)`, `.haltung()` |
| `../../js/vogel3d-leben.js` | Bewegung: `Vogel3D.leben(saat, { art })`, `.weiter(sekunden)`, `.tu("singen")` |
| `federbild.py` | zeichnet das Federbild `federn.webp` |
| `buehne.js`, `vorschau.html` | Vorschau mit Stamm, Kamera, Knöpfen und Messung |
| `einbauen.js` | übernimmt gebackene Vögel gepackt in die App (`bilder/voegel/3d/`, mit `index.json`); mit Kennungen dahinter nur diese Vögel, alle anderen bleiben |
| `../../js/nah-vogel3d.js` | setzt den Vogel beim Heranzoomen ein (Maß, Fußpunkt, Stamm, Flug) |
| `pruefen.js` | Prüftafel einer Art |
| `umriss.js` | Umriss ohne Federn in Sekunden, zum Einstellen von Haltung, Hals und Rücken |
| `uebersicht.js` | viele Arten nebeneinander |
| `durchsicht.js` | je Art die wichtigsten Bewegungen in der Nahansicht nebeneinander |
| `blatt.js` | Bilderblatt der Startseite (Fernansicht) aus dem 3D-Modell, für alle Vögel |

- Nichts stammt aus einem Foto. Fotos dienen nur zum Vergleichen und gehören nicht ins Repo.
- Die Flügel werden beim Zeichnen immer vor den Körper geschoben (`koe` in `../../js/vogel3d.js`), deshalb schneiden sie ihn in keiner Bewegung. Bei Singvögeln liegt nur die Mitte des angelegten Flügels frei, Bug, Ober- und Unterkante stecken im Gefieder (aufgeplustert tiefer). Die Federn `wl` und `wr` in `vogel3d-leben.js` und `vogel3d-gross.js` lassen den Flügel mitatmen, nachfedern und ab und zu zurechtrücken. Prüfen in allen Haltungen: `node fluegel-pruefen.js bild.png <id> ...`.
- Sparen: `B.dichte` (1 bis 0,45) zeichnet weniger, dafür breitere Federn.
- Die Federn brauchen Kantenglättung (`antialias: true`), sonst flimmern sie.

## Bewegung je Art (freiwillige Werte in `wesen`)

- `schlag` unter 10: der Vogel fliegt mit scharfen Flügeln statt mit Schwirren.
- `gleiten`: Anteil Gleitflug (0 bis 1), zieht auch die Füße an.
- Im Flug setzt der Schwanz die Rückenlinie fort, das rechnet `Vogel3D.schwanzImFlug(art)` je Art aus. `schwanztief` (Vorgabe .07) senkt ihn etwas, `flugschwanz` gilt nur noch für große Vögel.
- `schwanz`, `hang`: Faktor auf die Schwanz- und Flügelbewegung im Sitzen, unter 1 bei langen Flügeln.
- `ruf`: Zahl rauer Rufe statt der Strophe des Zaunkönigs.
- `lied`: Art des Gesangs: `triller` (Zaunkönig), `strophe` (Vorgabe), `floete`, `meise`, `zilpzalp`, `fink`, `ammer`, `schwatz`, `fein`.
- `zucken`: 1 oder 2, zuckt ab und zu mit den Flügeln.
- `gewichte.knicksen`: Vorgabe 0. Nur setzen, wenn die Art wirklich knickst (Zaunkönig, Rotschwänze, Schmätzer, Wasseramsel, Rotkehlchen).
- Vorgaben: `schwanz` .3, `hang` .3, also ruhiger als beim Zaunkönig.

## Rückenlinie

- Hängt der Schwanz (`winkel` unter 0), legt `form.js` den Rücken als feste Linie an: gerade vom Hinterkopf bis zum Schwanzansatz. Bis zu ihr wird aufgefüllt, darüber abgeschnitten. Buckel, Kerbe oder Bürzelstufe können so nicht entstehen. Unten läuft der Bauch ebenso flach in den Schwanz.
- `gestalt.woelbung` (Vorgabe -.05, in cm der Vorlage) wölbt die Linie nach außen (+) oder innen (-). `ruecken` und `nacken` wirken dadurch kaum noch. Der Hals wird sichtbar mit -.2 bis -.34 und `kehle` um 0. Ohne das wirkt der Vogel dick und halslos.
- Putzen der Singvögel: Stellen in `PUTZ` (`js/vogel3d-leben.js`), je Mal zwei oder drei verschiedene. `plust` dabei klein halten (um .1), sonst stellt sich bei allen derselbe Federbuckel auf.
- `haltung` über 12 wird gestaucht (30 wird zu 20), sonst steht der Rücken fast senkrecht.
- Zaunkönig (Schwanz gestelzt) bleibt unberührt, die Wasseramsel fast.
- Mit `umriss.js` und einem Profilfoto prüfen.


## Große Vögel (alles außer Singvögeln)

Enten, Gänse, Taucher, Reiher, Störche, Greife, Eulen, Watvögel, Möwen, Hühner, Tauben, Spechte und Einzelgänger wie der Eisvogel: 113 Arten, mit Weibchen und anderen Kleidern 183 Vögel.
Sie laufen durch denselben Zeichner (`js/vogel3d.js`), haben aber einen eigenen Bäcker und ein eigenes Verhalten:

| Datei | Zweck |
|---|---|
| `gross.js` | backt aus den geprüften Datenblättern der Werkstatt (`tools/voegel/arten/`) die `.bin`-Datei. Körperlinie, Maße, Farben, Muster, Haltungen kommen von dort |
| `gross/<id>.js` | nur was in 3D anders sein soll: `module.exports = (alt, kleid, hilfen) => ({ ... })`, Felder bis in die zweite Ebene. Gilt für alle Kleider der Art, `kleid` ist `""`, `"w"`, `"winter"` ... |
| `js/vogel3d-gross.js` | Verhalten je Bautyp, `Vogel3D.leben` wählt es bei `art.gross` von selbst. Nach `vogel3d-leben.js` laden |
| `gross-pruefen.js` | Tafel einer Art, `--nah` Kopf von acht Seiten, `--tat gruendeln --dauer 7` Bildfolge einer Bewegung, `--foto ordner` Fotos darunter, `--viele bild.png id id:w ...` Übersicht, `--pose flug` |
| `gross-test.js` | rechnet jede Bewegung aller gebackenen Vögel durch |

Backen: `node gross.js <id> [kleid]`, alle auf einmal rund zweieinhalb Minuten (vier Aufrufe nebeneinander). Rund 5500 Federn und 0,4 MB je Vogel.

**Felder der Werkstatt**, die man in `gross/<id>.js` ändert (Aufbau: `tools/voegel/LIES_MICH.md`), alles in cm, Winkel in Grad:
`kette` (Körperlinie vom Schwanzansatz bis zum Scheitel: `[x, y, Radius, Breite zu Höhe]`), `plus` (Zusatzkörper), `schnabel`, `auge`, `bein`, `fluegel` (angelegter Flügel: `schulter`, `spitze`, `hoehe`, `ende`, `bogen`, `flanke`), `offen` (offener Flügel), `schwanz`, `farbe(p)`, `schwinge(gruppe, i, n, seite)`, `haltungen`, `schlag` (`amp`, `hub` in Grad).

**Feld `d3`**, nur für 3D: `farbtreue` (1 ist normal, kleinere Werte hellen das Bild auf), `feder` (Länge des Kleingefieders, 1 ist normal), `federn` (Ziel 5600), `mass`, `auge: { vor }`, `bau` (`schwimmer`, `steher`, `greif`, `eule`, `specht`), `lappen` (Schwimmlappen: Blässhuhn, Taucher), `schlag` (Flügelschläge je Sekunde), `gleiten` (0 bis .9, Anteil Segeln), `huelle` (hebt den angelegten Flügel um so viele Einheiten über das Gefieder, Enten .07), `wesen`. Dazu `fluegel.hd` (Höhe der Handdecken im angelegten Flügel, normal .055; Enten .004, sonst verdecken sie den Spiegel).

**Enten:** Die Körperform kommt aus `gross/_enten.js` (`form(alt, X, { typ, m, kopf, hals, ... })`): eine nach Fotos geformte Rumpflinie je Typ (`schwimm`, `tauch`, `saeger`), Größe `m` gegenüber der Stockente, Kopf in cm. Farben und Haltungen der Werkstatt werden umgerechnet, je Art bleiben wenige Zeilen.

**`d3.wesen`**: `gewichte` je Bewegung (0 schaltet ab), `kopfruck` (.12 bis .3, Kopfnicken beim Gehen und Schwimmen: Tauben, Hühner, Rallen), `schritt`, `schrittdauer`, `tempo` (Schwimmen), `picktempo`, `ruf` (Zahl der Rufe), `schnabelruf`, `vform` (Flügel beim Segeln angehoben, Bogenmaß: Weihen .35, Adler .05), `flugfaecher`, `radschlag`, `beinzug` (0 bis 1: wie weit das Knie beim Fliegen in den Rumpf rückt, klein bei langen Beinen, die weit nach hinten ragen). `d3.flugschmuck: true` legt Schmuckfedern (Schleppe des Kranichs, Segel der Mandarinente) im Flug an.
Bewegungen: `schauen`, `schwimmen`, `gruendeln`, `tauchen`, `fluegelschlagen`, `schwanzwackeln`, `schlafen`, `schreiten`, `picken`, `lauern`, `kopfwippen`, `kopfdrehen`, `blinzeln`, `putzen`, `schuetteln`, `strecken`, `trocknen`, `balz`, `rufen`, `klettern`, `klopfen`, `trommeln`, `wippen` (Flussuferläufer), `seihen` (Löffler), `ruetteln` (Turmfalke), `schleichen`, `pfahl` und `dommeln` (Rohrdommel, brauchen die gleichnamige Haltung in der Werkstatt), `fliegen`. Geknickst wird nirgends.
Für heimliche Reiher gibt es dazu in `wesen`: `ruht` (1: beim Schauen in die Haltung `ruhig` einziehen), `schenkel` (Dicke der Schenkel), `hoch` (Höhe in cm, damit die gestreckte Haltung in der Nahansicht ins Bild passt), `baumelt` (1: beim Abflug und Landen hängende Beine und langer Hals), `monate` (`{ dommeln: [2, 3, 4, 5, 6] }`: Bewegung nur in diesen Monaten). Gibt es die Haltung `schlucken`, schluckt der Vogel nach dem Zustoßen.

**Worauf Moritz achtet:** Rückenlinie vom Nacken bis zur Schwanzspitze in einem Zug, kein Buckel, kein Knick, kein abstehendes Hinterteil. Haltung wie auf Fotos. Kopfform der Enten. Echte, lebendige Augen, besonders bei Eulen. Immer auch von vorn und schräg ansehen. Bewegungen, die zur Art passen.
Vergleichsfotos liegen außerhalb des Repos und kommen nicht in die App.

Einbau in die App: `art.gross` ist 1, Maß `1 / art.mcm` cm je Einheit, Ausmaße in `art.box` (`[[x0, x1], [y0, y1]]`), Schnabelspitze `art.SPITZE`. Schwimmer brauchen `h.wasser` (setzt das Verhalten selbst), der Wasserspiegel ist y = 0. `Vogel3D.leben(saat, { art, wasser: false })` stellt Enten, Gänse und Möwen an Land.

- Weitere Fassungen einer Art: `module.exports.fassungen = { wasser: "" }` in `gross/<id>.js` backt zusätzlich `<id>-wasser` aus dem Kleid `""`. So gibt es den Kormoran stehend (`kormoran`) und schwimmend (`kormoran-wasser`). Die App lädt auf dem Wasser `-wasser` und in der Luft `-flug`, wenn es die Fassung gibt (Basstölpel: stehend, schwimmend, im Flug gestreckt).
- `bein.linie`: feine farbige Linie auf Lauf und Vorderzehen (Basstölpel).
- Klappbare Haube: Nutzt `zusatz(v, h)` im Werkstatt-Blatt `h.haube` (0 angelegt, 1 aufgestellt), backt `gross.js` vier Stellungen mit, `H.haube` klappt sie (Wiedehopf).
- Bleibt nach `wesen.gewichte` nur `fliegen` übrig, fliegt die Art dauernd und landet nie (Mauersegler).
- Spechte halten am Stamm immer die Haltung `sitz`, der Schnabel zeigt zum Holz.

### Flug der großen Vögel (gemeinsamer Code)

- `offen.knick = [vor, hand]`: Knick am Handgelenk. `vor` ist der Anteil der Armlänge, um den das Handgelenk vorsteht (Standard .05), `hand` die Drehung der Hand nach hinten in Grad (Standard 6).
- `Vogel3D.flugfuss(art)`: Ziel der Füße im Flug. Lange Beine (Lauf über 1.6) gestreckt nach hinten, kurze nach hinten unter den Schwanz. `Vogel3D.anzug(art)` zieht das Knie dafür in den Rumpf, der Schenkel verschwindet im Bauchgefieder (`uBein`).
- Halsfedern folgen der gebogenen Haut (`gelenk()` in `js/vogel3d.js`), nötig sind dafür keine Angaben im Datenblatt. Wo der Kopf auf dem Rücken aufliegt, verteilt `gross.js` die Halsglieder im Nacken weich, damit beim Strecken keine nackte Haut erscheint.
- Prüfen: `node gross-pruefen.js <id> --flug` zeigt vier große Ansichten, `--land` stellt Schwimmvögel an Land.
- `wesen.schlank`: Anteil, um den der Bauch im Flug flacher wird. Ohne Angabe rechnet `Vogel3D.schlank` ihn bei Schwimmvögeln und Stehern aus Höhe und Länge des Rumpfs.
- `nacken`: `gross.js` legt im Flug eine gerade Linie vom Hinterkopf an den Rücken, der Hals wird darauf eingeebnet und die Federn liegen an. `wesen.nacken: false` schaltet das ab. Bei eingezogenem Hals und bei Arten, die sich zum Fliegen um mehr als .6 (rund 35 Grad) nach vorn legen (Greifvögel, Eulen, Eisvogel), gibt es keine Linie und keinen automatisch flacheren Bauch.
- Der offene Flügel setzt mindestens auf 70 % der Rumpfhöhe an, tiefer stechen die inneren Armschwingen durch den Bauch.
- Übersicht genau von der Seite: `node gross-pruefen.js --ohne-backen --viele bild.png --pose flug --seite <ids>`. Test in Teilen: `node gross-test.js 1/4` bis `4/4`.

## Fernansicht: Bilderblatt aus dem 3D-Modell

Von Weitem zeigt die Startseite Einzelbilder, von Nahem das Modell. Damit beides derselbe Vogel ist, rechnet `blatt.js` alle Einzelbilder aus dem 3D-Modell. Nach jeder Änderung am Modell also immer drei Schritte:

1. backen: `node form.js <id> [kleid]` oder `node gross.js <id> [kleid]`
2. `node einbauen.js <id> …` (Nahansicht)
3. `node blatt.js <id> …` (Fernansicht; Kleid mit Bindestrich, `amsel-w`), 30 bis 120 Sekunden je Art, `SEITEN=4` rechnet vier zugleich

- Gibt es die Art schon in `index.json`, übernimmt `blatt.js` von dort Größe, Bildnamen und Zwischenbilder. `ZIEL=ordner` schreibt zum Ansehen woandershin (dort muss eine `index.json` liegen, notfalls `{}`), `ALT=datei` nimmt die Vorgaben aus einer anderen `index.json`.
- Große Vögel: Die Haltungen stehen in `tools/voegel/bilder.js`. `gross.js` schreibt sie nach `daten/<id>.bilder.json`, `NURBILDER=1 node gross.js <id>` nur diese Datei.
- Fassungen (`-wasser`, `-flug`) landen auf dem Blatt der Art, die passenden Bilder kommen aus ihrem Modell.
- Größere Blätter für den Fluss: `--nah`. Meldet `blatt.js` `RAND` oder `FEHLT`, ist ein Bild abgeschnitten oder nicht entstanden.

## Singvögel am Schilfhalm

`js/vogel3d-halm.js` setzt jeden Singvogel an einen senkrechten Halm: seitlich landen, mit gespreizten Beinen festhalten, klettern, Seite wechseln, singen, auffliegen. Der Halm gibt unter dem Gewicht nach. Arten im Schilf tragen im Datenblatt `wesen.halm: 1`, `wesen.halmneig` stellt den Körper steiler oder flacher.

- `node halm-pruefen.js bild.png <id> …` zeigt acht Ansichten, `--tat landen --dauer 1.9` eine Bildfolge, `film.mp4 <id> --film klettern@2,singen@4,auffliegen@8` einen Film.
- `node blatt.js <id>` backt das Bilderblatt der Startseite aus dem 3D-Modell (`<id>.webp`, `-d`, `-p`, Eintrag in `index.json`), etwa eine Minute je Art. `--nur-halm` legt für Arten mit altem Blatt nur `<id>-halm.webp` an. Die Namen der Bilder stehen oben in der Datei.
- `node einbauen.js <id> …` übernimmt nur diese Arten, ohne dass alle anderen gebacken sein müssen.
- Von Nahem: `js/nah-vogel3d.js` nimmt den Halm, wenn die Lage `halm` gesetzt hat (wahr oder `{ farbe, dunkel, neig }`).
