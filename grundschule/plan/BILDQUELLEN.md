# Bildquellen auf Arbeitsblättern

Wunsch von Moritz (24.12.2026): Jedes fremde Bild auf einem Blatt bringt seine Quelle mit, sie steht klein unten auf dem Blatt und lässt sich im Bearbeiten-Menü an- und ausschalten (Standard: an). Fehlt sie, fragt das Tool nach.

## Auf dem Blatt
- Eine Zeile im unteren Seitenrand: „Bilder: Lehnert u. a. 2016, S. 29 · M. Muster, CC BY 4.0, wikimedia.org“. Jede Seite nennt nur ihre Bilder, gleiche Quellen einmal, Seiten desselben Buchs zusammen.
- Die Zeile nimmt nie Platz vom Inhalt. Neben der Seitenzahl bleibt Platz frei.
- Ausschneidekarten tragen die Quelle in der Karte. Im Word-Export steht sie in der Fußzeile.
- Eigene Zeichnungen, „Selbst gemacht“ und Fotos aus „Meine Fotos“ zeigen nichts.

## Wo die Quelle gespeichert ist
| Bild | Ort |
|---|---|
| hochgeladen, eingefügt, frei gesetzt | `bq` neben `src` |
| Tabellenspalte | `item.bq = { spalte: … }` |
| App-Bild ohne eigenen Bildplatz | `b.bqs = { pfad: … }` (nur wenn von Hand geändert) |
| Bilder der App | `js/blatt/bildquellen-daten.js`, erzeugt aus `tools/bildquellen.json` |

`bq` ist `{ a: "buch", t, s }`, `{ a: "netz", w, l, u }` (Urheber, Lizenz, Adresse) oder `{ a: "eigen" }`. Ein Bild aus mehreren Büchern: `t: "Buch A, S. 3 · Buch B, S. 5"`, `s: ""`.
Schalter: `b.herkunftAus` (ein Baustein), `doc.s.bqAus` (ganzes Blatt). Fehlen die Felder, ist die Quelle an. Feldnamen nicht ändern.

## Quellen der App-Bilder
`tools/bildquellen.py` sucht je Bild in dieser Reihenfolge: `bilder` (einzeln) in `tools/bildquellen.json`, Steckbriefe in `inhalte/`, Material-Seiten nach Buchkürzel, `ordner` (längste Regel gewinnt). Es läuft am Ende von `tools/build.py`.
Neues Bild: Zeile `"ordner/bild.webp": "kürzel seite"` eintragen. Ein Werk, das nicht in `daten/literatur.json` steht, kommt unter `werke`.
Unter `offen` stehen Ordner, deren Quelle bei Moritz erfragt ist.

## Eigene Zeichnungen auf Blättern
Regel von Moritz (25.12.2026): Sachbilder nicht selbst zeichnen. Ist ein Bild die Grundlage des Blatts (Bau eines Tiers, Schaubild, Werkzeug, Vorgang zum Beschriften), muss es ein echtes Foto oder eine richtige Zeichnung mit Quelle sein. Einzelnes Beiwerk darf gezeichnet sein, ebenso Kästchen, Pfeile, Zahlenstrahl, Raster und Umrisse zum Ausmalen.
- `tools/blattbild.py` setzt Bilder aus `bilder/` mit Linien, Nummern und Schreibkästen zusammen und trägt die Quellen als `bq` ein. Neue Bilder liegen unter `bilder/blaetter/`.
- Freigestelltes vergrößert prüfen. Nie zwei Aufgaben auf ein Foto legen. Zeigt das Foto die Sache nicht deutlicher als die Zeichnung, bleibt die Zeichnung.

## Prüfen
- `python3 tools/bildquellen_pruefen.py`: Bilder ohne Quelle, Angaben ohne Bild, eingebettete Bilder ohne `bq` in fertigen Blättern.
- `node grundschule/tools/test/bildquellen_test.js` (Server auf Port 8766).

## Druckkarten der Stundenplanung (`plan.karten`)
Beim Drucken steht die Quelle klein am unteren Rand jeder Karte mit App-Bild (`js/planung-karten.js`). Schalter „Quelle anzeigen“ im Kartenfenster, gespeichert als `quelleAus`. Bei einem hochgeladenen eigenen Bild fragt dasselbe Fenster „Woher ist das Bild?“; die Quelle steht als `bq` an der Karte (`liste[].bq`). Ohne Angabe zeigt die Karte „Quelle fehlt“, und vor dem Drucken wird erinnert.

## Nicht dabei
Tafeltool.
