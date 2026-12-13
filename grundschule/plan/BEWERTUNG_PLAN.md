# Bewertungsbögen im Arbeitsblatt-Tool + Layoutfehler KMK-Seiten (Dez. 2026)

## Teil A – Layoutfehler bei KMK-Karten (und PR)
Problem (Screenshot): In `.lp-bl.pr` (`columns:2 420px`, Blöcke `break-inside:avoid`) steht der kurze Einleitungsblock allein in Spalte 1, der lange Listenblock allein in Spalte 2 → links riesige Leerfläche.
Lösung:
- Untitelter erster Block (Einleitungssatz „Die Schülerinnen und Schüler können …") über die volle Breite (`column-span:all`), danach die Listenblöcke.
- Listen dürfen in der Mitte umbrechen (`break-inside:auto` für Blöcke mit `ul`, einzelne `li` bleiben ganz: `li{break-inside:avoid}`), damit beide Spalten gefüllt sind; kurze Listen (≤ 4 Punkte) einspaltig.
- Danach ALLE 50 KMK-Karten + PR-Karten per Screenshot prüfen (Desktop, Seitenleiste eingeklappt): keine Karte mit Leerspalte > ~3 Zeilen; Karten mit mehreren Blöcken (z. B. Standards mit `[Label]`-Blöcken) ebenso.
- Dasselbe Prinzip gilt für alle Lehrplan-Karten (Regel „nie leere Spalten") – bei `zwei`/`n2..n4` kurz gegenprüfen.

## Teil B – Bewertungs- und Checklisten-Bögen
Quellen: 13 hochgeladene Dateien (Buchvorstellung, Gedicht, Plakat, Präsentation je in „einfach", „Schüler", „Klasse" + Bewertungskriterien Geschichten). Vorbild-Inhalt wird übernommen, Tippfehler korrigiert („Kritierien", „Quizz", „Köperhaltung", „eine Schluss", „Ich nenne : den").

### Die drei Formen (aus den Dateien abgeleitet)
1. **Checkliste für Kinder** (einfach/„Checkliste"): Spalten Bereich | Ich-Satz | erledigt-Kästchen. Variante „Auswertungsbogen" (Plakat): Kriterium | ☺ 😐 ☹ (Smiley-Kästchen).
2. **Bewertung je Kind** (Schüler/Leistungsbewertung): Kopf mit Name, Spalten Bereich | Kriterium | Punkte „/1", Zeile Summe „/19".
3. **Klassenübersicht** (Klasse): **Querformat**, links Bereich | Kriterium | max. Punkte, rechts N leere schmale Spalten für Kinder (Kopfzeile „Name"), unten Gesamt. Anzahl der Kinderspalten einstellbar (Standard so viele wie passen, ~12–16).

### Datenmodell
`js/blatt/bewertung-daten.js`: je Thema
`{ id, name, titel, klasse?, gruppen:[{ bereich, kriterien:[{ ich:"Ich nenne …", kurz:"Titel", punkte:1, hinweis?:"0 Versprecher = 6 Pkt …" }] }] }`
Themen (Standard): `buch` (Buchvorstellung), `gedicht` (Gedicht aufsagen), `plakat`, `praesentation`, `geschichte` (Kurs 3/4, 29 Punkte, Bereiche Inhaltliches/Formelles/Überarbeitung/Präsentation). Texte 1:1 aus den .doc/.docx lesen (python-docx bzw. `soffice --convert-to`), nicht aus dem PDF-Rendering abtippen; Summen gegenrechnen (Buch 19, Präsentation 19, Geschichte 29; Gedicht/Plakat selbst summieren).
Hinweis: In den Klassenbögen steht pro Thema oft eine feinere Gliederung (z. B. Titel/Autor/Seitenzahl/Kapitel/Erscheinungsjahr/Lesealter je /1) als im Ich-Satz – im Modell über `kurz` + `punkte` je Einzelkriterium abbilden; der Ich-Satz fasst bei der Checkliste mehrere zusammen (`ich` an der Gruppe, `kriterien` für Punkte).

### Baustein (technisch, UI heißt „Bewertung", nicht „Baustein")
- Neue Datei `js/blatt/bausteine-bewertung.js`, Eintrag in `BLATT_SKRIPTE` und `EDITOR_SKRIPTE` in `js/app.js`; Typ `bewertung`, eigene Kategorie in `KAT` (kern.js): `["bewertung","Bewertung und Checklisten"]`; in der Bibliothek/„Einfügen" mit Überschrift „Bewertung" und Einträgen je Thema („Checkliste Buchvorstellung" …), die Wörter „Baustein"/„Aufgabe" tauchen für diese Einträge nicht auf (Arbeitsanweisung standardmäßig aus: `anw` leer lassen).
- Felder: Thema (5 + „Eigene Kriterien"), Form (Checkliste / Smiley-Bogen / Bewertung je Kind / Klassenübersicht), Punkte anzeigen an/aus, Name-Zeile an/aus, Anzahl Kinderspalten (nur Klassenübersicht), „2× auf dem Blatt" (Checkliste doppelt untereinander mit Schnittlinie, wie in den Originalen), Datum/„pünktlich zum ………" bleibt Freitext. „Eigene Kriterien" über die vorhandene `eigen`-Mechanik (`mitEigenen`), Zeilenformat `Bereich | Kriterium | Punkte`.
- Rendern wie die anderen Bausteine als SVG in mm (`S.rect/linie`, `txt`, `satz`, `AB.smiley`, Kästchen); Schrift = Blattschrift (Grundschrift/Andika), Kopfzeile fett.
- **Nie Seitenumbruch**: `render` liefert **kein** `br` (keine Bruchstellen). Höhe an verfügbare Seitenhöhe anpassen: Zeilenhöhe/Schriftgröße automatisch verkleinern (Minimum 8 pt), bleibt es zu hoch → Hinweis im Baustein-Band „passt nicht auf eine Seite" (nicht stillschweigend umbrechen). Zellen: Text bricht in der Zelle um, Spaltenbreiten aus Textlänge.
- **Querformat automatisch**: Beim Einfügen „Klassenübersicht" auf leerem Blatt → `s.format="quer"` setzen (Blatt hat dafür bereits `s.format`, `layout.masse`, PDF- und Word-Export kennen Querformat). Auf nicht leerem Blatt: kleines Angebot „Blatt auf Querformat stellen?" (Knopf), nicht automatisch, damit nichts verrutscht. Bogen nutzt immer volle Seitenbreite (`bf:1`), Rand wie im Blatt.
- Lösungsblatt: Bewertungsbögen erscheinen nicht im Lösungsblatt.
- Export: PDF = vorhandener SVG-Weg (Vektor). Word: echte, bearbeitbare Tabelle (wie Rechentabelle) mit Querformat-Abschnitt; Kästchen ☐, Smileys als Unicode/Bild; falls zu aufwendig: als Bild und im Bericht erwähnen.
- Vorlagen (`vorlagen.js`, Datei → Neu): 5 Themen × passende Form als fertige Blätter, z. B. „Bewertung Plakat – Klassenübersicht (quer)", „Checkliste Gedicht aufsagen (2× zum Ausschneiden)".
- Vorschläge (`vorschlaege.js`): Passende Bögen als Bausteine auf den Themenseiten Deutsch: vortragen (Präsentation, Gedicht), gedichte (Gedicht), kinderbuch/comics (Buchvorstellung), erzaehlung-schreiben/schreibprozess (Geschichte), plakat-nahe Themen (Plakat).

### Etappen (für Sonnet)
1. [ ] Teil A: CSS/Markup-Fix + Screenshots aller KMK-/PR-Karten (Prüfliste Leerspalten)
2. [ ] Daten aus den 13 Dateien extrahieren → `bewertung-daten.js` (Summen prüfen, Tippfehler)
3. [ ] Baustein `bewertung` mit den vier Formen, Auto-Anpassung an Seitenhöhe, kein Umbruch
4. [ ] Querformat-Logik (leeres Blatt automatisch, sonst Angebot), Seitenränder/Breite prüfen
5. [ ] Eigene Kriterien (`eigen`), „2× auf dem Blatt"
6. [ ] Vorlagen + Vorschläge auf Themenseiten
7. [ ] PDF- und Word-Export testen (Quer, 1 Seite, keine Umbrüche), Screenshots Original vs. Ergebnis je Thema/Form (Hoch und Quer), README + Arbeitsblatt-Plan ergänzen, pushen

### Prüfregeln
Jeden Bogen im Vergleich zum Original-PDF (liegt nach `soffice --convert-to pdf` vor) ansehen: gleiche Kriterien, gleiche Punkte, gleiche Summe, ein Blatt, kein Seitenumbruch, Text nirgends abgeschnitten, Kästchen sauber ausgerichtet. Vorschau auf Bildschirm = PDF = Druck.
