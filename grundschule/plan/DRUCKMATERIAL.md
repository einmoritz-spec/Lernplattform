# Zum Ausdrucken: gekauftes und geladenes Druckmaterial

Nur mit Zugangscode, nur für den eigenen Unterricht. **Titel, Texte, Bilder und Listen dieses Materials nie in dieses öffentliche Repo**, auch nicht in Tests oder Commit-Texte.

## Wo was liegt
| Was | Ort |
|---|---|
| Angaben von Hand | privat `quellen/grundschule/druckmaterial.json` |
| Maße, Sperre, Kartenrahmen (erzeugt) | privat `quellen/grundschule/druckmaterial-karten.json` |
| Vorschau je Seite | privat `dateien/grundschule/druckmaterial/<id>/<Seite>.webp` |
| fertige Liste für die App (von `tools/bauen.py`) | privat `dateien/grundschule/daten/druckmaterial.json` |
| PDFs, unverändert | Cloudflare R2, `druck/<id>.pdf`, Abruf über `material/druck/<id>.pdf` |

## Neues Material aufnehmen
1. PDF ansehen: fachlich richtig, sauberer Druck, keine Doppelung. Sonst weglassen.
2. Eintrag in `druckmaterial.json`: `id`, `titel`, `fach`, `art`, `klassen`, `kurz`, `von`, `teile` (`[Name, "3-6,9", 0]`, die 0 heißt „nicht vorausgewählt“), `orte` (`kl:<Kategorie>`, `eintrag:<id>`, `thema:<fach>/<id>`), wahlweise `tipp`, `hinweis`, `tafel`, `massstab` (einzelne Seiten ohne Rand in Originalgröße, etwa für ein Lineal). Bei Buchmodellen ist jede Kopiervorlage ein eigener Teil und nichts vorausgewählt.
3. `python3 tools/druckmaterial.py <Ordner mit <id>.pdf>`, danach `python3 tools/bauen.py`.
4. PDF hochladen: `tools/heftmaterial/hochladen.py druck` (Ablauf steht im Kopf der Datei).

## Drucken
- Immer die Originaldatei. Einzige Ausnahme: `"kleiner": true` bei riesigen Dateien (über 50 MB), Bilder dann mit 450 dpi. Danach mit dem Original in 300 dpi vergleichen.
- Ohne Sperre, eine Seite pro Blatt, farbig: Auszug aus dem Original, ohne Umrechnung.
- Sonst (gesperrt, 2 oder 4 pro Blatt, schwarz-weiß, Browser ohne PDF-Anzeige): Seiten mit 300 dpi gerendert, 5 mm Rand.
- PDFs mit Sperre gegen Ändern bleiben, wie sie sind. pdf-lib liefert dort leere Seiten.

## Tafel
`js/klasse/karten.js` zeigt einzelne Karten. Die Rahmen findet `tools/druckmaterial.py` über `tafel` (Seiten, Raster, ausgelassene Felder). Ohne Raster ist jede Seite eine Karte, `ausschnitt` `[x0, y0, x1, y1]` schneidet Kopf und Fuß ab.

## Test
`LP_HEFTE=… LP_MATERIAL=… node tools/test/druckmaterial_test.js [Ordner für Bilder]`
