# Libellen in 3D

`js/libelle3d.js` rechnet drei Männchen live mit WebGL 2: `koenigslibelle` (Große Königslibelle, Anax imperator), `azurjungfer` (Hufeisen-Azurjungfer, Coenagrion puella) und `heidelibelle` (Blutrote Heidelibelle, Sympetrum sanguineum). Keine Bilddateien, keine Bibliothek. Das Adernetz zeichnet der Code beim ersten Aufruf auf eine Leinwand und gibt es als Textur weiter. **Noch nirgends eingehängt.**

- `vorschau.html` im Browser öffnen: ziehen dreht, Rad zoomt, Knöpfe für Art, Ansitz, Patrouille, Halt.
- `node pruefen.js [ordner] [werte|ansichten|klein|flug|start|tafel] [nur=azurjungfer]` misst und zeichnet Bilder (`NODE_PATH=$(npm root -g)`).

## Einbau

```js
const T = Libelle3D.neu(gl, "koenigslibelle", { fein: 2048 }); // Breite des Adernetzes: 2048 zum Heranzoomen, 512 für die Landschaft
const L = Libelle3D.leben("koenigslibelle", saat, { tun: "ansitz", halm: [0, 1, 0], dick: .35, feld: [70, 17, 23] });
T.zeichne(L(t), { V, auge, linse, hoehe, licht });              // t in Sekunden
T.weg();                                                        // Puffer und Texturen löschen, Programme bleiben
```

**Maß:** 1 Einheit ist 1 cm in Lebensgröße (`ARTEN[id].laenge`, `.spann`). Blick nach +x, oben +y, rechte Seite +z.

**Sitzpunkt:** Der Ursprung [0, 0, 0] liegt auf der Achse des Halms. `halm` ist seine Richtung nach oben (nur in der Ebene x, y neigen, höchstens etwa 25°), `dick` sein Durchmesser in cm (Vorgabe 4,5 % der Körperlänge). Königslibelle und Azurjungfer hängen auf der Seite −x am Halm, er läuft nach oben und unten weiter. Die Heidelibelle sitzt obenauf: Dort ist der Ursprung die **Spitze** eines senkrechten Halms. Die sechs Füße liegen auf seiner Oberfläche. Schwankt der Halm, das ganze Tier verschieben: `V` mit der Bewegung des Sitzpunkts malnehmen und `auge` ebenso zurückrechnen. `T.punkte(H)` nennt Kopf, Brust, Ende und Füße im Raum. Drehen zur anderen Seite: über die Kamera.

**Haltung `H`** (Winkel im Bogenmaß): `ort`, `gier`, `nick`, `roll` Lage der Brust · `kd`, `kn`, `kr` Kopf drehen, heben, neigen · `hinter`, `krumm`, `seit` Hinterleib heben, krümmen, zur Seite · `v`, `h` Flügel vorn und hinten [Pfeilung, Heben, Schlagebene, Verwindung] · `amp`, `phase`, `versatz`, `bel` Schlag, Versatz der Hinterflügel, Belichtung (1 ganzer Schlag, 0 kein Schleier) · `griff`, `fuss`, `achse` Beine. `sitzt(id, { halm, dick })` und `fliegt(id)` geben fertige Haltungen, `misch(a, b, w)` mischt zwei.

**Bild `K`:** `V` Blick mal Linse (16 Zahlen, spaltenweise, bringt cm in die Bildebene), `auge` Kamera in denselben Koordinaten, `linse` = 1 / tan(halber Bildwinkel), `hoehe` des Bilds in Bildpunkten (für Mindeststärke der Beine und Haare), `licht` wie `B` der Vögel: `sonne`, `sf`, `himmel`, `grund`, `hell`. Für Tageszeit und Wetter nur `licht` ändern.

**Zeichnen in ein vorhandenes gl:** Rahmenpuffer mit Tiefe und Kantenglättung, `viewport` und Löschen (0, 0, 0, 0) macht der Aufrufer. Ausgabe mit **eingerechneter Deckkraft** (premultiplied), weiter überblenden mit `blendFunc(ONE, ONE_MINUS_SRC_ALPHA)`. Erst feste Dinge (Halm) zeichnen, dann die Libelle, sonst fehlt der Halm hinter den Flügeln. Danach stehen `DEPTH_TEST` an, `BLEND` und `CULL_FACE` aus, Textur 0 und Programm sind verändert. Braucht `document` für die Leinwand. Keine Schatten auf den Boden.

**Leben:** `leben(id, saat, …)` gibt `t => H`, eine reine Funktion der Zeit: Uhr anhalten, springen, rückwärts, alles erlaubt. `ansitz`: sitzen, etwa vier von fünf Runden ein Rundflug, zurück auf denselben Punkt. `patrouille`: stehen, ruckartig wenden, weiter, Mitte ist der Ursprung. `feld` = [Breite, Höhe, Tiefe] des Flugraums in cm, `takt` Dauer einer Runde in s. Im Flug steht `amp` über 0,02, daran erkennt die Szene, ob der Platz gerade leer ist.

## Maße und Quellen

| | Länge | Spannweite | Quelle |
|---|---|---|---|
| Königslibelle | 7,8 cm | 10,8 cm | [DELTA](https://www.delta-intkey.com/britin/odo/www/imperato.htm): 7,3 bis 8,2 cm, Mittel 10,6 cm |
| Azurjungfer | 3,4 cm | 4,2 cm | [DELTA](https://www.delta-intkey.com/britin/odo/www/puella.htm): 3,0 bis 3,6 cm, Mittel 4,1 cm |
| Heidelibelle | 3,5 cm | 5,8 cm | [DELTA](https://www.delta-intkey.com/britin/odo/www/sanguine.htm): 3,1 bis 3,7 cm, Mittel 5,5 cm |

Queradern vor dem Knoten nach denselben Seiten (Königslibelle 18, Azurjungfer 2, Heidelibelle 8). Flügelschlag der Königslibelle 36,5 je Sekunde ([Rüppell 1989](https://cob.silverchair.com/jeb/article/144/1/13/5551/Kinematic-Analysis-of-Symmetrical-Flight)). Die Azurjungfer schlägt hier absichtlich langsamer (11 je Sekunde), damit man das Flattern sieht. Flugwege, Ruhezeiten, Beinlängen und Farben sind nach Fotos und Augenmaß gesetzt.
