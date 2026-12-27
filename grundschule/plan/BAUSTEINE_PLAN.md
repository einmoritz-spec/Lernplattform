# Neue Arbeitsblatt-Bausteine – Plan (Dez. 2026)

Ziel: Lücken in der Bausteinliste schließen – je Fach und Unterkategorie die Formate, die Lehrkräfte wirklich als Arbeitsblatt nutzen.
Grundlage: Abgleich der vorhandenen 75 Bausteine + 13 Schulgarten-Themen mit den Portalthemen (`inhalte/`), KMK-Bildungsstandards 2022
(Mathe: Leitideen inkl. „Muster, Strukturen, funktionaler Zusammenhang“ und „Daten und Zufall“ = Statistik, Kombinatorik, Wahrscheinlichkeit;
Deutsch: fünf Kompetenzbereiche), GDSU-Perspektivrahmen Sachunterricht (fünf Perspektiven + Denk-, Arbeits- und Handlungsweisen),
FRESCH (Schwingen, Verlängern, Ableiten, Merken), Worksheet Crafter als Vergleich, gängige Rätselformate (Silbenrätsel, Rechenlabyrinth, Sudoku).

Bearbeitung: Etappe für Etappe von oben nach unten. Nach jedem Baustein abhaken (`[x]`), nach jeder Etappe committen, pushen und Moritz
Screenshots schicken. Was schon existiert, ist unten als „vorhanden“ vermerkt – nicht doppelt bauen.

---

## 1. Arbeitsregeln (verbindlich, von Moritz)

- **Erst fachlich recherchieren, dann bauen.** Keine vereinfachten Falschaussagen. Daten (Wörter, Sachtexte, Zeitleisten-Ereignisse, Saatzeiten …) müssen stimmen; im Zweifel weglassen oder als eigene Eingabe anbieten.
- **Nur Bausteine, die etwas hergeben.** Nichts erzwingen, keine Masse. Wenn sich beim Bauen zeigt, dass ein Format schwach ist: weglassen und im Plan begründen.
- **Volle Kontrolle wie bei den vorhandenen Bausteinen:** Auswahl/Modus, Anzahl, selbst auswählen welche Elemente erscheinen (nicht nur Zufall), eigene Einträge, Mischen/Neu würfeln, Lösung (Lösungsblatt), Lineatur wählbar wo geschrieben wird.
- **Alles auf Deutsch**, Grundschrift, Lehrplan Hessen/Thüringen/Sachsen-Anhalt im Blick (Zahlenräume je Klasse: 1 → 20, 2 → 100, 3 → 1 000, 4 → 1 Mio.).
- **Prinzipien guter Aufgaben** (Mathe, PIKAS/Wittmann & Müller): wo sinnvoll Entdecken/operative Veränderung/Fehler finden/Erfinden als eigener Modus. „Aufgabe“ und „Entdecken“ nie in derselben Auswahl (das Panel trennt `aufbau` automatisch). Forscherfrage mit Schreibzeilen optional, standardmäßig aus; Arbeitsanweisung nie automatisch „Was fällt dir auf?“.
- **Layout-Regeln für jeden Baustein:**
  - Beim Schmalziehen erst enger zusammenrücken, dann umbrechen (`AB.raster`, `AB.kreuzTabelle`, `AB.buchstabenTabelle` nutzen); Spaltenköpfe notfalls zweizeilig; nie „komisch“ gequetscht, kein großer Leerraum (nicht nur ein Element pro Zeile).
  - Antwortlinien nie an Rändern/Rahmen kollidieren lassen.
  - Zusammenhängende Grafiken nie über eine Seite umbrechen (nicht in `TEILBAR` in `layout.js` aufnehmen); Text-artige mit `br` (Bruchstellen) nur, wenn die Abschnitte unabhängig sind.
  - **Karten, Anleitungen und Schilder zum Ausschneiden auf das Papierraster legen:** Das Blatt wird nur innen geschnitten (einmal halbieren, vierteln, dritteln …), nie rundherum – die Außenkante des Blatts ist schon die Kartenkante. Jede Karte hält zu allen Seiten denselben Abstand (= Seitenrand), sitzt also nach dem Schneiden mittig, und ein ungenauer Schnitt trifft nichts. Umsetzung: `render` gibt `AB.kartenBogen(c, d, spalten, zeilen, anzahl, (i, w, h) => svg)` zurück, dazu `blatt: AB.BOGEN_BLATT` (ohne Blattkopf und Seitenzahl, Rand 8 mm). Die feinen Schnittlinien zeichnet die Seite selbst von Papierkante zu Papierkante (`r.bogen` in `layout.js`). Ist das Blatt nicht frei (Blattkopf, Seitenzahl, Lochrand, schmaler Baustein, Aufgabenstellung), liegen die Karten mit Schnittkante rundherum im Inhaltsbereich. Reine Ausschneidebögen haben **keinen Blattkopf (Name, Datum …) und keine Aufgabenstellung**; höchstens ganz klein oben ein Titel. Auf einer halb vollen Seite werden nur die belegten Karten abgetrennt, der Rest bleibt ein Stück. Umgestellt: Wald-Bausteine, Memory, Domino, Kärtchen zum Ausschneiden (Bild und Wort), Stationskarte, Kurzaufgaben als Karten, Dosendiktat.
  - Text immer über `txt`/`satz`/`textEl` aus `kern.js` setzen – dann funktionieren Lesehilfe (Silbenbögen, farbig), direktes Bearbeiten auf dem Blatt und Formatierung automatisch.
- **„Erstes als Beispiel ausfüllen“ muss bei jedem Baustein mit Lösung funktionieren** (Schalter erscheint automatisch unter „Aufgabenstellung“, Feld `bsp`). Allgemein übernimmt `layout.js` die erste Lösung (Lösungsfarbe `FARBE.loes`) in Leserichtung. Passt das nicht, legt der Baustein den Beispielbereich selbst fest: `<rect data-bsp="1" x y width height fill="none" stroke="none"/>` im SVG (z. B. ganze erste Sachaufgabe, erste schriftliche Rechnung) – oder `beispiel: true` im Baustein und im `render` selbst mit `c.beispiel` zeichnen (z. B. Forscherbogen: erste Zeile mit Vermutung und Beobachtung). Immer im Screenshot prüfen.
- **Ankreuzen in Tabellen:** die Zellen sind die Felder – keine zusätzlichen Kästchen hineinzeichnen; Lösung/Beispiel als Kreuz mittig in der Zelle.
- **Bausteine mit Anzahl** heißen das Feld `n` (Label „Anzahl“) – dann geht das Ziehen am oberen/unteren Griff automatisch (mehr/weniger Elemente, vorhandene bleiben).
- **Bilder:** nur aus der Galerie (`bilder/`) oder Hochladen; keine erfundenen Abbildungen; keine Fotos von Personen.
- **Git:** Autor `einmoritz-spec`, **nie** Zeilen „Co-Authored-By“ oder Claude-Attribution. Keine Test-/Mockup-Dateien im Repo lassen (außer `tools/test/`).
- **Screenshots:** sichtbare Ergebnisse vorher selbst per Screenshot prüfen (Lücken, Überstand, schiefe Bilder) und dann Moritz schicken.

---

## 2. Technik – so entsteht ein Baustein

- Neue Dateien je Etappe (unten angegeben), Aufbau wie `js/blatt/bausteine-sache.js`:
  `(() => { "use strict"; const { satz, txt, txtBreite, S, FARBE, r2, baustein, lineatur, LINEATUR, raster, mischen, zufall } = AB; … })();`
- Registrieren: Dateiname (ohne `.js`) in **beide** Listen `BLATT_SKRIPTE` und `EDITOR_SKRIPTE` in `js/app.js` eintragen (vor `"silben"`).
- `baustein(typ, { name, kat, such, ic, neu, anw, f, gen, render, stufen?, warnung? })`
  - `kat`: `text | schreiben | mathe | deutsch | sache | quiz` (Liste `KAT` in `kern.js`; für Werken neue Kategorie `["werken", "Werken"]` vor `"portal"` ergänzen).
  - `ic`: SVG-Pfad im 24×24-Raster (Strichsymbol wie die vorhandenen).
  - `neu()`: Startwerte inkl. `anw`; `gen(d)`: erzeugt Inhalt (z. B. `d.items`), bei Feldern mit `gen: true` neu aufgerufen.
  - `f`: Felder (`wahl`, `katwahl`, `zahl`, `an`, `text`, `lang`, `mehr`, `lin`, `wuerfel`, `eigen` …), `wenn: d => …` blendet Felder ein/aus. Modusfeld `aufbau` mit Entdecken-Optionen wird automatisch in „Art: Aufgabe/Entdecken“ getrennt.
  - `render(d, c)` → `{ h, svg, br?, zonen?, zieh? }` in mm; `c.w` Breite, `c.fam`/`c.size` Schrift, `c.lin` Lineatur, `c.loes` true = Lösungsfassung (Lösungen in `FARBE.loes`).
  - `stufen: { leicht, mittel, knifflig }` (Felder-Vorgaben) → Schwierigkeit im Panel und „Fassungen“.
- Unterkategorie in der Bausteinliste: `UNTER` in `js/blatt/editor.js` (Mathe/Deutsch). Für `sache` neu anlegen (siehe Etappe 1).
- Klassenstufen-Vorgaben: `AB.KLASSEN[typ] = K({…}, {…}, {…}, {…})` in `js/blatt/klassen.js`.
- Themenbausteine (Fach → Thema, z. B. Schulgarten): `AB.themenBausteine.push({ fach, fachName, thema, themaName, eintraege: [{ name, typ, ic, d }] })`.
- Word-Export: prüfen, dass der neue Baustein in Word erscheint (Bild + Textfelder läuft generisch; Tabellen ggf. als echte Tabellen wie bei Rechentabelle).

## 3. Prüfen (nach jedem Baustein)

1. Server: `cd /home/claude/Lernplattform && (setsid python3 -m http.server 8765 >/dev/null 2>&1 &)` (stirbt zwischendurch – vor jedem Test neu starten, falls „connection refused“).
2. `python3 grundschule/tools/test/baustein_shot.py <typ> '{"modus":"…"}' /tmp/b-<typ>` → Screenshots ganz, ½ Breite, Lösung, Lesehilfe, Panel; meldet JS-Fehler. **Jeden Modus** einmal durchlaufen und die Bilder ansehen.
3. `python3 grundschule/tools/test/pruef_alle.py /tmp/pruef.json` → alle Bausteine × 5 Breiten auf Überstand/Überlappung/zerhackte Wörter; neue Bausteine dürfen keine Probleme bei ≥ ½ Breite haben; Mindestbreite sinnvoll.
4. Checkliste: Lösung korrekt · Beispiel (`{"bsp":true}`) sinnvoll · Lesehilfe sichtbar · Schmalziehen sauber · keine Kollision · Panel übersichtlich (≤ 8 Felder sichtbar, Rest unter „Weitere Einstellungen“) · Klasse 1–4 sinnvoll voreingestellt · Neu würfeln · Ziehen oben/unten (wenn `n`) · Word/PDF-Export öffnen.

---

## 4. Etappen

### Etappe 1 – Sachunterricht: allgemeine Formate  (Datei `bausteine-sache2.js`)
Größte Lücke (bisher nur Forscherbogen, Steckbrief). Allgemein gehaltene Formate mit eigenem Inhalt + fachlich geprüften Vorlagen zu Portalthemen.
`UNTER.sache` anlegen: „Untersuchen und Forschen“ (forscherbogen, beobachtung, gruppen, stromkreis), „Ordnen und Darstellen“ (beschriften, kreislauf, zeitleiste, venn, wissen), „Raum und Orientierung“ (karte), „Zusammen leben“ (meinung), „Steckbriefe“ (steckbrief).

- [x] **Bild beschriften** (`beschriften`) – Bild aus Galerie/Upload, Beschriftungspunkte auf dem Bild setzen (im Panel: Punkt hinzufügen, Position per Ziehen auf dem Blatt oder x/y in %), Linie zum Rand, dort Schreiblinie oder Wort. Modi: Linien leer · Wörter vorgegeben (Wortspeicher, gemischt) · Nummern + Wörterliste zuordnen. Lösung: Wörter an den Linien. Vorlagen nur mit vorhandenen Galeriebildern (z. B. Schulgarten-Abbildungen), Bezeichnungen aus der Bildquelle. Entspricht „Schaubild beschriften“ aus ARBEITSBLATT_PLAN.
- [x] **Zeitleiste** (`zeitleiste`) – waagerechter Strahl mit Abschnitten (Jahre, Jahrzehnte, „früher – heute“, Tagesablauf, Lebenslauf). Modi: Ereignisse eintragen (Kästchen) · Ereigniskarten zuordnen (Buchstaben/Nummern) · eigene Lebenszeitleiste (Geburt … heute). Felder: Start/Ende/Schritt, Ereignisse (eigene Liste `Jahr | Text`), Anzahl. Vorlagen nur mit belegten Daten (z. B. Erfindungen aus `inhalte/sachunterricht/erfindungen.md`). Schmal: senkrechte Variante.
- [x] **Kreislauf** (`kreislauf`) – 3–8 Stationen im Kreis mit Pfeilen. Modi: Stationen beschriften · Karten in richtige Reihenfolge (Nummern) · Lücken ergänzen mit Wortspeicher. Vorlagen (fachlich prüfen!): Wasserkreislauf, Leben einer Pflanze (Samen → Keimling → Pflanze → Blüte → Frucht/Samen), Kompost/Müll-Recycling, Marienkäfer/Schmetterling (Ei → Larve/Raupe → Puppe → Käfer/Falter). Eigene Stationen möglich.
- [x] **In Gruppen sortieren** (`gruppen`) – 2–4 Spalten mit Überschrift, Begriffe/Bilder darunter zum Zuordnen (Wortkarten oben, Spalten mit Linien) oder Ankreuz-Tabelle. Vorlagen aus Portalthemen: schwimmt/sinkt, magnetisch/nicht, Müll (Papier, Verpackung, Bio, Rest – Trennregeln prüfen), Stoffe (Holz, Metall, Kunststoff, Glas), lebendig/nicht lebendig. Unterschied zu „Wörter sortieren“ (Deutsch): Sachkategorien, auch Bilder.
- [x] **Beobachtungsbogen** (`beobachtung`) – Tabelle über Tage/Wochen. Modi: Wetter (Symbole Sonne/Wolken/Regen/Schnee/Wind, Temperatur, Ankreuzen) · Pflanze (Datum, Höhe in cm, Zeichnung, Bemerkung) · Tier/frei (eigene Spalten). Felder: Anzahl Tage, Wochentage/Datum, Spalten wählbar.
- [x] **Weiß ich – will ich wissen – habe gelernt** (`wissen`) – drei Spalten mit Linien, Thema als Überschrift, optional Bild. Einfach, aber häufig genutzt (Einstieg/Abschluss).
- [x] **Vergleich (Venn)** (`venn`) – zwei überlappende Kreise (Unterschiede außen, Gemeinsamkeiten Mitte) oder Vergleichstabelle. Modi: frei ausfüllen · Begriffe zuordnen (Wortspeicher). Vorlagen: früher/heute, Laub-/Nadelbaum, Frosch/Kröte (prüfen), Hund/Katze.
- [x] **Karte und Plan** (`karte`) – Planquadrate (A–F × 1–6) mit Symbolen/Legende. Modi: „Was liegt in C3?“ · „Zeichne … in B4 ein“ · Himmelsrichtungen (Kompassrose ergänzen, „Was liegt nördlich von …?“) · Weg beschreiben. Symbole einfach (Haus, Baum, Schule, Kirche, Teich, Spielplatz) als SVG; Zufall + eigene Belegung.
- [x] **Stromkreis** (`stromkreis`) – einfache Schaltungen mit Schaltzeichen (Batterie, Lampe, Schalter offen/geschlossen, Leitung). Modi: „Leuchtet die Lampe?“ ankreuzen · Schaltzeichen zuordnen · Stromkreis zeichnen (leeres Feld + Bauteile). Schaltzeichen nach DIN EN 60617 (Grundschulfassung) prüfen.
- [x] **Meinungsbarometer / Pro und Contra** (`meinung`) – Aussage + Skala (stimmt gar nicht … stimmt genau) zum Ankreuzen, oder Pro/Contra-Tabelle mit Linien + „Meine Meinung:“. Themen: Kinderrechte, Medien, Schulregeln, Demokratie – Aussagen neutral formulieren.
- vorhanden: Vermutung–Beobachtung–Ergebnis = Forscherbogen (Abschnitte wählbar) → nicht neu bauen.
- Umgesetzt in `bausteine-sache2.js` (Dez. 2026). Abweichungen: Zeitleiste-Vorlage nur ab 1450 (Erfindungen, belegt); Beschriften: Vorlage „Pflanze“ als eigene SVG-Grafik, Positionen als `Wort | x% | y%`; Stromkreis: Schaltzeichen vereinfacht; Meinung nutzt die vorhandene Ankreuztabelle. Hinweis: Schriftgröße in mm = `c.size * AB.PT` (nicht `c.size`).

### Etappe 2 – Mathematik  (Datei `bausteine-mathe6.js`; `UNTER.mathe` ergänzen)
- [x] **Einmaleins** (`einmaleins`) – „Rechnen“. Modi: Malkreuz (Zerlegung 6·7 = 5·7 + 1·7 als Kreuz), Einmaleinstafel mit Lücken, Kernaufgaben am Punktefeld (·1, ·2, ·5, ·10 färben), Reihe am Zahlenstrahl/Malhaus (Reihe als Treppe), Nachbaraufgaben. Entdecken: Quadratzahlen, Tauschaufgaben in der Tafel finden. Reihen wählbar (mehrfach), Klassen: ab 2.
- [x] **Kombinatorik** (`kombinatorik`) – „Daten und Zufall“. Sachkontext (Eis mit 2 Kugeln aus 3–4 Sorten, Kleidung Hose × Shirt, Zahlen aus Ziffernkarten, Händeschütteln, Türme aus Steckwürfeln). Modi: alle Möglichkeiten finden (Tabelle/Baumdiagramm vorbereitet oder frei) · Anzahl bestimmen · systematisch fortsetzen. Wichtig: mit/ohne Reihenfolge, mit/ohne Wiederholung als Einstellung; Lösung zählt korrekt (selbst nachrechnen!).
- [x] **Zerlegen** (`zerlegen`) – „Zahlen“. Schüttelbox (Plättchen links/rechts, Deckel verdeckt einen Teil: „Wie viele sind versteckt?“), Zerlegungstabelle (alle Zerlegungen einer Zahl, systematisch), Kraft der Fünf (Fünferstruktur). Zahl bis 10/20. (Zahlenhaus bleibt eigener Baustein.)
- [x] **Figuren und Körper** (`koerper`) – „Raum und Form“. Ebene Figuren benennen/färben (Dreieck, Viereck, Quadrat, Rechteck, Kreis; Kl. 3/4 auch Raute/Trapez prüfen), Körper benennen (Würfel, Quader, Kugel, Zylinder, Kegel, Pyramide) mit sauberen Schrägbild-SVGs, Ecken/Kanten/Flächen zählen (Tabelle), Körper und Netz/Abdruck zuordnen. Lösungen fachlich prüfen.
- [x] **Messen am Lineal** (`messen`) – „Größen und Messen“. Strecken in mm-genauer Länge (SVG exakt in mm!), messen und eintragen · Strecke zeichnen („Zeichne 7 cm 5 mm“) · Lineal-Bild ablesen (Zeiger) · schätzen, dann messen. Hinweis im Panel: Druck in 100 % sonst stimmt die Länge nicht (warnung).
- [x] **Rechenwege** (`rechenwege`) – „Rechnen“. Halbschriftlich: Schrittweise, Stellenweise, Hilfsaufgabe, Ergänzen – vorstrukturierte Zeilen; Modus „Rechenwege vergleichen“ (zwei Kinderlösungen, welche stimmt/erkläre). Plus/Minus bis 100/1000, mal/geteilt halbschriftlich (Kl. 3/4). Rechenstrich bleibt eigener Baustein.
- [x] **Aufgabenfamilien** (`familie`) – „Rechnen“. Drei Zahlen → 2 Plus- und 2 Minusaufgaben bzw. 2 Mal- und 2 Geteiltaufgaben; Modus Umkehraufgabe/Tauschaufgabe gezielt; Dreieck-Darstellung.
- [x] **Zahlen vergleichen und ordnen** (`vergleichen`) – „Zahlen“. <, >, = einsetzen (mit Zahlbildern Kl. 1), ordnen (kleinste zuerst), Vorgänger/Nachfolger, Nachbarzehner/-hunderter, runden (Kl. 3/4). Zahlenraum nach Klasse.
- [x] **Überschlag** (`ueberschlag`) – „Rechnen“. Erst überschlagen, dann rechnen; Modus „Welches Ergebnis kann nicht stimmen?“ (Ankreuzen). Kl. 3/4.
- [x] **Lagebeziehungen** (`lage`) – „Raum und Form“. Raster mit Gegenständen, Anweisungen „Male den Ball links neben den Stuhl“, rechts/links/über/unter/zwischen; Modus „Wo liegt …?“ ankreuzen. Kl. 1/2.
- [x] **Bandornamente und Parkette** (`ornament`) – „Muster und Strukturen“. Ornament auf Karo fortsetzen (Verschiebung, Spiegelung), Fehler finden, Parkett mit 1–2 Grundformen weiterlegen. Prüfen, ob „Muster und Folgen“ (Formenmuster) das schon abdeckt → nur Neues.
- [x] **Vergrößern im Gitter** (`vergroessern`) – „Raum und Form“. Figur im kleinen Karo, doppelt/halb so groß nachzeichnen. Lösung als Figur.
- [x] **Waage und Messbecher** (`ablesen`) – „Größen und Messen“. Skalen ablesen (Waage g/kg, Messbecher ml/l, Thermometer °C), Zeiger/Füllstand einzeichnen. Skalen sauber und eindeutig.
- [x] **Kalender und Zeitspannen** (`kalender`) – „Größen und Messen“. Monatsblatt (Wochentage korrekt aus echtem Jahr berechnen!) mit Fragen („Welcher Wochentag ist der 14.?“), Zeitspannen zwischen Uhrzeiten (Zeitstrahl), Dauer bis Ferien. Uhr bleibt eigener Baustein.
- [x] **Zuordnungstabellen** (`zuordnung`) – „Muster und Strukturen“ (funktionaler Zusammenhang). Preis-/Mengentabellen ergänzen (1 kg – 3 €, 2 kg – …), Lücken, „Was passt nicht?“. Kl. 3/4.
- [x] **Römische Zahlen** (`roemisch`) – „Zahlen“. Umwandeln in beide Richtungen, mit Streichhölzern/Zeichen legen; Bereich bis 100/1000 (Lehrplan prüfen, welche Klasse; Subtraktionsregel IV, IX, XL … korrekt).
- *Umsetzung:* Einmaleins ohne Malkreuz/Punktefeld-Färben (stattdessen Tafel, Zerlegen, Nachbaraufgaben); Ornament ohne Parkett (nur Fortsetzen/Fehler finden); Kalender ohne Uhrzeit-Zeitstrahl (Wochentage und Tage-Zeitspannen); Römische Zahlen ohne Streichholz-Modus.

### Etappe 3 – Deutsch  (Datei `bausteine-deutsch5.js`; `UNTER.deutsch` ergänzen)
- [x] **Stolperwörter** (`stolper`) – „Lesen“. In jedem Satz ein Wort, das inhaltlich oder grammatisch nicht passt, durchstreichen. Satzlisten nach Klasse (eigene, geprüfte Sätze; Wort aus Wortdatenbank `woerter/`), eigene Sätze mit `[Stolperwort]`.
- [x] **Satz und Bild / Lesemalblatt** (`lesemal`) – „Lesen“ / „Lesen und Schreiben lernen“. Modi: Satz → passendes Bild ankreuzen (2–3 Bilder aus Galerie/Anlautbildern) · Lesemalblatt (Satz lesen und Bild malen, Malfeld) · Satz-Bild verbinden. Kl. 1/2, Silbenhilfe testen.
- [x] **Sachtext erschließen** (`sachtext`) – „Lesen“. Kurzer Sachtext (aus Portalthemen, belegt) mit Aufgaben: Schlüsselwörter markieren, W-Fragen beantworten, Überschrift je Absatz zuordnen, richtig/falsch. Abgrenzen zu „Lesetext mit Fragen“ (dort Fragen zum Text) – hier Lesestrategien (Lesestrategie-Symbole).
- [x] **Sprechblasen und Comic** (`comic`) – „Texte schreiben“. 2–6 Panels (Bilder aus Galerie oder Zeichenfeld), leere Sprech-/Denkblasen zum Füllen; Modi: Blasen füllen · Bildfolge ordnen · Comic in Geschichte umschreiben (Linien). Moritz’ Masterarbeit: Comics – Fachbegriffe korrekt (Panel, Sprechblase, Denkblase, Erzählkasten, Soundword).
- [x] **Rechtschreibstrategien zuordnen** – Erweiterung des vorhandenen „Rechtschreib-Forschers“ (`rechtschreibung`): neuer Modus „Strategie zuordnen“ (Schwingen, Verlängern, Ableiten, Merken – mit Symbolen), Wörter einer Spalte zuordnen und begründen. Wortlisten geprüft (Merkwörter: z. B. Vogel, Vater, Jagd).
- [x] **Abschreibtext** (`abschreiben`) – „Rechtschreiben“. Text in Abschnitten mit Linien darunter, Merkwörter markiert, Abschreib-Schritte (lesen – merken – schreiben – vergleichen) als Symbole; eigene Texte; Lineatur.
- [x] **Im Wörterbuch nachschlagen** (`woerterbuch`) – „Rechtschreiben“. Wörter nach Abc ordnen bis zum 2./3. Buchstaben (Abc-Ordnen vorhanden – nur Erweiterung, falls nötig), Seitenzahl/Leitwort-Aufgaben mit fiktiver Wörterbuchseite (Leitwörter oben). Erst prüfen, ob Abc-Baustein erweitert wird statt neu.
- [x] **Nomen** (`nomen`) – „Sprache untersuchen“. Einzahl/Mehrzahl (Tabelle; Formen geprüft), Artikel, zusammengesetzte Nomen bauen (Haus + Tür → die Haustür, Artikel richtet sich nach dem Grundwort).
- [x] **Adjektive steigern** (`steigern`) – „Sprache untersuchen“. Grundform/Vergleichsstufe/Höchststufe (unregelmäßige Formen korrekt: gut – besser – am besten), Gegensätze.
- [x] **Verben konjugieren** (`konjugieren`) – „Sprache untersuchen“. Personalformen ich/du/er-sie-es/wir/ihr/sie (Formen aus der vorhandenen geprüften Verbliste von „Zeitformen“ nutzen), Grundform finden.
- [x] **Satzarten und Satzzeichen** (`satzzeichen`) – „Sprache untersuchen“. Punkt/Fragezeichen/Ausrufezeichen einsetzen, Satzart bestimmen, Kommas bei Aufzählungen (Kl. 3/4).
- vorhanden: Elfchen, Akrostichon, Brief, Textlupe (Schreibplan) · Wortfamilie (Rechtschreib-Forscher) · Silbenteppich, Lesepyramide (Lesetraining) → nicht neu bauen.
- *Umsetzung:* Lesemalblatt ohne Bild-Ankreuzen (keine Wortbilder vorhanden) – dafür Farbwörter ausmalen; Rechtschreibstrategien als eigener Baustein `strategien` (statt Erweiterung des Forschers); Wörterbuch als eigener Baustein mit fiktiver Seite; Comic: Panels mit Blasen, Erzählkästen und Begriffe benennen (ohne „Bildfolge ordnen“/Umschreiben).

### Etappe 4 – Rätsel und Quiz  (Datei `bausteine-raetsel.js`)
- [ ] **Silbenrätsel** (`silbenraetsel`) – Silbenkasten, daraus Wörter zu Bildern/Umschreibungen bilden; Schreibsilben (Trennregeln) korrekt über `AB.silben`; Themen-Wortlisten aus `woerter/`; optional Lösungswort aus markierten Buchstaben.
- [ ] **Rechenlabyrinth** (`labyrinth`) – Weg durch Felder, an jeder Kreuzung Rechenaufgabe, nur richtige Ergebnisse führen zum Ziel; Zahlenraum nach Klasse; Lösung = eingezeichneter Weg. Generator muss eindeutigen Weg garantieren.
- [x] **Kinder-Sudoku** (`sudoku`, 27.12.2026, `bausteine-sudoku.js`) – 4×4 (Kl. 1/2) und 6×6 (Kl. 3/4), Zahlen oder Symbole, Generator mit **eindeutiger** Lösung (Löser zur Prüfung), Anzahl vorgegebener Felder = Schwierigkeit.
- [ ] **Domino und Memory zum Ausschneiden** (`karten`) – Kartenraster mit Schnittlinien und Scheren-Symbol; Paare: Aufgabe–Ergebnis (aus Rechenpäckchen-Arten), Wort–Bild, Einzahl–Mehrzahl, eigene Paare; Domino als geschlossene Kette.
- Geheimschrift/Lösungswort/Zahlenschloss: **nicht hier**, sondern mit dem Escape-Room-Plan (Etappe 1 dort: Code-Mechanik, Schloss, Lösungswort) – vorher mit Moritz abstimmen.

### Etappe 5 – Text und Gestaltung  (Datei `bausteine-gestaltung.js`, kat `text`)
- [ ] **Sprech- und Denkblase** (`blase`) – Blase mit Text oder leer, Zipfelrichtung wählbar; auch frei platzierbar wie freies Bild prüfen (`doc.frei`).
- [ ] **Hilfe zum Umknicken / Lösungsstreifen** (`hilfe`) – Streifen am Rand mit gestrichelter Knicklinie und „Hier knicken“, Inhalt auf dem Kopf (Tipp oder Lösungen eines anderen Bausteins auf dem Blatt auswählen).
- [x] **Zeichenfeld** (`zeichnen`, in `bausteine-basis.js`) – Rahmen (durchgezogen/gestrichelt/abgerundet), optional Aufforderung „Male …“ und Linien darunter; Höhe ziehbar.
- [ ] **Schneidekarten** (`schneiden`) – Raster aus Karten mit Schnittlinien (gestrichelt, Schere), Inhalt: Wörter, Zahlen, Bilder, eigene; Größe/Anzahl einstellbar (Grundlage für Etappe 4 „Karten“ – gemeinsam bauen).
- [ ] **Erledigt-Leiste** (`erledigt`) – Kästchen/Stempelfelder mit Nummern oder Stationsnamen, für Wochenplan/Stationen.

### Etappe 6 – Schreiben  (Datei `bausteine-schreiben.js`, kat `schreiben`)
- [ ] **Nachspuren** (`nachspuren`) – Buchstaben, Wörter, Sätze grau (gepunktet/hell) in Grundschrift in der gewählten Lineatur zum Nachfahren, danach freie Zeile; Startpunkt-Markierung optional (nur, wenn fachlich korrekt für die Grundschrift umsetzbar – sonst weglassen).
- [ ] **Schwungübungen** (`schwung`) – Girlanden, Arkaden, Wellen, Zacken, Schleifen in Lineatur zum Nachspuren und Weiterschreiben.

### Etappe 7 – Schulgarten  (Themenbausteine, Datei `bausteine-gartenjahr2.js` oder Erweiterung `bausteine-jahr.js`)
- [ ] **Wachstums-Tagebuch** – Preset von `beobachtung` (Etappe 1) unter Schulgarten → „Das Gartenjahr, Wetter und Wasser“.
- [ ] **Pflegeplan** – Tabelle Woche × Aufgaben (gießen, jäten, lockern, ernten) mit Namensfeldern/Ankreuzen.
- [ ] **Aussaatkalender** – Monate Jan–Dez, je Pflanze Aussaat/Pflanzen/Ernte ankreuzen oder färben. **Daten nur aus dem Schulgarten-Fachbuch (Lehnert/Köhler/Benkowitz) mit S.-Angabe**, sonst als leere Vorlage.

### Etappe 8 – Werken  (Datei `bausteine-werken.js`, neue kat `werken`)
- [ ] **Werkplan** – Material, Werkzeug, Arbeitsschritte (nummeriert, Zeichenfeld), Sicherheit; passend zu `inhalte/werken/`.
- [ ] **Bewertungsbogen** – Kriterien (Maße eingehalten, sauber gearbeitet, …) mit Selbst-/Fremdeinschätzung (Smileys wie „Selbsteinschätzung“).

---

## 5. Bekannte Kleinigkeiten
- Wörtersuchsel: Kringel-Rechtecke bekommen bei sehr schmaler Breite negative Höhe/`rx` (nur Konsolenmeldung) – bei Gelegenheit begrenzen.

## 6. Nach jeder Etappe
- Plan abhaken, `ARBEITSBLATT_PLAN.md` → „Weitere Bausteine“ kurz nachtragen.
- `pruef_alle.py` ohne neue Probleme, Screenshots der neuen Bausteine an Moritz.
- Commit (Autor einmoritz-spec, ohne Attribution) und Push.
- Offene Fragen/Unsicherheiten (fachlich unklar, weggelassene Formate) gesammelt an Moritz melden.
