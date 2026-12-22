# Begleitmaterial der Zeitschriften

Stand 22. Dez. 2026 · fertig: Grundschule Deutsch 48–92 komplett (45 Hefte, 1133 Dateien, 728 MB) · Grundschule Mathematik 70–90 ohne 84 (20 Hefte, 536 Dateien, ca. 195 MB) · Grundschule Sachunterricht 91–106 ohne 97 (15 Hefte, 242 Dateien, ca. 350 MB).

## Entscheidungen
- Nur PDF (kein Word), Ton, kurze Erklärvideos und Bildpakete. Unterrichtsvideos mit erkennbaren Kindern bleiben draußen.
- Speicher: Cloudflare R2, Bucket `lernplattform-material`, Pfad `grundschule/material/<heft>/…` (10 GB frei) – keine weiteren privaten Repos.
- **Alles nur mit Code:** Der Bucket ist nicht öffentlich, der Worker `lernplattform-privat` gibt Dateien nur mit Schlüssel heraus. Auch Listen (`daten/heftmaterial/`) und Knöpfe gibt es nur in der geschützten Fassung.
- Knopf im Heft neben „Material zum Download“ (Variante A: Liste klappt auf), außerdem auf der Heftseite beim Beitrag. Beiträge ohne Kasten: Knopf oben rechts auf der ersten Seite (`ohne_kasten`).
- Ältere Hefte ohne PDF (48–70) als „nur Material“: eigene Zeile im Zeitstrahl, Klick auf den Beitrag öffnet die Liste, bei den passenden Themen und in der Suche, nicht im Literaturverzeichnis.
- Nicht massenhaft in Bausteine umwandeln; lohnende Kandidaten erst als Liste zeigen.

- Neue Heft-PDFs (noch nicht in `dateien/`) kommen ebenfalls nach R2 (von Moritz bestätigt, Dez. 2026), nicht mehr ins private Repo.
- Mathematik: Seiten im Dateinamen (`12-15_`) bestimmen den Beitrag; Kästen zählen ohne „M“, teils durch das ganze Heft.

## Neues Heft einbauen
1. ZIP in einen eigenen Ordner entpacken.
2. `python3 tools/heftmaterial/einbau.py gd-91 <ordner>` – ordnet zu, verkleinert (jede Seite wird mit dem Original verglichen), schreibt `lernplattform-privat/quellen/grundschule/heftmaterial/<heft>.json`. Meldungen mit „!“ von Hand klären, Titel ohne Kasten im Heft in der JSON sauber benennen (bleiben beim nächsten Lauf stehen).
3. Hochladen: `hochladen.py --schluessel` → angezeigte Prüfsumme als Secret `UPLOAD_HASH` beim Worker setzen → `hochladen.py <heft> …` → Secret wieder löschen. (Domain des Workers muss im Netzwerkzugriff erlaubt sein.)
4. `python3 tools/bauen.py`, beide Repos pushen.

## Heft ohne PDF („nur Material“)
`lernplattform-privat/quellen/grundschule/zeitschriften/<heft>.md` mit `nur: material` im Kopf, je Beitrag `## Bezeichnung | S. | Material`, `druck: 15–17` (`druck: -` = Seite unbekannt, Zahl dient nur zum Sortieren) und `themen:`. Kommt das Heft später dazu: Datei durch eine normale Heftdatei ersetzen (gleiche Seitenzahlen) und `einbau.py` neu laufen lassen – Titel und Dateien bleiben. In `heftmaterial/` liegen dazu `zuordnung.json` (Gruppe → Beitrag von Hand) und `auslassen.txt` (Dateien, die draußen bleiben).

## Offen
- Heft 75: dänische Tonaufnahme ist beim Verlag leer · Heft 58: Video zur Vorgangsbeschreibung (463 MB) zu groß zum Übertragen
- Liefert der Verlag noch: Mathematik 84 und 91, Sachunterricht 97, Kreativ Klasse 6|2025 und 5|2026, Fördermagazin, Grundschulmagazin 4/2021–3/2026
- Reihenfolge (von Moritz bestätigt): alle „nur Material“ (Mathematik 49–69, Sachunterricht 85–90 und 107–112, HTW, drei ältere Grundschulmagazin-Themen) → Jahreshefte Grundschulzeitschrift, Ratgeber „Studium, Unterricht, Berufsstart“ (in den Referendariat-Bereich), bildung+ lernen 2025
- Dateien liegen auf seinem PC unter `Downloads\Friedrich Verlag`

## Knöpfe im Heft (Regel, 22.12.2026)
Der Knopf steht immer am Materialkasten, nie irgendwo auf freier Fläche, solange es einen Kasten gibt. `einbau.py` sucht der Reihe nach: „Material zum Download“/„DOWNLOAD“ → „ZUM DOWNLOAD“ → „MATERIALPAKET“ → „MATERIAL“/„Download:“ → „der Zeitschrift.“ (mathe spezial). Erst wenn nichts da ist: freie Stelle auf der ersten Beitragsseite.
KreativKlasse hat eigene Anker (`ANKER_KK`): „Material zum Download:“ im Kreis → „Download zu diesem Beitrag“ → „Zusatzmaterial“ → „Material und Werkzeuge“ im Steckbrief.
Nach jedem Einbau alle Positionen ansehen (Ausschnitt je Knopf), nicht nur zählen.

## Neue Hefte mit Heft-PDF nur im Speicher
Heft-PDF mit `klein.pdf` nach `../lernplattform-material/<heft>/heft.pdf`, in `zeitschriften/<heft>.md` `pdf: material/<heft>/heft.pdf`. Titelseite: Seite 1 als PNG rendern und `bauen.py --bilder <heft>=<png>`.
Fertig: Grundschulmagazin 4–6/2026 (Material nur 4/2026, dort inkl. Sonderheft Sport; das KI-Plakat 006_M2 ist draußen).
Fertig: KreativKlasse 1/2024–6/2026 (14 Hefte, 65 Knöpfe, 113 Dateien, rund 410 MB). Draußen: KI-Blätter (Spinnennetz-Geschichte und -Anleitungen, Seifenblasen-Plakat und -Führerschein) und das Fingerstricken-Video (440 MB, zu groß zum Übertragen; die PDF-Anleitungen sind drin).
Fertig: Mathematik 49–69 „nur Material“ (21 Hefte, 168 Knöpfe, Cover aus dem Friedrich-Shop). Jahr: 49–51 = 2016, dann je 4 Hefte pro Jahr bis 69 = 2021.
Fertig: Sachunterricht 85–90 und 107–112 „nur Material“ (12 Hefte, 61 Knöpfe, 260 Dateien). Jahr: 85–88 = 2020, 89–90 = 2021, 107–108 = 2025, 109–112 = 2026. KI-Schaubilder und KI-Karten aus Jahreszeiten- und Migrations-Material entfernt, M1 Impulskarte (Migration) ausgelassen. „Für dich!“ und „Heimatliebe“ aus dem SU-Ordner gehören zu HTW.
Fertig: HTW Praxis „nur Material“ (18 Hefte 2021–2024, 81 Knöpfe, 99 Dateien, neue Reihe `htw`, Werken). Es fehlen dem Nutzer 3/2021, 3/2023 (kein Material vorhanden); Word-Datei Leporello weggelassen.
Fertig: Grundschulmagazin 1–3/2021 „nur Material“ (33 Knöpfe, 135 Dateien, mit Sonderbeilage Kunst in 2/21). Word-only nach PDF gewandelt; Faltbuch M2 und Einladung M4 (3/21) weggelassen (Layout zerfällt).
Fertig: Grundschulzeitschrift Jahreshefte 1/2025 und 2/2026 (neue Reihe `gsz`), bildung+ lernen 2025 und Ratgeber Referendariat (neue Reihe `bp`, Ratgeber zusätzlich im Referendariat unter „Vorbereitungsdienst“, nur mit Code). Heft-PDFs in R2; ohne Material-Dateien.
Fertig: Fördermagazin 1/2021–4/2026 (24 Hefte, 122 Knöpfe, 489 Dateien, 142 MB; 1/2021 und 3/2021 „nur Material“). Kasten „Material“ bzw. ab 2/2023 „MATERIALÜBERSICHT“ (`KOPF_FM`, `titel_fm`). Draußen: Matrix M2 aus 4/2025 (ChatGPT-Inhalt), EPUB aus 3/2025. Lesetheater 3/2024: Einzelsprecher je Leseteil als ZIP.
Fertig: Malkreuz-Forscher (Grundschulmagazin 2/2021, S. 16–18) in korrigierter Fassung beim Beitrag.
Fertig: Grundschulzeitschrift 329–341, 343, 345–348 (18 Heft-PDFs in R2, 239 Beiträge; Nummer im Zeitstrahl: 331 = Februar 2022, 6 Hefte im Jahr) und 321, 327 „nur Material“. Fehlen: 342, 344, Material zu den 18 Heften (falls vorhanden).
Fertig: bildung+ 2026 (spezial 1 und 2, postdigital 1, lernen 1; reine Werbebeiträge nicht aufgelistet).

Fertig: Grundschulzeitschrift 342 (Angst) und 344 (BNE); Material zu Mathematik 84.

Fertig: Material zu Mathematik 91 und Sachunterricht 97 (dort auch der reine Download-Beitrag „112“; Präsentation als PDF, ihre Tonspuren einzeln als Audio).

Fertig: Material zu Grundschulmagazin 4/2021–3/2026, 5 und 6/2026 (32 Hefte, rund 1.200 Dateien, 670 MB; Sonderhefte Kunst/Musik/Sport hängen am Eintrag „Sonderheft“ auf S. 1). Draußen: 3/2026 Gruppe 004 M1, M3, M4 (Tierdarstellungen mit KI) und ein Video in 6/2022 (junge Person erkennbar).

## Es fehlt noch (besorgt Moritz)
Material zu Grundschulzeitschrift 329–348, falls es welches gibt
