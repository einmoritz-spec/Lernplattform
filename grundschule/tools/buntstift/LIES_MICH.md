# Bilder für den Stil „Buntstift“

Die lebendige Startseite wird ohne Menü fotografiert und als ruhiges Buntstiftbild nachgemalt: feine Zeichnung aus der Vorlage mit Papierkorn. Keine Schraffur und keine Umrisse, das wirkte zu unruhig. Zu weich darf es auch nicht sein („nicht detailreich genug“).

1. Bilderordner verknüpfen (`python3 grundschule/tools/bilder_verknuepfen.py`) und im Hauptordner `python3 -m http.server 8765` starten. Währenddessen nichts an der App ändern, sonst kommt es mit aufs Bild.
2. `node aufnehmen.js /tmp/vorlagen [filter]` (alle 336 dauern gut eine halbe Stunde, Vorhandenes wird übersprungen), danach `node tiere.js /tmp/vorlagen [filter]` für weitere Tiere (gut eine Stunde)
3. `node symbole.js /tmp/vorlagen` und `python3 malen.py symbole /tmp/vorlagen /tmp/gemalt`
4. `python3 malen.py /tmp/vorlagen /tmp/gemalt [filter]`
5. `python3 eintragen.py /tmp/gemalt` kopiert die Bilder nach `bilder/buntstift` (Repo Lernplattform-Dateien) und trägt Farben und Plätze der Tiere ein.
6. `node horizont.js` (eine Minute) misst, wo in den Winterbildern der Himmel aufhört, für die Silvesterraketen (`js/szene-raketen.js`).

Der Filter ist ein Teil des Namens, etwa `wald-winter`. Ändert sich eine Landschaft, vorher ihre alten Dateien in beiden Ordnern löschen. Einzelne Jahreszeiten gehen auch, etwa `-herbst-`: `eintragen.py` lässt alles andere stehen. Für den See muss dabei auch `see-sommer-tag` aufgenommen (nicht gemalt) werden, daran misst `malen.py` das Ufer. Gebraucht werden Playwright, numpy und OpenCV.
