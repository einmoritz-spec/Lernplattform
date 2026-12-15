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

## Etappe 1 – Klassenleben befüllen (mit Moritz, Schritt für Schritt)
Erst angehen, wenn er Material bringt oder eine Kategorie auswählt.
- **Quellen** wie bei den Fachbüchern (`FACHBUCH_VORGEHEN.md`): nur Belegtes, Formulierungen wörtlich, „S.“-Verweise gebündelt, APA im Quellen-Knopf. Was im Repo schon da ist: Volltexte der Friedrich-Hefte (59 Beiträge erwähnen Rituale, `didaktik:spiele` 22 und `didaktik:bewegung` 11 Beiträge) sowie Praxis Grundschule 4/2025 (Kennenlernspiele, Symbolkarten für ruhige Sitzpositionen).
- **Eintragsformat**: eine Datei pro Kategorie `inhalte/klassenleben/<id>.md`, die `build.py` nach `daten/klassenleben.json` → `eintraege` übernimmt. Ein Eintrag ist eine eigene Karte (zugeklappt, im Raster):
  `titel`, `unter`, `dauer` (Min.), `klassen`, `sozialform`, `bewegung` (ruhig/mittel/viel), `raum` (Klasse/Halle/draußen), `material`, `fach` (optional), `quelle` + S.; danach die Abschnitte Ablauf · Varianten · Tipps.
- **Filter** auf der Kategorieseite: Dauer, Klasse, Bewegung, Raum, ohne Material. Dazu ein Merken-Knopf (Merkliste wie bei den Themen) und ein dezenter Zufallsknopf („Etwas für 5 Minuten“).
- **Kopiervorlagen** (Ämterplan, Exit-Ticket, Spielkarten, Regelplakat) als Bausteine im Arbeitsblatt-Editor, eingeordnet unter einer Sammlung „Klassenleben“. Nur anlegen, wenn sie wirklich gebraucht werden.
- Verknüpfungen: Einträge mit Fachbezug erscheinen auf der Themenseite unter „Unterrichtsideen“. Auf der Kategorieseite stehen passende Didaktik-Beiträge (z. B. Spiele ↔ `didaktik:spiele`).

## Etappe 2 – Klassenwerkzeuge (Smartboard, Tafel)
Ein Knopf in der Kopfzeile (Symbol Tafel, Taste **k**) öffnet ein Vollbild-Overlay mit Reitern. Es gibt keine Kachel auf der Startseite und kein Würfel-Werkzeug.
1. **Timer / Lernuhr**: Restzeit als schrumpfende Scheibe (wie eine Time-Timer-Uhr), große Ziffern, Voreinstellungen 1/3/5/10/15 Min. und frei; Ende optisch, Ton nur optional. Am Ende ist die Scheibe grau, es wird nie rot geblinkt.
2. **Geräuschampel**: nutzt das Mikrofon (Freigabe im Browser), alles bleibt lokal, nichts wird aufgenommen oder gespeichert. Die Schwelle lässt sich per Regler einstellen; die Ampel springt erst nach 2–3 s um, damit sie nicht flackert. Ohne Mikrofon gibt es eine Handschaltung.
3. **Namen ziehen und Gruppen bilden**: Klassenliste mit Vornamen bzw. Kürzeln, nur auf dem Gerät gespeichert (IndexedDB) und nie im Repo. Funktionen: Ziehen ohne Wiederholung, Gruppen nach Größe oder Anzahl, Paare, „nicht zusammen“-Ausnahmen. Mehrere Klassen möglich.
4. **Tafelansicht**: jedes Thema (Kindertext, Bilder, Merksätze, Wortschatz) groß und ohne Bedienelemente; Weiterblättern mit Pfeiltasten.
5. **Ablaufplan für den Tag**: Symbolkarten (wie im Bild „Tagesrituale“) zum Anordnen, mit Haken für erledigte Punkte. Verknüpfung mit Etappe 3: Eine Stundenplanung lässt sich als Ablauf an die Tafel holen.
- Alle Werkzeuge funktionieren offline und werden auf Smartboard (1920 px), Tablet und Handy geprüft.

## Etappe 3 – Stundenplanung (Verlaufsplan)
Neuer Reiter **Planung** in „Unterricht gestalten“ (Unterleiste: Klassenleben · Didaktik · Planung).
- **Meine Planungen**: Übersicht wie „Meine Blätter“, gespeichert in IndexedDB, mit Export und Import als Datei.
- **Kopf**: Thema (Auswahl aus den Portal-Themen), Klasse, Datum, Dauer. Lehrplanbezug und Bildungsstandards kommen automatisch aus dem gewählten Thema und lassen sich anpassen. Lernziele als Liste.
- **Verlauf**: Tabelle mit den Spalten Zeit · Phase · Unterrichtsgeschehen (Lehrkraft/Kinder) · Sozialform · Medien/Material. Die Phasenvorschläge sind Einstieg · Erarbeitung · Sicherung · Reflexion; Bezeichnungen sind frei wählbar. Die Zeiten rechnen sich mit, Zeilen lassen sich verschieben.
- **Hineinziehen** aus einer Seitenleiste: Klassenleben-Einträge (z. B. ein Ritual als Einstieg), Arbeitsblätter aus „Meine Blätter“, Zeitschriftenbeiträge, Themen-Ideen. Sie erscheinen als verlinkte Chips in der Medienspalte.
- **Sachanalyse**: wird aus der Themenseite übernommen, mit den „S.“-Verweisen auf die Literatur. Das ist sein Langzeitziel, die Planung im Portal zu beginnen.
- **Export** als Word (bearbeitbar, Verlaufsplan quer) und als PDF.
- **Unterrichtsentwurf** fürs Praxissemester: eine eigene Vorlage erst bauen, wenn Moritz die Vorgaben der Uni Erfurt bzw. des Seminars liefert (Gliederung nicht raten).

## Etappe 4 – Jahres- und Stoffverteilungsplan
- Schuljahr als Wochenraster. Ferien je Bundesland nur aus offizieller Quelle (Kultusministerien) und jährlich zu prüfen; vorher mit Moritz klären, ob das gewünscht ist oder er die Ferien selbst einträgt.
- Lehrplanpunkte und Themen in Wochen ziehen. Im Lehrplan-Werkzeug zeigt dann ein Haken bzw. Fortschritt, was schon geplant oder behandelt ist.
- Verknüpfung: Eine Woche öffnet ihre Stundenplanungen (Etappe 3).

## Etappe 5 – Differenzierung auf Knopfdruck (Arbeitsblatt-Editor)
- Ein Blatt-Schalter **Niveaus** erzeugt aus einem Blatt drei Fassungen ★ / ★★ / ★★★. Sie werden als eigene Seiten exportiert, die Kennzeichnung ist dezent (Sterne in der Kopfzeile, abschaltbar).
- Jeder Baustein bekommt eine Regel `niveau(d, stufe)`, die nur fachlich Sinnvolles ändert: Zahlenraum, Anzahl, Hilfen (Beispiel ausgefüllt, Rechenstrich, Wortspeicher, Lesehilfe), offene statt geschlossene Formate. Begründung nach PIKAS (natürliche Differenzierung) gehört in den Plan je Baustein.
- Reihenfolge: zuerst die Mathe-Rechenbausteine, dann Deutsch (Rechtschreiben, Lesetext hat schon Niveaus nach IGLU), dann Sachunterricht.
- Prüfen: Übersetzung, Lösung, Word-Export und `sprachen_pruefen.py` für alle drei Fassungen.

## Etappe 6 – Material-Assistenten
- **Wochenplan / Lernplan**: Pflicht- und Wahlaufgaben, Abhak- bzw. Stempelfelder (nutzt den geplanten Baustein „Erledigt-Leiste“ aus `BAUSTEINE_PLAN.md`), Selbsteinschätzung (Bewertungsbaustein), Lösungsblatt zur Selbstkontrolle.
- **Stationen**: aus vorhandenen Blättern Stationskarten (A5, groß), Laufzettel und Lösungskarten erzeugen, dazu eine Lehrkraft-Übersicht. Eng abgestimmt mit dem Escape-Assistenten (`ESCAPE_PLAN`, Variante Stationen), damit es keine doppelten Werkzeuge gibt.
- **Lernzielkontrolle**: Punkte je Aufgabe (automatisch aus der Aufgabenanzahl, änderbar), Summe, Notenschlüssel nach Prozent (Schwellen einstellbar, Vorlage je Bundesland nur mit Beleg), Feld für Bemerkung.

## Etappe 7 – Druckmaterial außer Arbeitsblättern
- Neue Formate im Editor: **A3** (Plakat), **A5** (Karten) und **Karten-Raster** mit Schnittlinien.
- **Merkplakate** aus den Merksätzen der Themen, wörtlich übernommen, in Grundschrift und groß.
- **Wortkarten** aus dem Wortschatz der Themen, mit Bild, Artikelfarbe abschaltbar.
- **Lernwörter-Kartei** und **Bildkarten für die Tafel** (Steckbrief- und Fibelbilder).
- **Anlauttabelle**: nur mit eindeutigen eigenen Bildern; vorher fachlich klären, welche Anlaute bzw. Wörter (Lautgetreue, keine Doppeldeutigkeit).

## Etappe 8 – QR-Codes auf Blättern
- Baustein **QR-Code** mit einer Bibliothek unter MIT-Lizenz in `gemeinsam/lib/`; die Codes werden offline erzeugt.
- Ziele: Lösungsblatt (geteilter Link, nur die Lösung), **Vorlesen** (Seite im Portal liest den Aufgabentext per Sprachausgabe des Geräts in der gewählten Sprache vor, passt zur Mehrsprachigkeit des Editors) oder ein eigener Link.
- Im Word- und PDF-Export als scharfes Vektorbild.

---

### Offene Fragen an Moritz
- Etappe 2: Klassenliste lokal speichern (nur Vornamen bzw. Kürzel) – in Ordnung so?
- Etappe 3: Gibt es eine Vorlage bzw. Vorgaben für Unterrichtsentwürfe im Praxissemester?
- Etappe 4: Ferien automatisch eintragen oder selbst eintragen?
