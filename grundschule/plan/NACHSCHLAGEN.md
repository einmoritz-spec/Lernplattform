# Nachschlagen (Duden-Bücher)

Stand 02.01.2027. Seite `#/nachschlagen/<Ansicht>/<Eintrag>`, nur mit Zugangscode.

- Ansichten: Wörter, Wortfelder, Verbformen, Grammatik, Rechtschreiben, Bilder. Code: `js/nachschlagen.js`, Aussehen: `css/nachschlagen.css`.
- Daten: dieselben wie im Arbeitsblatt-Editor (`AB.GWB`, `AB.WORTFELDER_GWB`, `AB.VERBFORMEN_GWB`, `AB.REGELN`, Merkwörter). Nichts doppelt pflegen.
- Nur im privaten Repo: `quellen/grundschule/nachschlagen.json` (Wortbilder `[Datei, Wort, Unterschrift, S., Breite, Höhe]`, Bilder zu den Regeln, Thema je Regelgruppe). `tools/bauen.py` legt daraus `daten/nachschlagen.json` in die geschützte Fassung.
- Wortbilder: `bilder/deutsch/duden/gwb/`, freigestellt, nur mit Code. Quellen mit Seite in `tools/bildquellen.json`.
- Gebeugte Formen führen zur Grundform (flog, Äpfel).
- Eingänge: Deutsch-Übersicht, Knopf im Kopf der Themen in `NACHSCHLAGEN_ORT` (js/app.js), Suche.
- PDFs: seit 02.01.2027 unter `buecher/` im privaten Repo, nicht mehr in Lernplattform-Dateien. Test: `tools/test/nachschlagen_test.js`.
