# „Fünf Pakete fehlen“, die Weihnachtskampagne

**Achtung, hier steht die Auflösung.** Wer die Geschichte noch spielen will, liest besser nicht weiter.

Zehn Fälle, die eine Geschichte erzählen, auf `krimi/` als eigene Karte über den Fällen. Gedacht ab Klasse 3. Die erste Kampagne („Die Nacht, in der die Uhr stehen blieb“, `NACHT.md`) bleibt davon unberührt.

## Die Geschichte

Am Morgen des 24. Dezember fehlen dem Weihnachtsmann fünf Pakete. Sein Zählwerk lässt den großen Schlitten erst los, wenn alles da ist, und um elf muss er starten. Du suchst mit seiner Mannschaft die Strecke der Probefahrt ab. In jedem Ort findet jemand ein Paket, jedes Mal jemand anderes.

**Auflösung:** Es gibt keinen Dieb. Neben dem Teekessel steht eine Kiste mit Briefen, die zu spät gekommen sind. In fünf davon wünscht sich ein Kind etwas für jemand anderen. Bosse, Corvin, Dilara, Ernst und Fenja haben beim Warten auf den Kessel je einen gelesen, heimlich ein Paket gepackt und es bei der Probefahrt dort versteckt, wo es hingehört. Jeder dachte, er sei der Einzige. Beim Suchen wollten sie ihr Paket besser verstecken oder retten und wurden dabei von dir überrascht. „Gefunden!“ ist eine Ausrede.

**Drei Wendungen:** Es gibt keinen Dieb (Fall 7). Die Pakete lagen richtig und müssen wieder zurück (Fall 8 und 9). Das sechste Paket in Astas Tasche ist von dir, für den Weihnachtsmann (Fall 10).

| Fall | Ort, Zeit bei dir / dort | Gesucht | Kniff |
|---|---|---|---|
| 1 | Nordstation, 6:00 | Fahrtenbuch (Teeküche) | Das Feld, das übrig bleibt |
| 2 | New York, 6:30 / 0:30 | Paket, Bosse, **D**ienstraum | |
| 3 | Reykjavík, 7:30 / 6:30 | Paket, Corvin, **A**ufsichtsraum | Ein Wort ist verwischt |
| 4 | Über den Wolken, 8:00 | Umschlag, Ernst | Einer hing kopfüber |
| 5 | Kolkata, 8:30 / 13:00 | Paket, Dilara, **N**usskammer | |
| 6 | Sydney, 9:30 / 19:30 | Paket, Ernst, **K**lubraum | Zahlen an den Räumen |
| 7 | Kiritimati, 10:30 / 23:30 (am 24.) | Paket, Fenja, **E**mpfang | |
| 8 | Kiritimati, 11:10 / 0:10 (am 25.) | Alle stehen Wache | Das Paket muss an seine alte Stelle |
| 9 | Fahrplan, 11:40 | Wer fährt wann wohin? | Reihen sind Orte, Spalten Uhrzeiten |
| 10 | Nordstation, 25. Dezember, 11:55 | Der freie Platz ist für den Weihnachtsmann | |

Die fünf Räume ergeben DANKE. Das steht erst auf der letzten Seite.

**Was früh verraten ist, ohne aufzufallen:** Bosse „liest“ ohne Brille vor (Fall 2). Das Papier ist trotz Dampf trocken (3). Dilara kennt das Gewicht ohne Waage (5). Fenja weiß, dass Glas im Paket ist (7). Für jeden Namen auf der Liste ist ein Paket da (1). Sieben Becher für acht (1), am Ende acht (10).

## Regeln beim Ändern

- Alle Texte stehen in `js/fest-texte.js`, dort ist oben erklärt, welche Arten von Schritten es gibt. Ein Schritt hat höchstens 175 Zeichen.
- Vor einem Rätsel zeigt kein Bild und kein Satz, wo das Gesuchte ist oder wer dabei ist.
- Niemand sieht etwas hinter einer Wand. Wer nicht mitkommt, wird genannt (Ernst und Fenja in Fall 2, Fenja in 3 und 5).
- Jede Person von der Mannschaft hat eine Macke, und die zählt am Ende. Die fünf Menschen vor Ort haben Namen, einen Beruf und etwas, das ihnen fehlt. Keine Klischees, keine Verkleidung.
- Zeiten: gerechnet für Winterzeit in Deutschland, New York −6, Reykjavík −1, Kolkata +4:30, Sydney +10, Kiritimati +13 Stunden.
- **Nichts bewegt sich dauerhaft**, auch nicht am Computer. Bewegte Bilder haben in der ersten Kampagne am Handy geflackert.
- Fall 7 und 8 haben denselben Plan. Ändert sich das Versteck in Fall 7, ändert es sich auch in Fall 8.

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
