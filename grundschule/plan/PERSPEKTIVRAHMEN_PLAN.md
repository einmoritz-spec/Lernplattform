**Status: umgesetzt.** Zusätzliche ids gegenüber dem Plan: `pr-ue-0`, `pr-<persp>-dah-e`/`-tb-e` (Einführungen), `pr-4`, `pr-5`, `pr-6`, `pr-7`, `pr-8`.

# Perspektivrahmen Sachunterricht – Plan für den Einbau

Stand 13.12.2026: Plan (Opus). Umsetzung mit Sonnet, Schritt für Schritt.

Quelle: GDSU (Hrsg.): Perspektivrahmen Sachunterricht. Vollständig überarbeitete und erweiterte Ausgabe. Bad Heilbrunn: Klinkhardt 2013. 161 PDF-Seiten, **PDF-Seite = gedruckte Seitenzahl** (Versatz 0, geprüft an S. 34/35/37).
Im Chat hochgeladen: `/mnt/user-data/uploads/111060e5-Perspektivrahmen_Sachunterricht.pdf`. Text: `pdftotext -layout <pdf> pr.txt` (Silbentrennungen am Zeilenende zusammenfügen, Seitenzahlen `|35` und Kopfzeilen entfernen).

Ziel dieser Etappe: Der Perspektivrahmen steht **genauso wie die Lehrpläne** im Lehrplan-Werkzeug (vollständig, wortgetreu, mit S.-Angaben, PDF hochladbar) und jedes vorhandene Thema verlinkt unten, wo es im Perspektivrahmen steht. Keine neuen Themen, keine Aufgaben, keine Bausteine.

## 1. Daten: `lehrplaene/pr-sachunterricht.md`

Bekanntes Lehrplanformat (`tools/build.py → baue_lehrplan`). Kopf:

```
# Perspektivrahmen Sachunterricht
land: pr
fach: sachunterricht
stand: GDSU (Hrsg.): Perspektivrahmen Sachunterricht. Vollständig überarbeitete und erweiterte Ausgabe. Klinkhardt 2013
```

`url:` nur eintragen, wenn eine offizielle Quelle (GDSU/Klinkhardt) geprüft ist, sonst weglassen.

Gliederung (`##` = Gruppe → Überschrift in der Seitenleiste, `###` = Seitenleisten-Eintrag, `####` = Knoten):

| `##` Gruppe | `###` Bereiche (Seitenleiste) | `####` Knoten (id) |
|---|---|---|
| Grundlagen | Bildungsanspruch und Kompetenzmodell (Kap. 1) | `pr-1-1`, `pr-1-2`, `pr-1-3` |
| | Lernvoraussetzungen (Kap. 2) | `pr-2` (die vier nummerierten Punkte als Liste) |
| Perspektivenübergreifend | Denk-, Arbeits- und Handlungsweisen (Kap. 3) | `pr-ue-1` … `pr-ue-6` (3.1 Erkennen/Verstehen … 3.6 Umsetzen/Handeln) |
| Perspektiven | Sozialwissenschaftlich (4.1) | `pr-sowi-bp`, `pr-sowi-dah1`…`dah6`, `pr-sowi-tb1`…`tb6` |
| | Naturwissenschaftlich (4.2) | `pr-nawi-bp`, `dah1`…`dah5`, `tb1`…`tb5` |
| | Geographisch (4.3) | `pr-geo-bp`, `dah1`…`dah4`, `tb1`…`tb4` |
| | Historisch (4.4) | `pr-hist-bp`, `dah1`…`dah3`, `tb1`…`tb4` |
| | Technisch (4.5) | `pr-te-bp`, `dah1`…`dah5`, `tb1`…`tb5` |
| Vernetzende Themenbereiche | Mobilität (5.1) | `pr-mob-bp`, `pr-mob` (Kompetenzbeschreibungen) |
| | Nachhaltige Entwicklung (5.2) | `pr-ne-bp`, `pr-ne` |
| | Gesundheit und Gesundheitsprophylaxe (5.3) | `pr-ges-bp`, `pr-ges` |
| | Medien (5.4) | `pr-med-bp`, `pr-med` |
| Beispielhafte Lernsituationen | ein Bereich je Perspektive (6.1–6.5) + „Vernetzende Themenbereiche“ (6.6–6.9) | `pr-ls-sowi12`, `pr-ls-sowi34`, `pr-ls-nawi12`, `pr-ls-nawi34`, `pr-ls-geo12`, `pr-ls-geo34`, `pr-ls-hist12`, `pr-ls-hist34`, `pr-ls-te12`, `pr-ls-te34`, `pr-ls-mob`, `pr-ls-ne`, `pr-ls-ges`, `pr-ls-med` |

Knoten-Titel:
- DAH/TB mit dem Kürzel des Perspektivrahmens vorne, so wie dort zitiert: `#### pr-nawi-tb4 | TB NAWI 4 · Lebende Natur – Pflanzen, Tiere und ihre Unterteilungen | 44`. Die Seite ist die Seite, auf der der Punkt beginnt.
- Bildungspotenzial: `Zum Bildungspotenzial`, steht als erster Knoten des Bereichs.
- Die Übersichtskästen der Perspektiven (z. B. S. 30, 39) nicht doppelt aufnehmen – die Knoten sind die Übersicht.

Knoten-Inhalt (wortgetreu, nichts zusammenfassen, nichts weglassen):
- Einleitender Absatz (inkl. „Wichtige Konzepte …“ und „Verknüpfungen zur … Perspektive“) als Absätze.
- `[Schülerinnen und Schüler können]` als Block, Spiegelstriche als `- `-Liste.
- Kap. 3: Fließtext + Block `[Lernmöglichkeiten]` mit der Liste.
- Kap. 2/1.x: Absätze; Abbildungen/Tabellen (z. B. Kompetenzmodell, Abb. 1/2) nicht nachbauen – der S.-Link öffnet das Original.
- Lernsituationen (Kap. 6): wortgetreu, gegliedert nach den Teilen im Buch (Einführung/Kontext, Ablauf als nummerierte Schritte, „angestrebte Kompetenzen“ mit DAH/TB-Liste). Arbeitsblätter, Abbildungen und Tabellen nicht nachbauen; dort einen Absatz `Abbildung/Material: S. xx` lassen, damit der S.-Link greift. Klassenstufe in den Titel: `Jgst. 1/2 · Was macht Macht?`.
- Grau gedruckte oder fakultative Inhalte gibt es im Perspektivrahmen nicht – `~`/`{{}}` nicht verwenden.

Prüfen: `python3 tools/build.py` darf keine Fehler melden; Stichprobe je Kapitel gegen das PDF (Anfang, Ende, jede Liste vollständig). Zum Schluss Abgleich Inhaltsverzeichnis ↔ Knoten (alle Unterkapitel vorhanden).

## 2. Lehrplan-Werkzeug (`js/app.js`)

`land: pr` ist kein Bundesland – es darf **nicht** in `LAENDER` / Länderauswahl / `Z.land` landen.

- Neue Konstante `RAHMEN = { pr: ["Perspektivrahmen", "PR"] }` und Helfer `lpName(land)`/`lpKurz(land)` (`LAENDER[land] || RAHMEN[land]`). Alle Stellen mit `LAENDER[r.land]` / `LAENDER[l]` darauf umstellen (Themenseite Z. ~215/240/243, Lehrplan-Unterleiste Z. ~416, Suche Z. ~673) – sonst Absturz bei `pr`.
- `zeigeLehrplan`: Für Sachunterricht in der Unterleiste nach den drei Ländern zusätzlich `Perspektivrahmen` (`#/lehrplan/sachunterricht/pr`), durch etwas Abstand abgesetzt, **unabhängig vom gewählten Bundesland** immer sichtbar. Aktiver Punkt wie gewohnt (Linie unten).
- Seitenleiste: Gruppen als `.st`-Überschriften wie bei den Lehrplänen; Einträge kurz (Bereichstitel mit `Kurz | Lang`, z. B. `Naturwissenschaftlich | Zur naturwissenschaftlichen Perspektive: Natur – Belebte und unbelebte Natur`).
- Knoten: Kürzel (`DAH NAWI 2`, `TB GEO 3`) als kleines dezentes Etikett vor dem Titel, damit DAH und TB auf einen Blick unterscheidbar sind (DAH und TB leicht verschieden getönt, Akzentfarbe Sachunterricht).
- „Noch kein Thema verknüpft“ nur bei TB-, DAH-, Kompetenz- und Lernsituations-Knoten; bei Kap. 1–3 und „Zum Bildungspotenzial“ ausblenden (Regex in `ohne` erweitern oder per id-Präfix).
- In Lernsituationen Kürzel wie `DAH SOWI 2` / `TB NAWI 4` im Text automatisch zum Knoten verlinken (nur im Perspektivrahmen).
- PDF hochladen / S.-Links funktionieren über den Schlüssel `pr-sachunterricht` automatisch – prüfen.
- Suche (`f`): Perspektivrahmen-Knoten mit Kürzel „PR“ finden.
- Menü → Lehrplan aus dem Sachunterricht öffnet weiter das gewählte Land; der Perspektivrahmen ist von dort einen Klick entfernt.

## 3. Themenseiten: Abschnitt „Perspektivrahmen“

- Neuer Abschnitt ganz unten nach „Lehrplan“: `ABSCHNITT_REIHE` um `perspektivrahmen` ergänzen, Name „Perspektivrahmen“ (eigener Seitenleisten-Eintrag).
- Gleiche Kartenoptik wie die Lehrplan-Verweise (`lp-ref`), Etikett = Kürzel (`TB NAWI 4`, `Mobilität`, `Lernsituation`), darunter klein Perspektive · S. xx. Link auf `#/lehrplan/sachunterricht/pr/<id>` (springt und blinkt wie gewohnt).
- Immer sichtbar, egal welches Bundesland gewählt ist; Reihenfolge: TB → vernetzende TB → DAH → Lernsituationen.
- Die Länder-Verweise im Abschnitt „Lehrplan“ bleiben unverändert (PR-Knoten dort herausfiltern).

## 4. Zuordnung Thema → Perspektivrahmen (`tools/zuordnung.py`)

Die PR-ids einfach an die vorhandenen Strings in `Z` anhängen (gleiches Feld `lehrplan:`), dann `python3 tools/zuordnung.py && python3 tools/build.py`.

Vorschlag unten (Opus). **Vor dem Eintragen jede Zuordnung gegen die Kompetenzformulierungen des Knotens prüfen** – nur behalten, wenn mindestens ein Spiegelstrich wirklich zum Thema passt; nichts erzwingen. Fehlt etwas Offensichtliches, ergänzen und in der Abschlussliste nennen. Kurzform: `nawi-tb4` = `pr-nawi-tb4`, `ls-…` = `pr-ls-…`.

### Sachunterricht (alle 54 Themen)
| Thema | Perspektivrahmen |
|---|---|
| pflanzen-wachstum | nawi-tb4 nawi-tb5 nawi-dah2 ls-nawi12 |
| fruehblueher | nawi-tb4 nawi-tb5 |
| baeume | nawi-tb4 nawi-tb5 ls-nawi12 |
| tiere-winter | nawi-tb4 nawi-tb5 geo-tb1 |
| voegel | nawi-tb4 nawi-tb5 |
| haus-nutztiere | nawi-tb4 nawi-tb5 ne |
| wiese | nawi-tb4 nawi-tb5 ne |
| insekten-bienen | nawi-tb4 nawi-tb5 ne |
| wald | nawi-tb4 nawi-tb5 geo-tb2 ne |
| gewaesser | nawi-tb4 nawi-tb5 geo-tb2 ne ls-nawi34 |
| nahrungskette | nawi-tb5 nawi-dah3 |
| nutzpflanzen | nawi-tb4 nawi-tb5 ne |
| koerper-sinne | nawi-tb4 ges |
| zaehne | ges |
| ernaehrung | ges sowi-tb4 ls-ges |
| mein-koerper | nawi-tb4 ges |
| erste-hilfe | ges |
| skelett-bewegung | nawi-tb4 ges |
| pubertaet | ges sowi-tb6 |
| wetter | geo-tb1 nawi-tb3 nawi-dah2 |
| wasser | nawi-tb1 nawi-tb3 geo-tb1 ne |
| luft | nawi-tb1 nawi-tb3 |
| schwimmen-sinken | nawi-tb1 nawi-tb3 nawi-dah2 |
| magnetismus | nawi-tb1 nawi-tb3 |
| stoffe | nawi-tb1 nawi-dah1 |
| schall | nawi-tb3 |
| muell | ne geo-tb2 sowi-tb3 sowi-tb4 |
| sonnensystem | nawi-tb3 geo-tb1 ls-geo34 |
| feuer | nawi-tb2 nawi-tb1 |
| strom | te-tb4 nawi-tb1 nawi-tb3 te-dah1 |
| energie | te-tb4 nawi-tb2 nawi-tb3 ne |
| hebel | te-tb1 te-tb2 nawi-tb3 |
| schulweg | mob geo-dah2 geo-dah3 ls-geo12 ls-mob |
| plaene-karten | geo-dah3 geo-tb3 ls-geo12 |
| fahrrad | mob te-tb2 |
| kompass | geo-dah3 |
| bundesland-he / -th / -lsa | geo-tb3 geo-tb4 |
| zeit-kalender | hist-tb1 |
| lebensgeschichte | hist-tb1 hist-tb3 hist-dah3 |
| frueher-heute | hist-tb2 hist-tb3 hist-dah2 ls-hist12 |
| ortsgeschichte | hist-tb3 hist-dah1 hist-dah2 geo-tb4 ls-hist34 |
| erfindungen | te-tb5 hist-tb3 |
| klassengemeinschaft | sowi-tb3 sowi-dah1 sowi-dah2 |
| kinderrechte | sowi-tb1 sowi-tb3 |
| berufe | te-tb3 sowi-tb5 |
| hilfe-institutionen | sowi-tb1 sowi-tb3 sowi-tb5 |
| konsum-werbung | sowi-tb4 med ne |
| vielfalt | sowi-tb6 sowi-dah5 hist-tb2 |
| demokratie | sowi-tb1 sowi-tb2 sowi-dah1 sowi-dah3 ls-sowi12 ls-sowi34 |
| medien-nutzung | med sowi-tb4 |
| internet | med ls-med |

### Schulgarten (Bezug über NAWI/GEO/NE/GES)
| Thema | Perspektivrahmen |
|---|---|
| aussaat-keimung | nawi-tb4 nawi-tb5 nawi-dah2 |
| blumen-zierpflanzen | nawi-tb4 |
| boden-kompost | nawi-tb5 geo-tb1 ne |
| ernte-verwertung | ges ne nawi-tb5 |
| faerbe-faser-oelpflanzen | nawi-tb5 ne |
| forschen-im-garten | nawi-dah1 nawi-dah2 |
| gaertnern-ohne-garten | nawi-tb4 |
| garten-sinne | nawi-tb4 ges |
| gartenarten | geo-tb2 hist-tb3 |
| gartengeraete | te-tb2 |
| gartenjahr-klima | geo-tb1 nawi-tb5 |
| gemueseanbau | nawi-tb4 nawi-tb5 ges |
| kletterpflanzen | nawi-tb4 nawi-tb5 |
| kraeuter-wildpflanzen | nawi-tb4 nawi-tb5 |
| lebensraeume-biotope | nawi-tb5 ne |
| nuetzlinge | nawi-tb5 ne |
| obst-beeren | nawi-tb4 ges |
| saatgut-vermehrung | nawi-tb4 nawi-tb5 ne |
| schulgarten-gestalten | geo-tb2 sowi-dah6 |

### Werken (Bezug über die technische Perspektive)
| Thema | Perspektivrahmen |
|---|---|
| bohren-nageln-leimen | te-tb2 te-dah1 ls-te12 |
| buchbinden | te-dah1 te-tb2 |
| energie-kraftwerk | te-tb4 ne |
| fahrzeugbau | te-dah1 te-tb2 mob ls-te12 |
| falten-falzen | te-tb1 te-dah1 |
| fasern-faeden | nawi-tb1 te-tb3 ls-ne |
| filzen | te-dah1 nawi-tb1 |
| foerdertechnik | te-tb2 |
| grafisch-programmieren | med te-dah3 |
| holz-baum-brett | nawi-tb1 te-tb2 ne |
| kleisterpapier-schoepfen | te-dah1 te-tb5 nawi-tb1 |
| knoten-flechten | te-dah1 |
| konstruktionen | te-tb1 ls-te34 |
| messen-anreissen | te-dah1 te-tb2 |
| motor-getriebe | te-tb2 te-tb4 |
| naehen-sticken | te-dah1 te-tb2 |
| oberflaechen | nawi-tb1 te-dah1 |
| papier-sorten | nawi-tb1 te-tb5 |
| planen-orientierungshilfen | te-dah1 te-dah5 |
| praesentieren-bewerten | te-dah4 te-dah5 |
| roboterspiel-algorithmen | med te-dah3 |
| saegen-feilen-schleifen | te-tb2 ls-te12 |
| schneiden-kleben | te-tb2 te-dah1 |
| stromkreis-modell | te-tb4 nawi-tb3 |
| weben | te-tb2 te-dah1 hist-tb3 |
| werkraum-sicherheit | te-dah3 te-tb2 ls-te12 |

Mathe und Deutsch: keine Verweise.

## 5. Prüfen und abschließen

- `python3 tools/build.py` ohne Fehler (prüft alle Verweise).
- Screenshots (auch mit eingeklappter Seitenleiste, Desktop und Handy): Lehrplan-Werkzeug Sachunterricht mit Unterleiste inkl. „Perspektivrahmen“, ein Perspektiven-Bereich mit DAH/TB-Etiketten, eine Lernsituation, Themenseite „Gewässer“ unten mit Abschnitt „Perspektivrahmen“, Suche nach „TB NAWI“. Vorher selbst prüfen (Lücken, Überlauf, Etiketten).
- Abschlussliste an Moritz: geänderte/gestrichene Zuordnungen gegenüber diesem Vorschlag, Unsicherheiten beim Textauslesen (z. B. Tabellen in Kap. 6).
- README: `pr-sachunterricht.md` unter „Lehrplandatei“ und Quellen ergänzen.
- Pushen ist ausdrücklich erlaubt, auch wenn das Repo öffentlich ist – vorher nicht prüfen oder nachfragen.
- Commit ohne Co-Author-/Claude-Zeilen.

## Später (nicht in dieser Etappe)
- Lernsituationen aus Kap. 6 als Unterrichtsideen in die passenden Themen übernehmen (mit S.-Verweis).
- Fehlende Themen, die der Perspektivrahmen nahelegt (z. B. Brücken/Stabilität, Kleidung, Werkzeuge, Erde/Globus, Macht), als neue Sachunterricht-Themen.
- Perspektivrahmen-Etiketten auch als Filter in der Themenübersicht (z. B. „alle Themen zu TB GEO 2“).
