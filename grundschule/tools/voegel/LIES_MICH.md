# Vogelwerkstatt

**Die kleinen Bilder der Startseite rechnet seit dem 30.12.2026 `node ../vogel3d/blatt.js` aus demselben 3D-Modell, das man beim Heranzoomen sieht. Diese Werkstatt liefert dafür weiter die Beschreibungen der großen Vögel und die Liste der Bilder (`bilder.js`). `backen.js` und `wenden.js` zeichnen das alte Modell und überschreiben die neuen Bilder, also nicht mehr für Arten mit 3D-Modell benutzen.**

Baut Vögel als räumliche Modelle mit einzelnen Federn und zeichnet daraus die kleinen Bilder der Startseite (`js/szene-voegel.js`).
`motor.js` Modell und Zeichnen · `helfer.js` Flügelschlag · `bilder.js` welche Einzelbilder entstehen · `arten/<id>.js` je Art eine Beschreibung · `zeigen.js` ansehen · `backen.js` fertige Bilder für die App · `vergleich.py` Vergleichsfotos.

## Ansehen
```
export NODE_PATH=/opt/node22/lib/node_modules
node zeigen.js <id> /tmp/x.png            # Ruhe groß, Kopf nah, Flug, von oben/unten, unten rechts die Größe in der App
node zeigen.js <id> /tmp/x.png alle       # alle Einzelbilder, die in die App kommen
node zeigen.js <id> /tmp/x.png flug       # eine Haltung groß
node tafel.js /tmp/x.jpg <id> <id> …      # mehrere Arten nebeneinander
node probe.js /tmp/liste.js                # einzelne Ansichten nach eigener Liste, Aufbau steht in der Datei
python3 vergleich.py "Aythya fuligula (male)" 6   # Fotos einer Commons-Kategorie als Tafel in /tmp/ref/, nennt auch Unterkategorien
```

## Eine Art beschreiben
Maße in cm. Vogel schaut nach +x (rechts), oben +y, zum Betrachter +z. Stehende Vögel: Fußsohle bei y = 0. Schwimmende: Wasserlinie frei wählbar, `linie: y` angeben (Teil darunter ist unter Wasser, etwa das untere Drittel des Rumpfs).
- `kette`: Mittellinie von der Schwanzwurzel bis zur Kopfmitte `[x, y, Halbmesser, Breite]`. Breite = z zu y (1 = rund, Enten 1.2 bis 1.3, Kopf .85 bis .98). Sie bestimmt den ganzen Umriss. Letzter Punkt = Kopfmitte, dessen Halbmesser ist das Maß `kr` für Kopfangaben. `halsAb`, `kopfAb`: Nummer des Kettenpunkts (auch Bruch), ab dem der Hals beginnt sich zu drehen und ab dem der Kopf starr ist.
- `plus`: weich angesetzte Ellipsoide `[x, y, z, rx, ry, rz, k, minus]` (beidseitig): Stirn, Wangen, Brust, Haube. `k` = Weichheit in cm, `minus: true` trägt ab.
- `farbe(p)`: Farbe des Kleingefieders. `p.x, p.y, p.z` cm im Ruhezustand, `p.s` 0..1 entlang der Kette, `p.v` −1 Bauch .. 1 Rücken, `p.kx, p.ky, p.kz` Kopfkoordinaten (Mitte 0, 1 = Kopfhalbmesser), `p.kopf` 0..1, `p.w` Zufall 0..1, `p.r` weiches Rauschen. Rückgabe `"#rrggbb"` oder `{ c, saum: [farbe, breite .05–.3], muster: [farbe, art, wert], glanz: 0–2, l: Länge ×, b: Breite, heb: abstehend, kahl: true }`. `c` darf `(t, q) => farbe` sein (t 0..1 Wurzel–Spitze, q −1..1 quer).
  Muster-Arten: 1 Schaftstrich (wert = Breite), 2 Querbinden (Anzahl), 3 Spitze ab t, 4 Tropfenfleck (Größe), 5 Winkel (ab t), 6 eine Fahne, 7 feine Wellenlinien (Anzahl), 8 runde Perle auf einer Fahne, 9 rindenartiger Schaftstrich mit Querästen (Käuze).
- Hilfen für Zeichnungen in Kopf- oder Körperkoordinaten: `flaeche([[x,y],…], x, y, weichheit)`, `oval(cx, cy, rx, ry, x, y)`, `linie([[x,y],…], x, y, breite)` liefern 0..1; dazu `M(a, b, t)` mischen, `weich(a, b, x)`.
- `schwinge(g, i, n, seite)`: Farbe der großen Federn (gleiche Rückgabe). g: `HS` Handschwingen (i 0 = außen), `AS` Armschwingen, `TF` Schirmfedern, `HD` Handdecken, `GD`/`MD`/`KD` große, mittlere, kleine Decken, `SF` Schulterfedern, `ST` Steuerfedern (i 0 = Mitte); unten `UG`, `UM`, `UK` Unterflügeldecken. seite `"o"`/`"u"`.
- `fluegel` (angelegt): `schulter` = Bug, `spitze` = Spitze der Handschwingen, `hoehe`, `bogen` Wölbung nach oben, `schirm` Länge der Schirmfedern (0..1), `schulterfedern` 0..1.6 (wie weit sie den Flügel zudecken), `flanke` 0..0.4 (wie viel vom unteren Rand in den Flankenfedern steckt, bei Enten wichtig), `ende` Höhe an der Spitze.
- `offen`: `ort` Schulter [x,y,z] im Flug, `arm`, `hand` Knochenlängen, `hs` Längen der Handschwingen von außen, `tiefe` Länge der Armschwingen, `nAS`, `breite`, `winkel` [außen, innen, Verlauf], `finger` Anzahl gefingerter Schwingen, `unterdecke`. Spannweite = 2·(ort.z + arm + hand + ~hs) nachrechnen!
- `schwanz`: `ort`, `n`, `laengen` von der Mitte nach außen (so entsteht Gabel, Keil, runder Schwanz), `breite`, `ruhe` Fächerwinkel, `winkel` (+ = hängt), `spitz`, `locke(q)`.
- `schnabel`: `ort` in kr vom Kopfmittelpunkt, `winkel`, `laenge`, `form` Schnitte `[t, oben, unten, halbe Breite, Schnabelspalte]` in cm, `bogen`, `flach`, `farbe(t, h, z, ob)`. `auge`: `ort` in kr, `r` in kr, `farbe`, `ring`, `pupille`, `vor`. Der Shader zeichnet Irisfasern, Pupille, dunklen Irisrand, Lidschatten und Glanzpunkt. `auge.vorn: { hoch, aussen }` richtet beide Augen nach vorn (Eulen), dann ist `ort` = [seitlich, hoch]. `auge.lid: { farbe, oben, neig }` legt ein Oberlid darüber (`oben` = Unterkante des Lids, 0 Augenmitte bis 1 Oberrand, also kleiner = müder; `neig` Schräge). Ohne `lid` schaut der Vogel weit aufgerissen.
- `bein`: `ort` Hüfte (muss im Körper stecken), `lauf`, `dicke`, `zehe`, `farbe`, `hose`/`hoseFarbe`/`hoseFeder` befiederter Schenkel, `fuss` [x, 0], `neig`, `schwimm` Schwimmhäute.
- Schalter: `wasser` schwimmt, `gruendelt`, `taucht`, `sitzt`, `singt`, `kreist` (28 Bilder von unten), `gleiten` Flügelstellung im Segeln, `schlag` {amp, hub, falte}, `groesse` Pixel in der Ansicht.
- `haltungen`: `ruhe`, `flug`, nach Bedarf `sitz`, `schlaf`, `putzen`, `picken`, `gruendeln`, `tauchen`, `singen`. Angaben: `kette` (gleich viele Punkte `[x, y, r]`, nur die Form wird gebogen, der Kopf bleibt starr und waagerecht wie in Ruhe, `kopf` dreht ihn), `gier` (Kopf drehen, − = zum Betrachter), `nick` (+ = hoch), `roll`, `schnabel` Öffnung, `faecher`, `schwanz`, `beine: false`/`"flug"`, `fluegel`.
- Weibchen: zweites `art("<id>-w", { ...ARTEN.<id>, name: …, farbe, schwinge })` in derselben Datei.
- Kleider je Jahreszeit: `art("<id>-<kleid>", { ...ARTEN.<id>, … })`, beim Weibchen `<id>-w-<kleid>`, in `arten/<id>_<kleid>.js` (der Unterstrich sorgt dafür, dass die Datei nach `<id>.js` geladen wird). Namen: `winter` (Winterhalbjahr), `schlicht` (Sommer, vor allem Erpel) und `pracht` (wenn das gewöhnliche Bild das schlichte ist). Wann es getragen wird, steht in `kleider.json`: `"<id>": [{ "kleid", "wer": "m" | "w" | "" für beide, "monate": zwölf Ziffern ab Januar, "quelle": […] }]`, 0 nie, 1 Umfärbung (jeder Vogel an seinem eigenen Tag, der Anteil steigt oder fällt über den Monat), 2 alle. Fehlt das Bild, zeigt die App das gewöhnliche Kleid. Danach `daten_bauen.py`.
- Jungvögel: `art("<id>-jung", Vogel.jung(ARTEN.<id>, { … }))` in `arten/<id>_jung.js` (`/* braucht: <id> buntspecht_jung */`). Sie bekommen Rachen, helle Schnabelwinkel und die Bettelbilder `s5`, `x5` (weit offen), `x6` (weit offen, zum Betrachter), `x7` (zum Betrachter, Schnabel zu). Nicht in `daten.json` und `kleider.json`: Sie treten nicht von selbst auf.
- Küken der Watvögel: `arten/watvoegel_jung.js`, eigene Form mit Flaum (`wkueken`), Größe und Zeichnung je Art. Eigene Bilder: `j1` geduckt, `j2` sitzt, `j3`/`j4` Flügelchen oben und unten, `j5` bettelt. Ihre Altvögel haben `j2` (sitzt und wärmt, `HUDERT` in `bilder.js`), außer im Winterkleid. Gebacken sind nur die fünf Arten vom Strand, sie haben mehr Zwischenbilder (`FEIN`). Für die übrigen sechs liegt nur das Datenblatt bereit, beim Backen ohne Angabe ihre Blätter weglassen. In 3D: `tools/vogel3d`, `node gross.js <id>-jung`, dann `node einbauen.js <id>-jung`.
- `bein.vorn`: Winkel der Vorderzehen (Vorgabe drei, `[-.42, 0, .42]`).
- Sonderbilder: `bilder(liste) { return [...liste, { id: "x0", haltung, blick }] }`.

- Eulen: `eulengesicht(this, p, A, F0)` am Anfang von `farbe` zeichnet Schleier, Augenring, Brauen, Zügel und Rand aus feinen Federn, die vom Auge weg strahlen (Felder stehen über der Funktion). `eule()` benutzt es schon.
- Enten: `entenkopf(K, r, …)` liefert die Kopfform für `plus`, `entenschnabel(r, …)` den Schnabel mit geschwungener Oberkante. Beide in Kopfhalbmessern, Felder stehen über den Funktionen.
- Abgeleitete Arten: `arten/grundformen.js` hat Vorlagen (`watvogel`, `gans`, `moewe`, `seeschwalbe`, `weihe`, `eule`) und Helfer (`nach` und `skaliert` passen eine vorhandene Art auf eine andere Größe an, `zonen` und `schwingen` färben). Baut eine Datei auf eine andere Art auf, steht oben `/* braucht: <id> <id> */`, dann lädt `laden.js` diese zuerst.
- Freiwillig: `fluegel.frei` 0..1 wie weit der angelegte Flügel über den Rücken hinausragen darf (Vorgabe .28), `fluegel.aussen` cm: Schwingenspitzen liegen seitlich auf dem Schwanz statt dahinter (Greife), `schnabel.nase` [t, h, Größe] Nasenloch oder `false`, `bein.kralle` Farbe der Krallen, `haken: true` Unterschnabel endet vor dem Haken des Oberschnabels, `zusatz(v, h)` eigene Bauteile (Haube, Schmuckfedern). Schnabelspalt, weicher Rand des Kleingefieders und Zehenglieder macht der Motor von selbst.

## Gefieder, Licht und Eigenleben
- Der Motor zeichnet das Kleingefieder als feine Fasern, die an der Haut anliegen, verschattet Falten über ein Tiefenbild (`gross` am Netz gibt den Maßstab) und beleuchtet mit Sonne und Himmel. Schwarz glänzt nur bei hohem `glanz` bunt. Farbflecken mit harter Kante wirken durch die Fasern eckig: in `farbe` lieber `weich()` als eine Schwelle nehmen.
- In jeder Haltung möglich: `plustern` (0 glatt, 1 aufgeplustert), `wind` und `windzeit`, `lid` (0 offen, 1 zu), `schnabel`, `ast: { achse: [x, y, z], r, vor }` (Zehen greifen um einen Ast, `r` in cm). `auge.federring` zeichnet einen Ring aus Federchen.
- Aufplustern und Schütteln auf der Startseite: `p1 … p3` aus `s0`, bei Schwimmenden `w11 … w13` aus `w0`. `plustere()` in `js/szene-voegel.js` spielt sie ab, Anfang und Ende sind immer das Ruhebild. Bei Kälte (`KALT`) öfter.
- Aus der Nähe rechnet `js/nah-bild.js` dieselben Bewegungen im Vertex-Shader, `regung()` in `js/nah.js` sagt wann. Wer `VS` oder `FS` in `motor.js` ändert, muss das Heranzoomen mitprüfen, `nah-bild.js` setzt eigenen Code hinein.
- Säugetiere haben ihren eigenen Shader `FS_FELL` in `tools/tiere/motor.js` (`new Buehne(px, FS_FELL)`).

## Zwischenbilder
Zwischen zwei Haltungen überblendet die App nicht, sie zeigt echte Bilder aus dem Modell: `zwischen.js` biegt eine Haltung in die andere (Hals über Winkel und Längen, Flügel über `halbOffen` in `motor.js`), `bilder.js` legt sie als `ziel~1 … ziel~n` an. `WEGE` nennt für alle Arten Ausgangsbild und Anzahl, `EIGENE` für die Sonderbilder einzelner Arten. Eine Haltung in der Mitte des Wegs gibt `ueber` am Bild an (Kormoran `x0`). Dazu `f0h … f7h` (halbe Flügelschläge ab 42 cm), `a1 … a3` (Flügel anlegen nach der Landung), `s9` (Ansicht von vorn zum Umdrehen).
Beute: `FISCHT` in `bilder.js` nennt Art und Länge des Fischs, daraus entstehen `y0` bis `y5` und `F0 … F7` (Bedeutung steht dort). In einer Haltung heißt das `fisch: { cm, hin, bei }`.

## Wendebilder
(Gilt für `wenden.js`, das alte Modell. `blatt.js` rechnet die Wendebilder gleich mit.)
Im Flug zeigen die gewöhnlichen Bilder den Vogel von der Seite. Für Kurven rechnet `node wenden.js [art …]` je Art ein zweites Blatt `<id>-d.webp` mit dem ganzen Flügelschlag schräg, von hinten und von vorn, die Maße dazu stehen in `<id>-d.json`. Nach `backen.js` immer auch `wenden.js` für dieselben Arten laufen lassen, sonst wechselt der Vogel in der Kurve sein Aussehen. Eine Art braucht 10 bis 20 Sekunden, für alle am besten mehrere Aufrufe mit je einem Teil der Arten nebeneinander starten.

## In die App bringen
`node backen.js [art …]` legt `bilder/voegel/<id>.webp` (alle Einzelbilder), `<id>-p.webp` (großes Bild der Sammlung) und den Eintrag in `index.json` an, ohne Angabe für alle Arten (über eine Stunde, eine Art braucht 30 bis 70 Sekunden). Am schnellsten sind vier Aufrufe nebeneinander mit `SEITEN=1` und je einem Viertel der Arten, denn Seiten im selben Browser teilen sich ohne Grafikkarte einen Kern. Danach `python3 daten_bauen.py`: neue Arten brauchen einen Eintrag in `daten.json` und in `ORTE`. Dort steht auch, was für die Auftritte zählt: `see` und `wiese` 0 bis 3, `selten` (1 ab und zu, 2 Glücksfall), `trupp`, für die Küste `kueste` (0 bis 3 für Meer, Spülsaum, Strand, Düne, Salzwiese, Himmel) und `stufe` (1 oft bis 3 selten). `unsicher` nennt Angaben, die nicht in der Quelle stehen, sondern übliche Maße sind.
