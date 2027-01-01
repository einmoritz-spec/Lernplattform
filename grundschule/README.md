# Grundschulportal

Themenportal für **Mathematik, Deutsch, Sachunterricht, Schulgarten und Werken** (Schulgarten und Werken nur Thüringen) in der Grundschule – nach den Lehrplänen von **Hessen, Thüringen und Sachsen-Anhalt**.

Jedes Thema hat Sachinfo, typische Fehler, einen Kindertext, Bilder, interaktive Werkzeuge, Aufgaben in drei Niveaus mit Lösungen, Versuche, Unterrichtsideen, Wortschatz, Buch- und Medientipps und den Bezug zu allen drei Lehrplänen (mit Seitenangabe).

## Inhalte bearbeiten

Alle Inhalte liegen als Markdown, eine Datei pro Thema:

```
inhalte/mathe/einmaleins.md
inhalte/deutsch/satzglieder.md
inhalte/sachunterricht/wetter.md
inhalte/schulgarten/kompost.md
inhalte/werken/weben.md
lehrplaene/lsa-mathe.md      ← Lehrplan je Land und Fach
lehrplaene/th-mathe-2010.md  ← zweite Fassung (Zeile `variante: 2010`)
```

Nach dem Bearbeiten die Daten neu bauen:

```
python3 tools/build.py
```

Das Skript prüft auch, ob jeder Lehrplan-Verweis existiert – und bricht ab, wenn in einem Abschnitt eine Zwischenüberschrift, ein Listenpunkt oder ein Absatz doppelt vorkommt. Neue Inhalte immer in die vorhandenen Unterpunkte einarbeiten, nie unten anhängen.

**Quellen (APA):** Der Knopf „Quellen“ unten auf jeder Themenseite baut mit `js/apa.js` das Literaturverzeichnis des Themas (Fachliteratur, Zeitschriftenbeiträge, Lehrpläne des gewählten Landes, Perspektivrahmen, Bildungsstandards). Bei jeder neuen Quelle die APA-Angaben mitliefern (siehe `plan/FACHBUCH_VORGEHEN.md`, Abschnitt „Quellen-Knopf“) und danach `python3 tools/quellen_pruefen.py` laufen lassen.

### Perspektivrahmen Sachunterricht
`lehrplaene/pr-sachunterricht.md` (`land: pr`) wird wie ein Lehrplan angezeigt (vierter Punkt in der Unterleiste, unabhängig vom Bundesland). Erzeugt aus dem PDF mit `tools/perspektivrahmen.py` (Textblöcke) und `tools/perspektivrahmen_md.py` (Markdown). Verweise von Themen: Kürzel `pr-…` in `tools/zuordnung.py` (Dict `PR`), Abschnitt „Perspektivrahmen“ auf der Themenseite. Plan: `plan/PERSPEKTIVRAHMEN_PLAN.md`.

### KMK-Bildungsstandards Primarbereich
`lehrplaene/kmk-mathe.md` und `lehrplaene/kmk-deutsch.md` (`land: kmk`) erscheinen als letzter Punkt der Unterleiste in Mathematik und Deutsch, unabhängig vom Bundesland. Erzeugt aus den PDFs mit `tools/kmk.py`. Verweise von Themen: Kürzel `kmk-m-…`/`kmk-d-…` in `tools/zuordnung.py` (Dicts `KMK_M`, `KMK_D`), Abschnitt „Bildungsstandards“ auf der Themenseite.

**Lehrplan-PDFs:** Liegt zu `lehrplaene/<datei>.md` eine Lesefassung `lehrplaene/pdf/<datei>.pdf`, öffnen die „S.“-Links und der PDF-Knopf im Lehrplan-Bereich sie direkt an der richtigen Seite (sonst ein selbst hochgeladenes PDF, sonst die `url`, sonst öffnet sich das Hochladen). Neue PDFs immer komprimiert einbinden: `python3 tools/pdf_klein.py original.pdf lehrplaene/pdf/<datei>.pdf` (probiert verlustfreies Aufräumen, Bildverkleinerung, Ghostscript und qpdf und nimmt die kleinste Fassung, die Seite für Seite wie das Original aussieht und denselben Text hat). PDF-Seite und gedruckte Seitenzahl müssen übereinstimmen: fehlen im Original Leerseiten, vorher Leerseiten einsetzen (so bei `th-mathe-2010`). Vorhanden: Hessen Deutsch, Mathematik, Sachunterricht (2011), Thüringen Deutsch und Mathematik (2010 und 2026), Schulgarten und Werken (2010 und 2026; bei 2010 Leerseiten eingesetzt), HSK 2015 und 2026 (Erprobungsfassung; Textfassung `th-sachunterricht.md`, HSK 2015 als Fassung `th-sachunterricht-2015.md`), Sachsen-Anhalt Deutsch, Mathematik, Sachunterricht (2026), KMK Deutsch und Mathematik (2022). Der Perspektivrahmen Sachunterricht wird bewusst nicht mitgeliefert (Klinkhardt: Weitergeben und Kopieren nicht zulässig, das Repo ist öffentlich) – jeder lädt ihn im Lehrplan-Bereich selbst hoch, er bleibt nur im eigenen Browser. Die Klassen-Voreinstellungen im Arbeitsblatt-Editor (`js/blatt/klassen.js`) nennen ihre Lehrplanstellen mit diesen Seitenzahlen.

### Aufbau einer Lehrplandatei

```
# Mathematik · Thüringen
land: th
fach: mathe
fassung: 2026            ← Beschriftung des Umschalters
## Gruppe                 ← z. B. Grundlagen, Schuleingangsphase
### Bereich
Einleitungstext des Bereichs
#### id | Titel | Seite        ← gedruckte Seitenzahl (die man zitiert), nicht die Nummer im PDF-Betrachter
Absatz
[Blocktitel]              ← z. B. Schuleingangsphase, Klassenstufe 4, Grundlegende Wissensbestände
- Spiegelstrich
  - eingerückter Unterpunkt
```

Blöcke mit „Schuleingangsphase“ und „Klassenstufe 4“ stehen nebeneinander, „Schuleingangsphase und Klassenstufe 4“ über die volle Breite (getöntes Band „Beide Stufen“). Blöcke „Fachwortschatz · …“ und die verlinkten Themen stehen rechts in einer Spalte, die mit dem sichtbaren Abschnitt wechselt; ein Abschnitt „Lernausgangslage und Ziel“ steht aufklappbar über dem Blatt. Ohne Bereich öffnet der Lehrplan mit einer Übersicht aller Bereiche (`lpUebersicht` in `js/app.js`). Die Zuordnung Thema → Lehrplanpunkte steht gesammelt in `tools/zuordnung.py` (`python3 tools/zuordnung.py` schreibt sie in die Themendateien).

### Aufbau einer Themendatei

```
---
titel: Einmaleins – Multiplikation
bereich: zahl
klassen: 2
kurz: Ein Satz für die Karte.
lehrplan: lsa-m12-rechnen, he-m-zahl, th-m12-operationen
bild: mathe/einmaleins.svg
werkzeug: einmaleins, rechnen:mal
laender: he            ← optional, nur für ein Land
---
## Sachinfo
## Typische Fehler
## Für Kinder
## Bilder
![Beschriftung](mathe/datei.svg)
## Aufgaben
- ★ Aufgabe => Lösung
- ★★ …
- ★★★ …
## Versuche
## Unterrichtsideen
## Wortschatz
- Wort: Erklärung
## Bücher und Medien
```

Abschnitte nur für ein Land: `## Sachinfo [th]`.

### Werkzeuge

Werken: `reihe` (Arbeitsschritte ordnen), `massstab`, `stromkreis`, `riemen`, `roboter`.

`zwanzigerfeld`, `hundertertafel`, `stellenwerttafel`, `uhr`, `zahlenmauer`, `zahlenstrahl:20|100|1000`, `wuerfel`, `einmaleins`, `wortarten`, `abc`, `rechnen:<typ>` (plus10, plus20, minus20, plusminus100, mal, geteilt, rest, plusminus1000, halbschriftlich, schriftlich-plus, schriftlich-minus, schriftlich-mal, schriftlich-geteilt, runden, verdoppeln, geld, laengen, gewicht).

### Bilder

Die Illustrationen werden mit `python3 tools/bilder.py` erzeugt (benötigt `fonttools` und `brotli`).

**Themenbilder:** Themenkarten, Themenkopf, Startseite und Suche zeigen randlose Illustrationen aus `bilder/themen/<fach>/`, sobald es eine gibt (`js/themenbilder.js`), sonst weiter `bild` aus dem Themenkopf. Gezeichnet mit `tools/themenbilder/`, Stilregeln und Ablauf in `plan/THEMENBILDER.md`.

## Unterricht gestalten

Unterleiste **Klassenleben · Didaktik · Stundenplanung · Jahresplan · Beobachtungen**. Klassenleben: Kategorien für Rituale, Spiele, Stundeneinstiege usw. in `daten/klassenleben.json`, auf der Übersicht in vier Gruppen (`KL_GRUPPEN` in `js/app.js`). Didaktik: Zeitschriftenbeiträge nach den Schlüsseln `didaktik:…` in Gruppen (`ZS_DIDAKTIK_GRUPPEN`). Karten und Seitenkopf zeichnen `gestKarte` und `gestKopf` in `js/app.js`, andere Dateien nutzen sie über `window.Gestalten`; Aussehen `.gest-*` und `.gk*` in `css/app.css`. Bilder: `python3 tools/themenbilder/bauen.py gestalten` → `bilder/themen/gestalten/` (Regeln: `plan/THEMENBILDER.md`), die alten in `bilder/gestalten/` bleiben liegen. Plan für alle weiteren Etappen: `plan/UNTERRICHT_GESTALTEN_PLAN.md`.

## Beispielstunden

Zu jedem Thema mindestens vier fertig geplante Stunden mit verschiedenem Kern (45 oder 90 Minuten), für jede Klasse mindestens eine: `daten/beispielstunden/<fach>/<id>.json` und `<id>-2.json`, `<id>-3.json` und so weiter, Verzeichnis `daten/beispielstunden.json`, Oberfläche `js/planung-beispiele.js`. Fundorte: Themenseite (Reiter „Unterricht“), Stundenplanung (Knopf „Beispielstunden“, Fenster „Neue Stunde“, leere Stunde mit Thema), Suche. Aufbau und Regeln: `plan/BEISPIELSTUNDEN_PLAN.md`.

Nach jeder Änderung, auch an Sachinfos, Quellen oder Bausteinen (Server im Repo-Ordner: `python3 -m http.server 8765`):

- `node tools/beispielstunden/werkzeug.js pruefen alle` prüft Ziele, Zeiten, Differenzierung, Quellenmarken gegen die Themenseite und die Arbeitsblätter
- `node tools/beispielstunden/werkzeug.js pruefen ab:alle` prüft die Arbeitsblätter der Themenseiten (`daten/arbeitsblaetter/`, Regeln in `plan/ARBEITSBLAETTER_THEMA_PLAN.md`)
- `node tools/beispielstunden/werkzeug.js index` schreibt das Verzeichnis neu (Beispielstunden und Arbeitsblätter)
- Ansicht eines Beispiels und eigene Planung zeichnet derselbe Code: `editor(el, p, lesen)` in `js/planung.js`. Änderungen am Layout nur dort und in den Planungs-Stilen vornehmen, sie gelten dann für beides.
- `node tools/test/thema_eintraege_test.js` prüft auf allen Themenseiten, dass bei Spielen und Unterrichtsideen die Seitenangabe am Eintrag steht und ein Klick auf ein Spiel seine Quelle öffnet. Belege bei mehreren Quellen an der Überschrift deshalb immer direkt an den einzelnen Listenpunkt schreiben
- `node tools/test/planung_ansicht_test.js` prüft gemeinsame Ansicht, Lehrplanwahl, didaktische Reserve und Didaktische Überlegungen
- `node tools/test/beispielstunden_test.js` übernimmt jede Stunde in die Planung und erstellt den Word-Entwurf

## Klassenwerkzeuge und Tafelansicht

`js/klasse/` (kern, timer, laut, arbeitsform, ablauf, ziehen, gruppen, sitzplan, liste …) mit `css/klasse.css`, geladen beim ersten Aufruf von `#/klasse/<werkzeug>` (Knopf in der Kopfzeile, Taste k). Klassenlisten, Niveaus und Regeln liegen nur im localStorage des Geräts (`gsp.klassenwerkzeuge`). Aufbau jedes Werkzeugs: Bühne + Steuerleiste unten. Tagesplan: Tagesband (Stunden nummeriert, Pausen gestreift, Breite nach Dauer) und groß Jetzt/Danach; Stunden nehmen ihre Zeiten aus den Klingelzeiten, Pausen füllen die Lücke; bearbeitbar für heute oder je Wochentag. Arbeitsform-Bilder: `js/klasse/arbeitsform-bilder.js`. Vollbild (Knopf oder Taste v, Esc beendet): echte Fullscreen-API, wo vorhanden, sonst trotzdem ohne Portal-Kopf (iPhone); Leisten und Mauszeiger blenden sich nach 3,5 s Ruhe aus, ein laufender Timer bleibt oben rechts sichtbar. Niveaus erscheinen nur nach Klick aufs Auge, sonst gar nicht. Tafelansicht eines Themas: `js/tafel.js`, `css/tafel.css` (Taste t).

**Sitzplan** (`js/klasse/sitzplan.js`, `css/sitzplan.css`): je Klasse mehrere Pläne in `k.sitz` (Tische mit Art, Ort, Drehung; `wer` = Platz → Kind; `fest` = festgehaltene Kinder). Der Raum ist schematisch, Namen stehen immer aufrecht. Vorlagen richten sich nach der Kinderzahl, „Setzen“ beachtet die Regeln der Klassenliste und meidet alte Nachbarn. Druck A4 quer, voreingestellt mit Anfangsbuchstaben. Beim Teilen ohne Namen reisen nur die Tische mit.

## Merkliste

`js/merkliste.js`, `css/merkliste.css`: Lesezeichen für Themen, Beispielstunden (`st:<Kennung>`), fertige Arbeitsblätter (`bl:<Kennung>|<Blatt>`) und Klassenleben (`kl:<id>`), gespeichert in `gsp.merk`. Überall, wo eine Stunde oder ein Blatt gezeigt wird, genügt `Merk.knopf(schlüssel)` in einem Element mit `position:relative`; den Klick behandelt die Datei selbst. Prüfen: `node tools/test/merkliste_test.js`.

## Leere Seiten

`js/leer-szene.js`, `css/leer-szene.css`: Leere Merkliste, Klassenliste, Gruppen, Namen ziehen und Sitzplan zeigen unten einen gezeichneten Streifen über die ganze Breite (`LeerSzene.an(element, art)`), der leere Tagesplan eine Leine unter dem Datum (`LeerSzene.leine(element)`). Die Szene passt sich der Breite an und entfällt, wenn der Platz nicht reicht. Einzelne Gegenstände liegen in `bilder/leer/`, gezeichnet mit `python3 tools/themenbilder/leer.py` (schreibt auch ihre Maße in `js/leer-szene.js`). Farben für Boden, Papier und Haken stehen als Variablen in der CSS-Datei, auch für das dunkle Design. Prüfen: `node tools/test/leer_szene_test.js`.

## Suche

`js/suche.js`, `css/suche.css` (Taste f): Themen, eigene Arbeitsblätter (samt Text der Bausteine), Planungen, Zettel und Notizen, Bausteine, Klassenleben, Arten, Lehrplan, Zeitschriften, Werkzeuge und Seiten. Umlaute werden als ae/oe/ue verglichen. Das Baustein-Verzeichnis `daten/bausteine-suche.json` erzeugt `python3 tools/bausteine_index.py` – **nach neuen oder umbenannten Bausteinen laufen lassen**. Treffer öffnen `#/arbeitsblatt?baustein=…` (Baustein-Browser an der Stelle, eingefügt wird erst beim Antippen). Neue Werkzeuge und Seiten in die Liste `SEITEN` eintragen. Prüfen: `python3 tools/bausteine_index.py --pruefen` und `python3 tools/test/suche_pruefen.py`.

## Beobachtungen

`js/beobachtung/` (tresor, seite), `css/beobachtung.css`, Druck `css/beobachtung-druck.css`; Unterricht gestalten › Beobachtungen. Klassenübersicht, Verlauf je Kind übers Schuljahr, Erfassen für ein Kind oder die ganze Klasse, Zusammenstellung für Gespräch und Zeugnis (nur Anfangsbuchstabe, Namen im Text ebenso). Der Lernstand je Kind aus den Lernvoraussetzungen geplanter Stunden (`p.lv.rast`) wird mit angezeigt, aber nicht kopiert.

Datenschutz: Jeder Eintrag liegt einzeln mit AES-GCM verschlüsselt unter `gsp.beob.e.<id>`, der Schlüssel dazu mit dem Passwort verschlossen unter `gsp.beob.k` (PBKDF2). Kein Weg zurück ohne Passwort. `gsp.beob.*` ist vom Sync (`gemeinsam/sync.js`) und von Teilen-Links (`gemeinsam/sicherung.js`) ausgenommen und erscheint nie in der Suche oder an der Tafel – das muss so bleiben. Sperrt nach 10 Minuten Ruhe und beim Öffnen der Tafel. Aufs andere Gerät: verschlüsselte Datei.

## Arbeitsblatt-Editor

Unter `js/blatt/`: `kern.js` (Textsatz, Lineaturen, Symbole), `layout.js` (Spalten, Nummern, Seitenumbruch), `bausteine-basis.js`, `bausteine-mathe.js`, `bausteine-deutsch.js`, `vorlagen.js`, `editor.js`, `export.js` (PDF über jsPDF + svg2pdf, Word über docx), `speicher.js` (IndexedDB, immer geladen). Bibliotheken in `../gemeinsam/lib/`. Plan: `plan/ARBEITSBLATT_PLAN.md`.

Ein Baustein: `AB.baustein(typ, { name, kat, ic, neu(), anw, f: [Felder], gen(d), render(d, c) → {h, svg, br}, word(d, c, W) })` – alle Maße in mm, `br` sind mögliche Seitenumbruchstellen.

Schriften: Grundschrift (© Grundschulverband e. V. / Laborschule Bielefeld, nur nicht kommerziell), Andika (SIL OFL).


Neue Bausteine zum Planen und Drucken: Wochenplan, Laufzettel, Stationskarte (`bausteine-planen.js`), Punkte und Auswertung mit Notenschlüssel, Wortkarten und Merkplakat (`bausteine-druck.js`), QR-Code (`bausteine-qr.js`). `tools/sprachen_pruefen.py` lädt die Übersetzungsdaten jetzt auch im Browser-Teil, sonst meldet es fälschlich fehlende Sätze.

QR-Code zum Vorlesen an jeder Aufgabenstellung (`b.vq`, Knopf in der Formatleiste über der Aufgabenstellung bzw. „Darstellung“ im Panel): liest Deutsch, erst Deutsch und dann die Übersetzung oder nur die Übersetzung (`b.vqSpr`, `b.vqArt`; leer = wie das Blatt). In der Mitte jedes QR-Codes ist ein Einschnapp-Feld für ein Symbol (`b.qrSym`, z. B. Anhören, Video, Internet); mit Symbol nutzt der Code Fehlerkorrektur H und lässt die Mitte frei (geprüft mit ZXing und OpenCV). Gelesen wird auf der schlanken Seite `v/` (Wurzel der Lernplattform) mit der besten Stimme des Geräts; alte Codes (`#/vorlesen`) leiten dorthin weiter.
## Rundgang

Menü › Hilfe › Rundgang öffnet `rundgang/index.html` als Vollbild-Rahmen über der App: echte Bildschirmfotos (`rundgang/b/*.webp`) mit anklickbaren Punkten je Station, vier typische Wege, Tastenkürzel zum Ausprobieren und „Ich will …“. Die Seite folgt dem dunklen Modus (`gsp.dunkel`). „In der App zeigen“ schickt per `postMessage` Ziel-Adresse und ggf. eine Aktion (Suche, Menü, Tafel) an `js/app.js`; danach steht unten rechts (in den Klassenwerkzeugen oben links) „Zurück zum Rundgang“ mit der zuletzt besuchten Station (sessionStorage `gsp.rundgang`). Stationen, Punkte (x/y in Pixeln des 1440×900-Bildes) und Ziele stehen im Array `ST` der Seite. Ändert sich ein Bildschirm deutlich, das Bild neu aufnehmen und die Punkte prüfen. Die Seite gehört zum Offline-Paket „Grundlagen“.

## Tastatur

←/→ Unterleiste · ↑/↓ Seitenleiste · Strg+←/→ Fach · Esc zurück · f Suche · h Kopfzeile · m Merkliste · a Arbeitsblatt · k Klassenwerkzeuge · t Tafelansicht (Thema)

## Quellen

- GDSU (Hrsg.): Perspektivrahmen Sachunterricht, vollständig überarbeitete und erweiterte Ausgabe, Bad Heilbrunn: Klinkhardt 2013.
- KMK: Bildungsstandards im Fach Deutsch bzw. Mathematik für den Primarbereich (Beschluss vom 15.10.2004, i. d. F. vom 23.06.2022).

Lehrplantexte Sachsen-Anhalt: LISA, CC BY-SA 4.0. Hessen: Kerncurricula 2011 (Deutsch, Sachunterricht vollständig; Mathematik noch zusammengefasst). Thüringen: Lehrpläne Mathematik, Deutsch, Schulgarten und Werken 2026 und 2010, Heimat- und Sachkunde 2015. Fakultative Inhalte (im Original grau) sind im Lehrplanformat mit `- ~ ` (ganzer Punkt) bzw. `{{…}}` (Teil) markiert. Seitenangaben sind PDF-Seiten des jeweiligen Originals.

## Zeitschriften

**Geschützt:** Alle Heftinhalte liegen im privaten Repo `einmoritz-spec/lernplattform-privat` und erscheinen nur auf Geräten, auf denen der Code eingegeben wurde (Menü → Zeitschriften). Heftinhalte **nie** in dieses Repo legen. Zum Bearbeiten beide Repos nebeneinander klonen; `python3 tools/build.py` baut immer beide Fassungen und bricht ab, wenn das private Repo fehlt oder Heft-Belege in `inhalte/` hier stehen. Danach beide Repos pushen. Themen mit Heft-Belegen (`[[gm-88 4]]`) stehen in `lernplattform-privat/quellen/grundschule/inhalte/`, `zeitschriften/…` und `bilder/zeitschriften/…` unten meinen das private Repo. Plan: `plan/HEFTE_GESCHUETZT_PLAN.md`.

`zeitschriften/<reihe>-<nr>.md` – ein Heft pro Datei (Reihen: `gm` Grundschule Mathematik, `gd` Deutsch, `gs` Sachunterricht, `fm` Fördermagazin). Jeder Beitrag ist ein Block:

```
## Titel | Seite | Art | Klassen
themen: thema-id, didaktik:sichern
Kurze Zusammenfassung in eigenen Worten.
material: …
```

Arten: Grundlagen, Unterrichtsidee, Leistung & Beurteilung, Eltern, Knobelei. `versatz` im Kopf = PDF-Seite minus Heftseite. Die Beiträge erscheinen auf jeder zugeordneten Themenseite unter „Aus Zeitschriften“ und gesammelt unter Menü → Zeitschriften; das Heft-PDF lässt sich dort lokal hinterlegen, „S.“-Links öffnen dann die richtige Seite.

**Startseite** (`js/zeitschriften.js`, `css/zeitschriften.css`, Plan: `plan/ZEITSCHRIFTEN_START_PLAN.md`): Handy und Tablet „Bühne“, größere Bildschirme „Regal“ (je Zeitschrift eine lückenlose Reihe, neueste zuerst; mit Suche oder Klasse eine Trefferliste, `js/zeitschriften-suche.js`). Heftseite: `js/zeitschriften-heft.js`, `css/zeitschriften-heft.css`. Titelseiten in `bilder/zeitschriften/cover/`, Farben in `daten/cover.json`. **Nach neuen Heften** (PDF in `lernplattform-privat/dateien/grundschule/zeitschriften/pdf/`, Eintrag in `daten/zeitschriften.json`): `python3 tools/bauen.py --bilder`. Hefte ohne Titelseite in der PDF zeigen eine schlichte Ersatzseite; eigenes Bild: `python3 tools/bauen.py --bilder gm-73=titel.jpg`.

## Referendariat
`js/referendariat.js`, `css/referendariat.css`, Inhalte in `daten/referendariat-wege.json` (jede Aussage mit Seitenbeleg), Dateiliste in `daten/referendariat.json`. **Nach neuen PDFs** in `referendariat/`: `python3 tools/referendariat.py`. Aufbau und Regeln: `plan/REFERENDARIAT_PLAN.md`. Prüfen: `node tools/test/referendariat_test.js`.

## Bewertungsbögen (Arbeitsblatt-Tool)

Bereich „Bewertung und Checklisten“ → „Bewertungsbogen“: Buchvorstellung, Gedicht aufsagen, Plakat, Präsentation, Geschichten (Kurs 1/2, 3/4) oder eigene Kriterien, als Checkliste, Smiley-Bogen, Bewertung je Kind oder Klassenübersicht (wechselt automatisch auf Querformat). Immer eine Seite, nie Seitenumbruch. Daten: `js/blatt/bewertung-daten.js`, Baustein: `js/blatt/bausteine-bewertung.js`, Vorlagen und Themenvorschläge ebenfalls vorhanden. Plan: `plan/BEWERTUNG_PLAN.md`.

## Praxis Grundschule 4/2025

**Nur mit Code:** Heft, 37 Materialblätter (`m01`–`m37`), Symbole für Sitzpositionen, Müllbilder und Quelleneintrag liegen im privaten Repo – Bilder unter `dateien/grundschule/bilder/`, Daten in `quellen/grundschule/js/blatt/praxis-grundschule.js` (hier steht unter diesem Namen eine leere Datei; Code fragt `AB.PG` ab).

Heft „Anfangsunterricht“ als Reihe `pg` (`zeitschriften/pg-2025-4.md`, `versatz: -1`). Die 37 Materialblätter (Das bin ich, Zählprinzipien, Schrifterwerb, Ohne Sprache sprechen, Nachhaltig, Zauberhafter Schulstart) liegen als WebP in `bilder/praxis/`, Liste in `js/blatt/material-daten.js`. Im Arbeitsblatt-Tool: Bereich „Materialblätter“ → Baustein „Materialblatt“ (ganze Seite, Breite einstellbar, quer/hoch); außerdem als Vorschläge auf den passenden Themenseiten. Plan: `plan/PRAXIS_GS_PLAN.md`.
Textaufgaben aus dem Duden-Heft „Textaufgaben 4. Klasse“ (75 Aufgaben aus Üben und Abschlusstest, Daten in `js/blatt/textaufgaben-daten.js`, Illustrationen als WebP in `bilder/textaufgaben/`): Baustein „Textaufgabe“ im Bereich Mathematik – echter Text, Karo-/Linien-/Pfeilbild-Rechenfeld, Antwortzeile, Lösung bei „Lösungen“; Text, Nummer und Rechenfeld änderbar, auch eigene Aufgaben.
Außerdem 21 „Wissen“-Karten (Baustein „Wissen-Karte“: Erklärung, Beispielaufgabe, Rechenweg, Antwort) und 8 „Bist du fit?“-Tests (Baustein „Bist du fit?“: Text, Ankreuzfragen, Zuordnung, Rechenfelder, Antwortzeilen, Lösung) aus demselben Heft, Daten in `js/blatt/textaufgaben-wissen.js`; Pfeilbild-Rechenfeld mit einstellbarer Kästchenzahl.

Duden „Basiswissen Grundschule Deutsch“ (Zusatzmaterial, Daten in `js/blatt/bwgs/`, Bilder als WebP in `bilder/deutsch/bwgs/`): 98 Arbeitsblätter als echte, bearbeitbare Bausteine – je Deutsch-Bereich eine Zeile „Arbeitsblätter“ (Pop-up mit Gruppen, Klassen-Umschalter, „Blätter | Einzelne Aufgaben“, kleine Quellenzeile je Blatt abschaltbar). Tests „Überprüfe dein Wissen“ mit Marke „Test“ in ihren Bereichen und ganz unter Bewerten → Tests; Merkblätter in „Sprache untersuchen“; Lerntagebuch, Wochenplan und automatisch erzeugte Übungslisten unter Klasse → Lernen planen; passende Blätter als Vorschläge auf den Deutsch-Themenseiten. Neue Bausteine dafür: Im Text markieren, Sätze umschreiben, Wörterschlange, Geheimschrift, Kästchenwörter, Silbenrätsel, Wortbausteine; Schreibplan mit Haiku, Rondell und Cluster.

Vier Duden-Bücher für Deutsch (Plan und Abgleich: `plan/DUDEN_BUECHER_PLAN.md`, `plan/DUDEN_ABSCHLUSS.md`; Originale als Lesefassung nur mit Code in `buecher/` im privaten Repo, Seite „Nachschlagen“: `plan/NACHSCHLAGEN.md`, „S.“ öffnet die Stelle). Grundregel: Merksätze, Titel, Beispiele und Aufgabenstellungen wörtlich aus dem Buch; fehlt eine Formulierung, wird sie vorgeschlagen, nicht erfunden.
- **Die Grundschulgrammatik (gsg):** 29 Merkkästen (`js/blatt/regeln-deutsch.js`, Feld „Merkkasten“ aus/über der Aufgabe/daneben in den Grammatik-Bausteinen), Fachbegriffe als Werkzeug im Menü und als Baustein (`fachbegriffe-daten.js`), Übersichten als Karten unter „Regeln und Übersichten“ (`uebersichten-deutsch.js`), Beispielsätze als Satzquelle „Duden Grammatik: <Kapitel>“ (`woerter/gsg-saetze.js`), Szenenbilder als Beschriften-Blätter (`gsg/szenen.js`), Sachinfo und Bilder auf den Themenseiten.
- **So schreibe ich fehlerfrei (ssf):** Übungsseiten als fertige Blätter bei Rechtschreiben (`ssf/blaetter.js`, Chips = Strategien des Hefts und Diktate), Strategien FRESCH/Duden umschaltbar, Modi „Verlängern/Ableiten mit Beweis“, Nomen-Beweise, Lernplakat, Lange Wörter gliedern, Markieren-Art „Abtrennen“, Kontrollkarte, Merktechniken auf der Themenseite.
- **Das Grundschulwörterbuch (gwb):** Wörterverzeichnis (`woerter/gwb.js`, aus `tools/duden/gwb_lesen.py`) für echte Seitenzahlen im Baustein „Im Wörterbuch nachschlagen“, Wortfelder (`wortfelder-daten.js`), Merkwörter, schwierige Verbformen.
- **Mach mit! Grammatik (mmg):** 200 Kurzaufgaben (`kartei/grammatik.js`, Baustein „Kurzaufgaben“ nur über die Sammlungen: Themen-Chips, Sterne-Filter, mehrere als eine Übung, Mischen, Fassungen, Tauschen, Karten zum Ausschneiden), Sprachrätsel als Blätter (`mmg/raetsel.js`, Chip „Rätsel“; Kreuzworträtsel mit festem Gitter), Spielideen auf den Themenseiten.

Zusätzlich im Materialbereich: Duden „Textaufgaben 4. Klasse“ (Übungsseiten und Lösungen, nach Kapiteln gruppiert, Vorschläge bei Sachaufgaben, Geld, Längen, Gewichte, Hohlmaße, Zeit) und die Meter-Lineal-Vorlage (GG Verlag, bei Längen). Die Reflexionskarten (28 Satzanfänge, nach unterricht2go) sind ein eigener, bearbeitbarer Baustein „Reflexionskarten“ im Bereich „Bewertung und Checklisten“ (Farbe, Kartenzahl, Höhe, Schreiblinien, eigene Satzanfänge).

## Exkursion Wald (Spiele für den Waldtag)
Abschnitt „Exkursion“ (`## Exkursion`) im Thema Wald: Spielkarten als Block `:::spiel id | Titel [[quelle S.]]` mit Feldern `bild`, `kurz`, `dauer`, `gruppe`, `material` und beliebig vielen `blatt: Name | typ | {json}` (Knöpfe, die Bausteine aufs Arbeitsblatt legen); danach Markdown mit `### Ziel`, `### Vorbereitung`, `### Ablauf` … Die Karte öffnet als Pop-up (`spielAuf` in `js/app.js`, ←/→ blättert). Quellen: Seminar-Handouts FDG SUNB #02 (Universität Erfurt, SoSe 2026) – als Quelle eingetragen, aber nicht als PDF im Repo (Namen von Mitstudierenden, siehe `plan/KLASSENLEBEN_FORMAT.md`); Handouts ohne Autor mit `apa.ohneAutor`. Exkursionsrichtlinie und Seminarauftrag liegen unter `literatur/sachunterricht/exkursion/`. Tiefer Link auf ein Spiel: `#/thema/sachunterricht/wald?spiel=<id>`; gesammelter Eintrag in Klassenleben › Spiele › Draußen und Natur (`sammlung:`).
Bausteine (`js/blatt/bausteine-wald.js`): **Spielanleitung Wald** (Kinder-Anleitung je Spiel, ganz-, halb- oder viertelseitig auf dem Papierraster – nur innen schneiden, siehe `AB.kartenBogen` in `js/blatt/layout.js`, mehrere Spiele auf einer Seite, Seite mit Kopien füllen; Naturschatzkiste mit gezeichnetem Eierkarton, Fundstücke leer/ein Fach/alle), **Wald-Bingo** (1/2/4 Karten, 3×3–5×5, Motive wählbar), **Aktionskarten (Naturentdecker)** und Schilder für die Sinnes-Tüten. Symbole: `js/blatt/waldsymbole.js` (eigener Satz, farbig oder Umriss); Themenbilder: `node tools/bilder_exkursion.js`, danach WebP für den Druck (Farbe und `-sw`). Übersetzungen: `js/blatt/sprachen-neu-wald.js`.
