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
| `fluegel` | `l`, `spitz` (lange Handschwingen), `breit` (Armflügel, Schwalben .72), `g` (Größe des ganzen Flügels), `hoch`, `vor`, `fall` (Lage am Rumpf, üblich 0. Bei größeren Singvögeln etwa hoch .5, fall −.12, g 1.3. Negatives fall hebt die Flügelspitze an die Schwanzwurzel, unter −.2 steht der Flügel ab) |
| `schnabel` | `l`, `h`, `b`, `kegel`, `bogen`, `haken`, `kreuz`, `oben`, `unten`, `rand`, `spitze`, `spitzeab` |
| `auge` | `r`, `x`, `y`, `iris`, `ring` (nackter Rand), `lid` (Farbe beim Blinzeln) |
| `farben` | Zonen: ruecken, schulter, buerzel, oberschwanz, bauch, brust, flanke, steiss, hose, halsseite, kopf, kehle, wange, ohr, nacken, scheitel, stirn, zuegel, augenstrich, ueberauge, bart, kinn, ring. Spätere liegen über früheren. Fehlt eine, scheint die darunter durch |
| `muster` | je Zone `{ art, farbe, staerke, abstand, gross, freq }`, `art`: `baender`, `strich`, `tropfen`, `saum` |
| `schiller` | `{ ueberall: 0..1, <zone>: 0..1, a, b, schwanzA, schwanzB }`, Farben je nach Blickwinkel. Auch `{ staerke, farben: [a, b] }` |
| `schwinge.<gruppe>` | hand, arm, schirm, handdecken, daumen, grosse, mittlere, kleine, unter. Je `{ c, aussen, aussenstark, saum, saumbreit, spitze, spitzelang, basis, basislang, schiller, quer }`. `basislang` und `spitzelang` sind Anteile der Federlänge. `quer: 1` bändert mit c, aussen, saum (Eichelhäher). `nach: i => ({…})` ändert einzelne Federn, i = 0 innen |
| `schwanzfedern` | `alle`, `innen`, `aussen` oder Nummer 0 (Mitte) bis 5 (außen), Felder wie oben |
| `extra(o)` | eigener Code je Feder: `o.dx, o.dy` Lage zum Auge in Kopfmaßen, `o.x, o.y, o.z` Lage in der Vorlage, `o.Z.<zone>`, `o.oben`, `o.unten`, `o.zufall`, `o.rauschen(f)`, `o.auf(a, b, x)`, `o.misch([rgb], anteil)`, dazu `o.m` (Muster) und `o.schiller` |
| `wesen` | `klettern` (1 am senkrechten Stamm, −1 kopfunter), `gang` (`huepfen`, `laufen`), `schlag` (Flügelschläge je Sekunde), `wippen`, `zittern` (Schwanz), `gewichte` je Tätigkeit |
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
| `einbauen.js` | übernimmt gebackene Vögel gepackt in die App (`bilder/voegel/3d/`, mit `index.json`) |
| `../../js/nah-vogel3d.js` | setzt den Vogel beim Heranzoomen ein (Maß, Fußpunkt, Stamm, Flug) |
| `pruefen.js` | Prüftafel einer Art |
| `umriss.js` | Umriss ohne Federn in Sekunden, zum Einstellen von Haltung, Hals und Rücken |
| `uebersicht.js` | viele Arten nebeneinander |

- Nichts stammt aus einem Foto. Fotos dienen nur zum Vergleichen und gehören nicht ins Repo.
- Die Flügel werden beim Zeichnen immer vor den Körper geschoben (`koe` in `../../js/vogel3d.js`), deshalb schneiden sie ihn in keiner Bewegung.
- Sparen: `B.dichte` (1 bis 0,45) zeichnet weniger, dafür breitere Federn.
- Die Federn brauchen Kantenglättung (`antialias: true`), sonst flimmern sie.

## Bewegung je Art (freiwillige Werte in `wesen`)

- `schlag` unter 10: der Vogel fliegt mit scharfen Flügeln statt mit Schwirren.
- `gleiten`: Anteil Gleitflug (0 bis 1), zieht auch die Füße an.
- `flugschwanz`: Schwanzhöhe im Flug, sonst -.52.
- `schwanz`, `hang`: Faktor auf die Schwanz- und Flügelbewegung im Sitzen, unter 1 bei langen Flügeln.
- `ruf`: Zahl rauer Rufe statt der Strophe des Zaunkönigs.
- `lied`: Art des Gesangs: `triller` (Zaunkönig), `strophe` (Vorgabe), `floete`, `meise`, `zilpzalp`, `fink`, `ammer`, `schwatz`, `fein`.
- `zucken`: 1 oder 2, zuckt ab und zu mit den Flügeln.
- `gewichte.knicksen`: Vorgabe 0. Nur setzen, wenn die Art wirklich knickst (Zaunkönig, Rotschwänze, Schmätzer, Wasseramsel, Rotkehlchen).
- Vorgaben: `schwanz` .3, `hang` .3, also ruhiger als beim Zaunkönig.

## Rückenlinie

- Hängt der Schwanz (`winkel` unter 0), legt `form.js` den Rücken als feste Linie an: gerade vom Hinterkopf bis zum Schwanzansatz. Bis zu ihr wird aufgefüllt, darüber abgeschnitten. Buckel, Kerbe oder Bürzelstufe können so nicht entstehen. Unten läuft der Bauch ebenso flach in den Schwanz.
- `gestalt.woelbung` (Vorgabe -.05, in cm der Vorlage) wölbt die Linie nach außen (+) oder innen (-). `ruecken` und `nacken` wirken dadurch kaum noch.
- `haltung` über 12 wird gestaucht (30 wird zu 20), sonst steht der Rücken fast senkrecht.
- Zaunkönig (Schwanz gestelzt) bleibt unberührt, die Wasseramsel fast.
- Mit `umriss.js` und einem Profilfoto prüfen.
