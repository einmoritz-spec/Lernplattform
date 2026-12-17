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

## Neue Web-Quellen (daten/literatur.json)

| Kürzel | Quelle | genutzt in |
|---|---|---|
| hemmerz | Hemme (2019), Spektrum der Wissenschaft: Römische und arabische Zahlen | roemische-zahlen |
| duhiiii | Deutsches Uhrenmuseum Furtwangen: IIII oder IV? | roemische-zahlen |
| maaaeg | Huffman (2022), MAA Convergence: ägyptische Hieroglyphenzahlen | roemische-zahlen |
| csubin | CS Unplugged (University of Canterbury): Binärzahlen, CC BY-SA 4.0 | roemische-zahlen |
| ptbsi | PTB (2025): Das Internationale Einheitensystem (SI), Tabelle 8 | zeit-uhr |
| ada1015 | Elspaß & Möller (2012): Atlas zur deutschen Alltagssprache, Uhrzeit 10.15 | zeit-uhr |

## Vorher falsch (Korrekturen)
- mathe/roemische-zahlen.md: „Ein Zeichen steht höchstens dreimal hintereinander“ ohne Ausnahme – M darf beliebig oft stehen (Hemme); IIII war lange die übliche Schreibweise (Uhrenmuseum). Ägyptische Zahlen als „Bündelungssystem“ → additives System zur Basis zehn.
- mathe/zeit-uhr.md: „viertel 4“/„dreiviertel 4“ „besonders in Sachsen und Thüringen“ – laut Atlas zur deutschen Alltagssprache in einem breiten Streifen quer durch Deutschland und im Osten Österreichs (rückläufig).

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
