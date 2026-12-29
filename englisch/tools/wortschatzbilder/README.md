# Bilder der Wortschatzthemen

Jedes Thema im Themenwortschatz hat ein eigenes, selbst gezeichnetes Bild (`assets/wortschatz/<id>.svg`, 120 × 120), das auf der Karte 72 Pixel groß erscheint (Handy 58). Die Bilder gehören nur zu Englisch und sind keine Kopien aus der Grundschule.

- Zeichnen: je Thema eine Funktion mit `@bild("<id>", "<hintergrund>")` in `klasse_*.py`, Farben und Formen in `kit.py`.
- Bauen: `python3 tools/wortschatzbilder/bauen.py [id …]` (braucht `fonttools` und `brotli`), danach `node tools/index.mjs` für die Offline-Liste.
- Neues Thema: Bild zeichnen, sonst meldet `tools/pruefen.mjs` einen Fehler.

Stil: ein klares Motiv aus dem Wortschatz des Themas, 80 bis 90 % der Fläche, Hintergrund als ruhiger Verlauf. Licht von links oben, Schattenseite rechts, weicher Schatten am Boden, keine Umrisse. Schrift nur als Pfad (`wort`). Nachbarn in der Liste haben verschiedene Hintergründe und Motive. Bei 72 Pixeln muss das Motiv sofort erkennbar sein.
