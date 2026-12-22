# Zeitschrifteninhalte nur mit Code

Auftrag 21. Dez. 2026: keine Verschlüsselung, nur die Zeitschriften (nicht die Bücher), mit Code alles wie bisher.

## Aufbau
- **Privates Repo `lernplattform-privat`**: `quellen/` (Hefttexte, Themen mit Heft-Belegen), `dateien/` (PDFs, Bilder, vollständige Daten, `liste.json`), `worker.js`.
- **Cloudflare-Worker `lernplattform-privat`** (https://lernplattform-privat.einmoritz.workers.dev, statische Dateien, kostenlos, kein R2): gibt nur mit Schlüssel etwas heraus. Der Code steht als Secret `ZUGANGSCODE` nur in Cloudflare, mindestens 8 Zeichen; 10 Versuche je Minute. Neuer Code = alle Geräte neu freischalten.
- **Portal**: `gemeinsam/hefte.js` (Code → Schlüssel), `sw.js` (gleiche Adressen, Inhalt vom Worker), `gemeinsam/offline.js` (Paket Zeitschriften), Codefeld in `js/app.js` (`hefteSchloss`), Sperren unter Einstellungen.
- **Bauen**: `tools/bauen.py` (beide Fassungen), `tools/hefte_trennen.py` (nimmt Textstücke heraus, die nur mit einem Heft belegt sind; steht ein Buch daneben, bleibt der Text ohne Heft-Beleg).
- Ebenfalls geschützt: Friedrich-Artikel `odersky18`, `spin06ll`, `ohlsen17` (`zeitschriften/pdf/artikel/`) und `referendariat/rathmann-…pdf`.
- Offen gelassen: Materialblätter aus Praxis Grundschule 4/2025 (Westermann) im Arbeitsblatt-Editor (`bilder/praxis/`).

## Stand 22. Dez. 2026
- Eingerichtet, live und von Moritz auf seinen Geräten getestet.
- Heft-PDFs aus `lernplattform-dateien` und alle Heftinhalte aus dem Verlauf beider öffentlicher Repos entfernt. Alte Klone nicht mehr verwenden, sondern neu klonen – sonst kommt der alte Verlauf zurück.
- Beide öffentliche Repos am 22. Dez. 2026 neu angelegt; die alten liegen privat als `Lernplattform-alt` und `Lernplattform-Dateien-Alt`.
