# Baumwerkstatt

Baut Bäume, Sträucher, Totholz und Steine der Landschaft Wald als räumliche Modelle und zeichnet sie einmal je Jahreszeit auf ein Blatt.
`motor.js` Baum, Äste, Laub, Bühne mit Sonne und Schatten · `arten.js` alle Arten · `zeigen.js` ansehen · `backen.js` fertige Bilder für die App.

## Ansehen
```
export NODE_PATH=/opt/node22/lib/node_modules
node zeigen.js /tmp/x.png herbst             # alle Arten
node zeigen.js /tmp/x.png winter kiefer      # nur eine
```

## Eine Art beschreiben
`ARTEN[id] = [Bildpunkte je Meter, jahr => Baum]` in `arten.js`. Maße in Metern, Boden y = 0, die Sonne steht links oben vorn. Gibt die Funktion nichts zurück, fehlt die Art in dieser Jahreszeit.

## In die App bringen
`node backen.js [jahreszeit …]` schreibt `bilder/wald/<jahreszeit>.webp` (Computer), `<jahreszeit>-k.webp` (Handy) und das Verzeichnis `BLATT` in `js/szene-wald.js`. `BLATT` nie von Hand ändern. Wo ein Baum steht, bestimmen `js/szene-wald.js` und die Lage in `js/szene-grund.js`.

## Totholz aus der Nähe
`node nah.js` backt Baumstumpf und liegenden Stamm groß (`bilder/wald/nah-…webp`, Verzeichnis `NAH` in `js/szene-wald.js`). Darauf sitzen Vögel beim Heranzoomen. Nach Änderungen an diesen beiden Modellen neu backen.
`python3 borke.py` rechnet die Kiefernborke (`bilder/wald/borke-kiefer.webp`) für Spechte am Stamm.

## Spechtbaum
`spechtbaum.js` beschreibt die alte Buche und die alte Fichte am Rand der Lichtung. `node backen.js specht [buche|fichte] [jahreszeit|nah|nah-winter|ast-fruehling|ast-sommer]` schreibt `bilder/wald/specht-…webp` und das Verzeichnis `BAUM` in `js/szene-hoehle.js` (Bildmaße, Umriss des Stamms je 10 cm, Oberkante des Asts, auf dem die Jungen sitzen). `BAUM` nie von Hand ändern. Die Bilder `nah` und `ast` sind für das Heranzoomen. Ändert sich der Umriss, auch `spechtstamm()` in `js/szene-grund.js` anpassen, danach `node ../flaechen_farben.js`.

## Alpen
`alpen.js` beschreibt Zirbe, Lärche, Bergfichte, Latsche, Grünerle und Wetterbaum für etwa 1800 m Höhe (`ALPENARTEN`), je drei Altersformen und vier Jahreszeiten. Ansehen: `node zeigen.js bild.png herbst alpen laerche1`. `node netz.js <ordner> sommer,herbst [art …]` schreibt sie als Netz (PLY) für Blender, dort rechnet die Landschaft Licht und Verdeckung selbst.
