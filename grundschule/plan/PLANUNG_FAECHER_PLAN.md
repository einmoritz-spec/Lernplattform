# Stundenplanung je Fach nach den Vorgaben des Studienseminars

Stand: 17. Dez. 2026 · Auftrag: Lernziel-Werkstatt und Planung sollen die Referendariats-Unterlagen nutzen und je Fach so funktionieren, wie dort geplant wird. Er plant nicht überall nach GUS.

Alle Seitenangaben unten = PDF-Seite in `grundschule/referendariat/`. Ref-Kürzel im Portal: `ref-<dateiname>`.

## Quellen (gelesen)

| Datei | Herkunft | Inhalt für die Planung |
|---|---|---|
| planungsunterlagen-minimalanforderungen | Studienseminar (allgemein) | Deckblatt, Lernbereich/Leitidee, Hauptziel(e), Teilziele „Die SuS können …“, Verlaufstabelle, Anhang |
| entwurf-anforderungen (Stand 02.2025) | Studienseminar (allgemein) | Gliederung des Entwurfs, Einordnung der Stunde (S. 2), Zielformulierung (S. 3), Verlauf mit didaktischer Reserve (S. 4) |
| ma-hinweise-unterrichtsplanung | Fachseminar (liegt bei Mathe, deckt Ma und De ab) | IDU (S. 1), allg. math. Kompetenzen (S. 2), Lernvoraussetzungen → Teilziel (S. 2), Klafki (S. 3), Stundenthema (S. 3), Ziele (S. 4), Verlauf (S. 6), Einstieg (S. 7), Reflexion/Abschluss (S. 8) |
| de-hinweise-unterrichtsplanung | Fachseminar Deutsch | wie oben, Deutsch-Fassung: Sonderfall Schreiben (S. 1), Hauptziele als „grauer Balken oder Anstrich aus dem Lehrplan“ (S. 4), Teilziele „Die Schülerinnen und Schüler können …“ (S. 4) |
| ma-fachseminar-1 | Fachseminar Mathe (FL Graubner, 25.11.2026) | Stundenthema = Inhalt + Charakter (S. 9), fachspezifische Artikulation (S. 10), allg. math. Kompetenzen als Besonderheit (S. 11), Operatoren → Thillm-Heft 113 (S. 14), 7 Aspekte vollständiger Arbeitsaufträge (S. 15), beide Kompetenzbereiche in die Ziele (S. 41), Rasch-Strukturphasen (S. 64) |
| forschendes-lernen-modelle | Fachseminar Mathe | die zwei Rasch-Modelle mit Phasennamen |
| de-startseminar | Fachseminar Deutsch (Regionalstelle Mitte) | Lehrplan 2010 vs. Erprobungsfassung 26/27 (S. 4–5), didaktische Stufenfolgen je Lernbereich (S. 7–16), IDU (S. 16–28), Hauptziel als Lehrplanzitat (S. 25), Deckblatt/Thema (S. 29), Verlauf mit fachdidaktischem + allgemeinpädagogischem Kommentar, max. 2 Seiten (S. 31), SaKo-Pflicht (S. 35), auszuformulieren (S. 38) |
| hsk-planung-von-unterricht | Fachseminar HSK | lang-/mittel-/kurzfristige Planung (S. 17–32), „Anstrich ≠ Stunde“ (S. 21), Ziel-Beispiel (S. 32), HSK-Artikulation Einstieg/Auseinandersetzung/Anwendung (S. 33) |
| hsk-checkliste-planung | Fachseminar HSK | Gliederung bLP/Prüfung mit Bezügen (Lehrplan, Bildungsplan, Bildungsstandards, Perspektivrahmen, Medienkurs) |
| hsk-zielformulierungen-beispiele | Fachseminar HSK | 4 Beispiele HZ + TZ mit Kompetenzkürzeln |
| hsk-teilzielformulierungen | **Seminarschulverbund Nordthüringen (Leinefelde)**, nicht Erfurt | HZ „mittlerer Grad an Präzision“ (S. 1), 4 Komponenten (S. 2), Bausteinliste je Komponente (S. 3–4), „nicht: erkennen, verstehen …“ (S. 4) |
| operatoren-zielformulierung | Studienseminar | 16 Operatoren mit Begriffsbestimmung |

Nicht vorhanden: Fachseminar-Unterlagen für **Werken** und **Schulgarten** (Schulgarten kommt nur als Beispiel-Stundenthema vor, ma-hinweise S. 3). Das Thillm-Heft Nr. 113 (vollständige Operatorenliste) ist nicht im Repo.

## Ist-Stand (Code)

- `js/planung-ziele.js` (ZielWerkstatt): Grundlage Blumberg/Tänzer Kap. 11, Lehrpläne TH 2026, KMK, LI Hamburg. Je Fach: Satzform (Ma/De/Werken „können“, SU/SG Indikativ), Prüf-Chips (Ma/De/Werken „Beobachtbar“, SU/SG „Zielverb“ + „Präzisiert“), Einordnung (Leitideen/pk/AB, Kompetenzbereiche, lbü. Kompetenzen + Perspektivrahmen, SG-Operatoren, Werken DAH/Tätigkeiten). Aus dem Ref nur der SaKo-Hinweis (Z. 485).
- **Fehler:** `js/planung.js` Z. 122 `fachP = t?.fach || "sachunterricht"` – ohne Thema prüft die Werkstatt jede Stunde als Sachunterricht.
- Stunde: **ein** Stundenziel (`p.grobziel`) + Teilziele. Deutsch braucht zwei Hauptziele.
- Verlauf (`js/planung-verlauf.js`): Vorlagen Grundrhythmus, Roth, AVIVA, „Studienseminar“, Bewegungspause – nicht fachspezifisch. Spalte „Kommentar“ einfach.
- Einheit (`js/planung-einheit.js`): immer GUS (5 Phasen). Laut PLANUNG_LITERATUR_PLAN nur für SU/SG gedacht, „Mathe/Deutsch entscheidet er später“ – jetzt entschieden: nicht GUS.
- Entwurf (`js/planung-entwurf.js`, Vorlage „Studienseminar“): Lernbereich(e) aus den TH-Lehrplanbezügen, allg. math. Kompetenzen, **ein** Hauptziel, Teilziele mit SaKo/MeKo/SeSoKo, Verlauf Zeit/Artikulation/Lehrer-Schüler/Bemerkungen. Arial 12, DIN 1505 – passt zu entwurf-anforderungen.

## Was die Vorgaben je Fach verlangen

| | Mathe | Deutsch | HSK (Sachunterricht) | Schulgarten / Werken |
|---|---|---|---|---|
| Lernbereich | einer, mit LP-Seite | **zwei** (IDU: einer im Mittelpunkt, einer „dient“); Sonderfall Schreiben: 2 Schwerpunkte in einem LB | einer, aus dem LP | (keine Fachvorgabe) |
| Zusätzlich | allg. math. Kompetenzen, i. d. R. **2** (ma-hinweise S. 2), beide Kompetenzbereiche fließen in die Ziele (ma-fs S. 41) | – | Perspektivrahmen-Bezug in der didaktischen Reduktion | – |
| Hauptziel | frei, Stichpunkt oder Satz, kann LP-Formulierungen enthalten, weist Fachspezifik aus | **je LB ein Hauptziel, als Lehrplanzitat** mit Seite, kleine Änderungen in () ok (de-st S. 25); „grauer Balken oder Anstrich“ (de-hw S. 4) | aus dem LP entnommen, auf die Stunde konkretisiert; Beispiel „Der Schüler kennt … und kann …“ (hsk S. 32) | allgemein: Hauptanliegen, mit LP-Bezug (Minimalanforderungen) |
| Teilziele | „Der Schüler kann …“ | „Die Schülerinnen und Schüler können …“; **beide LB** müssen auf TZ-Ebene vorkommen | „Der Schüler kann …“ | „Die SuS können …“ |
| Komponenten | Verhalten (Operator), Bedingung, Inhalt, Qualität – nicht immer alle, aber empfohlen (alle drei Fachseminare) | dito; Beispiel mit „indem“ (de-st S. 34–35) | dito (Nordthüringen-Handout mit Bausteinliste) | dito |
| Kompetenzen | hinter jedem TZ SaKo/MeKo/SeSoKo, **SaKo zwingend** | dito | dito | dito (Minimalanforderungen nennen es nicht, Entwurf schon) |
| Stundenthema | Inhalt + Charakter (Einführung/Übung/Wiederholung) + ggf. Methode | dito, ausformuliert | – | Beispiel SG: „Nützlinge im Garten – Herstellen einer Ohrwurmglocke in Partnerarbeit“ |
| Artikulation | Phasen nach Funktion, konkret benannt (z. B. „Erarbeitung der Rechenstrategie Ergänzen …“); bei entdeckendem Lernen Rasch-Phasen | **didaktische Stufenfolge des Lernbereichs** (Hören 3, Rechtschreiben induktiv 3, Erzählen 5, Lesen Storch 3, Schreibprozess Böttcher 7, Grammatik 4 B, Buchstabeneinführung 3) | Einstieg – Auseinandersetzung – Anwendung/Reflexion mit Unterbegriffen (hsk S. 33) | allgemein (Studienseminar-Vorlage) |
| Verlaufsspalten | Zeit · Artikulation + TZ · Lehrer-/Schülertätigkeit · Bemerkungen/Medien; optional didaktische Route, Denkstufe, Lehrerrolle; **fachdidaktischer Kommentar** | zusätzlich **allgemeinpädagogischer Kommentar**; max. 2 Seiten; Impuls-, Reflexionsfragen und Aufträge ausformuliert | wie allgemein | wie allgemein |
| Einheit | Tabelle der Einheit: Stunde · Datum · Thema und Funktion, Prüfungsstunde markiert (ma-hw S. 3, entwurf S. 2) | dito | lang-/mittel-/kurzfristig; Einheit mit Perspektivvernetzung, Querverbindung Schulgarten, saisonal; „ein Anstrich im LP bedeutet NICHT eine Stunde“; GUS (GDSU-Journal 13 liegt im HSK-Ordner) | Tabelle wie Ma/De |

Für alle Fächer gleich (Studienseminar): Einstieg ≠ Begrüßungsritual/Stundentransparenz (ma-hw S. 7); jede Stunde endet mit Abschluss (Ergebnissicherung, Würdigung, Ausblick), Reflexion ca. 8 Min., Impulsfragen ausformulieren (S. 8); Arbeitsaufträge mit 7 Aspekten Zeit/Wie/Mit wem/Hilfe/Fertig, wenn/Ergebniskontrolle/Was (ma-fs S. 15); Lernvoraussetzungen: Abweichung vom Soll → Teilziel (ma-hw S. 2); Didaktische Reduktion mit Klafkis fünf Fragen (orientierend).

## Seine Entscheidungen (17. Dez. 2026)

1. Satzform: **umschaltbar Uni (Blumberg) | Studienseminar, Standard Studienseminar** (alle Fächer „kann …“).
2. Leinefelde-Handout: **voll nutzen** – Bausteinliste und Warnung bei „erkennen, verstehen, schulen, erfassen, glauben, verinnerlichen, Vorstellungen entwickeln“ in Teilzielen (Quelle im Tooltip als Seminarschulverbund Nordthüringen kennzeichnen).
3. Einheit SU/SG: **Seminar-Tabelle als Standard, GUS als zusätzliche Ansicht**.
4. Deutsch: **Lehrplan 2010 und Erprobungsfassung 26/27 umschaltbar** (5 bzw. 6 Lernbereiche).
5. Werken/Schulgarten: offen – fragen, ob er Seminar-Material dazu hat; bis dahin allgemeine Studienseminar-Vorgaben.

## Konflikte (Ausgangslage vor den Entscheidungen)

1. **Satzform SU/SG.** Werkstatt: Indikativ nach Blumberg („Die Schüler*innen kennen …“). Fachseminar HSK und alle Ref-Beispiele: Teilziele „Der Schüler kann …“. Vorschlag: Schalter „Uni (Blumberg) | Studienseminar“; im Referendariat Standard „Studienseminar“ → alle Fächer „können“, Subjekt je Fach (Ma/HSK „Der Schüler kann“, De „Die Schülerinnen und Schüler können“).
2. **„erkennen, verstehen …“.** Nordthüringen-Handout: nicht verwenden. Blumberg: erlaubt, mit „indem“ präzisieren. HSK-Seminar selbst nutzt „kennt“ im Hauptziel. Vorschlag: im Studienseminar-Modus bei **Teilzielen** rot („nicht abrechenbar“), beim Hauptziel nur Hinweis. Frage: Gilt das Leinefelde-Handout für ihn überhaupt (er ist Regionalstelle Mitte/Erfurt)?
3. **Prüf-Chips.** Ref nennt vier Komponenten (Verhalten, Bedingung, Inhalt, Qualität) statt „Maßstab“. Vorschlag: im Studienseminar-Modus Chips „Operator · Inhalt · Bedingung · Qualität · Kompetenz (SaKo …)“, im Uni-Modus wie bisher.
4. **Einheit für SU/SG.** GUS bleibt wählbar oder wird durch die Seminar-Form (Stoffverteilung/Einheitstabelle mit Perspektiven) ersetzt? Vorschlag: Seminar-Tabelle als Standard für alle Fächer, GUS als zusätzliche Ansicht nur SU/SG.
5. **Werken und Schulgarten.** Keine Fachseminar-Unterlagen. Vorschlag: allgemeine Studienseminar-Vorgaben + Fachoperatoren aus dem Lehrplan; hat er Seminar-Material dazu?
6. **Deutsch: Lehrplan 2010 oder Erprobungsfassung 26/27** für die Lernbereiche (5 vs. 6 LB, de-st S. 4–5). Portal hat beide; welche ist im Ref Standard?

## Umsetzung in Etappen

### Etappe 1 – Fach immer richtig (klein, sofort) – erledigt 17. Dez. 2026
- Umgesetzt: `PL.fachVon(p)` (Thema → p.fach → Einheit), Fach-Chip neben „Thema wählen“, Werkstatt fragt ohne Fach erst nach dem Fach; Entwurf und Lernvoraussetzungen nutzen `fachVon`. Einheit bleibt bis Etappe 4 SU/SG mit e.fach.
- Ohne Thema: Fach-Auswahl in der Stunde (Chips Ma/De/SU/SG/Werken), gespeichert in `p.fach`; Werkstatt bekommt `p.fach`, nie mehr stilles „sachunterricht“.
- Einheit: dasselbe.

### Etappe 2 – Lernziel-Werkstatt im Studienseminar-Modus – erledigt 18. Dez. 2026
- Umgesetzt: Modus-Schalter (gsp.planung.zielmodus, Standard „sem“), Satzanfang wählbar (Standard je Fachseminar, gemerkt je Fach), Hauptziel als Stichpunkt, Prüfung nach vier Komponenten + Kompetenz, „abrechenbar“ (Nordthüringen-Liste; mit „indem“ gilt der Operator als abrechenbar, wie im Beispiel des Startseminars Deutsch „hörend verstehen, indem …“), Bausteine in `daten/lernziele.json` → `seminar` (Fach-Zuordnung von ihm freigegeben; „nachspuren“ korrigiert, drei Qualitäts-Einträge weggelassen, „frei Hand“ und „mit Lineal / Dreieck“ als Bedingung bei Mathe/Werken), Kompetenz-Chips SaKo/MeKo/SeSoKo, Deutsch zwei Hauptziele (`grobziel2`, `grobMeta2`) mit Lernbereich und Prüfung „beide Lernbereiche in Teilzielen“, Mathe `p.amk`, Lehrplanfassung alt/neu in „Aus dem Lehrplan“ (gsp.planung.lpfassung), Entwurf mit Hauptziel 1/2 und amk, Rundgang angepasst.
- Offen: Ref-Beispiele als „Beispiel ansehen“; Thillm-Heft 113; Platzhalter in „Was“/„Tun“ stammen noch aus der alten Werkstatt (nicht aus Seminar-Unterlagen).
- Modus-Schalter (gemerkt), Standard „Studienseminar“.
- Satzform und Subjekt je Fach wie oben; Hauptziel getrennt von Teilzielen behandeln (HZ: Hauptanliegen, mittlere Präzision; TZ: höchste Konkretheit).
- Prüf-Chips nach den vier Komponenten + Kompetenzkürzel; „SaKo fehlt“ als echter Prüfpunkt über alle Teilziele.
- Bausteine: Bedingungs-, Inhalts-, Qualitäts- und Operator-Vorschläge aus hsk-teilzielformulierungen S. 3–4 und operatoren-zielformulierung (je Eintrag „S.“-Link, Hover zeigt die Quelle) – falls Entscheidung 2 das Handout zulässt; sonst nur die Erfurter Operatorenliste.
- Ref-Beispiele (HSK 4 Stunden, Ma Körper/Symmetrie/Tangram, De Tiergeschichte/Lesespur/Hörgeschichte) als „Beispiel ansehen“ mit S.-Link – wörtlich.
- Mathe: allg. math. Kompetenzen als eigenes Feld der Stunde (Hinweis „i. d. R. 2“), nicht nur als Etikett am Ziel.
- Deutsch: **zwei Hauptziele**, je mit Lernbereich; Hauptziel aus dem Lehrplan übernehmen (Lehrplan-Picker gibt es schon: `d.lp`), Kennzeichnung „Zitat“; Prüfung „beide Lernbereiche auf TZ-Ebene“.

### Etappe 3 – Verlauf je Fach – erledigt 18. Dez. 2026
- Umgesetzt (nur im Studienseminar-Modus): Fach-Vorlagen in `js/planung-verlauf.js` (FACH_VL) mit wörtlichen Phasennamen und S.-Links (Ma: Fachseminar S. 10, Rasch S. 1/S. 64; De: Startseminar S. 8–16, Lernbereiche der Stunde zuerst; SU und – auf seinen Wunsch – Schulgarten: HSK S. 33, beschriftet mit dem eigenen Fach; Werken: Studienseminar allgemein). Minuten nur Startwerte. Phasenfeld bricht um, Klick zeigt Vorschläge (HSK-Begriffe gruppiert). Spalte „Fachdidaktischer Kommentar“ (alle Fächer, seine Entscheidung), Deutsch zusätzlich `kommentarAp`; Methode-Spalte in Deutsch dann standardmäßig aus. Arbeitsauftrag 7 Aspekte (`x.auftrag`, Fachseminar S. 15). Prüfpunkte: Teilziele zugeordnet, Abschluss, Reflexion ca. 8 Min. (opt.), Deutsch beide Lernbereiche (über zugeordnete Teilziele). Entwurf: Bemerkungen mit beiden Kommentaren. Korrektur: Schreibprozess ist im Startseminar nicht Böttcher zugeordnet (nur kreatives Schreiben).
- Vorlagen-Liste nach Fach gefiltert, wörtliche Phasennamen mit S.-Link:
  - Mathe: Studienseminar + Rasch A (herausfordernde Situation … Arbeitsergebnisse ordnen) + Rasch B (Aufgabenstellung … Generalisierung und Begründung).
  - Deutsch: je Lernbereich die Stufenfolge aus de-startseminar S. 8–16; bei zwei LB beide wählbar.
  - SU/SG: HSK-Artikulation (Einstieg · Auseinandersetzung · Anwendung/Reflexion mit den Unterbegriffen von S. 33).
  - Werken: Studienseminar allgemein.
- Spalten: „fachdidaktischer Kommentar“ und (Deutsch) „allgemeinpädagogischer Kommentar“ getrennt; TZ-Zuordnung je Phase (gibt es schon).
- Hinweise ohne Erklärtext, nur als dezente Prüfpunkte: Abschluss/Reflexion vorhanden, Reflexionsfragen ausformuliert, Arbeitsauftrag mit 7 Aspekten (kleine Checkliste am Auftragsfeld).

### Etappe 4 – Einheit je Fach – erledigt 18. Dez. 2026
- Umgesetzt: Einheiten für alle Fächer (Fach-Chip ohne Thema), Ansicht „Studienseminar“ (Standard im Seminar-Modus; Ma/De/Werken nur diese, SU/SG Schalter zu GUS, `e.ansicht`): Tabelle der Einheit (Stunden mit `p.funktion` – Einführung, Erarbeitung, Übung, Wiederholung oder eigene –, Stern `e.pruefung`), Didaktische Reduktion mit Klafkis fünf Fragen wörtlich nach Hinweise S. 3 (geteilt mit GUS-Feldern `e.klafki`), SU/SG Mehrperspektivität (`e.perspektiven`, HSK S. 26–29) und unauffällige Haken (`e.mittelfristig`: SU „Querverbindung zu Schulgarten“, SG „Querverbindung zu HSK“ auf seinen Wunsch, „Saisonale Planung / Wetter“, S. 21). Entwurf: Einordnung mit Funktion, Klafki im Seminar-Wortlaut. Übersicht-PDF der Seminar-Ansicht.
- Neue Standard-Einheit „Studienseminar“: Tabelle Stunde · Datum · Thema und Funktion (Einführung/Erarbeitung/Übung …), Prüfungs-/Besuchsstunde hervorgehoben, Stunden verlinkt; geht direkt in den Entwurf (Einordnung der Stunde).
- SU/SG zusätzlich: Perspektiven der Einheit, Querverbindung Schulgarten, Hinweis „ein Anstrich ≠ eine Stunde“ (hsk S. 21); GUS je nach Entscheidung 4.
- Didaktische Reduktion: Klafkis fünf Fragen wörtlich nach ma-hinweise S. 3 (für alle Fächer; GUS-Einheit hat sie schon nach Tänzer S. 138).

### Etappe 5 – Entwurf – erledigt 18. Dez. 2026
- Entwurf, Rundgang: in Etappe 2–4 jeweils mit angepasst. Dazu: „Beispiele“ im Lernziel-Fenster (Seminar-Modus) mit den wörtlichen Zielformulierungen aus Fachseminar Ma S. 41, Startseminar De S. 28/35, Beispielentwurf praktische Prüfung De S. 10, HSK-Beispiele S. 1–2 (`seminar.beispiele`); Platzhalter in Was/Tun/Bedingung/Qualität im Seminar-Modus aus diesen Beispielen (`seminar.platz`), Schulgarten/Werken ohne Beispiel neutral. Thillm-Heft Nr. 113 hat er nicht (18. Dez. 2026).
- Deutsch: Lernbereiche + Hauptziel 1/2, Teilziele je Hauptziel.
- Mathe: allg. math. Kompetenzen aus dem neuen Feld.
- Einordnung der Stunde aus der Einheitstabelle.
- Rundgang (Burger-Menü) anpassen.

Jede Etappe vor dem Push per Screenshot prüfen (Stunde ohne Thema, je Fach eine Stunde, Entwurf-Export).

## Bausteine (Hilfswörter) – Prüfung am Original, 17. Dez. 2026

Mockups 2 sind bei den Bausteinen noch nicht richtig. Befund (hsk-teilzielformulierungen S. 3–4 und operatoren-zielformulierung am Seitenbild geprüft, nicht am ausgelesenen Text):

- Der ausgelesene Text vermischt die Spalten. Im Original stehen „Gemeinsamkeiten und Unterschiede“, „pro und contra“, „Vor- und Nachteile“, „gut betont“, „laut und deutlich unter Beachtung der Satzzeichen“, „im angemessenen Tempo“, „in unterschiedlicher Stimmlage“, „geordnet der Größe nach“ in der Spalte **Qualität**, nicht bei Inhalt. Bausteine nur nach dem Seitenbild erfassen.
- Im Handout sind Einträge über zwei Anstriche gebrochen: „durch Linien miteinander / verbinden“, „nach Anweisung / ausführen“, „einordnen (in einen / Zusammenhang)“; „frei Hand“ und „mit Lineal / Dreieck“ stehen als eigene Anstriche unter „skizzieren“. Beim Erfassen zusammenführen und ihm zeigen (ist eine Deutung, kein Zitat).
- Inhalts-Spalte = Beispiele aus verschiedenen Fächern (Laubbäume, Substantive, Grundaufgaben der Multiplikation mit 2, 4 und 8 …) – **nicht** als Chips anbieten; Inhalt kommt aus Thema/Lehrplan.
- Die Liste ist fächergemischt (Vorlesen/Betonen = Deutsch, berechnen/abmessen = Mathe, experimentieren/protokollieren = HSK). Eine Zuordnung zu Fächern steht nicht im Handout → wäre eigene Sortierung; nur mit seiner Zustimmung, sonst ganze Liste je Komponente zum Aufklappen.
- Erfurter Operatorenliste (16): Begriffsbestimmungen sind sprachbezogen („imitieren“, „mit- und nachsprechen“, „anwenden = schreibtechnische Besonderheiten beim Übertragen von Schriftsprache“). Nicht ungeprüft in Mathe/HSK als Erklärung zeigen; Begriffsbestimmung nur als Hover, wörtlich.
- „alle 50 …“ im Mockup war nicht gezählt (Operatoren-Spalte hat rund 55 Einträge) – beim Bau zählen.
- Erfundenes aus den Mockups raus: Platzhalter „z. B. sie die Wörter im Text markieren“, Hinweistext „besser z. B. markieren oder herausschreiben“, Kinderziel-Beispiele, Chip „SeKo“ (kommt in keiner Unterlage einzeln vor; belegt sind SaKo, MeKo, SeSoKo, SoKo). Platzhalter nur wörtlich aus den Seminar-Beispielen des jeweiligen Fachs.
- Je Fach belegt: Mathe (Handout + Fachseminar), Deutsch (Handout + Startseminar), HSK (Folien, Beispiele, Leinefelde). **Nicht belegt: Schulgarten, Werken** – dort nur allgemeine Vorgaben + Lehrplan-Operatoren. Thillm-Heft Nr. 113 (vollständige Operatorenliste, in Ma- und De-Seminar genannt) fehlt im Repo.
- Noch nicht als Mockup gezeigt: Teilziel-Dialog Deutsch (mit Lernbereich) und Mathe, Lernziel-Box HSK, Schulgarten, Werken.

## Bausteine je Fach – Vorschlag zur Freigabe (17. Dez. 2026, er wählte „je Fach vorsortiert“)

Wortlaut = Original (Seitenbild). Die Fach-Zuordnung ist meine Sortierung, nicht aus dem Handout. „Alle Fächer“ erscheint überall, der Rest zusätzlich im genannten Fach; „alle anzeigen“ klappt immer die ganze Liste auf.

**Bedingung** (Nordthüringen S. 3, 11 Einträge)
- Alle Fächer: in Einzelarbeit · in Partnerarbeit · in Gruppenarbeit · selbstständig · überwiegend selbstständig · mit Lernhilfen · ohne Lernhilfen · mit Hilfe von Stichpunkten · aus dem Gedächtnis
- Deutsch, HSK: mit Hilfe von Nachschlagwerken
- HSK, Schulgarten: anhand der bereitgestellten Experimentiermittel

**Qualität** (S. 3, 19 Einträge)
- Alle Fächer: sicher · zunehmend sicher · inhaltlich richtig · korrekt · mit eigenen Worten · sauber / übersichtlich · gut lesbar · übersichtlich geordnet · sachlogisch geordnet
- Deutsch: wortwörtlich · alphabetisch geordnet · gut betont · laut und deutlich unter Beachtung der Satzzeichen · im angemessenen Tempo · in unterschiedlicher Stimmlage
- Mathe: geordnet der Größe nach
- Deutsch, HSK (stehen im Original unter Qualität, sind inhaltlich eher Inhalt – offen): Gemeinsamkeiten und Unterschiede · pro und contra · Vor- und Nachteile

**Verhalten / Operatoren** (S. 3–4, 53 Anstriche; zusammengeführt: „durch Linien miteinander verbinden“, „nach Anweisung ausführen“, „einordnen (in einen Zusammenhang)“; „frei Hand“ und „mit Lineal / Dreieck“ als Zusätze zu „skizzieren“)
- Alle Fächer: beschreiben · erläutern · begründen · benennen · zuordnen · ordnen · sortieren nach ... · einordnen (in einen Zusammenhang) · miteinander vergleichen · gegenüber stellen · beurteilen · bewerten · argumentieren · formulieren · aufschreiben · notieren · mündlich wiedergeben · schriftlich wiedergeben · frei wiedergeben · kontrollieren · korrigieren · auf ... überprüfen · markieren · unterstreichen · ankreuzen · durch Linien miteinander verbinden · in ...Tabelle übertragen · auflisten / Liste erstellen · sammeln · Fragen stellen · nach Anweisung ausführen · zuhören
- Mathe: lösen · berechnen · ausrechnen · abmessen · zeichnerisch darstellen · skizzieren (frei Hand / mit Lineal / Dreieck)
- Deutsch: abschreiben · nachschreiben · nachspüren · mitschreiben · herausschreiben · Zeichen setzen · aufsagen · vorlesen · vortragen · heraushören
- HSK: experimentieren · protokollieren · interviewen / befragen · zeichnerisch darstellen · skizzieren · abmessen · herausschreiben
- Schulgarten: experimentieren · protokollieren · abmessen (+ Lehrplan-Operatoren wie bisher)
- Werken: abmessen · zeichnerisch darstellen · skizzieren (frei Hand / mit Lineal / Dreieck) (+ Lehrplan wie bisher)
- Warnung in Teilzielen (S. 4): erkennen, verstehen, schulen, erfassen, glauben, verinnerlichen, Vorstellungen entwickeln

**Erfurter Operatoren** (operatoren-zielformulierung, 16; Begriffsbestimmung wörtlich als Hover)
- Alle Fächer: zuordnen · zuhören · benennen (nennen) · beschreiben · vergleichen · zusammenarbeiten · einhalten · entnehmen · einsetzen · agieren
- Nur Deutsch (sprachbezogene Begriffsbestimmung): vortragen · imitieren · mit- und nachsprechen · anwenden · reproduzieren · einbeziehen…wiedergeben

Offen: „nachspüren“ wörtlich lassen oder als „nachspuren“ (vermutlich Tippfehler im Handout)? Die drei Einträge „Gemeinsamkeiten und Unterschiede / pro und contra / Vor- und Nachteile“ bei Qualität lassen (wie Original) oder weglassen?
