# Vollbild-Planer für Wochenplan, Laufzettel und Stationskarten

Stand: 16. Dez. 2026 – umgesetzt (Etappe 1–4). Nach Mockups freigegeben (Mockup A „Liste mit Live-Blatt“ und C „Stationen-Werkstatt“; Wochenbrett B entfällt, weil Aufgaben selten Tagen zugeteilt werden). „(Vorschlag)“ = von Claude festgelegt.

## Wozu
Wochenpläne und Stationen bequem mit viel Platz bauen: alle Spalten nebeneinander, das echte Blatt live daneben, alte Wochen und häufige Aufgaben wiederverwenden. Nutzer ist nur Moritz.

## Seine Vorgaben
- Aufbau wie Mockup A, Stationen wie Mockup C.
- KW nur im Editor; auf dem Kinderblatt stehen nur die Daten (z. B. „14.–18.12.“).
- Eigene Spalten hinzufügen können.
- Tage selten → kein Wochenbrett; stattdessen fertige Spalte „Tag“ (Mo–Fr) zum Einschalten (Vorschlag).
- Zettel (Post-its) müssen im Planer überall funktionieren (Taste „n“, an Feldern, Zeilen, Karte, Leisten).
- Der Planer erkennt, wenn der Plan über eine Seite läuft oder die Aufgaben-Spalte zu schmal wird, und schlägt Querformat bzw. kleinere Schrift (ganzes Blatt) vor – vorher ausprobiert, Klick übernimmt.

## Nicht-Ziele
- Kein Wochenbrett, kein Bild auf Stationskarten (war nur eine Idee).
- Kein neues Speicherformat für die Zeilen: weiter Text mit „|“ (alte Blätter, Word, Übersetzung).

## Approaches
- **Gewählt:** eigener Vollbild-Planer (neue Datei js/blatt/plan-vollbild.js) über dem Editor, wie Baustein-Designer; schreibt in denselben Baustein, Vorschau über AB.layout/AB.seiteSvg.
- Verworfen: Seitenleiste nur breiter ziehen (kein Platz für Vorschau und Spalten); Wochenbrett (selten gebraucht).

## So funktioniert es
- Öffnen: Knopf ⤢ im Zeilen-Editor der Seitenleiste; „Fertig“, ‹ Blatt oder Esc schließt.
- Kopf: ‹ Blatt · Symbol + Name · Wochenschalter ‹ KW 51 · 14.–18. Dez. › (nur Wochenplan) · bei Stationen Umschalter Liste | Karten · Rückgängig/Wiederholen · Fertig.
- Wochen: jede Woche hat ihre eigene Aufgabenliste im Baustein (d.plaene, Schlüssel = Montag). Weiterschalten auf eine neue Woche übernimmt die Aufgaben der aktuellen Woche als Vorlage; zurückschalten zeigt die alte Woche wieder. Gedruckt wird die gezeigte Woche.
- Leiste: Spalten als Chips (Material, Sozialform, Zeit, Tag, Mo–Fr abhaken, geprüft, Smileys, Fächer farbig) + eigene Spalten + „+ Spalte“; Knopf „Nach Fach sortieren“.
- Eigene Spalten: Name, Art „Text“ (in jeder Zeile eintragbar oder leer zum Ausfüllen), „Ankreuzen“ (leeres Kästchen) oder „Auswahl“ (feste Werte, z. B. Mo,Di,Mi); stehen auf dem Blatt vor ●/★. Gespeichert in eigenen Spaltenplätzen der Zeile (ab Platz 6), Spaltenliste in d.spalten.
- Tabelle: eine Zeile je Aufgabe, alle Felder direkt bearbeitbar, Vorschläge für Fach/Material, Sozialform als drei Symbole, Pflicht/Wahl per Klick, Duplizieren/Löschen; Enter neue Zeile, ↑/↓ Zeile wechseln, Alt+↑/↓ verschieben, Ziehen am Griff.
- Vorschau rechts: die echte Blattseite mit dem Baustein, aktualisiert sich beim Tippen; „Leere Zeilen − n +“.
- Fuß: „Aus Woche … übernehmen“ (frühere Wochen dieses Plans), „Aufgabenspeicher“ (Aufgaben aus allen gespeicherten Plänen, suchbar, nach Fach; Klick fügt ein), Zusammenfassung „n Aufgaben · Pflicht · Wahl · ca. Min.“.
- Stationen (Laufzettel bzw. Stationskarten vom Laufzettel): links Stationsliste (ziehen = Nummern), Mitte große Karte wie gedruckt zum direkten Hineinschreiben (Titel, Auftrag, Material, Zeit, Sozialform), unten Daumen aller Karten + Laufzettel; Ansicht „Liste“ = Tabelle wie beim Wochenplan mit Laufzettel-Vorschau.
- Handy/Tablet: unter 1000 px Breite Vorschau als Umschalter, Tabelle als Karten untereinander (Vorschlag).

## Zettel im Planer
- Planer-Wurzel #abPlaner und feste ids für Bereiche, Zeilen (pvz-n), Zellen (pvc-Zeile-Spalte), Chips, Karten und Daumen; die Zettel merken sich den Kasten über die nächste id.
- Inhalt (Tabelle, Karten, Vorschau) gehört zum Blatt, Bedienung (Kopf, Leiste, Fuß) zum Editor; solange der Planer offen ist, werden Zettel des verdeckten Editors ausgeblendet (zettel.js: DECKEL/OBEN).

## Umsetzung
1. Wochen-Logik + eigene Spalten + Tag-Spalte + Datum ohne KW im Druck (bausteine-planen.js).
2. Vollbild-Planer Liste (plan-vollbild.js, CSS, Einstieg aus der Seitenleiste).
3. Stationen-Ansicht.
4. Prüfen (Screenshots Desktop/Handy/dunkel, Übersetzung), Push.

## Verbesserungen (16. Dez. 2026, von Moritz alle gewünscht)
1. Frühere Aufgaben beim Tippen vorschlagen (Wochenplan: gleiches Fach; Laufzettel: Stationen) – übernimmt auch Material, Sozialform, Zeit, Pflicht/Wahl, wenn leer.
2. Spalten im Tabellenkopf (× blendet aus, + fügt hinzu, eigene Spalten per Klick bearbeiten); Einstellungen nur fürs Blatt unter der Vorschau („Auf dem Blatt“); am Handy Knopf „Spalten“.
3. Wechsel in eine leere Woche fragt: Aufgaben übernehmen, nur die Fächer oder leer beginnen.
4. Neuer Wochenplan ohne Beispielzeilen: übernimmt Spalten, Einstellungen und Aufgaben des zuletzt bearbeiteten Plans, sonst leer; Woche = aktuelle Woche.
5. Doppelklick auf Wochenplan/Laufzettel/Stationskarten öffnet den Planer; Rechtsklick → „Im Planer bearbeiten“.
6. Eigene Spalten „Ankreuzen“ erscheinen auch in der Liste.
7. Leere Zeilen auf dem Blatt am unteren Rand ziehen.
8. Drucken, PDF und Word direkt im Planer (auch Strg+P).
9. Aufgaben aus dem Aufgabenspeicher an eine Stelle der Liste ziehen.

## Nachtrag: offene Punkte erledigt
- Platz-Hinweis schlägt in dieser Reihenfolge vor: Querformat, weniger leere Zeilen, kleinere Schrift nur im Plan (`b.fs`), erst danach kleinere Schrift fürs ganze Blatt.
- Zeilen tragen eine feste Kennung auf Platz 30 (`AB.planIds`, wird nicht gedruckt). Die Planer-IDs (pvz-, pvc-, pvst-, pvKarte-, pvdm-) nutzen sie, damit Zettel beim Umsortieren an der Aufgabe bleiben. Eine kopierte Zeile bekommt eine neue Kennung. `pipeText` lässt leere Zellen am Zeilenende weg.
- Drucken → „Wochenpläne drucken …“: nur die laufende und die kommenden Wochen; alle gespeicherten Blätter mit einem Wochenplan für diese Wochen (andere Klassen, Förderplan, Differenzierung) werden mit angeboten und sind vorausgewählt. Gedruckt wird nach Woche, darin nach Klasse (`wochenQuellen`, `wochenSeiten`).
- Auf dem Handy bleiben Drucken und Rückgängig in der Kopfzeile.
- Tests: `tools/test/test_wochenplan_planer.py` (12 Tests: Zeilentext, Seitenleiste, Blatt-Bearbeitung, Planer, eigene Spalte, Wochen, Vorschläge, Platz, Zettel, PDF/Word, mehrere Wochen, Stationskarten).
- Für wen: jeder Wochenplan hat `fuerKl` (z. B. 3a), `fuerArt` ("" ganze Klasse, "diff", "kind") und `fuerZus` (Stufe bzw. Name des Kindes). Das steht nicht auf dem Blatt und dient nur zum Ordnen und Drucken (`AB.planGruppe`, `AB.planGruppeDoc`, `AB.planKlassen`). Im Planer zeigt ein Knopf neben dem Titel die Angabe, das Fenster bietet „Kopie für andere Gruppe …“ an (ganzes Blatt, wahlweise mit Aufgaben oder nur mit Fächern; die Kopie öffnet gleich im Planer). Ein neuer Plan übernimmt nur die Klasse, nicht die Variante. Beim Drucken stehen die Pläne nach Gruppe sortiert; „Meine Blätter“ zeigt die Gruppe auf der Karte.

## Dateinamen (PDF, Word, Druckdialog, JSON)
- Arbeitsblatt: `Kl3 Mathe – Ordner – Titel (Fassung, Sprache, Silben) – Lösungen`. Der Ordner fällt weg, wenn er im Titel schon steckt, die Klasse oder das Fach, wenn es keine gibt.
- Wochenplan: `Kl3a Wochenplan 2026-KW51 (differenziert, leicht)` bzw. `(Mia)`.
- Mehrere Wochen/Gruppen: `Kl3a Wochenpläne 2026-KW51 bis KW52 (2 Fassungen)` oder `Wochenpläne 2026-KW51 – Kl2, Kl3a, Kl4a`.
- Klassennamen: `AB.klasseNorm` macht aus „Klasse 3 A“ den Wert „3a“ und aus „1-2b“ den Wert „1/2b“; Namen wie „Igelklasse“ bleiben. `AB.klasseCode` erzeugt das Datei-Kürzel (Kl3, Kl3a, Kl1-2b), damit die Suche nach „Kl3“ alles für die dritte Klasse findet. Die Klasse steht vorn, damit die Dateien nach Klasse zusammenstehen; das Jahr steht vor der KW, damit sie zeitlich richtig sortiert sind (ISO-Jahr, z. B. 2026-KW53).
- Beim Drucken steht der Dateiname im Seitentitel, damit „Als PDF speichern“ ihn vorschlägt.

## „Für wen“ am ganzen Blatt
- Die Angabe liegt jetzt am Blatt (`doc.s.fuerKl`, `fuerArt`, `fuerZus`) und ist für jedes Arbeitsblatt optional. Eingestellt wird sie oben in der Leiste unter „Klasse“ (unter der Klassenstufe), auf der Seite „Informationen“ und für Wochenpläne über den Knopf im Planer.
- Ältere Wochenpläne mit der Angabe am Baustein werden beim Öffnen übernommen (`AB.fuerUmziehen` in `migrieren`); `AB.planGruppeDoc` liest Blätter, die noch nicht geöffnet wurden, mit der alten Angabe weiter richtig.
- Ein neues Blatt übernimmt die Klasse vom gerade offenen Blatt, aber nicht die Variante. In „Meine Blätter“ findet der Klassenfilter 3a auch unter Klasse 3.
- Dateiname eines Arbeitsblatts mit Gruppe: `Kl3a Mathe – Stellenwerttafel (differenziert, leicht)`.
