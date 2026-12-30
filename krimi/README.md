# Krimi-Rätsel

Eigenständige Seite (`krimi/`): Logikrätsel mit harmlosen Fällen. In jeder Zeile und jeder Spalte ist genau eine Figur oder das Gesuchte („?“). Wer am Ende allein mit dem Gesuchten in einem Raum ist, war es. Wo das Gesuchte lag, zeigt der Plan erst nach dem Lösen.

- **Adressen:** `krimi/` Übersicht · `krimi/#kuchen4` ein bestimmter Fall · `krimi/?von=grundschule|mathe` aus der Lernplattform geöffnet, nur dann gibt es einen Pfeil zurück.
- **Übersicht:** nach Stufen, eine Stufe auf einmal, darin nach feiner Stufe und Größe. Die gewählte Stufe bleibt gemerkt (`krimi.stufe`). Pläne werden erst gezeichnet, wenn sie ins Bild kommen.
- **Bilder:** Alle Gegenstände gibt es detailreich (`js/neu-*.js`, voreingestellt) und schlicht (`z` in `zeichnen.js` und den Vorratsdateien). Umschalten in der Übersicht oder unter „Mehr“ (`krimi.bilder` im Browser gemerkt), im Baustein über „Gegenstände“ (`dinge`: `neu` oder `alt`). Zeichnen: `VORRAT.md`, Abschnitt „Detailreiche Bilder“. In jeden Fall und jede Kampagne gehören beide Fassungen.
- **Eintragen:** Feld antippen, dann wählen, wer dort war. Kleiner Buchstabe = vielleicht, ✗ = hier war niemand, ? = das Gesuchte. Die Hilfe, die Zeile und Spalte von selbst ausstreicht, ist von sich aus aus (`krimi.hilfe`).
- **Zwei Ansichten** (`body.app` in `krimi.css`, Schalter `APP` in `app.js`): Am Handy und Tablet steht alles auf einem Bildschirm, die Seite selbst rollt nie. Von oben: Plan, schmale Meldezeile, Hinweise (nur sie rollen, bei großen Plänen zieht der Knopf oben rechts sie groß), Werkzeuge ganz unten. Quer stehen Plan und Hinweise nebeneinander. Die Gesichter kommen erst, wenn ein Feld angetippt ist, und legen sich unten über die Hinweise, nie über den Plan (Wunsch von Moritz, 27.12.2026). Am Computer geht dieselbe Auswahl am Feld auf.
- **Plan in vier Schichten:** `.boden` (Räume und Möbel, nur einmal gezeichnet), `.weg-felder` (ausgeschlossene Felder: fast farblos und leicht grau mit zartem schwarzem Kreuz, im Tipp rot; ohne `mix-blend-mode:saturation`, etwa in Safari, nur grau, von selbst ausgestrichene mit blasserem Kreuz), `.wand` (Wände, Türen, Schilder, nur einmal, damit Grau sie nicht überdeckt) und `.oben` (Figuren, Markierungen). Nur die zweite und die letzte werden nach jedem Tippen neu gezeichnet, so bleibt es am Handy flüssig.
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
| `js/leute.js` | die feste Besetzung, 43 Figuren |
| `js/leute-orte.js` | Figuren, die zu den Orten gehören, mit ihren Hüten, Kleidern und Tieren. Am Ende steht, wer an welchen Ort passt (`Leute.ORT`) und wer zur Reisegruppe gehört (`Leute.REISENDE`) |
| `js/blatt.js` | Arbeitsblatt drucken, gezeichnet vom Baustein |
| `js/app.js` | Übersicht, Spiel, Speicher (`krimi.v1`) |

## Einen Fall anlegen

`karte` hat je Zeichen ein Feld mit dem Buchstaben des Raums, `.` liegt außerhalb. `dinge` sind `[Name, Spalte, Zeile, { w, h }]`, gezählt ab 0, ebenso `loesung`. Auf Dinge mit `s: 1` in `zeichnen.js` kann jemand sein, auf andere nicht.

Hinweise sind `[Art, Angabe …]`, der Satz entsteht daraus in `kern.js`, Text und Rechnung können also nicht auseinanderlaufen. „Neben“ heißt direkt links, rechts, darüber oder darunter und im selben Raum, außer der Fall legt es mit `woerter` anders fest. `spuren` sind Hinweise außerhalb der Karten, bei Hinweisen zu einer Figur steht sie am Ende. `schilder` zeigt am Raum die Zahl der Figuren. Bei `luege` ist genau eine Aussage falsch, die der gesuchten Figur.

Im Titel steht immer der Ort vor der Frage („In der Schule: Wer hat zu früh geläutet?“). In `geschichten*.txt` steht der Titel ohne Ort, `faelle_bauen.js` und der Baustein setzen ihn davor (`WO` in `krimi-vorlagen.js`, bei einem neuen Ort dort eintragen). Die Kampagnen nehmen `wo` aus ihren Texten. Waagerecht heißt es überall „Zeile“, senkrecht „Spalte“, nie „Reihe“.

Bei N × N Feldern gibt es N − 1 Figuren, mit Namen lückenlos ab A. Jeder Buchstabe hat überall dieselbe Farbe. Greta fährt Rollstuhl, sie „steht“ nicht und sitzt nicht auf Stühlen.

## Wörter und Lagebeziehungen

`woerter` an einem Fall legt fest, welche Wörter gelten: `neben: 'seite'` heißt nur links oder rechts, `an` sind die Hinweisarten, die gewürfelt und vorgeschlagen werden, `text` ist der eigene Wortlaut (`{ ueber: 'hinter', unter: 'vor' }`). Satz, Rechnung und Tipps richten sich danach. „Nächster Fall“ bleibt bei den Lagebeziehungen unter sich, damit „neben“ nicht mitten im Üben seine Bedeutung wechselt. Fehlt `woerter`, bleibt alles wie oben. Alle Wörter mit Beispiel stehen in `WOERTER` in `kern.js`, die Auswahl für Lagebeziehungen in `LAGEWOERTER`.

„Über“, „unter“, „links neben“, „rechts neben“ und „zwischen“ meinen immer das Feld direkt am Gegenstand, im selben Raum. Zu Figuren geht nur „weiter oben als“ und so weiter, denn zwei Figuren stehen nie in derselben Zeile oder Spalte.

Zwölf Fälle mit `lage: 1` stehen in der Übersicht unter „Lagebeziehungen“ und im Arbeitsblatt-Editor auf der Themenseite. Ihre Geschichten stehen in `tools/geschichten_lage.txt`, gebaut werden sie wie die leichten Fälle. „Unter“ kommt nicht bei Dingen vor, unter denen man wirklich sein kann (Tisch, Baum, Sonnenschirm), siehe `DARUNTER` in `krimi-pruefen.js`.

## Figuren und Enden

Wer mitspielt, gehört an den Ort: im Dschungel eine Vogelforscherin und ein Tierfotograf, im Zirkus Clown und Seiltänzerin. Bekannte Figuren dürfen überall zu Besuch sein, wo es einen Grund gibt. Die Ausrede am Ende ergibt sich aus Ort, Figur und Sache („Ich wollte den Ara als Erste sehen.“) und passt nur zu dieser einen Figur. Was die Einleitung nennt, steht auch im Plan.

- Figuren, Räume und Texte stehen in `tools/geschichten*.txt`, Aufbau im Kopf von `geschichten.txt`. Die 14 von Hand gebauten Fälle stehen in `geschichten_hand.txt`.
- Nur Texte oder Figuren geändert: `node krimi/tools/faelle_bauen.js --texte`. Die Pläne bleiben.
- `node krimi/tools/faelle_bauen.js --raeume` nennt Fälle, in deren Plan ein Raum oder Gegenstand der Geschichte fehlt.
- Die Ausreden der Gegenstände im Vorrat (`t`) gelten im Baustein für jede Figur. Sie dürfen deshalb weder Beruf noch Geschlecht verraten.
- Neue Figur: Eintrag in `js/leute-orte.js` und in die Liste ihres Orts am Ende der Datei. Bestehende Figuren nicht umzeichnen oder umbenennen, die Kampagne und gespeicherte Rätsel nutzen sie.

## Weltreise

Der Reiter „Weltreise“ zeigt alle Fälle, deren Ort in seiner Vorratsdatei `reise: 1, 2, …` trägt (die Zahl ist die Reihenfolge). Je Ort gibt es einen Stempel im Reisepass, farbig wird er, wenn alle Fälle dort gelöst sind. Die Geschichten stehen in `tools/geschichten_reise.txt`, gebaut werden sie wie die leichten Fälle. „Neben“ heißt hier wie sonst jede Richtung. „Nächster Fall“ bleibt in der Weltreise.

**Neuer Ort:** `js/vorrat-<ort>.js` mit `reise`, in `index.html` und in beiden Listen in `grundschule/js/app.js` eintragen, Motiv für den Stempel in `STEMPEL` (`app.js`), vier Geschichten, `masse.js`, `faelle_bauen.js`, Tests.

**Regeln gegen Klischees** (Wunsch von Moritz, 28.12.2026: nicht rassistisch, nicht zu stereotyp):

1. Ein bestimmter Ort von heute, nie ein ganzer Kontinent. Alltag vor Sehenswürdigkeit: Schule, Bahn, Imbiss, Park, höchstens ein Wahrzeichen.
2. Überall reist dieselbe gemischte Gruppe (`Leute.REISENDE`). Dazu kommen Leute, die dort arbeiten, mit Berufen von heute: Restaurator, Métrofahrer, Roboterlehrerin. Niemand trägt Tracht, und Berufe verteilen sich nicht nach Aussehen.
3. Es war immer jemand aus der Reisegruppe, nie „die Leute von dort“. Nur in der Antarktis, wo niemand zu Hause ist, darf es auch die Mannschaft der Station gewesen sein. Kein Fall erzählt von Armut, Gefahr oder Rückständigkeit.
4. Gesucht wird Alltägliches, nie etwas Religiöses, Heiliges oder Geraubtes.
5. Wörter aus der Sprache des Orts nur, wenn man sie dort wirklich benutzt (Matatu, Koshari, Onigiri). Keine erfundenen Schriftzeichen, kein nachgemachter Akzent.
6. Aussagen über einen Ort nachschlagen. Was sich nicht belegen lässt, kommt nicht in den Text.

**Nachgeschlagen am 28.12.2026:** [Bouquinistes](https://parisjetaime.com/eng/shopping/les-bouquinistes-de-paris-p3737), [Koshari](https://en.wikipedia.org/wiki/Koshary), [Metro in Kairo](https://en.wikipedia.org/wiki/Cairo_Metro), [Nationalpark Nairobi](https://kws.go.ke/park/nairobi-national-park/), [Matatus](https://theculturetrip.com/africa/kenya/articles/an-introduction-to-nairobis-matatu-culture), [Schirme im Fundbüro in Tokio](https://www.dawn.com/news/1874476), [Hausschuhe in der Schule](https://en.wikipedia.org/wiki/Uwabaki), [Neumayer-Station III](https://en.wikipedia.org/wiki/Neumayer_Station_III) und ihre [Fahrzeuge](https://onexpedition.awi.de/page/uber-neumayer-station-iii/). Nur in Suchtreffern gesehen, Seite nicht geöffnet: Holzboote im Jardin du Luxembourg, Taubenschläge auf Dächern in Kairo, Robotikgruppen an Schulen in Kenia.

## Stufen

`stufe` 1 bis 5 (Sehr leicht bis Knifflig), in Stufe 1 und 2 dazu `fein` 1 bis 3 (zum Einstieg, zum Üben, für Schnelle). Beides wird gemessen, nicht geschätzt (`einstufen` in `grundschule/js/blatt/krimi-pruefen.js`):

| Stufe | Was vorkommt |
|---|---|
| 1 | nur „war im …“, „saß auf …“, „stand neben …“, Zeile, Spalte und ganz links oder rechts. Immer steht für eine Figur nur noch ein Feld offen. `fein` steigt mit der Größe und damit, wie viele Figuren nicht sofort feststehen |
| 2 | dazu „oder“ und Vergleiche mit einer anderen Figur. `fein` 1: höchstens zwei davon, `fein` 2: höchstens vier oder ein Schluss über eine ganze Zeile oder Spalte, `fein` 3: mehr |
| 3 bis 5 | mehrere Schlüsse hintereinander, Türschilder, Flunkern |

**Leichte Fälle bauen:** Geschichten stehen in `tools/geschichten.txt`. `node krimi/tools/faelle_bauen.js` würfelt Plan und Hinweise für alle, die noch fehlen, mit Kennungen dahinter würfelt es diese Fälle neu. Danach die drei Tests unten laufen lassen und den Plan ansehen.

**Prüfen:** `node krimi/tools/faelle_test.js` rechnet jeden Fall nach (genau eine Lösung, in Stufe 1 und 2 auch die angegebene Stufe), `node krimi/tools/spiel_test.js` spielt alle im Browser auf fünf Bildschirmgrößen (Server im Repo-Ordner, Port 8765, einzelne Fälle mit `NUR=kuchen4,teddy`).

**Laden prüfen:** `node krimi/tools/laden_test.js`. In `index.html` braucht jedes Skript `defer`: Wegen der Content-Security-Policy im Seitenkopf lädt Chrome nichts voraus, ohne `defer` kämen die Dateien einzeln nacheinander (gemessen 11 statt 2,5 Sekunden im mäßigen Netz).

**Tipps prüfen:** `node krimi/tools/tipps_test.js` erklärt jeden Fall vom leeren Plan und aus Zwischenständen und meldet jeden Schritt, der nur mit Raten ginge. Mit einer Kennung dahinter (`tipps_test.js teddy`) erscheint der ganze Lösungsweg mit dem Aufwand je Schritt. Tipps werden nie von Hand geschrieben. Eine neue Hinweisart in `kern.js` rechnet von selbst mit, wenn sie in `EINS` oder `ZWEI` steht. Arten in `ALLE` brauchen einen eigenen Schluss in `WENDE`, neue Arten in `ZWEI` am besten auch einen eigenen Satz (Fall `paar` in `gedanken`).

Schriften: Grandstander (OFL, `fonts/`), Andika aus `grundschule/fonts/`.

## Kampagne

„Die Nacht, in der die Uhr stehen blieb“ (`#nacht`) ist eine Geschichte in zehn Fällen, die aufeinander aufbauen. Sie hat eigene Dateien (`js/nacht*.js`, `nacht.css`) und einen eigenen Stand (`krimi.nacht`, die Lösungen liegen wie sonst in `krimi.v1`). `app.js` spielt ihre Rätsel wie jeden anderen Fall, die Fälle stehen aber nicht in `FAELLE`, also auch nicht in der Übersicht und nicht im Baustein. Aufbau, Regeln und Auflösung: `NACHT.md` (verrät alles). Nach Änderungen `tools/nacht_test.js` und `tools/nacht_spiel_test.js` laufen lassen.

Die Weihnachtskampagne („Fünf Pakete fehlen“, `#fest`) ist in `FEST.md` beschrieben, mit Auflösung.

### Neue Rätselarten

Gebaut für die Weihnachtskampagne (`js/fest-faelle.js`), aber für jeden Fall nutzbar. Ohne diese Felder ändert sich nichts.

- `wisch: { wer, nr, wort: [zwei], hinweis: [zwei], ende, gilt }`: Im Hinweis `nr` ist ein Wort verwischt. Ein Knopf an der Karte tauscht die beiden Wörter.
- Der Fall hat damit zwei Lesarten (`Kern.lesarten`). Der Löser rechnet beide, der Tipp widerlegt die falsche. Gespeichert wird `les` (gewählt) und `fest` (durch einen Tipp geklärt).
- `regeln: [[Figur oder '?', Hinweis, Satz]]`: feste Angaben, die schon vorher bekannt sind. Der Satz steht in den Tipps.
- `tafel: 1` (mit `schilder`): Die Zahl am Raum wird grün, sobald sie stimmt. `kniff` erklärt die Regel in einem Satz, `hilf` ergänzt „Prüfen“, wenn etwas falsch ist.

Prüfen: `tools/fest_test.js` (genau eine Lösung) und `tools/fest_raetsel_test.js` (Bedienung).
