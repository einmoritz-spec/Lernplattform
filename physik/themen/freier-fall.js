import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const g = 9.81;

export default {
  einstieg: 'Lässt du ein Blatt Papier und einen Stein gleichzeitig los, ist der Stein zuerst unten. Knüllst du das Blatt fest zusammen, hält es fast mit, obwohl es nicht schwerer geworden ist.',
  abschnitte: [
    { titel: 'Ohne Luft fällt alles gleich', teile: [
      'Ein **freier Fall** ist ein Fall aus der Ruhe, bei dem nur die Gewichtskraft wirkt. Das gilt exakt im luftleeren Raum. In Luft ist es eine gute Näherung für schwere, kleine Körper und kurze Fallstrecken.',
      { art: 'merke', text: 'Im freien Fall fallen alle Körper am selben Ort gleich schnell, unabhängig von Masse, Form und Material.' },
      'Galileo Galilei hat um 1600 erkannt, dass nicht die Masse, sondern die Luft den Unterschied macht. 1971 ließ ein Astronaut der Mission Apollo 15 auf dem Mond einen Hammer und eine Feder gleichzeitig fallen: Beide kamen zugleich unten an.',
      { art: 'irrtum', falsch: 'Ein doppelt so schwerer Körper fällt doppelt so schnell.', richtig: 'An ihm zieht zwar die doppelte Gewichtskraft, er ist aber auch doppelt so träge. Die Beschleunigung ist gleich.' },
    ] },
    { titel: 'Die Fallgesetze', teile: [
      'Der freie Fall ist eine gleichmäßig beschleunigte Bewegung. Seine Beschleunigung heißt **Fallbeschleunigung** $g$. Sie ist derselbe Wert wie der Ortsfaktor, denn $1\\,\\text{N/kg} = 1\\,\\text{m/s}^2$. In Mitteleuropa gilt $g = 9{,}81\\,\\text{m/s}^2$.',
      { art: 'formel', tex: 'v = g \\cdot t \\qquad s = \\frac{g}{2} \\cdot t^2 \\qquad v = \\sqrt{2 \\cdot g \\cdot s}', groessen: [['v', 'Fallgeschwindigkeit', 'm/s'], ['s', 'Fallstrecke', 'm'], ['t', 'Fallzeit', 's'], ['g', 'Fallbeschleunigung', 'm/s²']], text: 'Für den Fall aus der Ruhe ohne Luftwiderstand.' },
      { art: 'tabelle', kopf: ['Zeit', 'Geschwindigkeit', 'Fallstrecke'], zeilen: [['1 s', '9,8 m/s', '4,9 m'], ['2 s', '19,6 m/s', '19,6 m'], ['3 s', '29,4 m/s', '44,1 m']] },
      { art: 'tabelle', kopf: ['Ort', 'g in m/s²'], zeilen: [['Erde', '9,81'], ['Mond', '1,62'], ['Mars', '3,71'], ['Jupiter', '24,8']] },
      { art: 'beispiel', aufgabe: 'Ein Stein fällt in einen Brunnen. Nach 1,5 s hörst du ihn aufschlagen. Wie tief ist der Brunnen ungefähr?', schritte: ['$s = \\frac{g}{2} t^2 = \\frac{9{,}81\\,\\text{m/s}^2}{2} \\cdot (1{,}5\\,\\text{s})^2 \\approx 11\\,\\text{m}$', 'Die Zeit, die der Schall nach oben braucht, sind nur etwa 0,03 s. Sie wurde vernachlässigt, deshalb ist der Brunnen in Wahrheit etwas weniger tief.'] },
    ] },
    { titel: 'Fallen mit Luftwiderstand', teile: [
      'Die Luft bremst den fallenden Körper mit dem **Luftwiderstand**. Diese Kraft wirkt der Bewegung entgegen. Sie wächst stark mit der Geschwindigkeit, außerdem mit der Querschnittsfläche und hängt von der Form ab.',
      'Zu Beginn wirkt fast nur die Gewichtskraft. Je schneller der Körper wird, desto größer wird der Luftwiderstand und desto kleiner die Beschleunigung. Sind beide Kräfte gleich groß, bleibt die Geschwindigkeit konstant. Das ist die **Endgeschwindigkeit**.',
      { art: 'modul', laden: () => import('../module/freier-fall-fallrohr.js'), titel: 'Mit und ohne Luft', text: 'Links fällt der Körper im luftleeren Raum, rechts in Luft. Vergleiche Stahlkugel, Tischtennisball und Papierförmchen bei verschiedenen Höhen.' },
    ] },
    { titel: 'Der Fallschirmsprung', teile: [
      'Ein Springer erreicht in Bauchlage nach gut 10 s etwa 150 km/h bis 200 km/h. Öffnet sich der Schirm, wächst die Fläche und damit der Luftwiderstand sprunghaft. Er ist nun viel größer als die Gewichtskraft, und der Springer wird abgebremst. Er fliegt dabei nicht nach oben. Danach sinkt er mit etwa 5 m/s gleichmäßig.',
      { art: 'modul', laden: () => import('../module/freier-fall-fallschirm.js'), titel: 'Sprung im Diagramm', text: 'Starte den Sprung und beobachte die beiden Kräfte. Verändere dann den Öffnungszeitpunkt, die Masse und die Schirmfläche.' },
      { art: 'merke', text: 'Bei konstanter Fallgeschwindigkeit sind Luftwiderstand und Gewichtskraft gleich groß. Es ist dann kein freier Fall mehr.' },
    ] },
  ],
  versuche: [
    { titel: 'Papier auf dem Buch', frage: 'Fällt Papier wirklich langsamer als ein Buch?',
      material: ['ein dickes Buch', 'ein Blatt Papier, etwas kleiner als das Buch', 'ein Kissen als Unterlage'],
      schritte: ['Lass Buch und Blatt nebeneinander aus gleicher Höhe fallen.', 'Lege dann das Blatt flach oben auf das Buch, ohne dass es übersteht.', 'Lass das Buch waagerecht fallen.'],
      beobachtung: 'Nebeneinander kommt das Blatt deutlich später an. Auf dem Buch bleibt es liegen und fällt genauso schnell mit.',
      auswertung: ['Das Buch hält die Luft vom Blatt ab. Ohne Luftwiderstand fällt das leichte Blatt mit derselben Beschleunigung wie das Buch.'] },
    { titel: 'Reaktionszeit mit dem Lineal', frage: 'Wie lange brauchst du, um zu reagieren?',
      material: ['ein Lineal mit 30 cm', 'eine zweite Person'],
      schritte: ['Die zweite Person hält das Lineal oben fest, die Null unten zwischen deinen geöffneten Fingern.', 'Sie lässt ohne Ankündigung los, du greifst zu.', 'Lies ab, um wie viele Zentimeter das Lineal gefallen ist.', 'Wiederhole zehnmal und bilde den Mittelwert.'],
      beobachtung: 'Die Fallstrecken liegen oft zwischen 10 cm und 25 cm und streuen von Versuch zu Versuch. Wer abgelenkt ist, greift später zu.',
      auswertung: ['Aus $s = \\frac g2 t^2$ folgt $t = \\sqrt{\\frac{2s}{g}}$. Für 20 cm sind das etwa 0,2 s. Im Straßenverkehr ist die Reaktionszeit länger, weil man erst erkennen und dann den Fuß umsetzen muss.'] },
    { titel: 'Fallschnur', frage: 'Wie müssen Muttern auf einer Schnur sitzen, damit sie gleichmäßig nacheinander aufschlagen?',
      material: ['zwei feste Schnüre, je etwa 2 m', 'zehn gleiche Muttern', 'Maßband', 'ein Metallblech oder eine Blechdose'],
      sicherheit: 'Steige nur auf eine standsichere Unterlage und lass dich dabei sichern.',
      schritte: ['Binde an eine Schnur fünf Muttern in gleichen Abständen von 40 cm, die erste ganz unten.', 'Binde an eine zweite Schnur Muttern bei 0, 10, 40, 90 und 160 cm.', 'Halte jede Schnur so, dass die unterste Mutter das Blech gerade berührt, und lass los.', 'Höre auf den Rhythmus.'],
      beobachtung: 'Bei gleichen Abständen klackert es immer schneller. Bei der zweiten Schnur hört man die Aufschläge in fast gleichen Zeitabständen.',
      auswertung: ['Die Abstände vom unteren Ende verhalten sich wie 1 : 4 : 9 : 16. Weil $s$ mit $t^2$ wächst, ergeben sich dafür die Zeiten 1 : 2 : 3 : 4.'] },
  ],
  merken: [
    { titel: 'Freier Fall', text: 'Fall aus der Ruhe nur unter der Gewichtskraft. Alle Körper fallen gleich.' },
    { titel: 'Fallbeschleunigung', text: '$g = 9{,}81\\,\\text{m/s}^2$ auf der Erde, $1{,}62\\,\\text{m/s}^2$ auf dem Mond.' },
    { titel: 'Fallgesetze', text: '$v = g t$, $s = \\frac g2 t^2$, $v = \\sqrt{2 g s}$' },
    { titel: 'Luftwiderstand', text: 'Er wächst mit der Geschwindigkeit. Ist er so groß wie die Gewichtskraft, bleibt die Geschwindigkeit konstant.' },
  ],
  uebungen: [
    { id: 'verstehen', titel: 'Fallen verstehen', text: 'Freier Fall und Luftwiderstand',
      leicht: [
        { frage: 'Welche Körper fallen im luftleeren Raum gleich schnell?', richtig: 'alle, unabhängig von Masse und Form', falsch: ['nur Körper mit gleicher Masse', 'nur Körper aus gleichem Material'] },
        { frage: 'Welche Bewegungsart ist der freie Fall?', richtig: 'gleichmäßig beschleunigt', falsch: ['gleichförmig', 'gleichmäßig verzögert'] },
        { frage: 'Warum fällt eine Daunenfeder in Luft langsamer als eine Münze?', richtig: 'Der Luftwiderstand ist im Vergleich zu ihrer Gewichtskraft groß.', falsch: ['Auf die Feder wirkt keine Gewichtskraft.', 'Leichte Körper haben eine kleinere Fallbeschleunigung im Vakuum.'] },
        { frage: 'In welche Richtung wirkt der Luftwiderstand auf einen fallenden Körper?', richtig: 'nach oben', falsch: ['nach unten', 'zur Seite'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Mit wachsender Geschwindigkeit wird der Luftwiderstand {größer}. Die Beschleunigung wird dadurch {kleiner}. Am Ende bleibt die Geschwindigkeit {konstant}.', dazu: ['null', 'negativ'] },
        { art: 'sortieren', frage: 'Ist es in guter Näherung ein freier Fall?', gruppen: { ja: ['Stahlkugel fällt 1 m tief', 'Hammer fällt auf dem Mond'], nein: ['Fallschirmspringer mit offenem Schirm', 'fallendes Laubblatt'] } },
      ],
      mittel: [
        { frage: 'Zwei gleich große Kugeln, eine aus Holz und eine aus Stahl, fallen 30 m durch Luft. Welche kommt zuerst an?', richtig: 'die Stahlkugel', falsch: ['die Holzkugel', 'beide gleichzeitig'], erkl: 'Bei gleicher Größe ist der Luftwiderstand bei gleichem Tempo gleich. Im Verhältnis zur Gewichtskraft stört er die leichte Kugel mehr.' },
        { frage: 'Ein Springer sinkt mit offenem Schirm gleichmäßig. Er wiegt samt Ausrüstung 90 kg. Wie groß ist der Luftwiderstand ungefähr?', richtig: '880 N', falsch: ['0 N', '90 N'], warum: { '0 N': 'Ohne Luftwiderstand würde er immer schneller.' }, erkl: 'Er ist so groß wie die Gewichtskraft: 90 kg · 9,81 N/kg.' },
        { frage: 'Ein Ball wird aus großer Höhe losgelassen. Wie ändert sich seine Beschleunigung in Luft?', richtig: 'Sie nimmt von g an immer weiter ab.', falsch: ['Sie bleibt die ganze Zeit g.', 'Sie nimmt von null an immer weiter zu.'] },
        { frage: 'Zwei gleiche Papierförmchen werden ineinandergesteckt und fallen neben einem einzelnen. Was beobachtest du?', richtig: 'Das doppelte Förmchen ist zuerst unten.', falsch: ['Das einzelne Förmchen ist zuerst unten.', 'Beide kommen gleichzeitig unten an.'], erkl: 'Gleiche Form, aber doppelte Gewichtskraft: Es muss schneller werden, bis der Luftwiderstand genauso groß ist.' },
        { art: 'reihenfolge', frage: 'Ordne den Fallschirmsprung.', folge: ['Die Geschwindigkeit nimmt fast wie im freien Fall zu.', 'Die Endgeschwindigkeit in Bauchlage ist erreicht.', 'Der Schirm öffnet sich, der Springer wird abgebremst.', 'Er sinkt langsam mit gleichbleibendem Tempo.'] },
        { frage: 'Ein v-t-Diagramm eines Falls in Luft beginnt steil und läuft dann waagerecht aus. Was bedeutet der waagerechte Teil?', richtig: 'Der Körper fällt mit konstanter Geschwindigkeit.', falsch: ['Der Körper liegt am Boden.', 'Der Körper fällt mit konstanter Beschleunigung g.'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Körper doppelter Masse erfährt die doppelte Gewichtskraft. Erkläre, warum er im Vakuum trotzdem nicht schneller fällt.', muster: 'Die Masse ist auch ein Maß für die Trägheit. Der schwerere Körper braucht für dieselbe Beschleunigung die doppelte Kraft, und genau die bekommt er. Kraft durch Masse ist für alle Körper gleich g.', punkte: ['doppelte Kraft', 'doppelte Trägheit', 'gleiche Beschleunigung g'] },
        { frage: 'Ein Körper fällt frei. Wie verhält sich die Strecke in der 2. Sekunde zur Strecke in der 1. Sekunde?', richtig: '3 : 1', falsch: ['2 : 1', '4 : 1'], warum: { '4 : 1': 'So verhalten sich die ganzen Strecken nach 2 s und nach 1 s.' }, erkl: 'Nach 1 s sind es 4,9 m, nach 2 s sind es 19,6 m. In der 2. Sekunde also 14,7 m.' },
        { art: 'offen', frage: 'Begründe mit den Kräften, warum Regentropfen nicht mit mehreren hundert km/h am Boden ankommen.', muster: 'Mit der Geschwindigkeit wächst der Luftwiderstand. Schon nach kurzer Fallstrecke ist er so groß wie die Gewichtskraft des Tropfens. Dann wird der Tropfen nicht mehr schneller. Große Tropfen erreichen nur etwa 30 km/h.', punkte: ['Luftwiderstand wächst mit der Geschwindigkeit', 'Gleichgewicht mit der Gewichtskraft', 'konstante Endgeschwindigkeit'] },
        { frage: 'Ein Körper fällt frei. Wie ändert sich seine Geschwindigkeit, wenn die Fallstrecke viermal so groß ist?', richtig: 'Sie ist am Ende doppelt so groß.', falsch: ['Sie ist am Ende viermal so groß.', 'Sie ist am Ende sechzehnmal so groß.'], erkl: 'Aus v = √(2gs) folgt: Die Geschwindigkeit wächst mit der Wurzel der Strecke.' },
        { frage: 'Auf einem Himmelskörper ohne Luft fällt ein Stein in 1 s nur 2 m tief. Wie groß ist dort die Fallbeschleunigung?', richtig: '4 m/s²', falsch: ['2 m/s²', '1 m/s²'] },
        { art: 'offen', frage: 'Beschreibe, wie du mit zwei gleichen Blättern Papier zeigen kannst, dass der Unterschied beim Fallen an der Luft liegt und nicht an der Masse.', muster: 'Ein Blatt bleibt glatt, das andere wird fest zusammengeknüllt. Beide haben dieselbe Masse. Lässt man sie gleichzeitig los, ist die Kugel viel früher unten. Also kommt der Unterschied von Form und Fläche, die den Luftwiderstand bestimmen.', punkte: ['gleiche Masse', 'verschiedene Form', 'Kugel kommt früher an', 'Ursache Luftwiderstand'] },
      ] },
    { id: 'rechnen', titel: 'Fallgesetze anwenden', text: 'Fallzeit, Strecke und Geschwindigkeit',
      leicht: [
        () => { const t = z.schritt(0.5, 4, 0.5); return { art: 'zahl', frage: `Ein Stein fällt ${de(t)} s lang frei. Wie schnell ist er dann? (g = 9,81 m/s²)`, gegeben: [['t', `${de(t)} s`]], sym: 'v', wert: g * t, einheit: 'm/s', st: 1, fallen: [{ wert: (g / 2) * t * t, hinweis: 'Das ist die Fallstrecke, nicht die Geschwindigkeit.' }], weg: [`$v = g t = 9{,}81\\,\\text{m/s}^2 \\cdot ${tz(t)}\\,\\text{s} = ${tz(g * t, 1)}\\,\\text{m/s}$`] }; },
        () => { const t = z.schritt(0.5, 4, 0.5); return { art: 'zahl', frage: `Ein Körper fällt ${de(t)} s lang frei. Welche Strecke legt er zurück?`, gegeben: [['t', `${de(t)} s`]], sym: 's', wert: (g / 2) * t * t, einheit: 'm', st: 2, fallen: [{ wert: g * t * t, hinweis: 'Der Faktor ein halb fehlt.' }, { wert: (g / 2) * t, hinweis: 'Die Zeit wird quadriert.' }], weg: [`$s = \\frac g2 t^2 = \\frac{9{,}81\\,\\text{m/s}^2}{2} \\cdot (${tz(t)}\\,\\text{s})^2 = ${tz((g / 2) * t * t, 1)}\\,\\text{m}$`] }; },
        { frage: 'Wie groß ist die Geschwindigkeit nach 2 s freiem Fall ungefähr?', richtig: '20 m/s', falsch: ['10 m/s', '40 m/s'] },
      ],
      mittel: [
        () => { const h = z.aus([3, 5, 7.5, 10, 20, 45, 80]); const t = Math.sqrt((2 * h) / g); return { art: 'zahl', frage: `Wie lange fällt ein Körper frei aus ${de(h)} m Höhe?`, gegeben: [['s', `${de(h)} m`]], sym: 't', wert: t, einheit: 's', st: 2, fallen: [{ wert: (2 * h) / g, hinweis: 'Zieh noch die Wurzel.' }, { wert: Math.sqrt(h / g), hinweis: 'Aus s = g/2 · t² folgt t² = 2s/g.' }], weg: [`$t = \\sqrt{\\frac{2s}{g}} = \\sqrt{\\frac{2 \\cdot ${tz(h)}\\,\\text{m}}{9{,}81\\,\\text{m/s}^2}} = ${tz(t, 2)}\\,\\text{s}$`] }; },
        () => { const h = z.aus([3, 5, 10, 20, 27]); const v = Math.sqrt(2 * g * h); return { art: 'zahl', frage: `Ein Turmspringer lässt sich aus ${h} m Höhe fallen. Mit welcher Geschwindigkeit taucht er ein, wenn man die Luft vernachlässigt? Gib km/h an.`, gegeben: [['s', `${h} m`]], sym: 'v', wert: v * 3.6, einheit: 'km/h', st: 1, fallen: [{ wert: v, hinweis: 'Das ist der Wert in m/s. Rechne in km/h um.' }], weg: [`$v = \\sqrt{2 g s} = \\sqrt{2 \\cdot 9{,}81 \\cdot ${h}}\\,\\text{m/s} = ${tz(v, 2)}\\,\\text{m/s}$`, `$v = ${tz(v, 2)} \\cdot 3{,}6\\,\\text{km/h} = ${tz(v * 3.6, 1)}\\,\\text{km/h}$`] }; },
        () => { const cm = z.aus([10, 15, 20, 25]); const t = Math.sqrt((2 * cm) / 100 / g); return { art: 'zahl', frage: `Beim Linealtest fällt das Lineal ${cm} cm, bevor du zugreifst. Wie groß ist deine Reaktionszeit?`, gegeben: [['s', `${cm} cm`]], sym: 't', wert: t, einheit: 's', st: 3, fallen: [{ wert: Math.sqrt((2 * cm) / g), hinweis: 'Rechne Zentimeter in Meter um.' }], weg: [`$s = ${tz(cm / 100)}\\,\\text{m}$`, `$t = \\sqrt{\\frac{2s}{g}} = ${tz(t, 3)}\\,\\text{s}$`] }; },
      ],
      schwer: [
        () => { const v = z.aus([36, 50, 54, 72]); const u = v / 3.6, h = (u * u) / (2 * g); return { art: 'zahl', frage: `Aus welcher Höhe müsste ein Auto frei fallen, um mit ${v} km/h aufzuschlagen? So hart ist ungefähr ein Aufprall mit diesem Tempo gegen eine Wand.`, gegeben: [['v', `${v} km/h`]], sym: 's', wert: h, einheit: 'm', st: 1, fallen: [{ wert: (v * v) / (2 * g), hinweis: 'Rechne km/h zuerst in m/s um.' }], weg: [`$v = ${tz(u, 2)}\\,\\text{m/s}$`, `$s = \\frac{v^2}{2g} = \\frac{(${tz(u, 2)}\\,\\text{m/s})^2}{2 \\cdot 9{,}81\\,\\text{m/s}^2} = ${tz(h, 1)}\\,\\text{m}$`] }; },
        () => { const t = z.aus([1.2, 1.6, 2, 2.4]); const gm = 1.62, h = (gm / 2) * t * t, te = Math.sqrt((2 * h) / g); return { art: 'zahl', frage: `Auf dem Mond (g = 1,62 m/s²) fällt ein Werkzeug ${de(t)} s lang. Wie lange würde es aus derselben Höhe auf der Erde ohne Luft fallen?`, sym: 't_E', wert: te, einheit: 's', st: 2, fallen: [{ wert: t * (gm / g), hinweis: 'Die Fallzeit hängt über eine Wurzel von g ab.' }], weg: [`Höhe: $s = \\frac{1{,}62}{2} \\cdot ${tz(t)}^2\\,\\text{m} = ${tz(h, 3)}\\,\\text{m}$`, `Erde: $t_E = \\sqrt{\\frac{2 s}{g}} = ${tz(te, 2)}\\,\\text{s}$`] }; },
        () => { const T = z.aus([2, 3, 4, 5]); const s = (g / 2) * (T * T - (T - 1) ** 2); return { art: 'zahl', frage: `Ein Stein fällt insgesamt ${T} s lang frei. Welche Strecke legt er in der letzten Sekunde zurück?`, sym: '\\Delta s', wert: s, einheit: 'm', st: 1, fallen: [{ wert: g / 2, hinweis: 'Das ist die Strecke in der ersten Sekunde. Am Ende ist er viel schneller.' }, { wert: (g / 2) * T * T, hinweis: 'Das ist die ganze Fallstrecke.' }], weg: [`Nach ${T} s: $\\frac g2 \\cdot ${T}^2\\,\\text{s}^2 = ${tz((g / 2) * T * T, 2)}\\,\\text{m}$`, `Nach ${T - 1} s: $\\frac g2 \\cdot ${T - 1}^2\\,\\text{s}^2 = ${tz((g / 2) * (T - 1) ** 2, 2)}\\,\\text{m}$`, `Differenz: $\\Delta s = ${tz(s, 1)}\\,\\text{m}$`] }; },
      ] },
  ],
};
