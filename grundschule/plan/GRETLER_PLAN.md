# Gretler „Tiere und Pflanzen am Wasser“ einarbeiten – Umsetzungsplan

> **Für die Umsetzung (Sonnet):** Etappe für Etappe abarbeiten, Häkchen `- [ ]` → `- [x]` setzen, nach jeder Etappe committen und pushen. Vorher `plan/FACHBUCH_VORGEHEN.md` und `plan/ORDNUNG_BAUSTEINE.md` lesen – beides gilt hier überall. Unsicherheiten laufend in `plan/GRETLER_OFFEN.md` sammeln. **Etappe 2 ist ein Pilot:** danach Screenshots an Moritz und auf sein Okay warten, erst dann weiter.

**Ziel:** Der Bereich „Tiere und Pflanzen am und im Wasser“ wird vollständig und fachlich belegt – Lebensräume, alle Tier- und Pflanzengruppen des Buches, Unterwegs am Wasser – **ohne dass Seiten überladen werden**. Herzstück ist ein **Arten-Browser** (kleiner Steckbrief-Browser direkt auf der Themenseite), aus dem sich Steckbriefe mit einem Klick als schön gestaltete Karten aufs Arbeitsblatt legen lassen (1, 2 oder 4 pro A4-Seite, ausgefüllt oder zum Ausfüllen).

**Quelle:** Gretler, Thomas (2023): *Tiere und Pflanzen am Wasser.* Franckh-Kosmos, Stuttgart. ISBN 978-3-440-50743-8. Kürzel **`tpw`**. 327 PDF-Seiten, 572 Fotos, **434 Artporträts** (gezählt).

**Stand:** überarbeitet 15.12.2026 (Opus) nach Moritz’ Vorgaben: Fotos ausschneiden und einbauen (Veröffentlichen hat er ausdrücklich freigegeben), genaue Infos aus dem Buch, Steckbriefe als Mini-Browser, Steckbrief-Karten fürs Arbeitsblatt, Bildausschnitte dürfen nie Wichtiges abschneiden. Entwurf: `plan/gretler/entwurf_browser.webp`, `plan/gretler/entwurf_karten.webp`.

---

## Das Buch

| Teil | gedr. S. | Inhalt | Arten |
|---|---|---|---|
| Wasser – ein besonderer Stoff | 5–11 | Verteilung, Kreislauf, Oberflächenspannung, Dichteanomalie, Sauerstoff, pH, Nährstoffe, Gewässertypen | – |
| Stehende Gewässer | 12–23 | Zonen, See im Jahreslauf, Pflanzenzonen, Tümpel, Seentypen, Moor | – |
| Fließgewässer | 24–33 | Fischregionen (Zeichnung S. 24, Tabelle S. 25), Quelle, Anpassung an Strömung | – |
| Meeresküsten | 34–45 | Nordsee, Ostsee, Fels-/Steilküste, Strand und Düne, Watt, Salzwiese | – |
| Natur am Wasser erleben | 46–53 | Packliste, Regeln, Tümpeln, Fernglas, Watt, Spurensuche (Fototipps weglassen) | – |
| Säugetiere | 56–63 | | 12 |
| Vögel | 64–119 | | 97 |
| Reptilien und Amphibien | 120–129 | | 15 |
| Fische | 130–151 | | 44 |
| Wirbellose | 152–241 | | 155 |
| Pflanzen | 242–305 | Bäume 8, Gräser 14, Blumen 67 (nach Blütenfarbe), Farne/Moose/Algen 22 | 111 |
| Klappen | PDF 320–327 | Zeichnungen: Aufbau einer Pflanze, Blattformen, Blütenstände, Vogel, Insekt, Schnecke; Gruppenübersicht | – |

Lebensraum-Kürzel je Art: **S** stehend (255 Arten), **F** fließend (235), **M** Meeresküste (233, davon 152 nur M).

**Aufbau einer Doppelseite (geprüft!):** Text auf der **geraden** gedruckten Seite, Fotos auf der **ungeraden Seite danach** (S. 56 Text Biber/Bisam/Nutria ↔ S. 57 Fotos). PDF-Seite = gedruckte Seite + 1. Beleg einer Art daher immer `[[tpw 56–57]]`. Die Nummern 1, 2, 3, 1a, 1b auf den Fotos sind **eigene Textobjekte über den Bildern**, die Fotos selbst sind sauber (ohne Ziffern) als eingebettete JPEGs (150 ppi, meist 635 × 355 px quer ≈ 16:9 oder 318 × 355 px halbe Breite) im PDF. Im Text verweisen „(1a)“, „(1b)“ auf Teilfotos (z. B. Biber 1a = gefällte Bäume) → daraus den Bildtitel ableiten.

Porträt-Text: deutscher Name (Gewässerkürzel), lateinischer Name, zwei bis drei Kurzmerkmale („›“), dann MERKMALE, VORKOMMEN, LEBENSWEISE (fehlt bei Pflanzen), WISSENSWERTES. Pflanzen: Familie und Blütezeit stehen in MERKMALE.

**Stolperstellen:** Kopfzeile „Kolumne“ auf manchen Seiten (Gruppe aus dem Seitenbereich ableiten). Druckfehler nicht übernehmen, in `GRETLER_OFFEN.md` notieren („Berg-Sandglöckchena“, „100-prozentigenigen“, „Äschenrergion“, „Cardamina amara“ statt *Cardamine*). Doppelnamen („Bisam, Bisamratte“, „Waldiltis, Iltis“, „Nutria, Sumpfbiber“, „Wels, Waller“) → erster Name als Titel, zweiter als Alias (Suche findet beide). Silbentrennungen aus dem Satz („Wasser­nähe“, „f risst“) beim Auslesen bereinigen.

**Bildnachweis S. 317:** je Foto Fotograf nach Seite + Position (o., m., u., l., r., m.o. …), „Alle übrigen Fotos vom Autor“. Illustrationen: Gottschlich (S. 14), Elzner (S. 12, 15, 24), Lang und Golte-Bechtle, Spohn (Klappen).

---

## 1. Ordnung: ein Themenfeld statt elf loser Themen

Im Bereich „Tiere und Pflanzen“ stehen heute 15 Themen. Elf neue Kacheln würden ihn unübersichtlich machen. Deshalb:

- **Themenfeld „Am und im Wasser“** (`feld: wasser` im Kopf der Themen): Im Bereich erscheint **eine** große Bildkachel „Am und im Wasser“ (führt zur Übersicht `gewaesser`). Suche, Lehrplan-Werkzeug, Perspektivrahmen und Merkliste führen weiter direkt zu jedem einzelnen Thema.
- Auf jeder Themenseite des Feldes gibt es eine **Feldleiste** als Umschalter in der Unterleiste (aktiver Punkt mit Linie am unteren Rand, ←/→ wechselt, umbrechen statt seitlich scrollen): *Übersicht · Teich und See · Bach und Fluss · Meer und Küste · Unterwegs · Säugetiere · Vögel · Amphibien · Fische · Kleintiere · Pflanzen*. Vorher prüfen, wie Themenseiten Kopfzeile/Unterleiste heute nutzen, und die Feldleiste dort einfügen, ohne das Muster zu brechen.
- Das Feld ist generisch gebaut (`feld:`), damit später Wald, Wiese oder Garten genauso gebündelt werden können – jetzt aber nur „wasser“ umstellen.

| Thema (`id`) | Status | Buchteile | Kl. |
|---|---|---|---|
| Lebensraum Gewässer (`gewaesser`) | wird Übersicht/Einstieg mit Gesamt-Browser (alle 434 Arten) | tpw 5–12, 24 + gwf | 3–4 |
| Teich, Weiher, See (`teich-see`) | neu | tpw 12–23 | 3–4 |
| Bach und Fluss (`bach-fluss`) | neu | tpw 24–33 | 3–4 |
| Meer und Küste (`meer-kueste`) | ergänzen, **inkl. Strand und Watt** (kein eigenes Thema) | tpw 34–45, 52–53 + alle M-Arten | 3–4 |
| Unterwegs am Wasser (`gewaesser-erkunden`) | neu | tpw 46–53, Klappen | 1–4 |
| Säugetiere am Wasser (`saeugetiere-am-wasser`) | neu – **Pilot** | tpw 56–63 | 3–4 |
| Wasservögel (`wasservoegel`) | neu, Verweis von/zu `voegel` | tpw 64–119 | 2–4 |
| Frösche, Kröten, Molche (`amphibien`) | neu, inkl. Ringelnatter | tpw 120–129 | 2–4 |
| Fische (`fische`) | neu, Fisch-Steckbriefe aus `gewaesser` ziehen um | tpw 130–151 | 3–4 |
| Kleintiere im Wasser (`kleintiere-im-wasser`) | neu, Wirbellose S/F | tpw 152–241 | 3–4 |
| Pflanzen am und im Wasser (`wasserpflanzen`) | neu, Pflanzen S/F | tpw 242–305 | 2–4 |
| Wasser (`wasser`) | bleibt im eigenen Bereich, nur belegen/ergänzen | tpw 5–9 | 1–4 |

Jede Themenseite bleibt schlank: Sachinfo (in Unterpunkte gegliedert), Typische Fehler, Für Kinder, **Steckbriefe = Arten-Browser**, Bilder, Aufgaben, Versuche, Ideen, Spiele, Differenzierung, Wortschatz. Keine Artenporträts als Fließtext in der Sachinfo – Arten stehen nur im Browser, im Text verlinkt mit `[[art Biber]]` (öffnet den Browser bei dieser Art).

---

## 2. Arten-Browser (Steckbriefe als Mini-Browser)

Entwurf: `plan/gretler/entwurf_browser.webp`.

**Einbinden:** im Abschnitt „Steckbriefe“ eines Themas nur eine Zeile, z. B. `:::artenbrowser tpw gruppe=Säugetiere` oder `:::artenbrowser tpw lebensraum=M` (Meer und Küste: alle Küstenarten aller Gruppen). In `gewaesser`: `:::artenbrowser tpw` (alles).

**Desktop/Tablet quer:** ein fester Rahmen (Höhe ca. 70 % des Fensters, max. 640 px), die Seite wächst also nicht mit der Artenzahl.
- links schmale Liste der Untergruppen (eine Ebene, mit Anzahl, mit ‹ einklappbar; ↑/↓ wie Seitenleiste). Untergruppen je Thema fest im Plan unten.
- oben Suche (über Name, Alias, Latein) und Filter-Chips: *Teich/See · Bach/Fluss · Meer* (aus S/F/M), *★ Häufig* (Kernarten), bei Pflanzen zusätzlich die fünf Blütenfarben des Buches. Im Thema passende Chips vorausgewählt.
- Mitte Kachelraster: Foto, Name, kleine Lebensraum-Marken; Kernarten zuerst, sonst Buchreihenfolge.
- rechts klappt der Steckbrief auf (Raster rückt zusammen): Kopf mit Artikel, Name, Latein, „S. 56–57“ klein oben rechts; Fotos nebeneinander in ihrem Seitenverhältnis (a/b als Paar) mit Fotograf winzig darunter; Felder (siehe 3.); „Wusstest du?“-Kasten; unten **Aufs Blatt**, ☆ Merken, ‹ › blättern (←/→, Esc schließt). Klick aufs Foto: Vollbild.
- **Auswahlmodus:** Häkchen auf der Kachel (erscheint beim Hovern; Strg-Klick/Shift-Klick wählt mehrere). Unten schwebt eine Leiste „3 ausgewählt · pro Seite 1 | 2 | 4 · ausgefüllt | zum Ausfüllen · Aufs Arbeitsblatt“. Das legt **einen** Steckbrief-Baustein mit genau diesen Arten auf das gerade bearbeitete Blatt (gleicher Weg wie „aufs Arbeitsblatt“ bei Aufgaben) bzw. öffnet ein neues Blatt.
- Link auf eine Art: `#/thema/sachunterricht/fische?art=tpw-bachforelle` (Teilen, Suche „f“, `[[art …]]`).

**Handy:** Untergruppen und Filter als wischbare Chip-Zeilen oben, 3 Kacheln pro Reihe, Steckbrief als Vollbild-Blatt mit Wischen zum Blättern; Auswahlleiste unten.

**Galerie:** alle Fotos im Bildbrowser unter „Am und im Wasser → Gruppe“, Titel = Artname (+ Bildtitel bei a/b).

---

## 3. Steckbrief-Daten

**Eine Datei pro Gruppe:** `inhalte/arten/tpw/<gruppe>.md` (saeugetiere, voegel, amphibien, fische, wirbellose, pflanzen) mit `:::steckbrief`-Blöcken; `build.py` sammelt sie nach `daten/arten/tpw.json` und in `steckbrief-daten.js`. Themen-Dateien enthalten keine Steckbrief-Blöcke für tpw-Arten mehr.

```
:::steckbrief Biber [[tpw 56–57]]
id: tpw-biber
Art: der
Latein: Castor fiber
gruppe: Säugetiere
untergruppe: Nagetiere
lebensraum: S, F
kern: ja
bild: sachunterricht/tpw/saeugetiere/biber-1b.webp, sachunterricht/tpw/saeugetiere/biber-1a.webp
bildtitel: Biber, gefällte Bäume
Größe: 80–100 cm
Aussehen: dunkelbraunes Fell, breiter, flacher Schwanz („Kelle“), Schwimmhäute an den Hinterfüßen
Lebt: in Auwäldern an Bächen und Flüssen, an Seen mit Bäumen
Frisst: Pflanzen
Alltag: lebt als Familie, nachts und in der Dämmerung unterwegs
Wusstest du: Mit seinen Dämmen staut der Biber das Wasser. So liegt der Eingang seiner Burg immer unter Wasser.
Erkennen: „Flussbaumeister“ · schwimmt und taucht gut · meißelförmige Schneidezähne
Mehr: Familie aus Eltern und ein- bis zweijährigen Jungen; tagsüber im Bau; fällt im Herbst Bäume für Wintervorräte
:::
```

**Felder (immer in dieser Reihenfolge, nur was das Buch hergibt):**
- Tiere: `Größe` (Zahl exakt, wie im Buch: Länge, bei Vögeln Länge/Spannweite, bei Muscheln Schalenlänge) · `Aussehen` · `Lebt` (Vorkommen) · `Frisst` · `Alltag` (Lebensweise, 1–2 Fakten) · `Wusstest du` (ein Fakt aus WISSENSWERTES) · optional `Herkunft` (eingeschleppt), `Achtung` (giftig, brennt, geschützt – nur mit Beleg).
- Pflanzen: `Größe` (Höhe) · `Aussehen` (Blätter, Stängel) · `Blüte` (Farbe, Blütezeit) · `Wächst` · `Wusstest du` · optional `Achtung`, `Herkunft`.
- `Erkennen`: die „›“-Kurzmerkmale des Buches. `Mehr`: weitere Fakten aus dem Porträt, nur im Browser (Lehrkraft), nie auf Kinderkarten.

**Text-Regel:** Fakten und Zahlen genau wie im Buch, Sinn nie verändert, nichts dazuerfunden. Felder `Größe` bis `Wusstest du` sind **kurz und kindgerecht** (Kl. 3–4 lesbar, keine Fachwörter wie „rhombisch-oval“, „Neozoon“ – stattdessen „stammt aus Nordamerika“). Den Porträttext nicht Satz für Satz abschreiben; das vollständige Original öffnet der „S.“-Link im hinterlegten Buch. Fehlt eine Angabe im Buch (z. B. Nahrung bei manchen Arten), bleibt das Feld weg – nicht ergänzen.

**Kernarten (`kern: ja`)** = Arten, die Kinder in Hessen, Thüringen, Sachsen-Anhalt bzw. auf Klassenfahrt an Nord-/Ostsee wirklich sehen können oder die im Lehrplan/gängigen Schulbüchern vorkommen. Sie stehen im Browser vorn, bilden die Bildsätze und den Chip „★ Häufig“. Vorschlag (beim Lesen prüfen, Namen exakt wie im Buch):
- **Säugetiere:** Biber, Bisam, Nutria, Wanderratte, Schermaus, Wasserspitzmaus, Wasserfledermaus, Fischotter, Waldiltis, Seehund, Kegelrobbe, Schweinswal.
- **Vögel:** Höckerschwan, Graugans, Kanadagans, Nilgans, Stockente, Reiherente, Tafelente, Gänsesäger, Haubentaucher, Zwergtaucher, Kormoran, Graureiher, Silberreiher, Rohrdommel, Weißstorch, Schwarzstorch, Kranich, Seeadler, Fischadler, Rohrweihe, Blässhuhn, Teichhuhn, Kiebitz, Flussregenpfeifer, Lachmöwe, Flussseeschwalbe, Eisvogel, Wasseramsel, Uferschwalbe, Teichrohrsänger, Bachstelze, Gebirgsstelze, Rohrammer; Küste: Brandgans, Eiderente, Ringelgans, Weißwangengans, Austernfischer, Säbelschnäbler, Sandregenpfeifer, Alpenstrandläufer, Rotschenkel, Großer Brachvogel, Silbermöwe, Sturmmöwe, Küstenseeschwalbe.
- **Amphibien/Reptilien:** alle 15.
- **Fische:** Lachs, Bachforelle, Regenbogenforelle, Äsche, Aal, Hecht, Barbe, Karpfen, Karausche, Schleie, Brachse, Döbel, Rotauge, Rotfeder, Moderlieschen, Elritze, Gründling, Bitterling, Groppe, Dreistachliger Stichling, Wels, Kaulbarsch, Flussbarsch, Zander; Meer: Hering, Dorsch, Makrele, Scholle, Flunder, Hornhecht.
- **Kleintiere S/F:** Süßwasserpolyp, Medizinischer Blutegel, Spitzschlammschnecke, Posthornschnecke, Flussnapfschnecke, Gemeine Teichmuschel, Malermuschel, Dreikantmuschel, Wasserfloh, Wasserassel, Flussflohkrebs, Edelkrebs, Kamberkrebs, Eintagsfliege, Blauflügel-Prachtlibelle, Gebänderte Prachtlibelle, Frühe Adonislibelle, Hufeisen-Azurjungfer, Blaugrüne Mosaikjungfer, Große Königslibelle, Großer Blaupfeil, Vierfleck, Plattbauch, Steinfliege, Gemeiner Wasserläufer/Teichläufer, Wasserskorpion, Stabwanze, Rückenschwimmer, Große Ruderwanze, Gelbrandkäfer, Kolbenwasserkäfer, Stechmücke, Köcherfliege, Wasserspinne, Gerandete Jagdspinne.
- **Strand und Watt:** Ohrenqualle, Gelbe Haarqualle, Kompassqualle, Wattwurm, Strandschnecken, Wellhornschnecke, Wattschnecke, Pantoffelschnecke, Miesmuschel, Pazifische Auster, Herzmuschel, Sandklaffmuschel, Seepocke, Strandfloh, Nordseegarnele, Einsiedlerkrebs, Strandkrabbe, Taschenkrebs, Seestern, Strandseeigel, Tintenfisch (Schulp), Blasentang, Sägetang, Meersalat.
- **Pflanzen:** Schwarz-Erle, Silber-Weide, Schilfrohr, Rohr-Glanzgras, Seggen, Wollgras, Kleine Wasserlinse, Igelkolben, Laichkraut, Hornblatt, Kalmus, Tannenwedel, Pfeilkraut, Krebsschere, Brunnenkresse, Bitteres Schaumkraut, Weiße Seerose, Gelbe Teichrose, Schwanenblume, Mädesüß, Fieberklee, Wasserschierling, Sumpf-Dotterblume, Sumpf-Schwertlilie, Blut-Weiderich, Drüsiges Springkraut, Baldrian, Wasser-Minze, Bachbungen-Ehrenpreis, Schachtelhalm, Torfmoos, Quellmoos; Küste: Strandhafer, Queller, Seegras, Strand-Aster, Strandflieder, Stranddistel, Grasnelke, Meersenf, Sanddorn, Kartoffel-Rose.

**Doppelte Arten:** Gibt es schon einen Steckbrief aus der Gewässerfibel (`gwf`: Forelle, Lachs, Aal, Wels, Zander, Karpfen, Flussbarsch, Blaufelchen, Edelkrebs, Fischotter, Kormoran, Fischadler, Hering, Scholle, Makrele, Miesmuschel, Ohrenqualle, Schweinswal, Kegelrobbe, Nordseegarnele …), bleibt **ein** Eintrag mit beiden Belegen `[[tpw 132–133]] [[gwf 50–51]]`: Buchfoto als erstes Bild, Fibel-Zeichnung als weiteres (schön für Bild-und-Wort). Weichen Zahlen ab, beide mit Quelle nennen, in `GRETLER_OFFEN.md` eintragen, keine Kinderaufgabe zu diesem Wert. Fibel-Arten ohne tpw-Porträt (z. B. Blaufelchen) wandern als normale Einträge in den Browser.

---

## 4. Fotos: ausschneiden und **nie unschön beschneiden**

**Ausschneiden** (`tools/fachbuch/tpw_arten.py <pdf> --bilder`, PyMuPDF): je Fotoseite die eingebetteten Bilder direkt aus dem PDF holen (kein Neu-Rendern → keine Ziffern, volle Originalqualität), über die Lage der Nummern-Etiketten (1, 1a …) im Bildrahmen der Art auf der Textseite **davor** zuordnen, als WebP nach `bilder/sachunterricht/tpw/<gruppe>/<art>[-1a|-1b].webp`, Fotograf aus dem Bildnachweis (Seite + Position) in die Bilddaten. Erwartung ≈ 513 Porträtfotos. Einführungskapitel (S. 5–53, ≈ 65 Fotos) mit Bildunterschrift als Titel für die Lebensraum-Themen; Fotos mit erkennbaren Personen auslassen. Bereits erprobt an S. 56–63: Zuordnung über Etikett-im-Rahmen funktioniert, Fotos sind sauber.

**Grundsatz:** Die Fotos werden **unbeschnitten** gespeichert. Jeder Rahmen in der App richtet sich nach dem Foto, nicht umgekehrt.

1. **Motiv-Rahmen je Foto:** in `daten/arten/tpw-motive.json` ein Rechteck (x, y, b, h in %) um alles, was zur Art gehört und nicht fehlen darf – ganzer Körper mit Schwanz, Beinen, Schnabel, Fühlern; bei Pflanzen Blüte **und** typische Blätter. Erfassen: Kontaktbögen mit 10-%-Raster, je 12 Fotos, Rahmen eintragen; danach Kontrollbogen mit eingezeichneten Rahmen ansehen und korrigieren. Fotos, bei denen das Motiv fast das ganze Bild füllt, bekommen `voll` (darf gar nicht beschnitten werden).
2. **Rahmenregel (überall: Kachel, Steckbrief, Karte, Galerie-Vorschau, Bild-und-Wort, Memory, Domino):** Ein fester Rahmen darf das Foto nur so weit beschneiden, dass der Motiv-Rahmen plus 5 % Luft vollständig sichtbar bleibt. Reicht das nicht, wird **nicht weiter beschnitten**, sondern das Layout weicht aus (anderes Seitenverhältnis des Rahmens, Foto vollständig mit ruhigem Hintergrund aus einer aus dem Foto abgeleiteten hellen Farbe). Eine gemeinsame Funktion `Bildausschnitt(foto, rahmenB, rahmenH)` für App und Arbeitsblatt (SVG `viewBox`/`preserveAspectRatio`), damit es überall gleich ist.
3. **Kartenlayouts wählen nach Fotoformat:** quer (≈ 16:9, die meisten), halbbreit (≈ 9:10, die a/b-Fotos), Paar (1a + 1b nebeneinander). Kein Hochformat in einen Querrahmen pressen.
4. **Von Hand nachjustieren:** Im Arbeitsblatt Foto anklicken → Ausschnitt verschieben/zoomen; der Motiv-Rahmen ist die Grenze (weiter rein geht nicht, man sieht ihn dabei dünn). „Foto wechseln“: 1a/1b/beide/Fibel-Zeichnung. Wird im Blatt gespeichert.
5. **Prüfung:** Skript `tools/fachbuch/ausschnitt_pruefen.py` rendert jede Art in Kachel, Steckbrief und allen Kartenformaten (1/2/4, ausgefüllt/leer) als Kontaktbögen nach `/tmp` und prüft rechnerisch, dass jeder Motiv-Rahmen ganz im sichtbaren Bereich liegt. Jeder Bogen wird angesehen; Funde sofort korrigieren.

---

## 5. Steckbrief-Karten fürs Arbeitsblatt

Entwurf: `plan/gretler/entwurf_karten.webp` (2 pro Seite ausgefüllt, 4 pro Seite zum Ausfüllen). Eigenes Design, unabhängig vom bisherigen Waldfibel-Stil; der bestehende Steckbrief-Baustein (`bausteine-steckbrief.js`) bekommt dafür die neue Darstellung **„Karte“** (Fibel-Steckbriefe behalten ihre alte).

**Aufbau einer Karte:** feiner grüner Rahmen, abgerundet · Foto(s) ungeschnitten nach Abschnitt 4, Fotograf winzig darunter · Zeile „STECKBRIEF“ in Sperrschrift mit Lebensraum-Marken (Teich/See, Bach/Fluss, Meer – zutreffende grün, andere blass) · Artikel klein + Name groß in der Serifenschrift, Latein darunter (abschaltbar) · Felder als Tabelle: Feldname in kleinen grünen Großbuchstaben links, Inhalt rechts, feine Trennlinien · „Wusstest du?“-Kasten mit Glühbirne · Quelle in einer Zeile unten auf der Seite (nicht je Karte).

**Formate (Blatt A4 hoch, Karten füllen die Seite exakt, zwei Bausteine nebeneinander gleichen sich an):**
- **1 pro Seite:** großes Foto oben über die volle Breite (Paar bei a/b), darunter Kopf, Felder zweispaltig, „Wusstest du?“, optional Zeichenfeld.
- **2 pro Seite** (Karte quer, halbe Seite): links Foto in seinem Seitenverhältnis, darunter „Wusstest du?“, wenn Platz ist; rechts Kopf und Felder.
- **4 pro Seite** (Karte hoch, Viertel): Foto oben über die Kartenbreite, darunter Kopf und Felder.
- Option Schnittlinien (gestrichelt, zum Ausschneiden als Sammelkarten) und Rückseite leer/Notizlinien.

**Inhalt einstellbar:**
- *Ausgefüllt* · *Zum Ausfüllen* (Schreiblinien in der Lineatur des Blattes, Lösung auf dem Lösungsblatt in passender Größe) · *Gemischt* (je Feld wählbar: vorgegeben/leer) · *Forscherkarte* (Foto + Name, alle Felder leer, Feld „Das finde ich spannend“) · *Ohne Foto* (Rahmen „Male das Tier“).
- Felder einzeln an/aus (Standard: Größe, Aussehen, Lebt, Frisst, Wusstest du; bei 4 pro Seite ohne „Wusstest du“), Latein an/aus, Lebensraum-Marken an/aus, Foto wechseln.
- Eigene Karte: Name, Felder, eigenes Foto (Pflicht laut Baustein-Regeln „eigene Inhalte immer möglich“).

**Satzregeln (muss immer klappen):** Alle Karten einer Seite haben **dieselbe** Schriftgröße – die größte, bei der auf jeder Karte alles passt (zwischen 9 und 13 pt; beim 4er-Format ab 8,5 pt). Übrige Höhe wird gleichmäßig auf die Feldzeilen verteilt, nie als Lücke unter dem letzten Feld und nie zwischen Kopf und Feldern. Passt etwas selbst bei Mindestgröße nicht, entfällt zuerst „Wusstest du“, dann „Alltag“ – sichtbar markiert im Editor, nie abgeschnitten. Lange Namen (z. B. „Blauflügel-Prachtlibelle“) verkleinern nur den Namen. Lesehilfe (Silben, farbig) und Übersetzung der Feldnamen/Aufgabenzeile wie bei allen Bausteinen; PDF- und Word-Export (Bild + Textfelder) prüfen.

**Im Baustein-Browser:** Fach SU → „Am und im Wasser“ → „Steckbrief-Karten“; Auswahl der Arten im Pop-up mit Fotos (gruppiert, Suche, Kernarten zuerst), kein langer Listeneintrag pro Art.

---

## 6. Inhalte je Thema (Sachinfo, Kinder, Aufgaben)

Laut `FACHBUCH_VORGEHEN.md` Schritt 2, Belege gebündelt hinter `###`-Überschriften. Sachinfo darf Fachwissen enthalten, „Für Kinder“ und Aufgaben nicht. Alpen-, Bodensee- und Neusiedler-See-Beispiele nicht als Normalfall für HE/TH/ST darstellen.

- **`gewaesser` (Übersicht):** Was ist ein Gewässer, stehend/fließend/Übergang (S. 10), Speichern ↔ Transportieren, Wegweiser-Kacheln zu allen Feldthemen, Gesamt-Browser. Ausführliche Abschnitte (Zonen, Quelle bis Mündung, Wanderfische, Fischerei) ziehen mit gwf-Belegen in `teich-see`, `bach-fluss`, `fische` – nichts geht verloren (Diff-Abgleich). Widerspruch gwf „Fluss ab 150 cm Tiefe und 5 m Breite“ ↔ tpw S. 26 „Übergang fließend, meist bei 5 m Breite“ → Kinderaufgabe entschärfen, notieren. Bisherige „ohne Beleg“-Stellen gegen das Buch prüfen.
- **`wasser`:** belegen und ergänzen: Wasserverteilung (S. 5), Oberflächenspannung als Lebensraum (S. 7), Dichteanomalie/Überleben unter dem Eis (S. 8), kaltes Wasser enthält mehr Sauerstoff (S. 8–9).
- **`teich-see`:** Tümpel, Weiher, Teich, See; Ufer-/Freiwasser-/Tiefenzone; See im Jahreslauf (vier Schritte); Pflanzenzonen vom Erlenbruch bis unter Wasser (S. 15–16); Tümpel als Laichgewässer; Baggersee, Stausee, Moor kurz; Seentypen nur als Tabelle in der Sachinfo; Überdüngung. Browser: `lebensraum=S`, Untergruppen Säugetiere · Vögel · Amphibien · Fische · Kleintiere · Pflanzen.
- **`bach-fluss`:** Quelle, Ober-/Mittel-/Unterlauf, Mündung; Fischregionen als Tabelle (Werte exakt nach S. 25, Hinweis „Grenzen fließend“); **Anpassung an Strömung** (S. 26–30); Hochwasser/Trockenheit; verbaute Flüsse, Fischtreppen. Browser: `lebensraum=F`.
- **`meer-kueste`:** Nordsee ↔ Ostsee (Salzgehalt, Gezeiten), Fels-/Steilküste, Helgoland, Strand und Düne, **Watt**, Salzwiese, **Strandfunde/Spülsaum** (S. 52–53). Browser: `lebensraum=M`, Untergruppen Säugetiere · Vögel · Fische · Quallen und Würmer · Schnecken und Muscheln · Krebse · Stachelhäuter · Tange · Pflanzen.
- **`gewaesser-erkunden`:** Packliste als Checkliste, Verhaltensregeln, Tümpeln (Kescher, Becherlupe, weiße Schale), schonend beobachten und zurücksetzen, Fernglas, Spurensuche am Strand. Sicherheit/Aufsicht/Amphibienschutz nur soweit belegt, sonst `[[ohne Beleg]]` und in die Offen-Liste. Klappen-Zeichnungen zum Bestimmen (siehe 7).
- **`saeugetiere-am-wasser`:** Biber als Baumeister, Fischotter, Vergleich Biber ↔ Bisam ↔ Nutria (Tabelle: Größe, Schwanz, Herkunft, was beim Schwimmen zu sehen ist – S. 56). Untergruppen: Nagetiere · Spitzmaus und Fledermaus · Marder · Robben und Wale.
- **`wasservoegel`:** Gründeln ↔ Tauchen, Schwimmhäute, Schnabel und Nahrung, Zugvögel/Wintergäste, Brüten im Schilf (nur aus den Porträts belegt). Untergruppen wie im Buch: Schwäne und Gänse · Enten und Säger · Taucher und Kormoran · Reiher, Störche, Kranich · Greifvögel · Rallen · Watvögel · Möwen und Seeschwalben · Singvögel.
- **`amphibien`:** Frosch/Kröte/Unke/Molch/Salamander unterscheiden, vom Laich zum Frosch (aus `gewaesser`), Krötenwanderung, Ringelnatter. Untergruppen: Froschlurche · Schwanzlurche · Reptilien.
- **`fische`:** Kiemen und Sauerstoff (S. 9, Werte Forelle ↔ Karpfen nur in der Sachinfo), Fische im Winter (S. 14), Friedfisch ↔ Raubfisch, Wanderfische, Leitfische (Verweis `bach-fluss`). Untergruppen: Lachse und Forellen · Karpfenfische · Barsche · Weitere · Meeresfische.
- **`kleintiere-im-wasser`:** Larve ↔ erwachsenes Tier, Atmen unter Wasser, Leben auf der Wasserhaut, Anpassung an Strömung. **Kein** erfundenes Güteklassen-Schema: nur Aussagen, die bei einzelnen Arten stehen; bestehende Gewässergüte-Aufgabe bleibt `[[ohne Beleg]]`. Untergruppen: Libellen · Wanzen · Käfer · Larven im Bach · Mücken · Schnecken · Muscheln · Krebse · Würmer und Egel · Spinnen · Weitere.
- **`wasserpflanzen`:** nach Zone gegliedert (Ufergehölze · Röhricht und Seggen · Schwimmblattpflanzen · Unterwasserpflanzen · Bachpflanzen · Moor), Blütenfarben als Filter-Chips. Giftpflanzen mit `Achtung`.

Querverweise setzen zu `voegel`, `insekten-bienen`, `nahrungskette`, `tiere-winter`, `schwimmen-sinken`. Lehrplan- und Perspektivrahmen-IDs je Thema aus `daten/lehrplaene.json`, ausgehend von den heutigen IDs bei `gewaesser`/`meer-kueste`.

---

## 7. Zeichnungen aus dem Buch

Mit `tools/fachbuch/abbildung_svg.py` als SVG (nicht neu zeichnen): Zonen eines Sees (S. 12), See im Jahreslauf (S. 14), Pflanzenzonen (S. 15), Fischregionen (S. 24), Klappen (Aufbau einer Pflanze, Blattformen/-ränder/-stellung, Blütenstände, Vogel, Insekt, Schnecke, Gruppenübersicht). Einsatz: in den Themen-Abschnitten „Bilder“ und als Grundlage der Beschriften-Bausteine. Zeichner in den Bilddaten.

---

## 8. Weitere Arbeitsblatt-Bausteine (wenige, die wirklich etwas hergeben)

Ordnung SU → Am und im Wasser → Unterkategorie, laut `ORDNUNG_BAUSTEINE.md`. Alle mit Auswahl, Anzahl, Mischen, Lösung, eigenen Inhalten, „Erstes als Beispiel ausfüllen“, Lesehilfe, Übersetzungen (`tools/sprachen_pruefen.py`). Alle Fotos über `Bildausschnitt()`.

- [x] **Bildsätze** für Bild und Wort, Memory, Domino aus Kernarten: Tiere am Teich · Vögel am See · Libellen und Wasserinsekten · Fische im Bach · Am Strand gefunden · Pflanzen am Ufer · Säugetiere am Wasser · Frösche, Kröten, Molche (je 6–16 Bilder; lieber acht gute Sätze als dreißig).
- [x] **Wer lebt wo?** (aus `lebensraum`): Teich/See · Bach/Fluss · Meer zuordnen – Ankreuztabelle, Verbinden, Einsortieren (Bild oder Wort); standardmäßig nur eindeutige Arten.
- [x] **Beschriften** mit den Klappen-Zeichnungen: Vogel, Insekt, Schnecke, Aufbau einer Pflanze (Wortspeicher an/aus).
- [x] **Pflanzenzonen am Ufer** (Zeichnung S. 15): Zonen beschriften, Pflanzen zuordnen.
- [x] **Von der Quelle zur Mündung:** Abschnitte ordnen, Merkmale zuordnen (kalt/warm, schnell/langsam), Stufe 2 Leitfische.
- [ ] **Vom Laich zum Frosch:** geprüft – fachlich nicht falsch, aber ohne Beinstufen; der Kreislauf-Baustein verträgt keine 5–6 Stationen (Kästchen überlappen). Am Kreislauf-Baustein selbst angehen.
- [x] **Biber, Bisam oder Nutria?** (Vergleich): Merkmale ankreuzen/zuordnen.
- Keine Bausteine zu Zirkulation, pH/Sauerstoffwerten, Seentypen, Fischregionen-Fachwörtern.

---

## Etappen

### Etappe 1 – Daten und Fotos
- [x] `daten/literatur.json`: `tpw` (Titel, Autor, Verlag, 2023, ISBN, `fach: sachunterricht`, `versatz: 1`, kein `pdf` – lokal hinterlegen). S.-Link mit der RC4-verschlüsselten Datei testen.
- [x] `tools/fachbuch/tpw_arten.py <pdf> --bilder`: Fotos + Zuordnung + Fotograf → WebP (`bilder/sachunterricht/tpw/<gruppe>/`). Ergebnis: **457 Arten, 506 Porträtfotos** (die Zahl 434 oben war zu niedrig gezählt). Stichproben Foto ↔ Art (36 zufällige + alle Fotos von S. 108–117, 222–239) ohne Fehler.
- [x] Porträttexte je Art in Rohfelder zerlegt (gleiches Skript) → `/tmp/tpw_roh.json`; daraus `tools/fachbuch/tpw_md.py --ueberschreiben` → `inhalte/arten/tpw/<gruppe>.md` (Rohstand: Größe, Lebt, Erkennen, Bildtitel, Familie, Blütenfarbe; `stand: roh`). Von Hand ausgearbeitete Einträge (`stand: fertig`) bleiben beim Neu-Erzeugen erhalten. Kleingeschriebene Schlüssel = Metadaten, großgeschriebene = Steckbrief-Felder.
- [ ] Motiv-Rahmen für alle Fotos (Abschnitt 4.1) + Kontrollbögen – erst für die Arbeitsblatt-Karten nötig; der Browser beschneidet nicht (16:9-Rahmen, abweichende Fotos ganz mit unscharfem Hintergrund, a/b-Hochformate als Paar).
- [x] Stichprobe Zuordnung vervollständigen: restliche a/b-Fälle und Seiten mit ≥ 4 Fotos.

### Etappe 2 – Pilot: Browser, Karten, Säugetiere
- [x] `inhalte/arten/tpw/saeugetiere.md` (12 Arten, ausgearbeitet), `build.py` (Artdateien → `daten/arten/tpw.json` + Steckbriefe fürs Arbeitsblatt, `:::artenbrowser tpw [gruppe=…] [lebensraum=…]`; Broschüren-Steckbriefe des Abschnitts erscheinen im Browser zusammengeführt).
- [x] `[[art …]]`, `feld:`, Thema `saeugetiere-am-wasser`.
- [x] Arten-Browser `js/artenbrowser.js` + CSS (Klassen `arb-…`; `ab-…` gehört dem Editor): Gruppen mit Untergruppen, Suche, Filter Lebensraum/Häufig/Blütenfarbe, Steckbrief rechts, ←/→/Esc, Foto groß, Auswahl → Arbeitsblatt (vorerst alter Steckbrief-Baustein), `?art=`-Links, Treffer „Arten“ in der Suche. Eingebaut in `gewaesser` (alle Arten) und `meer-kueste` (`lebensraum=M`).
- [ ] `Bildausschnitt()` gemeinsam für App und Arbeitsblatt.
- [x] Steckbrief-Karten 1/2/4 pro Seite, alle Inhaltsmodi, Satzregeln, PDF + Word.
- [x] Themenfeld-Kachel und Feldleiste.
- [ ] Screenshots an Moritz (Browser zu/offen, Handy, je ein Blatt 1/2/4 ausgefüllt und leer, Kontaktbogen der Ausschnitte). **Warten auf Okay.**

### Etappe 3 – Übersicht, Wasser, Lebensräume
- [x] `gewaesser` umbauen, `wasser` ergänzen, `teich-see`, `bach-fluss`, Buchzeichnungen als beschriftete Ausschnitte (600 dpi) statt SVG.

### Etappe 4 – Unterwegs am Wasser
- [x] `gewaesser-erkunden`, Klappen-Zeichnungen.

### Etappe 5 – Amphibien und Fische
- [x] `inhalte/arten/tpw/amphibien.md` (15), `fische.md` (44, mit gwf-Zusammenführung), Themen `amphibien`, `fische`.

### Etappe 6 – Vögel
- [x] `voegel.md` (97), Thema `wasservoegel`, Verweis in `voegel`.

### Etappe 7 – Wirbellose
- [x] `wirbellose.md` (155), Thema `kleintiere-im-wasser`.

### Etappe 8 – Pflanzen
- [x] `pflanzen.md` (111), Thema `wasserpflanzen`.

### Etappe 9 – Meer und Küste
- [x] `meer-kueste` ergänzen inkl. Strand und Watt; Browser `lebensraum=M`; gwf-Steckbriefe zusammenführen.

### Etappe 10 – Bausteine
- [x] Abschnitt 8; jeden Modus mit und ohne Lösung rendern (`baustein_pruefen.py`), Vorschläge je Themenseite in `js/blatt/vorschlaege.js`.

### Etappe 11 – Abschluss
- [x] `python3 tools/build.py`, alle IDs in `REIHE`; alte Anker auf verschobene Abschnitte leiten weiter; Suche, Galerie, Merkliste, Lehrplan-Verknüpfungen prüfen.
- [x] Jede Themenseite fotografieren: Desktop, eingeklappte Seitenleiste, Handy, dunkel. Auffälliges selbst beheben, dann Screenshots an Moritz.
- [ ] `ausschnitt_pruefen.py` über alle Arten, alle Bögen angesehen.
- [x] Vollständigkeit: 457 Porträts im Browser (Register S. 308–316 enthält zusätzlich nur Vergleichsarten aus fremden Porträts und Synonyme); jede Art hat Foto, Beleg, Lebensraum; Tabelle „Buchteil → Thema“ abgehakt.
- [x] `plan/GRETLER_OFFEN.md` an Moritz: „ohne Beleg“-Stellen, Widersprüche gwf ↔ tpw, Druckfehler im Buch, weggelassene Teile.
- [x] `FACHBUCH_VORGEHEN.md` ergänzen: Arten-Browser, Artdateien, Motiv-Rahmen/`Bildausschnitt()`, Steckbrief-Karten, `buchfotos.py`.

---

## Worauf bei der Prüfung besonders achten

1. **Bild ↔ Art:** ein falsches Foto am Steckbrief ist der schlimmste Fehler.
2. **Ausschnitte:** kein abgeschnittener Kopf, Schwanz, Schnabel, keine halbe Blüte – in keiner Ansicht.
3. **Zahlen exakt**, Sinn unverändert, keine erfundenen Felder; Stichprobe 30 Steckbriefe gegen das Buch.
4. **Kinderfelder kindgerecht**, Fachwissen nur in Sachinfo und „Mehr“.
5. **Keine überfüllten Seiten:** Arten nur im Browser, Sachinfo in Unterpunkten, Browser-Rahmen fest.
6. **Karten:** gleiche Schriftgröße pro Seite, keine Lücken, nichts abgeschnitten, Export identisch zur Vorschau.


## Stand Dezember 2026
Alles umgesetzt bis auf: Motiv-Rahmen/`Bildausschnitt()` (nicht nötig – Fotos werden überall ganz eingepasst, nie beschnitten), „Vom Laich zum Frosch“ (s. o.). Lebensräume genauer: T/S/B/F/M (siehe GRETLER_OFFEN.md).
