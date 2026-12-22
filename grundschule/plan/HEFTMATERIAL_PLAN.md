# Begleitmaterial der Zeitschriften

Stand 22. Dez. 2026 · fertig: Grundschule Deutsch 90 und 91 (73 Dateien, 31 MB).

## Entscheidungen
- Nur PDF (kein Word), Ton, kurze Erklärvideos und Bildpakete. Unterrichtsvideos mit erkennbaren Kindern bleiben draußen.
- Speicher: Cloudflare R2, Bucket `lernplattform-material`, Pfad `grundschule/material/<heft>/…` (10 GB frei) – keine weiteren privaten Repos.
- **Alles nur mit Code:** Der Bucket ist nicht öffentlich, der Worker `lernplattform-privat` gibt Dateien nur mit Schlüssel heraus. Auch Listen (`daten/heftmaterial/`) und Knöpfe gibt es nur in der geschützten Fassung.
- Knopf im Heft neben „Material zum Download“ (Variante A: Liste klappt auf), außerdem auf der Heftseite beim Beitrag.
- Nicht massenhaft in Bausteine umwandeln; lohnende Kandidaten erst als Liste zeigen.

## Neues Heft einbauen
1. ZIP in einen eigenen Ordner entpacken.
2. `python3 tools/heftmaterial/einbau.py gd-91 <ordner>` – ordnet zu, verkleinert (jede Seite wird mit dem Original verglichen), schreibt `lernplattform-privat/quellen/grundschule/heftmaterial/<heft>.json`. Meldungen mit „!“ von Hand klären, Titel ohne Kasten im Heft in der JSON sauber benennen (bleiben beim nächsten Lauf stehen).
3. Hochladen: `hochladen.py --schluessel` → angezeigte Prüfsumme als Secret `UPLOAD_HASH` beim Worker setzen → `hochladen.py <heft> …` → Secret wieder löschen. (Domain des Workers muss im Netzwerkzugriff erlaubt sein.)
4. `python3 tools/bauen.py`, beide Repos pushen.

## Offen
- Grundschule Deutsch 71–89 und 92, danach 48–70 (nur Material, keine Hefte)
- „Deutschunterricht für alle“ (vermutlich Heft 58): ZIP zu groß, muss entpackt werden; Material zu Heft 78 fehlt; dänische Hördatei aus Heft 75 defekt
- Grundschule Mathematik, Sachunterricht, Fördermagazin, Grundschulmagazin, sobald das Material da ist
