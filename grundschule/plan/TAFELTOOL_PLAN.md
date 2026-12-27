# Plan: Tafeltool als ein Ort für alles, was an die Tafel kommt (Dez. 2026)

Stand 16. Dez. 2026 (abends): gebaut sind Arbeitsblatt (`js/klasse/blatt.js`: Aufgabe, ganze Seite mit Heranzoomen, Lösungen per Tipp und →/←,
mehrfach in der Anordnung, „An die Tafel“ im Editor), Thema (`js/klasse/thema.js`: Folien aus `tafel.js`, „Ins Tafeltool legen“ in der Tafelansicht),
Aktivierung (`js/klasse/aktiv.js`, Klassenleben), Stift (`js/klasse/stift.js`, Striche je Klasse gespeichert), Tafelbilder (im Anordnungs-Menü)
Bild (`js/klasse/bild.js`; jedes Bild der App per Knopf „An die Tafel“ beim Überfahren bzw. langem Drücken, `js/tafelbild.js`;
Zuletzt-Liste, Bildbrowser, eigene Bilder in IndexedDB) und das Prüfskript `tools/test/tafelkarten.py`. Die alten Vollbilder sind abgelöst: „An die Tafel“ (Themenseite, Taste t) und „Tafel“
(Klassenleben) öffnen das Tafeltool, Esc führt zurück. `tafel.js` liefert nur noch die Folien, `kl-tafel.js` zeichnet nur noch im Tafeltool.

Ursprünglicher Auftrag: Auftrag von Moritz:
- Klassenleben (Aktivierungen, Bewegungspausen, Spiele, Rituale) soll **im Tafeltool aufgehen** – nicht zwei Tools.
  Umbau erst, wenn die laufende Arbeit am Klassenleben fertig ist.
- Ganze oder Teile fertiger **Arbeitsblätter** sollen an die Tafel können, mit **einzeln zuschaltbaren Lösungen**
  (pro Feld oder pro Aufgabe); ebenso einzelne Aufgaben, Erklärungen, Merkkästen.
- Es soll so gebaut sein, dass das „immer gut geht“ – auch für alles, was später dazukommt.
- Jeder neue Inhalt muss im halben Feld, im Viererraster und mit der kleinen Uhr funktionieren.

Heute gibt es drei getrennte Tafelansichten: Klassenwerkzeuge (`js/klasse/`, mit Anordnung),
Klassenleben-Tafel (`js/kl-tafel.js`, eigenes Vollbild) und Themen-Folien (`js/tafel.js`, eigenes Vollbild).
Ziel: eine.

---

## 1. Grundidee: die Tafelkarte

Alles, was in einem Feld der Tafel stehen kann, ist eine **Tafelkarte** und hält denselben Vertrag ein.
Die Anordnung (`js/klasse/raster.js`) kennt nur diesen Vertrag, nicht die einzelnen Inhalte.
Dadurch läuft jede neue Karte automatisch in allen Anordnungen, mit kleiner Uhr, Klassenwahl und Teilen.

Vertrag einer Karte (Erweiterung von `KL.werkzeug`):

| Teil | Bedeutung |
|---|---|
| `zeige(feld, ctx)` / `weg()` | zeichnet nur in das übergebene Feld, räumt sauber auf; nichts mit `position:fixed`, nichts an `body` |
| Größen | ausschließlich Container-Einheiten (`cqw`, `cqh`, `cqmin`) bzw. `--kw-h`; nie `vw`/`vh` |
| Bedienleiste | als `.kw-dock`; erscheint nur am angefassten Feld, blendet sich aus |
| `tasten` | Liste der Kürzel; Tasten wirken nur, wenn `KL.tastenFuer(id)` |
| Zustand | je Klasse über `KL.einst(...)`; nichts in eigenen Speichertöpfen |
| `quelle` | woher die Karte stammt (Werkzeug, Klassenleben-Eintrag, Blatt, Thema) – für „Groß zeigen“, Teilen, Wiederfinden |
| `mini` (optional) | sehr kleine Darstellung für schmale Felder (z. B. nur Symbol und Kernaussage) |

Karten mit Inhalt (Eintrag, Aufgabe, Merkkasten) sind **Exemplare**: Art + Verweis, z. B.
`{art:"leben", id:"klatsch-yoga"}`, `{art:"blatt", blatt:"…", baustein:"…", aufgabe:3}`, `{art:"thema", fach:"mathe", id:"…", teil:"merke:2"}`.
Ein Feld speichert genau so einen Verweis; die Anordnung je Klasse ist dann eine Liste von Verweisen.

## 2. Vier Quellen, ein Auswahlfenster

Der Feldkopf („Werkzeug ▾“) öffnet künftig ein Auswahlfenster mit Suche und vier zugeklappten Bereichen:

1. **Werkzeuge** – Timer, Lautstärke, Arbeitsform, Tagesplan, Namen ziehen, Gruppen (wie heute).
2. **Klassenleben** – Aktivierungen, Bewegungspausen, Spiele, Rituale; nach den vorhandenen Kategorien, mit Filter
   (Dauer, Wirkung, ohne Material) und „Zufall“. Zuletzt genutzte oben.
3. **Arbeitsblätter** – gespeicherte Blätter; darin Seite → Baustein → einzelne Aufgabe wählbar.
4. **Themen** – Merksätze, Erklärungen, Bilder, Wortschatz, Versuche eines Themas.

Dazu überall im Portal ein Knopf **„An die Tafel“** (Thema, Klassenleben-Karte, Arbeitsblatt-Editor am Baustein):
öffnet das Tafeltool mit dieser Karte – allein oder ins nächste freie Feld der aktuellen Anordnung.

## 3. Klassenleben geht im Tafeltool auf

- `kl-tafel.js` wird zur Tafelkarte: gleiche Inhalte (Regeln, Zufallsrufer, Bildkarten, Stufen, Zähler …),
  aber im Feld statt im eigenen Vollbild; Größen auf Container-Einheiten; eigener Tastenlauscher entfällt.
- Die Seiten unter „Unterricht gestalten › Klassenleben“ bleiben als **Katalog zum Nachlesen und Planen**
  (Ablauf, Hinweise für die Lehrkraft, Quelle). Der Knopf „Tafel“ dort führt ins Tafeltool. Es gibt danach nur noch eine Tafelansicht.
- Regel für die Zukunft: Jeder neue Klassenleben-Eintrag mit Tafelteil ist automatisch eine Tafelkarte.
  Neue Aktivierungen, Spiele, Rituale werden gleich so angelegt und vor dem Push im Feld geprüft (Abschnitt 6).
- Reihenfolge: erst wenn die laufende Arbeit am Klassenleben fertig ist (gleiche Dateien).

## 4. Arbeitsblätter, Aufgaben und Lösungen an der Tafel

Die Bausteine zeichnen sich schon als SVG und kennen die Lösung (`o.loes`). Das wird genutzt, nichts nachgebaut:

- **Drei Größen einer Blatt-Karte:** ganze Seite · ein Baustein · eine einzelne Aufgabe eines Bausteins.
  Ein Baustein im Feld wird für die Tafel neu umbrochen (Breite des Feldes, größere Schrift) statt als verkleinerte Seite gezeigt –
  dieselbe Fähigkeit wie „Schmalziehen“ im Editor. Eine ganze Seite wird als Seite gezeigt (mit Vergrößern einzelner Aufgaben).
- **Lösungen einzeln:** Jede Aufgabe eines Bausteins hat eine Fläche. Antippen der Aufgabe (oder ihres Lösungsfeldes) blendet nur
  deren Lösung ein, erneutes Antippen aus. In der Leiste des Feldes: „Alle Lösungen“ (dieses Feld) und Zurücksetzen.
  Welche Lösungen offen sind, wird nicht dauerhaft gespeichert (jede Stunde beginnt verdeckt).
- **Wenn ein Baustein keine Einzelflächen liefert**, wird seine Lösung als Ganzes ein-/ausgeblendet – die Karte funktioniert trotzdem.
  So geht es „immer“, auch bei Bausteinen, die noch nicht nachgerüstet sind.
- **Groß zeigen:** Doppeltipp auf eine Aufgabe zeigt sie allein im Feld, zurück mit einem Tipp.
- **Merkkästen, Erklärungen, Regeln** aus Blättern sind normale Bausteine und brauchen nichts Eigenes.
- Aus dem Editor: Rechtsklick auf Baustein/Aufgabe → „An die Tafel“.
- Blätter liegen wie bisher nur auf dem Gerät; beim Teilen einer Einrichtung gehen Blatt-Karten nur mit, wenn das Blatt mitgeschickt wird (eigene Wahl im Teilen-Fenster).

## 5. Themen-Karten

Die Folien aus `js/tafel.js` (Kindertext, Bilder, Merksätze, Versuche, Wortschatz) werden Tafelkarten:
einzeln wählbar oder als blätterbare Folge in einem Feld. `tafel.js` als eigenes Vollbild entfällt danach.

## 6. Damit es immer gut geht: Prüfung für jede Karte

Ein Prüfskript `tools/test/tafelkarten.py` (Playwright) öffnet **jede** Tafelkarte in **jeder** Anordnung
bei 1366×768, 1920×1080, Tablet hochkant und Handy und meldet:
- Inhalt läuft über das Feld hinaus oder wird abgeschnitten,
- Leiste bricht mehr als zweizeilig um oder verdeckt im Ruhezustand Inhalt,
- Karte nutzt `vw`/`vh` oder `position:fixed`,
- Fehler in der Konsole.

Dazu Übersichtsbögen als Bilder (wie bei der Durchsicht am 16. Dez. 2026). Vor jedem Push mit neuen Karten laufen lassen.
Die vorhandenen sechs Werkzeuge erfüllen den Vertrag schon.

## 7. Tafelbilder speichern (später)

Eine Anordnung samt Karten als benanntes **Tafelbild** je Klasse sichern („Mathe Montag“, „Morgenkreis“) und mit einem Tipp wechseln.
Beim Teilen „Mit Einrichtung“ gehen die Tafelbilder mit.

## Etappen

1. **Vertrag und Prüfskript** – Kartenvertrag in `kern.js`/`raster.js` festschreiben, Auswahlfenster mit Bereichen und Suche, Prüfskript.
2. **Klassenleben-Karten** – `kl-tafel.js` umbauen, Katalog-Knopf umleiten, altes Vollbild entfernen. (Erst nach Abschluss der laufenden Klassenleben-Arbeit.)
3. **Blatt-Karten** – Baustein und einzelne Aufgabe im Feld, Lösungen je Aufgabe, „An die Tafel“ im Editor.
4. **Ganze Seiten und Themen-Karten** – Seite mit Vergrößern, Folien aus `tafel.js`.
5. **Tafelbilder** – speichern, wechseln, teilen.

## Entscheidungen von Moritz (16. Dez. 2026)

- **Lösung aufdecken per Tipp auf die Aufgabe** (keine Knöpfe je Aufgabe).
- **Klassenleben-Seiten bleiben als Nachlese-Seiten.** Grundsatz für immer: Solche Inhalte (Aktivierungen, Spiele, Rituale,
  Erklärungen, Merksätze …) stehen **nie nur im Tafeltool** – jede Tafelkarte hat ihre Seite im Portal zum Nachlesen und Planen;
  das Tafeltool ist nur die Ansicht für die Klasse.
- **Stift gewünscht** („Premium“): auf Tablet oder Laptop, auch beim Spiegeln auf die Tafel – umkreisen, annotieren.

## 8. Stift

- Über jedem Feld (und über der ganzen Tafel) liegt eine durchsichtige Zeichenebene. Stift an/aus mit einem Knopf oben rechts und Taste `s`;
  solange der Stift aus ist, bleibt alles wie bisher bedienbar.
- Werkzeuge: Stift, Textmarker (halbtransparent), Radierer (ganze Striche), Rückgängig, Alles löschen; drei bis vier Farben und zwei Stärken.
  Kleine Leiste am Rand, blendet sich wie die anderen Leisten aus.
- Eingabe über Pointer-Events: Tablet-Stift, Finger und Maus; mit Stift zeichnet nur der Stift, der Finger bedient weiter (Handballen stört nicht).
  Striche werden geglättet und als Vektoren gehalten, damit sie beim Spiegeln und bei anderer Feldgröße scharf bleiben.
- Striche gehören zum Feld und zur Karte darin: Sie wandern mit, wenn das Feld seine Größe ändert, und verschwinden, wenn die Karte gewechselt wird.
  Geändert auf Wunsch: Striche bleiben je Klasse auf dem Gerät gespeichert (gsp.tafelstift); auf Blatt und Folie hängen sie am Inhalt.
- Reihenfolge: nach den Blatt-Karten (Etappe 3), weil das Annotieren von Aufgaben der Hauptnutzen ist.

## Etappen (aktualisiert)

1. Vertrag, Auswahlfenster, Prüfskript
2. Klassenleben-Karten (nach Abschluss der laufenden Klassenleben-Arbeit)
3. Blatt-Karten mit Lösungen per Tipp
4. Stift
5. Ganze Seiten und Themen-Karten
6. Tafelbilder speichern

## 9. Leere Tafel und Stundenplan (23. Dez. 2026)

**Leere Tafel** (`js/klasse/brett.js`, Werkzeug „Tafel“): Leer, Lineatur 1–4 oder Karo (Zeichnung aus `js/blatt/kern.js`), mehrere Seiten.
- Festes Seitenformat 150 × 80, als Ganzes skaliert – die Striche bleiben am Beamer, Pult und Handy an derselben Stelle.
- Allein auf der Tafel ist der Stift gleich an (schwarz) und beim Verlassen wieder aus, wenn er vorher aus war. In der Anordnung nicht.
- Kein Löschknopf für Seiten: eine leer verlassene Seite verschwindet.

**Tagesplan folgt dem Stundenplan** (`js/klasse/ablauf.js`, Variante B): Schalter im Editor.
- Aus der Planung kommen Fächer und Klingelzeiten (auch „Neuer Plan ab …“); Pausen und Rituale bleiben die des Tagesplans.
  Ein leerer Tag im Stundenplan nimmt nichts weg. „Nur heute“ bleibt frei änderbar.
- Ohne eigene Wahl ist der Schalter an, wenn der Tagesplan schon zum Stundenplan passt (oder leer ist), sonst aus.
  Gleich wieder ausgeschaltet, kommt der alte Stand zurück.
- Zugeordnet wird die verknüpfte oder gleich benannte Klasse, sonst wird beim Einschalten gefragt.
- Das Thema (bzw. der Titel) der für heute geplanten Stunde steht auf der „Jetzt“-Karte.

## 10. Durchsicht (23. Dez. 2026, abends)

- Mehrfach-Karten (`blatt`, `blatt2` …): Beim Wechseln oder Ausblenden eines Feldes zieht der Inhalt mit seinem Feld um (`umziehen` in `raster.js`).
- Tafelbild laden: beschriebene Tafelseiten, die in keinem Tafelbild stecken, bleiben hinter den gesicherten Seiten stehen.
- Stift: Jedes Fenster speichert nur die Karten, die es selbst geändert hat, und übernimmt den Rest vom anderen. Rückgängig wirkt nur auf Sichtbares.
- Gruppen: Wer später kommt, steht unter „Noch ohne Gruppe“ (antippen oder ziehen); wer fehlt, behält seine Gruppe.
- Tests: `tafel_funktionen.py` nimmt Namen einzelner Teile, `tafelkarten.py` nimmt `--nur 1366|1920|tablet|handy` – so laufen sie nebeneinander.

## 11. Obere Leiste am Handy (26. Dez. 2026)

- Am Handy (bis 600 px Breite, quer bis 500 px Höhe mit Touch) steht statt der Leiste oben links ein Knopf mit Werkzeugname und Pfeil, rechts nur „Schließen“.
  Der Pfeil klappt alle Werkzeuge mit Namen auf, darunter Anordnung, Klasse, Timer, Stift, zweiter Bildschirm, Teilen und Vollbild (`obenHandy`, `menueHandy` in `kern.js`).
- Hochkant hat der Knopf eine eigene Zeile und blendet sich wie die Steuerleiste nur in Ruhe aus. Quer erscheint er wie bisher beim Antippen einer freien Stelle.
- Ab 601 px wählt `eng()` die erste Stufe, in der jedes Werkzeug zu sehen ist: mittig mit Namen, mittig nur Symbole, links beginnend nur Symbole (nur mit Maus), sonst derselbe Knopf mit Pfeil.
  Neben dem Knopf bleiben Anordnung und Klasse, rechts die runden Knöpfe. Das Menü zeigt dort nur die Werkzeuge. Vorher waren Werkzeuge rechts abgeschnitten, hochkant lag die Leiste unter den Knöpfen.
- Test: `tafel_handy_test.js`.

## 12. Spiele und Rituale: Durchsicht (26. Dez. 2026)
- Alle 159 Einträge mit Tafelansicht durchgesehen. Vorher zeigten rund 140 nur Regeln, jetzt haben 123 ein Werkzeug mit Inhalt, die übrigen (Augen zu, Material in der Hand) bleiben bei den Regeln.
- Auswahl (`js/klasse/aktiv.js`): Suche, Filter (bis 5 Min., Wach, Konzentriert, Ruhig, ohne Material), Zufall, zuletzt benutzt.
- Aufbau der Inhalte und Werkzeuge: `KLASSENLEBEN_FORMAT.md`, Abschnitt „Tafel“.

## 13. Ein Name, eine Übersicht, keine Symbole ohne Wort (27. Dez. 2026)
- Der Bereich heißt überall **„Tafel“** (vorher auch „Klassenwerkzeuge“ und „Tafeltool“). Das Werkzeug zum Anschreiben heißt darum **„Leere Tafel“**. In Texten des Klassenlebens „Tafel der App“, damit sie nicht mit der Wandtafel verwechselt wird. Im Code bleiben die alten Namen (`gsp.klassenwerkzeuge`, `insTafeltool`).
- Beim ersten Öffnen erscheint die Übersicht „Was soll an die Tafel?“ (`js/klasse/uebersicht.js`, `#/klasse/uebersicht`), danach wie bisher das zuletzt benutzte Werkzeug.
- Vier Gruppen (`GRUPPEN` in `kern.js`): Zeit und Ablauf · Kinder · Zeigen und spielen · Mehreres zugleich. Sie gelten für Übersicht, Menü oben links und die Auswahl je Feld. Neue Werkzeuge dort eintragen.
- Am Computer steht oben links derselbe Knopf mit Pfeil wie am Tablet, daneben bis zu vier zuletzt benutzte Werkzeuge mit Namen (`gsp.kwZuletzt`). Passen alle Werkzeuge mit Namen hinein, weil viele ausgeblendet sind, stehen sie dort ohne Menü. Das ersetzt die Stufen aus Abschnitt 11.
- Beim Öffnen ist die Leiste kurz zu sehen, danach wie bisher am oberen Rand.
