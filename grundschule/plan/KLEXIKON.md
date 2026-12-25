# Klexikon in der App

Wunsch von Moritz (25.12.2026): das Kinderlexikon klexikon.zum.de bei fast allen Sachthemen, gut sichtbar, mit Übernahme aufs Arbeitsblatt und an die Tafel.

- **Daten:** offene MediaWiki-Schnittstelle (`api.php`, `origin=*`), ohne Schlüssel und ohne Freischaltung. Texte CC BY-SA 4.0, Bilder meist von Wikimedia Commons mit eigener Lizenz je Bild.
- **Im Repo** liegen nur `THEMEN` in `js/klexikon.js` und `daten/klexikon.json` (je Artikel ein Satz und ein Bildpfad für die Kacheln).
- **Neues Thema oder anderer Artikel:** Zeile in `THEMEN` ändern (genaue Artikelnamen, oft Mehrzahl: „Bienen“), dann `python3 tools/klexikon.py`. Das meldet falsche Namen. Doppeldeutige Namen vorher ansehen: „Essen“ ist im Klexikon die Stadt, „Steckbrief“ der Fahndungsaufruf.
- **Fremdes HTML** wird nie eingesetzt. `lesen()` nimmt nur Text, Listen, Verweise und Bilder und lässt alles unter dem Strich am Ende weg.
- **Bilder:** Adressen auf `upload.wikimedia.org`, nur in 330 und 960 Pixeln. Lehnt Wikimedia ab (zu viele auf einmal), versucht `bildFehler` es noch zweimal. Bilder, die nur beim Klexikon liegen, lassen sich nicht auslesen (kein CORS) und haben deshalb keine Knöpfe für Tafel und Blatt.
- **Arbeitsblatt:** Baustein „Text“ mit Quellenzeile (`herkunft`), Absätze einzeln wählbar. Bilder über `js/fremdbild.js`.
- **Tafel:** Karte `js/klasse/klexikon.js`, `seiten()` teilt den Artikel in Stücke bis rund 65 Wörter mit je einem Bild. Die Karte „Thema“ hat dafür einen eigenen Reiter.

Test: `tools/test/klexikon_test.js`.
