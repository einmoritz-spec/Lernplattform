import { aussagen, begriffe } from '../helfer.js';
import { risiko, stammbaum } from '../generatoren.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['Stammbaum', 'Darstellung der Verwandtschaft mit Merkmalsträgern über Generationen'],
  ['autosomal', 'auf einem der 44 Chromosomen außer X und Y'],
  ['Trisomie', 'Ein Chromosom liegt dreifach vor'],
  ['Non-Disjunction', 'fehlende Trennung von Chromosomen bei der Meiose'],
  ['Konduktor', 'gesunder Mensch, der ein rezessives Allel weitergeben kann'],
  ['humangenetische Beratung', 'Gespräch mit Fachleuten über erbliche Risiken'],
  ['Screening', 'Untersuchung vieler Menschen auf eine Krankheit'],
]);
const A = aussagen([
  'Gesunde Eltern mit krankem Kind weisen auf einen rezessiven Erbgang hin.',
  'Trisomie 21 lässt sich im Karyogramm erkennen.',
  'Bei dominanten Krankheiten ist meist mindestens ein Elternteil betroffen.',
  'PKU lässt sich durch eine Diät behandeln.',
  'Kreise stehen im Stammbaum für Frauen.',
], [
  ['Eine Erbkrankheit zeigt sich in jeder Generation.', 'Rezessive Krankheiten können viele Generationen verborgen bleiben.'],
  ['Trisomie 21 haben die Eltern vererbt, weil sie auch betroffen sind.', 'Meist entsteht sie durch einen zufälligen Fehler in der Meiose. Die Eltern haben fast immer normale Chromosomen.'],
  ['Haben zwei Überträger schon ein krankes Kind, sind die nächsten drei gesund.', 'Für jedes Kind beträgt das Risiko erneut 25 Prozent.'],
  ['Bei Chorea Huntington braucht man zwei veränderte Allele.', 'Die Krankheit ist dominant, ein verändertes Allel genügt.'],
]);
export default {
  einstieg: 'Mit ein paar Kreisen und Quadraten lässt sich nachvollziehen, wie eine Krankheit durch eine Familie wandert.',
  abschnitte: [
    { titel: 'Beispiele', teile: [
      { art: 'tabelle', kopf: ['Krankheit', 'Erbgang', 'Folge'], zeilen: [['Mukoviszidose', 'autosomal-rezessiv', 'zäher Schleim in Lunge und Darm'], ['Phenylketonurie (PKU)', 'autosomal-rezessiv', 'Aminosäure wird nicht abgebaut, ohne Diät Hirnschäden'], ['Chorea Huntington', 'autosomal-dominant', 'Nervenzellen sterben, Beginn meist zwischen 35 und 50'], ['Bluterkrankheit', 'X-chromosomal rezessiv', 'Blut gerinnt schlecht'], ['Trisomie 21', 'Genommutation, meist nicht vererbt', '47 Chromosomen, Lernschwierigkeiten, oft Herzfehler']] },
      '**Trisomie 21** (Down-Syndrom) entsteht meist, weil sich in der Meiose die beiden Chromosomen 21 nicht trennen (**Non-Disjunction**). Mit dem Alter der Mutter steigt die Wahrscheinlichkeit.',
    ] },
    { titel: 'Stammbäume lesen', teile: [
      { art: 'bild', ...S.stammbaum1, unterschrift: 'Autosomal-rezessiver Erbgang: Beide Eltern sind gesund und tragen das Allel a.' },
      { art: 'liste', nummern: true, punkte: ['**Dominant oder rezessiv?** Haben zwei gesunde Eltern ein krankes Kind, ist die Krankheit rezessiv. Haben zwei kranke Eltern ein gesundes Kind, ist sie dominant.', '**Autosomal oder X-chromosomal?** Hat bei rezessivem Erbgang eine kranke Tochter einen gesunden Vater, liegt das Gen auf einem Autosom.', '**Genotypen eintragen.** Beginne mit allen, die sicher aa sind.'] },
      { art: 'merke', text: 'Gesunde Eltern mit krankem Kind: Der Erbgang ist rezessiv.' },
      { art: 'bild', ...S.stammbaum2, unterschrift: 'Autosomal-dominanter Erbgang: In jeder Generation gibt es Betroffene.' },
      { art: 'beispiel', aufgabe: 'Beide Eltern tragen das Allel für Mukoviszidose (Aa). Wie wahrscheinlich ist ihr gesundes Kind Überträger?', schritte: ['Möglich sind AA, Aa, Aa, aa.', 'Das Kind ist gesund, aa fällt weg.', 'Von den drei übrigen Fällen sind zwei Aa.', 'Wahrscheinlichkeit: 2 von 3'] },
    ] },
    { titel: 'Beratung und Tests', teile: [
      'Eine **humangenetische Beratung** klärt über Risiken auf. Sie entscheidet nicht für die Familie. Vor der Geburt gibt es Ultraschall, Bluttests und Untersuchungen von Fruchtwasser. Das Neugeborenen-Screening findet PKU früh: Mit einer Diät entwickeln sich die Kinder normal.',
      'Solche Tests werfen Fragen auf: Will ich alles wissen? Wer darf es erfahren? Es gibt ein **Recht auf Nichtwissen**.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Eine Erbkrankheit zeigt sich in jeder Generation.', richtig: 'Rezessive Krankheiten können viele Generationen verborgen bleiben.' },
      { art: 'irrtum', falsch: 'Trisomie 21 haben die Eltern vererbt, weil sie auch betroffen sind.', richtig: 'Meist entsteht sie durch einen zufälligen Fehler in der Meiose. Die Eltern haben fast immer normale Chromosomen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Gesunde Eltern mit krankem Kind: Der Erbgang ist rezessiv.'] }] },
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
        { art: 'zuordnen', frage: 'Was bedeutet das Zeichen?', paare: [['Quadrat', 'Mann'], ['Kreis', 'Frau'], ['ausgefüllt', 'betroffen'], ['waagerechte Linie', 'Paar']] },
        { frage: 'Zwei gesunde Eltern haben eine Tochter mit Mukoviszidose. Welche Genotypen haben die Eltern?', richtig: 'Aa und Aa', falsch: ['AA und aa', 'AA und Aa', 'aa und aa'] },
        { art: 'sortieren', frage: 'Welcher Erbgang?', gruppen: { 'autosomal-rezessiv': ['Mukoviszidose', 'PKU'], 'autosomal-dominant': ['Chorea Huntington'], 'X-chromosomal rezessiv': ['Bluterkrankheit', 'Rot-Grün-Sehschwäche'] } },
        A.eine,
      ],
      mittel: [
        stammbaum(1),
        risiko(1),
        { frage: 'Im Karyogramm eines Menschen findest du 47 Chromosomen, das Chromosom 21 ist dreifach. Wie ist das entstanden?', richtig: 'Bei der Meiose wurden die Chromosomen 21 nicht getrennt.', falsch: ['Eine Base wurde ausgetauscht.', 'Bei der Mitose der Haut ging ein Chromosom verloren.', 'Zwei Spermien haben die Eizelle befruchtet.'] },
        A.mehrere,
      ],
      schwer: [
        stammbaum(2),
        risiko(2),
        { art: 'offen', frage: 'Lisas Vater hat Chorea Huntington. Lisa ist 20 und gesund. Wie hoch ist ihr Risiko, und welche Argumente gibt es für und gegen einen Gentest?', muster: 'Der Vater ist wahrscheinlich Aa. Lisa hat das Allel mit 50 Prozent Wahrscheinlichkeit geerbt. Für den Test: Gewissheit, Lebens- und Familienplanung. Dagegen: Es gibt keine Heilung, ein positives Ergebnis kann sehr belasten, und es betrifft auch Angehörige. Die Entscheidung liegt bei ihr, eine Beratung gehört vorher dazu.' },
        A.berichtige,
      ] },
  ],
};
