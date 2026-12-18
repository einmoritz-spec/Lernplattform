# Bildschirmtastatur für Mathe – Design und Plan

Stand 18. Dez. 2026 · nach gerenderten Entwürfen freigegeben („Sieht erstmal gut aus, Bau“).

## Ziel und Warum

In Mathe öffnet sich auf Handy und Tablet nie mehr die Tastatur des Geräts, sondern eine eigene Mathe-Tastatur.
Die Android-Tastatur verdeckt die Aufgabe, liefert x², √, π, Brüche nur umständlich und braucht für jedes Zeichen einen Ebenenwechsel.
Am PC mit echter Tastatur bleibt alles wie bisher (dort weiter die Symbolleiste unter den Feldern).

## Entscheidungen

- **Eine Tastatur für alle Fächer:** Mathe nutzt `gemeinsam/tastatur.js` (Gesten, Sprungleiste, Zurück-Geste, echte Tastatur, Einstellungen) und bekommt eigene Ebenen in `gemeinsam/tastatur-belegung.js`.
- **Ebene „term“** (Standard für alle Textfelder in Mathe):
  Variable · x² · 7 8 9 · Bruch · Löschen / y · x^□ · 4 5 6 · Mal · ( / π · √ · 1 2 3 · − · ) / f(x) · = · 0 · , · ‹ › · + · ✓
- **Ebene „fx“:** sin cos tan ln lg e^□ · Variablen a b c k n t z · < > ≤ ≥ : |□| e · zurück, Leertaste, ABC, ✓.
- **Ebene „zahl“** (Felder mit `inputmode="numeric|decimal"`): großer Block 7 8 9 ⌫ / 4 5 6 − / 1 2 3 Bruch / x√π 0 , ✓, höchstens 460 px breit.
- **Buchstaben** nur in Suche, Namensfeldern und künftigen Satzfeldern (`data-tastatur="de"`), ohne EN/DE-Taste.
- **Tablet breit** (ab 900 px Breite): „term“ und „fx“ zusammen auf einer Ebene in drei Blöcken.
- **Variablentaste:** zeigt die Variable des Feldes (`data-tastatur-var`, sonst aus „f(t) =“ im Feldnamen oder „Term mit t“ im Platzhalter, sonst x). Langes Drücken: x y z t a b k n.
- **Vorlagen mit Schreibmarke:** √ → `√(|)`, x^□ → `^(|)`, e^□ → `e^(|)`, sin → `sin(|)`, |□| → `abs(|)`. Mit Markierung wird die Markierung eingeschlossen.
- **Bruchtaste:** steht vor der Schreibmarke eine Zahl, Variable oder `)`, wird sie zum Zähler (`/(|)`), sonst entsteht ein leerer Bruch `(|)/()`. Die Formelvorschau zeigt ihn sofort als Bruch mit Platzhalter.
- **‹ ›:** Schreibmarke bewegen, Halten wiederholt; › springt vom Zähler direkt in den Nenner (`)/(` bzw. `)^(` in einem Schritt), ‹ entsprechend zurück.
- **Themenzeile:** `data-tastatur-extra="; < > ≤ ≥"` am Feld oder Vorfahren → schmale Zusatzreihe (Löser: Gleichungen/Ungleichungen; 3D: Punktnamen und |; Statistik: ; und Leerzeichen ␣).
- **Nur Tasten, die die App versteht:** kein ∞, ∛, °, % in Trainerfeldern (der Antwort-Parser kennt sie nicht).
- **Aussehen:** im Stil der Mathe-App (Slate/Blau, Inter), Variablen hellblau, Rechenzeichen und Vorlagen hellgrau, ✓ dunkel.
- **Einstellung:** im Burger-Menü „Eigene Tastatur“ an/aus (nur auf Touch-Geräten sichtbar), gerätebezogen wie in Englisch.
- **Alte Symbolleiste** auf Touch nur noch, wenn die eigene Tastatur aus ist.
- Taschenrechner-Fenster (`#trEin`) hat schon eigene Tasten: `data-tastatur="aus"`.

## Nicht-Ziele

Strukturierter Formeleditor (Kästchen-Navigation wie GeoGebra), Wortvorschläge, Diktat. `mathe/apps/*` (eigene Apps) bleiben vorerst unverändert.

## Aufgaben

1. Prüfskript `gemeinsam/tools/tastatur_mathe_pruefen.py` mit den Szenarien unten (zuerst rot).
2. `tastatur-belegung.js`: Ebenen `term`, `fx`, `zahl`, `termBreit`, Tasten `mathe` (Beschriftung, Einfügetext, Art, Varianten).
3. `tastatur.js`: `{m:…}`-Tasten (KaTeX-Beschriftung), Vorlagen/Bruch, ‹ › mit Halten, Variablentaste, Themenzeile, Ebenen-Wahl, Optionen `standard`/`ziffern`, Höhe mit Zusatzreihe.
4. Mathe einbinden: Skripte/CSS in `mathe/index.html`, Farben in `mathe/css/basis.css`, `feld()` setzt Variable/Extras, Löser/3D/Statistik-Extras, Namensfelder `de`, Taschenrechner `aus`, Symbolleiste nur ohne eigene Tastatur, Burger-Schalter.
5. Screenshots Handy/Tablet hoch/quer prüfen (auch Gauß-Feldreihe am Handy), Englisch-Prüfskript laufen lassen, Commit, Push.

## Prüf-Szenarien

Ableiten: `5x^4` tippen über Tasten → Feldwert `5x^4`, ✓ prüft · Bruch nach Zahl → `3/(4)` · leerer Bruch → `(1)/(2)` mit › in den Nenner ·
√ mit Markierung schließt ein · Variablentaste zeigt t bei „s(t)“ · Langdruck x → y · Zahlenfeld öffnet „zahl“ · f(x)-Ebene und zurück ·
Löser zeigt Themenzeile mit ≤ · Suche öffnet Buchstaben ohne EN/DE · PC ohne Touch → keine Tastatur, Symbolleiste wie bisher ·
Tablet quer → breite Ebene · Taschenrechner öffnet keine Bildschirmtastatur · Englisch-Prüfskript weiter grün.
