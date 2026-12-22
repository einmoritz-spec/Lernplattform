# Friedrich-Hefte vollständig in der App

> **Seit 22. Dez. 2026:** Einzelne Heftbilder gibt es nicht mehr (Entscheidung von Moritz) – sie stehen in den Heft-PDFs, Beiträge öffnen direkt das Heft. Es bleiben Titelseiten, PDFs und Hefttexte (Suche). Angaben zu `bilder/zeitschriften/<heft-id>/` und zur Galerie unten gelten nicht mehr.

Stand 12. Dez. 2026 · 78 Hefte (GM 21, GD 21, GS 16, FM 20), 799 Beiträge.
Bisher je Beitrag nur Zusammenfassung, Material, Themen (`daten/zeitschriften.json`, Quelle `zeitschriften/*.md`).

## Entscheidungen

- Inhalte werden extrahiert und in der App gebaut und dargestellt, wie beim Spielleitertool (kein Paket-Import, keine Anmeldung).
- Pushen ist ausdrücklich erlaubt, auch wenn das Repo öffentlich ist.
- PDFs lädt Moritz in Schüben im Chat hoch.
- Reihenfolge: Pilot GM 79 „Legen mit Köpfchen“ → Grundschule Mathematik komplett → danach GD, GS, FM.

## Ablage

```
zeitschriften/volltext/<heft-id>/<seite>.md   ← ein Beitrag pro Datei (Seite = Startseite im Index)
bilder/zeitschriften/<heft-id>/<seite>-<nr>.webp
daten/volltext/<heft-id>/<seite>.json         ← von build.py erzeugt (fertiges HTML fürs Pop-up)
daten/volltext/suche.json                     ← Volltextsuche
```

Neues Heft einbauen:

```
python3 tools/friedrich/extrahieren.py gm-71 /pfad/zum/heft.pdf
python3 tools/build.py
```

Danach Bilder per Kontaktbogen und jeden Beitrag im Pop-up per Screenshot prüfen.

Index (`zeitschriften/<heft-id>.md`) bleibt die Quelle für Titel, Seiten, Art, Klassen, Themen, Material.
`tools/build.py` hängt pro Beitrag `voll: true` an und baut einen Volltext-Suchindex.

## Aufbau einer Beitragsdatei

- Text wörtlich aus dem PDF: nur Silbentrennung und Zeilenumbrüche bereinigt, nichts umformuliert, nichts zusammengefasst.
- Überschriften wie im Heft.
- Kästen (Info, Tipp, Impuls, Aufgabe, Kinderäußerung) als Blöcke `:::kasten <art> … :::` → in der App eigene Karten.
- Tabellen als Markdown-Tabellen.
- Abbildungen: `![Bildunterschrift](datei.webp)` an der Stelle wie im Heft; Fotos/Illustrationen als Rasterbild, Grafiken/Diagramme als Seitenausschnitt (2×), Doppelseiten als ein Bild, ganzseitige Bilder nie auslassen.
- Kopiervorlagen/Arbeitsblätter aus dem Heft als ganze Seiten im Abschnitt `## Kopiervorlagen` (druckbar).
- Download-Material steht nicht im PDF → bleibt Liste aus dem Index.

## Oberfläche

- Beitrag = eigene Leseseite: schmale, einklappbare Seitenleiste mit allen Beiträgen des Hefts, rechts Text in voller Breite, „S. 12–15“ einmal dezent oben.
- Bilder nach Seitenverhältnis, schwebend begrenzt breit, Text fließt darunter.
- Themenseiten: Karten bleiben, Klick öffnet den Volltext (Beiträge ohne Volltext wie bisher: Zusammenfassung + „Im Heft lesen“).
- Heftseite: Kopf mit Titelbild des Hefts.
- Suche („f“) durchsucht Volltexte; Galerie bekommt alle Heftbilder, filterbar nach Heft/Thema.
- Tastatur: ↑/↓ Beiträge in der Seitenleiste, Esc zurück.

## Ablauf je Heft

1. PDF mit PyMuPDF auswerten: Textblöcke mit Position/Schrift, eingebettete Bilder, Seiten rendern.
2. Beitragsgrenzen aus dem Index (seite, bis, versatz).
3. Beiträge gliedern (Abschnitte, Kästen, Bildplätze) – Text nur kopiert.
4. Abgleich gegen die gerenderten Seiten: Text vollständig? Bilder richtig zugeordnet und nicht beschnitten?
5. Screenshots (breit, Handy-Desktopansicht, Seitenleiste eingeklappt) prüfen, dann pushen.

Mehrere Hefte parallel mit Sonnet-Agents, danach Prüfung jedes Hefts.

## Schritte

- [x] 1. App: Artikel-Pop-up mit Volltext, Kästen, Bildern, Lupe, ←/→ durchs Heft, Volltextsuche (Galerie offen)
- [x] 2. Pilot GM 70 → Screenshots an Moritz
- [ ] 3. GM 70–90 in Schüben (3–5 Hefte)
- [ ] 4. GD 71–91
- [ ] 5. GS 91–106
- [ ] 6. FM 2021-4 – 2026-3
- [ ] 7. Stichproben-QA über alles
