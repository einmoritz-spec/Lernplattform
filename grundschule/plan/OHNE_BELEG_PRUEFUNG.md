# Prüfung aller „[[ohne Beleg]]“-Stellen im Grundschulbereich

Auftrag (Moritz, 17.12.2026): jede Stelle mit `[[ohne Beleg]]` in `inhalte/<fach>/*.md` prüfen –
fachlich richtig? Beleg aus den Quellen der App (literatur.json, Zeitschriften-Volltexte) oder aus guten
externen Quellen (Fachbücher, Universitäten/Forschungsprojekte, Behörden, Fachgesellschaften, Museen, Duden).
Nicht als Beleg: Studyflix, Lernhelfer, Blogs, Foren, Arbeitsblatt-Anbieter, Shops, KI-Seiten, Wikipedia.
Gefunden → Beleg statt `[[ohne Beleg]]` (neue Web-Quellen mit `"web": true` und `apa` in `daten/literatur.json`).
Nicht belegbar → streichen oder auf das Belegbare kürzen; alter Wortlaut steht unten, damit man ihn wiederherstellen kann.

Reihenfolge: Mathe → Deutsch → Sachunterricht → Schulgarten → Werken. Ausgangsstand: 1.331 Stellen in 135 Dateien
(Mathe 39 Dateien, Deutsch 23, Sachunterricht 32 + 1 Artdatei, Schulgarten 20, Werken 20).

Zählweise je Datei: **geprüft** = Anzahl der Stellen; **belegt** = Aussage unverändert, Beleg ergänzt;
**korrigiert** = Aussage berichtigt oder an die Quelle angepasst und belegt; **gestrichen** = ganz oder teilweise entfernt (Wortlaut unten).

Arbeitshilfen: `python3 tools/ohne_beleg.py` (Stand je Fach), `python3 tools/ohne_beleg.py inhalte/<fach>/<datei>.md` (Stellen mit Abschnitt), `python3 tools/ohne_beleg_protokoll.py eintrag.json` (Zeile hier eintragen).

## Fortschritt

| Fach | Datei | geprüft | belegt | korrigiert | gestrichen |
|---|---|---|---|---|---|
| mathe | roemische-zahlen.md | 25 | 0 | 7 | 18 |
| mathe | zeit-uhr.md | 19 | 0 | 4 | 15 |
| mathe | programmieren.md | 19 | 1 | 4 | 14 |
| mathe | muster-folgen.md | 19 | 0 | 5 | 14 |
| mathe | umfang-flaeche.md | 18 | 0 | 7 | 11 |

## Neue Web-Quellen (daten/literatur.json)

| Kürzel | Quelle | genutzt in |
|---|---|---|
| hemmerz | Hemme (2019), Spektrum der Wissenschaft: Römische und arabische Zahlen | roemische-zahlen |
| duhiiii | Deutsches Uhrenmuseum Furtwangen: IIII oder IV? | roemische-zahlen |
| maaaeg | Huffman (2022), MAA Convergence: ägyptische Hieroglyphenzahlen | roemische-zahlen |
| csubin | CS Unplugged (University of Canterbury): Binärzahlen, CC BY-SA 4.0 | roemische-zahlen |
| ptbsi | PTB (2025): Das Internationale Einheitensystem (SI), Tabelle 8 | zeit-uhr |
| ada1015 | Elspaß & Möller (2012): Atlas zur deutschen Alltagssprache, Uhrzeit 10.15 | zeit-uhr |
| giprim | GI (2019): Kompetenzen für informatische Bildung im Primarbereich | programmieren |
| flpmlsa | Fachlehrplan Mathematik Sachsen-Anhalt (2026) als Beleg im Text | programmieren |
| brgg | Breidenstein, Fritzlar & Tyagunova (2025): Streichhölzer, Umfang und Inhalt von Flächen (peDOCS) | umfang-flaeche |
| lisarf | LISA Sachsen-Anhalt (2026): Impulse für die Unterrichtsentwicklung – Raum und Form | umfang-flaeche |

## Vorher falsch (Korrekturen)
- mathe/roemische-zahlen.md: „Ein Zeichen steht höchstens dreimal hintereinander“ ohne Ausnahme – M darf beliebig oft stehen (Hemme); IIII war lange die übliche Schreibweise (Uhrenmuseum). Ägyptische Zahlen als „Bündelungssystem“ → additives System zur Basis zehn.
- mathe/zeit-uhr.md: „viertel 4“/„dreiviertel 4“ „besonders in Sachsen und Thüringen“ – laut Atlas zur deutschen Alltagssprache in einem breiten Streifen quer durch Deutschland und im Osten Österreichs (rückläufig).
- mathe/programmieren.md: Algorithmus als „Schritt-für-Schritt-Anleitung“ – nach GI: ausführbare Handlungsvorschrift, eindeutig, endlich.
- mathe/muster-folgen.md: Typischer Fehler „Bei wachsenden Figuren wird immer die gleiche Anzahl dazugelegt, obwohl sie wächst“ unklar – fachlich: bei figurierten Zahlen sind die Zuwächse nicht konstant (Steinweg, gm-76).

## Gestrichene Stellen (alter Wortlaut)

### mathe/roemische-zahlen.md

- Sachinfo „Zahlensysteme im Vergleich“ (ersetzt): Unsere Zahlschrift ist ein **Stellenwertsystem**: zehn Ziffern 0 bis 9, der Wert einer Ziffer hängt von ihrer Stelle ab. Andere Kulturen schrieben Zahlen anders: Römische Zahlen sind ein **additives System**, ägyptische Zeichen ein **Bündelungssystem**. Der Vergleich zeigt, warum das Stellenwertsystem so mächtig und die Null so wichtig ist.
- Sachinfo „Regeln“ (ersetzt): Die Werte werden **addiert** (III = 3, XVI = 16). Steht ein kleineres Zeichen **vor** einem größeren, wird es **abgezogen** (IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900). Ein Zeichen steht höchstens dreimal hintereinander (auf Uhren steht aber oft IIII statt IV). Es gibt keine Null.
- Sachinfo „Ägyptische Zahlen“ (Teil gestrichen): … ein **Additionssystem** ohne Stellenwert, das keine Null brauchte.
- Sachinfo „Zweiersystem“ (Satz gestrichen): So lässt sich zeigen, dass auch ein Stellenwertsystem mit anderer Basis funktioniert.
- Typische Fehler: VV statt X; IIII statt IV (auf Uhren ist IIII allerdings üblich). → „VV statt X“ gestrichen
- Typische Fehler: Römische Zahlen werden stellenweise gelesen.
- **Römische Zahlen suchen:** Uhren, Kirchen, Buchkapitel, Jahreszahlen an Gebäuden fotografieren.
- **Geheimschrift-Werkstatt:** Mit ägyptischen Zeichen Nachrichten schreiben.
- **Zweiersystem mit Fingern:** Mit einer Hand bis 31 zählen.
- **Römische Zahlen legen:** Mit Streichhölzern oder Stäbchen Zahlen legen, Streichholz-Rätsel („Lege eine Streichholz um: VI + IV = X“).
- **Eigene Zahlschrift erfinden:** Kinder entwerfen ein eigenes Zahlsystem und schreiben eine Botschaft mit Zahlen.
- **Rechnen ohne Null:** Aufgaben mit römischen Zahlen lösen und das Problem erleben.
- **Geburtsjahre schreiben:** Das Jahr der Einschulung oder der Geburt in römischen Zahlen.
- **Binärarmband:** Perlen in zwei Farben als Binärzahl – Namen oder Alter kodieren.
- **Zahlensystem-Museum:** Poster zu römischen, ägyptischen, babylonischen und indisch-arabischen Zahlen.
- **Römisches Domino:** Zahlen und römische Zeichen verbinden.
- **Zahlen-Memory:** Römische und arabische Schreibweisen.
- **Zahlen-Kryptografie:** Kinder verschlüsseln Botschaften in selbst gewählten Zahlzeichen.
- **Binär-Fingerspiel:** An den Fingern bis 31 zählen (jeder Finger = eine Potenz von 2).
- **Zahlenrätsel:** „Ich bin das römische Zeichen für 50. Welcher Buchstabe bin ich?“
- **Hilfen:** Tabelle mit allen Zeichen, Umwandlungsschritte auf Karten.
- **Fördern:** Erst bis 20 (I bis XX), dann bis 100.
- **Fordern:** Große Zahlen (MCMXCIX), Subtraktionsregel erklären, Binärzahlen umrechnen, Zahlensysteme vergleichen.
- **Fächerverbindung:** Geschichte (Römer, Ägypter), Technik (Computer).

### mathe/zeit-uhr.md

- Sachinfo „Zeit als Größe“ (ersetzt): Zeit ist eine besonders abstrakte Größe: Man kann sie nicht sehen oder anfassen. Kinder unterscheiden **Zeitpunkte** (Wann? – Uhrzeit, Datum: 8:15 Uhr) und **Zeitspannen** (Wie lange? – Dauer: 45 Minuten). Erste Zugänge sind Rhythmen: Tagesablauf, Wochentage, Jahreszeiten.
- Sachinfo „Die Uhr lesen lernen“ (ersetzt): Umgangssprachlich: „Viertel nach 3“, „halb 4“ (= 3:30!), „Viertel vor 4“, regional auch „viertel 4“ (= 3:15) und „dreiviertel 4“ (= 3:45), besonders in Sachsen und Thüringen.
- Sachinfo „Die Uhr lesen lernen“: Die Reihenfolge ist wichtig: erst **volle Stunden**, dann **halbe**, dann **Viertelstunden**, dann **Fünf-Minuten-Schritte** und zuletzt **genaue Minuten**. Der kleine Zeiger zeigt die Stunde, der große die Minuten.
- Sachinfo „Einheiten“ (ersetzt, gestrichen: Woche, 365/366 Tage, „52 Wochen und einen Tag“): 1 min = 60 s, 1 h = 60 min, 1 Tag = 24 h, 1 Woche = 7 Tage, 1 Jahr = 12 Monate = 365 Tage (Schaltjahr 366); ein Jahr hat 52 Wochen und einen Tag (im Schaltjahr zwei Tage).
- Sachinfo „Digital und analog“: **Analoge Uhren** zeigen den Zeitverlauf anschaulich, **digitale Uhren** liefern genaue Zahlen. Kinder sollen beide Zeitangaben kennen und die **24-Stunden-Angabe** (15:30 Uhr = halb vier nachmittags) verstehen.
- Sachinfo „Rechnen mit Zeit“: Zeitspannen werden durch **Ergänzen** berechnet, am besten in Schritten am **Zeitstrahl**: von 7:45 Uhr bis 9:10 Uhr → 15 min bis 8:00, 1 h bis 9:00, 10 min → 1 h 25 min. Wichtig: 1 h = 60 min, nicht 100.
- Unterrichtsideen (doppelt zu primakom „Wandkalender“): - **Klassenkalender:** Geburtstage, Feiertage, Ferien.
- „Halb 4“ wird als 4:30 Uhr verstanden.
- Stunden- und Minutenzeiger werden verwechselt.
- Zeitspannen werden wie Dezimalzahlen berechnet (9:10 − 7:45 = 1:65).
- **Lernuhr** (siehe Ausprobieren) und Bastel-Uhren aus Papptellern.
- **Tagesablauf-Zeitstrahl:** Kinder zeichnen ihren Tag mit Uhrzeiten und Tätigkeiten.
- **Eine Minute schätzen:** Augen zu, aufstehen, wenn man glaubt, eine Minute ist um.
- **Stundenplan-Rechnen:** Wie lange dauert Schule? Wie viele Minuten Pause?
- **Zeit in der Geschichte:** Sonnenuhr, Sanduhr, Kerzenuhr, Wasseruhr bauen und vergleichen.
- **Uhr-Memory:** Analoge und digitale Uhren, Zeitwort und Uhr.
- **Zeigerstellen mit dem Körper:** Arme als Zeiger – „Zeige 6:15 Uhr“.
- **Zeitspannen-Duell:** Karten mit Start- und Endzeit, wer die Dauer zuerst nennt, gewinnt.

### mathe/programmieren.md

- Sachinfo „Informatisches Denken“ (ersetzt): Ein **Algorithmus** ist eine eindeutige Schritt-für-Schritt-Anleitung, die zu einem Ziel führt – wie ein Rezept, eine Spielregel oder eine Wegbeschreibung. **Programmieren** heißt, Algorithmen so aufzuschreiben, dass eine Maschine sie ausführen kann. In der Grundschule geht es um **Denkweisen**: Probleme zerlegen, Muster erkennen, Schritte planen, Fehler suchen.
- Sachinfo „Stufen“: 1. **Unplugged (analog):** ohne Computer – Kinder steuern sich gegenseitig mit Pfeilkarten durch ein Raster, Roboter-Spiele, Tanz-Algorithmen. 2. **Programmierbare (Boden-)Roboter:** Bee-Bot, Blue-Bot, Ozobot – Befehle eingeben und ausprobieren. 3. **Visuelle Programmierung:** Blöcke zusammensetzen, z. B. Scratch Jr, Scratch, Open Roberta, Calliope mini.
- Sachinfo „Grundbegriffe“ (durch GI-Grundbausteine ersetzt; „Schleife“ steht schon unter „Begriffe des Programmierens“): - **Befehl:** einzelne Anweisung (vor, links drehen) - **Sequenz:** Reihenfolge der Befehle - **Schleife:** Wiederholung („4-mal: vor, rechts“) [[pkedform 5]] - **Bedingung:** wenn – dann - **Debuggen:** Fehler finden, Programm prüfen und verbessern
- Links/rechts-Drehungen aus Sicht des Roboters werden verwechselt.
- Drehen und Bewegen werden zu einem Befehl zusammengezogen.
- Schleifen werden nicht genutzt, Programme werden sehr lang.
- **Roboter-Spiel auf dem Schulhof:** Ein Kind ist Roboter, das andere programmiert.
- **Tanz-Algorithmus:** Eine Choreografie als Befehlsfolge mit Schleifen.
- **Pixelbilder:** Bilder als Zahlencodes – Grundidee digitaler Bilder.
- **Scratch Jr:** Einfache Geschichten und Animationen programmieren.
- **Roboter-Befehl:** Partnerspiel mit Pfeilkarten.
- **Schleifen-Tanz:** Bewegungen wiederholen („3-mal klatschen, 2-mal stampfen“).
- **Fehler-Fahndung:** Ein Programm hat einen Fehler, wer findet ihn zuerst?

### mathe/muster-folgen.md

- Sachinfo „Muster als Grundidee“ (ersetzt): Mathematik wird oft als **„Wissenschaft von den Mustern“** bezeichnet. Kinder sollen Regelmäßigkeiten **erkennen, beschreiben, fortsetzen, begründen** und **selbst erfinden**. Das schult genaues Hinsehen und Begründen. In der Grundschule sind das **Farb- und Formenfolgen**, **Zahlenfolgen** und **Muster in Rechnungen**. [[ohne Beleg]]
- Sachinfo „Arten von Mustern“ (ersetzt): Wiederholungsmuster (ABAB, AABAAB), Zahlenfolgen (2, 4, 6, 8 …; 1, 2, 4, 8 …; 1, 4, 9, 16 … Quadratzahlen), wachsende Muster und Figurenfolgen (Plättchentreppen, Streichholzfiguren, Dreieckszahlen), Muster in Rechnungen (1 + 9, 2 + 8 …; 11 · 11, 111 · 111), Muster in der Hundertertafel sowie Bandornamente und Parkette. [[ohne Beleg]]
- Sachinfo „Beschreiben und Begründen“ (ersetzt): Kinder lernen, Regeln in Worten auszudrücken („Es kommen immer 3 dazu“) und vorherzusagen („Das 10. Muster hat … Plättchen“). Gute Muster-Aufgaben fragen nicht nur nach dem nächsten Glied, sondern nach der **Regel** und nach der **Begründung** („Warum bleibt die Summe immer 10?“). Bei wachsenden Figuren hilft die Frage: **Was bleibt gleich, was kommt dazu?** So lernen Kinder, Vermutungen aufzustellen und zu prüfen. Sprache und Zeichnung unterstützen. [[ohne Beleg]]
- Sachinfo „Muster fordern und fördern“ (ersetzt): Muster eignen sich für **natürliche Differenzierung**: Alle Kinder können ein Muster entdecken, verschiedene Tiefen erreichen und ihre Entdeckungen mitteilen. [[ohne Beleg]]
- Typische Fehler (ersetzt): - Bei wachsenden Figuren wird immer die gleiche Anzahl dazugelegt, obwohl sie wächst. [[ohne Beleg]]
- Nur das nächste Glied wird betrachtet, die Regel nicht verallgemeinert.
- **Musterketten:** Aus Perlen, Plättchen oder Steckwürfeln Muster legen und fortsetzen.
- **Mustertheater:** Kinder stellen sich als Muster auf (stehen – sitzen – hocken). Kinder stellen Muster mit Bewegungen dar (klatschen, stampfen, hüpfen).
- **Hundertertafel-Muster:** Reihen färben, Muster beschreiben (Diagonalen, Zickzack).
- **Streichholz-Muster:** Treppen und Zäune bauen, wie viele Hölzer für n Stufen?
- **Muster in der Natur:** Schneckenhäuser, Blätter, Sonnenblumen; Fibonacci als Ausblick.
- **Muster auf Stoffen:** Stoffmuster sammeln und beschreiben.
- **Zahlenfolgen erfinden:** Eine Regel ausdenken, Partner findet sie.
- **Rhythmus und Musik:** Rhythmusmuster klatschen und notieren.
- **Muster raten:** Ein Kind legt den Anfang, die anderen setzen fort.
- **Wer findet die Regel?** Zahlenfolge vorgeben, Regel erraten.
- **Muster-Memory:** Musterkarten und passende Regel.
- **Stempelmuster:** Mit Stempeln Muster legen.
- **Muster klatschen:** Rhythmen im Kreis weitergeben.

### mathe/umfang-flaeche.md

- Der **Umfang** ist die Länge der Randlinie (Zaun um einen Garten), der **Flächeninhalt** die Größe der Fläche (Rasen im Garten). Beide Größen können unabhängig voneinander verändert werden: Zwei Rechtecke mit gleichem Umfang können verschiedenen Flächeninhalt haben und umgekehrt.
- Flächen werden mit Einheitsquadraten ausgelegt (Kästchen, Fliesen, Plättchen) und gezählt; beim Rechteck geht das schnell mit **Reihen mal Spalten** – ein Bezug zum Einmaleins-Punktefeld. Danach kommen Einheiten: **1 cm²** ist die Fläche eines Quadrats mit 1 cm Seitenlänge. Rechteck: Fläche = Länge · Breite; Umfang = 2 · (Länge + Breite). Die Formeln entstehen aus dem Auslegen; zusammengesetzte Figuren werden zerlegt.
- Ein Würfel mit 1 cm Kantenlänge hat den Rauminhalt 1 cm³; ein Quader mit 4 cm, 3 cm und 2 cm Kantenlänge hat 24 cm³. Liter und Milliliter hängen damit zusammen: 1 l = 1 dm³.
- Flächeninhalt und Umfang werden verwechselt.
- Es wird angenommen, größere Fläche bedeute immer größeren Umfang.
- **Zaun bauen:** Mit 20 Streichhölzern oder einem Faden (fester Umfang) möglichst große Weideflächen umzäunen.
- **Geobrett:** Figuren mit gleichem Umfang, aber verschiedenem Flächeninhalt spannen.
- Beim Umfang auf Kästchenpapier werden die Kästchen am Rand gezählt statt der Randstrecken.
- Einheiten werden verwechselt (cm statt cm²).
- Unterrichtsideen „Quader aus 12 Würfeln“ (nur letzter Satz gestrichen): … Ohne Berücksichtigung der Lage gibt es vier Quader: 1 × 1 × 12, 1 × 2 × 6, 1 × 3 × 4, 2 × 2 × 3.
- **Fliesenleger:** Den Tisch oder Klassenraum mit Quadraten (z. B. Zeitungsquadraten, 1 m²) auslegen.
- **Pentominos:** Alle 12 Pentominos haben denselben Flächeninhalt (5 Quadrate) – aber auch denselben Umfang? (Nein: einer hat 10, die anderen 12 Kästchenseiten.)
- **Verpackungen:** Rauminhalt von Schachteln mit Würfeln bestimmen.
- **Wer hat die größte Fläche?** Mit einem Faden mit festem Umfang Formen legen.
- **Quadrat-Zauber:** Mit 12 Plättchen alle Rechtecke legen.
- **Schätzduell:** Fläche eines Kartons schätzen, dann auslegen.
- **Hilfen:** Karopapier, Auslegematerial, Einheitswürfel.
- **Fordern:** zusammengesetzte Figuren, Aufgaben mit fehlender Seite, Optimierungsfragen (Welches Rechteck hat bei gegebenem Umfang die größte Fläche?).
