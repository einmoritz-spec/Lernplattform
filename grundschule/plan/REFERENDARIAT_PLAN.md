# Referendariat – Unterlagen und Einfluss auf die Planungswerkzeuge

Stand 17. Dez. 2026. Quelle: Drive-Ordner mit Planungsunterlagen des Staatlichen Studienseminars Erfurt (Lehramt Grundschule),
geteilt von Emily. Moritz beginnt den Vorbereitungsdienst erst im Winter 2027 – Termine und Fristen in den Dokumenten sind egal.

## Vorgaben von Moritz
- Alles hochladen (Repo öffentlich, ausdrücklich erlaubt), im Burger-Menü unter „Referendariat“ sortiert, im eingebauten Leser nutzbar.
- Nichts mit Emilys Namen hochladen. Zwei Formulare waren mit ihrem Namen ausgefüllt (Einwilligung Foto/Ton/Video,
  Handeln nach § 13) – sie gehen nur als geleerte Formulare (Feldwerte entfernt, geprüft) ins Repo.
- Komprimieren wie bekannt (tools/pdf_klein.py), ausfüllbare Formulare nie komprimieren und ausfüllbar lassen.
- Nur das in die Werkzeuge übernehmen, was die Stunden- oder Jahresplanung konkret verbessert; dort klein und minimalistisch
  mit „S.“-Link auf die Seite der Datei verweisen. Auch Begriffe aus Tänzer u. a. (GUS) dort verlinken, wo sie genutzt werden.
- Später sollen die Unterlagen auch beim Orga-Papierkram helfen – jetzt noch nicht.

## Umsetzung
- Dateien: `referendariat/<slug>.pdf` (Word-Vorlagen als .docx), Liste: `daten/referendariat.json`
  (Kategorien, Einträge mit Titel, Seiten, ausfüllbar), dazu je Eintrag ein Literatur-Eintrag `ref-<slug>` (reihe „ref“) in
  `daten/literatur.json`, damit `data-buch="ref-…|S"`-Links überall mit dem Leser gehen. Die Info-Literaturliste blendet reihe „ref“ aus.
- Seite `#/referendariat` (Burger-Menü). Formulare: Knopf „Ausfüllen“ öffnet das Original-PDF im Browser.

## Erkenntnisse für die Planung (Studienseminar Erfurt)
- Entwurf (ref-entwurf-anforderungen): Deckblatt, Gliederung, Analyse relevanter Lernvoraussetzungen, Sachanalyse,
  Didaktische Reduktion, Methodische Entscheidung, Zielformulierung, Unterrichtsverlauf, Literatur (DIN 1505 – umgesetzt in js/din.js, im Export-Fenster wählbar, Standard bei „Studienseminar“),
  Eigenständigkeitserklärung (Wortlaut S. 4), Anlagen. Arial 12 pt, Blocksatz, 1,5-zeilig, 8–12 Seiten ohne Anlagen.
- Lernvoraussetzungen: Situation der Klasse; fachliche und methodische Voraussetzungen je Sach-, Methoden-, Selbst- und
  Sozialkompetenz als „Anforderungen, die die Stunde stellt“ ↔ „Entwicklungsstand der Mehrheit“; Abweichungen nach oben und
  unten als Tabelle mit Maßnahmen; Namen verschlüsselt (Nr., im Beispielentwurf S1, S2 …); organisatorische Voraussetzungen.
- Ziele: Lernbereich(e) mit Lehrplanseite (Deutsch zwei), Mathe zusätzlich allgemeine mathematische Kompetenzen, Hauptziel,
  Teilziele „Der Schüler kann …“ mit Kompetenzzuordnung (SaKo, MeKo, SeSoKo), eine SaKo zwingend.
- Verlauf: Zeit | Artikulation (mit TZ) | Lehrer-/Schülertätigkeit | Bemerkungen | Medien und Material.
- Didaktische Reduktion: Einordnung der Stunde als Tabelle (Stunde mit Datum | Thema und Funktion), Prüfungsstunde hervorgehoben.
- Reflexion (Reflexionstabelle 2): Eindruck, Lernziele einzeln mit Erfüllung, Beobachtungen/Ursachen/Alternativen,
  Abweichungen von der Planung, Fazit.
- Jahresplanung (HSK-Fachseminar): Langzeitplanung = Stoffverteilungsplan; ein Anstrich im Lehrplan ist nicht eine Stunde.
