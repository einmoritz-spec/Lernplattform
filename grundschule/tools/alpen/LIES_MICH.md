# Bergwerkstatt

Rechnet die Landschaft „Berge“ der Startseite: hinten echte Felswände aus Höhendaten, vorn ein räumliches Modell (Blender) mit Matte, Felsen, See und Bäumen.
Heraus kommen Farbe, Sonnenlicht aus fünf Richtungen und Verdeckung als einzelne Bilder. `js/szene-alpen.js` verrechnet sie zur Uhrzeit.

## Quellen
- **Höhen**: Terrain Tiles (Mapzen, Registry of Open Data auf AWS), Format terrarium, Zoom 14. In Österreich stammen sie aus dem Digitalen Höhenmodell, „© offene Daten Österreichs, data.gv.at, CC BY 4.0“. Der Hinweis steht auch in den Einstellungen der Startseite unter „Berge“, bitte dort lassen.
- Verändert wurde: Gipfel gestaffelt, Überhöhung 1,45, feine Bänke und Rinnen ergänzt. Es ist also kein echtes Panorama des Wilden Kaisers.
- Felsen, Matte und Bäume sind eigene Modelle, keine Fotos.

## Aufbau
Alles läuft in `/tmp/alpen` (Dateien dorthin kopieren) mit einer Python-Umgebung `v` (`pip install bpy numpy scipy numba opencv-python-headless OpenEXR pillow`).
1. **Berge:** `python dem.py kaiser 47.5691 12.3157 3` und `python dem.py gosau 47.4949 13.5681 4`, dann `fein.py` (feiner, Bänke, Schutt), `staffeln.py` (Gipfel verschieden hoch), `gcc -O3 -march=native -fopenmp strahl.c -o strahl -lm` (ebenso `r.c` zu `r` für `blick.py`), `python pano.py 3900` und `python weit.py 47.545 13.53 132 1500 1.45 3900`, zuletzt `python farbe.py <bilder/alpen> 1.45`. `kamm.sh` macht den letzten Schritt und trägt `KAMM` und `MH` in `js/szene-grund.js` ein.
2. **Vordergrund:** `bash alle.sh m/f 1 8 breit-gruen breit-schnee` und `bash alle.sh m/f 1.2 8 handy-gruen handy-schnee` (`matte.py`, Bäume aus `gehoelz.py`, Farben in `baumfarben.json`). Dann `python pack.py m/f <bilder/alpen> 78` und `python einsetzen.py` (schreibt `MATTE` in `js/szene-grund.js`). Dann `python plaetze.py`: setzt die Vögel auf die sichtbaren Baumspitzen und streicht Plätze hinter Felsen und an senkrechten Kanten, sonst schweben sie vor den fernen Bergen.
   Zuletzt `python dinge.py`: liest aus den fertigen Masken, wo Felsen, Latschen und Bäume auf dem Bild stehen, und schreibt `dinge`. Danach richten sich freie Plätze, Umwege und was vor einem Tier liegt (`wege` in `js/szene-grund.js`). `--bild <ordner>` zeigt es als Bild.
   Danach den Herbst bunter färben: die vier Herbstbilder in einen anderen Ordner kopieren und `python herbstfarben.py <kopie> <bilder/alpen>` (nie zweimal auf dieselben Bilder).
3. **Sitzplätze zum Heranzoomen:** `bash nah4.sh` rechnet `ns-<fels|wand|zirbe|laerche|fichte>-<jahr>.png` (`nahsitz.py`, 10 Bildpunkte je cm, Felswand 8) und dasselbe mit `-n` (30 je cm, für ganz nah). `python nahpack.py` legt sie als WebP nach `bilder/alpen/nah-…`, `python nahanker.py` sucht darin den Platz der Füße und schreibt `BERG` in `js/nah.js`. Danach in der App ansehen: Der Vogel muss auf dem Stein oder dem Trieb stehen.
4. Danach die ersten Flächen prüfen (`FARBE.alpen`, von Hand gesetzt): `tools/test/startseite_laden_test.js`, „Farben passen“.

`baumprobe.py` zeigt Bäume einzeln, `mprobe.py` den Vordergrund ohne App, `blick.py` hilft beim Suchen eines Standorts.
