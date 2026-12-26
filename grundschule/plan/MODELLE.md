# 3D-Modelle

Bewegliche Modelle für Themenseite, Tafel und Arbeitsblatt. Regel von Moritz (26.12.2026): wenig und kleiner Text, er soll nicht vom Modell ablenken. Erklärung und Quellen gehören hinter das kleine „i“.

## Wo sie auftauchen

- **Mediathek** auf der Themenseite: Knopf „3D-Modelle“ und Karten unter „Alles“ (`js/modelle.js`, `css/modelle.css`). 3D lädt erst beim Antippen.
- **Tafelkarte „Modell“** (`js/klasse/modell.js`), auch mehrfach in der Anordnung. Die Ansicht wird je Klasse gemerkt.
- **Tafelkarte „Thema“**, Reiter „3D“.
- **Arbeitsblatt**: Bild der gezeigten Ansicht mit Quelle, über `Fremdbild`.

- **Geteilter Link** (`modelle/zeigen/`): nur das Modell, bildschirmfüllend, ohne App, Tafel und Anmeldung. Knopf „Teilen“ in Mediathek und Tafelkarte, mit QR-Code.

Mit dem Stift hält das Abspielen an. Striche gehören zur gezeigten Ansicht und verschwinden, sobald sich das Modell ändert.

## Neues Modell

1. Ordner `modelle/<name>/` mit `<name>.js` (ES-Modul), `<name>.css`, `index.html`, `vorschau.webp` (960 × 540). Regeln für `html` und `body` nur in `index.html`, sonst treffen sie die ganze App. three.js kommt aus `modelle/three-klein.js`.
2. Eintrag in `LISTE` (`js/modelle.js`): Name, Suchwörter `w`, Quelle `bq`, Themen mit Startansicht (`null` = übliche Ansicht).
3. Das Modul bekommt `(feld, { stand, beiRege, beiRuhe })` und gibt zurück:

| Name | Zweck |
| --- | --- |
| `weg()` | alles freigeben |
| `lage()` | gezeigte Ansicht als einfaches Objekt, wird gespeichert und als `stand` wieder übergeben. Beim Lesen jeden Wert prüfen |
| `foto()` | Bild der Ansicht ohne Knöpfe als Blob |
| `halt()` | Abspielen anhalten |
| `aufgabe()` | nur mit `aufgaben`: Kennung der offenen Aufgabe, sonst leer |
| `fehler` | gesetzt, wenn das Gerät kein 3D kann |

**Teilen:** Das ganze Modell geht von selbst, ohne `aufgaben` auch mit der gezeigten Ansicht (`lage()` steht im Link). Einzelne Teile stehen als `aufgaben: [{ id, t }]` in `LISTE`; das Modul bekommt dann `nur: id` und lässt alle Wege zu anderen Teilen weg. Kennungen nicht mehr ändern, sie stehen in verschickten Links.

`beiRege()` meldet, dass es sich bewegt, `beiRuhe(lage)` jede neue Ansicht im Stillstand, auch nach Reglern und Schaltern.

Test: `node grundschule/tools/test/modelle_test.js` (Webserver auf Port 8765 im Repo-Ordner).

„Warum rot?“ in „Sonne, Erde und Mond“ (Zusammen, Mondfinsternis) öffnet `modelle/mondfinsternis` im selben Feld. Moritz wollte dafür kein eigenes Modell in der Liste (26.12.2026). `erde-mond.js` reicht `lage`, `foto`, `halt`, `beiRege` und `beiRuhe` weiter, die Werte stehen mit `rot…` im selben Stand.
