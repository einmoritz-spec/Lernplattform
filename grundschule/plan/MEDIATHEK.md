# Mediathek

Wunsch von Moritz (25.12.2026): unten auf der Themenseite nicht mehrere Datenbanken untereinander, sondern alles zusammen, auch Klexikon, vorhandene Bilder und Wortschatz. Bilder direkt aufs Arbeitsblatt und an die Tafel, Quelle immer dabei.

Deshalb gibt es je Themenseite **einen** Abschnitt „Mediathek“ (`js/mediathek.js`, `css/mediathek.css`). Neue Sammlungen bekommen dort einen Knopf, nie einen eigenen Abschnitt.

- **Ein Suchfeld** sucht in allem. Ist eine Sammlung gewählt, sucht es nur darin.
- **„Alles“** zeigt Karten aus allen Sammlungen abwechselnd. Dieselbe Sache liegt auf einer Karte (Reh: Foto, Stimme, Klexikon, Bild). Zusammengeführt wird über den Namen (Einzahl und Mehrzahl zählen gleich) und über `kx`, den Klexikon-Artikel zum Tier.
- `REIHE` ist die übliche Reihenfolge der Knöpfe, `VORN` nennt Themen, bei denen etwas anderes vorn steht. `RANG` legt fest, wessen Foto und Name eine gemeinsame Karte bekommt.
- Hat ein Thema nur eine Sammlung, steht sie ohne Knöpfe unter ihrem eigenen Namen.
- Geladen wird erst, was zu sehen ist. Beim Wechsel hört ein laufender Ton auf. Der gewählte Knopf bleibt je Thema gemerkt, bis der Tab geschlossen wird.
- Alte Links wie `?abschnitt=klexikon` öffnen die passende Sammlung.
- **Eine Ansicht je Tier, Pflanze und Pilz** (Wunsch von Moritz, 02.01.2027: „nicht 8 verschiedene Browser“): Karte, Sammlung, Klexikon-Artikel, Steckbrief und Suche öffnen dieselbe Ansicht. Links Bilder („Buch“, „Fotos“, „Spuren“), rechts Abspielknöpfe beim Namen und die Seiten Steckbrief, Stimmen, Klexikon, Entwicklung, Im Unterricht. `js/artenverbund.js` sammelt (lateinischer Name zuerst, `Artenbrowser.finde` passt auf gleichnamige Arten auf), `js/steckbriefschau.js` zeigt. Themen, Stunden und Blätter zu einer Art: `daten/arten/themen.json`, schreibt `tools/arten_themen.py` beim Bauen.
  Dazu kommen die Bilder der Themen, deren Titel die Art nennt (bei „Mehr Bilder“ oder „Spuren“, Liste `p` in `daten/arten/themen.json`, Regeln in `tools/arten_themen.py`), und auf verbundenen Geräten die eigenen Fotos der Art als Satz „Meine“.
- Die ältere Großansicht in `js/artenstimmen.js` bleibt für das Fenster zum Aussuchen (Tafeltool, Arbeitsblatt) und für feste Sammlungen (Wolken, Verkehrszeichen, Instrumente, Früher und heute).

## Neue Sammlung mit Fotos oder Tönen

1. Datei `daten/arten/<id>.json` im Format aus dem Kopf von `js/artenstimmen.js`. Ohne Töne: `toene: []`. `was` am Foto sagt, was es zeigt („Trittsiegel“, „Raupe“). Jedes Foto braucht Urheber, Lizenz und Original. Zeigen die Fotos einer Art Verschiedenes, bekommt jedes sein eigenes `g` (Gruppen): In der Gruppe „Federn“ steht dann die Feder vorn, nicht der Abdruck. „was“ steht auf der Kachel und wird von der Suche gefunden. `kx` ist der genaue Titel des Klexikon-Artikels, falls es einen gibt; danach `python3 tools/klexikon.py`.
2. Eintrag in `SAMMLUNG` (`js/artenstimmen.js`):

   ```js
   spuren: { reiter: "Spuren", teil: "Spur", zeichen: ZEICHEN.spur, ton: false, paar: ["tiere", "voegel"], hin: "Spuren ansehen", knopf: "Tierspuren", kurz: "Tierspuren", ic: "foto", live: false, tier: "Tier", tiere: "Tiere", themen: {
     "sachunterricht/wald": "",   // Wert = Gruppe, die zuerst offen ist, leer = alle
   } },
   ```
   Sollen neben der offenen Gruppe weitere vorn stehen: `"insekten,entwicklung"`. `hinweis` ist ein Satz, der in der ganzen Sammlung stehen bleibt.
3. Zeichen in `ZEICHEN` (24 × 24, nur Linien).
4. `id` in `REIHE` und `RANG` einordnen. `filme`, `wolken`, `verkehrszeichen`, `frueher` stehen schon drin. Soll sie bei einem Thema vorn stehen: `VORN`.

Knopf, Karten, Suche, Großansicht, Bildbrowser im Arbeitsblatt und Auswahl im Tafeltool entstehen daraus von selbst.

**Bilder fest im Repo** (Wolken, Verkehrszeichen): am Foto `n` (Pfad unter `bilder/`) statt `id`. Dazu gibt es am Eintrag `x` (kurzer Text in der Großansicht) und `wort` (weitere Suchwörter), in `SAMMLUNG` `fuss` (eigene Fußzeile mit Quelle), `teil` (Aufschrift auf der Karte) und `zeichnung: true` (Bild ganz zeigen statt beschneiden). `tools/bildsammlungen.py` erzeugt beide Sammlungen aus Tabellen: Zeile ergänzen, laufen lassen, danach die im Kopf genannten Werkzeuge. Bei Verkehrszeichen auf die Jahreszahl im Dateinamen achten, bei Commons liegen auch alte Fassungen.

**Paare:** Steht dieselbe Art (`latein`, genau gleich geschrieben) in einer Sammlung aus `paar`, zeigt die Großansicht dorthin einen Knopf. `hin` ist seine Aufschrift. Tiere und Vögel nennen `spuren` schon.

**Entwicklungsreihen:** `folge` an einer Tierart (`[[4,"Eier"],[6,"Raupe"],[8,"Puppe"],[0,"Falter"]]`, Zahl = Nummer des Fotos) zeigt in der Großansicht die Stadien nebeneinander. Als Ganzes kommen sie aufs Arbeitsblatt (Bilder ordnen und beschriften) und an die Tafel (mit den Pfeilen blättern). Gibt es zu einem Stadium kein gutes freies Foto, steht `null` statt der Zahl, dann wird die Lücke benannt. Eine Reihe braucht mindestens drei Fotos und die Gruppe `entwicklung`.

**Pilze:** `gift` steht als Warnung auf Kachel, Karte und Großansicht, nur wenn es belegt ist: Giftpilzliste der Deutschen Gesellschaft für Mykologie (dgfm-ev.de) und Bundesinstitut für Risikobewertung (bfr.bund.de). Nie eintragen, dass ein Pilz essbar ist.

## Sammlung mit eigener Oberfläche (zum Beispiel Filme)

`Mediathek.anmelden({ … })` am Ende der eigenen Datei, Felder im Kopf von `js/mediathek.js`. Dabei beachten:

- Das Skript steht in `index.html` nach `js/mediathek.js`.
- `einbau` und `zeige` bekommen mehr Werte übergeben, als manche Funktion erwartet. Eigene Zusatzwerte deshalb ausdrücklich weiterreichen: `einbau: (el, thema) => einbau(el, thema)`.
- Eine eigene Suche (`.pfo-suche` in `.pfo-kopf`) wird ausgeblendet und vom gemeinsamen Suchfeld bedient. Solange die Liste lädt, ist `.pfo-inhalt` leer oder enthält `.lade`. Ohne eigene Suche zeigt die Mediathek die Treffer aus `karten(thema, q, t)`.
- `karten` liefert ohne `q` die Auswahl zum Thema und mit `q` die Treffer. Fehler dürfen fliegen, dann fehlt nur diese Sammlung.
- `film: "1:23"` an einer Karte zeigt Abspielzeichen und Länge (`js/filme.js`).
- `fremd` ist das Bild für `js/fremdbild.js` (`FREMDBILDER.md`), sonst fehlt der Knopf fürs Arbeitsblatt.

## Beim Bildeinfügen

Wunsch von Moritz (25.12.2026): beim Einfügen eines Fotos nicht nur die Bilder der Plattform, sondern alle Datenbanken zusammen durchsuchen. Das macht `js/bilddatenbanken.js` für den Bildbrowser (`js/bildbrowser.js`), im Arbeitsblatt und im Tafeltool.

- Ordner „Datenbanken“ mit einem Unterordner je Sammlung und deren Gruppen. Zu jeder Art stehen alle Fotos da, nicht nur das erste.
- Die Suche zeigt zwei Reihen aus den Datenbanken und darunter die Bilder der Plattform. „Alles“, „Plattform“ und „Datenbanken“ grenzen ein. Klexikon und Botanikus antworten aus dem Netz und kommen kurz danach dazu; wer schon scrollt, dem verrutscht nichts.
- Sammlungen aus `SAMMLUNG` (`js/artenstimmen.js`) sind von selbst dabei. Eine Sammlung mit eigener Oberfläche gibt bei `Mediathek.anmelden` zusätzlich `fotos` an, freiwillig `live` und `mehr` (Felder im Kopf von `js/bilddatenbanken.js`).
- Test: `tools/test/bilddatenbanken_test.js`.

## Meine Fotos

Wunsch von Moritz (25.12.2026): die eigene Foto-Website („natur“) mit Passwort verknüpfen und alle Fotos von dort per Suche und Filter einfügen. App: `js/meinefotos.js`, Worker: `meinefotos.js` im privaten Repo, an der Foto-Website selbst ist nichts geändert.

- Verbunden wird einmal je Gerät, nur auf freigeschalteten Geräten und nur mit dem Besitzer-Passwort (der Gästecode reicht nicht). Das Passwort wird nirgends gespeichert. Auf dem Gerät liegen zwei Zufallswerte (`lernplattform:meinefotos`), die nur lesen können; sie gehen nicht in Sicherung oder Sync.
- `eigen: true` bei `Mediathek.anmelden` macht daraus einen eigenen Ordner neben den „Datenbanken“ statt eines Unterordners, `sieb` nennt die Filter, je Bild stehen die Werte in `f`.
- Auf dem Blatt gilt ein Foto als „Selbst gemacht“ (`{ a: "eigen" }`), es steht also keine Quelle darunter. Adressen mit Zugang (`?b=…`) dürfen nie in ein Blatt oder in `gsp.…`, dafür gibt es `src`.
- Ausgeblendete Fotos, Papierkorb, Originaldateien, Aufnahmeort (GPS) und Geschichten gibt der Worker nicht heraus.
- Kommen auf der Foto-Website Bereiche oder Lebensräume dazu, `BEREICH` und `RAUM` im Worker und `BEREICHE` in der App ergänzen.
- Test: `tools/test/meinefotos_test.js`.

## Tierspuren

`daten/arten/spuren.json`: 54 Tiere mit 241 Fotos von Abdrücken, Fraßspuren, Nestern und Bauen, Federn, Kot und Gewöllen. Quelle iNaturalist, gefunden über GBIF (`dynamicProperties`, Feld `evidenceOfPresence`), nur CC BY und CC0. Jedes Foto wurde angesehen; aussortiert sind unklare Bilder und solche, bei denen die Finder selbst zweifelten.

## Bäume, Obst und Gemüse

Stehen unter „Pflanzen“ und sind fest ausgesucht: `daten/arten/pflanzen.json`, Format im Kopf von `js/pflanzenfotos.js`. Jede Pflanze hat Fotos nach Teilen (Blatt, Blüte, Frucht, Rinde, ganze Pflanze).

- Einem Thema zuordnen: in `THEMEN` (`js/pflanzenfotos.js`) `FEST.baum`, `FEST.strauch`, `FEST.obst` oder `FEST.gemuese` eintragen. `#baum/rinde` öffnet gleich die Rinde.
- Von Botanikus stehen nur Pfade in der Datei, nie die Fotos selbst. Sie erscheinen nur auf freigeschalteten Geräten.
- Pl@ntNet erlaubt das Auslesen im Browser nicht. Aufs Blatt und an die Tafel gehen diese Fotos über `plantnet.js` im privaten Repo.
- Die genaue Fassung der Lizenz nennt Pl@ntNet bei GBIF nicht, deshalb steht dort nur „CC BY-SA“.

## Früher und heute

`tools/frueher.py` schreibt `daten/arten/frueher.json`: 47 Themen mit 120 Fotos, die alten aus dem Bundesarchiv, die neuen von Wikimedia Commons. Neues Thema: Zeile in `THEMEN`, Fotos in `FOTOS`, dann das Werkzeug laufen lassen.

- Jedes Foto vorher ansehen. Nicht aufnehmen: Propaganda, Uniformen und Zeichen der NS-Zeit, Kriegsbilder, gut erkennbare Kindergesichter auf Fotos von heute.
- Das Jahr kommt aus der Beschreibung des Archivs. Der Text nennt nur, was auf den Fotos zu sehen ist oder in der Beschreibung steht, und nur Jahre, zu denen es ein Foto gibt.
- Nachweis alter Fotos: „Bundesarchiv, Signatur / Name“, ohne Namen „o. Ang.“.
- Ab zwei Fotos entsteht von selbst eine Zeitreihe (`folge`, `SAMMLUNG.frueher.reihe`): aufs Arbeitsblatt zum Ordnen mit den Jahreszahlen als Wortspeicher, an die Tafel zum Blättern.

`tools/instrumente.py` schreibt `daten/arten/instrumente.json` (Musik-Themen): Instrumente mit Foto (Metropolitan Museum, Wikimedia Commons) und Hörbeispiel. Die Aufnahmen setzt `tools/instrumentklaenge.py` aus freien Einzeltönen zusammen (`klang/instrumente/`, Quellen stehen oben im Skript). Ein Instrument ohne Foto wird ausgelassen.

## Tests

`tools/test/mediathek_test.js` (prüft auch jede Themenseite), dazu `artenverbund_test.js` (eine Ansicht, mit Code), `bildsammlungen_test.js` (Wolken, Verkehrszeichen), `artenstimmen_test.js`, `instrumente_test.js`, `tierfotos_test.js`, `spuren_test.js`, `pilze_entwicklung_test.js`, `pflanzenfotos_test.js`, `klexikon_test.js`, `weltraum_test.js`, `frueher_test.js`.
- 3D-Modelle hängen genauso darin, siehe `MODELLE.md` (`js/modelle.js`).
