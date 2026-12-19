# Nachhilfe-Aufgaben einbauen

Moritz schickt Fotos fertiger Aufgaben (Buch, Arbeitsblatt …). Sie kommen in den Bereich **Nachhilfe** (Burger-Menü → Nachhilfe, `#/nachhilfe`) – schnell, aber fachlich korrekt.

## Ablauf

1. Foto genau lesen: Aufgabennummer, Buchseite, alle Teilaufgaben, Abbildungen, Zahlen. Aufgabentext **wörtlich** übernehmen (nicht umformulieren).
2. Jede Teilaufgabe selbst durchrechnen und gegenrechnen (Python/Node), Zwischenschritte als Tipps.
3. Datei `js/nachhilfe/aufgaben/<datum>-<thema>.js` anlegen (eine Datei je Termin/Foto-Satz), in `aufgaben/index.js` **oben** eintragen.
4. `node tests/nachhilfe.js` (prüft: jede Musterantwort wird akzeptiert, keine kaputten Texte, Nummern eindeutig).
5. Screenshot (Tablet 1280×800, Handy 412×900) von Übersicht und jeder Aufgabe inkl. Musterlösung prüfen, dann pushen und Screenshot schicken.

## Vorlage

```js
// Nachhilfe 19.12.2026 – Lambacher Schweizer 10, S. 54
import { Z, T, A, R, M, S, zt, kontextGrafik } from '../schritte.js';

export default {
  id: '2026-12-19-parabeln',          // eindeutig, steht in der Adresse
  datum: '2026-12-19',
  titel: 'Quadratische Funktionen',   // Überschrift der Sammlung
  quelle: 'Buch S. 54',               // erscheint klein daneben
  aufgaben: [
    {
      nr: '3', titel: 'Scheitelpunkt und Nullstellen', kurz: 'f(x) = x² − 4x + 3',
      text: 'Gegeben ist die Funktion \\(f(x) = x^2 - 4x + 3\\).',   // wörtlich aus dem Buch
      bild: '<svg …>',                 // optional: Abbildung aus dem Buch als SVG nachgezeichnet
      anleitung: { punkte: ['…'], beispiel: '…' },   // optional: Knopf „Anleitung“
      grafik: { funktionen: [(x) => …], einheiten: { x: 10, y: 8 }, mitte: { x: 2, y: 1 } },  // sofort sichtbar (gegebener Graph)
      grafikNachher: { funktionen: [(x) => …] },     // erst nach allen Teilaufgaben (verrät sonst die Lösung)
      teile: [                          // a), b), c) … werden automatisch vergeben
        T({ titel: 'Scheitelpunktform', frage: '…', label: 'f(x) =', f: (x) => (x - 2) ** 2 - 1, plain: '(x-2)^2-1', tipps: ['…', '…'], loesung: '\\(…\\)' }),
        Z({ titel: 'Scheitelpunkt', frage: '…', felder: [{ label: 'x_S =', soll: 2 }, { label: 'y_S =', soll: -1 }], tipps: ['…'], loesung: '\\(S(2 \\mid -1)\\)' }),
        M({ titel: 'Nullstellen', frage: '…', soll: [1, 3], tipps: ['…'] }),
        A({ titel: '…', frage: '…', optionen: [{ id: 'o', text: 'nach oben' }, { id: 'u', text: 'nach unten' }], soll: 'u', loesung: '…' }),
        S({ titel: 'Begründung', frage: '…', tipps: ['…'], loesung: 'Musterlösung als Text' }),  // nicht automatisch prüfbar
      ],
    },
  ],
};
```

## Bausteine

| Baustein | Wofür | Wichtig |
|---|---|---|
| `Z` | eine oder mehrere Zahlen | `soll` als Zahl, Einheit über `nach: '\\text{ cm}'`, Toleranz `tol` (Standard 0,011) |
| `T` | ein Term | `f` als JS-Funktion **und** `plain` (Musterantwort für den Test); geprüft an 30 Stellen in [−5; 5], sonst `xs: stellen(a, b)` |
| `M` | Lösungsmenge | `soll` als Zahlen, exakte Darstellung über `tex: ['\\sqrt{2}', …]` |
| `A` / `R` | Auswahl / mehrere Zeilen mit Auswahl | |
| `S` | Begründen, Zeichnen, Konstruieren, Erklären | Schülerin löst auf Papier, dann Lösung zeigen |

Grundsätze: Tipps gestuft (erst Ansatz, dann Rechenweg), Musterlösung vollständig mit Rechenweg, Kommazahlen mit `{,}` im TeX. Lieber eine Teilaufgabe mehr als eine überladene.
