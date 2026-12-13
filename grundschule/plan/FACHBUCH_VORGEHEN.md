# Fachbücher ins Portal einarbeiten – Vorgehen

Vorlage: Schulgarten-Buch Lehnert/Köhler/Benkowitz (2016) mit Materialband, eingearbeitet im Dezember 2026.
Gilt für alle weiteren Fachbücher, auch für Bücher zu nur einem Thema (z. B. Sachunterricht „Gewässer“).

## Grundsätze
- Inhalte gründlich aus dem Buch, nichts erfinden, nichts vereinfacht Falsches. Eigene Zusätze mit `[[ohne Beleg]]` markieren.
- Belege gebündelt hinter `###`-Überschriften (`[[lkb 23]]`, `[[mat 4.18]]`), nicht hinter jeder Aussage.
- Buchmaterial nie nachbauen: Original-Seite als Pop-up in voller Qualität, mit „PDF speichern“ und „Drucken“.
- Buchabbildungen (Zeichnungen) nie als unscharfes Pixelbild übernehmen: aus dem PDF mit `tools/fachbuch/abbildung_svg.py` als SVG (Vektoren 1:1, eingebettete Pixelbilder samt Masken nachgezeichnet). Nur wenn kein PDF da ist, `tools/vektorisieren.py` auf ein Pixelbild (schlechter).
- Bilder aus Buch und Material sauber ausschneiden (ohne Rahmen, Bildunterschrift, Textreste), sinnvoll benennen. Keine Fotos, auf denen Personen erkennbar sind.
- Keine Drive-Links. Repo bleibt privat: vor jedem Push `gh api repos/einmoritz-spec/Lernplattform --jq .private` muss `true` sein.
- E-Book-Kennzeichnung auf den Materialseiten nicht entfernen.
- Commits ohne Co-Author- oder Claude-Zeilen.

## Ablauf je Kapitel
1. Kapitel lesen (`pdftotext -f P -l P buch.pdf -`), Abbildungen sichten (`pdfimages -list`, `pdftoppm`).
2. Thema anlegen oder bestehendes Thema überarbeiten: `inhalte/<fach>/<id>.md` mit `buch:`-Zeile, Sachinfo, Typische Fehler, Für Kinder, Bilder, Aufgaben, Versuche, Unterrichtsideen, Spiele und Methoden, Differenzierung, Wortschatz. Lehrplanpunkte aus `daten/lehrplaene.json` eintragen.
3. Material-Pop-ups anlegen (`tools/fachbuch/material_seite.py`, mehrseitig `material_mehrseitig.py`, aus dem Ordner mit `mat.pdf` aufrufen).
4. Bilder nach `bilder/<fach>/<ordner>/` legen und im Abschnitt „Bilder“ einbinden.
5. Neue Themen-ID in `tools/build.py` (REIHE) eintragen, `python3 tools/build.py` laufen lassen.
6. Nur wirklich ergiebige Aufgabenbausteine bauen (`js/blatt/bausteine-<name>.js`, in `BLATT_SKRIPTE` und `EDITOR_SKRIPTE` in `js/app.js`, Vorschläge in `js/blatt/vorschlaege.js`):
   - gut durchdacht, im Tool voll einstellbar (Auswahl, Anzahl, Mischen, Lösung), vielfältige Formate (Verbinden, Beschriften, Ordnen, Ankreuzen, Zeichnen, Rechnen),
   - kein Lehrerwissen und keine Fachbegriffe ohne Grundschulbezug in Kinderaufgaben,
   - Richtig/Falsch ausgewogen (Hilfsfunktion `waehle`), Rechenaufgaben ohne Dopplungen und ohne Kommazahlen, wenn nicht nötig,
   - bei Widersprüchen im Buch keine Aufgabe zu diesem Punkt.
7. Prüfen: jeden Modus mit und ohne Lösung rendern (`tools/fachbuch/baustein_pruefen.py <typ> /tmp/x.png`), Portal-Abschnitte fotografieren (`abschnitt_foto.py <thema> <abschnitt> out.png 1400`), Screenshots an Moritz schicken.
8. Zum Schluss: Liste der „ohne Beleg“-Stellen und Unsicherheiten, Abgleich, ob alle Kapitel und alle Materialien eingebaut sind.

## Offener Punkt für das nächste Buch
`daten/material.json` ist bisher nur nach Materialnummer geordnet (für das Schulgarten-Buch, Kürzel `lkbm`). Für ein zweites Buch mit eigenen Materialnummern braucht es ein Buchkürzel im Schlüssel (z. B. `gew-1.1`), sonst überschneiden sich die Nummern. Die Skripte in `tools/fachbuch/` sind dafür noch anzupassen.

## Bilder als WebP

Neue Bilder (aus PDFs ausgeschnitten oder einzeln hochgeladen) immer als WebP ablegen: `cd grundschule && python3 tools/webp.py bilder/…/datei.png` wandelt um (verlustfrei oder visuell verlustfrei, je nachdem was kleiner ist) und passt die Verweise an. Original-PDFs bleiben unverändert.

Stand 13.12.2026: Geld komplett, Material 64 von 82 umgewandelt; Rest (Material 18, Schulgarten-Ordner) folgt mit `python3 tools/webp.py` ohne Pfad. Achtung: Bausteine hängen in den Schulgarten-Ordnern `".png"` per Code an (`BD + b[1] + ".png"`, `bausteine-bild.js`) – diese Stellen beim Umwandeln eines ganzen Ordners mit auf `.webp` stellen.
