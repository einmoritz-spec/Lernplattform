# Tiere als Papierschnitt und Pixelbild

Alles liegt in `/root/t`. `tiere_stil.py` (Motor, NICHT ändern) nimmt das Bild der App als Vorlage, schneidet eine glatte Silhouette aus und legt Papierstücke darauf. Dieselben Stücke ergeben das Pixelbild. Du schreibst nur Daten: eine JSON-Datei `tiere_daten/<deine gruppe>.json`. Vorbilder: `tiere_daten/muster.json` (rotkehlchen, hirsch, stockente).

Ansehen: `python3 probe.py aus/<gruppe>/x.png art1 art2 art3` zeigt je Art: Vorlage mit Raster (Koordinaten!) | Papier | Pixel groß | klein. Höchstens 3 Arten je Bild. Flugbild: `art@0.0`.
Übersicht vieler Arten: `python3 uebersicht.py aus/<gruppe>/u.png [pose=0.0] art ...`. Danach das PNG mit Read ansehen.

## Ziel
Papier: sieht aus, als hätte jemand das Tier aus 5 bis 15 Stücken farbigem Karton geschnitten und geklebt. Klare, große, geschwungene Formen, kräftige etwas freundlichere Farben als im Foto, KEINE Tarnflecken-Kleckse. Jede Art muss an ihren 2 bis 4 wichtigsten Merkmalen sofort erkennbar sein.
Pixel: wie ein gut gemachtes Spielbild, wenige klare Farbflächen, Auge sichtbar, Merkmale noch bei 15 bis 30 Kästchen Breite lesbar. Nachbarfarben müssen sich deutlich unterscheiden.
Wichtig sind Form und Hauptmerkmale, nicht jeder Fleck.

## Felder je Form (Schlüssel = Dateiname ohne -p.webp, etwa "buchfink-w")
- `suche`: {"#Farbe im Vorbild":"#Papierfarbe", ...} 3 bis 6 Einträge. Jeder Bildpunkt geht zur ähnlichsten Farbe. Gilt auch für alle Flugbilder. `grund`: Schlüssel aus suche für das unterste Stück.
- `glatt`: 5 bis 14, Glättung der Farbflecken. `kante`: Glättung der Silhouette (Vorgabe 5; 3 für feine Kanten).
- `weg`: [{"pts":[...],"als":"<Schlüssel aus suche>"}] macht im Umriss alles einfarbig (gegen Kleckse). Große Flächen so beruhigen.
- `teile`: Liste, spätere liegen oben, alle werden auf die Silhouette beschnitten (außer `"frei":true`). Ruhig großzügig über den Rand zeichnen.
  - {"art":"form","pts":[[x,y],..],"farbe":"#..","eckig":true?,"dicke":0.8} geschlossene Fläche, Punkte werden zu einer weichen Kurve
  - {"art":"reihen","pts":Umriss,"von":[Wurzel],"bis":[Spitze],"farbe":[Spitze..Wurzel],"reihen":3,"breite":30,"lang":0.55,"form":"rund"|"spitz"} Federreihen am Flügel, spitz = Fell oder Stacheln
  - {"art":"strich","pts":Linie,"breite":8 oder [anfang,ende],"farbe"} Beine, Streifen, Binden, Augenstrich
  - {"art":"punkte","pts":[[x,y,radius],..],"farbe"} Tupfen, wenige und groß
- `auge`: [x,y,r] oder [x,y,r,"#Ringfarbe"] (Iris), auch Liste davon bei zwei sichtbaren Augen. Lage genau vom Raster ablesen, etwas größer als im Vorbild (r etwa 7 bis 14). Jedes Tier braucht ein Auge, auf dunklem Kopf mit hellem Ring.
- `umriss`: Liste von Formen/Strichen mit `pts` (und `breite`), ersetzt die Silhouette. Nur wenn die Vorlage schlecht ist. `bild`: "voegel/art:w0" anderes Einzelbild als Vorlage (Schlüssel in index.json).
- Kleider und Weibchen: {"wie":"buchfink","tausch":{"#alt":"#neu"},"suche":{...},"dazu":[weitere teile]}. Nur wenn Haltung und Lage gleich sind, in der Probe prüfen! Sonst eigene Daten.
- Flug (nur Vögel): "<art>@0.0" mit eigenen `teile` und `auge` (Koordinaten vom Raster der Probe `art@0.0`): naher Flügel als `reihen` deutlich vom Körper abgesetzt, ferner Flügel dunkler, Körper, Schnabel. Für alle übrigen Flugphasen "<art>@flug" mit suche/grund/glatt (ohne teile), wenn die Farben aus der Ruhelage dort falsch greifen. Kleider mit "wie":"<art>@0.0" und tausch.

## Regeln
- Flügel der sitzenden Vögel immer als eigenes Stück (`reihen`) mit 2 bis 4 Abstufungen. Ferne Beine dunkler als nahe.
- Beine bei Vögeln als `strich` in Beinfarbe, mindestens 8 breit.
- Reihenfolge: erst Silhouette und große Flächen, dann Flügel, Kopfzeichnung, Schnabel, Auge.
- Nur deine eigene JSON-Datei und `aus/<gruppe>/` schreiben. Kein git. Nichts nach /mnt. Keine anderen Dateien ändern.
- Python-Skript zum Schreiben der JSON ist erlaubt (in `aus/<gruppe>/`).
- Jede Form mindestens einmal selbst im Bild ansehen, Mängel beheben, am Ende Übersicht ansehen. Ehrlich berichten, was schwach bleibt.
