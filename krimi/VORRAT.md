# Vorrat für Krimi-Rätsel: Orte, Gegenstände, Gesuchtes

Jede Datei `js/vorrat-*.js` bringt ein bis zwei Orte mit allem, was dazugehört. Fertige Rätsel müssen sie nicht nutzen, der Baustein im Arbeitsblatt-Editor bietet alles an.

```js
{ const Kr = typeof Krimi != 'undefined' ? Krimi : require('./zeichnen.js'), { R, E, P, L, G, K, blatt, HOLZ, HOLZD, HOLZT } = Kr.stift;
Kr.dazu({
  boeden: { schnee: ['#f4f8fc', () => '', '#c9d9e8', ({ X, Y, z, rc, st, t, F, d, n1, mix }) => rc(0, 0, 100.5, 100.5, .1) + …] },   // Grundton, Notmuster, dunkler Ton, Zeichnung eines Felds
  dinge: {
    thron: { n: 'Thron', ort: 'burg', s: 1, wo: ['saß', 'auf dem', 'Thron', 'neben dem'], z: () => … },
    zugbruecke: { n: 'Zugbrücke', ort: 'burg', s: 1, flach: 1, w: 2, wo: ['stand', 'auf der', 'Zugbrücke', 'neben der'], z: () => … },
    schild: { n: 'Schild', ort: 'burg', wo: ['', '', 'Schild', 'neben einem', 'n'], z: () => … },
  },
  orte: { burg: { n: 'Burg', welt: 'burg', raeume: `
    Thronsaal|im Thronsaal|mosaik|#8c3f45|#e8b64c|thron teppich fackel ruestung` } },   // Name | Wortlaut | Boden | Bodenton | Tapete, leer = draußen | Gegenstände
  sachen: { zepter: { ort: 'burg', t: ['Zepter', 'Das Zepter', 'dem Zepter', 'Wer hat das Zepter genommen?', 'Geschichte in einem Satz.', 'hat es genommen', 'Ausrede am Ende.'], z: () => … } },
  welten: { burg: ['Burg', '#a9b0bd', '#d3d8df', '#bcc4ce', 'zinne'] },   // Name, Seitenton, zwei Kacheltöne, Muster
  muster: { zinne: (c) => `<path d="…" fill="${c}"/>` },   // Kachel 20 × 20, vorhanden: karo raute punkte welle streifen stern linien blatt
}); }
```

- `s: 1` = hier kann eine Figur sein, dann braucht `wo` Verb und Ort („saß auf dem Thron“). `flach` = liegt am Boden. `w`, `h` = Felder. `licht: 1` = leuchtet im Plan.
- `wo` steht immer im Dativ. „einem“, wenn es mehrere geben kann, „dem“ bei etwas Einmaligem. Fünfte Angabe `'n'` bei sächlichen Wörtern (das Schild), auch bei „dem“. Das Wort steht auch im Akkusativ, also keine Adjektive und keine Mehrzahl.
- Bei Böden rechnet `rc(x,y,b,h,ton,rundung)` ab der Feldecke, `st(pfad,deckkraft,breite)` mit absoluten Punkten (`X`, `Y`). `t(0…1)` mischt Grundton und dunklen Ton, `z()` ist Zufall.
- `reise: 1` an einem Ort nimmt ihn in die Weltreise auf, die Zahl ist die Reihenfolge. Für echte Orte gelten die Regeln in `README.md`, Abschnitt Weltreise.
- Kennungen sind in allen Dateien einmalig, `dazu` meldet Doppelte.

## So wird gezeichnet

Ein Feld ist 100 × 100, w Felder sind w × 100 breit. Helfer: `R(x,y,b,h,rundung,farbe,kontur=1)`, `E(cx,cy,rx,ry,farbe,kontur=1)`, `P(pfad,farbe,kontur=1)`, `L(pfad,farbe,breite)`, `G(x,y,maß,inhalt)` (bei `L` ist die Farbe '' = Tinte), `K(x,y,b,deckfläche,front,farbeOben,farbeVorn,rundung)` für Kästen schräg von oben, `blatt(x,y,breite,länge,winkel,farbe)`. Farben immer als `#rrggbb` durch die Helfer, damit Dämpfung, Raumton und Schwarz-Weiß stimmen.

1. **Umriss zuerst.** Man erkennt es bei 45 Pixeln und in Grau. Groß ins Feld: x 6 bis 94, y 6 bis 91. An einer Wand rückt der Plan das Ding von selbst weg oder macht es etwas kleiner.
2. **Blick** von vorn und leicht von oben: Man sieht Vorderseite und etwas Deckfläche. Flaches (`flach`) ganz von oben.
3. **Licht von links oben.** Schatten und Lichtkanten kommen vom Filter, einzelne helle Striche dürfen dazu.
4. **Kontur** 3 breit kommt von den Helfern. Farbige Linien, die frei stehen (Stiele, Seile, Rohre), erst dicker in Tinte (`L(d,'',9)`), dann farbig (`L(d,farbe,4.5)`).
5. **Drei bis fünf Farben**, warm und gedeckt, eine davon kräftig. Runde Ecken, satte Formen, kein Kleinkram unter 4 Einheiten.
6. **Ein liebevolles Detail** je Ding (ein Flicken, ein Aufkleber, ein vergessener Handschuh; keine Mäuse), aber nur eins.
7. Keine Wörter im Bild, keine Marken, nichts Gruseliges, keine echten Waffen.

Ansehen: `node krimi/tools/schau.js dinge|raeume|sachen <ort> bild.png`.

Danach `node krimi/tools/masse.js`: misst alle Gegenstände neu (`js/vorrat-masse.js`), damit keine Wand etwas abschneidet. `faelle_test.js` meldet, wenn einer fehlt.

`js/vorrat-zusatz.js` ergänzt vorhandene Orte (Zirkus, Schwimmbad, Schiff, Zeltplatz, Museum, Dschungel, Schule, Bauernhof). In welchen Räumen die Gegenstände stehen, steht bei den Räumen: die acht ersten Orte in `grundschule/js/blatt/krimi-vorlagen.js`, der Dschungel in `vorrat-zoo.js`.

## Detailreiche Bilder (neu-*.js)

Jeden Gegenstand gibt es zweimal: schlicht (`z` in den Dateien oben, unverändert) und detailreich in `js/neu-*.js`, umschaltbar über `Krimi.bilder.stil` (`'neu'` oder `'alt'`) oder je Aufruf mit `plan(f, { bilder: 'alt' })`. Kennung, Größe, `s`, `flach` und `wo` kommen immer aus dem schlichten Eintrag. Fehlt ein detailreiches Bild, erscheint das schlichte. Neue Gegenstände bekommen deshalb beide.

```js
Kr.neu({
  stuhl() { return fert([el(50, 89, 30, 7)],                       // Schatten am Boden: Pfade; dritte Angabe 1 bei flachen Dingen
    holz(rr(24, 10, 52, 14, 6), HO, 24, 10, 52, 14)                // Holz mit Maserung: Pfad, Farbe, Kasten x y b h, { quer: 1 } = senkrecht
    + f(rr(20, 50, 60, 16, 7), '#d9606a', { i: l('M24 56h50', '#fff3cf', 1, .5) })) },   // Form; i = Innenzeichnung, auf die Form beschnitten
});
```

Helfer aus `neu-stift.js` (`Kr.fein`), alle Farben als `#rrggbb`:

- Pfade: `rr(x,y,b,h,r)` Rechteck, `el(cx,cy,rx,ry)` Ellipse, `stern(x,y,r)`.
- `f(pfad, farbe, { v, i, k, s, lw, li, sa })`: Form mit Verlauf, Lichtkante links oben, Kernschatten rechts unten und farbiger Innenlinie. `v` = eigener Verlauf (`rg`, `lg`, `metall`, `gold`), `s` = Stärke von Licht und Schatten (kleine Formen .3 bis .6, große 1 bis 1.5), `lw` = Linienbreite (klein 1.3 bis 1.8, groß 2.2), `k: 0` ohne Linie.
- `lg(oben, unten, x2, y2, mitte)`, `rg([[0, farbe, deckkraft], [1, farbe]], cx, cy, r)`, `metall([vier Töne])`, `gold()`: Verläufe.
- `l(pfad, farbe, breite, deckkraft)` Linie, `p(pfad, farbe, deckkraft)` Fläche, `ro(pfad, farbe, breite)` rundes Rohr oder Seil, `kugel(x,y,r,farbe)`, `glas(pfad)`, `rad(x,y,r,zähne,farbe)` Zahnrad, `blatt(x,y,breite,länge,winkel,farbe)`, `dampf([pfade])`, `auge(x,y,r)`, `clip(pfad, inhalt)`.
- `hell(farbe, .3)`, `dkl(farbe, .3)`, `lin(farbe)`: heller, dunkler, Linienfarbe.
- `fert([schatten], bild, flach)` umschließt immer das ganze Bild und ergänzt weichen Schatten und dunklen Umriss. `verlauf(inhalt)` nur für Zeichnungen außerhalb von `fert`.

So wird es gut:

1. **Umriss zuerst**, wie oben. Dasselbe Ding, derselbe Blick von vorn und leicht oben, aber sorgfältiger gebaut: richtige Proportionen, Dicke, sichtbare Deckflächen, Beine und Beschläge.
2. **Licht von links oben.** Große runde Flächen mit `rg`, Metall mit `metall`, Holz mit `holz`.
3. **Material zeigen**: Maserung, Karo, Nähte, Knöpfe, Nieten, Glanzlichter, Falten. Lieber drei gute Einzelheiten als zehn winzige.
4. **Keine schwarzen Innenlinien.** Innen immer `lin(farbe)`, der dunkle Umriss kommt von `fert`.
5. **Größe**: nutzt das Feld aus, x 3 bis 97, unten bis etwa y 92, oben darf es bis y -10 überstehen. Schatten breit und flach an den Füßen.
6. **Ein liebevolles Detail** wie bisher, gern ein anderes. Tiere und Gesichter freundlich: große Augen mit `auge`, keine schrägen Brauen.
7. Farben satt und warm, aber nicht grell. Das schlichte Bild gibt die Farben ungefähr vor, damit Hinweise und Geschichten weiter passen.
8. Es gelten dieselben Verbote: keine Wörter, keine Marken, keine Mäuse, nichts Gruseliges, keine Klischees.

Ansehen: `node krimi/tools/schau.js ding <name,name> bild.png` (groß, schlicht, klein, grau) und `… boden <name,name> bild.png` (im Plan, auch in Handygröße). Danach `masse.js`. Eine neue `neu-*.js` muss in `index.html` und in beiden Listen in `grundschule/js/app.js` stehen, hinter `neu-stift.js`. `faelle_test.js` meldet fehlende und kaputte Bilder.
