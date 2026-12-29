import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const r = (x) => +x.toFixed(4);
export default {
  einstieg: 'Astronauten konnten auf dem Mond trotz ihres schweren Anzugs weit hüpfen. Sie hatten dort dieselbe Masse wie auf der Erde, wurden aber viel schwächer nach unten gezogen.',
  abschnitte: [
    { titel: 'Die Erde zieht an allem', teile: [
      'Lässt du einen Stein los, fällt er nach unten. Die Erde und der Stein ziehen sich gegenseitig an. Die Kraft, mit der die Erde einen Körper anzieht, heißt **Gewichtskraft** $F_G$. Sie zeigt immer zum Mittelpunkt der Erde.',
      'Es ist eine Wechselwirkung: Der Stein zieht die Erde genauso stark an. Die Erde hat aber so viel Masse, dass du davon nichts bemerkst.',
      'Die Anziehung wirkt ohne Berührung, auch auf ein fliegendes Flugzeug. Der Mond wird ebenfalls von der Erde angezogen und bleibt deshalb auf seiner Bahn.',
      { art: 'irrtum', falsch: 'In der Raumstation gibt es keine Gewichtskraft, deshalb schwebt alles.', richtig: 'In etwa 400 km Höhe ist die Anziehung der Erde nur um rund ein Zehntel kleiner als am Boden. Die Station und alles darin fallen ständig gemeinsam um die Erde, darum drückt nichts auf den Boden.' },
    ] },
    { titel: 'Masse ist nicht Gewichtskraft', teile: [
      'Die **Masse** $m$ sagt, wie viel Körper da ist und wie schwer er sich in Bewegung setzen lässt. Sie wird in Kilogramm angegeben und ist überall gleich. Die Gewichtskraft hängt dagegen vom Ort ab.',
      { art: 'tabelle', kopf: ['', 'Masse', 'Gewichtskraft'], zeilen: [['Zeichen', '$m$', '$F_G$'], ['Einheit', 'kg', 'N'], ['am anderen Ort', 'bleibt gleich', 'ändert sich'], ['Richtung', 'keine', 'zum Mittelpunkt des Himmelskörpers'], ['Messgerät', 'Balkenwaage', 'Federkraftmesser']] },
      'Eine **Balkenwaage** vergleicht den Körper mit Wägestücken. Auf dem Mond werden beide schwächer angezogen, die Waage bleibt im Gleichgewicht. Ein Federkraftmesser zeigt dagegen dort weniger an.',
      { art: 'modul', laden: () => import('../module/gewichtskraft-ort.js'), titel: 'Ein Körper, vier Orte', text: 'Stelle eine Masse ein und bringe den Körper auf den Mond und auf den Jupiter. Welche Anzeige ändert sich?' },
    ] },
    { titel: 'Der Ortsfaktor', teile: [
      'Die Gewichtskraft ist proportional zur Masse. Wie viele Newton auf jedes Kilogramm kommen, gibt der **Ortsfaktor** $g$ an. In Mitteleuropa ist er etwa $9{,}81\\,\\text{N/kg}$. Für Überschlagsrechnungen nimmt man oft $10\\,\\text{N/kg}$.',
      { art: 'formel', tex: 'F_G = m \\cdot g', groessen: [['F_G', 'Gewichtskraft', 'N'], ['m', 'Masse', 'kg'], ['g', 'Ortsfaktor', 'N/kg']] },
      { art: 'tabelle', titel: 'Ortsfaktoren, gerundet', kopf: ['Ort', '$g$ in N/kg'], zeilen: [['Erde, Pol', '9,83'], ['Erde, Mitteleuropa', '9,81'], ['Erde, Äquator', '9,78'], ['Mond', '1,62'], ['Mars', '3,71'], ['Jupiter', '24,8']] },
      'Auch auf der Erde ist $g$ nicht überall genau gleich. An den Polen ist man dem Erdmittelpunkt etwas näher als am Äquator, außerdem wirkt sich die Drehung der Erde aus. Auf hohen Bergen ist $g$ ein wenig kleiner.',
      { art: 'beispiel', aufgabe: 'Wie groß ist die Gewichtskraft eines Schulranzens mit der Masse 6 kg auf der Erde und auf dem Mond?', schritte: ['Erde: $F_G = 6\\,\\text{kg} \\cdot 9{,}81\\,\\text{N/kg} \\approx 58{,}9\\,\\text{N}$', 'Mond: $F_G = 6\\,\\text{kg} \\cdot 1{,}62\\,\\text{N/kg} \\approx 9{,}7\\,\\text{N}$', 'Die Masse ist an beiden Orten 6 kg.'] },
    ] },
  ],
  versuche: [
    { titel: 'Den Ortsfaktor bestimmen', frage: 'Wie viele Newton kommen bei uns auf ein Kilogramm?',
      sicherheit: 'Überschreite den Messbereich des Kraftmessers nicht.',
      material: ['Federkraftmesser bis 10 N', 'Massestücke von 100 g bis 500 g (oder Gegenstände, die du auf der Küchenwaage wiegst)', 'Schlaufe oder Beutel'],
      schritte: ['Stelle den Kraftmesser senkrecht hängend auf null.', 'Hänge nacheinander fünf verschiedene Massen an und lies die Kraft ab.', 'Rechne jede Masse in Kilogramm um und bilde den Quotienten $F_G : m$.'],
      beobachtung: 'Die Quotienten liegen alle in der Nähe von 10 N/kg. Mit einem Schulkraftmesser erhält man meist Werte zwischen etwa 9,5 und 10,2 N/kg.',
      auswertung: ['$F_G$ und $m$ sind proportional. Der Quotient ist der Ortsfaktor $g$. Die Abweichungen kommen vom Ablesen und vom Messgerät, nicht davon, dass $g$ sich im Raum ändert.'] },
  ],
  merken: [
    { titel: 'Gewichtskraft', text: 'Die Kraft, mit der die Erde (oder ein anderer Himmelskörper) einen Körper anzieht. Sie zeigt zu seinem Mittelpunkt.' },
    { titel: 'Formel', text: '$F_G = m \\cdot g$ mit $g \\approx 9{,}81\\,\\text{N/kg}$ bei uns.' },
    { titel: 'Masse', text: 'Die Masse ist an jedem Ort gleich und wird in kg angegeben.' },
    { titel: 'Ortsabhängigkeit', text: 'Ortsfaktor und Gewichtskraft hängen vom Ort ab. Auf dem Mond sind sie etwa ein Sechstel so groß wie auf der Erde.' },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Masse und Gewichtskraft', text: 'Die beiden Größen unterscheiden',
      leicht: [
        { art: 'sortieren', frage: 'Gehört die Angabe zur Masse oder zur Gewichtskraft?', gruppen: { Masse: ['wird in kg angegeben', 'ist auf dem Mond gleich groß', 'misst man mit der Balkenwaage'], Gewichtskraft: ['wird in N angegeben', 'ist auf dem Mond kleiner', 'hat eine Richtung'] } },
        { frage: 'Wohin zeigt die Gewichtskraft einer Person in Australien?', richtig: 'zum Mittelpunkt der Erde', falsch: ['nach Süden', 'von der Erde weg', 'zum Nordpol'] },
        { frage: 'Womit kannst du eine Gewichtskraft messen?', richtig: 'mit einem Federkraftmesser', falsch: ['mit einer Balkenwaage und Wägestücken', 'mit einem Messzylinder'] },
        { frage: 'Im Supermarkt steht auf der Packung „500 g“. Welche Größe ist das?', richtig: 'die Masse', falsch: ['die Gewichtskraft', 'der Ortsfaktor'] },
        { art: 'zuordnen', frage: 'Ordne die Ortsfaktoren zu.', paare: [['Erde', '9,81 N/kg'], ['Mond', '1,62 N/kg'], ['Jupiter', '24,8 N/kg']] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Die Erde und ein Apfel ziehen sich {gegenseitig} an. Die Kraft auf den Apfel heißt {Gewichtskraft}.', dazu: ['Masse', 'einseitig'] },
      ],
      mittel: [
        { frage: 'Eine Astronautin hat auf der Erde die Masse 60 kg. Welche Masse hat sie auf dem Mond?', richtig: '60 kg', falsch: ['10 kg', '0 kg', '360 kg'], warum: { '10 kg': 'Ein Sechstel gilt für die Gewichtskraft, nicht für die Masse.' } },
        { frage: 'Auf einer Balkenwaage ist ein Stein mit 300 g Wägestücken im Gleichgewicht. Was passiert auf dem Mars?', richtig: 'Die Waage bleibt im Gleichgewicht.', falsch: ['Die Seite mit dem Stein geht nach oben.', 'Man braucht mehr Wägestücke.'], erkl: 'Stein und Wägestücke werden im gleichen Verhältnis schwächer angezogen.' },
        { frage: 'Warum ist die Gewichtskraft eines Körpers am Äquator etwas kleiner als am Pol?', richtig: 'Der Ortsfaktor ist dort etwas kleiner.', falsch: ['Die Masse ist dort kleiner.', 'Am Äquator ist es wärmer.'] },
        { frage: 'Wie ändert sich die Gewichtskraft, wenn die Masse am selben Ort verdreifacht wird?', richtig: 'Sie wird dreimal so groß.', falsch: ['Sie bleibt gleich.', 'Sie wird neunmal so groß.'] },
        { art: 'offen', frage: 'Ein Goldhändler kauft Gold nach der Anzeige einer Federwaage am Pol und verkauft es nach derselben Waage am Äquator. Erkläre, warum er dabei Verlust macht.', muster: 'Die Federwaage misst eigentlich die Gewichtskraft. Am Äquator ist der Ortsfaktor etwas kleiner als am Pol, also zeigt sie für dasselbe Gold weniger an. Die Masse ist unverändert.', punkte: ['Federwaage misst die Gewichtskraft', 'g am Äquator kleiner', 'Masse bleibt gleich'] },
        { frage: 'Du stehst im Aufzug still auf einer Personenwaage. Welche zwei Kräfte wirken auf dich?', richtig: 'die Gewichtskraft nach unten und die Kraft der Waage nach oben', falsch: ['nur die Gewichtskraft', 'die Gewichtskraft nach unten und die Masse nach oben'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Auf einem unbekannten Planeten sollst du die Masse eines Steins und den Ortsfaktor bestimmen. Du hast eine Balkenwaage mit Wägestücken und einen Federkraftmesser. Beschreibe dein Vorgehen.', muster: 'Mit der Balkenwaage bestimme ich die Masse, sie gilt an jedem Ort. Mit dem Federkraftmesser messe ich die Gewichtskraft. Dann berechne ich den Ortsfaktor mit g = F_G : m.', punkte: ['Masse mit Balkenwaage', 'Gewichtskraft mit Kraftmesser', '$g = F_G : m$'] },
        { frage: 'Ein Kraftmesser zeigt auf dem Mond für Körper A denselben Wert wie auf der Erde für Körper B. Was gilt für die Massen?', richtig: 'A hat etwa die sechsfache Masse von B.', falsch: ['A hat ein Sechstel der Masse von B.', 'Beide Massen sind gleich.'], weg: ['$m_A \\cdot 1{,}62 = m_B \\cdot 9{,}81$', '$m_A = m_B \\cdot 9{,}81 : 1{,}62 \\approx 6 \\cdot m_B$'] },
        { art: 'offen', frage: 'Erkläre, warum man auf dem Mond höher springen kann, eine rollende Eisenkugel aber genauso schwer anzuhalten ist wie auf der Erde.', muster: 'Beim Springen arbeitet man gegen die Gewichtskraft, und die ist auf dem Mond viel kleiner. Beim Anhalten kommt es auf die Masse an, und die ist überall gleich.', punkte: ['Gewichtskraft auf dem Mond kleiner', 'Masse gleich', 'Anhalten hängt von der Masse ab'] },
        { frage: 'Ein Körper wird sehr weit von allen Himmelskörpern entfernt. Was gilt?', richtig: 'Seine Gewichtskraft ist fast null, seine Masse bleibt.', falsch: ['Masse und Gewichtskraft sind fast null.', 'Seine Gewichtskraft bleibt, seine Masse verschwindet.'] },
        { art: 'reihenfolge', frage: 'Ordne nach der Gewichtskraft, die kleinste zuerst.', folge: ['3 kg auf dem Mond', '2 kg auf dem Mars', '1 kg auf der Erde', '1 kg auf dem Jupiter'] },
        { frage: 'Rund 400 km über der Erde ist der Ortsfaktor ungefähr …', richtig: '8,7 N/kg', falsch: ['0 N/kg', '1,6 N/kg'], erkl: 'Die Anziehung nimmt mit der Höhe nur langsam ab. Schwerelos fühlt man sich dort, weil die Raumstation ständig um die Erde fällt.' },
      ] },
    { id: 'rechnen', titel: 'Gewichtskraft berechnen', text: 'Mit $F_G = m \\cdot g$ rechnen',
      leicht: [
        () => { const m = z.ganz(2, 80); return { art: 'zahl', frage: `Wie groß ist die Gewichtskraft eines Körpers mit der Masse ${m} kg? Rechne mit $g = 10\\,\\text{N/kg}$.`, gegeben: [['m', `${m} kg`], ['g', '10 N/kg']], sym: 'F_G', wert: m * 10, einheit: 'N', einheiten: ['N', 'kg', 'N/kg'], fallen: [{ wert: m / 10, hinweis: 'Malnehmen, nicht teilen: $F_G = m \\cdot g$.' }], weg: ['$F_G = m \\cdot g$', `$F_G = ${m}\\,\\text{kg} \\cdot 10\\,\\text{N/kg} = ${m * 10}\\,\\text{N}$`] }; },
        () => { const m = z.ganz(2, 20), F = r(m * 9.81); return { art: 'zahl', frage: `Berechne die Gewichtskraft auf der Erde für ${m} kg ($g = 9{,}81\\,\\text{N/kg}$).`, gegeben: [['m', `${m} kg`], ['g', '9,81 N/kg']], sym: 'F_G', wert: F, einheit: 'N', tol: 0.005, fallen: [{ wert: m / 9.81, hinweis: 'Malnehmen, nicht teilen.' }], weg: [`$F_G = ${m}\\,\\text{kg} \\cdot 9{,}81\\,\\text{N/kg} = ${tz(F)}\\,\\text{N}$`] }; },
        { frage: 'Welche Gewichtskraft hat eine Tafel Schokolade von 100 g auf der Erde ungefähr?', richtig: '1 N', falsch: ['100 N', '10 N', '0,1 N'] },
      ],
      mittel: [
        () => { const m = z.schritt(150, 950, 50), F = m / 100; return { art: 'zahl', frage: `Wie groß ist die Gewichtskraft von ${m} g Mehl? Rechne mit $g = 10\\,\\text{N/kg}$.`, gegeben: [['m', `${m} g`], ['g', '10 N/kg']], sym: 'F_G', wert: F, einheit: 'N', fallen: [{ wert: m * 10, hinweis: 'Rechne die Masse zuerst in Kilogramm um.' }], weg: [`$m = ${m}\\,\\text{g} = ${tz(m / 1000)}\\,\\text{kg}$`, `$F_G = ${tz(m / 1000)}\\,\\text{kg} \\cdot 10\\,\\text{N/kg} = ${tz(F)}\\,\\text{N}$`] }; },
        () => { const m = z.ganz(3, 90), F = m * 10; return { art: 'zahl', frage: `Eine Kiste hat auf der Erde die Gewichtskraft ${F} N. Welche Masse hat sie? Rechne mit $g = 10\\,\\text{N/kg}$.`, gegeben: [['F_G', `${F} N`], ['g', '10 N/kg']], sym: 'm', wert: m, einheit: 'kg', fallen: [{ wert: F * 10, hinweis: 'Stelle um: $m = F_G : g$.' }], weg: ['$m = \\frac{F_G}{g}$', `$m = \\frac{${F}\\,\\text{N}}{10\\,\\text{N/kg}} = ${m}\\,\\text{kg}$`] }; },
        () => { const m = z.schritt(40, 90, 5), F = r(m * 1.62); return { art: 'zahl', frage: `Wie groß ist die Gewichtskraft einer Person mit ${m} kg auf dem Mond ($g = 1{,}62\\,\\text{N/kg}$)?`, gegeben: [['m', `${m} kg`], ['g', '1,62 N/kg']], sym: 'F_G', wert: F, einheit: 'N', tol: 0.005, fallen: [{ wert: r(m * 9.81), hinweis: 'Das gilt auf der Erde. Nimm den Ortsfaktor des Mondes.' }], weg: [`$F_G = ${m}\\,\\text{kg} \\cdot 1{,}62\\,\\text{N/kg} = ${tz(F)}\\,\\text{N}$`] }; },
      ],
      schwer: [
        () => { const m = z.schritt(30, 90, 10), F = r(m * 9.81), M = r(m * 3.71); return { art: 'zahl', frage: `Ein Fahrzeugteil hat auf der Erde ($g = 9{,}81\\,\\text{N/kg}$) die Gewichtskraft ${de(F)} N. Wie groß ist seine Gewichtskraft auf dem Mars ($g = 3{,}71\\,\\text{N/kg}$)?`, wert: M, einheit: 'N', tol: 0.005, st: 1, fallen: [{ wert: r(F * 3.71), hinweis: 'Berechne zuerst die Masse, sie bleibt an beiden Orten gleich.' }], weg: [`$m = \\frac{${tz(F)}\\,\\text{N}}{9{,}81\\,\\text{N/kg}} = ${m}\\,\\text{kg}$`, `$F_G = ${m}\\,\\text{kg} \\cdot 3{,}71\\,\\text{N/kg} \\approx ${tz(M, 1)}\\,\\text{N}$`] }; },
        () => { const [n, g] = z.aus([['Mond', 1.62], ['Mars', 3.71], ['Jupiter', 24.8]]), m = z.aus([2, 5, 10, 20]), F = r(m * g); return { art: 'zahl', frage: `Eine Sonde misst für einen Körper mit ${m} kg die Gewichtskraft ${de(F)} N. Wie groß ist der Ortsfaktor an diesem Ort?`, gegeben: [['m', `${m} kg`], ['F_G', `${de(F)} N`]], sym: 'g', wert: g, einheit: 'N/kg', tol: 0.005, fallen: [{ wert: r(F * m), hinweis: 'Stelle um: $g = F_G : m$.' }], erkl: `Das passt zum Ortsfaktor ${n === 'Mond' ? 'des Mondes' : n === 'Mars' ? 'des Mars' : 'des Jupiter'}.`, weg: [`$g = \\frac{F_G}{m} = \\frac{${tz(F)}\\,\\text{N}}{${m}\\,\\text{kg}} = ${tz(g)}\\,\\text{N/kg}$`] }; },
        () => { const k = z.ganz(4, 12), ranzen = z.schritt(1, 1.6, 0.2), buch = 0.5, m = r(ranzen + k * buch); return { art: 'zahl', frage: `Ein leerer Ranzen hat ${de(ranzen)} kg. Du packst ${k} Bücher zu je 500 g hinein. Mit welcher Kraft musst du ihn mindestens halten ($g = 10\\,\\text{N/kg}$)?`, wert: r(m * 10), einheit: 'N', fallen: [{ wert: r(k * buch * 10), hinweis: 'Der Ranzen selbst zählt auch.' }], weg: [`$m = ${tz(ranzen)}\\,\\text{kg} + ${k} \\cdot 0{,}5\\,\\text{kg} = ${tz(m)}\\,\\text{kg}$`, `$F_G = ${tz(m)}\\,\\text{kg} \\cdot 10\\,\\text{N/kg} = ${tz(m * 10)}\\,\\text{N}$`] }; },
      ] },
  ],
};
