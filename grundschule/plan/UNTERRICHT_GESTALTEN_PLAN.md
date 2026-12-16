# Plan: Unterricht gestalten und Werkzeuge für den Unterrichtsalltag (Dez. 2026)

Ausgangspunkt: Vorschläge vom 15. Dez. 2026, alle von Moritz gewünscht. Er möchte jede Idee gut durchdacht und nach und nach umgesetzt haben. Der Bereich für Rituale, Spiele usw. bekommt zunächst **nur die Kategorien**; Inhalte arbeitet er später selbst Schritt für Schritt mit ein.

Reihenfolge der Etappen nach Nutzen im Alltag: 2 → 3 → 5 → 6 → 7 → 8 → 4. Etappe 1 läuft nebenher, sobald Material kommt.

---

## Etappe 0 – Neuordnung „Unterricht gestalten“ ✅ (15. Dez. 2026)
- Unterleiste: nur noch **Klassenleben · Didaktik** (vorher 20 Einträge in zwei Zeilen).
- **Klassenleben** (`#/gestalten`, `#/gestalten/klassenleben/<id>`): 12 Kategorien als Bildkarten (4 je Reihe), Kategorieseite mit Seitenleiste und leeren Unterbereichen.
  Daten: `daten/klassenleben.json` (`kategorien` mit `id`, `name`, `farbe`, `unter`; `eintraege` ist noch leer).
  Bilder: `tools/bilder_gestalten.py` → `bilder/gestalten/<id>.svg` (gleicher Zeichenbaukasten `kit.py` wie die Fachkarten; mit `python3 tools/bilder_gestalten.py` neu erzeugen).
- **Didaktik** (`#/gestalten/didaktik`, `…/didaktik/<schlüssel>`): die 19 Zeitschriften-Schlüssel in 4 Gruppen (Lernen gestalten · Vielfalt und Förderung · Medien · Lernorte und Bewegung), Detailseite mit Seitenleiste. Alte Links `#/gestalten/<schlüssel>` werden umgeleitet. Verirrter Schlüssel `didaktik:kinderbuch` → `bilderbuch`.

Kategorien und Unterbereiche:

| Kategorie | Unterbereiche |
|---|---|
| Begrüßung und Abschied | Begrüßungsrituale · Lieder und Verse · Wochenstart · Verabschiedung |
| Stundeneinstieg | Stummer Impuls · Rätsel des Tages · Zahl und Wort des Tages · Kopfrechen-Blitz · Erzählanlässe |
| Tagesrituale | Morgenkreis · Tagesplan · Klassendienste · Geburtstage · Erzählkreis |
| Ruhe und Aufmerksamkeit | Ruhezeichen · Stilleübungen · Übergänge · Lautstärke |
| Bewegung und Entspannung | Bewegungspausen · Energizer · Fantasiereisen · Atem- und Entspannungsübungen · Fingerspiele |
| Spiele | Kennenlernspiele · Lernspiele Mathematik · Lernspiele Deutsch · Kooperationsspiele · Bewegungsspiele · Kurzspiele |
| Gruppen bilden | Partner finden · Gruppen losen · Feste Teams |
| Kooperative Lernformen | Think-Pair-Share · Kugellager · Gruppenpuzzle · Lerntempoduett · Galeriegang · Placemat |
| Stundenabschluss und Feedback | Blitzlicht · Daumenprobe · Zielscheibe · Exit-Ticket · Lerntagebuch |
| Klassenführung | Klassenregeln · Verstärkersysteme · Klassenrat · Streitschlichtung |
| Jahreskreis und Feste | Herbst · Winter · Frühling · Sommer · Schulfeste |
| Vertretungsstunden | 5-Minuten-Füller · Ganze Stunden · Material ohne Vorbereitung |

---

## Etappe 1 – Klassenleben befüllen (mit Moritz, Schritt für Schritt) – läuft
**Stand 16. Dez. 2026:** Grundlage gebaut (Format: `plan/KLASSENLEBEN_FORMAT.md`). 49 Aktivierungen aus Moritz' Material eingearbeitet (Seminar-Handouts Pinker Zeh, Frau/Herr … sagt, Pferderennen, Dobble, Klatsch-Yoga, Bewegungs-ABC, Mitmach-Video sowie alle 42 Karten des fit4future-Kartensets) – geprüft, überarbeitet und verteilt auf Bewegung und Entspannung (Aktivierung, Bewegungspausen, Atem- und Entspannungsübungen, Fantasiereisen), Ruhe und Aufmerksamkeit (Stilleübungen, neu: Konzentrationsspiele) und Spiele. Unterbereich „Energizer“ heißt jetzt „Aktivierung“.
Kategorieseite mit Ideen-Karten (Bewegungspegel, Wirkung als Farbe), Filtern (Dauer, Wirkung, ohne Material), Zufallsknopf; Detailkarte mit Ablauf, „Für die Kinder“, Varianten, Tipps, Wozu, Quelle mit „S.“-Link aufs Original-Kartenset, „Gegenüber der Vorlage geändert“; Merken (Merkliste), Link kopieren, Direktlink `#/gestalten/klassenleben/<kategorie>/<id>`; Suche (f) findet Einträge; Stundenplanung: Einträge als Material wählbar. Tafelansicht je Eintrag mit eigenen Werkzeugen (siehe Format-Datei).

Erst angehen, wenn er Material bringt oder eine Kategorie auswählt.
- **Quellen** wie bei den Fachbüchern (`FACHBUCH_VORGEHEN.md`): nur Belegtes, Formulierungen wörtlich, „S.“-Verweise gebündelt, APA im Quellen-Knopf. Was im Repo schon da ist: Volltexte der Friedrich-Hefte (59 Beiträge erwähnen Rituale, `didaktik:spiele` 22 und `didaktik:bewegung` 11 Beiträge) sowie Praxis Grundschule 4/2025 (Kennenlernspiele, Symbolkarten für ruhige Sitzpositionen).
- **Eintragsformat**: eine Datei pro Kategorie `inhalte/klassenleben/<id>.md`, die `build.py` nach `daten/klassenleben.json` → `eintraege` übernimmt. Ein Eintrag ist eine eigene Karte (zugeklappt, im Raster):
  `titel`, `unter`, `dauer` (Min.), `klassen`, `sozialform`, `bewegung` (ruhig/mittel/viel), `raum` (Klasse/Halle/draußen), `material`, `fach` (optional), `quelle` + S.; danach die Abschnitte Ablauf · Varianten · Tipps.
- **Filter** auf der Kategorieseite: Dauer, Klasse, Bewegung, Raum, ohne Material. Dazu ein Merken-Knopf (Merkliste wie bei den Themen) und ein dezenter Zufallsknopf („Etwas für 5 Minuten“).
- **Kopiervorlagen** (Ämterplan, Exit-Ticket, Spielkarten, Regelplakat) als Bausteine im Arbeitsblatt-Editor, eingeordnet unter einer Sammlung „Klassenleben“. Nur anlegen, wenn sie wirklich gebraucht werden.
- Verknüpfungen: Einträge mit Fachbezug erscheinen auf der Themenseite unter „Unterrichtsideen“. Auf der Kategorieseite stehen passende Didaktik-Beiträge (z. B. Spiele ↔ `didaktik:spiele`).

## Etappe 2 – Klassenwerkzeuge (Smartboard, Tafel) ✅ (16. Dez. 2026)
Recherche (Dez. 2026): ClassroomScreen (26 Widgets, u. a. Timer, Visual Timer, Sound level mit Glättung, Traffic light, Work symbols, Randomizer, Group maker mit „getrennt/zusammen“, manuellem Verschieben und Rotation), Gruppen-Generatoren mit Regeln (Paare „auseinander/zusammen“, Größen höchstens um 1 verschieden, Hinweis, wenn eine Regel nicht erfüllbar ist), leistungsgemischte Gruppen (z. B. in Vierergruppen 1 stark, 2 mittel, 1 schwächer) und Verlauf, damit Gruppen sich nicht wiederholen. Lärmampeln: einstellbare Stufe, Glättung gegen Husten und Klappern, Ampelfarben.

Aufruf: Knopf in der Kopfzeile bzw. Taste **k** → `#/klasse/<werkzeug>`. Die Unterleiste zeigt die Werkzeuge (←/→ wechseln), rechts die Klassenwahl und Vollbild; „h“ blendet die Kopfzeile aus (Tafelbetrieb). Code: `js/klasse/` (eine Datei je Werkzeug, wird erst beim ersten Aufruf geladen), `css/klasse.css`.

Moritz' Vorgaben (15. Dez. 2026): Klassenliste mit Vornamen, nur auf dem Gerät. Regeln „x nicht mit y“ und „a mit b“. Für jedes Kind ein Leistungsniveau 1–5, damit Gruppen gleich stark (homogen) oder gemischt gebildet werden können, z. B. starke Gruppen für schwierige Aufgaben. Partner, Dreier, Vierer usw. Alles „wirklich richtig gut“.

1. **Timer**: Scheibe wie ein Time Timer (Restzeit als Sektor) und große Ziffern; Voreinstellungen, +1 Min., Pause, Stoppuhr. Ton am Ende abschaltbar. Läuft beim Seitenwechsel weiter und ist dann als kleiner Chip in der Kopfzeile sichtbar. Tasten: Leertaste Start/Pause, r zurücksetzen, +/− Minute.
2. **Lautstärke**: Mikrofon über den Browser, nur der Pegel, nichts wird aufgenommen. Ampel und Pegelbalken; die Schwellen für Gelb und Rot werden direkt am Balken verschoben. Empfindlichkeit und Glättung sind einstellbar, Rot kommt erst nach 1 s (Husten, Klappern zählen nicht), zurück erst nach 2 s. Ohne Mikrofon wird die Ampel per Hand geschaltet.
3. **Arbeitsform**: Symbolkarten Sozialform (Einzel-, Partner-, Gruppenarbeit, Sitzkreis) und Lautstärke (Stille, Flüstern, leise sprechen) sowie Melden, Zuhören und Aufräumen. Eine Sozialform und eine Lautstärke werden groß nebeneinander gezeigt, dazu eine Zeile für den Auftrag. Läuft ein Timer, erscheint er klein mit.
4. **Ablauf**: Tagesplan aus Symbolkarten (Fächer, Pausen, Morgenkreis …), optional mit Uhrzeiten. Vorlagen je Wochentag, heute veränderbar, mit Datum und Uhr. Die aktuelle Karte ergibt sich aus der Uhrzeit oder wird per Antippen gesetzt.
5. **Namen ziehen**: rollende Namen, ohne Wiederholung, bis alle dran waren; Abwesende werden übersprungen. 1–3 Namen auf einmal.
6. **Gruppen**: Paare, Dreier, Vierer, Fünfer oder eine Anzahl von Gruppen; der Rest geht auf größere oder kleinere Gruppen. Mischung **zufällig · gemischt · ähnlich stark · Helfer-Paare**, wahlweise nach Allgemein, Mathe, Deutsch …. Regeln werden immer eingehalten; ist eine Regel nicht erfüllbar, wird das gemeldet. „Nicht wie letztes Mal“ ist eingeschaltet. Namen lassen sich per Ziehen umsetzen, Gruppen speichern (feste Teams), Gruppennamen sind Nummern, Farben oder Tiere. Niveaus sind am Bildschirm **nie sichtbar**; nur der Auge-Schalter der Lehrkraft zeigt sie und schlägt bei ähnlich starken Gruppen ★ bis ★★★ für die Aufgaben vor.
7. **Klassenliste**: mehrere Klassen, Namen einfügen (einer pro Zeile), Niveaus 1–5 je Spalte (Allgemein und frei hinzufügbar, z. B. Mathe und Deutsch; standardmäßig verdeckt), „heute abwesend“ (gilt nur für den Tag), Regeln, Sichern und Laden als Datei. Alles bleibt im Browser des Geräts (localStorage), nie im Repo oder in Links.
8. ✅ **Tafelansicht** der Themen (`js/tafel.js`, `css/tafel.css`): Knopf im Themenkopf bzw. Taste **t**. Folien für Titel, Kindertext (in Abschnitte geteilt), Bilder, Merksätze, Versuche und Wortschatz (6 je Folie); Schrift passt sich der Fläche an. ←/→, Wischen, Ziffern 1–6 springen zu einer Folienart, Esc schließt; die Leisten blenden sich nach 2,5 s aus.
- Alle Werkzeuge funktionieren offline und werden auf Smartboard (1920 px), Laptop, Tablet und Handy sowie im dunklen Modus geprüft.

## Etappe 3 – Stundenplanung (Verlaufsplan) ✅ Grundversion (16. Dez. 2026)
Umgesetzt in `js/planung.js`, `css/planung.css` (geladen beim ersten Öffnen von „Planung“): Übersicht (Kopie, Löschen), Editor mit Thema-Suche (Fächer einklappbar), Klasse, Datum, Beginn, Dauer, Lernzielen, automatischem Lehrplan-/KMK-/Perspektivrahmen-Bezug, Material-Sammlung, Verlaufstabelle (Minuten → Uhrzeiten, Summe gegen Dauer, Sozialform, Material-Chips aus Arbeitsblättern, Zeitschriften zum Thema, Klassenwerkzeugen oder frei), Sachanalyse (Sachinformation des Themas aufklappbar + eigener Text) und Notizen. Export als Word (A4 quer) und Drucken/PDF. Am Handy Phasen als Karten. Speicher: localStorage `gsp.planungen`.
Offen: Vorlage für den Unterrichtsentwurf nach Moritz' Vorgaben (schickt er), Klassenleben-Einträge im Material-Wähler, sobald es welche gibt.

Neuer Reiter **Planung** in „Unterricht gestalten“ (Unterleiste: Klassenleben · Didaktik · Planung).
- **Meine Planungen**: Übersicht wie „Meine Blätter“, gespeichert in IndexedDB, mit Export und Import als Datei.
- **Kopf**: Thema (Auswahl aus den Portal-Themen), Klasse, Datum, Dauer. Lehrplanbezug und Bildungsstandards kommen automatisch aus dem gewählten Thema und lassen sich anpassen. Lernziele als Liste.
- **Verlauf**: Tabelle mit den Spalten Zeit · Phase · Unterrichtsgeschehen (Lehrkraft/Kinder) · Sozialform · Medien/Material. Die Phasenvorschläge sind Einstieg · Erarbeitung · Sicherung · Reflexion; Bezeichnungen sind frei wählbar. Die Zeiten rechnen sich mit, Zeilen lassen sich verschieben.
- **Hineinziehen** aus einer Seitenleiste: Klassenleben-Einträge (z. B. ein Ritual als Einstieg), Arbeitsblätter aus „Meine Blätter“, Zeitschriftenbeiträge, Themen-Ideen. Sie erscheinen als verlinkte Chips in der Medienspalte.
- **Sachanalyse**: wird aus der Themenseite übernommen, mit den „S.“-Verweisen auf die Literatur. Das ist sein Langzeitziel, die Planung im Portal zu beginnen.
- **Export** als Word (bearbeitbar, Verlaufsplan quer) und als PDF.
- **Unterrichtsentwurf** fürs Praxissemester: eine eigene Vorlage erst bauen, wenn Moritz die Vorgaben der Uni Erfurt bzw. des Seminars liefert (Gliederung nicht raten).

## Etappe 4 – Jahres- und Stoffverteilungsplan ✅ Grundversion (16. Dez. 2026)
Umgesetzt in `js/jahr.js`, `css/jahr.css` (Reiter „Jahresplan“). Ferien und Feiertage aller 16 Länder 2024–2031 in `daten/kalender.json`, erzeugt mit `tools/kalender.py` aus den offenen Rohdaten der OpenHolidays API (github.com/openpotato/openholidaysapi.data, ODbL 1.0; Stichprobe Thüringen 2026/27 gegen die Ministeriumsangaben stimmt). Vor jedem neuen Schuljahr neu erzeugen. Wochenraster mit Ferienbändern, freien Tagen je Woche (Feiertage), Themen-Chips je Fach (Suche, Bereiche, Klasse zuerst; eigene Einträge), Dauer in Wochen, Ziehen in andere Wochen, Termine je Woche, Stundenplanungen der Woche, Lehrplan-Abdeckung (HE, TH, LSA; ohne Grundlagen/Leistungseinschätzung, nur aktuelle Fassung, LSA je Doppeljahrgang), Druck A4 quer. Am Handy ein Fach zur Zeit.

- Schuljahr als Wochenraster. Ferien je Bundesland nur aus offizieller Quelle (Kultusministerien) und jährlich zu prüfen; vorher mit Moritz klären, ob das gewünscht ist oder er die Ferien selbst einträgt.
- Lehrplanpunkte und Themen in Wochen ziehen. Im Lehrplan-Werkzeug zeigt dann ein Haken bzw. Fortschritt, was schon geplant oder behandelt ist.
- Verknüpfung: Eine Woche öffnet ihre Stundenplanungen (Etappe 3).

## Etappe 5 – Differenzierung auf Knopfdruck (Arbeitsblatt-Editor) ✅ (16. Dez. 2026)
- Ein Blatt-Schalter **Niveaus** erzeugt aus einem Blatt drei Fassungen ★ / ★★ / ★★★. Sie werden als eigene Seiten exportiert, die Kennzeichnung ist dezent (Sterne in der Kopfzeile, abschaltbar).
- Jeder Baustein bekommt eine Regel `niveau(d, stufe)`, die nur fachlich Sinnvolles ändert: Zahlenraum, Anzahl, Hilfen (Beispiel ausgefüllt, Rechenstrich, Wortspeicher, Lesehilfe), offene statt geschlossene Formate. Begründung nach PIKAS (natürliche Differenzierung) gehört in den Plan je Baustein.
- Reihenfolge: zuerst die Mathe-Rechenbausteine, dann Deutsch (Rechtschreiben, Lesetext hat schon Niveaus nach IGLU), dann Sachunterricht.
- Prüfen: Übersetzung, Lösung, Word-Export und `sprachen_pruefen.py` für alle drei Fassungen.

**Stand 16. Dez. 2026:** Die Fassungen-Funktion (★ / ★★ / ★★★ als eigene Blätter) gibt es schon im Editor; sie nutzt `stufen` je Baustein. Mathe hatte 32 Bausteine mit Stufen, jetzt 43. Neu (`bausteine-mathe6.js`, unten):

| Baustein | ★ leicht | ★★ mittel | ★★★ knifflig | Begründung |
|---|---|---|---|---|
| Einmaleins | Tafel, Kernreihen 2/5/10, 30 % Lücken | Tafel, alle Reihen, 50 % | Nachbaraufgaben zu 3/4/6/7/8/9 | erst Kernaufgaben, dann Ableiten aus Nachbaraufgaben (PIKAS) |
| Zerlegen | Zahl 6 | Zahl 8 | Zahl 10 | Zahlzerlegungen bis 10 als Kern; über 10 passt die Schüttelbox nicht |
| Messen | ganze cm | halbe cm | cm und mm | Genauigkeit der Skala |
| Rechenwege | Plus bis 100 | Minus bis 100 | Minus bis 1 000 | Minus mit Übergang ist schwerer, dann größerer Zahlenraum |
| Aufgabenfamilien | bis 10 | bis 20 | bis 100 | Zahlenraum (bei Mal/Geteilt ohne Unterschied) |
| Zahlen vergleichen | bis 20 | bis 100 | bis 1 000 | Zahlenraum, Aufgabenart bleibt |
| Überschlag | Plus | Minus | Mal | Rechenart |
| Ornamente | Zickzack fortsetzen | gemischt fortsetzen | Fehler finden | Fehler finden verlangt das Muster zu erkennen und zu prüfen |
| Vergrößern | genau abzeichnen, mit Startpunkt | doppelt so groß, mit Startpunkt | halb so groß, ohne Startpunkt | Halbieren und eigener Start sind schwerer |
| Römische Zahlen | lesen bis 20 | schreiben bis 100 | gemischt bis 1 000 | Lesen vor Schreiben |
| Kombinatorik | 3 Sorten (Hosen) / 2 Shirts | 4 / 3 | 5 / 4 | Anzahl der Möglichkeiten |

Bewusst ohne Stufen: Wissen-Karte, Merkkasten, Textaufgabe und „Bist du fit?“ (wörtlich aus dem Duden), Zucker (Sachkontext), Muster, Zufall, Lage, Körper, Kalender, Ablesen und Zuordnungen (die Auswahl wechselt den Inhalt, nicht die Schwierigkeit).

Deutsch und Sachunterricht (`js/blatt/stufen.js`, wird nach allen Bausteinen geladen):

| Baustein | ★ leicht | ★★ mittel | ★★★ knifflig | Begründung |
|---|---|---|---|---|
| Lückentext | Wortspeicher, Lücke passend lang | Wortspeicher mit Zusatzwörtern, Lücken gleich lang | ohne Wortspeicher | Hilfen nehmen ab |
| Buchstabensalat | Silben, erste vorn | Buchstaben, erster vorn | Buchstaben ganz gemischt | Silbe vor Buchstabe (Silbenanalytik) |
| Reime | verbinden | ergänzen | selbst finden | erkennen vor produzieren |
| Stolperwörter | Klasse 1 | Klasse 2/3 | Grammatik (Kl. 3/4) | vorhandene Satzlisten |
| Wörtliche Rede | Begleitsatz vorn | hinten | gemischt | Reihenfolge wie im Duden |
| Wortfeld | Wörter zur Auswahl, 6 Strahlen | Auswahl, 8 | ohne Auswahl, 8 | Hilfe und Umfang |
| Zeitformen | regelmäßige Verben | alle | unregelmäßige, andere Formen vorgegeben | Regelhaftigkeit |
| Verben konjugieren | regelmäßig | alle | unregelmäßig | Regelhaftigkeit |
| Lesetraining (Silbenteppich) | ein Anlaut je Zeile, ohne au/ei/eu | Anlaute gemischt | gemischt mit au/ei/eu | Silbenstruktur |
| Wortarten | nur Nomen | Nomen und Verben | Nomen, Verben, Adjektive | Reihenfolge im Lehrplan; Aufgabenstellung passt sich an |
| Lesetext | Fragen ★ | ★ und ★★ | ★★ und ★★★ | Kompetenzstufen IGLU (finden, verknüpfen, bewerten) |
| Kästchenwörter | Wortspeicher, Umrisse in Reihenfolge | Wortspeicher, gemischt | ohne Wortspeicher | Hilfen nehmen ab |
| Forscherbogen | Satzanfänge und Wortspeicher | nur Wortspeicher | ohne Hilfen | Hilfen nehmen ab |
| Karte und Plan | Raster 4 × 4 | 6 × 6 | 8 × 8 | Orientierung im größeren Plan |

Bewusst ohne Stufen: Bausteine, deren Schwierigkeit im eigenen Text steckt (Lesespur, Fehlertext, Dosendiktat, Abschreiben, Sätze ordnen, Markieren, Umschreiben, Silbenrätsel …), Regeln und Fachbegriffe sowie die meisten Sachunterricht- und Schulgarten-Bausteine: Wortspeicher und „Schritt 1 vorgeben“ wirken dort nur in einzelnen Aufgabenarten, drei Stufen würden erzwungen. Diese Hilfen bleiben im Baustein einzeln schaltbar.

## Etappe 6 – Material-Assistenten ✅ Grundversion (16. Dez. 2026)
Umgesetzt in `js/blatt/bausteine-planen.js`: „Wochenplan“, „Laufzettel“ und „Stationskarte“ (halbe oder ganze Seite, Schnittlinie) unter „Klasse und Schulalltag › Lernen planen“; „Punkte“ und „Auswertung und Notenschlüssel“ (Noten 1–6, Smileys oder nur Punkte; Schwellen in Prozent wie an der Schule festgelegt, Vorgabe 95/80/65/50/25; zählt die Punkte-Bausteine des Blatts zusammen) unter „Bewertung und Checklisten“. Feste Texte und Aufgabenstellungen übersetzt (`sprachen-neu-gestalten.js`). Offen: Stationskarten automatisch aus vorhandenen Blättern, Lehrkraft-Übersicht, Abgleich mit dem Escape-Assistenten.

- **Wochenplan / Lernplan**: Pflicht- und Wahlaufgaben, Abhak- bzw. Stempelfelder (nutzt den geplanten Baustein „Erledigt-Leiste“ aus `BAUSTEINE_PLAN.md`), Selbsteinschätzung (Bewertungsbaustein), Lösungsblatt zur Selbstkontrolle.
- **Stationen**: aus vorhandenen Blättern Stationskarten (A5, groß), Laufzettel und Lösungskarten erzeugen, dazu eine Lehrkraft-Übersicht. Eng abgestimmt mit dem Escape-Assistenten (`ESCAPE_PLAN`, Variante Stationen), damit es keine doppelten Werkzeuge gibt.
- **Lernzielkontrolle**: Punkte je Aufgabe (automatisch aus der Aufgabenanzahl, änderbar), Summe, Notenschlüssel nach Prozent (Schwellen einstellbar, Vorlage je Bundesland nur mit Beleg), Feld für Bemerkung.

## Etappe 7 – Druckmaterial außer Arbeitsblättern ✅ Grundversion (16. Dez. 2026)
Umgesetzt in `js/blatt/bausteine-druck.js`: „Wortkarten“ (Wortkarte oder Karteikarte mit Lineatur, Artikelfarben der/die/das abschaltbar, Schnittlinien) und „Merkplakat“ (ganze Seite mit großer Schrift oder nach Inhalt, Symbol, Farbfamilie oder ohne Farbe). Offen: A3/A5 als Blattformat (bis dahin A4 skaliert drucken), Merkplakate direkt aus den Themen-Merksätzen, Bildkarten, Anlauttabelle (nur mit eindeutigen eigenen Bildern).

- Neue Formate im Editor: **A3** (Plakat), **A5** (Karten) und **Karten-Raster** mit Schnittlinien.
- **Merkplakate** aus den Merksätzen der Themen, wörtlich übernommen, in Grundschrift und groß.
- **Wortkarten** aus dem Wortschatz der Themen, mit Bild, Artikelfarbe abschaltbar.
- **Lernwörter-Kartei** und **Bildkarten für die Tafel** (Steckbrief- und Fibelbilder).
- **Anlauttabelle**: nur mit eindeutigen eigenen Bildern; vorher fachlich klären, welche Anlaute bzw. Wörter (Lautgetreue, keine Doppeldeutigkeit).

## Etappe 8 – QR-Codes auf Blättern ✅ Grundversion (16. Dez. 2026)
Baustein „QR-Code“ (`js/blatt/bausteine-qr.js`, Bibliothek `js/blatt/qrcode-lib.js` = qrcode-generator 1.4.4, MIT) unter „Text und Gestaltung“: Ziel „Vorlesen“ (Text + Sprache der Stimme) oder „Link“, Größe 15–70 mm, Ausrichtung, Beschriftung; Code mit OpenCV gegengeprüft. Vorlese-Seite `#/vorlesen?l=<sprache>&t=<text>` (in `js/app.js`): großer Text, Sprachausgabe des Geräts, Wort für Wort markiert, langsamer Modus; RTL für Arabisch/Persisch. Offen: Ziel „Lösung dieses Blatts“ (geteilter Link ist für einen QR-Code zu lang).

- Baustein **QR-Code** mit einer Bibliothek unter MIT-Lizenz in `gemeinsam/lib/`; die Codes werden offline erzeugt.
- Ziele: Lösungsblatt (geteilter Link, nur die Lösung), **Vorlesen** (Seite im Portal liest den Aufgabentext per Sprachausgabe des Geräts in der gewählten Sprache vor, passt zur Mehrsprachigkeit des Editors) oder ein eigener Link.
- Im Word- und PDF-Export als scharfes Vektorbild.

---

### Offene Fragen an Moritz
- Etappe 3: Vorlage für Unterrichtsentwürfe schickt Moritz.
- Etappe 4 (entschieden): Ferien und Feiertage automatisch nach gewähltem Bundesland, wenn verlässliche Daten online zu finden sind (Feiertage lassen sich berechnen, Ferien aus den Beschlüssen der Länder bzw. KMK).
