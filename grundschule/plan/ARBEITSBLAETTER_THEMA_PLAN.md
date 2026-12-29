# Arbeitsblätter auf der Themenseite

Im Reiter „Aufgaben & Material“ stehen zuerst alle fertigen Arbeitsblätter zum Thema, nach Klasse geordnet, mit Vorschau, Lösung und „Bearbeiten und drucken“. Darunter „Aufgaben zum Zusammenstellen“ (Bausteine) und „Bücher und Medien“.

## Woher die Blätter kommen
- Blätter der Beispielstunden (`daten/beispielstunden/…`), dort verlinkt.
- Eigene Blätter des Themas: `daten/arbeitsblaetter/<fach>/<id>.json`. Sie schließen Lücken: Für jede Klasse des Themas (`klassen` in der Themendatei) soll es mindestens ein Blatt mit Differenzierung geben.
- Verzeichnis `daten/arbeitsblaetter.json`, erzeugt mit `node tools/beispielstunden/werkzeug.js index`.
- Code: `js/thema-blaetter.js`, `css/thema-blaetter.css`. In der Planung heißen die eigenen Blätter `ab:<fach>/<id>`.

## Übersicht aller Blätter
- `#/blaetter` (Kachel „Arbeitsblätter“ auf der Startseite, „Fertige Blätter“ im Editor unter Datei): kleine Kacheln je Thema (Illustration und erstes Blatt), mit Fach, Bereich, Klasse und Suche. Ein Tipp zeigt die Blätter des Themas (`#/blaetter/<fach>/thema/<id>`), die Suche zeigt gleich Blätter. Code: `js/blaetter-uebersicht.js`, `css/blaetter-uebersicht.css`; Karte, Vorschau und Großansicht teilt sie mit der Themenseite (`js/thema-blaetter.js`).
- Jedes Blatt hat eine Adresse: `#/blaetter/<von>/<id>`, z. B. `#/blaetter/ab:mathe/geld/k2`. Die Portal-Suche führt dorthin (Gruppe „Fertige Arbeitsblätter“).
- Neue Blätter erscheinen nach `werkzeug.js index` von selbst.
- Test: `node grundschule/tools/test/blaetter_uebersicht_test.js`.

## Prüfen
Server im Repo-Ordner: `python3 -m http.server 8765`. Dann `node tools/beispielstunden/werkzeug.js pruefen ab:<fach>/<id> --bilder <Ordner>` (alle: `ab:alle`), als letzter Schritt `fest ab:<fach>/<id>` und noch einmal `pruefen`.

## Aufbau der Datei
```
{ "thema": "mathe/geld",
  "blaetter": [ { "id": "k2", "klasse": "2", "name": "Wie viel Geld ist es?", "kurz": "Beträge legen, vergleichen und auf verschiedene Arten bezahlen.",
      "s": { "titel": "…", "groesse": 16, "lin": "2", "klasse": "2" }, "bs": [ … Bausteine … ] } ] }
```
- `id`: `k<klasse>`, bei einem Paar `k1-basis` und `k1-erw`.
- `name` höchstens 60 Zeichen, sagt, worum es geht. `kurz` höchstens 140 Zeichen: was die Kinder tun und lernen.
- Paar statt Sterne: `"stufe": "basis"` und `"stufe": "erw"` in zwei Blättern derselben Klasse. Sonst ohne `stufe`.

## Was ein gutes Blatt ist
1. **Ein Kern.** Das Blatt übt oder erforscht genau eine Sache, die ein Kind dieser Klasse an diesem Thema lernen soll. Nicht der Kern eines Blatts, das es zum Thema schon gibt.
2. **Drei Niveaus an derselben Sache.** Die Aufgaben tragen `niveau` 1, 2, 3 (Sterne) in steigender Folge. Alle bearbeiten denselben Gegenstand:
   - ★ sichert den Kern für alle: Beispiel vorgegeben, Handlung oder Bild als Stütze, sofort beginnbar.
   - ★★ wendet an: ohne Stütze, neuer Fall, eigene Entscheidung.
   - ★★★ denkt weiter: begründen, Fehler finden, Regel formulieren, eigene Aufgabe erfinden, übertragen. Nie nur mehr oder größere Zahlen, nie „Male ein Bild“.
   - Ein Kind, das nur ★ schafft, hat etwas Sinnvolles fertig.
   - Klasse 1: höchstens drei Aufgaben mit Bildern, Verbinden, Ankreuzen, Legen, Malen mit Auftrag. Reichen drei Sterne auf einem Blatt nicht, dann ein Paar Basis und Erweitert.
3. **Fachlich richtig.** Sachaussagen stehen in der Mappe des Themas. Nichts aus dem Kopf ergänzen, was dort nicht steht, außer Rechnungen, Alltagswissen und Sprachbeispielen. Keine Quellenmarken auf dem Blatt.
4. **Eindeutig lösbar** mit dem, was auf dem Blatt steht oder jede Klasse hat. Braucht es Gegenstände (Magnet, Lupe), steht das oben in einer Zeile „Du brauchst: …“. Jede Aufgabe hat eine Lösung, bei offenen Aufgaben eine Beispiellösung („Zum Beispiel: …“).
5. **Der passende Baustein statt Text.** Zuerst Fachbausteine und Bilder der App ansehen. Lange Folgen gleicher Schreibaufgaben vermeiden: Jede Aufgabe verlangt etwas anderes (sortieren, zeichnen, messen, entscheiden, begründen).
6. **Bilder nur, wenn man sie braucht**: Das Kind arbeitet mit dem Bild. Kein Schmuck. Jedes Bild ist im Druck erkennbar und zeigt wirklich, was der Text sagt (ansehen!).
7. **Zur Klasse passend**: Schrift 18/16/15/14, Lineatur „1“/„2“/„3“/„4“, Rechnen auf Karo („k7“ Klasse 1/2, „k5“ Klasse 3/4), Schreibfelder 15/15/11/10 mm, Satzlänge und Wortmenge nach `MASS` in `tools/beispielstunden/im_browser.js`. Alle Regeln aus `BEISPIELSTUNDEN_PLAN.md`, Abschnitt „Arbeitsblätter“ und „Sprache“, gelten.
8. **Gut gestaltet**: eine Seite, zu 65 bis 95 % gefüllt, ruhig, klare Reihenfolge. Nur wenn es der Sache dient, zwei Seiten.
9. **Sicher**: Bei Versuchen, Werkzeug, Lebensmitteln und Garten steht der nötige Hinweis auf dem Blatt.

**Lieber kein Blatt als ein schwaches.** Passt zu einem Thema in einer Klasse kein sinnvolles Blatt (weil Sprechen, Spielen oder Bauen der Kern ist), bleibt die Lücke mit Begründung im Abschnitt „Stand“.

Nicht verwenden: geheimschrift, buchstabensalat, umrisse, suchsel, scheinwirklich, eigen, kreuzwort in Klasse 1 und die gesperrten `modus`-Werte aus `bausteine.md`.

## Stand (24.12.2026)
- 348 Blätter in 174 Themen. Damit gibt es zu jedem der 208 Themen für jede seiner Klassen mindestens ein Blatt mit Differenzierung. Weggelassen wurde nichts.
- Jedes Blatt wurde nach dem Bauen von jemand anderem gelöst und am Bild geprüft; rund 130 wurden dabei verbessert. Eine zweite, strengere Durchsicht aller 348 Blätter führte zu weiteren 79 Überarbeitungen, die geänderten wurden noch einmal nachgeprüft.
- Nicht im Unterricht erprobt. Versuche (Ballon, Hebel, Filzprobe, Reißprobe, Saatversuch) sind nur auf dem Papier geprüft.
- In Originalgröße (100 %) drucken: Geodreieck und Zirkel 4, Pläne und Karten 3, Messen und Anreißen 2, Falten und Falzen 4, Bienenfreundlich 4.
- `pruefen` merkt nicht: Bild vor der falschen Aufgabe, abgeschnittene Bildteile, winzige oder überlaufende Lösungen, fehlende Kreuze in der Lösung. Das sieht man nur am Bild.
