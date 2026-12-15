# Offene Punkte: Sachunterricht Batch 3 (freigegebene Hosts)

Stand 15.12.2026. Ladbar war nur das **Waldrandbuch** (HessenForst). Alle anderen Quellen sind am Proxy gescheitert (siehe unten) – die Themen dazu sind **unverändert**.

## Quellen

| Kürzel | Werk | Stand | Lizenz | Ergebnis |
|---|---|---|---|---|
| `wrb` (neu) | Landesbetrieb HessenForst (2024): *Lernort Waldrand – Aktionsideen für Naturerlebnisse im Jahresverlauf* („Waldrandbuch“). Gesamtredaktion Alice Rosenthal, Illustrationen Nina Schumann, Gestaltung formkultur. 304 S., gedruckte Seite = PDF-Seite (`versatz` 0). | gelesen (vollständig) | **keine freie Lizenz** (Impressum ohne Lizenzangabe) → nur Text mit Beleg, keine Pop-ups, keine Bilder | tiere-winter, voegel, wald, nahrungskette |
| `wf` | Waldfibel (BMLEH) | nicht geladen | – | www.bmleh.de: Proxy 403 |
| `gaf` | Gartenfibel (BMLEH) | nicht geladen | – | www.bmleh.de: Proxy 403 |
| `jul` (geplant) | Helmholtz/JULAB: Lernbegleitheft „Tag der kleinen Forscher“ 2023 | nicht geladen | – | helmholtz.de leitet auf www.helmholtz.de um: Proxy 403 |
| `wss` (geplant) | Uni Wuppertal: Unterrichtsreihe Schwimmen – Schweben – Sinken | nicht geladen | – | physikdidaktik.uni-wuppertal.de: Proxy 403 |
| `exk` (geplant) | Gryl & Kuckuck (2023), pedocs | nicht geladen | laut peDOCS-Titelblatt CC BY-ND 3.0 DE (nur aus der Websuche, nicht am PDF geprüft) | www.pedocs.de: Verbindung wird jedes Mal zurückgesetzt (kein 403) |
| `kls` (geplant) | klicksafe: Durchs Jahr mit klicksafe | nicht geladen | – | medienanstalt-nrw.de: Proxy 403 |

- **Waldrandbuch-URL:** Die angegebene Fassung (`…/files/2024-12/240425_waldrandbuch…pdf`) liefert 404. Aktuelle Fassung: `https://hessen-forst.de/sites/forst.hessen.de/files/2025-09/20250916_waldrandbuch_digital_150dpi_verkleinert_fuer_homepage.pdf` (PDF vom 16.09.2025, Impressum weiterhin 2024). Diese URL steht in `su_neu_literatur.json`.
- Für jul, wss, exk, kls wurden **keine** Literatur-Einträge angelegt, weil Impressum, Jahr, Auflage und Seitenversatz nicht am PDF geprüft werden konnten.
- `su_neu_material.json` ist leer: wrb hat keine freie Lizenz; aus wf/gaf konnte nichts geholt werden.

## Stand je Thema

| Thema | neu belegt | weiter ohne Beleg / Lücke |
|---|---|---|
| tiere-winter | wrb 210–211, 217–220, 243, 260, 264–267, 276–279, 283, 286, 289: vier Überwinterungsstrategien (Wortlaut), Igel, Haselmaus, Eichhörnchen + Kobel, Weinbergschnecke, Blaumeise, Feldhase, Fuchs; Versuch „Winterquartier für den Igel“; Unterrichtsideen; Laufspiel; Vorrats-Spiel; Typischer Fehler Eichhörnchen | Braunbär, Eichelhäher/Hamster, „Wecken ist lebensgefährlich“, Anpassung der Körper, Menschen helfen, Falsche Vorstellungen, alte Versuche (Fett, Fell/Federn, Spuren), ältere Ideen und Spiele |
| voegel | wrb 24, 36–39, 47–50, 118–119, 122–123, 129–131, 136–142, 185, 199, 243, 260, 262: Schnabel als Werkzeug + fünf Schnabelformen, Vogelgesang, Rotkehlchen/Blaumeise am Waldrand, Früchte als Vogelnahrung, Steckbriefe Stieglitz, Neuntöter, Grünspecht (ohne Bild), Unterrichtsideen, Fangspiel | Einleitung, Federn, Heimische Vögel im Porträt, Zugvögel/Standvögel, Vogelschutz (alte Abschnitte ohne Markierung), „Weitere Schnabelformen“, ältere Ideen |
| wald | wrb 3, 10–12, 165, 247–249: Waldrand und seine Zonen, Schichten der Krautzone, Dornen/Stacheln, Knospen, Haselblüte; drei Unterrichtsideen | – (Rest wie bisher) |
| nahrungskette | wrb 96–97, 130–131: Nahrungsketten Pflanze – Schnecke – Igel – Uhu und Ameise – Grünspecht – Uhu als Unterrichtsideen | **Nahrungsnetz, Gleichgewicht, Artenschutz weiter ohne Beleg** (Waldfibel blockiert) |
| wiese, pflanzen-wachstum | – | unverändert (Gartenfibel blockiert) |
| sonnensystem | – | unverändert (JULAB-Heft blockiert) |
| schwimmen-sinken | – | unverändert (Wuppertal blockiert) |
| kompass, ortsgeschichte, plaene-karten | – | unverändert (peDOCS nicht erreichbar) |
| internet, medien-nutzung | – | unverändert (klicksafe blockiert) |

## Fehler, Widersprüche und Fragwürdiges im Waldrandbuch
- **Druckfehler in jeder Vorlagen-Fußzeile:** „Volage“ statt „Vorlage“; die Winter-Aufgabenkarten (S. 276–279) tragen „Sommer Volage“. Nicht übernommen (nur Fußzeilen).
- **Druckfehler im Text** (im Portal verbessert): „mit warmen Wasser“ → „mit warmem Wasser“ (S. 266, 277). Nicht übernommene Stellen: „festgelegen“ statt „festlegen“ (S. 7, 81, 181), „Im Kalender, den sie Natur schreibt“ (S. 249), „Ich halte bis zu 7 Monaten Winterschlaf“ (S. 65), „Der Vöglein möchte wissen“ (S. 260), „Ich bin eingeschickter Jäger“ (S. 290).
- **Altersangaben:** Rotkehlchen und Stieglitz „bis zu 12 Jahre“ (S. 47–48), Blaumeise „durchschnittlich 5 Jahre“ (S. 49), Neuntöter „bis zu 6 Jahre“ (S. 123). Widerspricht der Gartenfibel (Rotkehlchen „bis zu 6 Jahre“, gaf 72–73) und mischt Höchst- und Durchschnittsalter. **Nicht übernommen**; im Rotkehlchen-Steckbrief bleibt die gaf-Angabe.
- **Blaumeise im Winter:** „Im Winter findet sie an Hecken Früchte als Nahrung“ (S. 278) bzw. „ernährt sie sich von Beeren und Körnern“ (S. 140) – Blaumeisen fressen im Winter vor allem Sämereien, überwinternde Insekten und Futterstellen-Fett; Beeren spielen kaum eine Rolle. Sachtext **nicht übernommen**; nur die Unterrichtsidee „10 Früchte sammeln“ steht als Aktivität im Thema (bitte prüfen, ob sie bleiben soll).
- **Rosengalle als „Zusammenarbeit“** (S. 249): „Die Rosengalle ist ein wunderbares Beispiel dafür, wie Tiere und Pflanzen zusammenarbeiten.“ – falsch, die Gallwespe nutzt die Rose (Parasitismus). Nicht übernommen.
- **Herbstfärbung** (S. 186): „Sie bauen im Herbst das Blattgrün ab und lagern es in den Wurzeln, im Stamm und den Ästen ein.“ – eingelagert werden die Nährstoffe aus dem abgebauten Blattgrün, nicht das Blattgrün selbst. Nicht übernommen (betrifft fotosynthese/baeume).
- **Fuchs:** „400-mal besseren Geruchssinn als wir Menschen“ (S. 290) – Zahl ohne Beleg, nicht übernommen.
- **Haselmaus:** „Sieben Monate“ vs. „Von Oktober bis zum April“ (S. 210) – je nach Zählung 6–7 Monate; wörtlich übernommen.
- **Krautzone:** Text nennt vier Schichten, die Materialliste nur drei Begriffe (Blütenschicht fehlt, S. 165).
- **Eichhörnchen „bis zu 10.000 Nüsse“, Grünspecht „bis zu 2.000 Ameisen pro Tag“, „über 60 Vogelarten“ am Holunder:** in der Quelle als Schätzungen von Fachleuten gekennzeichnet, so übernommen.

## Sonstiges
- Zeilenumbruchfehler behoben: „[[ohne Beleg]]## Spiele…“/„## Differenzierung“ klebten in tiere-winter und kinderrechte an der Zeile davor (Überschrift wurde nicht erkannt).
- wald: „elf Waldregeln [[wf 10–11]],:“ → „:“.
- Steckbriefe Stieglitz, Neuntöter, Grünspecht haben kein Bild (keine freie Lizenz im wrb, keine passende eigene Zeichnung im Portal).

## PDFs zum Selbst-Herunterladen (Moritz)
- Waldfibel: https://www.bmleh.de/SharedDocs/Downloads/DE/Broschueren/Waldfibel.pdf?__blob=publicationFile
- Gartenfibel: https://www.bmleh.de/SharedDocs/Downloads/DE/Broschueren/Gartenfibel.pdf?__blob=publicationFile
- JULAB Lernbegleitheft TdkF 2023: https://helmholtz.de/fileadmin/user_upload/Netzwerk_Sch%C3%BClerlabore/Material_Download/JULAB/Lernbegleitheft_TdkF_2023.pdf
- Schwimmen – Schweben – Sinken: https://www.physikdidaktik.uni-wuppertal.de/fileadmin/physik/didaktik/lehrerfortbildungen/Wasser/08_Unterrichtsreihe_Schwimmen-Schweben-Sinken.pdf
- Gryl & Kuckuck 2023: https://www.pedocs.de/volltexte/2023/27138/pdf/Gryl_Kuckuck_2023_Geographische_Bildung.pdf
- Durchs Jahr mit klicksafe: https://www.medienanstalt-nrw.de/fileadmin/user_upload/materials_and_ordering_system/download/K085_Durchs-Jahr-mit-klicksafe.pdf
