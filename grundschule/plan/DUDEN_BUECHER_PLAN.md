# Vier Duden-Bücher für Deutsch – Einbau in Portal und Arbeitsblatt-Editor

> **Für die Umsetzung (Sonnet):** Entscheidungen stehen in Abschnitt 2. Etappe für Etappe, Häkchen setzen, nach jeder Aufgabe committen und pushen (ohne Co-Author-/Claude-Zeilen). Vorher lesen: diese Datei ganz, `plan/ORDNUNG_BAUSTEINE.md` (verbindlich), `plan/FACHBUCH_VORGEHEN.md`, `plan/BWGS_PLAN.md` (Vorbild für „ein Blatt = Zusammenstellung echter Bausteine“ und die Sammlung „Arbeitsblätter“) und die Editor-Vorgaben im Kopf von `plan/BAUSTEINE_PLAN.md`. Nichts erfinden, bei Unklarheiten fragen.

Stand: 15.12.2026 – Plan freigegeben, Umsetzung offen.

## 1. Die Bücher und wofür jedes gut ist

Die vier Bücher sind sehr verschieden. Deshalb bekommt jedes **eine eigene Rolle** – keines wird „als Buch“ ins Portal gekippt, und keines wird ein eigener Eintrag in der Bausteinliste.

| Kürzel | Buch | Was drin ist | Rolle |
|---|---|---|---|
| `gsg` | Die Grundschulgrammatik (Holzwarth-Raether/Müller-Wolfangel, Duden 2013), 148 S., Textebene vorhanden | Nachschlage-Grammatik ab Kl. 2: Wortarten (S. 8–71), Wortbildung (72–83), Satzbildung (84–123), Zusammenfassungen als Schaubilder (124–135), lateinische Fachbegriffe (136–139). **Keine Aufgaben.** Viele Szenenbilder mit beschrifteten Dingen, Beispielgeschichten, gelbe Merkzettel | **Sachanalyse und Regeln:** belegte Sachinfo der Themen „Sprache untersuchen“, Merkkästen für Arbeitsblätter, Übersichten, Fachbegriffe-Werkzeug |
| `ssf` | So schreibe ich fehlerfrei in der Grundschule (Holzwarth-Raether/Neidthardt, Duden 2016, 3. Aufl.), 80 S. A4, Textebene vorhanden | Übungsheft zu **fünf** Strategien: Mitsprechen (6–17), Nachdenken (18–33), Merken (34–43), Nachschlagen (44–59), Kontrollieren (60–69); je Strategie Doppelseite mit Erklärung, rund 50 Übungen, 5 Diktate; Lösungen (70–77), Fachbegriffe (78), Kontrollkarte (79) | **Aufgaben und Methode:** Übungen als echte Bausteine, Strategie-Doppelseiten als Sachinfo, Übetechniken (Merkzettel, Lernplakat, Lernkartei, Merkheft, Eselsbrücken) als Methoden |
| `gwb` | Das Grundschulwörterbuch (Duden 2012, 6. Aufl.), 256 S., Textebene vorhanden | 11 500 Wörter mit Artikel, Mehrzahl, Trennstrichen, Verbform, Nebeneinträgen (Wortfamilie) (8–201); So schlägst du nach (5–7); Rechtschreibstrategien (202–205); Merkwörter (206–207); „Sag es besser“ – Wortfelder (208–215); schwierige Verbformen (216–222); Bildwörterbuch Englisch/Französisch (224–255, wird nicht übernommen) | **Datengrundlage:** macht „eigene Inhalte mit automatischer Lösung“ möglich; echte Nachschlage-Aufgaben; Wortfelder, Verbformen, Merkwörter als Daten |
| `mmg` | Mach mit! Eltern-Kind-Lerntraining Grammatik 3./4. Klasse (Clausen, Duden 2012), 112 S., **gescannt, ohne Textebene** | 25 Trainingsrunden mit je rund 8 kurzen, gemischten Aufgaben; jede mit Rubrik (Wortarten · Satzlehre · Wortfamilien/Wortfelder · Vokale/Konsonanten/Doppellaute), Schwierigkeit ★ bis ★★★ und Lösung; je Runde eine Rätsel-/Bastelseite; Elternleitfaden mit Spielideen (6–11) und Fachbegriffe-Tabelle (12–13) | **Kurzaufgaben:** rund 200 Aufgaben mit drei Schwierigkeitsstufen, einsortiert in die Sammlungen der Bereiche (Abschnitt 6); Spielideen für die Themenseiten |

Texterkennung für `mmg`: `tesseract -l deu` ist installiert; jede Aufgabe danach am Seitenbild gegenlesen (Kursivschrift und kleine Lösungszeilen sind fehleranfällig).

## 2. Entscheidungen (Moritz, 15.12.2026)

- **E1 – Originale ins Repo:** Bilder (als WebP), Originalseiten und wortgetreue Aufgabentexte kommen ins Repo, wie beim Basiswissen-Zusatzmaterial. Pushen ist erlaubt, auch wenn das Repo öffentlich ist. Kein Ausschneiden aus einem hinterlegten PDF im Browser, kein pdf.js dafür.
- **E2 – Strategien umschaltbar:** FRESCH (vier) und Duden (fünf) nebeneinander; Feld „System“ am Baustein `strategien` und an den Strategie-Zeichen, auf der Themenseite beide mit Zuordnungstabelle. Nichts wird ersetzt.
- **E3 – Bildwörterbuch Englisch/Französisch weglassen** (gwb 224–255).
- **E4 – Zwei neue Themen:** `kleine-wortarten` und `satzgefuege`.

## 3. Grundidee

1. **Portal = Wissen, Editor = Aufgaben.** Die Grammatik und die Strategie-Doppelseiten füllen die Sachinfo der Themenseiten (mit gebündelten „S.“-Angaben). Übungsheft und Kartei werden Bausteine. Das Wörterbuch arbeitet unsichtbar im Hintergrund.
2. **Die Bausteinliste bekommt keine neue Zeile.** Alles sind neue Modi vorhandener Bausteine, neue Karten in vorhandenen Sammlungen oder ein Schalter an vorhandenen Bausteinen.
3. **Regeln kommen zur Aufgabe, nicht in eine eigene Rubrik.** Jeder Deutsch-Baustein, zu dem es eine Regel gibt, bekommt den Schalter „Merkkasten“ – so wie die Mathe-Formate das Feld „Erklärung“ haben (`bausteine-erklaer.js`).
4. **Das Wörterbuch macht eigene Inhalte sicher.** Tippt Moritz eigene Wörter ein, schlägt der Baustein Artikel, Mehrzahl, Trennung und Verbformen nach; die Lösung kommt automatisch. Steht ein Wort nicht drin, wird es leicht rot markiert und Moritz trägt die Lösung selbst ein – nie raten.

## 4. Portal

### 4.1 Literatur
- [x] `gsg`, `ssf`, `gwb`, `mmg` in `daten/literatur.json` (fach `deutsch`) mit `"pdf"`: **Lesefassung** nach `literatur/duden/<id>.pdf` (E1; seit 02.01.2027 nur mit Code unter `buecher/` im privaten Repo), „S.“ öffnet die Stelle direkt. Lesefassung mit `tools/pdf_lesefassung.py` (150 dpi, JPEG 70; Text und Vektoren bleiben): getestet 15.12.2026 – mmg 70 → 11 MB, gsg 11 → 5,4 MB, gwb 17 → 7,9 MB, ssf 18 → 12 MB, Schrift im Vergleich gleich gut lesbar. **Vorher** alle Bilder, Cover und Seitenausschnitte aus dem **Original** holen, nie aus der Lesefassung. `versatz` je Buch am PDF prüfen (`gsg`: PDF-Seite = Buchseite + 3; `gwb`: + 2; `ssf` und `mmg` nachzählen).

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
- [x] Spielideen aus dem Elternleitfaden (`mmg` 6–11: Zungenbrecher, Wörter verändern, Geschichten erzählen u. a.) in „Spiele und Methoden“ der passenden Themen, mit Beleg. (bis auf „Ich sehe etwas, was du nicht siehst“, mmg 10)
- [x] Lehrplanpunkte aus `daten/lehrplaene.json` für die zwei neuen Themen eintragen; neue IDs in `tools/build.py` (REIHE).

### 4.3 Übersichten und Fachbegriffe
- [x] **Übersichten** (gsg 124–135: veränderliche/unveränderliche Wörter, Zeitformen, Satzglieder, Satzarten, Satzformen): je Thema ein Abschnitt „Auf einen Blick“ als echte, eigene Grafik im Portal-Stil (SVG, bearbeitbar als Baustein, s. 5.2) – nicht das Buchbild. Daneben klein „S.“ zum Original (Originalseite als Pop-up). **Stand 15.12.2026 (UE):** als Markdown-Tabellen „Auf einen Blick“ (wörtlich, [[gsg S.]]) in kleine-wortarten, verben, wortfamilien, satzglieder, satzarten, satzgefuege; Zeitformen stehen in gsg 124–135 nicht (stattdessen „Haus der Wörter“ = Wortbildung); „eigene Grafik als SVG“ nicht gebaut – Tabellen reichen.
- [~] **Fachbegriffe** als kleines Werkzeug im Burger-Menü (kein Kachel-Eintrag): Tabelle lateinisch ↔ deutsch ↔ Beispiel aus gsg 136–139, mmg 12–13, ssf 78, gwb 256; durchsuchbar, jeder Begriff verlinkt aufs Thema. Dieselben Daten speisen den Merkkasten (5.1) und einen Modus „Fachbegriffe zuordnen“ in `zuordnen`. Welcher Begriff im Unterricht gilt, hängt am Bundesland: Lehrplan-Begriff zuerst, die anderen klein dahinter. (Menü-Werkzeug fertig; ssf 78 und mmg 11–13 fehlen, kein Link zur Themenseite, keine Lehrplan-Reihenfolge – siehe DUDEN_ABSCHLUSS.md)

### 4.4 Bilder
Die Szenenbilder der Grammatik erklären etwas (Wartezimmer mit beschrifteten Nomen, Zeitstrahl, Rotkäppchen im Präteritum) – sie gehören an die Stelle der Sachinfo, die sie erklären, nicht in eine Galerie-Halde.
- [ ] Je Thema höchstens die Bilder, die eine Regel sichtbar machen; Kontaktbogen vorher sichten. Maskottchen, Deko und die farbigen Seitenhintergründe nicht.
- [ ] Als WebP nach `bilder/deutsch/duden/<buch>/` (sauber ausgeschnitten, ohne Rahmen/Text, sinnvoll benannt), in Galerie und Themen; Zeichnungen wo möglich als SVG (`tools/fachbuch/abbildung_svg.py`).
- [x] (15.12., MS) Die fünf Strategie-Kinder aus `ssf` nicht als Symbole übernehmen: eigene schlichte Strategie-Zeichen (wie `SSYM` in `bausteine-deutsch5.js`) für Mitsprechen, Nachdenken, Merken, Nachschlagen, Kontrollieren. *Umgesetzt:* `AB.strategieZeichen(i, x, y, r, farbig)` (Linien-Piktogramme in einer Farbfamilie, abschaltbar) und Modus „Die fünf Strategien (Duden)“ im Baustein `strategien` (Wortlaut ssf S. 4).

## 5. Arbeitsblatt-Editor: was sich an Vorhandenem ändert

> **Stand 15.12.2026 (Etappe 2 umgesetzt):** `js/blatt/regeln-deutsch.js` – 17 Regeln aus gsg (Nomen, Adjektive, Verben, Satzglieder, Wortarten), Schalter „Merkkasten“ an `nomen`, `steigern`, `konjugieren`, `zeitformen`, `satzglieder`, `wortarten`; Baustein „Regel“ (nur über Sammlung → Ansicht „Regeln“); Übersetzungen in `sprachen-neu-duden.js` (`sprachen_pruefen.py` prüft Regeltexte mit). **Wortarten-Farben (Moritz, 15.12.2026):** zentral `AB.WORTART_FARBEN` – Nomen blau, Artikel hellblau, Pronomen violett, Verb rot, Adverb orange, Adjektiv grün, Zahlwort hellgrün, Präposition braun, Konjunktion rosa (Recherche im Kommentar); Fachwörter in Titel und Text und markierte Wörter im Beispiel (`{N|Hund}`) farbig; Schalter „Wortarten farbig“ und Antippen eines Fachworts auf dem Blatt schaltet diese Wortart aus/ein (`waAus`). Für weitere Regeln: Beispiele mit Wortart-Marken schreiben, Übersetzung aller Titel- und Textsätze ergänzen. Sachinfo Nomen, Adjektive, Verben, Satzglieder aus gsg neu gefasst; Themenseiten schlagen Blätter mit Merkkasten vor.

### 5.1 Schalter „Merkkasten“ an den Deutsch-Bausteinen
- [x] (MK 15.12.2026: Feld `merk` aus · oben · daneben für nomen, steigern, konjugieren, zeitformen, wortarten, satzglieder, satzbau, satzzeichen, wortbausteine, rechtschreibung *Wortfamilie* über `AB.merkFeld`; daneben ab 140 mm Breite, sonst oben. Für `rede`, `strategien`, `woerterbuch`, `abc` und rechtschreibung *Verlängern/Ableiten* fehlt ein Buchtext in `AB.REGELN` – noch offen. MS 15.12.: ergänzt für `strategien` (Duden: ssf S. 18–19), `abschreiben` (ssf S. 34), `abc` (gwb S. 5–6), `woerterbuch` (ssf S. 46, 49, 52), `rechtschreibung` Verlängern/Ableiten (ssf S. 18–19, 23, 28); **ohne Buchtext bleiben `rede` und `satzzeichen` Komma** – gsg, ssf, gwb und mmg haben dafür keinen Merksatz.) Neues Feld „Merkkasten“ (aus · über der Aufgabe · daneben) bei: `nomen`, `steigern`, `konjugieren`, `zeitformen`, `wortarten`, `satzglieder`, `satzbau`, `satzzeichen`, `rede`, `wortbausteine`, `rechtschreibung`, `strategien`, `woerterbuch`, `abc`. Standard: aus.
- [ ] Inhalt richtet sich nach dem **gewählten Modus** (z. B. `nomen` *Vier Fälle* → Fälle mit Fragewörtern; `zeitformen` *Präteritum* → Merksatz mit Zeitstrahl). Ein Kasten = Regel in einem bis drei Sätzen + ein Beispiel mit farbiger Markierung. Text möglichst wortgetreu aus `gsg`/`ssf` (Merkzettel/Merksätze), Beleg in der Datei, nicht auf dem Blatt.
- [ ] Daten in `js/blatt/regeln-deutsch.js`: `AB.regel(id, { titel, text, beispiel, begriffe, quelle })`. Text und Beispiel sind auf dem Blatt direkt bearbeitbar wie jeder Text; Lesehilfe, Übersetzung (alle Sprachen in `sprachen-neu*.js`), dunkler Modus, Word-Export wie üblich.
- [ ] Fachbegriff im Kasten umschaltbar (lateinisch · deutsch · beides), Voreinstellung aus dem Bundesland des Blatts.
- [ ] Derselbe Kasten ist als eigenständiger Baustein nutzbar – **nicht** als neue Zeile, sondern als Karten mit Marke „Regel“ in den vorhandenen Sammlungen „Arbeitsblätter“ von *Sprache untersuchen* und *Rechtschreiben* (wie die „Wissen“-Karten bei den Textaufgaben; beginnen im Pop-up eine neue Zeile je Gruppe).

### 5.2 Übersichten als Bausteine
- [x] Die fünf Übersichten aus 4.3 als bearbeitbare Schaubild-Karten (Marke „Übersicht“) in der Sammlung von *Sprache untersuchen*, Gruppe „Merkblätter“ (dort liegen schon die BWGS-Merkblätter). Varianten: ausgefüllt (Plakat/Heft) · mit Lücken zum Selbst-Ausfüllen; Lösung automatisch. **Umgesetzt (UE, 15.12.2026):** `js/blatt/uebersichten-deutsch.js`, sieben Übersichten (Wörter, die sich (nicht) verändern · Wortbildung · Wortbausteine · Haus der Satzglieder · Satzglieder und ihre Fragen · Satzarten · Satzformen) je ausgefüllt und mit Lücken, Baustein „tabelle“ (Lücken = [x]); Gruppe „Übersichten“ in der Ansicht „Regeln und Übersichten“.

### 5.3 Wörterbuch als Datengrundlage (`gwb`)
- [x] `tools/duden/gwb_lesen.py`: Wörterverzeichnis (S. 8–201) aus der Textebene lesen → je Eintrag `{ wort, artikel, mehrzahl, trennung, verbform, haupt (bei Nebeneinträgen), seite, spalte }`. Zweispaltiges Layout und Kopfzeilen (Leitwörter) beachten; Stichprobe von 200 Einträgen am Seitenbild prüfen, Fehlerquote notieren. (Stichprobe/Fehlerquote nicht dokumentiert)
- [x] Index als `js/blatt/woerter/gwb.js` (nachgeladen, nicht im Startpaket).
- [x] **Nachschlagen in den Bausteinen** (`AB.wb(wort)`) – **umgesetzt (WB, 15.12.2026):** `AB.wb(wort, {nomen})` in `bausteine-woerterbuch.js` liefert Artikel, Mehrzahl, Trennung, Seite, Haupteintrag (nur im Editor, wo `woerter/gwb.js` geladen ist; sonst `null`); dazu `AB.wb.zerlegen(wort)` (kürzeste Zerlegung in Wörterbuch-Einträge, gegen die 16 Lösungen von ssf S. 56 geprüft: alle Seiten stimmen) und `AB.wb.nachbarn`. Genutzt in `nomen` (eigene Nomen: Artikel und Mehrzahl, auch bei Zusammensetzungen der Artikel des letzten Worts) und in `woerterbuch` (eigene Wörter: Seitenzahlen, Teile, Haupteintrag). Bei `silben`/Lesehilfe bewusst **nicht** eingehängt (siehe Silbentrennung unten und im Abschluss-Abgleich Abschnitt 6); `konjugieren`/`zeitformen`, `rechtschreibung`, `wortbausteine`, `abc` haben schon eigene Daten bzw. keinen Mehrwert. Ursprünglicher Plan: `nomen` (Artikel, Mehrzahl), `silben`/Lesehilfe (Trennung – als Gegenprobe zu `silben.js`; Abweichungen in eine Liste, nicht stillschweigend überschreiben: das Buch trennt nach Sprechsilben), `konjugieren`/`zeitformen` (Verbformen), `rechtschreibung` *Wortfamilie* und `wortbausteine` (Nebeneinträge), `abc`. Unbekanntes Wort → leicht rot, Lösung selbst eintragen.
- [x] **`woerterbuch` (vorhanden) ausbauen** – **umgesetzt (WB, 15.12.2026):** vier neue Modi mit Duden-Daten: *steht nach … und vor …* (gwb S. 5), *Unter welchem Haupteintrag?* (ssf S. 44/50), *Wort zerlegen* (ssf S. 56, gwb S. 5), *Schwieriger Anfang* (V/W, V/F, C/K, Ph/F, Qu/Kw; gwb S. 7, ssf S. 45); Feld „Wörterbuch: Duden (mit Seitenzahlen) / ohne Seitenzahlen“ (Aufgabentext passt sich an); eigene Wörter (Schalter „Eigene Einträge schreiben“) für abc, nachbarn, haupt, zerlegen, anfang mit Seiten aus dem Duden. *Leitwörter* (Kopfzeile der Wörterbuchseite) bewusst nicht gebaut: kein Buchwortlaut für die Aufgabe; der alte Modus „Steht das Wort auf der Seite?“ deckt es ab. *Option „Wörterbuchseite zeigen“* (Originalausschnitt) nicht gebaut (Buch nicht ins Repo). Ursprünglicher Plan: – Modi aus gwb 5–7 und ssf 46–58: *Zwischen welchen Wörtern?* (Nachbarn), *Leitwörter der Seite*, *Unter welchem Wort suchst du?* (Nebeneintrag, veränderte Form, Mehrzahl → Einzahl, gesteigertes Adjektiv → Grundstufe), *Zusammengesetztes Wort zerlegen*, *Schwieriger Anfang* (V/F/W, C/K, Ph/F, Qu). Feld „Wörterbuch“: Duden Grundschulwörterbuch (echte Seitenzahlen) · ohne Seitenzahlen (für jedes Klassenwörterbuch). Option „Wörterbuchseite zeigen“: Originalausschnitt der Spalte als Bild. (Modi abc/reihe/grundform da; Leitwörter, Zerlegen, Schwieriger Anfang, Feld „Wörterbuch: Duden“ fehlen)
- [x] **Wortfelder** (gwb 208–215, rund 60 Stichwörter): Daten für `wortfeld` (bisher `WORTFELDER` mit wenigen Wörtern) und `umschreiben` *treffende Wörter*; neu am Baustein `schreibplan`/`linien`: Option „Wortspeicher: Wortfeld …“ als Schreibhilfe. Wörter, die nicht in die Grundschule passen (umgangssprachlich markierte), abwählbar; Standard-Auswahl je Wortfeld kuratieren statt alle 20 Wörter. (wortfeld mit 69 Feldern fertig; **WB, 15.12.2026:** Feld „Wortspeicher: Wortfeld“ in `schreibplan` (W-Fragen, Brief, Elfchen) und `umschreiben`, Wörter = leichte Standardauswahl des Wortfelds)
- [x] **Schwierige Verbformen** (gwb 216–222): Tabelle Grundform · Gegenwart · 1. · 2. Vergangenheit als Daten für `zeitformen`/`konjugieren` (Auswahl „unregelmäßige Verben“, eigene Auswahl per Ankreuzen) und als Karte „Verbformen-Tabelle“ (Marke „Übersicht“, Zeilenzahl wählbar, Lücken möglich). (**WB, 15.12.2026:** `verbformen-daten.js` = die Liste wörtlich (136 Verben, auch „oder:“-Varianten); acht Karten „Schwierige Verbformen: befehlen – empfinden …“ zu je 17 Verben in der Sammlung Sprache untersuchen → Regeln und Übersichten → Übersichten, je ausgefüllt und mit Lücken (1. und 2. Vergangenheit); Auswahl nach Anzahl in Buchreihenfolge)
- [x] **Merkwörter** (gwb 206–207; ssf 34–43): Wortliste „Merkwörter“ für `rechtschreibung`, `abschreiben`, `dosendiktat`, `umrisse`, `woerterschlange`, `sortieren`. (Wortgruppen „gar nicht“, „wie viel“ fehlen)

### 5.4 Neue Modi für Rechtschreib-Bausteine (aus `ssf`, nur was fehlt)
Vor jedem Punkt prüfen, ob der Baustein es schon kann – dann nur Daten ergänzen.
- [x] (15.12., RS) `rechtschreibung` *Verlängern mit Beweis*: Wort → „kommt von“ → verlängerte Form mit Silbenbögen → Kästchen für den Buchstaben (ssf 24); Unterarten Nomen (Mehrzahl), Verb (Grundform), Adjektiv (Vergleichsstufe).
- [x] (15.12., RS) `rechtschreibung` *Ableiten mit Beweis* (ä/e, äu/eu; ssf 28–29) im selben Aufbau.
- [x] (15.12., RS) `sortieren` *Nomen-Beweise* (Verbinden gab es schon: Blatt ssf S. 20 mit `zuordnen`; neu: Tabelle als Modus „Nomen-Beweise“): Nomen den Beweisen zuordnen (anfassen · sehen/zählen · fühlen · vorstellen; ssf 20) – als Verbinden und als Tabelle.
- [x] (15.12., RS) `silben` *Mitsprechen* = Darstellung „Lange Wörter gliedern“ (S. 12); „Bögen selbst zeichnen“ und Silbenrätsel (S. 14) gab es schon; „Welcher Buchstabe fehlt?“ bewusst weggelassen (kein Buchaufgabentyp in S. 8–14, `fehlertext`/`buchstabensalat` decken S. 10/11 ab): lange Wörter gliedern, Silbenbögen selbst zeichnen, „Welcher Buchstabe fehlt?“ (ssf 8–14).
- [x] (15.12., RS) `sortieren` *Lernplakat* (Dehnungs-h S. 39, Wortfamilie „Zahl“ S. 38, Merkwörter-Auswahl): Merkwörter nach Merkstelle ordnen (ssf 38–39), als Spalten – die Schlangenform des Buchs nicht nachbauen.
- [ ] `fehlertext` *Kontrollieren*: Feld „Kontrollschritte“ (Wort für Wort · rückwärts · mit Kontrollkarte) und Verbesserungszeile nach dem Muster des Hefts (ssf 62–68); Fehlerwörter mit Strategie-Zeichen zum Ankreuzen.
- [ ] `strategien`: System-Feld (E2), Strategie-Zeichen an anderen Rechtschreib-Bausteinen einblendbar (Schalter „Strategie-Zeichen zeigen“).
- [~] **Kontrollkarte** (ssf 79) und **Lernkartei-/Merkzettel-Vorlagen** (ssf 36–41): als Karten in der Sammlung von *Rechtschreiben*, Gruppe „Üben und Kontrollieren“ – eigene Gestaltung zum Ausschneiden, Text bearbeitbar. (Kontrollkarte als Blatt ssf 79 fertig; MS 15.12.: Merkzettel ssf 37 und Lernkartei ssf 40 als Blätter im Chip „Merken“ (leere Zettel/Karteikarten zum Ausschneiden über `reflexion`, Feld „Leere Karten“); ssf 36 (Bildumrisse) und 38 (Lernplakat „Zahl“) bewusst nicht)

## 6. Kurzaufgaben aus `mmg` – ohne neue Zeile in der Bausteinliste

**Stand 15.12.2026:** Alle 200 Aufgaben (25 Runden × 8, nicht 24) per Texterkennung erfasst, Sterne aus dem Seitenbild gezählt, Kursivschrift (Material) und Farben (blau = Lösung, orange = in der Lösung hervorgehoben) automatisch erkannt, Fehler der Erkennung von Hand verbessert (ß, Anführungszeichen, Lücken). Daten `js/blatt/kartei/grammatik.js`, Baustein `kurzaufgaben` (nurSammlung). In den Sammlungen Sprache untersuchen und Rechtschreiben: Ansicht „Kurzaufgaben“, Chips nach Thema, Sterne-Filter; mehrere gewählte Aufgaben kommen als **eine** Übung (a, b, c …). Lückenaufgaben zeigen in der Lösung das Wort in der Lücke, sonst Schreibzeilen passend zur Länge der Buchlösung.
Erledigt (15.12.): Mischen (Pop-up, Würfel und Anzahl auf dem Blatt), Fassungen leicht/mittel/knifflig (gleiches Thema, andere Sterne), Aufgabe tauschen, eigene Aufgabe, Karten zum Ausschneiden, Sprachrätsel S. 21, 37, 83, 89, 101 als Blätter (`js/blatt/mmg/raetsel.js`), Spielideen S. 9–11 wörtlich auf den Themenseiten.

Aus `mmg`: rund 200 kurze Aufgaben mit Schwierigkeit ★ bis ★★★ – gut für tägliche Übung, Wochenplan, Einstieg, Differenzierung. Sie bekommen **keinen eigenen Eintrag** in der Liste (Entscheidung 15.12.2026; sonst wäre es ein Eintrag nach Quelle, gegen `ORDNUNG_BAUSTEINE.md`). Sie stehen dort, wo man sie sucht:

```
Deutsch
 Sprache untersuchen
   ▸ Arbeitsblätter        ← Sammlung (gibt es schon)
       Chips:  Nomen · Verben · Adjektive · Pronomen · Satzglieder · Satzarten · …
       Ansicht: Blätter | Einzelne Aufgaben | Regeln und Übersichten
       Filter:  ★ ★★ ★★★   Klasse 1/2 · 3 · 4
 Rechtschreiben
   ▸ Arbeitsblätter        ← Kurzaufgaben „Vokale/Konsonanten/Doppellaute“ hier
```

- [x] **Einsortieren:** Jede Aufgabe kommt nach ihrem Inhalt in die Sammlung ihres Bereichs (Rubrik „Wortarten“/„Satzlehre“ → *Sprache untersuchen*, „Vokale/Konsonanten/Doppellaute“ → *Rechtschreiben*, „Wortfamilien/Wortfelder“ → je nach Aufgabe) und dort unter den Chip ihres Themas. Klasse 3/4 (wie im Buch).
- [x] **Im Pop-up, Ansicht „Einzelne Aufgaben“:** Karte je Aufgabe mit Sternen, Marke „Kurz“; Sterne-Filter (★ · ★★ · ★★★) neben dem Klassen-Umschalter.
- [x] **Mehrere zusammen einfügen:** Mehrfachauswahl → Knopf „Als eine Übung einfügen“ setzt die gewählten Aufgaben als **einen** Baustein „Kurzaufgaben“ untereinander aufs Blatt (eine Aufgabenstellung, durchnummeriert, Sterne abschaltbar, passende Antwortfläche je Aufgabe). Ohne diesen Knopf kommt jede als eigener Baustein.
- [x] **Zufall ohne Suchen:** Knopf „Mischen“ im Pop-up: Anzahl, Sterne, Chips wählen → fertiger Kurzaufgaben-Baustein. Auf dem Blatt danach Würfel (neu mischen mit denselben Einstellungen), Anzahl ändern, einzelne Aufgabe tauschen, eigene Aufgabe (Text + Lösung + Antwortform) dazuschreiben.
- [x] **Differenzierung:** am Kurzaufgaben-Baustein „Drei Fassungen“ – dasselbe Blatt in ★, ★★, ★★★ (nutzt die Differenzierungs-Mechanik des Editors, falls vorhanden; sonst drei Blätter in „Meine Blätter“).
- [x] **Karten-Fassung:** Option „als Aufgabenkarten“ (4 oder 8 je Seite zum Ausschneiden, Lösungsblatt) – für Kartei, Stationen, Blitzrunde.
- [x] Der Baustein-Typ „Kurzaufgaben“ selbst steht **nicht** in der Liste; man erreicht ihn nur über die Sammlungen (und Suche/Browser, die dieselben Einträge zeigen).
- [x] **Daten** `js/blatt/kartei/grammatik.js`: `{ id, runde, rubrik, bereich, thema, sterne, text, loesung, form }`, Text wortgetreu, Lösung aus dem Buch gegengeprüft. Nicht übernommen: Aufgaben, die nur im Gespräch funktionieren (Abschlussliste mit Grund).
- [ ] Wo eine Aufgabe genau einem vorhandenen Format entspricht (z. B. „Setze in die 1. Vergangenheit“), ist sie zusätzlich als dieses Format einfügbar (Verweis auf der Karte) – kein Doppelbau.
- [x] **Rätselseiten** („Die Seite für dich“): nur Sprachrätsel, für die es einen Baustein gibt (Silbenrätsel, Buchstabensalat/Suchsel, Treppenrätsel als `kreuzwort`), als Karten unter Chip „Rätsel“. Basteln, Rezepte, Bewegungsspiele: nicht übernehmen.

## 7. Die Übungen aus `ssf` als Blätter (wie BWGS)

- [ ] Jede Übungsseite = Zusammenstellung echter Bausteine (`AB.bwgsBlatt`-Mechanik verallgemeinern zu `AB.fertigBlatt`, Quelle als Feld). Sammlung `ab:deutsch/Rechtschreiben`: Chips = die fünf Strategien + „Diktate“; Klassen-Umschalter nur, wenn das Heft Klassen nennt (tut es nicht → keine Klassenangabe, nicht raten).
- [ ] Diktate (ssf 17, 33, 43, 59, 69) → `dosendiktat`/`abschreiben`/Würfeldiktat, mit der jeweiligen Strategie als Auftrag davor.
- [ ] Zuordnungstabelle Seite → Bausteine beim Sichten erstellen und hier unten anhängen (Spalten: S. · Aufgabe · Baustein/Modus · Thema · „entfällt, weil …“). Lösungen mit ssf 70–77 vergleichen.
- [ ] Nachschlage-Übungen (ssf 46–58) laufen über den ausgebauten Baustein `woerterbuch` (5.3) – bei gewähltem Duden-Wörterbuch mit echten Seitenzahlen.

## 7a. Alles als Baustein nutzbar (Moritz, 15.12.2026: „wichtig, dass ich alles gut als Bausteine nutzen kann“)

Maßstab: Was in den Büchern steht und auf einem Arbeitsblatt Sinn ergibt, muss im Editor als echter Baustein ankommen – mit allen Tool-Regeln (direkt bearbeitbar, eigene Inhalte, Lösung automatisch, „Erstes als Beispiel ausfüllen“, Lesehilfe, Übersetzung, Word/PDF, dunkler Modus, Schmalziehen). Nichts nur als Bild oder nur im Portal, wenn es auch eine Aufgabe sein kann.

- [x] **Sprachmaterial der Grammatik als Inhalte:** Die Beispielsätze und -wörter aus `gsg` (je Kapitel) werden auswählbare Inhaltssätze in den vorhandenen Bausteinen – Satzglieder bestimmen/umstellen, Zeitformen umsetzen, Wortarten markieren, Fälle, Steigerung, Pronomen ersetzen, Satzarten, Haupt-/Nebensatz verbinden. Auswahl im Baustein: „Sätze: Zufall · Duden Grammatik: <Kapitel> · eigene“. Lösung kommt aus dem Baustein, mit dem Buch gegengeprüft. *Umgesetzt (IS):* Datei `js/blatt/woerter/gsg-saetze.js`; Feld „Sätze“ bzw. „Text“ mit „Duden Grammatik: <Kapitel>“ in Satzglieder, Wortarten, Zeitformen (Sätze umformen), Nomen, Adjektive steigern, Verben konjugieren, Sätze ordnen, Satzarten und Satzzeichen; Herkunftszeile mit Seiten, respektiert `quelleAus("gsg")`. Ohne Baustein dafür: Pronomen ersetzen, Fälle, Haupt-/Nebensatz verbinden (kein passender Baustein), Kommas bei Aufzählungen (nur 2 Buchsätze).
- [x] **Szenenbilder als Bildaufgaben:** Bilder mit beschrifteten Dingen (z. B. Wartezimmer mit Nomen, gsg 10) als Bildsätze für „Bild und Wort“/Beschriften (Wörter mit Artikel aus dem Buch) und als Schreibanlass (`bild` + `linien`); Bildergeschichten-Bilder für `bildergeschichte`. *Erledigt (GL): Wartezimmer (S. 10) und Löwen im Zirkus (S. 62) als Blätter in Sprache untersuchen (Chips „Nomen“, „Präpositionen und Bindewörter“) – Baustein „Bild beschriften“ mit eigenem Bild, Wörter wörtlich aus dem Buch, Ziele im Bild; Bilder aus dem eingebetteten Original ohne die gedruckten Wörter (Text liegt im PDF als eigene Schicht), je ein Blatt „Schreibanlass“ (Bild + Linien, ohne erfundene Aufgabenstellung). Nicht übernommen: Bilder, in denen Wörter Teil der Zeichnung sind (Fälle-Affen, Präteritum, Wortbildung, Zeitstufen, Adverbien-Schuhe, Adjektive). Bildergeschichten-Bilder für `bildergeschichte` stehen noch aus.*
- [ ] **Originalseiten nur zum Nachlesen (Moritz, 15.12.2026):** keine Seitenbilder als WebP und keine „Ganze Seiten“-Ansicht – zum Drucken gibt es die Bausteine. Jede Karte im Pop-up hat klein „S.“, das die Stelle in der Lesefassung öffnet. Spart rund 60 MB.
- [ ] **Jede Kartei-Aufgabe aus `mmg` einzeln:** in der Sammlung ihres Bereichs frei auswählbar und – wo sie genau einem vorhandenen Format entspricht – zusätzlich als dieses Format einfügbar (gleiche Daten, kein Doppelbau).
- [ ] **Wörterbuch-Daten überall, wo Wörter gebraucht werden:** Nachschlagen für eigene Wörter (5.3) in allen Deutsch-Bausteinen mit Wortlisten, nicht nur in den genannten.
- [x] **Abschluss-Abgleich Baustein für Baustein:** Tabelle je Buch mit jedem Kapitel bzw. jeder Übung → welcher Baustein/Modus/Inhaltssatz, oder „nur Portal, weil …“ bzw. „entfällt, weil …“. Diese Liste bekommt Moritz zur Prüfung; was dort ohne guten Grund „nur Portal“ ist, wird nachgebaut. → `DUDEN_ABSCHLUSS.md`
- [ ] Dabei gilt weiter: keine schwachen Aufgaben erzwingen, die Bausteinliste wächst nicht; alles steckt in Modi, Inhaltssätzen und den Sammlungen der Bereiche.

## 8. Damit es übersichtlich bleibt

- Bausteinliste Deutsch: **unverändert lang**. Sammlungen wachsen innen: *Sprache untersuchen* bekommt Gruppen „Regeln“, „Rätsel“ und mehr „Merkblätter“; *Rechtschreiben* bekommt die Strategie-Chips und „Üben und Kontrollieren“.
- [~] Im Sammlungs-Pop-up dritte Ansicht **„Regeln und Übersichten“** neben „Blätter | Einzelne Aufgaben“, damit Karten und Blätter nicht durcheinanderstehen. (Ansicht umbenannt und um Gruppe „Übersichten“ ergänzt, UE 15.12.2026; Quellen-Filter offen.) Bei mehr als einer Quelle in einer Sammlung: kleiner Quellen-Filter rechts neben der Suche (Standard: alle) – die Ordnung bleibt Bereich → Unterthema.
- [ ] `vorschlaege.js`: je Deutsch-Thema höchstens 6 Vorschläge insgesamt; Reihenfolge Merkkasten-Blatt → Übungsblatt → Kurzaufgaben.
- [ ] Themenseite: im Abschnitt „Aufgaben“ ein Knopf „Arbeitsblatt mit Merkkasten“ (legt Baustein mit eingeschaltetem Kasten an).
- [ ] Keine Vorlagen unter „Neu“, keine zusätzlichen Untermenüs in der Liste.

## 8a. Bücher im Baustein-Verzeichnis (Moritz, 15.12.2026)

Wunsch: Im großen Baustein-Verzeichnis (dort, wo man alle Bausteine auf einer Seite sieht und aus-/einblendet) auch die **ganzen Bücher** sehen, aus denen Aufgaben im Editor stecken – anklicken für eine kurze Zusammenfassung und das Inhaltsverzeichnis, und das ganze Buch ein- und ausblenden. Gilt für **alle** Quellen mit Aufgaben im Editor, nicht nur die vier Duden-Bücher – deshalb als eigene Etappe **vor** dem Einbau der Duden-Inhalte, damit alles Neue gleich mit Quelle angelegt wird.

```
Baustein-Verzeichnis                     [ Bausteine | Bücher ]   🔍
 Deutsch
  ┌────────┐ Die Grundschulgrammatik      Duden 2013   👁
  │ Cover  │ Sprache untersuchen · 140 Aufgaben/Karten
  └────────┘
  ┌────────┐ So schreibe ich fehlerfrei   Duden 2016   👁
  …
 Mathematik · Sachunterricht · Schulgarten …
```
Klick auf eine Karte → Detailansicht (rechts bzw. als Pop-up):
```
 [Cover]  So schreibe ich fehlerfrei in der Grundschule   S. ↗   👁
          Kurz: fünf Strategien … (2–3 Sätze aus dem Vorwort des Buchs)
 Inhalt
  Mitsprechen ........ 12 Aufgaben  → Rechtschreiben › Arbeitsblätter › Mitsprechen
  Nachdenken ......... 15 Aufgaben  → …
  Merken / Nachschlagen / Kontrollieren / Diktate
```

- [x] **Umschalter „Bausteine | Bücher“** (umgesetzt 15.12.2026: Bücher als ein Raster mit Fach-Angabe statt Gruppen je Fach; Cover als gestaltete Buchkarte in der Farbe des Werks – Originalcover zeigen oft Fotos von Kindern) oben im Verzeichnis (neben Suche und „Sichtbar · Ausgeblendet · Gelöscht“; die Zähler gelten dann für Bücher). Bücher nach Fach gruppiert wie die Bausteine; Karte mit Titelbild (Cover als WebP aus dem PDF, ohne Personenfotos – sonst schlichte Farbkarte mit Titel), Kurztitel, Verlag/Jahr, Bereich(e) und Anzahl der Aufgaben/Karten/Blätter, Auge zum Aus-/Einblenden.
- [x] **Detailansicht:** Titelbild, voller Titel, Autoren, „S.“ öffnet das PDF; Kurzbeschreibung 2–3 Sätze (aus Klappentext/Vorwort, nichts erfinden); **Inhaltsverzeichnis** nach den Kapiteln des Buchs, je Kapitel Anzahl und Ort im Editor (Fach › Bereich › Sammlung › Chip). Klick auf ein Kapitel öffnet das Sammlungs-Pop-up gefiltert auf dieses Kapitel. Kapitel, aus denen bewusst nichts übernommen wurde, grau mit kurzem Grund („nur Portal: Sachinfo Nomen“, „entfällt: Bastelanleitung“). So ist die Detailansicht zugleich die Abgleich-Tabelle aus 7a.
- [x] **Ganzes Buch ausblenden:** alle Einträge mit dieser Quelle verschwinden aus Sammlungen, Baustein-Browser, Suche, Favoriten/Zuletzt, „+“ auf dem Blatt und Themen-Vorschlägen; Inhaltssätze aus dem Buch verschwinden aus den Auswahlen der Bausteine; eine Sammlung ohne sichtbare Einträge verschwindet aus der Liste. Bereits benutzte Blätter bleiben unverändert. Hintergrund-Daten (Wörterbuch-Nachschlagen für eigene Wörter) laufen weiter – das ist keine Aufgabe, die man sieht. Merkkästen aus einem ausgeblendeten Buch fallen auf die Regel aus einem anderen Buch zurück, gibt es keine, verschwindet der Schalter.
- [x] Zusätzlich im Sammlungs-Pop-up per Rechtsklick auf eine Karte: „Ganzes Buch ausblenden“ (mit Buchtitel), wie „Ausblenden“ bei Bausteinen. Wieder einblenden nur im Verzeichnis (wie bisher bei Bausteinen).
- [x] **Technik:** jeder Eintrag in Sammlungen, Inhaltssätzen, Bildsätzen und Karten trägt `quelle: <literatur-id>`; `bbZ` bekommt `buecherAus: []`; zentrale Prüfung `AB.quelleAus(id)` in `bibDaten()`/`sammlRec()`/den Inhaltssatz-Auswahlen. Buch-Metadaten (`kurz`, `cover`, `inhalt: [{ kap, seiten, ort, grund }]`) in `daten/literatur.json`; Anzahlen werden gezählt, nicht eingetragen.
- [x] **Vorhandene Quellen nachrüsten:** Duden „Basiswissen Grundschule Deutsch“ (Zusatzmaterial), Duden „Textaufgaben 4. Klasse“, Schulgarten-Materialband, BZfE-Hefte, BMLEH-Broschüren und alle weiteren, die Bausteine liefern – Einträge in `literatur.json` ergänzen, wo sie fehlen (Werke ohne PDF im Repo ohne „S.“-Link). Reihen mit vielen kleinen Heften (BZfE, BMLEH) als **ein** Eintrag je Reihe mit den Heften als Inhaltsverzeichnis; einzeln ausblendbar bleibt dann die ganze Reihe und – im Detail – jedes Heft.
- [x] Prüfen: Buch aus- und wieder einblenden, danach Liste, Browser, Suche, Pop-ups und Themen-Vorschläge kontrollieren; Screenshots Desktop, Tablet, Handy 390 px.

Umsetzung: `js/blatt/quellen.js` (Quellen, Zuordnung, Inhalt), `buecherIn`/`buchDetail`/`buchMenue` in `js/blatt/editor.js`, Filter in `sammlungen.js`, `vorschlaege.js`, `bausteine-bild.js`, `bausteine-spiele.js`, `bausteine-steckbrief.js`. Neue Quellen: `AB.quelle({ id, fach, farbe, cover, kurz, titel, autoren, verlag, jahr, pdf, text, typen, bildsaetze, material, steckbriefe, blaetter, inhalt })`; fertige Blätter bekommen `q: <id>`.

## 8b. Wortlaut der Bücher (verbindlich, 15.12.)
- Merksätze, Titel, Beispiele, Fachbegriffe und Aufgabenstellungen **wörtlich** aus dem Buch – nur ganze Sätze auswählen, nie umformulieren, nichts „verbessern“.
- Technische Gründe sind kein Grund für Textänderungen (Beispiel: Satztrennung bei „3. Fall“ → Werkzeug angepasst, nicht der Text).
- Gibt es im Buch keine passende Formulierung: Vorschlag an Moritz, nicht einfach einbauen; eigene Formulierungen sichtbar als solche kennzeichnen.
- Wörterbuch-Aufgaben: Aufgabenstellungen aus ssf S. 48, 49, 52 (Ich-Form wie im Buch).

## 9. Reihenfolge

0. **Bücher im Baustein-Verzeichnis** (8a) inkl. Nachrüsten der vorhandenen Quellen – damit alles Weitere gleich mit `quelle` angelegt wird.
1. **Grundlage:** Literatur-Einträge (mit `pdf` aus dem Repo, s. 4.1) · Bilder sichten und ausschneiden · `gwb_lesen.py` mit Stichprobe.
2. **Merkkasten** (5.1) mit den Regeln zu `nomen`, `verben`/`zeitformen`, `adjektive`, `satzglieder` – zusammen mit der Sachinfo dieser vier Themen (4.2). Screenshots an Moritz, bevor es weitergeht (Muster für alle weiteren).
3. Restliche Themen aus `gsg`, Übersichten (4.3, 5.2), Fachbegriffe-Werkzeug, zwei neue Themen.
   - [x] Erledigt (15.12.): Sachinfo Pronomen, Wortfamilien, Satzarten; neue Themen Kleine Wortarten und Satzgefüge; 29 Merkkästen (alle übersetzt); 12 Illustrationen und 6 Übersichts-Doppelseiten („Haus der …“) als Bilder in den Themen; Fachbegriffe (gsg 136–139 + gwb 256) im Menü und als Baustein (Merkblatt, zwei Übungen) in „Sprache untersuchen → Regeln → Fachbegriffe“. Die Übersichten bleiben Bilder (Doppelseiten), nicht nachgebaute Karten – sie sind Lese-Poster, ihr Inhalt steckt bereits in den Merkkästen.
4. **Wörterbuch-Daten in die Bausteine** (5.3) – erst Nachschlagen für eigene Inhalte, dann `woerterbuch`-Modi, Wortfelder, Verbformen, Merkwörter.
5. **Rechtschreiben** aus `ssf`: Themenseite, neue Modi (5.4), Blätter (7).
   - [x] Teil 1 (15.12.): 27 Übungsseiten als fertige Blätter in Rechtschreiben → Arbeitsblätter (`js/blatt/ssf/blaetter.js`, Chips Mitsprechen · Nachdenken · Merken · Nachschlagen · Kontrollieren · Diktate), Aufgabenstellungen wörtlich, Lösungen aus S. 70–77; Kontrollkarte S. 79; Baustein „Rechtschreibstrategien“ mit Schalter FRESCH/Duden (vier Strategien und Farben aus S. 33); „Verbinden“ kann mehrere Ziele je Begriff.
   - [x] S. 26 (Im Text markieren, rot/blau), S. 30 (Wortbausteine grün/blau markieren), S. 31 (neue Markier-Art „Abtrennen“, Strich in der Lösung); Merktechniken S. 34–35, 42 und die fünf Strategien (S. 4) wörtlich auf der Themenseite „Rechtschreibstrategien“ (15.12.)
6. **Kurzaufgaben** aus `mmg` (6): Texterkennung, Daten, Einsortieren, „Als eine Übung einfügen“, Mischen, Karten-Fassung, Spielideen.
7. **Prüfen und Abschluss.**

## 10. Prüfen und Abschluss

- [x] (Prüfrunde PR, 15.12.: ssf-/mmg-Blätter, Kurzaufgaben, Rechtschreib-Modi, Merkkasten-Feld in allen Varianten; Fehler: ssf28/ssf62/ssf43 liefen über die Seite, Lesehilfe bei Buchstabenrätseln; schmal gezogene lange Blöcke bleiben unteilbar) Jeder neue Modus: mit/ohne Lösung, schmal gezogen, dunkler Modus, Lesehilfe an, eine Fremdsprache an (`tools/fachbuch/baustein_pruefen.py`), Word-Export stichprobenartig; `tools/sprachen_pruefen.py` vor jedem Push.
- [x] (Prüfrunde PR: Pop-ups Sprache untersuchen/Rechtschreiben, acht Themenseiten – ohne Befund) Liste, Baustein-Browser und Pop-ups fotografieren (Desktop, Tablet, Handy 390 px); Themenseiten mit ein- und ausgeklappter Seitenleiste.
- [~] Liste an Moritz: „ohne Beleg“-Stellen · Widersprüche zwischen den vier Büchern und zum Portal (z. B. Strategien, Trennung, Fachbegriffe) · nicht übernommene Aufgaben mit Grund · Erkennungsfehler aus `mmg` · Abgleich, ob jedes Kapitel aller vier Bücher irgendwo gelandet ist oder bewusst fehlt. → `DUDEN_ABSCHLUSS.md` Abschnitte 5–7 (offen: Erkennungsfehler aus mmg, Liste der nicht übernommenen Aufgaben mit Grund steht in den Tabellen)
- [ ] README (Grundschule) und `FACHBUCH_VORGEHEN.md` ergänzen.
