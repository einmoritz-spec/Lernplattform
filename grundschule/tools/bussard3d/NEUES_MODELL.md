# Neues Tiermodell bauen, Grundlage Mäusebussard

Stand 31.12.2026. Der Mäusebussard brauchte rund zwei Stunden, davon 40 Minuten bis zur ersten Fassung. Der Rest waren drei Runden mit Fehlern, die mit dieser Anleitung vorher auffallen. Maß aller Dinge ist, was Moritz sagt: Form, Haltung und die wichtigsten Merkmale zuerst, nicht jeder Fleck.

## Welcher Weg

- **Verwandter Greif** (Rotmilan, Habicht, Adler): Ordner `tools/bussard3d` und die drei Dateien `js/bussard3d*.js` kopieren, umbenennen, Maße tauschen.
- **Anderer großer Vogel** (Reiher, Gans): dasselbe Gerüst. Achse, Gelenke, Kopf, Flügeltafeln und Verhalten neu.
- **Singvogel oder viele Arten auf einmal**: der Baukasten in `tools/vogel3d` ist schneller, siehe dort `LIES_MICH.md`.
- **Säugetier**: `tools/saeuger3d`. Von hier gelten nur Vorgehen und Fehlerliste.

Noch nicht allgemein: Dateinamen, der Kopf `bussard` in der Modelldatei, die Kennung in `einbauen.js` und `blatt.js` und die Weiche in `js/bussard3d-app.js` kennen nur diesen einen Vogel. Beim zweiten Modell als Erstes diese Stellen auf die Kennung der Art umstellen, `js/bussard3d.js` und `js/bussard3d-app.js` nicht zweimal in die App laden.

## Ablauf

1. **Fotos ordnen.** `python3 fotos.py tafel /tmp/alle.jpg fotos…`, einmal ansehen. Gebraucht werden: Seite stehend, Kopf von der Seite, Kopf von vorn, Schnabel offen, Flug von unten, von der Seite und von vorn, Landung. Fehlendes bei GBIF suchen (offene iNaturalist-Bilder, erst 500 kleine als Übersicht). Wikimedia sperrt schnell. Fotos nur zum Vergleich, nie ins Repo.
2. **Messen, bevor etwas gebaut wird** (Liste unten). Maßstab in Bildpunkten je cm aus der Körperlänge.
3. **Nackte Form.** Achse, Kopf und Beine in `koerper.js` und `kopfform.js`. Federn erst, wenn der Umriss neben dem Foto stimmt.
4. **Kopf.** Schnabel, Mundspalt, Auge, Lider in `kopf.js`. Hier schaut jeder zuerst hin.
5. **Gefieder.** Länge, Strich und Farbe in `gefieder.js`, Kopffarben in `kopffarbe.js`. Farben am Foto ablesen.
6. **Flügel und Schwanz.** Tafeln oben in `js/bussard3d.js`, jede Feder mit gefalteter und offener Lage.
7. **Bewegungen** in `js/bussard3d-leben.js`. Im Sitzen setzt eine Tätigkeit nur Ziele, Federn ziehen weich dorthin. Im Flug folgt der Vogel einer glatten Bahn, Neigung und Kurvenlage ergeben sich daraus. Verhalten der Art nachlesen, nicht vom Bussard übernehmen.
8. **Rundum prüfen:** `node zeigen.js /tmp/rund.png rundum` (20 Ansichten, etwa 10 Sekunden). Danach erst zeigen.
9. **Neben die Fotos stellen:** `python3 fotos.py neben ziel.jpg fotos… -- modellbilder…`, gleicher Blickwinkel, gleicher Ausschnitt. Dieses Bild bekommt Moritz mit der Vorschau zum Drehen.
10. **Einbauen:** `node form.js`, `node einbauen.js`, `node blatt.js`, `node ../portraet/backen.js <id>`, dann die Tests `bussard_test.js` und `heranzoomen_test.js` (mit `TEIL=4`).

Beim Feilen nur `node form.js` (7 Sekunden) und die betroffenen Ansichten rechnen. Schritt 10 einmal am Ende. Änderungen nur an `js/` brauchen kein `form.js`.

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

- Maße in cm, Blick +x, oben +y, rechte Seite +z, Boden y = 0.
- Der Körper ist ein Abstandsfeld: Kugeln und Kegel, weich verschmolzen. `form.js` macht daraus die Haut und setzt rund 4600 Federn mit Mindestabstand darauf.
- `knochen(p)` gibt für jede Stelle zwei Knochen und den Anteil: 0 Rumpf, 1 bis 5 Hals, 6 Kopf, 7 Unterschnabel, 8 und 9 Beine, 10 Schwanz. Haut, Federn, Augen und Schnabel müssen dieselbe Bindung haben.
- Jede Feder hat eigene Knochen an der Wurzel und an der Spitze und folgt so der gedehnten Haut.
- Flügel, Schwanz und Beine stehen nicht in der Modelldatei, `js/bussard3d.js` rechnet sie je Bild.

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
- **Ursache suchen:** In `js/bussard3d.js` die Federzahl (`zahl`) kurz auf 0 setzen, dann sieht man die nackte Haut. Einzelne Bewegungen auf 0 setzen zeigt, welche den Fehler macht.
- **Zufall im Schattierer** ganzzahlig rechnen. `sin` gibt auf Handys sichtbare Kanten.
- **Ungeprüft** sind Safari und das Tempo auf echten Handys.
