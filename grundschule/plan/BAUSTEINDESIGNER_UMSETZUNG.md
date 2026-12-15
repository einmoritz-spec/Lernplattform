# Baustein-Designer – Umsetzungsplan (Etappe 1 und 2)

> **Für ausführende Agenten:** PFLICHT-SKILL: superpowers:subagent-driven-development oder superpowers:executing-plans, Aufgabe für Aufgabe. Schritte als Checkboxen (`- [ ]`).

**Ziel:** Ein selbst gestaltetes Aufgabenformat („Format“) wird zu einem Baustein, der sich auf dem Blatt wie ein eingebauter verhält, und lässt sich in einem Designer bauen, der aus der Bausteinliste startet.

**Aufbau:** Ein neuer Bausteintyp `eigen` zeichnet ein Format (Karte mit Teilen, Inhaltsliste) mit den vorhandenen Werkzeugen (`satz`, `raster`, `lineatur`, `S.bild`). Formate liegen in `ABSpeicher` (Art `"format"`) und erscheinen über `bibDaten()` in Liste, Browser, Suche und Verzeichnis. Der Designer (`designer.js`, `designer.css`) wird erst beim Öffnen geladen und benutzt denselben Zeichner wie das Blatt.

**Technik:** Reines JavaScript ohne Build (wie das ganze Portal), SVG in mm; Tests mit Python, pytest und Playwright gegen den lokalen Server.

**Entwurf:** `grundschule/plan/BAUSTEINDESIGNER_PLAN.md` – beide Dateien gehören zusammen, vor dem Start beide lesen.

Etappe 3 (Verbinden, Startvorlagen, Bildersätze übernehmen, Datei sichern/laden) und Etappe 4 (Tablet/Handy) bekommen eigene Pläne, wenn Etappe 2 steht.

## Für alle Aufgaben

- Alle Texte der Oberfläche auf Deutsch; Erklärtexte weglassen oder aufs Minimum; Symbolknöpfe mit kleinem grauen Hinweis beim Überfahren.
- Farben am Baustein immer abschaltbar; keine bunten Einzelfarben, nur Töne einer Farbfamilie in Pastell.
- Kurze Antwortfelder standardmäßig ohne volle Blatt-Lineatur; Lineatur nur wählbar. Musterlösungen auf Lineaturen passen in der Größe zum ganzen Liniensystem.
- Bilder nie beschneiden (immer einpassen, `preserveAspectRatio="xMidYMid meet"`).
- Bausteinregeln: Lösung kommt automatisch, eigene Inhalte möglich, „Erstes als Beispiel ausfüllen“ als Option, beim Schmalziehen erst zusammenrücken, dann umbrechen, nie mitten durch eine Karte über eine Seite, Antwortlinien kollidieren nie mit Rändern, Lesehilfe wirkt überall.
- Seitenleisten mit ‹ einklappbar; zweiter Klick auf ein Ausklappmenü schließt es; Strg+C/X/V, Strg+Z/Y funktionieren.
- Dunkler Modus nur optisch; Druck, PDF und Word immer hell.
- Commits ohne „Co-Authored-By“- und „Claude-Session“-Zeilen.
- Vor jedem Push: `python3 tools/sprachen_pruefen.py`, `python3 tools/test/pruef_alle.py`, Screenshots (Desktop 1440 px, Handy 390 px, eingeklappte Seitenleisten, dunkler Modus) selbst ansehen und Unschönes beheben.

**Server für alle Tests:** `cd /home/claude/lernplattform && (setsid python3 -m http.server 8765 >/dev/null 2>&1 &)`; die Tests öffnen `http://localhost:8765/grundschule/#/arbeitsblatt`.

## Das Datenmodell (gilt für alle Aufgaben)

```js
Format = {
  id: string, v: number /* Fassung, +1 bei jedem Speichern */, name: string,
  fach: "text"|"schreiben"|"mathe"|"deutsch"|"sache"|"quiz"|"bewertung"|"material",
  bereich: string /* "" → Bereich „Eigene Formate“ am Ende des Fachs */, kl: ""|"1"|"2"|"3"|"4",
  anw: string, wdh: "eintrag"|"einmal",
  karte: { w: number, h: number /* mm */, rahmen: "ohne"|"linie"|"strich"|"flaeche", ton: "grau"|"blau"|"gruen"|"gelb"|"rosa" },
  spalten: [{ k: string /* "s1" … */, l: string /* Anzeigename */, art: "text"|"bild"|"zahl"|"rf" }],
  teile: Teil[],
  items: Array<Record<string, string|boolean>>  /* Startinhalte, Schlüssel = spalten[].k */
}
Teil = { id, art, x, y, w, h /* mm in der Karte */, ...je Art }
  text:     { text, gr: 1, align: "links"|"mitte"|"rechts", b: false }   // [Spaltenname] setzt Inhalt ein, {…} ist eine Lücke
  bild:     { sp?: k, src?: url }
  form:     { form: "rechteck"|"kreis"|"linie"|"pfeil", strich: "voll"|"gestrichelt", flaeche: false }
  symbol:   { name }                                                       // Namen aus AB.symbol
  antwort:  { sp?: k, stil: "linie"|"kasten"|"kaestchen"|"lineatur" }     // Standard "linie"
  ankreuz:  { sp: k /* Spalte art "rf" */ }
  auswahl:  { richtig: k, falsch: k[], anordnung: "neben"|"unter" }
  zeichnen: { rahmen: true }

Eingefügter Baustein b = { typ: "eigen", fmt: Format /* Kopie */, liste: Format["items"], ohne: number[],
  n: number, misch: boolean, sp: "auto"|"1"…"6", farbe: true, lin?: string, anw, bsp?, items /* von gen() */ }
```

---

### Aufgabe 1: Zeichner – Karten, freie Teile, Raster, Skalierung

**Dateien:**
- Neu: `grundschule/js/blatt/bausteine-designer.js`
- Ändern: `grundschule/js/app.js` (`"bausteine-designer"` in `BLATT_SKRIPTE` und `EDITOR_SKRIPTE` direkt vor `"layout"`)
- Neu: `grundschule/tools/test/designer_hilfe.py` (pytest-Fixture `seite`: Chromium, 1440×1000, Seite laden, warten bis `window.AB?.B?.eigen` da ist, JS-Fehler sammeln und am Testende `assert not fehler`)
- Test: `grundschule/tools/test/test_designer_zeichner.py`

**Schnittstellen:**
- Erzeugt: `AB.formatNormal(fmt: object) -> Format` (füllt fehlende Felder mit Standardwerten, klemmt Teile in die Karte, entfernt unbekannte Arten); `AB.teilZeichnen(teil, fmt, item, c, s, o) -> string` (SVG eines Teils, in mm × s, Ursprung Karte; `o = { loes, beispiel, farbe }`); `AB.formatZeichnen(fmt, items, c, o) -> { h, svg, br, zonen, s, sp }` (`o = { sp, farbe, beispiel }`); Bausteintyp `B.eigen` mit `versteckt: true` (nur über Formate einfügbar).

- [ ] **Schritt 1: Fehlschlagende Tests schreiben** – Hilfsformat im Test: Karte 60×40, `spalten: [{k:"s1",l:"Wort",art:"text"},{k:"s2",l:"Bild",art:"bild"}]`, Teile `bild(sp s2)` und `text("[Wort]")`, drei Einträge.
  - `test_drei_karten_nebeneinander`: `formatZeichnen` mit `c.w = 182` → `sp == 3`, `s == 1`, `svg` enthält die drei Wörter.
  - `test_schmal_rueckt_erst_zusammen`: `c.w = 125` → `sp == 2`, `s == 1`; `c.w = 50` → `sp == 1`, `s == pytest.approx(50/60)`.
  - `test_sp_fest`: `o.sp = "1"` bei `c.w = 182` → `sp == 1`.
  - `test_umbruch_nur_zwischen_reihen`: 7 Einträge, `c.w = 125` → `br` hat 3 Werte, jeder ein Vielfaches der Zeilenhöhe (Karte + Abstand), keiner innerhalb einer Karte.
  - `test_bild_nie_beschnitten`: SVG von `teilZeichnen` für `bild` enthält `preserveAspectRatio="xMidYMid meet"` und kein `clip-path`.
  - `test_text_schrumpft_bis_60_prozent`: ein sehr langer Text in einem 20×8-Feld wird mit kleinerer Schrift gesetzt als ein kurzer, aber nie unter `0.6 * c.size`.
  - `test_einmal`: `wdh: "einmal"` → genau eine Karte, Platzhalter bleiben leer statt `[Wort]`.
  - `test_normal`: `formatNormal({})` liefert Karte 80×50, `wdh "eintrag"`, leere `teile`/`spalten`/`items`, `v 1`; Teil mit `x = -5` wird auf 0 geklemmt.
- [ ] **Schritt 2: Tests laufen lassen** – `cd grundschule && python3 -m pytest tools/test/test_designer_zeichner.py -q` → FAIL (`AB.formatZeichnen` fehlt).
- [ ] **Schritt 3: Umsetzen** in `bausteine-designer.js`: `formatNormal`, `teilZeichnen` für `text`, `bild`, `form`, `symbol`, `formatZeichnen` mit `raster(n, c.w, fmt.karte.w, 6)` (bei `o.sp` ≠ `"auto"` höchstens so viele Spalten), `s = min(1, c.w / karte.w)` nur bei einer Spalte, `br` nach jeder Kartenreihe. Kartenrahmen nach `rahmen`/`ton`; Töne als Paar (Fläche pastell, Linie dunkler derselben Farbe); `farbe: false` → Fläche weg, Linien `FARBE.linie`. Text: `satz()` mit `[Spaltenname]` ersetzt, Schrift in Schritten von 5 % verkleinern, bis die Höhe passt, Untergrenze 60 %. `baustein("eigen", { name: "Eigenes Format", kat: "text", versteckt: true, beispiel: true, neu, f: [], gen, render })` – `render(d, c)` ruft `formatZeichnen(d.fmt, d.items, c, { sp: d.sp, farbe: d.farbe !== false, beispiel: c.beispiel })`.
- [ ] **Schritt 4: Tests laufen lassen** → PASS.
- [ ] **Schritt 5: Commit** – `git add grundschule/js/blatt/bausteine-designer.js grundschule/js/app.js grundschule/tools/test/designer_hilfe.py grundschule/tools/test/test_designer_zeichner.py && git commit -m "Baustein-Designer: Zeichner für eigene Formate"`

### Aufgabe 2: Schlaue Teile und Lösung

**Dateien:**
- Ändern: `grundschule/js/blatt/bausteine-designer.js`
- Test: `grundschule/tools/test/test_designer_loesung.py`

**Schnittstellen:**
- Verwendet: `teilZeichnen`, `formatZeichnen` aus Aufgabe 1.
- Erzeugt: `teilZeichnen` kann zusätzlich `antwort`, `ankreuz`, `auswahl`, `zeichnen` und Lücken `{…}` im Text; `AB.formatLuecken(text: string) -> [{ t: string, luecke: boolean }]`.

- [ ] **Schritt 1: Fehlschlagende Tests schreiben**
  - `test_luecken_zerlegen`: `formatLuecken("Der {Hund} bellt")` → `[{t:"Der ",luecke:false},{t:"Hund",luecke:true},{t:" bellt",luecke:false}]`; `"{[Wort]}"` ergibt eine Lücke mit `t:"[Wort]"`.
  - `test_luecke_loesung`: Text `"Das ist ein {[Wort]}."`, Eintrag Wort „Spaten“ → ohne Lösung kein „Spaten“ im SVG, mit `c.loes` „Spaten“ in `FARBE.loes` (`#d22f27`).
  - `test_antwort_loesung_passt_zur_lineatur`: `antwort` mit `stil "lineatur"`, `sp s1`, `c.lin "2"`, `c.loes` → Lösungstext in Rot; seine Schriftgröße entspricht `lineaturGroesse("2", …)` (nicht nur Mittelband).
  - `test_antwort_standard_ohne_lineatur`: neues `antwort`-Teil aus `formatNormal` hat `stil "linie"`.
  - `test_ankreuz`: Spalte `rf`, Einträge `true`/`false` → mit Lösung genau ein Kreuz.
  - `test_auswahl_gemischt_und_kreis`: `auswahl` mit 1 richtig + 2 falsch → `gen` legt eine gemischte Reihenfolge je Eintrag ab (`items[i]._o`), die bei erneutem Zeichnen gleich bleibt; mit Lösung ein roter Kreis um das richtige Wort.
  - `test_beispiel`: `c.beispiel` → erste Karte zeigt ihre Lösungen in Tinte (`#16202b`), die anderen nicht.
  - `test_lesehilfe_wirkt`: dasselbe Format einmal mit und einmal ohne Lesehilfe (`AB.mitLesehilfe({ boegen: true }, …)`) → SVG verschieden.
- [ ] **Schritt 2: Tests laufen lassen** – `python3 -m pytest tools/test/test_designer_loesung.py -q` → FAIL.
- [ ] **Schritt 3: Umsetzen** – Lücke ohne Lösung als Linie in Wortbreite + 30 %, mit Lösung Wort in Rot auf der Linie. `antwort`: `linie` eine Schreiblinie, `kasten` Rechteck, `kaestchen` 5-mm-Raster, `lineatur` `lineatur(c.lin, w, Zeilen, …)`. Lösung nur, wenn `c.loes` oder (`o.beispiel` und Karte 0, dann in Tinte). `gen(d)`: `items` = `liste` ohne `ohne`, bei `misch` gemischt, bis `n`; für jedes `auswahl`-Teil `_o` setzen, sofern noch nicht vorhanden.
- [ ] **Schritt 4: Tests laufen lassen** → PASS; außerdem `python3 tools/test/pruef_alle.py` ohne neue Meldungen.
- [ ] **Schritt 5: Commit** – `git commit -m "Baustein-Designer: Antwortfeld, Lücke, Ankreuzen, Auswahl, Zeichenfeld"` (nur die zwei Dateien).

### Aufgabe 3: Einstellungen und Inhaltsliste am eingefügten Baustein

**Dateien:**
- Ändern: `grundschule/js/blatt/bausteine-designer.js` (Felder `f`)
- Ändern: `grundschule/js/blatt/editor.js` (neuer Fall `case "fmtliste"` in `felder()` und die Bindung dazu)
- Ändern: `grundschule/css/blatt.css`
- Test: `grundschule/tools/test/test_designer_baustein.py`

**Schnittstellen:**
- Verwendet: `B.eigen`, `formatZeichnen`.
- Erzeugt: Feldart `{ t: "fmtliste", k: "liste" }` – Tabelle mit einer Spalte je `fmt.spalten`, Häkchen „verwenden“ je Zeile (schreibt `ohne`), Zeile hinzufügen/löschen, Einfügen aus der Zwischenablage (Tabulator = neue Spalte, Zeilenumbruch = neue Zeile), Bildzellen öffnen `galerie()`; jede Änderung ruft `gen` neu auf.

- [ ] **Schritt 1: Fehlschlagende Tests schreiben** (im echten Editor, Blatt über `ABSpeicher.neu` mit einem `eigen`-Baustein wie in `tools/test/baustein_shot.py`)
  - `test_felder_vorhanden`: Seitenleiste des gewählten Bausteins zeigt Anzahl, Mischen, Karten pro Reihe, Lineatur (nur wenn ein `antwort`-Teil mit `stil "lineatur"` existiert), Farben, Inhalte.
  - `test_anzahl_und_ohne`: 5 Einträge, ein Häkchen aus, Anzahl 3 → 3 Karten, die abgewählte nie dabei.
  - `test_einfuegen_aus_tabelle`: Einfügen von `"Hund\tdog\nKatze\tcat"` in die Inhaltsliste mit zwei Textspalten → 2 neue Zeilen mit beiden Werten.
  - `test_direkt_bearbeiten`: Klick auf ein Wort der Karte auf dem Blatt öffnet die Direktbearbeitung wie bei anderen Bausteinen (Zone vorhanden).
  - `test_pdf_und_word`: PDF- und Word-Export eines Blatts mit dem Baustein laufen ohne Fehler; Word enthält die Wörter als Textfelder.
- [ ] **Schritt 2: Tests laufen lassen** → FAIL.
- [ ] **Schritt 3: Umsetzen** – Felder von `B.eigen` als Funktion der Spalten/Teile erzeugen (`f` wird pro Baustein aus `d.fmt` gebaut; `felder()` muss eine Funktion `def.fFuer(d)` akzeptieren, wenn vorhanden). Zahlfeld `n` mit `max = liste.length`. Tabelle schlicht, ohne Rahmen um jede Zelle, sichtbare Scrollleiste, im dunklen Modus lesbar.
- [ ] **Schritt 4: Tests laufen lassen** → PASS; `python3 tools/sprachen_pruefen.py` ohne neue Fehler.
- [ ] **Schritt 5: Commit** – `git commit -m "Baustein-Designer: Einstellungen und Inhaltsliste am Baustein"`

### Aufgabe 4: Formate speichern und in der Bausteinliste zeigen

**Dateien:**
- Ändern: `grundschule/js/blatt/bausteine-designer.js` (`AB.formatExtra`, `AB.formatEinfuegen`)
- Ändern: `grundschule/js/blatt/editor.js` (`bibDaten()`, Kontextmenü der Liste, Baustein-Verzeichnis, Hinweis „Auf neue Fassung aktualisieren“)
- Test: `grundschule/tools/test/test_designer_liste.py`

**Schnittstellen:**
- Verwendet: `ABSpeicher.eigene("format")`, `ABSpeicher.eigenesSpeichern({ art: "format", ...Format })`, `ABSpeicher.eigenesLoeschen(id)`.
- Erzeugt: `AB.formatExtra(fach: string) -> [{ bereich: string, kl: string, zeilen: [{ art: "rec", rec }] }]` mit `rec = { typ: "eigen", name, kl, eigenFmt: id, vor: JSON }`; `AB.formatBaustein(fmt: Format) -> b` (fertiger Baustein, `liste = fmt.items`, `n = liste.length`); `ABEditor.bereicheVon(fach: string) -> string[]` (Namen aus `UNTER`); `ABEditor.formatOeffnen(fmt?: Format)` (lädt `designer.css` und `designer.js` mit `ladeSkript`, ruft `ABDesigner.oeffnen(fmt)`).

- [ ] **Schritt 1: Fehlschlagende Tests schreiben**
  - `test_format_erscheint_im_bereich`: Format mit `fach "deutsch"`, `bereich "Rechtschreiben"` speichern → in der Liste unter Deutsch → Rechtschreiben, mit kleinem Stift-Symbol; im Baustein-Browser mit Vorschau; Suche nach dem Namen findet es.
  - `test_ohne_bereich`: `bereich ""` → eigener Bereich „Eigene Formate“ am Ende des Fachs.
  - `test_bibextra_ueberschreibt_nicht`: Format im selben Bereich wie eine vorhandene Sammlung → Sammlung und Format stehen beide da (`b.extra` wird ergänzt, nicht ersetzt – das muss in `bibDaten()` geändert werden).
  - `test_kontextmenue`: Rechtsklick auf das Format zeigt „Im Designer bearbeiten“, „Duplizieren“, „Ausblenden“ (durchgestrichenes Auge); Ausblenden entfernt es aus der Liste, im Verzeichnis unter „Eigene Formate“ wieder einblendbar und dort endgültig löschbar.
  - `test_neue_fassung`: Baustein einfügen, Format mit `v + 1` speichern → Seitenleiste des Bausteins zeigt „Auf neue Fassung aktualisieren“; Klick übernimmt das neue Format, die eigene Inhaltsliste bleibt erhalten, soweit die Spaltenschlüssel noch existieren.
  - `test_geteilt_ohne_format`: Blatt mit dem Baustein als Teilen-Link öffnen, nachdem das Format gelöscht wurde → Baustein wird trotzdem gezeichnet.
- [ ] **Schritt 2: Tests laufen lassen** → FAIL.
- [ ] **Schritt 3: Umsetzen** – in `bibDaten()` die Schleife über `AB.bibExtra(k)` auf `[...(AB.bibExtra?.(k) || []), ...(AB.formatExtra?.(k) || [])]` erweitern und `b.extra` anhängen statt überschreiben. Ausgeblendet über `fmt.aus = true` im Speicher. `formatOeffnen` lädt nur beim ersten Mal.
- [ ] **Schritt 4: Tests laufen lassen** → PASS.
- [ ] **Schritt 5: Commit** – `git commit -m "Baustein-Designer: Formate in Bausteinliste, Browser und Verzeichnis"`

### Aufgabe 5: Designer – Arbeitsfläche, Teile platzieren, Bearbeiten

**Dateien:**
- Neu: `grundschule/js/blatt/designer.js` (`window.ABDesigner`)
- Neu: `grundschule/css/designer.css`
- Ändern: `grundschule/js/blatt/editor.js` (Knopf „Designer“ neben „Browser“ in der Bausteinliste, Knopf im Kopf des Baustein-Browsers)
- Test: `grundschule/tools/test/test_designer_flaeche.py`

**Schnittstellen:**
- Verwendet: `AB.formatNormal`, `AB.teilZeichnen` (Aufgaben 1–2), `ABEditor.formatOeffnen` (Aufgabe 4).
- Erzeugt: `ABDesigner.oeffnen(fmt?: Format): void`, `ABDesigner.schliessen(): void`, `ABDesigner.zustand(): Format` (für Tests und Aufgabe 6/7).

- [ ] **Schritt 1: Fehlschlagende Tests schreiben**
  - `test_oeffnet_vollbild`: Klick auf „Designer“ in der Bausteinliste → Vollbild mit Kopfleiste (‹ Zurück, Name, Rückgängig, Vorschau, Speichern), Teile-Leiste links, Karte Mitte, Eigenschaften rechts, Inhaltsliste unten; keine JS-Fehler.
  - `test_teil_ziehen_und_klicken`: Teil „Text“ auf die Karte ziehen → ein Teil an der Ablegestelle; Klick auf „Antwort“ in der Leiste → Teil in der Kartenmitte.
  - `test_verschieben_einrasten`: Teil ziehen, bis seine linke Kante 1 mm neben der eines anderen liegt → rastet bündig ein, Hilfslinie sichtbar; mit gedrückter Alt-Taste kein Einrasten.
  - `test_groesse_aendern`: Ziehen am Eckgriff ändert `w`/`h`; Teil bleibt in der Karte.
  - `test_tasten`: Pfeil = 1 mm, Umschalt+Pfeil = 5 mm, Entf löscht, Strg+C/V fügt versetzt ein, Strg+D dupliziert, Strg+Z/Y, Strg+A wählt alle, Esc schließt (fragt nur bei ungespeicherten Änderungen).
  - `test_kartengroesse`: Ziehen am Kartenrand ändert `karte.w`/`h`; Teile außerhalb werden nicht abgeschnitten, sondern rot umrandet markiert.
  - `test_leisten_einklappbar`: ‹ an Teile- und Eigenschaften-Leiste klappt ein; Karte nutzt die freie Breite.
- [ ] **Schritt 2: Tests laufen lassen** → FAIL.
- [ ] **Schritt 3: Umsetzen** – Karte als SVG in mm mit Zoom passend zur freien Fläche; gezeichnet wird jedes Teil mit `teilZeichnen` und der in der Inhaltsliste gewählten Zeile (ohne Zeile: Spaltennamen als grauer Platzhalter). Griffe und Hilfslinien als HTML über dem SVG. Einrasten an Kartenkanten/-mitte und Kanten/Mitten anderer Teile, Schwelle 1,5 mm. Rückgängig über JSON-Schnappschüsse (100 Schritte). Leisten unter 900 px Breite eingeklappt. Gestaltung schlicht, passend zum Editor (gleiche Farben, Schriften, Knopfstil, dunkler Modus).
- [ ] **Schritt 4: Tests laufen lassen** → PASS; Screenshot 1440 px und dunkler Modus ansehen und Unschönes beheben.
- [ ] **Schritt 5: Commit** – `git commit -m "Baustein-Designer: Arbeitsfläche"`

### Aufgabe 6: Designer – Eigenschaften, Inhaltsliste, Aufgabenstellung

**Dateien:**
- Ändern: `grundschule/js/blatt/designer.js`, `grundschule/css/designer.css`
- Ändern: `grundschule/js/blatt/sprachen.js` (`AB.bekannteSaetze(): string[]` – alle deutschen Sätze mit Übersetzung)
- Test: `grundschule/tools/test/test_designer_eigenschaften.py`

**Schnittstellen:**
- Verwendet: `ABDesigner.zustand()`, `galerie()` über `ABEditor` (dafür `ABEditor.galerie = galerie` exportieren).
- Erzeugt: Bedienelemente je Teilart nach dem Datenmodell oben; Inhaltsliste im Designer = dieselbe Logik wie `fmtliste` (Aufgabe 3), gemeinsam genutzt über `AB.fmtListeHtml(fmt, liste, o)` und `AB.fmtListeBinden(el, fmt, liste, aenderung)` in `bausteine-designer.js`.

- [ ] **Schritt 1: Fehlschlagende Tests schreiben**
  - `test_eigenschaften_je_art`: Teil wählen → rechte Leiste zeigt nur die Felder seiner Art (Text: Text, Größe, Ausrichtung, fett, Knopf „Spalte einsetzen“, Knopf „Lücke“; Antwort: Lösung aus Spalte, Stil; Auswahl: richtig, falsch, Anordnung …); nichts gewählt → Karteneinstellungen (Größe, Rahmen, Ton, Wiederholen).
  - `test_luecke_knopf`: Wort im Textfeld markieren, „Lücke“ → Text enthält `{Wort}`.
  - `test_spalte_umbenennen`: Spalte „Wort“ in „Nomen“ umbenennen → alle `[Wort]` in Texten werden zu `[Nomen]`.
  - `test_spalte_loeschen`: Spalte löschen, die ein Teil nutzt → Rückfrage; danach zeigt das Teil festen Inhalt.
  - `test_vorschauzeile`: Klick auf eine Zeile der Inhaltsliste → Karte zeigt deren Inhalt.
  - `test_anw_vorschlaege`: Tippen in die Aufgabenstellung zeigt passende Sätze aus `AB.bekannteSaetze()`; ein gewählter Satz wird auf dem Blatt bei eingestellter Sprache übersetzt.
- [ ] **Schritt 2: Tests laufen lassen** → FAIL.
- [ ] **Schritt 3: Umsetzen** – Aufgabe 3 auf die gemeinsamen `fmtListe…`-Funktionen umstellen, damit Designer und Seitenleiste dieselbe Tabelle haben. Auswahllisten mit vielen Einträgen (Symbole, Vorschläge) mit Suche und sichtbarer Scrollleiste.
- [ ] **Schritt 4: Tests laufen lassen** → PASS; Tests aus Aufgabe 3 weiterhin PASS.
- [ ] **Schritt 5: Commit** – `git commit -m "Baustein-Designer: Eigenschaften und Inhaltsliste"`

### Aufgabe 7: Designer – Vorschau und Speichern; Gesamtprüfung

**Dateien:**
- Ändern: `grundschule/js/blatt/designer.js`, `grundschule/css/designer.css`
- Ändern: `grundschule/plan/BAUSTEINDESIGNER_PLAN.md` (Etappen 1 und 2 abhaken), `grundschule/plan/ARBEITSBLATT_PLAN.md` (Verweis)
- Test: `grundschule/tools/test/test_designer_speichern.py`

**Schnittstellen:**
- Verwendet: `AB.formatZeichnen`, `ABSpeicher.eigenesSpeichern`, `ABEditor.bereicheVon`, `AB.formatBaustein`.

- [ ] **Schritt 1: Fehlschlagende Tests schreiben**
  - `test_vorschau`: „Vorschau“ zeigt den Baustein wie auf dem Blatt (mehrere Karten, Aufgabenstellung, Nummer); Breite ziehbar von ganz bis ¼ – Karten rücken zusammen, brechen um, werden zuletzt kleiner; Schalter Lösung und Lesehilfe wirken.
  - `test_speichern_dialog`: „Speichern“ fragt Name, Fach, Bereich (Liste aus `bereicheVon`, plus „Eigene Formate“), Kl.; nach dem Speichern steht das Format dort in der Liste, `v` ist 1; erneutes Speichern → `v` 2, gleiche `id`.
  - `test_bearbeiten_aus_liste`: „Im Designer bearbeiten“ öffnet das gespeicherte Format mit allen Teilen und Inhalten.
  - `test_einfuegen_nach_speichern`: Format aus der Liste aufs Blatt → sieht aus wie in der Vorschau (Pixelvergleich der Karte, Toleranz 2 %).
  - `test_ohne_name_kein_speichern`: leerer Name → Speichern-Knopf gesperrt.
- [ ] **Schritt 2: Tests laufen lassen** → FAIL.
- [ ] **Schritt 3: Umsetzen.**
- [ ] **Schritt 4: Alle Prüfungen** – `python3 -m pytest tools/test/test_designer_*.py -q` → PASS; `python3 tools/test/pruef_alle.py` und `python3 tools/sprachen_pruefen.py` ohne neue Fehler; Screenshots von Designer, Vorschau, Bausteinliste, Browser und Verzeichnis bei 1440 px, 390 px, mit eingeklappten Leisten und im dunklen Modus ansehen und Unschönes beheben; PDF und Word eines Blatts mit zwei eigenen Formaten (ganz und ½ nebeneinander) öffnen und prüfen.
- [ ] **Schritt 5: Commit und Push** – `git commit -m "Baustein-Designer: Vorschau und Speichern"`; `git -c push.negotiate=true push`.

## Worauf der Prüfer besonders achten soll

1. **Sehr viele Einträge (200+) oder sehr lange Texte in der Inhaltsliste:** Baustein bleibt flüssig, Text schrumpft bis 60 % und läuft danach sichtbar über statt still abgeschnitten – im Designer rot markiert. Test in Aufgabe 1 (`test_text_schrumpft_bis_60_prozent`) und zusätzlich `test_viele_eintraege` in Aufgabe 3: 250 Zeilen einfügen, Zeichnen unter 500 ms.
2. **Format mit Teilen, die eine gelöschte oder umbenannte Spalte nutzen:** nie leere Karten ohne Hinweis und kein Absturz. Abgedeckt durch `test_spalte_umbenennen`, `test_spalte_loeschen`; zusätzlich `test_fehlende_spalte` in Aufgabe 2: `antwort.sp` zeigt auf einen nicht vorhandenen Schlüssel → Antwortfeld ohne Lösung, kein Fehler.
3. **Karte breiter als ein halbes Blatt nebeneinander mit einem anderen Baustein:** beide gleich hoch ausgerichtet, nichts ragt heraus. `test_nebeneinander` in Aufgabe 7 mit `tools/test/nebeneinander.py`-Muster, Überstand = 0.
4. **Selbst hochgeladene große Bilder (z. B. 6000 px Handyfoto):** werden beim Hochladen verkleinert (wie im bestehenden `bildHochladen`) und nie beschnitten. `test_grosses_bild` in Aufgabe 6.
5. **Leere Formate:** keine Teile, keine Spalten oder keine Einträge → auf dem Blatt eine leere Karte mit grauem Hinweis nur im Editor, im Druck nichts; Speichern trotzdem möglich. `test_leeres_format` in Aufgabe 1.

## Selbstprüfung (erledigt)
- Entwurf → Aufgaben: Karte/freie Teile (1), schlaue Teile/Lösung/Beispiel/Lesehilfe (2), Einstellungen/eigene Inhalte/PDF/Word (3), Ablage/Liste/Verzeichnis/Aktualisieren/Teilen (4), Arbeitsfläche/Tasten/Einrasten (5), Eigenschaften/Inhaltsliste/Sprachen (6), Vorschau/Speichern (7). Verbinden, Startvorlagen, Datei sichern/laden, Handy → eigene Pläne (Etappe 3/4).
- Namen durchgängig: `formatNormal`, `teilZeichnen`, `formatZeichnen`, `formatLuecken`, `formatExtra`, `formatBaustein`, `fmtListeHtml`/`fmtListeBinden`, `ABEditor.formatOeffnen`/`bereicheVon`/`galerie`, `ABDesigner.oeffnen`/`schliessen`/`zustand`.
