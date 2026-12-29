# Fernglas von hinten rendern

Erzeugt die drei Ebenen `fernglas-hinten.webp`, `-mitte.webp`, `-vorn.webp` und
`fernglas.json` in `../../bilder/nah/`.

    cd grundschule/tools/fernglas
    npm install          # three und three-mesh-bvh (node_modules nicht einchecken)
    node rendern.js      # braucht Playwright mit Chromium, dauert ca. 1 Minute

Module woanders installiert? `MODULE_PFAD=/pfad/node_modules node rendern.js`

- `modell.js`: Geometrie (Augenmuscheln, Gehäuse, Brücke, Fokusrad, Rohre)
- `szene.js`: Licht, Materialien, Linse, Verschattung, Kamera, Ausgabe
- `rendern.js`: startet den Browser und schreibt die Dateien

## Einbau

Alle drei Bilder sind gleich groß und deckungsgleich: in der Reihenfolge hinten,
mitte, vorn übereinanderlegen. Für die Parallaxe um `fluchtpunkt` skalieren
(liegt oberhalb des Bildes, y ist negativ). `abstand` ist der mittlere
Kameraabstand je Ebene in Szeneneinheiten: kommt die Kamera um `d` näher,
skaliert eine Ebene mit `abstand / (abstand - d)`. `okulare` gibt Mitte und
Radius der Augenmuschel-Öffnungen in Bildpixeln an.

Achtung: Die Kamera steht über der Achse. Beim Skalieren um den Fluchtpunkt
wandern die Okulare nach unten aus dem Bild. Damit sie am Ende den Bildschirm
abdecken, die Gruppe zusätzlich nach oben schieben, bis der Punkt zwischen den
Okularen (x 600, `okulare[].y`) in der Bildschirmmitte liegt.
