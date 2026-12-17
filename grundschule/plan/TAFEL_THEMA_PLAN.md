# Tafeltool „Thema“ – Neugestaltung (17. Dez. 2026)

**Anlass (Moritz):** Die Themenwahl war ungestaltet, die Folien zeigten selbst geschriebene Kindertexte, Merksätze,
Versuche, Wörter und selbst gezeichnete Bilder. Grundsatz: Im Portal stehen nie Inhalte, die Claude selbst erstellt hat –
alles muss belegt sein.

## Entscheidungen

- Abschnitt **„Für Kinder“** wird aus allen Themen gelöscht (Themenseite und Tafeltool).
- Die selbst formulierten **Themen-Aufgaben** (★-Liste, „Aufs Arbeitsblatt“) werden aus allen Themen gelöscht.
  Später können belegte Aufgaben neu dazukommen. Schon auf Blättern liegende Aufgaben bleiben auf diesen Blättern.
- Tafeltool „Thema“ zeigt nur Belegtes:
  - **Bilder:** nur Quellenbilder (WebP aus Büchern, Fibeln, Duden), nie die selbst gezeichneten SVG.
  - **Spiele:** Klassenleben-Einträge mit Tafelansicht, die auf das Thema verweisen (Reiter nur, wenn vorhanden).
  - **Arbeitsblätter:** eigene gespeicherte Blätter, die dem Thema zugeordnet sind (`doc.s.themen = ["fach/id"]`),
    Zuordnen direkt im Reiter.
- **Übersicht:** Kacheln mit drei Quellenbildern, Titel, „35 Bilder · 2 Blätter“; Suche, Fach-Filter, Klassen-Filter
  (Alle / Kl. 1/2 / Kl. 3/4). Themen ohne Inhalt klein darunter unter „Weitere Themen“ (zum Zuordnen von Blättern).
- **An der Tafel:** Bild groß mit Namen, Leiste ‹ n/N › und Zurück zum Raster; Tippen zoomt, Stift geht.
  Blatt und Spiel laufen eingebettet mit den vorhandenen Werkzeugen (js/klasse/blatt.js, js/kl-tafel.js).

## Umsetzung

1. `inhalte/**/*.md`: Abschnitte entfernen, `tools/build.py` ohne Pflicht „keine Aufgaben“, neu bauen.
   App: Aufgabenliste und „n Aufgaben“ raus, Portal-Suche im Baustein „Aufgabe“ raus, Rundgang anpassen.
2. `js/klasse/thema.js` neu, Stile in `css/klasse.css`, Folien-Code aus `js/tafel.js`/`css/tafel.css` entfernen.
3. `tools/test/tafelkarten.py` anpassen und laufen lassen, Screenshots (1366, Anordnung, Handy).
