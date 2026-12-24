# Aufgabenarten je Übung

Wunsch (Dez. 2026): Pro Übung nicht nur leicht/mittel/schwer desselben Typs, sondern mehrere Aufgabenarten zur Auswahl
(z. B. bei Extremwertaufgaben zuerst Hoch- und Tiefpunkte, dann Randwerte, dann Optimierung).

## So funktioniert es
- Ein Trainer exportiert `arten = [{ id, titel }]` und nimmt `neueAufgabe(stufe, art)` an.
- `art === 'mix'` mischt alle Arten, `art === undefined` verhält sich wie früher (Klassenarbeiten, alte Verlaufseinträge).
- Die Übungsseite zeigt oben in der Aufgabenkarte ein Auswahlfeld „Alle Aufgabenarten ▾“; die Wahl wird je Übung gespeichert,
  „Nochmal rechnen“ und der Verlauf merken sich die Art (Route `#/ueben/id/stufe/samen/art`).
- Tests: Jeder Trainer-Test läuft zusätzlich über alle Arten.

## Umgesetzt (Stand 19. Dez. 2026)
Alle 180 Übungen haben Aufgabenarten. Abgeglichen mit dem Fachlehrplan Gymnasium Sachsen-Anhalt (2022):

- Teilaufgaben-Übungen: Generatoren tragen ihre Art (`als('art', …)` in potenzen/gemeinsam.js); `artTeile` zieht zuerst
  aus der gewählten Stufe, dann aus der Nachbarstufe. Neue Generatoren (`neu(...)` in klasse56.js) erscheinen nur bei
  gewählter Art, damit Klassenarbeiten unverändert bleiben.
- Textaufgaben: Art = Sachkontext (`artenAusKarte` in textaufgaben/gemeinsam.js).

Neu gebaute Aufgabentypen in dieser Runde (Lücken zum Lehrplan):
- Kl. 9 Potenzen: Zehnerpotenzen, wissenschaftliche Schreibweise, Einheitenvorsätze; negative Exponenten
- Kl. 9 Logarithmen: Potenz-, Wurzel- und Logarithmenschreibweise wechseln; Taschenrechner/Basiswechsel
- Kl. 10 Exponentialgleichungen: Ausklammern/Substitution, Wachstum und Zerfall (Zinseszins, Halbwertszeit, Überholen)
- Kl. 10 Sinusfunktionen: Funktionsterm aus dem Graphen, Wirkung der Parameter, periodische Vorgänge
- Kl. 10 Potenzfunktionen: Graphen zuordnen, Term aus zwei Punkten, verschobene Graphen (Asymptoten)
- Kl. 10 Umkehrfunktion am Graphen; Graphen zuordnen für Parabeln, Potenz-, Exp/Log- und Sinusfunktionen
- Kl. 10/11 Lage zweier Ebenen; LGS nach Verfahren bzw. Lösbarkeit
- Kl. 7/8 Prozent: Rabatt mit Skonto, Promille; Strahlensätze in Sachaufgaben (Schatten, Försterdreieck, Flussbreite);
  Gleichungen: Lösbarkeit und Grundbereich; rationale Zahlen: Quadratwurzeln und Näherungswerte
- Kl. 5/6: Dreisatz (Zuordnungen erkennen, zusammengesetzter Dreisatz), ggT/kgV-Sachaufgaben, Winkel in Vielecken,
  Haus der Vierecke und Rückwärtsaufgaben, Kenngrößen rückwärts und Ausreißer, Runden/Sachaufgaben mit Dezimalzahlen
- Streuung zweier Reihen vergleichen

Tests: tests/arten2.js löst jede Art × Stufe mit den Sollwerten.
