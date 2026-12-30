# Fische und Wassertiere aus der Nähe

Sechs Tiere für den Unterwasserteil der Flusslandschaft: Bachforelle, Äsche, Elritze, Groppe, Edelkrebs, Köcherfliegenlarve. Sie sind noch **nicht** in die Startseite eingebaut. Die acht einfachen Fische, die Vögel im Schnabel tragen, stehen weiter in `js/fisch3d.js`.

| Datei | Inhalt |
| --- | --- |
| `js/wasser3d.js` | Zeichnen: `Wasser3D.neu(gl, id, saat)` liefert `zeichne`, `schatten`, `weg` |
| `js/wasser3d-arten.js` | je Art ein Datenblatt mit Maßen in Metern, Form, Flossen, Zeichnung |
| `js/wasser3d-leben.js` | Verhalten: `Wasser3D.leben(id, {…})` mit `schritt(dt)`, `haltung()`, `lage()`, `tu(name)`, dazu `Wasser3D.schwarm` |
| `buehne.js`, `vorschau.html` | Vorschau unter Wasser, nur zum Ansehen |
| `pruefen.js` | Tafel mit festen Ansichten |
| `film.js` | Bild, Bilderbogen oder Film einer Szene |
| `packen.js` | Vorschau in eine einzige Datei |

## Benutzen
```
export NODE_PATH=$(npm root -g)
node pruefen.js tafel.png bachforelle groppe --ansicht seite,oben --kachel 900x340 --saat 7
node film.js groppe huschen.png --raster 4x2 --dauer 2 --taten 0.3:huschen
node film.js bachforelle teil0.mp4 --dauer 8 --taten 2:schnappen --teil 0/4
node packen.js /tmp/vorschau.html
```

## Was die Tiere tun
- Bachforelle und Äsche: `stehen`, `ziehen`, `schnappen`, `fliehen`. Sie stehen mit dem Kopf gegen die Strömung.
- Elritze: Schwarm, `fliehen`. Groppe: `liegen`, `huschen`. Edelkrebs und Larve: `ruhen`, `laufen`, der Krebs auch `drohen` und `fliehen`.
- Die Schwanzschläge folgen Messungen an Forellen (Webb u. a. 1984).

## Regeln
- Muster rechnet der Shader, es gibt keine Bilddateien. `saat` ändert die Zeichnung von Tier zu Tier.
- Der Zufall im Shader (`h1`) muss mit den Bits rechnen. Mit `fract` wurden manche Groppen fast einfarbig.
- Fotos dienten nur zum Vergleich und liegen nicht im Repo.

## Quellen
- Arten der Forellenregion: https://rp-giessen.hessen.de/sites/rp-giessen.hessen.de/files/2022-02/forellenregion_und_aeschenregion.pdf
- Edelkrebs: https://publikationen.sachsen.de/bdb/artikel/35402/documents/60538
- Schwimmbewegung: https://cob.silverchair.com/jeb/article/109/1/77/4184/The-Effect-of-Size-and-Swimming-Speed-on-Locomotor
