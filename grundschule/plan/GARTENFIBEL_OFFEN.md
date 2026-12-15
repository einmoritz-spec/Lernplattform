# Gartenfibel (gaf): Prüfprotokoll, Ergänzungen, offene Punkte

Quelle: BMLEH (2025), *Entdecke den Garten – Die kleine Gartenfibel*, Stand Juni 2025, 80 S. Geprüft am Original (`quellen_upload/Gartenfibel.pdf`) am 15.12.2026, Fibel vollständig gelesen.

## Seitenzählung und Literatureintrag
- **Versatz 0 bestätigt:** gedruckte Seite = PDF-Seite (S. 3, 4, 5, 73, 76, 78 geprüft; S. 9, 48, 50, 53, 63 tragen keine gedruckte Zahl, passen aber in die Zählung). Die Lesefassung `literatur/bmleh/gaf.pdf` hat dieselbe Zählung (S. 73 per Text geprüft).
- `literatur.json` bleibt unverändert (Titel, Jahr 2025, Herausgeber, `apa` stimmen mit dem Impressum S. 80 überein) → keine `plan/garten_literatur.json`, keine `plan/garten_material.json`.
- **Lizenz (Impressum S. 80):** keine freie Lizenz. „Diese Publikation wird vom BMLEH unentgeltlich abgegeben. Die Publikation ist nicht zum Verkauf bestimmt.“ Illustrationen: Johann Brandstetter; Fotos AdobeStock, JKI, Bundesregierung. → In diesem Durchgang **keine** neuen Bilder, keine Material-Pop-ups.
- **Offene Entscheidung:** Aus der früheren BMLEH-Etappe liegen bereits 86 Zeichnungen aus der Fibel unter `bilder/schulgarten/fibel/` und werden in den Steckbriefen gezeigt (damals als „frei verteilbare Ministeriumsbroschüre“ eingestuft). Nach dem Impressum ist das nicht frei lizenziert. Behalten (wie bei Gretler, wo Moritz die Veröffentlichung ausdrücklich erlaubt hat) oder entfernen? Nicht angefasst.

## Prüfung der alten Belege (vor diesem Durchgang ohne PDF entstanden)
Alle Seitenzahlen stimmten. Fast alle Stellen waren aber zusammengefasst statt wörtlich; sie sind jetzt auf den Wortlaut der Fibel gebracht (ganze Sätze).

| Thema | Stelle | Befund | Jetzt |
|---|---|---|---|
| bienenfreundlich | Zitat „Ohne Wildbienen …“ [[gaf 66]] | sinngemäß, Satz verkürzt | `### Wild und wichtig [[gaf 66]]`, drei Sätze wörtlich |
| bienenfreundlich | 5 Wildbienen-Steckbriefe S. 66–67 | Feld „Nest“ erfunden, Texte umformuliert („kleinen“ statt „kleineren Gruppen“, „Gängen“ statt „Hohlräumen“) | Felder wie im Original (Größe, Wissenswert, Vorkommen), Text wörtlich |
| blumen-zierpflanzen | Wandernde Sommerblumen [[gaf 13]] | Zusammenfassung | „Fleißige Wanderinnen“ [[gaf 12–13]] wörtlich |
| blumen-zierpflanzen | Stauden richtig düngen [[gaf 32–33]] | Zusammenfassung | Staude-Definition und „Düngen, aber richtig“ wörtlich |
| blumen-zierpflanzen | Steckbriefe Stiefmütterchen, Pfingstrose, Natternkopf, Buschwindröschen, Schafgarbe, Purpurdost | Texte/Wissenswert gekürzt bzw. umformuliert | wörtlich |
| boden-kompost | Gärtnern ohne Torf [[gaf 44–45]] | „Moore als Lebensraum gehen verloren“ sinngemäß | beide Absätze wörtlich |
| boden-kompost | Kompost Schicht für Schicht [[gaf 46–47]] | „umgesetzt“ statt „umgegraben“, „Teesatz“, Holzasche/Zeitungspapier fehlten | „Kompost: Turbo für den Garten“, wörtlich |
| gartenarten | Gartentypen [[gaf 6–7]] + Inline-Beleg [[gaf 8]] | **„sechs Gartentypen“ falsch**: die Fibel zeigt fünf Felder (Schrebergarten & Nutzgarten, Gemeinschaftsgarten & Urban Gardening, Kräutergarten, Balkongarten & Dachgarten, Hausgarten & Bauerngarten); S. 6–7 enthalten nur diese Überschriften. Beleg mitten im Absatz | ein gebündelter Beleg [[gaf 6–8]], Aufzählung wie im Original, Satz zu 35 Mio. wörtlich |
| gartenjahr-klima | Gartenarbeit im Jahreslauf [[gaf 40–43]] [[gaf 48–51]] | Stichworte; „Stauden für Vögel **und Insekten**“ steht so nicht in der Fibel (nur winterliches Futterangebot); „Ab März Kompost umsetzen“ verkürzt (Fibel: sobald im März der letzte Frost weg ist) | vier Abschnitte „Was mache ich im Winter/Frühling/Sommer/Herbst?“ mit wörtlichen Sätzen |
| gemueseanbau | Frühbeet, Hochbeet, Gewächshaus; Sechs Tipps; Nachbarn | Stichworte bzw. umformuliert („umgraben“, „Gießrand“) | „Beet ist nicht gleich Beet“, „Sechs Tipps“, „Auf eine gute Nachbarschaft!“ wörtlich |
| gemueseanbau | Steckbrief Kürbis | Warnung verkürzt | Text wörtlich inkl. „Wie bitter!“ |
| kraeuter-wildpflanzen | Erste Hilfe [[gaf 25]] | Zusammenfassung | „Bloß keine Zeit verlieren!“ [[gaf 24–25]] wörtlich (siehe offene Punkte) |
| kraeuter-wildpflanzen | Kräuter auf dem Balkon [[gaf 29]] | Bambus fehlte, umformuliert | „Die richtige Würze“ [[gaf 28–29]] wörtlich |
| kraeuter-wildpflanzen | Steckbriefe Kräuter und Wildkräuter | Standort/Wissenswert/Verwendung umformuliert oder gekürzt („Eintopf“ statt „Eintöpfe, Smoothies“) | wörtlich; Petersilie-Wissenswert entfernt (siehe Fehler) |
| nuetzlinge | Mehr Artenvielfalt [[gaf 70–71]] | umformuliert | wörtlich |
| nuetzlinge | Blattläuse und Ameisen [[gaf 76–77]] | Zusammenfassung | „Die vielen Feinde der Blattlaus“ + „Die perfekte Symbiose“ wörtlich |
| nuetzlinge | Wespennest [[gaf 69]] | Zusammenfassung | „Hilfe, ein Wespennest!“ wörtlich |
| nuetzlinge | 24 Steckbriefe S. 54–61, 68–69, 74–77 | Texte umformuliert; Maulwurf „Greifvögel“ statt „Raubvögel“; Schlupfwespe mit deutschem Text im Feld „Latein“ | wörtlich; Korrekturen siehe Fehlerliste |
| obst-beeren | Erdbeere, Mehltau, Säulen-/Wildobst | Zusammenfassungen; zwei Belege hintereinander | wörtlich, Belege gebündelt [[gaf 35–37]] |
| obst-beeren | Steckbriefe Johannisbeere, Zwetschge, Kirsche, Apfel | Text umformuliert | wörtlich |
| voegel | Vögel im Garten füttern [[gaf 51]] [[gaf 73]] | Zusammenfassung, zwei Tags | „Vögel im Garten“ [[gaf 40–41, 51, 70–71]] wörtlich |
| voegel | Amsel-Steckbrief | „gelber Schnabel“ steht nicht in der Fibel | Text wörtlich (S. 64–65) |
| voegel | Rotkehlchen- und Meisen-Steckbriefe | umformuliert | wörtlich; Gattungsnamen bleiben aktualisiert („früher Parus …“) |

## Neu belegt (Ergänzungen aus der Fibel)
| Thema | Neu | Seiten |
|---|---|---|
| sachunterricht/voegel | „Für den Nachwuchs nur das Beste“ (Nestbau), „Der sechste Sinn“ (Magnetsinn), Brutzeit/Nistkasten/Reisighaufen; Unterrichtsideen „Aus der Gartenfibel“ (Wassertränke, Meisenarten, Redewendung „Du hast wohl ’ne Meise!“) | 40–41, 51, 65, 70–73, 78–79 |
| sachunterricht/insekten-bienen | „Wild und wichtig“ mit „Und sie fliegt doch!“ (Hummelflug), „Zauberhafte Falter“, „Die vielen Feinde der Blattlaus“; `buch:` ergänzt | 66–67, 74–77 |
| sachunterricht/nahrungskette | „Wer frisst wen im Garten?“ (Wegschnecke, Amsel, Maulwurf, Spinnen, Wespen, Blattlausfeinde); `buch:` ergänzt | 55, 57–58, 65, 69, 76–77 |
| sachunterricht/tiere-winter | „Winterhilfe im Garten“ (Laubhaufen, Füttern, Stauden stehen lassen, Wespennester); `buch:` ergänzt | 51, 69–70 |
| schulgarten/lebensraeume-biotope | „Mehr Artenvielfalt im Garten“; `buch:` ergänzt | 70–71 |
| schulgarten/saatgut-vermehrung | „Stecklinge vermehren“, „Fleißige Wanderinnen“; `buch:` ergänzt | 13, 49 |
| schulgarten/aussaat-keimung | „Anzucht und Frühbeet“; `buch:` ergänzt | 18, 41, 43 |
| schulgarten/gaertnern-ohne-garten | „Balkon und Terrasse“ (Blickwinkel, Säulenobst im Kübel, Frühlingsboten, Kübelpflanzen schützen); `buch:` ergänzt | 29, 37, 42–43, 51 |
| schulgarten/gartengeraete | „Vertikutierer und Winterquartier“; `buch:` ergänzt | 43, 51 |
| schulgarten/boden-kompost | „Kleine Tierchen im Boden“ (Regenwurm, Assel, Springschwanz, Ameise) | 56–57 |
| schulgarten/kraeuter-wildpflanzen | „Giersch und Co.“-Einleitung; Unterrichtsidee „Süppchen gefällig?“ (Brennnessel-Giersch-Suppe, wörtlich) | 38–39 |
| schulgarten/nuetzlinge | Unterrichtsideen „Aus der Gartenfibel“ (Gartenrundgang, „Wer buddelt hier?“), zwei Aufgaben (Maulwurf-/Wühlmaushügel, Wespe und Essen abdecken) | 52, 59, 69 |
| schulgarten/gartenjahr-klima | Unterrichtsideen „Aus der Gartenfibel“ (Leitfragen S. 3, Beetplanung S. 40) | 3, 40 |

Die Suppe ist kein `:::rezept`-Block, weil Rezeptblöcke ein Material-Pop-up (`[[mat …]]`) voraussetzen und die Fibel nicht frei lizenziert ist.

**Kein substanzieller Fibel-Inhalt** für: sachunterricht/wiese (die Fibel hat kein Wiesen-Kapitel, nur Rasenpflege S. 43), sachunterricht/pflanzen-wachstum (nur Staude-Definition und Düngen S. 32–33, steht in blumen-zierpflanzen), sachunterricht/fruehblueher (nur Nebensätze: Stiefmütterchen mit Schneeglöckchen, Narzissen, Tulpen S. 11; Buschwindröschen S. 32; Hyazinthen S. 43 – stehen in blumen-zierpflanzen bzw. gartenjahr-klima). Ein Thema „Aufbau der Pflanze“ gibt es nicht; dazu enthält die Fibel nichts (einzig Erdbeere als Scheinfrucht, steht in obst-beeren). Die Hinweise „Gartenfibel blockiert“ in `RECHTSCHREIBUNG_PFLANZEN_OFFEN.md` (Wiese) und `SU_BATCH3_OFFEN.md` (wiese, pflanzen-wachstum) sind damit erledigt: Die Fibel gibt dafür nichts her.

## Kapitel → Portal
| Fibel | Seiten | Im Portal |
|---|---|---|
| Vorwort | 3 | gartenjahr-klima (Unterrichtsideen) |
| Welcher Gartentyp soll es sein? / Es blüht und gedeiht | 6–8 | gartenarten |
| Stiefmütterchen, Sommerblumen, Pfingstrose, Stauden | 10–13, 30–33 | blumen-zierpflanzen; Wanderinnen auch saatgut-vermehrung |
| Kürbis, Gemüse, Beet ist nicht gleich Beet | 14–19 | gemueseanbau; Frühbeet auch aussaat-keimung |
| Johannisbeere, Beeren, Zwetschge, Baumobst | 20–23, 34–37 | obst-beeren; Säulenobst auch gaertnern-ohne-garten |
| Ganz schön gefährlich | 24–25 | kraeuter-wildpflanzen |
| Pfefferminze, Die richtige Würze | 26–29 | kraeuter-wildpflanzen; Balkon auch gaertnern-ohne-garten |
| Giersch und Co. | 38–39 | kraeuter-wildpflanzen |
| Was mache ich im Winter/Frühling/Sommer/Herbst? | 40–43, 48–51 | gartenjahr-klima; Teile in aussaat-keimung, saatgut-vermehrung, gartengeraete, gaertnern-ohne-garten, voegel, tiere-winter |
| Gärtnern ohne Torf, Kompost | 44–47 | boden-kompost |
| Es krabbelt und kriecht (Schnecke, Kleine Tierchen, Maulwurf, Kleine Vierbeiner) | 52–61 | nuetzlinge; Bodentiere auch boden-kompost; nahrungskette |
| Amsel, Rotkehlchen, Meisen | 64–65, 72–73, 78–79 | voegel |
| Wild und wichtig, Wespe, Falter, Feinde der Blattlaus | 66–69, 74–77 | bienenfreundlich, nuetzlinge, insekten-bienen, nahrungskette |
| Mehr Artenvielfalt im Garten | 70–71 | nuetzlinge, lebensraeume-biotope, voegel, tiere-winter |
| Nicht übernommen | 61 (Fabel Hase und Igel, Deutung), 75 (Chaostheorie), 27 und 31 (Mythologie Minze/Pfingstrose), 11 (Christusauge, Mittelalter), 35 (Holz der Zwetschge) | Randinformationen ohne Bezug zu den Themen |

## Fehler, Veraltetes, Zweifelhaftes in der Fibel
Bereits in `BMLEH_OFFEN.md` (unverändert gültig): S. 20 Johannisbeere Erntezeit, S. 26 Pfefferminze Erntezeit, S. 64 Amsel Größe, S. 76 Schlupfwespe 0,4 mm/Ichneumonidae, S. 67/75/77 vertauschte Feldnamen, S. 78–79 alte Gattungsnamen, S. 59 Maulwurf UV-/Farbsehen.

Neu in diesem Durchgang:
| Stelle | Problem | Im Portal |
|---|---|---|
| S. 28, Petersilie | „Sobald die Pflanze blüht, dürfen die Blätter nicht mehr gegessen werden. Schuld ist das giftige ätherische Öl Apiol.“ – fachlich zweifelhaft: Apiol steckt vor allem in den Früchten (Samen); Blätter blühender Petersilie sind in Küchenmengen nicht giftig, nur weniger aromatisch | Wissenswert nicht übernommen (Steckbrief nur mit Standort) |
| S. 57, Spinnen | „etwa 46.000 Arten weltweit“ – veraltet; der World Spider Catalog führt inzwischen über 50.000 Arten | Zahl nicht übernommen, nur der Satz zur Nützlichkeit |
| S. 58 / 59, Maulwurf | Widerspruch: S. 58 „fressen Schädlinge wie Schnecken und Engerlinge“, S. 59 „ernährt sich ausschließlich von Insekten und Regenwürmern“ | S. 59-Satz „ausschließlich …“ nicht übernommen |
| S. 73, Magnetsinn | „bereits in den 1950er-Jahren“ – die Käfigversuche mit Rotkehlchen (Merkel & Wiltschko) stammen aus der Mitte der 1960er-Jahre | Jahrzehnt weggelassen („Dass er existiert, konnten Experimente mit Rotkehlchen nachweisen.“) |
| S. 74, Schwalbenschwanz | „vom Aussterben bedroht“ – in der Roten Liste Deutschlands nicht in Kategorie 1 (Vorwarnliste) | Zusatz nicht übernommen |
| S. 76, Schwebfliegen | „Die Larven fressen nur Blattläuse“ – gilt nur für blattlausfressende Arten (viele Schwebfliegenlarven leben anders, z. B. Rattenschwanzlarven); „Spannweite 5–15 mm“ ist die Körperlänge | Wissenswert mit `[[ohne Beleg]]` richtiggestellt; Feld „Größe“ |
| S. 77, Florfliege | „Spannweite: 15 mm“ – entspricht der Körperlänge, die Flügelspannweite ist etwa doppelt so groß | Feld „Größe: 15 mm“ |
| S. 76, Schlupfwespe | im Portal stand „Blattlaus-Schlupfwespen“ im Feld „Latein“ | Feld entfernt (Ichneumonidae ist falsch, siehe BMLEH_OFFEN) |
| S. 16, Kartoffel | „Pflanzzeit: ab Mai“ – üblich ist Mitte April (Frühkartoffeln früher) | unverändert übernommen, nur Hinweis |
| S. 72 / S. 64 | Rotkehlchen und Amsel „Alter: bis zu 6 Jahre“ – Höchstalter beringter Vögel liegt deutlich darüber; Waldrandbuch nennt 12 Jahre (siehe SU_BATCH3_OFFEN) | wie bisher die gaf-Angabe |

Offensichtliche Druck- und Rechtschreibfehler (im Portal verbessert):
- S. 19 „Um das Wasser da hin zu bekommen“ → „dahin“.
- S. 38 „Stengel“ (alte Schreibung) → „Stängel“.
- S. 77 „Ihre Ausscheidungen, noch immer reich an Zucker, wird Honigtau genannt“ → „werden“.
- S. 32 Komma vor „oder einem anderen Wurzelspeicher“ entfällt („aus einer Zwiebel, einem Wurzelstock oder …“).

## Offene Entscheidungen für Moritz
1. **Fibel-Zeichnungen** in `bilder/schulgarten/fibel/` (86 Bilder) trotz fehlender freier Lizenz behalten?
2. **Erste Hilfe S. 25:** Die Fibel rät „reichlich Wasser trinken“. Giftinformationszentren empfehlen meist nur einige Schlucke Wasser oder Tee (große Mengen können Erbrechen auslösen). Der Satz steht jetzt wörtlich in kraeuter-wildpflanzen – so lassen oder streichen?
3. **Brennnessel-Giersch-Suppe** als echter `:::rezept`-Block in die Rezeptübersicht? Geht technisch nur mit Material-Pop-up, also nur, wenn die Fibelseite doch gezeigt werden darf.

## „ohne Beleg“ in diesem Durchgang
- nuetzlinge, Steckbrief Schwebfliege: „Die Larven vieler Schwebfliegenarten fressen Blattläuse; diese Arten legen ihre Eier in der Nähe von Blattlauskolonien ab.“
- (bestehend, unverändert) obst-beeren Johannisbeere Erntezeit; kraeuter-wildpflanzen Pfefferminze Ernte; voegel Amsel Größe.

## Prüfung
- `python3 tools/build.py`, `python3 tools/quellen_pruefen.py` („alles vollständig“).
- Screenshots 1400×1000 je geändertem Thema: `/tmp/ga_<id>.png` (18 Themen), aufgeklappte Steckbriefe `/tmp/ga_steck_ohrwurm.png`, `/tmp/ga_steck_rotkehlchen.png`; keine pageerror.
- „S.“-Link getestet: nuetzlinge „S. 76–77“ öffnet `literatur/bmleh/gaf.pdf#page=76`, voegel „S. 73“ → `#page=73` (Datei liefert 200, Seite 73 enthält den Rotkehlchen-Text).

## Entscheidungen Moritz (15.12.2026)
- Die 86 Fibel-Zeichnungen unter bilder/schulgarten/fibel/ bleiben.
- Erste Hilfe S. 25: „reichlich Wasser trinken“ nicht übernommen; ersetzt durch den Wortlaut des BfR (FAQ Giftpflanzen, Stand 14.03.2025: „ein oder zwei Gläser Wasser oder Tee“), Kürzel bfrgp.
- Brennnessel-Giersch-Suppe: als Rezept mit Fibel-Seite.
