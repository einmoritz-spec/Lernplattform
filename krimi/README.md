# Krimi-Rätsel

Eigenständige Seite (`krimi/`): Logikrätsel mit harmlosen Fällen. In jeder Reihe und jeder Spalte ist genau eine Figur oder das Gesuchte („?“). Wer am Ende allein mit dem Gesuchten in einem Raum ist, war es. Wo das Gesuchte lag, zeigt der Plan erst nach dem Lösen.

- **Adressen:** `krimi/` Übersicht · `krimi/#kuchen4` ein bestimmter Fall · `krimi/?von=grundschule|mathe` aus der Lernplattform geöffnet, nur dann gibt es einen Pfeil zurück.
- **Übersicht:** nach Stufen, eine Stufe auf einmal, darin nach feiner Stufe und Größe. Die gewählte Stufe bleibt gemerkt (`krimi.stufe`). Pläne werden erst gezeichnet, wenn sie ins Bild kommen.
- **Eintragen:** Feld antippen, dann wählen, wer dort war. Kleiner Buchstabe = vielleicht, ✗ = hier war niemand, ? = das Gesuchte. Die Hilfe, die Reihe und Spalte von selbst ausstreicht, ist von sich aus aus (`krimi.hilfe`).
- **Zwei Ansichten** (`body.app` in `krimi.css`, Schalter `APP` in `app.js`): Am Handy und Tablet steht alles auf einem Bildschirm, die Seite selbst rollt nie. Von oben: Plan, schmale Meldezeile, Hinweise (nur sie rollen, bei großen Plänen zieht der Knopf oben rechts sie groß), Werkzeuge ganz unten. Quer stehen Plan und Hinweise nebeneinander. Die Gesichter kommen erst, wenn ein Feld angetippt ist, und legen sich unten über die Hinweise, nie über den Plan (Wunsch von Moritz, 27.12.2026). Am Computer geht dieselbe Auswahl am Feld auf.
- **Plan in zwei Schichten:** `.boden` (Räume und Möbel, nur einmal gezeichnet) und `.oben` (Figuren, Kreuze, Markierungen, nach jedem Tippen neu). So bleibt es am Handy flüssig.
- **Werkzeuge:** Vielleicht, Rückgängig, Tipp, Prüfen. Seltenes steht unter „Mehr“: Ausstreichen, Regeln, Drucken, Teilen, Von vorn, Lösung zeigen (erst nach Nachfrage).
- **Tipp:** Der Knopf erscheint, sobald `js/tipps.js` geladen ist. `Tipps.naechster(fall, { an, x, v })` liefert `{ stufen: [{ text, leute, felder, raeume, weg, linien, wer, probe }], setzt, nimm }`, jede Stufe ein Gedanke. `setzt` und `nimm` gelten erst nach der letzten.
- **Teilen:** Knopf oben rechts, am Handy unter „Mehr“, mit Link und QR-Code (`gemeinsam/teilen.js`), für alle Fälle oder nur den offenen. Der Spielstand geht nicht mit, geteilte Links haben keinen Pfeil zur Lernplattform.
- **Tipps:** Jeder Tipp erklärt den leichtesten nächsten Schritt vom eigenen Stand aus, bei jedem Tippen einen Gedanken weiter, das Feld steht erst am Ende da. Steht etwas Falsches im Plan, geht es zuerst darum.
- **Drucken:** dasselbe Blatt wie der Baustein im Arbeitsblatt-Editor, A4 hoch, das Rätsel immer auf einer Seite. Auf Wunsch in Schwarz-Weiß, mit Tippkarten (eigene Seiten, die Lösung steht dort auf dem Kopf) und mit Lösungsblatt. `js/blatt.js` lädt dafür erst beim Öffnen die nötigen Dateien aus `grundschule/js/blatt/`. Änderungen am Baustein gelten hier also mit.
- **Einstiege:** Menü von Grundschule und Mathe, Suche der Grundschule.

| Datei | Inhalt |
|---|---|
| `js/faelle.js` | alle Fälle, die Übersicht ordnet sie selbst |
| `js/kern.js` | Regeln, Hinweisarten und ihre Sätze. Läuft auch in Node |
| `js/tipps.js` | rechnet und erzählt die Tipps. Läuft auch in Node und im Arbeitsblatt-Editor |
| `js/zeichnen.js` | Pläne, Möbel, Böden und das Gesuchte (`SACHE`) |
| `js/leute.js` | die Figuren |
| `js/blatt.js` | Arbeitsblatt drucken, gezeichnet vom Baustein |
| `js/app.js` | Übersicht, Spiel, Speicher (`krimi.v1`) |

## Einen Fall anlegen

`karte` hat je Zeichen ein Feld mit dem Buchstaben des Raums, `.` liegt außerhalb. `dinge` sind `[Name, Spalte, Reihe, { w, h }]`, gezählt ab 0, ebenso `loesung`. Auf Dinge mit `s: 1` in `zeichnen.js` kann jemand sein, auf andere nicht.

Hinweise sind `[Art, Angabe …]`, der Satz entsteht daraus in `kern.js`, Text und Rechnung können also nicht auseinanderlaufen. „Neben“ heißt in jedem Fall nur direkt links oder rechts und im selben Raum. Wer direkt darüber war, war „hinter“ dem Gegenstand, direkt darunter „vor“ ihm (Rückmeldung von Moritz, 28.12.2026). `spuren` sind Hinweise außerhalb der Karten, bei Hinweisen zu einer Figur steht sie am Ende. `schilder` zeigt am Raum die Zahl der Figuren. Bei `luege` ist genau eine Aussage falsch, die der gesuchten Figur.

Bei N × N Feldern gibt es N − 1 Figuren, mit Namen lückenlos ab A. Jeder Buchstabe hat überall dieselbe Farbe. Greta fährt Rollstuhl, sie „steht“ nicht und sitzt nicht auf Stühlen.

## Wörter und Lagebeziehungen

`woerter` an einem Fall legt fest, welche Wörter gelten: `neben: 'seite'` heißt nur links oder rechts, `an` sind die Hinweisarten, die gewürfelt und vorgeschlagen werden, `text` ist der eigene Wortlaut (`{ ueber: 'hinter', unter: 'vor' }`). Satz, Rechnung und Tipps richten sich danach. Fehlt `woerter` an einem Fall, setzt `faelle.js` am Ende die Vorgabe `UEBLICH` ein. Nur selbst gebaute Rätsel aus der Zeit davor haben gar keine Angabe, dort meint „neben“ weiter alle vier Seiten. Alle Wörter mit Beispiel stehen in `WOERTER` in `kern.js`, die Auswahl für Lagebeziehungen in `LAGEWOERTER`.

„Über“, „unter“, „links neben“, „rechts neben“ und „zwischen“ meinen immer das Feld direkt am Gegenstand, im selben Raum. Zu Figuren geht nur „weiter oben als“ und so weiter, denn zwei Figuren stehen nie in derselben Reihe oder Spalte.

Zwölf Fälle mit `lage: 1` stehen in der Übersicht unter „Lagebeziehungen“ und im Arbeitsblatt-Editor auf der Themenseite. Ihre Geschichten stehen in `tools/geschichten_lage.txt`, gebaut werden sie wie die leichten Fälle. „Unter“ kommt nicht bei Dingen vor, unter denen man wirklich sein kann (Tisch, Baum, Sonnenschirm), siehe `DARUNTER` in `krimi-pruefen.js`.

## Stufen

`stufe` 1 bis 5 (Sehr leicht bis Knifflig), in Stufe 1 und 2 dazu `fein` 1 bis 3 (zum Einstieg, zum Üben, für Schnelle). Beides wird gemessen, nicht geschätzt (`einstufen` in `grundschule/js/blatt/krimi-pruefen.js`):

| Stufe | Was vorkommt |
|---|---|
| 1 | nur „war im …“, „saß auf …“, „stand neben …“, Reihe, Spalte und ganz links oder rechts. Immer steht für eine Figur nur noch ein Feld offen. `fein` steigt mit der Größe und damit, wie viele Figuren nicht sofort feststehen |
| 2 | dazu „oder“ und Vergleiche mit einer anderen Figur. `fein` 1: höchstens zwei davon, `fein` 2: höchstens vier oder ein Schluss über eine ganze Reihe oder Spalte, `fein` 3: mehr |
| 3 bis 5 | mehrere Schlüsse hintereinander, Türschilder, Flunkern |

**Leichte Fälle bauen:** Geschichten stehen in `tools/geschichten.txt`. `node krimi/tools/faelle_bauen.js` würfelt Plan und Hinweise für alle, die noch fehlen, mit Kennungen dahinter würfelt es diese Fälle neu. Danach die drei Tests unten laufen lassen und den Plan ansehen.

**Prüfen:** `node krimi/tools/faelle_test.js` rechnet jeden Fall nach (genau eine Lösung, in Stufe 1 und 2 auch die angegebene Stufe), `node krimi/tools/spiel_test.js` spielt alle im Browser auf fünf Bildschirmgrößen (Server im Repo-Ordner, Port 8765, einzelne Fälle mit `NUR=kuchen4,teddy`).

**Tipps prüfen:** `node krimi/tools/tipps_test.js` erklärt jeden Fall vom leeren Plan und aus Zwischenständen und meldet jeden Schritt, der nur mit Raten ginge. Mit einer Kennung dahinter (`tipps_test.js teddy`) erscheint der ganze Lösungsweg mit dem Aufwand je Schritt. Tipps werden nie von Hand geschrieben. Eine neue Hinweisart in `kern.js` rechnet von selbst mit, wenn sie in `EINS` oder `ZWEI` steht. Arten in `ALLE` brauchen einen eigenen Schluss in `WENDE`, neue Arten in `ZWEI` am besten auch einen eigenen Satz (Fall `paar` in `gedanken`).

Schriften: Grandstander (OFL, `fonts/`), Andika aus `grundschule/fonts/`.
