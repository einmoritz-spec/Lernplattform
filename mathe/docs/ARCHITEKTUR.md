# Architektur

## Grundentscheidungen

- **Statische Web-App (PWA) über GitHub Pages.** Kein Server, keine Anmeldung, offline nutzbar, als App installierbar.
- **Ohne Build-Schritt**, reines JavaScript mit ES-Modulen – wie beim Ableiten-Tool. Jede Datei ist direkt bearbeitbar. Externe Bibliotheken liegen fest im Ordner `vendor/` (kein CDN nötig, offline sicher).
- **Viele kleine Dateien:** ein Ordner pro Modul, eine Datei pro Thema bzw. Aufgabengenerator.

## Bibliotheken (Vorschlag)

| Zweck | Kandidat | Warum |
|---|---|---|
| Rechnen mit Termen (symbolisch) | math.js oder Nerdamer | Ableiten, Vereinfachen, Brüche; erprobt statt Eigenbau |
| Formeln anzeigen | KaTeX | schnell, schöner Formelsatz |
| Formeln eingeben | MathLive (oder eigene schlanke Eingabe) | Brüche, Wurzeln, Hochzahlen auch auf dem Tablet |
| 3D | three.js | Vektoren, Ebenen, Körper |
| PDF für Arbeitsblätter | Druckansicht des Browsers | keine zusätzliche Bibliothek |

Vor der Entscheidung: kleine Tests, ob die CAS-Bibliothek die Schulfälle exakt löst (Ableitungen, Polynomgleichungen bis Grad 4, ln/e-Gleichungen). Lücken schließt eine eigene Schicht `core/exakt.js`.

## Ordnerstruktur

```
index.html              Startseite: vier Bereiche, Themen nach Schuljahrgang
css/                    gemeinsames Design
js/
  core/                 Mathe-Kern
    parser.js           Eingabe → Termbaum
    cas.js              Ableiten, Integrieren, Vereinfachen (über Bibliothek)
    exakt.js            exakte Lösungen, Brüche, Wurzeln, Gleichwertigkeit
    zufall.js           Hilfen für Aufgabengeneratoren
  ui/                   wiederverwendbare Bausteine
    grafik/             Koordinatensystem, Zeichnen, Werkzeuge, Gesten
    eingabe/            Term-, Zahl-, Intervall-, Vorzeichentabellen-Eingabe
    schritt.js          Schritt-Aufgaben-Ansicht mit Hilfen
  werkzeuge/            Grafik, Geometrie, 3D, Rechner, Statistik, Wahrscheinlichkeit
  trainer/              ein Ordner je Trainer, z. B. trainer/kurvendiskussion/
  lernen/               Fortschritt, Wiederholung, Arbeitsblätter
data/
  themen.json           Lehrplan-Baum: Bereich → Schuljahrgang → Thema → Module
  merkwissen/           kurze Merktexte je Thema
vendor/                 Bibliotheken
docs/                   Planung
```

## Aufgaben-Format (für alle Trainer gleich)

Ein Aufgabengenerator liefert ein Objekt mit Schritten; die Oberfläche (`ui/schritt.js`) ist für alle Trainer dieselbe.

```js
{
  thema: 'kurvendiskussion',
  stufe: 'mittel',
  aufgabe: 'Untersuche f(x) = x³ − 3x² …',
  schritte: [
    {
      titel: 'Nullstellen',
      eingabe: { art: 'loesungsmenge' },        // zahl | term | loesungsmenge | auswahl | punkt | graph | intervall | vorzeichentabelle
      loesung: ['0', '3'],
      pruefe: 'gleichwertig',                   // exakt | gleichwertig | toleranz
      fehler: [ { wenn: ['0'], hinweis: 'Beim Ausklammern fehlt eine Lösung.' } ],
      hilfen: ['Setze f(x) = 0.', 'Klammere x aus.', 'x(x² − 3x) = 0 → …'],
      grafik: { zeige: ['nullstellen'] }        // was nach dem Lösen eingeblendet wird
    },
    // …
  ]
}
```

## Speicherung

- Fortschritt, Einstellungen und Lieblingsthemen in IndexedDB bzw. localStorage
- Sichern/Laden als Datei (wie bei den Charakterbögen), Teilen einzelner Aufgaben per Link
- Kein Tracking

## Schulform

`speicher.schulform` ist `'real'` oder fehlt (Gymnasium). `schulformSetzen` in `js/daten.js` schaltet um: `alleThemen`, `bereich`, `JAHRGAENGE` und `klassen` liefern danach nur Inhalte der gewählten Schulform. `thema` und `themaMit` finden auch Einträge der anderen, damit Verlauf und geteilte Links weiter funktionieren; `themaHier` liefert das Gegenstück. Bei „Alle Aufgabenarten“ wird die Art im Realschulgang vorab aus dem Samen bestimmt (`konkreteArt`) und in Verlauf und Link gespeichert. Tests: `tests/schulform.js`, `tests/pruefung.js`.

## Qualitätssicherung

- Automatische Tests für den Mathe-Kern und jeden Aufgabengenerator: tausende Zufallsaufgaben, jede Lösung wird gegengerechnet (wie beim Ableiten-Tool)
- Vor jedem Push Screenshots auf Handy, Tablet und Desktop
