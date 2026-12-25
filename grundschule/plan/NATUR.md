# Natur in Bildern und Tönen

Wunsch von Moritz (25.12.2026): Sammlungen sinnvoll kombinieren, unten bei den Fotos, klar zu sehen, Bilder direkt aufs Arbeitsblatt und an die Tafel. Deshalb gibt es je Themenseite **einen** Abschnitt mit Reitern statt eines Kastens je Sammlung.

- `js/natur.js` baut Abschnitt und Reiter. `REIHE` ist die übliche Reihenfolge, `VORN` nennt Themen, bei denen ein anderer Reiter zuerst offen ist (bei „Tiere im Winter“ die Spuren).
- Hat ein Thema nur eine Sammlung, steht sie ohne Reiter unter ihrem eigenen Namen.
- Jeder Reiter lädt erst, wenn er zu sehen ist. Beim Wechsel hört ein laufender Ton auf. Der gewählte Reiter bleibt je Thema gemerkt, bis der Tab geschlossen wird.

## Neue Sammlung ergänzen

1. Datei `daten/arten/<id>.json` im Format aus dem Kopf von `js/artenstimmen.js`. Ohne Töne: `toene: []`. `was` am Foto sagt, was es zeigt („Trittsiegel“, „Raupe“). Jedes Foto braucht Urheber, Lizenz und Original. Zeigen die Fotos einer Art Verschiedenes, bekommt jedes sein eigenes `g` (Gruppen): In der Gruppe „Federn“ steht dann die Feder vorn, nicht der Abdruck. „was“ steht auf der Kachel und wird von der Suche gefunden.
2. Eintrag in `SAMMLUNG` (`js/artenstimmen.js`):

   ```js
   pilze: { reiter: "Pilze", zeichen: ZEICHEN.pilz, ton: false, paar: [], hin: "Pilz ansehen", knopf: "Pilze", kurz: "Pilze", ic: "foto", live: false, tier: "Pilz", tiere: "Pilze", themen: {
     "sachunterricht/wald": "",   // Wert = Gruppe, die zuerst offen ist, leer = alle
   } },
   ```
   Vorbild ohne Töne: `spuren`.
3. Zeichen für den Reiter in `ZEICHEN` (24 × 24, nur Linien).
4. Neue `id` in `REIHE` (`js/natur.js`) einordnen, falls sie dort fehlt. `spuren` und `pilze` stehen schon drin.

Reiter, Bildbrowser im Arbeitsblatt, Auswahl im Tafeltool, Suche und Großansicht entstehen daraus von selbst.

**Paare:** Steht dieselbe Art (`latein`, genau gleich geschrieben) in einer Sammlung aus `paar`, zeigt die Großansicht dorthin einen Knopf. `hin` ist seine Aufschrift. Tiere und Vögel nennen `spuren` schon.

**Tierspuren** (`daten/arten/spuren.json`): 54 Tiere mit 241 Fotos von Abdrücken, Fraßspuren, Nestern und Bauen, Federn, Kot und Gewöllen. Quelle iNaturalist, gefunden über GBIF (`dynamicProperties`, Feld `evidenceOfPresence`), nur CC BY und CC0. Jedes Foto wurde angesehen; aussortiert sind unklare Bilder und solche, bei denen die Finder selbst zweifelten.

Tests: `tools/test/natur_test.js`, `spuren_test.js`, dazu `artenstimmen_test.js`, `tierfotos_test.js`, `pflanzenfotos_test.js`.
