# Inhalte schreiben

Jedes Thema ist eine Datei `themen/<id>.js` in Kurzschreibweise. `js/bauen.js` macht daraus das Format des Gerüsts (`gemeinsam/nawi/ANLEITUNG.md`).

- **Text:** `{H2SO4}`, `{Fe^3+}`, `{2 H2 + O2 -> 2 H2O}` ist Chemie, `$…$` ist KaTeX, `**fett**`. Ladungen immer mit Dach.
- **Abschnitt:** `{ t, x, tab, modul: [id, einstellungen], bild, bsp: [aufgabe, schritte], formel: [tex, groessen], mehr, frage }`.
- **Aufgaben:** erste Zahl ist die Stufe (1 bis 3). `w` Auswahl, `m` mehrere richtig, `z` zuordnen, `r` Reihenfolge, `n` Zahl, `l` Wort, `f` Formel, `g` Gleichung, `o` offen, `zuf` Zufallsaufgabe mit dem Helfer `r`.
- **Von selbst entstehen:** „Formeln und Gleichungen“ aus `stoffe` und `gleichungen`, „Aussagen prüfen“ aus `fakten: [[richtig, falsch]]`, „Häufige Irrtümer“ aus `fehler`.
- **Bilder:** Name in `bilder.js` eintragen. Fotos immer mit Datei, Urheber und Lizenz. Selbst gezeichnet sind nur Modelle und Schemata (`js/schemata.js`).
- **Versuche:** immer mit Sicherheitshinweis, wenn etwas gefährlich ist, und mit Entsorgung.

Prüfen: `node chemie/tests/inhalt.js` rechnet jede Gleichung nach. `node gemeinsam/tools/nawi_test.js --browser chemie` öffnet jede Seite (Webserver auf Port 8765).
