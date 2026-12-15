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
- Fachwechsel am Handy: siehe offene Entscheidung 1.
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
- Seitenleiste am Handy: siehe offene Entscheidung 2. Tablet hoch: standardmäßig eingeklappt (nur ‹-Pfeil am Rand), aufgeklappt als Schublade über dem Text.
- Schwebende Seitenelemente (Bilder, Kästen) am Handy volle Breite unter dem Absatz; Tabellen scrollen innerhalb ihres Kastens.
- Aufgaben/Lösungen, Versuche, Spiele, Rezepte, Differenzierung: Karten volle Breite, Aufklappen per Antippen.
- Steckbrief-Mini-Browser und Artenbrowser: Raster 2 Spalten, Steckbrief als Vollbild-Pop-up mit Wischen zum nächsten; „Aufs Arbeitsblatt“ bleibt erreichbar.
- Lupe: Vollbild, Zoomen mit zwei Fingern, Wischen zum nächsten Bild, Wischen nach unten schließt.

### 5 – Lehrplan-Werkzeug (inkl. Perspektivrahmen, KMK)
- Land-/Rahmenwahl als Zeile oben (umbrechend), Baum wie die Seitenleiste in Etappe 4, rechte Spalte am Handy unter den Text.
- Themenverweise unten fingergroß.

### 6 – Zeitschriften, Hefte, „Unterricht gestalten“, Artikel-Pop-up
- Heftlisten 1 Spalte (Handy) bzw. 2 (Tablet), Reihenwahl wie die Unterleiste.
- Artikel-Pop-up (`#zsDetail`) und alle anderen Pop-ups am Handy als Vollbild-Blatt: Schließen oben, Wischen nach unten schließt, Bilder volle Breite.

### 7 – Galerie, Bildbrowser, Merkliste, Zettel-Sammlung
- Galerie: Baumspalte am Handy als Zeile oben, Raster 2 Spalten; Bildbrowser hat schon eine eigene Handy-Regel → angleichen.
- Merkliste und Zettel-Sammlung: Kartenliste volle Breite.

### 8 – Overlays und Werkzeuge
- Suche: Vollbild, Eingabe oben, Treffer groß antippbar; Tastatur nur beim Öffnen über die Lupe (gewollt), nicht in Auswahllisten.
- Burger-Menü am Handy als Liste von unten; Land-Menü ebenso.
- Info, Offline, Fachbegriffe: Vollbild-Blätter; Fachbegriffe-Tabelle als Karten statt ausgeblendeter Spalte.
- „S.“-Links und Buch-PDFs: siehe offene Entscheidung 3.
- Material-Pop-up (Originalseite): Bild in voller Qualität mit Zoom; „Drucken/PDF“ auf iPhone/iPad über ein eigenes Fenster mit nur den Seiten statt unsichtbarem iframe (zuverlässig, Druckqualität unverändert).

### 9 – Touch statt Maus und Tastatur
- Tooltips: am Touch-Gerät aus; wo sie nötig sind, per langem Drücken.
- Zettel: Verschieben und Größe ändern mit dem Finger (lang drücken, dann ziehen, damit Scrollen nicht versehentlich verschiebt); Anheften über das Menü (Ersatz für „n“) – Zettel kleben weiter genau am gemerkten Kasten; Darstellung am Handy siehe offene Entscheidung 4.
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

## Offene Entscheidungen

1. **Fachwechsel am Handy:** (a) Fachname mit ▾ neben dem Logo, Antippen öffnet die Fächer als Liste (empfohlen: Kopfzeile bleibt eine Zeile); (b) Daumenleiste unten mit allen Fächern; (c) Fach-Reiter als zweite, umbrechende Zeile.
2. **Seitenleiste am Handy (Thema, Lehrplan, Galerie):** (a) wischbare Zeile oben unter der Kopfzeile, aktiver Eintrag mittig (so hat er es fürs Spielleitertool festgelegt); (b) Knopf „Inhalt ▾“ mit Liste von unten.
3. **„S.“-Links/PDFs am Handy:** (a) eingebauter PDF-Leser (pdf.js, nur bei Bedarf geladen), springt sicher auf die Seite, auch offline und mit hochgeladenen PDFs (empfohlen); (b) wie bisher im Browser öffnen – Seite wird auf iPhone/Android oft nicht angesprungen.
4. **Zettel am Handy:** (a) wie am PC, nur kleiner; (b) eingeklappt als kleines Ohr am Kasten, Antippen klappt auf (empfohlen, verdeckt keinen Text).
5. **Desktop-Ansicht als Schalter behalten?** Empfehlung: ja, im Burger-Menü.
6. **Seine Geräte:** Welches Handy und Tablet (iPhone/iPad oder Android, ungefähre Größe), damit die Prüfgrößen dazu passen.
