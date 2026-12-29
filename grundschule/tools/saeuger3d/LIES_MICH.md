# Säugetiere in 3D

Vorlage ist der Waschbär. Anders als die Vögel aus Federn: ein geschlossener Körper mit Knochen, darüber Fellbüschel. Live gerechnet mit WebGL 2, ohne Fremdbibliothek. In der App noch nicht eingebaut.

| Datei | Zweck |
|---|---|
| `arten/<id>.js` | Datenblatt: Gelenke, Körperteile, Fellfarben, Ohr, Auge |
| `form.js` | verschmilzt die Teile zu einem Netz, setzt die Fellbüschel, schreibt `daten/<id>.bin` (`node form.js waschbaer`) |
| `../../js/saeuger3d-knochen.js` | Haltung und Knochen, die Beine werden zum Fußpunkt gelöst |
| `../../js/saeuger3d.js` | Zeichnen: `Saeuger3D.bild(gl, bin)` |
| `../../js/saeuger3d-leben.js` | Bewegung: `Saeuger3D.leben(saat, { art, geruest })` |
| `buehne.js`, `vorschau.html` | Vorschau am Bach |
| `pruefen.js` | Prüftafel von allen Seiten |
