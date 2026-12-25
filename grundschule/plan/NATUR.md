# Natur in Bildern und Tönen

Wunsch von Moritz (25.12.2026): Sammlungen sinnvoll kombinieren, unten bei den Fotos, klar zu sehen, Bilder direkt aufs Arbeitsblatt und an die Tafel. Deshalb gibt es je Themenseite **einen** Abschnitt mit Reitern statt eines Kastens je Sammlung.

- `js/natur.js` baut Abschnitt und Reiter. `REIHE` ist die übliche Reihenfolge, `VORN` nennt Themen, bei denen ein anderer Reiter zuerst offen ist (bei „Tiere im Winter“ die Spuren).
- Hat ein Thema nur eine Sammlung, steht sie ohne Reiter unter ihrem eigenen Namen.
- Jeder Reiter lädt erst, wenn er zu sehen ist. Beim Wechsel hört ein laufender Ton auf. Der gewählte Reiter bleibt je Thema gemerkt, bis der Tab geschlossen wird.

## Neue Sammlung ergänzen

1. Datei `daten/arten/<id>.json` im Format aus dem Kopf von `js/artenstimmen.js`. Ohne Töne: `toene: []`. `was` am Foto sagt, was es zeigt („Trittsiegel“, „Raupe“). Jedes Foto braucht Urheber, Lizenz und Original.
2. Eintrag in `SAMMLUNG` (`js/artenstimmen.js`):

   ```js
   spuren: { reiter: "Spuren", zeichen: ZEICHEN.spur, ton: false, paar: ["tiere", "voegel"], hin: "Spuren ansehen", knopf: "Tierspuren", kurz: "Tierspuren", ic: "foto", live: false, tier: "Tier", tiere: "Tiere", themen: {
     "sachunterricht/wald": "",   // Wert = Gruppe, die zuerst offen ist, leer = alle
   } },
   ```
   Soll neben der offenen Gruppe noch eine zweite vorn stehen: `"insekten,entwicklung"`. `hinweis` ist ein Satz, der in der ganzen Sammlung stehen bleibt.
3. Zeichen für den Reiter in `ZEICHEN` (24 × 24, nur Linien).
4. Neue `id` in `REIHE` (`js/natur.js`) einordnen, falls sie dort fehlt. `spuren` steht schon drin.

Reiter, Bildbrowser im Arbeitsblatt, Auswahl im Tafeltool, Suche und Großansicht entstehen daraus von selbst.

**Paare:** Steht dieselbe Art (`latein`, genau gleich geschrieben) in einer Sammlung aus `paar`, zeigt die Großansicht dorthin einen Knopf. `hin` ist seine Aufschrift. Tiere und Vögel nennen `spuren` schon.

**Entwicklungsreihen:** `folge` an einer Tierart (`[[4,"Eier"],[6,"Raupe"],[8,"Puppe"],[0,"Falter"]]`, Zahl = Nummer des Fotos) zeigt in der Großansicht die Stadien nebeneinander. Als Ganzes kommen sie aufs Arbeitsblatt (Bilder ordnen und beschriften) und an die Tafel (mit den Pfeilen blättern). Gibt es zu einem Stadium kein gutes freies Foto, steht `null` statt der Zahl, dann wird die Lücke benannt. Eine Reihe braucht mindestens drei Fotos und die Gruppe `entwicklung`.

**Pilze:** `gift` steht als Warnung auf Kachel und Großansicht, nur wenn es belegt ist: Giftpilzliste der Deutschen Gesellschaft für Mykologie (dgfm-ev.de) und Bundesinstitut für Risikobewertung (bfr.bund.de). Nie eintragen, dass ein Pilz essbar ist.

Tests: `tools/test/pilze_entwicklung_test.js`, `tools/test/natur_test.js`, dazu `artenstimmen_test.js`, `tierfotos_test.js`, `pflanzenfotos_test.js`.
