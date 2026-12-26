# Klassenleben: Einträge anlegen (Spiele, Aktivierungen, Rituale …)

Vorlage für alle weiteren Einträge im Bereich „Unterricht gestalten › Klassenleben“. Stand: 16. Dez. 2026.

## Dateien
- `inhalte/klassenleben/kategorien.json` – die 12 Kategorien mit Unterbereichen und Farbe.
- `inhalte/klassenleben/<kategorie>.md` – Einträge einer Kategorie (z. B. `bewegung.md`, `ruhe.md`, `spiele.md`).
- `tools/klassenleben.py` baut daraus `daten/klassenleben.json` (läuft auch am Ende von `tools/build.py`) und meldet fehlende Felder, unbekannte Unterbereiche und doppelte IDs.
- Oberfläche: `js/klassenleben.js` + `css/klassenleben.css` (Kategorieseite, Karten, Filter, Detailkarte), `js/kl-tafel.js` + `css/kl-tafel.css` (Tafelansicht). Beides wird erst beim ersten Öffnen geladen.

## Ein Eintrag
```
## Pinker Zeh {#pinker-zeh}
unter: Aktivierung                 Unterbereich aus kategorien.json
auch: ruhe/Konzentrationsspiele    optional, erscheint dort zusätzlich
kurz: Ein Satz für die Karte.
dauer: 3–5                         Minuten
klassen: 1–4
sozialform: Plenum (Sitzkreis)   ← nur die vier Sozialformen (Plenum, Einzel-, Partner-, Gruppenarbeit), Aufstellung/Raum in Klammern (Meyer)
bewegung: ruhig | mittel | viel    → Bewegungspegel (3 Balken)
platz: wenig | mittel | viel
material: –                        oder Liste
wirkung: aktivierend | konzentrierend | beruhigend   → Farbe (Orange, Violett, Blaugrün) und Filter
quelle: f4f A7                     Karte im fit4future-Kartenset (A = Aktivierung, E = Entspannung) → „S.“-Link aufs Original
                                   oder Zeitschriftenheft: gsm-2024-6 42 → „Grundschulmagazin 6/24 S. 42“, öffnet das Heft
                                   (mehrere Quellen mit „;“ trennen: mrdk 130; gsm-2024-5 41)
                                   oder freier Text, z. B. Seminar-Handout „…“
tafel: pinker-zeh                  optional: eigenes Tafel-Werkzeug (siehe unten)
link: https://… | Linktext         optional

### So geht's        nummerierte Schritte (Pflicht)
### Für die Kinder   kurze Sätze in Kindersprache → Reiter „Regeln“ der Tafelansicht
                     „1. Satz“ statt „- Satz“, wenn die Reihenfolge zählt; Zeichen davor: „- {pst} Satz“ (Namen: js/kl-figuren.js), bei allen Sätzen oder bei keinem
### Vorlesen         fertiger Text für die Lehrkraft (Fantasiereise, Reportage, Geschichte), steht nur in der Detailkarte
### Tafel            Inhalt für das Tafel-Werkzeug (siehe unten), in der Detailkarte unter „Inhalt der Tafelansicht“ zu lesen
### Varianten
### Tipps
### Wozu
### Grenzen          optional
### ABC              nur Bewegungs-ABC: „- **A** Übung“ (26 Zeilen)
### Geändert         was gegenüber der Vorlage geändert wurde (klein unten in der Detailkarte)
```

## Wissen für die Lehrkraft (`art: wissen`)
Texte wie „Alles im Blick“ (Klassenführung) sind keine Aktivität: `art: wissen` in den Kopf, dann nur `unter`, `kurz` und `quelle` nötig. Karte und Detailansicht zeigen weder Dauer noch Sozialform, der Eintrag fehlt in Tafeltool, Startseiten-Ideen und Stundenplanung. Links stehen „Was die Forschung zeigt“, „Darauf kommt es an“ und „Beispiel“, rechts alles andere. Kleine Tabellen gehen mit `| links | rechts |` (erste Zeile = Kopf). Belege im Text: `[[kounin06 90–92]]`, auch Hefte (`[[gsm-2025-6 40]]`).

## Sammel-Eintrag (Spiele, die in einem Thema stehen)
Spiele, die fachlich in ein Thema gehören (z. B. die sechs Spiele der Waldexkursion im Thema Lebensraum Wald, Abschnitt „Exkursion“), stehen im Klassenleben nur **einmal gesammelt** als schlanker Verweis – nicht jedes einzeln:
```
## Spiele für die Waldexkursion {#waldexkursion}
sammlung: sachunterricht/wald      Thema, in dem die Spiele stehen
unter: Draußen und Natur
kurz: Ein Satz.
- naturentdecker | Wir werden Naturentdecker      id der Spielkarte (:::spiel) | Titel
```
Die Karte zeigt Titel, Satz und kleine Bilder (`bilder/_v/<fach>/exkursion/<id>.webp`); der Kopf springt zum Abschnitt, jedes Bild öffnet das Spiel (`#/thema/<fach>/<thema>?spiel=<id>`). Suche und Stundenplanung führen ebenfalls dorthin.

## Regeln für neue Einträge
- Die Vorlage gründlich prüfen: Ist das Spiel sinnvoll, sicher und für die Grundschule geeignet? Abläufe vollständig und verständlich ausformulieren. Umschreiben und verbessern ist ausdrücklich erlaubt (Moritz, 16. Dez. 2026). Was sich gegenüber der Vorlage ändert, steht unter „Geändert“.
- Nicht übernehmen: abwertende Bezeichnungen (z. B. „Indianer“), Gewalt-Rollen („Mörder“), Markennamen als Titel, Schweizer Ausdrücke (Glace, Rüebli …). Alles auf Deutsch, auch Titel (z. B. „Jukebox“ → „Musik-Stopp“).
- Wirkungsversprechen nur, wenn sie belegt sind (z. B. nicht „Hirndurchblutung“).
- Ausscheide-Spiele immer auch mit einer Variante ohne Ausscheiden.
- Bei Berührung (Rücken, Führen) einen Hinweis zur Zustimmung, bei Lauf- und Ziehspielen die Sicherheitsregeln.
- **Für die Kinder** gehört zu jedem Eintrag, bei dem die Kinder etwas sehen oder lesen sollen. Daraus entsteht die Tafelansicht.
- Handouts aus Seminaren (Namen von Mitstudierenden in den PDF-Angaben) kommen nicht als PDF ins Repo, nur der überarbeitete Inhalt. Veröffentlichte Sammlungen (z. B. das fit4future-Kartenset) als Lesefassung unter `literatur/gestalten/` mit Eintrag in `daten/literatur.json` (APA).

## Tafel-Werkzeuge (`tafel:`)
| Schlüssel | Werkzeug |
|---|---|
| `pinker-zeh` | Zufallsrufer Farbe + Körperteil (richtig gebeugt: pinker Zeh, pinke Nase, pinkes Knie), Farbkreis |
| `herr-sagt` | Zufallsrufer mit/ohne „Frau … sagt“, Name einstellbar, „nur hören“ mit Auflösen |
| `fruchtsalat`, `tag-nacht`, `schattenboxen` | Zufallsrufer (Früchte; Rot/Blau/Zahlen mit Lösung Tag/Nacht; Orte) |
| `abc` | Bewegungs-ABC: alle Buchstaben oder Wort eintippen, Buchstabe für Buchstabe |
| `pferderennen` | Bildkarten (eigene Symbole) und Rennen mit Tempo |
| `klatsch-yoga` | Stufen 1–4; Kind A oben, Kind B unten im Wechsel; Zahl = Sprechblase, Bewegung = Bild mit Wort; Takt läuft mit (Bild bewegt sich); Tauschkarten: Bewegung je Zahl wählbar |
| `zehner` | Zähler fürs Zehner-Hüpfen |
| `regenschauer` | Folge mit Regenstärke (1–4 Tropfen) und Bewegung, am Ende Sonne |
| `der-reihe-nach` | Zufallsrufer: Wonach stellt sich die Klasse auf? mit Anfang und Ende der Reihe |
| `platsch` | Vers Kind für Kind, Zahl der Beine verdeckt (antippen löst auf) |
| `dobble` | Countdown 3–2–1 |
| `karten` | Kartenstapel ohne Wiederholung aus „### Tafel“, eigene Karten der Lehrkraft, Lösung zum Aufdecken, Uhr |
| `phasen` | Ablauf in Schritten mit Zeit: `- {zeichen} Titel | kurzer Satz | Minuten` |
| übrige | `art("schluessel", …)` in `js/kl-tafel-zahlen.js` (Einstiege, Vertretung), `-spiele.js`, `-bewegung.js` (Bewegung, Ruhe, Jahreskreis), `-klasse.js` (Abschluss, Rituale, kooperatives Lernen, Klassenführung), je mit eigener CSS-Datei |
| `sonnengruss`, `kopf-schultern` | Folgen zum Blättern (Sonnengruß mit Automatik) |

Piktogramme: `js/kl-figuren.js` (eine Figur im Stil von Sport-Piktogrammen, Hände als Umrisszeichnung, Akzent in der Wirkungsfarbe). Neue Bewegungen dort ergänzen und vor dem Push groß und klein per Screenshot prüfen. „Für die Kinder“: kurze Sätze in der Du-Form (Ihr-Form nur, wenn mehrere etwas zusammen tun), Signalwörter fett.

Alle Rufer: automatisch im Takt (4–12 s) mit Restzeit-Ring, Vorlesen mit der Gerätestimme (Lautsprecher oben rechts). Neue Werkzeuge mit `KLTafel.art("schluessel", "Reiter", (e, brett) => modus)` in einer der vier Dateien anlegen. Ein `tafel:` ohne Werkzeug meldet der Build als Fehler.

### Abschnitt „### Tafel“ (seit 26. Dez. 2026)
Zuerst Einstellungen `name: wert`, dann Karten `- {zeichen} Text | zweite Spalte | dritte`, Gruppen mit `#### Klasse 1–2`. Einstellungen für `karten`: `reiter`, `knopf`, `kopf` (Satz über jeder Karte), `loesung` (Beschriftung zum Aufdecken der zweiten Spalte), `unter: ja` (zweite Spalte gleich zeigen), `geheim: ja` (nur sichtbar, solange „Halten und ansehen“ gedrückt ist), `folge: ja` (nicht mischen), `zeit: 60` (Uhr), `eigene: nein`, `muster` (Beispiel im Feld für eigene Karten).
Grundsatz: Die Tafel liefert, was die Lehrkraft in dem Moment braucht (Fragen, Wörter, Zeit, Punktestand), nicht nur die Regeln. Haben die Kinder die Augen zu, reicht „Für die Kinder“. Lösungen nachrechnen; keine Fragen, die Kinder bloßstellen.

## Immer auch im Tafeltool

Jeder Eintrag mit Tafelansicht (eigenes Werkzeug über `tafel:` oder mindestens „Für die Kinder“-Regeln) erscheint automatisch im
Tafeltool unter „Spiele und Rituale“ (`js/klasse/aktiv.js`) – allein oder als Feld in der Anordnung neben Timer, Ampel usw. In der
Detailkarte legt der Knopf „Ins Tafeltool legen“ den Eintrag direkt dorthin. Die Auswahl wird je Klasse gespeichert.
Für neue Einträge heißt das: Kinderregeln und, wo es etwas zu zeigen gibt, ein eigenes Tafel-Werkzeug gehören von Anfang an dazu;
Bilder und Symbole werden so lange nachgebessert, bis Kinder sie ohne Erklärung verstehen. Die Tafelansicht muss auch verkleinert
im Feld funktionieren (keine festen Pixelmaße, Bedienung nur in `.klt-oben`/`.klt-unten`).

## Spielanleitung zum Drucken (seit 16. Dez. 2026)
- Jedes Spiel in `spiele.md` (oder mit `auch: spiele/…`) mit „Für die Kinder“ erscheint automatisch im Arbeitsblatt-Baustein „Spielanleitung“ (Material › Klassenleben; ganz/halb/Viertel) und bekommt im Klassenleben den Knopf „Anleitung aufs Arbeitsblatt“. Die Daten schreibt `tools/klassenleben.py` nach `js/blatt/klassenleben-karten.js`.
- Titel und Sätze aus „Für die Kinder“ müssen übersetzt werden: `python3 tools/sprachen_pruefen.py` zeigt fehlende Sätze, Übersetzungen in `js/blatt/sprachen-neu2.js` ergänzen.
