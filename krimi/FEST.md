# „Fünf Pakete fehlen“, die Weihnachtskampagne

**Achtung, hier steht die Auflösung.** Wer die Geschichte noch spielen will, liest besser nicht weiter.

Zehn Fälle, die eine Geschichte erzählen, auf `krimi/` als eigene Karte über den Fällen. Gedacht ab Klasse 3. Die erste Kampagne („Die Nacht, in der die Uhr stehen blieb“, `NACHT.md`) bleibt davon unberührt.

## Die Geschichte

Am Morgen des 24. Dezember fehlen dem Weihnachtsmann fünf Pakete. Am Tag davor ist seine Mannschaft die Strecke zur Probe geflogen: 1005 Pakete gingen mit, 1000 kamen zurück. Du suchst mit der Mannschaft an den fünf Orten, an denen sie Pause gemacht hat. Alle erzählen, wo sie in der Pause waren. Auf dem Feld, das übrig bleibt, liegt das Paket, und wer allein in dem Raum war, hat es versteckt.

**Auflösung:** Es gibt keinen Dieb. Auf der Liste stehen 1000 Namen, die fünf Pakete kommen dazu. Neben dem Teekessel steht eine Kiste mit Briefen, die zu spät gekommen sind. Die liest der Weihnachtsmann erst im nächsten Jahr, das ist seine Regel. In fünf davon wünscht sich ein Kind etwas für jemand anderen. Bosse, Corvin, Dilara, Ernst und Fenja haben beim Warten auf den Tee je einen gelesen, heimlich ein Paket gepackt und es in der Pause dort versteckt, wo es hingehört. Jeder dachte, er sei der Einzige. Asta hat die Kiste in die Teeküche gestellt und die Pausen genau an diese fünf Orte gelegt.

**Drei Wendungen:** Es sind lauter Geschenke, und sie lagen richtig (Fall 7). Asta steckt dahinter (Fall 8), das erste Paket muss vor Mitternacht heimlich zurück (Fall 9). Das sechste Paket ist deins, für den Weihnachtsmann (Fall 10).

| Fall | Ort, Zeit bei dir / dort | Frage und Antwort | Was man danach weiß |
|---|---|---|---|
| 1 | Nordstation, 6:00 | Wo ist die Liste? Teeküche | Die fünf Pakete stehen auf keiner Liste. ZU SPÄT auf der leeren Kiste |
| 2 | New York, 6:30 / 0:30 | Wo ist das Paket? **D**ienstraum | Bosse hat es versteckt, sagt aber nicht, warum |
| 3 | Reykjavík, 7:30 / 6:30 | Wo ist das Paket? **A**ufsichtsraum | Corvin, auch selbst gepackt. Ein Wort ist verwischt |
| 4 | Über den Wolken, 8:00 | Wo ist der Umschlag? Küche | Ernst hat einen späten Brief aus der Kiste |
| 5 | Kolkata, 8:30 / 13:00 | Wo ist das Paket? **N**usskammer | Dilara. Drei Pakete, drei Verstecker |
| 6 | Sydney, 9:30 / 19:30 | Wo ist das Paket? **K**lubraum | Ernsts Brief: Es ist für Lucy. Zahlen an den Räumen |
| 7 | Kiritimati, 10:30 / 23:30 (am 24.) | Wo ist das Paket? **E**mpfang | Fenja. Fünf Briefe, fünf Geschenke |
| 8 | Kiritimati, 10:45 / 23:45, Plan der Nordstation am Putztag | Wer war bei der Kiste? Asta | Warum die Briefe in der Teeküche waren |
| 9 | Kiritimati, 10:55 / 23:55 | Wo ist Teretia? Funkraum | Im Empfang ist nur Fenja mit dem Paket |
| 10 | Nordstation, 25. Dezember, 11:55 | Wohin kommt das Paket? Sessel | |

Die fünf Räume ergeben DANKE. Das steht erst auf der letzten Seite.

## Regeln beim Ändern

- **Wenig Text vor einem Rätsel:** höchstens drei Schritte, nur vor dem ersten Fall sechs. Danach höchstens sechs, nur der Schluss hat mehr. Ein Schritt hat höchstens 175 Zeichen. `fest_texte_test.js` prüft das.
- **Die Rätsel bleiben leicht, auch hinten** (Rückmeldung von Moritz, 29.12.2026: „zu kompliziert, gerade in der zweiten Hälfte“). In jedem Fall steht mindestens eine Figur sofort fest, und danach hat immer jemand nur noch ein Feld übrig. Niemand muss ausprobieren oder mehrere Zeilen im Kopf vergleichen. Höchstens zwei Hinweise je Figur, Vergleiche nur mit Figuren, die dann schon stehen. `fest_test.js` prüft das. In Fall 6 löst eine Zahl einen Hinweis auf, in Fall 3 bleibt für Dilara nur in einem der beiden Becken Platz.
- **Die Frage nennt genau das, was man herausfindet.** Gesucht ist das Feld, das übrig bleibt (`rest`). In Fall 8 steht fest, wo die Kiste war, gefragt ist, wer allein bei ihr war.
- In Fall 2 bis 7 ist genau eine Person mit dem Gesuchten in einem Raum. `fest_test.js` prüft das, auch für Fall 8 und 9.
- Vor einem Rätsel zeigt kein Bild und kein Satz, wo das Gesuchte ist.
- Niemand sieht etwas hinter einer Wand. Wer nicht auf dem Plan steht, wird genannt (Ernst und Fenja in Fall 2, Fenja in 3, 4 und 5).
- Die fünf Menschen vor Ort sagen vor dem Rätsel, was ihnen fehlt: Heimweg, Umhang, Kuchen, Baden, dass jemand nach ihnen fragt. Das bekommen sie am Ende. Keine Klischees, keine Verkleidung.
- Zeiten: gerechnet für Winterzeit in Deutschland, New York −6, Reykjavík −1, Kolkata +4:30, Sydney +10, Kiritimati +13 Stunden. Die Uhren in den Bildern passen dazu.
- **Nichts bewegt sich dauerhaft**, auch nicht am Computer. Bewegte Bilder haben in der ersten Kampagne am Handy geflackert.
- Fall 7 und 9 haben denselben Plan, Fall 8 und 10 auch (in Fall 8 ohne die Briefkiste, weil sie gesucht ist).

## Dateien

`js/fest-texte.js` Texte · `js/fest.js` Übersicht, Szenen, Notizbuch, Stand (`localStorage` `krimi.fest`) · `js/fest-faelle.js` Rätsel · `js/fest-orte.js` Pläne und Gegenstände · `js/fest-bilder.js` Szenenbilder und Weltkarte · `js/fest-leute.js` Figuren · `fest.css`

Adressen: `#fest` Übersicht, `#fest3-vor` Szene davor, `#fest3` Rätsel, `#fest3-nach` Szene danach. Wer einen Fall noch nicht erreicht hat, landet auf der Übersicht.

## Prüfen

```
node krimi/tools/fest_texte_test.js                    # Texte, Bilder, Räume, Antworten
python3 -m http.server 8765                            # im Repo-Ordner, dann in einem zweiten Fenster:
node krimi/tools/fest_spiel_test.js [Ordner]           # spielt alles in fünf Ansichten, auf Wunsch mit Bildern
```

Grenzen: nicht mit Kindern erprobt, kein Arbeitsblatt zu diesen Fällen.
