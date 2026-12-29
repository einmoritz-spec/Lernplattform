# Themenbilder (Illustrationen der Themenkarten)

Moritz hat am 28.12.2026 den Stil „Illustration“ gewählt. Ziel: Wer die Fachseite öffnet, ist beeindruckt. Jedes Bild ist eine kleine, fertige Szene, kein Symbol.

## Technik
- Gezeichnet wird in `tools/themenbilder/<fach>.py`, je Thema eine Funktion mit `@bild("<id>", hoch=(x, y, b, h))`. Gemeinsame Formen, Farben, Menschen, Pflanzen: `kit.py`. Was nur ein Fach braucht, steht als Funktion oben in dessen Datei. Neue gemeinsame Helfer nur unten in `kit.py` anhängen, vorhandene nicht ändern (andere Fächer nutzen sie).
- `python3 tools/themenbilder/bauen.py <fach> [id …]` schreibt `bilder/themen/<fach>/<id>.svg` (960 × 540, randlos) und `<id>-q.svg` (Ausschnitt `hoch` für die Themenkarten am Handy und die Suche; der Themenkopf nutzt überall das breite Bild und schneidet es am Computer rechts bündig, am Handy 9:4 zu) und trägt das Fach in `js/themenbilder.js` ein. Braucht `fonttools` und `brotli`. `--stand` zeigt, was fehlt.
- `node tools/themenbilder/schau.js <fach> [id …] --aus=/tmp/schau` macht die Bilder zum Prüfen: `gross`, `hoch`, `karten`, `dunkel`, `handy`, `kopf`.
- Fehlt ein Bild, zeigt die App das alte (`bild` in `daten/index.json`). Die alten Dateien bleiben: Sie sind Material für Arbeitsblätter.
- „Unterricht gestalten“ ist ein eigenes Fach `gestalten`: `gestalten.py` lädt `gestalten_a.py` bis `gestalten_e.py`, die Kennungen stehen in `gestalten_ids.py` (Klassenleben-Kategorien, `did-…` für Didaktik, dazu `planung`, `jahr`, `beobachtungen`). Neue Kategorie oder neues Didaktik-Thema: Kennung dort eintragen und Bild zeichnen.
- „Referendariat“ ist ebenso ein eigenes Fach `referendariat`: je Station ein Bild (`tools/themenbilder/referendariat.py`, Kennungen in `IDS`), gleiche Namen wie in `js/referendariat.js`.
- Keine Schrift als `<text>` (lädt in `<img>` nicht), sondern `wort()`. Höchstens 60 KB je Bild.

## Stil
1. **Randlose Szene mit Tiefe.** Hintergrund (Himmel, Wand, Tisch, dazu eine große helle Form hinter dem Motiv), Motiv, Vordergrund oder Anschnitt. Nie ein Gegenstand auf leerer Fläche.
2. **Ein Motiv, das den Titel erzählt**, groß, 55 bis 75 % der Höhe. In einer Sekunde erkennbar, auch 112 Pixel breit.
3. **Flächen statt Umrisse.** Keine schwarzen Konturen. Licht von links oben: helle Seite links, Schattenhälfte rechts (`halb`, `in_form`), ein kleiner Glanz, ein Schatten am Boden. Verläufe nur für Himmel, Licht und Leuchten.
4. **Farbe:** Der Grund kommt meist aus den vier Fachtönen (`FACH`), das Motiv aus der gemeinsamen Palette mit Rot, Gelb, Creme, Nachtblau als Gegenfarbe. Etwa jedes vierte Bild darf eine andere Stimmung haben (Nacht, Abendrot, Winter, Unterwasser), damit die Seite lebt. Benachbarte Karten nicht gleich aufbauen.
5. **Ein liebevolles Detail**, das man erst beim zweiten Blick sieht (Ameise am A, Hase im Beet). Es darf vom Thema nicht ablenken.
6. **Sachlich richtig.** Anzahlen, Uhrzeiten, Körperbau, Werkzeughaltung, Geografie stimmen und werden bei Unsicherheit nachgeschlagen. Ein Fehler im Bild ist für eine Lehrkraft schlimmer als ein schlichtes Bild.
7. **Menschen** nur, wo das Thema sie braucht, dann verschieden (Haut, Haar, Brille, Rollstuhl) und nie als Klischee. Körper hinter Tisch oder Bildkante enden lassen.
8. **Kein Kleintext**, keine Logos, keine Marken, keine bekannten Figuren. Einzelne große Buchstaben, Wörter oder Zahlen sind gut, wenn sie das Thema sind.
9. **Der Ausschnitt `hoch` ist eine eigene Komposition:** Motiv vollständig oder bewusst angeschnitten, nichts Wichtiges halb am Rand.

## Woran man ein schwaches Bild erkennt
Schwebende Teile, sichtbare Nähte zwischen Formen, Schatten auf der falschen Seite, gleichmäßig verteilte Kleinteile ohne Schwerpunkt, leere Fläche über einem Drittel, steife Arme, Hände ohne Halt, zwei Themen mit demselben Motiv, ein Motiv, das auch zu fünf anderen Themen passen würde.
