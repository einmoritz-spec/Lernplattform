# Ordnung der Bausteinliste (Arbeitsblatt-Editor)

Ziel: Auch mit sehr viel Material findet man alles sofort. Deshalb gilt für **jedes** neue Material (Hefte, Bücher, Kopiervorlagen, Aufgabensammlungen):

## 1. Ein Ort: Fach → Bereich, nie nach Quelle
- Sortiert wird danach, **wofür** man etwas braucht – nicht, woher es stammt. Kein eigener Eintrag in der Fächerleiste für eine Quelle („Duden“, „Praxis Grundschule“ …).
- Fach = Eintrag der Fächerleiste (Mathe, Deutsch, SU, SG, Bewerten …), Bereich = Zwischentitel dort (`UNTER` in `js/blatt/editor.js`, bei SU/SG zusätzlich die Themen).
- Die Quelle steht nur klein im Auswahl-Pop-up (Untertitel) und – abschaltbar – als Quellenzeile am Baustein.
- Fächerübergreifendes (Schulstart, Klassenleben) → Fächerleiste „Klasse“ (`fach: "material"`). Reflexion/Bewertung → „Bewerten“.

## 2. Die Liste wächst nicht mit
In Fächern mit Kompetenzbereichen (Mathe, Deutsch) kommt fertiges Material **nicht** als einzelne Zeilen in die Liste, sondern in eine **Sammlung** je Bereich – eine schmale graue Zeile mit Stapel-Symbol, Klasse und Anzahl am Ende des Bereichs (die Themen stehen im Hinweis beim Überfahren und im Pop-up):
- **Textaufgaben** – fertige Aufgaben mit Wissen-Karten und Tests (`ta:…` in `js/blatt/sammlungen.js`)
- **Kopiervorlagen** – Originalseiten/Materialblätter (`kv:fach/bereich`, entsteht automatisch aus `ORT` in `js/blatt/bausteine-material.js`, sobald ein Bereich mindestens zwei Einträge mit `thema` hat; ein einzelner Eintrag steht direkt im Bereich)

Neues Material kommt **in die vorhandene Sammlung des Bereichs** (neue Gruppe = neuer Chip im Pop-up), nicht als neue Zeile. Weitere Sammlungsarten (z. B. „Arbeitsblätter“ für fertige Blätter aus mehreren Bausteinen) genauso: eine Zeile je Bereich.

In Themen-Fächern (SU, SG) ist der Bereich schon das Thema; dort stehen die Einträge direkt (Sätze aus mehreren Blättern als ein Eintrag mit Stapel-Symbol).

Ausnahme **Stationen** (Stand 22. Dez. 2026): Alle Stationskarten eines Themas (`AB.STATIONEN`) stehen als eine Zeile „Stationen“ beim Thema (`st:fach/thema`, entsteht automatisch). Im Pop-up wählt man beliebig viele; sie kommen als ein Baustein mit fortlaufenden Nummern aufs Blatt, hinter schon vorhandenen Stationen wird weitergezählt. Nummer und Sozialform lassen sich direkt auf der Karte anklicken (Zonen `zahl` und `wahl`, `zonenPop` in `js/blatt/editor.js`).

## Aussehen der Bausteinliste (Stand 15. Dez. 2026)
- Bereiche standardmäßig zugeklappt; Klick auf die Überschrift klappt auf/zu; der zuletzt genutzte Bereich ist beim nächsten Mal offen; die Suche klappt alle Bereiche mit Treffern auf.
- Einträge in zwei Spalten ohne Symbole, einzeilig; zu lange Namen am Ende des Bereichs über die volle Breite.
- Keine Zähler hinter Fach und Bereich, keine Sprung-Chips.
- Keine Schnellleiste (Titel, Text, Bild …) in der Seitenleiste – diese Bausteine stehen unter „Gestalten“ (dort auch „Symbol“); im „+“-Fenster auf dem Blatt bleibt sie.
- Beim Überfahren mit der Maus zeigt sich neben der Leiste eine Vorschau des Bausteins (nicht am Touchgerät, nicht bei Sammlungen).

## Lernbereiche, Zusammenlegen, getönte Fläche (Stand 16. Dez. 2026)
- SU und SG: Bereiche in der Reihenfolge der Thüringer Lernbereiche (HSK 2015, Schulgarten 2026), darüber ein kleiner grauer Trenner (`LERNBEREICHE` in `js/blatt/editor.js`). Neue Themen dort einem Lernbereich zuordnen. Trenner nur bei Land „Thüringen“ oder „Alle“.
- Thematisch Zusammengehöriges wird ein Bereich mit kleinen Zwischentiteln je Gruppe (`ZUSAMMEN`, z. B. Ernährung ← Obst und Gemüse, Saison und Region, Getreide und Brot, Trinken, Milch). Vorsilben wie „Obst: “ fallen unter dem passenden Zwischentitel weg.
- Mathe und Deutsch: Bereiche in der Reihenfolge des Thüringer Lehrplans 2026 (`UNTER`). Mathe: Zahlen, Rechnen, Rechenformate, Sachrechnen (= Zahl und Operation), Muster und Strukturen, Größen und Messen (mit Bruchteilen von Größen), Raum und Form, Daten und Zufall. Deutsch: Sprechen und Zuhören, Lesen und Schreiben lernen, Texte schreiben, Rechtschreiben, Lesen, Texte und Medien (Textsorten: Märchen, Sagen, Fabeln …), Sprache untersuchen.
- Bausteine aus einem anderen Fach zusätzlich zeigen: `ZUSATZ` (z. B. Nachspuren unter Deutsch → Lesen und Schreiben lernen).
- Aufgeklappter Bereich: getönte Fläche, Gruppen durch feine Linien getrennt.
- „Meine Fächer“ (Burger-Menü, `gsp.faecherAus`): abgeschaltete Fächer verschwinden auf Startseite, Reitern, Suche, Lehrplan-Suche und in der Bausteinliste.

## Eigene Namen (Stand 16. Dez. 2026)
- Rechtsklick → „Umbenennen“ geht für alles in der Bausteinliste: Fach (auch Fächerleiste), Lernbereich, Bereich, Zwischentitel, Baustein, Chip, Chip-Gruppe, Eintrag, Sammlung; eigene Formate und „Meine Bausteine“ speichern den Namen direkt.
- Gespeichert in `gsp.abNamen` (`f:`, `l:`, `b:`, `g:`, `t:`, `v:`, `k:`, `p:`, `r:` + Schlüssel). Bausteinnamen und Auswahl-Beschriftungen werden in `B` ersetzt (`namenAnwenden`), damit Liste, Browser, Favoriten und Bearbeiten-Menü gleich sind. Logik (Lernbereiche, Zusammenlegen, Ordnung) arbeitet immer mit den Originalnamen.
- Suche findet neuen und alten Namen; ein Treffer im Namen eines Bereichs, Zwischentitels oder einer Chip-Gruppe zeigt alle seine Einträge.

## 3. Im Pop-up
- Gruppen als Chips (Unterthemen), Suche über Namen und Aufgabentexte, Mehrfachauswahl, Doppelklick fügt eines ein.
- Reihenfolge wie in der Quelle (bei den Duden-Textaufgaben: Wissen → Üben → Test je Kapitel). Wissen-Karten beginnen eine neue Zeile.
- Gibt es dasselbe Material als bearbeitbare Bausteine **und** als Originalseiten: Umschalter „Einzeln | Ganze Seiten“.
- Zusammengehörige Blätter (Karten 1–4, 5–8 …) = ein Satz; unter jedem Blatt steht kurz, was darauf ist.

## 4. Klassenstufe immer dabei
- `kl` am Ort bzw. an der Gruppe; erscheint klein und grau als „(Kl. 4)“ hinter dem Namen und im Pop-up-Untertitel.
- Hat eine Sammlung Material für mehrere Klassen, zeigt das Pop-up einen Klassen-Umschalter; die Klasse des Blatts ist vorgewählt.
- Klassenstufe nur setzen, wenn die Quelle sie nennt – nicht raten.

## 5. Überall gleich
Bausteinliste, Baustein-Browser, Suche (Liste und Browser zeigen bei Sammlungen die Trefferzahl und öffnen das Pop-up mit der Suche), Favoriten/Zuletzt, „+“ auf dem Blatt und das Baustein-Verzeichnis (ausgeblendete Bausteintypen verschwinden auch aus den Sammlungen) benutzen dieselben Einträge (`bibDaten()`).

## Checkliste für neues Material
1. Fach und Bereich festlegen (vorhandene Bereiche nutzen; neuer Bereich nur, wenn es wirklich keiner ist).
2. Klassenstufe und Quelle eintragen.
3. Mathe/Deutsch: in die Sammlung des Bereichs (Gruppe = Unterthema). SU/SG: als Einträge beim Thema.
4. Zusammengehörige Blätter als Satz, mit Kurzbeschreibung je Blatt (aus dem Blatt gelesen, nichts erfinden).
5. Zuordnung zu den Themenseiten in `js/blatt/vorschlaege.js` ergänzen.
6. Liste, Browser, Suche und Pop-up per Screenshot prüfen (Desktop und Handy 390 px); `tools/sprachen_pruefen.py`.

## Durchsicht aller Bausteine (23.12.2026)
Maßstab: Ein Eintrag bleibt nur, wenn die Aufgabe etwas üben, erforschen oder zeigen lässt, das kein anderer Eintrag schon kann. Umgesetzt in `js/blatt/bausteine-auswahl.js` (nur ausblenden und umbenennen, nie löschen: gespeicherte Blätter und Favoriten brauchen die Typen und die Reihenfolge der Themenlisten).

**Ganz aus der Liste** (Typ bleibt für alte Blätter und fertige Arbeitsblätter):
| Baustein | Grund |
|---|---|
| Kästchenwörter | Wortumrisse sagen nichts über die Schreibweise. |
| Geheimschrift | Entschlüsseln statt lesen, kein Lernziel. |
| Buchstabensalat | Silbenrätsel übt dasselbe in sinnvollen Einheiten. |
| Schein und Wirklichkeit | Bilder vergleichen ohne Bezug zu einem Lernziel. |

**Wörtersuchsel bleibt:** Es stand auf der Streichliste, Moritz hat am 23.12.2026 entschieden, dass es drin bleibt.

**Zusammengelegt:** Unterschieden sich Einträge nur durch eine Einstellung (Bildart, Aufgabe, Thema der Reihenfolge), gibt es jetzt einen Eintrag; die Fassung wählt man in den Einstellungen. „Blitzlesen: Mo im Wunderwald“ ist eine Satzauswahl in „Stolperwörter“.

**Schulgarten gestrafft:** Zu speziell für die Grundschule oder doppelt waren z. B. Okulieren, Begriffe erklären, Spindelbusch, Fruchtform, Vitamin C und Nachbarschaftstabelle.

**Regel für neue Einträge:** Eine weitere Fassung eines vorhandenen Bausteins wird eine Einstellung, kein neuer Listeneintrag.

## Neue Einstellungen (24.12.2026)

Aus dem Planen der Beispielstunden. Voreinstellungen entsprechen dem alten Verhalten, alte Blätter sehen gleich aus.

- **Text überall:** drei und mehr Unterstriche („Name: ______“) werden als durchgezogene Schreiblinie gedruckt, nur Paare `__so__` unterstreichen. `☒` ist ein angekreuztes Kästchen.
- **Tabelle:** `breiten: "eigen"` mit `spB: "36, 30, 0"` (mm, 0 = Rest teilen; im Editor auch durch Ziehen der Spaltenlinie), `kh` Kopfhöhe in mm, `zh` bis 80, `ganz` = nicht auf zwei Seiten verteilen. `☐[x]` in einer Zelle wird auf dem Lösungsblatt angekreuzt.
- **Ankreuzen (`auswahl`):** eigene Bilder in `bilder: [{ src, ratio }]`, im Text als `[Bild 1]`: als Antwort (`+ [Bild 2] der Specht`) oder in der Frage. `bh` = Bildhöhe in mm.
- **Bild:** `bmm` = genaue Breite in mm (0 = aus), `loesung` = Text nur auf dem Lösungsblatt, `bilder[0]` = Lösungsbild.
- **Zeichenfeld (`zeichnen`):** `fb` = Breite je Feld in mm, `grund: "cm"` = Kästchen von 1 cm. Mit `fb: 100, h: 100` ist das Feld genau 10 cm mal 10 cm groß.
- **Absetzen:** `schnell: false` druckt „Schreibe das Wort dreimal.“ **Brieffehler:** `abschr: false` lässt den zweiten Auftrag weg, `auftrag2` ersetzt ihn. **Bewertung:** `titelAn: false` ohne Überschrift.
- **Größe zum Schreiben (`sh`, mm, 0 = wie bisher):** `zahlenmauer` Steinhöhe, `zahlenhaus` Stockwerkhöhe, `muster` und `rede` Kästchengröße, `nomen` (Mehrzahl) und `steigern` (Tabelle) Zeilenhöhe.
- **Bewertung:** `gr: "normal"` druckt in der Schriftgröße des Blatts statt klein. **Uhr:** `lang: true` zeichnet beim Zeigereinzeichnen den langen Zeiger schon ein.
- **Eigene SVG-Bilder mit Wörtern** erscheinen in der Schrift des Blatts, wenn im Bild Arial, Andika, sans-serif oder keine Schrift steht. Wer eine andere nennt (Georgia, Helvetica), behält sie. Filter, Muster, Skripte oder CSS im Bild: es bleibt ein gewöhnliches Bild (`svgbLesen` in `kern.js`).
- Eigene Bildplätze in weiteren Bausteinen: `bilderFeld(label, d => Anzahl)` in `bausteine-basis.js`, dazu wahlweise `nachBild(d, i)` am Baustein.

## Zahlen mit Würfelmaterial (26.12.2026)

Eigener Baustein `wuerfelmaterial` statt einer Einstellung bei `stellenwert`: Dort stehen Ziffern in einer Tabelle, hier ist das gezeichnete Material (Würfel, Stange, Platte) der Inhalt. Alle Aufgaben (ablesen, zeichnen, bündeln, vergleichen, Übersicht) sind Einstellungen dieses einen Eintrags. Bis zum Tausender stimmen alle Größen zueinander, mit ZT und HT passen die Tausender nicht mehr in wahrer Größe aufs Blatt. Dann sind Stange und Platte aus kleinen Tausenderwürfeln mit eigenem Gitter gebaut, und eine abschaltbare Zeile (`legende`) erklärt den kleinen Tausender (Hinweis von Moritz, 26.12.2026: sonst sieht ein T aus wie ein E).

## Zahlenkärtchen (26.12.2026)

Kein eigener Baustein, sondern eine Einstellung der Stellenwerttafel: `form: "karten"` zeichnet je Zahl ein Kärtchen zum Ausschneiden mit kleiner Tafel und Schreiblinie. Bis T passen drei nebeneinander, ab ZT zwei.
`leer: true` lässt die Kärtchen leer, eigene Zahlen gehen vor. Neu bei den Stellen ist „bis M“ (`MHTZTTHZE`), auch für die normale Tafel. Ohne `form` bleibt alles wie vorher.

## Sudoku (27.12.2026)

Ein Eintrag `sudoku` (`js/blatt/bausteine-sudoku.js`), alle Fassungen sind Einstellungen: lösen, Fehler finden, selbst erfinden; Zahlen, Formen, Farben, Bilder oder ein Lösungswort. Er steht unter Mathe, „Zahlen“, und über `ZUSATZ` auch unter „Rätsel“.

- **Schwierigkeit = nötiges Vorgehen**, nicht nur die Zahl der Vorgaben. Leicht: In einer Zeile, einer Spalte oder einem Block fehlt nur noch ein Feld. Mittel: In einem Block gibt es für eine Zahl nur einen Platz. Knifflig: Zeile, Spalte und Block zusammen betrachten. Ein 4×4 braucht das letzte Vorgehen nie, dort heißt knifflig: sehr wenige Vorgaben, und kein Feld steht sofort fest.
- Jedes erzeugte Rätsel geht genau so auf, ohne Raten, und hat deshalb genau eine Lösung. Vorgaben im Mittel (leicht, mittel, knifflig): 4×4 9, 6, 4; 6×6 24, 14, 10; 9×9 42, 34, 27.
- Ein Klick auf ein Feld gibt es vor oder leert es, aber nur, solange das Rätsel eindeutig bleibt. Eigene Rätsel meldet der Editor, wenn sie keine oder mehrere Lösungen haben.
- 9×9 gibt es nur mit Zahlen: Neun Bilder wären zu klein. Voreinstellung nach Klasse: 1 und 2 mit 4×4 und Regel als Bild, 3 und 4 mit 6×6.
- Test: `tools/test/sudoku_test.js`.

## Krimi-Rätsel (27.12.2026)

Ein Eintrag `krimi`, neben Sudoku unter Mathe, „Zahlen“, und über `ZUSATZ` unter „Rätsel“. Damit baut man eigene Fälle nach Art der Seite `krimi/`: Plan, Räume, Gegenstände, Figuren, Hinweise, am Ende das Gesuchte und das Aussehen des Blatts.

- Zeichnungen, Figuren und Grundregeln kommen unverändert aus `krimi/js/` (`zeichnen.js`, `leute.js`, `faelle.js`, `kern.js`). Hier dazu: `krimi-pruefen.js` (prüfen, Lösungen suchen, Lösungsweg, Sätze verstehen, Hinweise ergänzen), `krimi-vorlagen.js` (Orte, Räume, Gegenstände, Gesuchtes, Eingangsprüfung `sauber`), `bausteine-krimi.js` (Blatt), `krimi-ed.js` (Bauen in fünf Schritten).
- **Erst aufstellen, dann schreiben.** Weil die Aufstellung feststeht, sagt der Editor schon beim Tippen, ob ein Satz stimmt. Versteht er einen eigenen Satz nicht, wählt man die Bedeutung aus, der Wortlaut bleibt. Er rät nie.
- Fertig heißt: Jede Reihe und Spalte ist genau einmal besetzt, genau eine Figur ist allein mit dem Gesuchten, alle Hinweise stimmen, und es gibt genau eine Lösung. Die Schwierigkeit misst der Lösungsweg, nicht die Größe.
- **Auswahl geordnet:** Gegenstände stehen in der Reihenfolge Raum, Ort, alles andere, dazu eine Suche. Nur die erste Gruppe ist offen. Was passt, ergibt sich aus den Raumlisten der Orte und dem Feld `ort`, neue Vorräte brauchen im Editor nichts Eigenes. Umbenannte Räume erkennt der Editor an Boden und Farbe. Räume, Gesuchtes und Figuren sind genauso geordnet.
- Auf dem Blatt steht nie, wo das Gesuchte ist oder wer es war. Das zeigt nur die Lösung.
- Alles bleibt möglichst auf einer Seite: Plan und Schrift werden in kleinen Schritten kleiner.
- **Stufen:** fünf, in „Sehr leicht“ und „Leicht“ dazu drei feine (zum Einstieg, zum Üben, für Schnelle), gemessen am Lösungsweg. Was sie bedeuten, steht in `krimi/README.md`. Welche es bei welcher Größe gibt, sagt `KrimiPruefen.feinFuer`.
- **Fertiges Rätsel** auf der Startseite: Ort, Größe und Stufe wählen, `KrimiVorlagen.raetsel` würfelt Plan, Figuren, Hinweise und das Gesuchte. Trifft es die Stufe nicht genau, sagt der Editor das.
- **Wörter für die Hinweise** (Startseite und Schritt Hinweise): „Alle üblichen“, „Lagebeziehungen“ oder „Selbst wählen“. „Alle üblichen“ (`UEBLICH` in `kern.js`) heißt: „neben“ nur links oder rechts, darüber „hinter“, darunter „vor“. Gespeicherte Rätsel ohne Angabe behalten „neben“ für alle vier Seiten. Einstellbar sind die Wörter, die Bedeutung von „neben“ und der Wortlaut im Satz („über“ oder „hinter“). Gespeichert als `woerter` am Fall, geprüft in `woerterSauber`. Prüfung, Vorschläge, Tippkarten und „Fertiges Rätsel“ rechnen damit. Kommt ein ausgeschaltetes Wort noch vor, bietet der Editor „Austauschen“ an.
- **Wörterkasten mit Bildern** (`wortAn`): zeigt die Lagewörter, die im Rätsel vorkommen, mit kleinem Bild.
- **Auch zum Drucken der Seite `krimi/`:** `krimi/js/blatt.js` zeichnet mit `kern`, `layout`, `krimi-schrift`, `krimi-pruefen`, `krimi-vorlagen`, `krimi-tipps` und `bausteine-krimi`. Braucht der Baustein eine weitere Datei, gehört sie dort in die Liste. Danach auch `krimi/tools/spiel_test.js` laufen lassen.
- **Lagebeziehungen:** Bausteine mit `lage: 4, 5` oder `6` ziehen einen der zwölf Fälle dieser Größe aus `krimi/js/faelle.js`. Sie stehen auf der Themenseite `mathe/orientierung-raum` und unter „Raum und Form“.
- **Tippkarten** (Schalter „Tippkarten auf eigener Seite“, von sich aus aus): je Schritt eine Karte zum Ausschneiden mit dem Gedankengang, die Lösung steht auf dem Kopf. Gerechnet in `krimi/js/tipps.js`, gezeichnet in `krimi-tipps.js`. Nur wenn das Rätsel genau eine Lösung hat, und nie auf dem Lösungsblatt. Gibt `render` ein `neueSeite` zurück (Höhe in mm, auch in `br`), beginnt der Rest immer auf einer neuen Seite.
- Test: `tools/test/krimi_test.js`, ohne Browser mit `--rechnen`.

## Lesbarkeit (27.12.2026)

- **Buchstabensalat:** Alle Kärtchen eines Bausteins sind gleich groß und stehen links über ihrer Schreiblinie. „Auto“ nimmt die Spaltenzahl mit den wenigsten Reihen, lange Wörter belegen mehrere ganze Spalten.
- **Beschriftungen für Kinder** (Farbnamen der Naturschatzkiste, Felder bei „Schein und Wirklichkeit“, „Start“ der Lesespur, Namen in der Kräuterspirale) sind größer. Quellenangaben bleiben klein.
- **Wortfeld:** Die Aufgabenstellung nennt das Wort in der Mitte und wechselt mit „Wörter zur Auswahl zeigen“. Selbst geschriebene Aufgaben bleiben.
- Test: `tools/test/lesbar_test.js`.
