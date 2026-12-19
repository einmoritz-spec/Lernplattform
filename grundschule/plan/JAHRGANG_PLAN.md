# Jahrgangsmischung und Halbjahre (Grundschule)

Stand: 19. Dez. 2026 – **Etappe 1–6 umgesetzt (19. Dez. 2026)**. Plan mit Opus, Umsetzung mit Sonnet. Moritz: „Mach so, wie du es für sinnvoll erachtest.“
„(Vorschlag)“ = von Claude festgelegt, Moritz kann es nach dem Bau ändern.

**Umsetzungsnotizen Etappe 1–2:** `doc.s.klasse` bleibt „1“–„4“ (Grundsatz 3). Bei Mischung steht der Bereich im neuen,
optionalen Feld `doc.s.bereich` („1/2“), `doc.s.klasse` ist dann der kleinste Jahrgang. Jahrgangsblätter: `s.jgId` (Gruppe),
`s.jgBereich`, `s.jg` („1“, „2“), Punkte im Kopf abschaltbar über `s.jgMarke === false`. Neue Blätter übernehmen die Klasse der
Planung nur bei gemischter Klasse oder eingeschaltetem Halbjahr (normale Klasse bleibt wie vorher). Halbjahr-Vorgaben (1.1) nur für
Päckchen, Zahlenmauer, Rechendreieck, Zahlenstrahl (Zahlenhaus und Geld sind in Kl. 1 schon bis 10).

**Umsetzungsnotizen Etappe 3–4:**
- Gruppen: `einst("gruppen").jg` = `egal` (Standard, fehlt = egal) | `gemischt` | `gleich`, Mischung `paten`. Zeile „Jahrgänge“ und „Paten-Paare“ nur, wenn
  `jgAktiv(k)` (gemischte Klasse und mindestens ein Kind mit `c.j`); sonst wirkt `effektiv()` wie vorher. Kosten: `gemischt` +6 je Kind in einer Ein-Jahrgang-Gruppe,
  `gleich` +6 je Kind außerhalb des häufigsten Jahrgangs, Paten-Paar gleichen Jahrgangs +12 (Regeln +1000, feste Einteilung unverändert vorrangig; Kinder ohne `j` zählen nicht).
- Aufträge: Werkzeug „Arbeitsform“ ist jetzt `mehrfach` (Einstellungen `arbeitsform`, `arbeitsform2` …), Überschrift `titel` nur sichtbar, wenn zwei Felder da sind oder
  schon eine gesetzt ist. `feldSchluessel()` in `raster.js` kennt den Namen `arbeitsform` (Tafelbilder sichern/laden jetzt auch die Arbeitsform-Einstellungen).
- Lernziele: In den Referendariats-Unterlagen (daten/referendariat.json, alle 99 PDFs durchsucht) gibt es **keine** Vorgabe zur Formulierung jahrgangsgemischter Ziele
  (nur die Fragestellung „Lernausgangslage in der Jahrgangsmischung“ in den Schwerpunkten). Darum nur schlicht „Die Schüler der Klasse 1 können …“ (Zusatz „der Klasse N“ am Satzanfang,
  steckt im Zieltext, kein eigenes Feld). Chip „alle · Kl. 1 · Kl. 2“ in „Wer“ nur bei gemischter Klasse (`o.klasse`).
- Verlauf: `phase.jg` = `["1"]` (fehlt = alle), Chips in der Phasenzelle (Plus-Chips erst beim Überfahren), gedruckt als Zeile „nur Kl. 1“ unter dem Phasennamen (`artikulation()`).
- Lernvoraussetzungen: Kinder mit `c.j` nach Jahrgang gruppiert (Kinderliste, Raster, Bogen-PDF); Zeile „Schüler nach Jahrgang“ im Entwurf nur, wenn alle Kinder einen Jahrgang haben.
- Klassenanzeige: `PlanKlassen.anzeige(p, lang)` (liefert nur bei gemischter Klasse oder eingeschaltetem Halbjahr einen Text, sonst `null` → alter Text), `PlanKlassen.text(p)` hängt „, 1. Hj“ an.

**Umsetzungsnotizen Etappe 5–6:**
- Vorjahr: `themaWaehlen()` in `jahr.js` sucht den Plan der Klasse im Vorjahr (Schlüssel `Land-Schuljahr-…`, `kl` = Klassen-Id) **ohne ihn anzulegen**; nur bei `PlanKlassen.gemischt(k)` steht an Themen, die dort eingeplant waren, grau „Vorjahr · Kl. 1“. Kein Plan im Vorjahr = nichts. Wochenraster und Themen-Filter unverändert.
- Tafeltool (offener Punkt Etappe 3): `.kw-arbeit` bekommt bei gemischter Klasse (`KL.jahrgaenge().length > 1`) die Klasse `kw-misch`; dann ist die leere Auftragszeile in der Tafelansicht sichtbar/klickbar, der Platzhalter erscheint erst beim Überfahren (wie die Überschrift). Normale Klasse pixelgleich.
- Rundgang: kurze Einträge in den „geht:“-Listen von Menü (Halbjahr), Editor (Je Jahrgang), Klassenwerkzeuge (Gruppen nach Jahrgang, Paten-Paare, mehrere Arbeitsform-Felder), Jahresplan (Vorjahr), Lernziele, Verlauf, Lernvoraussetzungen und zwei Zeilen unter „Ich will“.
- Werkzeugleiste auf Jahrgangsblättern: zwischen ca. 1100 und 1450 px zweizeilig (vorhandener letzter Ausweg). Ursache: `passt()` misst `scrollWidth`, das verborgene Format-Feld (`.ab-fmt`, links außerhalb) zählt ca. 46 px mit. Ein genauerer Messwert würde einzeilig machen, kürzt dann aber den Blattnamen („Arbeitsblatt 2 (K…“) – darum bewusst **nicht** geändert; zweizeilig ist sauber.

## Wozu
Moritz will auch Klassen wie 1/2 oder 1–3 gut unterrichten können und manchmal halbjahresgenau planen
(„Klasse 1, erstes Halbjahr“). Das Portal soll dafür passen, ohne dass Funktionen kaputtgehen oder es überladen wird.

## Was es heute schon gibt (nicht neu bauen, nur weiterverwenden)
- **Klassen der Planung** (`js/planung-woche.js`, `window.PlanKlassen`, Speicher `gsp.planung.klassen`): `k.stufe` ist
  „3“ oder bei Mischung „1/2“, „1–3“, „1–4“. Auswahl 1–4 mit Schalter „gemischt“ (`stufeHtml`), Erkennung aus dem Namen
  (`stufeAus`), Hilfen `stufenVon` / `stufeFormat`. Verknüpft mit der Tafeltool-Klasse über `k.tafel`.
- **Lernziel-Werkstatt** (`js/planung-ziele.js`): `passtStufe` filtert Lehrplanblöcke bei „1/2“ schon richtig.
- **Jahresplan** (`js/jahr.js`): `stufen(k)` und `fuerStufe` können Mischklassen; Lehrplan-Abdeckung je Doppeljahrgang.
- **Themen-Filter** (`js/app.js`, `Z.klassen`): mehrere Klassen gleichzeitig wählbar (ODER-Verknüpfung).
- **Arbeitsblatt**: `doc.s.klasse` = genau eine Stufe „1“–„4“; `AB.KLASSE_BLATT` (Lineatur, Schriftgröße) und
  `AB.KLASSEN` / `AB.klassenVorgabe(typ, klasse)` in `js/blatt/klassen.js` (Zahlenräume usw., mit Quellen bzw. „Praxis“).
  „Für wen“ (`AB.planGruppe`, `fuerKl`) versteht „1/2“ schon. Fassungen ★/★★/★★★ als Geschwister-Blätter
  (`fassungen()`, `fassungGeschwister()` in `editor.js`).
- **Tafeltool** (`js/klasse/kern.js`, Speicher `gsp.klassenwerkzeuge`): Klassen mit Kindern und Niveaus (`c.n`),
  Gruppen mit Mischarten (`js/klasse/gruppen.js`), Regeln, feste Einteilung, verschlüsseltes Teilen.

**Lücken:** kein Halbjahr irgendwo; Arbeitsblatt nur eine Stufe; Kinder haben keinen Jahrgang; Gruppen kennen keine
Jahrgänge; Planung kann Lernziele und Phasen nicht einem Jahrgang zuordnen; Jahresplan weiß nicht, welches Thema
eine Mischklasse im Vorjahr schon hatte.

## Grundsätze (gelten für jede Etappe)
1. **Einmal einstellen, überall gültig.** Jahrgänge und Halbjahr hängen an der Klasse (`PlanKlassen`). Werkzeuge
   übernehmen die aktive Klasse von selbst; nirgends eine zweite Auswahl, wo die Klasse schon feststeht.
2. **Unsichtbar, wenn man es nicht braucht.** Alles Neue erscheint nur bei einer gemischten Klasse bzw. bei
   eingeschaltetem Halbjahr. Eine normale 3a sieht danach genauso aus wie vorher.
3. **Nichts kaputtmachen.** Keine Umbenennung bestehender Felder, kein neues Format für `k.stufe` oder `doc.s.klasse`.
   Neue Felder sind optional, fehlen sie, gilt das alte Verhalten. Keine Migration nötig.
4. **Keine erfundenen Inhalte.** Die Lehrpläne setzen Ziele nur am Ende von Kl. 2 und Kl. 4 (siehe Kopf von
   `klassen.js`). Halbjahresvorgaben sind darum nie Lehrplan, sondern „Praxis“ und werden im Code genauso gekennzeichnet.
   Lernziele/Lehrplan bekommen durch das Halbjahr **keine** andere Auswahl.
5. **Datenschutz:** Jahrgang je Kind bleibt im Tafeltool-Speicher (lokal, Sync nur über seinen Cloudflare-Speicher wie
   bisher). Auf der Tafel nie sichtbar (wie Niveaus). In Planungen/PDFs Namen nur als Anfangsbuchstabe.

## Nicht-Ziele
- Keine Zusammenlegung der Speicher `gsp.planung.klassen` und `gsp.klassenwerkzeuge` (zu riskant für Teilen/Sync).
- Kein automatisches „Aufrücken“ ins nächste Schuljahr.
- Keine Bausteine nur fürs Halbjahr (z. B. „nur bekannte Buchstaben“ – hängt vom Lehrwerk ab, würde überladen).
- Keine Matrix Jahrgang × Niveau (2 Jahrgänge × 3 Sterne = 6 Blätter) automatisch erzeugen.

---

## Etappe 1 – Grundlage: Halbjahr und Jahrgänge an der Klasse

**Einstellung** (Einstellungen der Grundschule, bei „Meine Fächer“ in `app.js` ~Z. 1583): Schalter
„Halbjahr unterscheiden“, Speicher `gsp.halbjahr` (`true`/`false`), Standard **aus**. Jahrgangsmischung braucht keinen
Schalter (gibt es schon über „gemischt“).

**Halbjahr automatisch aus dem Datum** (Vorschlag): 1. Hj ab Schuljahresbeginn, 2. Hj ab dem 1. Februar. Optional
von Hand festlegbar je Klasse (`k.hj` = `1` | `2` | fehlt = automatisch). So veraltet nichts.

**Neue Hilfen in `PlanKlassen`** (am Ende von `planung-woche.js` exportieren):
- `jahrgaenge(k)` → `stufenVon(k.stufe)`
- `gemischt(k)` → `jahrgaenge(k).length > 1`
- `halbjahr(k, datum = heute())` → `null`, wenn `gsp.halbjahr` aus; sonst `k.hj` oder aus dem Datum
- `stufeText(k, datum)` → „3“, „1/2“, „1.1“ bzw. „Kl. 1, 1. Hj“ für Anzeigen (eine Stelle für alle Anzeigen)

**Klassen-Editor** (`editor()` in `planung-woche.js`, Zeile mit `stufeHtml("pwStufe", …)`): bei eingeschaltetem
Halbjahr hinter den Stufen ein kleines Segment „auto · 1. Hj · 2. Hj“ (gleicher Stil `pl-seg`). Sonst nichts Neues.

**Jahrgang je Kind** (Tafeltool): optionales Feld `c.j` (1–4) am Kind.
- Eingabe nur, wenn die verknüpfte Planungs-Klasse (`PlanKlassen.liste().find(x => x.tafel === k.id)`) gemischt ist:
  in der Kinderliste ein kleines Segment mit den Jahrgängen der Klasse (z. B. „1 · 2“), wie die Niveau-Eingabe.
- **Wichtig:** beim Teilen/Laden (`kern.js` ~Z. 256–275) `j` mitnehmen – heute werden nur `id`, `name`, `n` übernommen,
  `j` würde sonst beim Laden verloren gehen. Wert prüfen (1–4, sonst weglassen). Ebenso in `planung-lv.js` Z. 44
  (Kinderliste der Lernvoraussetzungen) `j` durchreichen. Vor dem Bau per `grep` nach weiteren Stellen suchen, die
  Kind-Objekte neu aufbauen.
- Ist keine Planungs-Klasse verknüpft, Jahrgänge aus dem Klassennamen (`stufeAus`) ableiten.

**Prüfen:** alte Klassen ohne `hj`/`j` laufen unverändert; Teilen mit und ohne Klasse; Sync (Schlüssel `gsp.*` werden
automatisch synchronisiert, `gsp.halbjahr` also auch).

## Etappe 2 – Arbeitsblatt

**Klasse übernehmen:** Bei einem neuen Blatt Klasse und Halbjahr der aktiven Planungs-Klasse vorschlagen
(nur vorbelegen, wenn `doc.s.klasse` leer ist; nie bestehende Blätter ändern).

**Klassen-Popup** (`bandPopup` „klasse“, `editor.js` ~Z. 903):
- Auswahl wie bisher 1–4, dazu – nur wenn die aktive Klasse gemischt ist – deren Bereich als eigene Wahl („1/2“).
- Bei eingeschaltetem Halbjahr darunter „1. Hj · 2. Hj“, gespeichert als **eigenes Feld** `doc.s.hj`
  (`doc.s.klasse` bleibt „1“–„4“, damit `AB.KLASSE_BLATT[v]` und `klassenVorgabe` weiter greifen).

**Jahrgangsfassungen** (statt neuer Mechanik die vorhandenen Fassungen nachbauen):
- Ist `doc.s.klasse` ein Bereich („1/2“), erscheint im Kopf statt „Fassungen“ der Knopf **„Je Jahrgang“**: legt wie
  `fassungen()` Geschwister-Blätter an (`n.s.jg = "1"`, `"2"` …, Name „… (Kl. 1)“, gleicher Ordner), setzt dort
  `doc.s.klasse` auf den Jahrgang und wendet `AB.klassenVorgabe` auf alle Bausteine an (wie Aktion `klasseAlle`).
- Umschalter zwischen den Geschwistern wie `fassungHtml()` (Chips „Kl. 1 · Kl. 2“ statt Sternen).
- Kennzeichnung auf dem gedruckten Blatt (Vorschlag): dezent wie die Sterne – kleines Symbol in der Kopfzeile
  (Kl. 1 = ●, Kl. 2 = ●●, Kl. 3 = ●●●), abschaltbar; keine Klassenzahl, damit Kinder nicht verglichen werden.
- ★-Fassungen bleiben je Blatt möglich, aber nicht automatisch kombiniert.

**Halbjahr in den Vorgaben** (`js/blatt/klassen.js`):
- `AB.klassenVorgabe(typ, klasse, hj)`: zuerst `AB.KLASSEN[typ]["1.1"]`, sonst wie bisher `[klasse]`. Alte Aufrufe ohne
  `hj` funktionieren unverändert. Alle Aufrufer (`editor.js` Z. 155, 904, 4446) `doc.s.hj` mitgeben.
- Halbjahres-Einträge **nur** bei Kl. 1 und nur dort, wo es sicher etwas ändert (Vorschlag): Zahlenraum bis 10 im
  1. Hj für Päckchen, Zahlenmauer, Rechendreieck, Zahlenhaus, Zahlenstrahl, Geld ohne Cent. Im Code als
  „Praxis (Lehrwerke), keine Lehrplanvorgabe“ kommentieren, wie die vorhandenen Praxis-Einträge.
  Vorher in der vorhandenen Literatur (PIKAS, Friedrich-Hefte im Portal) nachsehen, ob ein Beleg da ist, und ihn nennen.
- `AB.KLASSE_BLATT` bleibt je Stufe (Lineatur/Schrift ändern sich nicht nach Halbjahr).

**Prüfen:** Word-Export, Lösung, Übersetzung (`tools/sprachen_pruefen.py`, falls neue Texte auf dem Blatt),
alte Blätter mit `klasse` „3“ öffnen unverändert, Dateinamen-Kürzel (`AB.klasseCode`) für „1/2“ = „Kl1-2“ wie bisher.

## Etappe 3 – Tafeltool

**Gruppen** (`js/klasse/gruppen.js`): Nur wenn Kinder der Klasse einen Jahrgang haben, kommt eine Zeile „Jahrgänge“
ins Gruppen-Popup: „egal · gemischt · gleich“ (Vorschlag), Speicher in `einst("gruppen").jg`.
- In die Kostenfunktion (dort, wo Regeln mit +1000 bewertet werden, ~Z. 32–40) als schwächerer Term einbauen:
  „gemischt“ bestraft Gruppen mit nur einem Jahrgang, „gleich“ bestraft gemischte Gruppen. Regeln und feste Einteilung
  (`k.fest`) haben weiter Vorrang.
- Bei „Paare“ zusätzlich „Paten-Paare“: je ein älteres mit einem jüngeren Kind (analog `helfer`, aber nach `c.j`).
- Jahrgänge werden in der Gruppen-Ansicht nie angezeigt (wie Niveaus). Animation unverändert.

**Aufträge je Jahrgang:** keine neue Funktion – die Anordnung (nebeneinander/Viererraster) kann schon zwei
Auftrags-Werkzeuge zeigen. Nur prüfen, dass zwei Aufträge gleichzeitig möglich sind und jeder eine eigene Überschrift
haben kann (z. B. „Igel“ / „Füchse“ oder „Klasse 1“). Falls das fehlt: Überschrift-Feld im Auftrags-Werkzeug ergänzen.

## Etappe 4 – Stunden- und Einheitenplanung

Alles nur sichtbar, wenn die Stunde/Einheit zu einer gemischten Klasse gehört (`p.klasse` bzw. `k.stufe` mit Bereich).

- **Lernziele** (`planung-ziele.js`): an jedem Feinziel ein kleiner Chip „alle · Kl. 1 · Kl. 2“ (Speicher am Ziel,
  z. B. `z.jg`, fehlt = alle). Mit gesetztem Jahrgang passt sich der Satzanfang an: Studienseminar-Form
  „Die Schüler der Klasse 1 können …“, Uni-Form entsprechend. Vorher in den Referendariats-Unterlagen
  (`daten/referendariat.json`) nachsehen, ob es eine Vorgabe für jahrgangsgemischte Ziele gibt; dann diese nutzen.
- **Verlaufstabelle** (`planung-verlauf.js`): je Phase optional „für Kl. 1 / Kl. 2“ (z. B. getrennte Arbeitsphase),
  als kleiner Chip in der Phase, gedruckt als Zusatz in der Phasenspalte. Keine neue Spalte.
- **Lernvoraussetzungen** (`planung-lv.js`, Kinder aus der Tafeltool-Klasse): nach Jahrgang gruppiert anzeigen, wenn
  `c.j` vorhanden. Namen weiter nur als Anfangsbuchstabe.
- **Anzeige der Klasse** überall über `PlanKlassen.stufeText` („Kl. 1/2“, mit Halbjahr „Kl. 1, 1. Hj“).
- **Lehrplanauswahl** bleibt unverändert (Halbjahr hat dort keine Wirkung, siehe Grundsatz 4).

## Etappe 5 – Jahresplan und Themen

- **Vorjahr bei Mischklassen** (`js/jahr.js`): `planVon(e, k, vorjahr)` liefert den Plan desselben Klassen-Objekts aus
  dem Vorjahr (Schlüssel enthält Schuljahr und `kl`). Steht ein Thema dort, bekommt es in der Themenauswahl einen
  kleinen grauen Zusatz „Vorjahr“ – nur bei gemischten Klassen, nur in der Auswahl, nie im Wochenraster.
  Keine Vorschläge, keine Hinweise ungefragt (Moritz' Vorgabe zum Jahresplan).
- **Themen-Filter** (`klassenWahl()` in `app.js`): kein neuer Knopf. Beim Wechsel der aktiven Planungs-Klasse nichts
  automatisch umstellen (würde überraschen). (Vorschlag: so lassen – mehrere Klassen sind schon wählbar.)
- **Beiträge zur Jahrgangsmischung** (Friedrich, z. B. „Tiger und Bär erkunden die Schreibtabelle“, Forscher-AG
  „Schwimmen und Sinken“): sind über ihre Themen schon erreichbar; nichts Neues bauen.

## Etappe 6 – Abschluss
- Rundgang (Burger-Menü) um Halbjahr-Schalter, „Je Jahrgang“ und Gruppen nach Jahrgang ergänzen.
- Screenshots: Klassen-Editor (Halbjahr an/aus), Klassen-Popup im Arbeitsblatt, Jahrgangsfassungen, Gruppen-Popup,
  Lernziel-Chip – je Desktop und Handy, auch mit eingeklappter Seitenleiste. Normale Klasse (3a) gegenprüfen:
  darf nichts Neues zeigen.
- Gedrucktes Blatt per Playwright prüfen (Kennzeichnung, keine Kopf-/Fußzeilen des Browsers).
- Moritz Screenshots schicken.

## Offene Punkte für Moritz (mit Vorschlag, wird so gebaut, wenn er nichts anderes sagt)
1. Kennzeichnung der Jahrgangsfassungen auf dem Blatt: dezente Punkte ● / ●● (Vorschlag) – oder „Kl. 1“ – oder nichts.
2. Halbjahr-Vorgaben nur für Kl. 1 (Zahlenraum 10 im 1. Hj) als gekennzeichnete Praxis (Vorschlag).
3. „Vorjahr“-Zusatz im Jahresplan nur bei gemischten Klassen (Vorschlag).


## Aufrücken (Jahrgang je Kind rückt mit dem Schuljahr auf)

Umgesetzt (Moritz bestätigt). Nichts an der Klasse ändert sich von selbst; nur der Jahrgang je Kind wird berechnet.

- **Speicher:** am Kind `c.j` (1–4) und optional `c.js` = Schuljahr (Startjahr, 2026 = 26/27 wie `schuljahrJetzt()`), in dem `c.j` eingetragen
  bzw. zuletzt von Hand gesetzt wurde. Ohne `c.js` (alte Daten) bleibt `c.j` fest, nichts springt um.
- **Zentrale Funktion:** `Schuljahr.jahrgang(c, datum)` in `js/schuljahr.js` (Datum als Parameter, Standard heute; im Test `page.clock.set_fixed_time`).
  Ergebnis: 1–4, 5 = „weitere Schule“, `undefined` = nicht angegeben. Aktuell = `c.j` + Zahl der seither begonnenen Schuljahre.
  `KL.jahrgang(c, datum)` ruft sie auf; `KL.jgZaehlt(c)` liefert nur 1–4 (für Gruppen/Bereich). Der frühere Normalisierer heißt `KL.jgNorm`.
- **Schuljahresbeginn:** erster Schultag nach den Sommerferien, die im Startjahr beginnen (`daten/kalender.json`, Land wie
  `PlanKlassen.land()`; ohne Eintrag 1. August). Prüfung: TH 2027 → 23.8., HE 2027 → 9.8. (Juli 2027 noch Kl. 1, danach 2).
  `sjBeginn` in `planung-woche.js` bleibt unverändert (anderer Zweck: Beschriftung von Stundenplan-Zeiträumen).
- **Von Hand:** Jahrgang antippen speichert `c.j` und `c.js` = aktuelles Schuljahr (`Schuljahr.setze`); den aktiven noch einmal antippen löscht beides.
- **Über 4:** Jahrgang 5 = „weitere Schule“, Kind bleibt erhalten (Entfernen nur von Hand), in der Klassenliste Zeile ausgegraut mit kleinem
  Chip „weiter“; zählt in keiner Gruppierung (Gruppenkosten, Paten-Paare, Klassenbereich); in den Lernvoraussetzungen eigene Gruppe „weitere
  Schule“ am Ende, nicht in der Zeile „Nach Jahrgang“ der Situation.
- **Passt nicht mehr:** nur bei gemischter Klasse zeigt die Jahrgangsspalte hinter den Knöpfen einen kleinen grauen Chip mit dem Jahrgang (z. B. „3“
  in Klasse 1/2). Normale Klasse zeigt nichts Neues (Pixelvergleich Klassenliste 3a vorher/nachher identisch).
- **Sichern/Laden/Teilen:** `c.js` reist mit; beim Laden/Empfangen nur gültig (ganze Zahl 2000–2099, nur mit gültigem `c.j`), sonst verworfen.
  Sync läuft über `gsp.klassenwerkzeuge`.
- **Geladen:** `Schuljahr.laden()` hängt am Laden der Klassenwerkzeuge und der Planung (`klasseVorbereiten`, `planungLaden` in `app.js`).
