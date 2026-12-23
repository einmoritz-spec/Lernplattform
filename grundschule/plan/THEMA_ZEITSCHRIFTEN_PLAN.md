# Zeitschriften auf der Themenseite

Stand 23. Dez. 2026 · umgesetzt in `js/thema-hefte.js`, `css/thema-hefte.css`, eingebunden in `zeigeThema` (`js/app.js`)

## Ausgangslage
- Bis zu 90 gleich große Karten je Thema (Kinderbücher 81, Muster 90), ohne Gruppen und Filter, unter den Aufgaben versteckt. Am Handy rund 10.700 px lang.
- Dieselben Beiträge standen noch einmal in den Unterrichtsideen, dort nach Zeitschrift sortiert.
- Ob es Arbeitsblätter gibt, war erst nach dem Öffnen des Hefts zu sehen.

## Aufbau
- Eigener Reiter „Zeitschriften“ mit Anzahl (am Handy „Hefte“). Nur vorhanden, wenn es Beiträge gibt, also nur mit Code.
- Gruppen nach Zweck: Unterrichtsideen, Arbeitsblätter (Hefte, von denen nur das Material da ist), Leistung & Beurteilung, Knobelei, Zur Sache, Magazin, Eltern.
- Je Gruppe zuerst 6 Beiträge (Tablet 4, Handy 3), „Alle ansehen“ zeigt den Rest.
- Reihenfolge: im Thementext beschriebene Beiträge, dann Beiträge mit diesem Thema an erster Stelle in `themen:`, dann der Rest; jeweils neueste zuerst.
- Leiste ab 8 Beiträgen: Rubrik, „Mit Material“, Suche. Die Klasse kommt aus der Auswahl in der Unterleiste; Beiträge ohne Klassenangabe bleiben immer sichtbar.
- Zeile: Titelseite, Titel, zwei Zeilen Beschreibung, Klasse, Heft, Seiten, Material-Knopf. Klick klappt auf: ganze Beschreibung, was sonst nötig ist, „Beitrag lesen“, „Zum Heft“, andere Themen.

## Unterrichtsideen
- `ThemaHefte.trennen` verschiebt beim Anzeigen jede Idee, deren Belege alle auf genau einen Beitrag dieses Themas zeigen, zu diesem Beitrag. Alle anderen Ideen bleiben im Reiter „Unterricht“, dort führt ein Verweis zu den Heftideen.
- Die Themendateien bleiben unverändert. Neue Ideen aus Heften wie bisher mit Beleg `[[heft seite]]` in `## Unterrichtsideen` schreiben.
