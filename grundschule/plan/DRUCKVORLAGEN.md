# Druckvorlagen

Fertige PDF-Seiten, die unverändert und in voller Größe gedruckt werden, z. B. das Memory zu „Ida und der fliegende Wal“ (Deutsch → Bilderbücher).

- Ein Baustein `druckvorlage` für alle Vorlagen (`js/blatt/bausteine-druckvorlage.js`). Jede Seite füllt ein ganzes Blatt; Blattkopf, Rand, Lochrand und Seitenzahl gelten dort nicht (`r.vorlage` in `js/blatt/layout.js`).
- Bearbeiten-Menü → Druck: **Duplex** (Vorder- und Rückseite im Wechsel, beginnt immer auf einer Vorderseite) oder **Normal** (Reihenfolge der Originaldatei).
- „Anleitung mitdrucken“ blendet die Anleitung aus; im Duplexdruck fällt dann das ganze Blatt samt leerer Rückseite weg.
- Die Quelle ist eingetragen (`tools/bildquellen.json`), aber ausgeschaltet, damit das Original unverändert bleibt. „Quelle anzeigen“ schaltet sie ein.
- Eine Lösung gibt es nicht: Im Lösungsteil fehlen die Seiten.

## Neue Vorlage
Verlagsmaterial liegt im privaten Repo und erscheint nur mit Code.
1. Je Seite zwei Bilder nach `lernplattform-privat/dateien/grundschule/bilder/druckvorlagen/<name>/`: `1.webp` (2520 × 3564 Pixel, verlustfrei; genau die Auflösung der PDF-Ausgabe) und `1-k.webp` (1000 × 1414, für den Bildschirm). Gleiche Seiten nur einmal ablegen.
2. Eintrag in `lernplattform-privat/quellen/grundschule/js/blatt/druckvorlagen-daten.js`: `normal` = Reihenfolge der Datei, `duplex` = im Wechsel, `null` = leere Seite, `anleitung` = Seiten, die sich ausblenden lassen (weglassen, wenn es keine gibt).
3. Vorher prüfen: Liegen die Karten mittig auf dem Blatt? Sonst passen Vorder- und Rückseite nach dem Wenden nicht aufeinander.
4. Quelle in `tools/bildquellen.json`, dann `tools/bauen.py`.

Prüfen: `node grundschule/tools/test/druckvorlage_test.js` (Aufbau im Kopf der Datei).
