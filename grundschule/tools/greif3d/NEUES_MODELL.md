# Neues Tiermodell bauen, Grundlage Mäusebussard

Stand 31.12.2026, seit dem Umbau auf `tools/greif3d` mit einer Datei je Art. Der Mäusebussard brauchte rund zwei Stunden, davon 40 Minuten bis zur ersten Fassung. Der Rest waren drei Runden mit Fehlern, die mit dieser Anleitung vorher auffallen. Maß aller Dinge ist, was Moritz sagt: Form, Haltung und die wichtigsten Merkmale zuerst, nicht jeder Fleck.

## Welcher Weg

- **Greif:** eine Datei `arten/<id>.js`, als Kopie von `arten/maeusebussard.js`. Sonst wird nichts geändert: nicht `js/greif3d*.js`, nicht die Werkzeuge, nicht die Datei einer anderen Art.
- **Krähenvogel:** eine Datei `arten/<id>.js`, als Kopie von `arten/rabenkraehe.js`. Körper, Kopf, Schnabel, Flügel und Schwanz kommen aus `arten/_kraehen.js`, die Art nennt nur ihre Abweichungen (Liste im Kopf der Datei).
- **Eule, Specht, Taube, Hühnervogel, Segler:** genauso, Gerüst und Vorbild sind `_eulen.js` (`waldkauz.js`), `_spechte.js` (`buntspecht.js`, sitzt liegend auf dem Stamm), `_tauben.js` (`ringeltaube.js`), `_huehner.js` (`rebhuhn.js`), `_segler.js` (`mauersegler.js`, zeigt sich nur fliegend). Eisvogel, Wiedehopf, Kuckuck und Bienenfresser bauen auf `_kraehen.js` auf.
- **Anderer großer Vogel** (Reiher, Gans): dasselbe Gerüst, aber Achse, Gelenke, Kopf, Flügeltafeln und Verhalten neu.
- **Meise, Goldhähnchen, Kletterer, Fink, Ammer, Sperling:** eine Datei `arten/<id>.js`, als Kopie von `arten/blaumeise.js` (rundlich) oder `arten/buchfink.js` (gestreckt). Alles andere kommt aus `arten/_singvogel.js`: Liste der Maße im Kopf der Datei, Farben der großen Federn als Tabelle `vogel.fluegel({ … })`, Verhalten als Satz „singvogel“.
- **Säugetier**: `tools/saeuger3d`. Von hier gelten nur Vorgehen und Fehlerliste.
- **Schwimmvogel** (Ente, Gans, Taucher, Ralle): eine Datei `arten/<id>.js`, als Kopie von `arten/stockente.js`. Alles Gemeinsame kommt aus `arten/_schwimmer.js`, siehe Abschnitt „Schwimmvögel“ unten.

## Maßstab

Jede Art wird in **Bauplan-cm** gebaut: der Vogel ist immer rund 54 lang, wie der Bussard. Ein Bauplan-cm ist Körperlänge / 54 echte cm (`g`). Auf Fotos also: Bildpunkte je Einheit = Körperlänge im Bild / 54. So passen Kamera, Schatten, Federabstände und Flugbahnen ohne Weiteres für 33 wie für 115 cm. Die echten Maße stehen nur in `laenge_cm` und `spannweite_cm`; die halbe Spannweite in Einheiten ist `spannweite_cm * 27 / laenge_cm`.
Blick +x, oben +y, rechte Seite +z, Boden y = 0. In der Modelldatei haben Orte höchstens 40,9 (`form.js` warnt).

## Die Art-Datei

`module.exports = kleid => ({ … })`. `kleid` ist `""` oder `"w"`: `node form.js turmfalke-w` lädt `arten/turmfalke.js` mit `kleid = "w"`; Farben, Muster, Maße dann dort verzweigen (auch im GLSL-Quelltext). Der Rückgabewert:

| Feld | Inhalt |
|---|---|
| `name` | deutscher Name |
| `laenge_cm`, `spannweite_cm` | echte Maße. Daraus `g`, Blattgröße, Flugansichten |
| `mcm` | Einheiten der App je echtem cm. Aus dem Kopf der `<id>.v3d` übernehmen (`mcm`), sonst sitzt die Art in der App zu groß oder klein. Fehlt es dort (Art war vorher ein kleiner Vogel des Baukastens): 16 / `laenge_cm` |
| `bezug_cm` | nur bei sehr langem Schwanz (Elster): Länge, die 54 Einheiten entspricht, statt `laenge_cm`. Der Rumpf bleibt im Bauplan, der Schwanz ragt darüber hinaus. Halbe Spannweite dann `spannweite_cm * 27 / bezug_cm` |
| `saat` | Zufall für die Federn |
| `app` | `bau` („greif“); `box` [[x hinten, x vorn], [y unten, y oben]], `mitte`, `stand` (Ort des rechten Fußes), `spann` (halbe Spannweite), `schwanz` (Länge), alles in Einheiten; `wesen` { `gleiten` 0 bis 1, `gewichte` je Tätigkeit }. `box` rahmt Nahansicht und Sammlungsbild: bei langem Schwanz nach hinten erweitern (Spitze etwa `SCHWANZ.x - .7 * L`) |
| `K` | Körper: `SK` (Gelenke, mit `ACHSE` genau 9 Punkte), `feld`, `normal` (aus `B.feld(genau, KISTE)`), `KISTE`, `knochen(p, seite)`, `spalt(x)`, `WINKEL` |
| `auge(feld, normal)` | `ort`, `n`, `m`, `r`, `iris` [r, g, b], `pupille` |
| `schnabel(feld, normal)` | feste Netze { P, N, C, K, D }: Schnabel, Wachshaut, Mund, Rachen, Zunge, Lider. Netze mit `B.gitter(M)` |
| `kahl(p, auge)` | wo keine Federn stehen |
| `GF.laenge/abstand/strich/farbe` | Kleingefieder je Stelle: Länge, Mindestabstand, Richtung, Farbe und Muster |
| `GF.reihen(feld, normal)` | von Hand gesetzte Reihen (Schultern, Unterschwanzdecken) |
| `haut` | `h` Maschenweite, `tief(p)` wie weit die Haut unter den Federn liegt (negativ) |
| `mund` | `yMin` darunter nie Spalt, `innen(x, y, z)` hier keine Haut (im Schnabel), `kehlAb` x, ab dem die Kehle am Spalt nicht bläht |
| `fl` | Flügel: `ACHSE0`, `AD`, `AN` (angelegte Achse), `HM`, `HH`, `HB` (Hülle: Mitte, Höhe, Breite entlang der Achse), `FEDERN`, `SCHULTER`, `BUERZEL`, `p` . `BUERZEL`: eigene Farbgruppe für die Oberschwanzdecken (z. B. weißer Bürzel der Weihen): `fl.buerzelAr` oder je Eintrag `ar`, am besten 10, weil die Deckenreihen bis 8 zählen (ohne Angabe 4); im Muster dann `g<2.5 && ar>9.5` |
| `fl.FEDERN` | je Feder `g` Gruppe, `i`, `f`, `z` gefaltet {a, b: [u, w], h}, `o` offen {p: [x, y], w Winkel, L, h}, `B` halbe Breite, `finger` 1 = gefingert (**Zahl der Finger**), `weit`, `art`, `unter` |
| `fl.p` | nur bei anderem Flügelmaß: `hand` [x, y] Handgelenk (Bussard [-2, 19.5]), `knick`, `hd`, `wink`, `wende`, `twist`, `NY`, `schulter`, `faltX`, Grundwerte `FP` in `js/greif3d.js`. Lange Flügel wie in `arten/rotmilan.js` |
| `sw` | Schwanz: `richtung`, `oben`, `federn` [{ s Seite, k, w [zu, offen] Grad, z, dach [zu, offen], hoch [zu, offen], L, B, bi, zz, sw }]. Gabel: äußere L länger. Keil: mittlere länger. Stufen ebenso |
| `glsl` | `muster` (GLSL: setzt `c` der großen Federn je Gruppe `g`; Bänder, Endbinde, Bugfleck, Unterflügel) und `konst` (eigene Farben, eigene GLSL-Funktionen). Farben hier linear, nicht sRGB. `glanz` [r, g, b] (Farbe und Stärke des Federglanzes, ohne Angabe 1), `hornglanz` (Glanz des Schnabels, schwarze Schnäbel etwa .28), `rund`, `kerbe` (Umriss), `schaft`, `bauch`, `lid`, `atem`, `lauf` |
| `bein` | `farbe`, `kralle`, `knie`, `lauf` (Dicke), `sohle`, `zehen` [[Winkel, Länge]], `zehR`, `hinten`, `krallen`, `krallR`; `befiedert` null oder { bis Anteil des Laufs, reihen, rund, L, B, dick }, Farbe in `glsl.lauf` . Wahlweise in `befiedert`: `lang` (Längenfaktor), `hebt` (stärker abstehend, etwa 0 bis .4), beide Zahl oder Liste je Reihe, und `streu` (zufällige Längenstreuung, etwa .2) |
| `form` | Rumpf im Flug: `schmal` (9 × [oben, unten, seitlich]), `beuge` (9), `knieFlug`, `laufFlug` |
| `vh` | Verhalten, nur Abweichungen. Alle Schlüssel mit Grundwerten: `VH` in `js/greif3d-leben.js`, etwa `schlag`, `V`, `R`, `nick`, `flug.hub` (V-Haltung beim Segeln: erste Werte von `hub` und `hand`), `ruettel.anteil` (Turmfalke hoch), `dauerRuettel`, `rufen`, `putz`, `land` |
| `haken` | bleibt `{}`. Eigene Funktionen (`flugform(A, regler)`, `taten(werkzeug)`) stehen als Satz in `SAETZE` in `js/greif3d-leben.js`, die Art wählt ihn mit `vh.satz` (`falke`, `kraehe`, `singvogel`). Als Text im Modellkopf geht nicht, die Seite erlaubt kein `eval` |
| `schatten` | `r`, `mitte` des Schattenausschnitts; die Spannweite berücksichtigt `form.js` selbst |
| `kopfExtra` | weitere Felder im Modellkopf, sonst `{}` (nur der Bussard braucht `bussard: 1`) |
| `ansichten` | eigene oder geänderte Ansichten für `zeigen.js`: { name: [Blick um, von oben, Mitte, halbe Höhe, Haltung] }, etwa `fkopfs`, wenn der Kopf im Flug woanders sitzt . Die Flughaltung der Standbilder folgt sonst `vh.nick`, `vh.flug.kopf` und `vh.flugfuss` |

Auge (`auge` der Art): `r`, `iris`, `pupille` (Anteil); wahlweise `glanz` (Stärke der Lichtpunkte, ohne Angabe 1, Bussard .72) und `ring` [Farbe] mit `ringab` (Lederhautring um die Iris, ab welchem Radius, Bartgeier). Die Lichtpunkte rechnet der Motor in der Augenebene, sie bleiben aus jeder Richtung auf der Iris und verschwinden unter dem Lid. Lidfarbe: `lid` neben `schaft` und `bauch`. Prüfen mit `zeigen.js <id> bild.png augnah augnah3 augnahh augnahz`.

Sammlungsbild: Arten mit eigenem Modell sitzen auf einem dünneren Ast, dessen Schwanzende nach hinten wegläuft, damit der Schwanz frei hängt. Je Art änderbar: `vh.ast` = { `dick` (Faktor, ohne Angabe .72), `winkel` (Grad zur Bildebene, ohne Angabe -14) }.

Federfarben und Gefiederfakten der Art stehen als Gedächtnisstütze in `tools/vogel3d/gross/<id>.js` und `_greife-eulen.js`.

## Ablauf

1. **Fotos ordnen.** `python3 fotos.py tafel /tmp/alle.jpg fotos…`, einmal ansehen. Gebraucht werden: Seite stehend, Kopf von der Seite, Kopf von vorn, Schnabel offen, Flug von unten, von der Seite und von vorn, Landung. Fehlendes bei GBIF suchen (offene iNaturalist-Bilder, erst 500 kleine als Übersicht). Wikimedia sperrt schnell. Fotos nur zum Vergleich, nie ins Repo.
2. **Messen, bevor etwas gebaut wird** (Liste unten). Maßstab in Bildpunkten je cm aus der Körperlänge.
0. **Anlegen.** `cp arten/maeusebussard.js arten/<id>.js`, Name, Maße, `mcm`, `kopfExtra: {}`, Kopfkommentar.
3. **Nackte Form.** Achse, Kopf und Beine in Abschnitt 1 der Art-Datei. Federn erst, wenn der Umriss neben dem Foto stimmt.
4. **Kopf.** Schnabel, Mundspalt, Auge, Lider in Abschnitt 2. Hier schaut jeder zuerst hin.
5. **Gefieder.** Länge, Strich, Farbe und Kopffarben in Abschnitt 3. Farben am Foto ablesen.
6. **Flügel und Schwanz.** Abschnitt 4 (Tafeln, jede Feder mit gefalteter und offener Lage) und 5 (Muster).
7. **Bewegungen** über `vh`, bei Bedarf mit eigenem Satz (`vh.satz`, Abschnitt 6). Im Sitzen setzt eine Tätigkeit nur Ziele, Federn ziehen weich dorthin. Im Flug folgt der Vogel einer glatten Bahn, Neigung und Kurvenlage ergeben sich daraus. Verhalten der Art nachlesen, nicht vom Bussard übernehmen.
8. **Rundum prüfen:** `node zeigen.js <id> /tmp/rund.png rundum` (20 Ansichten, etwa 10 Sekunden). Danach erst zeigen.
9. **Neben die Fotos stellen:** `python3 fotos.py neben ziel.jpg fotos… -- modellbilder…`, gleicher Blickwinkel, gleicher Ausschnitt. Dieses Bild bekommt Moritz mit der Vorschau zum Drehen.
10. **Einbauen:** `node form.js <id>`, `node einbauen.js <id>`, `node blatt.js <id>`, `node ../portraet/backen.js <id>` (Weibchen ebenso mit `<id>-w`), dann die Tests `bussard_test.js` und `heranzoomen_test.js` (mit `TEIL=4`).

Beim Feilen nur `node form.js <id>` (7 Sekunden) und die betroffenen Ansichten rechnen. Schritt 10 einmal am Ende. Auch Flügel, Muster und Verhalten stehen in der Modelldatei, nach jeder Änderung an der Art also `form.js`.

## Was gemessen wird

Immer als Verhältnis, nie nach Gefühl. Kopffotos aus der Nähe verzerren, deshalb zwei Fotos nehmen.

| Maß | Mäusebussard |
|---|---|
| Körperlänge, Spannweite | 54 cm, rund 122 cm |
| Rumpfhöhe im Flug zu Körperlänge | etwa 1 zu 5 |
| Mundbreite zu Kopfbreite, von vorn, offen | Foto .35, Modell .40 |
| Schnabelbreite zu Kopfbreite, von vorn | .17 |
| Mundwinkel, von der Seite | unter dem vorderen Augenrand, nicht dahinter |
| Auge | Halbmesser 1,06 cm, unter einem Wulst, leicht nach vorn gerichtet |
| Öffnung beim Rufen | .54 im Bogenmaß |
| Flügelschlag | 2,7 je Sekunde, Bremsschläge beim Landen 3,9 |

## Wie es zusammenhängt

- Der Körper ist ein Abstandsfeld: Kugeln und Kegel, weich verschmolzen. `form.js` macht daraus die Haut und setzt rund 4600 Federn mit Mindestabstand darauf.
- `knochen(p)` gibt für jede Stelle zwei Knochen und den Anteil: 0 Rumpf, 1 bis 5 Hals, 6 Kopf, 7 Unterschnabel, 8 und 9 Beine, 10 Schwanz. Haut, Federn, Augen und Schnabel müssen dieselbe Bindung haben.
- Jede Feder hat eigene Knochen an der Wurzel und an der Spitze und folgt so der gedehnten Haut.
- Flügel, Schwanz und Beine sind keine festen Netze: `js/greif3d.js` rechnet sie je Bild aus den Tafeln im Modellkopf.

## Fehler, die Moritz finden musste

| Was er sah | Ursache | Lösung |
|---|---|---|
| Augen im Körper, Schnabel lose beim Putzen und im Flug | Kopffedern nur zu 92 % am Kopfknochen, Augen zu 100 % | Schädel ist ein starres Stück (`starr` in `knochen`) |
| Kopf geht beim Putzen in den Körper | Hals dreht nur, weicht nicht aus | Kopf nach vorn und zur Seite schieben (`hv`, `hs`), Kehlseite gibt nach (`BEUGE`) |
| Im Flug „komisch dick“ | Sitzform im Flug weiterbenutzt | `schlank`: Rumpf und Hals schmaler, Schenkel angelegt, Füße unter dem Schwanz |
| Zwei Stummel auf dem Rücken im Flug | Fersen stachen durch den Rumpf | Knie höher, Lauf im Flug kürzer, Ferse zum Schwanz |
| Gelbe Linien starr beim Rufen | Mund war nur aufgemalt | Haut am Spalt aufschneiden, Lippe oben am Schädel und unten am Kiefer, hohler Rachen, Zunge |
| Mund riesig | Lippe folgte dem dicken Gesicht | Gesicht zum Schnabel hin einschnüren (`schmal`), Öffnung kleiner |
| Landung „lächerlich“ | nur Gleiten und Absetzen | tief heran, hochziehen, Bremsschläge schräg nach vorn, Schwanz gefächert, Füße fassen zuerst, Beine federn, Flügel falten zuletzt (`LAND`) |

## Weitere Fallen

- **Hals beim Rufen:** Kopf weit vorstrecken reißt vorn an der Kehle Lücken zwischen die Federn. Bewegung klein halten und Federn direkt unter dem Schnabel kurz (`laenge`). Die Bindung der Kehle an Kopf und Hals nicht glätten, das gibt im Flug abstehende Federn.
- **Dunkle Striche im Rachen:** Hautränder stechen durch den Mundboden. `form.js` legt sie hinter der Lippe tiefer.
- **Nach jeder Änderung am Hals den Flug ansehen** (`fkopfs`, `fkopfu`), nach jeder am Kopf auch das Putzen. Was im Sitzen hilft, bricht oft im Flug.
- **Ursache suchen:** In `js/greif3d.js` (nur zur Probe) die Federzahl (`zahl`) kurz auf 0 setzen, dann sieht man die nackte Haut. Einzelne Bewegungen auf 0 setzen zeigt, welche den Fehler macht.
- **Zufall im Schattierer** ganzzahlig rechnen. `sin` gibt auf Handys sichtbare Kanten.
- **Ungeprüft** sind Safari und das Tempo auf echten Handys.

## Krähenvögel, was dabei auffiel

- Schwarz ist nicht Marineblau: Grundton fast neutral, Blau nur im Glanz. Auf Foto und Modell denselben Fleck vergleichen.
- Farbgrenzen (Brust und Bauch der Elster, Mantel der Nebelkrähe) nach dem Ort der Feder entscheiden und die Federn dort kürzen, sonst fransen sie aus.
- Zusammenhängende Felder (Schulterfleck der Elster) als eigene dichte Federlage bauen.
- Verhalten: `vh.satz: "kraehe"` (Rufen mit Verbeugung, Picken nur am Boden, Schnabelwetzen nur auf dem Ast), `vh.schwanzwippen` (Häufigkeit) für Elster und Häher.
- Ob eine Art in der Vogelschau am Boden steht, sagt `BODEN` in `js/vogelschau.js`, für die Sammlung `BODEN` in `tools/portraet/arten.js`.

## Landvögel, was dabei auffiel
- **Eigene Kopfform messen.** Der Eisvogel mit dem runden Krähenkopf sah „ganz komisch“ aus (Moritz). Weicht der Umriss vom Grundkopf ab, Scheitel, Stirn und Kinn am Foto ausmessen und als `schaedel(p, bau)` angeben, dazu `achsekopf` (Übergang vom Hals in den Kopf). Beispiel `eisvogel.js`.
- **Aufstellbare Haube:** Federn bekommen einen Wert `haube` (0 bis 1, von vorn nach hinten), die Art `haube: { von, bis, winkel }`. Bewegt wird sie mit `haube` in der Haltung. Beispiel `wiedehopf.js`.
- **Sonderbilder** (Schritte, Balz, Fisch im Schnabel, Sturzflug) stehen in `blatt-land.js`, die der Wasser- und Watvögel in `blatt-ufer.js`. Gerechnet wird nur, was der Eintrag in `bilder/voegel/index.json` schon hat, fehlt eins, bricht `blatt.js` ab.
- **Spechte:** `blatt.js` nennt am Ende die Kopfmitte. Diese Werte gehören in `js/szene-hoehle.js` (`kopf`), sonst schaut der Vogel neben dem Loch heraus.
- **Bodenvögel** in `js/vogelschau.js` bei `BODEN` eintragen, sonst sitzen sie auf dem Ast.
- **Augen der Eulen:** immer `rund: 1` angeben (`_eulen.js`). Ohne das ist die Iris 0,77 cm groß, egal wie groß das Auge ist, und um sie bleibt ein breiter dunkler Ring („echt off“, Moritz). Die Augen schauen fast nach vorn (`augenrichtung` z um .17), `augevor` hebt sie so weit heraus, dass der Rand rundum frei liegt. Die Pupille am Foto messen: bei Tag gut die Hälfte der Iris, also `pupille` .66 bis .70 (im Bild rund 0,9-mal so groß), .46 wirkte „zu klein“ (Moritz). Von vorn (`kopfv`) und ganz nah (`augnah3`, `augnahz`) prüfen.


## Ufervögel (Watvögel, Möwen, Seeschwalben, Reiher, Störche), was dabei auffiel

Gerüst `arten/_ufer.js`, je Art eine kleine Datei. Es liest das alte Blatt aus `tools/vogel3d/gross` (Umriss, Farben, Maße) und macht daraus Körper, Kopf, Flügel und lange Beine. Alle Stellschrauben stehen im Kopf der Datei. Verhalten: Satz `ufer` in `js/greif3d-leben.js` (picken, stochern, säbeln, lauern und zustoßen, klappern, Pfahlstellung, dommeln, wippen, knicksen, einbeinig schlafen), auf dem Wasser Satz `schwimmer`.

- **Hals im Flug:** Reiher ziehen ihn ein, Störche, Kraniche und Löffler strecken ihn (`hals`, `hebung`). `vh.halslang` begrenzt die Kopfbewegung, sonst reißt der Hals.
- **Kopf zum Boden:** den Abstand rechnen lassen (`hin()` im Satz `ufer`), feste Werte passen nur zu einer Beinlänge. Der Rumpf neigt sich, bis der Hals reicht (`vh.pick.nick`), dann gehen die Beine in die Knie.
- **Farbtafel:** große Federn bekommen ihre Farbe aus einer kleinen Bildtafel im Modell (`tafel`), so lassen sich Muster je Feder mit `feder()` beschreiben, ohne Schattierer zu schreiben. Weiß leicht warm halten, sonst wirkt es bläulich.
- **Möwen** stehen an Land auf 0 und sinken im Wasser um `wl` ein. `bau` ist dann `schwimmer`.
- **Tätigkeiten streichen** (`null` im Satz) nur, wenn sie sonst niemand aufruft. Der Test spielt alle samt Landung durch: `node ../test/ufervoegel_test.js [art … | alle]`, mit `BILDER=<ordner>` je Art ein Bogen.
- **Fernbilder:** Schritte, Lauern, Zustoßen, Schwimmen, Hudern und Fisch im Schnabel macht `blatt-ufer.js`. Zweite Blätter: `node blatt.js graureiher --eintrag graureiher-nah`. `ZIEL=<ordner>` je Art ein eigener Ordner, dort sperrt niemand die `index.json`.
- Augen von vorn nicht zu sehen (Schnepfen): Der Kopf war eine Kugel, das Auge lag hinter der Mitte. Lösung in `_ufer.js`: `kopfform` (lang, schmal, Stirn und Kinn flacher), dazu `augvor` und `augheb` für die Lage des Auges. Immer `kopfv` neben ein Foto von vorn legen.
- Buckel im Flug kommt von einem dünnen, steil stehenden Hals. Kette kurz und schräg nach vorn bauen, Neigung des Schnabels im Flug mit `kopfheben`. `flugs` prüfen.
## Singvögel, Form und Farbe

- Farben am Foto ablesen (weiches Licht) und so eintragen, `_singvogel.js` gleicht Helligkeit und Sättigung des Zeichners aus.
- Zuerst `achse` (Umriss), `kopfmitte` und `kopf`, dann `aufrecht` für die Haltung. Kleine Vögel sind Kugeln: Rumpfhöhe bei der Blaumeise 19, beim Buchfink 15 von 54 Einheiten. Vom Bein ist nur wenig zu sehen.
- `kopffarbe` gilt bis auf die obere Brust hinunter und muss dort Brust-, Rücken- und Nackenfarbe selbst zurückgeben, sonst franst ein Kragen aus.
- Kopfform vor den Farben prüfen, von der Seite, schräg und genau von vorn: Schädel rund und breit, Stirn fällt schräg zum Schnabel ab, Kehle voll. Ein eckiger oder schmaler Kopf fällt sofort auf (Blaumeise, erste Fassung). Dafür in `_singvogel.js`: `kopfbreit`, `kopfhoch`, `winkel` (Mundwinkel), `kehle` (0 bis 1, volle Kehle, die fest am Schädel sitzt), `kopfweit` (wie weit Kopffedern dem Schädel folgen, bei Latz und Kragen größer).
- Linien am Kopf (Augenstreif, Bartstreif) als Linienzug mit Abstand, siehe `zug` in `blaumeise.js`.
- Flügelbinden: Es ist nur das hintere Drittel jeder Deckenreihe zu sehen, `spitzelang` also .12 bis .18. Reihen im Muster: ar 2 große, 3 mittlere, 4, 6, 7 kleine Decken, 5 Schulterfedern, 10 Bürzel.

## Singvögel, Verhalten

`vh.satz: "singvogel"` in der Art-Datei, mehr braucht es nicht. Der Satz bringt eigene Grundwerte mit (`SAETZE.singvogel.grund` in `js/greif3d-leben.js`), `vh` der Art nennt nur Abweichungen und hat Vorrang. Tätigkeiten: schauen, ruhen, singen, rufen, huepfen oder laufen, picken (Boden), wetzen (Ast), putzen, schuetteln, strecken, bein, lockern, dazu nach Schalter picken auf dem Ast, knicksen, schwanzwippen, klettern. Häufigkeit und Abschalten über `app.wesen.gewichte`.

| Schalter in `vh` | Wirkung |
|---|---|
| `lied` | Strophe: `triller strophe floete meise zilpzalp fink ammer schwatz rohrsaenger knarren schwirren fein`, ohne Angabe `strophe` |
| `singen` { `offen`, `auf`, `kn`, `schwanz`, `plust` } | Schnabelöffnung, Aufrichten, Kopf hoch, Schwanz gestelzt (Zaunkönig .4), Gefieder |
| `rufen` { `offen`, `takt`, `n`, `kehle` } | 1 bis `n` kurze Rufe |
| `flink` 1 bis 3 (2.4) | Tempo aller Bewegungen, der Kopf springt bei 2.4 in 0,1 s. Drossel etwa 2, Meise und Goldhähnchen 3 |
| `laufen` (0) | größer 0: läuft am Boden Fuß vor Fuß, statt zu hüpfen (Stelzen, Pieper, Lerchen, Star 1). `schritt` { `weit`, `takt`, `hoch`, `nick` Kopfnicken, `neig` } |
| `huepf` { `weit`, `hoch`, `luft`, `pause`, `duck`, `schwanz` } | Hüpfer am Boden, auf dem Ast immer kleiner |
| `picken_ast` (0) | Häufigkeit des Hämmerns und Stocherns am Zweig (Meisen 1), auch für Kletterer am Stamm |
| `pick` { `kn`, `duck`, `tief` } | Kopfneigung, Ducken, Höhe der Schnabelspitze. Die Rumpfneigung rechnet sich aus den Gelenken, `tief` nur ändern, wenn der Schnabel den Boden verfehlt |
| `knicksen` (0) | Häufigkeit (Rotkehlchen, Zaunkönig, Steinschmätzer 2) |
| `schwanzwippen` (0), `wippweit` (.30) | Häufigkeit als eigene Tätigkeit, Ausschlag |
| `wippdauernd` (0), `wipptakt` (2.1) | dauerndes Wippen nebenbei, Stärke 0 bis 1 (Stelzen 1), Schläge je Sekunde |
| `schwanzzucken` (0) | kurze Rucke nebenbei, so viele in zehn Sekunden |
| `schwanzzittern` (0) | feines Zittern in Schüben, 0 bis 1 (Rotschwänze) |
| `fluegelzucken` (0) | 1 ein Flügel, 2 beide |
| `kopfunter` (0) | klettert auch mit dem Kopf nach unten (Kleiber) |
| `kletter` { `nick`, `duck`, `kn`, `weit`, `hoch`, `luft`, `pause`, `frei` } | Haltung und Rucke am Stamm. Der Schwanz legt sich von selbst an die Rinde |
| `bogenflug` 0 bis 1 (0), `bogentakt` (.62 s), `bogenhub` (26) | schlagen, Flügel anlegen, durchsacken: Finken, Stelzen 1, Meisen .7, Drosseln .3 |
| `gleitflug` 0 bis 1 (0) | in der Pause offene Flügel (Star). Der größere der beiden Werte gilt |
| `schlag` (11), `schlagAbflug`, `bremsschlag` | Schläge je Sekunde, höchstens 14, sonst flimmert es |
| `V`, `V2`, `R`, `hoehe` | Tempo, Kreis und Höhe der Runde, `duck` und `abtempo` Abheben, `landtempo` Landung (Bussard 1, hier 2.3), `land` Tafel der Landung |

Immer an die Art anpassen: `nick` (Rumpf waagerecht im Flug), `flugfuss`, `beinMax`, `bein`, `putz`, `flug.kopf`, wie bei Greifen und Krähen. Kletterer: `app.wesen.klettern: 1` (Kleiber -1: +x zeigt am Stamm nach unten). Läufer nur über `vh.laufen`.
Ort: Ohne `raum` (Heranzoomen, Werkzeuge) bleibt der Vogel auf der Stelle, hüpft selten und klettert nicht. Die Vogelschau gibt Raum mit. Knopfnamen stehen in `TATEN` in `js/vogelschau.js`.
Ansehen: `node film.js <id> --bogen <ordner>` nimmt die Szenen der Singvögel von selbst, einzeln `huepfen huepfast laufen picken pickast klettern auf bogenflug ab abboden singen wetzen knicksen wippen`.

## Bilder für die Startseite

- `blatt.js` malt Kletterer mit `wesen.klettern: 1` (Baumläufer, Mauerläufer) von selbst senkrecht am Stamm, der Kleiber sitzt normal. `kohlmeise-w` und `sommergoldhaehnchen-w` haben kein eigenes Fernblatt.
- Arten am Halm haben ein zweites Blatt: `node blatt.js bartmeise --eintrag bartmeise-halm`.

## Drosseln, Schmätzer, Laubsänger, Stelzen, Würger, Schwalben und Verwandte

48 Arten mit 69 Kleidern auf einem Gerüst (der Zaunkönig bleibt auf Wunsch beim Baukasten): `arten/_drosseln.js` (alle Werte stehen im Kopf der Datei), Vorbild `arten/rotkehlchen.js`. Schwalben und Segler rufen es über `arten/_schwalben.js`.

- **Form zuerst:** `achse` sind acht Punkte vom Schwanzansatz zum Hals mit Halbmessern nach oben, unten und zur Seite. Wird die Haltung steiler, gehen `bug`, `flrichtung`, `schwanzrichtung`, `sk.SCHWANZ` und `sk.HALS_A` mit.
- **`nacken`** füllt die Kerbe zwischen Hinterkopf und Rücken (1 voll, 0 aus).
- **Kopf:** Schädel, Wangen und Stirn sind drei Kugeln, die weich ineinanderlaufen. Kein Höcker über dem Schnabel, Auge flach in einer Mulde, Mundwinkel nicht hinter dem Auge.
- **`vh.flugschwanz`** legt einen gestelzten Schwanz im Flug flach.
- Arten, die nur fliegen (Segler), haben in `index.json` keine Sitzbilder, `blatt.js` nimmt dann ein Flugbild für die große Fassung.

### Am Schilfhalm (`js/greif3d-halm.js`)

Rohrsänger, Blaukehlchen und andere sitzen seitlich am senkrechten Halm: landen, klettern, die Seite wechseln, singen, auffliegen. Die Nahansicht lädt die Datei nur, wenn der Vogel wirklich am Halm sitzt. Haltung je Art: `vh.halm` = { `neig` Schräge des Körpers (.52), `vor`, `seit` Lage der Hüfte zum Halm (5, 6.6), `oben`, `unten` Griffhöhen unter der Hüfte (-4.5, -10.5), `sing` zusätzliche Schräge beim Singen, `blick` Kopfdrehung vom Halm weg (.25) }.

### Fernbilder mit `blatt.js`

Es malt genau die Bilder, die der vorhandene Eintrag in `bilder/voegel/index.json` nennt. Der Eintrag muss also vollständig sein, bevor es läuft.

| Bilder | Bedeutung |
|---|---|
| `ha…`, `hb…`, `h0` bis `h7` | am Halm von vorn und von der Seite, Kurznamen |
| `x0`, `x1` | Schwanz ab und auf, bei Arten mit `vh.knicksen` ohne Wippen geduckt und aufrecht |
| `u0` bis `u5` | Rudern unter Wasser (Wasseramsel) |

Zweite Blätter einer Art: `node blatt.js bachstelze --eintrag bachstelze-nah`, ebenso `-halm`. Nach einer Änderung am Modell alle Blätter der Art neu backen.

## Schwimmvögel

- Vorbild ist `arten/stockente.js`, Maße und Farben als Abweichung von `arten/_schwimmer.js` (Liste im Kopf der Datei). Gebaut wird der **stehende** Vogel, `wl` ist die Höhe der Wasserlinie an ihm. Im Wasser sinkt er um `wl`, alles darunter wird abgeschnitten.
- Kleider: `node form.js stockente-w`, `stockente-schlicht`, `haubentaucher-winter` laden dieselbe Datei mit `kleid` = Rest der Kennung.
- Eine Funktion `farbe(o)` färbt jede kleine Feder nach Ort (`o.teil`, `o.u`, `o.v`, `o.p`, am Kopf `o.x`, `o.y` vom Auge aus). Grenzen an der Körperstelle festmachen, mit wenig Zufall (`z`, `r`), sonst fransen sie aus.
- Schnabel ganz aus Tabellen (`schnabelform`): flach und breit (Ente), hoher Keil (Gans), Dolch (Taucher), schmal mit Haken (Säger, Kormoran).
- Ansichten: `nass`, `nassl`, `nass3`, `nassv`, `nassh`, `nasso`. `zeigen.js` spielt Tätigkeiten im Wasser, mit Punkt davor an Land: `.picken:3:0:5:26`, `.schreiten:.6:0:5:26`.
- Verhalten: Satz `schwimmer` in `js/greif3d-leben.js` (schwimmen, picken, gründeln, tauchen, schlafen, Flügel schlagen, `vh.trocknen`, `vh.balz`). Ohne `ast` landet jeder Vogel von oben.
- Ruhender Hals möglichst wenig gebogen bauen, sonst gibt es im Flug Büschel. Lange Hälse: `sk: { HALS_LANG: true }`. Immer `flugs`, `fkopfs`, `gruendeln` oder `tauchen` ansehen.
- Haltung des Halses: `lehne` (Voreinstellung `[-1.5, -1.3]`) nimmt den Kopf zurück, damit Enten entspannt liegen. Bei langem Hals und stehenden Vögeln 0.
- Flügelspitzen im Sitzen: `spitzenlage` (Voreinstellung -1.1, Drehung `k` der Handschwingen). Ohne sie stehen die Spitzen wie Paddel ab.
- Weiße Vögel: `ansatz` höher (Schwäne .84, Säger .7) und längere Rumpffedern, sonst wirken sie gesprenkelt.
- Im `muster` trennt `falt` die offene von der gefalteten Feder. Eigene Schulterfedern brauchen `h` um 1.3 bis 1.5, sonst verschwinden sie unter dem Rumpfgefieder.
- Der Schädel endet am Schnabelansatz. Zusätzliche Federn dort nur auf die Haut setzen (`feld(p)` nahe 0), sonst schweben sie als Ring davor.
- Fernbilder: `blatt.js <id>`, dazu `blatt.js <id> --eintrag <id>-nah` für den Fluss. Hat die Art eine Fassung `-wasser` (Kormoran), kommen Schwimm-, Tauch- und Fischbilder von dort mit auf das Blatt.
- Prüfen: `node tools/test/schwimmvoegel_test.js alle` spielt je Art jede Tätigkeit samt Flug, Landung und Fisch durch.

Weicher drehen, tauchen und gründeln: `node zwischen.js <id>` trägt mehr Zwischenbilder in den Eintrag ein, danach `node blatt.js <id>` (und `--eintrag <id>-nah`).
