# Duden „Basiswissen Grundschule Deutsch“ – Zusatzmaterial einarbeiten

> **Für die Umsetzung (Sonnet):** Aufgabe für Aufgabe abarbeiten, Häkchen `- [ ]` → `- [x]` setzen, nach jeder Aufgabe committen und pushen (ohne Co-Author-/Claude-Zeilen). Vorher lesen: `plan/FACHBUCH_VORGEHEN.md`, die Editor-Vorgaben in `plan/BAUSTEINE_PLAN.md` (Kopf) und diese Datei ganz. Bei Unklarheiten Moritz fragen, nichts erfinden.

**Quelle:** `/mnt/user-data/uploads/Zusatzmaterial_BWGS_Deutsch.zip` (ist der Upload weg: Moritz um erneutes Hochladen bitten). Entpacken nach `/home/claude/zusatz/` (eigener Ordner, Skripte nicht darin ausführen).
Inhalt (alle © Bibliographisches Institut, **nicht frei lizenziert**):

| Datei | Inhalt |
|---|---|
| `1.pdf` … `100.pdf` | 100 Arbeitsblätter, je 1 Seite; Kopf: Nr., Titel, Buchseite(n) (z. B. „23“, „32 33“), Klassen-Plakette |
| `L_1.pdf` … `L_100.pdf` | Lösungsblätter, gleiches Layout, Lösungen farbig eingetragen |
| `Test1.pdf`, `Test2.pdf` (+ `L_test1`, `L_test2`) | „Überprüfe dein Wissen“, je 6 Seiten |
| `Merkblaetter.pdf` | 3 S.: Wortarten · Fachbegriffe (deutsch/lateinisch) · Satzglieder |
| `Uebungslisten.pdf` | 3 S.: Blätter je Klasse (1/2 · 3 · 4) zum Abhaken |
| `Wochenplan.pdf`, `Lerntagebuch.pdf` (2 S.), `Urkunde.pdf`, `Begleitmaterial.pdf` (2 S.: Schreibpapier mit Lineatur, eng/weit) | Organisation (Schreibpapier nur als Pop-up – Lineatur kann der Baustein „Linien“ schon) |

**Klassen laut Übungslisten:** 1/2: 1 2 3 4 6 15 17 18 23 25 27 28 36 38 39 47 50 63 64 73 76 78 79 80 81 89 94 · 3: 5 7 10 11 12 16 22 26 30 32 33 34 40 41 42 46 51 53 55 56 59 65 66 67 69 70 74 77 82 85 88 90 92 93 95 96 · 4: 8 9 13 14 19 20 21 24 29 31 35 37 43 44 45 48 49 52 54 57 58 60 61 62 68 71 72 75 83 84 86 87 91 97 98 99. **Blatt 100 fehlt in den Listen** → Plakette auf dem Blatt ablesen.

Das Buch selbst liegt **nicht** vor. Die Buchseiten im Kopf jedes Blatts werden trotzdem als `[[bwgs S]]` übernommen („Buch hinterlegen“, sobald Moritz es hat).

## Leitidee: drei Wege, je nach Blatt

Die Blätter sind sehr unterschiedlich. Nicht alles nachbauen, nicht alles nur als Bild – sondern je Blatt den Weg, der im Editor am meisten bringt:

1. **Original aufgabenweise (alle 100 Blätter + Tests):** Neuer Baustein „Duden-Aufgabe“. Man wählt ein Blatt und **einzelne Aufgaben** daraus (nicht nur die ganze Seite). Jede Aufgabe ist ein eigener Baustein mit der Nummerierung des eigenen Blatts, also frei mit eigenen Bausteinen kombinierbar. **Die Lösung kommt automatisch aufs Lösungsblatt** (gleicher Ausschnitt aus `L_n`). Die Aufgabenstellung steht als **echter Text** (Lesehilfe, Übersetzung, Schrift wirken), darunter der Original-Ausschnitt ohne Kopf, Fußzeile und Nummernquadrat.
2. **Duden-Inhalt als Vorlage in vorhandenen Bausteinen:** Wo es den Aufgabentyp schon gibt und das Blatt einen **zusammenhängenden Text** oder eine gute Liste liefert (Lesetexte, Diktattext, Geschichte zum Ordnen, Fabel, Satzglieder-Sätze …), wird der Inhalt als Vorlage in den echten Baustein geladen – voll bearbeitbar, Lösung automatisch, Lesehilfe und Übersetzung wie immer. Reine Wortlisten, die die Generatoren schon besser können, **nicht** übernehmen.
3. **Neue Bausteine nur für Formate, die im Duden mehrfach vorkommen und im Editor fehlen** (5 Stück, s. Etappe C). Jeweils mit eigenen Inhalten, Zufall aus Wortlisten und Duden-Vorlage.

Bilder aus den Blättern werden **nicht** ausgeschnitten (nicht frei lizenziert) – sie erscheinen nur innerhalb der Original-Ausschnitte. Unter jedem Duden-Baustein und jeder Duden-Vorlage klein die Quelle „Quelle: Duden – Basiswissen Grundschule Deutsch, Blatt n“ (wie `AB.TA_QUELLE` bei den Textaufgaben, abschaltbar wie dort).

---

## Etappe A – Grundlage

- [ ] **A1 Literatur:** `daten/literatur.json` Eintrag `bwgs` („Basiswissen Grundschule Deutsch“, Duden/Bibliographisches Institut, Fach deutsch, kein `pdf`, Jahr/ISBN bei Moritz erfragen). Werkseite zeigt zusätzlich eine **Übersicht aller 100 Blätter nach Klasse** (wie die Übungslisten: Nr., Titel, Thema-Link, Klick öffnet das Pop-up).
- [ ] **A2 Seitenbilder:** Skript `tools/fachbuch/bwgs_seiten.py`: jede Seite (Blätter, Lösungen, Tests, Merkblätter, Organisation) mit `pdftoppm -scale-to 2000` → WebP q85 nach `bilder/bwgs/` (`b12.webp`, `l12.webp`, `t1-3.webp`, `lt1-3.webp`, `merk-1.webp`, …). **Ausschnitte nicht als eigene Dateien**, sondern beim Anzeigen per SVG-`viewBox`/Clip aus dem Seitenbild (spart ~40 MB). Vorher `du -ch` prüfen (erwartet ca. 40 MB gesamt).
- [ ] **A3 Daten:** Skript `tools/fachbuch/bwgs_daten.py` erzeugt `js/blatt/bwgs-daten.js` (`AB.BWGS`): je Blatt `{ nr, titel, buchS, klasse, thema, bereich, aufgaben: [{ n, y0, y1, anw }] }`.
  - Aufgaben-Grenzen automatisch aus `pdftotext -bbox`: Nummern stehen als eigenes Wort bei x ≈ 47 pt (z. B. Blatt 2: y = 100, 255, 409, 585); Ende = nächste Nummer bzw. Fußzeile (≈ y 800). Blätter ohne Nummern (z. B. 10, 47, 54, 100-Einleitung) = eine Aufgabe; Einleitungstexte vor Aufgabe 1 (z. B. 96, 100) gehören zu Aufgabe 1.
  - `anw` = Text der Aufgabenstellung (Zeilen rechts der Nummer bis zum ersten Inhalt). Wo die Stellung Farben/Symbole enthält (z. B. 10 „grün/rot“, 18 Punkt/Fragezeichen), bleibt sie im Ausschnitt und `anw` ist leer.
  - Korrekturen von Hand in einer Liste im Skript. **Kontrolle:** Kontaktbogen aller Ausschnitte (Aufgabe + Lösung nebeneinander) erzeugen und selbst ansehen; prüfen, dass `L_n` deckungsgleich ist (sonst Versatz je Blatt speichern).
- [ ] **A4 Material-Pop-ups mit Lösung:** `material.json` um `"loesung": [bilder]` erweitern; im Pop-up Umschalter **Aufgabe | Lösung**, Drucken/PDF für die gerade gezeigte Ansicht. Schlüssel `bwgs:<nr>`, `bwgs:test1`, `bwgs:merk1` usw. Verweis im Thema `[[mat bwgs:12]]`. Im Pop-up zusätzlich „Ins Arbeitsblatt“ (fügt den Baustein „Duden-Aufgabe“ mit allen Aufgaben dieses Blatts ein).

## Etappe B – Baustein „Duden-Aufgabe“ (`js/blatt/bausteine-bwgs.js`)

- [ ] **B1** Kategorie Deutsch → Unterkategorie „Duden Basiswissen“; Auswahl als Kategorien-Dropdown (Bereiche: Sprache untersuchen · Rechtschreibung · Schreiben · Lesen · Tests · Merkblätter · Organisation; standardmäßig zugeklappt, Suche über alle Titel). Liste vorgefiltert auf die Klassenstufe des Blatts (Schalter „alle Klassen“).
- [ ] **B2** Felder: Blatt · Aufgaben (Ankreuzliste, Standard alle) · „Ganze Seite (Original)“ · Breite % · Aufgabenstellung als Text an/aus · Quelle an/aus. Mehrere Aufgaben = mehrere nummerierte Teilaufgaben im Blatt-Stil (Nummerierung des Blatts, nicht die Duden-Zahl).
- [ ] **B3** Lösung: im Lösungsblatt derselbe Ausschnitt aus `l<n>.webp`. Ganze Seite: Seite ohne Kopf neu skaliert, nie über Seitenende umbrechen (eigene Seite).
- [ ] **B4** Übersetzung: alle `anw` in `sprachen-neu*.js` (12 Sprachen) eintragen; `tools/sprachen_pruefen.py` muss grün sein. Lesehilfe auf `anw`.
- [ ] **B5** Word-Export „Bild + Textfelder“: Ausschnitt per Canvas als PNG, `anw` als Textfeld. PDF wie gewohnt.
- [ ] **B6** Vorschläge: `js/blatt/vorschlaege.js` – jede Themenseite zeigt die passenden Duden-Blätter (Spalte „Thema“ unten) als Baustein-Vorschlag.
- [ ] **B7** Prüfen: `tools/fachbuch/baustein_pruefen.py bwgs` für je ein Blatt pro Klasse, mit/ohne Lösung, schmal gezogen, Handy; Screenshots an Moritz.

## Etappe C – Neue Bausteine (nur diese fünf)

Alle mit: eigene Inhalte möglich, Lösung automatisch, „Erstes als Beispiel ausfüllen“, Lesehilfe, Übersetzung der festen Texte, Zufall aus `js/blatt/woerter/` wo sinnvoll, Duden-Vorlage im Dropdown „Vorlage“ (s. Etappe D), Word/PDF.

- [ ] **C1 Wörterschlange / Wortgrenzen** (`woerterschlange`; Duden 23, 24, 26, 40, 44, 81, 82, Test 6): eigener Text oder Wortliste → ohne Leerzeichen. Modi: *Wörter trennen* (Striche setzen), *Satz richtig aufschreiben* (Linien), *Großbuchstabentext* (alles in Großbuchstaben → mit richtiger Groß-/Kleinschreibung abschreiben), *alles klein* (Fehlertext-artig). Form: Zeile, Schlange (Band mit Bogen, wie Duden), Spirale. Lösung: rote Trennstriche bzw. korrekter Text.
- [ ] **C2 Wortbausteine** (`wortbausteine`; Duden 4, 5, 15, 16, 43, 44, 45): Modi *Bausteinkasten* (Vorsilben/Stämme/Endungen in Kästchen → möglichst viele Wörter bilden, Lösung = Liste aller gültigen Wörter), *Endung anhängen* (Verb/Adjektiv → Nomen mit -ung/-heit/-keit/-nis, Adjektive mit -ig/-lich/-isch/-bar, mit Artikel), *Wortstamm markieren*, *Vorsilben-Tabelle* (ver-/vor-/ab-/auf-/mit- × Verben, Lückensätze). **Gültige Wörter nur aus einer geprüften Liste** (`woerter/wortbildung.js`), eigene Eingaben mit eigener Lösung. Kein Unsinnswort in Lösungen.
- [ ] **C3 Geheimschrift** (`geheimschrift`; Duden 32, 77, 78; zugleich Grundlage für den Escape-Plan in `lernplattform`-Notizen): Modi Vokale → Zeichen, Zahlen-ABC (A=1), Verschiebung um n, Spiegelschrift, rückwärts; Schlüsseltabelle ein/aus; eigener Satz; Lösung = Klartext.
- [ ] **C4 Buchstaben einsetzen** (`buchstaben`; Duden 2, 25, 30, 31, 37, 38, 39, 78): Wörter oder Sätze mit Buchstabenlücken; Auswahl über dem Text (ä/e, äu/eu, b/p, d/t, g/k, s/ss/ß, z/tz, k/ck, i/ie, Vokal frei); Modus *Laut tauschen* (Hase → Hose: neuen Vokal/Mitlaut einsetzen, Lösung = alle gültigen Wörter aus Liste). Vorher prüfen, ob `lueckentext` Lücken innerhalb eines Worts schon kann – dann dort als Modus statt neuem Baustein.
- [ ] **C5 Kästchenwörter / Wortumrisse** (`umrisse`; Duden 41; klassisch für 1/2): Wörter als Umrisskästchen (Ober-/Mittel-/Unterlänge je Buchstabe in Grundschrift), Wortspeicher optional; Lösung = Wörter in den Kästchen. Wortlisten aus `woerter/`.

Dazu **kleine Ergänzungen vorhandener Bausteine** (keine neuen):
- [ ] `schreibplan`: Modi *Haiku*, *Rondell* (Duden 65), *Reizwörter* (3–5 Wortkarten + W-Fragen-Stichwörter + Linien, Duden 57), *Cluster* (Kernwort + Äste, Duden 72).
- [ ] `nomen`: Modus *Die vier Fälle* (Fragen wer/wessen/wem/wen; Nomen mit Artikel in Lückensätze, Fall bestimmen), Duden 8. Nur Klasse 4 voreingestellt.
- [ ] Silbenrätsel aus `BAUSTEINE_PLAN.md` (offen) jetzt bauen, Duden 3, 35, 80, Test 5 als Vorlagen.

## Etappe D – Duden-Inhalte als Vorlagen

- [ ] **D1 Mechanismus:** Zuerst prüfen, wie `js/blatt/vorlagen.js` funktioniert. Benötigt wird je Baustein ein Feld „Vorlage“ (Kategorien-Dropdown mit Suche; Quelle wird mitgesetzt). Daten in `js/blatt/bwgs-vorlagen.js`: `{ typ, blatt, titel, d: {…Bausteindaten} }`. Lösung immer aus dem Baustein, nie aus dem Duden-Lösungsblatt abgeschrieben – aber gegen `L_n` gegenprüfen.
- [ ] **D2 Vorlagen anlegen** (Texte wortgetreu, nur offensichtliche Druckfehler korrigieren und notieren):

| Baustein | Duden-Blätter |
|---|---|
| `lueckentext` | 9 Pronomen (Text), 12 Möbelparadies, 61 Rabe und Fuchs, 62 Max und die Mülltonne (mit Adjektiv-Speicher), 68 Käseplätzchen (Satzanfänge), 69 Elternbrief |
| `fehlertext` | 49 Das geteilte Zimmer, Test 2 (Haustiere) |
| `satzglieder` | 19, 20 (Sätze) |
| `satzzeichen` | 18, 83 |
| `rede` | 22, 54 |
| `zeitformen` | 11, 13 |
| `konjugieren` | 10 (trinken, wandern, träumen, schwimmen, teilen, lachen) |
| `steigern` | 14 |
| `nomen` | 6 (Meer: Einzahl/Mehrzahl), 7 und Test 3 (zusammengesetzte Nomen), 8 (vier Fälle) |
| `rechtschreibung` | 37 (b/p d/t g/k Text), 39 (äu/eu), 42 (Wortfamilien) |
| `wortfeld` | 52 Angst, 73 machen, 74 sprechen/gehen/sehen |
| `ordnen` / `satzbau` | 50 Picknick, 55 Fußball, 97 Märchen |
| `stolper` | 79 |
| `richtigfalsch` | 89 (Pippi, Dinosaurier) |
| `lesetext` / `sachtext` | 88 Der Körper, 90 Feuer/Fahrrad, 91 Der Mond, 92 Meerschweinchen, 93, 98 Sage, 99 Fabel, Test 1 Haustiere |
| `abc` / `woerterbuch` | 48 |
| neue C-Bausteine | 23, 24, 81, 82 (C1) · 4, 5, 43, 44, 45 (C2) · 77 (C3) · 2, 30, 31, 38 (C4) · 41 (C5) · 65, 57, 72 (`schreibplan`) |

**Nur Original** (Bilder tragen die Aufgabe, oder freies Schreiben): 1, 15, 16, 17, 21, 25–29, 32–36, 40, 46, 47, 51, 53, 56, 58–60, 63, 64, 66, 67, 70, 71, 75, 76, 78, 80, 84–87, 94–96, 100 (100: Liedtext – nie abschreiben).

## Etappe E – Portal (Themenseiten)

- [ ] **E1 Zuordnung Blatt → Thema** in `bwgs_daten.py` (Spalte `thema`, ID aus `inhalte/deutsch/`). Vorschlag: anlaute 1, 36 · lesen-lernen 2, 3, 76, 78, 81, 82 · wortfamilien 4, 5, 42–45 · nomen 6–8 · pronomen 9 · verben 10–13, 69 · adjektive 14–16, 51 · satzarten 18, 21, 53 · satzglieder 19, 20 · satzzeichen 22, 54, 83 · grossschreibung 23, 24 · doppelkonsonant-dehnung 25–30 · s-laute 31 · rechtschreibstrategien 32–35, 37–41, 46, 49 · woerterbuch 47, 48 · erzaehlung-schreiben 50, 55, 56, 58, 60–64 · kreatives-schreiben 57, 59, 77 · gedichte 65, 100 · beschreiben 66–68, 87 · brief 70 · medien 71 · schreibprozess 72, 75 · wortfeld → passendes Thema für 52, 73, 74 (vorher prüfen) · lesestrategien 79, 80, 88–90, 93 · sachtexte 84–86, 91, 92 · erzaehlen/bildergeschichte 94, 95 · maerchen 96, 97 · fabeln-sagen 98, 99. **17 Verhältniswörter** und **21 Bindewörter** haben kein Thema: Moritz fragen, ob ein Thema „Kleine Wortarten (Präpositionen, Konjunktionen, Adverbien)“ angelegt werden soll (Lehrplanpunkte in `daten/lehrplaene.json` prüfen); Sachinfo dann nur aus Merkblatt 1 belegt, Rest `[[ohne Beleg]]`.
- [ ] **E2** Auf jeder Themenseite Abschnitt „Material“: Karten „Duden Basiswissen · Blatt n · Klasse“ → Pop-up (Aufgabe/Lösung). Merkblätter dort, wo sie passen (Wortarten → nomen, verben, adjektive, pronomen; Fachbegriffe → nomen, verben, satzglieder; Satzglieder → satzglieder). **Keine Sachinfo erfinden** – ohne Buch keine neuen Sachtexte; nur Material, Unterrichtsideen in eigenen Worten (z. B. Würfeldiktat 46 als Methode: Ablauf, wie das Blatt ihn beschreibt) und Wortschatz.
- [ ] **E3** Organisation (Wochenplan, Lerntagebuch, Urkunde, Übungslisten): Pop-ups im Reiter „Unterricht gestalten“ und auf der Werkseite `bwgs`; im Baustein unter „Organisation“ (ganze Seite).
- [ ] **E4** `python3 tools/build.py`, Themenseiten fotografieren (`abschnitt_foto.py`), Desktop + Handy 390 px + Seitenleiste eingeklappt.

## Etappe F – Abschluss

- [ ] Abgleich: alle 100 Blätter + 100 Lösungen, beide Tests mit Lösungen, 3 Merkblätter, Übungslisten, Wochenplan, Lerntagebuch, Urkunde im Portal und im Baustein erreichbar (Skript zählt).
- [ ] Liste an Moritz: Druckfehler/Widersprüche zwischen Blatt und Lösung, Blätter ohne Thema, `ohne Beleg`-Stellen, Größe des Bilder-Zuwachses.
- [ ] README (Grundschule) um „Duden Basiswissen“ ergänzen.

## Reihenfolge

A → B (sofort nutzbar: jedes Blatt aufgabenweise im Editor) → D1 + D2 für vorhandene Bausteine → C1–C5 + Ergänzungen (jeweils sofort mit ihren Vorlagen) → E → F.
