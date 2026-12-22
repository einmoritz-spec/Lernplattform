# Zeitschrifteninhalte nur mit Code

Auftrag 21. Dez. 2026: keine Verschlüsselung, nur die Zeitschriften (nicht die Bücher), mit Code alles wie bisher.

## Aufbau
- **Privates Repo `lernplattform-privat`**: `quellen/` (Hefttexte, Themen mit Heft-Belegen), `dateien/` (PDFs, Bilder, vollständige Daten, `liste.json`), `worker.js`.
- **Cloudflare-Worker `lernplattform-privat`** (https://lernplattform-privat.einmoritz.workers.dev, statische Dateien, kostenlos, kein R2): gibt nur mit Schlüssel etwas heraus. Der Code steht als Secret `ZUGANGSCODE` nur in Cloudflare, mindestens 8 Zeichen; 10 Versuche je Minute. Neuer Code = alle Geräte neu freischalten.
- **Portal**: `gemeinsam/hefte.js` (Code → Schlüssel), `sw.js` (gleiche Adressen, Inhalt vom Worker), `gemeinsam/offline.js` (Paket Zeitschriften), Codefeld in `js/app.js` (`hefteSchloss`), Sperren unter Einstellungen.
- **Bauen**: `tools/bauen.py` (beide Fassungen), `tools/hefte_trennen.py` (nimmt Textstücke heraus, die nur mit einem Heft belegt sind; steht ein Buch daneben, bleibt der Text ohne Heft-Beleg).
- Ebenfalls geschützt: Friedrich-Artikel `odersky18`, `spin06ll`, `ohlsen17` (`zeitschriften/pdf/artikel/`) und `referendariat/rathmann-…pdf`.
- Praxis Grundschule 4/2025 (Westermann) im Arbeitsblatt-Editor ebenfalls geschützt (22. Dez. 2026): `js/blatt/praxis-grundschule.js` und die zugehörigen Bilder.
- Weitere geschützte Bilder: einfach unter gleichem Pfad nach `lernplattform-privat/dateien/grundschule/bilder/` legen; `tools/bauen.py` blendet sie nur in die vollständige Fassung ein.

## Stand 22. Dez. 2026
- Eingerichtet, live und von Moritz auf seinen Geräten getestet.
- Heft-PDFs aus `lernplattform-dateien` und alle Heftinhalte aus dem Verlauf beider öffentlicher Repos entfernt. Alte Klone nicht mehr verwenden, sondern neu klonen – sonst kommt der alte Verlauf zurück.
- Beide öffentliche Repos am 22. Dez. 2026 neu angelegt; die alten liegen privat als `Lernplattform-alt` und `Lernplattform-Dateien-Alt`.

## Eigene Literatur (seit 22. Dez. 2026)
Verlagswerke, Aufsätze und Scans in `lernplattform-privat/dateien/grundschule/buecher/`, nur mit Code lesbar.
- **Zitierfähige Werke** stehen in `daten/literatur.json` mit `"pdf": "buecher/….pdf"`, `"reihe": "eigene"`, `"gruppe"`. Belege wie immer `[[kürzel S]]`. Unter Info → Literatur → „Eigene Literatur“ erscheinen sie nur mit Code; die übrigen Einträge kommen aus `buecher/liste.json` (gleiche PDF = nicht doppelt).
- **Mehrere PDFs, ein Werk:** `"teile": [{ "bis": 77, "pdf": …, "versatz" oder "seitenkarte": … }]`, `bis` = letzte gedruckte Seite des Teils.
- **Ohne Code** bleibt „S.“ stehen, ist aber nicht klickbar.
- **Marke `[[privat]]`** für wörtlich Übernommenes und alles, was nur mit Code erscheinen darf: am Ende eines Absatzes, Listenpunkts oder einer Tabellenzeile; hinter einer Überschrift für den ganzen Abschnitt; in der ersten Zeile eines `:::`-Blocks für den Block; hinter `## Eintrag {#id}` im Klassenleben für den Eintrag. Nur in Dateien unter `quellen/` (sonst bricht der Bau ab), nie im Kopf der Datei.
- **Bilder und Material-Seiten** aus dem privaten Ordner fallen in der öffentlichen Fassung ohne Marke weg. Titelbild eines Themas (`bild:`) nie ein geschütztes. `tools/fachbuch/material_seite.py` legt Seiten dieser Werke von selbst privat ab (`quellen/grundschule/material.json`).
- **Gegenprobe:** `tools/bauen.py` bricht ab, wenn acht Wörter am Stück aus einem geschützten Text in der öffentlichen Fassung stehen.
- **Bausteine** mit geschütztem Inhalt: Skript nach `quellen/grundschule/js/`, im öffentlichen Repo eine leere Fassung unter gleichem Namen (wie `js/blatt/praxis-grundschule.js`).
- **Scans** vor dem Ablegen: `tools/pdf_lesefassung.py`, dann `tools/pdf_textebene.py` (aufrichten, durchsuchbar machen).
- **Begleitmaterial** der Zeitschriften liegt in Cloudflare R2, ausgeliefert über denselben Worker, nur mit Code: `plan/HEFTMATERIAL_PLAN.md`.
