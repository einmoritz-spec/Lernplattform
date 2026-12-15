# Duden „Basiswissen Grundschule Deutsch“ – Aufgaben als echte Bausteine

> **Für die Umsetzung (Sonnet):** Aufgabe für Aufgabe abarbeiten, Häkchen `- [ ]` → `- [x]` setzen, nach jeder Aufgabe committen und pushen (ohne Co-Author-/Claude-Zeilen). Vorher lesen: diese Datei ganz, `plan/ORDNUNG_BAUSTEINE.md` (wo Material in der Bausteinliste steht – gilt hier verbindlich), `plan/FACHBUCH_VORGEHEN.md` (Bilder, WebP, Prüfwerkzeuge) und die Editor-Vorgaben im Kopf von `plan/BAUSTEINE_PLAN.md`. Bei Unklarheiten Moritz fragen, nichts erfinden.

## Ziel (Moritz, 14.12.2026)

Die Aufgaben des Duden-Zusatzmaterials sollen im Arbeitsblatt-Editor **als echte Bausteine** nutzbar sein – mit allen Regeln des Tools: direkt auf dem Blatt bearbeitbar, eigene Inhalte, Lösung automatisch, „Erstes als Beispiel ausfüllen“, Lesehilfe, Übersetzung, Word-Export bearbeitbar, dunkler Modus, Schmalziehen. Gut in Bausteinliste und Baustein-Browser eingebaut, **ohne sie zu überladen**. Das Buch selbst gibt es nicht: keine Buch-Seitenverweise, keine Sachinfo-Texte, kein Literatur-Werk mit „S.“-Links. **Bilder aus den Blättern ausschneiden ist ausdrücklich erlaubt** (Ausnahme zur Lizenzregel in `FACHBUCH_VORGEHEN.md`).

## Quelle

`/mnt/user-data/uploads/Zusatzmaterial_BWGS_Deutsch.zip` (fehlt sie: Moritz um erneutes Hochladen bitten). Entpacken nach `/home/claude/zusatz/`, Skripte nicht darin ausführen. Original-PDFs kommen **nicht** ins Repo.

| Datei | Inhalt |
|---|---|
| `1.pdf` … `100.pdf` | 100 Arbeitsblätter, je 1 Seite (Kopf: Nr., Titel, Buchseite, Klassen-Plakette) |
| `L_1.pdf` … `L_100.pdf` | Lösungen (gleiches Layout, farbig eingetragen) → **nur zum Gegenprüfen** der Baustein-Lösungen |
| `Test1.pdf`, `Test2.pdf` (+ `L_test1`, `L_test2`) | „Überprüfe dein Wissen“, je 6 S. |
| `Merkblaetter.pdf` | Wortarten · Fachbegriffe · Satzglieder |
| `Uebungslisten.pdf`, `Wochenplan.pdf`, `Lerntagebuch.pdf`, `Urkunde.pdf` | Organisation |
| `Begleitmaterial.pdf` | nur Schreibpapier → nicht übernehmen (Baustein „Linien“ kann das) |

**Klassen** (Übungslisten): 1/2: 1 2 3 4 6 15 17 18 23 25 27 28 36 38 39 47 50 63 64 73 76 78 79 80 81 89 94 · 3: 5 7 10 11 12 16 22 26 30 32 33 34 40 41 42 46 51 53 55 56 59 65 66 67 69 70 74 77 82 85 88 90 92 93 95 96 · 4: 8 9 13 14 19 20 21 24 29 31 35 37 43 44 45 48 49 52 54 57 58 60 61 62 68 71 72 75 83 84 86 87 91 97 98 99 (100 fällt weg, s. u.).

## Grundidee: Ein Duden-Blatt = eine Zusammenstellung echter Bausteine

Kein Seitenbild, kein Ausschnitt. Jede Aufgabe eines Duden-Blatts wird mit dem **passenden echten Baustein** und dem Duden-Inhalt (Wörter, Sätze, Texte, ausgeschnittene Bilder) nachgebaut. Ein Duden-Blatt ist damit eine Liste von Bausteinen, z. B. Blatt 50 „Sätze ordnen“ = `ordnen` (5 Sätze) + `auswahl` (3 Schlüsse) + `linien`.

- Wird das Blatt eingefügt, kommen alle Aufgaben als einzelne Bausteine mit der Nummerierung des eigenen Blatts. Ist das Blatt leer, übernimmt es den Duden-Titel (wie bei Themen-Bausteinen).
- Jede Aufgabe lässt sich auch einzeln einfügen.
- Danach ist alles ein ganz normaler Baustein: neu würfeln, eigene Wörter, Anzahl ändern, Lesehilfe usw. Nichts „Duden-Besonderes“ im Baustein außer der Quellenzeile.
- Unter jedem Duden-Baustein klein „Quelle: Duden – Basiswissen Grundschule Deutsch“ (abschaltbar, wie `AB.TA_QUELLE` bei den Textaufgaben). Den Copyright-Text der Blätter nicht übernehmen.

## Einbau in Bausteinliste und Browser (nach `ORDNUNG_BAUSTEINE.md`)

Stand 14.12.2026 (ersetzt den früheren Entwurf mit eigenem Eintrag „Duden Deutsch“): **kein eigener Eintrag in der Fächerleiste.** Die Blätter stehen beim Fach **Deutsch** im passenden Bereich – hinter **einer** Zeile „Arbeitsblätter“ je Bereich (Sammlung wie „Textaufgaben“ in Mathe). Die Liste der Baustein-Typen bleibt dadurch so schlank wie jetzt; die Quelle steht nur im Untertitel des Pop-ups („… · Duden“).

- [x] **Neue Sammlungsart „Arbeitsblätter“** (`ab:deutsch/<Bereich>` in `js/blatt/sammlungen.js`): fertige Blätter aus mehreren Bausteinen. Zeile im Bereich: Stapel-Symbol, „Arbeitsblätter“, Klassen klein und grau, Themen in der Unterzeile, Anzahl der Blätter.
- [x] **Bereich je Blatt** = Duden-Kapitel, abgebildet auf die vorhandenen Bereiche in `UNTER.deutsch`: *Sprache untersuchen · Rechtschreiben · Texte schreiben · Lesen*; Blätter zum Lesen- und Schreibenlernen (Laute, Anlaute, Silben; Kl. 1/2) → *Lesen und Schreiben lernen*. Kein neuer Bereich.
- [x] **Im Pop-up:** eine Karte je **Blatt** (echte Vorschau des zusammengesetzten Blatts, Name = Duden-Titel, Klasse klein dahinter). Chips = Unterthemen des Bereichs (z. B. Nomen, Verben, Adjektive, Satzglieder; Großschreibung, s-Laute, Wörterbuch …). **Klassen-Umschalter** (1/2 · 3 · 4), die Klasse des Blatts ist vorgewählt; die Suche findet immer alle Klassen und durchsucht auch die Aufgabenstellungen.
- [x] **Einzelne Aufgaben:** Umschalter „Blätter | Einzelne Aufgaben“ im Pop-up (wie „Einzeln | Ganze Seiten“ bei den Textaufgaben). Kein Untermenü in der Liste.
- [x] Mehrfachauswahl wie überall; ein ganzes Blatt (oder mehrere) einfügen ist **ein** Rückgängig-Schritt (Strg+Z).
- [x] **Tests** („Überprüfe dein Wissen“): die einzelnen Testaufgaben mit der Marke „Test“ in der Sammlung ihres Bereichs (wie „Bist du fit?“ bei den Textaufgaben); die ganzen Tests zusätzlich unter **Bewerten** als Sammlung „Tests“ (Gruppe „Deutsch“).
- [x] **Merkblätter** (Wortarten, Fachbegriffe, Satzglieder) → Sammlung in *Sprache untersuchen*, Gruppe „Merkblätter“. **Lerntagebuch, Wochenplan, Übungsliste, Urkunde** → Fächerleiste „Klasse“, Bereich „Lernen planen“.
- [x] Baustein-Browser, Suche in der Liste (Trefferzahl an der Zeile, Pop-up öffnet gefiltert), Favoriten/Zuletzt, „+“ auf dem Blatt: laufen über `bibDaten()`/`sammlRec()` automatisch mit – prüfen, nicht neu bauen.
- [x] **Keine** Duden-Vorlagen unter „Neu“ und keine Duden-Einträge in den Untermenüs der normalen Deutsch-Bausteine.
- [x] Themenseiten: Die Blätter erscheinen (umgesetzt direkt in `vorschlaege.js` als Karte mit allen Bausteinen eines Blatts, höchstens 6 je Thema – nicht über `AB.themenBausteine`, damit keine Fächer in der Liste entstehen) automatisch im vorhandenen Arbeitsblatt-Vorschlag des passenden Deutsch-Themas (Zuordnung s. Tabelle, Spalte „Thema“). Keine weiteren Portal-Abschnitte. **Achtung:** `AB.themenBausteine` darf dafür keine neuen Zwischentitel/Fächer in der Bausteinliste erzeugen (nur Themenseiten).

## Etappe A – Grundlage

- [x] **A1 Datenformat und Dateien:** Je Bereich eine Datei `js/blatt/bwgs/<bereich>.js`, registriert über `AB.bwgsBlatt({ nr, titel, klasse, thema, bereich, gruppe, aufgaben: [{ name, typ, d }] })`. `bereich` = Name aus `UNTER.deutsch`, `gruppe` = Unterthema (Chip im Pop-up), `klasse` = "1/2" | "3" | "4", `d` = normale Bausteindaten (inkl. `anw`). In `BLATT_SKRIPTE`/`EDITOR_SKRIPTE` (`js/app.js`) vor `sammlungen` eintragen.
- [x] **A2 Sammlung „Arbeitsblätter“** in `sammlungen.js` und im Auswahl-Pop-up (`sammlungPopup` in `editor.js`) – nur diese Erweiterungen, der Rest ist vorhanden:
  - Eintrag mit **mehreren Bausteinen**: `item.bs = [{ typ, d }, …]` neben dem bisherigen `item.typ/item.d`; Einfügen setzt alle nacheinander ein (ein Rückgängig-Schritt). Ist das Blatt leer, übernimmt es den Duden-Titel.
  - **Vorschau** eines solchen Eintrags: die Bausteine untereinander gerendert (Hilfsfunktion neben `vorschauSvg`), im Pop-up und auf der Browser-Karte.
  - **Klasse je Eintrag** (`item.kl`, bisher nur je Gruppe): Klassen-Umschalter und Vorwahl darauf umstellen; „1/2“ passt zu Blattklasse 1 und 2. (Der Umschalter ist eingebaut, aber bisher ungetestet – hier erstmals mit echten Daten prüfen.)
  - Zweite Ansicht „Einzelne Aufgaben“ (jede Aufgabe ein Eintrag, Unterzeile = Blatt-Titel).
  - Die Zusammenführen-Regel des Editors (gleicher Baustein nebeneinander) beim Einfügen eines Blatts **nicht** auslösen – jede Aufgabe bleibt eigener Baustein mit eigener Nummer.
- [x] **A3 Bilder ausschneiden:** `tools/fachbuch/bild_holen.py --liste` bzw. `pdfimages` auf die Einzel-PDFs; nur Illustrationen, die eine Aufgabe tragen (Wortbilder, Bildergeschichten-Bilder, Szenenbilder). Sauber ohne Rahmen, Text, Hintergrundreste; WebP nach `bilder/deutsch/bwgs/`, Dateiname = das Wort bzw. `bg-<blatt>-<n>` (Bildergeschichten). Keine Eule (Maskottchen), keine Deko. Kontaktbogen ansehen, bevor sie eingebaut werden.
- [x] **A4 Bildsätze:** Wortbilder zusätzlich als Bildsätze für „Bild und Wort“, „Anlautbilder“ und Memory registrieren (`AB.bildsatz`, Gruppe „Duden: …“, z. B. Lebensmittel (1), Tiere im Meer (6), Pf-Wörter (34), ks-Wörter (40), Anlaute b/p d/t g/k (36)) – so sind sie auch mit allen anderen Formaten nutzbar. In die Galerie aufnehmen.
- [x] **A5 Übersetzung:** Alle Duden-Aufgabenstellungen in `sprachen-neu*.js` (alle 12 Sprachen) eintragen. `tools/sprachen_pruefen.py` muss vor jedem Push grün sein.

## Etappe B – Fehlende Formate (nur diese)

Gebaut wird nur, was im Duden mehrfach vorkommt und im Editor fehlt. Alle mit eigenen Inhalten, Zufall aus `js/blatt/woerter/` wo sinnvoll, Lösung automatisch, „Erstes als Beispiel ausfüllen“, Lesehilfe, Übersetzung, Word/PDF, Einordnung in `UNTER.deutsch`.

- [x] **B1 Wörterschlange** (`woerterschlange`, Rechtschreiben; Blätter 23, 24, 26, 40, 44, 81, 82, Test): Text/Wortliste ohne Leerzeichen. Modi *Wörter trennen*, *Satz richtig aufschreiben*, *Großbuchstaben-Text* (richtig groß/klein abschreiben), *alles klein*. Form: Zeile · Schlange (Band mit Bögen) · Spirale. Lösung: rote Trennstriche bzw. richtiger Text.
- [x] **B2 Wortbausteine** (`wortbausteine`, Sprache untersuchen; 4, 5, 15, 16, 43, 44, 45): Modi *Bausteinkasten* (Vorsilben/Stämme/Endungen → Wörter bilden), *Endung anhängen* (-ung/-heit/-keit/-nis mit Artikel; -ig/-lich/-isch/-bar), *Wortstamm markieren*, *Zusammensetzen* (Nomen + Adjektiv: zuckersüß), *Vorsilben-Tabelle*. **Gültige Wörter nur aus einer geprüften Liste** `woerter/wortbildung.js`; bei eigenen Eingaben gibt man die Lösungen mit an. Nie ein Unsinnswort in der Lösung.
- [x] **B3 Geheimschrift** (`geheimschrift`, Lesen; 32, 77, 78): Vokale → Zeichen, Zahlen-ABC, Verschiebung, Spiegelschrift, rückwärts; Schlüssel ein/aus; eigener Satz; Lösung = Klartext. Später vom Escape-Plan mitgenutzt.
- [x] **B4 Buchstaben** (`buchstaben`, Rechtschreiben; 2, 25, 29, 30, 31, 32, 35, 38, 78): Modi *Einsetzen* (Lücken im Wort, Auswahl über dem Text: ä/e, äu/eu, b/p, d/t, g/k, s/ss/ß, z/tz, k/ck, i/ie, V/F, frei), *Laut tauschen* (Hase → Hose; Lösung = alle gültigen Wörter aus Liste), *Markieren* (Doppellaute, Umlaute, Doppelkonsonanten, Sp/St im Text umranden/unterstreichen; Lösung farbig). Vorher prüfen, ob `lueckentext` Lücken im Wort schon kann – dann *Einsetzen* dort als Modus. → umgesetzt über Buchstabenlücken im Lückentext (`B[ee]re`) und Ankreuz-Tabellen; kein eigener Baustein nötig.
- [x] **B5 Kästchenwörter** (`umrisse`, Rechtschreiben; 41): Wortumrisse (Ober-/Mittel-/Unterlänge je Buchstabe in Grundschrift), optional Wortspeicher/Bild; Lösung = Wörter in den Kästchen.

Kleine Ergänzungen vorhandener Bausteine (keine neuen Einträge in der Liste):
- [x] `schreibplan`: Modi *Haiku*, *Rondell* (65), *Reizwörter* (57), *Cluster* (72).
- [x] `nomen`: Modus *Die vier Fälle* (8). → Blatt 8 mit Lückentext + Ankreuzen umgesetzt; kein eigener Modus nötig.
- [x] `dosendiktat`: Modus *Würfeldiktat* (46: sechs nummerierte Sätze, gewürfelte Zahl = Satz).
- [x] Das offene **Silbenrätsel** aus `BAUSTEINE_PLAN.md` jetzt bauen (3, 35, 80, Test).

## Etappe C – Die Blätter nachbauen

Reihenfolge nach Bereich; nach jedem Bereich pushen und Screenshots an Moritz.

**Regeln:**
- Inhalte (Wörter, Sätze, Texte) wortgetreu aus dem Blatt; offensichtliche Druckfehler korrigieren und notieren.
- Die Lösung kommt aus dem Baustein; jede mit `L_n.pdf` vergleichen. Abweichung = Fehler im Baustein oder im Duden → notieren, nie stillschweigend.
- Aufgabenstellung wie im Blatt, nur angepasst, wo der Baustein es anders macht (z. B. „Umrande“ statt „Male in einer Farbe an“).
- **Nichts erzwingen:** Aufgaben, die ohne echten Mehrwert nur abgemalt wären (Punkt-zu-Punkt, Felder ausmalen ohne Logik), werden nicht nachgebaut, sondern in der Abschlussliste mit Grund genannt. Hat ein Blatt danach keine sinnvolle Aufgabe mehr, fällt es weg.
- Freies Schreiben = `aufgabe`/`bild` + `linien` (Lineatur aus der Klassenstufe), Wortspeicher als `kasten`.

| Blatt | Bausteine (je Aufgabe) | Thema |
|---|---|---|
| 1 | anlaut (Duden-Bilder) · linien | anlaute |
| 2 | buchstaben *Laut tauschen* (Vokal, Mitlaut) · buchstaben *Markieren* (Doppellaute, Umlaute) | lesen-lernen |
| 3 | silbenraetsel · linien | lesen-lernen |
| 4, 5 | wortbausteine *Bausteinkasten* · lueckentext | wortfamilien |
| 6 | nomen *Mehrzahl* (+ Bild) | nomen |
| 7 | nomen *Zusammengesetzt* (Bilder) | nomen |
| 8 | nomen *Vier Fälle* · lueckentext | nomen |
| 9 | lueckentext (Pronomen-Speicher) · wortarten *markieren* | pronomen |
| 10 | konjugieren | verben |
| 11, 12, 13 | zeitformen · lueckentext | verben |
| 14 | steigern (+ Bilder) | adjektive |
| 15, 16 | wortbausteine *Endung*/*Zusammensetzen* · lueckentext (Vergleiche) | adjektive |
| 17 | bild + lueckentext (Präpositionen-Speicher) | Moritz fragen (kein Thema) |
| 18, 53 | satzzeichen *einsetzen/Satzart* · comic *Blasen* | satzarten |
| 19, 20 | satzglieder *umstellen/trennen/bestimmen* | satzglieder |
| 21 | suchsel · lueckentext (Bindewörter) | Moritz fragen (kein Thema) |
| 22, 54 | rede · ordnen | satzzeichen |
| 23, 24 | woerterschlange *Großbuchstaben*/*alles klein* · wortarten *sortieren* | grossschreibung |
| 25–30 | buchstaben · sortieren *Muster* · silben · rechtschreibung *verlängern* · suchsel | doppelkonsonant-dehnung |
| 31 | buchstaben (s/ss/ß) · reime *ergänzen* | s-laute |
| 32–35, 37–41 | geheimschrift · buchstaben · suchsel · kreuzwort (Bilder) · silbenraetsel · rechtschreibung · domino · woerterschlange · umrisse | rechtschreibstrategien |
| 36 | sortieren / „Bild und Wort“ (Anlaut b/p d/t g/k) | anlaute |
| 42–45 | rechtschreibung *Wortfamilie* · wortbausteine · woerterschlange | wortfamilien |
| 46 | dosendiktat *Würfeldiktat* | rechtschreibstrategien |
| 47, 48 | abc · woerterbuch (Punkt-zu-Punkt-Bild entfällt) | woerterbuch |
| 49 | fehlertext · zuordnen (Fehler ↔ Tipp) | rechtschreibstrategien |
| 50, 55, 97 | ordnen · auswahl · linien | erzaehlung-schreiben / maerchen |
| 51, 52, 73, 74 | zuordnen · wortfeld · sortieren | Wortfeld-Thema prüfen |
| 56, 58–60 | lesetext/kasten · auswahl · bild + linien | erzaehlung-schreiben |
| 57, 65, 72 | schreibplan *Reizwörter/Haiku/Rondell/Cluster* | kreatives-schreiben / gedichte / schreibprozess |
| 61, 62, 68, 69 | lueckentext (mit Speicher) · linien | erzaehlung-schreiben / beschreiben / verben |
| 63, 64, 94, 95 | bildergeschichte (ausgeschnittene Bilder) · zuordnen (Satz ↔ Bild) | erzaehlung-schreiben |
| 66, 67 | bild + kasten (Wortspeicher) + linien | beschreiben |
| 70 | schreibplan *Brief* (Einladung) | brief |
| 71 | zuordnen (Rubriken) | medien |
| 75 | schreibplan *Textlupe* · fehlertext | schreibprozess |
| 76 | zuordnen (Zeichen ↔ Bedeutung, ausgeschnittene Zeichen) | lesestrategien |
| 77 | geheimschrift | kreatives-schreiben |
| 78–82 | buchstaben · geheimschrift *Spiegel* · buchstabensalat · stolper · satzbau · auswahl · silbenraetsel · suchsel · woerterschlange | lesen-lernen / lesestrategien |
| 83 | satzzeichen | satzzeichen |
| 84–87 | tabelle/bild (Stundenplan, Sporttabelle, Wetterkarte, Anleitung) + lesetext *Fragen* | sachtexte |
| 88–93 | sachtext *markieren/Überschriften/Fragen* · lesetext · richtigfalsch · auswahl | lesestrategien / sachtexte |
| 96, 98, 99 | lesetext · zuordnen · wortarten *markieren* | maerchen / fabeln-sagen |
| 100 | **entfällt** (Liedtext, nie abschreiben) | – |
| Test 1/2 | wie oben; Aufgaben mit Marke „Test“ im jeweiligen Bereich, ganze Tests unter Bewerten | – |

## Etappe D – Merkblätter und Lernen planen (klein halten)

- [x] Merkblätter Wortarten, Fachbegriffe, Satzglieder als `tabelle`-Bausteine (echte Tabellen, bearbeitbar).
- [x] Lerntagebuch als Zusammenstellung (`kasten` + Symbole + `linien`), Wochenplan als `tabelle`.
- [x] **Übungsliste automatisch:** Tabelle der Duden-Blätter einer Klasse zum Abhaken (Nr., Titel, Datum, ✓, Wiederholung) – aus den Daten erzeugt, nicht abgetippt.
- [x] Urkunde nur, wenn sie mit vorhandenen Bausteinen ordentlich aussieht (ABC-Rahmen); sonst weglassen. → **weggelassen** (kein Baustein, der ordentlich aussieht).

## Etappe E – Prüfen und Abschluss

- [x] Für jedes Blatt: einfügen, mit/ohne Lösung rendern, schmal gezogen, dunkler Modus, Lesehilfe an, eine Fremdsprache an; Word-Export je Baustein-Typ stichprobenartig öffnen. `tools/fachbuch/baustein_pruefen.py` für jeden neuen Typ. → alle Blätter mit/ohne Lösung gerendert und mit den Duden-Lösungen verglichen (Sonderansichten stichprobenartig).
- [x] Bausteinliste, Browser und Pop-up fotografieren (Desktop, Tablet, Handy 390 px): Deutsch-Liste (je Bereich höchstens **eine** Zeile „Arbeitsblätter“ dazu, sonst unverändert), Pop-up mit Chips, Klassen-Umschalter, „Einzelne Aufgaben“, Suche aus der Liste heraus. → Liste, Pop-up, Bewerten → Tests und Klasse → Lernen planen fotografiert.
- [x] Liste an Moritz: nicht übernommene Aufgaben mit Grund, Abweichungen Baustein ↔ Duden-Lösung, Druckfehler, Blätter ohne Thema (17, 21 – Thema „Kleine Wortarten“ anlegen?).
- [x] README (Grundschule) kurz ergänzen.

## Reihenfolge

A (Grundlage, Bilder, Sammlung „Arbeitsblätter“) → zuerst die Blätter, die nur vorhandene Bausteine brauchen (sofort nutzbar) → B1–B5 und Ergänzungen, jeweils direkt mit ihren Blättern → D → E.
