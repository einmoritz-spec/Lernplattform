# Wochenplan & Co. bequem selbst bauen (Arbeitsblatt-Editor)

Stand: 16. Dez. 2026 – Etappe 1–5 umgesetzt. Entwurf von Moritz freigegeben („nur für mich zum Bauen, soll möglichst gut funktionieren“). „(Vorschlag)“ = von Claude festgelegt.

## Wozu
Wochenpläne, Laufzettel, Stationskarten und ähnliche Listen-Bausteine sollen sich schnell, bequem und ohne Schreibregeln bauen lassen. Nutzer ist nur Moritz selbst (Lehrkraft baut, Kinder bekommen das gedruckte Blatt).

## Ziele
- Kein `Fach | Aufgabe | Material | P` mehr tippen – nirgends.
- Direkt auf dem Blatt in die Zellen schreiben (Tab weiter, Enter neue Zeile), Pflicht/Wahl per Klick.
- In der Seitenleiste eine echte Aufgabenliste: eine Karte je Zeile, ziehen zum Umsortieren, Vorschläge für Fach und Material.
- Jede Woche schnell den nächsten Plan: „Nächste Woche“ schiebt Datum/KW weiter.
- Stationen nur einmal eintragen: Laufzettel und Stationskarten kommen aus derselben Liste.
- Derselbe Zeilen-Editor überall, wo heute `|`-Zeilen getippt werden (eigene Bewertungskriterien, Zeitleiste, Beschriftungen).

## Nicht-Ziele
- Kein Verknüpfen mit Kinder-Arbeitsblättern oder Abgabe-Funktion (nur Druckblatt).
- Kein neues Datenformat: gespeichert wird weiter als Zeilentext mit `|` (alte Blätter, Word-Export und Übersetzung bleiben unverändert).

## Was nicht passieren darf
- Alte gespeicherte Blätter sehen anders aus oder gehen kaputt.
- Ein `|` im Aufgabentext zerschießt die Spalten.
- Farben nicht abschaltbar; bunte Einzelfarben.

## Wege, die zur Wahl standen
- **A – Gemeinsamer Zeilen-Editor + direkte Zellen auf dem Blatt (gewählt):** ein Bauteil für alle Listen-Bausteine, Speicherung bleibt Zeilentext.
- B – Wochenplan im Baustein-Designer nachbauen: frei, aber Abhak-Spalten, Legende, Leerzeilen müssten neu erfunden werden.
- C – Nur das Textfeld durch eine Tabelle (wie „Eigene Formate“) ersetzen: schnell, aber in der schmalen Seitenleiste seitlich scrollend und ohne Bedienkomfort.

## So funktioniert es

### Zeilen-Editor (Seitenleiste, Feldtyp `zeilen`)
```
⠿ (Mathematik  ) Buch S. 34, Nr. 1–3        ●  ⌄
⠿ (Deutsch     ) Lies den Text „Der Igel“.  ★  ⌄
   ⌄ aufgeklappt: Material [Buch] · Sozialform [👤 👥 👪] · Zeit [10]
+ Aufgabe
```
- Fach mit Vorschlagsliste (Fächer + schon benutzte), Pastellpunkt in der Fachfarbe.
- ● / ★ schaltet Pflicht/Wahl. ⌄ klappt Zusatzfelder auf. × beim Überfahren löscht.
- Enter = neue Zeile darunter, Rücktaste in leerer Zeile = Zeile weg, Alt+↑/↓ verschiebt, ⠿ ziehen sortiert um.
- Mehrere Zeilen einfügen (aus Word/Excel, Tab oder `|` getrennt) legt mehrere Aufgaben an.

### Wochenplan
- Zellen direkt auf dem Blatt beschreibbar, auch die Leerzeilen (werden dabei zu echten Aufgaben). Tab/Umschalt+Tab springt, Enter geht in die nächste Zeile (am Ende neue Zeile).
- Klick auf ● / ★ auf dem Blatt schaltet um.
- Neue Optionen: Fächer farbig (Pastell, abschaltbar, Standard an bei neuen Plänen), Spalte Sozialform (Symbole), Spalte Zeit, Abhaken „erledigt“ oder „Mo–Fr“.
- Woche-Feld (z. B. „KW 51 · 14.–18.12.“) wird auf die Woche-Linie gedruckt; „Nächste Woche“ schiebt KW und Daten um 7 Tage; „Aufgaben leeren“ behält die Fächer.

### Laufzettel + Stationskarten
- Laufzettel-Zeile: Name, Pflicht/Wahl; aufgeklappt Auftrag, Material, Sozialform, Zeit.
- Knopf „Stationskarten dazu“ fügt einen Stationskarten-Baustein ein, der alle Stationen des Laufzettels als Karten zeigt (halbe Seite = 2 je Blatt, oder ganze Seite). Texte auf den Karten sind direkt bearbeitbar und schreiben in den Laufzettel zurück.
- Einzelne Stationskarte wie bisher bleibt möglich (Quelle „Eigene Karte“).

### Weitere Bausteine mit `|`-Zeilen
Eigene Bewertungskriterien, Zeitleiste (eigene Ereignisse), Beschriftungen: Textfeld wird zum Zeilen-Editor.

## Umsetzung (Etappen)
1. Feldtyp `zeilen` in editor.js (Rendern, Binden, Tastatur, Ziehen, Einfügen) + CSS.
2. Wochenplan: Zonen auf dem Blatt (Text, Klick), Fachfarben, Sozialform/Zeit/Mo–Fr, Woche-Feld, Knöpfe.
3. Laufzettel/Stationskarten verknüpft.
4. Bewertung, Zeitleiste, Beschriftungen umstellen.
5. Übersetzungen der neuen Blatt-Texte, sprachen_pruefen.py, Screenshots (Blatt, halbe Breite, Seitenleiste, Handy), Push.
