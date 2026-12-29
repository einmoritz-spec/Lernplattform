import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['biologischer Artbegriff', 'Gruppe von Lebewesen, die fruchtbare Nachkommen miteinander haben'],
  ['allopatrische Artbildung', 'Artbildung nach geografischer Trennung'],
  ['sympatrische Artbildung', 'Artbildung im selben Gebiet'],
  ['reproduktive Isolation', 'Fortpflanzungsschranke zwischen Populationen'],
  ['adaptive Radiation', 'schnelle Auffächerung einer Stammart in viele angepasste Arten'],
  ['präzygotische Isolation', 'Schranke, die eine Befruchtung verhindert'],
  ['postzygotische Isolation', 'Schranke, die nach der Befruchtung wirkt'],
]);
const A = aussagen([
  'Geografische Trennung unterbricht den Genfluss.',
  'Maultiere sind fast immer unfruchtbar.',
  'Polyploidie kann bei Pflanzen in einer Generation zu einer neuen Art führen.',
  'Freie Nischen begünstigen eine adaptive Radiation.',
  'Verschiedener Gesang kann Arten trennen.',
], [
  ['Sobald zwei Gruppen räumlich getrennt sind, sind es zwei Arten.', 'Erst wenn sich beide auch bei Kontakt nicht mehr fruchtbar fortpflanzen, sind es nach dem biologischen Artbegriff zwei Arten.'],
  ['Die Darwinfinken bildeten ihre Schnäbel, weil sie sie brauchten.', 'Unterschiede entstanden zufällig. Passende Schnäbel brachten mehr Nachkommen.'],
  ['Löwe und Tiger sind eine Art, weil sie im Zoo Junge bekommen können.', 'In der Natur paaren sie sich nicht, und die Bastarde sind meist unfruchtbar.'],
  ['Sympatrische Artbildung setzt ein trennendes Gebirge voraus.', 'Das ist die allopatrische.'],
]);
export default {
  einstieg: 'In einem einzigen See in Ostafrika leben mehrere Hundert Arten von Buntbarschen, entstanden in wenigen Hunderttausend Jahren.',
  abschnitte: [
    { titel: 'Was ist eine Art?', teile: [
      '**Biologischer Artbegriff:** Alle Individuen, die sich unter natürlichen Bedingungen miteinander fortpflanzen und fruchtbare Nachkommen haben. Er versagt bei Fossilien und bei Arten ohne sexuelle Fortpflanzung. **Morphologischer Artbegriff:** Übereinstimmung in wesentlichen Merkmalen des Baus.',
    ] },
    { titel: 'Zwei Wege', teile: [
      { art: 'tabelle', kopf: ['**Allopatrisch**', '**Sympatrisch**'], zeilen: [['geografische Trennung (Gebirge, Meer, Eis)', 'im selben Gebiet'], ['unterschiedliche Mutationen, Selektion und Gendrift', 'oft durch Polyploidie oder unterschiedliche Partnerwahl'], ['häufigster Weg bei Tieren', 'häufig bei Pflanzen']] },
      'Ablauf der allopatrischen Artbildung:',
      { art: 'liste', nummern: true, punkte: ['Eine Population wird räumlich getrennt, der Genfluss endet.', 'In beiden Teilen wirken eigene Mutationen, Selektion und Gendrift.', 'Die Genpools unterscheiden sich immer stärker.', '**Reproduktive Isolation** entsteht. Auch nach neuem Kontakt gibt es keine fruchtbaren Nachkommen.'] },
      { art: 'merke', text: 'Ohne Unterbrechung des Genflusses entsteht keine neue Art.' },
    ] },
    { titel: 'Isolationsmechanismen', teile: [
      { art: 'tabelle', kopf: ['Vor der Befruchtung (präzygotisch)', 'Nach der Befruchtung (postzygotisch)'], zeilen: [['zeitlich: Grasfrosch und Wasserfrosch laichen zu anderer Zeit', 'Keim stirbt ab'], ['ethologisch: anderer Gesang bei Zilpzalp und Fitis', 'Bastarde sterben früh'], ['ökologisch: anderer Lebensraum', 'Bastarde unfruchtbar, zum Beispiel das Maultier'], ['mechanisch: Organe passen nicht zusammen', '']] },
    ] },
    { titel: 'Adaptive Radiation', teile: [
      'Aus einer Stammart entstehen in kurzer Zeit viele Arten mit verschiedenen Nischen. Voraussetzungen sind freie Nischen und wenig Konkurrenz. Beispiele: **Darwinfinken** auf Galápagos, Beuteltiere in Australien.',
      bild('finken', 'Schnäbel der Darwinfinken'),
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Sobald zwei Gruppen räumlich getrennt sind, sind es zwei Arten.', richtig: 'Erst wenn sich beide auch bei Kontakt nicht mehr fruchtbar fortpflanzen, sind es nach dem biologischen Artbegriff zwei Arten.' },
      { art: 'irrtum', falsch: 'Die Darwinfinken bildeten ihre Schnäbel, weil sie sie brauchten.', richtig: 'Unterschiede entstanden zufällig. Passende Schnäbel brachten mehr Nachkommen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Ohne Unterbrechung des Genflusses entsteht keine neue Art.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe', text: 'Fachwörter kennen und erklären.',
      leicht: [
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne die allopatrische Artbildung.', folge: ['eine Population mit gemeinsamem Genpool', 'geografische Trennung', 'verschiedene Mutationen und Selektion', 'Genpools unterscheiden sich', 'reproduktive Isolation'] },
        { art: 'sortieren', frage: 'Vor oder nach der Befruchtung?', gruppen: { 'präzygotisch': ['andere Paarungszeit', 'anderer Gesang'], postzygotisch: ['unfruchtbare Bastarde', 'Keim stirbt ab'] } },
        { art: 'zuordnen', frage: 'Welche Art der Isolation?', paare: [['andere Laichzeit', 'zeitlich'], ['anderer Balzgesang', 'ethologisch'], ['anderer Lebensraum', 'ökologisch']] },
        A.eine,
      ],
      mittel: [
        { frage: 'Raben- und Nebelkrähe wurden in der Eiszeit getrennt. An der Elbe bilden sie heute fruchtbare Mischlinge. Was folgt?', richtig: 'Die reproduktive Isolation ist noch nicht vollständig.', falsch: ['Es sind seit Langem getrennte Arten ohne Genfluss.', 'Es liegt Polyploidie vor.', 'Sie sind nicht verwandt.'] },
        { frage: 'Eine Pflanze mit 2n = 14 bildet durch einen Fehler Nachkommen mit 4n = 28. Warum ist das der Anfang einer neuen Art?', richtig: 'Kreuzungen mit der Ausgangsart ergeben meist unfruchtbare Pflanzen mit 21 Chromosomen.', falsch: ['Sie ist größer.', '28 ist eine gerade Zahl.', 'Sie kann nicht mehr blühen.'] },
        { frage: 'Was begünstigt eine adaptive Radiation?', richtig: ['viele freie Nischen', 'wenig Konkurrenz', 'verschiedene Lebensräume'], falsch: ['starker Genfluss zwischen allen Gruppen', 'sehr viele überlegene Konkurrenten'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre die Entstehung der Darwinfinken aus einer Stammart in vollständiger Argumentation.', muster: 'Wenige Finken gelangten vom Festland auf eine Insel (Gründereffekt). Es gab kaum Konkurrenz und viele freie Nischen. Mutation und Rekombination führten zu verschiedenen Schnäbeln. Auf den Inseln wirkten unterschiedliche Nahrung und damit Selektion, die Trennung durch das Meer verhinderte Genfluss. Es entstanden reproduktiv isolierte Arten. Bei erneutem Kontakt verringerte unterschiedliche Nahrung die Konkurrenz.', punkte: ['Gründereffekt', 'Variabilität', 'Isolation', 'Selektion', 'Einnischung'] },
        { art: 'offen', frage: 'Eine neue Autobahn teilt einen Wald und damit eine Population von Laufkäfern. Beurteile, ob neue Arten entstehen.', muster: 'Die Straße unterbricht den Genfluss weitgehend. Theoretisch können sich die Genpools auseinanderentwickeln. Dafür braucht es sehr viele Generationen und dauerhafte Trennung. Wahrscheinlicher ist, dass kleine Teilpopulationen durch Gendrift und Inzucht verarmen und aussterben. Grünbrücken erhalten den Genfluss.' },
        A.berichtige,
      ] },
  ],
};
