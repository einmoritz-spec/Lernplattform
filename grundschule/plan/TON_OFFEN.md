# Werken „Ton und keramische Massen“ – Stand der Einarbeitung

Stand 15.12.2026. Neues Thema `inhalte/werken/ton.md` (Bereich `modelle`), Bild `bilder/werken/ton.svg` (erzeugt in `tools/bilder_werken.py`, Funktion `ton()`), neue Quelle `dgk`.

## Quellen

| Kürzel | Werk | Seiten / Versatz | Lizenz | Verwendung |
|---|---|---|---|---|
| `dgk` (neu) | Bundesverband der Unfallkassen: *Keramik – Ein Handbuch für Lehrkräfte*, GUV-SI 8036 (bisher GUV 57.1.30.1), Ausgabe Juni 2005; Umschlag heute als **DGUV Information 213-041**, 27 PDF-Seiten | gedruckte Seite = PDF-Seite − 2 (`versatz` 2) | „Alle Rechte vorbehalten. Nachdruck, auch auszugsweise, nur mit vorheriger Genehmigung des Herausgebers.“ → **keine Pop-ups, keine Bilder**, nur Text mit Beleg | Sachinfo, Typische Fehler |
| `oot` | Technik und Design (Oberösterreich) | `versatz` 4 | nicht frei | Schulstufen 2/3 (S. 18, 20), Lernaufgabe Tonkugeln (S. 32), Bewertungskriterien (S. 40, 42) |
| `swk` | Handreichung Werken Sachsen | `versatz` 0 (geprüft: S. 40 = PDF-S. 40) | nicht frei | Werkzeugtabelle „Modellierwerkzeug – Zur Bearbeitung von Ton“ (S. 40) |

- Lesefassung: `literatur/werken/dgk.pdf` (0,39 MB, aus dem Original mit `tools/pdf_lesefassung.py`, Prüfung: „alle Seiten sehen aus wie im Original“, kein `--auslassen` nötig). S.-Link geprüft: `dgk|17` öffnet `literatur/werken/dgk.pdf#page=19` (Rohbrand).
- APA: Urheber laut Impressum „Bundesverband der Unfallkassen“ (München), 2005; Zusatz „GUV-Informationen Sicherheit im Unterricht, GUV-SI 8036; heute DGUV Information 213-041“; URL des frei erreichbaren Original-PDFs bei publikationen.dguv.de (article/1398). Text nach Manuskript von Hans-Berend Mammes (Universität Münster) – laut Vorwort Grundlage, keine Autorschaft im APA-Sinn.

## Status der DGUV Information 213-041
- Das PDF ist weiterhin bei der DGUV abrufbar (`publikationen.dguv.de/widgets/pdf/download/article/1398`), mit neuem Umschlag „DGUV Information 213-041“, Inhalt unverändert „Ausgabe Juni 2005“ (PDF geändert am 10.05.2023, nur Umschlag/Rückseite mit DGUV-Adresse).
- Ein Rückzugs- oder Ersatzvermerk war nicht zu finden (Websuche 15.12.2026). Die Shop-Seite der DGUV ließ sich aus der Arbeitsumgebung nicht öffnen (Zugriff gesperrt) – **bitte bei Gelegenheit auf publikationen.dguv.de prüfen, ob die Schrift als „zurückgezogen“ markiert ist.**
- Neuere, aber nicht schulbezogene Quelle zum Staub: VBG-Fachwissen „Sicheres und gesundes Arbeiten in Töpfereien und Keramikwerkstätten“ (Version 3.1, Stand April 2026): Quarzstaub aus Ton kann Silikose verursachen; verschütteten Staub sofort mit Staubsauger mindestens Klasse M oder nass aufnehmen, „Besen oder gar Druckluft sind nicht geeignet“. Grundlage des Abschnitts „Tonstaub und Hygiene“ (im Portal „ohne Beleg“, weil die VBG-Schrift kein Portal-Werk ist). Könnte als eigenes Kürzel aufgenommen werden – **Entscheidung Moritz**.

## Veraltet / nicht übernommen
- **„Besondere Gefährdungen aus dem Umgang mit keramischen Massen sind zzt. nicht bekannt.“** (S. 10) – nicht übernommen: Quarzfeinstaub aus getrocknetem Ton ist heute als Gesundheitsgefahr anerkannt (Silikose, s. o.). Der Folgesatz steht deshalb ohne das anschließende „aber“: „Gefahren können durch sorglosen Umgang …“.
- **Glattbrand „Sie liegen zumeist bei mindestens 1140 °C.“** (S. 19) – nicht übernommen; für Schulen werden heute auch Fertigglasuren für niedrigere Brenntemperaturen angeboten. Übernommen ist der Satz davor: Temperatur nach Angabe auf der Glasurverpackung.
- **„Glühofen“** (S. 8, 17) im Wortlaut belassen (älterer Ausdruck für Brennofen).
- **Glasuren:** Die Liste der in Schulen verbotenen pulverförmigen Glasurbestandteile (Mangan, Cadmium, Cobalt, Nickel; S. 6, 18) nennt Blei nicht; S. 18 nennt Bleioxid aber als besonders giftig. Wörtlich übernommen; ob RiSU 2023 bzw. Landesrecht strenger sind (z. B. bleihaltige Glasuren generell), ist **nicht geprüft**.
- **Trockenes Beschleifen** (S. 11 „Beschleifen mit einem trockenen Schwamm oder feinem Schleifpapier“, S. 16 „Putzen mit Schleifpapier“) – wörtlich übernommen; widerspricht etwas dem heutigen Staubschutz. Im Abschnitt „Tonstaub und Hygiene“ (ohne Beleg) relativiert: nur wenig und möglichst feucht.
- Nicht übernommen (nicht grundschulrelevant): Feinbau/Schichtsilikate im Detail (S. 7), Feldspat als Flussmittel und Scherbenbildung (S. 8), Korngrößenabstufung/Schlüpfkornfraktion und Werkstoffaufbereitung (S. 9), Gießmasse mit Bohrmaschine anrühren (S. 10), Töpferscheibe im Einzelnen (Zentrieren, S. 11–12; Drehzahl/Leistung S. 20), Überformen und Einformen (Gipsformen, Ständerbohrmaschine; S. 12), Sprengformen (S. 13–14), Hauptformgebungsverfahren-Übersicht (S. 14), Sonderkeramik (S. 5), Literaturverzeichnis (S. 21).

## Druck- und Sachfehler in dgk
- S. 9: Porzellane „mehr oder weniger durchscheinend (opak)“ – „opak“ heißt undurchsichtig, widerspricht „durchscheinend“. Im Portal ohne „(opak)“ übernommen.
- Schreibweisen „Terrakotten“ (S. 5) und „Terracotta“ (S. 8) – beide wie im Original.
- S. 18 beginnt mit „Es dient …“ (bezogen auf die Kapitelüberschrift „Das Glasieren“) – unter der Überschrift „Glasieren“ wörtlich belassen.

## oot
- Lernaufgabe S. 32 vollständig unter Unterrichtsideen `### Aus der Handreichung [[oot 32]]`. Korrigiert (von Moritz bestätigt): Fächerbindung „Sachkunde“ → „Sachunterricht“, „SS“ → „Schülerinnen und Schüler“. Die eingerückten Spiele (Kugelbahnrennen, „Murmelspiele“, Boccia) stehen im selben Listenpunkt nach einem Doppelpunkt (Unterlisten werden flach dargestellt).
- Links übernommen: kidsnet.at (Seite „Ton“, existiert) und dji.de-PDF „Alles was rollt“ (Ideenheft, Kinder in Bewegung gGmbH Berlin, Juni 2008, existiert) – in der Lernaufgabe und unter „Bücher und Medien“.
- S. 42 nennt „Keramische Massen verarbeiten“ zweimal – im Portal einmal.
- `plan/WERKEN2_OFFEN.md` nennt die Tonkugel-Lernaufgabe noch als „kein passendes Thema“ – jetzt erledigt.

## Je Abschnitt

| Abschnitt | belegt | ohne Beleg |
|---|---|---|
| Sachinfo | Keramik – Begriffe und Produkte mit Tabelle (dgk 4–5), Werkstoff Ton, Magerung, Terracotta/Steingut/Steinzeug/Porzellan (7–8), Keramische Massen, Beschaffung, Lagerung, Spanndraht (9–10, 20), Werkzeuge und Geräte (dgk 20, swk 40), Sicherheitshinweise **vollständig** (alle 10 Punkte S. 6), Sicherheit beim Arbeiten und Brennen (10, 16–18, 20), Freiformung/Daumenschale, Aufbaumethode, Töpferscheibe (11–12), Gießen (13), Garnieren (14), Trocknen (16), Zustände des Tons (Tabelle aus 7–8, 13, 15–18), Engobieren (15), Rohbrand (17), Glasieren (18), Glattbrand und Nacharbeit (19–20), Ton im Fach Technik und Design (oot 18, 20, 40, 42) | Absatz fetter/magerer Ton (Begriffe stehen nicht im Handbuch), Tonstaub und Hygiene, Weitere Hinweise zum Formen (Tonkugel, **Plattentechnik**, **Schlicker**, Wandstärke), Ohne Brennofen |
| Typische Fehler | 5 Punkte wörtlich (dgk 9, 11, 16, 19) | Anritzen vergessen, eingeschlossene Luft, dicke Wände, zu nasse Hände |
| Für Kinder, Wortschatz, Differenzierung | – | eigene Formulierungen (Differenzierung mit Markierung) |
| Aufgaben | 8 Aufgaben, alle aus belegten Aussagen abgeleitet (Daumenschale oot 18; Lagerung dgk 9; Kugel oot 32; Trocknen dgk 8; Garnieren dgk 14; Zugluft dgk 16; feuchte Rohlinge dgk 16; Scherben nicht wasserdicht dgk 17–18) | – |
| Unterrichtsideen | Lernaufgabe Tonkugeln (oot 32) | Daumenschale als Schälchen, Abdrücke, Ton im Wandel der Zeit, Trocknen beobachten |

Hinweis: **Plattentechnik** und **Daumenschalentechnik** nennt nur oot (als Namen); dgk beschreibt die Daumenschale als „Freiformung“ und kennt keine Plattentechnik und keinen Schlicker. Beides ist deshalb „ohne Beleg“ beschrieben – ein Fachbuch zum Töpfern in der Grundschule würde hier helfen.

## Offene Entscheidungen
1. **Bereich:** `modelle` („Modelle und Fahrzeuge“) gewählt, weil Ton im Thüringer Lehrplan nicht vorkommt und die Werken-Bereiche den Thüringer Lernbereichen entsprechen. Stimmiger wäre ein eigener Bereich „Ton“ – technisch möglich (Eintrag in `FAECHER.werken.bereiche` in `js/app.js` und in `FAECHER` in `tools/bildindex.py`), ergäbe aber einen Reiter mit nur einem Thema. **Entscheidung Moritz.**
2. **Lehrplan:** Kein Thüringer Lehrplanpunkt nennt Ton; eingetragen sind die allgemeinen Kompetenzen (th26-we-g1 bis g4, th10-we-g1, th10-we-g3) und Perspektivrahmen pr-te-dah1, pr-nawi-tb1.
3. VBG-Schrift als eigene Quelle aufnehmen (für den Staub-Abschnitt)?
4. Status der DGUV 213-041 auf der DGUV-Seite selbst bestätigen.

## Entscheidungen (15.12.2026)
- Bereich bleibt `modelle` (eigener Reiter mit nur einem Thema lohnt nicht).
- Lehrplan: allgemeine Kompetenzen bleiben so.
- VBG-Schrift und DGUV-Status: siehe unten bzw. Bericht an Moritz.
- DGUV 213-041: wird von der DGUV weiter als 213-041 zum Download angeboten (publikationen.dguv.de/widgets/pdf/download/article/1398), kein Rückzug gefunden → bleibt Quelle; veraltete Stellen sind schon ausgelassen.
- VBG „Sicheres und gesundes Arbeiten in Töpfereien und Keramikwerkstätten“ (04/2026) soll Quelle für den Staub-Abschnitt werden; cdn.vbg.de ist gesperrt → Moritz lädt das PDF hoch.
