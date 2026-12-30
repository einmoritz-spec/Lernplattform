# Fische und Wassertiere aus der Nähe

Sechs Tiere für den Unterwasserteil der Flusslandschaft: Bachforelle, Äsche, Elritze, Groppe, Edelkrebs, Köcherfliegenlarve. Sie sind noch **nicht** in die Startseite eingebaut. Die acht einfachen Fische, die Vögel im Schnabel tragen, stehen weiter in `js/fisch3d.js`.

| Datei | Inhalt |
| --- | --- |
| `js/wasser3d.js` | Zeichnen: `Wasser3D.neu(gl, id, saat)` liefert `zeichne`, `schatten`, `weg` |
| `js/wasser3d-werk.js` | Web Worker, der die Netze abseits der Seite rechnet |
| `js/wasser3d-arten.js` | je Art ein Datenblatt mit Maßen in Metern, Form, Flossen, Zeichnung |
| `js/wasser3d-leben.js` | Verhalten: `Wasser3D.leben(id, {…})` mit `schritt(dt)`, `haltung()`, `lage()`, `tu(name)`, dazu `Wasser3D.schwarm` |
| `js/wasser3d-becken.js`, `js/fluss-wassertiere.js` | Zeichnen in die Flusslandschaft, Liste der Arten mit Monaten |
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
- Bachforelle und Äsche: `stehen`, `ziehen`, `schnappen`, `fliehen`. Im Fluss kommt die Strömung auf uns zu (`strom: [0, .28]`): Stehende Fische schauen schräg ins Bild hinein, beim Ziehen schwimmen sie quer in beide Richtungen. In der Vorschau läuft sie nach rechts.
- Elritze: Schwarm, `fliehen`. Groppe: `liegen`, `huschen`. Edelkrebs und Larve: `ruhen`, `laufen`, der Krebs auch `drohen` und `fliehen`.
- Die Schwanzschläge folgen Messungen an Forellen (Webb u. a. 1984).

## Flüssig bleiben
- Vor dem ersten Auftauchen `await Wasser3D.lade(gl, [["bachforelle", 266], …])` aufrufen (Länge auf dem Bildschirm in Gerätepunkten). Netze rechnet der Worker, die Shader übersetzt der Treiber nebenher. Ohne `lade` steht die Seite beim ersten Bild kurz still.
- `Wasser3D.neu(gl, id, saat, px)` mit derselben Länge: Unter 520 Punkten nimmt es ein leichtes Netz und einen sparsamen Shader. Tiere einer Art teilen sich die Puffer.
- Nur zeichnen, wenn ein Tier im Bild ist, und nicht bei verdeckter Seite. Lichtnetz und Dunst abschalten (`netz: 0`, vierter Wert von `dunst` 0), wenn das Wasser der Landschaft sie selbst zeichnet.
- Gemessen ohne Grafikkarte: Forelle bei 266 Punkten 7.696 statt 37.132 Dreiecke und 15 statt 43 ms. Elritze bei 65 Punkten 3.040 statt 35.896 und 4,5 statt 14 ms. Längste Pause beim Laden aller sechs Arten 30 ms bei sechsfach gebremstem Prozessor.

## In die Flusslandschaft zeichnen
- `js/wasser3d-becken.js` zeichnet die Tiere in einen laufenden Kontext ohne Tiefe und Kantenglättung und stellt danach alle benutzten GL-Zustände wieder her. Aufruf und Maße stehen am Anfang der Datei.
- `js/fluss-wassertiere.js` hält die Liste `[Art, Gewicht, Platz, {monate, tag, daemm, nacht, zahl}]` und zieht mit `FlussTiere.waehle(monat, zeit, …)` ein passendes Tier.
```js
const B = Wasser3D.becken(gl); await B.lade([["bachforelle", 200]]);
const t = B.neu("bachforelle", 200, { saat: 3 });
/* je Bild, nach dem Wasser */ t.stelle([2.35, -0.20, 0], Math.PI, sekunden); B.male([t], sicht);
```

## Regeln
- Muster rechnet der Shader, es gibt keine Bilddateien. `saat` ändert die Zeichnung von Tier zu Tier.
- Der Zufall im Shader (`h1`) muss mit den Bits rechnen. Mit `fract` wurden manche Groppen fast einfarbig.
- Fotos dienten nur zum Vergleich und liegen nicht im Repo.

## Quellen
- Arten der Forellenregion: https://rp-giessen.hessen.de/sites/rp-giessen.hessen.de/files/2022-02/forellenregion_und_aeschenregion.pdf
- Edelkrebs: https://publikationen.sachsen.de/bdb/artikel/35402/documents/60538
- Schwimmbewegung: https://cob.silverchair.com/jeb/article/109/1/77/4184/The-Effect-of-Size-and-Swimming-Speed-on-Locomotor
