# Gretler – Regeln für die Themenseiten (zusätzlich zu GRETLER_AGENTEN.md)

**Ziel:** Moritz baut auf diesen Seiten Sachanalysen und spontane Stunden auf. Die Sachinfo muss deshalb **vollständig und fachlich genau** sein: jedes Thema deckt den zugehörigen Buchteil komplett ab (Abgleich am Ende melden: Buchabschnitt → wo im Thema), jede Aussage ist belegt.

## Format eines Themas (`inhalte/sachunterricht/<id>.md`)
Vorbilder ansehen: `inhalte/sachunterricht/wald.md`, `gewaesser.md`, `meer-kueste.md`.
- Kopf (YAML zwischen `---`): `titel`, `bereich: natur`, `klassen` (nur was der Lehrplan hergibt, meist `3, 4`), `kurz` (ein Satz), `lehrplan` (IDs aus `daten/lehrplaene.json` bzw. `lehrplaene/*.md`; Ausgangspunkt die IDs von `gewaesser`/`meer-kueste`, Perspektivrahmen-IDs `pr-…` passend wählen), `bild` (Pfad unter `bilder/`, z. B. ein Buchfoto), `buch: tpw 12–23 | gwf 72–73`, `schlagworte`, **`feld: wasser`**.
- Abschnitte (genau diese Überschriften, Reihenfolge egal, leere weglassen): `## Sachinfo` (mit `###`-Unterpunkten, Belege gebündelt hinter jedem Unterpunkt) · `## Steckbriefe` (nur die Browser-Zeile, siehe Auftrag) · `## Typische Fehler` (Fehlvorstellungen von Kindern, Liste) · `## Für Kinder` (einfacher Text) · `## Bilder` (`![Titel](sachunterricht/…/datei.webp)` je Zeile) · `## Aufgaben` (je Zeile `- ★ Frage => Lösung`, ★ bis ★★★, 8–14 gute Aufgaben, Richtig/Falsch ausgewogen, kein Lehrerwissen) · `## Versuche` (`### Name` + Text, nur mit Beleg oder `[[ohne Beleg]]`) · `## Unterrichtsideen` (Liste) · `## Spiele und Methoden` (Liste) · `## Differenzierung` (Hilfen/Fördern/Fordern) · `## Wortschatz` (`- Wort: Erklärung`) · `## Bücher und Medien` (Liste; das Buch selbst steht schon über `buch:`).
- Sachinfo-Unterpunkte nicht als lange Fließtextwand: kurze Absätze, Listen, Tabellen (`| a | b |`), Merkkasten `> …`.

## Bilder und Schaubilder
- Fotos aus den Einführungskapiteln (S. 5–53): sichten mit `pdfimages -list -f P -l P <pdf>`, holen mit `python3 tools/fachbuch/bild_holen.py <pdf> <PDF-Seite> <nr> sachunterricht/gewaesser-tpw/<thema>/<name>.webp`. Bildunterschrift des Buchs als Titel (eigene Kurzfassung). **Keine Fotos mit erkennbaren Personen.**
- Artenfotos liegen schon unter `bilder/sachunterricht/tpw/<gruppe>/` und dürfen in `## Bilder` verwendet werden (passend auswählen, nicht alle).
- Zeichnungen/Schaubilder des Buchs nie nachzeichnen, sondern als SVG holen: `F=6 python3 tools/fachbuch/abbildung_svg.py <pdf> <PDF-Seite> bilder/sachunterricht/gewaesser-tpw/<thema>/<name>.svg "x0,y0,x1,y1"` (Ausschnitt in pt; vorher die Seite mit `pdftoppm -r 72` rendern und Koordinaten bestimmen; Ergebnis ansehen – Beschriftungstext wird entfernt, ggf. eigene Beschriftung in der Bildunterschrift). Ergebnis immer per Bild prüfen.
- Nur in den Ordner `bilder/sachunterricht/gewaesser-tpw/<dein-thema>/`.

## Zum Schluss
`python3 tools/build.py` – keine Fehler für deine Dateien. Dann die eigene Seite ansehen: `python3 tools/fachbuch/abschnitt_foto.py` ist auf Schulgarten fest verdrahtet, deshalb so: Server `python3 -m http.server <freier Port 8800–8899> -d /home/claude/lernplattform` und mit Playwright `http://localhost:<port>/grundschule/#/thema/sachunterricht/<id>` öffnen, Abschnitte fotografieren und offensichtliche Darstellungsfehler beheben.
