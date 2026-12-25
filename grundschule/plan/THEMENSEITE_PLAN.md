# Themenseite – Gestaltung (Variante A, 17. Dez. 2026)

Moritz hat aus drei Mockups Variante A gewählt: **Reiter nach Planungsschritt**. Inhalte bleiben unverändert – nur Anordnung und Darstellung.

## Reiter
| Reiter | Abschnitte |
|---|---|
| Sachinfos (Schlüssel `sachanalyse`) | Sachinfos (Schlüssel `sachinfo`), Steckbriefe, Pflanzenlexikon, Typische Fehler, Mediathek |
| Unterricht | Ausprobieren, Unterrichtsideen, Versuche, Exkursion, Rezepte, Spiele und Methoden, Differenzierung |
| Zeitschriften | Aus Zeitschriften (Plan: `THEMA_ZEITSCHRIFTEN_PLAN.md`) |
| Aufgaben & Material | Arbeitsblätter (fertig, nach Klasse), Aufgaben zum Zusammenstellen, Bücher und Medien |
| Einordnung | Lehrplan (nach Ländern nebeneinander), Perspektivrahmen, Bildungsstandards, Ziele und Vorgaben, Quellen (APA, mit „Kopieren“) |

- Definiert in `THEMA_REITER` (js/app.js). Neue Abschnittsarten dort einem Reiter zuordnen.
- Leere Reiter erscheinen nicht. Die Seitenleiste zeigt nur die Abschnitte des gewählten Reiters.
- `?abschnitt=…` und `?spiel=…` öffnen automatisch den passenden Reiter. Der zuletzt gewählte Reiter je Thema bleibt für die Sitzung erhalten.
- ← / → wechselt auf der Themenseite die Reiter (statt der Bereiche der Unterleiste).
- Am Handy scrollt der Themenkopf weg, die Reiter bleiben oben stehen; „Aufgaben & Material“ heißt dort kurz „Material“.

## Sachinfo
- Ein Block je Unterthema (h4), angeordnet als Raster (`sachinfoRaster`, `siPacken`): ab ~560 px Spaltenbreite 2, auf breiten Monitoren 3–4 Spalten. Gelesen wird Block für Block – kein Spaltenfluss.
- Lange Blöcke spannen nur dann über zwei Spalten, wenn sie die Breite nutzen (Tabelle mit ≥ 4 Spalten, schwebende Tabelle/Merkkasten/Bild, Liste mit ≥ 6 kurzen Punkten in zwei Reihen).
- `siPacken` vergleicht mehrere Anordnungen und nimmt die mit dem wenigsten Leerraum (Löcher zählen stärker als ein ungleiches Ende).
- Prüfung: `/tmp/check.py`-artiger Lauf über alle Themen bei 1600 und 2560 px (Überlappungen, Löcher, Leerraum am Ende).

## Einheitliche Listen
- Typische Fehler: Karten mit „!“.
- Unterrichtsideen, Spiele, Medien (als Liste): Zeilen im Raster.
- Differenzierung: Karten (Hilfen / Fördern / Fordern / Sicherheit), sonst Zeilen.
- Bilder: bündige Reihen nach Seitenverhältnis, ohne weiße Ränder.

## Rundgang
`tools/rundgang_thema.py` nimmt thema, werkzeug, aufgaben und mobil_thema neu auf und gibt die Lagen der Hinweise aus.
