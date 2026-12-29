# Inhalte schreiben

Jedes Thema ist eine Datei `themen/<id>.js` in Kurzschreibweise. `js/bauen.js` macht daraus das Format des Gerüsts (`gemeinsam/nawi/ANLEITUNG.md`).

- **Text:** `{H2SO4}`, `{Fe^3+}`, `{2 H2 + O2 -> 2 H2O}` ist Chemie, `$…$` ist KaTeX, `**fett**`. Ladungen immer mit Dach.
- **Abschnitt:** `{ t, x, tab, modul: [id, einstellungen], bild, bsp: [aufgabe, schritte], formel: [tex, groessen], mehr, frage }`.
- **Aufgaben:** erste Zahl ist die Stufe (1 bis 3). `w` Auswahl, `m` mehrere richtig, `z` zuordnen, `r` Reihenfolge, `n` Zahl, `l` Wort, `f` Formel, `g` Gleichung, `o` offen, `zuf` Zufallsaufgabe mit dem Helfer `r`.
- **Von selbst entstehen:** „Formeln und Gleichungen“ aus `stoffe` und `gleichungen`, „Aussagen prüfen“ aus `fakten: [[richtig, falsch]]`, „Häufige Irrtümer“ aus `fehler`.
- **Bilder:** Name in `bilder.js` eintragen. Fotos immer mit Datei, Urheber und Lizenz. Selbst gezeichnet sind nur Modelle und Schemata (`js/schemata.js`).
- **Versuche:** immer mit Sicherheitshinweis, wenn etwas gefährlich ist, und mit Entsorgung.

Prüfen: `node chemie/tests/inhalt.js` rechnet jede Gleichung nach. `node gemeinsam/tools/nawi_test.js --browser chemie` öffnet jede Seite (Webserver auf Port 8765).

## Eingaben, Tastatur, Lösungswege

- `js/kern/schreiben.js` setzt Formeln beim Tippen: `SO42-` wird SO₄²⁻, `2H2+O2->2H2O` wird 2 H₂ + O₂ → 2 H₂O. Gilt für jede Tastatur.
- `js/tastatur.js` enthält die Belegungen: `formel`, `gleichung`, `pse`, `neben`, `anzahl`. Ab 600 px Breite ist die Tastatur das Periodensystem, die Lücke oben enthält Ziffern und Ladungen. Langes Drücken zeigt Elemente derselben Gruppe oder weitere Ladungen.
- Aus `gleichungen` eines Themas entsteht ab vier geeigneten Einträgen die Übung „Gleichungen aufstellen“ (Art `reaktion`). Vorgänge, deren Produkte aus dem Text nicht hervorgehen, stehen in `UNKLAR` in `js/bauen.js`.
- Fehlt eine Erklärung, ergänzt `js/erklaeren.js` sie bei Formeln und Gleichungen selbst. Alle anderen Auswahlaufgaben brauchen eine eigene.
- Werkzeug `rechner`: molare Masse, Umrechnen, Ausgleichen, Umsatz. In einem Abschnitt mit `m: ['rechner', { wert: 'H2O' }]`.

Prüfen: `node chemie/tests/inhalt.js`, `node chemie/tests/schreiben.js`, `node chemie/tests/tastatur.js [Bilderordner]` (simulierte Berührungen auf fünf Bildschirmgrößen).
