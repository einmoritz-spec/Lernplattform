# Grundschulportal auf Tablet und Handy (Plan, 15. Dez. 2026)

Ziel: Das ganze Portal (nicht nur der Arbeitsblatt-Editor) funktioniert mit dem Finger so gut wie am PC – eigene, sauber gestaltete Ansichten für Handy und Tablet statt einer verkleinerten Desktop-Seite. Vorbild für Aufbau, Umschalter und Prüfung: `TOUCH_PLAN.md` (Arbeitsblatt-Editor).

## Ist-Zustand (gemessen mit Playwright, 390 × 844 und 820 × 1180, Touch)

- Das Portal setzt fest `width=1280` (index.html, `VP_PORTAL` in app.js). Am Handy ist dadurch alles winzig; nur das Arbeitsblatt schaltet auf `device-width` um (`VP_BLATT_MOBIL`). Beim Wechsel zwischen Portal und Blatt springt der Zoom.
- Mit echter Handybreite:
  - Kopfzeile bricht in 5 Zeilen um (Fach-Reiter untereinander, ca. 240 px hoch) und verdeckt beim Scrollen die Inhalte; Einträge der Seitenleiste lassen sich nicht antippen (Kopfzeile und Themenkopf liegen darüber).
  - Unterleiste (Bereiche) scrollt seitlich.
  - Thema und Lehrplan: Seitenleiste und Text nebeneinander → Text ein Wort pro Zeile; Lehrplan zusätzlich mit dritter Spalte.
  - Startseite: Titel „Grundschulportal“ abgeschnitten, Fach-Kacheln zu schmal („M“, „De“, „Sa“).
  - Waagerechtes Überlaufen (Seite breiter als der Bildschirm): Fach 970 px, Bereich/Thema 1187 px, Zeitschriften 818 px, Lehrplan 531 px.
  - Burger-Menü, Suche, Galerie, Merkliste, Zettel-Sammlung, „Unterricht gestalten“ sind weitgehend brauchbar.
- Tablet hoch: meist in Ordnung, aber Überlaufen auf Fach/Bereich/Thema (bis 1203 px), Fach-Kacheln auf der Startseite abgeschnitten („Mathema“, „Sachunte“), Lehrplan mit drei engen Spalten.
- Nur per Maus/Tastatur erreichbar: Tooltips (`data-tip`), alle Tastenkürzel (←/→, ↑/↓, Strg+←/→, Esc, h, <, f, m, a, n), Logo-Einblenden beim Überfahren der Kopfzeile.
- PDFs über „S.“-Links öffnen mit `#page=n` in neuem Tab: Safari (iPhone/iPad) springt nicht zur Seite, Chrome auf Android lädt die PDF nur herunter.
- Material-Pop-up druckt über ein unsichtbares iframe – auf iPhone/iPad unzuverlässig.

## Grundsätze

- **Umkehrbar:** Alles hängt an einer Klasse `mobil` am `<html>` (Handy oder Tablet mit Touch) plus `handy` / `tablet-hoch` / `tablet-quer`. CSS nur in einem eigenen Abschnitt „Mobil“ am Ende von app.css (bzw. je Datei). Schalter „Desktop-Ansicht“ im Burger-Menü = genau das heutige Verhalten.
- **Ein Viewport für alles:** `width=device-width, initial-scale=1, viewport-fit=cover` für Portal und Arbeitsblatt (kein Umschalten mehr, kein `--lz`-Ausgleich). Am PC ändert sich nichts.
- **Breiten wie im Editor:** Handy ≤ 700 px, Tablet hoch 701–1100 px, Tablet quer > 1100 px mit Touch (dort Desktop-Layout, nur fingergroße Bedienelemente).
- **Seine Vorgaben gelten weiter:** Reiterleisten nie seitlich scrollend, aktiver Unterpunkt als Linie unten, Seitenleiste minimalistisch und einklappbar, Seitenangaben „S.“, keine Erklärtexte, Suchfelder öffnen am Handy nicht automatisch die Tastatur.
- **Fingergröße:** Tippflächen mindestens 40 × 40 px, Abstand dazwischen; Schriften in Eingabefeldern ≥ 16 px (sonst zoomt iOS beim Antippen).
- **Ränder am Gerät:** `env(safe-area-inset-*)` für Notch und Home-Leiste, `100dvh` statt `100vh`.
- Jede Etappe ein eigener Commit, vor jedem Push alle Ansichten per Screenshot prüfen (Handy, Tablet hoch, Tablet quer, PC, Seitenleiste ein- und ausgeklappt).

## Etappen

### 0 – Grundgerüst und Prüfwerkzeug
- Viewport vereinheitlichen, `mobil`-Klassen setzen (Breite + `pointer: coarse`), bei Drehen/Größenänderung neu setzen.
- Schalter „Desktop-Ansicht“ (localStorage `gsp.desktop`) im Burger-Menü; der Touch-Schalter des Editors bleibt eigenständig.
- `tools/test/mobil_pruefen.py`: alle Routen (Start, 5 Fächer, alle Bereiche, Stichprobe Themen je Fach, Lehrplan je Land/Fach, Merkliste, Zettel, Galerie, Zeitschriften, Heft, Gestalten) × Geräte (360 × 740, 390 × 844, 820 × 1180, 1180 × 820 Touch, 1440 × 900). Prüft: kein waagerechtes Überlaufen, Tippflächen groß genug, nichts verdeckt (Stichproben mit `elementFromPoint`), Screenshots in `tools/test/ausgabe/mobil/`.

### 1 – Kopfzeile, Fach- und Bereichsnavigation
- Handy: Kopfzeile genau eine Zeile – Bleistift-Logo (ohne Text), Land, Blatt-Chip (nur Symbol mit Zahl), Suche, Menü.
- Fachwechsel am Handy: Fachname mit ▾ neben dem Bleistift-Logo, Antippen öffnet die Fächer als Liste (Schulgarten/Werken je nach Land wie auf der Startseite).
- Unterleiste (Bereiche) am Handy: aktiver Bereich als Titel mit ▾, Antippen öffnet alle Bereiche als Liste von unten (mit Themenzahl); zusätzlich Wischen links/rechts auf dem Inhalt wechselt den Bereich (Ersatz für ←/→).
- Kopfzeile blendet beim Runterscrollen aus und beim Hochscrollen wieder ein (Ersatz für „h“).
- Tablet hoch: Reiter mit Kurznamen in einer Zeile, Unterleiste darf umbrechen statt seitlich zu scrollen.
- Transparente Kopfzeile über dem Titelbild: Logo und Knöpfe am Touch-Gerät immer sichtbar (gilt schon als Vorgabe).

### 2 – Startseite
- Titelbild niedriger, Titel passend skaliert, Suchfeld volle Breite.
- Fach-Kacheln am Handy 2 Spalten (Schulgarten/Werken bleiben immer sichtbar), am Tablet 3 – Namen nie abgeschnitten.
- Einstieg „Arbeitsblätter“ als volle Karte, „Meine Blätter“ daneben bzw. darunter.

### 3 – Fach- und Bereichsseiten
- Themenkarten: Handy 1 Spalte (Bild kompakter), Tablet hoch 2, quer wie PC.
- Klassenfilter (1–4) als fingergroße Knöpfe; Überlaufen beseitigen (Ursache vermutlich feste Breiten/Mindestbreiten im Raster).

### 4 – Themenseite
- Themenkopf kompakt: kleines Bild links, Titel in Lesegröße, Klassen, Merken/Bearbeiten als Symbolknöpfe.
- Seitenleiste am Handy: Inhaltsleiste (siehe Abschnitt „Seitenleiste am Handy“). Tablet hoch: standardmäßig eingeklappt (nur ‹-Pfeil am Rand), aufgeklappt als Schublade über dem Text.
- Schwebende Seitenelemente (Bilder, Kästen) am Handy volle Breite unter dem Absatz; Tabellen scrollen innerhalb ihres Kastens.
- Aufgaben/Lösungen, Versuche, Spiele, Rezepte, Differenzierung: Karten volle Breite, Aufklappen per Antippen.
- Steckbrief-Mini-Browser und Artenbrowser: Raster 2 Spalten, Steckbrief als Vollbild-Pop-up mit Wischen zum nächsten; „Aufs Arbeitsblatt“ bleibt erreichbar.
- Lupe: Vollbild, Zoomen mit zwei Fingern, Wischen zum nächsten Bild, Wischen nach unten schließt.

### 5 – Lehrplan-Werkzeug (inkl. Perspektivrahmen, KMK)
- Land-/Rahmenwahl als Zeile oben (umbrechend), Baum als Inhaltsleiste wie in Etappe 4, rechte Spalte am Handy unter den Text.
- Themenverweise unten fingergroß.

### 6 – Zeitschriften, Hefte, „Unterricht gestalten“, Artikel-Pop-up
- Heftlisten 1 Spalte (Handy) bzw. 2 (Tablet), Reihenwahl wie die Unterleiste.
- Artikel-Pop-up (`#zsDetail`) und alle anderen Pop-ups am Handy als Vollbild-Blatt: Schließen oben, Wischen nach unten schließt, Bilder volle Breite.

### 7 – Galerie, Bildbrowser, Merkliste, Zettel-Sammlung
- Galerie: Baumspalte am Handy als Inhaltsleiste, Raster 2 Spalten; Bildbrowser hat schon eine eigene Handy-Regel → angleichen.
- Merkliste und Zettel-Sammlung: Kartenliste volle Breite.

### 8 – Overlays und Werkzeuge
- Suche: Vollbild, Eingabe oben, Treffer groß antippbar; Tastatur nur beim Öffnen über die Lupe (gewollt), nicht in Auswahllisten.
- Burger-Menü am Handy als Liste von unten; Land-Menü ebenso.
- Info, Offline, Fachbegriffe: Vollbild-Blätter; Fachbegriffe-Tabelle als Karten statt ausgeblendeter Spalte.
- „S.“-Links und Buch-PDFs: eingebauter PDF-Leser (pdf.js, wird erst beim ersten „S.“-Link geladen), öffnet als Vollbild direkt auf der richtigen Seite, Wischen/Pfeile blättern, Zoomen mit zwei Fingern; funktioniert mit Repo-PDFs und lokal hochgeladenen PDFs, auch offline. Am PC zunächst unverändert (Browser-PDF-Ansicht), später auf Wunsch auch dort.
- Material-Pop-up (Originalseite): Bild in voller Qualität mit Zoom; „Drucken/PDF“ auf iPhone/iPad über ein eigenes Fenster mit nur den Seiten statt unsichtbarem iframe (zuverlässig, Druckqualität unverändert).

### 9 – Touch statt Maus und Tastatur
- Tooltips: am Touch-Gerät aus; wo sie nötig sind, per langem Drücken.
- Zettel: Verschieben und Größe ändern mit dem Finger (lang drücken, dann ziehen, damit Scrollen nicht versehentlich verschiebt); Anheften über das Menü (Ersatz für „n“) – Zettel kleben weiter genau am gemerkten Kasten; Am Handy erscheinen Zettel eingeklappt als kleines Ohr in der Zettelfarbe am gemerkten Kasten; Antippen klappt auf, erneutes Antippen daneben klappt zu.
- Alle Hover-Effekte (`:hover`, z. B. Hover-Bildstreifen) bekommen eine Touch-Entsprechung oder entfallen unter `mobil`.

### 10 – Arbeitsblatt-Übergänge und Teilen
- Wechsel Portal ↔ Editor ohne Zoomsprung (folgt aus Etappe 0); Blatt-Chip in der Handy-Kopfzeile.
- Geteilte Ansichten (nur Arbeitsblatt, geteilte Übersichten) am Handy prüfen.
- Bestehende Prüfung `touch_pruefen.py` des Editors muss weiter grün sein.

### 11 – Leistung am Handy
- Vorschaubilder (`bilder/_v/`) konsequent in Rastern und Listen, große Bilder erst in Lupe/Pop-up; Ladezeit und Speicher auf einem gedrosselten Handy-Profil messen (wie `leistung_messen.py`) und mit dem PC-Stand vergleichen.

### 12 – Abschluss
- Volle Prüfung mit `mobil_pruefen.py`, Screenshots aller Ansichten an Moritz, Test auf seinen echten Geräten.
- Windows-exe bleibt unberührt (Desktop).

## Seitenleiste am Handy: Inhaltsleiste

Vorbild: so lösen es Lese- und Nachschlage-Apps (Wikipedia-App „Inhalt“, Apple Bücher/Kindle Inhaltsverzeichnis, „Auf dieser Seite“ bei Doku-Seiten wie GitHub Docs/MDN). Eine wischbare Zeile wäre hier zu eng: Themenseiten haben bis zu 15 Einträge plus Unterabschnitte, man sähe immer nur zwei, drei davon.

- Schmale Leiste direkt unter der Kopfzeile, bleibt beim Scrollen stehen: links der aktuelle Abschnitt (wechselt beim Scrollen automatisch mit), rechts ▾. Fährt mit der Kopfzeile ein und aus.
- Antippen öffnet die ganze Seitenleiste als Blatt von unten (bis ca. 70 % Höhe): gleiche Einträge und Reihenfolge wie am PC, aktiver Eintrag in Akzentfarbe mit seinen Unterabschnitten klein und grau darunter, sichtbare Scrollleiste. Eintrag antippen springt hin und schließt; Wischen nach unten oder Tippen daneben schließt.
- Wischen links/rechts auf der Leiste springt zum vorigen/nächsten Abschnitt.
- Gilt gleich für Thema, Lehrplan (Baum: Kategorien wie bisher, standardmäßig zugeklappt, plus Suche bei vielen Einträgen) und Galerie.
- Tablet hoch: echte Seitenleiste, standardmäßig eingeklappt (‹ am linken Rand), aufgeklappt als Schublade über dem Text. Tablet quer: wie am PC.

## Entscheidungen (15. Dez. 2026)

1. Fachwechsel am Handy: Fachname mit ▾ am Logo.
2. Seitenleiste am Handy: Inhaltsleiste mit Liste von unten (von mir vorgeschlagen, siehe oben).
3. „S.“-Links/PDFs: eingebauter PDF-Leser.
4. Zettel am Handy: eingeklappt als Ohr.

5. Schalter „Desktop-Ansicht“ im Burger-Menü bleibt.

## Zielgeräte (15. Dez. 2026)

Seine Geräte: Samsung Galaxy Tab (Android) und OnePlus Nord (Android 13). Es soll aber genauso auf iPad und iPhone gut laufen.

Prüfgrößen in `mobil_pruefen.py` (CSS-Pixel, Hoch- und Querformat):
- OnePlus Nord: 412 × 915 – Chromium (Chrome bzw. Samsung Internet).
- Galaxy Tab: 800 × 1280 – Chromium.
- iPhone: 375 × 667 (SE), 390 × 844 (Standard), 430 × 932 (Max) – WebKit.
- iPad: 768 × 1024 (mini/ältere), 820 × 1180 (Air), 1024 × 1366 (Pro) – WebKit.
- PC: 1440 × 900.

Jede Etappe wird in Chromium **und** WebKit (Playwright) geprüft, weil Safari bei Viewport, `100dvh`, Notch-Rändern, Drucken und PDFs eigene Wege geht. Bekannte Fallen: iOS zoomt bei Eingabefeldern unter 16 px, Galaxy Tab im Querformat (1280 px) muss als Tablet mit Touch erkannt werden, nicht als PC.

## Stand (15. Dez. 2026)

Umgesetzt (js/mobil.js, css/mobil.css, Prüfung tools/test/mobil_pruefen.py – 10 Gerätegrößen × 16 Ansichten ohne Auffälligkeiten):
- Etappe 0: Bildschirmbreite statt 1280 px, Schalter „Desktop-Ansicht“ im Menü, kein Zoomsprung zwischen Portal und Arbeitsblatt.
- Etappe 1: Handy-Kopfzeile in einer Zeile mit „Fach ▾“ (Fächer + Bundesland als Liste von unten); am Tablet bleiben die Reiter, solange sie in eine Zeile passen (sonst ebenfalls „Fach ▾“); Bereichswahl als Knopf mit Liste, Wischen wechselt; Kopfzeile blendet beim Runterscrollen aus.
- Etappe 2–8 (Layout): Startseite (Titelbild ohne Überschneidungen, Fach-Kacheln 2 bzw. 3+2), Themenkarten als Liste, Themenseite mit Inhaltsleiste, Lehrplan einspaltig, Zeitschriften, Pop-ups von unten/Vollbild, Arten-Browser mit Steckbrief im Vollbild, Raster nie breiter als der Bildschirm.
- Touch: keine Hover-Hinweise, größere Tippflächen.

Erledigt (16. Dez. 2026): eingebauter PDF-Leser für „S.“-Links (grundschule/js/pdfleser.js) – auch am PC, mit markierter Stelle, Suche, eigenen Markierungen und Zetteln. Offen: Zettel als Ohr, Material-Druck auf iPhone/iPad, Prüfung mit WebKit/echtem Safari (WebKit ließ sich hier nicht installieren).
