# Fremde Sammlungen: aufs Arbeitsblatt und an die Tafel

Wunsch von Moritz (25.12.2026): Was in Sammlungen wie den Pflanzenfotos zu sehen ist, soll sich direkt aufs Arbeitsblatt und richtig integriert ins Tafeltool bringen lassen. Die Quelle kommt immer mit.
Alles Gemeinsame steht in `js/fremdbild.js`. Eine neue Sammlung baut keine eigene Übernahme.

## Ein Bild beschreiben
```js
const f = {
  id: "https://…/foto.jpg",                 // feste Adresse, daran wird das Bild wiedererkannt
  titel: "Schneeglöckchen",
  bq: { a: "netz", w: "Urheber", l: "CC BY 4.0", u: "https://Seite-des-Originals" },
  hole: async () => (await fetch(adresse)).blob(),
  gross: true,                              // wahlweise: volle Blattbreite, z. B. Karten
  ton: { src: "https://…/ruf.mp3", bq },    // wahlweise: Aufnahme, an der Tafel mit Abspielknopf
  video: { id, titel },                     // Film: aufs Arbeitsblatt kommt ein Video-QR-Code statt des Bilds (FILME.md)
};
```
`w` und `l` sind freier Text. Gezeigt wird „w, l, domain von u“, auf dem Blatt unten und an der Tafel klein im Bild.
Erlaubt die fremde Seite das Auslesen nicht (kein CORS), reicht der Worker im privaten Repo das Bild durch: eigene Route in `worker.js`, Adresse streng auf die eigene Sammlung prüfen, dann `fremdbild(ziel, kopf, antwort)` aus `fremdbild.js` aufrufen (Vorbild: `pflanzenbild` in `botanikus.js`). In der App dann `Hefte.holen("grundschule/…/bild?u=…")`.

## Knöpfe in der eigenen Oberfläche
- `await Fremdbild.aufsBlatt(f)` legt es auf das aktuelle Arbeitsblatt, `Fremdbild.istDrauf(f)` sagt, ob es dort schon liegt.
- `await Fremdbild.anDieTafel(f)` öffnet das Tafeltool mit dem Bild. Ein eigenes Fenster vorher schließen.
- Beide werfen einen Fehler, wenn das Bild nicht zu holen ist. Den Knopf dann wieder freigeben.

## Beim Bildeinfügen und im Tafeltool zur Wahl stehen
```js
Fremdbild.anmelden({ id: "pflanzenfotos", name: "Pflanzenfotos", ic: "<svg …>", da: () => bool, waehlen: () => Promise<f | null> });
```
Damit erscheint die Sammlung von selbst in der Tafelkarte „Bild“. Im Bildbrowser des Arbeitsblatts steht sie mit ihren Bildern im Ordner „Datenbanken“ (`MEDIATHEK.md`, „Beim Bildeinfügen“); gibt sie dort keine Bilder an, bekommt sie einen eigenen Knopf. `waehlen` öffnet das Fenster der Sammlung und liefert das gewählte `f`, beim Schließen `null`. `js/fremdbild.js` steht in `index.html` vor den Sammlungen.

Vorbild: `js/pflanzenfotos.js` (`alsFremd`, `waehlen`). Test: `tools/test/pflanzenfotos_test.js`.

## Symbole „Tafel“ und „Blatt“ auf den Bildern

Wunsch von Moritz (25.12.2026): überall kleine Symbole ohne Beschriftung oben rechts auf dem Bild, nur das Zeichen selbst ohne Kästchen, statt eigener Knöpfe darunter. Mit der Maus erscheinen sie weiß beim Überfahren des Bildes, mit einem leichten Schatten am oberen Bildrand. Auf Handy und Tablet sind sie immer da, weiß auf dunklen und schwarz auf hellen Stellen (macht das CSS über `backdrop-filter`).

- `<span class="bild-kn">${Fremdbild.knoepfe(name, { tafel: "data-tafel", blatt: "data-nimm", an })}</span>` in das Element mit dem Bild setzen (`position: relative`).
- `Fremdbild.knopfTut(k, async () => …)` sperrt das Symbol, solange etwas läuft, `Fremdbild.knopfDrauf(k)` zeigt den Haken. Ein Tipp auf den Haken öffnet das Arbeitsblatt.
- `Fremdbild.anBild(img, kn)` setzt die Symbole auf die Ecke des sichtbaren Bilds, wenn es seine Fläche nicht ausfüllt. In der Großansicht (`.pfo-buehne`) liegen danach auch Pfeile, Zähler und Quelle auf dem Bild. Um das Bild kommt kein dunkler Kasten (Wunsch von Moritz, 25.12.2026).
- Beim Aussuchen eines Bilds (`nimmt`) bleibt es beim beschrifteten Knopf „Einfügen“.
