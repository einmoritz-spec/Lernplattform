# Zaunkönig (Entwurf)

Ein einzelner Vogel, von Grund auf neu, unabhängig von `tools/voegel/`. Er wird live gerechnet (WebGL 2, ohne Fremdbibliothek) und lässt sich deshalb aus jeder Richtung zeigen. In der App ist er noch nicht eingebaut.

| Datei | Zweck |
|---|---|
| `form.js` | Körper als verschmolzene Ellipsoide, setzt rund 7700 Federn mit Farbe, Wuchsrichtung und Bänderung. `node form.js` schreibt `zaunkoenig.bin` |
| `federbild.py` | zeichnet das Federbild mit einzelnen Federästen, schreibt `federn.webp` |
| `zaunkoenig.js` | Zeichnen: `Zaunkoenig.bild(gl, bin, federbild)`, `.haltung()` |
| `verhalten.js` | Bewegung: `Zaunkoenig.leben(saat)`, `.weiter(sekunden)`, `.tu("singen")` |
| `buehne.js`, `vorschau.html` | Vorschau mit Stamm, Kamera, Knöpfen und Messung. Über einen lokalen Server öffnen |

- Nichts stammt aus einem Foto. Fotos dienten nur zum Vergleichen und liegen nicht im Repo.
- Maße in cm, Blick nach +x. Jedes Gelenk ist eine Zahl in `haltung()`.
- Sparen: `B.dichte` (1 bis 0,45) zeichnet weniger, dafür breitere Federn. Die Vorschau senkt unter 50 Bildern je Sekunde erst die Auflösung, dann die Dichte.
- Die Federn brauchen Kantenglättung (`antialias: true`), sonst flimmern sie.
- `form.js` neu laufen lassen, sobald sich Form oder Farbe ändert.
