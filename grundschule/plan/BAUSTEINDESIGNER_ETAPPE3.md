# Baustein-Designer – Umsetzungsplan Etappe 3

> **Für ausführende Agenten:** PFLICHT-SKILL: superpowers:subagent-driven-development oder superpowers:executing-plans, Aufgabe für Aufgabe. Schritte als Checkboxen (`- [ ]`).

**Ziel:** Verbinden als Aufgabe, Startvorlagen beim neuen Format, Bildersätze und Wortschätze in die Inhaltsliste übernehmen, Formate als Datei sichern und laden.

**Aufbau:** Verbinden entsteht aus zwei Bausteinen des bestehenden Modells: ein neues Teil „Verbindungspunkt“ (links oder rechts) und ein Schalter „gemischt“ an Text- und Bildteilen. Gemischte Teile zeigen den Eintrag einer festen, beim Erzeugen gewürfelten Reihenfolge; die Lösungslinien zeichnet `formatZeichnen` über die Karten hinweg. Alles Übrige sitzt in `designer.js` und nutzt vorhandene Daten (`AB.bildsaetze`, `AB.WORT`).

**Technik:** wie Etappe 1/2 – reines JavaScript, SVG in mm, Tests mit pytest und Playwright gegen den lokalen Server.

**Entwurf:** `grundschule/plan/BAUSTEINDESIGNER_PLAN.md` (Etappe 3), Datenmodell in `BAUSTEINDESIGNER_UMSETZUNG.md`.

## Für alle Aufgaben
- Alle Regeln aus `BAUSTEINDESIGNER_UMSETZUNG.md` → „Für alle Aufgaben“ gelten weiter.
- Verbindungsübungen: Bilder links, Text rechts, untereinander (eine Karte je Zeile).
- Auswahllisten mit vielen Einträgen: Gruppen standardmäßig zugeklappt, Suche über alle Einträge, sichtbare Scrollleiste.
- Vorlagen bringen nur Aufbau (Spalten, Teile, Aufgabenstellung) mit, keine erfundenen Inhalte.
- Vor dem Push: alle `test_designer_*.py`, `tools/test/pruef_alle.py`, `tools/sprachen_pruefen.py`, Screenshots (1440 px, 390 px, dunkler Modus) selbst ansehen.

## Erweiterung des Datenmodells
```js
Teil „punkt“:  { art: "punkt", seite: "links"|"rechts" }      // Standard "links", Größe 4 × 4 mm
Text/Bild:     { gemischt?: true }                              // zeigt den Eintrag in gemischter Reihenfolge
Baustein b:    { perm?: number[] }                              // von gen(): Reihenfolge für gemischte Teile, ohne Fixpunkt (n > 1)
formatZeichnen(fmt, items, c, o): o.perm?: number[]             // fehlt sie, gilt „um eins verschoben“ (Designer, Vorschau)
Datei:         { art: "lernplattform-format", version: 1, format: Format }
```

---

### Task 1: Verbinden im Zeichner

**Dateien:** Ändern `grundschule/js/blatt/bausteine-designer.js` · Test `grundschule/tools/test/test_designer_verbinden.py`

**Schnittstellen:**
- Verwendet: `formatNormal`, `teilZeichnen`, `formatZeichnen`, `B.eigen.gen`.
- Erzeugt: Teilart `punkt` in `AB.FORMAT_ARTEN`/`AB.FORMAT_GROESSE`; `AB.formatHatVerbinden(fmt) -> boolean`; `formatZeichnen` liefert zusätzlich `linien: [{ von: i, nach: j }]`.

- [ ] **Schritt 1: Tests schreiben** – Format „Bild links, Wort rechts“: Bild (Spalte Bild) + Punkt links + Punkt rechts + Text `[Wort]` mit `gemischt: true`, drei Einträge.
  - `test_eine_spalte`: `c.w = 182`, Karte 80 mm breit → `sp == 1`, auch mit `o.sp = "3"`.
  - `test_gemischt_nach_perm`: `o.perm = [2, 0, 1]` → Karte 0 zeigt das Wort von Eintrag 2, Bild von Eintrag 0.
  - `test_loesungslinien`: mit `c.loes` genau 3 Linien `data-loes="linie"`; jede verbindet den linken Punkt von Karte i mit dem rechten Punkt der Karte j, für die `perm[j] == i`; ohne Lösung keine.
  - `test_ohne_perm_verschoben`: ohne `o.perm` zeigt Karte 0 das Wort von Eintrag 1.
  - `test_gen_ohne_fixpunkt_und_stabil`: `gen` bei 5 Einträgen → `perm` ist eine Umordnung ohne `perm[i] == i`; zweimal zeichnen ändert nichts; nach Änderung der Anzahl neu.
  - `test_punkt_normal`: `formatNormal` gibt einem Punkt ohne Angaben `seite "links"`, `w = h = 4`.
- [ ] **Schritt 2:** `python3 -m pytest tools/test/test_designer_verbinden.py -q` → FAIL.
- [ ] **Schritt 3: Umsetzen** – Punkt als gefüllter Kreis (Ø 2 mm) in der Mitte des Teils. Hat das Format einen Punkt rechts, gilt `sp = 1`. Linien: Mittelpunkte der Punkte in Blattkoordinaten (Kartenversatz + Teil), rot, 0,45 mm. `gen`: `perm` neu, wenn Länge nicht passt; sonst stehen lassen.
- [ ] **Schritt 4:** Tests → PASS; alle `test_designer_*.py` → PASS.
- [ ] **Schritt 5: Commit** „Baustein-Designer: Verbinden im Zeichner“.

### Task 2: Verbinden im Designer

**Dateien:** Ändern `grundschule/js/blatt/designer.js`, `grundschule/css/designer.css` · Test `test_designer_verbinden.py` (ergänzen)

**Schnittstellen:** Verwendet `AB.formatHatVerbinden`; Teile-Leiste bekommt `data-neu="punkt"` in der Gruppe „Aufgabe“.

- [ ] **Schritt 1: Tests**
  - `test_punkt_einfuegen`: Klick auf „Verbindungspunkt“ → Teil `punkt`, Eigenschaften zeigen „Seite“ mit Links/Rechts; Umschalten setzt `seite`.
  - `test_gemischt_schalter`: Text- und Bildteil zeigen den Schalter „Gemischt (rechte Seite)“; an → `gemischt: true`, Karte zeigt den Eintrag der nächsten Zeile.
- [ ] **Schritt 2:** FAIL. **Schritt 3:** umsetzen (Symbol: zwei Punkte mit Linie). **Schritt 4:** PASS, Screenshot ansehen. **Schritt 5:** Commit „Baustein-Designer: Verbinden im Designer“.

### Task 3: Startvorlagen

**Dateien:** Ändern `bausteine-designer.js` (`AB.FORMAT_VORLAGEN`), `designer.js`, `designer.css` · Test `grundschule/tools/test/test_designer_vorlagen.py`

**Schnittstellen:** Erzeugt `AB.FORMAT_VORLAGEN: [{ id, name, fmt }]` mit den ids `bildwort`, `frage`, `richtigfalsch`, `einkreisen`, `verbinden`.

| id | Name | Aufbau | Aufgabenstellung (nur bekannte, übersetzte Sätze verwenden; sonst leer lassen) |
|---|---|---|---|
| bildwort | Bild und Wort schreiben | Bild oben, Antwortfeld darunter; Spalten Bild, Wort | aus `AB.bekannteSaetze()` passend wählen |
| frage | Frage und Antwort | Text `[Frage]`, Antwortfeld (Lineatur) mit Lösung `Antwort`; Spalten Frage, Antwort | dto. |
| richtigfalsch | Richtig oder falsch | Text `[Satz]` links, Ankreuzfeld rechts; Spalten Satz, Stimmt | dto. |
| einkreisen | Wort einkreisen | Bild links, Auswahl rechts; Spalten Bild, Wort, Falsch 1, Falsch 2 | dto. |
| verbinden | Bild und Wort verbinden | Bild links, Punkt links, Punkt rechts, `[Wort]` gemischt rechts; Spalten Bild, Wort | dto. |

- [ ] **Schritt 1: Tests**
  - `test_start_auswahl`: Designer über „Designer“ öffnen → `.ds-start` mit „Leer“ und den 5 Vorlagen, jede mit Vorschaubild.
  - `test_vorlage_waehlen`: „Bild und Wort verbinden“ → Format hat Punkte links/rechts und ein gemischtes Teil, `items == []`, eigene neue `id`, `v == 0`.
  - `test_leer`: „Leer“ → keine Teile, eine Spalte „Wort“.
  - `test_kein_start_beim_bearbeiten`: `ABEditor.formatOeffnen(fmt)` → kein `.ds-start`.
  - `test_vorlagen_anw_bekannt`: jede nicht leere Aufgabenstellung der Vorlagen ist in `AB.bekannteSaetze()`.
- [ ] **Schritt 2:** FAIL. **Schritt 3:** umsetzen – Auswahl als Raster über der Fläche, Esc schließt den Designer. **Schritt 4:** PASS, Screenshot. **Schritt 5:** Commit „Baustein-Designer: Startvorlagen“.

### Task 4: Bildersätze und Wortschätze übernehmen

**Dateien:** Ändern `designer.js`, `designer.css` · Test `grundschule/tools/test/test_designer_uebernahme.py`

**Schnittstellen:** Verwendet `AB.bildsaetze` (Bildpfad = `ordner + f + (endung || ".webp")`, Felder `w`, `a`, `z`) und `AB.WORT.gruppen[].themen[].paare` (`w`, `h`).

- [ ] **Schritt 1: Tests**
  - `test_knopf_und_liste`: Knopf „Übernehmen“ im Kopf der Inhaltsliste öffnet `.ds-uebernahme` mit zwei Bereichen „Bildersätze“ und „Wortschätze“, Gruppen zugeklappt, Suche findet „Gartengeräte“.
  - `test_bildsatz`: „Gartengeräte“ → Spalten Bild (bild), Wort, Artikel, Wofür vorhanden (vorhandene Spalte gleichen Namens und gleicher Art wird wiederverwendet), Zeilen angehängt, erste Zeile Bild endet auf `spaten.webp`.
  - `test_wortschatz`: „Haustiere“ → Spalten Wort, Hinweis; erste Zeile `Hund` / `bellt und geht gern Gassi`.
  - `test_rueckgaengig`: Strg+Z nimmt die ganze Übernahme in einem Schritt zurück.
  - `test_spaltenname_doppelt`: Umbenennen einer Spalte auf einen schon vorhandenen Namen wird nicht übernommen (Feld rot, alter Name bleibt).
- [ ] **Schritt 2:** FAIL. **Schritt 3:** umsetzen. **Schritt 4:** PASS, Screenshot. **Schritt 5:** Commit „Baustein-Designer: Bildersätze und Wortschätze übernehmen“.

### Task 5: Datei sichern und laden

**Dateien:** Ändern `designer.js`, `designer.css` · Test `grundschule/tools/test/test_designer_datei.py`

**Schnittstellen:** Kopfleiste: Symbolknöpfe `data-ds="sichern"` (Pfeil nach unten) und `data-ds="laden"` (Pfeil nach oben), je mit Hinweis beim Überfahren.

- [ ] **Schritt 1: Tests**
  - `test_sichern`: Download `<Name>.format.json` mit `{ art: "lernplattform-format", version: 1, format }`, Format gleicht `ABDesigner.zustand()` ohne `v`.
  - `test_laden`: Datei wählen → Designer zeigt das Format; gibt es die `id` schon im Speicher, bekommt es eine neue.
  - `test_falsche_datei`: andere JSON-Datei → Meldung „Keine Formatdatei“, nichts ändert sich.
  - `test_laden_rueckgaengig`: nach dem Laden stellt Strg+Z das vorherige Format wieder her.
- [ ] **Schritt 2:** FAIL. **Schritt 3:** umsetzen. **Schritt 4:** PASS. **Schritt 5:** Commit „Baustein-Designer: Formate als Datei sichern und laden“.

### Task 6: Gesamtprüfung, Prüfer, Push

- [ ] Alle Prüfungen aus „Für alle Aufgaben“; Blatt mit einem Verbinden-Format (ganz und ½) als PDF und Word erzeugen und ansehen.
- [ ] `BAUSTEINDESIGNER_PLAN.md`: Etappe 3 abhaken.
- [ ] Frischer Prüfer über den ganzen Zweig, Befunde mit Test zuerst beheben, dann nach `main` zusammenführen und pushen.

## Worauf der Prüfer besonders achten soll
1. **Verbinden mit nur einem Eintrag oder mit abgewählten Zeilen:** keine Linie ins Leere, kein Absturz – `test_gen_ohne_fixpunkt_und_stabil` um den Fall n = 1 ergänzen.
2. **Verbinden über einen Seitenumbruch:** Linien dürfen nicht über die Seite hinweg gezeichnet werden – Karten eines Verbinden-Formats brechen nicht um (`br` leer); `test_verbinden_kein_umbruch`.
3. **Übernahme großer Wortschätze (100+ Wörter):** Liste bleibt flüssig – `test_wortschatz` misst die Zeit fürs Neuzeichnen (< 500 ms).
4. **Geladene Datei mit fremden oder kaputten Teilen:** `formatNormal` verwirft Unbekanntes, kein Absturz – `test_falsche_datei` um eine Datei mit `teile: [{ art: "quatsch" }]` ergänzen.
5. **Dunkler Modus:** Startauswahl und Übernahme-Fenster lesbar – Screenshot in Task 3/4.
