# Plan: Praxis Grundschule 4/2025 (Heft + 19 Materialblätter)

Quelle: Heft „Anfangsunterricht – Die ersten Wochen in der Schule“ (50 S., Bildscan ohne Text) und 19 Zusatzmaterial-PDFs (Westermann).

## 1. Heft als Zeitschrift (Reihe `pg`)
- Neue Datei `zeitschriften/pg-2025-4.md`, gleiches Format wie gm/gd/gs/fm (Beitrag | Seite | Art | Klassen, `themen:`, `material:`), Reihenname „Praxis Grundschule“ in `tools/build.py`/Reihenliste ergänzen.
- Beiträge (Seiten im Heft noch zu prüfen): Zauberhafter Schulstart · Das bin ich! · Zählprinzipien und Zahlvorstellung · Wie kann ein motivierter Schrifterwerb gelingen · Ohne Sprache sprechen (DaZ) · Nachhaltig von Anfang an (BNE) · Magazin (Kinderbücher für Lernanfänger, Ideenkiste Schulgelände, Sinne einsetzen).
- Heft ist ein Bildscan: Seiten einzeln lesen und je Beitrag eine kurze Zusammenfassung in eigenen Worten schreiben (kein Volltext kopieren). Heft-PDF lokal hinterlegbar, „S.“-Links wie bei den anderen Reihen.
- Zuordnung zu Themenseiten (Mathe: Zählen/Zahlvorstellung; Deutsch: Schrifterwerb, Anfangsunterricht, DaZ; Sachunterricht: Müll, Umwelt, Ich und die anderen); fehlende Themen vorher anlegen.

## 2. Materialblätter ins Arbeitsblatt-Tool
Prinzip: Gestaltung als eigene Bausteine und Vorlagen nachbauen, keine Originalbilder oder -texte 1:1 in die öffentliche App kopieren (Urheberrecht Westermann). Originale bleiben per lokalem PDF und „S.“-Link erreichbar.

| Material | Einbau |
|---|---|
| Das bin ich (Umriss-Anleitung, 6 Malkarten) | Baustein „Malkarte“ (Rahmen, Aufforderung, kleines Piktogramm, 2 pro Seite) + Vorlage „Das bin ich“ |
| Zählprinzipien M2 Dokumentation, Repräsentationswechsel-Beobachtung | Bewertungsbaustein: neue Form „Beobachtungsraster“ (Kinder in Zeilen, drehbare Spaltenköpfe, Legende ✓ / ○ / –) mit Datenthemen `zaehlprinzipien`, `repraesentationswechsel` |
| Zählprinzipien Übungskarten (18 Wechsel-Kärtchen) | Baustein „Kartenraster“ (Schnittlinien, Text-Kärtchen) als Vorlage |
| Nachhaltig: Müll-Bildkarten + Tonnen, Müll-Tagebuch, Wasser sparen, Kindermeilen, Meisenfutter-Anleitung, Elternbrief | Bausteine „Sortieren in Gruppen“ (Karten + Zielfelder), „Wochenprotokoll“ (Tage × Felder), „Kreise-Tracker“, „Bastelanleitung“ (Material + Schritte), Briefvorlage; Bilder durch eigene Piktogramme (Müllkit) ersetzen |
| Ohne Sprache sprechen (Tätigkeitskarten, Zuordnung Wort–Bild, Memory, Bingo, Spielfeld) | vorhandene Memory/Bingo-/Zuordnungs-Bausteine nutzen, Datensatz „Tätigkeiten“ (sprechen, zuhören, schreiben, rechnen …) mit eigenen Piktogrammen |
| Schrifterwerb (Selbsteinschätzung, Beurteile deine Ergebnisse, Buchstaben-Kinderbuch-Tabelle) | Bewertungsbaustein: Form „Selbsteinschätzung“ (Smileys/Kreise pro Zeile, Buchstabe/Name/Datum); Kinderbuch-Tabelle als Datentabelle auf der Themenseite (Reihenfolge der Buchstaben) |
| Zauberhafter Schulstart (Kennenlernspiele, Symbole ruhige Sitzpositionen) | Datenkarten auf der Themenseite „Unterrichtsideen/Spiele und Methoden“, Symbolkarten als Baustein |

## 3. Reihenfolge
1. Heft lesen, `pg-2025-4.md` + Themenzuordnung, Reihe in Build/Anzeige.
2. Bewertungsbaustein erweitern (Beobachtungsraster, Selbsteinschätzung) – kleinster Aufwand, größter Nutzen.
3. Kartenbausteine (Malkarte, Kartenraster, Wochenprotokoll, Kreise-Tracker, Sortieren).
4. Piktogramm-Sets (Müll, Tätigkeiten) selbst zeichnen/vektorisieren, WebP/SVG.
5. Vorlagen + Themenvorschläge, Word/PDF-Export und Screenshots pro Baustein prüfen, README, Push.
