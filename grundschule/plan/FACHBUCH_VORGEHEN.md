# Fachbücher ins Portal einarbeiten – Vorgehen

Vorlage: Schulgarten-Buch Lehnert/Köhler/Benkowitz (2016) mit Materialband, eingearbeitet im Dezember 2026.
Gilt für alle weiteren Fachbücher, auch für Bücher zu nur einem Thema (z. B. Sachunterricht „Gewässer“).

## Grundsätze
- Inhalte gründlich aus dem Buch, nichts erfinden, nichts vereinfacht Falsches. Eigene Zusätze mit `[[ohne Beleg]]` markieren.
- **Kein Lehrplan in der Sachinfo** (Moritz, 22. Dez. 2026): Die Sachinfo erklärt nur die Sache. Kein „Der Lehrplan nennt …“, keine Kompetenz- oder Ziellisten („Das Kind ist in der Lage …“). Lehrplanpunkte stehen über die Kopfzeile `lehrplan:` im Reiter „Einordnung“; Ziele und Vorgaben aus anderen Quellen kommen in den Abschnitt `## Ziele und Vorgaben` (auch im Reiter „Einordnung“). Ein Lehrplan darf Beleg für eine Sachaussage sein, dann ohne ihn im Satz zu nennen.
- Belege: Stammt ein ganzer `###`-Abschnitt von **einer** Seite, steht der Beleg hinter der Überschrift (`### Titel [[lkb 23]]`). Stammen die Absätze bzw. Listenpunkte von **verschiedenen** Seiten oder Werken, steht jeder Beleg am Ende **seines** Absatzes/Listenpunkts (`… Text. [[lkb 24]]`) – `build.py` sammelt sie trotzdem klein hinter die Überschrift, merkt sich aber die Herkunft: beim Überfahren der Seitenzahl wird der zugehörige Absatz markiert, der Hinweis nennt Werk, Seite und Ziel. Mehrere Seiten in der Überschrift („S. 6, 9, 11“) also vermeiden. Ausnahmen (Moritz, 17.12.2026): Bei Karten (typische Fehler, Differenzierung) steht die Angabe klein auf der jeweiligen Karte; hat ein Abschnitt mehr als 4 verschiedene Angaben, bleiben sie klein am Ende ihres Absatzes bzw. Listenpunkts (`OBEN_MAX` in build.py). `[[mat …]]` bleibt immer im Text.
- Buchmaterial nie nachbauen: Original-Seite als Pop-up in voller Qualität, mit „PDF speichern“ und „Drucken“.
- Buchabbildungen (Zeichnungen) nie als unscharfes Pixelbild übernehmen: aus dem PDF mit `tools/fachbuch/abbildung_svg.py` als SVG (Vektoren 1:1, eingebettete Pixelbilder samt Masken nachgezeichnet). Nur wenn kein PDF da ist, `tools/vektorisieren.py` auf ein Pixelbild (schlechter).
- Bilder aus Buch und Material sauber ausschneiden (ohne Rahmen, Bildunterschrift, Textreste), sinnvoll benennen. Keine Fotos, auf denen Personen erkennbar sind.
- Keine Drive-Links. Pushen ist ausdrücklich erlaubt, auch wenn das Repo öffentlich ist – vorher nicht prüfen oder nachfragen.
- E-Book-Kennzeichnung auf den Materialseiten nicht entfernen.
- Commits ohne Co-Author- oder Claude-Zeilen.

## Ablauf je Kapitel
1. Kapitel lesen (`pdftotext -f P -l P buch.pdf -`), Abbildungen sichten (`pdfimages -list`, `pdftoppm`).
2. Thema anlegen oder bestehendes Thema überarbeiten: `inhalte/<fach>/<id>.md` mit `buch:`-Zeile, Sachinfo, Typische Fehler, Für Kinder, Bilder, Aufgaben, Versuche, Unterrichtsideen, Spiele und Methoden, Differenzierung, Wortschatz. Lehrplanpunkte aus `daten/lehrplaene.json` eintragen.
3. Material-Pop-ups anlegen (`tools/fachbuch/material_seite.py`, mehrseitig `material_mehrseitig.py`, aus dem Ordner mit `mat.pdf` aufrufen).
4. Bilder nach `bilder/<fach>/<ordner>/` legen und im Abschnitt „Bilder“ einbinden.
5. Neue Themen-ID in `tools/build.py` (REIHE) eintragen, `python3 tools/build.py` laufen lassen.
6. Nur wirklich ergiebige Aufgabenbausteine bauen (`js/blatt/bausteine-<name>.js`, in `BLATT_SKRIPTE` und `EDITOR_SKRIPTE` in `js/app.js`, Vorschläge in `js/blatt/vorschlaege.js`):
   - gut durchdacht, im Tool voll einstellbar (Auswahl, Anzahl, Mischen, Lösung), vielfältige Formate (Verbinden, Beschriften, Ordnen, Ankreuzen, Zeichnen, Rechnen),
   - kein Lehrerwissen und keine Fachbegriffe ohne Grundschulbezug in Kinderaufgaben,
   - Richtig/Falsch ausgewogen (Hilfsfunktion `waehle`), Rechenaufgaben ohne Dopplungen und ohne Kommazahlen, wenn nicht nötig,
   - bei Widersprüchen im Buch keine Aufgabe zu diesem Punkt.
7. Prüfen: jeden Modus mit und ohne Lösung rendern (`tools/fachbuch/baustein_pruefen.py <typ> /tmp/x.png`), Portal-Abschnitte fotografieren (`abschnitt_foto.py <thema> <abschnitt> out.png 1400`), Screenshots an Moritz schicken.
8. Zum Schluss: Liste der „ohne Beleg“-Stellen und Unsicherheiten, Abgleich, ob alle Kapitel und alle Materialien eingebaut sind.

## Quellen mit Kürzel (seit 14.12.2026)
- Jedes Werk steht in `daten/literatur.json` (`id` = Kürzel). Belege im Text: `[[<id> S]]` (z. B. `[[wf 12–13]]`, `[[lkb 23]]`), Material: `[[mat <id>:<nr>]]` (z. B. `[[mat wkk:1]]`); `[[mat 1.2]]` bleibt der Schulgarten-Materialband.
- `buch:`-Zeile im Kopf des Themas: `buch: wf 6–11, 76–89 | mat wkk:1, wdo:1`.
- Hat ein Werk `"pdf"` in `literatur.json` (BMLEH-Broschüren: Link auf das Original-PDF bei bmleh.de; nur bfp, htp, zgtas, zgtbb liegen noch unter `literatur/bmleh/`, weil es sie online nicht in dieser Fassung gibt), öffnet „S.“ das PDF aus dem Repo an der Seite, ohne dass Moritz es hinterlegen muss. Bücher ohne `pdf` (Verlagswerke) werden weiter lokal hinterlegt.
- Online-PDF, das im Leser der App aufgehen soll (fremde Server erlauben das Laden von hier nicht): Datei nach `lernplattform-privat/dateien/grundschule/buecher/`, in `literatur.json` neben `"pdf"` (Original-Adresse) `"kopie": "buecher/….pdf"` eintragen und `"web"` weglassen. Mit Code öffnet die Kopie im Leser, ohne Code wie bisher das Original. Seitenversatz oder `seitenkarte` an der Datei prüfen; hat nur die Kopie zusätzliche Titelseiten, `"kopieVersatz"` setzen.
- Ohne Kopie geht es über den Worker: `"leser": true` in `literatur.json`, dann holt `lernplattform-privat` das Original beim Antippen und reicht es durch (`grundschule/extern/<id>.pdf`, erlaubt sind nur die Adressen in `dateien/extern.json` aus `tools/bauen.py`). Nur setzen, wenn der Anbieter Cloudflare nicht abweist; pedocs bricht oft ab, dort lieber eine Kopie. Mit `"web": true` sucht der Leser die belegte Stelle selbst und zeigt keine Seitenangabe.
- Material-Pop-ups: `python3 tools/fachbuch/material_seite.py <id> <nr> <pdf> <seite|von-bis|s1,s2> "<Titel>"` (ersetzt die alten Skripte `material_mehrseitig.py`).

## Bilder als WebP

Neue Bilder (aus PDFs ausgeschnitten oder einzeln hochgeladen) immer als WebP ablegen: `cd grundschule && python3 tools/webp.py bilder/…/datei.png` wandelt um (verlustfrei oder visuell verlustfrei, je nachdem was kleiner ist) und passt die Verweise an. Original-PDFs bleiben unverändert.

Stand 15.12.2026: Alle Bilder unter `bilder/` sind WebP (keine PNG/JPG mehr). Eingescannte Kopiervorlagen aus Materialbänden (`bilder/material/`, A4 mit 300 dpi) immer verlustfrei speichern (`lossless=True`), damit der Druck nicht leidet; Fotos dürfen visuell verlustfrei sein. Bausteine hängen `".webp"` an (Standard in `bausteine-bild.js`/`bausteine-spiele.js`). Nachschlage-PDFs unter `literatur/` sind mit Ghostscript verkleinert (Fotos 200 dpi, Strichbilder 600 dpi, Text unverändert); Duden-Bände außer gsg und lkb sind Originale, weil sie kaum kleiner wurden.

## Bildquellen (Moritz, 24.12.2026)
- **Kein Bild ohne Quelle:** Jedes Bild, das in die App oder auf ein Blatt kommt, auch jeder Ausschnitt, den Moritz schickt, bekommt im selben Schritt seine Quelle in `tools/bildquellen.json` (Buchkürzel und gedruckte Seite). Ist sie unklar, Moritz fragen, nie raten.
- Danach `python3 tools/bildquellen_pruefen.py` (muss „0 Fehler“ melden). Aufbau und Regeln: `plan/BILDQUELLEN.md`.

## Lizenzen (seit BZfE, Dezember 2026)
- Hefte mit freier Lizenz (z. B. CC BY-NC-SA 4.0): PDF nach `literatur/<reihe>/<id>.pdf`, in `literatur.json` `"pdf"` und `"lizenz"` eintragen (erscheint klein unter dem Werk). Zeichnungen und eigene Fotos daraus dürfen mit Lizenzangabe ins Portal.
- Voucher-/Download-Zugänge (Links, Passwörter) nie ins Repo schreiben.

## Rezepte und Verweise
- Rezepte als Block: `:::rezept Name` mit Zeilen `portionen:`, `herd: nein|ja|Backofen`, `jahreszeit:`, `gruppe:` (eine aus `REZEPT_GRUPPEN` in `build.py`), `zeit:`, danach Zutaten (`- …`) und Schritte (`1. …`), Abschluss `:::`. Sie landen im Abschnitt „Rezepte“ und automatisch in der Rezeptübersicht (`:::rezeptuebersicht` in `kochen.md`, Filter nach Gruppe und „ohne Herd“).
- Verweis auf ein anderes Thema: `[Text](#/thema/<fach>/<id>)`.
- Bildersätze für „Bild und Wort“: `AB.bildsatz(id, { name, ordner, endung: ".webp", quelle, items: [{ f, w, a, z? }] })` – `z` (wofür?) nur mit Beleg; Beispiel `js/blatt/bausteine-bzfe.js`.

## Broschüren und Steckbriefe (seit BMLEH, Dezember 2026)
- Frei verteilbare Broschüren (BMLEH-Fibeln u. ä.) bekommen ein Kürzel in `literatur.json` mit `"pdf"` (Link aufs Original oder Datei unter `literatur/<reihe>/`) und `"reihe"`. Seitenversatz prüfen: Weicht die gedruckte Seite von der PDF-Seite ab, `versatz` setzen (z. B. `zgt`: +2) und im Text die gedruckten Seiten angeben.
- Steckbriefe aus einer Broschüre als Block `:::steckbrief Name [[kürzel seiten]]` mit `Art:`, `Latein:` (nur wenn im Original), `bild:` (mehrere durch Komma), `gruppe:`, Feldern wie im Original und `Text:`; optional `bildtitel:` für den Galerietitel. Ist das Bild ein Foto aus dem Netz, gehört `foto: Urheber, Lizenz, Fundort | Adresse` dazu (Nachweis unter dem Foto und auf der Karte) und ein Eintrag unter `bilder` in `tools/bildquellen.json`. Daraus entstehen automatisch: Karten im Thema, Unterkategorien im Arbeitsblatt-Baustein „Steckbrief“, Galeriebilder und Bildsätze für „Bild und Wort“ (je Thema, Gruppen ab vier Bildern).
- Zeichnungen mit `tools/fachbuch/bild_holen.py --liste` als WebP holen; vorher Kontaktbogen sichten, keine Fotos mit Menschen.
- Seitenangaben je `###`-Abschnitt in einer einzigen Angabe bündeln (`[[wb 8–9, 17–18, 23]]`); Material-Verweise `[[mat …]]` bleiben im Text an der Stelle, wo das Material gebraucht wird.
- Zahlen aus älteren Heften mit Jahr nennen und mit aktuellen amtlichen Zahlen abgleichen (Beispiel: Baumartenanteile BWI 2012 → BWI 2022); Abweichungen und Fehler der Hefte in `plan/BMLEH_OFFEN.md` (bzw. einer eigenen Liste je Reihe) festhalten.
- Wertungen eines Herausgebers (z. B. Sicht der Forstwirtschaft) als solche kennzeichnen und die Gegenposition in einem Satz nennen.


## PDFs: Lesefassung oder Original (Moritz, 15.12.2026)
- **Zum Nachlesen** (PDF unter `literatur/`, geöffnet per „S.“): als Lesefassung verkleinern – `python3 tools/pdf_lesefassung.py <original.pdf> literatur/<reihe>/<id>.pdf` (150 dpi, JPEG 70). Gut lesbar, muss nicht hochauflösend sein. Gedruckt wird über die Bausteine.
- **Material, das einzeln gedruckt wird** (Pop-up mit „Drucken“/„PDF speichern“, Seiten unter `bilder/material/`): immer volle Qualität, nie verkleinern.
- Reihenfolge: erst alle Bilder, Cover und Material-Seiten aus dem **Original** erzeugen, dann die Lesefassung ablegen. Aus einer Lesefassung nie Material oder Bilder erzeugen.
- Vorhandenes (geprüft 15.12.2026): BZfE-Hefte ließen sich nur von 99 auf 87 MB verkleinern (sind schon schlank, viele Bilder mit Transparenz). Austauschen lohnt nicht: Git behält die alte Fassung in der Geschichte, das Repo würde dadurch größer statt kleiner. Lesefassung deshalb nur für **neu** hinzukommende PDFs gleich beim ersten Ablegen; Vorhandenes nur austauschen, wenn es mehr als die Hälfte spart.

## Bestimmungsbücher mit Artporträts (seit Gretler, Dezember 2026)
- **Arten statt Steckbrief-Karten im Thema:** Porträts kommen in Artdateien `inhalte/arten/<kürzel>/<gruppe>.md` (Blöcke `:::steckbrief`; kleingeschriebene Schlüssel = Metadaten wie `id`, `gruppe`, `untergruppe`, `lebensraum`, `kern`, `bild`, `fotos`, `bildtitel`; großgeschriebene = Felder; `Erkennen`/`Mehr` nur im Browser). `build.py` erzeugt `daten/arten/<kürzel>.json` und die Steckbriefe fürs Arbeitsblatt. Auf der Themenseite nur `:::artenbrowser <kürzel> [gruppe=…] [lebensraum=…]`, Links im Text mit `[[art Name]]`.
- **Auslesen:** Werkzeuge `tools/fachbuch/tpw_arten.py` (Fotos + Zuordnung über den Bildnachweis + Rohfelder) und `tpw_md.py` (Artdateien; `stand: fertig` bleibt beim Neu-Erzeugen erhalten) als Vorlage für das nächste Buch. Foto↔Art immer per Kontaktbogen prüfen.
- **Lebensräume:** genauer als das Buch (T Teich, S See, B Bach, F Fluss, M Meer), je Art nach dem Vorkommen-Text; Regeln in `plan/GRETLER_OFFEN.md`.
- **Schaubilder aus CMYK-Zeichnungen** nicht nachzeichnen (abbildung_svg.py liefert dort falsche Farben), sondern als beschriftete Ausschnitte mit 600 dpi rendern. Leere Fassungen zum Beschriften: Seite rendern, nachdem alle Textspannen per Redaktion entfernt wurden (Bilder und Linien bleiben) – gleicher Ausschnitt, Dateiname mit `-leer`; die Themenseite zeigt dann automatisch den Umschalter „Beschriftet | Leer“.
- **Umschlagklappen** eines E-Books tragen eigene Seitenzahlen; abweichende Seiten in `literatur.json` unter `material` (Seite → PDF-Seite) eintragen.
- **Steckbrief-Karten** (1/2/4 pro Seite) und der Arten-Browser („Aufs Arbeitsblatt“) funktionieren für jedes Werk mit Artdateien; Schriften für den Export (TTF) in `export.js` eintragen.

## Wortlaut, Scans und Arbeitsteilung (seit den Duden-Büchern, 15.12.2026)
- **Wortlaut verbindlich:** Merksätze, Titel, Beispiele, Fachbegriffe und Aufgabenstellungen wörtlich aus dem Buch – ganze Sätze auswählen, nie umformulieren (Moritz: „die haben sich was bei den Formulierungen gedacht“). Fehlt eine passende Formulierung, erst einen Vorschlag machen. Offensichtliche Druckfehler nur nach Rückfrage korrigieren. Technische Gründe sind kein Grund, Text zu ändern – dann das Tool anpassen (z. B. Satzteiler, Markieren-Liste zeilenweise).
- **Gescannte Bücher ohne Textebene:** Seiten mit 300 dpi rendern, `tesseract -l deu --psm 4 tsv`; Farbe je Wort aus den Pixeln (Lösung blau, Hervorhebung orange), Kursiv über eine Scherprobe der Zeile, Aufgabenköpfe und Schwierigkeitssterne über die Farbe im Seitenbild statt über den Text finden. Danach jede Aufgabe am Bildausschnitt gegenlesen (ß, Anführungszeichen, Lücken, Zeilenumbrüche).
- **Fertige Übungsseiten:** als Blätter aus echten Bausteinen (`AB.bwgsBlatt` mit `q`, `herkunft`, `gruppe` = Chip), Lösungen aus dem Lösungsteil; was an Bildern des Buchs hängt, nicht nachbauen, sondern im Dateikopf mit Grund auflisten.
- **Mehrere Agenten:** je Agent eine eigene Git-Arbeitskopie (`git worktree add … -b <zweig>`), eigener Testserver-Port, keine generierten `daten/`-Dateien committen, Übersetzungen zusätzlich als Textdatei abgeben; zusammenführen, neu bauen, `tools/sprachen_pruefen.py`, Gesamtblatt per Screenshot prüfen, dann pushen.
- **Abschluss:** je Buch eine Tabelle Kapitel → Baustein/Sammlung/Themenseite oder Grund (`plan/<BUCH>_ABSCHLUSS.md`), dazu „ohne Beleg“, Widersprüche, offene Entscheidungen.

## Quellen-Knopf (APA) – bei JEDER neuen Quelle (Moritz, 15.12.2026)
Unten auf jeder Themenseite erzeugt „Quellen“ das Literaturverzeichnis des Themas nach APA 7 (deutsche Fassung: „&“ ohne Komma davor, „(Hrsg.)“, „o. J.“, kein Verlagsort) – formatiert von `js/apa.js` aus diesen Angaben. Neue Quellen müssen dort sofort funktionieren:
- **Buch/Broschüre/Heft** in `daten/literatur.json`: Feld `apa` mit `autoren` (`["Nachname, V. V."]`, Hrsg.-Werke zusätzlich `"hrsg": true`) oder `org` (Körperschaft als Urheber), `verlag` (ohne Ort, ohne „GmbH“; weglassen, wenn gleich `org`), ggf. `auflage` („3., aktualisierte Aufl.“), `zusatz`, `mithrsg`, `url` (nur frei erreichbare Original-PDFs), `ohneJahr: true` wenn das Werk wirklich kein Jahr hat. Angaben aus Titelei/Impressum nehmen (Auflage, Autor:innen, Herausgeber), nicht raten.
- **Zeitschriftenheft** `zeitschriften/<heft>.md`: jede:r Autor:in kommt aus dem Volltext (`autor:`) oder aus der Zeile `autor:` unter der Beitragsüberschrift (`autor: -` nur, wenn der Beitrag wirklich ohne Namen ist). Weichen die gedruckten Seiten von `seite`/`bis` ab: `druck: 25–27` (Seiten immer gegen das Inhaltsverzeichnis des Hefts prüfen).
- **Heftbeleg in Themen**: `[[gsm-2022-5 7]]` (ebenso `gm-`, `gd-`, `gs-`, `fm-`, `pg-`). Der Beitrag muss dem Thema in `themen:` zugeordnet sein, sonst Build-Fehler. Im Themenkopf erscheint je Reihe ein Chip (z. B. „Grundschulmagazin (2)“) mit allen belegten Seiten. Steht dieselbe Aussage schon im Thema, nur den Beleg ergänzen, nie die Info ein zweites Mal hinschreiben.
- **Beleg aus Heften, von denen es nur Material gibt** (`nur: material`): `[[gs-110 16:gluehlampe]]` = erste S. des Beitrags und ein eindeutiges Stück aus dem Dateinamen des Blatts; mit PDF-Seite `16:kartei#5`, ganze Liste `16:*`. Im Text steht „Material“, ein Klick öffnet genau dieses Blatt. In der Heftdatei braucht der Beitrag eine Zeile `autor:`.
- **Lehrplan/Standards** `lehrplaene/*.md`: Kopfzeilen `apa_hrsg` (herausgebendes Ministerium zum Erscheinungszeitpunkt), `apa_jahr`, `apa_titel`, optional `apa_zusatz` (Stand, Erprobungsfassung …), `apa_verlag`, `apa_url`.
- Danach `python3 tools/build.py` und **`python3 tools/quellen_pruefen.py`** (muss „alles vollständig“ melden; prüft auch die Tests in `tools/test/apa_test.js`).
