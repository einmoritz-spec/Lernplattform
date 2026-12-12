# Plan: Gleichungs- und Term-Löser

## Entscheidungen
- Erreichbar über einen Knopf in der Kopfzeile, zusätzlich in den passenden Themen verlinkt.
- Gleichungsrechner (quadratisch) und Term-Rechner gehen im Löser auf; alte Links führen zum Löser.
- Erklärtiefe standardmäßig ausführlich, umschaltbar auf kurz.
- Extras: Selbst versuchen, Graph-Kontrolle, Merkkästen je Methode, Beispielbibliothek.

## Grundidee
Eingabe eines Terms oder einer Gleichung → automatische Typerkennung → alle passenden Methoden als Umschalter → Rechenweg Schritt für Schritt (Umformung rechts als „| −3“, Zwischenergebnis, Begründung). Dazu Definitionsmenge, Probe, Lösungsmenge, Graph.

## Terme
Zusammenfassen, Klammern auflösen, ausmultiplizieren, ausklammern, binomische Formeln (beide Richtungen), faktorisieren; Bruchterme (kürzen, erweitern, Hauptnenner, Grundrechenarten, Definitionsmenge); Potenz-, Wurzel- (teilweise radizieren, Nenner rational machen) und Logarithmengesetze; Termwert; Polynomdivision, Horner; Formeln nach einer Variable umstellen.

## Gleichungen
Linear (auch mit Klammern und Brüchen); Bruchgleichungen; quadratisch (pq, abc, quadratische Ergänzung, Faktorisieren/Nullprodukt, reinquadratisch, Vieta); höhere Grade (Ausklammern, Substitution, Raten + Polynomdivision/Horner); Wurzelgleichungen (Quadrieren, Scheinlösungen); Betragsgleichungen (Fallunterscheidung); Exponentialgleichungen (gleiche Basis, Logarithmieren, Substitution); Logarithmusgleichungen; trigonometrische Gleichungen (Grundlösungen, Periode, Intervall); Ungleichungen (linear, quadratisch, Bruch; Lösung als Intervall); Gleichungen mit Parameter; LGS (Anbindung an LGS-Rechner); Näherung (grafisch, Bisektion, Newton).

## Extras
Grundmenge ℕ/ℤ/ℚ/ℝ; exakte Ergebnisse (Brüche, Wurzeln, π, ln) plus Näherung; Merkkasten je Methode; „Selbst versuchen“ (Schüler macht den nächsten Schritt, Prüfung auf Gleichwertigkeit, Tipp); Beispielbibliothek je Typ; Verlauf; Graph-Kontrolle.

## Technik
Eigene symbolische Rechenmaschine: Termbaum mit Normalform, Regelsystem mit Schrittprotokoll. Jeder Schritt wird numerisch auf Gleichwertigkeit geprüft. Tests mit tausenden Zufallsaufgaben je Typ.

## Phasen (Stand: alle 5 umgesetzt)
1. Rechenkern, Terme vereinfachen, lineare Gleichungen
2. Bruchterme/Bruchgleichungen, quadratisch und höhere Grade, Formeln umstellen
3. Wurzel-, Betrags-, Exponential-, Logarithmusgleichungen
4. Trigonometrie, Ungleichungen, Parameter, Näherungsverfahren
5. Selbst versuchen, Graph-Kontrolle, Verlinkung aus den Trainern

Nach jeder Phase: Tests, Screenshots (Desktop + Handy), Push.
