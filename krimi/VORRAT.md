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
