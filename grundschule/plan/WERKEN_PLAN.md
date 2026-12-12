# Werken – Plan für den Einbau

Stand Dez. 2026: Schritte 1–4 umgesetzt (Gerüst, beide Lehrpläne mit fakultativer Kennzeichnung, 26 Themen mit 42 Grafiken, fünf Werkzeuge: `reihe`, `massstab`, `stromkreis`, `riemen`, `roboter`). Offen: Schritt 5 (Arbeitsblatt-Bausteine).

Grundlage: Thüringer Lehrplan Werken 2026 (Erprobungsfassung, Stand 13.08.2026) und Lehrplan Werken 2010.
Werken wird wie Schulgarten ein eigenes Fach, nur Thüringen, immer sichtbar.

## 1. Gerüst

- Fach `werken` in `FAECHER` (app.js), `nur: ["th"]`, eigene Akzentfarbe (Holzton), Reiter in der Kopfzeile, Karte auf der Startseite (`bilder/start-werken.svg`).
- Bereiche (Unterleiste):
  | Schlüssel | Name | Lehrplan 2026 | Lehrplan 2010 |
  |---|---|---|---|
  | `werkraum` | Werkraum und Planung | 2.1, 4 (übergreifend) | 1, 3 |
  | `papier` | Papier | 3.1 | 2.1.1 |
  | `textil` | Textil | 3.2 | 2.1.2 |
  | `holz` | Holz | 3.3 (Kl. 3/4) | 2.1.3 |
  | `modelle` | Modelle und Fahrzeuge | 3.4 | 2.2.1–2.2.3 |
  | `strom` | Strom und Getriebe | 3.5 (Kl. 3/4) | 2.2.4 |
  | `programmieren` | Programmieren | 3.6 (fakultativ) | – |

## 2. Lehrpläne

- `lehrplaene/th-werken.md` (Fassung 2026) und `lehrplaene/th-werken-2010.md` (`variante: 2010`), im bekannten Format mit Seitenangaben, vollständig und wortgetreu.
- Umschalter 2026/2010 funktioniert automatisch.
- Neu: **fakultative Inhalte** (im PDF graue Schrift) werden beim Auslesen über die Schriftfarbe erkannt und in der App grau markiert. Dafür bekommt das Lehrplan-Format eine Kennung (z. B. `- ~ Spiegelstrich`) und der Renderer eine Klasse.
- Inkraftsetzung 2026/27 (Kl. 1 und 3) bzw. 2027/28 (Kl. 2 und 4) als Hinweis im Kopf.
- Upload der PDFs (lokal), „S.“-Links öffnen das Original.

## 3. Themen (ca. 25, je eine Markdown-Datei in `inhalte/werken/`)

Werkraum und Planung
1. Werkraum und Sicherheit – Werkraumordnung, Arbeitsplatz einrichten, Regeln, Erste Hilfe bei kleinen Verletzungen
2. Planen mit Orientierungshilfen – Methodische Reihe, Arbeitsablaufplan, Piktogramme, technische Skizze, Stückliste
3. Messen und Anreißen – Schablone, Stahlmaßstab (cm/mm), Geodreieck, Anschlagwinkel, Bezugslinie
4. Präsentieren und Bewerten – produkt- und prozessbezogene Kriterien, Selbst- und Fremdeinschätzung

Papier
5. Papier: Herstellung, Sorten, Eigenschaften – vom Baum zum Papier, Papier/Karton/Pappe, Klang- und Biegeprobe, Laufrichtung, Experimente
6. Falten und Falzen – Grundfaltformen, Falzbein, Origami
7. Schneiden, Lochen und Kleben – Schere, Handhebelschere, Lochzange, Klebstoffe
8. Kleisterpapier und Papierschöpfen – Mustern, Recycling
9. Buchbinden – Pappe beziehen, Gelenk mit Buchbinderleinen, Leinenecken

Textil
10. Fasern und Fäden – Wolle und Baumwolle, Faden drehen und aufdröseln, Reißprobe, Gewebe/Gestrick/Filz
11. Knoten, Kordel, Zopf und Fadenlegen
12. Filzen – nass und trocken, Fläche und Kugel
13. Nähen und Sticken – Faden vorbereiten, Vor-, Stepp-, Überwendlich-, Langetten- und Kreuzstich, Knopf, Applikation
14. Weben – Webrahmen, Kette und Schuss, Stopfweben

Holz (Kl. 3/4)
15. Holz: vom Baum zum Brett – Hart- und Weichholz, Sperrholz und andere Holzwerkstoffe, Handelsformen, Arbeiten des Holzes, Holzberufe
16. Sägen, Raspeln, Feilen, Schleifen – Feinsäge mit Sägelade, Laubsäge mit Laubsägetischchen
17. Bohren, Nageln, Schrauben, Leimen – Drillbohrer, Tischbohrmaschine, Holzleim
18. Oberflächen schützen – Ölen, Wachsen, Beizen, Lasieren, Lackieren

Modelle und Fahrzeuge
19. Stabile Konstruktionen – Dreieck und Viereck, Strebe, Ein-/Zweilochverschraubung, Kontern
20. Fahrzeugbau – Rad und Achse, Rollfähigkeit, Lenkung, Geschichte des Rades
21. Fördertechnik – Rolle und Seil, Seilwinde, Bauaufzug, Kran, Seilbahn, Sperrvorrichtung, Sicherheit auf Baustellen

Strom und Getriebe (Kl. 3/4)
22. Stromkreis im Modell – Schaltzeichen, Schaltplan, Leiter/Nichtleiter, Reihen- und Parallelschaltung, Fehlersuche, Gefahren; verweist auf Sachunterricht „Strom“
23. Energie: vom Kraftwerk zur Steckdose – Energieträger, erneuerbare Energien, Strom sparen; verweist auf Sachunterricht „Energie“
24. Motor und Getriebe – direkter/indirekter Antrieb, Riemenscheiben und Drehzahl, Drehrichtung, Schutzvorrichtungen

Programmieren (fakultativ)
25. Roboterspiel und Algorithmen – Befehle, Schleife, wenn-dann, EVA-Prinzip, Flussdiagramm (ohne Computer)
26. Grafisch programmieren – Programmierumgebungen und Minicomputer für die Grundschule (Auswahl nach Recherche)

Jedes Thema mit den üblichen Abschnitten: Sachinfo, Typische Fehler, Für Kinder, Bilder, Aufgaben (drei Niveaus), Versuche, Unterrichtsideen, Spiele und Methoden, Differenzierung, Wortschatz, Bücher und Medien, Lehrplan (beide Fassungen).
Inhalte vorher fachlich recherchiert (Werkdidaktik, Sicherheitsregeln, DGUV-Hinweise für Werkräume, Fachbegriffe wie im Lehrplan).

## 4. Bilder (SVG, Stil wie die übrigen Themen)

- Werkzeug-Steckbriefe: Falzbein, Handhebelschere, Lochzange, Stahlmaßstab, Anschlagwinkel, Feinsäge mit Sägelade, Laubsäge, Drillbohrer, Raspel/Feile, Schraubendreher, Schraubenschlüssel
- Methodische Reihen (Arbeitsschritte als Bildfolge): z. B. Falten, Pappe beziehen, Kordel drehen, Zopf flechten
- Stiche (Vorstich, Steppstich, Überwendlichstich, Langettenstich, Kreuzstich), Webrahmen mit Kette und Schuss
- Vom Baum zum Papier, vom Baum zum Brett, Holzwerkstoffe im Querschnitt
- Dreieck/Viereck mit Strebe, Kontermutter, Fahrzeug mit Lenkung, Kran mit Rolle und Seil, Sperrklinke
- Schaltzeichen, Schaltpläne (Reihe, parallel), Riemengetriebe, EVA-Schema, Flussdiagramm
- Jede Grafik wird fachlich gegengeprüft; gleiche Fehler auch in bestehenden Sachunterricht-Grafiken (Strom, Energie) prüfen.

## 5. Ausprobieren (interaktive Werkzeuge)

- Stromkreis-Baukasten: Bauteile auf ein Raster legen, Lampe leuchtet nur bei geschlossenem Kreis; Reihe/parallel vergleichen
- Riemenscheiben: Durchmesser einstellen, Drehzahl und Drehrichtung sehen
- Roboterspiel: Pfeilbefehle und Schleifen auf einem Raster programmieren
- Methodische Reihe ordnen: Arbeitsschritte in die richtige Reihenfolge ziehen
- Stahlmaßstab: ablesen und anreißen in cm und mm

## 6. Arbeitsblatt-Editor (später)

Werken-Bausteine: Arbeitsablaufplan, Stückliste, Schaltplan mit Schaltzeichen, Bewertungsbogen (Kriterien aus Kapitel 4 des Lehrplans), Methodische Reihe aus Bildern.

## Reihenfolge

1. Gerüst (Fach, Farbe, Startkarte, Reiter) – ohne Themen sichtbar testen
2. Lehrpläne 2026 und 2010 inkl. fakultativer Kennzeichnung
3. Themen in Bereichs-Reihenfolge, je Bereich: recherchieren → Texte → Bilder → Zuordnung → Screenshot-Prüfung
4. Ausprobieren-Werkzeuge
5. Arbeitsblatt-Bausteine
