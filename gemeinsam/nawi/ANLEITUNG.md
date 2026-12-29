# Gerüst für Physik, Biologie und Chemie

Jedes Fach liefert nur Inhalte. Seiten, Übungen, Lernstand, Suche, Arbeitsblatt und dunkles Design kommen aus diesem Ordner. Vorbild zum Abschauen: `physik/fach.js`, `physik/themen/licht-schatten.js`, `physik/module/schatten.js`.

| Datei im Fach | Inhalt |
|---|---|
| `index.html`, `manifest.webmanifest`, `icon.svg`, `icons/` | fertig, nicht ändern |
| `fach.js` | Klassenstufen, Bereiche, Themenliste, Module |
| `themen/<id>.js` | Inhalt eines Themas |
| `module/<id>.js` | Simulation oder anderes zum Ausprobieren |
| `bilder/` | Fotos und Zeichnungen (webp, höchstens etwa 200 KB), im Thema mit `src: 'bilder/x.webp'` |

Prüfen (im Repo, Webserver `python3 -m http.server 8765`): `node gemeinsam/tools/nawi_test.js biologie`, danach mit `--browser`. `NUR=zelle,osmose` prüft nur diese Themen.

Solange ein Fach nicht fertig ist, steht in `gemeinsam/fachwahl.js` bei ihm `bald: true`. Das Fach ist dann nur über seine Adresse zu erreichen. Mit dem ersten eigenen Pull Request streichen.

## fach.js

```js
export default {
  id: 'biologie', name: 'Biologie', farbe: '#15803d', klasse: 7,      // klasse: Startwert
  stufen: [{ id: '7-8', titel: '7/8', klassen: [7, 8] }, …],          // Reiter im Kopf
  bereiche: [{ id: 'zelle', titel: 'Zellen', farbe: '#0f766e' }, …],  // Überschriften innerhalb einer Stufe, Reihenfolge zählt
  themen: [{ id: 'zellen-mikroskop', stufe: '7-8', bereich: 'zelle', titel: 'Zellen unter dem Mikroskop',
    inhalte: 'Tierzelle, Pflanzenzelle, Mikroskop', stichworte: 'nur für die Suche', ea: false,
    bild: 'bilder/karten/zellen-mikroskop.webp',                      // optional: kleines Bild auf der Themenkarte, quadratisch, 144 px oder svg, weißer Grund. Fremdes Bild nur, wenn es mit Quelle auch im Thema steht
    laden: () => import('./themen/zellen-mikroskop.js') }],
  module: { osmose: () => import('./module/osmose.js') },
  werkzeuge: [{ id: 'pse', titel: 'Periodensystem', text: 'kurz', icon: 'werkzeug', laden: () => import('./module/pse.js'),
    bild: 'bilder/labor/pse.webp', themen: { atombau: 'Ladung' } }], // eigene Seiten, optional. bild: Vorschau 640 × 400. themen: Link unter diesen Themen, dabei wird der Knopf mit dieser Beschriftung gleich gedrückt ('' für keinen)
  werkzeugeTitel: 'Labor', werkzeugeText: 'kurz',                      // Name des Reiters und Text auf der Startseite, optional
  simulationen: { text: 'kurz', laden: () => import('./simulationen.js') }, // Seite mit allen Simulationen, optional. Liste und Bilder baut gemeinsam/tools/sim_liste.js
  arten: {},              // eigene Übungsarten, Aufbau siehe js/arten.js, optional
  text: (t) => t,         // Text-Haken vor der Anzeige (außerhalb von $…$), z. B. H2O tief stellen, optional
};
```
`ea: true` kennzeichnet Themen nur für das erhöhte Anforderungsniveau. Ids nie mehr ändern (Lernstand, geteilte Links). Farben so wählen, dass sie als Schrift auf Weiß lesbar sind (4,5 : 1).

## Themendatei

```js
export default {
  einstieg: 'Zwei Sätze: eine Beobachtung oder Frage aus dem Alltag.',
  abschnitte: [{ titel: '…', teile: [ … ] }],
  versuche: [{ titel, frage, sicherheit, material: [], schritte: [], bild, teile: [], beobachtung: 'Text', auswertung: [teile] }],
  merken: [{ titel, text }],                     // oder teile: [ … ] statt text
  uebungen: [{ id, titel, text, leicht: [], mittel: [], schwer: [] }],
  quellen: [{ titel, url }],
};
```
Reiter ohne Inhalt fallen weg, `versuche` darf fehlen.

**Text:** `**fett**`, `$…$` für Formeln (KaTeX, auch `$\ce{2H2 + O2 -> 2H2O}$`), HTML wie `<sub>` geht. In JS-Strings `\\` schreiben. Zahlen in Formeln: `$3{,}5\\,\\text{m}$`.

### Bausteine in `teile`
Ein einfacher String ist ein Absatz.

| art | Felder |
|---|---|
| `merke` | text, titel? |
| `formel` | tex, groessen: `[['v', 'Geschwindigkeit', 'm/s']]`, text? |
| `bild` | svg oder src, alt, breit?, hell?, unterschrift?, quelle |
| `punkte` | wie bild, dazu punkte: `[{ x, y, name, text }]` (x, y in Prozent): Bild zum Antippen |
| `liste` | punkte: [], nummern? |
| `tabelle` | kopf: [], zeilen: [[]], titel?, quelle? |
| `beispiel` | aufgabe, schritte: [] (aufklappbar) |
| `irrtum` | falsch, richtig |
| `mehr` | titel, teile: [] (aufklappbar) |
| `frage` | aufgabe: eine Aufgabe wie unten |
| `modul` | laden: `() => import('../module/schatten.js')` (oder id aus `fach.module`), titel?, text? Weitere Felder bekommt das Modul als zweiten Wert |
| `modell` | id eines 3D-Modells: auge, ohr, koerper, zahn, bluete, bohne, dampfmaschine, erde-mond, berge |

**Bilder:** Bei `src` ist `quelle: { titel, urheber, lizenz, url, aenderung? }` Pflicht. Sachbilder (Organe, Tiere, Geräte) als echtes Foto oder richtige Zeichnung mit Quelle, nicht selbst zeichnen. Schemata und Diagramme dürfen eigene SVG sein: viewBox, `alt`, Farben nur als `var(--z-blau)`, `--z-rot`, `--z-gruen`, `--z-gelb`, `--z-orange`, `--z-violett`, `--z-tuerkis`, `--z-braun`, `--z-himmel`, `--z-wasser`, `--z-licht`, `--z-nacht`, `--z-metall`, `--text`, `--grau`, `--linie-stark`, `--flaeche`, `--hell`. Dann passen sie sich dem dunklen Design an. Schrift in SVG mindestens 13 Einheiten bei 360 Einheiten Breite. Fotos liegen immer auf heller Fläche (`hell: false` schaltet sie ab), eigene SVG mit festen Farben brauchen `hell: true`.

## Aufgaben

Alle: `frage`, dazu `bild?` (wie oben), `tipp?`, `erkl?` (ein, zwei Sätze nach der Lösung), `weg?` (Rechenschritte als Liste). Ohne `art` ist es eine Auswahl.

```js
{ frage, richtig: 'x', falsch: ['a', 'b'], warum: { a: 'Hinweis genau zu dieser Antwort' }, reihenfolge: [alle in fester Folge] }  // richtig als Liste: mehrere Antworten
{ art: 'zahl', frage, gegeben: [['s', '150 m'], 'Text'], sym: 'v', wert: 12.5, einheit: 'm/s', tol: 0.02, einheiten: ['m/s', 'km/h'], fallen: [{ wert, hinweis }], st: 2, weg: [] }
{ art: 'luecken', frage, text: 'Licht läuft {geradlinig|gerade} aus.', dazu: ['falsche Wörter'] }
{ art: 'zuordnen', frage, paare: [['links', 'rechts']], dazu: ['überzählig rechts'] }
{ art: 'sortieren', frage, gruppen: { Name: ['…'], Name2: ['…'] } }
{ art: 'reihenfolge', frage, folge: ['zuerst', 'dann'] }
{ art: 'beschriften', frage, bild, punkte: [{ x, y, name }], dazu: ['falsche Begriffe'], hoechstens: 6 }
{ art: 'offen', frage, muster: 'Musterlösung', punkte: ['Das sollte vorkommen'], zeilen: 4 }
```
`tol` ist relativ (0.02 = 2 %), `st` die Nachkommastellen in der Lösung.

**Rechnen im Antwortfeld:** In `zahl` darf statt der Zahl eine Rechnung stehen, etwa `12,5 : 36,5` oder `-lg(1,8·10^-5)`. Das Ergebnis erscheint daneben (`js/rechnen.js`).

**Einheiten:** Hinter der Zahl darf eine Einheit stehen. `72 km/h` gilt auch, wenn nach m/s gefragt ist, außer die Einheit steht schon in der Aufgabe (dann ist das Umrechnen die Aufgabe). Eine Einheit für eine andere Größe gibt einen Hinweis. Die Tastatur zeigt passende Einheiten, bei Winkelaufgaben sin, cos, tan und die Umkehrungen (`js/einheiten.js`).

**Bildschirmtastatur:** `zahl` öffnet die Ebene `rechnen`. Mit `tastatur: 'name'` nimmt eine Aufgabe eine andere Ebene. Eigene Ebenen meldet ein Fach einmal beim Laden an: `window.Bildschirmtastatur?.belege({ ebenen, tasten })`. Beschreibung in `gemeinsam/tastatur.js` bei `belege`, Beispiel `chemie/js/tastatur.js`. Mehrzeilige Textfelder bekommen mit `data-tastatur-zeile="₂ ⁺ →"` eine Zusatzreihe.

Statt eines Objekts geht eine Funktion, die jedes Mal eine neue Aufgabe liefert: `() => { const s = z.ganz(2, 9) * 10; return { … }; }` mit `z.ganz(a, b)`, `z.schritt(a, b, s)`, `z.aus(liste)`, `de(zahl, stellen)` für Text und `tz(zahl)` für Formeln aus `../../gemeinsam/nawi/js/kern.js`.

Eine Runde hat sechs Aufgaben. Je Übung und Stufe mindestens sechs feste Aufgaben oder ein Generator (der Test verlangt mindestens drei). Zwei oder drei Übungen je Thema. Leicht: Begriffe erkennen. Mittel: anwenden. Schwer: begründen, mehrere Schritte, Übertragung.

## Probearbeit

`#/arbeit` setzt aus den Übungen gewählter Themen eine Arbeit mit Zeit, Punkten und Note zusammen (`js/arbeit.js`). Das Fach muss dafür nichts liefern.

## Simulationen

`export default (feld, eintrag) => sim(feld, { … })`, alle Felder stehen am Anfang von `js/sim.js`. Der Vollbildknopf ist eingebaut, `s.regler(id, { wert, aus })` stellt einen Regler aus dem Programm. Eigene Module bekommen ein leeres `<div>` und geben eine Aufräumfunktion zurück. Farben nur aus `c.F` oder CSS-Variablen. Bei 330 px Breite muss alles lesbar sein, Beschriftungen kurz.

## Schreiben

Du-Form, kurze Sätze, Fachwort beim ersten Mal fett und sofort erklärt. Keine Gedankenstriche, keine Ausrufe, keine Emojis. Jede Aussage muss fachlich stimmen, Zahlenwerte aus verlässlichen Tabellen. Typische Fehlvorstellungen aufgreifen (`irrtum`, `warum`).
