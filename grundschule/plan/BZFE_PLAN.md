# BZfE-Material Ernährungsbildung einarbeiten – Umsetzungsplan

> **Für die Umsetzung (Sonnet):** Aufgabe für Aufgabe abarbeiten, Häkchen `- [ ]` → `- [x]` setzen und nach jeder Aufgabe committen und pushen. Vorher lesen: `grundschule/plan/FACHBUCH_VORGEHEN.md` (Grundsätze) und `grundschule/plan/BMLEH_PLAN.md` (gleiche Technik: Kürzel, PDFs im Repo, Material je Werk, Steckbriefe – Aufgaben 1–3 dort sind erledigt und werden hier nur genutzt). Bei Unklarheiten bei Moritz nachfragen, statt etwas zu erfinden.

**Ziel:** 20 Hefte, Module und Poster des Bundeszentrums für Ernährung (BZfE, Herausgeberin BLE) so ins Grundschulportal einbauen, dass Moritz Ernährungsbildung (Sachunterricht, Schulgarten, Querbezüge Mathe/Deutsch) direkt damit planen kann: belegte Sachinfo, fertige Unterrichtsabläufe, alle Kopiervorlagen und Rezepte als Original-Pop-up, wenige, aber ergiebige Arbeitsblatt-Bausteine.

**Architektur:** Wie BMLEH. Neue Reihe `"reihe": "bzfe"` in `daten/literatur.json`. CC-lizenzierte Hefte liegen als PDF im Repo (`literatur/bzfe/<kürzel>.pdf`), „S.“ öffnet sie an der Seite. Hefte ohne freie Lizenz werden wie Verlagswerke lokal hinterlegt (kein `pdf`-Feld). Kopiervorlagen als Material-Pop-ups `[[mat <kürzel>:<nr>]]`. Neu: Rezeptkarten-Block `:::rezept` mit automatischer Rezeptübersicht.

**Technik:** Python 3 (`tools/build.py`, `tools/fachbuch/*`), Vanilla-JS (`js/app.js`, `js/blatt/*`), poppler, `qpdf`, Playwright.

## Ansätze (erwogen)

| Ansatz | Vorteil | Nachteil | Wahl |
|---|---|---|---|
| **A: wenige neue Themen nach Inhalt (Trinken, Obst und Gemüse, Saison/Region, Getreide und Brot, Milch, Kochen) + bestehende Themen belegen + Rezeptübersicht** | gut sortiert, jedes Heft hat ein klares Zuhause, Rezepte findet man an einer Stelle | zwei Themen (ernaehrung, nutzpflanzen) müssen umgebaut werden | ✔ gewählt |
| B: alles in „Gesunde Ernährung“ | ein Ort | riesige Scrollseite – widerspricht „gut sortiert, eigene Punkte“ | ✘ |
| C: je Heft eine eigene Seite („Projekttag Wasser“, „Milchforscher“ …) | 1:1 wie die Hefte | Inhalte doppelt (z. B. Trinken in drei Heften), keine Verbindung zu Lehrplan und Themen | ✘ |

## Quellen, Kürzel, Lizenz

Ablage-Quelle: `/mnt/user-data/uploads/<präfix>-<dateiname>.pdf` (ist der Upload weg, Moritz um erneutes Hochladen bitten). Versatz Heftseite → PDF-Seite beim Anlegen je Heft prüfen (Missionen und Module haben keine gedruckten Seitenzahlen → PDF-Seite = S.).

| Kürzel | Werk (Best.-Nr./Jahr) | S. | Lizenz → Ablage | Ziel im Portal |
|---|---|---|---|---|
| `cdl` | Clevere Durstlöscher – Unterrichtsmodul ab Kl. 1 (0060/2024) | 7 | CC → Repo | **trinken** |
| `mot` | Wie kommt die Möhre auf den Teller? – Kl. 1/2 (0505/2022) | 18 | CC → Repo | **obst-gemuese** |
| `oss` | Muss Obst immer schön sein? – Kl. 1/2 (0557/2022) | 11 | CC → Repo | **obst-gemuese** |
| `ods` | Was ist Obst der Saison? – Kl. 3/4 (0558/2022) | 12 | CC → Repo | **saison-region** |
| `akl` | Was hat mein Apfel mit dem Klima zu tun? – ab Kl. 3 (0137, 2. Aufl. 2026) | 20 | CC → Repo | **saison-region** |
| `ptg` | Projekttage Ernährung – Spannende Missionen (0829/2026) | 8 | CC → Repo | ernaehrung (Projekttage) |
| `mle` | Mission: Lebensmittel einkaufen (0952/2026) | 16 | CC → Repo | konsum-werbung, muell |
| `mwt` | Mission: Wasser trinken (0953/2026) | 17 | CC → Repo | **trinken** |
| `mog` | Mission: Obst und Gemüse erkunden (0954/2026) | 24 | CC → Repo | **obst-gemuese**, koerper-sinne |
| `mgt` | Mission: Getreide aufspüren (0955/2026) | 18 | CC → Repo | **getreide-brot** |
| `mhf` | Mission: Hülsenfrüchte entdecken (0956/2026) | 17 | CC → Repo | nutzpflanzen (Hülsenfrüchte), ernaehrung |
| `mlr` | Mission: Lebensmittel retten (0957/2026) | 17 | CC → Repo | lebensmittel-wertschaetzen |
| `mes` | So macht Essen Spaß – Entdeckerheft (1318, 14. Aufl. 2025) | 20 | CC → Repo | ernaehrung, obst-gemuese, zaehne |
| `fdk` | Fit für die Küche – Arbeitsheft zum Ernährungsführerschein (1576, 8. Aufl. 2025) | 28 | **nicht frei** → lokal | **kochen** |
| `efa` | Mein Ernährungsführerschein – Ausweis (3948) | 2 | nicht frei → lokal | **kochen** |
| `mfj` | Für Milchforscher und Joghurtdetektive – 15 Module (1684/2017) | 80 | **nicht frei** → lokal | **milch** |
| `sas` | Schmecken mit allen Sinnen – Feinschmeckerkurs 4–7 J. (3613/2019) | 32 | **nicht frei** → lokal | koerper-sinne, ernaehrung, obst-gemuese, getreide-brot, milch |
| `epp` | Die Ernährungspyramide – didaktisches Poster A1 (3914) | 1 | keine Lizenzangabe → lokal | ernaehrung |

**Nicht ins Repo:** die beiden Gutschein-Dateien (`3613_schmecken_mit_allen_sinnen_voucher`, `3941_…_voucher`). Sie enthalten Download-Zugänge (eines mit Passwort) für Material, das hier **nicht** vorliegt: den Lehrkräfte-Ordner „Der Ernährungsführerschein“ (www.bzfe.de/3941) und die Download-Dateien zu „Schmecken mit allen Sinnen“ (Stickerbogen, Ausmalbilder „Vom Acker zum Teller“ u. a.). Passwort und Links nirgends ins Repo schreiben. Moritz in der Abschlussnachricht sagen, dass er diese Dateien selbst herunterladen und hochladen kann, wenn sie dazukommen sollen.

## Globale Vorgaben (gelten für jede Aufgabe)

- Alle Grundsätze aus `FACHBUCH_VORGEHEN.md`: belegt statt erfunden, `[[ohne Beleg]]` für eigene Zusätze, Belege gebündelt hinter `###`-Überschriften, Material nie nachbauen, keine Drive-Links, alles auf Deutsch, „S.“ statt „Seite“, Bilder als WebP.
- **Lizenz und Namensnennung:** CC BY-NC-SA 4.0 gilt bei den CC-Heften nur für Text und Illustrationen, Fotos haben eigene Rechte (Verweis auf der jeweiligen Seite). Im Literatur-Eintrag je CC-Heft Lizenz, Herausgeberin (BLE), Text- und Illustrationsnamen aus dem Impressum nennen (Namensnennung ist Lizenzpflicht).
- **Bilder ausschneiden – nur:** Illustrationen (meist Dorothea Tust), Grafiken (Arnout van Son) und Fotos mit Vermerk „BLE“ (z. B. Klaus Arras, Peter Meyer, Arnout van Son, BLE). **Nie** Fotos mit „stock.adobe.com“, „Fotolia“, „istock“ – die bleiben nur im Original-Pop-up. Keine Fotos, auf denen Personen (auch Kinder, Hände mit Gesicht) erkennbar sind. Aus den nicht freien Heften (`fdk`, `mfj`, `sas`, `epp`, `efa`) keine Bilder in Bausteine übernehmen.
- **Ernährungspyramide:** Die Hefte zeigen verschiedene Stände (2017/2019 ältere Pyramide; Poster `epp` und Hefte 2025/2026 neue Fassung „gut für Mensch und Umwelt“ mit eigenen Feldern für Nüsse sowie „Hülsenfrüchte, Fleisch, Fisch und Ei“). Sachinfo nach `epp` (neuester Stand), ältere Darstellungen nur als Material, Abweichungen in die Unsicherheitenliste. Die vorhandene Aussage im Thema ernaehrung zum DGE-Ernährungskreis bleibt, wird aber nur belegt, wenn ein Heft ihn nennt, sonst `[[ohne Beleg]]`.
- **Liedtexte nie abschreiben** (Hitpyramide in `sas`, Pyramidenlied in `mfj`): nur nennen und auf das Original-Pop-up verweisen.
- **Zahlen** (Zucker je Getränk, Liter am Tag, Tonnen weggeworfener Lebensmittel, Portionen) nur mit Beleg und mit Jahr des Hefts. Widersprechen sich zwei Hefte (z. B. Trinkmenge in `cdl`/`mwt`/`mes`, Würfelzucker-Gewicht in `mwt`/`mfj`): keine Kinderaufgabe dazu, Eintrag in die Unsicherheitenliste.
- **Unterrichtsabläufe:** Die Hefte sind fertige Entwürfe (Einstieg, Erarbeitung, Abschluss, „Ideen für Ihren Projekttag“-Tabellen mit Methode/Dauer/Material). Diese als zugeklappte Karten unter „Unterrichtsideen“ übernehmen (Ziel, Methode, Material, Verweis auf `[[mat …]]`), in eigenen Worten, nichts dazuerfinden.
- **Hygiene und Sicherheit** beim Kochen/Probieren (Hände waschen, Allergien/Unverträglichkeiten vorab bei Eltern erfragen, Messer) so übernehmen, wie die Hefte sie nennen – nicht kürzen.
- Elternbriefe und Einladungsvorlagen (z. B. `mot` M2, `mfj` M01, Missionen S. „Was machen wir? …“) nur als Material-Pop-up.
- Kinderaufgaben-Bausteine nur nach `FACHBUCH_VORGEHEN.md` Schritt 6 und den Editor-Vorgaben (eigene Inhalte möglich, Lösung automatisch, „Erstes als Beispiel ausfüllen“, Lesehilfe muss gehen).
- Screenshots jeder geänderten Themenseite und jedes Bausteins per Playwright (Desktop, Handy 390 px, Seitenleiste eingeklappt), an Moritz schicken.
- Commits ohne Co-Author- oder Claude-Zeilen. Pushen ist erlaubt.

## Reihenfolge und Abhängigkeiten zu BMLEH

- Voraussetzung: BMLEH Aufgaben 1–3 (erledigt).
- **Aufgabe 10 (lebensmittel-wertschaetzen)** erst nach BMLEH Aufgabe 9 (legt das Thema an). Ist die noch offen: diesen Teil überspringen und am Ende nachholen.
- **Milch und Getreide:** BMLEH Aufgabe 7 legt `landwirtschaft` an (Anbau, Nutztiere, Steckbriefe Weichweizen, Gerste, Hausrind …) und Aufgabe 10 dort den Bildsatz `getreide` (aus `laf`). Hier keine zweiten Steckbriefe zu denselben Arten, sondern verlinken. Der Versuch „Butter schütteln“ gehört nach `milch` (dort mit `mfj`-Beleg); `landwirtschaft` verweist nur darauf. Wenn BMLEH Aufgabe 8 ihn schon nach `landwirtschaft` verschoben hat, hierher umziehen und dort Querverweis setzen.

## Worauf bei der Prüfung besonders achten

1. **Lokale Werke:** `[[mfj 23]]` ohne hinterlegte Datei zeigt den gewohnten Hinweis „Buch hinterlegen“, nicht einen kaputten Link; Material-Pop-ups aus `mfj` funktionieren trotzdem (Einzel-PDF im Repo wie beim Schulgarten-Materialband). → Test in Aufgabe 1.
2. **Rezeptübersicht:** Ein Rezept, das in zwei Themen vorkommt (z. B. Konfettiquark in `mog` und `mfj`, Hummus in `mhf` und `fdk`, Obstsalat in drei Heften), steht in der Übersicht **einmal** mit allen Quellen. → Test in Aufgabe 2.
3. **Keine Stockfotos/Personen in `bilder/`:** vor jedem Push `git diff --stat` auf neue Bilder prüfen und jede neue Bilddatei einmal ansehen.
4. **Thema ernaehrung** bleibt unter seiner ID erreichbar (Merkliste, Lehrplan-, Perspektivrahmen-Verknüpfungen). Abschnitte, die in neue Themen wandern, hinterlassen einen Querverweis.
5. **Repo-Größe:** CC-PDFs zusammen ca. 60 MB (vor dem Ablegen mit `du -ch` prüfen; `akl` und `mog` sind groß). Danach `du -sh` < 900 MB, sonst Moritz fragen.

---

## Aufgabe 1: Quellen eintragen

**Dateien:** `literatur/bzfe/*.pdf` (nur die 13 CC-Hefte), `daten/literatur.json`, `js/app.js` (Gruppenüberschrift), `tools/test/test_quellen.py`

- [x] **Schritt 1: Test ergänzen** in `test_quellen.py`: `inline("[[mwt 11]]")` enthält `data-buch="mwt|11"`; `inline("[[mat mog:3]]")` enthält `data-buch="mog|mog:3"`; `inline("[[mfj 23]]")` enthält `data-buch="mfj|23"`.
- [x] **Schritt 2:** pytest → FAIL (Kürzel fehlen).
- [x] **Schritt 3:** 18 Einträge in `literatur.json` nach der Tabelle: `id`, `titel`, `kurz`, `jahr`, `hrsg` („Bundesanstalt für Landwirtschaft und Ernährung (BLE) / Bundeszentrum für Ernährung“), `fach: "sachunterricht"`, `reihe: "bzfe"`, bei CC zusätzlich `pdf` und `lizenz` („CC BY-NC-SA 4.0, Text: …, Illustration: …“ aus dem Impressum). Lokale Werke ohne `pdf`.
- [x] **Schritt 4:** In `literaturHtml()` die Reihe `bzfe` unter der Zwischenüberschrift „Bundeszentrum für Ernährung (BZfE)“ gruppieren (wie „Broschüren des Bundeslandwirtschaftsministeriums“); Lizenzzeile klein und grau unter dem Titel.
- [x] **Schritt 5:** pytest → PASS. Info-Fenster → Literatur fotografieren; Prüfpunkt 1 testen.
- [x] **Schritt 6: Commit + Push** `Quellen: BZfE-Hefte zur Ernährungsbildung`.

## Aufgabe 2: Rezeptkarten und Rezeptübersicht

Rezepte sind Kopiervorlagen und werden **nicht nachgebaut**: Die Karte zeigt nur Eckdaten aus dem Heft, Klick öffnet das Original-Pop-up.

**Dateien:** `tools/build.py`, `js/app.js`, CSS der Karten, Test `tools/test/test_rezept.py`

**Schnittstelle (Markdown, Abschnitt `## Rezepte` in einem Thema):**

```
:::rezept Konfettiquark der Jahreszeit [[mat mog:11]] [[mat mfj:31]]
portionen: 4
herd: nein
jahreszeit: ganzjährig (Gemüse der Jahreszeit)
gruppe: Aufstriche und Dips
:::
```

- Felder nur, wenn sie im Heft stehen (Portionen, Herd/Backofen ja/nein aus den Arbeitsgeräten ablesbar, Zubereitungszeit falls angegeben). `gruppe` ordnet im Raster (Getränke, Aufstriche und Dips, Salate, Frühstück und Müsli, Warme Gerichte, Backen, Süße Speisen).
- `build.py` sammelt alle `:::rezept`-Blöcke aller Themen in `daten/rezepte.json` (Name, Themen-ID, Felder, alle Material-Verweise); gleiche Namen (normalisiert: Kleinschreibung, ohne „der Jahreszeit“) werden zusammengeführt.
- Darstellung im Thema: kleine Karten im Raster (zeilenweise), Kopf = Name + dezente Symbole (Herd/kein Herd, Portionen). Klick öffnet das erste Material, weitere Quellen als kleine Links in der Karte.
- Rezeptübersicht: Abschnitt `## Rezepte` im neuen Thema `kochen` zeigt automatisch **alle** Rezepte des Portals (aus `rezepte.json`), Filter als kleine Umschalter: „ohne Herd“, Gruppe, Thema. Auch vorhandene Rezepte aus dem Schulgarten (`ernte-verwertung`, Apfelringe, Kompott, Brötchen …) dort einbinden, wenn sie als Material vorliegen.

- [x] **Schritt 1: Tests:** (a) Block → Karte mit `data-buch="mog|mog:11"`; (b) zwei Blöcke „Hummus“ in verschiedenen Themen → ein Eintrag in `rezepte.json` mit zwei Quellen; (c) fehlendes Feld → keine leere Zeile.
- [x] **Schritt 2:** pytest → FAIL. **Schritt 3:** umsetzen. **Schritt 4:** pytest → PASS.
- [x] **Schritt 5:** Testseite fotografieren (Desktop, Handy, eingeklappt), Testinhalt entfernen.
- [x] **Schritt 6: Commit + Push** `Themen: Rezeptkarten und Rezeptübersicht`.

## Aufgabe 3: Material-Pop-ups

Mit `material_seite.py <id> <nr> <pdf> <seiten> "<Titel>"`. Titel wie im Heft (inkl. Kennung „AB 3“, „M2“, „A1“ usw.), Nummern fortlaufend je Werk. Rezepte bekommen je ein eigenes Pop-up (für Aufgabe 2). Seitenangaben unten sind PDF-Seiten aus der Sichtung; beim Ausschneiden prüfen.

| Werk | Seiten → Pop-ups |
|---|---|
| `cdl` | 3 AB 1 Meine Trinkgewohnheiten · 4 AB 2 Warum ist Trinken so wichtig? · 5 AB 3 Wie schmeckt Wasser? + AB 4 (gleiche Seite) · 6 AB 5 Mein Schorlentest |
| `mot` | 5 M1 Möhrenacker · 6 M2 Mitbringauftrag (Elternbrief) · 7–10 M3 Fotokarten Möhrensorten (1 Pop-up, mehrseitig) · 11 Richtig Hände waschen · 12 A1 Filmauftrag · 13–14 A2a Wort-Bild-Karten · 15–16 A2b Der Weg der Möhre · 17 A3 SinnExperiment · 18 A4 Rezept Möhrenpommes |
| `oss` | 4 A1 · 5 A2 · 6 A3 · 7–8 M1 Obst-Memo · 9 M2 Frischer Obstsalat · 10 M3 Geheimnis der Apfelschale · 11 M4 (Hinweis: Seite trägt eine `mfj`-Fußzeile – prüfen, Unsicherheitenliste) |
| `ods` | 3 A1 · 4 A2 · 5 A3 Obstkalender · 6 A4 Jahreskreis · 8 M1 Fachwortschatz · 9 Quizrunde · 10 Blinde Kostproben · 11 M4 Forscherfragen · 12 M5 |
| `akl` | 4 A1 · 5 A2 · 7–10 M1 Woher kommen unsere Äpfel? · 11–14 M2 Fachwortschatz · 15 Obstkalender · 16 M5 Bewegungsquiz · 17–19 M6 Lose oder verpackt?/Bananen/Klimafrühstück |
| `ptg` | 5 Wochenplan-Beispiel „Wir retten Obst und Gemüse“ |
| `mle` | 9 Einladung · 10 Wer kennt sich aus? · 11 Einkaufs-Bingo · 12 Rezept Fruchtiger Milchreis · 13 SinnExperiment · 14 Verpackungen sparen · 15 Geschickt platziert |
| `mwt` | 8 Einladung · 9–16 je ein Pop-up (Warum trinken, Schmeckt jedes Wasser gleich?, Zucker in Getränken, Ist saure Limo süß?, Trinkwasser-Film, Mineralwasser-Film, Verpackungen, Dokumentationsfilm) |
| `mog` | 9 Einladung · 10 Was ist das? (Obst) · 11 Was ist das? (Gemüse) · 12 Oben oder unten? · 13 Gemüse von innen · 14 Wer bin ich? · 15 Jahreszeitenuhr · 16–20 Rezepte (je eins) · 21–22 Aufsteller Sinnesparcours · 23 Laufzettel |
| `mgt` | 8 Einladung · 9 Getreidearten · 10–13 Getreideprodukte (1 Pop-up, mehrseitig) · 14–16 Rezepte (je eins) · 17 Ich teste Brot |
| `mhf` | 8 Einladung · 9 So vielseitig sind Hülsenfrüchte · 10 Gibt es Linsenbäume? · 11 Salatbar · 12 Salatsoße · 13 Meine bunte Bohnenbande · 14 Hummus · 15 Linsen-Möhren-Aufstrich · 16 Hülsenfrüchte-Check in der Mensa |
| `mlr` | 9 Einladung · 10 Rettertagebuch · 11 Noch essbar? · 12 Ausgereiftes Obst · 13 Kreative Resteküche · 14 Werde aktiv! · 15 Umfrage · 16 Mensa-Müll |
| `mes` | jede Aufgabenseite 3–18 als eigenes Pop-up (Titel = Seitenüberschrift) |
| `fdk` | 3–26: Arbeitsblätter und Rezepte je eigenes Pop-up (Titel = Seitenüberschrift, Einheit im Titel, z. B. „Einheit 1: Ich teste Brot“) |
| `efa` | 1–2 Ausweis (Vorder- und Rückseite) |
| `mfj` | 41–73 M01–M40 je eigenes Pop-up (Nummern aus dem Heft, Übersicht S. 40) · 74 Wort-Bildkarten · 75 Forscheraufträge · 76 Fotos |
| `sas` | 9 Ernährungspyramide zum Ausmalen · 18 Geschichte „Ein Getreidekorn erzählt“ · 23 Fantasiegeschichte „Schokoladen-Insel“ · 26 und 27 Bewegungsgeschichten · 29 Ausmalbilder-Übersicht |
| `epp` | 1 Poster (A1, Vorschau groß genug zum Lesen) |

- [x] **Schritt 1:** Alle Pop-ups anlegen, `material.json` ergänzen.
- [x] **Schritt 2:** Stichprobe je Werk öffnen und fotografieren (Druck + PDF-Speichern, mehrseitige vollständig, A1-Poster lesbar).
- [x] **Schritt 3: Commit + Push** `Material: BZfE-Kopiervorlagen und Rezepte als Pop-up`.

## Aufgaben 4–10: Themen

Ablauf je Thema wie in BMLEH („Aufgaben 4–9“, Punkte 1–7): lesen, vorhandene Aussagen mit Status belegt/korrigiert/ergänzt/ohne Beleg, `buch:`-Zeile, Abschnitte füllen, Material-Verweise, `## Rezepte` mit `:::rezept`, Querverweise, Lehrplanpunkte aus `daten/lehrplaene.json` und Perspektivrahmen wie bei den anderen Themen, `build.py` ohne Fehler, Screenshots, Commit + Push je Thema. Neue Themen in `REIHE` (Sachunterricht) direkt hinter `ernaehrung` in der angegebenen Reihenfolge, Themenbild im Stil der vorhandenen (`tools/bilder_su.py`).

### Aufgabe 4: Trinken (neu)
- **trinken**, Titel „Trinken – clevere Durstlöscher“, Bereich `mensch`, Klassen 1–4.
- Quellen: `cdl` ganz, `mwt` ganz, `sas` Feinschmeckerstunde 1 (Wasser, S. 10–11), `mes` (Trinken-Stellen).
- Sachinfo: Warum Trinken wichtig ist, Durst, Leitungs- und Mineralwasser (Herkunft – Filme in `mwt` 13–14), Zucker in Getränken (Würfelzucker-Rechnung, `mwt` 11 Lehrerteil), Schorle, Verpackungen (Einweg/Mehrweg/Trinkflasche, `mwt` 15), Trinken in der Schule (Karaffen, Wasserspender – nur was die Hefte sagen).
- Versuche: Wasser-Verkostung, saure Limo, Schorlentest. Unterrichtsideen: Schatzsuche-Einstieg (`cdl` 2), Projekttag-Tabelle `mwt` 4–7, Zuckerausstellung, Dokumentationsfilm.
- Rezepte: Wassermischungen/Getränke aus `mwt` 5, Schorle.
- Querverweise: wasser (Trinkwasser-Abschnitt dort kurz lassen, auf trinken verweisen), ernaehrung, zaehne, muell.

### Aufgabe 5: Obst und Gemüse (neu)
- **obst-gemuese**, Titel „Obst und Gemüse entdecken“, Bereich `mensch`, Klassen 1–4.
- Quellen: `mog` ganz, `oss` ganz, `mot` ganz, `mes` 9–13, 16–17, `sas` Stunden 2–3 (S. 12–15).
- Sidebar-Einträge (Vorschlag): Vielfalt (Obst- und Gemüsearten, Baum/Strauch/Boden), Welche Teile essen wir?, Ein Apfel von innen (Aufbau, braune Apfelstücke – Versuch `oss` A3), Vom Feld in den Laden (Weg der Möhre, 7 Schritte, Sorten), Muss Obst schön sein? (unperfektes Obst, Streuobstwiese), Mit allen Sinnen (Sinnesparcours `mog` 21–23, SinnExperiment-Regeln `mot` A3).
- Rezepte: Gemüsesticks, Obstsalat der Saison, Roter Lassi, Karottensalat, Konfettiquark (`mog`), Möhrenpommes (`mot`), Frischer Obstsalat (`oss`), Beerentraum, Gemüsepommes (`mes`).
- Querverweise: saison-region, nutzpflanzen, Schulgarten obst-beeren, gemueseanbau, ernte-verwertung, garten-sinne (dort jeweils einen Verweis zurück setzen).

### Aufgabe 6: Saison, Region und Klima (neu)
- **saison-region**, Titel „Saison, Region und Klima“, Bereich `mensch`, Klassen 3–4.
- Quellen: `ods` ganz, `akl` ganz, `mes` 10–11, 15, `mog` 15.
- Sachinfo: Saison (Freiland, Gewächshaus, Folientunnel, Lagerobst – Fachwortschatz `ods` M1, `akl` M2), Obstkalender (`akl` 15, `ods` A3 – Tabelle als Karte mit Angebotsstufen, belegt), Transportwege und CO₂ (`akl` M1), lose oder verpackt, fair und bio (`akl` M6). Versuch: Was brauchen Samen zum Wachsen? (`ods` A1).
- Unterrichtsideen: Leitfrage „Warum gibt es im November keine Quarkspeise mit frischen Erdbeeren?“, Quizrunde, Bewegungsquiz, Klimafrühstück.
- Der Abschnitt „Regional und saisonal“ in `nutzpflanzen` und „Nachhaltig essen“ in `ernaehrung` werden zu kurzen Absätzen mit Verweis hierher.
- Querverweise: obst-gemuese, konsum-werbung, Schulgarten gartenjahr-klima, obst-beeren.

### Aufgabe 7: Getreide und Brot (neu) + Hülsenfrüchte
- **getreide-brot**, Titel „Getreide und Brot“, Bereich `mensch`, Klassen 1–4.
- Quellen: `mgt` ganz, `sas` Stunde 4 (S. 16–19, Geschichte „Ein Getreidekorn erzählt“ nur als Pop-up), `fdk` „Ich teste Brot“, Brotgesichter.
- Sachinfo: Getreidearten (7 aus `mgt` 9 / `sas` 19), Getreideprodukte, Vollkorn und Mehltypen (Versuch `mgt` 6), Haferflocken selbst machen (`mgt` 5), Brot testen. Anbau und Steckbriefe der Getreidepflanzen stehen in `landwirtschaft` (BMLEH) → verlinken, nicht doppeln.
- `nutzpflanzen`: Abschnitt „Getreide“ und Versuche „Brot backen“, „Mehl mahlen“ hierher verschieben (Querverweis bleibt); Titel von nutzpflanzen danach prüfen („Nutzpflanzen – Getreide und Kartoffel“ passt dann nicht mehr → mit Moritz abstimmen, Vorschlag „Nutzpflanzen – Kartoffel, Hülsenfrüchte und mehr“).
- **Hülsenfrüchte** als eigener Sidebar-Eintrag in `nutzpflanzen` (`mhf` ganz: Arten `mhf` 9, Linsen mit Getreide angebaut `mhf` 10, Klimahelden, Hörexperiment/Memo, Mensa-Check). Rezepte (Salatbar, Salatsoße, Hummus, Linsen-Möhren-Aufstrich) dort als `:::rezept`.
- Rezepte getreide-brot: Power-Waffeln, Frühstücksbrötchen, Hirsesalat (`mgt`), Müsli Kunterbunt (`mfj`, falls als Material), Brotgesichter (`fdk`).

### Aufgabe 8: Milch und Milchprodukte (neu)
- **milch**, Titel „Milch und Milchprodukte“, Bereich `mensch`, Klassen 1–4.
- Quelle: `mfj` (alle 15 Module, Didaktik S. 4–7, Modulübersicht S. 6). `sas` Stunde 5 (S. 20–21).
- Sidebar: Vielfalt der Milchprodukte (Lernstationen Modul 2 – Stationen als Karten), Woher kommt die Milch? (Modul 7, Milchlexikon), Milch richtig lagern (Modul 8), Aus Milch wird Quark (Modul 9) und Butter selber machen (Modul 14), Zucker in Milchprodukten (Modul 10), Kakao (Modul 11), Milch in der Schule (Modul 12 „Auf Milchkurs“ – Nudging nur als Lehrerwissen), Milchspeisen (Modul 13), Sprache (Modul 15, Wort-Bildkarten → Differenzierung/DaZ).
- Jedes Modul als Unterrichtsidee-Karte (Intention, Methode, Dauer, Material M…).
- Rezepte: Schüttel-Shake, Fruchtiger Joghurt, Konfettiquark, Milchsmoothie, Schokotraum, Grünes Piratenbrot, Butter, Quark (`mfj` M30–M40).
- Querverweise: landwirtschaft (Kuh, Hof), ernaehrung, konsum-werbung (Werbung, Zucker), trinken.

### Aufgabe 9: Kochen in der Schule (neu)
- **kochen**, Titel „Kochen in der Schule – Ernährungsführerschein“, Bereich `mensch`, Klassen 1–4 (Führerschein Kl. 3–4).
- Quellen: `fdk` ganz, `efa`, Hygieneseiten aus `mot` 11, `oss` M2, `mfj` Station 1 und 7, Tischdecken `fdk` 26.
- Sachinfo: Ablauf Ernährungsführerschein (Einheiten laut `fdk`; Hinweis, dass der Lehrkräfte-Ordner nicht vorliegt), Hygiene und Sicherheit, Arbeitsgeräte, Messen und Wiegen (`fdk` 17 – Querbezug Mathe Gewichte/Hohlmaße), Tisch decken und Esskultur, Selbsteinschätzung „Was kannst du?“ (`fdk` 3).
- `## Rezepte` = automatische Gesamtübersicht (Aufgabe 2) **plus** die `fdk`-Rezepte als eigene Blöcke.
- Querverweise: alle Ernährungsthemen, Mathe gewichte/hohlmasse, Schulgarten ernte-verwertung.

### Aufgabe 10: Bestehende Themen belegen und ergänzen
- **ernaehrung**: Ernährungspyramide nach `epp` (acht Gruppen, Ampelfarben, Portion nach Handgröße – nur was das Poster sagt), Pyramidenfrühstück und Zweimal frühstücken (`mfj` 15–16), Frühstück und Pausenbrot (`mes` 4–7, 14), Süßes als Extra (`sas` 22–23), neuer Sidebar-Eintrag **Projekttage** (`ptg`: Aufbau der sechs Missionen, Schritt-für-Schritt, Wochenplan-Beispiel, „Damit die Missionen Spuren hinterlassen“) mit Links auf die sechs Themen. Abschnitte „Trinken“ und „Nachhaltig essen“ kürzen und verweisen. Vorhandene Versuche (Fett-Test, Zucker sichtbar machen, Stärkenachweis) Status prüfen.
- **koerper-sinne**: Geschmackssinn/Sinnesschulung nach `sas` 3–7 (Konzept, Regeln), Sinnesparcours `mog` 21–23, SinnExperiment-Regeln (`mot` A3) – vorhandener „Geschmackstest mit Nasenklammer“ prüfen (Bezug `ods` „Blinde Kostproben“).
- **zaehne**: `mes` 18 „Was ist gut für deine Zähne?“.
- **konsum-werbung**: `mle` ganz (Einkaufs-Bingo, Kassenzone-Rollenspiel, Werbetricks im Supermarkt, Erkundungsgang, Preise), `mfj` Modul 12 Werbung mit Wackelbildern (M29), Modul 10.
- **muell**: Verpackungen sparen (`mle` 14), Getränkeverpackungen (`mwt` 15), lose oder verpackt (`akl` M6).
- **lebensmittel-wertschaetzen** (erst nach BMLEH Aufgabe 9): `mlr` ganz (MHD, Mit den Sinnen prüfen, Resteküche, Rettertagebuch, Umfrage, Tafel-Exkursion, Mensa-Müll), Wochenplan `ptg` 5. Zahlen aus `mlr` 2 mit Jahr 2026 gegen die `zgt`-Zahlen abgleichen (Widerspruch → Liste).
- **Schulgarten**: obst-beeren (Obstkalender `akl`, Apfel untersuchen `oss`), ernte-verwertung (Rezepte in die Übersicht), gemueseanbau („Wer bin ich?“ `mog` 14, „Wie entsteht ein Radieschen?“ `mes` 12), garten-sinne (Sinnesparcours) – nur Querverweise und belegte Ergänzungen, nichts doppeln.
- [x] Commit + Push je Thema. (lebensmittel-wertschaetzen wartet auf BMLEH Aufgabe 9)

## Aufgabe 11: Arbeitsblatt-Bausteine

Nur diese – und jeweils nur, wenn er beim Bauen überzeugt (sonst weglassen und Moritz Bescheid geben). Vorhandenes erweitern statt neu bauen. Alles mit Quelle in der Baustein-Info; Bausteinliste: Sachunterricht → Thema → Unterkategorie.

| Baustein | Inhalt | Quelle | Umsetzung |
|---|---|---|---|
| Bildsatz `obst` | 24 Obstarten als Strichzeichnung (zum Ausmalen geeignet) | `mog` 10 (Illustration Tust, CC) | `AB.bildsatz` in neuer Datei `js/blatt/bausteine-bzfe.js` (in `BLATT_SKRIPTE`/`EDITOR_SKRIPTE` nach `bausteine-bild`), Feld `endung: ".webp"` nutzen. Name „Obst“ ist im Schulgarten vergeben → ID `obst-zeichnungen`, Name „Obstarten“. |
| Bildsatz `gemuese-zeichnungen` | Gemüsearten als Strichzeichnung | `mog` 11 | wie oben |
| Option „mit Artikel“ | Wörter mit der/die/das (stehen auf den Karten) – Querbezug Deutsch | `mog` 10–11 | neues Feld `art` je Eintrag im Bildsatz, Schalter in allen Wort-Modi; Lückenwort-Modus kann den Artikel abfragen |
| Bildsatz `kuechengeraete` | Arbeitsgeräte (Abtropfsieb, Küchenmesser, Sparschäler, Schneidebrett, Schneebesen, Zitronenpresse …) inkl. Modus „Wofür?“ wie bei Gartengeräten | nur CC-Zeichnungen aus `mot` 18, `mog`/`mgt`/`mhf`-Rezepten, `mes` | nur bauen, wenn ≥ 8 verschiedene saubere Zeichnungen zusammenkommen; „Wofür?“-Texte nur aus den Rezepten belegt |
| Reihenfolge-Sätze | Der Weg der Möhre (7 Schritte, BLE-Fotos `mot` 13–14), Richtig Hände waschen (`mot` 11), Woher kommt die Milch? (nur Text, `mfj` M15), Wie entsteht ein Radieschen? (`mes` 12) | s. links | in den vorhandenen Modus „Reihenfolge ordnen“ (`bausteine-ernte.js`, `was:`) als weitere Sätze; mit Bild, wo Bilder erlaubt sind |
| Gruppen-Vorlagen | Wächst am Baum / Strauch / in oder auf dem Boden (`oss` A1, `mes` 9); Gehört in den Kühlschrank – nicht in den Kühlschrank (`mfj` M20/S. 61); Getreideprodukt – kein Getreideprodukt (`mgt` 10–13); Hülsenfrucht – keine Hülsenfrucht (`mhf` 9) | s. links | als neue Vorlagen in `GRUPPEN` von „In Gruppen sortieren“ (`bausteine-sache2.js`); vorher prüfen, ob „Lagerung“ in `bausteine-ernte.js` das Kühlschrank-Thema schon abdeckt – dann dort ergänzen statt doppeln |
| Welche Teile essen wir? | Wurzel, Knolle, Stängel, Blatt, Blüte, Frucht, Samen | `mog` 12 | vorhandenen Modus „Pflanzenteile“ in `bausteine-ernte.js` um die `mog`-Gemüse ergänzen; Zuordnung nur, wo das Heft sie eindeutig zeigt, Abweichungen zu vorhandenen Daten → Liste |
| Saisonkalender | „Wann gibt es bei uns viel …?“ – Monate ankreuzen oder Jahreskreis beschriften; eigene Obst-/Gemüsearten mit eigenen Monaten möglich | `akl` 15 (Angebotsstufen), `ods` A3/A4, `mog` 15 | neuer Baustein in `bausteine-bzfe.js`; Lösung aus den Kalenderdaten („großes/mittleres Angebot“ = Hauptsaison, Regel in der Info nennen); vorher `bausteine-jahr.js` prüfen, ob ein Erntekalender existiert → dann dort erweitern |
| Zucker in Getränken (Mathe-Sachrechnen) | Getränk, Zucker je 100 ml, Menge → Anzahl Würfelzucker; Schätzen–Rechnen–Vergleichen | `mwt` 11 (1 Würfel = 3 g), `mfj` M27 | neuer Baustein, nur eigene Eingaben bzw. Beispiele ohne Markennamen; Rundungsregel einstellbar, Lösung mit Rechenweg nach den Musterlösungs-Vorgaben; bei abweichendem Würfelgewicht in `mfj` nur den `mwt`-Wert nutzen und Liste |

- [x] Je Baustein alle Modi mit und ohne Lösung rendern (`tools/test/baustein_shot.py <typ>` bzw. `tools/fachbuch/baustein_pruefen.py`), auch ½ Breite und mit Lesehilfe; Screenshots an Moritz. Vorschläge je Thema in `js/blatt/vorschlaege.js`.
- [x] Commit + Push je Baustein-Gruppe.

## Aufgabe 12: Abschluss

- [x] `grundschule/plan/BZFE_OFFEN.md`: alle `[[ohne Beleg]]`-Stellen der bearbeiteten Themen, Unsicherheiten (Pyramiden-Versionen, Zahlen-Widersprüche, Fremd-Fußzeile in `oss` S. 11, Titel nutzpflanzen), weggelassene Bausteine mit Grund – auch als Nachricht an Moritz.
- [x] Vollständigkeitsabgleich: je Kürzel jede Seite einem Thema/Material/Rezept zuordnen (Spalte „eingebaut in“); bewusst weggelassen (Werbeseiten für BZfE-Medien, Impressum, Rückseiten) mit Grund.
- [x] Hinweis an Moritz: Lehrkräfte-Ordner Ernährungsführerschein und Download-Material „Schmecken mit allen Sinnen“ liegen nicht vor (nur Gutscheine) – kann er herunterladen und hochladen.
- [x] `FACHBUCH_VORGEHEN.md` ergänzen: Lizenzregel (CC-Hefte ins Repo mit Namensnennung, nicht freie lokal; keine Stockfotos ausschneiden), Rezeptblock `:::rezept`.
- [x] `tools/test/pruef_alle.py` und `python3 tools/build.py` ohne Fehler; Startseite Sachunterricht zeigt die sechs neuen Themen.
- [x] Commit + Push `BZfE: Abschluss, offene Punkte`.
