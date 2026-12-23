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
| Wörtersuchsel | Kinder suchen Buchstabenmuster, ohne das Wort zu verstehen oder zu schreiben. Kreuzworträtsel verlangt beides. |
| Kästchenwörter | Wortumrisse sagen nichts über die Schreibweise. |
| Geheimschrift | Entschlüsseln statt lesen, kein Lernziel. |
| Buchstabensalat | Silbenrätsel übt dasselbe in sinnvollen Einheiten. |
| Schein und Wirklichkeit | Bilder vergleichen ohne Bezug zu einem Lernziel. |

**Zusammengelegt:** Unterschieden sich Einträge nur durch eine Einstellung (Bildart, Aufgabe, Thema der Reihenfolge), gibt es jetzt einen Eintrag; die Fassung wählt man in den Einstellungen. „Blitzlesen: Mo im Wunderwald“ ist eine Satzauswahl in „Stolperwörter“.

**Schulgarten gestrafft:** Zu speziell für die Grundschule oder doppelt waren z. B. Okulieren, Begriffe erklären, Spindelbusch, Fruchtform, Vitamin C und Nachbarschaftstabelle.

**Regel für neue Einträge:** Eine weitere Fassung eines vorhandenen Bausteins wird eine Einstellung, kein neuer Listeneintrag.
