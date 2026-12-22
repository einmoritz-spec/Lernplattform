# Begleitmaterial der Zeitschriften

Stand 22. Dez. 2026 · fertig: Grundschule Deutsch 48–92 komplett (45 Hefte, 1133 Dateien, 728 MB).

## Entscheidungen
- Nur PDF (kein Word), Ton, kurze Erklärvideos und Bildpakete. Unterrichtsvideos mit erkennbaren Kindern bleiben draußen.
- Speicher: Cloudflare R2, Bucket `lernplattform-material`, Pfad `grundschule/material/<heft>/…` (10 GB frei) – keine weiteren privaten Repos.
- **Alles nur mit Code:** Der Bucket ist nicht öffentlich, der Worker `lernplattform-privat` gibt Dateien nur mit Schlüssel heraus. Auch Listen (`daten/heftmaterial/`) und Knöpfe gibt es nur in der geschützten Fassung.
- Knopf im Heft neben „Material zum Download“ (Variante A: Liste klappt auf), außerdem auf der Heftseite beim Beitrag. Beiträge ohne Kasten: Knopf oben rechts auf der ersten Seite (`ohne_kasten`).
- Ältere Hefte ohne PDF (48–70) als „nur Material“: eigene Zeile im Zeitstrahl, Klick auf den Beitrag öffnet die Liste, bei den passenden Themen und in der Suche, nicht im Literaturverzeichnis.
- Nicht massenhaft in Bausteine umwandeln; lohnende Kandidaten erst als Liste zeigen.

## Neues Heft einbauen
1. ZIP in einen eigenen Ordner entpacken.
2. `python3 tools/heftmaterial/einbau.py gd-91 <ordner>` – ordnet zu, verkleinert (jede Seite wird mit dem Original verglichen), schreibt `lernplattform-privat/quellen/grundschule/heftmaterial/<heft>.json`. Meldungen mit „!“ von Hand klären, Titel ohne Kasten im Heft in der JSON sauber benennen (bleiben beim nächsten Lauf stehen).
3. Hochladen: `hochladen.py --schluessel` → angezeigte Prüfsumme als Secret `UPLOAD_HASH` beim Worker setzen → `hochladen.py <heft> …` → Secret wieder löschen. (Domain des Workers muss im Netzwerkzugriff erlaubt sein.)
4. `python3 tools/bauen.py`, beide Repos pushen.

## Heft ohne PDF („nur Material“)
`lernplattform-privat/quellen/grundschule/zeitschriften/<heft>.md` mit `nur: material` im Kopf, je Beitrag `## Bezeichnung | S. | Material`, `druck: 15–17` (`druck: -` = Seite unbekannt, Zahl dient nur zum Sortieren) und `themen:`. Kommt das Heft später dazu: Datei durch eine normale Heftdatei ersetzen (gleiche Seitenzahlen) und `einbau.py` neu laufen lassen – Titel und Dateien bleiben. In `heftmaterial/` liegen dazu `zuordnung.json` (Gruppe → Beitrag von Hand) und `auslassen.txt` (Dateien, die draußen bleiben).

## Offen
- Heft 75: dänische Tonaufnahme ist beim Verlag leer · Heft 58: Video zur Vorgangsbeschreibung (463 MB) zu groß zum Übertragen
- Grundschule Mathematik, Sachunterricht, Fördermagazin, Grundschulmagazin, Grundschulzeitschrift
