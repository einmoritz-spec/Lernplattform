# Friedrich Grundschulmagazin ins Portal

Stand 17. Dez. 2026 · 30 Hefte (4/2021 – 3/2026), 318 Beiträge. Moritz: „wirklich super einbauen, so dass ich die Hefte auch nutze“.

## Entscheidungen (Moritz, 17. Dez. 2026)

- Alle Hefte einbauen; die Friedrich-Jahreshefte „SCHÜLER“ bleiben draußen.
- KI im Heft (Ausnahme von seiner Regel, weil Friedrich gut recherchiert): Friedrich bleibt komplett, auch die betroffenen
  Beiträge, solange sie gut sind. Fundstellen: 1/24 S. 26 (Bildkarten „generiert mit KI“), 3/24 S. 2 (Foto), 1/25 S. 47 ff.
  (ChatGPT-Material), 2/25 S. 51, 6/25 S. 6–11 (Abb. ChatGPT), 1/26 S. 37 (Foto), 2/26 S. 40 (Bubble-Tea-Illustration),
  3/26 S. 16 (Mystery-Bildvorlage), 3/26 S. 19–21 (Bachtiere „erstellt mit ChatGPT/Gemini“).
  → Regel für uns: **KI-Bilder nie als Bild für Themen, Steckbriefe oder Bausteine übernehmen** (fachlich unsicher, z. B.
  Bachlarven). Die Beiträge selbst bleiben im Index und im Leser.
- Pro Fach ein kleiner Extrabereich für fachbezogene Beiträge ohne einzelnes Thema (Grundlagen, übergreifende Praxis).
- Jahresplan zeigt **nie ungefragt** Vorschläge; höchstens per Schalter (Standard aus).
- Druckseiten (Kopiervorlagen) in guter Qualität, die Hefte selbst stark komprimiert, Text suchbar.
- Hefte dürfen Sachinformationen der Themen anreichern (für die Sachanalyse), Bilder und Bausteine daraus, wo sinnvoll.

## Ablage

```
zeitschriften/gsm-JJJJ-N.md          Index je Heft (wie GM/GD/GS/FM) + neue Felder rubrik, ziele, kv; Kopf pdf:
zeitschriften/pdf/gsm-JJJJ-N.pdf     Lesefassung (tools: Bilder ≤750 px JPEG q55, sehr vektorlastige Seiten als JPEG 110 dpi
                                     mit unsichtbarer Textebene) – Text suchbar, „S.“-Links öffnen im eingebauten Leser
zeitschriften/kv/gsm-JJJJ-N.pdf      nur die Kopiervorlagen-Seiten aus dem Original (Druckqualität)
zeitschriften/volltext/gsm-…/        Volltext je Beitrag (tools/friedrich/extrahieren.py), wie bei den anderen Reihen
```

Index-Felder je Beitrag (`## Titel | Seite | Art | Klassen`):
- `rubrik:` Basisbeitrag · Unterrichtspraxis · Material kompakt · Kurzserie · DaZ · Digitale Bildung · Methodenkoffer · Praxisblog
- `themen:` Fachthemen und `didaktik:*` (neu: schulrecht, elternarbeit, begabung)
- `ziele:` weitere Orte – `fd:<fach>` Fach-Extrabereich, `kl:<kategorie>/<unter>` Klassenleben, `lv:<merkmal>` Maßnahme-Vorschlag
  in den Lernvoraussetzungen, `jk:<herbst|winter|fruehling|sommer|schulfeste>` Jahreskreis
- `kv:` gedruckte Seiten der Kopiervorlagen

Zuordnung Stand 17. Dez.: 318 Beiträge, alle mit Rubrik und Themen/Zielen (Quelle der Zuordnung: Titel, Untertitel, Vorspann).

## Schritte

- [x] 1. Index aller 30 Hefte (Titel, Seiten, Rubrik, Klassen, Autor:innen, Vorspann wörtlich, Themen, Ziele, KV-Seiten)
- [x] 2. Reihe „Grundschulmagazin“ in build.py/App, eingebauter Leser für die Lesefassung, neue Didaktik-Gruppe „Schule und Beruf“
- [x] 3. Lesefassungen ins Repo (127 MB, Kopiervorlagen-Seiten darin in Druckqualität, persönlicher Download-Vermerk mit IP-Adresse aus allen Heften entfernt)
- [x] 4. Volltext je Beitrag, alle 30 Hefte. Die Hefte 4–6/2021 (Randspalte außen mit Autor, Materialliste, Rubrik) laufen
       mit `--2021` in tools/friedrich/extrahieren.py (Rubrik-Ecke, Pastell-Kästen), Dachzeile → `untertitel:`, Vorspann →
       `:::einleitung`. Bekannter Rest: in einigen Beiträgen steht die letzte Zeile des Vorspanns als eigene „###“-Zeile
       (z. B. 5/21 S. 25, 6/21 S. 21) – stört nur in der Volltextansicht, die Hefte öffnen im Leser. KI-Beiträge (`ki:`) nicht in der Galerie.
- [x] 5. Fach-Extrabereich „Fachdidaktik“ (Reiter am Ende der Fach-Unterleiste): alle Friedrich-Beiträge mit `fd:<fach>`
       und Grundlagenbeiträge der Fachzeitschriften ohne einzelnes Thema – Mockup zuerst
- [x] 6. Klassenleben: „Aus den Zeitschriften“ auf jeder Kategorieseite; dazu eigene Einträge nach KLASSENLEBEN_FORMAT.md
       (Ich wünsche dir …, Bereit für den Tag, Mein Tag ist heute rosarot!, Wie geht es dir heute?, Morgen-Checkliste,
       Erzählkreis mit Abwechslung, Hörst du die Stille?, Klammerkarten, Tauschkarten, Zahlen mit dem Körper, Luftballon-Atmung,
       Holzhacker, Atmende Hände, Schüttelparty, Karneval der Tiere, Faschingspolonaise; ergänzt: Richtig oder falsch?, Flugreise).
       `quelle: gsm-2024-6 42` → „Quelle: Grundschulmagazin 6/24 S. 42“, der Link öffnet das Heft. Religiöse Teile (Gebete) bewusst weggelassen.
- [x] 7. (erster Schritt: „Zum Nachlesen“ unter Folgen) Lernvoraussetzungen: Maßnahme-Vorschläge mit „S.“ bei gesetzten Merkmalen (daz, lrs, rech, spf, konz, stark, neu)
- [x] 8. Jahresplan: Schalter „Vorschläge“ (aus) → kleiner Monatshinweis auf Jahreskreis-Einträge
- [x] 9. Themen angereichert (Mathe, Deutsch, Sachunterricht, Schulgarten, Werken): Sachinfo, typische Fehler und Ideen-Gruppe
       „Aus dem Grundschulmagazin“ mit Heft-Belegen `[[gsm-JJJJ-N S]]`. Regeln: steht dieselbe Info schon da, wird nur belegt bzw.
       ergänzt, nie doppelt; „ohne Beleg“-Stellen durch Heft-Aussagen ersetzt, wo das Heft sie trägt; Zuordnungen (`themen:`)
       beim Lesen korrigiert. Ein Beleg auf einen Beitrag, der dem Thema nicht zugeordnet ist, ist ein Build-Fehler (dann steht er
       auch in den Quellen). Im Themenkopf erscheinen die Hefte als Chip „Grundschulmagazin (n)“ mit Seiten.
- [x] 10. Bausteine aus Kopiervorlagen: bewusst **keine**. Die KV liegen in der Lesefassung meist zu zweit gedreht auf einer Seite;
       die Themen verlinken die KV-Seiten direkt („S. 41–46“ öffnet das Heft dort, z. B. Aus Fehlern lernen 1–3). Nachbauen
       widerspräche der Regel „Material nie nachbauen“; ein Pop-up aus Halbseiten lohnt den Zuschnitt nicht.
- [x] 11. Übrige Friedrich-Reihen: 154 Ziele (kl/lv/jk/fd) in /home/claude/gsm/ziele_andere.txt-Logik in die Hefte geschrieben; 32 GD-Beiträge mit falscher Startseite korrigiert (+ Volltext neu), Anzeige gd-77 S. 50 entfernt; Versatz GD 71, GS 92/94/96 korrigiert; Volltexte GM 75/79 und Grundschulmagazin 2021 (tools/friedrich/extrahieren.py --2021 + randspalte.py)
- [x] 9b. Übrige Reihen (GM, GD, GS, FM): Ideen-Gruppen „Aus Grundschule Mathematik/Deutsch/Sachunterricht“, „Aus dem Fördermagazin“ (aus den geprüften Kurztexten) und Fachwissen/typische Fehler aus den ergiebigsten Grundlagenbeiträgen mit `[[gm-85 4]]`-Belegen; offen: weitere Grundlagenbeiträge (meist Heft-Einführungen)
- [x] 10b. Übrige Reihen: KV sind dort Download-Material (nicht in den PDFs), „Im Heft“ nur Beilagen; FM-KV sind Diagnosebögen, Checklisten, Rollenkarten – ebenfalls keine Bausteine
- [x] 12. Rundgang angepasst (Heft-Chip, Ideen-Gruppe, Klassenleben), Screenshots, Push


## Heft-Belege (Syntax)

- Im Thema: `[[gsm-2022-5 7]]`, `[[gsm-2024-5 2–3]]`, mehrere Stellen `[[gsm-2024-5 3, 5]]` – auch für die anderen Reihen
  (`gm-`, `gd-`, `gs-`, `fm-`, `pg-`). Hover: Heft, Beitrag, Seite; Klick öffnet das Heft im Leser. In Entwürfen (planung-entwurf)
  wird daraus ein Kurzbeleg (APA/DIN) mit Eintrag im Literaturverzeichnis.
- Im Klassenleben: `quelle: gsm-2024-6 42` (auch gemischt: `quelle: mrdk 130; gsm-2024-5 41`).

## Widersprüche und Fehler in den Heften (nicht übernommen)

- 5/22 S. 19: Glücksrad „fünf Felder“, abgebildet sind sieben → im Thema als „Feldern in fünf Farben“.
- 6/23 S. 9: Paraffin als „CnHn“ – richtig CnH2n+2; Formel nicht übernommen.
- 6/25 S. 40: „Theta-Wellen“ als Begründung für Meditation – Wirkungsversprechen nicht übernommen (Regel Klassenleben).
- Zahlen, die veralten (Kinderarbeit, Rote Liste, KIM-Studie), nicht in die Sachinfo übernommen.
