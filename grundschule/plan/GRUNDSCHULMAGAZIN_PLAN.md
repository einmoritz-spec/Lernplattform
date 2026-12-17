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
- [x] 4. Volltext je Beitrag ab 1/2022 (285 Beiträge). Offen: Hefte 4–6/2021 haben ein anderes Layout (Randspalte) – Volltext
       zerfiel, daher vorerst ohne Volltext (Pop-up zeigt Vorspann + „Im Heft lesen“). KI-Beiträge (`ki:`) nicht in der Galerie.
- [x] 5. Fach-Extrabereich „Fachdidaktik“ (Reiter am Ende der Fach-Unterleiste): alle Friedrich-Beiträge mit `fd:<fach>`
       und Grundlagenbeiträge der Fachzeitschriften ohne einzelnes Thema – Mockup zuerst
- [~] 6. (erster Schritt: „Aus den Zeitschriften“ auf jeder Kategorieseite) Klassenleben: Einträge aus „Material kompakt“, Praxisblog, Methodenkoffer (Rituale, Entspannung, Warm-ups,
       Jahreskreis) nach KLASSENLEBEN_FORMAT.md – wörtlich aus dem Heft, mit Tafelansicht
- [x] 7. (erster Schritt: „Zum Nachlesen“ unter Folgen) Lernvoraussetzungen: Maßnahme-Vorschläge mit „S.“ bei gesetzten Merkmalen (daz, lrs, rech, spf, konz, stark, neu)
- [x] 8. Jahresplan: Schalter „Vorschläge“ (aus) → kleiner Monatshinweis auf Jahreskreis-Einträge
- [ ] 9. Sachinformationen der Themen aus den Basisbeiträgen anreichern (mit „S.“-Beleg, wörtlich/sinngetreu)
- [ ] 10. Bausteine aus geeigneten Kopiervorlagen (nur was als Arbeitsblatt wirklich genutzt wird), Original-KV als Material
- [ ] 11. Prüfung der übrigen Friedrich-Reihen: Fach-Extrabereich, Klassenleben-/LV-Ziele nachtragen, Volltext-Rest (31 Beiträge)
- [ ] 12. Rundgang anpassen, Screenshots, Push
