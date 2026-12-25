# Weltraumbilder: Bilddatenbank der NASA beim Thema „Sonne, Mond und Planeten“

Wunsch von Moritz (25.12.2026): Die Bilddatenbank der NASA in die App einbauen, unten bei den Bildern, klar zu sehen, Bilder direkt aufs Arbeitsblatt und an die Tafel.

## Aufbau
- `tools/weltraum.py`: Tabelle `LISTE` mit der festen Auswahl. Erzeugt `bilder/sachunterricht/weltraum/`, `daten/weltraum.json` und die Einträge `nasa-…` in `tools/bildquellen.json`.
- `js/weltraum.js`, `css/weltraum.css`: Knopf „Weltraum“ in der Mediathek (`MEDIATHEK.md`) und Fenster beim Bildeinfügen. Die Übernahme läuft über `js/fremdbild.js` (siehe `FREMDBILDER.md`).
- Suche in der ganzen Datenbank: direkt aus dem Browser bei `images-api.nasa.gov`, ohne Schlüssel, nur auf Englisch. `WOERTER` in `js/weltraum.js` übersetzt, `MEHR` hält je Gruppe ein Suchwort bereit.
- `nasa.js` im privaten Repo reicht Bilder aus der Suche durch, weil `images-assets.nasa.gov` das Auslesen im Browser nicht erlaubt. Ohne Freischaltung gehen sie nur an die Tafel. Die feste Auswahl braucht das nicht.

## Rechte
Regeln der NASA: https://www.nasa.gov/nasa-brand-center/images-and-media/ . Bilder der NASA sind für den Unterricht frei, die NASA muss als Quelle genannt werden.
In der Datenbank stehen aber auch Bilder anderer. Nicht aufgenommen sind zum Beispiel PIA21985 (CC BY-NC-SA), PIA22946 (CC BY, Kevin Gill), Bilder des Kometen 67P (© ESA) und Aufnahmen von EUMETSAT und Palomar.
Die Suche sortiert solche Bilder anhand der Angaben in Titel, Beschreibung und Urheber aus (`FREMD`, `ANDERE`). Was dort nicht vermerkt ist, erkennt sie nicht.

## Bild ergänzen
1. Auf https://images.nasa.gov Beschreibung und Urheber lesen. Nur aufnehmen, wenn die NASA als Urheber genannt ist und nichts von fremden Rechten dasteht.
2. Zeile in `LISTE` eintragen. Titel und Text nur mit dem, was die NASA dazu schreibt. Zeichnung, Montage oder veränderte Farben als Art angeben.
3. Weiße Ränder mit `BESCHNITT` entfernen.
4. `python3 tools/weltraum.py && python3 tools/vorschau_erzeugen.py && python3 tools/bildindex.py && python3 tools/bildquellen_pruefen.py`
5. Test: `node grundschule/tools/test/weltraum_test.js` (Webserver auf Port 8765 im Repo-Ordner).
