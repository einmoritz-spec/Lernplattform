import { aussagen, begriffe } from '../helfer.js';
import { punktmutation } from '../generatoren.js';
const B = begriffe([
  ['Genmutation', 'Veränderung der Basenfolge eines Gens'],
  ['Translokation', 'Verlagerung eines Stücks auf ein anderes Chromosom'],
  ['Inversion', 'gedrehter Einbau eines Chromosomenstücks'],
  ['Polyploidie', 'Vervielfachung ganzer Chromosomensätze'],
  ['Modifikation', 'umweltbedingte, nicht erbliche Veränderung des Phänotyps'],
  ['Onkogen', 'verändertes Gen, das die Zellteilung dauernd antreibt'],
  ['Tumorsuppressorgen', 'Gen, dessen Produkt die Zellteilung bremst'],
  ['Metastase', 'Tochtergeschwulst an anderer Stelle im Körper'],
  ['Apoptose', 'programmierter Zelltod'],
]);
const A = aussagen([
  'Eine Deletion von drei Basen erhält das Leseraster.',
  'Das Protein p53 kann den Zelltod auslösen.',
  'Weizen ist polyploid.',
  'Mutationen in Körperzellen werden nicht an Kinder vererbt.',
  'Krebs entsteht meist durch mehrere Mutationen.',
], [
  ['Jede Mutation ist schädlich.', 'Viele sind neutral, manche nützlich. Sie sind Rohstoff der Evolution.'],
  ['Krebs wird immer vererbt.', 'Nur etwa 5 bis 10 Prozent der Fälle beruhen auf einer geerbten Veranlagung. Die meisten Mutationen entstehen im Lauf des Lebens.'],
  ['Eine missense-Mutation erzeugt ein Stoppcodon.', 'Das ist eine nonsense-Mutation. Missense führt zu einer anderen Aminosäure.'],
  ['Bodybuilding verändert die Gene der Kinder.', 'Trainierte Muskeln sind eine Modifikation und werden nicht vererbt.'],
]);
export default {
  einstieg: 'Jede deiner Zellen erleidet täglich Tausende DNA-Schäden. Fast alle werden repariert.',
  abschnitte: [
    { titel: 'Mutationstypen', teile: [
      { art: 'tabelle', kopf: ['Typ', 'Art', 'Folge'], zeilen: [['**Genmutation**', 'Substitution: stumm', 'gleiche Aminosäure'], ['', 'Substitution: missense', 'andere Aminosäure, zum Beispiel Sichelzellanämie'], ['', 'Substitution: nonsense', 'Stoppcodon, verkürztes Protein'], ['', 'Insertion, Deletion', 'Leseraster verschiebt sich, wenn nicht durch 3 teilbar'], ['**Chromosomenmutation**', 'Deletion, Duplikation, Inversion, Translokation', 'Stücke fehlen, sind doppelt, gedreht oder versetzt'], ['**Genommutation**', 'Aneuploidie, Polyploidie', 'einzelne Chromosomen oder ganze Sätze zu viel oder zu wenig']] },
      '**Modifikation** ist keine Mutation: Umweltbedingte Unterschiede im Phänotyp ohne Änderung der Gene. Der Löwenzahn wächst im Gebirge klein, im Tal groß. Sie wird nicht vererbt.',
    ] },
    { titel: 'Wie Krebs entsteht', teile: [
      { art: 'tabelle', kopf: ['Gentyp', 'Normale Aufgabe', 'Fehler'], zeilen: [['**Proto-Onkogen**', 'fördert die Zellteilung bei Bedarf', 'wird zum **Onkogen**, dauernd aktiv (Gaspedal klemmt)'], ['**Tumorsuppressorgen** (Anti-Onkogen)', 'bremst die Teilung, löst Reparatur oder Zelltod aus, zum Beispiel p53', 'fällt aus (Bremse defekt)']] },
      'Bei Onkogenen reicht oft ein verändertes Allel (dominant auf Zellebene). Bei Tumorsuppressorgenen müssen meist beide ausfallen (**Zwei-Treffer-Hypothese**).',
      'Krebs entsteht in mehreren Schritten über Jahre. **Maligne** Tumoren wachsen in Gewebe ein und bilden **Metastasen**.',
      { art: 'merke', text: 'Krebs entsteht, wenn sich in einer Zelle mehrere Mutationen in Kontrollgenen ansammeln.' },
      '**Vorbeugen:** nicht rauchen, UV-Schutz, wenig Alkohol, Impfung gegen HPV, Früherkennung.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Jede Mutation ist schädlich.', richtig: 'Viele sind neutral, manche nützlich. Sie sind Rohstoff der Evolution.' },
      { art: 'irrtum', falsch: 'Krebs wird immer vererbt.', richtig: 'Nur etwa 5 bis 10 Prozent der Fälle beruhen auf einer geerbten Veranlagung. Die meisten Mutationen entstehen im Lauf des Lebens.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Krebs entsteht, wenn sich in einer Zelle mehrere Mutationen in Kontrollgenen ansammeln.'] }] },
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
        { art: 'sortieren', frage: 'Welcher Mutationstyp?', gruppen: { Genmutation: ['Austausch einer Base', 'Einschub einer Base'], Chromosomenmutation: ['Translokation', 'Inversion'], Genommutation: ['Trisomie 21', 'Polyploidie'] } },
        { art: 'zuordnen', frage: 'Gaspedal oder Bremse?', paare: [['Onkogen', 'treibt die Teilung dauernd an'], ['Tumorsuppressorgen', 'bremst die Teilung'], ['Reparaturgen', 'behebt DNA-Schäden']] },
        punktmutation(1),
        A.eine,
      ],
      mittel: [
        punktmutation(2),
        { frage: 'Menschen mit einem geerbten defekten Allel eines Tumorsuppressorgens erkranken früher. Warum?', richtig: 'In jeder Zelle fehlt nur noch ein Treffer.', falsch: ['Sie haben mehr Chromosomen.', 'Das Gen ist ein Onkogen.', 'Alle Zellen sind bereits Krebszellen.'] },
        { frage: 'Teile einer Pflanze wachsen im Schatten mit größeren Blättern als Teile in der Sonne. Das ist eine', richtig: 'Modifikation', falsch: ['Genmutation', 'Genommutation', 'Selektion'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Bei der chronischen myeloischen Leukämie liegt eine Translokation zwischen Chromosom 9 und 22 vor. Es entsteht ein dauernd aktives Enzym, das Teilung auslöst. Ordne ein und erkläre, warum ein Hemmstoff genau dieses Enzyms gut verträglich ist.', muster: 'Es ist eine Chromosomenmutation, durch die ein Proto-Onkogen zum Onkogen wird. Das veränderte Enzym kommt nur in den Krebszellen vor. Ein Hemmstoff wie Imatinib trifft deshalb gesunde Zellen kaum. Eine übliche Chemotherapie trifft dagegen alle teilungsaktiven Zellen.' },
        { art: 'offen', frage: 'Elefanten haben etwa 20 Kopien des Gens für p53 und bekommen trotz vieler Zellen selten Krebs. Stelle einen Zusammenhang her.', muster: 'Mehr Zellen und ein langes Leben bedeuten mehr Teilungen und damit mehr Mutationsmöglichkeiten. Mit vielen Kopien ist es unwahrscheinlich, dass alle ausfallen. Geschädigte Zellen gehen schneller in den Zelltod. Vermutlich wurden zusätzliche Kopien in der Evolution großer Tiere begünstigt. Der Zusammenhang allein ist noch kein Beweis.' },
        A.berichtige,
      ] },
  ],
};
