# Zettel (Post-its) im Grundschul-Bereich

Stand: 15. Dez. 2026 – Etappen 1–3 eingebaut (js/zettel.js, css/zettel.css); Rückmeldung von Moritz offen.

## Wozu

Gedanken genau dort festhalten, wo sie hingehören: neben einem Textabsatz im Thema, an einer Ecke eines Aufgabenformats, in einem Menü, in der Bearbeiten-Seitenleiste des Arbeitsblatt-Editors. Der Zettel hängt beim nächsten Mal wieder an genau dieser Stelle. Eine Sammlung zeigt alle Zettel und woher sie stammen.

## Ziele

- Zettel auf jedem Bildschirm des Grundschul-Bereichs anklebbar (Start, Fach, Thema, Lehrplan, Zeitschriften, Galerie, Merkliste, Arbeitsblatt-Editor samt Menüband, Bausteinliste, Bearbeiten-Seitenleiste, Pop-ups).
- Der Zettel erscheint immer dort, wo er hingeklebt wurde – relativ zu dem Ding, an dem er klebt, nicht relativ zum Bildschirm.
- Zettel an einem Aufgabenformat gilt für das Format: Er erscheint an derselben Ecke bei jedem Baustein dieses Formats, in jedem Blatt, auch bei neu eingefügten.
- Frei verschiebbar, Größe änderbar, einklappbar, löschbar.
- Sammlung aller Zettel mit Herkunft, Suche und Sprung zur Stelle.

## Nicht-Ziele

- Kein Abgleich zwischen Geräten (das Portal speichert überall nur lokal). Dafür Sichern/Laden als Datei.
- Mathe und Englisch bekommen die Zettel jetzt nicht.
- Die Stift-Notiz je Thema bleibt unverändert.

## Darf nie passieren

- Zettel im Druck, im PDF, im Word-Export oder im Lösungsblatt.
- Zettel verändern das Layout eines Blattes oder zählen als Baustein (kein Strg+Z-Eintrag des Blattes, kein Einfluss auf Umbruch).
- Ein Zettel verschwindet stillschweigend, weil sich die Seite geändert hat.
- Zettel verdecken Bedienelemente so, dass man sie nicht mehr erreicht (eingeklappt nur ein kleines Eck; Schalter „alle ausblenden“).

## Wege, die ich erwogen habe

1. **Anker am Element + Lage in Prozent seiner Fläche (gewählt).** Der Zettel merkt sich, woran er klebt, und wo innerhalb davon (z. B. 96 % / 4 % = Ecke oben rechts). Er wandert beim Scrollen, Zoomen, auf anderen Bildschirmgrößen und bei eingeklappter Seitenleiste mit. Nur so ist „an der Aufgabe oben rechts, überall wo sie eingefügt wird“ möglich.
2. **Feste Bildschirmkoordinaten je Seite.** Einfach, aber der Zettel hängt nach Scrollen, auf dem Handy oder nach neuen Inhalten neben der falschen Stelle. Verworfen.
3. **Zettel als echter Baustein auf dem Blatt.** Würde mitdrucken, das Layout verschieben und gäbe es nur im Editor. Verworfen.

## Woran ein Zettel kleben kann

| Ort | Anker | Erscheint |
|---|---|---|
| Text im Thema, Lehrplan, Zeitschriftenartikel | Seite + Abschnitt + Absatz/Bild/Karte; zusätzlich die ersten Wörter des Absatzes | genau neben diesem Absatz |
| Aufgabenformat | Baustein-Typ (z. B. Zahlenmauer) | an derselben Ecke bei jedem Baustein dieses Typs, in jedem Blatt |
| Bausteinliste | Eintrag des Formats | am Eintrag, wenn die Kategorie offen ist |
| Bearbeiten-Seitenleiste, Menüband | Abschnitt/Feld der Leiste, je Baustein-Typ bzw. Reiter | wenn dieser Abschnitt sichtbar ist |
| Kopfzeile, Burger-Menü, Pop-ups | der Knopf/Eintrag bzw. das Pop-up | wenn sichtbar/offen |
| Freie Stelle einer Seite oder eines Blattes | die Seite bzw. das Blatt + Blattseite | nur dort |

Wiederfinden bei Text: Inhalte werden laufend erweitert. Darum sucht der Zettel seinen Absatz erst über die Position, dann über die gemerkten Anfangswörter im selben Abschnitt, dann auf der ganzen Seite. Findet er ihn gar nicht, hängt er oben am Abschnitt bzw. an der Seite und ist in der Sammlung als „Stelle nicht mehr gefunden“ markiert – nie weg.

Bundesland/Klassenfilter: Ist der Abschnitt gerade ausgefiltert, ist der Zettel nicht zu sehen, bleibt aber in der Sammlung.

## Bedienung

- **Ankleben:** Zettel-Symbol oben rechts in der Kopfzeile (im Editor im Menüband), Taste „n“; der Mauszeiger wird zum Zettel, Klick klebt ihn. Rechtsklick auf einen Baustein, einen Listeneintrag oder einen Absatz: „Zettel ankleben“. Handy/Tablet: Symbol antippen, dann die Stelle antippen.
- **Zettel:** sofort beschreibbar, wächst mit dem Text; am oberen Rand ziehen zum Verschieben (auch an ein anderes Ding – Anker wechselt), Ecke unten rechts für die Größe. Im Kopf, nur beim Überfahren sichtbar: Farbe, einklappen, löschen. Eingeklappt bleibt ein kleines Eselsohr an der Stelle.
- **Aussehen:** vier Pastelltöne einer Familie (Gelb als Standard), leichter Schatten, minimal schief; Handschrift-Anmutung über die Grundschrift. Im dunklen Modus gedämpft.
- **Alle ausblenden:** Schalter im Burger-Menü und Taste „Umschalt+n“; ausgeblendet bleibt nur der Zähler am Symbol.
- **Löschen:** mit kurzem „Rückgängig“.

## Sammlung

Burger-Menü → „Zettel“ (mit Zähler). Raster aus Zetteln, gruppiert nach Herkunft, Gruppen ein-/ausklappbar, Suche über alle Texte, Filter nach Farbe.
Herkunft als Zeile unter jedem Zettel, z. B. „Sachunterricht › Säugetiere am Wasser › Sachinfo“, „Arbeitsblatt › Zahlenmauer (alle Blätter)“, „Arbeitsblatt › Bearbeiten › Zahlenmauer › Zahlenraum“, „Menü › Offline“.
Klick springt zur Stelle (öffnet nötigenfalls Menü, Kategorie oder ein Blatt mit diesem Format) und lässt den Zettel kurz aufleuchten. Dort auch: Sichern als Datei, Laden (fügt hinzu, überschreibt nichts), Löschen.

## Technik (meine Entscheidungen)

- Eigenes Modul `js/zettel.js` + `css/zettel.css`, lädt mit der Seite, unabhängig vom Editor. Der Editor liefert nur stabile Kennungen (Baustein-Typ, Leisten-Abschnitt).
- Eine Ebene über der ganzen Seite; Zettel werden nach jedem Seitenwechsel, Neuzeichnen des Blattes, Scrollen und Größenwechsel neu an ihre Anker gesetzt.
- Speicher: IndexedDB wie die Blätter, Rückfall auf localStorage (`gsp.zettel`). Teil der Offline-Grundlagen.
- Druck und Export: Ebene liegt außerhalb des Blattes und ist im Druck ausgeblendet; Exporte lesen sie nie.
- Umbenannte Themen: Zettel ziehen wie Merkliste und Notizen mit auf die neue Kennung.

## Etappen

1. Kern: Speicher, Zettel-Ebene, Ankleben/Verschieben/Größe/Farbe/Löschen auf Themen-, Fach-, Start- und Lehrplanseiten; Wiederfinden von Absätzen.
2. Editor: Zettel am Aufgabenformat (jedes Blatt), freie Stelle auf dem Blatt, Bausteinliste, Bearbeiten-Seitenleiste, Menüband; Druck/PDF/Word geprüft.
3. Sammlung mit Herkunft, Suche, Sprung; Menüs und Pop-ups; Sichern/Laden.
4. Handy/Tablet-Bedienung, dunkler Modus, Screenshots aller Orte (auch Seitenleiste eingeklappt).

## Offen für den Bau

- Welche Leisten-Abschnitte im Editor schon stabile Kennungen haben und welche eine bekommen müssen.
- Varianten eines Formats (z. B. Voreinstellungen aus der Liste): Zettel gilt für das Format insgesamt, nicht je Variante.

## Umgesetzt (15. Dez. 2026)

- „n“ klebt einen Zettel genau dort an, wo die Maus steht (ohne Maus: Ankleben-Modus, dann tippen/klicken). Umschalt+N blendet alle aus/ein.
- Knopf „Zettel ankleben“ im Burger-Menü (plus „Alle Zettel“) und im Arbeitsblatt-Editor oben rechts; in der Portal-Kopfzeile bewusst kein eigener Knopf (Platz).
- Schmale Leiste direkt oben am Zettel (nur beim Überfahren/Schreiben): vier Farben, einklappen, löschen – zugleich Griff zum Verschieben. Größe an allen vier Ecken und Kanten.
- Standardfarbe überall Gelb; in Seitenleisten, Menüs und Listen kleiner (124 × 74, Schrift 12 px).
- Genauer Kasten (Wunsch von Moritz): Der Zettel merkt sich den Kasten, auf dem er klebt – im Baustein den einzelnen Kasten der Grafik (Merkkasten, Stein, Textzone; SVG-Gruppen tragen dafür `data-b` = Baustein-ID), sonst das genaue Element (Knopf, Feld, Absatz, Kasten) unter der Maus. Nur im Leerraum zählt der nächste Kasten daneben.
- Am Aufgabenformat: im eigenen Blatt am selben Baustein (ID), in anderen Blättern am n-ten Baustein dieser Art; der Kasten wird über seine Lage im Baustein wiedergefunden (auch nach Neu würfeln).
- In der Bearbeiten-Seitenleiste erscheint der Zettel nur, wenn ein Baustein desselben Formats gewählt ist.
- Speicher: localStorage `gsp.zettel`; Sichern/Laden als Datei in der Sammlung.
- Druck, PDF, Word: Zettel liegen in einer eigenen Ebene außerhalb des Blattes und sind im Druck ausgeblendet.
- Offen: Etappe 4 (Feinschliff Handy/Tablet, dunkler Modus prüfen), Umbenennen von Themen-IDs mitziehen.

## Feste Anker (`data-zk`, Dez. 2026)
Zettel an Inhalten, deren Platz wechselt, kleben am Inhalt selbst statt an der Stelle:
- Inhalte tragen `data-zk="schlüssel"` (+ `data-zk-name` für die Sammlung). Verschachtelte Schlüssel ergeben den vollen Anker, z. B. `sb:tpw-gelbe-teichrose/wusst`.
- Arbeitsblatt-Steckbriefe (Karten und Fibel-Stil): `sb:<art>` je Steckbrief, darin `kopf`, `foto`, `wusst`, `feld:<Feld>`. Ein Zettel am „Wusstest du?“-Kasten der Teichrose hängt dort in jedem Blatt, bei jeder Größe (1/2/4 pro Seite) und Reihenfolge; fehlt die Art, ist er unsichtbar; fehlt nur der Kasten, hängt er an der Karte.
- Arten-Browser: Karten `art:<id>`, Detailansicht `artd:<id>` – Zettel bleiben bei Filtern, Suche und Blättern an der Art.
- Sichtbarkeit: entscheidend ist die Stelle am Kasten, an der der Zettel klebt (nicht der Zettel selbst). In scrollenden Bereichen und unter Kopfzeile/Themenkopf gleitet der Zettel mit dem Inhalt unter den Rand (clip-path).
- Neue Bausteine/Ansichten mit wechselnden Inhalten: `data-zk` an die Einträge setzen, dann funktioniert das automatisch.
