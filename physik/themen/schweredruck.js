import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const GEF = `<svg viewBox="0 0 360 190" font-size="14" fill="var(--text)">
<path d="M30 70H80V140H130V70H146L156 140H204L214 70H230V140H278Q262 110 290 90V70H320V90Q348 110 330 140V165H30Z" fill="var(--z-wasser)"/>
<path d="M30 25V165H330V140Q348 110 320 90V25M80 25V140H130V25M146 25L156 140H204L214 25M230 25V140H278Q262 110 290 90V25" fill="none" stroke="var(--text)" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M15 70H345" stroke="var(--z-blau)" stroke-width="2" stroke-dasharray="6 5" fill="none"/>
<text x="180" y="185" text-anchor="middle">überall gleiche Höhe</text></svg>`;
export default {
  einstieg: 'Beim Tauchen drückt es schon in wenigen Metern Tiefe auf die Ohren. Und auch an Land liegt ständig ein Druck auf dir, den du gar nicht bemerkst.',
  abschnitte: [
    { titel: 'Schweredruck im Wasser', teile: [
      'Wasser hat eine Gewichtskraft. In der Tiefe lastet deshalb das Wasser darüber auf allem, was sich dort befindet. Den Druck, der so durch das eigene Gewicht einer Flüssigkeit entsteht, nennt man **Schweredruck**.',
      { art: 'formel', tex: 'p = \\rho \\cdot g \\cdot h', groessen: [['p', 'Schweredruck', 'Pa'], ['\\rho', 'Dichte der Flüssigkeit (sprich: rho)', 'kg/m³'], ['g', 'Ortsfaktor, etwa 10 N/kg', 'N/kg'], ['h', 'Tiefe unter der Oberfläche', 'm']] },
      'Für Süßwasser mit $\\rho = 1000\\,\\text{kg/m}^3$ ergibt sich eine einfache Regel: **Je 10 m Tiefe nimmt der Druck um etwa 1 bar zu.**',
      { art: 'beispiel', aufgabe: 'Wie groß ist der Schweredruck in 3 m Tiefe in einem Schwimmbecken?', schritte: ['$p = \\rho \\cdot g \\cdot h$', '$p = 1000\\,\\frac{\\text{kg}}{\\text{m}^3} \\cdot 10\\,\\frac{\\text{N}}{\\text{kg}} \\cdot 3\\,\\text{m} = 30\\,000\\,\\text{Pa}$', '$30\\,000\\,\\text{Pa} = 0{,}3\\,\\text{bar}$'] },
      'Wie jeder Druck in einer Flüssigkeit wirkt auch der Schweredruck nach allen Seiten: von oben, von unten und von der Seite.',
      { art: 'bild', src: 'bilder/schweredruck.webp', breit: 550, alt: 'Hohe, gebogene Staumauer aus Beton zwischen bewaldeten Berghängen.',
        unterschrift: 'Die Staumauer Contra im Tessin: Hinten staut sie den See. Nach unten nimmt der Schweredruck zu, deshalb ist die Mauer am Fuß viel dicker als oben, und ihr Bogen leitet die Kraft in die Felswände.',
        quelle: { titel: 'BarrageDeContra', urheber: 'Audrix', lizenz: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:BarrageDeContra.JPG', aenderung: 'verkleinert' } },
    ] },
    { titel: 'Nur die Tiefe zählt', teile: [
      'Der Schweredruck hängt von der Tiefe und von der Dichte der Flüssigkeit ab. Die Form des Gefäßes und die Wassermenge spielen keine Rolle. In einem dünnen Rohr ist der Druck in 1 m Tiefe genauso groß wie in einem See.',
      { art: 'irrtum', falsch: 'In einem großen See ist der Druck in 2 m Tiefe größer als in einem kleinen Becken, weil mehr Wasser da ist.', richtig: 'In beiden ist der Druck gleich. Es kommt nur darauf an, wie tief die Stelle unter der Oberfläche liegt.' },
      'Deshalb steht das Wasser in **verbundenen Gefäßen** überall gleich hoch. Wäre es in einem Teil höher, wäre der Druck darunter größer und das Wasser würde in die anderen Teile fließen.',
      { art: 'bild', svg: GEF, breit: 420, alt: 'Vier unten verbundene Gefäße verschiedener Form. Das Wasser steht in allen gleich hoch.', unterschrift: 'Verbundene Gefäße' },
      'Beispiele sind die Gießkanne, der Geruchsverschluss unter dem Waschbecken und die Schlauchwaage, mit der man auf dem Bau gleiche Höhen überträgt.',
    ] },
    { titel: 'Gesamtdruck unter Wasser', teile: [
      'Über dem Wasser liegt noch die Luft, und auch sie drückt. In der Tiefe wirken deshalb zwei Anteile zusammen: der **Luftdruck** und der Schweredruck des Wassers. Zusammen ergeben sie den **Gesamtdruck**.',
      { art: 'formel', tex: 'p_\\text{gesamt} = p_\\text{Luft} + \\rho \\cdot g \\cdot h', groessen: [['p_\\text{Luft}', 'Luftdruck, am Meer etwa 1 bar', 'Pa, bar'], ['\\rho \\cdot g \\cdot h', 'Schweredruck des Wassers', 'Pa, bar']] },
      { art: 'modul', laden: () => import('../module/schweredruck-tauchen.js'), titel: 'Abtauchen mit der Druckdose', text: 'Ziehe die Messdose nach unten. In welcher Tiefe ist der Gesamtdruck doppelt so groß wie an der Oberfläche? Gerechnet wird mit g = 10 N/kg.' },
      { art: 'tabelle', titel: 'Süßwasser', kopf: ['Tiefe', 'Schweredruck', 'Gesamtdruck'], zeilen: [['0 m', '0 bar', '1 bar'], ['10 m', '1 bar', '2 bar'], ['20 m', '2 bar', '3 bar'], ['30 m', '3 bar', '4 bar']] },
    ] },
    { titel: 'Luftdruck', teile: [
      'Die Erde ist von einer viele Kilometer hohen Lufthülle umgeben. Du lebst am Grund dieses Luftmeeres. Der **Luftdruck** ist der Schweredruck der Luft. Auf Meereshöhe beträgt er im Mittel 1013 hPa, also rund 1 bar. Das sind etwa 10 N auf jeden Quadratzentimeter.',
      'Du spürst ihn nicht, weil der Druck in deinem Körper genauso groß ist. Ändert sich der Außendruck schnell, etwa in der Seilbahn, merkst du den Unterschied im Ohr.',
      { art: 'tabelle', titel: 'Luftdruck in verschiedenen Höhen (gerundete Mittelwerte)', kopf: ['Ort', 'Höhe', 'Luftdruck'], zeilen: [['Meer', '0 m', '1013 hPa'], ['Brocken', '1141 m', 'etwa 880 hPa'], ['Zugspitze', '2962 m', 'etwa 700 hPa'], ['Mount Everest', '8849 m', 'etwa 330 hPa']] },
      'Weil Luft sich zusammendrücken lässt, ist sie unten dichter als oben. Deshalb nimmt der Luftdruck mit der Höhe nicht gleichmäßig ab, und die Formel $\\rho \\cdot g \\cdot h$ passt nicht für die ganze Lufthülle.',
      'Gemessen wird der Luftdruck mit dem **Barometer**. Im Dosenbarometer sitzt eine fast luftleere Blechdose, die bei höherem Druck etwas eingedrückt wird. Ein Zeiger macht das sichtbar. Das Wetter ändert den Luftdruck um einige Hektopascal.',
    ] },
    { titel: 'Was der Luftdruck kann', teile: [
      'Otto von Guericke, Bürgermeister von Magdeburg, setzte im 17. Jahrhundert zwei hohle Halbkugeln aus Metall aufeinander und pumpte die Luft heraus. Zwei Gespanne aus Pferden konnten sie nicht auseinanderziehen. Innen fehlte die Luft, und von außen presste der Luftdruck die **Magdeburger Halbkugeln** zusammen.',
      { art: 'liste', punkte: ['Beim Trinken mit dem Halm verringerst du den Druck im Mund. Der Luftdruck drückt das Getränk nach oben.', 'Ein Saugnapf hält, weil unter ihm weniger Druck herrscht als außen.', 'Eine Saugpumpe kann Wasser höchstens etwa 10 m hoch heben, denn mehr schafft der Luftdruck nicht.'] },
      { art: 'irrtum', falsch: 'Ein Saugnapf wird vom Vakuum festgesaugt.', richtig: 'Unterdruck zieht nicht. Die Luft außen drückt den Napf an die Wand, und innen drückt zu wenig dagegen.' },
    ] },
  ],
  versuche: [
    { titel: 'Flasche mit drei Löchern', frage: 'Wie hängt der Druck im Wasser von der Tiefe ab?',
      material: ['eine große Plastikflasche ohne Deckel', 'ein Nagel oder eine dicke Nadel', 'Klebeband', 'Wasser', 'eine Wanne oder die Spüle'],
      sicherheit: 'Lass dir beim Stechen der Löcher helfen und stich von dir weg.',
      schritte: ['Stich drei gleich große Löcher übereinander in die Flasche und klebe sie mit einem Streifen Klebeband zu.', 'Fülle die Flasche und stelle sie erhöht an den Rand der Wanne.', 'Zieh das Klebeband ab und vergleiche die drei Strahlen direkt an den Löchern und während der Wasserspiegel sinkt.'],
      beobachtung: 'Aus dem untersten Loch tritt das Wasser am schnellsten aus, aus dem obersten am langsamsten. Während die Flasche leer läuft, werden alle Strahlen schwächer. Wie weit ein Strahl fliegt, hängt auch davon ab, wie hoch das Loch über der Wanne liegt.',
      auswertung: ['Je tiefer das Loch unter der Wasseroberfläche liegt, desto größer ist der Schweredruck und desto stärker schießt das Wasser heraus.'] },
    { titel: 'Das Glas, das nicht ausläuft', frage: 'Kann Luft eine Wassersäule tragen?',
      material: ['ein Trinkglas mit glattem Rand', 'eine steife Postkarte', 'Wasser', 'eine Schüssel'],
      schritte: ['Fülle das Glas randvoll mit Wasser.', 'Lege die Karte darauf, ohne eine Luftblase einzuschließen.', 'Halte die Karte fest, drehe das Glas über der Schüssel um und lass die Karte los.'],
      beobachtung: 'Die Karte bleibt am Glas und das Wasser läuft nicht aus. Nach einiger Zeit oder bei einem Stoß kann Luft eindringen, dann fällt alles herunter.',
      auswertung: ['Die Luft drückt von unten mit etwa 1 bar gegen die Karte. Der Schweredruck der kurzen Wassersäule ist viel kleiner, etwa 0,01 bar bei 10 cm Höhe.'] },
  ],
  merken: [
    { titel: 'Schweredruck', text: '$p = \\rho \\cdot g \\cdot h$. Er wächst mit der Tiefe und der Dichte, die Gefäßform spielt keine Rolle.' },
    { titel: 'Faustregel', text: 'In Wasser nimmt der Druck je 10 m Tiefe um etwa 1 bar zu.' },
    { titel: 'Gesamtdruck', text: 'Unter Wasser addieren sich Luftdruck und Schweredruck: in 10 m Tiefe etwa 2 bar.' },
    { titel: 'Luftdruck', text: 'Er ist der Schweredruck der Luft, auf Meereshöhe etwa 1013 hPa. Nach oben nimmt er ab.' },
    { titel: 'Verbundene Gefäße', text: 'Eine ruhende Flüssigkeit steht in allen offenen, verbundenen Teilen gleich hoch.' },
  ],
  uebungen: [
    { id: 'wasser', titel: 'Druck unter Wasser', text: 'Schweredruck und Gesamtdruck berechnen',
      leicht: [
        () => { const h = z.aus([2, 3, 4, 5, 8, 15, 20, 25]); return { art: 'zahl', frage: `Wie groß ist der Schweredruck in Süßwasser in ${h} m Tiefe? Gib ihn in bar an.`, gegeben: ['Je 10 m Tiefe nimmt der Druck um 1 bar zu.'], sym: 'p', wert: h / 10, einheit: 'bar', fallen: [{ wert: h / 10 + 1, hinweis: 'Gefragt ist nur der Schweredruck des Wassers, ohne den Luftdruck.' }], weg: [`$p = ${h} : 10\\,\\text{bar} = ${tz(h / 10)}\\,\\text{bar}$`] }; },
        { frage: 'Wovon hängt der Schweredruck in einer Flüssigkeit ab?', richtig: ['von der Tiefe', 'von der Dichte der Flüssigkeit'], falsch: ['von der Form des Gefäßes', 'von der gesamten Wassermenge'] },
        { frage: 'Wo ist der Schweredruck am größten?', richtig: 'in 3 m Tiefe in einem schmalen Brunnen', falsch: ['in 2 m Tiefe in einem großen See', 'in 1 m Tiefe im Meer'], erkl: 'Die Tiefe entscheidet. Die etwas größere Dichte von Salzwasser gleicht den großen Unterschied der Tiefen nicht aus.' },
        { frage: 'Woraus setzt sich der Gesamtdruck unter Wasser zusammen?', richtig: 'Luftdruck und Schweredruck des Wassers', falsch: ['nur dem Schweredruck des Wassers', 'Schweredruck minus Luftdruck'] },
        { frage: 'In welche Richtung wirkt der Druck auf eine Taucherin?', richtig: 'von allen Seiten', falsch: ['nur von oben', 'nur von unten'] },
      ],
      mittel: [
        () => { const h = z.aus([5, 10, 20, 30, 40]); return { art: 'zahl', frage: `Wie groß ist der Gesamtdruck in einem See in ${h} m Tiefe?`, gegeben: [['p_\\text{Luft}', '1 bar'], ['h', `${h} m`]], sym: 'p', wert: 1 + h / 10, einheit: 'bar', fallen: [{ wert: h / 10, hinweis: 'Das ist nur der Schweredruck. Der Luftdruck kommt noch dazu.' }], weg: [`Schweredruck: $${tz(h / 10)}\\,\\text{bar}$`, `$p_\\text{gesamt} = 1\\,\\text{bar} + ${tz(h / 10)}\\,\\text{bar} = ${tz(1 + h / 10)}\\,\\text{bar}$`] }; },
        () => { const h = z.aus([3, 4, 6, 12, 25]), rho = z.aus([['Salzwasser', 1020], ['Süßwasser', 1000], ['Öl', 900]]); return { art: 'zahl', frage: `Berechne den Schweredruck in ${h} m Tiefe in ${rho[0]} in Kilopascal.`, gegeben: [['\\rho', `${rho[1]} kg/m³`], ['g', '10 N/kg'], ['h', `${h} m`]], sym: 'p', wert: (rho[1] * 10 * h) / 1000, einheit: 'kPa', fallen: [{ wert: rho[1] * 10 * h, hinweis: 'Das ist der Wert in Pa. Gefragt sind kPa.' }, { wert: (rho[1] * h) / 1000, hinweis: 'Der Ortsfaktor g fehlt.' }], weg: ['$p = \\rho \\cdot g \\cdot h$', `$p = ${rho[1]} \\cdot 10 \\cdot ${h}\\,\\text{Pa} = ${tz(rho[1] * 10 * h)}\\,\\text{Pa} = ${tz((rho[1] * h) / 100)}\\,\\text{kPa}$`] }; },
        () => { const p = z.aus([2.5, 3, 3.5, 4, 5]); return { art: 'zahl', frage: `Ein Messgerät zeigt unter Wasser einen Gesamtdruck von ${de(p)} bar. Wie tief ist es in Süßwasser?`, gegeben: [['p_\\text{Luft}', '1 bar']], sym: 'h', wert: (p - 1) * 10, einheit: 'm', fallen: [{ wert: p * 10, hinweis: 'Ziehe zuerst den Luftdruck ab.' }], weg: [`Schweredruck: $${tz(p)}\\,\\text{bar} - 1\\,\\text{bar} = ${tz(p - 1)}\\,\\text{bar}$`, `Je 1 bar sind 10 m: $h = ${tz((p - 1) * 10)}\\,\\text{m}$`] }; },
      ],
      schwer: [
        () => { const h = z.aus([5, 10, 20, 30]), A = z.aus([50, 60, 80]), F = (h / 10) * 10 * A; return { art: 'zahl', frage: `Die Scheibe einer Taucherbrille hat ${A} cm². Mit welcher Kraft drückt allein das Wasser in ${h} m Tiefe darauf?`, gegeben: ['1 bar = 10 N/cm²'], sym: 'F', wert: F, einheit: 'N', fallen: [{ wert: (h / 10) * A, hinweis: 'Rechne den Druck erst in N/cm² um. 1 bar sind 10 N/cm².' }, { wert: F + 10 * A, hinweis: 'Gefragt ist nur die Kraft durch das Wasser, ohne Luftdruck.' }], weg: [`Schweredruck: $${tz(h / 10)}\\,\\text{bar} = ${h}\\,\\text{N/cm}^2$`, `$F = p \\cdot A = ${h}\\,\\text{N/cm}^2 \\cdot ${A}\\,\\text{cm}^2 = ${tz(F)}\\,\\text{N}$`] }; },
        () => { const k = z.aus([2, 3, 4, 5]); return { art: 'zahl', frage: `In welcher Tiefe ist der Gesamtdruck in Süßwasser ${k}-mal so groß wie an der Oberfläche?`, gegeben: [['p_\\text{Luft}', '1 bar']], sym: 'h', wert: (k - 1) * 10, einheit: 'm', fallen: [{ wert: k * 10, hinweis: '1 bar davon bringt schon die Luft mit.' }], weg: [`Gesamtdruck: $${k}\\,\\text{bar}$`, `Schweredruck: $${k}\\,\\text{bar} - 1\\,\\text{bar} = ${k - 1}\\,\\text{bar}$`, `Tiefe: $${(k - 1) * 10}\\,\\text{m}$`] }; },
        { art: 'offen', frage: 'Warum ist eine Staumauer unten viel dicker als oben?', muster: 'Der Schweredruck des Wassers nimmt mit der Tiefe zu. Unten drückt das Wasser deshalb viel stärker gegen die Mauer als oben, also muss sie dort dicker und stabiler sein.', punkte: ['Schweredruck wächst mit der Tiefe', 'Druck wirkt auch zur Seite', 'unten größere Kraft auf die Mauer'] },
      ] },
    { id: 'luft', titel: 'Luftdruck und Gefäße', text: 'Erklären, was drückt',
      leicht: [
        { frage: 'Was ist der Luftdruck?', richtig: 'der Schweredruck der Lufthülle', falsch: ['eine Saugkraft des Weltalls', 'der Druck, den nur Wind erzeugt'] },
        { frage: 'Wie groß ist der Luftdruck auf Meereshöhe ungefähr?', richtig: '1 bar', falsch: ['1 Pa', '100 bar'] },
        { frage: 'Was passiert mit dem Luftdruck, wenn du auf einen Berg steigst?', richtig: 'Er nimmt ab.', falsch: ['Er nimmt zu.', 'Er bleibt gleich.'], warum: { 'Er nimmt zu.': 'Oben liegt weniger Luft über dir.' } },
        { frage: 'Womit misst man den Luftdruck?', richtig: 'mit dem Barometer', falsch: ['mit dem Thermometer', 'mit dem Kraftmesser'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'In verbundenen Gefäßen steht das Wasser überall gleich {hoch}. Der Druck hängt nur von der {Tiefe} ab, nicht von der {Form} des Gefäßes.', dazu: ['breit', 'Farbe'] },
        { art: 'sortieren', frage: 'Schweredruck der Luft oder des Wassers: Was wirkt hier vor allem?', gruppen: { Luft: ['Saugnapf an der Fliese', 'Magdeburger Halbkugeln', 'Trinken mit dem Halm'], Wasser: ['Ohrendruck beim Tauchen', 'dicke Staumauer unten', 'kräftiger Strahl aus dem untersten Loch'] } },
      ],
      mittel: [
        { frage: 'Warum wölbt sich eine verschlossene Chipstüte auf einem hohen Berg?', richtig: 'Außen ist der Druck kleiner als in der Tüte.', falsch: ['Die Luft in der Tüte wird in der Höhe mehr.', 'Oben ist der Außendruck größer und zieht an der Tüte.'] },
        { frage: 'Warum kommt beim Trinken das Getränk im Halm nach oben?', richtig: 'Der Luftdruck auf die Oberfläche drückt es in den Halm, weil im Mund weniger Druck herrscht.', falsch: ['Der Unterdruck im Mund zieht an der Flüssigkeit wie an einem Seil, der Luftdruck ist unbeteiligt.', 'Die Flüssigkeit will von selbst nach oben.'] },
        { frage: 'Eine Kanne hat eine Tülle, deren Öffnung tiefer liegt als der obere Rand. Wie hoch kannst du sie höchstens füllen?', richtig: 'bis zur Höhe der Tüllenöffnung', falsch: ['bis zum oberen Rand der Kanne', 'bis zur halben Höhe der Tülle'], erkl: 'Kanne und Tülle sind verbundene Gefäße.' },
        { art: 'offen', frage: 'Erkläre, warum die Magdeburger Halbkugeln so fest zusammenhielten.', muster: 'Die Luft wurde aus der Kugel gepumpt, innen war der Druck sehr klein. Außen drückte der Luftdruck mit etwa 10 N auf jeden Quadratzentimeter gegen die Halbkugeln und presste sie zusammen.', punkte: ['Luft herausgepumpt', 'Luftdruck wirkt von außen', 'innen fast kein Gegendruck'] },
        { art: 'reihenfolge', frage: 'Ordne nach dem Druck, beginne mit dem kleinsten.', folge: ['Luft auf dem Mount Everest', 'Luft auf der Zugspitze', 'Luft am Meeresstrand', 'Wasser in 10 m Tiefe'] },
        { frage: 'Warum passt die Formel $p = \\rho \\cdot g \\cdot h$ nicht für die ganze Lufthülle?', richtig: 'Die Dichte der Luft nimmt nach oben ab.', falsch: ['Luft hat keine Gewichtskraft.', 'Luft übt nur einen Druck zur Seite aus.'] },
      ],
      schwer: [
        () => { const A = z.aus([100, 200, 500, 1000]); return { art: 'zahl', frage: `Aus zwei aufeinandergesetzten Halbkugeln wird fast alle Luft gepumpt. Die Querschnittsfläche beträgt ${de(A)} cm². Wie groß ist die Kraft, mit der der Luftdruck eine Halbkugel an die andere presst, höchstens?`, gegeben: [['p_\\text{Luft}', '10 N/cm²']], sym: 'F', wert: 10 * A, einheit: 'N', fallen: [{ wert: A / 10, hinweis: 'F = p mal A.' }], weg: ['$F = p \\cdot A$', `$F = 10\\,\\text{N/cm}^2 \\cdot ${tz(A)}\\,\\text{cm}^2 = ${tz(10 * A)}\\,\\text{N}$`] }; },
        { art: 'zahl', frage: 'Wie hoch müsste eine Wassersäule sein, damit ihr Schweredruck so groß ist wie ein Luftdruck von 100 000 Pa?', gegeben: [['\\rho', '1000 kg/m³'], ['g', '10 N/kg']], sym: 'h', wert: 10, einheit: 'm', weg: ['$h = \\frac{p}{\\rho \\cdot g}$', '$h = \\frac{100\\,000}{1000 \\cdot 10}\\,\\text{m} = 10\\,\\text{m}$'], fallen: [{ wert: 100, hinweis: 'Der Ortsfaktor g fehlt im Nenner.' }] },
        { art: 'offen', frage: 'Eine Freundin sagt: „Luft wiegt nichts, also kann sie nicht drücken.“ Widerlege das mit einem Argument und einer Beobachtung.', muster: 'Luft hat eine Masse, ein Kubikmeter wiegt etwas mehr als 1 kg. Deshalb hat sie eine Gewichtskraft und erzeugt einen Schweredruck. Man sieht das zum Beispiel daran, dass ein volles Glas mit einer Karte umgedreht nicht ausläuft oder ein Saugnapf hält.', punkte: ['Luft hat Masse und Gewichtskraft', 'daraus folgt ein Schweredruck', 'eine passende Beobachtung'] },
        { frage: 'Ein U-förmiger Schlauch ist halb mit Wasser gefüllt. In einen Schenkel gießt du etwas Öl (leichter als Wasser). Was gilt danach?', richtig: 'Die Oberfläche des Öls steht höher als die des Wassers im anderen Schenkel.', falsch: ['Beide Oberflächen stehen gleich hoch.', 'Die Oberfläche des Öls steht tiefer.'], tipp: 'Gleicher Druck unten, aber verschiedene Dichten.', erkl: 'Öl hat eine kleinere Dichte. Für den gleichen Schweredruck braucht es eine höhere Säule.' },
      ] },
  ],
};
