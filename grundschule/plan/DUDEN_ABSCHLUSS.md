# Duden-Bücher: Abschluss-Abgleich

Stand: Branch `duden-ab` (Basis 096f7bc). Grundlage ist der Code in `js/blatt/`, die Themenseiten in `inhalte/deutsch/` und die vier Buch-PDFs. Der Abgleich ist Abschnitt 7a und Abschnitt 9 („Liste an Moritz“) des [Plans](DUDEN_BUECHER_PLAN.md). Es wurde kein Code geändert.

**Status-Legende**

| Status | Bedeutung |
|---|---|
| übernommen | Als Übung im Editor nutzbar (Baustein/Modus, Inhaltssatz, Blatt, Übersicht, Kurzaufgabe) und/oder als Merkkasten mit passender Übung. |
| teilweise | Im Editor nur ein Teil abgedeckt, oder nur Merkkasten/Daten ohne passende Übung. |
| nur Portal | Nur auf der Themenseite (Text, Bild, Methode), nichts im Editor. |
| entfällt | Bewusst nicht übernommen (Grund in der letzten Spalte). |

Kürzel Merkkästen: `AB.REGELN` in `js/blatt/regeln-deutsch.js` (29 Stück, alle Quelle gsg). Sammlungen: „Arbeitsblätter“ (fertige Blätter, Chip = Gruppe), „Kurzaufgaben“ (mmg), „Übersichten“, „Fachbegriffe“. Seitenzahlen sind Buchseiten.

**Zusammenfassung (Zeilen je Tabelle)**

| Buch | übernommen | teilweise | nur Portal | entfällt | Zeilen |
|---|---|---|---|---|---|
| gsg | 24 | 13 | 7 | 2 | 46 |
| ssf | 29 | 4 | 6 | 11 | 50 |
| gwb | 1 | 7 | 0 | 2 | 10 |
| mmg | 35 | 1 | 0 | 28 | 64 |

Eine Zeile ist ein Kapitel, eine Übungsseite oder eine zusammengehörige Seitengruppe (bei mmg eine Runde bzw. eine Mach-mit!-Aufgabe). Gezählt wird nach den Zeilen, nicht nach Seiten.

## 1. Grundschulgrammatik (gsg)

| S. | Inhalt | Wo im Portal/Tool | Status | Grund |
|---|---|---|---|---|
| 3, 6–7 | Vorwort, Wegweiser | – | entfällt | Hinweisseiten |
| 8–9 | Nomen, Konkreta/Abstrakta | Merkkasten `nomen-gross`, `wortarten`; Baustein `nomen` (Großschreibung); Fachbegriffe; Seite nomen | teilweise | Kein Sortieren Konkreta/Abstrakta |
| 10–13 | Genus (Artikel, Zusammensetzung) | Merkkästen `nomen-artikel`, `nomen-zusammen`; Inhaltssatz „Duden Grammatik: Nomen/Artikel“ (nmART); Blätter gsg10/gsg10s (Chip Nomen) | übernommen | |
| 14–17 | Numerus (Mehrzahl) | Merkkasten `nomen-mehrzahl`; Inhaltssatz nmMZ; Baustein `nomen` | übernommen | |
| 18–19 | Kasus | Merkkasten `nomen-faelle`; Satz S. 18 in wa; Seite nomen | teilweise | Kein Fälle-Baustein; Satzquelle fehlt |
| 20–25 | Artikel (bestimmt/unbestimmt, Tabellen) | Seite nomen; Inhaltssätze nmART, wa „artikel“ | teilweise | Kein Merkkasten bestimmt/unbestimmt; Deklinationstabellen S. 22–25 nur Portal |
| 26 | Adjektiv | Merkkasten `adj-was`, `wortarten`; wa „adjektiv“ | übernommen | |
| 27–29 | Adjektiv vor/nach dem Nomen | Seite adjektive; Satz S. 27–29 in wa | teilweise | Keine Übung zu Endungen |
| 30–33 | Steigerung | Merkkasten `adj-steigern`; Baustein `steigern`; Inhaltssatz st | übernommen | |
| 34 | Verb | Merkkasten `verb-was`, `wortarten`; wa „verb“ | übernommen | |
| 35–36 | Konjugation, Grundform | Merkkästen `verb-grundform`, `verb-personal`; Baustein `konjugieren`; Inhaltssatz kj | übernommen | |
| 37–38 | Reflexive Verben | Seite verben; Fachbegriffe; Übersicht wa-veraendern nicht | nur Portal | Nicht in der Grundschule geprüft, keine Übung gebaut |
| 39 | Imperativ | Seite verben; Fachbegriff; einige mmg-Kurzaufgaben | nur Portal | Keine gsg-Übung |
| 40 | Tempus | Merkkasten `verb-zeitformen`; Baustein `zeitformen` | übernommen | |
| 41–42 | Präsens | `verb-personal`, `zeitformen`; Satz zf | übernommen | |
| 43–44 | Präteritum | `verb-praeteritum`; `zeitformen`; Satz zf | übernommen | |
| 45–46 | Perfekt | `verb-perfekt`; `zeitformen`; Satz zf | übernommen | |
| 47 | Futur | `verb-futur`; `zeitformen`; Satz zf | übernommen | |
| 48–49 | Aktiv/Passiv | Seite verben (ohne Beleg-Absatz, Z. 35) | nur Portal | Geht über die Grundschule hinaus |
| 50–55 | Personal-, Possessivpronomen | Merkkästen `pron-personal`, `pron-possessiv`; Sätze zf; mmg-Kurzaufgaben | teilweise | Kein Baustein „Pronomen ersetzen“ |
| 56–57 | Possessivpronomen, Deklination | Seite pronomen | nur Portal | Tabellen, keine Übung |
| 58–61 | Demonstrativpronomen | Seite pronomen; Satz S. 61 in wa | nur Portal | Keine eigene Übung |
| 62–65 | Präposition | Merkkästen `praep`, `praep-wo`; Blatt gsg62/gsg62s (Chip „Präpositionen und Bindewörter“), Baustein `beschriften` | übernommen | |
| 66–69 | Adverb | Merkkasten `adverb`; Inhaltssatz sg „adverb“ (S. 101–103); Bild adverbien-zimmer (Portal) | teilweise | Nur Merkkasten und Sätze zu Orts-/Zeitadverbien |
| 70–71 | Numerale (Zahlwörter) | Merkkasten `zahlwort` | teilweise | Keine Übung |
| 72 | Aufbau von Wörtern | Übersicht wb-bildung (S. 126), wb-bausteine (S. 127) | übernommen | |
| 73 | Wortfamilie | Merkkasten `wortfamilie`; Baustein `rechtschreibung` Modus Wortfamilie | übernommen | |
| 74–77 | Zusammensetzung | Merkkasten `zusammensetzung`; Inhaltssatz nmZN | übernommen | |
| 78–81 | Ableitung (Vor-/Nachsilben) | Merkkasten `wortbausteine`; Baustein `wortbausteine` | übernommen | |
| 82 | Wortartwechsel | Baustein Modus „Wörter umbilden“ (eigene Wortpaare) | teilweise | Keine gsg-Wörter, kein Merkkasten |
| 83 | Wortkürzung | Seite wortfamilien | nur Portal | Randthema |
| 84–85 | Satzglieder, Umstellprobe | Merkkasten `satz-umstellen`; Baustein `satzglieder`; Inhaltssatz sg „umstell“ (S. 85–89) | übernommen | |
| 86–89 | Prädikat | Merkkasten `satz-fragen`; Baustein `satzglieder`; sg | übernommen | |
| 90–91 | Subjekt | `satz-fragen`; Baustein `satzglieder` | übernommen | |
| 92–97 | Objekte (Akkusativ, Dativ) | Inhaltssatz sg „objekt“ (S. 92–97); `satz-fragen` | übernommen | |
| 98–99 | Genitivobjekt | Übersicht sg-erklaert; Fachbegriffe; Seite satzglieder | teilweise | Keine Sätze, kein Baustein-Modus |
| 100–105 | Adverbiale Bestimmung | Baustein `satzglieder` (Ort/Zeit), sg „adverb“ | teilweise | Nur Ort und Zeit; Grund, Art und Weise fehlen; Bezeichnung weicht ab (Abschnitt 3) |
| 106–113 | Satzarten (Aussage, Frage, Aufforderung, Ausruf) | Merkkasten `satzarten`; Baustein `satzzeichen` Modus satzart; Sätze sz/sbSA | übernommen | Baustein hat nur drei Spalten (Abschnitt 3) |
| 114 | Satzformen | Übersicht sa-satzformen; Satz S. 114–115 in sg | übernommen | |
| 115 | Hauptsatz | Merkkasten `nebensatz` | teilweise | Kein Baustein „Hauptsätze verbinden“ |
| 116–119 | Nebensatz, Konjunktion | Merkkästen `nebensatz`, `konjunktion`; Satz S. 118 in wa; Blatt gsg62 (Bindewörter) | teilweise | Keine Duden-Sätze, kein Satzquelle-Baustein |
| 120–122 | Relativsatz, indirekter Fragesatz | Übersicht sa-satzformen; Satz S. 118/121 in wa; Seite satzgefuege | teilweise | Keine Übung |
| 123 | Stellung im Nebensatz | Seite satzgefuege | nur Portal | |
| 124–135 | Zusammenfassungen (Wortarten, Wörter, Satzglieder, Sätze) | 8 Übersichten (wa-veraendern, wa-gleich, wb-bildung, wb-bausteine, sg-haus, sg-erklaert, sa-satzarten, sa-satzformen); 6 Haus-Bilder im Portal | übernommen | |
| 136–139 | Fachbegriffe | Burger-Menü „Fachbegriffe“ (`fachbegriffe-daten.js`, 52 Einträge); Baustein `fachbegriffe` | übernommen | |
| 140–143 | Register | – | entfällt | Nachschlagehilfe für das Buch |

## 2. So schreibe ich fehlerfrei (ssf)

Quelle: `js/blatt/ssf/blaetter.js` (31 Blätter; Kopfkommentar „Nicht übernommen“), Bausteine `rechtschreibung`, `silben`, `strategien`, `woerterbuch`, `sortieren`, `abc`.

| S. | Inhalt | Wo im Portal/Tool | Status | Grund |
|---|---|---|---|---|
| 2–3, 5 | Inhalt, Wegweiser | – | entfällt | Hinweisseiten |
| 4 | Die fünf Rechtschreibstrategien | Seite rechtschreibstrategien (Beleg ssf 4); Baustein `strategien` System „Duden“ | teilweise | System „Duden“ zeigt die vier Punkte von S. 33, nicht die fünf; keine Zuordnungstabelle FRESCH/Duden |
| 6–7 | Strategieseite Mitsprechen | Seite rechtschreibstrategien | nur Portal | Erklärtext, Übungen siehe 8–16 |
| 8, 9, 13, 16 | Bildaufgaben Mitsprechen | – | entfällt | Wörter hängen am Bild |
| 10 | Fehlertext | ssf-Blatt S. 10 (Chip Mitsprechen), Baustein `fehlertext` | übernommen | |
| 11 | Buchstabensalat | ssf-Blatt S. 11 | übernommen | |
| 12 | Tabelle Silben | ssf-Blatt S. 12, Baustein `silben` | übernommen | |
| 14 | Silbenrätsel | ssf-Blatt S. 14 | übernommen | |
| 15 | Suchsel | ssf-Blatt S. 15 | übernommen | |
| 17 | Diktat Mitsprechen | ssf-Blatt S. 17 (Chip Diktate) | übernommen | |
| 18–19 | Strategieseite Nachdenken | Seite rechtschreibstrategien (ohne Beleg) | nur Portal | Erklärtext |
| 20 | Zuordnen (Nomen-Beweise) | ssf-Blatt S. 20; `sortieren` art nomen (NOMEN_BEWEISE) | übernommen | |
| 21 | Tabelle | ssf-Blatt S. 21 | übernommen | |
| 22 | Fehlertext | ssf-Blatt S. 22 | übernommen | |
| 23 | Lückensätze und Mehrzahl | ssf-Blatt S. 23 (Chip Nachdenken): Bilder weggelassen, Lösungswörter im Wortspeicher | übernommen | Gebaut (WB); im Dateikopf dokumentiert |
| 24 | Tabelle (zwei Aufgaben) | ssf-Blatt S. 24; Modus „Mit Beweis“ | übernommen | |
| 25 | Übung | ssf-Blatt S. 25 | übernommen | |
| 26 | Markieren | ssf-Blatt S. 26 | übernommen | |
| 27 | Bildaufgabe | – | entfällt | Wörter hängen am Bild |
| 28–29 | Zuordnen, Beweis | ssf-Blatt S. 28, ssf29; Modus „Mit Beweis“ | übernommen | |
| 30, 31 | Markieren | Blätter ssf30, ssf31 | übernommen | |
| 32 | Übung | ssf-Blatt S. 32 | übernommen | |
| 33 | Diktat Nachdenken | ssf-Blatt S. 33 mit Baustein `strategien` (kreuzen); Baustein `strategien` System „Duden“ (STRAT_D) | übernommen | |
| 34–35 | Strategieseite Merken | Seite rechtschreibstrategien (Beleg ssf 34/35) | nur Portal | Erklärtext |
| 36 | Methode Umrisse | Seite rechtschreibstrategien; Baustein `umrisse` | teilweise | Kein ssf-Blatt; im Kopfkommentar als Methode geführt |
| 37, 40 | Merkzettel, Lernkartei | Seite rechtschreibstrategien (Methode) | nur Portal | Vorlagen nicht gebaut |
| 38 | Plakat Zahlwörter | `sortieren` art plakat „zahl“ | übernommen | |
| 39 | Plakat Dehnung | `sortieren` art plakat „dehnung“; ssf-Blatt S. 39 (Karten); Wortlisten `merkwoerter.js` | übernommen | |
| 41 | Tabelle | ssf-Blatt S. 41 | übernommen | |
| 42 | Lückentext | ssf-Blatt S. 42 | übernommen | |
| 43 | Diktat Merken | ssf-Blatt S. 43 | übernommen | |
| 44–45 | Strategieseite Nachschlagen | Seite woerterbuch (ohne Beleg) | nur Portal | Erklärtext |
| 46 | Alphabet ergänzen, Abc zu einem Thema | ssf-Blatt S. 46 (Chip Nachschlagen) | übernommen | Gebaut (WB) |
| 47, 51 | Bildaufgaben | – | entfällt | Wörter hängen am Bild |
| 48 | Alphabetisch ordnen | Baustein `woerterbuch` Modus abc | übernommen | |
| 49 | Wörterbuchreihenfolge | Modus reihe | übernommen | |
| 50 | Nebeneintrag verbinden | ssf-Blatt S. 50 (Baustein `zuordnen`), Modus „Unter welchem Haupteintrag?“ | übernommen | Gebaut (WB); Zuordnung gegen die gwb-Daten geprüft |
| 52 | Grundform finden | Modus grundform | übernommen | |
| 53 | Zuordnen | ssf-Blatt S. 53 (Chip Nachschlagen) | übernommen | |
| 54 | Zuordnen | ssf-Blatt S. 54 | übernommen | |
| 55, 58 | Bildaufgaben | – | entfällt | Wörter hängen am Bild |
| 56–57 | Zerlegen, Grundwort suchen | ssf-Blätter S. 56 und S. 57 (Chip Nachschlagen), Modus „Wort zerlegen“ | übernommen | Gebaut (WB); Seitenzahlen aus den Lösungen S. 76, mit `gwb.js` gegengeprüft |
| 59 | Diktat Nachschlagen | – | entfällt | Hängt am Bild |
| 60–61 | Strategieseite Kontrollieren | Seite rechtschreibstrategien | nur Portal | Erklärtext |
| 62, 63, 65, 66, 67, 68 | Kontrollieren (Fehlertexte u. Ä.) | ssf-Blätter S. 62–68 (Chip Kontrollieren) | übernommen | |
| 64 | Selbstkontrolle am Lösungsteil | – | entfällt | Gehört zum Buch |
| 69 | Diktat Kontrollieren | – | entfällt | Hängt am Bild |
| 70–77 | Lösungen | in den Blättern als Lösungsblatt; Gegenprobe Nachschlageaufgaben gegen gwb | übernommen | |
| 78 | Fachbegriffe | Fachbegriffe-Menü | teilweise | Nur gsg 136–139 und zwei gwb-Begriffe aufgenommen |
| 79 | Kontrollkarte | ssf-Blatt S. 79 | übernommen | |

## 3. Grundschulwörterbuch (gwb)

Daten: `js/blatt/woerter/gwb.js` (erzeugt von `tools/duden/gwb_lesen.py`, 11 789 Einträge, davon 6 197 Haupteinträge; 7 004 mit Artikel, 4 169 mit Form).

| S. | Inhalt | Wo im Portal/Tool | Status | Grund |
|---|---|---|---|---|
| 3 | Inhalt, Zeichen (Trennstrich, Pfeil) | Daten (Trennung, Verweise) | teilweise | Markierungen „schwieriger Anfang“, Umgangssprache nicht in den Daten |
| 4 | Wörterbücher sind nützlich | – | entfällt | Hinweisseite |
| 5–7 | So schlägst du nach | Baustein `woerterbuch` Modi abc, reihe, grundform, nachbarn, haupt, zerlegen, anfang; Blätter ssf46/50/53/54/56/57; Seite woerterbuch (ohne Beleg) | übernommen | Leitwörter (Kopfzeile) nicht gebaut: kein Buchwortlaut |
| 8–201 | Wörterverzeichnis | `gwb.js`; `woerterbuch` mit echten Seitenzahlen; Merkwörter | teilweise | `AB.wb(wort)` gebaut (Nomen, Wörterbuch); Trennung bewusst nicht an `silben.js` angebunden (Abschnitt 6); Stichprobe/Fehlerquote nicht dokumentiert |
| 202–205 | Die wichtigsten Rechtschreibstrategien | Seite rechtschreibstrategien | teilweise | Wiederholung von ssf 4; nur ssf-Belege |
| 206–207 | Merkwörter | `merkwoerter.js` (9 Listen); `sortieren` plakat „merk“; `AB.wortThemen` | übernommen | Wortgruppen („gar nicht“, „wie viel“) fehlen |
| 208–215 | Sag es besser (Wortfelder) | `wortfelder` (`AB.WORTFELDER_GWB`, 69 Felder, Option „Auch seltene Wörter“); Baustein `wortfeld` | übernommen | Auch als „Wortspeicher: Wortfeld“ in `umschreiben` und `schreibplan` |
| 216–222 | Schwierige Verbformen | 136 Verben in den Verbdaten (`bausteine-deutsch3.js`, Block „VERBEN_MEHR“); `konjugieren`, `zeitformen` | übernommen | Acht Karten „Schwierige Verbformen“ (Übersichten), Liste wörtlich in `verbformen-daten.js` |
| 224–255 | Bildwörterbuch Englisch, Französisch | – | entfällt | Entscheidung E3 im Plan |
| 256 | Fachbegriffe | Fachbegriffe-Menü | teilweise | Nur „Konsonant“ und „Synonym“; Umlaut, Doppellaut, Imperfekt u. a. fehlen |

## 4. Mach mit! Grammatik (mmg)

Daten: `AB.MMG` in `js/blatt/kartei/grammatik.js`, 200 Aufgaben (25 Runden zu je 8; ★ 70, ★★ 78, ★★★ 52; Rubriken Wortarten 119, Satz 50, Fälle 17, Verb 14). Zugang nur über die Sammlung „Kurzaufgaben“ (Baustein `kurzaufgaben`, nurSammlung): Mehrfachauswahl, Sterne-Filter, Mischen, drei Fassungen, Karten. Rätsel: `js/blatt/mmg/raetsel.js` (8 Blätter, Chip „Rätsel“).

| S. | Inhalt | Wo im Portal/Tool | Status | Grund |
|---|---|---|---|---|
| 1–5 | Titel, Inhalt | – | entfällt | Hinweisseiten |
| 6–8 | Gebrauchsanweisung, Wozu/Bereiche, „Was tun, wenn“ | – | entfällt | Elternhinweise |
| 9 | Zungenbrecher, Buchstaben- und Wörterspiele, Wörter finden | Seiten sprachvielfalt, wortfamilien | übernommen | Als Spielideen im Portal |
| 10 | Wortschatz, Geschichten erzählen, Ratespiele, Satzarten | Seiten wortfamilien, erzaehlen, satzarten, zuhoeren | teilweise | „Ich sehe etwas, was du nicht siehst“ fehlt |
| 11 | Wortarten erkennen, Lesen und Vorlesen | Seiten nomen, vorlesen | übernommen | |
| 11–13 | Fachbegriffe-Tabelle | Fachbegriffe-Menü (gsg-Einträge) | entfällt | Doppelt zu gsg 136–139; Alternativnamen (Hauptwort, Zeitwort, Eigenschaftswort, Imperfekt) fehlen |
| 14–16 | Runde 1 „Leos Freund“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 1-1 bis 1-8 | übernommen | |
| 18–20 | Runde 2 „Blauer Himmel“: 8 Aufgaben (★2 ★★5 ★★★1) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 2-1 bis 2-8 | übernommen | |
| 22–24 | Runde 3 „Krötensuppe“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 3-1 bis 3-8 | übernommen | |
| 26–28 | Runde 4 „Herzlichen Glückwunsch!“: 8 Aufgaben (★3 ★★4 ★★★1) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 4-1 bis 4-8 | übernommen | |
| 30–32 | Runde 5 „Geisterbahn“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 5-1 bis 5-8 | übernommen | |
| 34–36 | Runde 6 „Geschenk“: 8 Aufgaben (★3 ★★2 ★★★3) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 6-1 bis 6-8 | übernommen | |
| 38–40 | Runde 7 „Sommerwetter“: 8 Aufgaben (★4 ★★3 ★★★1) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 7-1 bis 7-8 | übernommen | |
| 42–44 | Runde 8 „Zwei oder vier Beine?“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 8-1 bis 8-8 | übernommen | |
| 46–48 | Runde 9 „Laut und leise“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 9-1 bis 9-8 | übernommen | |
| 50–52 | Runde 10 „Nashorn“: 8 Aufgaben (★3 ★★2 ★★★3) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 10-1 bis 10-8 | übernommen | |
| 54–56 | Runde 11 „Im Traum“: 8 Aufgaben (★2 ★★4 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 11-1 bis 11-8 | übernommen | |
| 58–60 | Runde 12 „Wanderzirkus“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 12-1 bis 12-8 | übernommen | |
| 62–64 | Runde 13 „Festessen“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 13-1 bis 13-8 | übernommen | |
| 66–68 | Runde 14 „Auf dem Fußballplatz“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 14-1 bis 14-8 | übernommen | |
| 70–72 | Runde 15 „Umzug“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 15-1 bis 15-8 | übernommen | |
| 74–75 | Runde 16 „Eis“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 16-1 bis 16-8 | übernommen | |
| 77–78 | Runde 17 „Lava“: 8 Aufgaben (★3 ★★4 ★★★1) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 17-1 bis 17-8 | übernommen | |
| 80–82 | Runde 18 „Fütterung“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 18-1 bis 18-8 | übernommen | |
| 84–85 | Runde 19 „Über Ponys“: 8 Aufgaben (★2 ★★4 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 19-1 bis 19-8 | übernommen | |
| 87–88 | Runde 20 „Im Schlafwagen“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 20-1 bis 20-8 | übernommen | |
| 90–92 | Runde 21 „Zahngeschichten“: 8 Aufgaben (★2 ★★2 ★★★4) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 21-1 bis 21-8 | übernommen | |
| 94–96 | Runde 22 „Wasser marsch!“: 8 Aufgaben (★1 ★★5 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 22-1 bis 22-8 | übernommen | |
| 98–100 | Runde 23 „Rattenfänger“: 8 Aufgaben (★3 ★★2 ★★★3) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 23-1 bis 23-8 | übernommen | |
| 102–104 | Runde 24 „Guten Appetit!“: 8 Aufgaben (★3 ★★2 ★★★3) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 24-1 bis 24-8 | übernommen | |
| 106–108 | Runde 25 „Kängurubaby“: 8 Aufgaben (★3 ★★3 ★★★2) | Sammlung „Kurzaufgaben“ (Baustein kurzaufgaben, nur über Sammlung), Aufgaben 25-1 bis 25-8 | übernommen | |
| 17 | Mach mit!: Scherzfragen, Bilderrätsel | – | entfällt | Kein passender Baustein |
| 21 | Mach mit!: Berufe-Silbenrätsel | Blatt „Berufe“ (Chip Rätsel) | übernommen | |
| 21 | Mach mit!: Popcorn selbst gemacht | – | entfällt | Kein Sprachthema |
| 25 | Mach mit!: Tiere von A bis Z, Schulwitz | – | entfällt | Kein Baustein |
| 29 | Mach mit!: Mini-Sudoku, Balltricks | – | entfällt | Kein Sprachthema |
| 33 | Mach mit!: Märchenraten | – | entfällt | Kein Baustein |
| 37 | Mach mit!: Buchstaben vertauscht | Blatt (Chip Rätsel) | übernommen | |
| 37 | Mach mit!: Türschild basteln | – | entfällt | Basteln |
| 41 | Mach mit!: Geräusche sammeln, In einem Strich | – | entfällt | Kein Sprachthema |
| 45 | Mach mit!: Den Zwilling suchen, Hokuspokus | – | entfällt | Bild/Experiment |
| 49 | Mach mit!: Blumenexperiment, Heißer Punsch | – | entfällt | Experiment/Rezept |
| 53 | Mach mit!: Treppenrätsel | Blatt (Baustein kreuzwort) | übernommen | |
| 53 | Mach mit!: Im Watschelgang | – | entfällt | Bewegungsspiel |
| 57 | Mach mit!: Mandala, Was ist das? | – | entfällt | Malen/Bild |
| 61 | Mach mit!: Schokobananen, Eislaterne | – | entfällt | Rezept/Basteln |
| 65 | Mach mit!: Farbenspiel | – | entfällt | Bild |
| 69 | Mach mit!: Wer tut was?, Was ich an mir mag | – | entfällt | Bild/Gesprächsanlass |
| 73 | Mach mit!: Rätselkamm | Blatt (Chip Rätsel) | übernommen | |
| 73 | Mach mit!: Für Tänzerinnen und Tänzer | – | entfällt | Bewegung |
| 76 | Mach mit!: Fühlkiste | – | entfällt | Basteln |
| 79 | Mach mit!: Reiseziele, Suchbilder | – | entfällt | Bild |
| 83 | Mach mit!: Noch mehr Theater | Blatt (Chip Rätsel) | übernommen | |
| 83 | Mach mit!: Fingertheater | – | entfällt | Basteln |
| 86 | Mach mit!: Zwei gehören zusammen, Blitzschnelles Windlicht | – | entfällt | Bild/Basteln |
| 89 | Mach mit!: Gedicht versteckt | Blatt (Chip Rätsel) | übernommen | |
| 89 | Mach mit!: Tiere am laufenden Band | – | entfällt | Bild |
| 93 | Mach mit!: Regenstab basteln | – | entfällt | Basteln |
| 97 | Mach mit!: Quiz | – | entfällt | Wissensquiz |
| 101 | Mach mit!: Wetter-Silbenrätsel, Regengedicht | zwei Blätter (Chip Rätsel) | übernommen | |
| 105 | Mach mit!: Fahrradspiel, Scharf nachgedacht | – | entfällt | Spiel/Bild |
| 109 | Mach mit!: Was passt zu diesem Schuh?, Milchshake | – | entfällt | Bild/Rezept |
| 110–112 | Lösungen | Lösungsfeld jeder Kurzaufgabe | übernommen | |
| 113 | Werbung des Verlags | – | entfällt | Keine Lerninhalte |

## 5. Ohne Beleg

Stellen auf den Deutsch-Themenseiten (`inhalte/deutsch/*.md`), die zu den Duden-Themen gehören, aber keinen Buchbeleg `[[gsg/ssf/gwb/mmg …]]` tragen. Nur Liste, nichts geändert. Zeilen sind die Zeilen im Stand dieses Branches.

**Ausdrücklich `[[ohne Beleg]]`**

| Seite | Zeile | Stelle |
|---|---|---|
| nomen | 51 | „Im Unterricht“ |
| adjektive | 32 | „Adjektive beim Schreiben“ |
| verben | 35 | Aktiv/Passiv (steht unter einer Überschrift mit Beleg gsg 48–49) |
| verben | 53 | „Verben im Unterricht“ |
| pronomen | 14 | „Stellvertreter und Begleiter“ |
| pronomen | 37 | „Höflichkeitsform und Ersatzprobe“ |
| kleine-wortarten | 42 | „Im Unterricht“ |
| wortfamilien | 16 | Absatz unter „Wortfamilie“ (gsg 73) |
| satzglieder | 52 | „Proben im Unterricht“ |
| satzarten | 38 | „Satzgrenzen und Wirkung“ |
| satzgefuege | 58 | „Im Unterricht“ |

**Themenseiten, die zu ssf/gwb gehören, aber gar keinen Duden-Beleg haben** (der Plan 4.2 sah ssf/gwb-Quellen vor)

| Seite | Zeilen ohne Beleg |
|---|---|
| woerterbuch | 12, 15–19, 22, 25 |
| grossschreibung | 11–15, 18, 20, 23, 26 |
| doppelkonsonant-dehnung | 11, 14, 17–21, 24, 27, 30 |
| s-laute | 12–15, 17, 20, 23, 26 |
| satzzeichen | 11, 14–16, 18, 21, 24–27, 29 |
| kreatives-schreiben, schreibprozess | viele Zeilen (nicht Duden-Thema, der Vollständigkeit halber) |
| rechtschreibstrategien | 13, 16–19 („Die vier Grundstrategien“), 32, 35 |

Allgemein tragen die Abschnitte „Typische Fehler“, „Für Kinder“, „Aufgaben“, „Unterrichtsideen“, „Differenzierung“ und „Wortschatz“ keinen Beleg. `[[gwb …]]` kommt in keiner Themenseite vor.

## 6. Widersprüche

Nur belegte Unterschiede. „Portal“ = Themenseite oder Baustein.

| Thema | Buch | Portal / anderes Buch |
|---|---|---|
| Rechtschreibstrategien | ssf S. 4 und gwb S. 202–205: fünf Strategien (Mitsprechen, Nachdenken, Merken, Nachschlagen, Kontrollieren) | Seite rechtschreibstrategien Z. 15–19: „vier Grundstrategien“ (Mitsprechen, Verlängern, Ableiten, Merken), dazu FRESCH; Baustein `strategien` System FRESCH = Schwingen, Verlängern, Ableiten, Merken |
| Strategien, Baustein | ssf S. 33: vier Hinweise (Verlängern, Verwandte suchen, Zerlegen, langen/kurzen Vokal unterscheiden) | System „Duden“ im Baustein zeigt genau diese vier, nicht die fünf von S. 4 |
| Ableiten | ssf S. 28: „verwandte Wörter suchen“ | Portal und Baustein: „Ableiten“ |
| Ortsangabe | gsg S. 100–105: „adverbiale Bestimmung des Ortes/der Zeit/des Grundes/der Art und Weise“; gsg S. 136: „Umstandsbestimmung“ | Baustein `satzglieder`, Inhaltssatz sg: „Ortsangabe/Zeitangabe“ (O, Z); Seite satzglieder: „Ortsangaben“; `bwgs/klasse.js` Z. 28/34: „Umstandsbestimmung/Satzkern/Ergänzung“ |
| Prädikat | gsg S. 138: „Satzaussage“; mmg S. 12: „Satzaussage / Satzkern“ | `bwgs/klasse.js`: „Satzkern“ |
| Satzarten | gsg S. 106, 112, 113: vier Satzarten; Aufforderung endet mit Punkt oder bei Nachdruck mit „!“, Ausrufesatz immer mit „!“ | Baustein `satzzeichen` Modus satzart: drei Spalten (Aussage, Frage, Aufforderung); „!“ zählt als Aufforderung, Beispiele „Das ist ja toll“ sind Ausrufe; Seite satzzeichen Z. 16 „Ausrufezeichen nach Aufforderungen und Ausrufen“ (ohne Beleg) |
| Satzarten (mmg) | mmg S. 10: nur Frage-, Aussage-, Aufforderungssatz | gsg S. 106: vier |
| Zeitformen | gsg S. 43–47: Präteritum (1. Vergangenheitsform), Perfekt | Baustein `zeitformen`: Präsens/Präteritum/Perfekt/Futur; `bwgs/sprache.js` Z. 42: „Gegenwart“, „1. und 2. Vergangenheit“ |
| Zeitformen, Namen | ssf S. 78: „Gegenwart / Vergangenheit (er turnte, er hat geturnt) / Zukunft“; gwb S. 256: „1. Vergangenheit Präteritum, Imperfekt“, „2. Vergangenheit Perfekt“; mmg S. 13: „1. Vergangenheit (Imperfekt)“ | „Imperfekt“ kommt nur in gwb S. 256 und mmg S. 13 vor |
| Perfekt, Erklärung | gsg S. 45: Perfekt, „wenn man über etwas Vergangenes spricht“ | mmg S. 12: Perfekt = „was vor Kurzem passiert ist“ |
| Verb | gsg S. 139: „Tunwort“; ssf/gwb: „Tuwort, Tunwort“ | mmg S. 13: „Tuwort/Tunwort/Zeitwort“ |
| Nomen | gsg S. 137/139: „Namenwort/Substantiv“ | mmg S. 12: „Hauptwort/Namenwort“ |
| Adjektiv | gsg S. 136: „Wiewort“ | mmg S. 11: „Eigenschaftswort/Wiewort“ |
| Adverb | gsg S. 136: „Beiwort / Umstandswort“ | gwb S. 256: „Umstandswort“ |
| Artikel | gsg S. 136: „Begleiter“ | mmg S. 11: zusätzlich „Geschlechtswort“ |
| Silbentrennung | gwb S. 3: trennt „nach Sprechsilben“ (Daten `AB.GWB`) | `silben.js` (Hypher plus Regel „einzelner Anfangsvokal = eigene Silbe“): bei 6 134 Haupteinträgen mit Trennung 5 827 gleich, 307 abweichend. 151 davon wegen Anfangsvokal (gwb „Abend“ S. 8 gegen „A-bend“; „Abenteuer“ S. 8 „Aben-teu-er“ gegen „A-ben-teu-er“). 156 bei Fremd- und Vorsilbenwörtern: Adresse „Ad-res-se“ gegen „Adres-se“; Afrika „Af-ri-ka“ gegen „Afri-ka“; daran „da-ran“ gegen „dar-an“; aneinander „an-ei-nan-der“ gegen „an-ein-an-der“; Chirurg „Chi-rurg“ gegen „Chir-urg“; Café „Ca-fé“ gegen „Café“; April „Ap-ril“ gegen „April“ |
| Fachbegriffe-Werkzeug | Plan Z. 64: Quellen gsg 136–139, mmg 12–13, ssf 78, gwb 256 | Enthalten sind gsg (52 Einträge) und aus gwb nur „Konsonant“, „Synonym“; ssf 78 und mmg 11–13 fehlen |

**Entscheidung zur Silbentrennung (Moritz, 15.12.2026, umgesetzt von WB):** `silben.js` wird **nicht** auf die gwb-Trennung umgestellt. `silben.js` und die Silbenbögen arbeiten mit **Sprechsilben** (Schwingen, Mitsprechen): Dort ist ein einzelner Anfangsvokal eine eigene Sprechsilbe („A-bend“), und das ist für die Bögen richtig. Das Wörterbuch zeigt dagegen die **Trennstellen für die Schrift** („Abend“ ohne Trennung, „Aben-teu-er“, „Ad-res-se“), also wo man am Zeilenende trennen darf. Beides ist richtig und dient verschiedenen Zwecken; die 307 Abweichungen sind deshalb kein Fehler. Die gwb-Trennung (`AB.wb(wort).trennung`) soll nur dort verwendet werden, wo es um das **Trennen am Zeilenende** geht; ein solcher Baustein/Modus existiert bisher nicht (Stand: keiner im Code gefunden), `AB.wb` ist dafür vorbereitet.

Kein Widerspruch: Die zehn Nachschlageaufgaben ssf S. 53/54 (Lösungen S. 70–77) stimmen mit den gwb-Seitenzahlen überein (fliegen S. 54, sehen S. 145, treten S. 167, sitzen S. 148, waschen S. 187, frieren S. 56, fangen S. 51, vergessen S. 176, Zimt S. 197, Stern S. 155).

## 7. Offene Entscheidungen für Moritz

1. **Strategien vereinheitlichen.** Soll Seite und Baustein `strategien` auf die fünf Strategien von ssf S. 4 / gwb S. 202–205 umgestellt werden, mit einer Zuordnungstabelle FRESCH ↔ Duden (Entscheidung E2 im Plan; fehlt)? Der Absatz „Die vier Grundstrategien“ ist ohne Beleg. Das System „Duden“ im Baustein zeigt nur die vier Punkte von S. 33.
2. **Merksätze für Bausteine ohne Merkkasten:** `rede`, `satzzeichen` (Komma), `strategien`, `woerterbuch`, `abc`, `rechtschreibung` (Verlängern/Ableiten). Mögliche Buchformulierungen: ssf S. 18–19 und 23–29 (Nachdenken), gwb S. 5–7 und 202–205. Ich schlage Texte vor, sobald du die Quelle bestätigst; erfunden wird nichts.
3. **Satzarten:** Soll der Baustein `satzzeichen` eine vierte Spalte „Ausrufesatz“ nach gsg S. 106/112/113 bekommen? Dann auch Seite satzzeichen Z. 16 anpassen. **Erledigt (SA):** Baustein `satzzeichen`: Satzart je Satz (3. Stelle), Feld „Satzarten“ vier/drei, Seite satzzeichen nach gsg S. 106/112/113.
4. **Bezeichnungen:** „Ortsangabe/Zeitangabe“ im Baustein gegen „adverbiale Bestimmung des Ortes/der Zeit“ (gsg S. 100–105); „Satzkern“ (BWGS) gegen „Satzaussage“ (gsg); Vergangenheits-Namen (1./2. Vergangenheit gegen Präteritum/Perfekt). Soll das Portal bei den Buchbegriffen bleiben und die Alternativnamen nur im Fachbegriffe-Werkzeug zeigen? **Erledigt (SA):** Felder „Bezeichnungen“ (satzglieder) und „Zeitformen benennen“ (zeitformen); Prädikat im Buchmodus „Prädikat (Satzaussage)“.
5. **Fehlende Satzquellen:** Pronomen ersetzen, Fälle, Haupt-/Nebensätze verbinden, Relativsatz, indirekter Fragesatz, bestimmter/unbestimmter Artikel, Adjektiv-Endungen, Grund und Art und Weise bei der adverbialen Bestimmung. Sollen daraus Bausteine/Modi mit Satzquelle entstehen? Dazu: Bildergeschichten aus gsg (noch offen).
   **Erledigt (FA, Branch duden-fa):** als Modi ohne neue Bausteinzeile, Datei `js/blatt/bausteine-deutsch7.js`: Nomen „Vier Fälle“/„Fall bestimmen“ (Artikel, Adjektiv, Possessiv-/Demonstrativ-/Personalpronomen), Lückentext aus gsg (Artikel, Adjektiv-Endungen, Pronomen, Bindewörter, Relativpronomen, Fragewort), Im Text markieren (Haupt-/Nebensatz, Bindewort, Relativpronomen, Fragewort), Sätze umschreiben (indirekter Fragesatz). Bildergeschichten: gsg hat nur Einzelbilder mit Sprechblasen, keine Bildfolgen – nicht gebaut.
6. **ssf-Lücken (erledigt, WB):** gebaut sind S. 23, 46, 50, 56, 57 als Blätter. – Ursprüngliche Frage: S. 23 (nicht dokumentiert), S. 46 (ohne Grund), S. 50, S. 56–57 (Grund schwach) sind mit `gwb.js` baubar. Bauen oder Begründung eintragen?
7. **Wörterbuch-Ausbau (erledigt, WB):** `AB.wb`, vier neue Modi, Feld „Wörterbuch“, Silbentrennung bleibt getrennt (Abschnitt 6). – Ursprüngliche Frage: `AB.wb(wort)` (Artikel, Mehrzahl, Trennung für eigene Wörter), Modi aus gwb S. 5–7, Feld „Wörterbuch: Duden / ohne Seitenzahlen“. Silbentrennung: `silben.js` oder gwb-Trennung (307 Abweichungen, Abschnitt 6)? Stichprobe von 200 Einträgen mit Fehlerquote steht nirgends dokumentiert.
8. **(erledigt, WB)** **Karte „Verbformen-Tabelle“** (gwb S. 216–222; Daten sind vollständig) und **Wortspeicher „Wortfeld“** für `umschreiben`/`schreibplan` (gwb S. 208–215): bauen?
9. **Fachbegriffe erweitern** um ssf S. 78 und mmg S. 11–13 (Alternativnamen, Imperfekt, Umlaut, Doppellaut), mit Link zur Themenseite und Lehrplan-Reihenfolge?
10. **Lernkartei-/Merkzettel-Vorlagen** (ssf S. 36–41) und die **fünf Strategie-Zeichen** (Plan Z. 70): bauen oder streichen?
11. **Pfeilbeschriftungen** im Modus „Mit Beweis“ („kommt von“, „Mehrzahl bilden“, „Vergleichsstufe bilden“, „also“) sind fest im Code; ein Übersetzungstreffer in `sprachen-*.js` wurde nicht gefunden, die Prüfung `sprachen_pruefen.py` meldet trotzdem „Alles übersetzt.“. Bitte in der Oberfläche prüfen, ob sie in Fremdsprachen deutsch bleiben. **Erledigt (SA):** Pfeiltexte und „also“ werden übersetzt (AB.uebersetze), `AB.festeTexte` wird von `sprachen_pruefen.py` geprüft.
12. **Kurzaufgaben (mmg):** Aufgaben, die genau einem vorhandenen Format entsprechen, sind nicht zusätzlich als dieses Format einfügbar (Plan Z. 132/149). Die 17 Aufgaben „Wortfamilien und Wortfelder“ landen alle in „Sprache untersuchen“ (Plan: „je nach Aufgabe“). Ebenfalls fehlt die Spielidee „Ich sehe etwas, was du nicht siehst“ (mmg S. 10).
13. **Konkreta/Abstrakta (gsg S. 9), Wortartwechsel (S. 82), Genitivobjekt (S. 98–99):** Baustein-Modus bauen oder bei „teilweise“ belassen? **Teilweise (SA):** Genitivobjekt, Grund, Art und Weise im Baustein `satzglieder` samt gsg-Sätzen; Konkreta/Abstrakta und Wortartwechsel bleiben offen.
    **Erledigt (FA):** Konkreta/Abstrakta als Sortieren-Art, Wortartwechsel (S. 82) als Quelle im Modus „Wörter umbilden“ von Wortbausteine; Genitivobjekt siehe SA.
