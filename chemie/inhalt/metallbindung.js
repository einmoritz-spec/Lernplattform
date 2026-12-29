import { thema, w, m, z, r, n, l, f, g, o, zuf } from '../js/bauen.js';
export default thema({
  id: 'metallbindung', klasse: 7, bereich: 'stoffe', titel: 'Metallbindung', kurz: 'Warum Metalle leiten und sich verformen lassen',
  abschnitte: [
    { t: 'Atomrümpfe und Elektronengas', x: 'Metallatome haben wenige Außenelektronen und geben sie leicht ab. Im Metall sitzen positiv geladene **Atomrümpfe** in einem regelmäßigen **Metallgitter**. Die abgegebenen Elektronen bewegen sich frei dazwischen, wie ein Gas. Die Anziehung zwischen Atomrümpfen und Elektronengas ist die **Metallbindung**.' },
    { t: 'Aus dem Bau folgen die Eigenschaften', x: 'Übe Kraft aus oder lege eine Spannung an. Vergleiche Metall und Legierung.', modul: ['gitter', { arten: ['metall', 'legierung'] }] },
    { t: 'Erklärungen im Überblick', x: 'So hängen Bau und Eigenschaften zusammen.', tab: [['Eigenschaft', 'Erklärung'], ['leitet Strom', 'Elektronen sind frei beweglich'], ['leitet schlechter, wenn es heiß wird', 'Atomrümpfe schwingen stärker und behindern die Elektronen'], ['verformbar', 'Schichten gleiten, das Elektronengas hält sie weiter zusammen'], ['glänzt', 'bewegliche Elektronen werfen Licht zurück'], ['Legierung ist härter', 'verschieden große Atome verhaken die Schichten']] },
  ],
  merke: ['Metallbindung: Anziehung zwischen positiven Atomrümpfen und frei beweglichen Elektronen.', 'Freie Elektronen sind der Grund für die Leitfähigkeit.'],
  fehler: [['Im Kabel wandern die Metallatome.', 'Nur die Elektronen bewegen sich. Die Atomrümpfe bleiben an ihrem Platz.'], ['Metalle leiten, weil sie negativ geladen sind.', 'Metalle sind neutral. Entscheidend ist, dass Elektronen beweglich sind.']],
  aufgaben: [
    w(1, 'Was hält ein Metall zusammen?', 'die Anziehung zwischen Atomrümpfen und Elektronengas', ['gemeinsame Elektronenpaare', 'die Anziehung zwischen Protonen', 'Klebstoff zwischen den Schichten']),
    w(1, 'Welche Ladung hat ein Atomrumpf?', 'positiv', ['negativ', 'neutral'], 'Das Atom hat Außenelektronen abgegeben.'),
    m(1, 'Welche Eigenschaften erklärt das Elektronengas?', ['elektrische Leitfähigkeit', 'Verformbarkeit', 'Glanz'], ['Radioaktivität', 'Dichte von Quecksilber']),
    w(2, 'Warum leiten Metalle bei höherer Temperatur schlechter?', 'Die Atomrümpfe schwingen stärker und behindern die Elektronen.', ['Die Elektronen verschwinden.', 'Die Elektronen werden schwerer.', 'Das Metall wird zum Salz.']),
    w(2, 'Warum ist Messing härter als reines Kupfer?', 'Die Zinkatome sind anders groß und behindern das Gleiten der Schichten.', ['Zink ist härter als Diamant.', 'Messing enthält keine freien Elektronen.', 'Messing hat keine Schichten.']),
    zuf(2, (r) => { const [s, a] = r.aus([['Natrium', 1], ['Magnesium', 2], ['Aluminium', 3], ['Calcium', 2], ['Kalium', 1]]), k = r.int(2, 9) * 10; return n(2, `Wie viele Elektronen geben ${k} ${s}-Atome an das Elektronengas ab, wenn jedes alle Außenelektronen abgibt?`, a * k, '', `${s} hat ${a} ${a > 1 ? 'Außenelektronen' : 'Außenelektron'}: ${k} · ${a} = ${a * k}.`, 0); }),
    o(3, 'Natrium schmilzt bei 98 °C, Magnesium bei 650 °C. Erkläre den Unterschied mit der Metallbindung.', 'Magnesium gibt zwei Außenelektronen ab, Natrium nur eins. Die Magnesium-Atomrümpfe sind zweifach positiv und außerdem kleiner, und es gibt doppelt so viele Elektronen dazwischen. Die Anziehung ist stärker, deshalb braucht das Schmelzen mehr Energie.'),
    o(3, 'Ein Kupferdraht lässt sich biegen, ein Salzkristall bricht. Erkläre auf der Teilchenebene.', 'Im Kupfer verschieben sich die Schichten der Atomrümpfe, das Elektronengas hält sie auch danach zusammen. Im Salz liegen positive und negative Ionen im Wechsel. Verschiebt man eine Schicht, stehen gleich geladene Ionen nebeneinander und stoßen sich ab. Der Kristall bricht.'),
  ],
});
