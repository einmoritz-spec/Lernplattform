import { aussagen, begriffe, bild } from '../helfer.js';
import { basen } from '../generatoren.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['semikonservativ', 'Jede Tochter-DNA enthält einen alten und einen neuen Strang'],
  ['Helicase', 'Enzym, das den DNA-Doppelstrang trennt'],
  ['Primer', 'kurzes Startstück für die DNA-Polymerase'],
  ['DNA-Polymerase', 'Enzym, das Nukleotide an das 3′-Ende knüpft'],
  ['Okazaki-Fragment', 'kurzes DNA-Stück am Folgestrang'],
  ['Ligase', 'Enzym, das DNA-Stücke verbindet'],
  ['Leitstrang', 'durchgehend gebildeter neuer Strang'],
  ['antiparallel', 'gegenläufige Richtung der beiden Einzelstränge'],
]);
const A = aussagen([
  'Die beiden DNA-Stränge verlaufen antiparallel.',
  'Die DNA-Polymerase braucht einen Primer.',
  'Der Folgestrang entsteht stückweise.',
  'G und C verbinden drei Wasserstoffbrücken.',
  'RNA enthält Uracil statt Thymin.',
], [
  ['Bei der Replikation entstehen eine alte und eine ganz neue Doppelhelix.', 'Das wäre konservativ. Tatsächlich enthält jede Doppelhelix einen alten und einen neuen Strang.'],
  ['Die beiden neuen Stränge werden in dieselbe Richtung wie die Gabel aufgebaut.', 'Nur der Leitstrang. Der Folgestrang wird stückweise entgegen der Gabel gebildet.'],
  ['Die Ligase trennt die Doppelhelix.', 'Das tut die Helicase. Die Ligase verbindet DNA-Stücke.'],
  ['Die DNA-Polymerase kann ohne Startstück beginnen.', 'Sie braucht das 3′-Ende eines Primers.'],
]);
export default {
  einstieg: 'Vor jeder Teilung schreibt eine menschliche Zelle über sechs Milliarden Basenpaare ab und macht dabei nur wenige Fehler.',
  abschnitte: [
    { titel: 'Bau der Nukleinsäuren', teile: [
      bild('dna', 'Bau der DNA'),
      { art: 'tabelle', kopf: ['Merkmal', 'DNA', 'RNA'], zeilen: [['Zucker', 'Desoxyribose', 'Ribose'], ['Basen', 'A, T, G, C', 'A, U, G, C'], ['Bau', 'meist Doppelstrang', 'meist Einzelstrang'], ['Aufgabe', 'Speicher der Erbinformation', 'Übertragung, Translation, Regulation']] },
      'Die Stränge verlaufen **antiparallel**: einer von 5′ nach 3′, der andere umgekehrt. A und T bilden zwei, G und C drei Wasserstoffbrücken.',
    ] },
    { titel: 'Semikonservative Replikation', teile: [
      '**Meselson und Stahl** (1958) ließen Bakterien in schwerem Stickstoff ¹⁵N wachsen und setzten sie dann in ¹⁴N um. Nach einer Teilung war die DNA mittelschwer, nach zwei Teilungen halb mittelschwer und halb leicht. Jede neue Doppelhelix besteht aus einem alten und einem neuen Strang.',
    ] },
    { titel: 'Ablauf', teile: [
      { art: 'bild', ...S.replikation, unterschrift: 'Replikationsgabel' },
      { art: 'liste', nummern: true, punkte: ['**Helicase** trennt die Doppelhelix, Proteine halten die Einzelstränge auseinander.', '**Primase** setzt einen kurzen RNA-**Primer**.', '**DNA-Polymerase** knüpft Nukleotide an das 3′-Ende. Sie arbeitet nur in Richtung 5′ nach 3′.', 'Der **Leitstrang** entsteht **kontinuierlich**, der **Folgestrang** **diskontinuierlich** in **Okazaki-Fragmenten**.', 'Primer werden durch DNA ersetzt, die **Ligase** verbindet die Stücke.'] },
      { art: 'merke', text: 'Weil die Polymerase nur am 3′-Ende anbaut, entsteht der Folgestrang stückweise.' },
      'Die Polymerase liest Korrektur. Nach allen Reparaturen bleibt etwa ein Fehler auf eine Milliarde Basen.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Bei der Replikation entstehen eine alte und eine ganz neue Doppelhelix.', richtig: 'Das wäre konservativ. Tatsächlich enthält jede Doppelhelix einen alten und einen neuen Strang.' },
      { art: 'irrtum', falsch: 'Die beiden neuen Stränge werden in dieselbe Richtung wie die Gabel aufgebaut.', richtig: 'Nur der Leitstrang. Der Folgestrang wird stückweise entgegen der Gabel gebildet.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Weil die Polymerase nur am 3′-Ende anbaut, entsteht der Folgestrang stückweise.'] }] },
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
        { art: 'zuordnen', frage: 'Welches Enzym?', paare: [['trennt den Doppelstrang', 'Helicase'], ['setzt den Primer', 'Primase'], ['verlängert den Strang', 'DNA-Polymerase'], ['verbindet Fragmente', 'Ligase']] },
        { art: 'sortieren', frage: 'DNA oder RNA?', gruppen: { DNA: ['Desoxyribose', 'Thymin'], RNA: ['Ribose', 'Uracil'] } },
        basen(2),
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Schritte am Folgestrang.', folge: ['Helicase öffnet die DNA', 'Primase setzt einen Primer', 'DNA-Polymerase bildet ein Fragment', 'Primer wird durch DNA ersetzt', 'Ligase verbindet'] },
        { frage: 'Bakterien aus ¹⁵N wachsen zwei Teilungen in ¹⁴N. Welcher Anteil der DNA ist mittelschwer?', richtig: '50 Prozent', falsch: ['100 Prozent', '25 Prozent', '0 Prozent'] },
        { art: 'zahl', frage: 'Eine DNA-Polymerase von Bakterien knüpft 1000 Nukleotide pro Sekunde. Wie viele Minuten braucht sie für 3 000 000 Nukleotide?', wert: 50, einheit: 'min', tol: 0.01, weg: ['3 000 000 : 1000 = 3000 s', '3000 : 60 = 50 min'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Wie viel Prozent der DNA sind nach drei Teilungen in ¹⁴N noch mittelschwer?', wert: 25, einheit: '%', tol: 0.004, weg: ['Aus einem Doppelstrang werden 2³ = 8', 'zwei davon enthalten je einen alten Strang', '2 : 8 = 25 %'] },
        { art: 'offen', frage: 'Einem Bakterium fehlt durch eine Mutation bei hoher Temperatur die Ligase. Beschreibe, was man bei der Replikation findet, und begründe.', muster: 'Die Replikation läuft an. Am Folgestrang bilden sich Okazaki-Fragmente. Ohne Ligase werden sie nicht verknüpft, man findet viele kurze DNA-Stücke. Der Leitstrang ist kaum betroffen, weil er durchgehend entsteht. Die Zellen können sich nicht erfolgreich teilen.' },
        A.berichtige,
      ] },
  ],
};
