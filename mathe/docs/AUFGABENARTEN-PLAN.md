# Aufgabenarten je Übung

Wunsch (Dez. 2026): Pro Übung nicht nur leicht/mittel/schwer desselben Typs, sondern mehrere Aufgabenarten zur Auswahl
(z. B. bei Extremwertaufgaben zuerst Hoch- und Tiefpunkte, dann Randwerte, dann Optimierung).

## So funktioniert es
- Ein Trainer exportiert `arten = [{ id, titel }]` und nimmt `neueAufgabe(stufe, art)` an.
- `art === 'mix'` mischt alle Arten, `art === undefined` verhält sich wie früher (Klassenarbeiten, alte Verlaufseinträge).
- Die Übungsseite zeigt oben in der Aufgabenkarte ein Auswahlfeld „Alle Aufgabenarten ▾“; die Wahl wird je Übung gespeichert,
  „Nochmal rechnen“ und der Verlauf merken sich die Art (Route `#/ueben/id/stufe/samen/art`).
- Tests: Jeder Trainer-Test läuft zusätzlich über alle Arten.

## Umgesetzt
- Extremwertaufgaben: Hoch-/Tiefpunkte, größter/kleinster Wert im Intervall, Optimieren Flächen, Volumen, Gewinn
- Kurvendiskussion: komplett, Hoch-/Tiefpunkte, Wendepunkte, Monotonie, Symmetrie/Verhalten/Achsenschnittpunkte
- Ableiten: Potenz-/Summenregel, Wurzeln und Brüche, Sinus/Kosinus/e-Funktion, Produktregel
- Nullstellen: Nullprodukt, pq/abc, Ausklammern, Substitution, Polynomdivision
- Tangente: Tangente, mit Normale, mit Schnitt x-Achse
- Trigonometrie: Seite, Winkel, Sinus-/Kosinussatz
- Exponentialfunktionen: Eigenschaften, Term aufstellen

## Nächste Kandidaten (Klasse 10 zuerst)
Potenzfunktionen, Sinusfunktionen, Wachstum, Quadratische Gleichungen, Parabeln, Lineare Funktionen, Steckbriefaufgaben,
Flächen (Integral), Stammfunktionen, Binomialverteilung, Vektoren. Jeweils prüfen, welche Teilaufgaben im Buch eigene
Aufgabentypen sind; vorhandene interne Varianten als Arten freilegen, fehlende Typen neu bauen.
