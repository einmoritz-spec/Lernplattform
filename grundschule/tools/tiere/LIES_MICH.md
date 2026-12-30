# Säugetierwerkstatt

Baut Säugetiere als räumliche Modelle mit Skelett und Fell und zeichnet daraus die kleinen Bilder der Startseite (`js/szene-tiere.js`).
`motor.js` Modell, Haltungen, Gangarten · `bilder.js` welche Einzelbilder entstehen · `arten/<id>.js` je Art eine Beschreibung · `zeigen.js` ansehen · `backen.js` fertige Bilder für die App · Vergleichsfotos: `../voegel/vergleich.py`. Bühne und Farbhilfen kommen aus `../voegel/motor.js`, der Shader für Haare und Augen (`FS_FELL`) steht am Ende von `motor.js`. `js/nah-bild.js` ersetzt darin beim Heranzoomen `void main(){` und die Schlusszeile und benutzt `f`, `N` und `c`: Diese drei Namen und die Schlusszeile so lassen. Vorbild für eine Art: `arten/reh.js`.

## Ansehen
```
export NODE_PATH=/opt/node22/lib/node_modules
node zeigen.js <id> /tmp/x.png            # Ruhe groß, Kopf nah, vorn, hinten, Gangarten, Haltungen, App-Größe
node zeigen.js <id> /tmp/x.png <haltung>  # eine Haltung groß aus drei Richtungen
node zeigen.js <id> /tmp/x.png alle       # alle Einzelbilder
node zeigen.js <id> /tmp/x.png kopf       # Kopf von der Seite, schräg und vorn, dazu der Körper: damit neben Fotos legen
```

## Eine Art beschreiben
Maße in cm, Boden y = 0, das Tier schaut nach +x (rechts), zum Betrachter +z. Alles, was z > 0 hat, wird gespiegelt. Am besten die Umrisse an einem Seitenfoto abmessen (Schulterhöhe als Maßstab).
- `laenge` Kopf-Rumpf-Länge ohne Schwanz (bestimmt die Größe in der App), `weich` cm, wie weich Rumpf, Hals und Schenkel ineinanderlaufen (etwa 4 % der Länge), `kopfWeich`, `kopfMass` Halbmesser des Schädels (Maß für kx, ky, kz).
- `gelenke`: Drehpunkte `becken`, `lende`, `brust`, `hals` (Liste, zwei reichen), `kopf`, `kiefer`.
- `rumpf`, `hals`, `kopf`, `kiefer`: Ketten `[x, y, Halbmesser, Breite]` (Breite = z zu y, 1 = rund), jede mindestens drei Punkte, von hinten nach vorn. Die Ketten bestimmen den Umriss.
- `vorn`, `hinten`: `p` genau fünf Punkte `[x, y, z, Halbmesser, Breite]`: Schulter/Hüfte, Ellbogen/Knie, Handwurzel/Sprunggelenk, Fessel/Zehengrund, Fußspitze. Punkt vier und fünf liegen bei Pfotentieren fast am Boden (Halbmesser = Höhe über dem Boden). `huf: { lang, breit, hoch, farbe }` nur bei Klauen. `grenze` (46) = so weit dreht sich Oberschenkel oder Oberarm höchstens gegen die Ruhe, in Grad. Das Knie zeigt nach vorn, Ellbogen und Sprunggelenk nach hinten. `pfote: { zehen, lang, breit, hoch, kralle, farbe }` baut Zehen und Krallen (ohne Angabe aus der Fußdicke), `pfote: null` lässt sie weg (Flossen, Igel). Beine nach `p.y` färben, nicht nach `p.u`: Muskeln aus `plus` haben immer u = .5, sonst entstehen harte Kanten.
- `schwanz: { p: [[x, y, Halbmesser], …] }` vom Ansatz zur Spitze. `plus`: Ellipsoide `[knochen, x, y, z, rx, ry, rz, weich, minus]` für Muskeln, Wangen, Stirn (Knochennamen: becken, lende, brust, hals0, hals1, kopf, vl0–vl3, hl0–hl3, schwanz0 …).
- `haar`: `laenge` cm, `dichte`, `teile` Faktor je Körperteil. `strich(p)` Zusatzrichtung des Fells `[x, y, z]`, etwa `[0, -.5, 0]` für hängende Haare.
- `farbe(p)`: `p.teil` (rumpf, hals, kopf, kiefer, vorn, hinten, schwanz), `p.u` 0..1 entlang des Teils, `p.x, y, z` cm in Ruhe, `p.v` −1 Unterseite .. 1 Oberseite, `p.kx, ky, kz` ab dem Gelenk `kopf` in `kopfMass`, `p.r`, `p.r2` weiches Rauschen, `p.w` Zufall je Büschel. Rückgabe Farbe oder `{ c, l Länge ×, b Breite, heb Abstehen (.14), wirr, spitze Farbe der Haarspitzen, glanz, kahl }`. Hilfen: `M(a, b, t)` mischen, `weich(a, b, x)`, `oval(cx, cy, rx, ry, x, y, w)`, `flaeche(P, x, y, w)`, `linie(P, x, y, b)`.
- `ohr`: `ort`, `laenge`, `breite`, `winkel` nach hinten, `aus` nach außen, `dreh` wohin die Muschel zeigt (0 vorn, 90 Seite), `bauch`, `rund`, `tief`, `pinsel`, `haare`, `farbe(t, x, innen, w)`. `auge`: `ort` [x, y], `r`, `farbe`, `ring`, `pupille`, `hoch` (Höhe zu Breite, über .84 wird das Auge rund ohne Lidwinkel), `schraeg`, `schlitz`, `vorn` (dreht den Blick nach vorn, 0 bis .7), `vor`. `maul`: entsteht von selbst aus der Kette `kiefer`; `false` schaltet es ab, `{ weit }` macht es länger oder kürzer, `{ p: [[x, y, phi], …], r }` legt es genau fest (phi 0 = Mitte vorn, 90 = Seite). `nase`: `ort`, `r` [x, y, z], `winkel`, `farbe`, `keil` (unten schmaler), `lochz`, `lochy` Lage der Nasenlöcher. `geweih`: Liste von Stangen `{ p: [[x, y, z, r], …], farbe(u, rauschen) }`. `zusatz(tier)` eigene Bauteile (`tier.rohr(P, [[knochen, 1]], farbe, 5, glanz, seite)`, `tier.netz`, `tier.feder`).
- `haltungen`: `ruhe` (nur der Stand der Beine, gegenüberliegende etwas versetzen) und weitere: `x, y, nick, lende, brust, hals […], kopf, gier` (− = Kopf zum Betrachter), `schief, kiefer, schwanz` Zahl oder Liste, `schwanzGier, ohr [hinten, außen], ohrR`, Beine `vl, vr, hl, hr` (l = vorn im Bild) entweder `{ x, y, mf, hu }` (Fuß verschieben, der Rest folgt) oder `{ frei: [vier Winkel gegen Ruhe] }` (liegen, sitzen). Grad, + = gegen den Uhrzeiger. Kein Fuß unter dem Boden, nichts schwebt.
- `wege: { ziel: [ausgang, zahl] }` Zwischenbilder. `gang: { schritt | trab | galopp | sprung: { schritt cm Fußweg am Boden, hub, hinten, vorn Versatz, beuge, biegen, wippe, basis Haltung } }`. `portraet: { haltung, gier }` für das große Bild.
- Varianten: `tier("<id>-w", { …ART, … })` für Weibchen, `-jung` für Jungtiere, `-winter` für das Winterkleid (kombiniert: `<id>-w-winter`).

## In die App bringen
`node backen.js [art …]` legt `bilder/tiere/<id>.webp`, `<id>-p.webp` und den Eintrag in `index.json` an. `index.json` nie von Hand mischen.

## Abgeleitete Arten

`arten/masse.js` stellt `masse(blatt, s)` bereit: ein fertiges Datenblatt samt Farbe, Haltungen und Schritten auf andere Größe bringen. So entstehen Steinbock (aus der Gämse), Schneehase (aus dem Feldhasen) und Schneemaus (aus dem Feldhamster). Die Dateien laden nach Namen sortiert, die Vorlage muss also im Alphabet davor stehen.
