# Duden „150 Rechenübungen, 2. bis 4. Klasse“ – Abweichungen, ohne Beleg, Vollständigkeit

Stand 15.12.2026. Quelle `dre` (Duden 2011, 2. akt. Aufl.), Daten in `js/blatt/dre/*.js`, Merkkasten-Baustein `bausteine-mregel.js`,
Übersetzungen `sprachen-neu-dre.js`. Im Baustein-Verzeichnis → Bücher **standardmäßig ausgeblendet** (`standardAus`).

## Vollständigkeit
- Jede Buchseite S. 14–138 ist ein fertiges Blatt (Merkkasten + Übungen) – 122 Blätter. S. 83, 91 und 107 sind reine
  Fortsetzungsseiten; ihre Übungen stehen auf dem Blatt der Vorseite (S. 82, 90, 106).
- Übungen je Kapitel vollständig: 1 Zahlen Ü 1–20 · 2 Grundrechenarten Ü 1–74 · 3 Muster und Strukturen Ü 1–22 ·
  4 Größen und Messen Ü 1–44 · 5 Sachrechnen Ü 1–10 (Prüfung: alle Nummern je Kapitel kommen vor).
- Nicht als Blatt: Vorwort und Lerntipps (S. 8–13, für Eltern), Lösungsteil (S. 140–159 – steckt in den Lösungen der Bausteine).
- Lösungen mit dem Lösungsteil abgeglichen; der Scan hat keine Textebene, OCR war teils falsch (z. B. Fähre „11500 kg“ statt
  „1 t 500 kg“) – Zahlen jeweils am Seitenbild geprüft.

## Fehler im Buch (korrigiert)
- S. 76: „75 : 5“ → 575 : 5 (passt zur Lösung).
- S. 106, Rechenweg 2: Einheit „ct“ → „€“.
- S. 20: Abkürzung „(HD)“ → „(HT)“ (Hunderttausender).
- Ü 74 (Primzahlen bis 100): Buch-Lösung nennt 28 Zahlen, darunter 1, 27, 51, 57, 87, 91 – richtig sind 25 Primzahlen.
  Im Merkkasten ergänzt: „Die 1 ist keine Primzahl, weil sie nur einen Teiler hat.“ `[[ohne Beleg]]` (mathematisch nötig).

## Geändert (Blatt statt Buch)
- Verweise „siehe Seite 19“ bzw. „Seite 133“ (S. 22, S. 133–138) ersetzt durch die Tabelle bzw. die Lösungsschritte auf dem Blatt.
- „Schreibe ab“ / „auf dein Blatt“ aus den Aufträgen gestrichen.
- S. 25 c: die fünf Zahlen liegen zu dicht für einen Zahlenstrich bis 880 000 → zwei Zahlenstriche (870 500–871 000 und 870 000–880 000).
- S. 89: zwei Zauberquadrate in einem Baustein; „Beim ersten Quadrat ist die Zauberzahl 39“ steht im Auftrag (im Buch im Bild).
- S. 117: Tabellenköpfe „Sekunden / Minuten und Sekunden“ statt der Lücken-Köpfe des Buchs.
- Aufgabennummern: Buch-Übungsnummern laufen je Kapitel neu; auf dem Blatt nummeriert der Editor fortlaufend.

## Ohne Beleg (eigene Lösungen, wo das Buch keine gibt)
- Überschlagsrechnungen S. 29 Ü 19 und S. 103 Ü 6: eigene Beispiele (Runden auf Tausender bzw. Zehner).
- S. 89 Ü 7 und S. 92 Ü 13: Regeln aus den Buch-Lösungen übernommen, Formulierung eigen.
- S. 133 Ü 1 / S. 134 Ü 2: nur eine der Fragen ist mit den Angaben lösbar – in der Lösung als Hinweis („Berechnen kann man nur …“).
- Ü 36 c: 80 kg = 0,08 t (Buch-Lösung fehlt).

## Unsicher / offen
- Ü 10 b (S. 108, Strecke 20 cm zeichnen): passt auf A4 hoch nur knapp über die volle Breite.
- Übersetzungen der Merkkästen und Aufträge in 12 Sprachen (`sprachen-neu-dre.js`) sind maschinennah formuliert; Beispiele
  und Textaufgaben-Texte bleiben – wie bei den anderen Büchern – deutsch.
- Keine Lesefassung des PDFs in `literatur/` (Scan, 29 MB) – die Herkunft auf dem Blatt nennt die Buchseite.
