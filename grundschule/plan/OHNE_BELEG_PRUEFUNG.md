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
| mathe | vergroessern-parkette.md | 17 | 0 | 1 | 16 |
| mathe | gewichte.md | 16 | 0 | 5 | 11 |
| mathe | geodreieck-zirkel.md | 16 | 0 | 2 | 14 |
| mathe | schriftliche-multiplikation.md | 3 | 0 | 0 | 3 |
| mathe | schriftliche-subtraktion.md | 4 | 0 | 0 | 4 |
| mathe | zahlenraum-1000.md | 4 | 0 | 0 | 4 |
| mathe | zufall.md | 4 | 0 | 0 | 4 |
| mathe | halbschriftlich.md | 5 | 0 | 0 | 5 |
| mathe | schriftliche-addition.md (Sachinfo) | 1 | 0 | 0 | 1 |
| mathe | wuerfelgebaeude.md (Sachinfo) | 2 | 0 | 0 | 2 |
| mathe | zahlenmauern.md (Sachinfo) | 1 | 0 | 0 | 1 |
| mathe | sachaufgaben.md (Typische Fehler) | 1 | 0 | 1 | 0 |
| mathe | kombinatorik.md | 5 | 0 | 0 | 5 |
| mathe | schriftliche-addition.md | 4 | 0 | 0 | 4 |
| mathe | daten-diagramme.md | 5 | 0 | 0 | 5 |
| mathe | wuerfelgebaeude.md | 3 | 0 | 0 | 3 |
| mathe | zahlenmauern.md | 4 | 0 | 0 | 4 |
| mathe | sachaufgaben.md | 6 | 0 | 0 | 6 |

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
| phfzs | Deißler (2005), PH Freiburg: Vorlesungsfolien Geometrie Kap. 4 (Ähnlichkeit, k²) | vergroessern-parkette |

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

### mathe/vergroessern-parkette.md

- Wird eine Figur **maßstäblich vergrößert**, werden alle Strecken mit demselben Faktor multipliziert: Bei **2 : 1** werden alle Seiten doppelt so lang, bei **1 : 2** wird verkleinert. Die Form bleibt gleich, die Winkel bleiben erhalten, nur die Größe ändert sich (**Ähnlichkeit**). Auf Kästchenpapier gelingt das gut: Aus 1 Kästchen werden 2. Der **Maßstab** gibt den Faktor an – bei Landkarten und Plänen ist das alltäglich (1 : 100: 1 cm auf dem Plan sind 100 cm in Wirklichkeit). Bei einer Vergrößerung mit 2 : 1 wird die Fläche viermal so groß.
- Sachinfo „Welche Figuren pflastern lückenlos?“ (gestrichen, Definition und Escher stehen schon belegt unter „Parkettieren“): Ein **Parkett** bedeckt eine Fläche lückenlos und ohne Überlappung mit Figuren. Mit Quadraten, Rechtecken, gleichseitigen Dreiecken und regelmäßigen Sechsecken geht das, ebenso mit jedem beliebigen Dreieck und jedem Viereck; mit regelmäßigen Fünfecken nicht. Die Winkel, die an einem Punkt zusammenstoßen, müssen zusammen 360° ergeben. M. C. Escher hat Parkette mit Tieren gestaltet; Kinder können eigene Parkettfiguren erfinden, indem sie an einer Seite eines Quadrats etwas wegschneiden und es an der gegenüberliegenden Seite wieder ansetzen.
- Nur eine Seite wird verdoppelt, die Form verzerrt sich.
- Beim Vergrößern werden Abstände nicht mitvergrößert.
- Parkettfiguren werden mit Lücken oder überlappend gelegt.
- Beim Fortsetzen eines Bandornaments wird die Grundeinheit nicht erkannt.
- **Parkettwerkstatt:** Mit Moosgummi-Formen Parkette legen und aufkleben.
- **Escher-Parkette:** Eine Seite eines Quadrats verändern und das Stück gegenüber ansetzen.
- **Vergrößern mit Gitter:** Ein Bild auf ein größeres Gitter übertragen.
- **Maßstab erleben:** Zimmer im Maßstab 1 : 20 zeichnen oder Modelle bauen.
- **Karten lesen:** Maßstab von Karten untersuchen und Entfernungen bestimmen.
- **Parkett-Puzzle:** Formen so legen, dass keine Lücken entstehen.
- **Zeichen-Staffel:** Eine Gruppe beginnt ein Muster, die nächste setzt es fort.
- **Vergrößerungs-Rätsel:** Original und vergrößertes Bild zuordnen.
- **Hilfen:** Schablonen, Gitterpapier, Vorlagen zum Nachfahren.
- **Fordern:** Maßstabsrechnen, Parkette mit mehreren Formen, Bandornamente nach ihren Symmetrien ordnen.
- **Fächerverbindung Kunst:** Escher, Ornamente, Mosaike.

### mathe/gewichte.md

- Sachinfo (doppelt zu „Repräsentanten selbst auswiegen“): Wie bei den Längen geht der Weg vom **direkten Vergleich** (in den Händen abwägen) über die **Balkenwaage** zum Wiegen mit **Standardeinheiten**.
- Sachinfo „Masse und Gewicht“ (doppelt zum belegten Folgeabsatz und zu „Die Besonderheit des Gewichts“): Im Alltag sagen wir „Gewicht“, fachlich meint man die **Masse** (in g, kg, t). Das Gewicht ist die Kraft, mit der ein Körper zur Erde gezogen wird. Für die Grundschule genügt: Wir **wiegen** und sprechen vom Gewicht, die Einheiten sind g, kg und t.
- Einheiten (zusammengefasst und belegt): - 1 kg = 1 000 g (½ kg = 500 g, ¼ kg = 250 g) / - 1 t = 1 000 kg
- Sachinfo „Wiegen“ (ersetzt; gestrichen: Briefwaage, „Waage auf null stellen, Last gleichmäßig legen“): Waagen: **Balkenwaage** (Gleichgewicht), Küchenwaage, Personenwaage, Briefwaage, Federwaage. Kinder lernen, die passende Waage auszuwählen und zu benutzen: Waage auf null stellen, Last gleichmäßig legen, Skala ablesen. Auch das **Vergleichen** ohne Zahlen (Balkenwaage im Gleichgewicht) ist wichtig.
- Sachinfo (doppelt zu „Gewicht fühlen“): Schwer bedeutet nicht groß: Ein Wattebausch ist groß und leicht, ein Stein klein und schwer.
- Größe wird mit Gewicht gleichgesetzt.
- Skalen werden falsch abgelesen (Zwischenstriche).
- Beim Umrechnen fehlen Nullen (2 kg 50 g wird als 250 g geschrieben statt 2 050 g).
- **Wiegestationen:** Schulsachen schätzen, wiegen und nach Gewicht ordnen.
- **1-kg-Tüten packen:** Mit Sand, Reis oder Kastanien genau 1 kg abfüllen.
- **Rezepte wiegen:** Backen und Kochen mit Mengenangaben in g und kg.
- **Briefwaage:** Briefe wiegen, Portotabelle lesen.
- **Gewicht raten:** Gegenstand mit geschlossenen Augen heben und schätzen.
- **Leicht oder schwer?** Gegenstände nach Gewicht sortieren.
- **Mit der Waage im Gleichgewicht:** Gewichte kombinieren, bis die Waage ausgeglichen ist.

### mathe/geodreieck-zirkel.md

- Sachinfo „Geodreieck richtig nutzen“ (doppelt zu „Parallelen und rechte Winkel zeichnen“): Mit dem Geodreieck zeichnet man gerade Linien, parallele und senkrechte Linien und misst Strecken und Winkel. Genaues Arbeiten erfordert Übung und Geduld.
- Sachinfo „Zirkel und Kreis“ (ersetzt; Durchmesser und Zirkelhaltung stehen belegt unter „Umgang mit dem Zirkel“): Ein Kreis besteht aus allen Punkten, die vom **Mittelpunkt M** den gleichen Abstand haben. Dieser Abstand ist der **Radius r**. Der **Durchmesser d** ist doppelt so lang wie der Radius. So geht's: Radius einstellen, Spitze fest in den Mittelpunkt setzen, Zirkel am Griff gleichmäßig drehen. Zirkelmuster (Blumen, Rosetten) sind eine kreative Anwendung.
- Sachinfo „Vierecke zeichnen“ (gehört zu Ebene Figuren, dort belegt): Quadrat, Rechteck, Raute, Parallelogramm, Trapez und Drachenviereck lassen sich nach Eigenschaften ordnen (parallele Seiten, gleich lange Seiten, rechte Winkel). Das Quadrat hat alle diese Eigenschaften und gehört zu allen Familien. Beim Zeichnen werden die Eigenschaften erlebbar: Rechteck mit 4 rechten Winkeln, Parallelogramm mit zwei Paaren paralleler Seiten, Raute mit 4 gleich langen Seiten.
- Radius und Durchmesser werden verwechselt.
- Beim Messen wird am Rand statt beim Nullpunkt angesetzt.
- Die Zirkelspitze verrutscht, der Kreis schließt nicht.
- **Zirkelkunst:** Rosetten, Blumenmuster und Mandalas mit dem Zirkel zeichnen und ausmalen.
- **Haus der Vierecke:** Vierecke nach Eigenschaften sortieren.
- **Geodreieck-Führerschein:** Stationen mit Aufgaben (Messen, Parallelen, rechte Winkel).
- **Plan zeichnen:** Klassenzimmer oder Schulhof maßstabsgetreu zeichnen.
- **Winkel suchen:** Im Raum rechte Winkel finden und prüfen.
- **Zeichenrätsel:** Ein Kind beschreibt eine Figur, das andere zeichnet.
- **Schätzen und Messen:** Länge schätzen, dann messen – wer liegt am nächsten?
- **Linienrennen:** Mit Geodreieck Linien in Spuren zeichnen, ohne den Rand zu berühren.
- **Hilfen:** Geodreieck mit farbigen Markierungen, Linienvorlagen; Geodreieck und Zirkel für Linkshänder bereithalten.
- **Fordern:** Winkel messen und zeichnen, Figuren nach Beschreibung konstruieren.

### mathe/schriftliche-multiplikation.md

- Unterrichtsideen / Weitere Ideen: - **Anwendungen:** Preise, Wegstrecken, Verpackungseinheiten.
- Spiele und Methoden: - **Ergebnis-Bingo:** Karten mit Produkten.
- Spiele und Methoden: - **Multiplikations-Memory:** Aufgabe und Ergebnis mit Malkreuz.

### mathe/schriftliche-subtraktion.md

- Typische Fehler / Weitere: - Kinder, die zu Hause ein anderes Verfahren gezeigt bekommen, mischen die Übertragstechniken.
- Unterrichtsideen / Weitere Ideen: - **Tauschbörse mit Spielgeld:** 1-€-Münzen in 10-ct-Münzen tauschen und so Minusaufgaben lösen.
- Unterrichtsideen / Weitere Ideen: - **Nullen-Werkstatt:** Gezielt Aufgaben wie 600 − 248 oder 1000 − 374 untersuchen.
- Spiele und Methoden: - **Subtraktions-Bingo:** Bingokarten mit Differenzen.

### mathe/zahlenraum-1000.md

- Typische Fehler / Weitere: - Beim Weiterzählen über Hunderter: Auf 299 folgt „2100“ statt 300.
- Unterrichtsideen / Weitere Ideen: - **Tausend sammeln:** Die Klasse sammelt 1000 Dinge und bündelt sie in Zehnerbecher und Hunderterkisten.
- Unterrichtsideen / Weitere Ideen: - **Zahlenstrahl im Flur:** Ein 10 m langer Strahl, jeder Meter ein Hunderter.
- Spiele und Methoden: - **Zahlenjagd:** Zahlenkarten im Raum verstecken, Aufgaben wie „Finde die Zahl 758“.

### mathe/zufall.md

- Unterrichtsideen / Weitere Ideen: - **Würfelrennen:** 11 Pferde (2–12) laufen bei ihrer Würfelsumme einen Schritt – welches gewinnt am häufigsten?
- Unterrichtsideen / Weitere Ideen: - **Münzwurf-Serien:** Kinder werfen 50-mal, Ergebnisse als Strichliste.
- Unterrichtsideen / Weitere Ideen: - **Wetterbericht:** Was bedeutet „30 Prozent Regenwahrscheinlichkeit“?
- Spiele und Methoden: - **Würfelduell:** Wer hat mehr Sechsen?

### mathe/halbschriftlich.md

- Unterrichtsideen / Weitere Ideen: - **Aufgabenpäckchen mit Mustern:** 27 · 4, 27 · 40, 27 · 400.
- Unterrichtsideen / Weitere Ideen: - **Rechenweg-Kärtchen:** Kärtchen mit Teilschritten in die richtige Reihenfolge bringen.
- Spiele und Methoden: - **Rechenwege raten:** Ein Kind rechnet, die anderen raten, welche Strategie benutzt wurde.
- Spiele und Methoden: - **Fehlerjäger:** Rechenwege mit Fehlern finden und korrigieren.
- Differenzierung: - **Hinweis:** Nicht alle Kinder müssen alle Strategien nutzen – wichtig ist, dass sie einen sicheren Weg haben und andere verstehen.

### mathe/schriftliche-addition.md (Sachinfo)

- Sachinfo „Produktives Üben mit Ziffernkarten“ (Satz gestrichen): Hintergrund: Drei dreistellige Summanden verbrauchen alle neun Ziffernkarten; ihre Ziffernsumme ist 45, deshalb ist jede so gebildete Summe durch 9 teilbar.

### mathe/wuerfelgebaeude.md (Sachinfo)

- Sachinfo „Bauplan und Ansichten im Vergleich“: Ein Bauplan beschreibt ein Würfelgebäude, das nach den Bauregeln gebaut ist, **vollständig**: Für jedes Feld steht fest, wie hoch der Turm dort ist. Seitenansichten und eine einfache Draufsicht (nur der Umriss von oben) reichen dagegen nicht immer: Würfel, die von allen Seiten verdeckt sind, zeigt keine Ansicht.
- Sachinfo „Was heißt verschieden?“ (Absatz gestrichen, Matherad-Teil bleibt): Bei den 15 Gebäuden zählen Gebäude als gleich, wenn man sie auf der Bauunterlage nur dreht; Spiegelbilder (z. B. ein „L“ und ein umgekehrtes „L“ aus vier Würfeln) zählen als verschieden – sonst sind es 12. Darf man Gebäude auch kippen oder umdrehen, werden es noch weniger. Deshalb vorher gemeinsam klären, was „gleich“ und „verschieden“ bedeuten soll.

### mathe/zahlenmauern.md (Sachinfo)

- Sachinfo „Rechendreiecke“: Innen liegen Plättchen oder Zahlen in den drei Feldern, außen steht die Summe der beiden angrenzenden Felder. Rechendreiecke können vorwärts (innen → außen) und rückwärts (aus den Außenzahlen die Innenzahlen finden) gelöst werden. Rückwärts ist anspruchsvoller und lädt zum Probieren und systematischen Denken ein.

### mathe/sachaufgaben.md (Typische Fehler)

- Typische Fehler (ersetzt): - Schlüsselwörter werden mechanisch übersetzt („mehr“ heißt immer plus): „Anna hat 8 Murmeln, das sind 3 mehr als Ben. Wie viele hat Ben?“ – gerechnet wird trotz „mehr“ minus.

### mathe/kombinatorik.md

- Unterrichtsideen / Weitere Ideen: - **Anziehpuppen:** Papierpuppen mit Kleidung – alle Kombinationen legen.
- Unterrichtsideen / Weitere Ideen: - **Eiscafé:** Becher mit zwei Kugeln aus Papier gestalten.
- Unterrichtsideen / Weitere Ideen: - **Fahnen gestalten:** Mit drei Farben dreistreifige Fahnen – wie viele?
- Spiele und Methoden: - **Möglichkeiten-Jagd:** Wer findet in einer Minute die meisten Möglichkeiten?
- Spiele und Methoden: - **Rate die Reihenfolge:** Drei Kinder stellen sich auf, wer findet alle Aufstellungen?

### mathe/schriftliche-addition.md

- Unterrichtsideen / Weitere Ideen: - **Mit Geld rechnen:** Scheine und Münzen tauschen, um das Bündeln sichtbar zu machen.
- Unterrichtsideen / Weitere Ideen: - **Plakat „So geht’s“:** Schritt für Schritt mit Beispiel gestalten.
- Spiele und Methoden: - **Ziffernkarten-Duell:** Jedes Kind bildet aus sechs Karten zwei dreistellige Zahlen; wessen Summe liegt näher an der Zielzahl?
- Spiele und Methoden: - **Summen-Bingo:** Karten mit Summen, Aufgaben werden genannt.

### mathe/daten-diagramme.md

- Typische Fehler / Weitere: - Strichlisten ohne Fünferbündel sind schwer zu zählen.
- Unterrichtsideen / Weitere Ideen: - **Wetterbeobachtung:** Einen Monat Temperatur messen und als Liniendiagramm zeichnen.
- Unterrichtsideen / Weitere Ideen: - **Schulweg-Verkehrszählung:** Autos, Fahrräder, Fußgänger zählen (mit Sicherheit).
- Unterrichtsideen / Weitere Ideen: - **Daten im Schulgarten:** Pflanzenhöhen, Ernteerträge.
- Spiele und Methoden: - **Schätzspiel:** Wie viele Kinder mögen Pizza? Schätzen, dann umfragen.

### mathe/wuerfelgebaeude.md

- Typische Fehler / Weitere: - Vorder- und Seitenansicht werden verwechselt.
- Unterrichtsideen / Weitere Ideen: - **Würfelstadt:** Gemeinsam eine Stadt bauen, Pläne zeichnen.
- Unterrichtsideen / Weitere Ideen: - **Mindestens – höchstens:** Zu einer Ansicht das kleinste und das größte passende Gebäude bauen.

### mathe/zahlenmauern.md

- Typische Fehler / Weitere: - Beim Rückwärtsrechnen in der Mauer wird addiert statt subtrahiert.
- Typische Fehler / Weitere: - Entdeckerpäckchen werden gerechnet, aber das Muster wird nicht beschrieben.
- Unterrichtsideen / Weitere Ideen: - **Pyramiden im Schulhof:** Mit Kreide große Zahlenmauern malen, Kinder besetzen Steine.
- Spiele und Methoden: - **Ratespiel:** „Mein Deckstein ist 15, welche Grundzahlen?“

### mathe/sachaufgaben.md

- Unterrichtsideen / Weitere Ideen: - **Fermi-Fragen:** Wöchentliche Schätzfrage mit Lösungsplakat.
- Unterrichtsideen / Weitere Ideen: - **Aufgaben-Doktor:** Aufgaben mit fehlenden oder zu vielen Angaben „heilen“.
- Unterrichtsideen / Weitere Ideen: - **Tagesaufgabe:** Jeden Tag eine Aufgabe aus dem Schulalltag (Mittagessen, Pausenverkauf, Busfahrt).
- Unterrichtsideen / Weitere Ideen: - **Aufgaben im Projekt:** Klassenfahrt, Schulfest, Schulgarten mit Rechnungen planen.
- Spiele und Methoden: - **Rechengeschichten raten:** Rechnung wird genannt, Kinder erfinden die Geschichte.
- Spiele und Methoden: - **Detektiv-Spiel:** Welche Angaben brauchen wir? Streiche Unwichtiges.
