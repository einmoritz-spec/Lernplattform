# Baustein-Designer – Etappe 4 (Tablet/Handy) und zwei Nachträge

> **Für ausführende Agenten:** superpowers:executing-plans, Aufgabe für Aufgabe, Tests zuerst.

**Ziel:** Den Designer auf Handy und Tablet mit dem Finger gut bedienen; Lücke nach „Verbinde“ im PDF beheben; doppelte Spaltennamen in geladenen Formaten bereinigen.

**Aufbau:** Wie der Editor (TOUCH_PLAN.md): Größenklassen über Klassen am Designer (`handy` ≤ 700 px, `tablet` 701–1100 px, `touch` bei grobem Zeiger), Umstellung bei Größenänderung. Am Handy werden Teile, Eigenschaften und Inhalte zu Feldern von unten, gesteuert über eine Daumenleiste; die Fläche rückt nach oben und zoomt neu.

**Geräte für Tests:** OnePlus Nord 412 × 915, iPhone 390 × 844, Galaxy Tab hoch 800 × 1280, iPad Air 820 × 1180, Galaxy Tab quer 1280 × 800 – jeweils mit Touch.

## Für alle Aufgaben
- Keine Erklärtexte; Symbolknöpfe mit Hinweis; Tippflächen mindestens 40 px (Griffe am Teil mindestens 20 px).
- Nichts läuft waagerecht über; alles Bedienbare liegt im sichtbaren Bereich.
- Am PC ändert sich nichts.
- Vor dem Push: alle `test_designer_*.py`, `pruef_alle.py`, `sprachen_pruefen.py`, Screenshots auf allen Testgeräten ansehen.

### Task 1: Größenklassen und Tablet
**Dateien:** `designer.js`, `designer.css` · Test `tools/test/test_designer_mobil.py`
- [x] Tests: `test_klassen` (Nord → `handy touch`, Galaxy Tab hoch → `tablet touch`, PC → keine), `test_kein_ueberlauf` (alle Geräte: `scrollWidth <= innerWidth`, `.ds` füllt den Bildschirm, alle Kopfknöpfe sichtbar), `test_tablet_hoch` (Teile-Leiste als Symbolspalte ≤ 64 px, Eigenschaften sichtbar, Fläche ≥ 400 px breit, Karte ganz sichtbar), `test_griffe_gross` (Touch: Griffe ≥ 20 px), `test_umschalten` (Fenster von 1440 auf 412 px → Klasse `handy`).
- [x] Umsetzen, Screenshots, Commit.

### Task 2: Handy – Daumenleiste und Felder von unten
**Dateien:** `designer.js`, `designer.css` · Test `test_designer_mobil.py`
- [x] Tests: `test_daumenleiste` (Teile · Eigenschaften · Inhalte · Vorschau), `test_teil_antippen` (Teile öffnen, „Text“ antippen → Feld zu, Teil in der Mitte, Eigenschaften gehen halb auf), `test_abwaehlen_schliesst` (Tipp auf leere Fläche → Eigenschaften zu), `test_inhalte_feld` (Inhalte-Feld zeigt Spalten und Tabelle, Zelle bearbeitbar), `test_flaeche_rueckt` (offenes Feld verdeckt die Karte nicht: Karte endet oberhalb des Felds), `test_vorschau_handy` (Vorschau füllt den Bildschirm), `test_start_handy` (Startauswahl in zwei Spalten, ohne Überlauf).
- [x] Umsetzen, Screenshots (hell, dunkel), Commit.

### Task 3: Lücke nach „Verbinde“ im PDF
**Dateien:** je nach Ursache (`export.js` oder `kern.js`) · Test `tools/test/test_pdf_wortabstand.py`
- [x] Ursache finden (superpowers:systematic-debugging): Abstand zwischen „Verbinde“ und „das“ im PDF gegenüber dem Bildschirm messen.
- [x] Test: Textbaustein „Verbinde das Bild mit dem passenden Wort.“ als PDF; Abstand zwischen den Wörtern im PDF ≥ 80 % des Leerzeichens laut `AB.mess`.
- [x] Beheben, prüfen, ob dasselbe auch anderswo steckt, Commit.

### Task 4: Doppelte Spaltennamen in geladenen Formaten
**Dateien:** `bausteine-designer.js` · Test `test_designer_datei.py`
- [x] Test `test_laden_doppelte_spalten`: Datei mit zwei Spalten „Wort“ und doppeltem Schlüssel → nach dem Laden eindeutige Namen („Wort“, „Wort 2“) und Schlüssel; `[Wort]` im Text zeigt weiter auf die erste Spalte.
- [x] Bereinigung in `formatNormal`, Commit.

### Task 5: Gesamtprüfung, Prüfer, Push
- [ ] Alle Prüfungen, frischer Prüfer, Befunde mit Test zuerst beheben, nach `main` zusammenführen und pushen.

## Worauf der Prüfer achten soll
1. Drehen des Tablets (hoch ↔ quer) mit offenem Feld: Klassen und Zoom stellen sich um, nichts bleibt hängen.
2. Bildschirmtastatur am Handy: Eingabefelder in den Feldern bleiben sichtbar.
3. Ziehen mit dem Finger auf der Fläche scrollt die Seite nicht mit.
4. Sehr kleine Karte am großen Tablet: Griffe bleiben bedienbar.
5. PC-Ansicht unverändert (alle bisherigen Tests grün).
