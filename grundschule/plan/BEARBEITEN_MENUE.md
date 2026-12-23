# Bearbeiten-Menü der Bausteine

Rechts neben dem Blatt (am Handy unten) steht für jeden Baustein dasselbe Menü mit denselben vier Gruppen:

| Gruppe | Inhalt |
|---|---|
| Aufgabe | Art der Aufgabe, Inhalte (Automatisch oder Eigene), was dazu gehört, Aufgabenstellung |
| Umfang | Schwierigkeit, Anzahl, Zahlenraum |
| Hilfen | Beispiel, Wortspeicher, Forscherfrage, Vorlesen |
| Aussehen | Lineatur, Farben, Größen, Quelle, Sterne; zugeklappt, daneben steht, was geändert wurde |

## Neue Einstellung einbauen
- Einsortiert wird in `js/blatt/menue.js` über den Schlüssel des Feldes. Passt das nicht, bekommt das Feld `gruppe: "umfang"` o. Ä.
- Jedes Feld braucht einen Stand: entweder in `neu()` oder als `std` am Feld. Sonst zeigt das Menü keine Auswahl.
- Das Bedienelement wählt `menueFeld()` in `js/blatt/editor.js` selbst: Knopfreihe, wenn alle Texte ganz hineinpassen, sonst eigene Ansicht. Texte werden nie abgeschnitten.
- Die wichtigste Auswahl („Art der Aufgabe“) bekommt in ihrer Ansicht kleine Bilder. Ausgenommen sind die Typen in `OHNE_BILD`.
- Lange Mehrfachlisten (`data-mehrliste`) werden zu „8 von 22 gewählt“ mit Alle, Keine und Suche.

## Regeln
- Eine Stufe setzt immer alle Felder, die irgendeine Stufe des Bausteins ändert (`stufeSetzen`). Das Ergebnis hängt nicht davon ab, was vorher gewählt war. Sterne druckt sie nicht ungefragt.
- `fest` heißt nur noch „gesperrt“. „Auswahl beim Mischen behalten“ steht in `wahlFest`; Bausteine lesen es über `AB.behalten(d)`, das auch alte Blätter mit `fest` versteht.
- „Neu würfeln“ erscheint nur, wenn sich dabei auf dem Blatt etwas ändert (`wuerfelWirkt`).
- „Zurücksetzen“ stellt den Stand beim Einfügen her. Ist er nicht mehr bekannt (Blatt neu geladen), bleiben Aufgabe und Inhalte stehen.
- Mit dem Finger ist jede Tippfläche etwa 44 px hoch.

Prüfen: `node grundschule/tools/test/menue_test.js` (Server auf Port 8766).
