# Krimi-Rätsel

Eigenständige Seite (`krimi/`): Logikrätsel mit harmlosen Fällen. In jeder Reihe und jeder Spalte ist genau eine Figur oder das Gesuchte („?“). Wer am Ende allein mit dem Gesuchten in einem Raum ist, war es. Wo das Gesuchte lag, zeigt der Plan erst nach dem Lösen.

- **Adressen:** `krimi/` Übersicht · `krimi/#kuchen4` ein bestimmter Fall · `krimi/?von=grundschule|mathe` aus der Lernplattform geöffnet, nur dann gibt es einen Pfeil zurück.
- **Eintragen:** Feld antippen, dann am Feld wählen, wer dort war. Kleiner Buchstabe = vielleicht, ✗ = hier war niemand, ? = das Gesuchte. Die Hilfe, die Reihe und Spalte von selbst ausstreicht, ist von sich aus aus (`krimi.hilfe`).
- **Teilen:** Knopf oben rechts, mit Link und QR-Code (`gemeinsam/teilen.js`), für alle Fälle oder nur den offenen. Der Spielstand geht nicht mit, geteilte Links haben keinen Pfeil zur Lernplattform.
- **Drucken:** jeder Fall als A4 quer, in Farbe oder Schwarz-Weiß, mit oder ohne Lösung.
- **Einstiege:** Menü von Grundschule und Mathe, Suche der Grundschule.

| Datei | Inhalt |
|---|---|
| `js/faelle.js` | alle Fälle, in der Reihenfolge der Übersicht |
| `js/kern.js` | Regeln, Hinweisarten und ihre Sätze. Läuft auch in Node |
| `js/zeichnen.js` | Pläne, Möbel, Böden und das Gesuchte (`SACHE`) |
| `js/leute.js` | die 43 Figuren, fünf oder sechs je Buchstabe |
| `js/vorrat-*.js` | 14 weitere Orte mit Räumen, Gegenständen, Gesuchtem, Böden und Mustern, siehe `VORRAT.md` |
| `js/app.js` | Übersicht, Spiel, Arbeitsblatt, Speicher (`krimi.v1`) |

## Einen Fall anlegen

`karte` hat je Zeichen ein Feld mit dem Buchstaben des Raums, `.` liegt außerhalb. `dinge` sind `[Name, Spalte, Reihe, { w, h }]`, gezählt ab 0, ebenso `loesung`. Auf Dinge mit `s: 1` in `zeichnen.js` kann jemand sein, auf andere nicht.

Hinweise sind `[Art, Angabe …]`, der Satz entsteht daraus in `kern.js`, Text und Rechnung können also nicht auseinanderlaufen. „Neben“ heißt direkt links, rechts, darüber oder darunter und im selben Raum. `spuren` sind Hinweise außerhalb der Karten, bei Hinweisen zu einer Figur steht sie am Ende. `schilder` zeigt am Raum die Zahl der Figuren. Bei `luege` ist genau eine Aussage falsch, die der gesuchten Figur.

Bei N × N Feldern gibt es N − 1 Figuren, mit Namen lückenlos ab A. Jeder Buchstabe hat überall dieselbe Farbe. Greta fährt Rollstuhl, sie „steht“ nicht und sitzt nicht auf Stühlen.

**Prüfen:** `node krimi/tools/faelle_test.js` rechnet jeden Fall nach (genau eine Lösung), `node krimi/tools/spiel_test.js` spielt alle im Browser (Server im Repo-Ordner, Port 8765).

**Ansehen:** `node krimi/tools/schau.js` zeigt Gegenstände, Räume und Gesuchtes eines Orts als Bild.

Schriften: Grandstander (OFL, `fonts/`), Andika aus `grundschule/fonts/`.
