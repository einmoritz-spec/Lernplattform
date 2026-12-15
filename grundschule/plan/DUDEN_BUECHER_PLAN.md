# Vier Duden-Bücher für Deutsch – Einbau in Portal und Arbeitsblatt-Editor

> **Für die Umsetzung (Sonnet):** Erst die offenen Entscheidungen (Abschnitt 2) mit Moritz klären, dann Etappe für Etappe, Häkchen setzen, nach jeder Aufgabe committen und pushen (ohne Co-Author-/Claude-Zeilen). Vorher lesen: diese Datei ganz, `plan/ORDNUNG_BAUSTEINE.md` (verbindlich), `plan/FACHBUCH_VORGEHEN.md`, `plan/BWGS_PLAN.md` (Vorbild für „ein Blatt = Zusammenstellung echter Bausteine“ und die Sammlung „Arbeitsblätter“) und die Editor-Vorgaben im Kopf von `plan/BAUSTEINE_PLAN.md`. Nichts erfinden, bei Unklarheiten fragen.

Stand: 15.12.2026 (Plan), Umsetzung offen.

## 1. Die Bücher und wofür jedes gut ist

Die vier Bücher sind sehr verschieden. Deshalb bekommt jedes **eine eigene Rolle** – keines wird „als Buch“ ins Portal gekippt, und keines wird ein eigener Eintrag in der Bausteinliste.

| Kürzel | Buch | Was drin ist | Rolle |
|---|---|---|---|
| `gsg` | Die Grundschulgrammatik (Holzwarth-Raether/Müller-Wolfangel, Duden 2013), 148 S., Textebene vorhanden | Nachschlage-Grammatik ab Kl. 2: Wortarten (S. 8–71), Wortbildung (72–83), Satzbildung (84–123), Zusammenfassungen als Schaubilder (124–135), lateinische Fachbegriffe (136–139). **Keine Aufgaben.** Viele Szenenbilder mit beschrifteten Dingen, Beispielgeschichten, gelbe Merkzettel | **Sachanalyse und Regeln:** belegte Sachinfo der Themen „Sprache untersuchen“, Merkkästen für Arbeitsblätter, Übersichten, Fachbegriffe-Werkzeug |
| `ssf` | So schreibe ich fehlerfrei in der Grundschule (Holzwarth-Raether/Neidthardt, Duden 2016, 3. Aufl.), 80 S. A4, Textebene vorhanden | Übungsheft zu **fünf** Strategien: Mitsprechen (6–17), Nachdenken (18–33), Merken (34–43), Nachschlagen (44–59), Kontrollieren (60–69); je Strategie Doppelseite mit Erklärung, rund 50 Übungen, 5 Diktate; Lösungen (70–77), Fachbegriffe (78), Kontrollkarte (79) | **Aufgaben und Methode:** Übungen als echte Bausteine, Strategie-Doppelseiten als Sachinfo, Übetechniken (Merkzettel, Lernplakat, Lernkartei, Merkheft, Eselsbrücken) als Methoden |
| `gwb` | Das Grundschulwörterbuch (Duden 2012, 6. Aufl.), 256 S., Textebene vorhanden | 11 500 Wörter mit Artikel, Mehrzahl, Trennstrichen, Verbform, Nebeneinträgen (Wortfamilie) (8–201); So schlägst du nach (5–7); Rechtschreibstrategien (202–205); Merkwörter (206–207); „Sag es besser“ – Wortfelder (208–215); schwierige Verbformen (216–222); Bildwörterbuch Englisch (224–239) und Französisch (240–255) | **Datengrundlage:** macht „eigene Inhalte mit automatischer Lösung“ möglich; echte Nachschlage-Aufgaben; Wortfelder, Verbformen, Merkwörter als Daten |
| `mmg` | Mach mit! Eltern-Kind-Lerntraining Grammatik 3./4. Klasse (Clausen, Duden 2012), 112 S., **gescannt, ohne Textebene** | 25 Trainingsrunden mit je rund 8 kurzen, gemischten Aufgaben; jede mit Rubrik (Wortarten · Satzlehre · Wortfamilien/Wortfelder · Vokale/Konsonanten/Doppellaute), Schwierigkeit ★ bis ★★★ und Lösung; je Runde eine Rätsel-/Bastelseite; Elternleitfaden mit Spielideen (6–11) und Fachbegriffe-Tabelle (12–13) | **Aufgabenkartei:** rund 200 Kurzaufgaben mit drei Schwierigkeitsstufen → Differenzierung, tägliche Übung; Spielideen für die Themenseiten |

Texterkennung für `mmg`: `tesseract -l deu` ist installiert; jede Aufgabe danach am Seitenbild gegenlesen (Kursivschrift und kleine Lösungszeilen sind fehleranfällig).

## 2. Offene Entscheidungen (vor dem Start mit Moritz klären)

**E1 – Was aus den Büchern liegt im öffentlichen Repo?** Alle vier Bücher schließen den Nachdruck „auch auszugsweise“ aus, `ssf` ausdrücklich auch für die Unterrichtsgestaltung. Das Repo ist öffentlich. Zwei Wege:

- **A (Empfehlung): Das Buch bleibt bei Moritz, die App holt sich alles aus dem hinterlegten PDF.** Im Repo stehen nur eigene Formulierungen, Sprachtatsachen (Regeln, Wortformen) und zu jedem Bild/jeder Originalseite die Fundstelle (Buch, Seite, Ausschnitt in PDF-Koordinaten). Sobald Moritz das Buch unter „Literatur“ hinterlegt hat (gibt es schon: `pdfSpeichern("buch", id)`), schneidet die App Bilder und Seiten im Browser aus und legt sie lokal ab. Auf dem Blatt, im Portal und im PDF-/Word-Export sind sie dann ganz normal da. Braucht einmalig pdf.js im Repo (`gemeinsam/`), nützt danach jedem weiteren Verlagsbuch.
- **B: Wie beim Basiswissen-Zusatzmaterial** – Bilder als WebP und wortgetreue Aufgabentexte ins Repo.

Der Plan ist so geschrieben, dass er mit A und mit B funktioniert; Unterschiede stehen an den Stellen als „(A) … / (B) …“.

**E2 – Vier oder fünf Rechtschreibstrategien?** Das Portal und der Baustein `strategien` arbeiten mit vier (Schwingen, Verlängern, Ableiten, Merken – FRESCH). Duden hat fünf, anders geschnitten: *Nachdenken* fasst Verlängern, Ableiten, Großschreibung und Wortbausteine zusammen; *Nachschlagen* und *Kontrollieren* kommen dazu. Empfehlung: nichts ersetzen. Am Baustein `strategien` ein Feld „System“ (FRESCH · Duden), auf der Themenseite beide nebeneinander mit einer Zuordnungstabelle.

**E3 – Englisch/Französisch-Bildwörterbuch (`gwb` 224–255).** Das Portal hat kein Fach Englisch. Empfehlung: jetzt nicht einbauen, nur als Idee festhalten (Szenenbilder wären fertige Bildsätze für „Bild und Wort“).

**E4 – Neue Themen.** Empfehlung: zwei neue Deutsch-Themen `kleine-wortarten` (Artikel, Präposition, Adverb, Konjunktion, Zahlwort – löst auch die offene Frage aus dem BWGS-Plan zu den Blättern 17 und 21) und `satzgefuege` (Hauptsatz, Nebensatz, Bindewörter; Kl. 4). Alles andere geht in vorhandene Themen.

## 3. Grundidee

1. **Portal = Wissen, Editor = Aufgaben.** Die Grammatik und die Strategie-Doppelseiten füllen die Sachinfo der Themenseiten (mit gebündelten „S.“-Angaben). Übungsheft und Kartei werden Bausteine. Das Wörterbuch arbeitet unsichtbar im Hintergrund.
2. **Die Bausteinliste wächst um genau eine Zeile** (Baustein „Grammatik-Runde“, Abschnitt 6). Alles andere sind neue Modi vorhandener Bausteine, neue Karten in vorhandenen Sammlungen oder ein Schalter an vorhandenen Bausteinen.
3. **Regeln kommen zur Aufgabe, nicht in eine eigene Rubrik.** Jeder Deutsch-Baustein, zu dem es eine Regel gibt, bekommt den Schalter „Merkkasten“ – so wie die Mathe-Formate das Feld „Erklärung“ haben (`bausteine-erklaer.js`).
4. **Das Wörterbuch macht eigene Inhalte sicher.** Tippt Moritz eigene Wörter ein, schlägt der Baustein Artikel, Mehrzahl, Trennung und Verbformen nach; die Lösung kommt automatisch. Steht ein Wort nicht drin, wird es leicht rot markiert und Moritz trägt die Lösung selbst ein – nie raten.

## 4. Portal

### 4.1 Literatur
- [ ] `gsg`, `ssf`, `gwb`, `mmg` in `daten/literatur.json` (fach `deutsch`, ohne `pdf` – Verlagswerke werden lokal hinterlegt). `versatz` je Buch am PDF prüfen (`gsg`: PDF-Seite = Buchseite + 3; `gwb`: + 2; `ssf` und `mmg` nachzählen).

### 4.2 Themenseiten (Sachinfo aus `gsg`, Strategien aus `ssf`)
Vorgehen wie in `FACHBUCH_VORGEHEN.md`: Inhalt gründlich aus dem Buch, in eigenen Worten, Belege gebündelt hinter `###`, eigene Zusätze `[[ohne Beleg]]`. Die vorhandene Sachinfo wird **geprüft und ergänzt, nicht weggeworfen**; wo sie dem Buch widerspricht, notieren und Moritz zeigen.

| Thema | Quelle | Was dazukommt |
|---|---|---|
| `nomen` | gsg 8–19 | Konkreta/Abstrakta, Genus, Numerus (Mehrzahlbildung), die vier Fälle mit Fragen |
| `adjektive` | gsg 26–33 | vor/nach dem Nomen, Steigerung mit Sonderformen |
| `verben` | gsg 34–49 | Personalformen, Befehlsform, die Zeitformen mit Zeitstrahl, rückbezügliche Verben; Aktiv/Passiv als „geht über die Grundschule hinaus“ kennzeichnen (Lehrplan prüfen) |
| `pronomen` | gsg 50–61 | Personal-, Possessiv-, Demonstrativpronomen |
| `kleine-wortarten` (neu, E4) | gsg 20–25, 62–71 | Artikel, Präposition (mit Fall), Adverb, Zahlwort |
| `wortfamilien` | gsg 72–83 · gwb 5–7 | Wortstamm, Zusammensetzung, Vor- und Nachsilben, Wortartwechsel, Kurzwörter |
| `satzglieder` | gsg 84–105 | Umstellprobe, Prädikat, Subjekt, Objekte, adverbiale Bestimmungen mit Fragewörtern (Tabelle vom Vorsatz) |
| `satzarten` | gsg 106–113 | Aussage-, Frage-, Aufforderungs- und Ausrufesatz |
| `satzgefuege` (neu, E4) | gsg 114–123 | Haupt- und Nebensatz, Bindewörter, Relativsatz, indirekter Fragesatz; Komma → Verweis auf `satzzeichen` |
| `rechtschreibstrategien` | ssf 4–69 · gwb 202–205 | die fünf Duden-Strategien neben FRESCH (E2), Übetechniken ins „Spiele und Methoden“, Kontrollieren/Verbessern als eigener Abschnitt |
| `grossschreibung`, `doppelkonsonant-dehnung`, `s-laute` | ssf 20–29 | nur die Proben, die das Heft dazu zeigt (Nomen-Beweise, Verlängern, Ableiten) |
| `woerterbuch` | gwb 4–7 · ssf 44–59 | Nachschlagetechniken: 2./3. Buchstabe, Nebeneintrag, veränderte Form, zusammengesetztes Wort, „schwierige Anfänge“ (V/F/W, C/K, Ph/F) |
| `kreatives-schreiben`, `schreibprozess` | gwb 208–215 | „Sag es besser“: Wortfelder als Überarbeitungshilfe |

- [ ] Abschnitt „Typische Fehler“ nur ergänzen, wo das Buch selbst auf Stolperstellen hinweist; sonst `[[ohne Beleg]]`.
- [ ] Spielideen aus dem Elternleitfaden (`mmg` 6–11: Zungenbrecher, Wörter verändern, Geschichten erzählen u. a.) in „Spiele und Methoden“ der passenden Themen, mit Beleg.
- [ ] Lehrplanpunkte aus `daten/lehrplaene.json` für die zwei neuen Themen eintragen; neue IDs in `tools/build.py` (REIHE).

### 4.3 Übersichten und Fachbegriffe
- [ ] **Übersichten** (gsg 124–135: veränderliche/unveränderliche Wörter, Zeitformen, Satzglieder, Satzarten, Satzformen): je Thema ein Abschnitt „Auf einen Blick“ als echte, eigene Grafik im Portal-Stil (SVG, bearbeitbar als Baustein, s. 5.2) – nicht das Buchbild. Daneben klein „S.“ zum Original.
- [ ] **Fachbegriffe** als kleines Werkzeug im Burger-Menü (kein Kachel-Eintrag): Tabelle lateinisch ↔ deutsch ↔ Beispiel aus gsg 136–139, mmg 12–13, ssf 78, gwb 256; durchsuchbar, jeder Begriff verlinkt aufs Thema. Dieselben Daten speisen den Merkkasten (5.1) und einen Modus „Fachbegriffe zuordnen“ in `zuordnen`. Welcher Begriff im Unterricht gilt, hängt am Bundesland: Lehrplan-Begriff zuerst, die anderen klein dahinter.

### 4.4 Bilder
Die Szenenbilder der Grammatik erklären etwas (Wartezimmer mit beschrifteten Nomen, Zeitstrahl, Rotkäppchen im Präteritum) – sie gehören an die Stelle der Sachinfo, die sie erklären, nicht in eine Galerie-Halde.
- [ ] Je Thema höchstens die Bilder, die eine Regel sichtbar machen; Kontaktbogen vorher sichten. Maskottchen, Deko und die farbigen Seitenhintergründe nicht.
- [ ] (A) Fundstelle in `daten/buchbilder.json` (`{ id, buch, seite, box, titel, thema }`), Anzeige nur mit hinterlegtem Buch, sonst dezenter Platzhalter „Bild im Buch, S. …“. / (B) als WebP nach `bilder/deutsch/duden/`, in Galerie und Themen.
- [ ] Die fünf Strategie-Kinder aus `ssf` nicht als Symbole übernehmen: eigene schlichte Strategie-Zeichen (wie `SSYM` in `bausteine-deutsch5.js`) für Mitsprechen, Nachdenken, Merken, Nachschlagen, Kontrollieren.

## 5. Arbeitsblatt-Editor: was sich an Vorhandenem ändert

### 5.1 Schalter „Merkkasten“ an den Deutsch-Bausteinen
- [ ] Neues Feld „Merkkasten“ (aus · über der Aufgabe · daneben) bei: `nomen`, `steigern`, `konjugieren`, `zeitformen`, `wortarten`, `satzglieder`, `satzbau`, `satzzeichen`, `rede`, `wortbausteine`, `rechtschreibung`, `strategien`, `woerterbuch`, `abc`. Standard: aus.
- [ ] Inhalt richtet sich nach dem **gewählten Modus** (z. B. `nomen` *Vier Fälle* → Fälle mit Fragewörtern; `zeitformen` *Präteritum* → Merksatz mit Zeitstrahl). Ein Kasten = Regel in einem bis drei Sätzen + ein Beispiel mit farbiger Markierung. Texte in eigenen Worten, sachlich nach `gsg`/`ssf` (Beleg in der Datei, nicht auf dem Blatt).
- [ ] Daten in `js/blatt/regeln-deutsch.js`: `AB.regel(id, { titel, text, beispiel, begriffe, quelle })`. Text und Beispiel sind auf dem Blatt direkt bearbeitbar wie jeder Text; Lesehilfe, Übersetzung (alle Sprachen in `sprachen-neu*.js`), dunkler Modus, Word-Export wie üblich.
- [ ] Fachbegriff im Kasten umschaltbar (lateinisch · deutsch · beides), Voreinstellung aus dem Bundesland des Blatts.
- [ ] Derselbe Kasten ist als eigenständiger Baustein nutzbar – **nicht** als neue Zeile, sondern als Karten mit Marke „Regel“ in den vorhandenen Sammlungen „Arbeitsblätter“ von *Sprache untersuchen* und *Rechtschreiben* (wie die „Wissen“-Karten bei den Textaufgaben; beginnen im Pop-up eine neue Zeile je Gruppe).

### 5.2 Übersichten als Bausteine
- [ ] Die fünf Übersichten aus 4.3 als bearbeitbare Schaubild-Karten (Marke „Übersicht“) in der Sammlung von *Sprache untersuchen*, Gruppe „Merkblätter“ (dort liegen schon die BWGS-Merkblätter). Varianten: ausgefüllt (Plakat/Heft) · mit Lücken zum Selbst-Ausfüllen; Lösung automatisch.

### 5.3 Wörterbuch als Datengrundlage (`gwb`)
- [ ] `tools/duden/gwb_lesen.py`: Wörterverzeichnis (S. 8–201) aus der Textebene lesen → je Eintrag `{ wort, artikel, mehrzahl, trennung, verbform, haupt (bei Nebeneinträgen), seite, spalte }`. Zweispaltiges Layout und Kopfzeilen (Leitwörter) beachten; Stichprobe von 200 Einträgen am Seitenbild prüfen, Fehlerquote notieren.
- [ ] (A) Derselbe Leser als Browser-Fassung: läuft einmal beim Hinterlegen des Buchs und legt den Index lokal ab; im Repo nur der Leser. / (B) Index als `js/blatt/woerter/gwb.js` (nachgeladen, nicht im Startpaket).
- [ ] **Nachschlagen in den Bausteinen** (`AB.wb(wort)`): `nomen` (Artikel, Mehrzahl), `silben`/Lesehilfe (Trennung – als Gegenprobe zu `silben.js`; Abweichungen in eine Liste, nicht stillschweigend überschreiben: das Buch trennt nach Sprechsilben), `konjugieren`/`zeitformen` (Verbformen), `rechtschreibung` *Wortfamilie* und `wortbausteine` (Nebeneinträge), `abc`. Unbekanntes Wort → leicht rot, Lösung selbst eintragen.
- [ ] **`woerterbuch` (vorhanden) ausbauen** – Modi aus gwb 5–7 und ssf 46–58: *Zwischen welchen Wörtern?* (Nachbarn), *Leitwörter der Seite*, *Unter welchem Wort suchst du?* (Nebeneintrag, veränderte Form, Mehrzahl → Einzahl, gesteigertes Adjektiv → Grundstufe), *Zusammengesetztes Wort zerlegen*, *Schwieriger Anfang* (V/F/W, C/K, Ph/F, Qu). Feld „Wörterbuch“: Duden Grundschulwörterbuch (echte Seitenzahlen) · ohne Seitenzahlen (für jedes Klassenwörterbuch). Option „Wörterbuchseite zeigen“: (A) Originalausschnitt aus dem hinterlegten Buch / (B) nachgesetzte Spalte aus den Daten.
- [ ] **Wortfelder** (gwb 208–215, rund 60 Stichwörter): Daten für `wortfeld` (bisher `WORTFELDER` mit wenigen Wörtern) und `umschreiben` *treffende Wörter*; neu am Baustein `schreibplan`/`linien`: Option „Wortspeicher: Wortfeld …“ als Schreibhilfe. Wörter, die nicht in die Grundschule passen (umgangssprachlich markierte), abwählbar; Standard-Auswahl je Wortfeld kuratieren statt alle 20 Wörter.
- [ ] **Schwierige Verbformen** (gwb 216–222): Tabelle Grundform · Gegenwart · 1. · 2. Vergangenheit als Daten für `zeitformen`/`konjugieren` (Auswahl „unregelmäßige Verben“, eigene Auswahl per Ankreuzen) und als Karte „Verbformen-Tabelle“ (Marke „Übersicht“, Zeilenzahl wählbar, Lücken möglich).
- [ ] **Merkwörter** (gwb 206–207; ssf 34–43): Wortliste „Merkwörter“ für `rechtschreibung`, `abschreiben`, `dosendiktat`, `umrisse`, `woerterschlange`, `sortieren`.

### 5.4 Neue Modi für Rechtschreib-Bausteine (aus `ssf`, nur was fehlt)
Vor jedem Punkt prüfen, ob der Baustein es schon kann – dann nur Daten ergänzen.
- [ ] `rechtschreibung` *Verlängern mit Beweis*: Wort → „kommt von“ → verlängerte Form mit Silbenbögen → Kästchen für den Buchstaben (ssf 24); Unterarten Nomen (Mehrzahl), Verb (Grundform), Adjektiv (Vergleichsstufe).
- [ ] `rechtschreibung` *Ableiten mit Beweis* (ä/e, äu/eu; ssf 28–29) im selben Aufbau.
- [ ] `wortarten` oder `sortieren` *Nomen-Beweise*: Nomen den Beweisen zuordnen (anfassen · sehen/zählen · fühlen · vorstellen; ssf 20) – als Verbinden und als Tabelle.
- [ ] `silben` *Mitsprechen*: lange Wörter gliedern, Silbenbögen selbst zeichnen, „Welcher Buchstabe fehlt?“ (ssf 8–14).
- [ ] `sortieren` *Lernplakat*: Merkwörter nach Merkstelle ordnen (ssf 38–39), als Spalten – die Schlangenform des Buchs nicht nachbauen.
- [ ] `fehlertext` *Kontrollieren*: Feld „Kontrollschritte“ (Wort für Wort · rückwärts · mit Kontrollkarte) und Verbesserungszeile nach dem Muster des Hefts (ssf 62–68); Fehlerwörter mit Strategie-Zeichen zum Ankreuzen.
- [ ] `strategien`: System-Feld (E2), Strategie-Zeichen an anderen Rechtschreib-Bausteinen einblendbar (Schalter „Strategie-Zeichen zeigen“).
- [ ] **Kontrollkarte** (ssf 79) und **Lernkartei-/Merkzettel-Vorlagen** (ssf 36–41): als Karten in der Sammlung von *Rechtschreiben*, Gruppe „Üben und Kontrollieren“ – eigene Gestaltung zum Ausschneiden, Text bearbeitbar.

## 6. Der eine neue Baustein: „Grammatik-Runde“ (`runde`, Sprache untersuchen)

Aus `mmg`: kurze, gemischte Aufgaben in drei Schwierigkeitsstufen – genau das, was im Editor fehlt (tägliche Übung, Wochenplan, Einstieg, Differenzierung).

- [ ] **Daten** `js/blatt/kartei/grammatik.js`: je Aufgabe `{ id, runde, rubrik, thema, sterne, text, loesung, form }`. `thema` = Portal-Thema, `form` = wie geantwortet wird (Zeile · mehrere Zeilen · im Satz markieren · ankreuzen · Tabelle). Aufgabentext (A) in eigener Formulierung mit demselben Sprachmaterial-Typ, (B) wortgetreu. Lösungen aus dem Buch übernehmen und gegenprüfen; Fehler/Unstimmigkeiten notieren.
- [ ] **Nicht in die Kartei:** Aufgaben, die nur mündlich im Gespräch funktionieren, und Lehrerwissen ohne Grundschulbezug (Abschlussliste mit Grund).
- [ ] **Baustein:** n Kurzaufgaben untereinander, jede mit Sternen (abschaltbar) und passender Antwortfläche. Felder: Themen (Mehrfachwahl, Standard: Thema des Blatts), Schwierigkeit (★ · ★★ · ★★★ · gemischt · aufsteigend), Anzahl, „selbst auswählen“ (Liste mit Haken), Würfel, Lösung, „Erstes als Beispiel ausfüllen“, eigene Aufgaben (Text + Lösung + Form). Alle Tool-Regeln (Schmalziehen, Lesehilfe, Übersetzung, Word).
- [ ] **Differenzierung:** Knopf „Drei Fassungen“ erzeugt dasselbe Blatt in ★, ★★, ★★★ (gleiche Themen, gleiche Anzahl) – nutzt die vorhandene Differenzierungs-Mechanik des Editors, falls vorhanden; sonst als drei Blätter in „Meine Blätter“.
- [ ] **Karten-Fassung:** Option „als Aufgabenkarten“ (4 oder 8 je Seite zum Ausschneiden, Lösung auf der Rückseite bzw. Lösungsblatt) – für Kartei, Stationen, Blitzrunde.
- [ ] Wo eine Kartei-Aufgabe genau einem vorhandenen Baustein entspricht (z. B. „Setze in die 1. Vergangenheit“), im Auswahl-Pop-up ein kleiner Verweis „mehr davon: Zeitformen“ – kein Doppelbau.
- [ ] Die **Rätselseiten** („Die Seite für dich“): nur Sprachrätsel, für die es einen Baustein gibt (Silbenrätsel, Buchstabensalat/Suchsel, Treppenrätsel als `kreuzwort`), als Karten in der Sammlung von *Sprache untersuchen*, Gruppe „Rätsel“. Basteln, Rezepte, Bewegungsspiele, Bilderrätsel mit Buchbildern: nicht übernehmen.

## 7. Die Übungen aus `ssf` als Blätter (wie BWGS)

- [ ] Jede Übungsseite = Zusammenstellung echter Bausteine (`AB.bwgsBlatt`-Mechanik verallgemeinern zu `AB.fertigBlatt`, Quelle als Feld). Sammlung `ab:deutsch/Rechtschreiben`: Chips = die fünf Strategien + „Diktate“; Klassen-Umschalter nur, wenn das Heft Klassen nennt (tut es nicht → keine Klassenangabe, nicht raten).
- [ ] Diktate (ssf 17, 33, 43, 59, 69) → `dosendiktat`/`abschreiben`/Würfeldiktat, mit der jeweiligen Strategie als Auftrag davor.
- [ ] Zuordnungstabelle Seite → Bausteine beim Sichten erstellen und hier unten anhängen (Spalten: S. · Aufgabe · Baustein/Modus · Thema · „entfällt, weil …“). Lösungen mit ssf 70–77 vergleichen.
- [ ] Nachschlage-Übungen (ssf 46–58) laufen über den ausgebauten Baustein `woerterbuch` (5.3) – bei gewähltem Duden-Wörterbuch mit echten Seitenzahlen.

## 8. Damit es übersichtlich bleibt

- Bausteinliste Deutsch: **+1 Zeile** (Grammatik-Runde). Sammlungen wachsen innen: *Sprache untersuchen* bekommt Gruppen „Regeln“, „Rätsel“ und mehr „Merkblätter“; *Rechtschreiben* bekommt die Strategie-Chips und „Üben und Kontrollieren“.
- [ ] Im Sammlungs-Pop-up dritte Ansicht **„Regeln und Übersichten“** neben „Blätter | Einzelne Aufgaben“, damit Karten und Blätter nicht durcheinanderstehen. Bei mehr als einer Quelle in einer Sammlung: kleiner Quellen-Filter rechts neben der Suche (Standard: alle) – die Ordnung bleibt Bereich → Unterthema.
- [ ] `vorschlaege.js`: je Deutsch-Thema höchstens 6 Vorschläge insgesamt; Reihenfolge Merkkasten-Blatt → Übungsblatt → Grammatik-Runde.
- [ ] Themenseite: im Abschnitt „Aufgaben“ ein Knopf „Arbeitsblatt mit Merkkasten“ (legt Baustein mit eingeschaltetem Kasten an).
- [ ] Keine Vorlagen unter „Neu“, keine zusätzlichen Untermenüs in der Liste.

## 9. Reihenfolge

1. **Grundlage:** E1–E4 klären · Literatur-Einträge · (A) pdf.js + Ausschneiden aus hinterlegtem Buch · `gwb_lesen.py` mit Stichprobe.
2. **Merkkasten** (5.1) mit den Regeln zu `nomen`, `verben`/`zeitformen`, `adjektive`, `satzglieder` – zusammen mit der Sachinfo dieser vier Themen (4.2). Screenshots an Moritz, bevor es weitergeht (Muster für alle weiteren).
3. Restliche Themen aus `gsg`, Übersichten (4.3, 5.2), Fachbegriffe-Werkzeug, zwei neue Themen.
4. **Wörterbuch-Daten in die Bausteine** (5.3) – erst Nachschlagen für eigene Inhalte, dann `woerterbuch`-Modi, Wortfelder, Verbformen, Merkwörter.
5. **Rechtschreiben** aus `ssf`: Themenseite, neue Modi (5.4), Blätter (7).
6. **Grammatik-Runde** aus `mmg` (6): Texterkennung, Kartei, Baustein, Karten-Fassung, Spielideen.
7. **Prüfen und Abschluss.**

## 10. Prüfen und Abschluss

- [ ] Jeder neue Modus: mit/ohne Lösung, schmal gezogen, dunkler Modus, Lesehilfe an, eine Fremdsprache an (`tools/fachbuch/baustein_pruefen.py`), Word-Export stichprobenartig; `tools/sprachen_pruefen.py` vor jedem Push.
- [ ] Liste, Baustein-Browser und Pop-ups fotografieren (Desktop, Tablet, Handy 390 px); Themenseiten mit ein- und ausgeklappter Seitenleiste.
- [ ] (A) Alles einmal **ohne** hinterlegtes Buch prüfen: nichts darf kaputt aussehen, Platzhalter dezent.
- [ ] Liste an Moritz: „ohne Beleg“-Stellen · Widersprüche zwischen den vier Büchern und zum Portal (z. B. Strategien, Trennung, Fachbegriffe) · nicht übernommene Aufgaben mit Grund · Erkennungsfehler aus `mmg` · Abgleich, ob jedes Kapitel aller vier Bücher irgendwo gelandet ist oder bewusst fehlt.
- [ ] README (Grundschule) und `FACHBUCH_VORGEHEN.md` ergänzen (Abschnitt „Verlagsbücher: Inhalte aus dem hinterlegten PDF“, falls Weg A).
