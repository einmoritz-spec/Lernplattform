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
108 von 162 Übungen haben Aufgabenarten: alle mehrteiligen Übungen der Klassen 11/12, 10, 9, 7/8 und 5/6.
Neu gebaut (nicht nur freigelegt): Extremwerte (Hoch-/Tiefpunkte, Randwerte, Gewinn), Steckbrief „Parabel durch drei Punkte“.
Bei Übungen, deren Typen bisher an der Stufe hingen, wählt die Art den Typ (`artZweig` in trainer/gemeinsam.js).

## Noch ohne Aufgabenarten
Übungen mit nur einem Aufgabentyp oder gemischten Kurzaufgaben: aufleiten, baumbedingt, baumdiagramm, beurteilende-statistik,
bruchdezimal, bruchrechnen, dezimal, diagramme, dreisatz, einheiten, expgleichungen, fehlersuche, formeln, ggtkgv, gleichungen,
graphzuordnen, haeufigkeiten, kenngroessen, kombinatorik, lgs, lgs2, lineare-funktionen, logarithmen, parabelgerade, potenzen,
potenzfunktionen, rationale, rechenregeln, schnittgerade, sinusfunktionen, strahlensaetze, streuung, teilbarkeit, umkehraufgabe,
umkehrfunktion, vierecke, winkelbeziehungen, wurzel-log-funktionen, zahlbereiche, zahlenstrahl und alle Textaufgaben.
Kandidaten für neue Typen: Potenzen/Logarithmen/Exponentialgleichungen (nach Regel), Kombinatorik (nach Modell),
Potenz-/Sinusfunktionen (Eigenschaften / Werte / Verschieben), Textaufgaben (nach Sachthema).
