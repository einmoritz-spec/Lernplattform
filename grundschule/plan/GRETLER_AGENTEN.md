# Gretler „Tiere und Pflanzen am Wasser“ – gemeinsame Regeln für alle Teilaufträge

Mehrere Bearbeiter arbeiten **gleichzeitig** im selben Ordner `/home/claude/lernplattform/grundschule`. Deshalb:

- **Nur die Dateien anfassen, die dein Auftrag nennt.** Nie `tools/build.py`, `js/app.js`, `js/artenbrowser.js`, `css/*`, `daten/*` von Hand ändern, nie Dateien anderer Aufträge.
- **Kein `git commit`, kein `git push`, kein `git checkout`/`reset`/`stash`.** Zusammenführen und Pushen macht die Koordination.
- `python3 tools/build.py` darfst du zum Prüfen laufen lassen. Fehlermeldungen („!“) zu Dateien anderer Aufträge ignorieren – die sind gerade in Arbeit.
- Neue Bilder nur unter dem Ordner, den dein Auftrag nennt.

## Quelle
- Buch-PDF: `/mnt/user-data/uploads/Tiere_und_Pflanzen_am_Wasser__Gretler_.pdf`, Kürzel **`tpw`**. PDF-Seite = gedruckte Seite + 1. Lesen: `pdftotext -layout -f P -l P <pdf> -` (P = PDF-Seite).
- Artporträts: Text auf der geraden gedruckten Seite, Fotos auf der ungeraden Seite danach (Beleg immer `[[tpw 56–57]]`).
- Rohdaten aller 457 Porträts (Name, Latein, Kurzmerkmale, MERKMALE, VORKOMMEN, LEBENSWEISE, WISSENSWERTES): `/tmp/tpw_roh.json`. Achtung: bei Prachttaucher, Rothalstaucher, Falkenlibelle ist WISSENSWERTES verunreinigt – dort das PDF lesen.
- Vorher lesen: `plan/FACHBUCH_VORGEHEN.md`, `plan/GRETLER_PLAN.md` (Abschnitte 3, 6, 7, 8).

## Inhaltliche Regeln (streng)
- Fakten und Zahlen **genau** aus dem Buch, Sinn nie verändern, nichts dazuerfinden, nichts vereinfacht Falsches.
- **Eigene Worte**: keine Sätze aus dem Buch abschreiben oder nur umstellen. Kurz, klar, sachlich.
- Eigene Zusätze ohne Buchbeleg nur, wenn wirklich nötig (z. B. Sicherheit), und dann mit `[[ohne Beleg]]` markieren.
- Belege gebündelt hinter `###`-Überschriften bzw. am Absatzende: `[[tpw 12–13]]`, bei Gewässerfibel `[[gwf 72–73]]`. Seitenangaben immer gedruckte Seiten.
- Kindgerechte Teile (Felder in Steckbriefen, „Für Kinder“, Aufgaben): Klasse 3–4, keine Fachwörter ohne Erklärung (nicht: Pelagial, Neozoon, Eutrophierung, rhombisch …).
- Beispiele aus Alpen, Bodensee, Neusiedler See nicht als Normalfall für Hessen, Thüringen, Sachsen-Anhalt darstellen.
- Alles auf Deutsch, „S.“ statt „Seite“.
- Arten im Text verlinken mit `[[art Biber]]` bzw. `[[art Biber|Bibern]]` (öffnet den Steckbrief im Arten-Browser). Name genau wie im Buch/in `inhalte/arten/tpw/*.md`. Themen verlinken mit `[Text](#/thema/sachunterricht/<id>)`.

## Am Ende deines Auftrags
Schreib in deiner Abschlussmeldung kurz: welche Dateien du geändert/angelegt hast, alle `[[ohne Beleg]]`-Stellen, Widersprüche (Buch ↔ Gewässerfibel, Buch in sich), Druckfehler im Buch, was du bewusst weggelassen hast, offene Fragen. (Nicht selbst in `GRETLER_OFFEN.md` schreiben.)
