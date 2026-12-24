# Material Emily („0 Bedenkenlos nutzbar“) einarbeiten – Plan

> Stand 16. Dez. 2026 · **freigegeben** (Entscheidungen unten in Abschnitt 8).
> Gesichtet: alle 29 Dateien aus „Material Emily › 0 Bedenkenlos nutzbar“, Seite für Seite (Seiten gerendert, Scans per OCR gelesen, Rechnungen nachgerechnet, Mal-Busse und Würfelgebäude per Skript gelöst). Andere Ordner in „Material Emily“ wurden nicht geöffnet.
> Fehlerliste der Quellen und die Literatur aus VL 5: `plan/MATERIAL_EMILY_OFFEN.md`.
> Vorgehen bei der Umsetzung: `FACHBUCH_VORGEHEN.md`, `ORDNUNG_BAUSTEINE.md`, `KLASSENLEBEN_FORMAT.md`, `TAFELTOOL_PLAN.md`.

## 0. Auf einen Blick

★★ = trägt viel · ★ = ergänzt gezielt · ○ = nur Druckseiten/Einzelnes · ✗ = nicht ins Portal

| Kürzel | Werk | Bewertung | wohin vor allem |
|---|---|---|---|
| `pkhmk` | PIKAS: Mathekonferenzen (Info-Papier + Material, 2017) | ★★ | Klassenleben › Kooperative Lernformen, Druckmaterial, Tafeltool, Mathe-Themen |
| `mrdk` | Matherad 3/4 Didaktischer Kommentar (Klett 2020, Leseprobe) | ★★ | Stundeneinstiege/Warming-ups, Methoden, Sachinfo Rechentricks, Würfelgebäude, Symmetrie |
| `mrkm` | Matherad 3 KV 1–4 Mathekonferenz (Klett 2020) | ★ | Druckmaterial Mathekonferenz, Tafelkarten |
| `mrrt` | Matherad 3 KV 43–44 Rechentricks (Klett 2020) | ○ | Druckseiten, Aufgabenideen halbschriftlich |
| `mia4` | Mia fährt den Mal-Bus 1 (Emrich) | ★★ | **neues Format Mal-Bus** (Rechentabelle), Einmaleins |
| `mia3` | Mia rechnet Mal mit großen Zahlen (Emrich) | ★ | Mal-Bus mit Zehnerzahlen, zahlenraum-1000 |
| `mia1` | Mia rechnet Mal mit 2 und 4 (Emrich) | ○ | Druckseiten (ohne Fehlerseite) |
| `miag` | Mia rechnet mit Geld (Emrich) | ○ | Druckseiten (ohne veraltete Geldseite) |
| `bwm` | Betzold: Bewegte Mathematik (Handreichung) | ★ | Klassenleben › Lernspiele Mathematik (Kl. 1), Sammel-Auswahl |
| `brs` | Betzold: Schüler-Rechen-Set (Handreichung) | ○ | 2–3 Unterrichtsideen Zahlzerlegung |
| `rsg` | Rico Schnabel Geometrie (Mildenberger Leseprobe) | ○ | Druckseiten Symmetrie, Körper |
| `zbt` | Zebra: Tipps für Bildergeschichten (Klett 2026, Tafelkarten) | ★★ | erzaehlung-schreiben, **Tafeltool**, Druck |
| `zbfo`/`zbfs` | Zebrafanclub KV „Bildergeschichte ordnen“ / „planen und schreiben“ (Klett 2025) | ★ | Bildersatz für Baustein „Bildergeschichte“, Druckseiten |
| `rsl` | Lesen mit Rico Schnabel 9–11 (Mildenberger Leseprobe) | ★ | Sachtexte/Anleitungen, Hebel-Bildergeschichte, Druckseiten |
| `flh` | Das Förderheft Lesen 3 (Mildenberger Leseprobe) | ★ | Lesetraining (Blitzlesen), Vorlage „Wort zu viel“ |
| `khm` | Heitmann: Lernwerkstatt Märchen, Fabeln & Sagen (Kohl 2008) | ★ | Märchenrätsel-Spiel, Vorlesespiele, Fabeln ordnen – vieles **nicht** |
| `thi` | Thiele: Das Bilderbuch (in Lange 2013) | ★★ | Sachinfo Bilderbuch (Deutsch), Didaktik-Bezug |
| — | VL 5 Erstleseliteratur (Uni Erfurt, Folien) | ✗ zitierfähig | nur Wegweiser → Literaturliste in `MATERIAL_EMILY_OFFEN.md` |
| `gvs` | DSGV: Geld verstehen, Schülerheft GS 3–4 (2025) | ★★ | konsum-werbung, geld, Druckseiten, Bausteine |
| `bhb` | Betzold: Lebenszyklus Honigbiene (Handreichung) | ○ | höchstens Strichzeichnung – Text hat Fehler |
| `hdk` | bpb/Hanisauland: Plakat „Herzlich willkommen in Deutschland!“ (2022) | ★ | Druck (Plakat), Bundesländer – **Thema fehlt** (Frage) |
| `kws` | Musikpiraten: Kinder wollen singen (2011, gemeinfrei) | ★ | Klassenleben › Lieder und Verse, Jahreskreis, Tafeltool |
| `mue` | 77 motivierende Unterrichtseinstiege für die Grundschule (Verlag an der Ruhr) | ★ | Klassenleben (Kugellager, Placemat, ABC, Vier Ecken …), Tafeltool-Spiele |
| — | forscher – Magazin für Neugierige, Herbst 2023 (BMBF) | ✗ | **KI ausdrücklich eingesetzt** (S. 2, 12–15) → nach deiner Regel aussortieren |
| — | Mit KI die Umwelt entdecken (Coding For Tomorrow/Vodafone Stiftung) | ✗ | **KI-Bilder sehr wahrscheinlich** (S. 24, 32, 34) + mehrere Sachfehler → aussortieren (Frage) |

Kürzel sind frei (gegen `literatur.json` geprüft).

## 1. Grundsätze für die Umsetzung

- **Nur Belegtes**, Merksätze/Fachbegriffe/Aufgabenstellungen **wörtlich** aus der Quelle, „S.“-Verweise je `###`-Abschnitt gebündelt. Fehlerhafte oder veraltete Stellen kommen nicht ins Portal (stehen in `MATERIAL_EMILY_OFFEN.md`).
- **Ablage:** alle Quell-PDFs als **Lesefassung** (`tools/pdf_lesefassung.py`, 150 dpi) unter `literatur/<fach>/<kürzel>.pdf`, Feld `pdf` + `lizenz` (wo vorhanden) in `literatur.json`; „S.“ öffnet den eingebauten Reader. Vorher Repo-Größe prüfen (Pages-Seite < 900 MB). Bei Heft-Broschüren (Mia: A5-Heft im Broschürendruck, 2 Heftseiten je A4) die Lesefassung **in Heftreihenfolge** neu sortieren, damit „S.“ auf die richtige Heftseite führt.
- **Druckseiten** (Material-Pop-ups `[[mat <kürzel>:<nr>]]`, `bilder/material/`): aus dem **Original**, volle Qualität, verlustfrei – nie aus der Lesefassung. Erst Druckseiten und Bilder erzeugen, dann die Lesefassung ablegen.
- **Bilder** als WebP, ohne Rahmen und ohne Bildunterschrift, nur reine Illustration; **keine Fotos mit Kindern**, keine Produktfotos, keine Buchillustrationen fremder Bilderbücher.
- **Klassenleben** nach `KLASSENLEBEN_FORMAT.md` (überarbeiten erlaubt, „Geändert“ ausfüllen, Ausscheide-Spiele mit Variante ohne Ausscheiden, keine unbelegten Wirkversprechen), immer mit **Für die Kinder** → Tafelansicht, im Tafeltool hinzufügbar; Spiele mit Druckvorlage ganz/halb/Viertelseite.
- **Bausteine** nur, wo es wirklich etwas hergibt; einsortiert nach `ORDNUNG_BAUSTEINE.md`, jede Quelle im Baustein-Verzeichnis mit Kurzbeschreibung + Inhaltsverzeichnis.
- Am Ende jeder Etappe: Rundgang und Fachliteratur-Tabelle aktualisieren, jede geänderte Seite per Screenshot prüfen (Desktop, Handy, Seitenleiste eingeklappt) und dir schicken.

## 2. Die Dateien im Einzelnen

### Mathematik

#### `pkhmk` PIKAS: Mathekonferenzen (Info-Papier S. 1–6, Material S. 7–20) ★★
- **Thema/Lehrplan:** fachübergreifende Methode, im Lehrplan unter prozessbezogenen Kompetenzen „Kommunizieren/Argumentieren“ (TH, HE, LSA), ab Kl. 1.
- **Infos:** Ziele, Doppelfunktion, Voraussetzungen (ergiebige Aufgabe, ab Kl. 1), Ablauf Ich–Du–Wir, Gruppenbildung (Anmeldeliste, Wäscheklammer, 3 Kinder), Rollen in zwei Varianten (Leiter/Schreiber/Zeitwächter bzw. „Chefkind“ mit Ablaufplan), Konferenzregeln, Protokoll, Fishbowl, Wir-Phase – S. 1–6.
- **Klassenleben:** ein Eintrag **„Mathekonferenz“** (Kooperative Lernformen) mit So geht's, Für die Kinder (Regeln + Rollen), Varianten (Rollen Var. 1/2, Fishbowl), Tipps (Kurz-/Normalfassung), Wozu, Grenzen. Zusätzlich belegt durch `mrdk` S. 18–19 und `mrkm`.
- **Druckseiten (alle stark):** S. 7 Leitfaden-Plakat, S. 8–9 Anmeldelisten, S. 10 Tischschild „Bitte nicht stören!!“, S. 11/12 Tipps (Kurz/Normal), S. 13–15 Rollenkarten + Anheft-Schilder Var. 1, S. 16–18 Chefkind-Karten, Regeln, Schilder Var. 2, S. 19 Ablaufplan, S. 20 Protokoll.
- **Tafeltool:** Tafelkarte „Mathekonferenz“: Ablauf in Schritten zum Weiterklicken + Rollen + Satzanfänge, dazu der vorhandene Timer (Zeitwächter).
- **Nicht:** Fotos S. 1 (Kinder), Kinderhandschrift S. 6; Beispielsatz S. 6 mit Grammatikfehler.
- **Bestand:** `rechnen-bis-100` (Z. 103), `zahlenmauern` (Z. 81), `geld` (Z. 104), `sachaufgaben` (Z. 130), `einspluseins` (Z. 115, ohne Beleg) nennen Mathekonferenzen nur kurz → dort **auf den Klassenleben-Eintrag verlinken**, die Zeile in `einspluseins` bekommt damit einen Beleg. Nichts doppelt.

#### `mrdk` Matherad 3/4 Didaktischer Kommentar (Brand, Brassat & Hitzel, Klett/vpm 2020; Internet-Leseprobe, gedruckte S. 1–7, 10–19, 23–26, 30–61, 128–162, 231–243, 272–279) ★★
- **Klassenleben › Stundeneinstieg** (Kl. 3/4, „Warming-up“ S. 25–26, 32, 41, 130, 144) – ausgewählt, was ohne Matherad-Material geht und nicht schon da ist:
  - **Mr. X** (Zahl erraten mit höchstens 10 Ja/Nein-Fragen; Variante am Tausenderleporello/Zahlenstrahl) – Zahl und Wort des Tages
  - **Zahlendetektiv** (Zahl untersuchen) – mit `zahlenraum-1000` „Zahl unter der Lupe“ abgleichen, dort nur verlinken
  - **Rechentrickforscher** (eine Aufgabe, Kinder suchen Tricks; Beispiel 742 + 7)
  - **Schnellgucken** (Anzahl/Zahldarstellung kurz zeigen) – Kopfrechen-Blitz
  - **Blubbzahlen / Zählen mit Blubb** (Zählen, bei Vielfachen bzw. einer Ziffer „Blubb“) – Kopfrechen-Blitz
  - **Fliegenklatschen** (Ergebniszahlen an der Tafel abklatschen) – Kopfrechen-Blitz
  - **Richtig oder falsch mit Daumenkarten**, **Zahlendiktat**, **Schätzübungen**
  - „Aufgabe des Tages“ gibt es als „Malaufgabe des Tages“ in `einmaleins` → nur ergänzend belegen, kein neuer Eintrag.
- **Klassenleben › Kooperative Lernformen:** **Think-Pair-Share / Ich-Du-Wir** und **Lerntempoduett** (S. 18), Mathekonferenz-Ablauf (S. 18–19, zusammen mit `pkhmk`).
- **Sachinfo (wörtlich, mit S.):**
  - Rechentricks (Zwerg/Riese, 9er/90er/900er-Trick, „Nah beim Hunderter/Tausender“) und die Haltung „angeboten, nicht vorgesetzt“ – S. 16 → `halbschriftlich`, `zahlenraum-1000`.
  - Schriftliche Addition (Sprechweise) und Subtraktion (Abziehen mit Entbündeln, Auffüllen, je Sprechweise) – S. 16–17 → `schriftliche-addition`, `schriftliche-subtraktion` (Abbildung S. 17 hat einen Rechenfehler → nur Text).
  - Verbalisierung, Offene Aufgaben – S. 17–18 → Didaktik-Abschnitte von `halbschriftlich`/`sachaufgaben`.
  - Würfelgebäude: Bauregeln, Rücken-an-Rücken-Bauen, 4 Würfel → 15 Gebäude, 3×3×3 ergänzen, Schrägbild in 3 Schritten – S. 235–237 → `wuerfelgebaeude` (15 nachgerechnet: stimmt, wenn spiegelbildliche Gebäude verschieden zählen – so in der Sachinfo erklären).
  - Symmetrie (Faltschnitte im Kopf, zwei Achsen, Satzanfänge) – S. 238–241 → `symmetrie`; Parkettierung S. 242 nur ohne den widersprüchlichen Satz → `vergroessern-parkette`.
  - Geodreieck/Zirkel (Parallele, rechter Winkel, Zirkelregeln, Radius/Durchmesser) – S. 272–279 → `geodreieck-zirkel` (nur Sätze ohne Tippfehler bzw. mit Rückfrage).
  - Sachaufgaben täglich (Beispiele S. 26) → `sachaufgaben` Unterrichtsideen.
- **Tafeltool:** „Fliegenklatschen“ als Tafelkarte (Zahlen verstreut, Antippen färbt) und „Mr. X“ (Zahlenstrahl/Hundertertafel, Bereich eingrenzen per Tipp) – nur, wenn das Tafeltool solche Karten schon kann; sonst als Idee in `TAFELTOOL_PLAN.md`. **Kein Würfel-Werkzeug** (Zahlen würfeln bleibt mit echten Würfeln).
- **Nicht:** Fotos (Klassenraum, Hände), verkleinerte Arbeitsbuchseiten, alles mit „KV XX“-Platzhaltern, die Sätze zur Zahlschreibung ab Million (falsch), S. 17 Abbildung 802 − 345 (Rechenfehler).

#### `mrkm` Matherad 3 KV 1–4 Mathekonferenz ★ / `mrrt` KV 43–44 Rechentricks ○
- `mrkm`: KV 1 Schritte, KV 2 Anmeldeliste, KV 3 Rollenkarten G/Z/P + Satzanfänge (Legende aus `mrdk` S. 19), KV 4 Protokoll → **Druckseiten** neben den PIKAS-Seiten (zwei Varianten zur Wahl); Satzanfänge wörtlich in den Klassenleben-Eintrag. Rechenwege auf den Karten geprüft ✓.
- `mrrt`: KV 43/44 (Ergänzen zum Hunderter, Nah beim Hunderter, 90er-Trick, Zahlenkarten-Rätsel 251, Rechenkette = 657) ✓ → **Druckseiten** in `halbschriftlich`/`zahlenraum-1000`. Kein neuer Baustein (Ergänzen und Rechenketten sind vorhanden).

#### `mia4` Mia fährt den Mal-Bus 1 ★★ · `mia3` Mia rechnet Mal mit großen Zahlen ★ · `mia1` Mal mit 2 und 4 ○ · `miag` Mia rechnet mit Geld ○
- **Neues Aufgabenformat „Mal-Bus“** (2×2-Malkreuz: Randzahlen oben/links, Produkte innen). Gibt es im Portal noch nicht. Umsetzung als **neue Modi im Baustein „Rechentabelle“** (hat schon ·, oben/links) statt eines eigenen Bausteins:
  1. Produkte innen gesucht (S. 2–3), 2. Randzahlen gesucht (S. 4–5), 3. gemischt „Kreuz und quer“ (S. 6–7), 4. „Zahlen verloren“: 8 Zahlen vorgegeben, einsetzen (S. 10–11), 5. „Eine Zahl fehlt“ (S. 12–14).
  - Generator prüft **Eindeutigkeit** (Löser wie `/home/claude/scripts/malbus.py`) – die mehrdeutigen Busse von S. 8–9 werden nicht nachgebaut, der unlösbare Bus von S. 10 auch nicht.
  - Zahlenbereiche: Einmaleins (Kl. 2/3) und Einmaleins mit Zehnerzahlen 20·4, 30·6 … (`mia3`, Kl. 3).
  - Aussehen: schlicht wie die Rechentabelle (Farbe abschaltbar, keine Bus-Grafik nötig); Name im Editor „Mal-Bus (Malkreuz)“.
- **Themenseiten:** `einmaleins` Abschnitt Übungsformate + Unterrichtsidee „Mal-Bus“ mit `[[mia4 2–14]]`; `zahlenraum-1000`/`halbschriftlich`: Einmaleins mit Zehnerzahlen, Erst klein dann groß (Stellenwerttafel) `[[mia3 …]]`.
- **Druckseiten:** `mia4` S. 2–9, 11–14 (S. 10 nicht: unlösbarer Bus); `mia3` alle außer der Rechenmarathon-Seite (Tippfehler „–“ statt „=“); `mia1` alle außer Heft-S. 10 („12 : 2 = 20“ vorgedruckt); `miag` ohne S. 1 (Geldscheine der 1. Serie, veraltet) und ohne S. 6/8 („Rechne diese Aufgaben auf“). → `mia1`/`miag` bringen gegenüber dem Bestand (`einmaleins`, `geld` mit vielen PIKAS-Belegen) wenig Neues – nur als Druckseiten.
- **Nicht:** Wettrennen auf Zeit (`mia1`) als Idee nicht übernehmen; Mia-Figur nicht als Galeriebild.

#### `bwm` Betzold: Bewegte Mathematik ★
- **Klassenleben › Spiele › Lernspiele Mathematik / Bewegungsspiele** (Kl. 1, Schulanfang): **Auswahl von etwa 10–12 Spielen**, die ohne die Betzold-Produkte gehen (Seilsprünge zählen, Knoten zählen, Zählende Hüpfschlange, Zahlen fühlen, Formen mit Seil/Kreide, Körper-Suche, Würfelaugen erkennen, Gruppen bilden auf Zuruf, Dosen werfen, Bewegungs-Rallye, Zahlen verdoppeln, Nachbarn finden), umgeschrieben nach den Klassenleben-Regeln: kein Ausscheiden („Der Letzte setzt aus“ → Variante ohne), kein „wie ein Soldat“, kein „Gefängnis“, Barfuß/Augenbinde nur freiwillig mit Sicherheitsregel.
- Form: einzelne Karten **oder** ein Sammel-Eintrag „Bewegte Mathematik (Kl. 1)“ – siehe Frage 6.
- **Themen:** `zahlen-bis-20`, `zahlzerlegung`, `ebene-figuren` je 1–2 Unterrichtsideen mit `[[bwm S]]`, wo es passt.
- **Nicht:** Fotos (Kinder, Produkt), Spiele mit Zahlenmatten/nummerierten Kegeln/Fühlsäckchen-Set, die Aussage „simultan bis 5“.

#### `brs` Betzold: Schüler-Rechen-Set ○
- Elternratgeber-Ton, Produktbeigabe, fachlich unscharf (Zählbegriff, „simultan bis 5“). Brauchbar nur: Schüttelbox-Zerlegung mit Satzmuster „Das Ganze / die Teile“ und Steckwürfel-Muster mit Fehler finden → je eine Unterrichtsidee in `zahlzerlegung` bzw. `muster-folgen`. Keine Druckseiten (Zahlenkarten-KV ist schlechter als der Bestand).

#### `rsg` Rico Schnabel Geometrie (Leseprobe) ○
- **Druckseiten** Kl. 1 S. 44–46 (Faltschnitt ↔ Figur, symmetrisch ergänzen, spiegelgleich legen) → `symmetrie`; Kl. 2 S. 26–27 (Ecken rot, Kanten blau) → `koerper`.
- Faltschnitt-Zuordnung als Baustein: nein – `symmetrie` hat schon Faltschnitt-Material (PIKAS); keine neue Sachinfo.

### Deutsch

#### `zbt` Zebra: Tipps für Bildergeschichten (Daub & Senst, Klett 2026, 18 Tafelkarten A4 quer) ★★
- **Thema:** `erzaehlung-schreiben` (Kl. 2–4), Lehrplan Schreiben: Texte planen/schreiben/überarbeiten.
- **Infos:** neuer Abschnitt „Bildergeschichten schreiben“ mit den 16 Tipps **wörtlich** (Sieh dir alle Bilder genau an. · Wer ist zu sehen? … · Finde eine passende Überschrift. Sie soll neugierig machen.) `[[zbt 3–18]]`, gegliedert in Vorbereiten – Schreiben – Abschluss (Gliederung nur als Zwischenüberschrift, Text wörtlich). Der Satz „Schreibe in der 1. Vergangenheit. (Präteritum)“ passt zu `erzaehlung-schreiben` (Präteritum).
- **Tafeltool:** die 16 Tipp-Karten als **Tafelkarten** (einzeln oder als Leiste an den Rand), Bildgrafiken (Lupe, roter Faden, Sprechblase) aus dem Original.
- **Druckseiten:** alle 18 Seiten (A4 quer) als Pop-up „Tafelkarten Bildergeschichte“.
- **Bestand:** `erzaehlen` hat Bildergeschichten mündlich `[[sks 78]]` → Verweis; `erzaehlung-schreiben` hat bisher kein `buch:` → bekommt erste Belege.

#### `zbfo` / `zbfs` Zebrafanclub KV „Eine Bildergeschichte ordnen“ / „… planen und schreiben“ (Junklewitz, Klett 2025) ★
- **Bilder:** die 4 Collage-Bilder („Ein Tannenbaum für das Weihnachtsfest“) sauber ausschneiden → **Bildersatz für den vorhandenen Baustein „Bildergeschichte“** (Modi schreiben/Stichwörter/ordnen/malen) und für „Geschichte ordnen“ (Text-Abschnitte ↔ Bilder; Texte wörtlich, ohne die verratende Überschrift im 3. Kasten – siehe Frage 9).
- **Druckseiten:** beide KV.
- **Themen:** `erzaehlung-schreiben` Aufgaben/Unterrichtsideen; `jahreskreis` Winter (Verweis).
- **Nicht:** „Gib den Kindern Namen“ als Tipp (auf den Bildern nur ein Kind).

#### `rsl` Lesen mit Rico Schnabel 9–11 (Leseprobe, silbiert) ★
- **Themen:** `sachtexte` bzw. `lesestrategien` (Anleitungen/Rezepte lesen: Karotten-Apfel-Salat S. 18–19, Zaubertrick S. 28–29, Katze falten S. 20–21), `hebel` (Bildergeschichte Rico und Rita mit 8 Bildern ↔ Textabschnitten S. 22–23 – `hebel` hat noch kein `buch:`), `kochen` (Rezept: nur Verweis, Rezeptblock nur wenn Mengen vollständig angegeben sind).
- **Druckseiten:** alle 8 Heftseiten (silbiert, Kl. 3).
- **Nicht:** Rico-Figur als Galeriebild.

#### `flh` Das Förderheft Lesen 3 (Leseprobe) ★
- **Baustein „Lesetraining“:** neuer Modus **„Blitzlesen-Liste“** (Wörter in Spalten, Silben grau/schwarz, 3 Runden mit Zeitfeldern), Wortliste S. 39 wörtlich als Vorlage.
- **Baustein „Markieren“ (Vorlage „Wort zu viel“, gibt es schon):** die 20 Sätze von S. 63 als zusätzliche Vorlage (geprüft: je Satz genau ein überzähliges Wort).
- **Themen:** `lesen-lernen` (Blitzlesen steht dort ohne Beleg → Beleg `[[flh 39, 63]]`).
- **Druckseiten:** S. 39, 63.

#### `khm` Heitmann: Lernwerkstatt Märchen, Fabeln & Sagen (Kohl 2008, Kl. 4–7) ★ mit großen Einschränkungen
- **Brauchbar:**
  - **Märchenrätsel-Spiel** (36 Karten Inhalt ↔ Titel, S. 5–13, geprüft bis auf die fehlerhaften Titelkarten) → Klassenleben › Lernspiele Deutsch (Spielregeln + Varianten Memory) und Druckseiten **ohne** die Karten mit Fehlern (Schwefelhölzer, Hase und Igel, Kalif Storch …) – oder die Karten im Portal neu setzen mit korrigierten Titeln (Frage 7).
  - **Drei Vorlesespiele** (Lesekönig, Wörter raten, Fehler-Spiel, S. 18) → Klassenleben › Lernspiele Deutsch; `vorlesen` Verweis.
  - **Fabeln ordnen:** Löwe und Maus (10 Sätze, S. 33) → Baustein „Geschichte ordnen“ als Vorlage; Rabe und Fuchs (S. 34) nur nach Tempus-Korrektur (Frage 7).
  - **Zettelmethode** (S. 32) → `maerchen` Unterrichtsidee.
- **Nicht:** Das kalte Herz (Gewalt), Krabat (Suizidversuch), Hasen und Frösche (Suizid-Motiv), Ronja-Inhaltsangaben, Des Kaisers neue Kleider (modernisiert, Fehler), Lösungsseiten (mehrere falsch, u. a. „Sagen gänzlich frei erfunden“), Clipart, Filmstandbilder, Foto, Stadtplan; Sachinfo zu Textsortenmerkmalen (Kohl ist keine Fachquelle, Lösung teils falsch).
- **Bestand:** `maerchen`, `fabeln-sagen`, `vorlesen` haben kein `buch:` → einzelne Belege.

#### `thi` Thiele: Das Bilderbuch (in G. Lange (Hrsg.), *Kinder- und Jugendliteratur der Gegenwart*, 2013, S. 217–230) ★★
- **Infos (wörtlich, mit S.):** Definition (Bild-Text-Wechselbeziehung), historische Linien in Kürze, Typologie (erzählend/Sachbilderbuch, textlos, Problembilderbuch, Spielbilderbuch …), Merkmale (monoszenisch/pluriszenisch; Bild-Text-Interdependenzen: parallel, geflochtener Zopf, kontrapunktisch), Didaktik (ästhetisches Lernen, szenisches Spiel, Figuren-/Schattenspiel).
- **Wohin:** Abschnitt „Bilderbuch“ in `kinderbuch` **oder** eigenes Thema „Bilderbücher“ (Frage 4). Querverweise: `comics` (Bild-Text), `szenisches-spiel`, Didaktik-Schlüssel `bilderbuch`.
- Stand 2013 kennzeichnen (Rezeptionsforschung: „Stand 2013“).
- **Nicht:** Abbildungen (Illustrationen von Lionni, Waechter, Greder, Sendak, Heidelbach, Larrondo).

#### VL 5 Erstleseliteratur (Moderegger, Uni Erfurt) – nicht zitierfähig
- Kommt **nicht** ins Portal und nicht ins Quellenverzeichnis. Die genannten Titel (Conrady 1998, Nefzer 2015 u. a.) stehen in `MATERIAL_EMILY_OFFEN.md` – wenn du sie besorgst, belegen sie einen späteren Abschnitt „Erstlesebücher“ (Kriterienkatalog inhaltlich/sprachlich/typografisch/Illustration).

### Sachunterricht

#### `gvs` DSGV: Geld verstehen – Schülerheft GS 3–4 (Dausch, 2025) ★★
- **Thema:** `konsum-werbung` (Lehrplan TH/LSA/HE: Konsum, Bedürfnisse, Umgang mit Geld) und `geld` (Sachrechnen).
- **Infos (wörtlich; gedruckte S. = PDF-Seite − 2, `versatz` setzen):** Merkkasten Wunsch/Bedürfnis (S. 7), Taschengeld (S. 8–12; Empfehlungstabelle mit Stand Mai 2025 nennen, deckt sich mit DJI 2024), Waren und Dienstleistungen/Tausch (S. 14), Kaufentscheidung-Checkliste (8 Fragen, S. 17), Budget/Rücklagen (Kap. 4), Einkaufsorte Vor- und Nachteile (Kap. 5, S. 26–28), Glossar „Wichtige Begriffe“ (S. 35–36) → Wortschatz.
  - `konsum-werbung` Z. 46 (Wunsch/Bedürfnis) ist derzeit ohne Beleg → mit `[[gvs 7]]` belegen bzw. durch den Merksatz ersetzen.
  - Taschengeldparagraph (§ 110 BGB): **nicht** in der Heft-Fassung übernehmen („geringwertig/Croissant“), sondern korrekt formulieren mit Hinweis – Frage 8.
- **Bausteine:** Sachrechnen „Sparplan“ (Wie viele Wochen bis …?) als Vorlagen im vorhandenen Sachaufgaben-Baustein; **Budgetplaner** (S. 11) und **Taschengeldtagebuch** (S. 12) als Druckseiten; Wunsch/Bedürfnis-Sortieren gibt es schon (Aufgabe Z. 54) → nur Wörter ergänzen.
- **Druckseiten:** Budgetplaner, Taschengeldtagebuch, Checkliste, Knobelseiten (ohne Seiten mit Tippfehlern bzw. Frage).
- **Geld-Thema:** `geld` Z. 119 „Taschengeld-Plan“ (ohne Beleg) → Beleg `[[gvs …]]`.
- **Nicht:** Campions-Figuren als Galeriebilder (Markenfiguren), QR-/Video-Codes.

#### `bhb` Betzold: Lebenszyklus Honigbiene ○
- Text mit Fachfehlern (Wabe statt Zelle, Körperbau ohne Kopf, Verdeckelung „nach 10 Tagen“) → **kein Text ins Portal**. Entwicklungszeiten 21/16/24 Tage stimmen, sind aber mit `bfp` schon belegbar.
- Höchstens: Strichzeichnung der Biene (S. 6/9) als Beschriften-Bild – nur, wenn der Bestand keine bessere hat (`insekten-bienen` prüfen). Sonst ganz weglassen (Frage 10).

#### `hdk` bpb/Hanisauland: „Herzlich willkommen in Deutschland!“ (Plakat, 4. Aufl. 2022) ★
- **Lehrplan:** TH SU „Bundesrepublik Deutschland und Europa“, LSA „Bundesland, Nachbarbundesländer, Bundesrepublik“.
- 16 Länder + Hauptstädte geprüft ✓. **Kein passendes Thema** im Portal (nur `bundesland-th/-he/-lsa`, `plaene-karten`) → Vorschlag: neues SU-Thema **„Deutschland und seine Bundesländer“** (nur vorschlagen, Frage 3).
- **Druck:** Plakat Vorderseite (A3/A4, volle Qualität), Rückseite „Herzlich willkommen“ in 6 Sprachen → Klassenleben › Begrüßung (Willkommen neuer Kinder) als Druckvorlage.
- **Bausteine:** Bildersatz „Bundesländer ↔ Hauptstädte“ für „Bild und Wort“ (Ausschnitte der Länder) – nur wenn das Thema kommt.
- **Nicht:** Ausschnitte mit Büsten (Personen), die Donau-Stelle (verdeckt).

#### `kws` Musikpiraten: Kinder wollen singen (2011, „Keine Rechte vorbehalten“) ★
- Kein Fach Musik im Portal → **Klassenleben › Begrüßung und Abschied › Lieder und Verse** und **Jahreskreis** (Herbst: Laterne, St. Martin; Winter: Schneeflöckchen, Morgen Kinder wird's was geben; Frühling: Alle Vögel sind schon da, Kuckuck …).
- Form: **ein Sammel-Eintrag „Liederbuch“** mit Liste (Titel → Seite), jedes Lied öffnet die Notenseite; plus Tafeltool: Lied an die Tafel (Notenseite groß, Strophen weiterklicken).
- Gemeinfrei → PDF darf vollständig ins Repo; Druckseiten je Lied.
- **Nicht:** „Drei Chinesen mit dem Kontrabass“ (Stereotyp); fehlerhafte Lebensdaten/Angaben nicht übernehmen (Liste im OFFEN).

#### forscher (BMBF, Herbst 2023) ✗ · Mit KI die Umwelt entdecken ✗
- **forscher:** Heft sagt selbst, dass Bild und Text auf S. 2 von KI stammen („Prompt Engineer“) und S. 12–15 Midjourney-Bilder zeigt → nach deiner Regel gesamtes Heft aussortieren. Dazu Sachfehler (Sonnenuhr-Schatten, Pleistozän, Platzhalter „XXXXXX“ …).
- **Mit KI die Umwelt entdecken:** Aquarell-Illustrationen S. 24, 32, 34 mit typischen Merkmalen generierter Bilder; Herausgeber nennt das nicht. Dazu Fehler (Pflanzen „atmen“ mit Licht, „Viola tricolore“, Giftprüfung per App …). → Empfehlung aussortieren (Frage 1).

### Klassenleben / fachübergreifend

#### `mue` 77 motivierende Unterrichtseinstiege für die Grundschule (Verlag an der Ruhr; Scans mit Lücken) ★
- **Vollständig vorhanden und brauchbar** → Klassenleben-Einträge:
  - **Kugellager** (S. 119–121) → Kooperative Lernformen › Kugellager (`lebensmittel-wertschaetzen` nennt es schon → Verweis)
  - **Placemat** (S. 121–123) → Kooperative Lernformen › Placemat (Beispielthemen grundschulgerecht ersetzen, „Geändert“)
  - **Kartenmemory** (S. 118–119, ab Kl. 3) → Stundeneinstieg (ohne die unbelegte Merkfähigkeits-Zahl)
  - **ABC-Methode** und **Vier-Ecken-Methode** → Stundeneinstieg (`vielfalt`/`demokratie` nennen das Vier-Ecken-Spiel ohne Beleg → verlinken)
  - **Angebotstisch / Ausstellung** (S. 90–91) → Stundeneinstieg
  - **Fußballquiz** (Tafel-Spielfeld, 2 Mannschaften, Variante Kind gegen Kind) → Spiele › Kurzspiele, **Tafeltool-Spiel** (Spielfeld mit Ball, Ball per Tipp verschieben)
  - **Bingo** (4×4, Zahlen/Wörter diktieren, Aufgaben stellen) → Lernspiele Mathematik/Deutsch, Druckvorlage 4×4 (ganz/halb/Viertelseite)
  - **Wanderrechnen** → Lernspiele Mathematik / Vertretung (Timer im Tafeltool)
  - **Szenisches Lernen** (Pantomime, Standbild, Rollenspiel, Sprechen auf verschiedene Weise; S. 154–158) → `szenisches-spiel` Unterrichtsideen + 1 Klassenleben-Eintrag „Einen Satz verschieden sprechen“
- **Nicht:** abgeschnittene Ideen (Lebendes Memory – gibt es als Menschen-Memory –, Stille Diskussion, Blitzlicht, Lehrerexperiment, Provozieren, Ideenkiste-Tipps), „Strafrunden“, Wirkversprechen (Hirnforschung/Spitzer, „Pilotsprache bei LRS“), Imitieren „Soldat, Verwundeter, Gefangener“, Fotos.
- Forscherfragen/Fermi, Sachtexte zum Staunen, Schülerexperiment mit Beobachtungsbogen: nur als kurze Unterrichtsideen in `sachaufgaben` bzw. als Hinweis bei Versuchen – nichts Eigenes.

## 3. Neue Formate und Werkzeuge (zusammengefasst)

| Was | Art | Quelle | Wert |
|---|---|---|---|
| Mal-Bus (Malkreuz) – 5 Modi, eindeutige Lösungen | neue Modi im Baustein „Rechentabelle“ | `mia4`, `mia3` | hoch |
| Blitzlesen-Liste | neuer Modus im Baustein „Lesetraining“ | `flh` | mittel |
| Bildersatz „Tannenbaum“ (4 Bilder) | Bildersatz für „Bildergeschichte“/„Geschichte ordnen“ | `zbfo`/`zbfs` | mittel |
| Vorlagen „Wort zu viel“ (20 Sätze), „Löwe und Maus“ (ordnen), Sparplan-Sachaufgaben | Vorlagen in vorhandenen Bausteinen | `flh`, `khm`, `gvs` | mittel |
| Bingo-Vorlage 4×4 | Druckvorlage Klassenleben (ganz/halb/Viertel) | `mue` | klein |
| Tafelkarten: Bildergeschichte-Tipps, Mathekonferenz (Ablauf/Rollen/Satzanfänge), Lied | Tafeltool-Karten | `zbt`, `pkhmk`, `mrkm`, `kws` | hoch |
| Tafel-Spiele: Fußballquiz, Fliegenklatschen | Tafeltool-Karten (nur wenn der Kartenvertrag Spiele trägt) | `mue`, `mrdk` | mittel |

Nicht neu angelegt (wäre erzwungen): eigener Faltschnitt-Baustein, Wettrennen auf Zeit, Würfelwerkzeug, Bundesländer-Bausteine ohne Thema.

## 4. Klassenleben-Einträge (Vorschlag, ca. 30)

| Kategorie › Unterbereich | Einträge | Quelle |
|---|---|---|
| Kooperative Lernformen › Think-Pair-Share | Think-Pair-Share (Ich-Du-Wir) | `mrdk` 18, `pkhmk` 1–2 |
| › Lerntempoduett | Lerntempoduett | `mrdk` 18 |
| › Kugellager | Kugellager | `mue` 119–121 |
| › Placemat | Placemat | `mue` 121–123 |
| › **Mathekonferenz** (neu, Frage 5) | Mathekonferenz | `pkhmk` 1–20, `mrdk` 18–19, `mrkm` |
| Stundeneinstieg › Zahl und Wort des Tages | Mr. X, Zahlendetektiv, Zahlendiktat | `mrdk` 25, 41, 144 |
| › Kopfrechen-Blitz | Schnellgucken, Blubbzahlen, Fliegenklatschen, Richtig oder falsch (Daumenkarten), Schätzübungen | `mrdk` 32, 41, 130 |
| › Rätsel des Tages | Rechentrickforscher | `mrdk` 25–26 |
| › (neu: „Neues Thema beginnen“, Frage 5) | Angebotstisch, ABC-Methode, Vier-Ecken-Methode, Kartenmemory | `mue` |
| Spiele › Lernspiele Mathematik | Bingo, Wanderrechnen, Auswahl „Bewegte Mathematik“ (10–12) | `mue`, `bwm` |
| Spiele › Lernspiele Deutsch | Märchenrätsel, Vorlesespiele (3) | `khm` 5–13, 18 |
| Spiele › Kurzspiele | Fußballquiz (Tafel) | `mue` |
| Begrüßung › Lieder und Verse | Liederbuch (Sammel-Eintrag) | `kws` |
| Begrüßung › Begrüßungsrituale | Willkommensplakat in 6 Sprachen (Druck) | `hdk` Rückseite |
| Jahreskreis › Herbst/Winter/Frühling | Lieder (Verweise auf den Sammel-Eintrag) | `kws` |

## 5. Etappen (wertvollste zuerst)

1. **Quellen anlegen**: 21 Kürzel in `literatur.json` mit APA (Tabelle Abschnitt 6), Druckseiten und Bilder aus den Originalen, dann Lesefassungen; Baustein-Verzeichnis-Einträge (Kurzbeschreibung + Inhaltsverzeichnis). Repo-Größe prüfen.
2. **Mathekonferenz komplett** (`pkhmk`, `mrkm`, `mrdk` 18–19): Klassenleben-Eintrag, Druckseiten, Tafelkarte, Verweise in den 5 Mathe-Themen.
3. **Bildergeschichten** (`zbt`, `zbfo`, `zbfs`): Abschnitt in `erzaehlung-schreiben`, Tafelkarten, Bildersatz, Druckseiten.
4. **Mal-Bus** (`mia4`, `mia3`): Rechentabelle-Modi mit Eindeutigkeitsprüfung, Themen `einmaleins`/`zahlenraum-1000`, Druckseiten (auch `mia1`, `miag`, `mrrt`).
5. **Stundeneinstiege und kooperative Formen** (`mrdk`, `mue`): ca. 15 Einträge, Tafel-Spiele Fußballquiz/Fliegenklatschen (falls Kartenvertrag reicht).
6. **Geld verstehen** (`gvs`): `konsum-werbung`, `geld`, Vorlagen, Druckseiten.
7. **Matherad-Sachinfo** (`mrdk`): Rechentricks, schriftliche Verfahren, Würfelgebäude, Symmetrie, Geodreieck/Zirkel.
8. **Bilderbuch** (`thi`) – je nach Antwort auf Frage 4.
9. **Lesen** (`rsl`, `flh`): Blitzlesen-Modus, Vorlagen, Sachtexte/Anleitungen, Hebel-Bildergeschichte.
10. **Lieder** (`kws`) und **Bewegte Mathematik** (`bwm`).
11. **Märchen/Fabeln** (`khm`) – nach Antwort auf Frage 7.
12. **Rest**: `rsg`, `brs`, `hdk` (nach Frage 3), `bhb` (nach Frage 10).
13. **Abschluss**: Rundgang und Fachliteratur-Tabelle, Liste „ohne Beleg“, Fehlerliste final, Vollständigkeits-Abgleich (jede Datei: was ist drin, was bewusst nicht).

## 6. Quellen (APA, für den Quellen-Knopf)

| Kürzel | APA |
|---|---|
| `pkhmk` | PIKAS. (2017). *Mathekonferenzen* [Informationspapier und Material]. Deutsches Zentrum für Lehrkräftebildung Mathematik, TU Dortmund. URL beim Anlegen von pikas.dzlm.de übernehmen (Lizenz wie andere PIKAS-Werke prüfen). |
| `mrdk` | Brand, K., Brassat, K., & Hitzel, T. (2020). *Matherad 3/4: Didaktischer Kommentar* [Leseprobe]. Ernst Klett Verlag. (ISBN des Kommentars beim Anlegen prüfen – im PDF stehen mehrere ISBN der Reihe.) |
| `mrkm` | Brand, K., Brassat, K., & Hitzel, T. (2020). *Matherad 3: Kopiervorlagen 1–4 „Mathekonferenz“*. Ernst Klett Verlag. |
| `mrrt` | Brand, K., Brassat, K., & Hitzel, T. (2020). *Matherad 3: Kopiervorlagen 43–44 „Rechentricks“*. Ernst Klett Verlag. |
| `mia1`, `mia3`, `mia4`, `miag` | Emrich, F. (o. J.). *Mia rechnet Mal mit 2 und 4* / *Mia rechnet Mal mit großen Zahlen* / *Mia fährt den Mal-Bus 1* / *Mia rechnet mit Geld* [Arbeitsheft]. ZUM-Wiki. Lizenz CC BY 4.0 bzw. CC BY-SA (Frage 2). |
| `bwm` | Arnulf Betzold GmbH. (o. J.). *Bewegte Mathematik* [Handreichung zur Bewegungskiste Mathematik, Best.-Nr. 52337]. |
| `brs` | Arnulf Betzold GmbH. (o. J.). *Schüler-Rechen-Set im Mäppchen* [Handreichung, Art.-Nr. 86466]. |
| `rsg` | Mildenberger Verlag. (o. J.). *Rico Schnabel: Geometrie Klasse 1 und 2* [Leseprobe, Heft 4 S. 44–46 bzw. 26–27]. |
| `zbt` | Daub, C., & Senst, S. (2026). *Zebra 2–4: Tipps für Bildergeschichten* [Tafelkarten]. Ernst Klett Verlag. |
| `zbfo` | Junklewitz, C. (2025). *Eine Bildergeschichte ordnen* [Kopiervorlage, Zebrafanclub]. Ernst Klett Verlag. |
| `zbfs` | Junklewitz, C. (2025). *Eine Bildergeschichte planen und schreiben* [Kopiervorlage, Zebrafanclub]. Ernst Klett Verlag. |
| `rsl` | Mildenberger Verlag. (o. J.). *Lesen mit Rico Schnabel, Heft 9, 10 und 11 – silbierte Ausgabe* [Leseprobe]. |
| `flh` | Mildenberger Verlag. (o. J.). *Das Förderheft Lesen 3* [Leseprobe, Best.-Nr. 3401-85]. |
| `khm` | Heitmann, F. (2008). *Lernwerkstatt Märchen, Fabeln & Sagen* (1. Aufl.). Kohl-Verlag. |
| `thi` | Thiele, J. (2013). Das Bilderbuch. In G. Lange (Hrsg.), *Kinder- und Jugendliteratur der Gegenwart: Ein Handbuch* (S. 217–230). Schneider Verlag Hohengehren. |
| `gvs` | Deutscher Sparkassen- und Giroverband (Hrsg.). (2025). *Geld verstehen: Schülerheft Grundschule 3–4* (1. Aufl.). Sparkassen-Schulservice. |
| `bhb` | Arnulf Betzold GmbH. (o. J.). *Lebenszyklus Honigbiene* [Handreichung, Art.-Nr. 772062]. |
| `hdk` | Bundeszentrale für politische Bildung. (2022). *Herzlich willkommen in Deutschland!* [Plakat] (4. Aufl.). |
| `kws` | Musikpiraten e. V. (Hrsg.). (2011). *Kinder wollen singen: Gemeinfreies Liedgut fürs ganze Jahr*. |
| `mue` | Ferrary, A. (Jahr prüfen). *77 motivierende Unterrichtseinstiege für die Grundschule*. Verlag an der Ruhr. (Autorin laut Buchhandel; die Scans haben kein Impressum – Frage 11.) |

Jahreszahlen „o. J.“ beim Anlegen am Impressum bzw. an den PDF-Metadaten prüfen; Initialen nur aus dem Werk selbst.

## 7. Offene Fragen an Moritz

1. **KI-Ausschluss:** *forscher* (KI ausdrücklich genannt) und *Mit KI die Umwelt entdecken* (KI-Bilder sehr wahrscheinlich) ganz aussortieren? Der Ordner heißt „Bedenkenlos nutzbar“, deine Regel sagt „Anbieter mit KI → alles raus“. Mein Vorschlag: beide raus.
2. **Mia-Hefte, Lizenz:** Im Text steht „cc-by 4.0“, das Logo zeigt CC BY-SA. Beides erlaubt die Nutzung; ich würde die strengere (BY-SA) angeben. Einverstanden?
3. **Deutschland-Thema:** Neues SU-Thema „Deutschland und seine Bundesländer“ anlegen (Plakat als Druck, Lehrplanbezug TH/LSA)? Sonst kommt das Plakat nur als Druckvorlage unter `plaene-karten`.
4. **Bilderbuch:** Abschnitt in `kinderbuch` oder eigenes Deutsch-Thema „Bilderbücher“? Mit Thiele allein reicht es für einen guten Abschnitt; für ein eigenes Thema bräuchte ich weitere Quellen (z. B. Conrady/Nefzer aus VL 5 sind zu Erstlesebüchern, nicht zum Bilderbuch).
5. **Klassenleben-Unterbereiche:** „Mathekonferenz“ als neuer Unterbereich in „Kooperative Lernformen“ und „Neues Thema beginnen“ in „Stundeneinstieg“ (für Angebotstisch, ABC-Methode, Vier Ecken, Kartenmemory) – einverstanden?
6. **Bewegte Mathematik:** 10–12 einzelne Karten oder ein Sammel-Eintrag mit Unterkarten?
7. **Kohl-Werk:** Märchenrätsel-Karten im Portal neu setzen (Titel korrigiert, Texte wörtlich) statt Originalseiten mit Fehlern? Rabe und Fuchs nur mit vereinheitlichtem Tempus – erlaubt, oder lieber weglassen?
8. **Taschengeldparagraph:** Statt der Heft-Fassung („nur für kleine Einkäufe wie ein Croissant“) korrekt: ab 7 Jahren, mit Geld, das zu diesem Zweck oder zur freien Verfügung überlassen wurde, keine feste Wertgrenze. Darf ich das dann mit einer Rechtsquelle (Gesetzestext § 110 BGB) belegen?
9. **Zebrafanclub-Texte:** Beim Ordnen die Überschrift aus dem 3. Kasten herausnehmen (sie verrät die Reihenfolge) – ist das eine erlaubte Änderung?
10. **Honigbiene (Betzold):** ganz weglassen (mein Vorschlag) oder nur die Strichzeichnung zum Beschriften nehmen?
11. **77 Unterrichtseinstiege:** Hast du die Titelseite/das Impressum (Autorin, Jahr, Auflage)? In den Scans fehlt es; außerdem fehlen einige Seiten (z. B. Blitzlicht, Stille Diskussion, Lebendes Memory) – wenn du sie hast, kann ich sie mit aufnehmen.
12. **Matherad-Kommentar, Tippfehler in sonst richtigen Merksätzen** (z. B. „Es wichtig, …“ bei Geodreieck/Zirkel): Satz weglassen oder mit stillschweigend korrigiertem Tippfehler übernehmen?
13. **Lieder:** Reicht ein Sammel-Eintrag „Liederbuch“ im Klassenleben, oder möchtest du ein eigenes kleines Fach/Bereich „Musik“?

## 8. Entscheidungen von Moritz (16. Dez. 2026)

- **Fehler beheben wie bei PIKAS:** Druck- und Tippfehler in übernommenen Texten verbessert übernehmen und in `MATERIAL_EMILY_OFFEN.md` vermerken („verbessert übernommen“). Sachliche Fehler werden im Portal richtig dargestellt (mit Beleg). Druckseiten freier Werke (Mia, CC) werden im Bild korrigiert und als „bearbeitet“ gekennzeichnet; Verlagsseiten bleiben unverändert – Seiten mit Sach- oder Rechenfehlern dort nicht als Druckseite.
- **KI:** forscher und „Mit KI die Umwelt entdecken“ kommen nicht ins Portal.
- **Deutschland:** neues SU-Thema „Deutschland und seine Bundesländer“.
- **Klassenleben:** neue Unterbereiche „Mathekonferenz“ (Kooperative Lernformen) und „Neues Thema beginnen“ (Stundeneinstieg) – ja.
- **Kohl:** Märchenrätsel-Karten im Portal neu setzen (Titel korrigiert, Texte wörtlich) – ja.
- **77 Einstiege:** kein Impressum, keine weiteren Seiten → nur das Vorhandene; APA ohne Jahr bis geklärt.
- Ohne Antwort, daher nach Vorschlag: Bilderbuch als Abschnitt in `kinderbuch`; Mia-Lizenz CC BY-SA 4.0; Bewegte Mathematik als einzelne Karten (Auswahl); Taschengeldparagraph richtig nach § 110 BGB; Zebrafanclub-Überschrift beim Ordnen getrennt als Titel; Honigbiene weglassen; Lieder als Sammel-Eintrag „Liederbuch“.

## 9. Stand der Umsetzung

- [x] Etappe 1 (teilweise): 25 Quellen in `literatur.json` mit APA (neu: Beitrag in Sammelband, Körperschaft als Hrsg.), Lesefassungen unter `literatur/<fach>/`, Seitenkarte für Auszüge/Leseproben (`seitenkarte` in `literatur.json`, `buchSeite` in `app.js`); Druckvorlagen für pkhmk, mrkm, mrrt, zbt, zbfo, zbfs, rsl, flh, mia1/3/4/g. Mia-Hefte in Heftreihenfolge (A5) neu zusammengesetzt; Druckfehler berichtigt (Mal-Bus S. 10, Mal mit 2 und 4 S. 10, Geld S. 6/8).
- [x] Etappe 2: Klassenleben „Kooperative Lernformen“ (Mathekonferenz, Think-Pair-Share, Lerntempoduett, Kugellager, Placemat) mit Druckvorlagen-Chips; Mathe-Themen verlinken. Klassenleben-Quellen jetzt mit „S.“-Links (`quelle: kürzel S; kürzel S`), `[[mat …]]` und `[[kürzel S]]` im Text.
- [x] Etappe 3: Tipps für Bildergeschichten (Sachinfo + Für Kinder/Tafel), Bildfolgen „Tannenbaum“ und „Hebel“ im Baustein „Bildergeschichte“, Hebel-Thema.
- [x] Etappe 4: Baustein „Mal-Bus“ (eigene Datei `js/blatt/bausteine-malbus.js` statt Modus der Rechentabelle – einfacher und mit eigenem Löser), Themen Einmaleins und Halbschriftlich, Mia im Baustein-Verzeichnis.
- [x] Etappe 5: Stundeneinstieg (Mister X, Zahlendetektiv, Zahlen würfeln, Aufgabe des Tages, Rechentrickforscher, Schätzfrage, Sachaufgabe des Tages, Schnellgucken, Zählen mit Blubb, Fliegenklatschen, Richtig oder falsch, Angebotstisch, ABC-Methode, Vier Ecken, Kartenmemory); Spiele (Bewegte Mathematik: Hüpfschlange, Würfel-Aufgaben, Gruppen würfeln, Reise zu den Formen, Formen-Diktat, Körper-Suche, Ball-Zuwurf; Fußballquiz, Bingo, Wanderrechnen).
- [x] Etappe 6: Geld verstehen (`gvs`) in „Konsum, Geld und Werbung“ und „Geld“; Taschengeldparagraph korrekt nach § 110 BGB (`bgb`); Druckvorlagen Budgetplaner, Taschengeldtagebuch, Checkliste, Knobelseiten.
- [x] Etappe 7: Matherad-Sachinfo (`mrdk`): Rechentricks (halbschriftlich), Normalverfahren mit Sprechweise (schriftliche Addition), Abzieh- und Auffüllverfahren an einem Beispiel (schriftliche Subtraktion), Würfelgebäude (Bauregeln, Rücken an Rücken, 15 Gebäude, Belegt „Was heißt verschieden?“), Faltschnitte im Kopf (Symmetrie), Parkettieren und Escher (ohne den widersprüchlichen Satz S. 242), Parallelen, rechte Winkel und Zirkel (Geodreieck und Zirkel). Druckfehler beim Übernehmen berichtigt.
- [x] Etappe 8–9: Bilderbuch (`thi`) in „Kinderbücher“, Blitzlesen „Wort zu viel“ (`flh`) als Vorlage im Baustein „Markieren“, Anleitungen lesen (`rsl`).
- [x] Etappe 10: Liederbuch (`kws`, 47 Lieder ohne „Drei Chinesen“ und „Mariechen saß auf einem Stein“) als Klassenleben-Eintrag unter Begrüßung › Lieder und Verse und im Jahreskreis (Frühling, Herbst, Winter), Druckseite je Lied, Tafel-Werkzeug `liederbuch` (Liste nach Gruppen, Notenblatt auf den Notensatz zugeschnitten, Pfeile blättern). Fehler im Liederbuch in Lesefassung und Druckseiten berichtigt (Lebensdaten Hoffmann von Fallersleben, „Melodie“, „Volksweise“, „Hänschen klein“, „Morgen, Kinder, wird's was geben“).
- [x] Etappe 11: Märchen (`khm`): Baustein „Märchenrätsel“ (36 Inhalts- und Titelkarten neu gesetzt, Titel als Anfangsbuchstaben / ganz / beides, Kontrollzahl), Klassenleben „Märchenrätsel“ mit Knopf „Karten aufs Arbeitsblatt“ (neues Feld `blatt:`), Vorlesespiele „Wer wird Lesekönig?“, „Wörter raten“, „Das Fehler-Spiel“ (übersetzt), Vorlage „Der Löwe und die Maus“ im Baustein „Geschichte ordnen“ (Tempus berichtigt), Zettel-Methode in „Märchen“; Kohl im Baustein-Verzeichnis.
- [x] Etappe 12: neues SU-Thema „Deutschland und seine Bundesländer“ (`hdk` Plakat als Druckseiten, Sachinfo nach dem Jungen Politik-Lexikon der bpb `bpbbl`, `bpbfs`), Klassenleben „Willkommensplakat“; Rico-Geometrie-Druckseiten in Symmetrie und Körper; Rechen-Set-Ideen (`brs`) in Zahlzerlegung.
- [x] Baustein „Spielanleitung“ für alle Klassenleben-Spiele (ganz/halb/Viertel, übersetzt), Knopf „Anleitung aufs Arbeitsblatt“.

## 10. Abschluss

**Ohne Beleg (neu dazugekommen):** „Deutschland“: Abschnitt „Die eigene Region einordnen“ und die Idee „Bundesland-Steckbrief“; „Würfelgebäude“: der Satz, dass es ohne Spiegelbilder 12 Gebäude sind (nachgerechnet). Alles andere Neue hat einen „S.“-Beleg.

**Vollständigkeits-Abgleich (Ordner „0 Bedenkenlos nutzbar“, 29 Dateien):**

| Datei | Im Portal | Bewusst nicht |
|---|---|---|
| PIKAS Mathekonferenzen | Klassenleben Mathekonferenz, Druckvorlagen 1–9, Mathe-Themen | Beispielsatz S. 6 (fehlerhaft) |
| Matherad DK 3/4 | Stundeneinstiege, kooperative Formen, Sachinfo (Etappe 7) | Abbildungen (Arbeitsbuchseiten, Fotos), Platzhalter-KVs, fehlerhafte Stellen (OFFEN) |
| Matherad KV Mathekonferenz / Rechentricks | Druckvorlagen | – |
| Mia: Mal-Bus 1, Große Zahlen, Mal mit 2 und 4, Geld | Baustein Mal-Bus, Druckseiten (berichtigt), Einmaleins/Halbschriftlich | Geld S. 1 (1. Euro-Serie), Rechenmarathon, Wettrennen |
| Bewegte Mathematik | 7 Spiele im Klassenleben | übrige Spiele (Produktmaterial, Ausscheiden, Sicherheit) |
| Schüler-Rechen-Set | 2 Ideen in Zahlzerlegung | Elternratgeber-Teile, Stufen-Kopien |
| Rico Geometrie | 5 Druckseiten (Symmetrie, Körper) | – |
| Zebra Tipps, Zebrafanclub ordnen/schreiben | Sachinfo + Tafel, Bildfolge Tannenbaum, Druckvorlagen | – |
| Lesen mit Rico 9–11 | Anleitungen lesen, Bildfolge Hebel, Druckvorlagen | – |
| Förderheft Lesen 3 | Blitzlesen-Vorlage, Druckvorlagen | – |
| Kohl Märchen, Fabeln & Sagen | Märchenrätsel, Vorlesespiele, Löwe und Maus, Zettel-Methode | Das kalte Herz, Krabat, Hasen und Frösche, Ronja, Kaisers neue Kleider (modernisiert), Fehlertexte, Lösungsseiten, Bilder |
| Thiele: Das Bilderbuch | Sachinfo „Das Bilderbuch“ in Kinderbücher | Illustrationen |
| VL 5 Erstleseliteratur | – | nicht zitierfähig; Literaturliste in OFFEN |
| DSGV Geld verstehen | Konsum/Geld, Druckvorlagen | Taschengeldparagraph-Fassung des Hefts, Campions, QR-Codes |
| Betzold Honigbiene | – | Fachfehler (OFFEN) |
| bpb-Plakat Deutschland | Thema Deutschland, Willkommensplakat | – |
| Kinder wollen singen | Liederbuch (47 Lieder) | Drei Chinesen, Mariechen |
| 77 Unterrichtseinstiege (4 Scans) | Stundeneinstiege, Spiele, kooperative Formen | abgeschnittene Ideen, Szenisches Lernen (unbelegte Wirkversprechen) |
| forscher Herbst 2023 | – | KI eingesetzt |
| Mit KI die Umwelt entdecken | – | KI-Bilder, Sachfehler |

## 11. Nachlese (24.12.2026): Ideen aus „Material Emily“ und „Material sortiert“

Vorgabe von Moritz: nur wirklich Gutes. Übernommen sind Ideen, neu gebaut, keine Seiten oder Bilder.

**Eingebaut:** Kettenspiel „Ich habe, wer hat?“, Lese-Logical, Futoshiki, Rechen- und Lesespaziergang, Tagbogen der Sonne, Mülltagebuch (Beobachtungsbogen), Avenida und Sinne-Gedicht (Schreibplan), Klassenleben „Klassenämter an der Wand“ und „Gemeinsam in den Tag“, Sachinfo „Wenn Lesen und Schreiben schwerfallen“ (Reber 2023).

**Bewusst nicht:** Cinquain (gleiche Übung wie Elfchen und Haiku), Helferkinder-Schilder (nur Deko), „Ein Kind leitet den Morgenkreis“ (keine Quelle), Bilder sortieren nach Beschreibung (ähnlich wie „Rücken an Rücken“).

**Fachtexte, bewusst nicht:** Mesch 2021 (Klasse 7–8, Treppentexte sind schon drin), Bangel 2022 (Klasse 5), Spiegel 2014 und Rasch 2007 (Scans ohne lesbaren Text, nicht gelesen), Künzli/Bertschy 2008 (allgemein, für die ganze Schulzeit), Schockemöhle/Stein 2015 (nachhaltige Ernährung ist schon belegt drin), Lipowsky/Hess 2019 (gute Unterrichtstheorie, gehört ins Referendariat).

## 12. Experimentekartei Sachunterricht (24.12.2026)

40 Karten (IdeenKompass), alle gelesen. Die Karten nennen nur Ablauf und Material, keine Erklärungen und keine Klassenstufe. Übernommen sind nur Ideen, neu geschrieben und mit freien Quellen belegt; keine Texte, Bilder oder Seiten.

**Eingebaut:** Die durstige Blume (23) und Der Weg zum Licht (34) in „Pflanzen – Aufbau und Wachstum“, Das Geheimnis des schwarzen Filzstifts (8) in „Materialien“, Wandernde Farben (20) in „Wasser“, Luftballonrakete (16) in „Luft“ (vorher nur ein Stichwort).

**Schon in der App (als Versuch, Idee, Station oder Beispielstunde):** 1, 3–7, 9–15, 18, 19, 22, 26–28, 30, 31, 33, 35–40.

**Bewusst nicht:** Gesichtsfeld (2, keine freie Quelle mit Anleitung gefunden), Kartoffelbatterie (17, laut Karte unzuverlässig), Regenbogen im Glas (21, Dichte zeigt das schwimmende Ei einfacher), Ball im Luftstrom (29, Föhn, Erklärung zu schwer).

**Eigenes Thema „Licht und Schatten“:** Für Licht und Schatten (24), Spiegel (25), Münze und Lichtbrechung (32) fehlte ein Thema, obwohl es im Thüringer Lehrplan 2026 steht (th26-s-8). Es ist jetzt da (`inhalte/sachunterricht/licht-schatten.md`), mit neu geschriebenen und frei belegten Versuchen, eigenen Zeichnungen und fünf Beispielstunden.
