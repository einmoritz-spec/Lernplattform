# Leistung: flüssig auf allen Geräten, wenig RAM

Gilt für Grundschule (Portal + Arbeitsblatt-Editor), Englisch und Mathe.
Grundregel: **Aussehen, Inhalte, Druck-/PDF-/Word-Qualität und Offline-Funktion ändern sich nicht.**
Gespart wird nur an dem, was der Browser gleichzeitig im Speicher hält oder unnötig lädt.

## Messung (15. Dez. 2026)

Chromium headless, Service Worker aus. „RAM“ = Gesamtspeicher aller Browser-Prozesse (PSS);
ein leerer Browser liegt hier schon bei ca. 390 MB, der Rest geht auf die Seite.
Handy = 390×844, 3-fache Pixeldichte, CPU 4× gedrosselt. Messskripte: `tools/leistung_messen.py`.

| Seite | Anfragen | Übertragen | JS-Heap | DOM-Knoten | Bilder entpackt | RAM (minus ~390) | Ladezeit Handy |
|---|---|---|---|---|---|---|---|
| GS Startseite | 33 | 4,0 MB | 9 MB | 1,8 Tsd. | 9 MB | ~60 MB | 1,2 s |
| GS Thema Mathe (Zahlen bis 20) | 270 | 11,7 MB | 34 MB | 8,9 Tsd. | 0,5 MB | ~250 MB | 3,2 s |
| GS Thema Wasservögel | 375 | 15,1 MB | 29 MB | 14,6 Tsd. | **121 MB** (194 Bilder) | ~300 MB | **6,2 s** |
| GS Galerie | 46 | 5,8 MB | 11 MB | 0,6 Tsd. | **107 MB** (nur 20 Bilder!) | ~200 MB | 1,3 s |
| GS Arbeitsblatt leer | 266 | 11,7 MB | 27–37 MB | 4,4 Tsd. | – | ~130 MB | 3,5 s |
| Englisch Start | 139 | 1,2 MB | 3 MB | 0,6 Tsd. | – | ~10 MB | 1,7 s |
| Mathe Start | 38 | 0,9 MB | 3 MB | 1,1 Tsd. | – | ~10 MB | 1,1 s |

Verlauf (eine Sitzung, Startseite → 14 Themen, je 3 Vorschläge aufs Blatt → Arbeitsblatt mit 38 Bausteinen):
RAM steigt von 447 auf **1.068 MB**, DOM zeitweise bis 44 Tsd. Knoten; nach Garbage Collection 816 MB / 16,6 Tsd. Knoten.
Strg+Z im vollen Blatt: 0,12 s (gut).

**Englisch und Mathe sind schon schlank** – dort nur Kleinigkeiten. Die Last liegt fast ganz in der Grundschule.

## Befunde

1. **Jede Themenseite lädt den kompletten Arbeitsblatt-Editor.** `vorschlaegeZeigen()` ruft `blattKern()` auf →
   alle 107 Skripte aus `BLATT_SKRIPTE` (≈ 5 MB JS, 11,7 MB inkl. Schriften), nur um die Vorschlagskarten zu zeichnen.
   Dazu werden **alle** Vorschläge sofort als SVG-Vorschau gerendert (Hauptgrund für 9–40 Tsd. DOM-Knoten).
2. **Editor lädt alles auf einmal:** alle Sprachdateien (1,3 MB, auch ohne gewählte Fremdsprache), alle Wortlisten
   und Buchpakete (Duden/BWGS/DRE/SSF/MMG …, ≈ 1,1 MB), Steckbrief-Daten (560 KB), alle Fachbausteine.
3. **Keine Vorschaubilder.** Galerie zeigt 134 px breite Kacheln aus Originalen bis 2481×3508 px
   (eins davon allein ≈ 35 MB entpackt). Im Thema „Wasservögel“ sind Bilder im Median 3,7× größer als angezeigt.
   `loading="lazy"` ist schon gesetzt – hilft beim Laden, aber geladene Bilder bleiben entpackt im Speicher.
4. **Lange Seiten werden komplett gebaut:** Artenbrowser/Steckbriefe, Vorschlagsraster, Bausteinliste.
5. **Start lädt `index.json` (1,7 MB) + `lehrplaene.json` (1,1 MB)** komplett, obwohl die Startseite nur Titel/Bilder braucht.
6. **Viele Einzelanfragen** (bis 375): Der Service Worker fragt online jede Datei mit `cache: 'no-cache'` neu an –
   bei schlechtem Netz (Schule, Handy) heißt das hunderte Rückfragen.
7. Mathe: `vendor/nerdamer.js` (700 KB) wird immer geladen. Englisch: unauffällig.

## Etappen (nach Wirkung sortiert)

### Etappe 1 – Vorschaubilder (größter RAM-Gewinn)
- Werkzeug `tools/vorschau_erzeugen.py`: zu jedem Rasterbild unter `bilder/` eine Vorschau in `bilder/_v/<gleicher Pfad>`,
  WebP, längste Seite 480 px (reicht für Kacheln bis 240 px bei 2× Pixeldichte), Qualität ~80. Nur neu erzeugen, wenn das Original neuer ist.
- Überall, wo Bilder als Kachel/Raster/Karte klein erscheinen (Galerie, Bildbrowser, Artenbrowser, Steckbrief-Mini-Browser,
  Themenkarten, Bausteinliste, Memory-Auswahl), die Vorschau verwenden; `srcset` mit Original für große Anzeige.
- **Original bleibt** für: Pop-up/Großansicht, Arbeitsblatt (Druck/PDF/Word), Original-Materialseiten. Druck darf nie die Vorschau nehmen.
- Offline-Paket „Grundlagen“ speichert nur die Vorschauen; Originale weiterhin per Schalter „Bilder“.
- Erwartung: Galerie von ~107 MB auf < 5 MB entpackte Bilder, Wasservögel von ~121 MB auf ~20 MB.

### Etappe 2 – Themenseiten ohne kompletten Editor
- Vorschläge zuerst als leichte Liste/Karten aus einem kleinen Verzeichnis (Name, Unterpunkt, Typ, ggf. vorgefertigte kleine SVG-/Bildvorschau),
  **ohne** `blattKern()`. Den Kern erst laden, wenn eine Karte sichtbar wird und gezeichnet werden muss
  (IntersectionObserver) oder man ⟳ / + klickt.
- Vorschau-SVGs nur für sichtbare Karten zeichnen; wieder entfernen, wenn weit aus dem Bild gescrollt.
- Aussehen der Karten bleibt gleich (gleiche Größe, Platzhalter in gleicher Höhe, kein Springen).

### Etappe 3 – Editor in Paketen laden
- `BLATT_SKRIPTE` aufteilen in **Kern** (kern, muster, bausteine-basis, layout, speicher, editor, lesehilfe, silben, klassen, quellen, vorschlaege)
  und **Pakete** je Fach/Bereich/Buch.
- Kleines, automatisch erzeugtes Verzeichnis `js/blatt/verzeichnis.js` (Name, Fach, Thema, Unterkategorie, Paket) für die Bausteinliste und Suche –
  das Werkzeug `tools/verzeichnis_bauen.py` liest es aus den Paketen, damit nichts von Hand gepflegt werden muss.
- Paket wird geladen, wenn: Kategorie aufgeklappt, Baustein eingefügt, ein gespeichertes Blatt einen Baustein daraus enthält, oder Suche einen Treffer anklickt.
- **Sprachdateien nur für die gewählte Sprache** (`sprachen-<code>.js`), Deutsch braucht keine. `tools/sprachen_pruefen.py` muss weiter alle Sprachen prüfen.
- Steckbrief-Daten erst mit Steckbrief-Bausteinen/Mini-Browser.
- Für Offline: das Offline-Paket „Grundlagen“ lädt weiterhin **alle** Pakete in den Cache (nur nicht in den RAM).
- Erwartung: Editor-Start von ~266 auf < 40 Anfragen, JS-Heap etwa halbiert.

### Etappe 4 – Nur zeichnen, was sichtbar ist
- `content-visibility: auto` + `contain-intrinsic-size` für Themenabschnitte, Steckbriefe, Rasterkarten, Bausteinliste, Seiten im Editor
  (nicht im Druck: in `@media print` auf `visible`).
- Artenbrowser/Bildbrowser mit sehr vielen Einträgen: virtuelles Raster (nur Zeilen im Bild + Puffer im DOM).
- Beim Seitenwechsel (`route()`) alte Bereiche wirklich leeren, Beobachter/Listener abmelden, große Zwischenspeicher (`Z.vsuche`, Artenliste)
  nach dem Schließen der Suche freigeben → kein Anwachsen auf > 1 GB im Verlauf.

### Etappe 5 – Startdaten und Anfragen
- `index.json` in `index-kurz.json` (nur was Start/Fachseiten brauchen) + Detaildaten je Thema laden.
- `lehrplaene.json` je Land/Fach/Fassung aufteilen, erst im Lehrplan-Werkzeug bzw. Themenabschnitt laden.
- Service Worker: Skripte, Daten und Bilder mit Versionsnummer (`?v=` aus einer `version.json`) ausliefern und dann **aus dem Cache zuerst**;
  nur `version.json` immer frisch holen. Damit hunderte Rückfragen weg, Aktualisierung trotzdem sofort nach dem Push.
- Optional: Werkzeug, das Kern bzw. jedes Paket zu je einer Datei zusammenfügt (Quellen bleiben aufgeteilt im Repo, gebaute Dateien unter `js/build/`).

### Etappe 6 – Mathe und Englisch (klein)
- Mathe: `nerdamer.js` erst laden, wenn ein Werkzeug/Aufgabe es braucht (dynamischer Import), KaTeX nur auf Seiten mit Formeln.
- Englisch: Messung erneut; nur falls Lernpfad/Wortliste groß werden, dieselben Mittel (sichtbar zeichnen, Daten je Klasse).

## Prüfen bei jeder Etappe
- `tools/leistung_messen.py` vorher/nachher, Tabelle hier unten ergänzen (Desktop + Handy).
- Screenshots aller betroffenen Seiten Desktop/Tablet/Handy, auch mit eingeklappter Seitenleiste – Aussehen muss gleich bleiben.
- Druck/PDF/Word eines Blatts mit Bildbausteinen: Bilder in voller Auflösung (nie Vorschau).
- Offline: Flugmodus, Grundlagen-Paket → Startseite, Thema, Editor mit Bausteinen aus mehreren Paketen.
- `tools/sprachen_pruefen.py` grün.
- Gespeicherte Blätter von vorher öffnen sich vollständig (Pakete werden nachgeladen).

## Ergebnisse

### Etappe 1 – Vorschaubilder (15. Dez. 2026, umgesetzt)
- `tools/vorschau_erzeugen.py` (nach neuen/geänderten Bildern immer laufen lassen; neu erzeugt wird nur bei geänderter Dateigröße, Merkliste `bilder/_v/stand.json`):
  3.542 der 5.225 Bilder sind größer als 480 px und haben eine Vorschau unter `bilder/_v/` (WebP, 480 px, zusammen 59 MB); kleinere Bilder werden direkt genutzt.
  Das Verzeichnis `daten/vorschau.js` sagt der App, welche Bilder eine Vorschau haben – ohne Eintrag fällt sie automatisch aufs Original zurück (nichts kann kaputtgehen).
- `kleinBild(src)` (js/kleinbild.js) liefert die Vorschau. Verwendet in: Bildbrowser (Kacheln, Mosaik), Artenbrowser (Kacheln, Daumen, Fibel-Bild),
  Themenseiten (Abschnitt „Bilder“, Steckbrief-Mini-Bilder, Abbildungen in Lehrplantexten), Steckbrief-Auswahl und Chips im Arbeitsblatt, Buch-Cover in der Quellenliste.
  Das Original steht in `data-gross` bzw. wird geholt für: Lupe, Großansicht, Artenbrowser-Detail, Arbeitsblatt, Druck/PDF/Word.
- Offline: Vorschauen gehören zum selben Paket wie ihre Originale (`gemeinsam/offline.js`, `ORIGINAL()`), die automatischen „Grundlagen“ werden dadurch nicht größer.
- Messung als direkter Vergleich (je 3 Läufe, Median, Gesamt-RAM aller Browser-Prozesse, Desktop; „ohne“ = Vorschauen per Abfangen abgeschaltet):

| Seite | Bilder entpackt (nach/vor) | RAM ohne → mit Vorschau |
|---|---|---|
| GS Galerie | 8 MB / 107 MB | 545 → 432 MB (−113 MB) |
| GS Thema Wasservögel | 83 MB / 121 MB | 725 → 699 MB (−26 MB, liegt im Messrauschen von ±25 MB) |

  Wasservögel bleibt schwer, weil der Artenbrowser alle 98 Karten (je zwei Bildebenen) auf einmal zeichnet – das löst erst Etappe 4 (nur Sichtbares zeichnen / virtuelles Raster); Etappe 2 spart dort zusätzlich den Editor-Ballast.
- Hinweis: Wird ein Bild ausgetauscht, danach `python3 tools/vorschau_erzeugen.py` ausführen, sonst bleibt die alte Vorschau stehen.

### Etappe 2 – Themenseiten ohne sofortigen Editor (15. Dez. 2026, umgesetzt)
- Der Arbeitsblatt-Kern wird auf Themenseiten erst geladen, wenn der Abschnitt „Aufgaben“ (Vorschlagskarten) bis auf 700 px ans Bild herangekommen ist (`ersteSicht()` in app.js; beim Seitenwechsel wird das Warten verworfen). Bis dahin stehen wie bisher die vier Platzhalter da.
- Gemessen (Themenseite ohne Scrollen, je 3 Läufe, Median, vorher = Stand von Etappe 1):

| Seite | Gerät | Anfragen vorher → nachher | Übertragen | RAM | Ladezeit |
|---|---|---|---|---|---|
| Mathe „Zahlen bis 20“ | Desktop | 270 → 33 | 11,7 → 4,0 MB | 565 → 435 MB | 2,0 → 0,9 s |
| Deutsch „Adjektive“ | Desktop | 263 → 33 | 11,0 → 4,0 MB | 577 → 454 MB | 1,7 → 0,8 s |
| beide | Handy (Desktop-Ansicht 1280 px) | unverändert (~280–350) | ~14 MB | ~560–640 MB | ~3,3–3,9 s |

- Am Handy bringt das noch nichts: Die Desktop-Ansicht (Viewport 1280 px) ist 2.771 px hoch, die Vorschläge liegen dort schon im Bild und laden den Kern sofort. Das lösen erst Etappe 3 (Kern in Pakete teilen) und das Zeichnen nur sichtbarer Karten.
- Nicht umgesetzt (nicht nötig): Vorschaukarten einzeln beim Sichtbarwerden zeichnen – eine Themenseite hat nur 5–15 Karten mit ca. 600–1.600 DOM-Knoten, das ist unkritisch.

### Etappe 3a – Übersetzungsdaten nur bei Bedarf (15. Dez. 2026, umgesetzt)
- Die 12 Dateien `sprachen-*.js` (zusammen 1,27 MB) stehen nicht mehr in `BLATT_SKRIPTE`/`EDITOR_SKRIPTE`. `AB.sprachenBereit(doc)` lädt sie, wenn ein Blatt eine Sprache eingestellt hat (beim Öffnen des Editors, auf Themenseiten vor den Vorschlagskarten, beim Word-Export, beim Wählen der Sprache).
  Fällt trotzdem früher ein Übersetzungsaufruf an, startet `AB.uebersetze` das Laden selbst, verwirft die Zwischenergebnisse (`AB.cacheLeeren`) und zeichnet den Editor neu (`ABEditor.neuZeichnen`).
- Geprüft: ohne Sprache keine einzige Sprachdatei; Blatt mit Arabisch/Englisch nach Neuladen im Editor und auf Themenseiten genauso übersetzt wie vorher (738 arabische Zeichen in den Vorschlagskarten wie zuvor); keine Fehler in der Konsole.
- Gemessen (je 3 Läufe, Median, lokaler Server ohne Komprimierung – auf GitHub Pages sind die Dateien ungefähr ein Drittel so groß):

| Szene | Gerät | Anfragen | Übertragen | JS-Heap | RAM |
|---|---|---|---|---|---|
| Arbeitsblatt leer | Desktop | 268 → 244 | 11,8 → 10,5 MB | 27 → 25 MB | 547 → 505 MB |
| Thema bis zu den Aufgaben gescrollt | Desktop | 418 → 246 | 16,8 → 10,5 MB | 33 → 33 MB | 753 → 676 MB |
| beide | Handy (Desktop-Ansicht) | unverändert im Rahmen der Schwankung | −0,5 bis −1 MB | | |

  Der Gewinn ist kleiner als erhofft: JS-Heap sinkt nur um ca. 2 MB, weil die Übersetzungen als lange Texte gehalten werden. Gespart sind vor allem Übertragung, Parsen und Startzeit.
- **Was nach dieser Messung beim Öffnen des Editors wirklich am meisten lädt** (Rest der Etappe 3, nach Gewicht):
  1. `daten/index.json` 1,77 MB + `daten/lehrplaene.json` 1,1 MB → Etappe 5 (aufteilen).
  2. Schriften 2,4 MB (19 Dateien, allein Times ×4 = 1,5 MB, dazu Noto Arabisch usw.), obwohl meist Grundschrift/Andika gewählt ist → nur die tatsächlich genutzte Schrift laden.
  3. `steckbrief-daten.js` 573 KB und `daten/arten/tpw.json` 513 KB → erst mit Steckbrief-Bausteinen bzw. Artenbrowser.
  4. `woerter/gwb.js` 494 KB (Duden-Wörterbuch) → nur laden, wenn ein Wörterbuch-Baustein im Blatt ist oder eingefügt wird.
  5. `daten/zeitschriften.json` 323 KB, danach die Fach- und Buchpakete (je 10–130 KB).

### Etappe 3b – Schriften nur bei Bedarf (15. Dez. 2026, umgesetzt)
- `schriftenLaden(doc)` (kern.js) lädt die Grundausstattung (Grundschrift, Noto, Andika, Source Serif …) immer; **Times (4 Dateien, 1,5 MB)** und **Noto Arabisch** nur, wenn das Blatt Times als Schrift (oder an einem Baustein) bzw. eine Sprache in arabischer Schrift (ar, fa, ps, ckb, ur) hat. `AB.sprachenBereit(doc)` lädt jetzt Daten und Schriften.
  Wird eine solche Schrift früher zum Messen gebraucht, lädt `mess()` sie nach und zeichnet den Editor neu.
- Geprüft: ohne Times keine Times-Datei; Blatt auf Times gestellt bzw. nach Neuladen: Dateien werden geladen, Blatt wird gezeichnet, keine Fehler.
- Gesamtstand Arbeitsblatt (leer), Stand nach Etappe 1 → jetzt: Desktop 268 → 239 Anfragen, 11,8 → 8,8 MB, RAM 548 → 495 MB; Handy (Desktop-Ansicht) 302 → 240 Anfragen, 14,5 → 9,4 MB, Ladezeit 3,4 → 3,0 s.
- Bewusst noch nicht gemacht: `woerter/gwb.js` (494 KB) nur bei Wörterbuch-Bausteinen laden und `steckbrief-daten.js`/`tpw.json` nur bei Steckbrief-Bausteinen – beide werden von mehreren Bausteinen synchron gelesen; dafür braucht es dieselben „Bereit“-Haken wie bei den Sprachen an jeder Stelle, die einen solchen Baustein erzeugt. Lohnt sich erst nach Etappe 5.


## Ergebnis Etappe 4 (nur Sichtbares zeichnen)

- Artenkacheln (`.arb-k`) bekommen `content-visibility:auto` mit geschätzter Höhe; der Browser zeichnet und berechnet das Layout nur für Kacheln im und nahe am Bild. Aussehen unverändert (Screenshot des gescrollten Artenrasters geprüft).
- Messung Thema Wasservögel: RAM Desktop 699 → 673 MB, Handy 677 MB. Das liegt im Messrauschen (±25 MB). Die Zahl der DOM-Knoten ändert sich nicht, weil die Kacheln im DOM bleiben.
- Ein echtes virtuelles Raster lohnt sich hier nicht: Die Themenseite zeigt nur etwa 100 Arten (rund 3.900 Knoten), der Bildbrowser lädt bereits portionsweise nach. Der Aufwand und das Risiko (Tastaturnavigation, Auswahl, Fokus) stehen nicht im Verhältnis zum Gewinn.
- Offen: Editor mit sehr vielen Seiten (bis ca. 40.000 Knoten) wurde in dieser Etappe nicht angefasst.

## Ergebnis Etappe 5 und 6 (geprüft, bewusst nicht umgesetzt)

**Etappe 5 – Startdaten aufteilen / Service Worker**
- Gemessen (Handy-Drosselung 4×): `index.json` + `lehrplaene.json` parsen in rund 15 ms und belegen rund 5 MB Heap (JS-Heap der Startseite insgesamt ca. 17 MB). Auf GitHub Pages sind beide zusammen gezippt nur etwa 1 MB.
- `Z.lp` (16 Stellen), `Z.knoten` (12), `Z.hefte` (24) sind quer durch die App verwendet. Ein Nachladen bräuchte überall Warte-Haken; ein vergessener Haken zeigt stillschweigend leere Lehrpläne. Der Gewinn steht dazu in keinem Verhältnis, daher nicht umgesetzt.
- Service Worker: Er fragt bewusst bei jedem Aufruf nach (netz zuerst, `no-cache`), damit nach einer Veröffentlichung nie eine Mischung aus alten und neuen Dateien entsteht. Eine Umstellung auf versionsbasiertes Zwischenspeichern spart Anfragen, riskiert aber genau das. Nicht umgesetzt.

**Etappe 6 – Mathe / Englisch**
- Mathe-Start: 38 Anfragen, größte Datei `katex.min.js` (273 KB, wird fast überall gebraucht). `nerdamer.js` (700 KB) wird nur vom Taschenrechner-Teil referenzierter Code gebraucht und nicht beim Start geladen. Nichts zu tun.
- Englisch/Mathe lagen schon in der Baseline nur etwa 10 MB über dem leeren Browser.
